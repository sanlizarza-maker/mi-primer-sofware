(()=>{var lm=0,gf=1,cm=2;var mr=1,hm=2,uo=3,zs=0,Ti=1,oi=2,yi=0,Os=1,Wi=2,xf=3,vf=4,Yc=5;var un=100,um=101,fm=102,dm=103,pm=104,gr=200,mm=201,gm=202,xm=203,_f=204,yf=205,La=206,vm=207,Da=208,_m=209,ym=210,Mm=211,Sm=212,bm=213,Em=214,uc=0,fc=1,dc=2,Jr=3,pc=4,mc=5,gc=6,xc=7,Mf=0,Tm=1,wm=2,Zn=0,Na=1,Ua=2,Fa=3,xr=4,za=5,Oa=6,Ba=7;var Sf=300,vr=301,fo=302,Zc=303,$c=304,Vi=1e3,Hn=1001,vc=1002,ti=1003,Am=1004;var ka=1005;var Fi=1006,Jc=1007;var ps=1008;var Li=1009,bf=1010,Ef=1011,po=1012,Kc=1013,Rn=1014,fn=1015,Kt=1016,jc=1017,Qc=1018,ms=1020,Tf=35902,wf=35899,Af=1021,Rf=1022,tn=1023,us=1026,Cn=1027,eh=1028,th=1029,Bs=1030,ih=1031;var nh=1033,Ha=33776,Ga=33777,Va=33778,Wa=33779,sh=35840,rh=35841,oh=35842,ah=35843,lh=36196,ch=37492,hh=37496,uh=37488,fh=37489,Xa=37490,dh=37491,ph=37808,mh=37809,gh=37810,xh=37811,vh=37812,_h=37813,yh=37814,Mh=37815,Sh=37816,bh=37817,Eh=37818,Th=37819,wh=37820,Ah=37821,Rh=36492,Ch=36494,Ph=36495,Ih=36283,Lh=36284,qa=36285,Dh=36286;var jo=2300,_c=2301,cc=2302,ef=2303,tf=2400,nf=2401,sf=2402;var Rm=3200;var Ya=0,Cm=1,gs="",ui="srgb",Qo="srgb-linear",ea="linear",Rt="srgb";var hc=7680;var Pm=519,Im=512,Lm=513,Dm=514,Cf=515,Nm=516,Um=517,Pf=518,If=519,Fm=35044,Za=35048;var Lf="300 es",cn=2e3,Kr=2001;function Dx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zm(){let i=ta("canvas");return i.style.display="block",i}var Sp={},jr=null;function Df(...i){let e="THREE."+i.shift();jr?jr("log",e,...i):console.log(e,...i)}function Om(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Om(i);let e="THREE."+i.shift();if(jr)jr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=Om(i);let e="THREE."+i.shift();if(jr)jr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function sr(...i){let e=i.join(" ");e in Sp||(Sp[e]=!0,Ye(...i))}function Bm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var km={[uc]:uc,[dc]:gc,[pc]:pc,[Jr]:mc,[fc]:fc,[gc]:dc,[xc]:xc,[mc]:Jr},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bp=1234567,Zo=Math.PI/180,rr=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pi[i&255]+Pi[i>>8&255]+Pi[i>>16&255]+Pi[i>>24&255]+"-"+Pi[e&255]+Pi[e>>8&255]+"-"+Pi[e>>16&15|64]+Pi[e>>24&255]+"-"+Pi[t&63|128]+Pi[t>>8&255]+"-"+Pi[t>>16&255]+Pi[t>>24&255]+Pi[n&255]+Pi[n>>8&255]+Pi[n>>16&255]+Pi[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Nf(i,e){return(i%e+e)%e}function Ux(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fx(i,e,t){return i!==e?(t-i)/(e-i):0}function $o(i,e,t){return(1-t)*i+t*e}function zx(i,e,t,n){return $o(i,e,1-Math.exp(-t*n))}function Ox(i,e=1){return e-Math.abs(Nf(i,e*2)-e)}function Bx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gx(i,e){return i+Math.random()*(e-i)}function Vx(i){return i*(.5-Math.random())}function Wx(i){i!==void 0&&(bp=i);let e=bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xx(i){return i*Zo}function qx(i){return i*rr}function Yx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $x(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),p=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*p,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*p,a*c);break;case"ZXZ":i.set(l*p,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ff(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hm(i,e){if(e.constructor===Float32Array)return i;let t=Ff(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gm(i,e){if(e.constructor===Float32Array)return i;let t=Ff(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var mo={DEG2RAD:Zo,RAD2DEG:rr,generateUUID:_r,clamp:mt,euclideanModulo:Nf,mapLinear:Ux,inverseLerp:Fx,lerp:$o,damp:zx,pingpong:Ox,smoothstep:Bx,smootherstep:kx,randInt:Hx,randFloat:Gx,randFloatSpread:Vx,seededRandom:Wx,degToRad:Xx,radToDeg:qx,isPowerOfTwo:Yx,ceilPowerOfTwo:Zx,floorPowerOfTwo:Uf,setQuaternionFromProperEuler:$x,normalize:Gm,denormalize:Hm},Gf=class Gf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gf.prototype.isVector2=!0;var oe=Gf,fi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(p!==y||l!==u||c!==d||h!==m){let g=l*u+c*d+h*m+p*y;g<0&&(u=-u,d=-d,m=-m,y=-y,g=-g);let f=1-a;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);f=Math.sin(f*v)/S,a=Math.sin(a*v)/S,l=l*f+u*a,c=c*f+d*a,h=h*f+m*a,p=p*f+y*a}else{l=l*f+u*a,c=c*f+d*a,h=h*f+m*a,p=p*f+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=v,c*=v,h*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*p+l*d-c*u,e[t+1]=l*m+h*u+c*p-a*d,e[t+2]=c*m+h*d+a*u-l*p,e[t+3]=h*m-a*p-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*p+c*d*m,this._y=c*d*p-u*h*m,this._z=c*h*m+u*d*p,this._w=c*h*p-u*d*m;break;case"YXZ":this._x=u*h*p+c*d*m,this._y=c*d*p-u*h*m,this._z=c*h*m-u*d*p,this._w=c*h*p+u*d*m;break;case"ZXY":this._x=u*h*p-c*d*m,this._y=c*d*p+u*h*m,this._z=c*h*m+u*d*p,this._w=c*h*p-u*d*m;break;case"ZYX":this._x=u*h*p-c*d*m,this._y=c*d*p+u*h*m,this._z=c*h*m-u*d*p,this._w=c*h*p+u*d*m;break;case"YZX":this._x=u*h*p+c*d*m,this._y=c*d*p+u*h*m,this._z=c*h*m-u*d*p,this._w=c*h*p-u*d*m;break;case"XZY":this._x=u*h*p-c*d*m,this._y=c*d*p-u*h*m,this._z=c*h*m+u*d*p,this._w=c*h*p+u*d*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=n+a+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vf=class Vf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vf.prototype.isVector3=!0;var L=Vf,Pu=new L,Ep=new fi,Wf=class Wf{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],d=n[5],m=n[8],y=s[0],g=s[3],f=s[6],v=s[1],S=s[4],x=s[7],M=s[2],E=s[5],_=s[8];return r[0]=o*y+a*v+l*M,r[3]=o*g+a*S+l*E,r[6]=o*f+a*x+l*_,r[1]=c*y+h*v+p*M,r[4]=c*g+h*S+p*E,r[7]=c*f+h*x+p*_,r[2]=u*y+d*v+m*M,r[5]=u*g+d*S+m*E,r[8]=u*f+d*x+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=t*p+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=p*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Iu.makeScale(e,t)),this}rotate(e){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Iu.makeRotation(-e)),this}translate(e,t){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wf.prototype.isMatrix3=!0;var Qe=Wf,Iu=new Qe,Tp=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wp=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jx(){let i={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qo]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:Tp,fromXYZ:wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Tp,fromXYZ:wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),i}var xt=Jx();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,yc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ur===void 0&&(Ur=ta("canvas")),Ur.width=e.width,Ur.height=e.height;let s=Ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kx=0,Qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lu(s[o].image)):r.push(Lu(s[o]))}else r=Lu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var jx=0,Du=new L,zi=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=Fi,o=ps,a=tn,l=Li,c=i.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=_r(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=Sf;zi.DEFAULT_ANISOTROPY=1;var Xf=class Xf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],d=l[5],m=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,x=(d+1)/2,M=(f+1)/2,E=(h+u)/4,_=(p+y)/4,T=(m+g)/4;return S>x&&S>M?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=_/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=T/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=_/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(p-y)*(p-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(p-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xf.prototype.isVector4=!0;var Gt=Xf,Mc=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Fi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends Mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ia=class extends zi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends zi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qc=class qc{constructor(e,t,n,s,r,o,a,l,c,h,p,u,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,p,u,d,m,y,g)}set(e,t,n,s,r,o,a,l,c,h,p,u,d,m,y,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=d,f[7]=m,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*p,m=a*h,y=a*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=d+m*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*p,m=c*h,y=c*p;t[0]=u+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*p,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*p,m=c*h,y=c*p;t[0]=u-y*a,t[4]=-o*p,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*p,m=a*h,y=a*p;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+y,t[1]=l*p,t[5]=y*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-u*p,t[8]=m*p+d,t[1]=p,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*p+m,t[10]=u-y*p}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+y,t[5]=o*h,t[9]=d*p-m,t[2]=m*p-d,t[6]=a*h,t[10]=y*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qx,e,ev)}lookAt(e,t,n){let s=this.elements;return Ji.subVectors(e,t),Ji.lengthSq()===0&&(Ji.z=1),Ji.normalize(),ws.crossVectors(n,Ji),ws.lengthSq()===0&&(Math.abs(n.z)===1?Ji.x+=1e-4:Ji.z+=1e-4,Ji.normalize(),ws.crossVectors(n,Ji)),ws.normalize(),Fl.crossVectors(Ji,ws),s[0]=ws.x,s[4]=Fl.x,s[8]=Ji.x,s[1]=ws.y,s[5]=Fl.y,s[9]=Ji.y,s[2]=ws.z,s[6]=Fl.z,s[10]=Ji.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],d=n[13],m=n[2],y=n[6],g=n[10],f=n[14],v=n[3],S=n[7],x=n[11],M=n[15],E=s[0],_=s[4],T=s[8],C=s[12],R=s[1],I=s[5],N=s[9],B=s[13],D=s[2],k=s[6],X=s[10],O=s[14],ee=s[3],H=s[7],Z=s[11],Q=s[15];return r[0]=o*E+a*R+l*D+c*ee,r[4]=o*_+a*I+l*k+c*H,r[8]=o*T+a*N+l*X+c*Z,r[12]=o*C+a*B+l*O+c*Q,r[1]=h*E+p*R+u*D+d*ee,r[5]=h*_+p*I+u*k+d*H,r[9]=h*T+p*N+u*X+d*Z,r[13]=h*C+p*B+u*O+d*Q,r[2]=m*E+y*R+g*D+f*ee,r[6]=m*_+y*I+g*k+f*H,r[10]=m*T+y*N+g*X+f*Z,r[14]=m*C+y*B+g*O+f*Q,r[3]=v*E+S*R+x*D+M*ee,r[7]=v*_+S*I+x*k+M*H,r[11]=v*T+S*N+x*X+M*Z,r[15]=v*C+S*B+x*O+M*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],d=e[14],m=e[3],y=e[7],g=e[11],f=e[15],v=l*d-c*u,S=a*d-c*p,x=a*u-l*p,M=o*d-c*h,E=o*u-l*h,_=o*p-a*h;return t*(y*v-g*S+f*x)-n*(m*v-g*M+f*E)+s*(m*S-y*M+f*_)-r*(m*x-y*E+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],d=e[11],m=e[12],y=e[13],g=e[14],f=e[15],v=t*a-n*o,S=t*l-s*o,x=t*c-r*o,M=n*l-s*a,E=n*c-r*a,_=s*c-r*l,T=h*y-p*m,C=h*g-u*m,R=h*f-d*m,I=p*g-u*y,N=p*f-d*y,B=u*f-d*g,D=v*B-S*N+x*I+M*R-E*C+_*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(a*B-l*N+c*I)*k,e[1]=(s*N-n*B-r*I)*k,e[2]=(y*_-g*E+f*M)*k,e[3]=(u*E-p*_-d*M)*k,e[4]=(l*R-o*B-c*C)*k,e[5]=(t*B-s*R+r*C)*k,e[6]=(g*x-m*_-f*S)*k,e[7]=(h*_-u*x+d*S)*k,e[8]=(o*N-a*R+c*T)*k,e[9]=(n*R-t*N-r*T)*k,e[10]=(m*E-y*x+f*v)*k,e[11]=(p*x-h*E-d*v)*k,e[12]=(a*C-o*I-l*T)*k,e[13]=(t*I-n*C+s*T)*k,e[14]=(y*S-m*M-g*v)*k,e[15]=(h*M-p*S+u*v)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,p=a+a,u=r*c,d=r*h,m=r*p,y=o*h,g=o*p,f=a*p,v=l*c,S=l*h,x=l*p,M=n.x,E=n.y,_=n.z;return s[0]=(1-(y+f))*M,s[1]=(d+x)*M,s[2]=(m-S)*M,s[3]=0,s[4]=(d-x)*E,s[5]=(1-(u+f))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(m+S)*_,s[9]=(g-v)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Fr.set(s[0],s[1],s[2]).length(),a=Fr.set(s[4],s[5],s[6]).length(),l=Fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yn.copy(this);let c=1/o,h=1/a,p=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=p,yn.elements[9]*=p,yn.elements[10]*=p,t.setFromRotationMatrix(yn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=cn,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===cn)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Kr)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=cn,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===cn)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===Kr)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};qc.prototype.isMatrix4=!0;var je=qc,Fr=new L,yn=new je,Qx=new L(0,0,0),ev=new L(1,1,1),ws=new L,Fl=new L,Ji=new L,Ap=new je,Rp=new fi,Oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ap,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rp.setFromEuler(this),this.setFromQuaternion(Rp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tv=0,Cp=new L,zr=new fi,rs=new je,zl=new L,ko=new L,iv=new L,nv=new fi,Pp=new L(1,0,0),Ip=new L(0,1,0),Lp=new L(0,0,1),Dp={type:"added"},sv={type:"removed"},Or={type:"childadded",child:null},Nu={type:"childremoved",child:null},ri=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Oi,n=new fi,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Qe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Pp,e)}rotateY(e){return this.rotateOnAxis(Ip,e)}rotateZ(e){return this.rotateOnAxis(Lp,e)}translateOnAxis(e,t){return Cp.copy(e).applyQuaternion(this.quaternion),this.position.add(Cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pp,e)}translateY(e){return this.translateOnAxis(Ip,e)}translateZ(e){return this.translateOnAxis(Lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zl.copy(e):zl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(ko,zl,this.up):rs.lookAt(zl,ko,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(rs),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dp),Or.child=e,this.dispatchEvent(Or),Or.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sv),Nu.child=e,this.dispatchEvent(Nu),Nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dp),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,iv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,nv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),p=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ri.DEFAULT_UP=new L(0,1,0);ri.DEFAULT_MATRIX_AUTO_UPDATE=!0;ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},rv={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),f=this._getHandJoint(c,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Ol={h:0,s:0,l:0};function Uu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Nf(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Uu(o,r,e+1/3),this.g=Uu(o,r,e),this.b=Uu(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=ui){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let n=Vm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return xt.workingToColorSpace(Ii.copy(this),e),Math.round(mt(Ii.r*255,0,255))*65536+Math.round(mt(Ii.g*255,0,255))*256+Math.round(mt(Ii.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Ii.copy(this),t);let n=Ii.r,s=Ii.g,r=Ii.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Ii.copy(this),t),e.r=Ii.r,e.g=Ii.g,e.b=Ii.b,e}getStyle(e=ui){xt.workingToColorSpace(Ii.copy(this),e);let t=Ii.r,n=Ii.g,s=Ii.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(Ol);let n=$o(As.h,Ol.h,t),s=$o(As.s,Ol.s,t),r=$o(As.l,Ol.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ii=new ze;ze.NAMES=Vm;var na=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},or=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mn=new L,os=new L,Fu=new L,as=new L,Br=new L,kr=new L,Np=new L,zu=new L,Ou=new L,Bu=new L,ku=new Gt,Hu=new Gt,Gu=new Gt,Is=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),os.subVectors(n,t),Fu.subVectors(e,t);let o=Mn.dot(Mn),a=Mn.dot(os),l=Mn.dot(Fu),c=os.dot(os),h=os.dot(Fu),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ku.setScalar(0),Hu.setScalar(0),Gu.setScalar(0),ku.fromBufferAttribute(e,t),Hu.fromBufferAttribute(e,n),Gu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ku,r.x),o.addScaledVector(Hu,r.y),o.addScaledVector(Gu,r.z),o}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),os.subVectors(e,t),Mn.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Mn.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Br.subVectors(s,n),kr.subVectors(r,n),zu.subVectors(e,n);let l=Br.dot(zu),c=kr.dot(zu);if(l<=0&&c<=0)return t.copy(n);Ou.subVectors(e,s);let h=Br.dot(Ou),p=kr.dot(Ou);if(h>=0&&p<=h)return t.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Br,o);Bu.subVectors(e,r);let d=Br.dot(Bu),m=kr.dot(Bu);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(kr,a);let g=h*m-d*p;if(g<=0&&p-h>=0&&d-m>=0)return Np.subVectors(r,s),a=(p-h)/(p-h+(d-m)),t.copy(s).addScaledVector(Np,a);let f=1/(g+y+u);return o=y*f,a=u*f,t.copy(n).addScaledVector(Br,o).addScaledVector(kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bl.copy(n.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),kl.subVectors(this.max,Ho),Hr.subVectors(e.a,Ho),Gr.subVectors(e.b,Ho),Vr.subVectors(e.c,Ho),Rs.subVectors(Gr,Hr),Cs.subVectors(Vr,Gr),er.subVectors(Hr,Vr);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-er.z,er.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,er.z,0,-er.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-er.y,er.x,0];return!Vu(t,Hr,Gr,Vr,kl)||(t=[1,0,0,0,1,0,0,0,1],!Vu(t,Hr,Gr,Vr,kl))?!1:(Hl.crossVectors(Rs,Cs),t=[Hl.x,Hl.y,Hl.z],Vu(t,Hr,Gr,Vr,kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new L,new L,new L,new L,new L,new L,new L,new L],Sn=new L,Bl=new Wn,Hr=new L,Gr=new L,Vr=new L,Rs=new L,Cs=new L,er=new L,Ho=new L,kl=new L,Hl=new L,tr=new L;function Vu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){tr.fromArray(i,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var si=new L,Gl=new oe,ov=0,Jt=class extends Vn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ov++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fm,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?Ff(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gl.fromBufferAttribute(this,t),Gl.applyMatrix3(e),this.setXY(t,Gl.x,Gl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyMatrix3(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gm(e,this.array)}};var sa=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ra=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ge=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},av=new Wn,Go=new L,Wu=new L,Xn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):av.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Wu)),this.expandByPoint(Go.copy(e.center).sub(Wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lv=0,ln=new je,Xu=new ri,Wr=new L,Ki=new Wn,Vo=new Wn,vi=new L,Et=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dx(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Xu.lookAt(e),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ki.setFromBufferAttribute(r),this.morphTargetsRelative?(vi.addVectors(this.boundingBox.min,Ki.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,Ki.max),this.boundingBox.expandByPoint(vi)):(this.boundingBox.expandByPoint(Ki.min),this.boundingBox.expandByPoint(Ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Ki.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(vi.addVectors(Ki.min,Vo.min),Ki.expandByPoint(vi),vi.addVectors(Ki.max,Vo.max),Ki.expandByPoint(vi)):(Ki.expandByPoint(Vo.min),Ki.expandByPoint(Vo.max))}Ki.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vi.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(e,c),vi.add(Wr)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new L,l[C]=new L;let h=new L,p=new L,u=new L,d=new oe,m=new oe,y=new oe,g=new L,f=new L;function v(C,R,I){c[C]=c[R]=c[I]=1,h.fromBufferAttribute(n,C),p.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,I),p.sub(h),u.sub(h),m.sub(d),y.sub(d);let N=1/(m.x*y.y-y.x*m.y);isFinite(N)&&(g.copy(p).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(N),f.copy(u).multiplyScalar(m.x).addScaledVector(p,-y.x).multiplyScalar(N),a[C].add(g),a[R].add(g),a[I].add(g),l[C].add(f),l[R].add(f),l[I].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,R=S.length;C<R;++C){let I=S[C],N=I.start,B=I.count;for(let D=N,k=N+B;D<k;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new L,M=new L,E=new L,_=new L;function T(C){E.fromBufferAttribute(s,C),_.copy(E);let R=a[C];x.copy(R),x.sub(E.multiplyScalar(E.dot(R))).normalize(),M.crossVectors(_,R);let N=M.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,N)}for(let C=0,R=n.count;C<R;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,p=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,p=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let f=0;f<h;f++)u[m++]=c[d++]}return new Jt(u,h,p)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qu=new L,cv=new L,hv=new Qe,bn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=qu.subVectors(n,t).cross(cv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(qu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hv.getNormalMatrix(e),s=this.coplanarPoint(qu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},uv=0,En=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=Os,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_f,this.blendDst=yf,this.blendEquation=un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cs=new L,Yu=new L,Vl=new L,Wl=new L,ar=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yu.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),Wl.copy(this.origin).sub(Yu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vl),a=Wl.dot(this.direction),l=-Wl.dot(Vl),c=Wl.lengthSq(),h=Math.abs(1-o*o),p,u,d,m;if(h>0)if(p=o*l-a,u=o*a-l,m=r*h,p>=0)if(u>=-m)if(u<=m){let y=1/h;p*=y,u*=y,d=p*(p+o*u+2*a)+u*(o*p+u+2*l)+c}else u=r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*l)+c;else u<=-m?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+c):u<=m?(p=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+c);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),d=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Yu).addScaledVector(Vl,u),d}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(a=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,f=n.x-o.x,v=n.y-o.y,S=n.z-o.z,x=Math.abs(l),M=Math.abs(c),E=Math.abs(h),_,T,C,R,I,N,B,D,k,X,O,ee;if(x>=M&&x>=E?(C=l,N=p,k=m,ee=f,l>=0?(_=c,T=h,R=u,I=d,B=y,D=g,X=v,O=S):(_=h,T=c,R=d,I=u,B=g,D=y,X=S,O=v)):M>=E?(C=c,N=u,k=y,ee=v,c>=0?(_=h,T=l,R=d,I=p,B=g,D=m,X=S,O=f):(_=l,T=h,R=p,I=d,B=m,D=g,X=f,O=S)):(C=h,N=d,k=g,ee=S,h>=0?(_=l,T=c,R=p,I=u,B=m,D=y,X=f,O=v):(_=c,T=l,R=u,I=p,B=y,D=m,X=v,O=f)),C===0)return null;let H=_/C,Z=T/C,Q=1/C,Me=R-H*N,Le=I-Z*N,Y=B-H*k,K=D-Z*k,ae=X-H*ee,ue=O-Z*ee,le=ae*K-ue*Y,we=Me*ue-Le*ae,nt=Y*Le-K*Me;if(s){if(le<0||we<0||nt<0)return null}else if((le<0||we<0||nt<0)&&(le>0||we>0||nt>0))return null;let Be=le+we+nt;if(Be===0)return null;let Je=Q*(le*N+we*k+nt*ee);return(Be>0?Je<0:Je>0)?null:this.at(Je/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_i=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Up=new je,ir=new ar,Xl=new Xn,Fp=new L,ql=new L,Yl=new L,Zl=new L,Zu=new L,$l=new L,zp=new L,Jl=new L,se=class extends ri{constructor(e=new Et,t=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){$l.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(Zu.fromBufferAttribute(p,e),o?$l.addScaledVector(Zu,h):$l.addScaledVector(Zu.sub(t),h))}t.add($l)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(Xl.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Xl,Fp)===null||ir.origin.distanceToSquared(Fp)>(e.far-e.near)**2))&&(Up.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Up),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],f=o[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,M=S;x<M;x+=3){let E=a.getX(x),_=a.getX(x+1),T=a.getX(x+2);s=Kl(this,f,e,n,c,h,p,E,_,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,f=y;g<f;g+=3){let v=a.getX(g),S=a.getX(g+1),x=a.getX(g+2);s=Kl(this,o,e,n,c,h,p,v,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],f=o[g.materialIndex],v=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=v,M=S;x<M;x+=3){let E=x,_=x+1,T=x+2;s=Kl(this,f,e,n,c,h,p,E,_,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,f=y;g<f;g+=3){let v=g,S=g+1,x=g+2;s=Kl(this,o,e,n,c,h,p,v,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function fv(i,e,t,n,s,r,o,a){let l;if(e.side===Ti?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===zs,a),l===null)return null;Jl.copy(a),Jl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jl);return c<t.near||c>t.far?null:{distance:c,point:Jl.clone(),object:i}}function Kl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ql),i.getVertexPosition(l,Yl),i.getVertexPosition(c,Zl);let h=fv(i,e,t,n,ql,Yl,Zl,zp);if(h){let p=new L;Is.getBarycoord(zp,ql,Yl,Zl,p),s&&(h.uv=Is.getInterpolatedAttribute(s,a,l,c,p,new oe)),r&&(h.uv1=Is.getInterpolatedAttribute(r,a,l,c,p,new oe)),o&&(h.normal=Is.getInterpolatedAttribute(o,a,l,c,p,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};Is.getNormal(ql,Yl,Zl,u.normal),h.face=u,h.barycoord=p}return h}var fs=class extends zi{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ti,h=ti,p,u){super(null,o,a,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var io=class extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xr=new je,Op=new je,jl=[],Bp=new Wn,dv=new je,Wo=new se,Xo=new Xn,ji=class extends se{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),Bp.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(Bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),Xo.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),e.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),Op.multiplyMatrices(n,Xr),Wo.matrixWorld=Op,Wo.raycast(e,jl);for(let o=0,a=jl.length;o<a;o++){let l=jl[o];l.instanceId=r,l.object=this,t.push(l)}jl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,eh,fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nr=new Xn,pv=new oe(.5,.5),Ql=new L,Ls=class{constructor(e=new bn,t=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],d=r[7],m=r[8],y=r[9],g=r[10],f=r[11],v=r[12],S=r[13],x=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,f-m,M-v).normalize(),s[1].setComponents(c+o,d+h,f+m,M+v).normalize(),s[2].setComponents(c+a,d+p,f+y,M+S).normalize(),s[3].setComponents(c-a,d-p,f-y,M-S).normalize(),n)s[4].setComponents(l,u,g,x).normalize(),s[5].setComponents(c-l,d-u,f-g,M-x).normalize();else if(s[4].setComponents(c-l,d-u,f-g,M-x).normalize(),t===cn)s[5].setComponents(c+l,d+u,f+g,M+x).normalize();else if(t===Kr)s[5].setComponents(l,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=pv.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ql.x=s.normal.x>0?e.max.x:e.min.x,Ql.y=s.normal.y>0?e.max.y:e.min.y,Ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kp=new je,bc=class i{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];kp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ls),n[s].setFromProjectionMatrix(kp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ls),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var no=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ec=new L,Tc=new L,Hp=new je,qo=new ar,ec=new Xn,$u=new L,Gp=new L,wc=class extends ri{constructor(e=new Et,t=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ec.fromBufferAttribute(t,s-1),Tc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ec.distanceTo(Tc);e.setAttribute("lineDistance",new Ge(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,e.ray.intersectsSphere(ec)===!1)return;Hp.copy(s).invert(),qo.copy(e.ray).applyMatrix4(Hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let f=h.getX(y),v=h.getX(y+1),S=tc(this,e,qo,l,f,v,y);S&&t.push(S)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(d),f=tc(this,e,qo,l,y,g,m-1);f&&t.push(f)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let f=tc(this,e,qo,l,y,y+1,y);f&&t.push(f)}if(this.isLineLoop){let y=tc(this,e,qo,l,m-1,d,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ec.fromBufferAttribute(a,s),Tc.fromBufferAttribute(a,r),t.distanceSqToSegment(Ec,Tc,$u,Gp)>n)return;$u.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($u);if(!(c<e.near||c>e.far))return{distance:c,point:Gp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Vp=new L,Wp=new L,oa=class extends wc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vp.fromBufferAttribute(t,s),Wp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vp.distanceTo(Wp);e.setAttribute("lineDistance",new Ge(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var so=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xp=new je,rf=new ar,ic=new Xn,nc=new L,lr=class extends ri{constructor(e=new Et,t=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(s),ic.radius+=r,e.ray.intersectsSphere(ic)===!1)return;Xp.copy(s).invert(),rf.copy(e.ray).applyMatrix4(Xp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,y=d;m<y;m++){let g=c.getX(m);nc.fromBufferAttribute(p,g),qp(nc,g,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let m=u,y=d;m<y;m++)nc.fromBufferAttribute(p,m),qp(nc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qp(i,e,t,n,s,r,o){let a=rf.distanceSqToPoint(i);if(a<t){let l=new L;rf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var aa=class extends zi{constructor(e=[],t=vr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cr=class extends zi{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Tn=class extends zi{constructor(e,t,n=Rn,s,r,o,a=ti,l=ti,c,h=us,p=1){if(h!==us&&h!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends Tn{constructor(e,t=Rn,n=vr,s,r,o=ti,a=ti,l,c=us){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends zi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},De=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(p,2));function m(y,g,f,v,S,x,M,E,_,T,C){let R=x/_,I=M/T,N=x/2,B=M/2,D=E/2,k=_+1,X=T+1,O=0,ee=0,H=new L;for(let Z=0;Z<X;Z++){let Q=Z*I-B;for(let Me=0;Me<k;Me++){let Le=Me*R-N;H[y]=Le*v,H[g]=Q*S,H[f]=D,c.push(H.x,H.y,H.z),H[y]=0,H[g]=0,H[f]=E>0?1:-1,h.push(H.x,H.y,H.z),p.push(Me/_),p.push(1-Z/T),O+=1}}for(let Z=0;Z<T;Z++)for(let Q=0;Q<_;Q++){let Me=u+Q+k*Z,Le=u+Q+k*(Z+1),Y=u+(Q+1)+k*(Z+1),K=u+(Q+1)+k*Z;l.push(Me,Le,K),l.push(Le,Y,K),ee+=6}a.addGroup(d,ee,C),d+=ee,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ds=class i extends Et{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,p=Math.PI/2*e,u=t,d=2*p+u,m=n*2+r,y=s+1,g=new L,f=new L;for(let v=0;v<=m;v++){let S=0,x=0,M=0,E=0;if(v<=n){let C=v/n,R=C*Math.PI/2;x=-h-e*Math.cos(R),M=e*Math.sin(R),E=-e*Math.cos(R),S=C*p}else if(v<=n+r){let C=(v-n)/r;x=-h+C*t,M=e,E=0,S=p+C*u}else{let C=(v-n-r)/n,R=C*Math.PI/2;x=h+e*Math.sin(R),M=e*Math.cos(R),E=e*Math.sin(R),S=p+u+C*p}let _=Math.max(0,Math.min(1,S/d)),T=0;v===0?T=.5/s:v===m&&(T=-.5/s);for(let C=0;C<=s;C++){let R=C/s,I=R*Math.PI*2,N=Math.sin(I),B=Math.cos(I);f.x=-M*B,f.y=x,f.z=M*N,a.push(f.x,f.y,f.z),g.set(-M*B,E,M*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+T,_)}if(v>0){let C=(v-1)*y;for(let R=0;R<s;R++){let I=C+R,N=C+R+1,B=v*y+R,D=v*y+R+1;o.push(I,N,B),o.push(N,D,B)}}}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ds=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let d=n+p/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tt=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],d=[],m=0,y=[],g=n/2,f=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ge(p,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(d,2));function v(){let x=new L,M=new L,E=0,_=(t-e)/n;for(let T=0;T<=r;T++){let C=[],R=T/r,I=R*(t-e)+e;for(let N=0;N<=s;N++){let B=N/s,D=B*l+a,k=Math.sin(D),X=Math.cos(D);M.x=I*k,M.y=-R*n+g,M.z=I*X,p.push(M.x,M.y,M.z),x.set(k,_,X).normalize(),u.push(x.x,x.y,x.z),d.push(B,1-R),C.push(m++)}y.push(C)}for(let T=0;T<s;T++)for(let C=0;C<r;C++){let R=y[C][T],I=y[C+1][T],N=y[C+1][T+1],B=y[C][T+1];(e>0||C!==0)&&(h.push(R,I,B),E+=3),(t>0||C!==r-1)&&(h.push(I,N,B),E+=3)}c.addGroup(f,E,0),f+=E}function S(x){let M=m,E=new oe,_=new L,T=0,C=x===!0?e:t,R=x===!0?1:-1;for(let N=1;N<=s;N++)p.push(0,g*R,0),u.push(0,R,0),d.push(.5,.5),m++;let I=m;for(let N=0;N<=s;N++){let D=N/s*l+a,k=Math.cos(D),X=Math.sin(D);_.x=C*X,_.y=g*R,_.z=C*k,p.push(_.x,_.y,_.z),u.push(0,R,0),E.x=k*.5+.5,E.y=X*.5*R+.5,d.push(E.x,E.y),m++}for(let N=0;N<s;N++){let B=M+N,D=I+N;x===!0?h.push(D,D+1,B):h.push(D+1,D,B),T+=3}c.addGroup(f,T,x===!0?1:2),f+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wn=class i extends Tt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ha=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new L,x=new L,M=new L;for(let E=0;E<t.length;E+=3)d(t[E+0],S),d(t[E+1],x),d(t[E+2],M),l(S,x,M,v)}function l(v,S,x,M){let E=M+1,_=[];for(let T=0;T<=E;T++){_[T]=[];let C=v.clone().lerp(x,T/E),R=S.clone().lerp(x,T/E),I=E-T;for(let N=0;N<=I;N++)N===0&&T===E?_[T][N]=C:_[T][N]=C.clone().lerp(R,N/I)}for(let T=0;T<E;T++)for(let C=0;C<2*(E-T)-1;C++){let R=Math.floor(C/2);C%2===0?(u(_[T][R+1]),u(_[T+1][R]),u(_[T][R])):(u(_[T][R+1]),u(_[T+1][R+1]),u(_[T+1][R]))}}function c(v){let S=new L;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(v),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){let v=new L;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let x=g(v)/2/Math.PI+.5,M=f(v)/Math.PI+.5;o.push(x,1-M)}m(),p()}function p(){for(let v=0;v<o.length;v+=6){let S=o[v+0],x=o[v+2],M=o[v+4],E=Math.max(S,x,M),_=Math.min(S,x,M);E>.9&&_<.1&&(S<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,S){let x=v*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function m(){let v=new L,S=new L,x=new L,M=new L,E=new oe,_=new oe,T=new oe;for(let C=0,R=0;C<r.length;C+=9,R+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),x.set(r[C+6],r[C+7],r[C+8]),E.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),T.set(o[R+4],o[R+5]),M.copy(v).add(S).add(x).divideScalar(3);let I=g(M);y(E,R+0,v,I),y(_,R+2,S,I),y(T,R+4,x,I)}}function y(v,S,x,M){M<0&&v.x===1&&(o[S]=v.x-1),x.x===0&&x.z===0&&(o[S]=M/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new oe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new je;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ro=class extends Qi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*p+this.aX,c=u*p+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ac=class extends ro{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,p){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+p)+(l-a)/p;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Yp=new L,Zp=new L,Ju=new zf,Ku=new zf,ju=new zf,Rc=class extends Qi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Zp.subVectors(s[0],s[1]).add(s[0]),c=Zp);let p=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Ju.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,m,y,g),Ku.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,m,y,g),ju.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Ju.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),Ku.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),ju.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return n.set(Ju.calc(l),Ku.calc(l),ju.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $p(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function mv(i,e){let t=1-i;return t*t*e}function gv(i,e){return 2*(1-i)*i*e}function xv(i,e){return i*i*e}function Jo(i,e,t,n){return mv(i,e)+gv(i,t)+xv(i,n)}function vv(i,e){let t=1-i;return t*t*t*e}function _v(i,e){let t=1-i;return 3*t*t*i*e}function yv(i,e){return 3*(1-i)*i*i*e}function Mv(i,e){return i*i*i*e}function Ko(i,e,t,n,s){return vv(i,e)+_v(i,t)+yv(i,n)+Mv(i,s)}var ua=class extends Qi{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends Qi{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y),Ko(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends Qi{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends Qi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Qi{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ic=class extends Qi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y),Jo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set($p(a,l.x,c.x,h.x,p.x),$p(a,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},of=Object.freeze({__proto__:null,ArcCurve:Ac,CatmullRomCurve3:Rc,CubicBezierCurve:ua,CubicBezierCurve3:Cc,EllipseCurve:ro,LineCurve:fa,LineCurve3:Pc,QuadraticBezierCurve:da,QuadraticBezierCurve3:Ic,SplineCurve:pa}),Lc=class extends Qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new of[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new of[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ma=class extends Lc{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fa(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new da(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ua(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ro(e,t,n,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qn=class extends ma{constructor(e){super(e),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ma().fromJSON(s))}return this}};function Sv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Wm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Av(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,p=l;for(let u=t;u<s;u+=t){let d=i[u],m=i[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>p&&(p=m)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return ga(r,o,t,a,l,c,0),o}function Wm(i,e,t,n,s){let r;if(s===Ov(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Jp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Jp(o/n|0,i[o],i[o+1],r);return r&&oo(r,r.next)&&(va(r),r=r.next),r}function hr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oo(t,t.next)||Yt(t.prev,t,t.next)===0)){if(va(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ga(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Lv(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ev(i,n,s,r):bv(i)){e.push(l.i,i.i,c.i),va(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Tv(hr(i),e),ga(i,e,t,n,s,r,2)):o===2&&wv(i,e,t,n,s,r):ga(hr(i),e,t,n,s,r,1);break}}}function bv(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),p=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=p&&m.y<=d&&Yo(s,a,r,l,o,c,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ev(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,p,u),y=Math.max(a,l,c),g=Math.max(h,p,u),f=af(d,m,e,t,n),v=af(y,g,e,t,n),S=i.prevZ,x=i.nextZ;for(;S&&S.z>=f&&x&&x.z<=v;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Yo(a,h,l,p,c,u,S.x,S.y)&&Yt(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Yo(a,h,l,p,c,u,x.x,x.y)&&Yt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=f;){if(S.x>=d&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Yo(a,h,l,p,c,u,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=v;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Yo(a,h,l,p,c,u,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Tv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!oo(n,s)&&qm(n,t,t.next,s)&&xa(n,s)&&xa(s,n)&&(e.push(n.i,t.i,s.i),va(t),va(t.next),t=i=s),t=t.next}while(t!==i);return hr(t)}function wv(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Uv(o,a)){let l=Ym(o,a);o=hr(o,o.next),l=hr(l,l.next),ga(o,e,t,n,s,r,0),ga(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Av(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Wm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nv(c))}s.sort(Rv);for(let r=0;r<s.length;r++)t=Cv(s[r],t);return t}function Rv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Cv(i,e){let t=Pv(i,e);if(!t)return e;let n=Ym(t,i);return hr(n,n.next),hr(t,t.next)}function Pv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(oo(i,t))return t;do{if(oo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,o=t.x<t.next.x?t:t.next,p===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Xm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);xa(t,i)&&(p<h||p===h&&(t.x>o.x||t.x===o.x&&Iv(o,t)))&&(o=t,h=p)}t=t.next}while(t!==a);return o}function Iv(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function Lv(i,e,t,n){let s=i;do s.z===0&&(s.z=af(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dv(s)}function Dv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function af(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Nv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Yo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Xm(i,e,t,n,s,r,o,a)}function Uv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fv(i,e)&&(xa(i,e)&&xa(e,i)&&zv(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||oo(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oo(i,e){return i.x===e.x&&i.y===e.y}function qm(i,e,t,n){let s=rc(Yt(i,e,t)),r=rc(Yt(i,e,n)),o=rc(Yt(t,n,i)),a=rc(Yt(t,n,e));return!!(s!==r&&o!==a||s===0&&sc(i,t,e)||r===0&&sc(i,n,e)||o===0&&sc(t,i,n)||a===0&&sc(t,e,n))}function sc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function rc(i){return i>0?1:i<0?-1:0}function Fv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xa(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function zv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ym(i,e){let t=lf(i.i,i.x,i.y),n=lf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jp(i,e,t,n){let s=lf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ov(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cf=class{static triangulate(e,t,n=2){return Sv(e,t,n)}},Gn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Kp(e),jp(n,e);let o=e.length;t.forEach(Kp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,jp(n,t[l]);let a=cf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Kp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ur=class i extends Et{constructor(e=new qn([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ge(s,3)),this.setAttribute("uv",new Ge(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Bv,S,x=!1,M,E,_,T;if(f){S=f.getSpacedPoints(h),x=!0,u=!1;let ne=f.isCatmullRomCurve3?f.closed:!1;M=f.computeFrenetFrames(h,ne),E=new L,_=new L,T=new L}u||(g=0,d=0,m=0,y=0);let C=a.extractPoints(c),R=C.shape,I=C.holes;if(!Gn.isClockWise(R)){R=R.reverse();for(let ne=0,ge=I.length;ne<ge;ne++){let pe=I[ne];Gn.isClockWise(pe)&&(I[ne]=pe.reverse())}}function B(ne){let pe=10000000000000001e-36,Pe=ne[0];for(let Se=1;Se<=ne.length;Se++){let et=Se%ne.length,Oe=ne[et],ut=Oe.x-Pe.x,dt=Oe.y-Pe.y,yt=ut*ut+dt*dt,z=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Pe.x),Math.abs(Pe.y)),Ht=pe*z*z;if(yt<=Ht){ne.splice(et,1),Se--;continue}Pe=Oe}}B(R),I.forEach(B);let D=I.length,k=R;for(let ne=0;ne<D;ne++){let ge=I[ne];R=R.concat(ge)}function X(ne,ge,pe){return ge||Ke("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ge,pe)}let O=R.length;function ee(ne,ge,pe){let Pe,Se,et,Oe=ne.x-ge.x,ut=ne.y-ge.y,dt=pe.x-ne.x,yt=pe.y-ne.y,z=Oe*Oe+ut*ut,Ht=Oe*yt-ut*dt;if(Math.abs(Ht)>Number.EPSILON){let at=Math.sqrt(z),Ct=Math.sqrt(dt*dt+yt*yt),xe=ge.x-ut/at,Nt=ge.y+Oe/at,He=pe.x-yt/Ct,qe=pe.y+dt/Ct,P=((He-xe)*yt-(qe-Nt)*dt)/(Oe*yt-ut*dt);Pe=xe+Oe*P-ne.x,Se=Nt+ut*P-ne.y;let w=Pe*Pe+Se*Se;if(w<=2)return new oe(Pe,Se);et=Math.sqrt(w/2)}else{let at=!1;Oe>Number.EPSILON?dt>Number.EPSILON&&(at=!0):Oe<-Number.EPSILON?dt<-Number.EPSILON&&(at=!0):Math.sign(ut)===Math.sign(yt)&&(at=!0),at?(Pe=-ut,Se=Oe,et=Math.sqrt(z)):(Pe=Oe,Se=ut,et=Math.sqrt(z/2))}return new oe(Pe/et,Se/et)}let H=[];for(let ne=0,ge=k.length,pe=ge-1,Pe=ne+1;ne<ge;ne++,pe++,Pe++)pe===ge&&(pe=0),Pe===ge&&(Pe=0),H[ne]=ee(k[ne],k[pe],k[Pe]);let Z=[],Q,Me=H.concat();for(let ne=0,ge=D;ne<ge;ne++){let pe=I[ne];Q=[];for(let Pe=0,Se=pe.length,et=Se-1,Oe=Pe+1;Pe<Se;Pe++,et++,Oe++)et===Se&&(et=0),Oe===Se&&(Oe=0),Q[Pe]=ee(pe[Pe],pe[et],pe[Oe]);Z.push(Q),Me=Me.concat(Q)}let Le;if(g===0)Le=Gn.triangulateShape(k,I);else{let ne=[],ge=[];for(let pe=0;pe<g;pe++){let Pe=pe/g,Se=d*Math.cos(Pe*Math.PI/2),et=m*Math.sin(Pe*Math.PI/2)+y;for(let Oe=0,ut=k.length;Oe<ut;Oe++){let dt=X(k[Oe],H[Oe],et);we(dt.x,dt.y,-Se),Pe===0&&ne.push(dt)}for(let Oe=0,ut=D;Oe<ut;Oe++){let dt=I[Oe];Q=Z[Oe];let yt=[];for(let z=0,Ht=dt.length;z<Ht;z++){let at=X(dt[z],Q[z],et);we(at.x,at.y,-Se),Pe===0&&yt.push(at)}Pe===0&&ge.push(yt)}}Le=Gn.triangulateShape(ne,ge)}let Y=Le.length,K=m+y;for(let ne=0;ne<O;ne++){let ge=u?X(R[ne],Me[ne],K):R[ne];x?(_.copy(M.normals[0]).multiplyScalar(ge.x),E.copy(M.binormals[0]).multiplyScalar(ge.y),T.copy(S[0]).add(_).add(E),we(T.x,T.y,T.z)):we(ge.x,ge.y,0)}for(let ne=1;ne<=h;ne++)for(let ge=0;ge<O;ge++){let pe=u?X(R[ge],Me[ge],K):R[ge];x?(_.copy(M.normals[ne]).multiplyScalar(pe.x),E.copy(M.binormals[ne]).multiplyScalar(pe.y),T.copy(S[ne]).add(_).add(E),we(T.x,T.y,T.z)):we(pe.x,pe.y,p/h*ne)}for(let ne=g-1;ne>=0;ne--){let ge=ne/g,pe=d*Math.cos(ge*Math.PI/2),Pe=m*Math.sin(ge*Math.PI/2)+y;for(let Se=0,et=k.length;Se<et;Se++){let Oe=X(k[Se],H[Se],Pe);we(Oe.x,Oe.y,p+pe)}for(let Se=0,et=I.length;Se<et;Se++){let Oe=I[Se];Q=Z[Se];for(let ut=0,dt=Oe.length;ut<dt;ut++){let yt=X(Oe[ut],Q[ut],Pe);x?we(yt.x,yt.y+S[h-1].y,S[h-1].x+pe):we(yt.x,yt.y,p+pe)}}}ae(),ue();function ae(){let ne=s.length/3;if(u){let ge=0,pe=O*ge;for(let Pe=0;Pe<Y;Pe++){let Se=Le[Pe];nt(Se[2]+pe,Se[1]+pe,Se[0]+pe)}ge=h+g*2,pe=O*ge;for(let Pe=0;Pe<Y;Pe++){let Se=Le[Pe];nt(Se[0]+pe,Se[1]+pe,Se[2]+pe)}}else{for(let ge=0;ge<Y;ge++){let pe=Le[ge];nt(pe[2],pe[1],pe[0])}for(let ge=0;ge<Y;ge++){let pe=Le[ge];nt(pe[0]+O*h,pe[1]+O*h,pe[2]+O*h)}}n.addGroup(ne,s.length/3-ne,0)}function ue(){let ne=s.length/3,ge=0;le(k,ge),ge+=k.length;for(let pe=0,Pe=I.length;pe<Pe;pe++){let Se=I[pe];le(Se,ge),ge+=Se.length}n.addGroup(ne,s.length/3-ne,1)}function le(ne,ge){let pe=ne.length;for(;--pe>=0;){let Pe=pe,Se=pe-1;Se<0&&(Se=ne.length-1);for(let et=0,Oe=h+g*2;et<Oe;et++){let ut=O*et,dt=O*(et+1),yt=ge+Pe+ut,z=ge+Se+ut,Ht=ge+Se+dt,at=ge+Pe+dt;Be(yt,z,Ht,at)}}}function we(ne,ge,pe){l.push(ne),l.push(ge),l.push(pe)}function nt(ne,ge,pe){Je(ne),Je(ge),Je(pe);let Pe=s.length/3,Se=v.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);rt(Se[0]),rt(Se[1]),rt(Se[2])}function Be(ne,ge,pe,Pe){Je(ne),Je(ge),Je(Pe),Je(ge),Je(pe),Je(Pe);let Se=s.length/3,et=v.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);rt(et[0]),rt(et[1]),rt(et[3]),rt(et[1]),rt(et[2]),rt(et[3])}function Je(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function rt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new of[s.type]().fromJSON(s)),new i(n,e.options)}},Bv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,o),new oe(a,l),new oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],p=e[n*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new oe(o,1-l),new oe(c,1-p),new oe(u,1-m),new oe(y,1-f)]:[new oe(a,1-l),new oe(h,1-p),new oe(d,1-m),new oe(g,1-f)]}};function kv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _a=class i extends ha{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ya=class i extends Et{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=mt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,p=new L,u=new oe,d=new L,m=new L,y=new L,g=0,f=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,d.x=f*1,d.y=-g,d.z=f*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[v+1].x-e[v].x,f=e[v+1].y-e[v].y,d.x=f*1,d.y=-g,d.z=f*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let v=0;v<=t;v++){let S=n+v*h*s,x=Math.sin(S),M=Math.cos(S);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*x,p.y=e[E].y,p.z=e[E].x*M,o.push(p.x,p.y,p.z),u.x=v/t,u.y=E/(e.length-1),a.push(u.x,u.y);let _=l[3*E+0]*x,T=l[3*E+1],C=l[3*E+0]*M;c.push(_,T,C)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let x=S+v*e.length,M=x,E=x+e.length,_=x+e.length+1,T=x+1;r.push(M,E,T),r.push(_,T,E)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ma=class i extends ha{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hn=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=e/a,u=t/l,d=[],m=[],y=[],g=[];for(let f=0;f<h;f++){let v=f*u-o;for(let S=0;S<c;S++){let x=S*p-r;m.push(x,-v,0),y.push(0,0,1),g.push(S/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let S=v+c*f,x=v+c*(f+1),M=v+1+c*(f+1),E=v+1+c*f;d.push(S,x,E),d.push(x,M,E)}this.setIndex(d),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(y,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sa=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],p=e,u=(t-e)/s,d=new L,m=new oe;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let f=r+g/n*o;d.x=p*Math.cos(f),d.y=p*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}p+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let f=0;f<n;f++){let v=f+g,S=v,x=v+n+1,M=v+n+2,E=v+1;a.push(S,x,E),a.push(x,M,E)}}this.setIndex(a),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ba=class i extends Et{constructor(e=new qn([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(r,3)),this.setAttribute("uv",new Ge(o,2));function c(h){let p=s.length/3,u=h.extractPoints(t),d=u.shape,m=u.holes;Gn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,f=m.length;g<f;g++){let v=m[g];Gn.isClockWise(v)===!0&&(m[g]=v.reverse())}let y=Gn.triangulateShape(d,m);for(let g=0,f=m.length;g<f;g++){let v=m[g];d=d.concat(v)}for(let g=0,f=d.length;g<f;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,f=y.length;g<f;g++){let v=y[g],S=v[0]+p,x=v[1]+p,M=v[2]+p;n.push(S,x,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Hv(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Hv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Yn=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new L,u=new L,d=[],m=[],y=[],g=[];for(let f=0;f<=n;f++){let v=[],S=f/n,x=o+S*a,M=e*Math.cos(x),E=Math.sqrt(e*e-M*M),_=0;f===0&&o===0?_=.5/t:f===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let C=T/t,R=s+C*r;p.x=-E*Math.cos(R),p.y=M,p.z=E*Math.sin(R),m.push(p.x,p.y,p.z),u.copy(p).normalize(),y.push(u.x,u.y,u.z),g.push(C+_,1-S),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let S=h[f][v+1],x=h[f][v],M=h[f+1][v],E=h[f+1][v+1];(f!==0||o>0)&&d.push(S,x,E),(f!==n-1||l<Math.PI)&&d.push(x,M,E)}this.setIndex(d),this.setAttribute("position",new Ge(m,3)),this.setAttribute("normal",new Ge(y,3)),this.setAttribute("uv",new Ge(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var An=class i extends Et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=new L,d=new L,m=new L;for(let y=0;y<=n;y++){let g=o+y/n*a;for(let f=0;f<=s;f++){let v=f/s*r;d.x=(e+t*Math.cos(g))*Math.cos(v),d.y=(e+t*Math.cos(g))*Math.sin(v),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),p.push(f/s),p.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let f=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,S=(s+1)*(y-1)+g,x=(s+1)*y+g;l.push(f,v,x),l.push(v,S,x)}this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function yr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qp(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Di(i){let e={};for(let t=0;t<i.length;t++){let n=yr(i[t]);for(let s in n)e[s]=n[s]}return e}function Qp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Of(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var wi={clone:yr,merge:Di},Vv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vv,this.fragmentShader=Wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=Gv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ao=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ie=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lo=class extends Ie{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ea=class extends En{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Dc=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let o;t:{n:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break i}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends Ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tf,endingEnd:tf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nf:r=e,a=2*t-n;break;case sf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nf:o=e,l=2*n-t;break;case sf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,f=-u*g+2*u*y-u*m,v=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,S=(-1-d)*g+(1.5+d)*y+.5*m,x=d*g-d*y;for(let M=0;M!==a;++M)r[M]=f*o[h+M]+v*o[c+M]+S*o[l+M]+x*o[p+M];return r}},Fc=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),p=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*p+o[l+u]*h;return r}},zc=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oc=class extends Ns{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let m=(n-t)/(s-t),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],f=d*u+m*2,v=p[f],S=p[f+1],x=e*u+m*2,M=h[x],E=h[x+1],_=qv(n,t,v,M,s);r[m]=Zm(_,y,S,E,g)}return r}};function Zm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Xv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qv(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Zm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Xv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var en=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oc(e.settings)&&(n.settings={inTangents:qr(e.settings.inTangents,Array),outTangents:qr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jo:t=this.InterpolantFactoryMethodDiscrete;break;case _c:t=this.InterpolantFactoryMethodLinear;break;case cc:t=this.InterpolantFactoryMethodSmooth;break;case ef:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return cc;case this.InterpolantFactoryMethodBezier:return ef}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oc(this.settings)&&(em(this.settings.inTangents,e),em(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oc(this.settings)&&(tm(this.settings.inTangents,e),tm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Nx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let p=a*n,u=p-n,d=p+n;for(let m=0;m!==n;++m){let y=t[p+m];if(y!==t[u+m]||y!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[p+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function em(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function tm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=_c;var Us=class extends en{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=jo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};Bc.prototype.ValueTypeName="color";var kc=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};kc.prototype.ValueTypeName="number";var Hc=class extends Ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)fi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ta=class extends en{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends en{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=jo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};Gc.prototype.ValueTypeName="vector";var Vc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],m=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$m=new Vc,Wc=class{constructor(e){this.manager=e!==void 0?e:$m,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends ri{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wa=class extends fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qu=new je,im=new L,nm=new L,co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;im.setFromMatrixPosition(e.matrixWorld),t.position.copy(im),nm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Kr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Qu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ac=new L,lc=new fi,kn=new L,Aa=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ac,lc,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ac,lc,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new L,sm=new oe,rm=new oe,Ei=class extends Aa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,sm,rm),t.subVectors(rm,sm)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hf=class extends co{constructor(){super(new Ei(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ra=class extends fr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},uf=class extends co{constructor(){super(new Ei(90,1,.5,500)),this.isPointLightShadow=!0}},Ca=class extends fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},dr=class extends Aa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ff=class extends co{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pa=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new ff}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Yr=-90,Zr=1,ho=class extends ri{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ei(Yr,Zr,e,t);s.layers=this.layers,this.add(s);let r=new Ei(Yr,Zr,e,t);r.layers=this.layers,this.add(r);let o=new Ei(Yr,Zr,e,t);o.layers=this.layers,this.add(o);let a=new Ei(Yr,Zr,e,t);a.layers=this.layers,this.add(a);let l=new Ei(Yr,Zr,e,t);l.layers=this.layers,this.add(l);let c=new Ei(Yr,Zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xc=class extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Yv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Yv(){this._document.hidden===!1&&this.reset()}var Bf="\\[\\]\\.:\\/",Zv=new RegExp("["+Bf+"]","g"),kf="[^"+Bf+"]",$v="[^"+Bf.replace("\\.","")+"]",Jv=/((?:WC+[\/:])*)/.source.replace("WC",kf),Kv=/(WCOD+)?/.source.replace("WCOD",$v),jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kf),Qv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kf),e_=new RegExp("^"+Jv+Kv+jv+Qv+"$"),t_=["material","materials","bones","map"],df=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zv,"")}static parseTrackName(e){let t=e_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=df;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EE=new Float32Array(1);var om=new je,Ia=class{constructor(e,t,n=0,s=1/0){this.ray=new ar(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return om.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(om),this}intersectObject(e,t=!0,n=[]){return pf(e,this,n,t),n.sort(am),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)pf(e[s],this,n,t);return n.sort(am),n}};function am(i,e){return i.distance-e.distance}function pf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)pf(r[o],e,t,!0)}}var qf=class qf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};qf.prototype.isMatrix2=!0;var mf=qf;function Hf(i,e,t,n){let s=i_(n);switch(t){case Af:return i*e;case eh:return i*e/s.components*s.byteLength;case th:return i*e/s.components*s.byteLength;case Bs:return i*e*2/s.components*s.byteLength;case ih:return i*e*2/s.components*s.byteLength;case Rf:return i*e*3/s.components*s.byteLength;case tn:return i*e*4/s.components*s.byteLength;case nh:return i*e*4/s.components*s.byteLength;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rh:case ah:return Math.max(i,16)*Math.max(e,8)/4;case sh:case oh:return Math.max(i,8)*Math.max(e,8)/2;case lh:case ch:case uh:case fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hh:case Xa:case dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Th:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rh:case Ch:case Ph:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ih:case Lh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qa:case Dh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i_(i){switch(i){case Li:case bf:return{byteLength:1,components:1};case po:case Ef:case Kt:return{byteLength:2,components:1};case jc:case Qc:return{byteLength:2,components:4};case Rn:case Kc:case fn:return{byteLength:4,components:1};case Tf:case wf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function x0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function c_(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,h);else{p.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<p.length;d++){let m=p[u],y=p[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,p[u]=y)}p.length=u+1;for(let d=0,m=p.length;d<m;d++){let y=p[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var h_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u_=`#ifdef USE_ALPHAHASH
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
#endif`,f_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g_=`#ifdef USE_AOMAP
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
#endif`,x_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v_=`#ifdef USE_BATCHING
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
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b_=`#ifdef USE_IRIDESCENCE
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
#endif`,E_=`#ifdef USE_BUMPMAP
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
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D_=`#define PI 3.141592653589793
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
} // validated`,N_=`vec3 transformedNormal = objectNormal;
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
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B_="gl_FragColor = linearToOutputTexel( gl_FragColor );",k_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J_=`#ifdef USE_GRADIENTMAP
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
}`,K_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ey=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ty=`#ifdef USE_ENVMAP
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
#endif`,iy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oy=`PhysicalMaterial material;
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
#endif`,ay=`uniform sampler2D dfgLUT;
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
}`,ly=`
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
#endif`,cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,hy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_y=`#if defined( USE_POINTS_UV )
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
#endif`,yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,by=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ty=`#ifdef USE_MORPHTARGETS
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
#endif`,wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ly=`#ifdef USE_NORMALMAP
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
#endif`,Dy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,By=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ky=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zy=`float getShadowMask() {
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
}`,$y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jy=`#ifdef USE_SKINNING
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
#endif`,Ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jy=`#ifdef USE_SKINNING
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
#endif`,Qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nM=`#ifdef USE_TRANSMISSION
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
#endif`,sM=`#ifdef USE_TRANSMISSION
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
#endif`,rM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hM=`uniform sampler2D t2D;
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
}`,uM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fM=`uniform float backgroundBlurriness;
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
}`,dM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mM=`#include <common>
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
}`,gM=`#if DEPTH_PACKING == 3200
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
}`,xM=`#define DISTANCE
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
}`,vM=`#define DISTANCE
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`uniform float scale;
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
}`,SM=`uniform vec3 diffuse;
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
}`,bM=`#include <common>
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
}`,EM=`uniform vec3 diffuse;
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
}`,TM=`#define LAMBERT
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
}`,wM=`#define LAMBERT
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
}`,AM=`#define MATCAP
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
}`,RM=`#define MATCAP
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
}`,CM=`#define NORMAL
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
}`,PM=`#define NORMAL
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
}`,IM=`#define PHONG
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
}`,LM=`#define PHONG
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
}`,DM=`#define STANDARD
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
}`,NM=`#define STANDARD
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
}`,UM=`#define TOON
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
}`,FM=`#define TOON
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
}`,zM=`uniform float size;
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
}`,OM=`uniform vec3 diffuse;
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
}`,BM=`#include <common>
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
}`,kM=`uniform vec3 color;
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
}`,HM=`uniform float rotation;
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
}`,GM=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:h_,alphahash_pars_fragment:u_,alphamap_fragment:f_,alphamap_pars_fragment:d_,alphatest_fragment:p_,alphatest_pars_fragment:m_,aomap_fragment:g_,aomap_pars_fragment:x_,batching_pars_vertex:v_,batching_vertex:__,begin_vertex:y_,beginnormal_vertex:M_,bsdfs:S_,iridescence_fragment:b_,bumpmap_pars_fragment:E_,clipping_planes_fragment:T_,clipping_planes_pars_fragment:w_,clipping_planes_pars_vertex:A_,clipping_planes_vertex:R_,color_fragment:C_,color_pars_fragment:P_,color_pars_vertex:I_,color_vertex:L_,common:D_,defaultnormal_vertex:N_,displacementmap_pars_vertex:U_,displacementmap_vertex:F_,emissivemap_fragment:z_,emissivemap_pars_fragment:O_,colorspace_fragment:B_,colorspace_pars_fragment:k_,envmap_fragment:H_,envmap_common_pars_fragment:G_,envmap_pars_fragment:V_,envmap_pars_vertex:W_,envmap_physical_pars_fragment:ty,envmap_vertex:X_,fog_vertex:q_,fog_pars_vertex:Y_,fog_fragment:Z_,fog_pars_fragment:$_,gradientmap_pars_fragment:J_,lightmap_pars_fragment:K_,lights_lambert_fragment:j_,lights_lambert_pars_fragment:Q_,lights_pars_begin:ey,lights_toon_fragment:iy,lights_toon_pars_fragment:ny,lights_phong_fragment:sy,lights_phong_pars_fragment:ry,lights_physical_fragment:oy,lights_physical_pars_fragment:ay,lights_fragment_begin:ly,lights_fragment_maps:cy,lights_fragment_end:hy,lightprobes_pars_fragment:uy,logdepthbuf_fragment:fy,logdepthbuf_pars_fragment:dy,logdepthbuf_pars_vertex:py,logdepthbuf_vertex:my,map_fragment:gy,map_pars_fragment:xy,map_particle_fragment:vy,map_particle_pars_fragment:_y,metalnessmap_fragment:yy,metalnessmap_pars_fragment:My,morphinstance_vertex:Sy,morphcolor_vertex:by,morphnormal_vertex:Ey,morphtarget_pars_vertex:Ty,morphtarget_vertex:wy,normal_fragment_begin:Ay,normal_fragment_maps:Ry,normal_pars_fragment:Cy,normal_pars_vertex:Py,normal_vertex:Iy,normalmap_pars_fragment:Ly,clearcoat_normal_fragment_begin:Dy,clearcoat_normal_fragment_maps:Ny,clearcoat_pars_fragment:Uy,iridescence_pars_fragment:Fy,opaque_fragment:zy,packing:Oy,premultiplied_alpha_fragment:By,project_vertex:ky,dithering_fragment:Hy,dithering_pars_fragment:Gy,roughnessmap_fragment:Vy,roughnessmap_pars_fragment:Wy,shadowmap_pars_fragment:Xy,shadowmap_pars_vertex:qy,shadowmap_vertex:Yy,shadowmask_pars_fragment:Zy,skinbase_vertex:$y,skinning_pars_vertex:Jy,skinning_vertex:Ky,skinnormal_vertex:jy,specularmap_fragment:Qy,specularmap_pars_fragment:eM,tonemapping_fragment:tM,tonemapping_pars_fragment:iM,transmission_fragment:nM,transmission_pars_fragment:sM,uv_pars_fragment:rM,uv_pars_vertex:oM,uv_vertex:aM,worldpos_vertex:lM,background_vert:cM,background_frag:hM,backgroundCube_vert:uM,backgroundCube_frag:fM,cube_vert:dM,cube_frag:pM,depth_vert:mM,depth_frag:gM,distance_vert:xM,distance_frag:vM,equirect_vert:_M,equirect_frag:yM,linedashed_vert:MM,linedashed_frag:SM,meshbasic_vert:bM,meshbasic_frag:EM,meshlambert_vert:TM,meshlambert_frag:wM,meshmatcap_vert:AM,meshmatcap_frag:RM,meshnormal_vert:CM,meshnormal_frag:PM,meshphong_vert:IM,meshphong_frag:LM,meshphysical_vert:DM,meshphysical_frag:NM,meshtoon_vert:UM,meshtoon_frag:FM,points_vert:zM,points_frag:OM,shadow_vert:BM,shadow_frag:kM,sprite_vert:HM,sprite_frag:GM},Re={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Jn={basic:{uniforms:Di([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Di([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Di([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Di([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Di([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ze(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Di([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Di([Re.points,Re.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Di([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Di([Re.common,Re.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Di([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Di([Re.sprite,Re.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Di([Re.common,Re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Di([Re.lights,Re.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Jn.physical={uniforms:Di([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Nh={r:0,b:0,g:0},VM=new je,v0=new Qe;v0.set(-1,0,0,0,1,0,0,0,1);function WM(i,e,t,n,s,r){let o=new ze(0),a=s===!0?0:1,l,c,h=null,p=0,u=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let x=v.backgroundBlurriness>0;S=e.get(S,x)}return S}function m(v){let S=!1,x=d(v);x===null?g(o,a):x&&x.isColor&&(g(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,S){let x=d(S);x&&x.isCubeTexture?(c===void 0&&(c=new se(new De(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:yr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(VM.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(v0),c.material.toneMapped=xt.getTransfer(x.colorSpace)!==Rt,(h!==x||p!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new se(new hn(2,2),new Ut({name:"BackgroundMaterial",uniforms:yr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=xt.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,S){v.getRGB(Nh,Of(i)),t.buffers.color.setClear(Nh.r,Nh.g,Nh.b,S,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:y,dispose:f}}function XM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(I,N,B,D,k){let X=!1,O=p(I,D,B,N);r!==O&&(r=O,c(r.object)),X=d(I,D,B,k),X&&m(I,D,B,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(I,N,B,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function p(I,N,B,D){let k=D.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let O=I.isInstancedMesh===!0?I.id:0,ee=X[O];ee===void 0&&(ee={},X[O]=ee);let H=ee[B.id];H===void 0&&(H={},ee[B.id]=H);let Z=H[k];return Z===void 0&&(Z=u(l()),H[k]=Z),Z}function u(I){let N=[],B=[],D=[];for(let k=0;k<t;k++)N[k]=0,B[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:D,object:I,attributes:{},index:null}}function d(I,N,B,D){let k=r.attributes,X=N.attributes,O=0,ee=B.getAttributes();for(let H in ee)if(ee[H].location>=0){let Q=k[H],Me=X[H];if(Me===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),Q===void 0||Q.attribute!==Me||Me&&Q.data!==Me.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function m(I,N,B,D){let k={},X=N.attributes,O=0,ee=B.getAttributes();for(let H in ee)if(ee[H].location>=0){let Q=X[H];Q===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));let Me={};Me.attribute=Q,Q&&Q.data&&(Me.data=Q.data),k[H]=Me,O++}r.attributes=k,r.attributesNum=O,r.index=D}function y(){let I=r.newAttributes;for(let N=0,B=I.length;N<B;N++)I[N]=0}function g(I){f(I,0)}function f(I,N){let B=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;B[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),k[I]!==N&&(i.vertexAttribDivisor(I,N),k[I]=N)}function v(){let I=r.newAttributes,N=r.enabledAttributes;for(let B=0,D=N.length;B<D;B++)N[B]!==I[B]&&(i.disableVertexAttribArray(B),N[B]=0)}function S(I,N,B,D,k,X,O){O===!0?i.vertexAttribIPointer(I,N,B,k,X):i.vertexAttribPointer(I,N,B,D,k,X)}function x(I,N,B,D){y();let k=D.attributes,X=B.getAttributes(),O=N.defaultAttributeValues;for(let ee in X){let H=X[ee];if(H.location>=0){let Z=k[ee];if(Z===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let Q=Z.normalized,Me=Z.itemSize,Le=e.get(Z);if(Le===void 0)continue;let Y=Le.buffer,K=Le.type,ae=Le.bytesPerElement,ue=K===i.INT||K===i.UNSIGNED_INT||Z.gpuType===Kc;if(Z.isInterleavedBufferAttribute){let le=Z.data,we=le.isInterleavedBuffer===!0?le.stride:le.itemSize,nt=Z.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Be=0;Be<H.locationSize;Be++)f(H.location+Be,le.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Be=0;Be<H.locationSize;Be++)g(H.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Be=0;Be<H.locationSize;Be++)S(H.location+Be,Me/H.locationSize,K,Q,we*ae,(nt+Me/H.locationSize*Be)*ae,ue)}else{if(Z.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)f(H.location+le,Z.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let le=0;le<H.locationSize;le++)g(H.location+le);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let le=0;le<H.locationSize;le++)S(H.location+le,Me/H.locationSize,K,Q,Me*ae,Me/H.locationSize*le*ae,ue)}}else if(O!==void 0){let Q=O[ee];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(H.location,Q);break;case 3:i.vertexAttrib3fv(H.location,Q);break;case 4:i.vertexAttrib4fv(H.location,Q);break;default:i.vertexAttrib1fv(H.location,Q)}}}}v()}function M(){C();for(let I in n){let N=n[I];for(let B in N){let D=N[B];for(let k in D){let X=D[k];for(let O in X)h(X[O].object),delete X[O];delete D[k]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let B in N){let D=N[B];for(let k in D){let X=D[k];for(let O in X)h(X[O].object),delete X[O];delete D[k]}}delete n[I.id]}function _(I){for(let N in n){let B=n[N];for(let D in B){let k=B[D];if(k[I.id]===void 0)continue;let X=k[I.id];for(let O in X)h(X[O].object),delete X[O];delete k[I.id]}}}function T(I){for(let N in n){let B=n[N],D=I.isInstancedMesh===!0?I.id:0,k=B[D];if(k!==void 0){for(let X in k){let O=k[X];for(let ee in O)h(O[ee].object),delete O[ee];delete k[X]}delete B[D],Object.keys(B).length===0&&delete n[N]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function qM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function YM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==tn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Li&&_!==fn&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,maxSamples:M,samples:E}}function ZM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new bn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||n!==0||s;return s=u,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,d){let m=p.clippingPlanes,y=p.clipIntersection,g=p.clipShadows,f=i.get(p);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,S=v*4,x=f.clippingState||null;l.value=x,x=h(m,u,S,d);for(let M=0;M!==S;++M)x[M]=t[M];f.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,d,m){let y=p!==null?p.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let f=d+y*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,x=d;S!==y;++S,x+=4)o.copy(p[S]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Ka=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ti,blending:yi});r.uniforms.tEquirect.value=t;let o=new se(s,r),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=Fi),new ho(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Jm=256,$M=3,JM=20,_0=256,y0=16,KM=3,jM=new L,QM=new ze,xo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ho(1,10,null),this._boxMesh=new se(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=jM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(QM));let g=new ho(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jm,Uf(e))}_fromTexture(e,t){e.mapping===vr||e.mapping===fo?this._setSize(e.image.length===0?Jm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Km(e,!1,!1),n=Math.log2(e)-$M;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Km(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===vr||e.mapping===fo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e1(),this._integrationMaterial=t1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/y0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-KM)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(_0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Km(i,e,t){return new Ka(i,{minFilter:ps,generateMipmaps:e,type:Kt,colorSpace:Qo,depthBuffer:t})}function ja(i,e,t){return new Ut({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:Ti,blending:yi,depthTest:!1,depthWrite:!1})}function e1(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_0}u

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
	`)}function t1(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:y0}},`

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
	`)}function i1(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JM}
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
	`)}function jm(){return ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qm(){return ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function n1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Zc||d===$c)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Ka(m.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Zc||d===$c,y=d===vr||d===fo;if(m||y){let g=t.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new xo(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new xo(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Zc?u.mapping=vr:d===$c&&(u.mapping=fo),u}function l(u){let d=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function s1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&sr("WebGLRenderer: "+n+" extension not supported."),s}}}function r1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function p(m){let y=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let v=y!==null?y.array.length:g.array.length/3-1,S=g.count>=65535?ra:sa,x=new S(Math.ceil(v/3)*6,1),M=x.array;if(y!==null){let _=y.array;f=y.version;for(let T=0,C=0;T<v;T+=3){let R=_[T+0],I=_[T+1],N=_[T+2];M[C++]=R,M[C++]=I,M[C++]=I,M[C++]=N,M[C++]=N,M[C++]=R}}else{f=g.version;for(let _=0,T=0;_<v;_+=3){let C=_+0,R=_+1,I=_+2;M[T++]=C,M[T++]=R,M[T++]=R,M[T++]=I,M[T++]=I,M[T++]=C}}x.version=f;let E=r.get(m);E&&e.remove(E),r.set(m,x)}function u(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&p(m)}else p(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function o1(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*o),t.update(u,n,1)}function c(p,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,p*o,d),t.update(u,n,d))}function h(p,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function l1(i,e,t){let n=new WeakMap,s=new Gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==p){let C=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let x=a.attributes.position.count*S,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*M*4*p),_=new ia(E,x,M,p);_.type=fn,_.needsUpdate=!0;let T=S*4;for(let R=0;R<p;R++){let I=g[R],N=f[R],B=v[R],D=x*M*4*R;for(let k=0;k<I.count;k++){let X=k*T;d===!0&&(s.fromBufferAttribute(I,k),E[D+X+0]=s.x,E[D+X+1]=s.y,E[D+X+2]=s.z,E[D+X+3]=0),m===!0&&(s.fromBufferAttribute(N,k),E[D+X+4]=s.x,E[D+X+5]=s.y,E[D+X+6]=s.z,E[D+X+7]=0),y===!0&&(s.fromBufferAttribute(B,k),E[D+X+8]=s.x,E[D+X+9]=s.y,E[D+X+10]=s.z,E[D+X+11]=B.itemSize===4?s.w:1)}}u={count:p,texture:_,size:new oe(x,M)},n.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function c1(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,u=e.get(c,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var h1={[Na]:"LINEAR_TONE_MAPPING",[Ua]:"REINHARD_TONE_MAPPING",[Fa]:"CINEON_TONE_MAPPING",[xr]:"ACES_FILMIC_TONE_MAPPING",[Oa]:"AGX_TONE_MAPPING",[Ba]:"NEUTRAL_TONE_MAPPING",[za]:"CUSTOM_TONE_MAPPING"};function u1(i,e,t,n,s,r){let o=new Vt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Et;h.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ge([0,2,0,0,2,0],2));let p=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,p),d=new dr(-1,1,1,-1,0,1),m=null,y=null,g=!1,f,v=null,S=[],x=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),l!==null&&l.setSize(M,E);for(let _=0;_<S.length;_++){let T=S[_];T.setSize&&T.setSize(M,E)}},this.setEffects=function(M){S=M,x=S.length>0&&S[0].isRenderPass===!0;let E=o.width,_=o.height;S.length>0&&a===null&&(a=new Vt(E,_,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(E,_,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(C=>C.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Tn(E,_),r===!0&&(c.format=Cn,c.type=ms)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let C=0;C<S.length;C++){let R=S[C];R.setSize&&R.setSize(E,_),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,E){if(g||M.toneMapping===Zn&&S.length===0)return!1;if(v=E,E!==null){let _=E.width,T=E.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return x===!1&&M.setRenderTarget(o),f=M.toneMapping,M.toneMapping=Zn,!0},this.hasRenderPass=function(){return x},this.end=function(M,E){M.toneMapping=f,g=!0;let _=o,T=a;for(let C=0;C<S.length;C++){let R=S[C];R.enabled!==!1&&(R.render(M,T,_,E),R.needsSwap!==!1&&(_=T,T=T===a?l:a))}if(m!==M.outputColorSpace||y!==M.toneMapping){m=M.outputColorSpace,y=M.toneMapping,p.defines={},xt.getTransfer(m)===Rt&&(p.defines.SRGB_TRANSFER="");let C=h1[y];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(v),M.render(u,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var M0=new zi,S0=new Tn(1,1),b0=new la(1),E0=new ia,T0=new Sc,w0=new aa,e0=[],t0=[],i0=new Float32Array(16),n0=new Float32Array(9),s0=new Float32Array(4);function vo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=e0[s];if(r===void 0&&(r=new Float32Array(s),e0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function di(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zh(i,e){let t=t0[e];t===void 0&&(t=new Int32Array(e),t0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function f1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(di(t,e))return;i.uniform2fv(this.addr,e),pi(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(di(t,e))return;i.uniform3fv(this.addr,e),pi(t,e)}}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(di(t,e))return;i.uniform4fv(this.addr,e),pi(t,e)}}function g1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(di(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pi(t,e)}else{if(di(t,n))return;s0.set(n),i.uniformMatrix2fv(this.addr,!1,s0),pi(t,n)}}function x1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(di(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pi(t,e)}else{if(di(t,n))return;n0.set(n),i.uniformMatrix3fv(this.addr,!1,n0),pi(t,n)}}function v1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(di(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pi(t,e)}else{if(di(t,n))return;i0.set(n),i.uniformMatrix4fv(this.addr,!1,i0),pi(t,n)}}function _1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(di(t,e))return;i.uniform2iv(this.addr,e),pi(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(di(t,e))return;i.uniform3iv(this.addr,e),pi(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(di(t,e))return;i.uniform4iv(this.addr,e),pi(t,e)}}function b1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(di(t,e))return;i.uniform2uiv(this.addr,e),pi(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(di(t,e))return;i.uniform3uiv(this.addr,e),pi(t,e)}}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(di(t,e))return;i.uniform4uiv(this.addr,e),pi(t,e)}}function Oh(i){return i.version===0&&(i.compareFunction=If,i.needsUpdate=!0),i}function A1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oh(S0):r=M0,t.setTexture2D(e||r,s)}function R1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||T0,s)}function C1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oh(b0):r=w0,t.setTextureCube(e||r,s)}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||E0,s)}function I1(i){switch(i){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return _1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return E1;case 36295:return T1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}function L1(i,e){i.uniform1fv(this.addr,e)}function D1(i,e){let t=vo(e,this.size,2);i.uniform2fv(this.addr,t)}function N1(i,e){let t=vo(e,this.size,3);i.uniform3fv(this.addr,t)}function U1(i,e){let t=vo(e,this.size,4);i.uniform4fv(this.addr,t)}function F1(i,e){let t=vo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function z1(i,e){let t=vo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function O1(i,e){let t=vo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function B1(i,e){i.uniform1iv(this.addr,e)}function k1(i,e){i.uniform2iv(this.addr,e)}function H1(i,e){i.uniform3iv(this.addr,e)}function G1(i,e){i.uniform4iv(this.addr,e)}function V1(i,e){i.uniform1uiv(this.addr,e)}function W1(i,e){i.uniform2uiv(this.addr,e)}function X1(i,e){i.uniform3uiv(this.addr,e)}function q1(i,e){i.uniform4uiv(this.addr,e)}function Y1(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);di(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Oh(S0):o=M0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Z1(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);di(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||T0,r[o])}function $1(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);di(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Oh(b0):o=w0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function J1(i,e,t){let n=this.cache,s=e.length,r=zh(t,s);di(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||E0,r[o])}function K1(i){switch(i){case 5126:return L1;case 35664:return D1;case 35665:return N1;case 35666:return U1;case 35674:return F1;case 35675:return z1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return k1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return J1}}var $f=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I1(t.type)}},Jf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K1(t.type)}},Kf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Yf=/(\w+)(\])?(\[|\.)?/g;function r0(i,e){i.seq.push(e),i.map[e.id]=e}function j1(i,e,t){let n=i.name,s=n.length;for(Yf.lastIndex=0;;){let r=Yf.exec(n),o=Yf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){r0(t,c===void 0?new $f(a,i,e):new Jf(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new Kf(a),r0(t,p)),t=p}}}var go=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);j1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function o0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q1=37297,eS=0;function tS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var a0=new Qe;function iS(i){xt._getMatrix(a0,xt.workingColorSpace,i);let e=`mat3( ${a0.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function l0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+tS(i.getShaderSource(e),a)}else return r}function nS(i,e){let t=iS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sS={[Na]:"Linear",[Ua]:"Reinhard",[Fa]:"Cineon",[xr]:"ACESFilmic",[Oa]:"AgX",[Ba]:"Neutral",[za]:"Custom"};function rS(i,e){let t=sS[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uh=new L;function oS(){xt.getLuminanceCoefficients(Uh);let i=Uh.x.toFixed(4),e=Uh.y.toFixed(4),t=Uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function lS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ja(i){return i!==""}function c0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function h0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hS=/^[ \t]*#include +<([\w\d./]+)>/gm;function jf(i){return i.replace(hS,uS)}function uS(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jf(t)}var fS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(i){return i.replace(fS,dS)}function dS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function f0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var pS={[mr]:"SHADOWMAP_TYPE_PCF",[uo]:"SHADOWMAP_TYPE_VSM"};function mS(i){return pS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gS={[fo]:"ENVMAP_MODE_REFRACTION"};function xS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vS={[Mf]:"ENVMAP_BLENDING_MULTIPLY",[Tm]:"ENVMAP_BLENDING_MIX",[wm]:"ENVMAP_BLENDING_ADD"};function _S(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vS[i.combine]||"ENVMAP_BLENDING_NONE"}function yS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xS(t),p=_S(t),u=aS(t),d=lS(r),m=s.createProgram(),y,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ja).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ja).join(`
`),g.length>0&&(g+=`
`)):(y=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),g=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?gt.tonemapping_pars_fragment:"",t.toneMapping!==Zn?rS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,nS("linearToOutputTexel",t.outputColorSpace),oS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),o=jf(o),o=c0(o,t),o=h0(o,t),a=jf(a),a=c0(a,t),a=h0(a,t),o=u0(o),a=u0(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=f+y+o,S=f+g+a,x=o0(s,s.VERTEX_SHADER,v),M=o0(s,s.FRAGMENT_SHADER,S);s.attachShader(m,x),s.attachShader(m,M),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(x)||"",B=s.getShaderInfoLog(M)||"",D=I.trim(),k=N.trim(),X=B.trim(),O=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,x,M);else{let H=l0(s,x,"vertex"),Z=l0(s,M,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+H+`
`+Z)}else D!==""?Ye("WebGLProgram: Program Info Log:",D):(k===""||X==="")&&(ee=!1);ee&&(R.diagnostics={runnable:O,programLog:D,vertexShader:{log:k,prefix:y},fragmentShader:{log:X,prefix:g}})}s.deleteShader(x),s.deleteShader(M),_=new go(s,m),T=cS(s,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,Q1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eS++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=M,this}var MS=0,Qf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ed(e),t.set(e,n)),n}},ed=class{constructor(e){this.id=MS++,this.code=e,this.usedTimes=0}};function SS(i){return i===Bs||i===Xa||i===qa}function bS(i,e,t,n,s,r){let o=new eo,a=new Qf,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,T,C,R,I,N){let B=R.fog,D=I.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||k,X),ee=u[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=Z!==void 0?Z.length:0,Me=0;D.morphAttributes.position!==void 0&&(Me=1),D.morphAttributes.normal!==void 0&&(Me=2),D.morphAttributes.color!==void 0&&(Me=3);let Le,Y,K,ae;if(ee){let Ae=Jn[ee];Le=Ae.vertexShader,Y=Ae.fragmentShader}else{Le=_.vertexShader,Y=_.fragmentShader;let Ae=a.getVertexShaderStage(_),Lt=a.getFragmentShaderStage(_);a.update(_,Ae,Lt),K=Ae.id,ae=Lt.id}let ue=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),we=I.isInstancedMesh===!0,nt=I.isBatchedMesh===!0,Be=!!_.map,Je=!!_.matcap,rt=!!O,ne=rt&&O.isPMREMTexture===!0,ge=!!_.aoMap,pe=!!_.lightMap,Pe=!!_.bumpMap&&_.wireframe===!1,Se=!!_.normalMap,et=!!_.displacementMap,Oe=!!_.emissiveMap,ut=!!_.metalnessMap,dt=!!_.roughnessMap,yt=_.anisotropy>0,z=_.clearcoat>0,Ht=_.diffuseRoughness>0,at=_.dispersion>0,Ct=_.retroreflectivity>0,xe=_.iridescence>0,Nt=_.sheen>0,He=_.transmission>0,qe=yt&&!!_.anisotropyMap,P=z&&!!_.clearcoatMap,w=z&&!!_.clearcoatNormalMap,G=z&&!!_.clearcoatRoughnessMap,ce=Ht&&!!_.diffuseRoughnessMap,ie=xe&&!!_.iridescenceMap,fe=xe&&!!_.iridescenceThicknessMap,ve=Nt&&!!_.sheenColorMap,$=Nt&&!!_.sheenRoughnessMap,j=!!_.specularMap,de=!!_.specularColorMap,U=!!_.specularIntensityMap,te=He&&!!_.transmissionMap,J=He&&!!_.thicknessMap,be=!!_.gradientMap,me=!!_.alphaMap,ye=_.alphaTest>0,We=!!_.alphaHash,pt=!!_.extensions,he=Zn;_.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(he=i.toneMapping);let Xe=ne?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ft={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Le,fragmentShader:Y,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:nt,batchingColor:nt&&I._colorsTexture!==null,instancing:we,instancingColor:we&&I.instanceColor!==null,instancingMorph:we&&I.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Be,matcap:Je,envMap:rt,envMapMode:rt&&O.mapping,envMapPMREM:ne,envMapMaxLod:ne?Xe.length-1:null,envMapSize:ne?Xe[0].width:null,aoMap:ge,lightMap:pe,bumpMap:Pe,normalMap:Se,displacementMap:et,emissiveMap:Oe,normalMapObjectSpace:Se&&_.normalMapType===Cm,normalMapTangentSpace:Se&&_.normalMapType===Ya,packedNormalMap:Se&&_.normalMapType===Ya&&SS(_.normalMap.format),metalnessMap:ut,roughnessMap:dt,anisotropy:yt,anisotropyMap:qe,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Ht,diffuseRoughnessMap:ce,dispersion:at,retroreflection:Ct,iridescence:xe,iridescenceMap:ie,iridescenceThicknessMap:fe,sheen:Nt,sheenColorMap:ve,sheenRoughnessMap:$,specularMap:j,specularColorMap:de,specularIntensityMap:U,transmission:He,transmissionMap:te,thicknessMap:J,gradientMap:be,opaque:_.transparent===!1&&_.blending===Os&&_.alphaToCoverage===!1,alphaMap:me,alphaTest:ye,alphaHash:We,combine:_.combine,mapUv:Be&&d(_.map.channel),aoMapUv:ge&&d(_.aoMap.channel),lightMapUv:pe&&d(_.lightMap.channel),bumpMapUv:Pe&&d(_.bumpMap.channel),normalMapUv:Se&&d(_.normalMap.channel),displacementMapUv:et&&d(_.displacementMap.channel),emissiveMapUv:Oe&&d(_.emissiveMap.channel),metalnessMapUv:ut&&d(_.metalnessMap.channel),roughnessMapUv:dt&&d(_.roughnessMap.channel),anisotropyMapUv:qe&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:j&&d(_.specularMap.channel),specularColorMapUv:de&&d(_.specularColorMap.channel),specularIntensityMapUv:U&&d(_.specularIntensityMap.channel),transmissionMapUv:te&&d(_.transmissionMap.channel),thicknessMapUv:J&&d(_.thicknessMap.channel),alphaMapUv:me&&d(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Se||yt),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Be||me),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Me,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Be&&_.map.isVideoTexture===!0&&xt.getTransfer(_.map.colorSpace)===Rt,decodeVideoTextureEmissive:Oe&&_.emissiveMap.isVideoTexture===!0&&xt.getTransfer(_.emissiveMap.colorSpace)===Rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===oi,flipSided:_.side===Ti,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&_.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function y(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)T.push(C),T.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(T,_),f(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function f(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let T=u[_.type],C;if(T){let R=Jn[T];C=wi.clone(R.uniforms)}else C=_.uniforms;return C}function S(_,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new yS(i,T,_,s),c.push(C),h.set(T,C)),C}function x(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:x,releaseShaderCache:M,programs:c,dispose:E}}function ES(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function TS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function d0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function p0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,y,g,f){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:f},i[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=m,v.materialVariant=o(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=g,v.group=f),e++,v}function l(u,d,m,y,g,f,v){v.reversedDepth===!0&&(g=-g);let S=a(u,d,m,y,g,f);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(u,d,m,y,g,f){let v=a(u,d,m,y,g,f);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||TS),n.length>1&&n.sort(d||d0),s.length>1&&s.sort(d||d0)}function p(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function wS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new p0,i.set(n,[o])):s>=r.length?(o=new p0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function AS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new ze};break;case"SpotLight":t={position:new L,direction:new L,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function RS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var CS=0;function PS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function IS(i){let e=new AS,t=RS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new je,o=new je;function a(c){let h=0,p=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,m=0,y=0,g=0,f=0,v=0,S=0,x=0,M=0,E=0,_=0,T=0,C=0,R=0;c.sort(PS);for(let N=0,B=c.length;N<B;N++){let D=c[N],k=D.color,X=D.intensity,O=D.distance,ee=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Bs?ee=D.shadow.map.texture:ee=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*X,p+=k.g*X,u+=k.b*X;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],X);R++}else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=ee;let Me=Z.getViewportCount();for(let Le=0;Le<Me;Le++)n.sunShadowMatrix[y+Le]=Z.getMatrix(Le),n.sunShadowCascade[y+Le]=Z._cascadeData[Le];y+=Me,m++}n.sun[d]=H,d++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=ee,n.directionalShadowMatrix[g]=D.shadow.matrix,M++}n.directional[g]=H,g++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(k).multiplyScalar(X),H.distance=O,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[v]=H;let Z=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,Z.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=Z.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=ee,_++}v++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(k).multiplyScalar(X),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=H,S++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=ee,n.pointShadowMatrix[f]=D.shadow.matrix,E++}n.point[f]=H,f++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(X),H.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[x]=H,x++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==f||I.spotLength!==v||I.rectAreaLength!==S||I.hemiLength!==x||I.numSunShadows!==m||I.numDirectionalShadows!==M||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=S,n.point.length=f,n.hemi.length=x,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.sunLength=d,I.directionalLength=g,I.pointLength=f,I.spotLength=v,I.rectAreaLength=S,I.hemiLength=x,I.numSunShadows=m,I.numDirectionalShadows=M,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=R,n.version=CS++)}function l(c,h){let p=0,u=0,d=0,m=0,y=0,g=0,f=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let x=c[v];if(x.isSunLight){let M=n.sun[p];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(f),p++}else if(x.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),u++}else if(x.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),m++}else if(x.isRectAreaLight){let M=n.rectArea[y];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(f),o.identity(),r.copy(x.matrixWorld),r.premultiply(f),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(f),d++}else if(x.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(f),g++}}}return{setup:a,setupView:l,state:n}}function m0(i){let e=new IS(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){n.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function LS(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new m0(i),e.set(s,[a])):r>=o.length?(a=new m0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var DS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NS=`uniform sampler2D shadow_pass;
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
}`,US=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],FS=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],g0=new je,$a=new L,Zf=new L;function zS(i,e,t){let n=new Ls,s=new oe,r=new oe,o=new Gt,a=new Dc,l=new Nc,c={},h=t.maxTextureSize,p={[zs]:Ti,[Ti]:zs,[oi]:oi},u=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:DS,fragmentShader:NS}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Et;m.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new se(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let f=this.type;this.render=function(E,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===hm&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(yi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=f!==this.type;B&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=E.length;D<k;D++){let X=E[D],O=X.shadow;if(O===void 0){Ye("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ee=O.getFrameExtents();s.multiply(ee),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,O.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===uo){if(X.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Vt(s.x,s.y,{format:Bs,type:Kt,minFilter:Fi,magFilter:Fi,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new Tn(s.x,s.y,fn),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=us,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ti,O.map.depthTexture.magFilter=ti}else X.isPointLight?(O.map=new Ka(s.x),O.map.depthTexture=new la(s.x,Rn)):(O.map=new Vt(s.x,s.y),O.map.depthTexture=new Tn(s.x,s.y,Rn)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=us,this.type===mr?(O.map.depthTexture.compareFunction=H?Pf:Cf,O.map.depthTexture.minFilter=Fi,O.map.depthTexture.magFilter=Fi):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ti,O.map.depthTexture.magFilter=ti);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Z=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,T);let Q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:T.layers;for(let Me=0;Me<Z;Me++){let Le=O.getCamera(Me);if(X.isPointLight){let Y=O.camera,K=O.matrix,ae=X.distance||Y.far;ae!==Y.far&&(Y.far=ae,Y.updateProjectionMatrix()),$a.setFromMatrixPosition(X.matrixWorld),Y.position.copy($a),Zf.copy(Y.position),Zf.add(US[Me]),Y.up.copy(FS[Me]),Y.lookAt(Zf),Y.updateMatrixWorld(),K.makeTranslation(-$a.x,-$a.y,-$a.z),g0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(g0,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(O.map),i.clear());let Y=O.getViewport(Me);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(o)}n=O.getFrustum(Me),x(_,T,Le,X,Q,this.type)}O.isPointLightShadow!==!0&&this.type===uo&&v(O,T),O.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,I)};function v(E,_){let T=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Vt(s.x,s.y,{format:Bs,type:Kt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,T,u,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,T,d,y,null)}function S(E,_,T,C){let R=null,I=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)R=I;else if(R=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=R.uuid,B=_.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let k=D[B];k===void 0&&(k=R.clone(),D[B]=k,_.addEventListener("dispose",M)),R=k}if(R.visible=_.visible,R.wireframe=_.wireframe,C===uo?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:p[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=T}return R}function x(E,_,T,C,R,I){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===uo)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let D=e.update(E),k=E.material;if(Array.isArray(k)){let X=D.groups;for(let O=0,ee=X.length;O<ee;O++){let H=X[O],Z=k[H.materialIndex];if(Z&&Z.visible){let Q=S(E,Z,C,I);E.onBeforeShadow(i,E,_,T,D,Q,H),i.renderBufferDirect(T,null,D,Q,E,H),E.onAfterShadow(i,E,_,T,D,Q,H)}}}else if(k.visible){let X=S(E,k,C,I);E.onBeforeShadow(i,E,_,T,D,X,null),i.renderBufferDirect(T,null,D,X,E,null),E.onAfterShadow(i,E,_,T,D,X,null)}}let B=E.children;for(let D=0,k=B.length;D<k;D++)x(B[D],_,T,C,R,I)}function M(E){E.target.removeEventListener("dispose",M);for(let T in c){let C=c[T],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function OS(i,e){function t(){let U=!1,te=new Gt,J=null,be=new Gt(0,0,0,0);return{setMask:function(me){J!==me&&!U&&(i.colorMask(me,me,me,me),J=me)},setLocked:function(me){U=me},setClear:function(me,ye,We,pt,he){he===!0&&(me*=pt,ye*=pt,We*=pt),te.set(me,ye,We,pt),be.equals(te)===!1&&(i.clearColor(me,ye,We,pt),be.copy(te))},reset:function(){U=!1,J=null,be.set(-1,0,0,0)}}}function n(){let U=!1,te=!1,J=null,be=null,me=null;return{setReversed:function(ye){if(te!==ye){let We=e.get("EXT_clip_control");ye?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),te=ye;let pt=me;me=null,this.setClear(pt)}},getReversed:function(){return te},setTest:function(ye){ye?le(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(ye){J!==ye&&!U&&(i.depthMask(ye),J=ye)},setFunc:function(ye){if(te&&(ye=km[ye]),be!==ye){switch(ye){case uc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case dc:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case pc:i.depthFunc(i.EQUAL);break;case mc:i.depthFunc(i.GEQUAL);break;case gc:i.depthFunc(i.GREATER);break;case xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ye}},setLocked:function(ye){U=ye},setClear:function(ye){me!==ye&&(me=ye,te&&(ye=1-ye),i.clearDepth(ye))},reset:function(){U=!1,J=null,be=null,me=null,te=!1}}}function s(){let U=!1,te=null,J=null,be=null,me=null,ye=null,We=null,pt=null,he=null;return{setTest:function(Xe){U||(Xe?le(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Xe){te!==Xe&&!U&&(i.stencilMask(Xe),te=Xe)},setFunc:function(Xe,ft,Ae){(J!==Xe||be!==ft||me!==Ae)&&(i.stencilFunc(Xe,ft,Ae),J=Xe,be=ft,me=Ae)},setOp:function(Xe,ft,Ae){(ye!==Xe||We!==ft||pt!==Ae)&&(i.stencilOp(Xe,ft,Ae),ye=Xe,We=ft,pt=Ae)},setLocked:function(Xe){U=Xe},setClear:function(Xe){he!==Xe&&(i.clearStencil(Xe),he=Xe)},reset:function(){U=!1,te=null,J=null,be=null,me=null,ye=null,We=null,pt=null,he=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},p={},u={},d=new WeakMap,m=[],y=null,g=!1,f=null,v=null,S=null,x=null,M=null,E=null,_=null,T=new ze(0,0,0),C=0,R=!1,I=null,N=null,B=null,D=null,k=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ee=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=ee>=1):H.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=ee>=2);let Z=null,Q={},Me=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Y=new Gt().fromArray(Me),K=new Gt().fromArray(Le);function ae(U,te,J,be){let me=new Uint8Array(4),ye=i.createTexture();i.bindTexture(U,ye),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<J;We++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(te+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ye}let ue={};ue[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(Jr),Pe(!1),Se(gf),le(i.CULL_FACE),ge(yi);function le(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function we(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function nt(U,te){return u[U]!==te?(i.bindFramebuffer(U,te),u[U]=te,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=te),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Be(U,te){let J=m,be=!1;if(U){J=d.get(te),J===void 0&&(J=[],d.set(te,J));let me=U.textures;if(J.length!==me.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,We=me.length;ye<We;ye++)J[ye]=i.COLOR_ATTACHMENT0+ye;J.length=me.length,be=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,be=!0);be&&i.drawBuffers(J)}function Je(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let rt={[un]:i.FUNC_ADD,[um]:i.FUNC_SUBTRACT,[fm]:i.FUNC_REVERSE_SUBTRACT};rt[dm]=i.MIN,rt[pm]=i.MAX;let ne={[gr]:i.ZERO,[mm]:i.ONE,[gm]:i.SRC_COLOR,[_f]:i.SRC_ALPHA,[ym]:i.SRC_ALPHA_SATURATE,[Da]:i.DST_COLOR,[La]:i.DST_ALPHA,[xm]:i.ONE_MINUS_SRC_COLOR,[yf]:i.ONE_MINUS_SRC_ALPHA,[_m]:i.ONE_MINUS_DST_COLOR,[vm]:i.ONE_MINUS_DST_ALPHA,[Mm]:i.CONSTANT_COLOR,[Sm]:i.ONE_MINUS_CONSTANT_COLOR,[bm]:i.CONSTANT_ALPHA,[Em]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(U,te,J,be,me,ye,We,pt,he,Xe){if(U===yi){g===!0&&(we(i.BLEND),g=!1);return}if(g===!1&&(le(i.BLEND),g=!0),U!==Yc){if(U!==f||Xe!==R){if((v!==un||M!==un)&&(i.blendEquation(i.FUNC_ADD),v=un,M=un),Xe)switch(U){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFunc(i.ONE,i.ONE);break;case xf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",U);break}else switch(U){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xf:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vf:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",U);break}S=null,x=null,E=null,_=null,T.set(0,0,0),C=0,f=U,R=Xe}return}me=me||te,ye=ye||J,We=We||be,(te!==v||me!==M)&&(i.blendEquationSeparate(rt[te],rt[me]),v=te,M=me),(J!==S||be!==x||ye!==E||We!==_)&&(i.blendFuncSeparate(ne[J],ne[be],ne[ye],ne[We]),S=J,x=be,E=ye,_=We),(pt.equals(T)===!1||he!==C)&&(i.blendColor(pt.r,pt.g,pt.b,he),T.copy(pt),C=he),f=U,R=!1}function pe(U,te){U.side===oi?we(i.CULL_FACE):le(i.CULL_FACE);let J=U.side===Ti;te&&(J=!J),Pe(J),U.blending===Os&&U.transparent===!1?ge(yi):ge(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let be=U.stencilWrite;a.setTest(be),be&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function Se(U){U!==lm?(le(i.CULL_FACE),U!==N&&(U===gf?i.cullFace(i.BACK):U===cm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),N=U}function et(U){U!==B&&(O&&i.lineWidth(U),B=U)}function Oe(U,te,J){U?(le(i.POLYGON_OFFSET_FILL),(D!==te||k!==J)&&(D=te,k=J,o.getReversed()&&(te=-te,J=-J),i.polygonOffset(te,J))):we(i.POLYGON_OFFSET_FILL)}function ut(U){U?le(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function dt(U){U===void 0&&(U=i.TEXTURE0+X-1),Z!==U&&(i.activeTexture(U),Z=U)}function yt(U,te,J){J===void 0&&(Z===null?J=i.TEXTURE0+X-1:J=Z);let be=Q[J];be===void 0&&(be={type:void 0,texture:void 0},Q[J]=be),(be.type!==U||be.texture!==te)&&(Z!==J&&(i.activeTexture(J),Z=J),i.bindTexture(U,te||ue[U]),be.type=U,be.texture=te)}function z(){let U=Q[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ht(){try{i.compressedTexImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function Ct(){try{i.texSubImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function xe(){try{i.texSubImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function qe(){try{i.texStorage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function P(){try{i.texStorage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function w(){try{i.texImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function G(){try{i.texImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function ce(U){return p[U]!==void 0?p[U]:i.getParameter(U)}function ie(U,te){p[U]!==te&&(i.pixelStorei(U,te),p[U]=te)}function fe(U){Y.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Y.copy(U))}function ve(U){K.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function $(U,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let be=J.get(U);be===void 0&&(be=i.getUniformBlockIndex(te,U.name),i.uniformBlockBinding(te,be,be),J.set(U,be))}function j(U,te,J){let me=c.get(te).get(U);l[me]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,J),l[me]=J)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Z=null,Q={},u={},l={},d=new WeakMap,m=[],y=null,g=!1,f=null,v=null,S=null,x=null,M=null,E=null,_=null,T=new ze(0,0,0),C=0,R=!1,I=null,N=null,B=null,D=null,k=null,Y.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:we,bindFramebuffer:nt,drawBuffers:Be,useProgram:Je,setBlending:ge,setMaterial:pe,setFlipSided:Pe,setCullFace:Se,setLineWidth:et,setPolygonOffset:Oe,setScissorTest:ut,activeTexture:dt,bindTexture:yt,unbindTexture:z,compressedTexImage2D:Ht,compressedTexImage3D:at,texImage2D:w,texImage3D:G,pixelStorei:ie,getParameter:ce,updateUBOMapping:$,uniformBlockBinding:j,texStorage2D:qe,texStorage3D:P,texSubImage2D:Ct,texSubImage3D:xe,compressedTexSubImage2D:Nt,compressedTexSubImage3D:He,scissor:fe,viewport:ve,reset:de}}function BS(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,p=new Set,u,d=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,w){return g?new OffscreenCanvas(P,w):ta("canvas")}function v(P,w,G){let ce=1,ie=qe(P);if((ie.width>G||ie.height>G)&&(ce=G/Math.max(ie.width,ie.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let fe=Math.floor(ce*ie.width),ve=Math.floor(ce*ie.height);u===void 0&&(u=f(fe,ve));let $=w?f(fe,ve):u;return $.width=fe,$.height=ve,$.getContext("2d").drawImage(P,0,0,fe,ve),Ye("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+fe+"x"+ve+")."),$}else return"data"in P&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function S(P){return P.generateMipmaps}function x(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,w,G,ce,ie,fe=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ve;ce&&(ve=e.get("EXT_texture_norm16"),ve||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8),G===i.UNSIGNED_SHORT&&ve&&($=ve.R16_EXT),G===i.SHORT&&ve&&($=ve.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),w===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8),G===i.UNSIGNED_SHORT&&ve&&($=ve.RG16_EXT),G===i.SHORT&&ve&&($=ve.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&ve&&($=ve.RGB16_EXT),G===i.SHORT&&ve&&($=ve.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){let j=fe?ea:xt.getTransfer(ie);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=j===Rt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ve&&($=ve.RGBA16_EXT),G===i.SHORT&&ve&&($=ve.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(P,w){let G;return P?w===null||w===Rn||w===ms?G=i.DEPTH24_STENCIL8:w===fn?G=i.DEPTH32F_STENCIL8:w===po&&(G=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Rn||w===ms?G=i.DEPTH_COMPONENT24:w===fn?G=i.DEPTH_COMPONENT32F:w===po&&(G=i.DEPTH_COMPONENT16),G}function T(P,w){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==ti&&P.minFilter!==Fi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function C(P){let w=new WeakRef(P);n.get(P).__ref=w,m.add(w),y.register(P,w,w)}function R(P){let w=n.get(P).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function I(P){B(P.target)}function N(P){D(P.target)}function B(P){P.removeEventListener("dispose",I),R(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&p.delete(P)}function D(P){P.removeEventListener("dispose",N),R(P),ee(P)}function k(){for(let P of m){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):B(w))}m.clear(),p.clear()}function X(P){let w=n.get(P);if(w.__webglInit===void 0)return;let G=P.source,ce=d.get(G);if(ce){let ie=ce[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&O(P),Object.keys(ce).length===0&&d.delete(G)}n.remove(P)}function O(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let G=P.source,ce=d.get(G);delete ce[w.__cacheKey],o.memory.textures--}function ee(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&B(G),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let fe=0;fe<w.__webglFramebuffer[ie].length;fe++)i.deleteFramebuffer(w.__webglFramebuffer[ie][fe]);else i.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)i.deleteFramebuffer(w.__webglFramebuffer[ie]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ce=P.textures;for(let ie=0,fe=ce.length;ie<fe;ie++){let ve=n.get(ce[ie]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(ce[ie])}n.remove(P)}let H=0;function Z(){H=0}function Q(){return H}function Me(P){H=P}function Le(){let P=H;return P>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function Y(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function K(P,w){let G=n.get(P);if(P.isVideoTexture&&Nt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let ce=P.image;if(ce===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(G,P,w);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function ae(P,w){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){pe(G,P,w);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function ue(P,w){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){pe(G,P,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function le(P,w){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Pe(G,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let we={[Vi]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[vc]:i.MIRRORED_REPEAT},nt={[ti]:i.NEAREST,[Am]:i.NEAREST_MIPMAP_NEAREST,[ka]:i.NEAREST_MIPMAP_LINEAR,[Fi]:i.LINEAR,[Jc]:i.LINEAR_MIPMAP_NEAREST,[ps]:i.LINEAR_MIPMAP_LINEAR},Be={[Im]:i.NEVER,[If]:i.ALWAYS,[Lm]:i.LESS,[Cf]:i.LEQUAL,[Dm]:i.EQUAL,[Pf]:i.GEQUAL,[Nm]:i.GREATER,[Um]:i.NOTEQUAL};function Je(P,w){if(w.type===fn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Fi||w.magFilter===Jc||w.magFilter===ka||w.magFilter===ps||w.minFilter===Fi||w.minFilter===Jc||w.minFilter===ka||w.minFilter===ps)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,we[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,we[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,we[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,nt[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ti||w.minFilter!==ka&&w.minFilter!==ps||w.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function rt(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I),C(w));let ce=w.source,ie=d.get(ce);ie===void 0&&(ie={},d.set(ce,ie));let fe=Y(w);if(fe!==P.__cacheKey){ie[fe]===void 0&&(ie[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[fe].usedTimes++;let ve=ie[P.__cacheKey];ve!==void 0&&(ie[P.__cacheKey].usedTimes--,ve.usedTimes===0&&O(w)),P.__cacheKey=fe,P.__webglTexture=ie[fe].texture}return G}function ne(P,w,G){return Math.floor(Math.floor(P/G)/w)}function ge(P,w,G,ce){let fe=P.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,ce,w.data);else{fe.sort((U,te)=>U.start-te.start);let ve=0;for(let U=1;U<fe.length;U++){let te=fe[ve],J=fe[U],be=te.start+te.count,me=ne(J.start,w.width,4),ye=ne(te.start,w.width,4);J.start<=be+1&&me===ye&&ne(J.start+J.count-1,w.width,4)===me?te.count=Math.max(te.count,J.start+J.count-te.start):(++ve,fe[ve]=J)}fe.length=ve+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let U=0,te=fe.length;U<te;U++){let J=fe[U],be=Math.floor(J.start/4),me=Math.ceil(J.count/4),ye=be%w.width,We=Math.floor(be/w.width),pt=me,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,ye,We,pt,he,G,ce,w.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function pe(P,w,G){let ce=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=i.TEXTURE_3D);let ie=rt(P,w),fe=w.source;t.bindTexture(ce,P.__webglTexture,i.TEXTURE0+G);let ve=n.get(fe);if(fe.version!==ve.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let he=xt.getPrimaries(xt.workingColorSpace),Xe=w.colorSpace===gs?null:xt.getPrimaries(w.colorSpace),ft=w.colorSpace===gs||he===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=v(w.image,!1,s.maxTextureSize);j=He(w,j);let de=r.convert(w.format,w.colorSpace),U=r.convert(w.type),te=E(w.internalFormat,de,U,w.normalized,w.colorSpace,w.isVideoTexture);Je(ce,w);let J,be=w.mipmaps,me=w.isVideoTexture!==!0,ye=ve.__version===void 0||ie===!0,We=fe.dataReady,pt=T(w,j);if(w.isDepthTexture)te=_(w.format===Cn,w.type),ye&&(me?t.texStorage2D(i.TEXTURE_2D,1,te,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,de,U,null));else if(w.isDataTexture)if(be.length>0){me&&ye&&t.texStorage2D(i.TEXTURE_2D,pt,te,be[0].width,be[0].height);for(let he=0,Xe=be.length;he<Xe;he++)J=be[he],me?We&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,de,U,J.data):t.texImage2D(i.TEXTURE_2D,he,te,J.width,J.height,0,de,U,J.data);w.generateMipmaps=!1}else me?(ye&&t.texStorage2D(i.TEXTURE_2D,pt,te,j.width,j.height),We&&ge(w,j,de,U)):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,de,U,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){me&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,te,be[0].width,be[0].height,j.depth);for(let he=0,Xe=be.length;he<Xe;he++)if(J=be[he],w.format!==tn)if(de!==null)if(me){if(We)if(w.layerUpdates.size>0){let ft=Hf(J.width,J.height,w.format,w.type);for(let Ae of w.layerUpdates){let Lt=J.data.subarray(Ae*ft/J.data.BYTES_PER_ELEMENT,(Ae+1)*ft/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ae,J.width,J.height,1,de,Lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,j.depth,de,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,te,J.width,J.height,j.depth,0,J.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,j.depth,de,U,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,te,J.width,J.height,j.depth,0,de,U,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{me&&ye&&t.texStorage2D(i.TEXTURE_2D,pt,te,be[0].width,be[0].height);for(let he=0,Xe=be.length;he<Xe;he++)J=be[he],w.format!==tn?de!==null?me?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,de,J.data):t.compressedTexImage2D(i.TEXTURE_2D,he,te,J.width,J.height,0,J.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?We&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,de,U,J.data):t.texImage2D(i.TEXTURE_2D,he,te,J.width,J.height,0,de,U,J.data)}else if(w.isDataArrayTexture)if(me){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,te,j.width,j.height,j.depth),We)if(w.layerUpdates.size>0){let he=Hf(j.width,j.height,w.format,w.type);for(let Xe of w.layerUpdates){let ft=j.data.subarray(Xe*he/j.data.BYTES_PER_ELEMENT,(Xe+1)*he/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,j.width,j.height,1,de,U,ft)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,de,U,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,j.width,j.height,j.depth,0,de,U,j.data);else if(w.isData3DTexture)me?(ye&&t.texStorage3D(i.TEXTURE_3D,pt,te,j.width,j.height,j.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,de,U,j.data)):t.texImage3D(i.TEXTURE_3D,0,te,j.width,j.height,j.depth,0,de,U,j.data);else if(w.isFramebufferTexture){if(ye)if(me)t.texStorage2D(i.TEXTURE_2D,pt,te,j.width,j.height);else{let he=j.width,Xe=j.height;for(let ft=0;ft<pt;ft++)t.texImage2D(i.TEXTURE_2D,ft,te,he,Xe,0,de,U,null),he>>=1,Xe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let he=i.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),j.parentNode!==he){he.appendChild(j),p.add(w),he.onpaint=Xe=>{let ft=Xe.changedElements;for(let Ae of p)ft.includes(Ae.image)&&(Ae.needsUpdate=!0)},he.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let ft=i.RGBA,Ae=i.RGBA,Lt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ft,Ae,Lt,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(me&&ye){let he=qe(be[0]);t.texStorage2D(i.TEXTURE_2D,pt,te,he.width,he.height)}for(let he=0,Xe=be.length;he<Xe;he++)J=be[he],me?We&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,de,U,J):t.texImage2D(i.TEXTURE_2D,he,te,de,U,J);w.generateMipmaps=!1}else if(me){if(ye){let he=qe(j);t.texStorage2D(i.TEXTURE_2D,pt,te,he.width,he.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,U,j)}else t.texImage2D(i.TEXTURE_2D,0,te,de,U,j);S(w)&&w.mipmapsAutoUpdate===!0&&x(ce),ve.__version=fe.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Pe(P,w,G){if(w.image.length!==6)return;let ce=rt(P,w),ie=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let fe=n.get(ie);if(ie.version!==fe.__version||ce===!0){t.activeTexture(i.TEXTURE0+G);let ve=xt.getPrimaries(xt.workingColorSpace),$=w.colorSpace===gs?null:xt.getPrimaries(w.colorSpace),j=w.colorSpace===gs||ve===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let de=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,te=[];for(let Ae=0;Ae<6;Ae++)!de&&!U?te[Ae]=v(w.image[Ae],!0,s.maxCubemapSize):te[Ae]=U?w.image[Ae].image:w.image[Ae],te[Ae]=He(w,te[Ae]);let J=te[0],be=r.convert(w.format,w.colorSpace),me=r.convert(w.type),ye=E(w.internalFormat,be,me,w.normalized,w.colorSpace),We=w.isVideoTexture!==!0,pt=fe.__version===void 0||ce===!0,he=ie.dataReady,Xe=T(w,J);Je(i.TEXTURE_CUBE_MAP,w);let ft;if(w.isDepthTexture){if(ye=_(w.format===Cn,w.type),pt)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,J.width,J.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,J.width,J.height,0,be,me,null)}else if(de){We&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ye,J.width,J.height);for(let Ae=0;Ae<6;Ae++){ft=te[Ae].mipmaps;for(let Lt=0;Lt<ft.length;Lt++){let gi=ft[Lt];w.format!==tn?be!==null?We?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt,0,0,gi.width,gi.height,be,gi.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt,ye,gi.width,gi.height,0,gi.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt,0,0,gi.width,gi.height,be,me,gi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt,ye,gi.width,gi.height,0,be,me,gi.data)}}}else{if(ft=w.mipmaps,We&&pt){ft.length>0&&Xe++;let Ae=qe(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ye,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(U){We?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,te[Ae].width,te[Ae].height,be,me,te[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,te[Ae].width,te[Ae].height,0,be,me,te[Ae].data);for(let Lt=0;Lt<ft.length;Lt++){let Es=ft[Lt].image[Ae].image;We?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt+1,0,0,Es.width,Es.height,be,me,Es.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt+1,ye,Es.width,Es.height,0,be,me,Es.data)}}else{We?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,be,me,te[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,be,me,te[Ae]);for(let Lt=0;Lt<ft.length;Lt++){let gi=ft[Lt];We?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt+1,0,0,be,me,gi.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt+1,ye,be,me,gi.image[Ae])}}}S(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),fe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Se(P,w,G,ce,ie,fe){let ve=r.convert(G.format,G.colorSpace),$=r.convert(G.type),j=E(G.internalFormat,ve,$,G.normalized,G.colorSpace),de=n.get(w),U=n.get(G);if(U.__renderTarget=w,!de.__hasExternalTextures){let te=Math.max(1,w.width>>fe),J=Math.max(1,w.height>>fe);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,fe,j,te,J,w.depth,0,ve,$,null):t.texImage2D(ie,fe,j,te,J,0,ve,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ie,U.__webglTexture,0,Ct(w)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ie,U.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(P,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let ce=w.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,fe=_(w.stencilBuffer,ie),ve=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),fe,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,fe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,P)}else{let ce=w.textures;for(let ie=0;ie<ce.length;ie++){let fe=ce[ie],ve=r.convert(fe.format,fe.colorSpace),$=r.convert(fe.type),j=E(fe.internalFormat,ve,$,fe.normalized,fe.colorSpace);xe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(P,w,G){let ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(w.depthTexture);ie.__renderTarget=w;let fe=ce?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||fe.width!==w.width||fe.height!==w.height)&&(fe.width=w.width,fe.height=w.height,w.depthTexture.needsUpdate=!0),ce?le(w.depthTexture,0):K(w.depthTexture,0);let ve=ie.__webglTexture,$=Ct(w),j=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,de=w.depthTexture.format===Cn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===us)xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,j,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,de,j,ve,0);else if(w.depthTexture.format===Cn)xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,j,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,de,j,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(P){let w=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ce=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=ce}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ce=0;ce<6;ce++)Oe(w.__webglFramebuffer[ce],P,ce);else P.texture.mipmaps.length>0?Oe(w.__webglFramebuffer[0],P,0):Oe(w.__webglFramebuffer,P,0);else if(G){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=i.createRenderbuffer(),et(w.__webglDepthbuffer[ce],P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,fe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),et(w.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(P,w,G){let ce=n.get(P);w!==void 0&&Se(ce.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ut(P)}function yt(P){let w=P.texture,G=n.get(P),ce=n.get(w);P.addEventListener("dispose",N),C(P);let ie=P.textures,fe=P.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=w.version,o.memory.textures++),fe){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[$][j]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ve)for(let $=0,j=ie.length;$<j;$++){let de=n.get(ie[$]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&xe(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<ie.length;$++){let j=ie[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let de=r.convert(j.format,j.colorSpace),U=r.convert(j.type),te=E(j.internalFormat,de,U,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),J=Ct(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,te,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),et(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Je(i.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Se(G.__webglFramebuffer[$][j],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else Se(G.__webglFramebuffer[$],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let $=0,j=ie.length;$<j;$++){let de=ie[$],U=n.get(de),te=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,U.__webglTexture),Je(te,de),Se(G.__webglFramebuffer,P,de,i.COLOR_ATTACHMENT0+$,te,0),S(de)&&x(te)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ce.__webglTexture),Je($,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Se(G.__webglFramebuffer[j],P,w,i.COLOR_ATTACHMENT0,$,j);else Se(G.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,$,0);S(w)?x($):w.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ut(P)}function z(P){let w=P.textures;for(let G=0,ce=w.length;G<ce;G++){let ie=w[G];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let fe=M(P),ve=n.get(ie).__webglTexture;t.bindTexture(fe,ve),x(fe),t.unbindTexture()}}}let Ht=[];function at(P){if(P.samples>0){if(xe(P)===!1){let w=P.textures,G=P.width,ce=P.height,ie=i.COLOR_BUFFER_BIT,fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(P),$=w.length>1;if($)for(let de=0;de<w.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let de=0;de<w.length;de++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[de]);let U=n.get(w[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,G,ce,0,0,G,ce,ie,i.NEAREST),l===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+de),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ht.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let de=0;de<w.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ve.__webglColorRenderbuffer[de]);let U=n.get(w[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ct(P){return Math.min(s.maxSamples,P.samples)}function xe(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Nt(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function He(P,w){let G=P.colorSpace,ce=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Qo&&G!==gs&&(xt.getTransfer(G)===Rt?(ce!==tn||ie!==Li)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",G)),w}function qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=Z,this.getTextureUnits=Q,this.setTextureUnits=Me,this.setTexture2D=K,this.setTexture2DArray=ae,this.setTexture3D=ue,this.setTextureCube=le,this.rebindTextures=dt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=xe,this.dispose=k}function kS(i,e){function t(n,s=gs){let r,o=xt.getTransfer(s);if(n===Li)return i.UNSIGNED_BYTE;if(n===jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bf)return i.BYTE;if(n===Ef)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Kt)return i.HALF_FLOAT;if(n===Af)return i.ALPHA;if(n===Rf)return i.RGB;if(n===tn)return i.RGBA;if(n===us)return i.DEPTH_COMPONENT;if(n===Cn)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===th)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===ih)return i.RG_INTEGER;if(n===nh)return i.RGBA_INTEGER;if(n===Ha||n===Ga||n===Va||n===Wa)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sh||n===rh||n===oh||n===ah)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lh||n===ch||n===hh||n===uh||n===fh||n===Xa||n===dh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lh||n===ch)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uh)return r.COMPRESSED_R11_EAC;if(n===fh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return r.COMPRESSED_RG11_EAC;if(n===dh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ph||n===mh||n===gh||n===xh||n===vh||n===_h||n===yh||n===Mh||n===Sh||n===bh||n===Eh||n===Th||n===wh||n===Ah)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ph)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_h)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Th)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ah)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rh||n===Ch||n===Ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rh)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ih||n===Lh||n===qa||n===Dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ih)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var HS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GS=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:HS,fragmentShader:GS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new se(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,u=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new td,f={},v=t.getContextAttributes(),S=null,x=null,M=[],E=[],_=new oe,T=null,C=null,R=new Ei;R.viewport=new Gt;let I=new Ei;I.viewport=new Gt;let N=[R,I],B=new Xc,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=M[Y];return K===void 0&&(K=new to,M[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=M[Y];return K===void 0&&(K=new to,M[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=M[Y];return K===void 0&&(K=new to,M[Y]=K),K.getHandSpace()};function X(Y){let K=E.indexOf(Y.inputSource);if(K===-1)return;let ae=M[K];ae!==void 0&&(ae.update(Y.inputSource,Y.frame,c||o),ae.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",ee);for(let Y=0;Y<M.length;Y++){let K=E[Y];K!==null&&(E[Y]=null,M[Y].disconnect(K))}D=null,k=null,g.reset();for(let Y in f)delete f[Y];if(e.setRenderTarget(S),d=null,u=null,p=null,s=null,x=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",O),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ue=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?Cn:us,ue=v.stencil?ms:Rn);let we={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(we),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Vt(u.textureWidth,u.textureHeight,{format:tn,type:Li,depthTexture:new Tn(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Vt(d.framebufferWidth,d.framebufferHeight,{format:tn,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(Y){for(let K=0;K<Y.removed.length;K++){let ae=Y.removed[K],ue=E.indexOf(ae);ue>=0&&(E[ue]=null,M[ue].disconnect(ae))}for(let K=0;K<Y.added.length;K++){let ae=Y.added[K],ue=E.indexOf(ae);if(ue===-1){for(let we=0;we<M.length;we++)if(we>=E.length){E.push(ae),ue=we;break}else if(E[we]===null){E[we]=ae,ue=we;break}if(ue===-1)break}let le=M[ue];le&&le.connect(ae)}}function H(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,ae=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),B.near=I.near=R.near=K,B.far=I.far=R.far=ae,(D!==B.near||k!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,k=B.far),B.layers.mask=Y.layers.mask|6,R.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let ue=Y.parent,le=B.cameras;H(B,ue);for(let we=0;we<le.length;we++)H(le[we],ue);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),Z(Y,B,ue)};function Z(Y,K,ae){ae===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(ae.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=rr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(Y){return f[Y]};let Q=null;function Me(Y,K){if(h=K.getViewerPose(c||o),m=K,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ue=!1;ae.length!==B.cameras.length&&(B.cameras.length=0,ue=!0);for(let Be=0;Be<ae.length;Be++){let Je=ae[Be],rt=null;if(d!==null)rt=d.getViewport(Je);else{let ge=p.getViewSubImage(u,Je);rt=ge.viewport,Be===0&&(e.setRenderTargetTextures(x,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(x))}let ne=N[Be];ne===void 0&&(ne=new Ei,ne.layers.enable(Be),ne.viewport=new Gt,N[Be]=ne),ne.matrix.fromArray(Je.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Je.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(rt.x,rt.y,rt.width,rt.height),Be===0&&(B.matrix.copy(ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ue===!0&&B.cameras.push(ne)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let Be=p.getDepthInformation(ae[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,s.renderState)}if(le&&le.includes("camera-access")&&y){e.state.unbindTexture(),p=n.getBinding();for(let Be=0;Be<ae.length;Be++){let Je=ae[Be].camera;if(Je){let rt=f[Je];rt||(rt=new ca,f[Je]=rt);let ne=p.getCameraImage(Je);rt.sourceTexture=ne}}}}for(let ae=0;ae<M.length;ae++){let ue=E[ae],le=M[ae];ue!==null&&le!==void 0&&le.update(ue,K,c||o)}Q&&Q(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let Le=new x0;Le.setAnimationLoop(Me),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}},VS=new je,A0=new Qe;A0.set(-1,0,0,0,1,0,0,0,1);function WS(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Of(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,v,S,x){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),p(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&d(g,f,x)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,v,S):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ti&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ti&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let v=e.get(f),S=v.envMap,x=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(VS.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(A0),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=S*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function p(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function d(g,f,v){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ti&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let v=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function XS(i,e,t,n){let s={},r={};function o(v,S){let x=S.program;n.uniformBlockBinding(v,x,s[v.id])}function a(v,S){let x=s[v.id];x===void 0&&(m(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",g));let M=S.program;n.updateUBOMapping(v,M);let E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let S=i.createBuffer(),x=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,x,M),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],x=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,_=x.length;E<_;E++){let T=x[E];if(Array.isArray(T))for(let C=0,R=T.length;C<R;C++)h(T[C],E,C,M);else h(T,E,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,x,M){if(u(v,S,x,M)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let C=0;C<_.length;C++){let R=_[C],I=y(R,!0);p(R,v.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function p(v,S,x){typeof v=="number"||typeof v=="boolean"?S[x]=v:v.isMatrix3?(S[x]=v.elements[0],S[x+1]=v.elements[1],S[x+2]=v.elements[2],S[x+3]=0,S[x+4]=v.elements[3],S[x+5]=v.elements[4],S[x+6]=v.elements[5],S[x+7]=0,S[x+8]=v.elements[6],S[x+9]=v.elements[7],S[x+10]=v.elements[8],S[x+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-x),x):v.toArray(S,x)}function u(v,S,x,M){let E=v.value,_=S+"_"+x;if(Array.isArray(E)){M[_]===void 0&&(M[_]=[]);let T=M[_],C=!1;for(let R=0;R<E.length;R++)d(E[R],T,R)===!0&&(C=!0);return C}return d(E,M,_)}function d(v,S,x){if(S[x]===void 0)return typeof v=="number"||typeof v=="boolean"?S[x]=v:ArrayBuffer.isView(v)?S[x]=v.slice():S[x]=v.clone(),!0;{let M=S[x];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return S[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function m(v){let S=v.uniforms,x=0,M=16;for(let _=0,T=S.length;_<T;_++){let C=Array.isArray(S[_])?S[_]:[S[_]];for(let R=0,I=C.length;R<I;R++){let N=C[R],B=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(S[_])||Array.isArray(N.value),k=x;for(let O=0,ee=B.length;O<ee;O++){let H=B[O],Z=y(H,D),Q=x%M,Me=Q%Z.boundary,Le=Q+Me;x+=Me,Le!==0&&M-Le<Z.storage&&(x+=M-Le),O===0&&(k=x),x+=Z.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((x-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let E=x%M;return E>0&&(x+=M-E),v.__size=x,v.__cache={},this}function y(v,S){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(v){let S=v.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:f}}var qS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function YS(){return $n===null&&($n=new fs(qS,16,16,Bs,Kt),$n.name="DFG_LUT",$n.minFilter=Fi,$n.magFilter=Fi,$n.wrapS=Hn,$n.wrapT=Hn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Fh=class{constructor(e={}){let{canvas:t=zm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Li}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=d,g=new Set([nh,ih,th]),f=new Set([Li,Rn,po,ms,jc,Qc]),v=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,E=null,_=[],T=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,B=null,D=null,k=null;this._outputColorSpace=ui;let X=0,O=0,ee=null,H=-1,Z=null,Q=new Gt,Me=new Gt,Le=null,Y=new ze(0),K=0,ae=t.width,ue=t.height,le=1,we=null,nt=null,Be=new Gt(0,0,ae,ue),Je=new Gt(0,0,ae,ue),rt=!1,ne=new Ls,ge=new bc,pe=!1,Pe=!1,Se=new je,et=new L,Oe=new Gt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function yt(){return ee===null?le:1}let z=n;function Ht(A,F){return t.getContext(A,F)}let at,Ct,xe,Nt,He,qe,P,w,G,ce,ie,fe,ve,$,j,de,U,te,J,be,me,ye,We;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),z===null){let F="webgl2";if(z=Ht(F,A),z===null)throw Ht(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(A){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ke("WebGLRenderer: "+A.message),A}function pt(){at=new s1(z),at.init(),me=new kS(z,at),Ct=new YM(z,at,e,me),xe=new OS(z,at),Ct.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),B=z.createFramebuffer(),D=z.createFramebuffer(),k=z.createFramebuffer(),Nt=new a1(z),He=new ES,qe=new BS(z,at,xe,He,Ct,me,Nt),P=new n1(R),w=new c_(z),ye=new XM(z,w),G=new r1(z,w,Nt,ye),ce=new c1(z,G,w,ye,Nt),te=new l1(z,Ct,qe),j=new ZM(He),ie=new bS(R,P,at,Ct,ye,j),fe=new WS(R,He),ve=new wS,$=new LS(at),U=new WM(R,P,xe,ce,m,l),de=new zS(R,ce,Ct),We=new XS(z,Nt,Ct,xe),J=new qM(z,at,Nt),be=new o1(z,at,Nt),Nt.programs=ie.programs,R.capabilities=Ct,R.extensions=at,R.properties=He,R.renderLists=ve,R.shadowMap=de,R.state=xe,R.info=Nt}y!==Li&&(C=new u1(y,t.width,t.height,a,s,r));let he=new id(R,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=at.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=at.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(A){A!==void 0&&(le=A,this.setSize(ae,ue,!1))},this.getSize=function(A){return A.set(ae,ue)},this.setSize=function(A,F,q=!0){if(he.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=A,ue=F,t.width=Math.floor(A*le),t.height=Math.floor(F*le),q===!0&&(t.style.width=A+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(ae*le,ue*le).floor()},this.setDrawingBufferSize=function(A,F,q){ae=A,ue=F,le=q,t.width=Math.floor(A*q),t.height=Math.floor(F*q),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(y===Li){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(Be)},this.setViewport=function(A,F,q,V){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,F,q,V),xe.viewport(Q.copy(Be).multiplyScalar(yt()).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,F,q,V){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,F,q,V),xe.scissor(Me.copy(Je).multiplyScalar(yt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(A){xe.setScissorTest(rt=A)},this.setOpaqueSort=function(A){we=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,q=!0){let V=0;if(A){let W=!1;if(ee!==null){let Te=ee.texture.format;W=g.has(Te)}if(W){let Te=ee.texture.type,Ne=f.has(Te),Ee=U.getClearColor(),Ce=U.getClearAlpha(),ke=Ee.r,st=Ee.g,Mt=Ee.b;Ne?(v[0]=ke,v[1]=st,v[2]=Mt,v[3]=Ce,z.clearBufferuiv(z.COLOR,0,v)):(S[0]=ke,S[1]=st,S[2]=Mt,S[3]=Ce,z.clearBufferiv(z.COLOR,0,S))}else V|=z.COLOR_BUFFER_BIT}F&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),U.dispose(),ve.dispose(),$.dispose(),qe.dispose(),He.dispose(),P.dispose(),ce.dispose(),G.dispose(),ye.dispose(),We.dispose(),ie.dispose(),he.dispose(),he.removeEventListener("sessionstart",fp),he.removeEventListener("sessionend",dp),Ks.stop()};function Xe(A){A.preventDefault(),Df("WebGLRenderer: Context Lost."),I=!0}function ft(){Df("WebGLRenderer: Context Restored."),I=!1;let A=Nt.autoReset,F=de.enabled,q=de.autoUpdate,V=de.needsUpdate,W=de.type;pt(),Nt.autoReset=A,de.enabled=F,de.autoUpdate=q,de.needsUpdate=V,de.type=W}function Ae(A){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Lt(A){let F=A.target;F.removeEventListener("dispose",Lt),gi(F)}function gi(A){Es(A),He.remove(A)}function Es(A){let F=He.get(A).programs;F!==void 0&&(F.forEach(function(q){ie.releaseProgram(q)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,q,V,W,Te){F===null&&(F=ut);let Ne=W.isMesh&&W.matrixWorld.determinantAffine()<0,Ee=Px(A,F,q,V,W);xe.setMaterial(V,Ne);let Ce=q.index,ke=1;if(V.wireframe===!0){if(Ce=G.getWireframeAttribute(q),Ce===void 0)return;ke=2}let st=q.drawRange,Mt=q.attributes.position,Ue=st.start*ke,St=(st.start+st.count)*ke;Te!==null&&(Ue=Math.max(Ue,Te.start*ke),St=Math.min(St,(Te.start+Te.count)*ke)),Ce!==null?(Ue=Math.max(Ue,0),St=Math.min(St,Ce.count)):Mt!=null&&(Ue=Math.max(Ue,0),St=Math.min(St,Mt.count));let ni=St-Ue;if(ni<0||ni===1/0)return;ye.setup(W,V,Ee,q,Ce);let Ot,zt=J;if(Ce!==null&&(Ot=w.get(Ce),zt=be,zt.setIndex(Ot)),W.isMesh)V.wireframe===!0?(xe.setLineWidth(V.wireframeLinewidth*yt()),zt.setMode(z.LINES)):zt.setMode(z.TRIANGLES);else if(W.isLine){let Ri=V.linewidth;Ri===void 0&&(Ri=1),xe.setLineWidth(Ri*yt()),W.isLineSegments?zt.setMode(z.LINES):W.isLineLoop?zt.setMode(z.LINE_LOOP):zt.setMode(z.LINE_STRIP)}else W.isPoints?zt.setMode(z.POINTS):W.isSprite&&zt.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(at.get("WEBGL_multi_draw"))zt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ri=W._multiDrawStarts,Fe=W._multiDrawCounts,Ui=W._multiDrawCount,Pt=Ce?w.get(Ce).bytesPerElement:1,js=He.get(V).currentProgram.getUniforms();for(let Ci=0;Ci<Ui;Ci++)js.setValue(z,"_gl_DrawID",Ci),zt.render(Ri[Ci]/Pt,Fe[Ci])}else if(W.isInstancedMesh)zt.renderInstances(Ue,ni,W.count);else if(q.isInstancedBufferGeometry){let Ri=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Fe=Math.min(q.instanceCount,Ri);zt.renderInstances(Ue,ni,Fe)}else zt.render(Ue,ni)};function up(A,F,q,V){N!==null&&A.isNodeMaterial&&N.setObject(V,A),pe===!0&&j.setState(A,q,!1),A.transparent===!0&&A.side===oi&&A.forceSinglePass===!1?(A.side=Ti,A.needsUpdate=!0,Bo(A,F,V),A.side=zs,A.needsUpdate=!0,Bo(A,F,V),A.side=oi):Bo(A,F,V)}this.compile=function(A,F,q=null){q===null&&(q=A),N!==null&&N.renderStart(A,F,q),E=$.get(q),E.init(F),T.push(E),q.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),A!==q&&A.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),Pe=this.localClippingEnabled,pe=j.init(this.clippingPlanes,Pe),pe===!0&&j.setGlobalState(this.clippingPlanes,F),N!==null&&de.render(E.state.shadowsArray,q,F);let V=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Te=W.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){let Ee=Te[Ne];up(Ee,q,F,W),V.add(Ee)}else up(Te,q,F,W),V.add(Te)}),E=T.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(A,F,q=null){let V=this.compile(A,F,q);return new Promise(W=>{function Te(){if(V.forEach(function(Ne){let Ce=He.get(Ne).currentProgram;(Ce===void 0||Ce.isReady())&&V.delete(Ne)}),V.size===0){W(A);return}setTimeout(Te,10)}at.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ru=null;function Rx(A){Ru&&Ru(A)}function fp(){Ks.stop()}function dp(){Ks.start()}let Ks=new x0;Ks.setAnimationLoop(Rx),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(A){Ru=A,he.setAnimationLoop(A),A===null?Ks.stop():Ks.start()},he.addEventListener("sessionstart",fp),he.addEventListener("sessionend",dp),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(A,F);let q=he.enabled===!0&&he.isPresenting===!0,V=C!==null&&(ee===null||q)&&C.begin(R,ee);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,ee),E=$.get(A,T.length),E.init(F),E.state.textureUnits=qe.getTextureUnits(),T.push(E),Se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ge.setFromArrayCamera(F):ne.setFromProjectionMatrix(Se,cn,F.reversedDepth),Pe=this.localClippingEnabled,pe=j.init(this.clippingPlanes,Pe),M=ve.get(A,_.length),M.init(),_.push(M),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&Cu(Ne,F,-1/0,R.sortObjects)}Cu(A,F,0,R.sortObjects),M.finish(),N!==null&&N.updateLights(E.state.lightsArray),R.sortObjects===!0&&M.sort(we,nt),dt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,dt&&U.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),pe===!0&&j.beginShadows();let W=E.state.shadowsArray;if(de.render(W,A,F),pe===!0&&j.endShadows(),(V&&C.hasRenderPass())===!1){let Ne=M.opaque,Ee=M.transmissive;if(E.setupLights(),F.isArrayCamera){let Ce=F.cameras;if(Ee.length>0)for(let ke=0,st=Ce.length;ke<st;ke++){let Mt=Ce[ke];mp(Ne,Ee,A,Mt)}dt&&U.render(A);for(let ke=0,st=Ce.length;ke<st;ke++){let Mt=Ce[ke];pp(M,A,Mt,Mt.viewport)}}else Ee.length>0&&mp(Ne,Ee,A,F),dt&&U.render(A),pp(M,A,F)}ee!==null&&O===0&&(qe.updateMultisampleRenderTarget(ee),qe.updateRenderTargetMipmap(ee)),V&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),ye.resetDefaultState(),H=-1,Z=null,T.pop(),T.length>0?(E=T[T.length-1],qe.setTextureUnits(E.state.textureUnits),pe===!0&&j.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,N!==null&&N.renderEnd()};function Cu(A,F,q,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Ne=F.isArrayCamera?ge:ne;if(!A.frustumCulled||A.intersectsFrustum(Ne)){V&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Se);let Ee=ce.update(A),Ce=A.material;Ce.visible&&M.push(A,Ee,Ce,q,Oe.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Ne=F.isArrayCamera?ge:ne;if(!A.frustumCulled||A.intersectsFrustum(Ne)){let Ee=ce.update(A),Ce=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Oe.copy(Ee.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(Se)),Array.isArray(Ce)){let ke=Ee.groups;for(let st=0,Mt=ke.length;st<Mt;st++){let Ue=ke[st],St=Ce[Ue.materialIndex];St&&St.visible&&M.push(A,Ee,St,q,Oe.z,Ue,F)}}else Ce.visible&&M.push(A,Ee,Ce,q,Oe.z,null,F)}}}let Te=A.children;for(let Ne=0,Ee=Te.length;Ne<Ee;Ne++)Cu(Te[Ne],F,q,V)}function pp(A,F,q,V){let{opaque:W,transmissive:Te,transparent:Ne}=A;E.setupLightsView(q),pe===!0&&j.setGlobalState(R.clippingPlanes,q),V&&xe.viewport(Q.copy(V)),W.length>0&&Nl(W,F,q),Te.length>0&&Nl(Te,F,q),Ne.length>0&&Nl(Ne,F,q),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function mp(A,F,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Ue=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new Vt(1,1,{generateMipmaps:!0,type:Ue?Kt:Li,minFilter:ps,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Te=E.state.transmissionRenderTarget[V.id],Ne=V.viewport||Q;Te.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let Ee=R.getRenderTarget(),Ce=R.getActiveCubeFace(),ke=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(Y),K=R.getClearAlpha(),K<1&&R.setClearColor(16777215,.5),R.clear(),dt&&U.render(q);let st=R.toneMapping;R.toneMapping=Zn;let Mt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),pe===!0&&j.setGlobalState(R.clippingPlanes,V),Nl(A,q,V),qe.updateMultisampleRenderTarget(Te),qe.updateRenderTargetMipmap(Te),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let St=0,ni=F.length;St<ni;St++){let Ot=F[St],{object:zt,geometry:Ri,material:Fe,group:Ui}=Ot;if(Fe.side===oi&&zt.layers.test(V.layers)){let Pt=Fe.side;Fe.side=Ti,Fe.needsUpdate=!0,gp(zt,q,V,Ri,Fe,Ui),Fe.side=Pt,Fe.needsUpdate=!0,Ue=!0}}Ue===!0&&(qe.updateMultisampleRenderTarget(Te),qe.updateRenderTargetMipmap(Te))}R.setRenderTarget(Ee,Ce,ke),R.setClearColor(Y,K),Mt!==void 0&&(V.viewport=Mt),R.toneMapping=st}function Nl(A,F,q){let V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,Te=A.length;W<Te;W++){let Ne=A[W],{object:Ee,geometry:Ce,group:ke}=Ne,st=Ne.material;st.allowOverride===!0&&V!==null&&(st=V),Ee.layers.test(q.layers)&&gp(Ee,F,q,Ce,st,ke)}}function gp(A,F,q,V,W,Te){N!==null&&W.isNodeMaterial&&N.setObject(A,W),A.onBeforeRender(R,F,q,V,W,Te),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,F,q,V,A,Te),W.transparent===!0&&W.side===oi&&W.forceSinglePass===!1?(W.side=Ti,W.needsUpdate=!0,R.renderBufferDirect(q,F,V,W,A,Te),W.side=zs,W.needsUpdate=!0,R.renderBufferDirect(q,F,V,W,A,Te),W.side=oi):R.renderBufferDirect(q,F,V,W,A,Te),A.onAfterRender(R,F,q,V,W,Te)}function xp(A){let F=0;for(let q of A)q.texture!==null&&F++;return F}function Bo(A,F,q){F.isScene!==!0&&(F=ut);let V=He.get(A),W=E.state.lights,Te=E.state.shadowsArray,Ne=W.state.version,Ee=ie.getParameters(A,W.state,Te,F,q,E.state.lightProbeGridArray),Ce=ie.getProgramCacheKey(Ee),ke=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=P.get(A.envMap||V.environment,st),V.envMapRotation=V.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",Lt),ke=new Map,V.programs=ke,V.programVariants=new Map);let Mt=ke.get(Ce);if(Mt!==void 0){if(V.currentProgram===Mt&&V.lightsStateVersion===Ne)return _p(A,Ee),Mt}else Ee.uniforms=ie.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,q,Ee),A.onBeforeCompile(Ee,R),Mt=ie.acquireProgram(Ee,Ce),ke.set(Ce,Mt),V.uniforms=Ee.uniforms;let Ue=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=j.uniform),_p(A,Ee),V.needsLights=Lx(A),V.lightsStateVersion=Ne,V.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.lightProbe.value=W.state.probe,Ue.sunLights.value=W.state.sun,Ue.sunLightShadows.value=W.state.sunShadow,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.sunShadowMatrix.value=W.state.sunShadowMatrix,Ue.sunShadowCascade.value=W.state.sunShadowCascade,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=xp(E.state.lightProbeGridArray),V.currentProgram=Mt,V.uniformsList=null,Mt}function Cx(A,F,q,V,W){let Te=He.get(A),Ne=Te.currentProgram.id+","+V+","+W,Ee=Te.programVariants.get(Ne);return Ee===void 0?(Ee=Bo(A,F,q),Te.programVariants.set(Ne,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=V,Te.toneMapping=W),Ee}function vp(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=go.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function _p(A,F){let q=He.get(A);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Px(A,F,q,V,W){F.isScene!==!0&&(F=ut),qe.resetTextureUnits();let Te=F.fog,Ne=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Ee=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:xt.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ke=P.get(V.envMap||Ne,Ce),st=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Mt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ue=!!q.morphAttributes.position,St=!!q.morphAttributes.normal,ni=!!q.morphAttributes.color,Ot=Zn;V.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ot=R.toneMapping);let zt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ri=zt!==void 0?zt.length:0,Fe=He.get(V),Ui=E.state.lights;if(pe===!0&&(Pe===!0||A!==Z)){let qt=A===Z&&V.id===H;j.setState(V,A,qt)}let Pt=!1,js=!1;V.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Ui.state.version||W.isBatchedMesh&&Fe.batching===!1||!W.isBatchedMesh&&Fe.batching===!0||W.isBatchedMesh&&Fe.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Fe.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Fe.instancing===!1||!W.isInstancedMesh&&Fe.instancing===!0||W.isSkinnedMesh&&Fe.skinning===!1||!W.isSkinnedMesh&&Fe.skinning===!0||W.isInstancedMesh&&Fe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Fe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Fe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Fe.instancingMorph===!1&&W.morphTexture!==null||Fe.envMap!==ke||V.fog===!0&&Fe.fog!==Te||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==j.numPlanes||Fe.numIntersection!==j.numIntersection)||Fe.vertexAlphas!==st||Fe.vertexTangents!==Mt||Fe.morphTargets!==Ue||Fe.morphNormals!==St||Fe.morphColors!==ni||Fe.morphTargetsCount!==Ri||Fe.numLightProbeGrids!==xp(E.state.lightProbeGridArray)?Pt=!0:(Fe.outputColorSpace!==Ee||Fe.toneMapping!==Ot)&&(js=!0):(Pt=!0,Fe.__version=V.version);let Ci=Fe.currentProgram;(Pt===!0||js===!0)&&(Ci=js===!0?Cx(V,F,W,Ee,Ot):Bo(V,F,W),N&&V.isNodeMaterial&&N.onUpdateProgram(V,Ci,Fe));let Ul=!1,Ts=!1,Qs=!1,At=Ci.getUniforms(),bi=Fe.uniforms;if(xe.useProgram(Ci.program)&&(Ul=!0,Ts=!0,Qs=!0),V.id!==H&&(H=V.id,Ts=!0),Ul||Z!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(z,"projectionMatrix",A.projectionMatrix),At.setValue(z,"viewMatrix",A.matrixWorldInverse);let xi=At.map.cameraPosition;xi!==void 0&&xi.setValue(z,et.setFromMatrixPosition(A.matrixWorld)),Ct.logarithmicDepthBuffer&&At.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&At.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Ts=!0,Qs=!0)}if(Fe.needsLights&&(Ui.state.sunShadowMap.length>0&&At.setValue(z,"sunShadowMap",Ui.state.sunShadowMap,qe),Ui.state.directionalShadowMap.length>0&&At.setValue(z,"directionalShadowMap",Ui.state.directionalShadowMap,qe),Ui.state.spotShadowMap.length>0&&At.setValue(z,"spotShadowMap",Ui.state.spotShadowMap,qe),Ui.state.pointShadowMap.length>0&&At.setValue(z,"pointShadowMap",Ui.state.pointShadowMap,qe)),W.isSkinnedMesh){At.setOptional(z,W,"bindMatrix"),At.setOptional(z,W,"bindMatrixInverse");let qt=W.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),At.setValue(z,"boneTexture",qt.boneTexture,qe))}W.isBatchedMesh&&(At.setOptional(z,W,"batchingTexture"),At.setValue(z,"batchingTexture",W._matricesTexture,qe),At.setOptional(z,W,"batchingIdTexture"),At.setValue(z,"batchingIdTexture",W._indirectTexture,qe),At.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&At.setValue(z,"batchingColorTexture",W._colorsTexture,qe));let _n=q.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&te.update(W,q,Ci),(Ts||Fe.receiveShadow!==W.receiveShadow)&&(Fe.receiveShadow=W.receiveShadow,At.setValue(z,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(bi.envMapIntensity.value=F.environmentIntensity),bi.dfgLUT!==void 0&&(bi.dfgLUT.value=YS()),Ts){if(At.setValue(z,"toneMappingExposure",R.toneMappingExposure),Fe.needsLights&&Ix(bi,Qs),Te&&V.fog===!0&&fe.refreshFogUniforms(bi,Te),fe.refreshMaterialUniforms(bi,V,le,ue,E.state.transmissionRenderTarget[A.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let qt=x,xi=0;for(let ss of E.state.lightProbeGridArray)ss.texture!==null&&(qt.textures[xi]=ss.texture,qt.min[xi]=ss.boundingBox.min,qt.max[xi]=ss.boundingBox.max,qt.resolution[xi]=ss.resolution,xi++);for(let ss in qt)qt[ss].length=xi;bi.probesSH.value=qt.textures,bi.probesMin.value=qt.min,bi.probesMax.value=qt.max,bi.probesResolution.value=qt.resolution}go.upload(z,vp(Fe),bi,qe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(go.upload(z,vp(Fe),bi,qe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&At.setValue(z,"center",W.center),At.setValue(z,"modelViewMatrix",W.modelViewMatrix),At.setValue(z,"normalMatrix",W.normalMatrix),At.setValue(z,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let qt=V.uniformsGroups;for(let xi=0,ss=qt.length;xi<ss;xi++){let Mp=qt[xi];We.update(Mp,Ci),We.bind(Mp,Ci)}}return Ci}function Ix(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Lx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(A,F,q){let V=He.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=F,He.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let q=He.get(A);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,q=0){ee=A,X=F,O=q;let V=null,W=!1,Te=!1;if(A){let Ee=He.get(A);if(Ee.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(z.FRAMEBUFFER,Ee.__webglFramebuffer),Q.copy(A.viewport),Me.copy(A.scissor),Le=A.scissorTest,xe.viewport(Q),xe.scissor(Me),xe.setScissorTest(Le),H=-1;return}else if(Ee.__webglFramebuffer===void 0)qe.setupRenderTarget(A);else if(Ee.__hasExternalTextures)qe.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let st=A.depthTexture;if(Ee.__boundDepthTexture!==st){if(st!==null&&He.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(A)}}let Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let ke=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?V=ke[F][q]:V=ke[F],W=!0):A.samples>0&&qe.useMultisampledRTT(A)===!1?V=He.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?V=ke[q]:V=ke,Q.copy(A.viewport),Me.copy(A.scissor),Le=A.scissorTest}else Q.copy(Be).multiplyScalar(le).floor(),Me.copy(Je).multiplyScalar(le).floor(),Le=rt;if(q!==0&&(V=B),xe.bindFramebuffer(z.FRAMEBUFFER,V)&&xe.drawBuffers(A,V),xe.viewport(Q),xe.scissor(Me),xe.setScissorTest(Le),W){let Ee=He.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,q)}else if(Te){let Ee=F;for(let Ce=0;Ce<A.textures.length;Ce++){let ke=He.get(A.textures[Ce]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ce,ke.__webglTexture,q,Ee)}}else if(A!==null&&q!==0){let Ee=He.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ee.__webglTexture,q)}H=-1};function yp(A){let F=He.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Ct.textureFormatReadable(A.format),F.__typeReadable=Ct.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,q,V,W,Te,Ne,Ee=0){if(!(A&&A.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ce=Ce[Ne],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){xe.bindFramebuffer(z.FRAMEBUFFER,Ce);try{let ke=A.textures[Ee],st=ke.format,Mt=ke.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ee);let Ue=yp(ke);if(Ue.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&q>=0&&q<=A.height-W&&z.readPixels(F,q,V,W,me.convert(st),me.convert(Mt),Te)}finally{let ke=ee!==null?He.get(ee).__webglFramebuffer:null;xe.bindFramebuffer(z.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,F,q,V,W,Te,Ne,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ce=Ce[Ne],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(F>=0&&F<=A.width-V&&q>=0&&q<=A.height-W){xe.bindFramebuffer(z.FRAMEBUFFER,Ce);let ke=A.textures[Ee],st=ke.format,Mt=ke.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ee);let Ue=yp(ke);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.bufferData(z.PIXEL_PACK_BUFFER,Te.byteLength,z.STREAM_READ),z.readPixels(F,q,V,W,me.convert(st),me.convert(Mt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let ni=ee!==null?He.get(ee).__webglFramebuffer:null;xe.bindFramebuffer(z.FRAMEBUFFER,ni);let Ot=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Bm(z,Ot,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Te),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(St),z.deleteSync(Ot),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,q=0){let V=Math.pow(2,-q),W=Math.floor(A.image.width*V),Te=Math.floor(A.image.height*V),Ne=F!==null?F.x:0,Ee=F!==null?F.y:0;qe.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,Ne,Ee,W,Te),xe.unbindTexture()},this.copyTextureToTexture=function(A,F,q=null,V=null,W=0,Te=0){let Ne,Ee,Ce,ke,st,Mt,Ue,St,ni,Ot=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(q!==null)Ne=q.max.x-q.min.x,Ee=q.max.y-q.min.y,Ce=q.isBox3?q.max.z-q.min.z:1,ke=q.min.x,st=q.min.y,Mt=q.isBox3?q.min.z:0;else{let At=Math.pow(2,-W);Ne=Math.floor(Ot.width*At),Ee=Math.floor(Ot.height*At),A.isDataArrayTexture?Ce=Ot.depth:A.isData3DTexture?Ce=Math.floor(Ot.depth*At):Ce=1,ke=0,st=0,Mt=0}V!==null?(Ue=V.x,St=V.y,ni=V.z):(Ue=0,St=0,ni=0);let zt=me.convert(F.format),Ri=me.convert(F.type),Fe;F.isData3DTexture?(qe.setTexture3D(F,0),Fe=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qe.setTexture2DArray(F,0),Fe=z.TEXTURE_2D_ARRAY):(qe.setTexture2D(F,0),Fe=z.TEXTURE_2D),xe.activeTexture(z.TEXTURE0),xe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),xe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),xe.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let Ui=xe.getParameter(z.UNPACK_ROW_LENGTH),Pt=xe.getParameter(z.UNPACK_IMAGE_HEIGHT),js=xe.getParameter(z.UNPACK_SKIP_PIXELS),Ci=xe.getParameter(z.UNPACK_SKIP_ROWS),Ul=xe.getParameter(z.UNPACK_SKIP_IMAGES);xe.pixelStorei(z.UNPACK_ROW_LENGTH,Ot.width),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ot.height),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,ke),xe.pixelStorei(z.UNPACK_SKIP_ROWS,st),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,Mt);let Ts=A.isDataArrayTexture||A.isData3DTexture,Qs=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let At=He.get(A),bi=He.get(F),_n=He.get(At.__renderTarget),qt=He.get(bi.__renderTarget);xe.bindFramebuffer(z.READ_FRAMEBUFFER,_n.__webglFramebuffer),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let xi=0;xi<Ce;xi++)Ts&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(A).__webglTexture,W,Mt+xi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.get(F).__webglTexture,Te,ni+xi)),z.blitFramebuffer(ke,st,ke+Ne,st+Ee,Ue,St,Ue+Ne,St+Ee,z.DEPTH_BUFFER_BIT,z.NEAREST);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||He.has(A)){let At=He.get(A),bi=He.get(F);xe.bindFramebuffer(z.READ_FRAMEBUFFER,D),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let _n=0;_n<Ce;_n++)Ts?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.__webglTexture,W,Mt+_n):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,W),Qs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bi.__webglTexture,Te,ni+_n):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bi.__webglTexture,Te),W!==0?z.blitFramebuffer(ke,st,ke+Ne,st+Ee,Ue,St,Ue+Ne,St+Ee,z.COLOR_BUFFER_BIT,z.NEAREST):Qs?z.copyTexSubImage3D(Fe,Te,Ue,St,ni+_n,ke,st,Ne,Ee):z.copyTexSubImage2D(Fe,Te,Ue,St,ke,st,Ne,Ee);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Qs?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Fe,Te,Ue,St,ni,Ne,Ee,Ce,zt,Ri,Ot.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Fe,Te,Ue,St,ni,Ne,Ee,Ce,zt,Ot.data):z.texSubImage3D(Fe,Te,Ue,St,ni,Ne,Ee,Ce,zt,Ri,Ot):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Te,Ue,St,Ne,Ee,zt,Ri,Ot.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Te,Ue,St,Ot.width,Ot.height,zt,Ot.data):z.texSubImage2D(z.TEXTURE_2D,Te,Ue,St,Ne,Ee,zt,Ri,Ot);xe.pixelStorei(z.UNPACK_ROW_LENGTH,Ui),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pt),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,js),xe.pixelStorei(z.UNPACK_SKIP_ROWS,Ci),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,Ul),Te===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Fe),xe.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?qe.setTextureCube(A,0):A.isData3DTexture?qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?qe.setTexture2DArray(A,0):qe.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){X=0,O=0,ee=null,xe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var b={scene:null,camera:null,renderer:null,time:0,hour:10,night:0,player:null,vehicles:[],peds:[],buildingMeshes:[],money:0,crime:0,wanted:0,lostTimer:0,progress:0,mission:null,noises:[],shake:0,started:!1,paused:!1,uiOpen:!1,pointScale:{value:600},plane:null,quality:"alta",helis:[],lastSeen:null,nearRob:null};var _o=class i extends se{constructor(){let e=i.SkyShader,t=new Ut({name:e.name,uniforms:wi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Ti,depthWrite:!1});super(new De(1,1,1),t),this.isSky=!0}};_o.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new L},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};function ai(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Et;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let p=i[h],u=0,d=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in p.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(p.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in p.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(p.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=p.index.count;else if(p.attributes.position!==void 0)m=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,p=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)p.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(p)}for(let h in r){let p=R0(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<p;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let m=R0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function R0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Jt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let p=l/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let y=h.getComponent(u,m);a.setComponent(u+p,m,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function C0(i,e=Math.PI/3){let t=i.index?i.toNonIndexed():i,n=t.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let x=0;x<s;x++)r[3*x+0]=n.getX(x),r[3*x+1]=n.getY(x),r[3*x+2]=n.getZ(x)}let o=Math.cos(e),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let x=0;x<l;x++){let M=9*x,E=r[M+0],_=r[M+1],T=r[M+2],C=r[M+3],R=r[M+4],I=r[M+5],N=r[M+6],B=r[M+7],D=r[M+8],k=N-C,X=B-R,O=D-I,ee=E-C,H=_-R,Z=T-I,Q=X*Z-O*H,Me=O*ee-k*Z,Le=k*H-X*ee,Y=1/(Math.sqrt(Q*Q+Me*Me+Le*Le)||1);c[3*x+0]=Q*Y,c[3*x+1]=Me*Y,c[3*x+2]=Le*Y}let h=new Int32Array(s),p=new Float64Array(s*3),u=1;for(;u<s*2;)u<<=1;let d=u-1,m=new Int32Array(u),y=0;for(let x=0;x<s;x++){let M=3*x,E=Math.trunc(r[M+0]*a),_=Math.trunc(r[M+1]*a),T=Math.trunc(r[M+2]*a),C=(Math.imul(E,73856093)^Math.imul(_,19349663)^Math.imul(T,83492791))&d;for(;;){let R=m[C];if(R===0){let N=3*y;p[N+0]=E,p[N+1]=_,p[N+2]=T,m[C]=y+1,h[x]=y++;break}let I=3*(R-1);if(p[I+0]===E&&p[I+1]===_&&p[I+2]===T){h[x]=R-1;break}C=C+1&d}}let g=new Int32Array(y+1);for(let x=0;x<s;x++)g[h[x]+1]++;for(let x=0;x<y;x++)g[x+1]+=g[x];let f=new Int32Array(s),v=g.slice(0,y);for(let x=0;x<l;x++){let M=3*x;f[v[h[M+0]]++]=x,f[v[h[M+1]]++]=x,f[v[h[M+2]]++]=x}let S=new Float32Array(s*3);for(let x=0;x<l;x++){let M=3*x,E=c[M+0],_=c[M+1],T=c[M+2];for(let C=0;C<3;C++){let R=M+C,I=h[R],N=0,B=0,D=0;for(let X=g[I],O=g[I+1];X<O;X++){let ee=3*f[X],H=c[ee+0],Z=c[ee+1],Q=c[ee+2];E*H+_*Z+T*Q>o&&(N+=H,B+=Z,D+=Q)}let k=1/(Math.sqrt(N*N+B*B+D*D)||1);S[3*R+0]=N*k,S[3*R+1]=B*k,S[3*R+2]=D*k}}return t.setAttribute("normal",new Jt(S,3,!1)),t}var it=(i,e,t)=>i<e?e:i>t?t:i,yo=(i,e,t)=>i+(e-i)*t,_e=(i,e)=>i+Math.random()*(e-i);var Pn=i=>i[Math.floor(Math.random()*i.length)];function ii(i){return isFinite(i)?(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI):0}function P0(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function nd(i,e,t){let n=it((t-i)/(e-i),0,1);return n*n*(3-2*n)}var jt=i=>"$"+Math.floor(i).toLocaleString("en-US");var ks=40,I0=1e3,od=new Map,ad=[],sd=0,L0=(i,e)=>(i+I0)*4096+(e+I0);function D0(i,e,t,n,s){i.s=0,ad.push(i);for(let r=Math.floor(e/ks);r<=Math.floor(n/ks);r++)for(let o=Math.floor(t/ks);o<=Math.floor(s/ks);o++){let a=L0(r,o),l=od.get(a);l||(l=[],od.set(a,l)),l.push(i)}return i}var In=(i,e,t,n,s=200)=>D0({t:0,x0:i,z0:e,x1:t,z1:n,h:s},i,e,t,n),Ln=(i,e,t,n=10)=>D0({t:1,x:i,z:e,r:t,h:n},i-t,e-t,i+t,e+t),rd=[];function ld(i,e,t){sd++,rd.length=0;for(let n=Math.floor((i-t)/ks);n<=Math.floor((i+t)/ks);n++)for(let s=Math.floor((e-t)/ks);s<=Math.floor((e+t)/ks);s++){let r=od.get(L0(n,s));if(r)for(let o of r)o.s!==sd&&(o.s=sd,rd.push(o))}return rd}function jn(i,e,t=0,n=null){let s=!1,r=0,o=0,a=ld(i.x,i.z,e+1);for(let l=0;l<a.length;l++){let c=a[l];if(!(t>c.h))if(c.t===0){let h=it(i.x,c.x0,c.x1),p=it(i.z,c.z0,c.z1),u=i.x-h,d=i.z-p,m=u*u+d*d;if(m<e*e){if(m>1e-8){let y=Math.sqrt(m),g=e-y;u/=y,d/=y,i.x+=u*g,i.z+=d*g,r+=u,o+=d}else{let y=i.x-c.x0,g=c.x1-i.x,f=i.z-c.z0,v=c.z1-i.z,S=Math.min(y,g,f,v);S===y?(i.x=c.x0-e,r-=1):S===g?(i.x=c.x1+e,r+=1):S===f?(i.z=c.z0-e,o-=1):(i.z=c.z1+e,o+=1)}s=!0}}else{let h=i.x-c.x,p=i.z-c.z,u=h*h+p*p,d=e+c.r;if(u<d*d&&u>1e-8){let m=Math.sqrt(u);h/=m,p/=m,i.x=c.x+h*d,i.z=c.z+p*d,r+=h,o+=p,s=!0}}}if(n){let l=Math.hypot(r,o)||1;n.hit=s,n.nx=r/l,n.nz=o/l}return s}function Bh(i,e,t=0){let n=ld(i,e,.1);for(let s of n)if(!(t>s.h)){if(s.t===0){if(i>s.x0&&i<s.x1&&e>s.z0&&e<s.z1)return s}else if((i-s.x)**2+(e-s.z)**2<s.r*s.r)return s}return null}function kh(i,e,t,n,s=1.5){let r=t-i,o=n-e,a=Math.hypot(r,o),l=ld((i+t)/2,(e+n)/2,a/2+1);for(let c=0;c<l.length;c++){let h=l[c];if(h.t!==0||s>h.h)continue;let p=.01,u=.99;if(Math.abs(r)<1e-9){if(i<=h.x0||i>=h.x1)continue}else{let d=(h.x0-i)/r,m=(h.x1-i)/r;if(d>m){let y=d;d=m,m=y}if(d>p&&(p=d),m<u&&(u=m),p>u)continue}if(Math.abs(o)<1e-9){if(e<=h.z0||e>=h.z1)continue}else{let d=(h.z0-e)/o,m=(h.z1-e)/o;if(d>m){let y=d;d=m,m=y}if(d>p&&(p=d),m<u&&(u=m),p>u)continue}return!1}return!0}var N0=new Map;function wt(i,e={}){let t=i+"|"+JSON.stringify(e),n=N0.get(t);return n||(n=new Ie({color:i,roughness:.75,...e}),N0.set(t,n)),n}var hd=new Map,Vh={tex:null,k:1};function ud(i){let e=hd.get(i);return e||(e=new lo({color:i,metalness:.4,roughness:.32,clearcoat:1,clearcoatRoughness:.04,envMap:Vh.tex,envMapIntensity:Vh.k}),hd.set(i,e)),e}function O0(i,e){Vh.tex=i,Vh.k=e;for(let t of hd.values())t.envMap=i,t.envMapIntensity=e;Mr.envMap=i,Mr.envMapIntensity=e*1.4}var B0=new Ie({color:1710618,roughness:1}),Mr=new lo({color:791580,metalness:.9,roughness:.06}),k0=new Ie({color:1381653,roughness:.95}),U0=new Ie({color:13159632,metalness:1,roughness:.25}),Xh=new Ie({color:16777215,emissive:16774877,emissiveIntensity:.6}),el=new Ie({color:5570560,emissive:16715792,emissiveIntensity:.8}),H0=new Ie({color:8912896,emissive:16719904,emissiveIntensity:3}),ZS=new Ie({color:13637656,roughness:.4,metalness:.3}),$S=new Ie({color:5593180,roughness:.35,metalness:.9}),JS=new Ie({color:15921906,roughness:.5}),F0=new Ie({color:855311,roughness:.55,metalness:.2}),qh=new Ie({color:3342336,emissive:16711680,emissiveIntensity:0}),Yh=new Ie({color:51,emissive:17663,emissiveIntensity:0}),z0=new Ie({color:2236962,roughness:.9}),KS=new Tt(.07,.07,.18,10).rotateX(Math.PI/2),jS=new De(.16,.1,.2),fd={super:{pts:[[-2.3,.32],[-2.35,.72],[-2.12,.92],[-1.1,1],[-.45,1.17],[.3,1.15],[1.25,.8],[2.15,.6],[2.35,.44],[2.28,.32]],win:[[-.95,.88],[.95,.87],[.3,1.12],[-.45,1.14]],wind:[[.32,1.14],[1.23,.81]],rear:[[-1.08,1],[-.47,1.16]],wheelR:.36,wf:1.45,wr:-1.45,head:[2.25,.55],tail:[-2.33,.75]},wedge:{pts:[[-2.3,.32],[-2.35,.8],[-2,.95],[-.9,1.02],[-.3,1.12],[.2,1.1],[1.4,.72],[2.35,.5],[2.4,.35],[2.3,.3]],win:[[-.8,.84],[1.05,.8],[.2,1.07],[-.3,1.09]],wind:[[.22,1.11],[1.38,.73]],rear:[[-.88,1.02],[-.32,1.12]],wheelR:.37,wf:1.5,wr:-1.42,head:[2.3,.45],tail:[-2.33,.82]},gt:{pts:[[-2.35,.34],[-2.4,.75],[-2.2,.95],[-1.3,1.02],[-.6,1.22],[.25,1.22],[.95,.92],[2.25,.72],[2.42,.5],[2.35,.34]],win:[[-1.15,.9],[.8,.9],[.22,1.18],[-.58,1.19]],wind:[[.27,1.22],[.93,.93]],rear:[[-1.28,1.03],[-.62,1.22]],wheelR:.37,wf:1.5,wr:-1.5,head:[2.33,.62],tail:[-2.38,.8]},sedan:{pts:[[-2.25,.38],[-2.3,.85],[-2.1,1],[-1.35,1.05],[-.9,1.48],[.45,1.5],[1.15,1.05],[2.2,.95],[2.32,.6],[2.25,.38]],win:[[-1.25,1.08],[1.05,1.08],[.42,1.45],[-.85,1.45]],wind:[[.47,1.5],[1.13,1.06]],rear:[[-1.33,1.07],[-.92,1.48]],wheelR:.36,wf:1.4,wr:-1.4,head:[2.27,.82],tail:[-2.27,.9]},hyper:{pts:[[-2.3,.3],[-2.38,.7],[-2.2,.88],[-1.2,.98],[-.5,1.15],[.35,1.13],[1.3,.78],[2.2,.55],[2.42,.42],[2.35,.3]],win:[[-.9,.9],[1,.86],[.35,1.1],[-.5,1.12]],wind:[[.37,1.12],[1.28,.79]],rear:[[-1.18,.98],[-.52,1.14]],wheelR:.38,wf:1.5,wr:-1.5,head:[2.32,.52],tail:[-2.36,.72]},coupe:{pts:[[-2.15,.36],[-2.22,.7],[-2,.9],[-1.2,1.12],[-.35,1.3],[.3,1.28],[1,.95],[2.05,.78],[2.2,.52],[2.12,.36]],win:[[-1.05,.98],[.95,.96],[.28,1.24],[-.35,1.26]],wind:[[.32,1.28],[.98,.96]],rear:[[-1.2,1.1],[-.38,1.28]],wheelR:.36,wf:1.3,wr:-1.3,head:[2.12,.74],tail:[-2.18,.8]},muscle:{pts:[[-2.4,.38],[-2.45,.85],[-2.25,1],[-1.3,1.06],[-.55,1.36],[.25,1.36],[.95,1.02],[2.3,.95],[2.45,.62],[2.38,.38]],win:[[-1.15,1.04],[.85,1],[.22,1.32],[-.52,1.32]],wind:[[.27,1.36],[.93,1.03]],rear:[[-1.28,1.07],[-.57,1.36]],wheelR:.38,wf:1.5,wr:-1.5,head:[2.4,.84],tail:[-2.42,.9]},suv:{pts:[[-2.35,.5],[-2.4,1.15],[-2.3,1.85],[-1.9,1.92],[.4,1.94],[.95,1.4],[2.2,1.28],[2.4,.95],[2.35,.5]],win:[[-2,1.3],[.9,1.3],[.38,1.86],[-1.95,1.86]],wind:[[.42,1.92],[.95,1.42]],rear:[[-2.36,1.32],[-2.3,1.82]],wheelR:.46,wf:1.55,wr:-1.55,head:[2.37,1.12],tail:[-2.38,1.35]},pickup:{pts:[[-2.7,.55],[-2.75,1.2],[-.75,1.2],[-.7,1.9],[.55,1.92],[1.15,1.35],[2.6,1.25],[2.72,.9],[2.65,.55]],win:[[-.6,1.38],[1,1.38],[.52,1.86],[-.62,1.86]],wind:[[.57,1.93],[1.13,1.37]],rear:null,wheelR:.45,wf:1.75,wr:-1.75,head:[2.67,1.05],tail:[-2.73,1]}},Wh={ferrino:{name:"Ferrino Rosso F8",profile:"super",color:13111342,maxSpeed:82,accel:21,brake:32,grip:9,steer:.5,hp:900,W:2},lambora:{name:"Lambora Toro V12",profile:"wedge",color:16106496,maxSpeed:88,accel:22,brake:34,grip:9.5,steer:.48,hp:900,W:2.05},aston:{name:"Aston Marlin DBX-11",profile:"gt",color:1006148,maxSpeed:78,accel:19,brake:30,grip:8.5,steer:.5,hp:1e3,W:1.95},tacona:{name:"Tacona 4x4",profile:"pickup",color:14278114,maxSpeed:54,accel:12,brake:24,grip:7,steer:.55,hp:1500,W:2},sedan:{name:"Sed\xE1n Caribe",profile:"sedan",color:null,maxSpeed:50,accel:11,brake:24,grip:7.5,steer:.55,hp:800,W:1.85},taxi:{name:"Taxi Tur\xEDstico",profile:"sedan",color:15909376,maxSpeed:50,accel:11,brake:24,grip:7.5,steer:.55,hp:800,W:1.85,taxi:!0},police:{name:"Patrulla",profile:"sedan",color:16054008,maxSpeed:86,accel:21,brake:34,grip:9.5,steer:.55,hp:1200,W:1.9,police:!0},policeSuv:{name:"Patrulla SWAT",profile:"suv",color:1382429,maxSpeed:78,accel:20,brake:32,grip:9,steer:.55,hp:2200,W:2.05,police:!0},veloce:{name:"Bugatta Veloce",profile:"hyper",color:1323115,maxSpeed:105,accel:26,brake:40,grip:10.5,steer:.46,hp:950,W:2.08},porsa:{name:"Porsa Carrera 9T",profile:"coupe",color:12567495,maxSpeed:87,accel:24,brake:38,grip:10.5,steer:.53,hp:900,W:1.9},mustango:{name:"Mustango GT500",profile:"muscle",color:2060241,maxSpeed:81,accel:21,brake:30,grip:7.6,steer:.5,hp:1150,W:1.98},rango:{name:"Rango Royal",profile:"suv",color:2237480,maxSpeed:62,accel:15,brake:26,grip:7.5,steer:.52,hp:1700,W:2.05},plane:{name:"Avioneta Cessa 172",plane:!0,hp:700,thrust:9.5,stall:20,maxSpeed:60},lancha:{name:"Lancha Caribe 32",boat:!0,color:16777215,maxSpeed:38,accel:9,brake:10,grip:2.2,steer:.9,hp:900,L:7.2,W:2.6,draft:.25},jetski:{name:"Moto Acu\xE1tica",boat:!0,color:16726832,maxSpeed:31,accel:13,brake:12,grip:3.2,steer:1.35,hp:400,L:3.2,W:1.2,draft:.12}};for(let i in Wh){let e=Wh[i];if(e.plane||e.boat)continue;let t=fd[e.profile],n=t.pts.map(s=>s[0]);e.L=Math.max(...n)-Math.min(...n),e.wheelR=t.wheelR}var QS=[2832981,9051164,14606046,1907997,5991283,3104058,10254908,3829413],cd=new Map;function eb(i,e){let t=i+e;if(cd.has(t))return cd.get(t);let n=fd[i],s=new qn;s.moveTo(n.pts[0][0],n.pts[0][1]),s.splineThru(n.pts.slice(1).map(K=>new oe(K[0],K[1])));let r=n.pts[n.pts.length-1][1],o=n.wheelR+.2;s.lineTo(n.wf+o,r),s.absarc(n.wf,r,o,0,Math.PI,!1),s.lineTo(n.wr+o,r),s.absarc(n.wr,r,o,0,Math.PI,!1),s.closePath();let a=.13,l=e-a*2,c=new ur(s,{depth:l,bevelEnabled:!0,bevelThickness:a,bevelSize:.09,bevelSegments:4,curveSegments:8});c.translate(0,0,-l/2),c.rotateY(-Math.PI/2);let h=n.pts.map(K=>K[0]),p=Math.max(...h),u=Math.min(...h),d=Math.min(...n.win.map(K=>K[1]))-.05,m=(K,ae)=>{let ue=1;K>d&&(ue-=Math.min(.2,(K-d)*.38));let le=ae>0?ae-(p-.75):u+.75-ae;return le>0&&(ue-=Math.pow(Math.min(1,le/.75),2)*.14),K<.55&&(ue-=(.55-K)*.06),ue},y=K=>{let ae=K.attributes.position;for(let ue=0;ue<ae.count;ue++)ae.setX(ue,ae.getX(ue)*m(ae.getY(ue),ae.getZ(ue)));return K};y(c),c.deleteAttribute("normal"),c=C0(c,.6);let g=new qn;g.moveTo(n.win[0][0],n.win[0][1]);for(let K=1;K<n.win.length;K++)g.lineTo(n.win[K][0],n.win[K][1]);g.closePath();let f=new ur(g,{depth:e+.02,bevelEnabled:!1});f.translate(0,0,-(e+.02)/2),f.rotateY(-Math.PI/2),y(f);let v=[f],S=(K,ae)=>{let ue=ae[0]-K[0],le=ae[1]-K[1],we=Math.hypot(ue,le),nt=new De(e-.28,.03,we).toNonIndexed(),Be=new je().makeRotationX(-Math.atan2(le,ue)),Je=ue/we,rt=-le/we;return Be.setPosition(0,(K[1]+ae[1])/2+Je*.1,(K[0]+ae[0])/2+rt*.1),nt.applyMatrix4(Be),y(nt)};v.push(S(n.wind[0],n.wind[1])),n.rear&&v.push(S(n.rear[0],n.rear[1]));let x=ai(v.map(K=>K.index?K.toNonIndexed():K));x.computeVertexNormals();let M=(K,ae,ue=.42)=>{let le=m(ae,K),we=(e/2-.36)*le,nt=K>0?1:-1,Be=new De(ue,.11,.14).toNonIndexed();Be.rotateY(-nt*.35),Be.translate(we,ae,K-nt*.02);let Je=new De(ue,.11,.14).toNonIndexed();return Je.rotateY(nt*.35),Je.translate(-we,ae,K-nt*.02),ai([Be,Je])},E=M(n.head[0],n.head[1]),_=M(n.tail[0],n.tail[1]),T=n.wheelR,C=new ya([[T*.66,-.15],[T*.93,-.16],[T*.99,-.13],[T,-.08],[T,.08],[T*.99,.13],[T*.93,.16],[T*.66,.15]].map(([K,ae])=>new oe(K,ae)),26).rotateZ(Math.PI/2),R=new Tt(T*.66,T*.66,.28,20,1,!0).rotateZ(Math.PI/2),I=[];for(let K of[-1,1]){let ae=new An(T*.64,.025,6,22).rotateY(Math.PI/2);ae.translate(K*.135,0,0),I.push(ae);let ue=new Tt(T*.14,T*.16,.06,10).rotateZ(Math.PI/2);ue.translate(K*.12,0,0),I.push(ue);for(let le=0;le<5;le++){let we=new De(.05,T*.56,.075);we.translate(0,T*.36,0),we.rotateX(le*Math.PI*2/5),we.translate(K*.12,0,0),I.push(we)}}let N=ai([C.toNonIndexed(),R.toNonIndexed()]),B=ai(I.map(K=>K.toNonIndexed())),D=ai([N,B],!0),k=new Tt(T*.52,T*.52,.04,18).rotateZ(Math.PI/2),X=new De(.1,T*.42,T*.3);X.translate(0,T*.36,T*.2);let O=["super","wedge","gt","hyper","coupe","muscle"].includes(i),ee=(K,ae,ue,le,we,nt)=>new De(K,ae,ue).translate(le,we,nt).toNonIndexed(),H=n.pts[0][1],Z=[ee(e*(O?.62:.5),O?.16:.24,.1,0,r+(O?.12:.3),p-.02),ee(e*.82,.16,.18,0,H+.08,u+.04)];O&&Z.push(ee(e*.8,.04,.3,0,r-.02,p-.12),ee(e*.7,.08,.35,0,r,u+.2)),(i==="wedge"||i==="super"||i==="hyper")&&Z.push(ee(e-.2,.05,.35,0,1.02,-2.1)),i==="muscle"&&Z.push(ee(e-.3,.04,.22,0,1.1,u+.2));let Q=n.wf-n.wr-o*2-.1;for(let K of[-1,1])Z.push(ee(.05,.12,Q,K*(e/2*m(r+.06,0)+.005),r+.06,(n.wf+n.wr)/2));let Me=ai(Z),Le=ai([ee(.46,.12,.02,0,r+.3,p+.03),ee(.46,.12,.02,0,r+.38,u-.03)]),Y={body:c,glass:x,heads:E,tails:_,wheel:D,disc:k,caliper:X,shapeF:m,front:p,rear:u,by:r,ar:o,trim:Me,plates:Le,sporty:O};return cd.set(t,Y),Y}function G0(i,e){let t=fd[i.profile],n=i.W,s=eb(i.profile,n),r=e??i.color??Pn(QS),o=new Dt,a=new Dt;o.add(a);let l=new se(s.body,ud(r));l.castShadow=!0,l.receiveShadow=!0,a.add(l);let c=new se(s.glass,Mr);a.add(c),a.add(new se(s.heads,Xh));let h=new se(s.tails,el);a.add(h);let p=s.sporty;a.add(new se(s.trim,F0),new se(s.plates,JS));let u=Math.max(...t.pts.map(f=>f[1]));if(i.police){let f=new Dt,v=new se(new De(.55,.14,.3),qh);v.position.x=.3;let S=new se(new De(.55,.14,.3),Yh);S.position.x=-.3,f.add(v,S),f.position.set(0,u+.08,-.2),a.add(f);let x=i.profile==="suv",M=new se(new De(n+.02,.18,3),wt(x?15921906:736657));M.position.set(0,x?1.05:.72,0),a.add(M)}if(i.taxi){let f=new se(new De(.7,.22,.3),wt(16777215,{emissive:16771488,emissiveIntensity:.4}));f.position.set(0,u+.12,-.2),a.add(f);let v=new se(new De(n+.02,.12,3.6),wt(1118481));v.position.set(0,.8,0),a.add(v)}if(i.profile==="pickup"){let f=new se(new De(n-.25,.02,1.8),z0);f.position.set(0,1.215,-1.75),a.add(f);let v=new se(new De(n-.1,.08,.08),z0);v.position.set(0,1.55,-.85),a.add(v)}let d=s.rear,m=t.pts[0][1];for(let f of[-1,1]){let v=new se(KS,U0);v.position.set(f*(n/2-.55),m+.12,d-.06),a.add(v);let S=t.wind[1][1]+.08,x=t.wind[1][0]-.15,M=new se(jS,ud(r));M.position.set(f*(n/2*s.shapeF(S,x)+.08),S,x),a.add(M)}let y=[],g=n/2-.12;for(let[f,v,S]of[[g,t.wf,!0],[-g,t.wf,!0],[g,t.wr,!1],[-g,t.wr,!1]]){let x=new Dt;x.position.set(f,t.wheelR,v);let M=new se(s.wheel,[k0,U0]);if(M.castShadow=!0,x.add(M),o.add(x),p||i.police){let E=new se(s.disc,$S);E.position.x=-Math.sign(f)*.02,x.add(E);let _=new se(s.caliper,p?ZS:F0);_.position.x=Math.sign(f)*.03,S||(_.rotation.x=Math.PI),x.add(_)}y.push({pivot:x,spin:M,front:S})}return{root:o,body:a,bodyMesh:l,wheels:y,color:r,tails:h}}function V0(){let i=new Dt,e=new Dt;e.position.y=1.25,i.add(e);let t=wt(16053492,{roughness:.4,metalness:.2}),n=wt(13111342,{roughness:.4}),s=new se(new Tt(.7,.3,7,14).rotateX(Math.PI/2),t);s.castShadow=!0,e.add(s);let r=new se(new wn(.35,.6,12).rotateX(Math.PI/2),wt(3355443));r.position.z=3.75,e.add(r);let o=new se(new Tt(.72,.5,3.5,14,1,!0).rotateX(Math.PI/2),n);o.position.set(0,-.05,.6),o.scale.set(1,.6,1),e.add(o);let a=new se(new Yn(.62,14,10),Mr);a.scale.set(1,.75,1.7),a.position.set(0,.45,1.3),e.add(a);let l=new se(new De(11,.14,1.6),t);l.position.set(0,.85,.9),l.castShadow=!0,e.add(l);for(let y of[-1,1]){let g=new se(new De(.6,.15,1.6),n);g.position.set(y*5.3,.85,.9),e.add(g);let f=new se(new De(.06,1.4,.12),t);f.position.set(y*1.6,.2,.9),f.rotation.z=y*.9,e.add(f)}let c=new se(new De(3.6,.1,1),t);c.position.set(0,.1,-3.2),e.add(c);let h=new se(new De(.1,1.5,1.1),n);h.position.set(0,.75,-3.25),h.rotation.x=-.3,e.add(h);let p=new Dt;p.position.z=4.05,e.add(p);let u=new se(new De(.14,2.2,.04),wt(2236962));p.add(u);let d=new se(new Ds(1.1,20),new _i({color:8947848,transparent:!0,opacity:.12,side:oi,depthWrite:!1}));p.add(d);let m=new Tt(.25,.25,.15,12).rotateZ(Math.PI/2);for(let[y,g]of[[0,2.4],[1.1,-.2],[-1.1,-.2]]){let f=new se(m,k0);f.position.set(y,-1,g),e.add(f);let v=new se(new De(.06,.6,.06),wt(6710886));v.position.set(y*.8,-.7,g),e.add(v)}return{root:i,body:e,prop:p,bodyMesh:s}}function W0(i=16777215){let e=new Dt,t=new qn;t.moveTo(-5,.6),t.lineTo(-5,2),t.lineTo(4,2),t.lineTo(6.5,2.3),t.lineTo(5,.6),t.lineTo(-4.5,0),t.closePath();let n=new se(new ur(t,{depth:3,bevelEnabled:!1}).translate(0,0,-1.5).rotateY(-Math.PI/2),wt(i,{roughness:.3}));n.castShadow=!0,e.add(n);let s=new se(new De(2.4,1.4,4),wt(16777215,{roughness:.3}));s.position.set(0,2.7,-.5),e.add(s);let r=new se(new De(2.45,.5,3.6),Mr);r.position.set(0,2.9,-.4),e.add(r);let o=new se(new De(3.05,.2,9),wt(745381));return o.position.set(0,1.6,.5),e.add(o),e}function X0(){let i=new Dt,e=new Dt;i.add(e);let t=wt(858922,{roughness:.4,metalness:.3}),n=wt(15921906,{roughness:.4}),s=new se(new ds(1.1,2.2,6,14).rotateX(Math.PI/2),t);s.scale.set(1,.95,1),s.castShadow=!0,e.add(s);let r=new se(new ds(1.12,1.4,4,14).rotateX(Math.PI/2),n);r.scale.set(1,.35,1),r.position.set(0,-.15,-.2),e.add(r);let o=new se(new Yn(1,14,10),Mr);o.scale.set(.95,.75,1),o.position.set(0,.2,1.3),e.add(o);let a=new se(new Tt(.18,.4,4.6,10).rotateX(Math.PI/2),t);a.position.set(0,.35,-3.6),e.add(a);let l=new se(new De(.1,1.2,.8),t);l.position.set(0,.9,-5.7),e.add(l);let c=new se(new De(.05,1.4,.12),wt(2236962));c.position.set(.18,.9,-5.7),e.add(c);for(let g of[-1,1]){let f=new se(new Tt(.06,.06,3.4).rotateX(Math.PI/2),wt(3355443));f.position.set(g*.9,-1.35,0),e.add(f);for(let v of[-.8,.8]){let S=new se(new De(.06,.5,.06),wt(3355443));S.position.set(g*.85,-1.1,v),e.add(S)}}let h=new se(new Tt(.12,.12,.5),wt(2236962));h.position.y=1.2,e.add(h);let p=new Dt;p.position.y=1.45,e.add(p);for(let g=0;g<4;g++){let f=new se(new De(.3,.05,5.2),wt(1710618));f.position.z=2.6;let v=new Dt;v.rotation.y=g*Math.PI/2,v.add(f),p.add(v)}let u=new se(new Ds(5.3,28).rotateX(-Math.PI/2),new _i({color:2236962,transparent:!0,opacity:.12,depthWrite:!1}));p.add(u);let d=new se(new De(.25,.1,.25),qh);d.position.set(.5,-1,1.2),e.add(d);let m=new se(new De(.25,.1,.25),Yh);m.position.set(-.5,-1,1.2),e.add(m);let y=new se(new wn(6,40,20,1,!0).translate(0,-20,0),new _i({color:16774864,transparent:!0,opacity:0,depthWrite:!1,blending:Wi,side:oi}));return y.position.set(0,-1.2,1.5),i.add(y),y.raycast=()=>{},u.raycast=()=>{},{root:i,body:e,rotor:p,bodyMesh:s,beam:y}}function tb(i,e,t,n){let r=[],o=[];for(let h=0;h<=14;h++){let p=h/14,u=-i/2+p*i,d=e/2*(p<.55?1:Math.sqrt(Math.max(0,1-((p-.55)/.45)**2))),m=t+Math.max(0,p-.6)*.5,y=-n*(.75+.25*p)+Math.max(0,p-.8)*n*2.6;r.push(-d,m,u,-d*.82,y*.25,u,0,y,u,d*.82,y*.25,u,d,m,u)}for(let h=0;h<14;h++)for(let p=0;p<4;p++){let u=h*5+p,d=u+1,m=u+5,y=m+1;o.push(u,d,m,d,y,m)}o.push(0,2,1,0,4,2,2,4,3);let l=new Et;l.setAttribute("position",new Ge(r,3)),l.setIndex(o);let c=l.toNonIndexed();return c.computeVertexNormals(),c}function ib(i,e,t){let n=new qn,s=12,r=[];for(let a=0;a<=s;a++){let l=a/s,c=-i/2+l*i,h=e/2*(l<.55?1:Math.sqrt(Math.max(0,1-((l-.55)/.45)**2)));r.push([h,c])}n.moveTo(-r[0][0],r[0][1]);for(let[a,l]of r)n.lineTo(-a*.96,l);for(let a=r.length-1;a>=0;a--)n.lineTo(r[a][0]*.96,r[a][1]);let o=new ba(n).rotateX(Math.PI/2);return o.translate(0,t-.02,0),o}var Hh={};function q0(i,e){let t=new Dt,n=new Dt;t.add(n);let s=i.L+"_"+i.W,r=i.L<4,o=r?.45:.9,a=r?.35:.7;Hh[s]||(Hh[s]={hull:tb(i.L,i.W,o,a),deck:ib(i.L,i.W,o)});let l=ud(e??i.color),c=new se(Hh[s].hull,l);c.castShadow=!0,n.add(c);let h=r?wt(1777444,{roughness:.6}):wt(14205856,{roughness:.8}),p=new se(Hh[s].deck,h);n.add(p);let u=wt(r?1118481:745381,{roughness:.4}),d=wt(1382428,{roughness:.5,metalness:.3}),m=wt(16053492,{roughness:.35});if(r){let g=new se(new ds(.42,1.2,4,10).rotateX(Math.PI/2),l);g.scale.set(1,.55,1),g.position.set(0,.55,.3),g.castShadow=!0,n.add(g);let f=new se(new ds(.22,.9,4,8).rotateX(Math.PI/2),d);f.position.set(0,.82,-.45),n.add(f);let v=new se(new Tt(.05,.07,.5),d);v.position.set(0,.95,.45),v.rotation.x=-.5,n.add(v);let S=new se(new Tt(.03,.03,.8).rotateZ(Math.PI/2),d);S.position.set(0,1.18,.58),n.add(S);let x=new se(new Tt(.12,.14,.3).rotateX(Math.PI/2),d);x.position.set(0,.15,-i.L/2),n.add(x);let M=new se(new De(i.W*.98,.08,i.L*.6),u);M.position.set(0,.32,.1),n.add(M)}else{let g=new se(new De(i.W*1.005,.14,i.L*.62),u);g.position.set(0,.55,-.6),n.add(g);let f=new se(new De(1.1,.9,.9),m);f.position.set(0,o+.45,.4),f.castShadow=!0,n.add(f);let v=new se(new De(1.6,.5,.05),Mr);v.position.set(0,o+1.1,.75),v.rotation.x=-.45,n.add(v);let S=new se(new An(.17,.025,6,16),d);S.position.set(.35,o+1,-.08),S.rotation.x=-.6,n.add(S);for(let T of[-.5,.5]){let C=new se(new De(.55,.5,.55),wt(15658734,{roughness:.8}));C.position.set(T,o+.25,-.5),n.add(C)}let x=new se(new De(i.W*.85,.45,.8),wt(2792847,{roughness:.8}));x.position.set(0,o+.22,-i.L/2+.9),n.add(x);let M=new se(new De(.5,.9,.55),d);M.position.set(0,o+.1,-i.L/2-.25),M.castShadow=!0,n.add(M);let E=new se(new De(.56,.3,.62),m);E.position.set(0,o+.6,-i.L/2-.25),n.add(E);let _=wt(13620956,{metalness:.9,roughness:.25});for(let T of[-1,1]){let C=new se(new Tt(.025,.025,i.L*.32).rotateX(Math.PI/2),_);C.position.set(T*i.W*.4,o+.35,i.L*.22),n.add(C)}}let y=tl({shirt:2072201,pants:15326400,skin:9262372,hair:1118481,cap:16777215,female:!1,shorts:!1});return y.legL.rotation.x=y.legR.rotation.x=r?-1.3:-1.45,y.kneeL.rotation.x=y.kneeR.rotation.x=r?1.5:1.45,y.armL.rotation.x=y.armR.rotation.x=-.9,y.foreL.rotation.x=y.foreR.rotation.x=-.5,r?y.root.position.set(0,.05,-.35):y.root.position.set(.4,o-.45,-.55),y.root.visible=!1,n.add(y.root),{root:t,body:n,bodyMesh:c,wheels:[],rider:y.root,color:e}}var Y0=new De(1,1,1),nb=[9262372,13010498,14724201,6044193,15843965,4006416,10512186],sb=[16777215,2792847,15167313,16032353,2508371,15320170,3835647,16711790,8599788,448160,16760331,14034984],rb=[1914199,4014171,12759680,2236962,7041116,15858414,2837630],ob=[1118481,2824975,4860951,9071162,2236962],ab=[1118481,16777215,7031339,14034984,1914199],lb=new Ie({vertexColors:!0,roughness:.65}),Gh=new ze;function kt(i,e,t=0,n=0,s=0,r=1,o=1,a=1,l=0){let c=i.index?i.toNonIndexed():i.clone();c.deleteAttribute("uv");let h=new je().compose(new L(t,n,s),new fi().setFromEuler(new Oi(l,0,0)),new L(r,o,a));c.applyMatrix4(h),Gh.setHex(e);let p=c.attributes.position.count,u=new Float32Array(p*3);for(let d=0;d<p;d++)u[d*3]=Gh.r,u[d*3+1]=Gh.g,u[d*3+2]=Gh.b;return c.setAttribute("color",new Jt(u,3)),c}var Wt={cap:(i,e)=>new ds(i,e,3,8),sph:i=>new Yn(i,12,9),hair:i=>new Yn(i,12,8,0,Math.PI*2,0,Math.PI*.55),cyl:(i,e,t)=>new Tt(i,e,t,10),box:()=>Y0};function Qa(i,e,t,n,s){let r=new Dt;r.position.set(t,n,s),e.add(r);let o=new se(ai(i),lb);return o.castShadow=!0,r.add(o),r.userData.mesh=o,r}function tl(i={}){let e=i.shirt??Pn(sb),t=i.pants??Pn(rb),n=i.skin??Pn(nb),s=i.hair??Pn(ob),r=i.shoe??Pn(ab),o=i.female??Math.random()<.45,a=i.shorts??Math.random()<.4,l=!o&&Math.random()<.2,c=new Dt,h=o?.94:1,p=[kt(Wt.box(),t,0,.04,0,.34,.2,.22),kt(Wt.cyl(o?.18:.21,o?.15:.17,.56),e,0,.38,0,1,1,.66),kt(Wt.sph(.2),e,0,.6,0,1.12,.4,.62),kt(Wt.cyl(.055,.06,.12),n,0,.7,0),kt(Wt.sph(.125),n,0,.85,.005,.95,1.12,1),kt(Wt.sph(.018),1118481,.045,.875,.112),kt(Wt.sph(.018),1118481,-.045,.875,.112),kt(Wt.box(),n,0,.845,.125,.03,.05,.04),kt(Wt.hair(.133),s,0,.865,-.005,1,1.05,1.03)];o&&(p.push(kt(Wt.box(),s,0,.76,-.08,.22,.3,.08)),p.push(kt(Wt.sph(.11),e,.07,.5,.1,.8,.8,.6),kt(Wt.sph(.11),e,-.07,.5,.1,.8,.8,.6))),i.cap&&p.push(kt(Wt.cyl(.14,.14,.07),i.cap,0,.95,0),kt(Wt.box(),i.cap,0,.925,.13,.22,.025,.14));let u=Qa(p,c,0,.95,0);u.scale.setScalar(h);let d=M=>{let E=[kt(Wt.cap(.052,.2),n,0,-.14,0),kt(Wt.sph(.075),l?n:e,0,-.02,0,1,1.1,1)];l||E.push(kt(Wt.cyl(.068,.062,.14),e,0,-.08,0));let _=Qa(E,u,M*(o?.21:.245),.58,0),T=Qa([kt(Wt.cap(.045,.19),n,0,-.12,0),kt(Wt.sph(.05),n,0,-.27,.01,.9,1.1,.8)],_,0,-.29,0);return{u:_,f:T}},m=d(1),y=d(-1),g=M=>{let E=Qa([kt(Wt.cap(.078,.3),t,0,-.22,0)],c,M*.1,.95,0),_=a?n:t,T=[kt(Wt.cap(.062,.32),_,0,-.2,0),kt(Wt.box(),r,0,-.44,.045,.12,.08,.26)];a&&T.push(kt(Wt.cyl(.082,.08,.06),t,0,-.01,0));let C=Qa(T,E,0,-.45,0);return{t:E,k:C}},f=g(1),v=g(-1),S=new se(Y0,wt(1118481,{metalness:.6,roughness:.4}));S.scale.set(.07,.3,.12),S.position.set(0,-.3,.05),S.castShadow=!0,S.visible=!1,y.f.add(S);let x=[];return c.traverse(M=>{M.isMesh&&M!==S&&x.push(M)}),{root:c,torso:u,gun:S,legL:f.t,legR:v.t,kneeL:f.k,kneeR:v.k,armL:m.u,armR:y.u,foreL:m.f,foreR:y.f,dispose(){for(let M of x)M.geometry.dispose()}}}function Zh(i,e,t,n){let s=Math.sin(e)*t;i.legL.rotation.x=s,i.legR.rotation.x=-s,i.kneeL.rotation.x=Math.max(0,-Math.cos(e))*t*1.3,i.kneeR.rotation.x=Math.max(0,Math.cos(e))*t*1.3,i.armL.rotation.x=-s*.8,i.foreL.rotation.x=-.25-t*.4,n?(i.armR.rotation.x=-Math.PI/2,i.foreR.rotation.x=0):(i.armR.rotation.x=s*.8,i.foreR.rotation.x=-.25-t*.4),i.torso.rotation.y=s*.12,i.torso.position.y=.95+Math.abs(Math.cos(e))*t*.04}var cb=new Ie({vertexColors:!0,roughness:.42,metalness:.55});function Z0(){let s=(l,c,h,p,u,d,m=0)=>kt(Wt.box(),l,0,u,d,c,h,p,m),r=(l,c,h,p,u)=>kt(new Tt(c,c,h,8),l,0,p,u),o={pistol:{muzzle:.47,parts:[s(2895411,.034,.21,.048,-.35,.045),s(1776671,.03,.17,.03,-.34,.012),s(1776671,.03,.05,.11,-.275,-.02,-.25),s(9080729,.012,.02,.012,-.44,.075)]},smg:{muzzle:.62,parts:[s(2895411,.045,.3,.07,-.37,.045),r(1776671,.012,.12,-.57,.05),s(1776671,.032,.05,.16,-.38,-.06,.12),s(1776671,.03,.05,.1,-.27,-.02,-.25),s(1776671,.02,.14,.02,-.17,.05),s(1776671,.03,.03,.07,-.11,.03),s(9080729,.02,.06,.02,-.36,.09)]},shotgun:{muzzle:.86,parts:[r(1776671,.019,.62,-.52,.06),r(1776671,.015,.5,-.5,.025),s(7225378,.044,.15,.05,-.55,.02),s(2895411,.048,.16,.07,-.25,.045),s(7225378,.04,.05,.1,-.22,-.02,-.3),s(7225378,.046,.26,.075,-.06,.02,.12)]},rifle:{muzzle:.82,parts:[s(2895411,.05,.36,.08,-.36,.045),s(1776671,.046,.18,.062,-.6,.045),r(1776671,.012,.14,-.75,.05),s(1776671,.035,.06,.17,-.42,-.07,.3),s(1776671,.032,.05,.1,-.27,-.02,-.25),s(2895411,.04,.24,.07,-.06,.03),s(1776671,.04,.05,.12,.05,-0),s(9080729,.028,.1,.035,-.36,.105),s(1776671,.008,.008,.04,-.66,.09)]}},a={};for(let l in o){let c=new se(ai(o[l].parts),cb);c.castShadow=!0,c.visible=!1,c.raycast=()=>{},a[l]={mesh:c,muzzle:o[l].muzzle}}return a}var li=[-450,-250,-50,150,350],bt=8,Zi=-450,Nn=350,So=440,Un=-1,_d=li.flatMap(i=>[i-10.5,i+10.5]).sort((i,e)=>i-e),Ve={x0:452,x1:600,z:520,hw:3.5},Fn={minX:-690,maxX:505,minZ:-690,maxZ:690},Qt={x0:-640,x1:-100,z0:-620,z1:-580},ot={spawn:{x:188,z:96,h:-Math.PI/2},save:{x:194,z:96},hospital:{x:-68,z:-110},police:{x:-272,z:-300},shop:{x:-64,z:96},dealer:{x:125,z:-100},marina:{x:415,z:520},casino:{x:376,z:-196},gang:{x:-575,z:205},airport:{x:-380,z:-475},plane:{x:-600,z:-600,h:Math.PI/2}},vs=[],mi=[{id:"colmado1",name:"Colmado La Esquina",type:"store",x:-200,z:164.5,fx:0,fz:-1,time:9,cash:[900,1800],stars:2},{id:"super1",name:"S\xFAper B\xE1varo",type:"store",x:200,z:-262.5,fx:0,fz:1,time:11,cash:[1500,2800],stars:2},{id:"colmado2",name:"Colmado Don Pepe",type:"store",x:-264.5,z:0,fx:1,fz:0,time:9,cash:[900,1800],stars:2},{id:"banco",name:"Banco del Este",type:"bank",x:-7,z:4,fx:-1,fz:0,time:20,cash:[18e3,3e4],stars:4},{id:"joyeria",name:"Joyer\xEDa Coral",type:"jewel",x:140.5,z:4,fx:1,fz:0,cash:[700,1500],stars:3},{id:"bomba",name:"Bomba Isla",type:"store",x:-222,z:4,fx:-1,fz:0,time:8,cash:[700,1500],stars:2},{id:"farmacia",name:"Farmacia Los Corales",type:"store",x:296,z:159.5,fx:0,fz:-1,time:10,cash:[1200,2200],stars:2},{id:"cambio",name:"Casa de Cambio Caribe",type:"store",x:296,z:-59.5,fx:0,fz:1,time:14,cash:[4e3,7e3],stars:3,guard:!0},{id:"club",name:"Club Medusa",type:"safe",x:340.5,z:96,fx:1,fz:0,time:16,cash:[8e3,14e3],stars:3}];function yd(i){let e=b.time%34;return i==="z"?e<14?"g":e<17?"y":"r":e>=17&&e<31?"g":e>=31?"y":"r"}var dd={},K0=[],j0=[],vt=P0(20261202),It=(i,e)=>i+vt()*(e-i),pd=i=>i[Math.floor(vt()*i.length)];function Xt(i,e){return i>Ve.x0&&i<Ve.x1&&Math.abs(e-Ve.z)<Ve.hw?.8:i<=So?0:-(i-So)*(3/160)}function Q0(i,e){return i>Ve.x0&&i<Ve.x1-2&&Math.abs(e-Ve.z)<=Ve.hw-.5}function Bi(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new cr(s);return n&&(o.wrapS=o.wrapT=Vi),o.colorSpace=ui,o.anisotropy=8,o}function Xi(i,e,t,n,s,r){i.fillStyle=n,i.fillRect(0,0,e,t);for(let o=0;o<r;o++){let a=(vt()-.5)*s;i.fillStyle=a>0?`rgba(255,255,255,${a})`:`rgba(0,0,0,${-a})`,i.fillRect(vt()*e,vt()*t,1+vt()*2,1+vt()*2)}}function Mo(i,e){return Bi(512,512,t=>{let n=s=>vt()<.38?s?`rgb(255,${200+vt()*40|0},${120+vt()*60|0})`:`rgb(${200+vt()*40|0},225,255)`:"#000";if(e)t.fillStyle="#000",t.fillRect(0,0,512,512);else if(i==="hotel")Xi(t,512,512,"#efe7d6",.08,3e3);else if(i==="glass"){let s=t.createLinearGradient(0,0,512,512);s.addColorStop(0,"#1b3a5a"),s.addColorStop(.5,"#3d6d93"),s.addColorStop(1,"#16304b"),t.fillStyle=s,t.fillRect(0,0,512,512)}else Xi(t,512,512,"#f6f3ec",.06,2500);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let o=r*64,a=s*64;if(i==="hotel"){if(e){t.fillStyle=n(!0),t.fillRect(o+10,a+12,44,34);continue}let l=t.createLinearGradient(o,a+12,o,a+46);l.addColorStop(0,"#2c4a63"),l.addColorStop(1,"#7aa3c2"),t.fillStyle=l,t.fillRect(o+10,a+12,44,34),t.fillStyle="#ffffff",t.fillRect(o+4,a+50,56,6),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=1.5,t.beginPath(),t.moveTo(o+4,a+38),t.lineTo(o+60,a+38),t.stroke();for(let c=0;c<8;c++)t.beginPath(),t.moveTo(o+6+c*7.5,a+38),t.lineTo(o+6+c*7.5,a+50),t.stroke()}else if(i==="glass"){if(e){t.fillStyle=n(!1),t.fillRect(o+2,a+2,60,60);continue}t.strokeStyle="#9fb6c8",t.lineWidth=2,t.strokeRect(o+1,a+1,62,62),t.fillStyle="rgba(255,255,255,0.06)",t.fillRect(o+2,a+2,30,60)}else{if(e){t.fillStyle=n(!0),t.fillRect(o+20,a+16,24,30);continue}t.fillStyle="#34536b",t.fillRect(o+20,a+16,24,30),t.fillStyle="#ffffff",t.fillRect(o+31,a+16,2,30),t.fillRect(o+20,a+30,24,2),t.fillStyle="#7a5230",t.fillRect(o+11,a+16,8,30),t.fillRect(o+45,a+16,8,30),t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(o+18,a+46,28,3)}}})}var lt=null;function hb(){lt={},lt.asphalt=Bi(256,256,(i,e,t)=>Xi(i,e,t,"#3a3d42",.18,9e3)),lt.road=Bi(256,512,(i,e,t)=>{Xi(i,e,t,"#3a3d42",.18,14e3),i.fillStyle="#e8e8e8",i.fillRect(8,0,4,t),i.fillRect(e-12,0,4,t),i.fillStyle="#e6b800",i.fillRect(e/2-6,0,4,t),i.fillRect(e/2+2,0,4,t)}),lt.inter=Bi(256,256,(i,e,t)=>{Xi(i,e,t,"#3a3d42",.18,9e3),i.fillStyle="rgba(235,235,235,0.9)";for(let n=0;n<8;n++)i.fillRect(20+n*28,4,14,26),i.fillRect(20+n*28,t-30,14,26),i.fillRect(4,20+n*28,26,14),i.fillRect(e-30,20+n*28,26,14)},!1),lt.sidewalk=Bi(128,128,(i,e,t)=>{Xi(i,e,t,"#b9b5ad",.12,2500),i.strokeStyle="rgba(0,0,0,0.18)",i.lineWidth=2,i.strokeRect(0,0,e,t),i.beginPath(),i.moveTo(e/2,0),i.lineTo(e/2,t),i.moveTo(0,t/2),i.lineTo(e,t/2),i.stroke()}),lt.grass=Bi(256,256,(i,e,t)=>{Xi(i,e,t,"#3f7d2c",.25,16e3);for(let n=0;n<300;n++)i.fillStyle=`rgba(${90+vt()*40|0},${140+vt()*50|0},60,0.5)`,i.fillRect(vt()*e,vt()*t,1,4)}),lt.lawn=Bi(256,256,(i,e,t)=>{Xi(i,e,t,"#4b8f33",.22,14e3),i.fillStyle="rgba(255,255,255,0.05)",i.fillRect(0,0,e/2,t)}),lt.sand=Bi(256,256,(i,e,t)=>Xi(i,e,t,"#e9d8b0",.18,18e3)),lt.runway=Bi(512,256,(i,e,t)=>{Xi(i,e,t,"#2f3134",.15,12e3),i.fillStyle="#f0f0f0",i.fillRect(0,10,e,5),i.fillRect(0,t-15,e,5),i.fillRect(40,t/2-3,180,6),i.fillRect(296,t/2-3,180,6)}),lt.parking=Bi(128,128,(i,e,t)=>{Xi(i,e,t,"#45484d",.15,3e3),i.fillStyle="#eee",i.fillRect(0,0,3,t*.45),i.fillRect(0,t*.55,3,t*.45)}),lt.concrete=Bi(128,128,(i,e,t)=>Xi(i,e,t,"#a7a39c",.15,2500)),lt.wood=Bi(128,128,(i,e,t)=>{Xi(i,e,t,"#8a6440",.15,2e3),i.fillStyle="rgba(0,0,0,0.25)";for(let n=0;n<8;n++)i.fillRect(0,n*16,e,2)}),lt.thatch=Bi(128,128,(i,e,t)=>{Xi(i,e,t,"#9b7a45",.25,3e3),i.strokeStyle="rgba(60,40,15,0.5)";for(let n=0;n<60;n++){i.beginPath();let s=vt()*e;i.moveTo(s,vt()*t),i.lineTo(s+vt()*4-2,vt()*t),i.stroke()}}),lt.pool=Bi(128,128,(i,e,t)=>{i.fillStyle="#29b6d6",i.fillRect(0,0,e,t),i.strokeStyle="rgba(255,255,255,0.35)",i.lineWidth=2;for(let n=0;n<12;n++)i.beginPath(),i.arc(vt()*e,vt()*t,6+vt()*12,0,Math.PI*1.2),i.stroke()}),lt.hotel=Mo("hotel",!1),lt.hotelE=Mo("hotel",!0),lt.glass=Mo("glass",!1),lt.glassE=Mo("glass",!0),lt.house=Mo("house",!1),lt.houseE=Mo("house",!0)}var _s=null;function ub(){let i=(t,n,s={})=>{let r=new Ie({map:t,emissiveMap:n,emissive:16777215,emissiveIntensity:0,roughness:.8,...s});return K0.push(r),r};_s={hotel:i(lt.hotel,lt.hotelE),glass:i(lt.glass,lt.glassE,{roughness:.12,metalness:.75}),roof:new Ie({map:lt.concrete,roughness:.95}),tile:new Ie({color:11817770,roughness:.85}),thatch:new Ie({map:lt.thatch,roughness:1}),wood:new Ie({map:lt.wood,roughness:.9}),road:new Ie({map:lt.road,roughness:.92}),inter:new Ie({map:lt.inter,roughness:.92}),asphalt:new Ie({map:lt.asphalt,roughness:.92}),sidewalk:new Ie({map:lt.sidewalk,roughness:.9}),lawn:new Ie({map:lt.lawn,roughness:1}),parking:new Ie({map:lt.parking,roughness:.9}),runway:new Ie({map:lt.runway,roughness:.9}),pool:new Ie({map:lt.pool,roughness:.45,metalness:.1,emissive:675174,emissiveIntensity:.25}),cRed:new Ie({color:11022884,roughness:.7,metalness:.3}),cBlue:new Ie({color:2051724,roughness:.7,metalness:.3}),cGreen:new Ie({color:2976318,roughness:.7,metalness:.3}),gold:new Ie({color:13934615,roughness:.3,metalness:1})},["#ffd1dc","#bde0fe","#caffbf","#fff3b0","#ffc8a2","#e0c3fc","#ffffff"].forEach((t,n)=>{_s["house"+n]=i(lt.house,lt.houseE,{color:new ze(t)})})}function Gs(i,e){return i[e]||(i[e]={pos:[],nor:[],uv:[]})}function md(i,e,t,n,s,r,o){let a=i.pos,l=i.nor,c=i.uv,h=[[e,o[0]],[t,o[1]],[n,o[2]],[e,o[0]],[n,o[2]],[s,o[3]]];for(let[p,u]of h)a.push(p[0],p[1],p[2]),l.push(r[0],r[1],r[2]),c.push(u[0],u[1])}function Hs(i,e,t,n,s,r,o,a,l,c){md(i,e,t,n,s,r,[[o,a],[l,a],[l,c],[o,c]])}function Yi(i,e,t,n,s,r,o,a=4){Hs(Gs(i,e),[t,o,r],[s,o,r],[s,o,n],[t,o,n],[0,1,0],t/a,-r/a,s/a,-n/a)}function dn(i,e,t,n,s,r,o,a,l=0,c=32,h=28){let p=Gs(i,e),u=Gs(i,t),d=n-r/2,m=n+r/2,y=s-o/2,g=s+o/2,f=l+a,v=l/h,S=f/h;Hs(p,[d,l,g],[m,l,g],[m,f,g],[d,f,g],[0,0,1],0,v,r/c,S),Hs(p,[m,l,y],[d,l,y],[d,f,y],[m,f,y],[0,0,-1],0,v,r/c,S),Hs(p,[m,l,g],[m,l,y],[m,f,y],[m,f,g],[1,0,0],0,v,o/c,S),Hs(p,[d,l,y],[d,l,g],[d,f,g],[d,f,y],[-1,0,0],0,v,o/c,S),Hs(u,[d,f,g],[m,f,g],[m,f,y],[d,f,y],[0,1,0],d/8,g/8,m/8,y/8)}var $h=new L,Jh=new L,$0=new Qe;function fb(i,e,t,n){let s=t.index?t.toNonIndexed():t,r=Gs(i,e),o=s.attributes.position,a=s.attributes.normal,l=s.attributes.uv;$0.getNormalMatrix(n);for(let c=0;c<o.count;c++)$h.fromBufferAttribute(o,c).applyMatrix4(n),r.pos.push($h.x,$h.y,$h.z),Jh.fromBufferAttribute(a,c).applyMatrix3($0).normalize(),r.nor.push(Jh.x,Jh.y,Jh.z),r.uv.push(l?l.getX(c):0,l?l.getY(c):0)}function J0(i,e={shadow:!0,hit:!0}){for(let t in i){let n=i[t];if(!n.pos.length)continue;let s=new Et;s.setAttribute("position",new Ge(n.pos,3)),s.setAttribute("normal",new Ge(n.nor,3)),s.setAttribute("uv",new Ge(n.uv,2)),s.computeBoundingSphere(),s.computeBoundingBox();let r=new se(s,_s[t]);r.castShadow=!!e.shadow,r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.updateMatrix(),b.scene.add(r),e.hit&&b.buildingMeshes.push(r)}}var gd=[],xd=[],vd=[];function Ft(i,e,t=1){gd.push({x:i,z:e,s:t*It(.8,1.25),r:vt()*6.28}),Ln(i,e,.45,8)}function qi(i,e,t,n,s,r,o,a="roof"){dn(i,e,a,t,n,s,r,o),In(t-s/2,n-r/2,t+s/2,n+r/2,o),o>12&&vt()<.75&&dn(i,"roof","roof",t+It(-s/5,s/5),n+It(-r/5,r/5),It(3,7),It(3,7),It(2,3.5),o)}var db=new wn(1,1,4,1).rotateY(Math.PI/4);function eg(i,e,t,n,s,r,o,a){let l=new je().compose(new L(t,o+a/2,n),new fi,new L(s/Math.SQRT2*1.08,a,r/Math.SQRT2*1.08));fb(i,e,db,l)}function tg(i,e,t,n,s){Yi(i,"sidewalk",e-2,t-2,n+2,s+2,.1,4),Yi(i,"pool",e,t,n,s,.12,8)}function pb(i,e,t,n,s,r){Yi(i,"parking",e,t,n,s,.1,5);let o=Math.floor((s-t)/14);for(let a=0;a<o;a++){let l=t+7+a*14;for(let c=e+4;c<n-3;c+=5)vt()<.2&&vs.push({x:c,z:l,h:vt()<.5?0:Math.PI,spec:pd(r)})}}function Dn(i,e,t,n,s,r,o,a="#111",l="#fff",c=.6){let h=Bi(512,128,(u,d,m)=>{u.fillStyle=a,u.fillRect(0,0,d,m),u.fillStyle=l,u.font="bold 64px Impact, Arial Black, sans-serif",u.textAlign="center",u.textBaseline="middle";let y=64;for(;u.measureText(i).width>d-30&&y>20;)y-=4,u.font=`bold ${y}px Impact, Arial Black, sans-serif`;u.fillText(i,d/2,m/2+4)},!1),p=new se(new hn(s,r),new Ie({map:h,emissiveMap:h,emissive:16777215,emissiveIntensity:c,roughness:.6}));return p.position.set(e,t,n),p.rotation.y=o,b.scene.add(p),p}var mb=[{x:-200,z:200,build(){Vs(mi.find(i=>i.id==="colmado1"),{ext:"house2",awn:"cRed",bg:"#c8102e"}),Ft(-230,190),Ft(-170,230)}},{x:200,z:-300,build(){Vs(mi.find(i=>i.id==="super1"),{ext:"house4",awn:"cBlue",bg:"#0b5fa5",W:16,D:14}),Ft(230,-300),Ft(170,-330)}},{x:-300,z:0,build(){Vs(mi.find(i=>i.id==="colmado2"),{ext:"house3",awn:"cGreen",bg:"#1b7a3a",fg:"#fff3b0"}),Ft(-300,30)}},{x:0,z:0,build(){lg(mi.find(i=>i.id==="banco"));for(let[i,e]of[[-20,-30],[-20,38],[40,-30],[40,38]])Ft(i,e)}},{x:100,z:0,build(){cg(mi.find(i=>i.id==="joyeria")),Ft(120,-30),Ft(120,40)}},{x:-200,z:0,build(i){rg(mi.find(e=>e.id==="bomba")),Yi(i,"asphalt",-241,-14,-222,22,.1,8),Ft(-190,30)}},{x:296,z:200,build(){og(mi.find(i=>i.id==="farmacia")),Ft(280,200),Ft(320,210)}},{x:296,z:-100,build(){ag(mi.find(i=>i.id==="cambio")),Ft(270,-90),Ft(320,-100)}},{x:296,z:100,build(){hg(mi.find(i=>i.id==="club")),Ft(337,117),Ft(337,75)}},{x:210,z:100,build(i){qi(i,"house6",215,96,26,22,8,"roof"),dn(i,"wood","wood",215,96,28,24,.6,8),tg(i,232,68,246,86);for(let[e,t]of[[200,70],[240,120],[230,60],[245,100],[205,125]])Ft(e,t);Dn("CASA",201.9,6,96,6,1.5,-Math.PI/2,"#0b3d91"),Yi(i,"parking",176,64,196,84,.1,5),vs.push({x:184,z:74,h:0,spec:"aston"})}},{x:100,z:-110,build(i){qi(i,"glass",85,-104,40,30,8),Yi(i,"parking",110,-150,141,-60,.1,5),Dn("SUPERCARROS PUNTA CANA",105.1,6,-104,26,4,Math.PI/2,"#c8102e");for(let[e,t]of[[60,-140],[60,-65],[100,-140]])Ft(e,t);[["veloce",-92],["porsa",-106],["mustango",-120],["ferrino",-134],["lambora",-148]].forEach(([e,t])=>vs.push({x:125,z:t,h:Math.PI/2,spec:e})),[["aston",-92],["rango",-106],["tacona",-120],["lambora",-134]].forEach(([e,t])=>vs.push({x:136,z:t,h:Math.PI/2,spec:e}))}},{x:-100,z:96,build(i){qi(i,"roof",-80,96,18,14,5),Dn("ARMER\xCDA",-70.9,4,96,8,2,Math.PI/2,"#8b0000"),Ft(-120,70),Ft(-120,125)}},{x:-110,z:-110,build(i){qi(i,"hotel",-100,-110,40,30,18),Dn("HOSPITAL \u271A",-79.9,14,-110,16,4,Math.PI/2,"#ffffff","#d00000"),Yi(i,"parking",-140,-150,-122,-70,.1,5)}},{x:-310,z:-300,build(i){qi(i,"hotel",-310,-300,36,24,10),Dn("POLIC\xCDA NACIONAL",-291.9,8,-300,18,3,Math.PI/2,"#0b3d91"),Yi(i,"parking",-290,-345,-262,-255,.1,5),vs.push({x:-280,z:-335,h:Math.PI/2,spec:"police"},{x:-280,z:-265,h:Math.PI/2,spec:"police"})}},{x:400,z:-200,build(i){qi(i,"glass",405,-196,44,60,16),dn(i,"gold","gold",405,-196,46,62,1.2,16),dn(i,"gold","gold",382.4,-196,1,12,7,0),Dn("CASINO CARIBE",382.8,12,-196,30,6,-Math.PI/2,"#3b0a57","#ffd700",1.2);for(let e of[-235,-157])for(let t of[370,390,410,430])Ft(t,e)}},{x:400,z:500,build(i){qi(i,"house4",395,470,16,12,5),Dn("MARINA CAP CANA",395,4,476.1,10,2,0,"#0b5fa5");for(let[e,t]of[[375,500],[375,540],[430,480],[430,560]])Ft(e,t)}},{x:-560,z:230,build(i){qi(i,"roof",-595,190,24,30,9),qi(i,"roof",-560,235,30,16,9);let e=(t,n,s,r,o)=>{dn(i,t,t,n,s,r,o,2.6),In(n-r/2,s-o/2,n+r/2,s+o/2,2.6)};e("cRed",-550,175,12,2.5),e("cBlue",-600,225,2.5,12),e("cGreen",-540,215,12,2.5),e("cBlue",-550,178,12,2.5),Yi(i,"asphalt",-612,159,-536,249,.1,8)}}];function gb(i,e,t,n,s,r){let a=e+7,l=t-7,c=n+7,h=s-7,p=l-a,u=h-c,d=(a+l)/2,m=(c+h)/2;if(p<12||u<12)return;let y=vt(),g;if(r==="downtown"?g=y<.72?"tower":y<.86?"plaza":"parking":r==="resort"?g=y<.8?"hotel":"park":g=y<.55?"houses":y<.7?"park":y<.85?"parking":"midrise",g==="tower"){let f=It(22,Math.min(42,p)),v=It(22,Math.min(42,u)),S=It(40,115),x=d+It(-(p-f)/2,(p-f)/2),M=m+It(-(u-v)/2,(u-v)/2),E=vt()<.6?"glass":"hotel";qi(i,E,x,M,f,v,S),S>70&&vt()<.6&&dn(i,E,"roof",x,M,f*.6,v*.6,14,S),p-f>10&&Ft(a+3,c+3)}else if(g==="hotel"){let f=It(22,Math.min(36,p)),v=It(34,Math.min(70,u)),S=It(15,34),x=a+f/2+1,M=m+It(-(u-v)/2,(u-v)/2);qi(i,pd(["hotel","hotel","house6","house1"]),x,M,f,v,S);let E=x+f/2+4;l-E>12&&tg(i,E,m-10,Math.min(l-2,E+14),m+10);for(let _=0;_<4;_++)Ft(It(a,l),vt()<.5?c+1:h-1)}else if(g==="midrise"){let f=It(18,Math.min(36,p)),v=It(18,Math.min(36,u)),S=It(10,22);qi(i,pd(["hotel","house0","house1","house3"]),d,m,f,v,S),Ft(a+2,c+2),Ft(l-2,h-2)}else if(g==="houses"){let f=p/2,v=u/2;for(let S=0;S<2;S++)for(let x=0;x<2;x++){let M=a+f*(S+.5),E=c+v*(x+.5),_=It(10,Math.min(17,f-6)),T=It(10,Math.min(17,v-6)),C=vt()<.6?4:7.5,R=M+It(-2,2),I=E+It(-2,2),N="house"+Math.floor(vt()*7);vt()<.55?(dn(i,N,"roof",R,I,_,T,C),In(R-_/2,I-T/2,R+_/2,I+T/2,C),eg(i,"tile",R,I,_,T,C,It(2,3.5))):qi(i,N,R,I,_,T,C),Ft(M+(f/2-2)*(vt()<.5?1:-1),E+(v/2-2)*(vt()<.5?1:-1))}}else if(g==="park"||g==="plaza"){g==="plaza"&&Yi(i,"sidewalk",a,c,l,h,.1,4);let f=6+Math.floor(vt()*8);for(let v=0;v<f;v++)Ft(It(a,l),It(c,h));g==="plaza"&&(dn(i,"roof","pool",d,m,8,8,.8),In(d-4,m-4,d+4,m+4,.8))}else g==="parking"&&pb(i,a,c,l,h,["sedan","sedan","taxi","tacona","sedan","rango","mustango","ferrino","aston","porsa","lambora","tacona","veloce"])}function ig(){hb(),ub();let i=b.scene,e=new Ie({map:lt.grass,roughness:1});lt.grass.repeat.set(1140/8,1390/8);let t=new Ie({color:7168592,roughness:1}),n=new se(new De(1140,6,1390),[t,t,e,t,t,t]);n.position.set(-130,-3,0),n.receiveShadow=!0,i.add(n),b.buildingMeshes.push(n);let s=new hn(200,1600,40,1).rotateX(-Math.PI/2);s.translate(540,0,0);let r=s.attributes.position,o=[];for(let M=0;M<r.count;M++){let E=r.getX(M);r.setY(M,Xt(E,0));let _=nd(470,500,E);o.push(1-_*.35,1-_*.35,1-_*.3)}s.setAttribute("color",new Ge(o,3)),s.computeVertexNormals(),lt.sand.repeat.set(200/8,1600/8);let a=new se(s,new Ie({map:lt.sand,vertexColors:!0,roughness:1}));a.receiveShadow=!0,i.add(a),b.buildingMeshes.push(a);let l={},c=(M,E,_)=>{let T=Gs(l,"road");md(T,[M-bt,.05,_],[M+bt,.05,_],[M+bt,.05,E],[M-bt,.05,E],[0,1,0],[[0,_/32],[1,_/32],[1,E/32],[0,E/32]])},h=(M,E,_)=>{let T=Gs(l,"road");md(T,[E,.05,M+bt],[_,.05,M+bt],[_,.05,M-bt],[E,.05,M-bt],[0,1,0],[[0,E/32],[0,_/32],[1,_/32],[1,E/32]])};for(let M of li)c(M,Zi-bt,Nn+bt),h(M,Zi-bt,Nn+bt);c(-250,-620,Zi-bt);for(let M of li)for(let E of li)Hs(Gs(l,"inter"),[M-bt,.08,E+bt],[M+bt,.08,E+bt],[M+bt,.08,E-bt],[M-bt,.08,E-bt],[0,1,0],0,0,1,1);Hs(Gs(l,"runway"),[Qt.x0,.06,Qt.z1],[Qt.x1,.06,Qt.z1],[Qt.x1,.06,Qt.z0],[Qt.x0,.06,Qt.z0],[0,1,0],Qt.x0/64,0,Qt.x1/64,1),Yi(l,"sidewalk",-640,-580,-258,-540,.07,6),Yi(l,"sidewalk",-242,-580,-100,-560,.07,6),fg();let p=[-690,-450,-250,-50,150,350,440],u=[-690,-450,-250,-50,150,350,690],d=M=>li.includes(M),m={};for(let M=0;M<p.length-1;M++)for(let E=0;E<u.length-1;E++){let _=p[M],T=p[M+1],C=u[E],R=u[E+1],I=_+(d(_)?bt:0),N=T-(d(T)?bt:0),B=C+(d(C)?bt:0),D=R-(d(R)?bt:0);if(E===0&&T<=-50)continue;Yi(l,"sidewalk",I,B,N,D,.06,4),Yi(l,"lawn",I+5,B+5,N-5,D-5,.09,8);let k=I>=358?"resort":_>=-250&&T<=150&&C>=-250&&R<=150?"downtown":"res",X=Math.max(1,Math.round((N-I)/90)),O=Math.max(1,Math.round((D-B)/90)),ee=(N-I)/X,H=(D-B)/O;for(let Z=0;Z<X;Z++)for(let Q=0;Q<O;Q++){let Me=I+Z*ee,Le=Me+ee,Y=B+Q*H,K=Y+H,ae=mb.find(ue=>ue.x>Me&&ue.x<Le&&ue.z>Y&&ue.z<K);if(ae){ae.built||(ae.built=!0,ae.build(m));continue}gb(m,Me,Le,Y,K,k)}}for(let M=0;M<4;M++){let E=-440+M*40;dn(m,"glass","roof",E,-515,40,40,9),eg(m,"thatch",E,-515,40,42,9,13)}In(-460,-535,-300,-495,22),Dn("AEROPUERTO INTERNACIONAL PUNTA CANA",-380,7,-494.6,40,3.5,0,"#5a3d1e","#fff3d6"),qi(m,"roof",-570,-515,44,36,14),dn(m,"hotel","roof",-480,-520,12,12,26),dn(m,"glass","roof",-480,-520,16,16,6,26),In(-488,-528,-472,-512,32);let y=new se(new De(Ve.x1-Ve.x0,.4,Ve.hw*2),_s.wood);y.position.set((Ve.x0+Ve.x1)/2,.6,Ve.z),y.receiveShadow=!0,y.castShadow=!0,i.add(y),b.buildingMeshes.push(y);for(let M=Ve.x0+15;M<Ve.x1;M+=12)for(let E of[-1,1]){let _=new se(new Tt(.2,.2,4),_s.wood);_.position.set(M,-1,Ve.z+E*(Ve.hw-.2)),i.add(_)}b.boats=[];for(let[M,E,_,T]of[[592,507,0,16777215],[588,533,Math.PI,1120295]]){let C=W0(T);C.position.set(M,Un-.4,E),C.rotation.y=_+Math.PI/2,i.add(C),b.boats.push(C),In(M-6,E-2,M+6,E+2,3)}vs.push({x:530,z:513.8,h:Math.PI/2,spec:"lancha"},{x:548,z:514.8,h:Math.PI/2,spec:"jetski"},{x:534,z:526.2,h:Math.PI/2,spec:"lancha"},{x:556,z:525.2,h:Math.PI/2,spec:"jetski"},{x:512,z:-205,h:Math.PI/2,spec:"jetski"},{x:514,z:262,h:Math.PI/2,spec:"jetski"},{x:516,z:-430,h:Math.PI/2,spec:"lancha"}),J0(l,{shadow:!1,hit:!0}),J0(m,{shadow:!0,hit:!0}),ug();for(let M=-680;M<680;M+=It(9,16))Math.abs(M-Ve.z)<14||xd.push({x:It(452,482),z:M,r:vt()*6});let g=(M,E)=>{vd.push({x:M,z:E}),Ln(M,E,.25,6)};for(let M of li)for(let E=Zi;E<=Nn;E+=40){let _=!1;for(let T of li)Math.abs(E-T)<16&&(_=!0);_||(g(M-9.3,E),g(M+9.3,E),g(E,M-9.3),g(E,M+9.3))}for(let M=-690;M<690;M+=It(6,14)){let E=It(443,470);Math.abs(M-Ve.z)<8||Ft(E,M,1.1)}let f={z:[],x:[]};for(let M of li)for(let E of li){f.z.push([M+9.6,E+9.6],[M-9.6,E-9.6]),f.x.push([M-9.6,E+9.6],[M+9.6,E-9.6]);for(let[_,T]of[[M+9.6,E+9.6],[M-9.6,E-9.6],[M-9.6,E+9.6],[M+9.6,E-9.6]])Ln(_,T,.2,5)}let v=[],S=[],x=(M,E)=>mi.some(_=>Math.hypot(_.x-M,_.z-E)<10)||Math.hypot(M-ot.shop.x,E-ot.shop.z)<8;for(let M of li)for(let E=Zi+20;E<=Nn;E+=40){let _=!1;for(let T of li)Math.abs(E-T)<18&&(_=!0);if(!_)for(let T of[-1,1]){let C=M+T*12.4;x(C,E)||(v.push([C,E,T>0?-Math.PI/2:Math.PI/2]),Ln(C,E,.5,1)),x(E,C)||(v.push([E,C,T>0?Math.PI:0]),Ln(E,C,.5,1)),vt()<.5&&(S.push([M+T*8.7,E+6]),Ln(M+T*8.7,E+6,.3,1))}}yb(f,v,S),xb(),vb(),_b(),Mb()}function xb(){let i=new Tt(.16,.3,8,7,6).translate(0,4,0),e=i.attributes.position;for(let d=0;d<e.count;d++){let m=e.getY(d);e.setX(d,e.getX(d)+.02*m*m)}i.computeVertexNormals();let t=[];for(let d=0;d<9;d++){let m=new hn(1.3,4.6,2,6),y=m.attributes.position;for(let g=0;g<y.count;g++){let f=(y.getY(g)+2.3)/4.6,v=y.getX(g),S=Math.sin(f*Math.PI)*.9+.1;y.setXYZ(g,v*S,1.3*f-2.4*f*f-Math.abs(v*S)*.35,4.4*f)}m.rotateX(-.15*(d%2)),m.rotateY(d/9*Math.PI*2),m.translate(1.28,8,0),m.computeVertexNormals(),t.push(m)}let n=ai(t),s=ai([i.toNonIndexed(),n.index?n.toNonIndexed():n],!0),r=new Ie({color:9139029,roughness:1}),o=new Ie({color:4165423,roughness:.8,side:oi}),a=new ji(s,[r,o],gd.length),l=new je,c=new fi,h=new L,p=new L,u=new Oi;gd.forEach((d,m)=>{u.set(0,d.r,0),c.setFromEuler(u),h.setScalar(d.s),p.set(d.x,Xt(d.x,d.z),d.z),l.compose(p,c,h),a.setMatrixAt(m,l)}),a.castShadow=!0,a.receiveShadow=!0,a.computeBoundingSphere(),b.scene.add(a)}function vb(){let i=new Tt(.06,.06,2.6).translate(0,1.3,0).toNonIndexed(),e=new wn(1.8,.9,10,1,!0).translate(0,2.7,0).toNonIndexed(),t=new De(.7,.25,1.9).translate(1.4,.25,0).toNonIndexed(),n=new De(.7,.25,1.9).translate(-1.4,.25,0).toNonIndexed(),s=ai([i,e,ai([t,n])],!0),r=new ji(s,[wt(14540253),new Ie({map:lt.thatch,side:oi,roughness:1}),wt(16777215)],xd.length),o=new je,a=new Oi,l=new fi;xd.forEach((c,h)=>{l.setFromEuler(a.set(0,c.r,0)),o.compose(new L(c.x,Xt(c.x,c.z),c.z),l,new L(1,1,1)),r.setMatrixAt(h,o)}),r.castShadow=!0,r.computeBoundingSphere(),b.scene.add(r)}function _b(){let i=new Tt(.09,.12,6).translate(0,3,0).toNonIndexed(),e=new De(.5,.18,.9).translate(0,6,0).toNonIndexed(),t=ai([i,e],!0),n=new Ie({color:16774084,emissive:16765562,emissiveIntensity:0});j0.push(n);let s=new ji(t,[wt(5593953,{metalness:.6,roughness:.4}),n],vd.length),r=new je;vd.forEach((o,a)=>{r.makeTranslation(o.x,0,o.z),s.setMatrixAt(a,r)}),s.computeBoundingSphere(),b.scene.add(s)}function yb(i,e,t){let n=new je,s=new fi,r=new Oi,o=new L(1,1,1),a=new L,l=wt(2830131,{metalness:.6,roughness:.45}),c=ai([new Tt(.1,.13,5.2).translate(0,2.6,0).toNonIndexed(),new De(.42,1.25,.42).translate(0,5.6,0).toNonIndexed()]),h=i.z.concat(i.x),p=new ji(c,l,h.length);h.forEach(([x,M],E)=>{n.makeTranslation(x,0,M),p.setMatrixAt(E,n)}),p.castShadow=!0,p.computeBoundingSphere(),b.scene.add(p);let u=new Yn(.15,8,6),d={r:[16719904,6],y:[16756736,5.6],g:[2162528,5.2]};for(let x of["z","x"])for(let M of["r","y","g"]){let E=new Ie({color:1118481,emissive:d[M][0],emissiveIntensity:.1});dd[x+M]=E;let _=new ji(u,E,i[x].length*4),T=0;i[x].forEach(([C,R])=>{for(let[I,N]of[[.22,0],[-.22,0],[0,.22],[0,-.22]])n.makeTranslation(C+I,d[M][1],R+N),_.setMatrixAt(T++,n)}),_.computeBoundingSphere(),b.scene.add(_)}let m=[new De(1.8,.08,.5).translate(0,.48,0),new De(1.8,.4,.07).translate(0,.78,-.24)],y=[-.75,.75].map(x=>new De(.07,.48,.45).translate(x,.24,0)),g=ai([ai(m.map(x=>x.toNonIndexed())),ai(y.map(x=>x.toNonIndexed()))],!0),f=new ji(g,[wt(10119738,{roughness:.8}),l],e.length);e.forEach(([x,M,E],_)=>{s.setFromEuler(r.set(0,E,0)),n.compose(a.set(x,.06,M),s,o),f.setMatrixAt(_,n)}),f.castShadow=!0,f.computeBoundingSphere(),b.scene.add(f);let v=new Tt(.28,.24,.9,10).translate(0,.5,0),S=new ji(v,wt(2976335,{roughness:.6}),Math.max(1,t.length));t.forEach(([x,M],E)=>{n.makeTranslation(x,.05,M),S.setMatrixAt(E,n)}),S.castShadow=!0,S.computeBoundingSphere(),b.scene.add(S)}function ng(){for(let i of["z","x"]){let e=yd(i);for(let t of["r","y","g"])dd[i+t]&&(dd[i+t].emissiveIntensity=e===t?3.2:.06)}}var Kh={uTime:{value:0}},xs,il;function Mb(){let i=new hn(3200,3200,260,260).rotateX(-Math.PI/2),e=new Ie({color:16777215,roughness:.18,metalness:0,transparent:!0,opacity:.9,envMapIntensity:.3});e.onBeforeCompile=n=>{n.uniforms.uTime=Kh.uTime;let s=`uniform float uTime; varying vec3 vWPos;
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
        diffuseColor.a = mix(0.82, 0.98, smoothstep(50.0, 200.0, dist));`)},xs=new se(i,e),xs.position.y=Un,xs.receiveShadow=!0,b.scene.add(xs);let t=new Sa(1500,4e4,64,1).rotateX(-Math.PI/2);il=new se(t,new Ie({color:671590,roughness:.3,envMapIntensity:.5})),il.position.y=Un-.25,b.scene.add(il)}function sg(i){let e=b.scene,t=new _o;t.scale.setScalar(3e3),e.add(t),t.material.uniforms.skyGain={value:.5},t.material.fragmentShader=`uniform float skyGain;
`+t.material.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( min( texColor * skyGain, vec3( 1.9 ) ), 1.0 );");let n=t.material.uniforms;n.turbidity.value=1.6,n.rayleigh.value=3.2,n.mieCoefficient.value=.003,n.mieDirectionalG.value=.86,n.cloudCoverage&&(n.cloudCoverage.value=.28,n.cloudDensity.value=.4);let s=new Pa(16777215,3);s.castShadow=!0;let r=b.quality==="ultra"?4096:b.quality==="media"?1024:2048;s.shadow.mapSize.set(r,r);let o=b.quality==="ultra"?120:90,a=s.shadow.camera;a.left=-o,a.right=o,a.top=o,a.bottom=-o,a.near=1,a.far=700,s.shadow.bias=-4e-4,s.shadow.normalBias=.06,e.add(s,s.target);let l=new wa(13625599,7035450,1);e.add(l);let c=new Et,h=[];for(let N=0;N<1500;N++){let B=Math.random()*Math.PI*2,D=Math.random()*Math.PI*.48;h.push(Math.cos(B)*Math.sin(D)*1400,Math.cos(D)*1400,Math.sin(B)*Math.sin(D)*1400)}c.setAttribute("position",new Ge(h,3));let p=new so({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),u=new lr(c,p);u.frustumCulled=!1,e.add(u);let d=new xo(i),m=new or,y=new _o;y.material=t.material,y.scale.setScalar(1e3),m.add(y);let g=null,f=-99;e.fog=new na(13623790,380,2600);let v=new L,S=new L,x=new ze(12179182),M=new ze(1055792),E=new ze(15181690),_=new ze(16761994),T=new ze(16774890),C=new ze(9414911),R=new ze;function I(N,B,D){let k=Math.sin((N-6)/12*Math.PI)*72,X=N/24*Math.PI*2;v.setFromSphericalCoords(1,mo.degToRad(90-k),X),n.sunPosition.value.copy(v),n.time&&(n.time.value=D);let O=nd(-8,12,k),ee=1-Math.min(1,Math.abs(k)/18);b.night=1-O,t.position.copy(B),u.position.copy(B);let H=k>-2?v:S.set(-v.x,Math.abs(v.y)+.3,-v.z).normalize();s.position.set(B.x+H.x*300,B.y+H.y*300,B.z+H.z*300),s.target.position.copy(B),s.intensity=O*1.75+(1-O)*.55,R.copy(T).lerp(_,ee*O),O<.5&&R.lerp(C,1-O*2),s.color.copy(R),l.intensity=.75-O*.3,l.color.setHex(O>.5?13625599:7308984),i.toneMappingExposure=.8,n.skyGain.value=.3+(1-O)*.6,p.opacity=it((1-O)*1.6-.6,0,1),R.copy(M).lerp(x,O).lerp(E,ee*.45*O+ee*.2),e.fog.color.copy(R),e.environmentIntensity=.15+O*.2;for(let Z of K0)Z.emissiveIntensity=b.night*1.1;for(let Z of j0)Z.emissiveIntensity=b.night*3;Xh.emissiveIntensity=.6+b.night*2.4,el.emissiveIntensity=.8+b.night*1.2,Kh.uTime.value=D,xs&&(xs.position.x=Math.round(B.x/50)*50,xs.position.z=Math.round(B.z/50)*50,il.position.x=xs.position.x,il.position.z=xs.position.z),Math.abs(N-f)>.25&&(g&&g.dispose(),g=d.fromScene(m,0,1,2e3),e.environment=g.texture,f=N,O0(g.texture,.25+O*.5),_s.glass.envMap=g.texture,_s.glass.envMapIntensity=.35+O*.65)}return{update:I,sun:s}}var ct=null,pn=null,nl=null,Ao=null,bo,Eo,sl,Sr,To,rl,ol,al,wo,Qn=!1;function dg(){if(ct){ct.state==="suspended"&&ct.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(i)try{ct=new i,pn=ct.createGain(),pn.gain.value=.45,pn.connect(ct.destination),nl=ct.createBuffer(1,ct.sampleRate*2,ct.sampleRate);let e=nl.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;Sr=ct.createBiquadFilter(),Sr.type="lowpass",Sr.frequency.value=700,sl=ct.createGain(),sl.gain.value=0,bo=ct.createOscillator(),bo.type="sawtooth",bo.frequency.value=50,Eo=ct.createOscillator(),Eo.type="square",Eo.frequency.value=25;let t=ct.createGain();t.gain.value=.4,bo.connect(Sr),Eo.connect(t),t.connect(Sr),Sr.connect(sl),sl.connect(pn),bo.start(),Eo.start(),wo=ct.createOscillator(),wo.type="sawtooth",wo.frequency.value=30;let n=ct.createBiquadFilter();n.type="lowpass",n.frequency.value=400,al=ct.createGain(),al.gain.value=0,wo.connect(n),n.connect(al),al.connect(pn),wo.start(),To=ct.createOscillator(),To.type="triangle",To.frequency.value=700,rl=ct.createGain(),rl.gain.value=0,To.connect(rl),rl.connect(pn),To.start();let s=ct.createBufferSource();s.buffer=nl,s.loop=!0;let r=ct.createBiquadFilter();r.type="bandpass",r.frequency.value=1900,r.Q.value=6,Ao=ct.createGain(),Ao.gain.value=0,s.connect(r),r.connect(Ao),Ao.connect(pn),s.start();let o=ct.createBufferSource();o.buffer=nl,o.loop=!0;let a=ct.createBiquadFilter();a.type="lowpass",a.frequency.value=350,ol=ct.createGain(),ol.gain.value=0,o.connect(a),a.connect(ol),ol.connect(pn),o.start()}catch(e){console.warn("Audio no disponible",e),ct=null}}function nn(i,e,t,n="lowpass",s=1){let r=ct.currentTime,o=ct.createBufferSource();o.buffer=nl;let a=ct.createBiquadFilter();a.type=n,a.frequency.value=e,a.Q.value=s;let l=ct.createGain();l.gain.setValueAtTime(t,r),l.gain.exponentialRampToValueAtTime(.001,r+i),o.connect(a),a.connect(l),l.connect(pn),o.start(r,Math.random()*1,i+.05)}function Zt(i,e,t,n="sine",s=0,r=0){let o=ct.currentTime+s,a=ct.createOscillator();a.type=n,a.frequency.setValueAtTime(i,o),r&&a.frequency.exponentialRampToValueAtTime(Math.max(20,i*r),o+e);let l=ct.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(t,o+.02),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(pn),a.start(o),a.stop(o+e+.05)}function Ze(i,e=1){if(!(!ct||Qn||e<=.01))switch(e=Math.min(1,e),i){case"shot":nn(.18,1800,.9*e),Zt(140,.08,.4*e,"square",0,.4);break;case"smg":nn(.1,2200,.6*e);break;case"rifle":nn(.16,1400,.9*e),Zt(110,.1,.4*e,"square",0,.3);break;case"shotgun":nn(.4,900,1*e),Zt(80,.2,.6*e,"square",0,.3);break;case"punch":nn(.08,500,.5*e);break;case"explosion":nn(1.6,300,1*e),Zt(60,1,.8*e,"sine",0,.3);break;case"crash":nn(.35,700,.8*e,"bandpass",.8);break;case"hit":nn(.06,3e3,.3*e,"highpass");break;case"horn":Zt(400,.4,.25*e,"square"),Zt(500,.4,.2*e,"square");break;case"pickup":Zt(880,.12,.3*e,"triangle"),Zt(1320,.18,.3*e,"triangle",.08);break;case"kick":Zt(110,.18,.55*e,"sine",0,.35);break;case"hat":nn(.04,7e3,.18*e,"highpass");break;case"bass":Zt((e>0,55),.22,.3*e,"sawtooth",0,1);break;case"drill":nn(.14,2600,.35*e,"bandpass",4),Zt(320,.14,.08*e,"sawtooth");break;case"glass":nn(.35,4500,.8*e,"highpass"),Zt(2400,.12,.15*e,"triangle",0,.5);break;case"alarm":Zt(880,.25,.22*e,"square"),Zt(660,.25,.22*e,"square",.25);break;case"vault":nn(1.2,200,.9*e),Zt(70,1.2,.5*e,"sawtooth",0,.6);break;case"click":Zt(900,.03,.12*e,"triangle");break;case"empty":Zt(1200,.04,.15*e,"square");break;case"reload":Zt(600,.05,.2*e,"square"),Zt(400,.05,.2*e,"square",.15);break;case"door":nn(.12,300,.4*e);break;case"mission":[523,659,784,1046].forEach((t,n)=>Zt(t,.35,.25*e,"triangle",n*.13));break;case"fail":[392,330,262].forEach((t,n)=>Zt(t,.45,.25*e,"sawtooth",n*.18));break;case"cash":Zt(1568,.1,.2*e,"square"),Zt(2093,.25,.2*e,"square",.08);break}}function br(i,e,t=!1){if(!ct)return;let n=ct.currentTime,s=Qn?0:i&&!t?.12:0;sl.gain.setTargetAtTime(s,n,.1),bo.frequency.setTargetAtTime(45+e*160,n,.05),Eo.frequency.setTargetAtTime(22+e*80,n,.05),Sr.frequency.setTargetAtTime(400+e*1600,n,.05),al.gain.setTargetAtTime(Qn?0:i&&t?.18:0,n,.2),wo.frequency.setTargetAtTime(25+e*60,n,.1)}function pg(i,e){if(!ct)return;let t=ct.currentTime;rl.gain.setTargetAtTime(Qn?0:i*.06,t,.1),To.frequency.setTargetAtTime(Math.sin(e*3)>0?960:720,t,.05)}function mg(i){!ct||!Ao||Ao.gain.setTargetAtTime(Qn?0:i*.35,ct.currentTime,.06)}function gg(i){ct&&ol.gain.setTargetAtTime(Qn?0:i*.25,ct.currentTime,.5)}function xg(){return Qn=!Qn,pn&&(pn.gain.value=Qn?0:.45),Qn}var Sb=`
attribute float size; attribute vec4 pcolor; varying vec4 vC; uniform float uScale;
void main(){ vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = size * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,bb=`
varying vec4 vC;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if(d > 0.5) discard;
  float a = vC.a * (1.0 - smoothstep(0.15, 0.5, d)); gl_FragColor = vec4(vC.rgb, a); }`,jh=class{constructor(e,t){this.max=e,this.next=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.grav=new Float32Array(e),this.alpha=new Float32Array(e),this.drag=new Float32Array(e),this.geo=new Et,this.aPos=new Jt(this.pos,3),this.aPos.setUsage(Za),this.aCol=new Jt(this.col,4),this.aCol.setUsage(Za),this.aSize=new Jt(this.size,1),this.aSize.setUsage(Za),this.geo.setAttribute("position",this.aPos),this.geo.setAttribute("pcolor",this.aCol),this.geo.setAttribute("size",this.aSize),this.mat=new Ut({uniforms:{uScale:b.pointScale},vertexShader:Sb,fragmentShader:bb,transparent:!0,depthWrite:!1,blending:t?Wi:Os}),this.points=new lr(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,b.scene.add(this.points),this.active=0}emit(e,t,n,s,r,o,a,l,c,h,p,u,d=0,m=0,y=0){let g=this.next;this.next=(this.next+1)%this.max;let f=g*3,v=g*4;this.pos[f]=e,this.pos[f+1]=t,this.pos[f+2]=n,this.vel[f]=s,this.vel[f+1]=r,this.vel[f+2]=o,this.col[v]=c,this.col[v+1]=h,this.col[v+2]=p,this.col[v+3]=u,this.alpha[g]=u,this.life[g]=a,this.maxLife[g]=a,this.size[g]=l,this.grow[g]=d,this.grav[g]=m,this.drag[g]=y,this.active=1.5}update(e){if(this.active<=0)return;let t=!1;for(let n=0;n<this.max;n++){if(this.life[n]<=0)continue;if(this.life[n]-=e,this.life[n]<=0){this.size[n]=0;continue}t=!0;let s=n*3,r=1-this.drag[n]*e;this.vel[s]*=r,this.vel[s+2]*=r,this.vel[s+1]=this.vel[s+1]*r-this.grav[n]*e,this.pos[s]+=this.vel[s]*e,this.pos[s+1]+=this.vel[s+1]*e,this.pos[s+2]+=this.vel[s+2]*e,this.pos[s+1]<-1&&(this.pos[s+1]=-1),this.size[n]+=this.grow[n]*e,this.col[n*4+3]=this.alpha[n]*Math.min(1,this.life[n]/this.maxLife[n]*1.5)}t||(this.active-=e),this.aPos.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aSize.needsUpdate=!0}},Io,Xs,Md,Ws,Ed=[],Sd=0,ys=null,ll=0,Td=600,vg=new je,_g=new fi,Eb=new L(1,1,1),yg=new L,Tb=new L(0,1,0);function Mg(i,e,t,n){ys&&(_g.setFromAxisAngle(Tb,n),yg.set(i,e+.11,t),vg.compose(yg,_g,Eb),ys.setMatrixAt(ll,vg),ll=(ll+1)%Td,ys.count=Math.max(ys.count,ll===0?Td:ll),ys.instanceMatrix.needsUpdate=!0)}var cl=64,wd,Qh,Ro,Co,bd=0;function Sg(){Io=new jh(1400,!0),Xs=new jh(1400,!1),wd=new Float32Array(cl*6),Qh=new Float32Array(cl*6),Ro=new Float32Array(cl),Co=new Et,Co.setAttribute("position",new Jt(wd,3)),Co.setAttribute("color",new Jt(Qh,3)),Md=new oa(Co,new no({vertexColors:!0,transparent:!0,blending:Wi,depthWrite:!1})),Md.frustumCulled=!1,b.scene.add(Md),Ws=new Ca(16755285,0,40,2),b.scene.add(Ws),ys=new ji(new hn(.26,.55).rotateX(-Math.PI/2),new _i({color:657930,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),Td),ys.count=0,ys.frustumCulled=!1,b.scene.add(ys);let i=new Ds(1,16).rotateX(-Math.PI/2);for(let e=0;e<40;e++){let t=new se(i,new _i({color:0,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));t.visible=!1,b.scene.add(t),Ed.push(t)}}var Po=0,eu=0;function bg(i,e,t=.08,n=16755285){e<eu*(Po>0?1:0)||(Ws.position.copy(i),Ws.color.setHex(n),eu=e,Po=t,Ws.userData.dur=t)}function Lo(i,e){let t=bd;bd=(bd+1)%cl,wd.set([i.x,i.y,i.z,e.x,e.y,e.z],t*6),Ro[t]=.07}function tu(i,e,t,n,s,r=.85){let o=Ed[Sd];Sd=(Sd+1)%Ed.length,o.position.set(i,e+.13,t),o.scale.setScalar(n),o.rotation.y=Math.random()*6,o.material.color.setHex(s),o.material.opacity=r,o.visible=!0}function hl(i){for(let e=0;e<3;e++)Io.emit(i.x,i.y,i.z,_e(-1,1),_e(-1,1),_e(-1,1),.05,_e(.3,.5),1,.8,.3,1);bg(i,6,.05,16764006)}function es(i,e=8){for(let t=0;t<e;t++)Io.emit(i.x,i.y,i.z,_e(-4,4),_e(1,5),_e(-4,4),_e(.2,.45),_e(.06,.12),1,.75,.3,1,0,12)}function iu(i,e=5){for(let t=0;t<e;t++)Xs.emit(i.x,i.y,i.z,_e(-1,1),_e(.5,2),_e(-1,1),_e(.5,1),_e(.2,.4),.6,.57,.5,.6,.8)}function ul(i,e=10){for(let t=0;t<e;t++)Xs.emit(i.x,i.y,i.z,_e(-2,2),_e(0,3),_e(-2,2),_e(.3,.6),_e(.08,.18),.5,0,0,.95,0,9)}function Ad(i,e=.25,t=1){Xs.emit(i.x+_e(-.4,.4),i.y,i.z+_e(-.4,.4),_e(-.3,.3),_e(1.5,3),_e(-.3,.3),_e(1.5,2.5),t*_e(.6,1),e,e,e,.55,1.5*t,0,.3)}function fl(i,e=1){Io.emit(i.x+_e(-.5,.5)*e,i.y,i.z+_e(-.5,.5)*e,_e(-.3,.3),_e(2,4),_e(-.3,.3),_e(.3,.6),e*_e(.6,1.1),1,_e(.35,.6),.1,.9,-.5)}function Rd(i,e=10,t=0,n=0){Xs.emit(i.x+_e(-.3,.3),i.y,i.z+_e(-.3,.3),t+_e(-.6,.6),_e(.4,1)+e*.02,n+_e(-.6,.6),_e(.5,1),_e(.25,.45)+e*.008,.95,.97,1,.5,.9,3,.4)}function Eg(i){Xs.emit(i.x,i.y,i.z,_e(-.3,.3),_e(.2,.6),_e(-.3,.3),.6,.25,.8,.8,.8,.25,1.2)}function Tg(i,e=1){for(let t=0;t<70;t++){let n=Math.random()*Math.PI*2,s=Math.random()*Math.PI*.6,r=_e(4,13)*e;Io.emit(i.x,i.y+.5,i.z,Math.cos(n)*Math.sin(s)*r,Math.cos(s)*r*.8,Math.sin(n)*Math.sin(s)*r,_e(.5,1.1),_e(1.5,3.2)*e,1,_e(.4,.8),.1,1,2.5,-1,2.5)}for(let t=0;t<45;t++)Xs.emit(i.x+_e(-2,2),i.y+_e(0,2),i.z+_e(-2,2),_e(-3,3),_e(2,7),_e(-3,3),_e(2.5,4.5),_e(2,3.5)*e,.12,.11,.1,.75,2.5,-.5,.8);es(i,30),bg(new L(i.x,i.y+2,i.z),60,.35,16746547),tu(i.x,0,i.z,3.5*e,657930,.8)}function wg(i){Io.update(i),Xs.update(i);let e=!1;for(let t=0;t<cl;t++)if(Ro[t]>0){Ro[t]-=i,e=!0;let n=Math.max(0,Ro[t]/.07);Qh.set([1*n,.85*n,.4*n,1*n,.85*n,.4*n],t*6),Ro[t]<=0&&Qh.fill(0,t*6,t*6+6)}e&&(Co.attributes.position.needsUpdate=!0,Co.attributes.color.needsUpdate=!0),Po>0&&(Po-=i,Ws.intensity=Math.max(0,eu*(Po/(Ws.userData.dur||.1))),Po<=0&&(Ws.intensity=0,eu=0))}var dl=[0,1,3,6,10,16];function sn(i){b.crime+=i;let e=0;for(let t=0;t<dl.length;t++)b.crime>=dl[t]&&(e=t);e>b.wanted&&(b.wanted=e,b.lostTimer=0)}function Ni(i){b.wanted=Math.max(0,Math.min(5,i)),b.crime=dl[b.wanted],b.lostTimer=0}function Cd(i,e,t){b.noises.push({x:i,z:e,r:t,t:b.time}),b.noises.length>30&&b.noises.shift()}function mn(i,e,t,n=160){let s=b.camera.position,r=Math.hypot(s.x-i,s.y-e,s.z-t);return Math.max(0,1-r/n)}function nu(i,e,t=1){Tg(i,t),Ze("explosion",mn(i.x,i.y,i.z,400));let n=b.camera.position.distanceTo(i);b.shake=Math.max(b.shake,1.4*Math.max(0,1-n/80)),Cd(i.x,i.z,70);let s=9*t;for(let o of b.peds){if(o.dead)continue;let a=Math.hypot(o.pos.x-i.x,o.pos.z-i.z);a<s&&o.damage(220*(1-a/s),e,{x:(o.pos.x-i.x)/(a||1),z:(o.pos.z-i.z)/(a||1)},!0)}for(let o of b.vehicles){if(o.dead)continue;let a=Math.hypot(o.pos.x-i.x,o.pos.z-i.z);if(a<s&&a>.01){o.damage(900*(1-a/s),e),o.hp<=0&&(o.burn=Math.min(o.burn<0?99:o.burn,.4+Math.random()*1.2));let l=12*(1-a/s);o.vel.x+=(o.pos.x-i.x)/a*l,o.vel.z+=(o.pos.z-i.z)/a*l}}let r=b.player;if(r&&!r.dead){let o=r.getPos(),a=Math.hypot(o.x-i.x,o.z-i.z,(o.y-i.y)*.5);a<s&&r.damage(130*(1-a/s)+(a<.5?60:0),"explosion")}}var ou=[],su={},ru=null,$t={beams:[],ball:null,dance:null,danceCtx:null,danceT:0,beatT:0,beat:0,club:null};function Mi(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new cr(s);return n&&(o.wrapS=o.wrapT=Vi),o.colorSpace=ui,o.anisotropy=8,o.userData.canvas=s,o.userData.ctx=r,o}function qs(i,e,t,n,s){for(let r=0;r<s;r++){let o=(Math.random()-.5)*n;i.fillStyle=o>0?`rgba(255,255,255,${o})`:`rgba(0,0,0,${-o})`,i.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*2,1+Math.random()*2)}}function rn(i,e=.3,t={}){return new Ie({map:i,emissive:16777215,emissiveMap:i,emissiveIntensity:e,roughness:.75,...t})}function wb(){let i=Mi(256,256,(f,v,S)=>{for(let x=0;x<4;x++)for(let M=0;M<4;M++)f.fillStyle=(x+M)%2?"#d9dcdf":"#f2f2ef",f.fillRect(x*64,M*64,64,64);qs(f,v,S,.08,2500),f.strokeStyle="rgba(0,0,0,.25)",f.lineWidth=2;for(let x=0;x<=4;x++)f.beginPath(),f.moveTo(x*64,0),f.lineTo(x*64,S),f.moveTo(0,x*64),f.lineTo(v,x*64),f.stroke()}),e=Mi(512,512,(f,v,S)=>{f.fillStyle="#ece8e1",f.fillRect(0,0,v,S);for(let x=0;x<26;x++){f.strokeStyle=`rgba(110,105,100,${.08+Math.random()*.18})`,f.lineWidth=.6+Math.random()*1.8,f.beginPath();let M=Math.random()*v,E=Math.random()*S;f.moveTo(M,E);for(let _=0;_<8;_++)M+=(Math.random()-.3)*70,E+=(Math.random()-.5)*70,f.lineTo(M,E);f.stroke()}qs(f,v,S,.05,3e3),f.strokeStyle="rgba(80,70,60,.35)",f.lineWidth=2,f.strokeRect(1,1,v-2,S-2),f.beginPath(),f.moveTo(v/2,0),f.lineTo(v/2,S),f.moveTo(0,S/2),f.lineTo(v,S/2),f.stroke()}),t=(f,v)=>Mi(256,256,(S,x,M)=>{S.fillStyle=f,S.fillRect(0,0,x,M),qs(S,x,M,.05,1800),S.fillStyle=v,S.fillRect(0,M*.76,x,M*.24),S.fillStyle="rgba(255,255,255,.35)",S.fillRect(0,M*.755,x,3),S.fillStyle="rgba(0,0,0,.18)";for(let E=0;E<8;E++)S.fillRect(E*32,M*.77,2,M*.23)}),n=Mi(256,256,(f,v,S)=>{f.fillStyle="#e6e6e2",f.fillRect(0,0,v,S),f.strokeStyle="rgba(0,0,0,.15)";for(let x=0;x<=4;x++)f.beginPath(),f.moveTo(x*64,0),f.lineTo(x*64,S),f.moveTo(0,x*64),f.lineTo(v,x*64),f.stroke()}),s=Mi(256,256,(f,v,S)=>{f.fillStyle="#333",f.fillRect(0,0,v,S),f.fillStyle="#fff",f.fillRect(70,100,116,56)}),r=Mi(256,256,(f,v,S)=>{f.fillStyle="#d8d8d8",f.fillRect(0,0,v,S);let x=["#e63946","#f1c40f","#2a9d8f","#3a86ff","#ff7f11","#8338ec","#06d6a0","#ffffff","#c1121f","#1d3557"];for(let M=0;M<4;M++){let E=M*64;f.fillStyle="#9aa0a6",f.fillRect(0,E+56,v,8);let _=2;for(;_<v-4;){let T=8+Math.random()*18,C=22+Math.random()*28;f.fillStyle=x[Math.floor(Math.random()*x.length)],f.fillRect(_,E+56-C,T,C),f.fillStyle="rgba(255,255,255,.35)",f.fillRect(_+2,E+56-C+4,T-4,4),_+=T+2}}}),o=f=>Mi(256,256,(v,S,x)=>{v.fillStyle=f,v.fillRect(0,0,S,x);for(let M=0;M<70;M++){v.strokeStyle=`rgba(0,0,0,${Math.random()*.18})`,v.beginPath();let E=Math.random()*x;v.moveTo(0,E),v.bezierCurveTo(S/3,E+6,S*.6,E-6,S,E),v.stroke()}v.fillStyle="rgba(0,0,0,.3)";for(let M=0;M<4;M++)v.fillRect(0,M*64,S,2)}),a=Mi(128,128,(f,v,S)=>{f.fillStyle="#5f8f4e",f.fillRect(0,0,v,S);for(let x=0;x<16;x++)f.fillStyle=x%2?"#7fae63":"#4d7a3e",f.fillRect(0,x*8,v,3);f.fillStyle="#e8f0d0",f.fillRect(v*.42,0,v*.16,S)}),l=Mi(256,256,(f,v,S)=>{f.fillStyle="#2c1a3e",f.fillRect(0,0,v,S),qs(f,v,S,.06,1500),f.fillStyle="rgba(255,47,180,.18)";for(let x=0;x<4;x++)f.fillRect(x*64+20,0,3,S);f.fillStyle="#ff2fb4",f.fillRect(0,S*.42,v,4),f.fillStyle="#25e3ff",f.fillRect(0,S*.52,v,3)}),c=Mi(256,256,(f,v,S)=>{f.fillStyle="#2a1e36",f.fillRect(0,0,v,S),f.fillStyle="#ff2fb4",f.fillRect(0,S*.42,v,4),f.fillStyle="#25e3ff",f.fillRect(0,S*.52,v,3)}),h=Mi(256,256,(f,v,S)=>{f.fillStyle="#1b1210",f.fillRect(0,0,v,S);for(let x=0;x<3;x++){f.fillStyle="#5a3a22",f.fillRect(0,x*85+78,v,7);for(let M=4;M<v-8;M+=12){let E=34+Math.random()*26;f.fillStyle=["#2ecc71","#f39c12","#e74c3c","#ecf0f1","#9b59b6","#3498db"][Math.floor(Math.random()*6)],f.globalAlpha=.85,f.fillRect(M,x*85+78-E,8,E),f.fillRect(M+2.5,x*85+78-E-10,3,10),f.globalAlpha=1}}}),p=Mi(256,64,(f,v,S)=>{f.fillStyle="#111",f.fillRect(0,0,v,S);for(let x=0;x<24;x++)f.fillStyle=x%3?"#25e3ff":"#ff2fb4",f.fillRect(8+x*10,S-10-Math.random()*40,6,4);f.fillStyle="#ff2fb4",f.font="bold 26px Impact",f.fillText("DJ",112,30)},!1),u=Mi(256,256,(f,v,S)=>{f.fillStyle="#7a1526",f.fillRect(0,0,v,S),f.strokeStyle="#d4a017",f.lineWidth=8,f.strokeRect(14,14,v-28,S-28),f.lineWidth=2,f.strokeRect(30,30,v-60,S-60),qs(f,v,S,.1,2e3)},!1),d=Mi(128,128,(f,v,S)=>{f.fillStyle="#8d939b",f.fillRect(0,0,v,S),qs(f,v,S,.12,1500),f.strokeStyle="rgba(0,0,0,.25)",f.strokeRect(0,0,v,S)}),m=Mi(256,256,(f,v,S)=>{f.fillStyle="#3b2457",f.fillRect(0,0,v,S),qs(f,v,S,.08,2e3),f.fillStyle="rgba(0,0,0,.25)";for(let x=0;x<8;x++)f.fillRect(x*32,0,2,S);f.fillStyle="#ff2fb4",f.fillRect(0,S*.12,v,6),f.fillStyle="#25e3ff",f.fillRect(0,S*.2,v,4)}),y=Mi(256,256,(f,v,S)=>{f.fillStyle="#1a0f26",f.fillRect(0,0,v,S),f.fillStyle="#ff2fb4",f.fillRect(0,S*.12,v,6),f.fillStyle="#25e3ff",f.fillRect(0,S*.2,v,4)}),g=Mi(128,128,()=>{},!0);$t.dance=g,$t.danceCtx=g.userData.ctx,Ag(0),ru={iTile:rn(i,.32,{roughness:.35}),iMarble:rn(e,.3,{roughness:.18,metalness:.05}),iWall:rn(t("#efe6d2","#8c6a4a"),.3),iWallBank:rn(t("#e9e1cf","#5a3a22"),.32),iWallJewel:rn(t("#1f3b4d","#d4a017"),.38),iWallGreen:rn(t("#e8f3ea","#2d6a3e"),.3),iCeil:new Ie({map:n,emissive:16774880,emissiveMap:s,emissiveIntensity:1.6,roughness:.9}),iShelf:rn(r,.4),iCounter:rn(o("#6b4428"),.25,{roughness:.5}),iWoodDark:rn(o("#2a1a12"),.3,{roughness:.4}),iSteel:new Ie({map:d,color:13620442,metalness:.85,roughness:.32,emissive:2237480}),iCash:rn(a,.35),iGlass:new Ie({color:13627391,transparent:!0,opacity:.22,roughness:.05,metalness:.3,depthWrite:!1}),iClubWall:new Ie({map:l,emissive:16777215,emissiveMap:c,emissiveIntensity:1.4,roughness:.8}),iClubCeil:new Ie({color:722704,roughness:1}),iBottles:rn(h,.7),iDJ:new Ie({map:p,emissive:16777215,emissiveMap:p,emissiveIntensity:1.3}),iDance:new Ie({map:g,emissive:16777215,emissiveMap:g,emissiveIntensity:1.5,roughness:.3}),iRug:rn(u,.3),iBlack:new Ie({color:1118481,roughness:.6}),iSofa:rn(Mi(64,64,f=>{f.fillStyle="#8a1538",f.fillRect(0,0,64,64),qs(f,64,64,.15,300)}),.35),iClubExt:new Ie({map:m,roughness:.8,emissive:16777215,emissiveMap:y,emissiveIntensity:1.2}),iCanopy:new Ie({color:15921906,emissive:16777215,emissiveIntensity:.9,roughness:.6}),iRedPaint:new Ie({color:13111342,roughness:.5,metalness:.2})}}function Ag(i){let e=$t.danceCtx,t=8,n=128/t,s=["#ff2fb4","#25e3ff","#ffe600","#7c3aed","#00ff88","#ff6a00"];for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=(r*7+o*3+Math.floor(i*2))%9;e.fillStyle=a<6?s[(a+Math.floor(i))%s.length]:"#140c1e",e.fillRect(r*n+1,o*n+1,n-2,n-2)}e.fillStyle="#000";for(let r=0;r<=t;r++)e.fillRect(r*n-1,0,2,128),e.fillRect(0,r*n-1,128,2);$t.dance&&($t.dance.needsUpdate=!0)}var Ms=i=>ru&&ru[i]||_s[i];function Ab(i){return su[i]||(su[i]={pos:[],nor:[],uv:[]})}function Pd(i,e,t,n,s,r,o){let a=Ab(i);for(let l of[0,1,2,0,2,3]){let c=[e,t,n,s][l];a.pos.push(c[0],c[1],c[2]),a.nor.push(r[0],r[1],r[2]),a.uv.push(o[l][0],o[l][1])}}function Rb(i,e,t,n,s,r,o,a={}){let l=a.s||2,c=a.vs||l,h=[[[0,0,1],(e+n)/2,s,(u,d,m)=>[[e/u,d],[n/u,d],[n/u,m],[e/u,m]],[[e,r,s],[n,r,s],[n,o,s],[e,o,s]]],[[0,0,-1],(e+n)/2,t,(u,d,m)=>[[-n/u,d],[-e/u,d],[-e/u,m],[-n/u,m]],[[n,r,t],[e,r,t],[e,o,t],[n,o,t]]],[[1,0,0],n,(t+s)/2,(u,d,m)=>[[-s/u,d],[-t/u,d],[-t/u,m],[-s/u,m]],[[n,r,s],[n,r,t],[n,o,t],[n,o,s]]],[[-1,0,0],e,(t+s)/2,(u,d,m)=>[[t/u,d],[s/u,d],[s/u,m],[t/u,m]],[[e,r,t],[e,r,s],[e,o,s],[e,o,t]]]];for(let[u,d,m,y,g]of h){let f=a.inKey&&a.ic&&u[0]*(a.ic[0]-d)+u[2]*(a.ic[1]-m)>0,v=f?a.inKey:i,S=f?l:a.os||l,x=f?c:a.ovs||c;Pd(v,g[0],g[1],g[2],g[3],u,y(S,r/x,o/x))}let p=a.ts||l;return Pd(a.top||i,[e,o,s],[n,o,s],[n,o,t],[e,o,t],[0,1,0],[[e/p,-s/p],[n/p,-s/p],[n/p,-t/p],[e/p,-t/p]]),a.bottom!==!1&&Pd(a.bottom||i,[e,r,t],[n,r,t],[n,r,s],[e,r,s],[0,-1,0],[[e/p,t/p],[n/p,t/p],[n/p,s/p],[e/p,s/p]]),a.collide?In(e,t,n,s,a.ch??o):null}var pl=class{constructor(e,t,n,s){this.x=e,this.z=t,this.fx=n,this.fz=s,this.rx=-s,this.rz=n}p(e,t){return[this.x+this.fx*e+this.rx*t,this.z+this.fz*e+this.rz*t]}v(e,t){let[n,s]=this.p(e,t);return{x:n,z:s}}rect(e,t,n,s){let[r,o]=this.p(e,n),[a,l]=this.p(t,s);return[Math.min(r,a),Math.min(o,l),Math.max(r,a),Math.max(o,l)]}box(e,t,n,s,r,o,a,l){let[c,h,p,u]=this.rect(t,n,s,r);return Rb(e,c,h,p,u,o,a,l)}yaw(){return Math.atan2(this.fx,this.fz)}yawR(){return Math.atan2(this.rx,this.rz)}};function Id(i,e,t,n,s){let o=i.p(-t/2,0),a=s.door||2.4,l=s.doorH||3,c=s.ext,h=s.int,p=n+.35,u=!c.startsWith("i"),d=(S,x,M,E,_=0,T=p,C=!0)=>i.box(c,S,x,M,E,_,T,{inKey:h,ic:o,s:3,vs:s.vs||n,os:u?32:3,ovs:u?28:n,collide:C,top:"roof",bottom:!1});i.box(s.floor,-t,0,-e/2,e/2,0,.105,{top:s.floor,ts:s.fs||2,bottom:!1}),i.box(c,-t,0,-e/2,e/2,n,p,{top:"roof",bottom:s.ceil,ts:4,s:u?32:3,vs:u?28:n}),d(-t,-t+.3,-e/2,e/2),d(-t,0,-e/2,-e/2+.3),d(-t,0,e/2-.3,e/2),d(-.3,0,-e/2,-a/2),d(-.3,0,a/2,e/2),d(-.3,0,-a/2,a/2,l,p,!1),i.box("iBlack",-1.4,.6,-a/2,a/2,.02,.115,{bottom:!1});let[m,y,g,f]=i.rect(-t+.3,-.3,-e/2+.3,e/2-.3),v={id:s.id,x0:m,z0:y,x1:g,z1:f,ceil:n,F:i,door:{o:i.v(1.6,0),i:i.v(-1.6,0),d:i.v(0,0)},doorRect:i.rect(-.6,.2,-a/2-.1,a/2+.1)};return ou.push(v),v}var Ld=(i,e,t,n,s,r,o,a,l,c=.9)=>{let[h,p]=i.p(e,t);return Dn(o,h,n,p,s,r,i.yaw(),a,l,c)};function Vs(i,e={}){let t=new pl(i.x,i.z,i.fx,i.fz),n=e.W||14,s=e.D||12,r=4.2,o=Id(t,n,s,r,{id:i.id,ext:e.ext||"house2",int:e.int||"iWall",floor:e.floor||"iTile",ceil:"iCeil"}),a=-s+3.4;if(t.box("iCounter",a-.45,a+.45,-n/2+.3,2.6,0,1.05,{collide:!0,s:1.5}),t.box("iSteel",a-.3,a+.1,-1.9,-1.2,1.05,1.32,{}),e.glass&&t.box("iGlass",a-.05,a+.05,-n/2+.3,2.6,1.05,2.5,{collide:!0,ch:2.5}),e.noShelves?t.box("iWoodDark",-s+.3,-s+.85,-n/2+.4,n/2-.4,0,2,{s:2}):t.box("iShelf",-s+.3,-s+.85,-n/2+.4,n/2-.4,0,2.4,{s:2.2,vs:2.4,top:"iCounter"}),!e.noShelves){t.box("iShelf",a+1.2,-1.3,-n/2+.3,-n/2+.85,0,2.2,{collide:!0,s:2.2,vs:2.2,top:"iCounter"}),t.box("iShelf",a+1.2,-1.3,n/2-.85,n/2-.3,0,2.2,{collide:!0,s:2.2,vs:2.2,top:"iCounter"});for(let l of[-2.8,2.8])t.box("iShelf",a+1.6,-2.2,l-.4,l+.4,0,1.6,{collide:!0,s:2.2,vs:1.6,top:"iCounter"})}return i.clerkPos=t.p(a-1.1,-.6),i.clerkH=t.yaw(),i.robPos=t.p(a+1,-.6),i.interior=o,o.site=i,e.awn&&t.box(e.awn,0,2.2,-n/2,n/2,3.15,3.3,{s:3}),Ld(t,.06,0,3.75,Math.min(n-2,10),.95,e.sign||i.name.toUpperCase(),e.bg||"#c8102e",e.fg||"#fff",.9),{F:t,I:o,W:n,D:s,H:r}}function rg(i){let{F:e}=Vs(i,{W:12,D:10,ext:"house6",awn:"cRed",sign:"BOMBA ISLA \xB7 TIENDA",bg:"#c8102e"});e.box("iRedPaint",3,13,-8,8,4.6,5.1,{bottom:"iCanopy",s:4});for(let s of[4,12])for(let r of[-7,7]){e.box("iSteel",s-.2,s+.2,r-.2,r+.2,0,4.6);let[o,a]=e.p(s,r);Ln(o,a,.3,4.6)}for(let s of[-3.2,3.2])e.box("roof",7,9,s-.6,s+.6,0,.25,{collide:!0}),e.box("iRedPaint",7.6,8.4,s-.35,s+.35,.25,1.75,{collide:!0}),e.box("iBlack",7.55,8.45,s-.2,s+.2,1.1,1.5,{});let[t,n]=e.p(13.5,8.5);Dn("BOMBA ISLA",t,6.2,n,5,1.4,e.yaw(),"#c8102e","#fff",1)}function og(i){Vs(i,{ext:"house0",int:"iWallGreen",awn:"cGreen",sign:"\u271A FARMACIA LOS CORALES",bg:"#1b7a3a"})}function ag(i){let{F:e,D:t}=Vs(i,{W:11,D:9,ext:"hotel",int:"iWallBank",floor:"iMarble",glass:!0,noShelves:!0,sign:"CASA DE CAMBIO CARIBE \xB7 US$ \u20AC",bg:"#0f3d2e",fg:"#ffd700"});i.guardPos=e.p(-2.2,4),i.guardH=e.yaw(),e.box("iSteel",-t+.9,-t+1.8,3.4,4.6,0,1.4,{collide:!0})}function lg(i){let e=new pl(i.x,i.z,i.fx,i.fz),t=26,n=28,s=7.5,r=Id(e,t,n,s,{id:i.id,ext:"hotel",int:"iWallBank",floor:"iMarble",fs:3,ceil:"iCeil",door:3.2,doorH:3.6,vs:7.5});i.interior=r,r.site=i,e.box("sidewalk",0,3.2,-9.5,9.5,0,.3,{s:4});for(let x of[-8,-4.5,4.5,8]){e.box("gold",1,1.7,x-.35,x+.35,.3,9,{});let[M,E]=e.p(1.35,x);Ln(M,E,.45,9)}e.box("gold",0,2.2,-9.5,9.5,9,9.8,{s:4}),e.box("gold",-n,0,-t/2-.2,t/2+.2,s+.35,s+.95,{s:4}),Ld(e,.1,0,5.6,14,2.4,"BANCO DEL ESTE","#0f3d2e","#ffd700",1),e.box("iRug",-11,-.6,-2.2,2.2,.105,.12,{top:"iRug",ts:100,bottom:!1});for(let x of[-4,-8.5])for(let M of[-7.5,7.5]){e.box("gold",x-.4,x+.4,M-.4,M+.4,0,s,{s:1});let[E,_]=e.p(x,M);Ln(E,_,.5,s)}for(let x of[-10.5,10.5])e.box("iWoodDark",-6.6,-4.4,x-.5,x+.5,0,.5,{collide:!0});let o=-12;e.box("iCounter",o-.5,o+.5,-t/2+.3,8.6,0,1.15,{collide:!0,ch:2.6,s:1.5}),e.box("iGlass",o-.06,o+.06,-t/2+.3,8.6,1.15,2.6,{});for(let x of[-8,-3,2])e.box("iSteel",o-.4,o-.05,x-.35,x+.35,1.15,1.4,{});i.tellers=[-8,-3,2].map(x=>({p:e.p(o-1.3,x),h:e.yaw()})),i.guards=[[-2.5,-5.5],[-2.5,5.5]].map(([x,M])=>({p:e.p(x,M),h:e.yaw()})),i.robPos=e.p(o+1.3,-3);for(let x of[-15.5,-18.5])e.box("iWoodDark",x-.6,x+.6,-11.5,-9.3,0,.8,{collide:!0}),e.box("iBlack",x-.15,x+.25,-10.8,-10,.8,1.25,{});let a=-20.4,l=6.5;e.box("iSteel",a-.6,a,-l,-1.9,0,s,{collide:!0,s:2}),e.box("iSteel",a-.6,a,1.9,l,0,s,{collide:!0,s:2}),e.box("iSteel",a-.6,a,-1.9,1.9,3.5,s,{s:2}),e.box("iSteel",-n+.3,a,-l,-l+.5,0,s,{collide:!0,s:2}),e.box("iSteel",-n+.3,a,l-.5,l,0,s,{collide:!0,s:2}),e.box("iSteel",-n+.3,a-.6,-l+.5,l-.5,.105,.13,{top:"iSteel",ts:2,bottom:!1});for(let x of[-5.6,5.6]){e.box("iSteel",-27.4,-21.6,x-.4,x+.4,0,2.6,{collide:!0});for(let M=0;M<3;M++)for(let E=-27;E<-22;E+=.62)e.box("gold",E,E+.5,x-.3,x+.3,.55+M*.75,.75+M*.75,{})}let c=new Dt,[h,p]=e.p(a+.32,1.95);c.position.set(h,0,p),c.rotation.y=e.yawR()+Math.PI/2;let u=new Dt,d=new se(new Tt(1.75,1.75,.6,40),Ms("iSteel"));d.rotation.x=Math.PI/2;let m=new se(new An(1.6,.09,8,40),Ms("gold"));m.position.z=.32,u.add(d,m);for(let x=0;x<3;x++){let M=new se(new De(1.6,.1,.1),Ms("gold"));M.position.z=.4,M.rotation.z=x*Math.PI/3,u.add(M)}let y=new se(new Tt(.22,.22,.25,16),Ms("gold"));y.rotation.x=Math.PI/2,y.position.z=.42,u.add(y);for(let x=0;x<10;x++){let M=new se(new Tt(.08,.08,.3,8),Ms("iSteel")),E=x/10*Math.PI*2;M.position.set(Math.cos(E)*1.75,Math.sin(E)*1.75,0),M.rotation.z=E+Math.PI/2,u.add(M)}u.position.set(-1.95,1.8,0),u.traverse(x=>{x.isMesh&&(x.castShadow=!0,x.receiveShadow=!0)}),c.add(u),b.scene.add(c),b.buildingMeshes.push(d);let[g,f,v,S]=e.rect(a-.6,a,-1.9,1.9);i.vault={pivot:c,base:c.rotation.y,open:0,target:0,col:In(g,f,v,S,3.5),drillPos:e.p(a+1.1,0),sparkPos:e.p(a+.45,.2)},i.loot=[];for(let x of[-23.2,-25.8])for(let M of[-2.6,0,2.6]){let E=new Dt,_=new se(new De(1.1,.5,.7),Ms("iSteel"));_.position.y=.4,E.add(_);for(let R=0;R<6;R++){let I=new se(new De(.32,.14,.2),Ms("iCash"));I.position.set(-.35+R%3*.35,.72+Math.floor(R/3)*.15,R%2?.12:-.12),E.add(I)}let[T,C]=e.p(x,M);E.position.set(T,0,C),E.rotation.y=e.yaw(),E.traverse(R=>{R.isMesh&&(R.castShadow=!0)}),b.scene.add(E),i.loot.push({g:E,x:T,z:C,taken:!1})}}function cg(i){let t=Vs(i,{W:12,D:10,ext:"house1",int:"iWallJewel",floor:"iMarble",noShelves:!0,sign:"JOYER\xCDA CORAL \xB7 ORO Y DIAMANTES",bg:"#0b1f33",fg:"#ffd700"}).F;i.cases=[];let n=[16766720,14743551,16726891,5032432,8191851];for(let s of[-2.9,-5.1])for(let r of[-3.4,0,3.4]){t.box("iCounter",s-.4,s+.4,r-.75,r+.75,0,.92,{collide:!0,ch:1.4});let[o,a]=t.p(s,r),l=new se(new De(1.5,.48,.8),Ms("iGlass"));l.position.set(o,1.16,a),l.rotation.y=t.yawR(),b.scene.add(l);let c=new Dt;for(let h=0;h<7;h++){let p=new se(h%3?new Ma(.06):new An(.07,.022,6,14),new Ie({color:n[h%n.length],metalness:.9,roughness:.15,emissive:n[h%n.length],emissiveIntensity:.25}));p.position.set(-.55+h*.18,.99,h%2?.12:-.12),h%3||(p.rotation.x=Math.PI/2),c.add(p)}c.position.set(o,0,a),c.rotation.y=t.yawR(),b.scene.add(c),i.cases.push({x:o,z:a,glass:l,loot:c,broken:!1})}i.robPos=null}function hg(i){let e=new pl(i.x,i.z,i.fx,i.fz),t=26,n=22,s=6,r=Id(e,t,n,s,{id:i.id,ext:"iClubExt",int:"iClubWall",floor:"iWoodDark",ceil:"iClubCeil",door:2.6,vs:6});i.interior=r,r.site=i,Ld(e,.08,0,4.4,12,2.2,"CLUB MEDUSA","#120018","#ff2fb4",1.6),e.box("gold",.8,1,-4.5,-1.6,0,1,{}),e.box("iRedPaint",.85,.95,-4.4,-1.7,.75,.85,{}),e.box("iDance",-14,-6,-5,5,.105,.14,{top:"iDance",ts:10,bottom:!1}),e.box("iDJ",-20.6,-19.2,-3,3,0,1.25,{collide:!0,s:6,vs:1.25,top:"iBlack"});for(let p of[-5,5])e.box("iBlack",-21.3,-20.1,p-.7,p+.7,0,2.8,{collide:!0});e.box("iCounter",-17,-5,-10.8,-10,0,1.1,{collide:!0,s:1.5}),e.box("iBottles",-17,-5,-12.7,-12.2,0,2.6,{s:3,vs:2.6,top:"iCounter"});for(let p of[-5,-9,-13])e.box("iSofa",p-1.3,p+1.3,11.2,12.6,0,.75,{collide:!0,s:1});e.box("iClubWall",-17.3,-17,7,8.4,0,s,{collide:!0,s:3,vs:6}),e.box("iClubWall",-17.3,-17,10.4,t/2-.3,0,s,{collide:!0,s:3,vs:6}),e.box("iClubWall",-17.3,-17,8.4,10.4,3,s,{s:3,vs:6}),e.box("iClubWall",-n+.3,-17,7,7.3,0,s,{collide:!0,s:3,vs:6}),e.box("iWoodDark",-20.4,-19.4,8.2,10.2,0,.8,{collide:!0}),e.box("iSteel",-21.6,-20.7,11,12.4,0,1.4,{collide:!0}),e.box("gold",-20.72,-20.66,11.5,11.9,.6,.9,{}),i.robPos=e.p(-19.8,11.6),i.bartender={p:e.p(-11,-11.4),h:e.yawR()},i.bouncers=[{p:e.p(1.6,2.4),h:e.yaw()},{p:e.p(-15.5,9.4),h:e.yaw()}],i.dancers=[];for(let p=0;p<9;p++)i.dancers.push({p:e.p(-7-Math.random()*6,-4+Math.random()*8),h:Math.random()*6.28});let o=p=>new _i({color:p,transparent:!0,opacity:.16,blending:Wi,depthWrite:!1,side:oi}),a=new wn(1.6,5.6,20,1,!0).translate(0,-2.8,0);[[-7,-3,16723892],[-7,3,2483199],[-13,-3,2483199],[-13,3,16770560]].forEach(([p,u,d],m)=>{let y=new se(a,o(d)),[g,f]=e.p(p,u);y.position.set(g,s-.05,f),y.raycast=()=>{},b.scene.add(y),$t.beams.push({m:y,ph:m*1.7})});let l=new se(new _a(.45,1),new Ie({color:14540253,metalness:1,roughness:.1,flatShading:!0,emissive:3355443})),[c,h]=e.p(-10,0);l.position.set(c,s-.8,h),b.scene.add(l),$t.ball=l,$t.club={x:e.p(-10,0)[0],z:e.p(-10,0)[1],I:r}}function ug(){for(let i in su){let e=su[i];if(!e.pos.length)continue;let t=new Et;t.setAttribute("position",new Ge(e.pos,3)),t.setAttribute("normal",new Ge(e.nor,3)),t.setAttribute("uv",new Ge(e.uv,2)),t.computeBoundingSphere();let n=new se(t,Ms(i)),s=n.material.transparent;n.castShadow=!s&&i!=="iDance"&&i!=="iRug",n.receiveShadow=!s,n.matrixAutoUpdate=!1,n.updateMatrix(),s&&(n.renderOrder=2),b.scene.add(n),s||b.buildingMeshes.push(n)}}function fg(){ru||wb()}function Ss(i,e){for(let t of ou)if(i>t.x0&&i<t.x1&&e>t.z0&&e<t.z1)return t;return null}function Rg(i,e){let t=Ss(i.x,i.z),n=Ss(e.x,e.z);return t===n?null:t?Math.hypot(i.x-t.door.i.x,i.z-t.door.i.z)>1.3?t.door.i:t.door.o:Math.hypot(i.x-n.door.o.x,i.z-n.door.o.z)>1.3?n.door.o:n.door.i}function Cg(i,e){for(let t of ou){let[n,s,r,o]=t.doorRect,a=Math.max(n,Math.min(i.x,r)),l=Math.max(s,Math.min(i.z,o)),c=i.x-a,h=i.z-l,p=c*c+h*h;if(p>=e*e)continue;if(p<1e-8){let d=t.F.fx,m=t.F.fz;return i.x=a+d*e,i.z=l+m*e,{nx:d,nz:m}}let u=Math.sqrt(p);return c/=u,h/=u,i.x=a+c*e,i.z=l+h*e,{nx:c,nz:h}}return null}function Pg(i){let e=b.player,t=e.getPos();for(let r of ou){let o=r.site&&r.site.vault;o&&o.open!==o.target&&(o.open+=Math.sign(o.target-o.open)*Math.min(Math.abs(o.target-o.open),i*.55),o.pivot.rotation.y=o.base-o.open*1.75,o.col.h=o.open>.35?-1:3.5)}let n=$t.club;if(!n)return;let s=Math.hypot(t.x-n.x,t.z-n.z);if(!(s>140)){$t.danceT+=i,$t.danceT>.25&&($t.danceT=0,Ag(b.time));for(let r of $t.beams)r.m.rotation.x=Math.sin(b.time*.9+r.ph)*.55,r.m.rotation.z=Math.cos(b.time*.7+r.ph)*.55;if($t.ball&&($t.ball.rotation.y+=i*1.2),!n.quiet&&($t.beatT-=i,$t.beatT<=0)){$t.beatT+=60/124/2;let o=Ss(t.x,t.z)===n.I?.9:Math.max(0,1-s/60)*.35;o>.02&&($t.beat%2===0?Ze("kick",o):Ze("hat",o),$t.beat%4===2&&Ze("bass",o*.6)),$t.beat++}}}function Dd(i){$t.club&&($t.club.quiet=i)}var Ai=[{id:"fists",name:"Pu\xF1os",dmg:18,range:2.4,rate:.45,melee:!0},{id:"pistol",name:"Pistola 9mm",dmg:34,range:160,rate:.22,clip:12,spread:.008,sound:"shot",price:0,ammoPrice:300,ammoPack:48},{id:"smg",name:"Subfusil",dmg:17,range:120,rate:.075,clip:30,spread:.03,auto:!0,sound:"smg",price:2500,ammoPrice:500,ammoPack:120},{id:"shotgun",name:"Escopeta",dmg:15,pellets:8,range:50,rate:.85,clip:6,spread:.07,sound:"shotgun",price:4e3,ammoPrice:600,ammoPack:24},{id:"rifle",name:"Rifle de asalto",dmg:30,range:220,rate:.1,clip:30,spread:.014,auto:!0,sound:"rifle",price:9e3,ammoPrice:900,ammoPack:120}],au=new Ia,bs=new L,Nd=new L,Ud=new L,Fd=new L;function Cb(i){for(;i;){if(i.userData&&i.userData.entity)return i.userData.entity;i=i.parent}return null}function zd(i){let e=Ai[i.weapon],t=b.camera;if(i.m.armR.updateMatrixWorld(!0),i.m.gun.getWorldPosition(Ud),e.melee){Ze("punch",.6);let o=Math.sin(i.heading),a=Math.cos(i.heading);for(let l of b.peds){if(l.dead)continue;let c=l.pos.x-i.pos.x,h=l.pos.z-i.pos.z,p=Math.hypot(c,h);if(p<e.range&&(c*o+h*a)/(p||1)>.4){l.damage(e.dmg,"player",{x:o,z:a}),ul({x:l.pos.x,y:l.pos.y+1.5,z:l.pos.z},5),Ze("hit",.8);break}}return}Ze(e.sound,.9),hl(Ud),Cd(i.pos.x,i.pos.z,45);let n=[];for(let o of b.peds)o.pos.distanceTo(i.pos)<e.range+10&&n.push(o.root);for(let o of b.vehicles)o.pos.distanceTo(i.pos)<e.range+10&&o!==i.vehicle&&n.push(o.root);for(let o of b.helis)!o.dead&&o.pos.distanceTo(i.pos)<e.range+60&&n.push(o.root);for(let o of n)o.updateMatrixWorld(!0);let s=t.position.distanceTo(i.pos)+.6,r=e.pellets||1;for(let o=0;o<r;o++){t.getWorldDirection(bs);let a=e.spread*(i.aiming?.6:1.3)+(i.moving?.01:0);bs.x+=_e(-a,a),bs.y+=_e(-a,a),bs.z+=_e(-a,a),bs.normalize(),Nd.copy(t.position),au.set(Nd,bs),au.far=e.range+s,au.near=s;let l=au.intersectObjects(n.concat(b.buildingMeshes),!0),c=null;for(let p of l){let u=Cb(p.object);if(u!==i&&!(u&&u.dead&&u.isPed)){c=p,c.entity=u;break}}if(c?Fd.copy(c.point):Fd.copy(Nd).addScaledVector(bs,e.range+s),o<3&&Lo(Ud,Fd),!c)continue;let h=c.entity;if(h&&h.isPed){let p=c.point.y>h.pos.y+1.55;h.damage(e.dmg*(p?3:1),"player",{x:bs.x,z:bs.z}),ul(c.point,p?16:8)}else h&&h.isVehicleEntity!==!1&&h.spec?(h.damage(e.dmg*.6,"player"),es(c.point,5),h.spec.police&&sn(.25)):(es(c.point,4),iu(c.point,3))}}var ht={},tt={dx:0,dy:0,left:!1,right:!1,wheel:0,free:!1},Er=new Set,Pb=null;function Ig(i){Pb=i,addEventListener("keydown",e=>{ht[e.code]||Er.add(e.code),ht[e.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code)&&e.preventDefault()}),addEventListener("keyup",e=>{ht[e.code]=!1}),addEventListener("mousemove",e=>{(document.pointerLockElement===i||tt.free&&e.target===i)&&(tt.dx+=e.movementX||0,tt.dy+=e.movementY||0)}),i.addEventListener("mousedown",e=>{e.button===0&&(tt.left=!0,Er.add("Mouse0")),e.button===2&&(tt.right=!0)}),addEventListener("mouseup",e=>{e.button===0&&(tt.left=!1),e.button===2&&(tt.right=!1)}),addEventListener("wheel",e=>{tt.wheel+=Math.sign(e.deltaY)},{passive:!0}),i.addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("blur",()=>{for(let e in ht)ht[e]=!1;tt.left=tt.right=!1})}var ci={x:0,y:0};function Tr(i,e){e&&!ht[i]&&Er.add(i),ht[i]=e}var Si=i=>Er.has(i),Lg=i=>Er.delete(i);function Od(){Er.clear(),tt.dx=0,tt.dy=0,tt.wheel=0}function Do(){for(let i in ht)ht[i]=!1;tt.left=tt.right=!1,Er.clear(),ci.x=ci.y=0}var Ib={fists:'<path d="M30 12h34c6 0 9 4 9 9v4c0 6-4 9-9 9H38c-5 0-8-3-8-8z"/><path d="M36 12V8c0-3 2-4 4-4s4 1 4 4v4M46 12V7c0-3 2-4 4-4s4 1 4 4v5M56 12V8c0-3 2-4 4-4s4 1 4 4v5" stroke="currentColor" stroke-width="3" fill="none"/><path d="M22 18h9v12h-9c-3 0-4-2-4-6s1-6 4-6z"/>',pistol:'<path d="M22 10h56v9H48l-3 4h-6l-4 14H24l5-18h-7z"/><rect x="74" y="8" width="3" height="3"/><path d="M41 19h5l-2 5h-4z" fill="none" stroke="currentColor" stroke-width="2"/>',smg:'<path d="M10 14h12l4-3h46v4h12v4H72v4H52l-4 3h-8l2-3H32l-4 14h-8l4-14h-4l-4-4H10z"/><path d="M44 23h7l-3 15h-7z"/><rect x="34" y="7" width="10" height="4"/>',shotgun:'<path d="M4 18l22-5h14v-2h56v5H40v5h28v5H44v-2h-4l-6 4H24L6 26z"/><path d="M28 23l4 10h-7l-4-9z"/>',rifle:'<path d="M4 15l20-3h8v-1h38v4h18v2h10v3H88v2H70v3H54l-6 3h-4l-4 12h-8l4-12h-4l-6-3h-2L6 27z"/><path d="M52 26l9 1-6 12h-8z"/><rect x="40" y="6" width="16" height="4"/><rect x="46" y="10" width="4" height="2"/>'},lu=(i,e="")=>`<svg class="${e}" viewBox="0 0 100 40" fill="currentColor">${Ib[i]}</svg>`,wr=Ai.length,ml=Math.PI*2/wr,on,Ng=[],Ug,Fg,zg,Og,gl=!1,$i=-1,Ys=0,Zs=0,Bg=0,Bd=-2;function kg(){on=document.createElement("div"),on.id="wheel";let i=150,e=62,t='<svg class="ring" viewBox="-200 -200 400 400">';for(let s=0;s<wr;s++){let r=s*ml-ml/2-Math.PI/2+.025,o=r+ml-.05,a=(l,c)=>`${(Math.cos(c)*l).toFixed(1)} ${(Math.sin(c)*l).toFixed(1)}`;t+=`<path class="seg" data-i="${s}" d="M${a(i,r)} A${i} ${i} 0 0 1 ${a(i,o)} L${a(e,o)} A${e} ${e} 0 0 0 ${a(e,r)}Z"/>`}t+="</svg>",on.innerHTML=`<div class="wbox">${t}<div class="wcenter"><div class="wcicon"></div><div class="wcname"></div><div class="wcinfo"></div></div><div class="wcursor"></div></div><div class="whelp"></div>`;let n=on.querySelector(".wbox");for(let s=0;s<wr;s++){let r=s*ml-Math.PI/2,o=106,a=document.createElement("div");a.className="wslot",a.style.left=`calc(50% + ${(Math.cos(r)*o).toFixed(1)}px)`,a.style.top=`calc(50% + ${(Math.sin(r)*o).toFixed(1)}px)`,a.innerHTML=`${lu(Ai[s].id,"wico")}<div class="wammo"></div>`,n.appendChild(a),Ng.push({div:a,seg:on.querySelector(`.seg[data-i="${s}"]`),ammo:a.querySelector(".wammo")})}document.body.appendChild(on),Ug=on.querySelector(".wcursor"),Fg=on.querySelector(".wcname"),zg=on.querySelector(".wcinfo"),Og=on.querySelector(".wcicon"),b.wheel={touchHold:!1,tx:0,ty:0}}var Dg=()=>b.started&&!b.paused&&!b.uiOpen&&b.player&&!b.player.dead&&!b.player.vehicle;function Lb(){gl=!0,b.wheelOpen=!0,Ys=Zs=0,$i=-1,Bg=0,Bd=-2,on.classList.add("on"),document.body.classList.add("wheel-open"),on.querySelector(".whelp").textContent=b.touch?"Arrastra hacia un arma y suelta":"Mueve el rat\xF3n hacia un arma y suelta Tab",Ze("click",.5),Hg()}function Db(i){gl=!1,b.wheelOpen=!1,on.classList.remove("on"),document.body.classList.remove("wheel-open");let e=b.player;i&&$i>=0&&e.owned[$i]&&$i!==e.weapon&&(e.selectWeapon($i),Ze("reload",.45))}function Hg(){let i=b.player;for(let s=0;s<wr;s++){let r=Ai[s],o=Ng[s],a=i.owned[s];o.div.classList.toggle("locked",!a),o.div.classList.toggle("cur",s===i.weapon),o.div.classList.toggle("sel",s===$i),o.seg.classList.toggle("sel",s===$i),o.seg.classList.toggle("cur",s===i.weapon),o.ammo.textContent=a?r.melee?"\u221E":`${i.clip[s]+i.ammo[s]}`:"\u{1F512}"}let e=$i>=0?$i:i.weapon;if(e===Bd)return;Bd=e;let t=Ai[e],n=i.owned[e];Og.innerHTML=lu(t.id),Fg.textContent=t.name,zg.innerHTML=n?t.melee?"Cuerpo a cuerpo":`${i.clip[e]} / ${i.ammo[e]} balas<br>${Nb(t)}`:`Bloqueada \xB7 c\xF3mprala en la armer\xEDa (${jt(t.price)})`}function Nb(i){let e=Math.min(1,i.dmg*(i.pellets||1)/120),t=Math.min(1,.075/i.rate),n=Math.min(1,i.range/220),s=(r,o)=>`<span class="wbar"><i>${r}</i><b style="width:${Math.round(o*100)}%"></b></span>`;return s("Da\xF1o",e)+s("Cadencia",t)+s("Alcance",n)}function Gg(i){let e=Dg()&&(ht.Tab||b.wheel.touchHold);if(e&&!gl?Lb():!e&&gl&&Db(Dg()),!gl)return 1;Bg+=i,b.wheel.touchHold?(Ys=b.wheel.tx,Zs=b.wheel.ty):(Ys+=tt.dx*.9,Zs+=tt.dy*.9);let t=Math.hypot(Ys,Zs),n=120;t>n&&(Ys*=n/t,Zs*=n/t),tt.dx=tt.dy=0,tt.wheel=0,tt.left=!1,Lg("Mouse0");let s=$i;if(Math.hypot(Ys,Zs)>28){let r=Math.atan2(Zs,Ys)+Math.PI/2;$i=(Math.round(r/ml)%wr+wr)%wr}else $i=-1;return $i!==s&&$i>=0&&Ze("click",.25),Ug.style.transform=`translate(calc(-50% + ${Ys.toFixed(0)}px), calc(-50% + ${Zs.toFixed(0)}px))`,Hg(),.25}var Vg=i=>document.getElementById(i),No=null,_t=null,$e={},cu=0,Ar=0,kd=[],xl=0;var ei=700;function Ub(){No=document.createElement("canvas"),No.width=1400,No.height=1400;let i=No.getContext("2d");i.fillStyle="#1a6f9a",i.fillRect(0,0,1400,1400),i.fillStyle="#2f9fb8",i.fillRect(So+40+ei,0,120,1400),i.fillStyle="#e2cf9c",i.fillRect(So+ei,0,55,1400),i.fillStyle="#3f6b39",i.fillRect(-700+ei,-695+ei,So+700,1390),i.fillStyle="#545a60";for(let e of li)i.fillRect(e-bt+ei,Zi-bt+ei,bt*2,Nn-Zi+bt*2),i.fillRect(Zi-bt+ei,e-bt+ei,Nn-Zi+bt*2,bt*2);i.fillRect(-250-bt+ei,-620+ei,bt*2,170),i.fillStyle="#3a3d42",i.fillRect(Qt.x0+ei,Qt.z0+ei,Qt.x1-Qt.x0,Qt.z1-Qt.z0),i.fillStyle="#8a6440",i.fillRect(Ve.x0+ei,Ve.z-Ve.hw+ei,Ve.x1-Ve.x0,Ve.hw*2),i.fillStyle="#9aa1a8";for(let e of ad)e.t===0&&e.h>3&&i.fillRect(e.x0+ei,e.z0+ei,e.x1-e.x0,e.z1-e.z0)}var re={init(){for(let i of["hud","money","stars","wname","wammo","clock","hp","armor","speedo","spd","vname","vhp","alt","objective","timer","arrow","arrowDist","subtitle","big","hint","crosshair","progress","progressBar","hurt","bigmap","bigmapc","race"])$e[i]=Vg(i);_t=Vg("minimap").getContext("2d"),Ub()},big(i,e="#ffd34d",t=3.5,n=""){$e.big.innerHTML=`<div style="color:${e}">${i}</div>${n?`<small>${n}</small>`:""}`,$e.big.style.opacity=1,cu=t},say(i,e=5){kd.push({text:i,dur:e}),Ar<=0&&Wg()},clearSay(){kd=[],Ar=0,$e.subtitle.style.opacity=0},objective(i){$e.objective.innerHTML=i||"",$e.objective.style.display=i?"block":"none"},hint(i){$e.hint.textContent!==i&&($e.hint.textContent=i||""),$e.hint.style.opacity=i?1:0},hurt(){$e.hurt.style.opacity=.7},timer(i){if(i==null){$e.timer.style.display="none";return}$e.timer.style.display="block";let e=Math.max(0,Math.ceil(i));$e.timer.textContent=`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`,$e.timer.style.color=i<10?"#ff5252":"#fff"},progress(i){if(i==null){$e.progress.style.display="none";return}$e.progress.style.display="block",$e.progressBar.style.width=it(i,0,1)*100+"%"},race(i){$e.race.textContent=i||"",$e.race.style.display=i?"block":"none"},update(i){let e=b.player;cu>0&&(cu-=i,cu<=0&&($e.big.style.opacity=0)),Ar>0&&(Ar-=i,Ar<=0&&Wg()),$e.hurt.style.opacity=Math.max(0,parseFloat($e.hurt.style.opacity||0)-i*1.5),xl+=(b.money-xl)*Math.min(1,i*6),Math.abs(b.money-xl)<1&&(xl=b.money),$e.money.textContent=jt(xl);let t="";for(let l=1;l<=5;l++){let c=l<=b.wanted,h=c&&b.lostTimer>3&&Math.floor(b.time*4)%2;t+=`<span class="${c?h?"star blink":"star on":"star"}">\u2605</span>`}$e.stars.innerHTML=t;let n=Ai[e.weapon];$e.wname.textContent=n.name,$e.wiconId!==n.id&&($e.wiconId=n.id,document.getElementById("wicon").innerHTML=lu(n.id)),b.weaponFlash>0&&(b.weaponFlash-=1/60,document.getElementById("weapon").classList.toggle("flash",b.weaponFlash>1.3)),$e.wammo.textContent=n.melee?"":e.reload>0?"Recargando\u2026":`${e.clip[e.weapon]} / ${e.ammo[e.weapon]}`;let s=Math.floor(b.hour),r=Math.floor(b.hour%1*60);$e.clock.textContent=`${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}`,$e.hp.style.width=e.hp+"%",$e.hp.style.background=e.hp<30?"#ff3b3b":"#47d16c",$e.armor.style.width=e.armor+"%",$e.armor.parentElement.style.display=e.armor>0?"block":"none";let o=e.vehicle;o?($e.speedo.style.display="block",$e.spd.textContent=Math.round((o.isPlane?o.airSpeed:o.speed)*3.6),$e.vname.textContent=o.spec.name,$e.vhp.firstElementChild.style.width=o.hp/o.maxHp*100+"%",$e.alt.textContent=o.isPlane?`ALT ${Math.max(0,Math.round(o.pos.y))} m \xB7 MOTOR ${Math.round(o.throttle*100)}%`:""):$e.speedo.style.display="none",$e.crosshair.style.display=!o&&!n.melee?"block":"none",$e.crosshair.className=e.aiming?"aim":"";let a=b.objectivePos;if(a){let l=e.getPos(),c=Math.atan2(a.x-l.x,a.z-l.z)-e.camYaw;$e.arrow.style.display="block",$e.arrow.firstElementChild.style.transform=`rotate(${-c}rad)`,$e.arrowDist.textContent=Math.round(Math.hypot(a.x-l.x,a.z-l.z))+" m"}else $e.arrow.style.display="none";Fb(),$e.bigmap.classList.contains("hidden")||zb()},toggleMap(){$e.bigmap.classList.toggle("hidden")}};function Wg(){let i=kd.shift();if(!i){$e.subtitle.style.opacity=0,Ar=0;return}$e.subtitle.innerHTML=i.text,$e.subtitle.style.opacity=1,Ar=i.dur}function Xg(){let i=[],e=b.player;b.objectivePos&&i.push({...b.objectivePos,c:"#ffd34d",s:7,edge:!0,label:""}),!b.mission&&b.nextMissionPos&&i.push({...b.nextMissionPos,c:"#ffd34d",s:9,edge:!0,label:"M"}),i.push({...ot.shop,c:"#ff5050",s:7,label:"A",edge:!1});for(let t of mi)b.time>=(t.cool||0)&&i.push({x:t.x,z:t.z,c:"#6cff6c",s:t.type==="bank"?8:6,label:{bank:"B",jewel:"J",safe:"\u266A"}[t.type]||"$",edge:!1});i.push({...ot.save,c:"#3fa9ff",s:7,label:"C",edge:!1}),i.push({...ot.hospital,c:"#ffffff",s:6,label:"H",edge:!1});for(let t of b.vehicles)t.ai&&t.ai.mode==="police"&&!t.dead&&i.push({x:t.pos.x,z:t.pos.z,c:Math.floor(b.time*4)%2?"#ff2a2a":"#2a6bff",s:4});for(let t of b.peds)t.type==="gang"&&!t.dead&&t.mission&&i.push({x:t.pos.x,z:t.pos.z,c:"#ff3b3b",s:4});if(b.mission&&b.mission.blips)for(let t of b.mission.blips())i.push(t);return i}function Fb(){let i=b.player,e=i.getPos(),t=440,n=t/2;_t.clearRect(0,0,t,t),_t.save(),_t.beginPath(),_t.arc(n,n,n-4,0,Math.PI*2),_t.clip(),_t.fillStyle="#1a6f9a",_t.fillRect(0,0,t,t);let s=i.vehicle,r=s?s.isPlane?.5:1.1-Math.min(.5,s.speed/120):2.2,o=-Math.PI/2-Math.atan2(Math.cos(i.camYaw),Math.sin(i.camYaw));_t.translate(n,n),_t.rotate(o),_t.scale(r,r),_t.drawImage(No,-(e.x+ei),-(e.z+ei)),_t.restore();let a=Math.cos(o),l=Math.sin(o),c=(g,f)=>{let v=(g-e.x)*r,S=(f-e.z)*r;return[n+v*a-S*l,n+v*l+S*a]};for(let g of Xg()){let[f,v]=c(g.x,g.z),S=f-n,x=v-n,M=Math.hypot(S,x);if(M>n-14){if(!g.edge)continue;f=n+S/M*(n-14),v=n+x/M*(n-14)}qg(_t,f,v,g)}let h=s?s.heading:i.heading,p=Math.atan2(Math.cos(h),Math.sin(h))+o;_t.save(),_t.translate(n,n),_t.rotate(p+Math.PI/2),_t.fillStyle="#fff",_t.strokeStyle="#000",_t.lineWidth=2,_t.beginPath(),_t.moveTo(0,-13),_t.lineTo(9,10),_t.lineTo(0,5),_t.lineTo(-9,10),_t.closePath(),_t.fill(),_t.stroke(),_t.restore(),_t.strokeStyle="rgba(0,0,0,0.7)",_t.lineWidth=8,_t.beginPath(),_t.arc(n,n,n-4,0,Math.PI*2),_t.stroke(),_t.fillStyle="#fff",_t.font="bold 22px sans-serif",_t.textAlign="center";let u=c(e.x,e.z-1e3),d=u[0]-n,m=u[1]-n,y=Math.hypot(d,m)||1;_t.fillText("N",n+d/y*(n-22),n+m/y*(n-22)+8)}function qg(i,e,t,n){i.fillStyle=n.c,i.strokeStyle="#000",i.lineWidth=2,i.beginPath(),i.arc(e,t,n.s*1.4,0,Math.PI*2),i.fill(),i.stroke(),n.label&&(i.fillStyle="#000",i.font=`bold ${n.s*2}px sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(n.label,e,t+1))}function zb(){let i=$e.bigmapc.getContext("2d"),e=$e.bigmapc.width,t=e/1400;i.drawImage(No,0,0,e,e);let n=b.player,s=n.getPos(),r=Xg().concat([{...ot.airport,c:"#ffffff",s:9,label:"\u2708"},{...ot.police,c:"#2a6bff",s:8,label:"P"},{...ot.casino,c:"#c77dff",s:8,label:"$"},{...ot.marina,c:"#3fa9ff",s:8,label:"\u2693"},{...ot.dealer,c:"#ff8800",s:8,label:"S"}]);for(let a of r)qg(i,(a.x+ei)*t,(a.z+ei)*t,{...a,s:a.s*1.1});let o=n.vehicle?n.vehicle.heading:n.heading;i.save(),i.translate((s.x+ei)*t,(s.z+ei)*t),i.rotate(Math.atan2(Math.cos(o),Math.sin(o))+Math.PI/2),i.fillStyle="#fff",i.strokeStyle="#000",i.lineWidth=2,i.beginPath(),i.moveTo(0,-14),i.lineTo(10,11),i.lineTo(0,6),i.lineTo(-10,11),i.closePath(),i.fill(),i.stroke(),i.restore()}var Hd={hit:!1,nx:0,nz:0},gn={x:0,z:0};function hu(i,e,t){return Math.sin(i*.045+t*1.1)*.22+Math.sin(e*.06-t*.9)*.16+Math.sin((i+e)*.11+t*1.7)*.07+Math.sin((i-e)*.21+t*2.3)*.03}var $s=506,zn=class{constructor(e,t,n,s,r={}){this.key=e,this.spec=Wh[e],this.isPlane=!!this.spec.plane,this.isBoat=!!this.spec.boat,this.parts=this.isPlane?V0():this.isBoat?q0(this.spec,r.color):G0(this.spec,r.color),this.root=this.parts.root,this.root.userData.entity=this,this.pos=new L(t,this.isBoat?Un:Xt(t,n),n),this.heading=s,this.vel=new L,this.steer=0,this.hp=this.spec.hp,this.maxHp=this.spec.hp,this.dead=!1,this.burn=-1,this.driver=null,this.ai=null,this.deadTime=0,this.pitch=0,this.roll=0,this.throttle=0,this.airSpeed=0,this.onGround=!0,this.wheelSpin=0,this.lean=0,this.tilt=0,this.lastVf=0,this.persistent=!!r.persistent,this.mission=!1,this.lastHitBy=null,this.smokeT=0,b.scene.add(this.root),b.vehicles.push(this),this.sync()}get speed(){return Math.hypot(this.vel.x,this.vel.z)}fwdSpeed(){return this.vel.x*Math.sin(this.heading)+this.vel.z*Math.cos(this.heading)}update(e,t){this.isPlane?this.updatePlane(e,t):this.isBoat?this.updateBoat(e,t):this.updateCar(e,t),this.updateDamage(e),this.sync()}updateCar(e,t){let n=this.spec,s=Math.sin(this.heading),r=Math.cos(this.heading),o=this.vel.x*s+this.vel.z*r,a=this.vel.x*-r+this.vel.z*s,l=this.dead||!t?0:t.throttle,c=!t||this.dead?!0:!!t.handbrake,h=!!(t&&t.nitro&&this.nitro>0&&l>0&&!this.dead);this.nitro===void 0&&(this.nitro=1),this.nitro=h?Math.max(0,this.nitro-e/4):Math.min(1,this.nitro+e/14),this.boosting=h;let p=n.maxSpeed*(h?1.22:1),u=n.accel*(h?1.9:1);if(l>0)o<-.5?o+=n.brake*l*e:o+=u*l*Math.max(0,1-Math.pow(Math.max(0,o)/p,1.6))*e;else if(l<0)o>.5?o+=n.brake*l*e:o>-n.maxSpeed*.3&&(o+=n.accel*.6*l*e);else{let M=2*e;o=Math.abs(o)<M?0:o-Math.sign(o)*M}if(o-=o*Math.abs(o)*45e-5*e,c){let M=(t?7:14)*e;o=Math.abs(o)<M?0:o-Math.sign(o)*M}let d=Math.abs(a),m=n.grip*(1+Math.min(.35,Math.abs(o)/90));d>4&&(m*=.55),c&&t&&(m=1.3),t&&l>.5&&Math.abs(t.steer)>.4&&Math.abs(o)>12&&n.grip<8.5&&(m*=.7),a*=Math.exp(-m*e);let g=(t&&!this.dead?t.steer:0)*n.steer/(1+Math.abs(o)/32);this.steer+=(g-this.steer)*Math.min(1,e*(Math.abs(g)>Math.abs(this.steer)?9:12));let f=o*Math.tan(this.steer)/2.7*(c&&t?1.55:1);d>2&&Math.abs(o)>5&&!c&&(f+=it(a*.12,-.8,.8)*Math.sign(o)),c&&t&&Math.abs(o)>8&&(a+=f*o*.05*e*10),this.vel.x=s*o-r*a,this.vel.z=r*o+s*a,this.heading=ii(this.heading-f*e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.collideStatic(),this.pos.y=Xt(this.pos.x,this.pos.z);let v=(o-this.lastVf)/Math.max(e,1e-4);this.lastVf=o,this.tilt=yo(this.tilt,it(-v*.0045,-.07,.07),Math.min(1,e*6)),this.lean=yo(this.lean,it(f*o*.0045+a*.004,-.1,.1),Math.min(1,e*6)),this.wheelSpin+=o*e/n.wheelR;let S=!this.dead&&(l<0&&o>.5||t&&c&&Math.abs(o)>1);this.parts.tails&&(this.parts.tails.material=S?H0:el);let x=!this.dead&&(d>3.2||c&&t&&Math.abs(o)>6||S&&l<0&&o>22);if(this.skid=x?Math.min(1,Math.max(d/10,Math.abs(o)/30)):0,x&&this.pos.y>-.3&&(this.skidT=(this.skidT||0)-e,this.skidT<=0)){this.skidT=.025;let M=n.W/2-.15,E=n.L*.3;for(let _ of[-1,1])Mg(this.pos.x-s*E+r*_*M,this.pos.y,this.pos.z-r*E-s*_*M,this.heading);this.driver==="player"&&Math.random()<.5&&iu({x:this.pos.x-s*E,y:this.pos.y+.3,z:this.pos.z-r*E},1)}if(this.pos.y<Un-.6&&!this.dead&&(this.hp=0,this.burn=.01),t&&l!==0&&Math.random()<.3&&this.driver==="player"&&Eg({x:this.pos.x-s*n.L*.5,y:this.pos.y+.35,z:this.pos.z-r*n.L*.5}),h)for(let M of[-1,1])fl({x:this.pos.x-s*(n.L*.5+.2)+r*M*(n.W/2-.55),y:this.pos.y+.4,z:this.pos.z-r*(n.L*.5+.2)-s*M*(n.W/2-.55)},.35)}updateBoat(e,t){let n=this.spec,s=Math.sin(this.heading),r=Math.cos(this.heading),o=this.vel.x*s+this.vel.z*r,a=this.vel.x*-r+this.vel.z*s,l=this.dead||!t?0:t.throttle;l>0?o+=n.accel*l*Math.max(0,1-o/n.maxSpeed)*e:l<0&&(o>.5?o+=n.brake*l*e:o>-6&&(o+=n.accel*.4*l*e)),o-=o*(.35+(t&&t.handbrake?1.6:0))*e,a*=Math.exp(-n.grip*e),this.pos.x<$s+8&&(o*=Math.exp(-1.5*e));let h=t&&!this.dead?t.steer:0;this.steer+=(h-this.steer)*Math.min(1,e*5);let p=this.steer*n.steer*Math.min(1,Math.abs(o)/5)*Math.sign(o||1)*(1.15-.4*Math.min(1,Math.abs(o)/n.maxSpeed));a+=p*o*.08*e,this.heading=ii(this.heading-p*e),this.vel.x=s*o-r*a,this.vel.z=r*o+s*a,this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.collideStatic(),this.collidePier();let u=Kh.uTime.value,d=n.L*.4,m=n.W*.45,y=hu(this.pos.x+s*d,this.pos.z+r*d,u),g=hu(this.pos.x-s*d,this.pos.z-r*d,u),f=hu(this.pos.x-r*m,this.pos.z+s*m,u),v=hu(this.pos.x+r*m,this.pos.z-s*m,u),S=Math.min(1,Math.max(0,o)/(n.maxSpeed*.5)),x=Un+(y+g+f+v)/4-n.draft+S*.12-(this.dead?Math.min(2.5,this.deadTime*.25):0);this.pos.y=yo(this.pos.y,x,Math.min(1,e*6));let M=-S*(1-S*.5)*.16;this.tilt=yo(this.tilt,Math.atan2(g-y,d*2)+M,Math.min(1,e*5)),this.lean=yo(this.lean,Math.atan2(f-v,m*2)*.8+it(p*o*.012,-.3,.3),Math.min(1,e*5));let E=Math.abs(o);if(E>3&&!this.dead&&Math.random()<Math.min(.8,E/15)*(this.driver==="player"?1:.4)){let _=this.pos.x-s*n.L*.5,T=this.pos.z-r*n.L*.5;if(Rd({x:_,y:Un+.15,z:T},E,-s*E*.15,-r*E*.15),E>12&&Math.random()<.5)for(let C of[-1,1])Rd({x:this.pos.x+s*n.L*.3+r*C*n.W*.55,y:Un+.1,z:this.pos.z+r*n.L*.3-s*C*n.W*.55},E*.5,r*C*2,-s*C*2)}this.parts.rider&&(this.parts.rider.visible=this.driver==="player")}collidePier(){for(let e of Rr(this)){let t=e.r;if(e.x<Ve.x0-t||e.x>Ve.x1+t||Math.abs(e.z-Ve.z)>Ve.hw+t)continue;let n=0,s=0;if(e.x>Ve.x1)n=Ve.x1+t-e.x;else{let c=e.z>Ve.z?1:-1;s=Ve.z+c*(Ve.hw+t)-e.z}this.pos.x+=n,this.pos.z+=s;let r=Math.hypot(n,s)||1,o=n/r,a=s/r,l=this.vel.x*o+this.vel.z*a;l<0&&(this.vel.x-=1.4*l*o,this.vel.z-=1.4*l*a,-l>7&&(this.damage((-l-7)*10,this.driver==="player"?"self":null),Ze("crash",mn(this.pos.x,this.pos.y,this.pos.z)*.6)))}}collideStatic(){let e=Math.sin(this.heading),t=Math.cos(this.heading),n=this.spec.L*.27,s=this.spec.W*.55,r=!1,o=0,a=0;for(let p of[1,-1]){gn.x=this.pos.x+e*n*p,gn.z=this.pos.z+t*n*p;let u=gn.x,d=gn.z;if(jn(gn,s,this.pos.y+.5,Hd)&&(this.pos.x+=gn.x-u,this.pos.z+=gn.z-d,r=!0,o+=Hd.nx,a+=Hd.nz),!this.isBoat&&!this.isPlane){let m=gn.x,y=gn.z,g=Cg(gn,s);g&&(this.pos.x+=gn.x-m,this.pos.z+=gn.z-y,r=!0,o+=g.nx,a+=g.nz)}}let l=this.pos.x>Ve.x0&&Math.abs(this.pos.z-Ve.z)<Ve.hw,c=this.isBoat?{minX:$s,maxX:1500,minZ:-1500,maxZ:1500}:Fn,h=this.isBoat?c.maxX:l?Ve.x1-3:Fn.maxX;if(this.pos.x>h&&(this.pos.x=h,o-=1,r=!0),this.pos.x<c.minX&&(this.pos.x=c.minX,o+=1,r=!0),this.pos.z>c.maxZ&&(this.pos.z=c.maxZ,a-=1,r=!0),this.pos.z<c.minZ&&(this.pos.z=c.minZ,a+=1,r=!0),r){let p=Math.hypot(o,a)||1;o/=p,a/=p;let u=this.vel.x*o+this.vel.z*a;u<0&&(this.vel.x-=1.3*u*o,this.vel.z-=1.3*u*a,this.vel.x*=.9,this.vel.z*=.9,-u>(this.isBoat&&this.pos.x<$s+1?99:7)&&(this.damage((-u-7)*14,this.driver==="player"?"self":null),Ze("crash",mn(this.pos.x,this.pos.y,this.pos.z)*Math.min(1,-u/25)),es({x:this.pos.x-o*2,y:this.pos.y+.6,z:this.pos.z-a*2},10),this.driver==="player"&&(b.shake=Math.max(b.shake,Math.min(1,-u/30)))))}return r}updatePlane(e,t){let n=this.spec;t=t||{},this.dead?this.throttle=0:this.throttle=it(this.throttle+(t.throttle||0)*.55*e,0,1);let s=it((this.airSpeed-8)/22,0,1),r=Xt(this.pos.x,this.pos.z),o=.0035*this.airSpeed*this.airSpeed+(this.onGround?t.brake?8:.5:0);this.airSpeed+=(this.throttle*n.thrust-o-Math.sin(this.pitch)*9.8)*e,this.airSpeed=Math.max(0,this.airSpeed),this.onGround?(this.heading=ii(this.heading-(t.roll||0)*.7*e*Math.min(1,this.airSpeed/4)-(t.yaw||0)*.5*e*Math.min(1,this.airSpeed/4)),this.roll*=Math.max(0,1-6*e),this.pitch+=(t.pitch||0)*.8*s*e,this.pitch<0&&(this.pitch=0)):(this.pitch+=(t.pitch||0)*1*Math.max(.3,s)*e,this.roll+=(t.roll||0)*1.9*Math.max(.3,s)*e,t.roll||(this.roll-=this.roll*.9*e),this.heading=ii(this.heading+(-(t.yaw||0)*.55-Math.sin(this.roll)*.95)*s*e)),this.roll=it(this.roll,-1.35,1.35),this.pitch=it(this.pitch,-1.1,1.1);let a=Math.cos(this.pitch),l=this.airSpeed<n.stall?(1-this.airSpeed/n.stall)*14:0;if(this.vel.set(Math.sin(this.heading)*a*this.airSpeed,Math.sin(this.pitch)*this.airSpeed-l,Math.cos(this.heading)*a*this.airSpeed),this.onGround&&this.vel.y<0&&(this.vel.y=0),this.pos.addScaledVector(this.vel,e),this.pos.y<=r){let y=this.vel.y;if(!this.onGround&&(y<-9||Math.abs(this.roll)>.55||this.pitch<-.3)){this.pos.y=r,this.crash();return}if(this.pos.y=r,!this.onGround&&r<Un-.2){this.crash();return}this.onGround=!0}else this.pos.y>r+.4&&(this.onGround=!1);if(this.onGround&&r<Un-.2&&this.airSpeed>3){this.crash();return}let c=Math.sin(this.heading),h=Math.cos(this.heading),p=-h*Math.cos(this.roll),u=c*Math.cos(this.roll),d=Math.sin(this.roll),m=(y,g,f)=>{let v=Bh(y,f,g);return v&&g<v.h};if(!this.dead&&(m(this.pos.x+c*3,this.pos.y+1,this.pos.z+h*3)||m(this.pos.x+p*5,this.pos.y+2-d*5,this.pos.z+u*5)||m(this.pos.x-p*5,this.pos.y+2+d*5,this.pos.z-u*5)))if(this.onGround&&this.airSpeed<8)this.pos.x-=this.vel.x*e*2,this.pos.z-=this.vel.z*e*2,this.airSpeed=0;else{this.crash();return}(Math.abs(this.pos.x)>1450||Math.abs(this.pos.z)>1450)&&(this.heading=ii(this.heading+Math.PI*e*.5)),this.pos.y>700&&(this.pitch=Math.min(this.pitch,0)),this.parts.prop.rotation.z+=(5+this.throttle*60)*e}crash(){this.vel.set(0,0,0),this.airSpeed=0,this.hp=0,this.explode()}damage(e,t){this.dead||e<=0||(this.hp-=e,t&&(this.lastHitBy=t),t==="player"&&(this.ai&&this.ai.mode==="traffic"&&(this.ai.panic=12),this.spec.police&&Math.random()<.15&&sn(1)),this.hp<=0&&(this.hp=0,this.burn<0&&(this.burn=4.5)))}updateDamage(e){if(this.dead){this.deadTime+=e,this.deadTime<25&&Math.random()<.15&&Ad({x:this.pos.x,y:this.pos.y+1.2,z:this.pos.z},.1,1.4);return}let t=this.hp/this.maxHp;if(this.smokeT-=e,t<.4&&this.smokeT<=0){this.smokeT=t<.2?.05:.15;let n=Math.sin(this.heading),s=Math.cos(this.heading);Ad({x:this.pos.x+n*1.5,y:this.pos.y+1.1,z:this.pos.z+s*1.5},t<.2?.15:.5,.8)}if(this.burn>=0){this.burn-=e;let n=Math.sin(this.heading),s=Math.cos(this.heading);for(let r=0;r<3;r++)fl({x:this.pos.x+n*1.4,y:this.pos.y+1,z:this.pos.z+s*1.4},1.2);this.burn<=0&&this.explode()}}explode(){if(this.dead)return;this.dead=!0,this.hp=0,this.burn=-1,this.deadTime=0,this.parts.bodyMesh&&(this.parts.bodyMesh.material=B0),this.parts.rider&&(this.parts.rider.visible=!1),this.vel.x*=.3,this.vel.z*=.3,this.spec.police&&this.lastHitBy==="player"&&sn(2);let e=this.lastHitBy==="player"||this.driver==="player"?"player":null;nu(this.pos.clone().setY(this.pos.y+.8),e,this.isPlane?1.4:1),this.ai&&(this.ai.mode="dead")}sync(){if(this.root.position.copy(this.pos),this.isPlane){this.root.rotation.set(-this.pitch,this.heading,this.roll,"YXZ");return}if(this.root.rotation.set(0,this.heading,0),this.parts.body.rotation.set(this.tilt,0,this.lean),!this.isBoat)for(let e of this.parts.wheels)e.spin.rotation.x=this.wheelSpin,e.front&&(e.pivot.rotation.y=-this.steer)}remove(){b.scene.remove(this.root);let e=b.vehicles.indexOf(this);e>=0&&b.vehicles.splice(e,1),this.removed=!0}};function Yg(i){let e=b.vehicles;for(let t=0;t<e.length;t++){let n=e[t];if(!(n.isPlane&&!n.onGround))for(let s=t+1;s<e.length;s++){let r=e[s];if(r.isPlane&&!r.onGround)continue;let o=r.pos.x-n.pos.x,a=r.pos.z-n.pos.z;if(Math.abs(o)>6||Math.abs(a)>6)continue;let l=null,c=Rr(n),h=Rr(r);for(let g of c)for(let f of h){let v=f.x-g.x,S=f.z-g.z,x=g.r+f.r,M=v*v+S*S;if(M<x*x){let E=Math.sqrt(M)||.01,_=x-E;(!l||_>l.pen)&&(l={nx:v/E,nz:S/E,pen:_})}}if(!l)continue;let p=n.isPlane?2:n.spec.hp/900,u=r.isPlane?2:r.spec.hp/900,d=u/(p+u),m=p/(p+u);n.pos.x-=l.nx*l.pen*d,n.pos.z-=l.nz*l.pen*d,r.pos.x+=l.nx*l.pen*m,r.pos.z+=l.nz*l.pen*m;let y=(r.vel.x-n.vel.x)*l.nx+(r.vel.z-n.vel.z)*l.nz;if(y<0){let g=-1.4*y;if(n.vel.x-=l.nx*g*d,n.vel.z-=l.nz*g*d,r.vel.x+=l.nx*g*m,r.vel.z+=l.nz*g*m,-y>6){let f=(-y-6)*12,v=r.driver==="player"?"player":null,S=n.driver==="player"?"player":null;n.damage(f*d*2,v),r.damage(f*m*2,S),Ze("crash",mn(n.pos.x,n.pos.y,n.pos.z)*Math.min(1,-y/20)),es({x:(n.pos.x+r.pos.x)/2,y:n.pos.y+.7,z:(n.pos.z+r.pos.z)/2},12),(n.driver==="player"||r.driver==="player")&&(b.shake=Math.max(b.shake,Math.min(1,-y/25)))}}}}for(let t of e){let n=t.speed;if(!(t.isPlane&&!t.onGround))for(let s of b.peds){if(s.dead&&!s.fly)continue;let r=s.pos.x-t.pos.x,o=s.pos.z-t.pos.z;if(!(r*r+o*o>16)&&!(s.pos.y>t.pos.y+1.5))for(let a of Rr(t)){let l=s.pos.x-a.x,c=s.pos.z-a.z,h=a.r+.35,p=l*l+c*c;if(p<h*h){let u=Math.sqrt(p)||.01;n>5&&!s.dead?s.hitByCar(t,n):(s.pos.x=a.x+l/u*h,s.pos.z=a.z+c/u*h);break}}}}}function Rr(i){if(i.isPlane)return[{x:i.pos.x,z:i.pos.z,r:2.5}];let e=Math.sin(i.heading),t=Math.cos(i.heading),n=i.spec.L*.27,s=i.spec.W*.55;return[{x:i.pos.x+e*n,z:i.pos.z+t*n,r:s},{x:i.pos.x-e*n,z:i.pos.z-t*n,r:s}]}var uu=Zi-10.5,fu=Nn+10.5,Jg=34,Kg=16,jg=new L,On=class{constructor(e,t,n={}){this.isPed=!0,this.type=n.type||"civ";let s=this.type==="gang"?{shirt:9109504,pants:1118481,cap:1118481}:this.type==="cop"?{shirt:1784427,pants:858922,cap:858922}:{};this.m=tl(s),this.root=this.m.root,this.root.userData.entity=this,this.pos=new L(e,Xt(e,t),t),this.heading=0,this.vy=0,this.axis=n.axis||"z",this.dir=n.dir||1,this.line=n.line??e,this.speed=_e(1.1,1.6),this.phase=Math.random()*6,this.mission=!!n.mission,b.scene.add(this.root),b.peds.push(this),this.reset(n)}reset(e={}){this.dead=!1,this.fly=null,this.deadTime=0,this.needRespawn=!1,this.alert=!1,this.hp=e.hp||(this.type==="gang"?90:this.type==="cop"?100:60),this.state=this.type==="gang"?"enemy":"walk",this.timer=0,this.shootCD=_e(.8,2),this.root.rotation.set(0,0,0),this.m.gun.visible=this.type!=="civ",this.root.visible=!0}damage(e,t,n,s){if(!this.dead){if(this.hp-=e,this.hp<=0){this.die(t,n,s);return}this.type==="civ"?t==="player"&&!this.clerk&&Math.random()<.3?(this.type="gang",this.state="enemy",this.alert=!0,this.m.gun.visible=!0,this.armed=!0):this.startFlee(t==="player"?b.player.getPos():this.pos):this.alert=!0,t==="player"&&this.type==="cop"&&sn(1)}}hitByCar(e,t){let n=e.driver==="player"?"player":null;this.hp=0,this.die(n,null,!1),this.fly={vx:e.vel.x*.7,vy:3+t*.18,vz:e.vel.z*.7,spin:_e(-8,8)},Ze("hit",mn(this.pos.x,this.pos.y,this.pos.z)),ul({x:this.pos.x,y:this.pos.y+1,z:this.pos.z},12),e.vel.multiplyScalar(.93)}die(e,t,n){this.dead=!0,this.state="dead",this.deadTime=0,this.m.gun.visible=!1,n?this.fly={vx:(t?t.x:0)*8,vy:7,vz:(t?t.z:0)*8,spin:_e(-10,10)}:this.fly||(this.root.rotation.x=-Math.PI/2,tu(this.pos.x,this.pos.y,this.pos.z-Math.cos(this.heading)*.9,_e(.7,1.1),4849664)),e==="player"&&(this.type==="civ"?sn(1):this.type==="cop"&&sn(3),(Math.random()<.5||this.type==="gang")&&b.dropCash&&b.dropCash(this.pos,this.type==="gang"?80+Math.random()*120:10+Math.random()*50));for(let s of b.peds)!s.dead&&s.type==="civ"&&s.pos.distanceTo(this.pos)<25&&s.startFlee(this.pos)}watchCars(){if(this.carChk=(this.carChk||0)-1,!(this.carChk>0)){this.carChk=4;for(let e of b.vehicles){let t=e.speed;if(t<7||e.isPlane||e.isBoat)continue;let n=this.pos.x-e.pos.x,s=this.pos.z-e.pos.z;if(Math.abs(n)>30||Math.abs(s)>30)continue;let r=e.vel.x/t,o=e.vel.z/t,a=n*r+s*o;if(a<0||a>t*1.3)continue;let l=n*-o+s*r;if(Math.abs(l)>2.6)continue;let c=l>=0?1:-1;this.dodgeX=-o*c,this.dodgeZ=r*c,this.dodgeT=.45,this.heading=Math.atan2(this.dodgeX,this.dodgeZ),e.driver==="player"&&Math.random()<.6&&(this.dodgeT=.45,this.fleeAfter=!0);return}this.fleeAfter&&!(this.dodgeT>0)&&(this.fleeAfter=!1,this.startFlee(b.player.getPos()))}}startFlee(e){this.type!=="civ"||this.dead||(this.state="flee",this.timer=_e(6,10),this.fleeFrom={x:e.x,z:e.z})}update(e){if(this.dead){if(this.deadTime+=e,this.fly){this.fly.vy-=20*e,this.pos.x+=this.fly.vx*e,this.pos.y+=this.fly.vy*e,this.pos.z+=this.fly.vz*e,this.root.rotation.x+=this.fly.spin*e,jn(this.pos,.3,this.pos.y);let a=Xt(this.pos.x,this.pos.z);this.pos.y<=a&&(this.pos.y=a,this.fly=null,this.root.rotation.set(-Math.PI/2,this.heading,0,"YXZ"),tu(this.pos.x,this.pos.y,this.pos.z,_e(.7,1.1),4849664))}this.root.position.set(this.pos.x,this.pos.y+(this.fly?.4:.15),this.pos.z);return}let t=this.pos.x,n=this.pos.z,s=.55,r=!1;if(this.dodgeT>0)this.dodgeT-=e,this.pos.x+=this.dodgeX*7*e,this.pos.z+=this.dodgeZ*7*e,jn(this.pos,.35,.5),s=1.1;else if(this.state==="walk")this.walk(e);else if(this.state==="flee"){this.timer-=e;let a=this.pos.x-this.fleeFrom.x,l=this.pos.z-this.fleeFrom.z,c=Math.hypot(a,l)||1,h=5.5;this.heading=Math.atan2(a/c+Math.sin(this.phase*.1)*.3,l/c),this.pos.x+=Math.sin(this.heading)*h*e,this.pos.z+=Math.cos(this.heading)*h*e,jn(this.pos,.35,.5),s=1,this.timer<=0&&(this.needRespawn=!0)}else if(this.state==="enemy")r=this.enemy(e);else if(this.state==="idle"&&this.type==="civ"&&!this.clerk){for(let a of b.noises)if(b.time-a.t<.5&&Math.hypot(a.x-this.pos.x,a.z-this.pos.z)<a.r){this.startFlee(a);break}}this.type==="civ"&&!this.clerk&&!(this.dodgeT>0)&&this.watchCars();let o=Math.hypot(this.pos.x-t,this.pos.z-n);this.phase+=o*2.6,this.pos.y=Xt(this.pos.x,this.pos.z),this.root.position.set(this.pos.x,this.pos.y+.03,this.pos.z),this.root.rotation.y=this.heading,Zh(this.m,this.phase,o>.001?s:0,r),this.dance&&this.state==="idle"&&Ob(this,b.time*1.04+this.phase)}walk(e){let t=this.axis==="z"?this.pos.z:this.pos.x,n=this.dir*this.speed*e;this.axis==="z"?(this.pos.x=this.line,this.pos.z+=n):(this.pos.z=this.line,this.pos.x+=n);let s=this.axis==="z"?this.pos.z:this.pos.x;if(s<uu||s>fu)this.dir*=-1,this.axis==="z"?this.pos.z=it(this.pos.z,uu,fu):this.pos.x=it(this.pos.x,uu,fu);else for(let r of _d)if((t-r)*(s-r)<0){Math.random()<.35&&(this.axis=this.axis==="z"?"x":"z",this.line=r,this.dir=Math.random()<.5?1:-1,this.axis==="z"?this.pos.x=r:this.pos.z=r);break}this.heading=this.axis==="z"?this.dir>0?0:Math.PI:this.dir>0?Math.PI/2:-Math.PI/2;for(let r of b.noises)if(b.time-r.t<.5&&Math.hypot(r.x-this.pos.x,r.z-this.pos.z)<r.r){this.startFlee(r);break}}enemy(e){let t=b.player;if(t.dead)return!1;let n=t.getPos(),s=n.x-this.pos.x,r=n.z-this.pos.z,o=Math.hypot(s,r),a=this.type==="cop";if(a&&b.wanted===0)return this.alert=!1,!1;if(!this.alert&&(o<45||a&&o<110)&&(this.alert=!0),!this.alert||o>(a?140:90))return!1;this.heading=Math.atan2(s,r);let l=kh(this.pos.x,this.pos.z,n.x,n.z),c=l?null:Rg(this.pos,n),h=this.hp<(a?50:35),p=0;h&&l&&o<35?p=-3.5:o>22||!l?p=a?4.2:3.4:o<8&&(p=-2);let u=Math.sin(b.time*(h?1.6:.8)+this.phase)*(h?3:1.6),d=this.heading;c&&(d=Math.atan2(c.x-this.pos.x,c.z-this.pos.z),p=a?4.4:3.6,u=0,this.heading=d);let m=Math.sin(d),y=Math.cos(d);if(this.pos.x+=(m*p-y*u)*e,this.pos.z+=(y*p+m*u)*e,jn(this.pos,.35,.5),this.shootCD-=e,this.aimT=l?(this.aimT||0)+e:0,this.shootCD<=0&&l&&o<65){let g=a?b.wanted:2;this.shootCD=_e(.6,1.2)*(a&&b.wanted>=4?.6:1),this.m.armR.updateMatrixWorld(!0);let f=this.m.gun.getWorldPosition(jg).clone();hl(f);let v=Math.min(1,this.aimT/2.5),S=it(.5-o/120+v*.15+g*.03,.12,.65)*(t.vehicle?.75:1)*(t.moving?.8:1),x=Math.random()<S,M=new L(n.x+(x?0:_e(-2,2)),n.y+1.2+(x?0:_e(-1,1)),n.z+(x?0:_e(-2,2)));Lo(f,M),Ze(a&&b.wanted>=4?"rifle":"shot",mn(this.pos.x,this.pos.y,this.pos.z)*.8);let E=a?6+b.wanted*1.5:7;x&&(t.vehicle?t.vehicle.damage(E*5,"enemy"):t.damage(E,a?"police":"gang"))}return!0}remove(){b.scene.remove(this.root),this.removed=!0,this.m.dispose&&this.m.dispose();let e=b.peds.indexOf(this);e>=0&&b.peds.splice(e,1)}};function Ob(i,e){let t=i.m,n=Math.sin(e*8.1),s=Math.floor(i.phase*10)%3;t.armL.rotation.x=s===0?-2.6+n*.5:-.9-n*.8,t.armR.rotation.x=s===0?-2.6-n*.5:-.9+n*.8,t.armL.rotation.z=.35,t.armR.rotation.z=-.35,t.foreL.rotation.x=t.foreR.rotation.x=-.8,t.torso.rotation.y=Math.sin(e*4.05)*.35,t.legL.rotation.x=Math.max(0,n)*.35,t.legR.rotation.x=Math.max(0,-n)*.35,t.kneeL.rotation.x=Math.max(0,n)*.5,t.kneeR.rotation.x=Math.max(0,-n)*.5,i.root.position.y+=Math.abs(n)*.07,i.root.rotation.y=i.heading+Math.sin(e*2)*.4}function qd(i,e,t,n){for(let s=0;s<20;s++){let r=Math.random()<.5?"x":"z",o=_d.filter(u=>Math.abs(u-(r==="z"?i:e))<n);if(!o.length)continue;let a=Pn(o),l=it((r==="z"?e:i)+_e(-n,n),uu,fu),c=r==="z"?a:l,h=r==="z"?l:a,p=Math.hypot(c-i,h-e);if(!(p<t||p>n))return{x:c,z:h,axis:r,line:a,dir:Math.random()<.5?1:-1}}return null}function Bb(i,e){let t=Math.sin(i.heading),n=Math.cos(i.heading),s=i.pos.x+n*(i.spec.W/2+1),r=i.pos.z-t*(i.spec.W/2+1),o=new On(s,r,{type:e?"cop":"civ"});e?(o.alert=!0,o.state="enemy",o.m.gun.visible=!0):o.startFlee(b.player.pos)}var pu=li.length,Zg=i=>({x:li[i[0]],z:li[i[1]]});function Qg(i){let[e,t]=i,n=[];return e>0&&n.push([e-1,t]),e<pu-1&&n.push([e+1,t]),t>0&&n.push([e,t-1]),t<pu-1&&n.push([e,t+1]),n}function du(i,e){let t=Zg(i),n=Zg(e),s=Math.sign(n.x-t.x),r=Math.sign(n.z-t.z);return{A:t,B:n,dx:s,dz:r,rx:-r,rz:s,len:Math.abs(n.x-t.x)+Math.abs(n.z-t.z)}}var kb=(i,e)=>i&&e&&i[0]===e[0]&&i[1]===e[1];function vl(i,e,t,n,s,r="traffic"){for(let o=0;o<25;o++){let a=[Math.floor(Math.random()*pu),Math.floor(Math.random()*pu)],l=Pn(Qg(a)),c=du(a,l),h=_e(20,c.len-30),p=c.A.x+c.rx*3.5+c.dx*h,u=c.A.z+c.rz*3.5+c.dz*h,d=Math.hypot(p-i,u-e);if(d<t||d>n||b.vehicles.some(g=>Math.hypot(g.pos.x-p,g.pos.z-u)<12))continue;let m=new zn(s,p,u,Math.atan2(c.dx,c.dz));m.ai={mode:r,a,b:l,next:null,panic:0,stuck:0,rev:0,shootCD:_e(1,2),honk:0};let y=r==="police"?15:10;return m.vel.set(Math.sin(m.heading)*y,0,Math.cos(m.heading)*y),m}return null}function Hb(i,e){let t=Math.sin(i.heading),n=Math.cos(i.heading),s=-n,r=t,o=e,a=(c,h,p)=>{let u=c-i.pos.x,d=h-i.pos.z,m=u*t+d*n;if(m<=1||m>e)return;Math.abs(u*s+d*r)<p&&(o=Math.min(o,m))};for(let c of b.vehicles)c!==i&&!(c.isPlane&&!c.onGround)&&a(c.pos.x,c.pos.z,2.6);for(let c of b.peds)!c.dead&&Math.abs(c.pos.x-i.pos.x)<e&&Math.abs(c.pos.z-i.pos.z)<e&&a(c.pos.x,c.pos.z,1.8);let l=b.player;return!l.vehicle&&!l.dead&&a(l.pos.x,l.pos.z,1.9),o<e?o:-1}function Zd(i,e,t,n,s=2.2){let r=ii(Math.atan2(e-i.pos.x,t-i.pos.z)-i.heading),o=i.fwdSpeed();return{steer:it(-r*s,-1,1),throttle:it((n-o)*.3,-1,1),handbrake:!1,diff:r}}function ex(i,e){let t=i.ai,n=du(t.a,t.b),s=i.pos.x-(n.A.x+n.rx*3.5),r=i.pos.z-(n.A.z+n.rz*3.5),o=s*n.dx+r*n.dz;if(!t.next&&o>n.len-30){let d=Qg(t.b).filter(m=>!kb(m,t.a));t.next=Pn(d)}let a,l,c=!1;if(t.next&&o>n.len-13){let d=du(t.b,t.next);a=d.A.x+d.rx*3.5+d.dx*10,l=d.A.z+d.rz*3.5+d.dz*10,c=d.dx!==n.dx||d.dz!==n.dz,(Math.hypot(a-i.pos.x,l-i.pos.z)<7||o>n.len+12)&&(t.a=t.b,t.b=t.next,t.next=null)}else{let d=Math.min(o+10,n.len-12);if(a=n.A.x+n.rx*3.5+n.dx*d,l=n.A.z+n.rz*3.5+n.dz*d,t.next&&o>n.len-25){let m=du(t.b,t.next);c=m.dx!==n.dx||m.dz!==n.dz}}t.panic=Math.max(0,t.panic-e);for(let d of b.noises)if(b.time-d.t<.4&&Math.hypot(d.x-i.pos.x,d.z-i.pos.z)<d.r){t.panic=Math.max(t.panic,8);break}let h=t.panic>0?24:c?7:13;if(t.panic<=0){let d=yd(n.dx!==0?"x":"z"),m=n.len-13.5-o;d!=="g"&&m>-1&&m<32&&!(d==="y"&&m<8)&&(h=Math.min(h,Math.max(0,m*.8)))}let p=Hb(i,t.panic>0?9:15);if(p>0){h=p<7?0:Math.min(h,(p-6)*1.2),t.honk-=e;let d=b.player;p<9&&t.honk<=0&&!d.vehicle&&Math.hypot(d.pos.x-i.pos.x,d.pos.z-i.pos.z)<12&&(t.honk=4,Ze("horn",mn(i.pos.x,i.pos.y,i.pos.z,80)))}let u=Zd(i,a,l,h);return h===0&&(u.handbrake=i.speed<.5),u}function Gb(i,e){let t=i.ai,n=b.player;if(b.wanted===0||n.dead)return i.isBoat?{throttle:0,steer:0,handbrake:!0}:Vb(i,e);if(t.mode==="roadblock")return{throttle:0,steer:0,handbrake:!0};let s=n.getPos(),r=n.vehicle?n.vehicle.vel:jg.set(0,0,0),o=b.lostTimer<3,a,l,c=Math.hypot(s.x-i.pos.x,s.z-i.pos.z);if(o||c<25){let d=it(c/Math.max(18,i.speed),.3,1.6);if(a=s.x+r.x*d,l=s.z+r.z*d,n.vehicle&&c<22&&n.vehicle.speed>10){let m=n.vehicle.heading,y=t.pitSide=t.pitSide||(Math.random()<.5?1:-1);a=s.x-Math.sin(m)*1.8+Math.cos(m)*y*1.2+r.x*.25,l=s.z-Math.cos(m)*1.8-Math.sin(m)*y*1.2+r.z*.25}}else{let d=b.lastSeen||s,m=b.time*.25+(t.searchOff=t.searchOff??Math.random()*6);a=d.x+Math.cos(m)*45,l=d.z+Math.sin(m)*45}let h=Math.hypot(a-i.pos.x,l-i.pos.z),p=h>30?i.spec.maxSpeed*.95:h>12?Math.max(16,n.vehicle?n.vehicle.speed+7:14):n.vehicle&&n.vehicle.speed>6?n.vehicle.speed+6:0;if(!o&&c>25&&(p=Math.min(p,22)),!n.vehicle&&c<25&&(p=c>9?6:0),t.rev>0)return t.rev-=e,{throttle:-1,steer:t.revSteer,handbrake:!1};let u=Zd(i,a,l,p,2.8);return Math.abs(u.diff)>.9&&i.speed>18&&(u.throttle=Math.min(u.throttle,-.4)),p>3&&i.speed<1.2?(t.stuck+=e,t.stuck>1&&(t.rev=1.1,t.revSteer=-u.steer||1,t.stuck=0)):t.stuck=0,p===0&&(u.handbrake=!0),u}function Vb(i,e){return i.ai.a?ex(i,e):{throttle:0,steer:0,handbrake:!0}}function Wb(i,e){let t=i.ai,n=t.cps[Math.min(t.cp,t.cps.length-1)];if(Math.hypot(n.x-i.pos.x,n.z-i.pos.z)<14&&(t.cp++,t.cp>=t.cps.length&&(t.finished=!0,t.cp=t.cps.length)),b.freeze||t.finished)return{throttle:0,steer:0,handbrake:!0};let r=Zd(i,n.x,n.z,i.spec.maxSpeed*t.skill,2.4);return Math.abs(r.diff)>.5&&i.speed>22&&(r.throttle=-.6),i.speed<1&&!b.freeze&&(t.stuck=(t.stuck||0)+e,t.stuck>1.5&&(t.rev=1.2,t.stuck=0)),t.rev>0?(t.rev-=e,{throttle:-1,steer:-r.steer,handbrake:!1}):r}var Gd=0,Vd=0,Uo=0;function tx(){b.spawnFleeingDriver=Bb;let i=b.player;for(let e=0;e<Jg;e++){let t=qd(i.pos.x,i.pos.z,15,200);t&&new On(t.x,t.z,t)}for(let e=0;e<Kg;e++)vl(i.pos.x,i.pos.z,40,300,ix());for(let e of vs)e.vehicle=null,Math.hypot(e.x-i.pos.x,e.z-i.pos.z)<130&&(e.vehicle=new zn(e.spec,e.x,e.z,e.h,{persistent:!0}),e.vehicle.spot=e)}function ix(){let i=Math.random();return i<.42?"sedan":i<.58?"taxi":i<.72?"tacona":i<.8?"rango":i<.85?"mustango":i<.89?"ferrino":i<.93?"aston":i<.96?"porsa":i<.985?"lambora":"veloce"}function nx(i){let e=b.player,t=e.getPos();for(let r=b.peds.length-1;r>=0;r--){let o=b.peds[r],a=Math.hypot(o.pos.x-t.x,o.pos.z-t.z);if(o.root.visible=a<170||!!o.mission,(a<260||o.mission)&&o.update(i),o.mission)continue;if(a>250||o.needRespawn&&a>50||o.dead&&o.deadTime>40&&a>30||o.dead&&o.deadTime>90){if(o.type!=="civ"){o.remove();continue}let c=qd(t.x,t.z,80,200);c&&(o.pos.set(c.x,0,c.z),o.axis=c.axis,o.line=c.line,o.dir=c.dir,o.type="civ",o.reset())}}Gd-=i;let n=b.peds.filter(r=>r.type==="civ"&&!r.mission).length;if(Gd<=0&&n<Jg){Gd=.5;let r=qd(t.x,t.z,80,200);r&&new On(r.x,r.z,r)}for(let r of vs){let o=Math.hypot(r.x-t.x,r.z-t.z);!r.vehicle&&o<130&&o>60?(r.vehicle=new zn(r.spec,r.x,r.z,r.h,{persistent:!0}),r.vehicle.spot=r):r.vehicle&&o>180&&r.vehicle.driver!=="player"&&!r.vehicle.mission?(r.vehicle.remove(),r.vehicle=null):r.vehicle&&(r.vehicle.removed||Math.hypot(r.vehicle.pos.x-r.x,r.vehicle.pos.z-r.z)>20)&&(r.vehicle.spot=null,r.vehicle=null)}let s=0;for(let r=b.vehicles.length-1;r>=0;r--){let o=b.vehicles[r];if(o.driver==="player")continue;let a=Math.hypot(o.pos.x-t.x,o.pos.z-t.z),l=o.ai;l&&l.mode==="traffic"&&s++;let c=null;l&&!o.dead&&(l.mode==="traffic"?c=ex(o,i):l.mode==="police"||l.mode==="roadblock"?c=Gb(o,i):l.mode==="race"&&(c=Wb(o,i))),(a<400||o.mission||l&&l.mode==="race")&&o.update(i,c),(a>(o.dead?120:330)||l&&l.mode==="roadblock"&&a>260)&&!o.mission&&!o.spot&&o!==b.plane&&!(l&&l.mode==="race")?l&&l.mode==="police"&&b.wanted>0&&a<500||o.remove():o.dead&&o.deadTime>60&&a>60&&!o.mission&&o.remove()}Vd-=i,Vd<=0&&s<Kg&&(Vd=.7,vl(t.x,t.z,120,300,ix())),Yb(i)}var Cr=0,$g=0,Wd=0,Xd=0,Xb=i=>i.ai&&(i.ai.mode==="police"||i.ai.mode==="roadblock")&&!i.dead,Yd=class{constructor(e,t){this.parts=X0(),this.root=this.parts.root,this.root.userData.entity=this,this.pos=new L(e,70,t),this.vel=new L,this.heading=0,this.hp=700,this.dead=!1,this.shootCD=2,this.leave=0,this.spin=0,b.scene.add(this.root),b.helis.push(this)}damage(e,t){this.dead||(this.hp-=e,this.hp<=0&&(this.dead=!0,this.fallV=0,t==="player"&&sn(3),sx("\xA1Derribaste el helic\xF3ptero!")))}update(e){let t=b.player,n=t.getPos();if(this.parts.rotor.rotation.y+=e*28,this.dead){this.fallV+=18*e,this.pos.y-=this.fallV*e,this.spin+=e*4,this.root.rotation.y+=this.spin*e*3,Math.random()<.6&&rx(this.pos),this.pos.y<=Xt(this.pos.x,this.pos.z)+1&&(nu(this.pos.clone(),"player",1.6),this.remove()),this.root.position.copy(this.pos);return}b.wanted<4||t.dead?this.leave+=e:this.leave=0;let s,r,o=34;if(this.leave>0){if(s=this.pos.x+300,r=this.pos.z+300,o=120,this.leave>25){this.remove();return}}else{let S=b.time*.35;s=n.x+Math.cos(S)*28,r=n.z+Math.sin(S)*28,o=Math.max(o,Xt(n.x,n.z)+30)}let a=s-this.pos.x,l=o-this.pos.y,c=r-this.pos.z,h=42;this.vel.x+=it(a*.8-this.vel.x,-14,14)*e,this.vel.z+=it(c*.8-this.vel.z,-14,14)*e;let p=Math.hypot(this.vel.x,this.vel.z);p>h&&(this.vel.x*=h/p,this.vel.z*=h/p),this.vel.y=it(l,-8,8),this.pos.addScaledVector(this.vel,e);let u=Math.atan2(n.x-this.pos.x,n.z-this.pos.z);this.heading=ii(this.heading+ii(u-this.heading)*Math.min(1,e*2)),this.root.position.copy(this.pos),this.root.rotation.set(0,this.heading,0);let d=Math.sin(this.heading),m=Math.cos(this.heading),y=this.vel.x*d+this.vel.z*m,g=this.vel.x*-m+this.vel.z*d;this.parts.body.rotation.set(it(y*.012,-.35,.35),0,it(-g*.012,-.35,.35));let f=this.parts.beam;f.material.opacity=b.night>.4?.1:0,f.material.opacity>0&&(f.lookAt(n.x,n.y,n.z),f.rotateX(Math.PI/2));let v=Math.hypot(n.x-this.pos.x,n.z-this.pos.z);if(this.shootCD-=e,this.leave===0&&v<95&&this.shootCD<=0&&!t.dead){this.shootCD=_e(.35,.7);let S=new L(this.pos.x,this.pos.y-1,this.pos.z),x=t.vehicle&&t.vehicle.speed>25,M=Math.random()<(x?.1:.2);Lo(S,new L(n.x+(M?0:_e(-3,3)),n.y+1,n.z+(M?0:_e(-3,3)))),Ze("smg",mn(S.x,S.y,S.z,220)*.8),M&&(t.vehicle?t.vehicle.damage(40,"police"):t.damage(9,"police"))}}remove(){b.scene.remove(this.root);let e=b.helis.indexOf(this);e>=0&&b.helis.splice(e,1),this.removed=!0}},sx=()=>{},rx=()=>{};function ox(i,e){sx=i,rx=e}function qb(i){let e=i.vehicle;if(!e||e.isBoat||e.isPlane||e.speed<10)return!1;let t=e.vel.x/e.speed,n=e.vel.z/e.speed,s=Math.abs(t)>Math.abs(n),r=li.reduce((h,p)=>Math.abs(p-(s?e.pos.z:e.pos.x))<Math.abs(h-(s?e.pos.z:e.pos.x))?p:h,li[0]);if(Math.abs(r-(s?e.pos.z:e.pos.x))>9)return!1;let o=150,a=s?e.pos.x+Math.sign(t)*o:r,l=s?r:e.pos.z+Math.sign(n)*o;for(let h of li)s&&Math.abs(a-h)<14&&(a+=Math.sign(t)*18),!s&&Math.abs(l-h)<14&&(l+=Math.sign(n)*18);if(a<Zi-5||a>Nn+5||l<Zi-5||l>Nn+5)return!1;let c=[];for(let h of[-3.6,3.6]){let p=s?a:r+h,u=s?r+h:l,d=new zn(b.wanted>=4?"policeSuv":"police",p,u,s?h>0?0:Math.PI:h>0?Math.PI/2:-Math.PI/2);d.ai={mode:"roadblock",shootCD:_e(.5,1.5),stuck:0,rev:0},c.push(d)}for(let h of[-1,1]){let p=s?a-Math.sign(t)*3:r+h*6.5,u=s?r+h*6.5:l-Math.sign(n)*3,d=new On(p,u,{type:"cop"});d.state="enemy",d.alert=!0,d.m.gun.visible=!0}return!0}function Yb(i){let e=b.player,t=e.getPos(),n=b.vehicles.filter(Xb);for(let u=b.helis.length-1;u>=0;u--)b.helis[u].update(i);$g+=i;let s=b.wanted>0,r=Math.floor($g*6)%2;qh.emissiveIntensity=s?r?3:.1:0,Yh.emissiveIntensity=s?r?.1:3:0;let o=1e9;for(let u of n)o=Math.min(o,Math.hypot(u.pos.x-t.x,u.pos.z-t.z));for(let u of b.helis)u.dead||(o=Math.min(o,Math.hypot(u.pos.x-t.x,u.pos.z-t.z)*1.5));if(pg(s?it(1-o/150,0,1):0,b.time),b.wanted<=0||e.dead){Cr=0;return}let a=!1;for(let u of n)if(Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<110&&kh(u.pos.x,u.pos.z,t.x,t.z,2)){a=!0;break}for(let u of b.peds)u.type==="cop"&&!u.dead&&u.pos.distanceTo(t)<70&&(a=!0);for(let u of b.helis)!u.dead&&u.leave===0&&Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<140&&(a=!0);a?(b.lostTimer=0,b.lastSeen={x:t.x,z:t.z}):b.lostTimer+=i,b.lostTimer>12+b.wanted*5&&(b.wanted--,b.crime=dl[b.wanted],b.lostTimer=0);let l=[0,2,3,5,7,9][b.wanted];Uo-=i;let c=e.vehicle&&e.vehicle.isBoat;if(n.filter(u=>u.ai.mode==="police"&&!u.isBoat).length<l&&Uo<=0&&!c&&(Uo=2,vl(t.x,t.z,100,220,b.wanted>=4&&Math.random()<.5?"policeSuv":"police","police")||(Uo=.4)),c&&Uo<=0&&n.filter(u=>u.isBoat).length<Math.min(3,b.wanted)){Uo=4;let u=Math.random()*Math.PI*2,d=Math.max($s+20,t.x+Math.cos(u)*140),m=t.z+Math.sin(u)*140,y=new zn("lancha",d,m,Math.atan2(t.x-d,t.z-m),{color:736657});y.ai={mode:"police",shootCD:_e(1,2),stuck:0,rev:0}}if(Wd-=i,b.wanted>=3&&Wd<=0&&e.vehicle&&!c&&(Wd=qb(e)?28:3),Xd-=i,b.wanted>=4&&b.helis.filter(u=>!u.dead&&u.leave===0).length<(b.wanted>=5?2:1)&&Xd<=0){Xd=20;let u=Math.random()*Math.PI*2;new Yd(t.x+Math.cos(u)*250,t.z+Math.sin(u)*250)}if(!e.vehicle){for(let u of n)if(!(u.isBoat||u.ai.deployed||u.speed>2)&&!(Math.hypot(u.pos.x-t.x,u.pos.z-t.z)>40)&&(u.ai.deployed=!0,!(b.peds.filter(d=>d.type==="cop"&&!d.dead).length>10)))for(let d of[-1,1]){let m=Math.sin(u.heading),y=Math.cos(u.heading),g=new On(u.pos.x+y*d*2,u.pos.z-m*d*2,{type:"cop"});g.state="enemy",g.alert=!0,g.m.gun.visible=!0}}for(let u of n){let d=Math.hypot(u.pos.x-t.x,u.pos.z-t.z);if(u.ai.shootCD-=i,b.wanted>=2&&d<50&&u.ai.shootCD<=0&&kh(u.pos.x,u.pos.z,t.x,t.z,1.5)){u.ai.shootCD=_e(.5,1)*(b.wanted>=4?.55:1);let m=new L(u.pos.x,u.pos.y+1.3,u.pos.z);hl(m);let y=e.vehicle&&e.vehicle.speed>22,g=Math.random()<(y?.14:.28)*(1+b.wanted*.08);Lo(m,new L(t.x+(g?0:_e(-2,2)),t.y+1.2,t.z+(g?0:_e(-2,2)))),Ze(b.wanted>=4?"rifle":"shot",mn(m.x,m.y,m.z)*.7),g&&(e.vehicle?e.vehicle.damage(28+b.wanted*4,"police"):e.damage(5+b.wanted,"police"))}}let h=!1;if(e.vehicle)for(let u of n)!u.isBoat&&Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<7&&u.speed<4&&(h=!0);for(let u of b.peds)u.type==="cop"&&!u.dead&&u.pos.distanceTo(t)<2.5&&(h=!0);let p=!e.vehicle||e.vehicle.speed<1.5;h&&p?Cr+=i:Cr=Math.max(0,Cr-i),Cr>2.2&&(Cr=0,b.busted=!0),b.bustProgress=Cr/2.2}var Zb=new Tt(1,1,1,32,1,!0),an=class{constructor(e,t,n=1.6,s=16765773,r=3){this.x=e,this.z=t,this.r=n,this.mesh=new se(Zb,new _i({color:s,transparent:!0,opacity:.4,side:oi,depthWrite:!1,blending:Wi})),this.mesh.scale.set(n,r,n),this.mesh.position.set(e,Xt(e,t)+r/2,t),b.scene.add(this.mesh)}inside(e,t=0){return Math.hypot(e.x-this.x,e.z-this.z)<this.r+t}update(e){this.mesh.material.opacity=.3+Math.sin(e*4)*.12,this.mesh.rotation.y=e}remove(){b.scene.remove(this.mesh),this.mesh.material.dispose()}},$d=class{constructor(e,t,n,s,r=12){this.x=e,this.y=t,this.z=n,this.r=r,this.mesh=new se(new An(r,.7,10,40),new _i({color:16765773,transparent:!0,opacity:.85})),this.mesh.position.set(e,t,n),this.mesh.rotation.y=s,b.scene.add(this.mesh)}setActive(e){this.mesh.material.color.setHex(e?16765773:4172287),this.mesh.material.opacity=e?.9:.35}remove(){b.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Bn=()=>b.player,_l=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function yl(i,e,t,n,s){let r=new zn(i,e,t,n,{color:s});return r.mission=!0,r}var Pr=[{title:"Llegada a B\xE1varo",start:{x:175,z:115},reward:5e3,begin(i){re.say("<b>T\xEDo Ram\xF3n:</b> \xA1Klk, sobrino! Bienvenido a Punta Cana. Aqu\xED se vive bien, pero hay que moverse.",5),re.say("<b>T\xEDo Ram\xF3n:</b> Te dej\xE9 un Ferrino Rosso en el concesionario Supercarros. B\xFAscalo y ll\xE9valo a la Marina de Cap Cana.",6),i.car=yl("ferrino",125,-76,Math.PI/2),i.step=0},update(i,e){let t=Bn();if(i.car.dead)return{fail:"\xA1Destruiste el Ferrino!"};if(i.step===0)re.objective("Ve al <b>concesionario</b> y s\xFAbete al <b>Ferrino Rosso</b>"),b.objectivePos={x:i.car.pos.x,z:i.car.pos.z},t.vehicle===i.car&&(i.step=1,i.time=150,i.mk=new an(ot.marina.x,ot.marina.z,6),re.say("<b>T\xEDo Ram\xF3n:</b> \xA1Ese motor ruge! Tienes poco tiempo, el comprador est\xE1 esperando en la marina.",5));else{if(i.time-=e,re.timer(i.time),i.mk.update(b.time),i.time<=0)return{fail:"Se acab\xF3 el tiempo"};if(t.vehicle!==i.car)re.objective("Vuelve al <b>Ferrino</b>"),b.objectivePos={x:i.car.pos.x,z:i.car.pos.z};else if(re.objective("Lleva el Ferrino a la <b>Marina de Cap Cana</b> sin romperlo"),b.objectivePos={x:ot.marina.x,z:ot.marina.z},i.mk.inside(i.car.pos,1)&&i.car.speed<8)return{ok:!0,extra:i.car.hp<i.car.maxHp*.5?"El carro lleg\xF3 golpeado\u2026":"\xA1Lleg\xF3 impecable!"}}},end(i){i.mk&&i.mk.remove(),i.car&&!i.ok&&(i.car.mission=!1),i.car&&(i.car.mission=!1)}},{title:"Los Cuervos",start:{x:-462,z:210},reward:8e3,begin(i){re.say("<b>T\xEDo Ram\xF3n:</b> Una banda, Los Cuervos, le est\xE1 cobrando \u201Cpeaje\u201D a los turistas en los almacenes del oeste.",5),re.say("<b>T\xEDo Ram\xF3n:</b> Toma este subfusil. S\xE1calos de ah\xED. Cuidado, que ellos tambi\xE9n disparan.",5),Bn().give(2,150),Bn().give(1,48),re.big("SUBFUSIL","#7fd8ff",2.5,"Rueda del rat\xF3n o 1-5 para cambiar de arma"),i.gang=[[-570,195],[-565,212],[-580,216],[-552,200],[-575,172],[-545,228],[-590,240]].map(([e,t])=>new On(e,t,{type:"gang",mission:!0,hp:90}))},update(i){let e=i.gang.filter(n=>!n.dead).length;if(re.objective(`Elimina a <b>Los Cuervos</b> (${e} restantes)`),e===0)return{ok:!0};let t=i.gang.find(n=>!n.dead);b.objectivePos=_l(Bn().getPos(),ot.gang)>80?{x:ot.gang.x,z:ot.gang.z}:t?{x:t.pos.x,z:t.pos.z}:null},end(i){for(let e of i.gang||[])e.mission=!1,e.dead||e.remove()}},{title:"Vuelo Panor\xE1mico",start:{x:-380,z:-475},reward:15e3,begin(i){re.say("<b>Capitana Mena:</b> El aeropuerto quiere un video a\xE9reo de la costa. S\xFAbete a la avioneta y pasa por todos los aros.",6),re.say("<b>Controles de vuelo:</b> W/S motor \xB7 \u2191/\u2193 subir/bajar la nariz \xB7 A/D inclinar \xB7 Q/E tim\xF3n \xB7 Espacio frenos",7),(!b.plane||b.plane.dead||b.plane.removed)&&jd(),i.step=0;let e=[[-60,35,-600],[180,55,-560],[400,70,-420],[470,60,-120],[470,50,180],[420,45,450],[180,70,520],[-200,90,320],[-450,75,-60],[-560,45,-420]];i.rings=e.map((t,n)=>{let s=e[n+1]||[-370,0,-600],r=e[n-1]||[-640,0,-600],o=Math.atan2(s[0]-r[0],s[2]-r[2]);return new $d(t[0],t[1],t[2],o)}),i.idx=0,i.rings.forEach((t,n)=>t.setActive(n===0))},update(i){let e=Bn(),t=b.plane;if(!t||t.dead)return{fail:"La avioneta se estrell\xF3"};if(i.step===0)re.objective("S\xFAbete a la <b>avioneta</b> en la pista"),b.objectivePos={x:t.pos.x,z:t.pos.z},e.vehicle===t&&(i.step=1,re.say("<b>Capitana Mena:</b> Acelera con W por la pista y cuando pases de ~90 km/h sube la nariz con \u2191.",6));else if(i.step===1){if(e.vehicle!==t){re.objective("Vuelve a la <b>avioneta</b>"),b.objectivePos={x:t.pos.x,z:t.pos.z};return}let n=i.rings[i.idx];re.objective(`Pasa por los <b>aros</b> (${i.idx}/${i.rings.length})`),b.objectivePos={x:n.x,z:n.z},Math.hypot(t.pos.x-n.x,t.pos.y+1.2-n.y,t.pos.z-n.z)<n.r+2&&(Ze("pickup"),n.remove(),i.idx++,i.idx>=i.rings.length?(i.step=2,re.say("<b>Capitana Mena:</b> \xA1Tremendas tomas! Ahora aterriza en la pista con cuidado.",5)):i.rings[i.idx].setActive(!0))}else if(re.objective("Aterriza en la <b>pista</b> y detente"),b.objectivePos={x:-370,z:-600},t.onGround&&t.airSpeed<5&&t.pos.x>Qt.x0&&t.pos.x<Qt.x1&&t.pos.z>Qt.z0-10&&t.pos.z<Qt.z1+10)return{ok:!0}},end(i){for(let e of i.rings||[])e.remove()},blips(i){return i.rings?i.rings.slice(i.idx,i.idx+1).map(e=>({x:e.x,z:e.z,c:"#ffd34d",s:6,edge:!0})):[]}},{title:"Carrera de la Costa",start:{x:366,z:300},reward:2e4,begin(i){re.say("<b>Yeimy:</b> \xBFT\xFA eres el sobrino de Ram\xF3n? Dicen que manejas duro. Te presto mi Lambora. G\xE1nales a estos dos y es tuyo el premio.",6),i.car=yl("lambora",353.5,290,Math.PI);let e=[[350,100],[350,-100],[350,-300],[350,-450],[150,-450],[-50,-450],[-50,-250],[-50,-50],[-50,150],[150,150],[350,150],[350,280]].map(([t,n])=>({x:t,z:n}));i.cps=e,i.cp=0,i.rivals=[["ferrino",346.5,292,16734751],["aston",346.5,306,1710618]].map(([t,n,s,r],o)=>{let a=yl(t,n,s,Math.PI,r);return a.ai={mode:"race",cps:e,cp:0,skill:o===0?.78:.72,finished:!1},a}),i.step=0,i.place=1},update(i,e){let t=Bn();if(i.car.dead)return{fail:"Destruiste el Lambora"};if(i.step===0){re.objective("S\xFAbete al <b>Lambora Toro</b>"),b.objectivePos={x:i.car.pos.x,z:i.car.pos.z},b.freeze=!0,t.vehicle===i.car&&(i.step=1,i.count=3.99);return}if(i.step===1){i.count-=e,re.big(i.count>1?String(Math.floor(i.count)):"\xA1YA!","#ffd34d",.6),i.count<=1&&(i.step=2,b.freeze=!1,i.mks=null,Ze("pickup"));return}t.vehicle!==i.car&&(re.objective("\xA1Vuelve al Lambora!"),b.objectivePos={x:i.car.pos.x,z:i.car.pos.z});let n=i.cps[i.cp];if((!i.mk||i.mk.idx!==i.cp)&&(i.mk&&i.mk.remove(),i.mk=new an(n.x,n.z,9,16765773,6),i.mk.idx=i.cp),i.mk.update(b.time),t.vehicle===i.car&&(re.objective(`Carrera \xB7 punto de control <b>${i.cp+1}/${i.cps.length}</b>`),b.objectivePos={x:n.x,z:n.z},_l(i.car.pos,n)<14&&(i.cp++,Ze("pickup",.7),i.cp>=i.cps.length))){let r=i.rivals.filter(o=>o.ai.finished).length;return r===0?{ok:!0}:{fail:`Llegaste de ${r+1}\xBA lugar`}}let s=1;for(let r of i.rivals){if(r.ai.finished){s++;continue}let o=r.ai.cp,a=_l(r.pos,i.cps[Math.min(o,i.cps.length-1)]),l=_l(i.car.pos,n);(o>i.cp||o===i.cp&&a<l)&&s++}if(re.race(`POSICI\xD3N ${s}/3`),i.rivals.every(r=>r.ai.finished))return{fail:"Llegaste de \xFAltimo"}},end(i){b.freeze=!1,re.race(""),i.mk&&i.mk.remove();for(let e of i.rivals||[])e.mission=!1,e.ai=null;i.car&&(i.car.mission=!1)},blips(i){return i.rivals?i.rivals.filter(e=>!e.dead).map(e=>({x:e.pos.x,z:e.pos.z,c:"#ff8800",s:4})):[]}},{title:"El Golpe del Casino",start:{x:368,z:-175},reward:5e4,begin(i){re.say("<b>T\xEDo Ram\xF3n:</b> Esta es la grande. El Casino Caribe guarda la plata de la temporada alta.",5),re.say("<b>T\xEDo Ram\xF3n:</b> P\xE1rate en la puerta hasta que saquemos el dinero, despu\xE9s corre a la casa. La polic\xEDa va a llegar r\xE1pido.",6),i.mk=new an(ot.casino.x,ot.casino.z,2.2,7143276),i.step=0,i.t=0},update(i,e){let t=Bn();if(i.step===0)i.mk.update(b.time),re.objective("Qu\xE9date en la <b>puerta del casino</b> mientras sacan el dinero"),b.objectivePos={x:ot.casino.x,z:ot.casino.z},!t.vehicle&&i.mk.inside(t.pos)?(i.t+=e,re.progress(i.t/10),Math.floor(i.t*2)!==Math.floor((i.t-e)*2)&&Ze("cash",.5)):re.progress(i.t/10),i.t>=10&&(re.progress(null),i.mk.remove(),i.step=1,Ni(4),re.big("\xA1ALARMA!","#ff4444",2.5),i.mk=new an(ot.save.x,ot.save.z,3,4172287),re.say("<b>T\xEDo Ram\xF3n:</b> \xA1Tenemos el dinero! \xA1Corre a la casa, r\xE1pido!",4));else if(i.mk.update(b.time),re.objective("Escapa a la <b>casa de seguridad</b>"),b.objectivePos={x:ot.save.x,z:ot.save.z},i.mk.inside(t.getPos(),2))return Ni(0),{ok:!0}},end(i){re.progress(null),i.mk&&i.mk.remove()}},{title:"La B\xF3veda del Este",start:{x:-20,z:30},reward:6e4,allowRob:"banco",begin(i){re.say("<b>T\xEDo Ram\xF3n:</b> El Banco del Este recibe hoy el dinero de todos los hoteles. Entra, llena la bolsa y no te dejes agarrar.",6),re.say("<b>T\xEDo Ram\xF3n:</b> Despu\xE9s ve a la marina. Te dejo una lancha: por mar no te pueden seguir los carros.",6),i.step=0,i.t0=b.lastRob?b.lastRob.time:-1},update(i){let e=Bn(),t=mi.find(n=>n.id==="banco");if(i.step===0){let n=b.robbing&&b.robbing();re.objective(n?"":`Entra al <b>Banco del Este</b>, asalta la ventanilla (${b.touch?"bot\xF3n ROBAR":"tecla G"}, con un arma) y vac\xEDa la b\xF3veda`),n||(b.objectivePos={x:t.x,z:t.z}),b.time<t.cool&&!(b.lastRob&&b.lastRob.id==="banco"&&b.lastRob.time>i.t0)&&(t.cool=0),b.lastRob&&b.lastRob.id==="banco"&&b.lastRob.time>i.t0&&(i.step=1,Ni(5),i.boat=yl("lancha",522,540,Math.PI/2,1118481),re.say("<b>T\xEDo Ram\xF3n:</b> \xA1Tienes la plata! Toda la polic\xEDa va para all\xE1. \xA1Corre a la lancha en la marina!",5))}else if(i.step===1){if(i.boat.dead)return{fail:"Destruyeron la lancha"};re.objective("Llega a la <b>lancha</b> en la marina"),b.objectivePos={x:i.boat.pos.x,z:i.boat.pos.z},e.vehicle===i.boat&&(i.step=2,i.mk=new an(780,300,14,4172287,6),i.mk.mesh.position.y=1,re.say("<b>T\xEDo Ram\xF3n:</b> Ahora mar adentro, al barco de pesca. All\xE1 nadie te va a buscar.",5))}else{if(i.boat.dead)return{fail:"Destruyeron la lancha"};if(i.mk.update(b.time),e.vehicle!==i.boat){re.objective("Vuelve a la <b>lancha</b>"),b.objectivePos={x:i.boat.pos.x,z:i.boat.pos.z};return}if(re.objective("Llega al <b>barco de pesca</b> mar adentro"),b.objectivePos={x:780,z:300},i.mk.inside(i.boat.pos,2))return Ni(0),{ok:!0,extra:"\xA1El bot\xEDn est\xE1 a salvo!"}}},end(i){i.mk&&i.mk.remove(),i.boat&&(i.boat.mission=!1)},blips(i){return i.step===2?[{x:780,z:300,c:"#3fa9ff",s:7,edge:!0}]:[]}},{title:"Cacer\xEDa del Cuervo",start:{x:160.5,z:40},reward:35e3,begin(i){re.say("<b>Yeimy:</b> El jefe de Los Cuervos, \u201CEl Pinto\u201D, anda por la ciudad en un Mustango negro. Viene a vengarse.",6),re.say("<b>Yeimy:</b> S\xE1calo de la calle: destruye su carro antes de que se escape. \xC9l y su gente disparan.",6);let e=Bn().getPos();i.car=vl(e.x,e.z,90,200,"mustango","traffic"),i.car||(i.car=yl("mustango",153.5,-40,0,1118481)),i.car.mission=!0,i.car.ai&&(i.car.ai.panic=1e9),i.car.hp=i.car.maxHp=2400,i.time=200,i.shoot=2},update(i,e){let t=Bn(),n=i.car;if(n.dead)return{ok:!0,extra:"El Pinto no va a molestar m\xE1s"};if(n.removed)return{fail:"El Pinto se escap\xF3"};if(i.time-=e,re.timer(i.time),i.time<=0)return{fail:"El Pinto se escap\xF3"};let s=t.getPos(),r=_l(s,n.pos);if(re.objective(`Destruye el <b>Mustango de El Pinto</b> \xB7 ${Math.round(n.hp/n.maxHp*100)}%`),b.objectivePos={x:n.pos.x,z:n.pos.z},r>420)return{fail:"El Pinto se escap\xF3"};if(i.shoot-=e,r<40&&i.shoot<=0){i.shoot=.8;let o=Math.random()<(t.vehicle&&t.vehicle.speed>20?.15:.3);Ze("smg",.6),o&&(t.vehicle?t.vehicle.damage(30,"enemy"):t.damage(7,"gang"))}},end(i){re.timer(null),i.car&&(i.car.mission=!1,i.car.ai&&(i.car.ai.panic=5))},blips(i){return i.car&&!i.car.dead?[{x:i.car.pos.x,z:i.car.pos.z,c:"#ff3030",s:6,edge:!0}]:[]}},{title:"Prueba de Fuego",start:{x:360.5,z:-100},reward:1e5,begin(i){re.say("<b>T\xEDo Ram\xF3n:</b> \xDAltima prueba, sobrino. Toda la polic\xEDa de Punta Cana te va a buscar: cinco estrellas.",6),re.say("<b>T\xEDo Ram\xF3n:</b> Aguanta vivo 90 segundos y despu\xE9s pi\xE9rdelos. Si lo logras, la ciudad es tuya.",6),Ni(5),i.t=90,i.step=0},update(i,e){if(i.step===0)i.t-=e,re.timer(i.t),b.wanted<5&&Ni(5),re.objective("\xA1Sobrevive con <b>5 estrellas</b>!"),i.t<=0&&(i.step=1,re.timer(null),re.say("<b>T\xEDo Ram\xF3n:</b> \xA1Aguantaste! Ahora pi\xE9rdete de la polic\xEDa.",5));else if(re.objective("Pierde a la <b>polic\xEDa</b>"),b.wanted===0)return{ok:!0,extra:"Eres una leyenda de Punta Cana"}},end(){re.timer(null)}}];function jd(){b.plane&&!b.plane.removed&&b.plane.remove(),b.plane=new zn("plane",ot.plane.x,ot.plane.z,ot.plane.h)}var xn=null,Jd=null,Kd=null,Ml=0;function ax(){b.refreshStart=()=>mu(),Jd=new an(ot.shop.x,ot.shop.z,1.4,16732240),Kd=new an(ot.save.x,ot.save.z,1.4,4172287),jd(),mu()}function mu(){if(xn&&(xn.remove(),xn=null),b.nextMissionPos=null,b.progress<Pr.length&&!b.mission){let i=Pr[b.progress].start;xn=new an(i.x,i.z,1.8,16765773,4),b.nextMissionPos={x:i.x,z:i.z}}}function Qd(i){let e=b.mission;e&&(e.def.end(e),b.mission=null,b.objectivePos=null,re.objective(""),re.timer(null),re.clearSay(),re.big("MISI\xD3N FALLIDA","#ff4d4d",4,i||""),Ze("fail"),mu())}function lx(i){let e=Bn();if(Jd.update(b.time),Kd.update(b.time),xn&&xn.update(b.time),b.plane&&b.plane.dead&&b.plane.deadTime>15&&!(b.mission&&b.mission.def===Pr[2])){let s=e.getPos();Math.hypot(s.x-ot.plane.x,s.z-ot.plane.z)>150&&jd()}if(Ml-=i,!e.vehicle&&!e.dead&&(Jd.inside(e.pos)&&!b.uiOpen&&Ml<=0&&(b.openShop(),Ml=3),Kd.inside(e.pos)&&Ml<=0&&!b.mission&&(Ml=6,b.save(),e.hp=100,re.big("PARTIDA GUARDADA","#3fa9ff",2,"Salud restaurada"))),!b.mission){if(b.objectivePos=null,xn&&!e.dead&&xn.inside(e.getPos(),e.vehicle?1.5:0)&&b.wanted===0){let s=Pr[b.progress];xn.remove(),xn=null,b.nextMissionPos=null;let r={def:s};b.mission=r,re.big(s.title.toUpperCase(),"#ffd34d",3,`Misi\xF3n ${b.progress+1} de ${Pr.length}`),s.begin(r),r.blips=s.blips?()=>s.blips(r):null}else xn&&xn.inside(e.getPos(),2)&&b.wanted>0&&re.hint("Pierde a la polic\xEDa antes de empezar una misi\xF3n");return}let t=b.mission,n=t.def.update(t,i);n&&n.fail?Qd(n.fail):n&&n.ok&&(t.ok=!0,t.def.end(t),b.mission=null,b.objectivePos=null,re.objective(""),re.timer(null),b.money+=t.def.reward,re.big("\xA1MISI\xD3N COMPLETADA!","#ffd34d",5,`+${jt(t.def.reward)}${n.extra?" \xB7 "+n.extra:""}`),Ze("mission"),b.progress++,b.progress>=Pr.length&&setTimeout(()=>re.big("\xA1HISTORIA COMPLETADA!","#7CFC00",6,"Punta Cana es tuya. Sigue explorando libremente."),5500),b.save(),mu())}var ep=Pr.length;var ki=null,$b=300,Jb=110,Kb=170;function cx(){for(let i of mi)i.cool=0,i.peds=[],i.robPos&&(i.marker=new an(i.robPos[0],i.robPos[1],.9,7143276,1.1)),i.vault&&(i.vaultMk=new an(i.vault.drillPos[0],i.vault.drillPos[1],1.1,16739133,1.1),i.vaultMk.mesh.visible=!1);b.robbing=()=>ki,b.robSites=mi}function Ir(i,e,t,n={}){let s=new On(i[0],i[1],{type:t,mission:!0,hp:t==="cop"?110:void 0});return s.state="idle",s.alert=!1,s.heading=e,s.root.position.set(i[0],.03,i[1]),s.root.rotation.y=e,s.m.gun.visible=t!=="civ",Object.assign(s,n),s}function jb(i){let e=[];if(i.clerkPos&&e.push(Ir(i.clerkPos,i.clerkH,"civ",{clerk:!0})),i.guardPos&&e.push(Ir(i.guardPos,i.guardH,"cop",{guard:!0})),i.tellers)for(let t of i.tellers)e.push(Ir(t.p,t.h,"civ",{clerk:!0}));if(i.guards)for(let t of i.guards)e.push(Ir(t.p,t.h,"cop",{guard:!0}));if(i.bartender&&e.push(Ir(i.bartender.p,i.bartender.h,"civ",{clerk:!0})),i.bouncers)for(let t of i.bouncers)e.push(Ir(t.p,t.h,"gang",{guard:!0}));if(i.dancers)for(let t of i.dancers)e.push(Ir(t.p,t.h,"civ",{dance:!0}));i.peds=e}function Qb(i){for(let e of i.peds)e.removed||e.remove();i.peds=[]}function eE(i){if(Qb(i),i.vault){let e=i.vault;e.open=e.target=0,e.pivot.rotation.y=e.base,e.col.h=3.5}if(i.loot)for(let e of i.loot)e.taken=!1,e.g.visible=!0;if(i.cases)for(let e of i.cases)e.broken=!1,e.glass.visible=!0,e.loot.visible=!0;i.type==="safe"&&Dd(!1),i.dirty=!1}function tp(i){for(let e of i.peds)!e.dead&&e.guard&&(e.state="enemy",e.alert=!0,e.m.gun.visible=!0)}function tE(i){for(let e of i.peds)!e.clerk||e.dead||e.state!=="idle"||(e.m.armL.rotation.x=e.m.armR.rotation.x=-2.9,e.m.foreL.rotation.x=e.m.foreR.rotation.x=-.3)}function hx(i){for(let e of i.peds)e.dance&&!e.dead&&e.startFlee(b.player.pos)}function ip(){return!Ai[b.player.weapon].melee}function iE(i){if(!ip()){re.hint("Necesitas un arma de fuego para robar (compra una en la armer\xEDa)");return}ki={s:i,t:0,out:0,stage:0,cash:Math.round(_e(i.cash[0],i.cash[1])/10)*10,got:0,alarmT:0,fx:0},i.dirty=!0,Ze("reload",.8),tp(i),hx(i),i.type==="bank"?(Ni(Math.max(b.wanted,3)),ki.stage=1,ki.alarmT=8,re.big("\xA1ATRACO AL BANCO!","#ff4444",2.5,"Ve a la b\xF3veda y taladra la puerta"),i.vaultMk.mesh.visible=!0):i.type==="safe"?(Ni(Math.max(b.wanted,2)),Dd(!0),ki.alarmT=4,re.big("\xA1LA CAJA FUERTE!","#ff4444",2,"\xC1brela antes de que lleguen los de seguridad")):(Ni(Math.max(b.wanted,i.guard?2:1)),re.big("\xA1ATRACO!","#ff4444",2,"Qu\xE9date en el local mientras llenan la bolsa \xB7 ap\xFAntale al cajero para que se apure"))}function Lr(i,e){let t=ki;ki=null,re.progress(null),re.objective("");let n=t.s;if(n.vaultMk&&(n.vaultMk.mesh.visible=!1),i)n.type!=="bank"&&n.type!=="jewel"&&(b.money+=t.cash,t.got=t.cash),Ni(Math.max(b.wanted,n.stars)),re.big(`+${jt(t.got)}`,"#7ee081",3,e||`Robaste ${n.name}. \xA1Huye!`),Ze("cash",1),n.cool=b.time+$b,b.lastRob={id:n.id,time:b.time,cash:t.got};else{let s=0;(n.type==="store"||n.type==="safe")&&(s=Math.round(t.cash*Math.min(1,t.t/n.time)*.5/10)*10),s>0?(b.money+=s,re.big("ATRACO INTERRUMPIDO","#ff9f1c",2.5,`Solo agarraste ${jt(s)}`)):t.got>0?re.big("TE FUISTE CON LO QUE PUDISTE","#ff9f1c",2.5,`${jt(t.got)}`):re.big("ATRACO FALLIDO","#ff4d4d",2.5,e||"Te alejaste demasiado"),n.cool=b.time+60}}var gu=(i,e,t)=>e&&Math.hypot(i.x-e[0],i.z-e[1])<t;function ux(i){let e=b.player;if(!e.aiming||!i||i.dead)return!1;let t=i.pos.x-e.pos.x,n=i.pos.z-e.pos.z;return Math.hypot(t,n)<11&&Math.abs(ii(Math.atan2(t,n)-e.camYaw))<.22}function fx(i){let e=b.player,t=e.getPos();b.nearRob=null;let n=e.vehicle?null:Ss(t.x,t.z);for(let r of mi){let o=Math.hypot(t.x-r.x,t.z-r.z),a=b.time>=r.cool;if(r.marker&&(r.marker.mesh.visible=a&&!ki&&o<60,r.marker.mesh.visible&&r.marker.update(b.time)),r.vaultMk&&r.vaultMk.mesh.visible&&r.vaultMk.update(b.time),!(ki&&ki.s===r)){if(o>Kb&&(r.peds.length||r.dirty)&&a?eE(r):o<Jb&&!r.peds.length&&a&&!r.dirty&&jb(r),r.peds.length&&n===r.interior){for(let l of b.noises)if(b.time-l.t<.3&&Ss(l.x,l.z)===r.interior){tp(r),hx(r),r.dirty=!0;break}}for(let l of r.peds)l.guard&&l.alert&&l.state==="idle"&&!l.dead&&(l.state="enemy")}}if(ki){nE(ki,i,n);return}if(e.vehicle||e.dead)return;let s=b.mission;for(let r of mi){if(b.time<r.cool||n!==r.interior||!r.interior)continue;let o=s&&s.def.allowRob!==r.id;if(r.type==="jewel"){let p=r.cases.find(u=>!u.broken&&gu(e.pos,[u.x,u.z],1.5));if(!p)return;if(o){re.hint("Termina la misi\xF3n antes de robar");return}b.nearRob=r,re.hint(b.touch?"Toca ROBAR \xB7 romper vitrina":"G \xB7 Romper vitrina"),Si("KeyG")&&dx(r,p);return}let a=r.peds.find(p=>p.clerk),l=gu(e.pos,r.robPos,1.6),c=r.type==="store"&&ux(a)&&a.state==="idle";if(!l&&!c)continue;if(o){re.hint("Termina la misi\xF3n antes de robar");return}b.nearRob=r;let h=r.type==="bank"?"Asaltar el banco":r.type==="safe"?"Abrir la caja fuerte":`Robar ${r.name}`;re.hint(b.touch?`Toca ROBAR \xB7 ${h}`:`G \xB7 ${h}`),(Si("KeyG")||c&&ip())&&iE(r);return}}function dx(i,e){if(!ip()&&Ai[b.player.weapon].id!=="fists")return;e.broken=!0,e.glass.visible=!1,e.loot.visible=!1,Ze("glass",1),es({x:e.x,y:1.2,z:e.z},14);let t=Math.round(_e(i.cash[0],i.cash[1])/10)*10;b.money+=t,ki||(ki={s:i,t:0,out:0,stage:0,cash:0,got:0,alarmT:6,fx:0},i.dirty=!0,tp(i),Ni(Math.max(b.wanted,2)),re.big("\xA1SON\xD3 LA ALARMA!","#ff4444",2,"Rompe todas las vitrinas que puedas y vete")),ki.got+=t,re.big(`+${jt(t)}`,"#7ee081",1.2),i.cases.every(n=>n.broken)&&Lr(!0,"\xA1Vaciaste la joyer\xEDa! Ahora pi\xE9rdete")}function nE(i,e,t){let n=b.player,s=i.s;if(n.dead){Lr(!1,"Te tumbaron");return}let r=t===s.interior;if(tE(s),i.alarmT>0&&(i.alarmT-=e,i.fx-=e,i.fx<=0&&(i.fx=.5,Ze("alarm",.5))),s.type==="jewel"){let l=s.cases.filter(c=>!c.broken).length;if(r){i.out=0,re.objective(`Rompe las vitrinas (${s.cases.length-l}/${s.cases.length}) \xB7 ${jt(i.got)}`);let c=s.cases.find(h=>!h.broken&&gu(n.pos,[h.x,h.z],1.5));c&&(b.nearRob=s,re.hint(b.touch?"Toca ROBAR \xB7 romper vitrina":"G \xB7 Romper vitrina"),Si("KeyG")&&dx(s,c))}else i.out+=e,i.out>1.5&&Lr(!0,`Te llevaste ${s.cases.length-l} vitrinas. \xA1Huye!`);return}if(s.type==="bank"){let l=s.vault;if(i.stage===1)!n.vehicle&&gu(n.pos,l.drillPos,1.4)?(i.t+=e,i.fx-=e,i.fx<=0&&(i.fx=.13,Ze("drill",.7),es({x:l.sparkPos[0],y:1.6+Math.sin(b.time*9)*.3,z:l.sparkPos[1]},4)),re.objective(`Taladrando la b\xF3veda\u2026 ${Math.round(i.t/s.time*100)}%`)):re.objective(r?"Ve a la <b>puerta de la b\xF3veda</b> y taladra":"\xA1Vuelve al <b>banco</b>!"),re.progress(Math.min(1,i.t/s.time)),i.t>=s.time&&(i.stage=2,l.target=1,s.vaultMk.mesh.visible=!1,re.progress(null),Ze("vault",1),Ni(Math.max(b.wanted,4)),b.shake=.6,re.big("\xA1B\xD3VEDA ABIERTA!","#ffd34d",2.5,"Agarra el dinero y escapa"));else if(i.stage===2){let c=Math.round(i.cash/s.loot.length/10)*10;if(l.open>.5)for(let p of s.loot)p.taken||Math.hypot(n.pos.x-p.x,n.pos.z-p.z)>1.3||n.vehicle||(p.taken=!0,p.g.visible=!1,b.money+=c,i.got+=c,Ze("cash",.9),re.big(`+${jt(c)}`,"#7ee081",1));let h=s.loot.filter(p=>p.taken).length;if(re.objective(h<s.loot.length?`Agarra el dinero (${h}/${s.loot.length}) \xB7 ${jt(i.got)} \xB7 despu\xE9s escapa`:`\xA1Bolsa llena! ${jt(i.got)} \xB7 <b>sal del banco</b>`),!r&&i.got>0){Lr(!0,"\xA1Robaste el banco! Ahora pi\xE9rdete de la polic\xEDa");return}}r||Math.hypot(n.getPos().x-s.x,n.getPos().z-s.z)>70&&Lr(!1,"Abandonaste el golpe");return}let o=s.peds.find(l=>l.clerk),a=s.type==="store"&&ux(o);if(r){i.out=0;let l=i.t;i.t+=e*(a?1.7:1),Math.floor(i.t*1.5)!==Math.floor(l*1.5)&&Ze(s.type==="safe"?"click":"cash",.35),re.objective(`${s.type==="safe"?"Abriendo la caja fuerte":"Robando <b>"+s.name+"</b>"} \xB7 ${jt(Math.round(i.cash*Math.min(1,i.t/s.time)))}${a?" \xB7 <b>\xA1ap\xFArate!</b>":""}`),b.touch&&re.hint("")}else i.out+=e,re.objective(`\xA1Vuelve a <b>${s.name}</b>! (${Math.max(0,4-i.out).toFixed(1)} s)`);re.progress(Math.min(1,i.t/s.time)),i.t>=s.time?Lr(!0):i.out>4&&Lr(!1)}var px=new L,xu=class{constructor(){this.m=tl({shirt:2072201,pants:15326400,skin:9262372,hair:1118481,cap:16777215}),this.root=this.m.root,this.root.userData.entity=this,this.pos=new L(ot.spawn.x,0,ot.spawn.z),this.heading=ot.spawn.h,this.vy=0,this.onGround=!0,this.hp=100,this.armor=0,this.dead=!1,this.vehicle=null,this.camYaw=this.heading,this.camPitch=-.18,this.camIdle=0,this.owned=[!0,!0,!1,!1,!1],this.clip=[0,12,0,0,0],this.ammo=[0,48,0,0,0],this.weapon=1,this.cool=0,this.reload=0,this.phase=0,this.aiming=!1,this.moving=!1,this.camPos=new L,this.hurtT=0,this.guns=Z0();for(let e in this.guns)this.m.foreR.add(this.guns[e].mesh);this.swapT=0,b.scene.add(this.root)}getPos(){return this.vehicle?this.vehicle.pos:this.pos}damage(e,t){if(!(this.dead||b.godMode)){if(this.armor>0){let n=Math.min(this.armor,e*.7);this.armor-=n,e-=n}this.hp-=e,re.hurt(),this.hp<=0&&(this.hp=0,this.dead=!0)}}nearestVehicle(){let e=null,t=6;for(let n of b.vehicles){if(n.dead)continue;let s=Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)-(n.isPlane?1.5:0);s<t&&Math.abs(n.pos.y-this.pos.y)<3&&(t=s,e=n)}return e}enterVehicle(e){if(e.ai&&(e.ai.mode==="traffic"||e.ai.mode==="police"||e.ai.mode==="race")){if(e.ai.mode==="race")return;b.spawnFleeingDriver&&b.spawnFleeingDriver(e,e.ai.mode==="police"),e.ai.mode==="police"&&sn(3),e.ai=null}else e.spec.police&&sn(2);this.vehicle=e,e.driver="player",this.root.visible=!1,Ze("door",.8),this.camIdle=0}exitVehicle(){let e=this.vehicle;if(!e)return;if(e.isBoat){if(e.pos.x>Ve.x0-2&&e.pos.x<Ve.x1+2&&Math.abs(e.pos.z-Ve.z)<Ve.hw+5)this.pos.set(it(e.pos.x,Ve.x0+2,Ve.x1-3),.8,Ve.z+Math.sign(e.pos.z-Ve.z||1)*(Ve.hw-1));else if(e.pos.x<$s+14||e.dead){let o=$s-16;this.pos.set(o,Xt(o,e.pos.z),it(e.pos.z,Fn.minZ,Fn.maxZ))}else{re.hint("Ac\xE9rcate al muelle o a la orilla para bajarte");return}this.vy=0,this.heading=e.heading,e.driver=null,this.vehicle=null,this.root.visible=!0,e.parts.rider&&(e.parts.rider.visible=!1),Ze("door",.6),br(!1,0);return}let t=Math.sin(e.heading),n=Math.cos(e.heading),s=e.isPlane?3.2:e.spec.W/2+.9;this.pos.set(e.pos.x+n*s,e.pos.y,e.pos.z-t*s),jn(this.pos,.4,this.pos.y+.5);for(let r of Rr(e)){let o=this.pos.x-r.x,a=this.pos.z-r.z,l=Math.hypot(o,a);l<r.r+.5&&(this.pos.x=r.x+o/(l||1)*(r.r+.6),this.pos.z=r.z+a/(l||1)*(r.r+.6))}this.vy=0,e.isPlane&&!e.onGround?(this.vy=0,this.pos.y=e.pos.y):this.pos.y=Xt(this.pos.x,this.pos.z),this.heading=e.heading,e.driver=null,this.vehicle=null,this.root.visible=!0,Ze("door",.8),br(!1,0)}update(e){if(this.dead)return;this.hurtT-=e;let t=.0023;if(tt.dx||tt.dy?this.camIdle=0:this.camIdle+=e,this.camYaw=ii(this.camYaw-tt.dx*t),this.camPitch=it(this.camPitch-tt.dy*t,-1.2,.6),Si("KeyF")||Si("Enter"))if(this.vehicle)this.vehicle.speed<12||this.vehicle.isPlane||this.vehicle.dead?this.exitVehicle():re.hint("Frena para bajarte");else{let n=this.nearestVehicle();n&&this.enterVehicle(n)}if(this.vehicle){this.driveUpdate(e);return}this.footUpdate(e)}driveUpdate(e){let t=this.vehicle;if(t.removed){this.vehicle=null,this.root.visible=!0;return}this.pos.copy(t.pos);let n;if(t.isPlane)n={throttle:(ht.KeyW?1:0)-(ht.KeyS?1:0),pitch:it((ht.ArrowUp?1:0)-(ht.ArrowDown?1:0)-ci.y,-1,1),roll:it((ht.KeyD?1:0)-(ht.KeyA?1:0)+ci.x,-1,1),yaw:(ht.KeyE?1:0)-(ht.KeyQ?1:0),brake:!!ht.Space},br(!t.dead,t.throttle,!0);else{n={throttle:it((ht.KeyW||ht.ArrowUp?1:0)-(ht.KeyS||ht.ArrowDown?1:0)-ci.y*1.25,-1,1),steer:it((ht.KeyD||ht.ArrowRight?1:0)-(ht.KeyA||ht.ArrowLeft?1:0)+ci.x*1.2,-1,1),handbrake:!!ht.Space,nitro:!!(ht.ShiftLeft||ht.ShiftRight)};let s=Math.min(1.2,Math.abs(t.fwdSpeed())/t.spec.maxSpeed)*(t.isBoat?3:6.2),r=Math.min(t.isBoat?2:5,Math.floor(s)),o=(t.isBoat?.3:.18)+Math.min(1,s-r)*.7+(n.throttle>0?.08:0)+(t.boosting?.1:0);br(!t.dead,Math.min(1.1,o)),Si("KeyH")&&(Ze("horn",1),b.honk=b.time)}b.freeze&&t.mission&&(n=t.isPlane?{throttle:0}:{throttle:0,steer:0,handbrake:!0}),t.update(e,n)}footUpdate(e){tt.wheel&&this.cycleWeapon(tt.wheel>0?1:-1);for(let g=0;g<5;g++)Si("Digit"+(g+1))&&this.owned[g]&&this.selectWeapon(g);Si("KeyQ")&&this.cycleWeapon(-1),Si("KeyE")&&this.cycleWeapon(1);let t=Ai[this.weapon];if(this.aiming=tt.right&&!t.melee,this.cool-=e,this.reload>0&&(this.reload-=e,this.reload<=0)){let g=t.clip-this.clip[this.weapon],f=Math.min(g,this.ammo[this.weapon]);this.clip[this.weapon]+=f,this.ammo[this.weapon]-=f}Si("KeyR")&&!t.melee&&this.startReload(),(t.auto?tt.left:Si("Mouse0"))&&this.cool<=0&&this.reload<=0&&!b.uiOpen&&(t.melee?(zd(this),this.cool=t.rate,this.punchT=.25):this.clip[this.weapon]>0?(this.heading=this.camYaw,this.root.rotation.y=this.heading,this.root.updateMatrixWorld(!0),zd(this),this.clip[this.weapon]--,this.cool=t.rate,this.shootT=.6,this.clip[this.weapon]===0&&this.startReload()):(Ze("empty",.6),this.cool=.3,this.startReload())),this.shootT=(this.shootT||0)-e,this.punchT=(this.punchT||0)-e;let s=it((ht.KeyW||ht.ArrowUp?1:0)-(ht.KeyS||ht.ArrowDown?1:0)-ci.y,-1,1),r=it((ht.KeyD||ht.ArrowRight?1:0)-(ht.KeyA||ht.ArrowLeft?1:0)+ci.x,-1,1),o=Math.hypot(ci.x,ci.y),a=Math.sin(this.camYaw),l=Math.cos(this.camYaw),c=a*s-l*r,h=l*s+a*r,p=Math.hypot(c,h);this.moving=p>.01;let u=ht.ShiftLeft||ht.ShiftRight||o>.92,d=(this.aiming?2.6:u?8.5:4.2)*(o>.05&&o<.92?Math.max(.45,o):1);if(this.moving){if(c/=p,h/=p,this.pos.x+=c*d*e,this.pos.z+=h*d*e,!this.aiming&&this.shootT<=0){let g=Math.atan2(c,h);this.heading=ii(this.heading+ii(g-this.heading)*Math.min(1,e*12))}this.phase+=e*(u?13:9)}(this.aiming||this.shootT>0)&&(this.heading=this.camYaw);let m=Xt(this.pos.x,this.pos.z);Si("Space")&&this.onGround&&(this.vy=6.5,this.onGround=!1),this.vy-=22*e,this.pos.y+=this.vy*e,this.pos.y<=m?(this.vy<-16&&this.damage((-this.vy-16)*9,"fall"),this.pos.y=m,this.vy=0,this.onGround=!0):this.pos.y>m+.05&&(this.onGround=!1),jn(this.pos,.4,this.pos.y+.3);for(let g of b.vehicles)if(!(g.isPlane&&!g.onGround)&&!(Math.abs(g.pos.x-this.pos.x)>5||Math.abs(g.pos.z-this.pos.z)>5))for(let f of Rr(g)){let v=this.pos.x-f.x,S=this.pos.z-f.z,x=f.r+.4,M=Math.hypot(v,S);if(M<x){let E=v/(M||1),_=S/(M||1);this.pos.x=f.x+E*x,this.pos.z=f.z+_*x;let T=g.speed;T>6&&this.hurtT<=0&&(this.damage(T*2.2,"car"),this.hurtT=.8,this.vy=5,this.pos.x+=E*1.5,this.pos.z+=_*1.5,Ze("hit",1))}}for(let g of b.peds){if(g.dead)continue;let f=this.pos.x-g.pos.x,v=this.pos.z-g.pos.z,S=Math.hypot(f,v);if(S<.75&&S>.001){let x=(.75-S)/2;this.pos.x+=f/S*x,this.pos.z+=v/S*x,g.pos.x-=f/S*x,g.pos.z-=v/S*x}}this.pos.x>Fn.maxX&&this.pos.x<Ve.x1&&Math.abs(this.pos.z-Ve.z)<Ve.hw+1.5&&(this.pos.z=it(this.pos.z,Ve.z-Ve.hw+.5,Ve.z+Ve.hw-.5));let y=Q0(this.pos.x,this.pos.z);this.pos.x=it(this.pos.x,Fn.minX,y?Ve.x1-2:Fn.maxX),this.pos.z=it(this.pos.z,Fn.minZ,Fn.maxZ),this.root.position.set(this.pos.x,this.pos.y+.03,this.pos.z),this.root.rotation.y=this.heading,Zh(this.m,this.phase,this.moving?u?.9:.6:0,(this.aiming||this.shootT>0)&&!t.melee),this.moving||(this.m.legL.rotation.x*=.8,this.m.legR.rotation.x*=.8),this.punchT>0&&(this.m.armR.rotation.x=-Math.PI/2*Math.sin(this.punchT/.25*Math.PI)),this.m.gun.visible=!1;for(let g in this.guns)this.guns[g].mesh.visible=g===t.id;this.guns[t.id]&&this.m.gun.position.set(0,-this.guns[t.id].muzzle,.05),this.swapT>0&&(this.swapT-=e,this.m.armR.rotation.x=-.4-Math.sin(this.swapT/.35*Math.PI)*.9)}startReload(){let e=Ai[this.weapon];e.melee||this.reload>0||this.ammo[this.weapon]<=0||this.clip[this.weapon]>=e.clip||(this.reload=1.3,Ze("reload",.6))}selectWeapon(e){this.owned[e]&&e!==this.weapon&&(this.weapon=e,this.reload=0,this.cool=.3,this.swapT=.35,b.weaponFlash=1.6)}cycleWeapon(e){for(let t=1;t<=5;t++){let n=(this.weapon+e*t+50)%5;if(this.owned[n]){this.selectWeapon(n);return}}}give(e,t){if(this.owned[e]=!0,this.ammo[e]+=t,this.clip[e]===0){let n=Math.min(Ai[e].clip,this.ammo[e]);this.clip[e]+=n,this.ammo[e]-=n}}updateCamera(e){let t=b.camera,n=this.vehicle,s,r,o,a,l=0;if(n){if(s=n.pos.x,r=n.pos.y+(n.isPlane?2.5:1.5),o=n.pos.z,a=n.isPlane?15:(n.isBoat?n.spec.L*.6+5:7.2)+n.speed*.025,this.camIdle>.9){let x=n.isPlane?n.heading:n.fwdSpeed()<-2?ii(n.heading+Math.PI):n.heading;!n.isPlane&&n.speed>8&&n.fwdSpeed()>2&&(x=ii(x+ii(Math.atan2(n.vel.x,n.vel.z)-x)*.6)),this.camYaw=ii(this.camYaw+ii(x-this.camYaw)*Math.min(1,e*3.2));let M=n.isPlane?-.12-n.pitch*.5:-.16;this.camPitch+=(M-this.camPitch)*Math.min(1,e*2)}}else s=this.pos.x,r=this.pos.y+1.65,o=this.pos.z,a=this.aiming?2.4:4.6,l=this.aiming?.7:.35;let c=n?null:Ss(this.pos.x,this.pos.z);c?(a=this.aiming?2:3,l=this.aiming?.7:.75,r+=.15,this.inRoom=c):this.inRoom=null;let h=Math.cos(this.camPitch),p=Math.sin(this.camPitch),u=Math.sin(this.camYaw)*h,d=p,m=Math.cos(this.camYaw)*h,y=-Math.cos(this.camYaw),g=Math.sin(this.camYaw);s+=y*l,o+=g*l;let f=a;for(let x=.12;x<=1.0001;x+=.06){let M=s-u*a*x,E=r-d*a*x,_=o-m*a*x;if(Bh(M,_,E)||c&&Ss(M,_)!==c){f=Math.max(.3,a*(x-.08));break}}if(this.camPos.set(s-u*f,r-d*f,o-m*f),c&&this.camPos.y>c.ceil-.35&&(this.camPos.y=c.ceil-.35),n&&!n.isPlane&&this.camSm&&e>0){let x=Math.min(1,e*9);this.camSm.lerp(this.camPos,x),this.camSm.distanceTo(this.camPos)>6&&this.camSm.copy(this.camPos),this.camPos.copy(this.camSm)}else this.camSm?this.camSm.copy(this.camPos):this.camSm=this.camPos.clone();let v=Xt(this.camPos.x,this.camPos.z)+.4;this.camPos.y<v&&(this.camPos.y=v),t.position.copy(this.camPos),b.shake>0&&(t.position.x+=(Math.random()-.5)*b.shake*.5,t.position.y+=(Math.random()-.5)*b.shake*.5,b.shake=Math.max(0,b.shake-e*2.5)),px.set(s+u*10,r+d*10,o+m*10),t.lookAt(px);let S=n&&!n.isPlane?62+Math.min(18,n.speed*.2)+(n.boosting?8:0):this.aiming?50:62;t.fov+=(S-t.fov)*Math.min(1,e*4),t.updateProjectionMatrix()}respawn(e){this.vehicle&&(this.vehicle.driver=null,this.vehicle=null),this.pos.set(e.x,Xt(e.x,e.z),e.z),this.hp=100,this.dead=!1,this.vy=0,this.root.visible=!0,this.root.rotation.set(0,0,0),this.camPitch=-.18}};var mx=2.4,Sl,Dr,rp,gx="",Fo=null,np=0,sp=0,El=new Map,vn=null,bl=0;function vx(){return typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0&&"ontouchstart"in window}var sE=[["fire","\u{1F52B}","foot","fire"],["aim","\u25CE","foot","aim"],["jump","\u2912","foot","Space"],["wpn","\u21C4","foot","wheel"],["reload","R","foot","KeyR"],["enter","SUBIR","foot","KeyF"],["exit","BAJAR","car plane boat","KeyF"],["hbrake","FRENO","car boat","Space"],["horn","\u{1F4EF}","car","KeyH"],["nitro","NITRO","car","ShiftLeft"],["rob","ROBAR","foot","KeyG"],["thrUp","MOTOR +","plane","KeyW"],["thrDn","MOTOR \u2212","plane","KeyS"],["pbrake","FRENOS","plane","Space"],["map","MAPA","all","KeyM"],["pause","II","all","pause"]];function op(){b.touch=!0,document.body.classList.add("touch"),Sl=document.getElementById("touch"),Dr=document.getElementById("stick"),rp=document.getElementById("knob");let i=document.getElementById("tbtns");for(let[e,t,n,s]of sE){let r=document.createElement("div");r.className="tbtn",r.id="tb_"+e,r.textContent=t,r.dataset.modes=n,i.appendChild(r);let o=l=>{if(l.preventDefault(),l.stopPropagation(),r.classList.add("on"),s==="fire")tt.left=!0,Tr("Mouse0",!0);else if(s==="aim")tt.right=!tt.right,r.classList.toggle("lock",tt.right);else if(s==="pause")b.pauseGame&&b.pauseGame();else if(s==="wheel"){let c=l.changedTouches[0];vn={id:c.identifier,x:c.clientX,y:c.clientY,t0:l.timeStamp,moved:!1},clearTimeout(bl),bl=setTimeout(()=>{vn&&b.wheel&&(b.wheel.tx=b.wheel.ty=0,b.wheel.touchHold=!0)},220)}else Tr(s,!0)},a=l=>{if(l.preventDefault(),l.stopPropagation(),r.classList.remove("on"),s==="fire")tt.left=!1,Tr("Mouse0",!1);else if(s==="wheel"){clearTimeout(bl);let c=vn&&!vn.moved&&l.timeStamp-vn.t0<350;b.wheel&&b.wheel.touchHold&&(c&&(b.wheel.tx=b.wheel.ty=0),b.wheel.touchHold=!1),c&&(Tr("KeyE",!0),setTimeout(()=>Tr("KeyE",!1),50)),vn=null}else s!=="aim"&&s!=="pause"&&Tr(s,!1)};s==="wheel"&&r.addEventListener("touchmove",l=>{if(l.preventDefault(),l.stopPropagation(),!!vn)for(let c of l.changedTouches)c.identifier===vn.id&&b.wheel&&(b.wheel.tx=(c.clientX-vn.x)*1.6,b.wheel.ty=(c.clientY-vn.y)*1.6,Math.hypot(b.wheel.tx,b.wheel.ty)>30&&(vn.moved=!0),!b.wheel.touchHold&&Math.hypot(b.wheel.tx,b.wheel.ty)>30&&(clearTimeout(bl),b.wheel.touchHold=!0))},{passive:!1}),r.addEventListener("touchstart",o,{passive:!1}),r.addEventListener("touchend",a,{passive:!1}),r.addEventListener("touchcancel",a,{passive:!1})}Sl.addEventListener("touchstart",rE,{passive:!1}),Sl.addEventListener("touchmove",oE,{passive:!1}),Sl.addEventListener("touchend",xx,{passive:!1}),Sl.addEventListener("touchcancel",xx,{passive:!1})}function rE(i){i.preventDefault();for(let e of i.changedTouches)e.clientX<innerWidth*.42&&Fo===null?(Fo=e.identifier,np=e.clientX,sp=e.clientY,Dr.style.left=np+"px",Dr.style.top=sp+"px",Dr.classList.add("on"),document.getElementById("stickHint").classList.add("off"),rp.style.transform="translate(-50%,-50%)"):El.set(e.identifier,{x:e.clientX,y:e.clientY})}function oE(i){i.preventDefault();for(let e of i.changedTouches)if(e.identifier===Fo){let n=e.clientX-np,s=e.clientY-sp,r=Math.hypot(n,s);r>55&&(n*=55/r,s*=55/r),ci.x=n/55,ci.y=s/55,Math.abs(ci.x)<.12&&(ci.x=0),Math.abs(ci.y)<.12&&(ci.y=0),rp.style.transform=`translate(calc(-50% + ${n}px), calc(-50% + ${s}px))`}else if(El.has(e.identifier)){let t=El.get(e.identifier);tt.dx+=(e.clientX-t.x)*mx,tt.dy+=(e.clientY-t.y)*mx,t.x=e.clientX,t.y=e.clientY}}function xx(i){for(let e of i.changedTouches)e.identifier===Fo&&(Fo=null,ci.x=ci.y=0,Dr.classList.remove("on")),El.delete(e.identifier)}function vu(){Fo=null,El.clear(),Do(),vn=null,clearTimeout(bl),b.wheel&&(b.wheel.touchHold=!1),Dr&&Dr.classList.remove("on"),document.querySelectorAll(".tbtn.on, .tbtn.lock").forEach(i=>i.classList.remove("on","lock"))}function _x(){if(!b.touch)return;let i=b.player&&b.player.vehicle,e=i?i.isPlane?"plane":i.isBoat?"boat":"car":"foot";if(e!==gx&&(gx=e,e!=="foot"&&(tt.right=!1,tt.left=!1),document.querySelectorAll(".tbtn").forEach(t=>{let n=t.dataset.modes;t.style.display=n==="all"||n.split(" ").includes(e)?"":"none",t.classList.remove("lock")})),e==="foot"){let t=!b.player.dead&&b.player.nearestVehicle();document.getElementById("tb_enter").style.display=t?"":"none",document.getElementById("tb_rob").style.display=b.nearRob?"":"none"}}var ts={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},aE=new dr(-1,1,1,-1,0,1),ap=class extends Et{constructor(){super(),this.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ge([0,2,0,0,2,0],2))}},lE=new ap,is=class{constructor(e){this._mesh=new se(lE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,aE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var zo=class extends Hi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=wi.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new is(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Tl=class extends Hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},_u=class extends Hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var yu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new oe);this._width=n.width,this._height=n.height,t=new Vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zo(ts),this.copyPass.material.blending=yi,this.timer=new pr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Tl!==void 0&&(o instanceof Tl?n=!0:o instanceof _u&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Mu=class extends Hi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ze}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var yx={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Oo=class i extends Hi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Vt(r,o,{type:Kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new Vt(r,o,{type:Kt,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new Vt(r,o,{type:Kt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=yx;this.highPassUniforms=wi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ut({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new oe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=wi.clone(ts.uniforms),this.blendMaterial=new Ut({uniforms:this.copyUniforms,vertexShader:ts.vertexShader,fragmentShader:ts.fragmentShader,premultipliedAlpha:!0,blending:Wi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new _i,this._fsQuad=new is(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new oe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ut({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Oo.BlurDirectionX=new oe(1,0);Oo.BlurDirectionY=new oe(0,1);var wl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Su=class extends Hi{constructor(){super(),this.isOutputPass=!0,this.uniforms=wi.clone(wl.uniforms),this.material=new ao({name:wl.name,uniforms:this.uniforms,vertexShader:wl.vertexShader,fragmentShader:wl.fragmentShader}),this._fsQuad=new is(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===Rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Na?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Oa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===za&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Al={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new oe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new je},cameraProjectionMatrixInverse:{value:new je},cameraWorldMatrix:{value:new je},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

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
		}`},Rl={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},bu={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Mx(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=cE(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new L(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new fs(s,e,e);return r.wrapS=Vi,r.wrapT=Vi,r.needsUpdate=!0,r}function cE(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var Cl={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:lp(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new oe},cameraProjectionMatrixInverse:{value:new je},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function lp(i,e,t){let n=hE(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function hE(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new L(Math.cos(r),Math.sin(r),o))}return n}var Eu=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,p=(l+c)*h,u=l-p,d=c-p,m=e-u,y=t-d,g,f;m>y?(g=1,f=0):(g=0,f=1);let v=m-g+h,S=y-f+h,x=m-1+2*h,M=y-1+2*h,E=l&255,_=c&255,T=this.perm[E+this.perm[_]]%12,C=this.perm[E+g+this.perm[_+f]]%12,R=this.perm[E+1+this.perm[_+1]]%12,I=.5-m*m-y*y;I<0?n=0:(I*=I,n=I*I*this._dot(this.grad3[T],m,y));let N=.5-v*v-S*S;N<0?s=0:(N*=N,s=N*N*this._dot(this.grad3[C],v,S));let B=.5-x*x-M*M;return B<0?r=0:(B*=B,r=B*B*this._dot(this.grad3[R],x,M)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),p=Math.floor(t+c),u=Math.floor(n+c),d=1/6,m=(h+p+u)*d,y=h-m,g=p-m,f=u-m,v=e-y,S=t-g,x=n-f,M,E,_,T,C,R;v>=S?S>=x?(M=1,E=0,_=0,T=1,C=1,R=0):v>=x?(M=1,E=0,_=0,T=1,C=0,R=1):(M=0,E=0,_=1,T=1,C=0,R=1):S<x?(M=0,E=0,_=1,T=0,C=1,R=1):v<x?(M=0,E=1,_=0,T=0,C=1,R=1):(M=0,E=1,_=0,T=1,C=1,R=0);let I=v-M+d,N=S-E+d,B=x-_+d,D=v-T+2*d,k=S-C+2*d,X=x-R+2*d,O=v-1+3*d,ee=S-1+3*d,H=x-1+3*d,Z=h&255,Q=p&255,Me=u&255,Le=this.perm[Z+this.perm[Q+this.perm[Me]]]%12,Y=this.perm[Z+M+this.perm[Q+E+this.perm[Me+_]]]%12,K=this.perm[Z+T+this.perm[Q+C+this.perm[Me+R]]]%12,ae=this.perm[Z+1+this.perm[Q+1+this.perm[Me+1]]]%12,ue=.6-v*v-S*S-x*x;ue<0?s=0:(ue*=ue,s=ue*ue*this._dot3(this.grad3[Le],v,S,x));let le=.6-I*I-N*N-B*B;le<0?r=0:(le*=le,r=le*le*this._dot3(this.grad3[Y],I,N,B));let we=.6-D*D-k*k-X*X;we<0?o=0:(we*=we,o=we*we*this._dot3(this.grad3[K],D,k,X));let nt=.6-O*O-ee*ee-H*H;return nt<0?a=0:(nt*=nt,a=nt*nt*this._dot3(this.grad3[ae],O,ee,H)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,p,u,d,m,y=(e+t+n+s)*l,g=Math.floor(e+y),f=Math.floor(t+y),v=Math.floor(n+y),S=Math.floor(s+y),x=(g+f+v+S)*c,M=g-x,E=f-x,_=v-x,T=S-x,C=e-M,R=t-E,I=n-_,N=s-T,B=C>R?32:0,D=C>I?16:0,k=R>I?8:0,X=C>N?4:0,O=R>N?2:0,ee=I>N?1:0,H=B+D+k+X+O+ee,Z=o[H][0]>=3?1:0,Q=o[H][1]>=3?1:0,Me=o[H][2]>=3?1:0,Le=o[H][3]>=3?1:0,Y=o[H][0]>=2?1:0,K=o[H][1]>=2?1:0,ae=o[H][2]>=2?1:0,ue=o[H][3]>=2?1:0,le=o[H][0]>=1?1:0,we=o[H][1]>=1?1:0,nt=o[H][2]>=1?1:0,Be=o[H][3]>=1?1:0,Je=C-Z+c,rt=R-Q+c,ne=I-Me+c,ge=N-Le+c,pe=C-Y+2*c,Pe=R-K+2*c,Se=I-ae+2*c,et=N-ue+2*c,Oe=C-le+3*c,ut=R-we+3*c,dt=I-nt+3*c,yt=N-Be+3*c,z=C-1+4*c,Ht=R-1+4*c,at=I-1+4*c,Ct=N-1+4*c,xe=g&255,Nt=f&255,He=v&255,qe=S&255,P=a[xe+a[Nt+a[He+a[qe]]]]%32,w=a[xe+Z+a[Nt+Q+a[He+Me+a[qe+Le]]]]%32,G=a[xe+Y+a[Nt+K+a[He+ae+a[qe+ue]]]]%32,ce=a[xe+le+a[Nt+we+a[He+nt+a[qe+Be]]]]%32,ie=a[xe+1+a[Nt+1+a[He+1+a[qe+1]]]]%32,fe=.6-C*C-R*R-I*I-N*N;fe<0?h=0:(fe*=fe,h=fe*fe*this._dot4(r[P],C,R,I,N));let ve=.6-Je*Je-rt*rt-ne*ne-ge*ge;ve<0?p=0:(ve*=ve,p=ve*ve*this._dot4(r[w],Je,rt,ne,ge));let $=.6-pe*pe-Pe*Pe-Se*Se-et*et;$<0?u=0:($*=$,u=$*$*this._dot4(r[G],pe,Pe,Se,et));let j=.6-Oe*Oe-ut*ut-dt*dt-yt*yt;j<0?d=0:(j*=j,d=j*j*this._dot4(r[ce],Oe,ut,dt,yt));let de=.6-z*z-Ht*Ht-at*at-Ct*Ct;return de<0?m=0:(de*=de,m=de*de*this._dot4(r[ie],z,Ht,at,Ct)),27*(h+p+u+d+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var Pl=class i extends Hi{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Mx(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Vt(this.width,this.height,{type:Kt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ut({defines:Object.assign({},Al.defines),uniforms:wi.clone(Al.uniforms),vertexShader:Al.vertexShader,fragmentShader:Al.fragmentShader,blending:yi,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ea,this.normalMaterial.blending=yi,this.pdMaterial=new Ut({defines:Object.assign({},Cl.defines),uniforms:wi.clone(Cl.uniforms),vertexShader:Cl.vertexShader,fragmentShader:Cl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ut({defines:Object.assign({},Rl.defines),uniforms:wi.clone(Rl.uniforms),vertexShader:Rl.vertexShader,fragmentShader:Rl.fragmentShader,blending:yi}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ut({uniforms:wi.clone(ts.uniforms),vertexShader:ts.vertexShader,fragmentShader:ts.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Da,blendDst:gr,blendEquation:un,blendSrcAlpha:La,blendDstAlpha:gr,blendEquationAlpha:un}),this.blendMaterial=new Ut({uniforms:wi.clone(bu.uniforms),vertexShader:bu.vertexShader,fragmentShader:bu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Yc,blendSrc:Da,blendDst:gr,blendEquation:un,blendSrcAlpha:La,blendDstAlpha:gr,blendEquationAlpha:un}),this._fsQuad=new is(null),this._originalClearColor=new ze,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Tn;s.format=Cn,s.type=ms,this.normalRenderTarget=new Vt(this.width,this.height,{minFilter:ti,magFilter:ti,type:Kt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=lp(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=yi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=yi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=yi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=yi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=yi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Eu,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new fs(s,e,e,tn,Li);return r.wrapS=Vi,r.wrapT=Vi,r.needsUpdate=!0,r}};Pl.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var uE={uniforms:{tDiffuse:{value:null},sat:{value:1.12},contrast:{value:1.06},vig:{value:.32}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float sat, contrast, vig; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      vec3 col = mix(vec3(l), c.rgb, sat);
      col = (col - 0.5) * contrast + 0.5;
      vec2 d = vUv - 0.5; col *= 1.0 - vig * dot(d, d) * 1.6;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a);
    }`},Js=document.getElementById("game"),hi=i=>document.getElementById(i),cp="puntaCanaCalleYPlaya_v1";function fE(){try{return JSON.parse(localStorage.getItem(cp)||"null")}catch{return null}}b.save=()=>{let i=b.player;try{localStorage.setItem(cp,JSON.stringify({money:b.money,progress:b.progress,owned:i.owned,ammo:i.ammo,clip:i.clip,hour:b.hour}))}catch{}};var Gi,Ex,Dl,ns=null,Au=null,Nr=null,Tu=vx();function dE(){let i=null;try{i=localStorage.getItem("pcQuality")}catch{}i||(i=Tu?"media":"alta"),b.quality=i,Gi=new Fh({canvas:Js,antialias:i!=="baja",powerPreference:"high-performance"});let e={ultra:2,alta:1.75,media:Tu?1.5:1.25,baja:Tu?1:.85}[i]||1.5;Gi.setPixelRatio(Math.min(window.devicePixelRatio,e)),Gi.setSize(innerWidth,innerHeight),Gi.shadowMap.enabled=i!=="baja",Gi.shadowMap.type=mr,Gi.toneMapping=xr,Gi.outputColorSpace=ui,b.renderer=Gi,b.scene=new or,b.camera=new Ei(62,innerWidth/innerHeight,.3,4e3),addEventListener("resize",mE)}function pE(){if(b.quality!=="ultra"&&b.quality!=="alta")return;let i=new Vt(innerWidth*Gi.getPixelRatio(),innerHeight*Gi.getPixelRatio(),{type:Kt,samples:4});if(ns=new yu(Gi,i),ns.addPass(new Mu(b.scene,b.camera)),b.quality==="ultra"){let t=new Pl(b.scene,b.camera,innerWidth,innerHeight);t.updateGtaoMaterial({radius:1.2,distanceExponent:1,thickness:1,scale:1,samples:12}),t.blendIntensity=.85,ns.addPass(t)}let e=b.quality==="ultra"?.5:.35;Au=new Oo(new oe(innerWidth*e,innerHeight*e),.4,.5,2.2),ns.addPass(Au),ns.addPass(new Su),ns.addPass(new zo(uE))}function mE(){Gi.setSize(innerWidth,innerHeight),ns&&ns.setSize(innerWidth,innerHeight),b.camera.aspect=innerWidth/innerHeight,b.camera.updateProjectionMatrix()}function gE(){b.quality!=="baja"&&(Nr=new Ra(16773590,0,70,.55,.45,1.2),b.scene.add(Nr,Nr.target))}function xE(){if(!Nr)return;let i=b.player.vehicle,e=i&&!i.dead&&!i.isPlane&&b.night>.35;if(Nr.intensity=e?260*Math.min(1,(b.night-.35)*3):0,!e)return;let t=Math.sin(i.heading),n=Math.cos(i.heading),s=i.spec.L/2;Nr.position.set(i.pos.x+t*s,i.pos.y+.9,i.pos.z+n*s),Nr.target.position.set(i.pos.x+t*(s+25),i.pos.y-1,i.pos.z+n*(s+25))}function hp(){if(!(tt.free||b.touch))try{let i=Js.requestPointerLock&&Js.requestPointerLock();i&&i.catch&&i.catch(()=>{tt.free=!0}),Js.requestPointerLock||(tt.free=!0)}catch{tt.free=!0}}function vE(){b.uiOpen=!0,Do(),vu(),document.exitPointerLock&&document.exitPointerLock(),Tx(),hi("shop").classList.remove("hidden")}function Sx(){hi("shop").classList.add("hidden"),b.uiOpen=!1,hp()}function Tx(){let i=b.player,e=hi("shopList");e.innerHTML="";let t=(n,s,r,o,a)=>{let l=document.createElement("div");l.className="shopRow",l.innerHTML=`<div><b>${n}</b><small>${s}</small></div>`;let c=document.createElement("button");c.textContent=r?jt(r):"Gratis",c.disabled=!o||b.money<r,c.onclick=()=>{b.money>=r&&(b.money-=r,a(),Ze("cash"),Tx())},l.appendChild(c),e.appendChild(l)};Ai.forEach((n,s)=>{n.melee||(i.owned[s]?t(`Munici\xF3n: ${n.name}`,`+${n.ammoPack} balas (tienes ${i.clip[s]+i.ammo[s]})`,n.ammoPrice,!0,()=>i.give(s,n.ammoPack)):t(n.name,`Da\xF1o ${n.dmg}${n.pellets?"\xD7"+n.pellets:""} \xB7 cargador ${n.clip}`,n.price,!0,()=>i.give(s,n.ammoPack)))}),t("Chaleco antibalas",`Blindaje 100 (tienes ${Math.round(i.armor)})`,1500,i.armor<100,()=>{i.armor=100}),t("Botiqu\xEDn",`Salud al 100% (tienes ${Math.round(i.hp)})`,500,i.hp<100,()=>{i.hp=100}),hi("shopMoney").textContent=jt(b.money)}b.openShop=vE;var Ll=[],_E=new De(.4,.15,.25),yE=new Ie({color:3050327,emissive:1924153,emissiveIntensity:.5});b.dropCash=(i,e)=>{let t=new se(_E,yE);t.position.set(i.x,Xt(i.x,i.z)+.3,i.z),b.scene.add(t),Ll.push({m:t,amount:Math.round(e),t:0})};function ME(i){let e=b.player;for(let t=Ll.length-1;t>=0;t--){let n=Ll[t];n.t+=i,n.m.rotation.y+=i*3,n.m.position.y=Xt(n.m.position.x,n.m.position.z)+.35+Math.sin(n.t*4)*.1;let s=e.getPos();!e.dead&&Math.hypot(s.x-n.m.position.x,s.z-n.m.position.z)<1.6?(b.money+=n.amount,Ze("cash",.6),re.hint(`+${jt(n.amount)}`),wu=1.2,b.scene.remove(n.m),Ll.splice(t,1)):n.t>60&&(b.scene.remove(n.m),Ll.splice(t,1))}}var Il=0,wu=0;function SE(i){let e=b.player;if((e.dead||b.busted)&&Il<=0){Il=4.5;let t=b.busted&&!e.dead;e.lastFate=t?"busted":"dead",e.vehicle&&t&&e.exitVehicle(),e.dead&&(e.vehicle&&e.exitVehicle(),e.root.rotation.x=-Math.PI/2,e.root.position.y=e.pos.y+.2),re.big(t?"ARRESTADO":"ELIMINADO",t?"#5aa9ff":"#ff3030",4.5),Ze("fail"),b.mission&&Qd(t?"Te arrestaron":"Te mataron"),br(!1,0),document.body.classList.add("dying")}if(Il>0&&(Il-=i,Il<=0)){let t=e.lastFate==="busted",n=Math.min(Math.floor(b.money*.1),5e3);b.money-=n,e.respawn(t?ot.police:ot.hospital),t&&(e.ammo=e.ammo.map(s=>Math.floor(s/2))),Ni(0),b.busted=!1,document.body.classList.remove("dying"),re.big(t?"Comisar\xEDa":"Hospital","#fff",2.5,n?`-${jt(n)} ${t?"de fianza":"de cuenta m\xE9dica"}`:"")}}function wx(){requestAnimationFrame(wx),Dl.update();let i=Math.min(Dl.getDelta(),.05),e=Gg(i);b.started&&!b.paused&&!b.uiOpen?Ax(i*e):b.started&&b.player.updateCamera(0);let t=b.player.vehicle?b.player.vehicle.pos:b.player.pos;Ex.update(b.hour,t,b.time),b.pointScale.value=Gi.domElement.height/(2*Math.tan(mo.degToRad(b.camera.fov)/2)),b.started&&xE(),ns?(Au.threshold=2.2-b.night*.7,Au.strength=.3+b.night*.2,ns.render()):Gi.render(b.scene,b.camera),Od()}function Ax(i){b.time+=i,b.hour=(b.hour+i*(24/900))%24;let e=b.player;if(Si("KeyM")&&re.toggleMap(),Si("KeyN")){let r=xg();re.hint(r?"Sonido apagado":"Sonido encendido"),wu=1.5}if(Si("KeyT")&&(b.hour=(b.hour+3)%24),e.update(i),nx(i),Yg(i),wg(i),lx(i),ME(i),SE(i),e.updateCamera(i),_x(),wu-=i,wu<=0){let r="";if(!e.vehicle&&!e.dead){let o=e.nearestVehicle();o&&(r=b.touch?`Toca SUBIR \xB7 ${o.spec.name}`:`F \xB7 Subir al ${o.spec.name}`)}else e.vehicle&&e.vehicle.isPlane&&e.vehicle.onGround&&e.vehicle.airSpeed<2&&(r=b.touch?"Mant\xE9n MOTOR + \xB7 joystick arriba para despegar":"W acelera \xB7 \u2191 sube la nariz al despegar \xB7 F para bajar");re.hint(r)}fx(i),Pg(i),ng();let t=e.getPos();gg(it(1-Math.abs(t.x-495)/120,0,1));let n=e.vehicle;mg(n&&!n.isPlane&&!n.isBoat&&n.skid||0);let s=hi("nitroBar");n&&!n.isPlane&&!n.isBoat?(s.parentNode.style.display="block",s.style.width=Math.round((n.nitro??1)*100)+"%",s.style.background=n.boosting?"#ff9f1c":"#3fe0d0"):s.parentNode.style.display="none",b.boats&&b.boats.forEach((r,o)=>{r.position.y=-1.4+Math.sin(b.time*1.3+o)*.15,r.rotation.z=Math.sin(b.time+o)*.03}),re.update(i)}function bx(){if(dg(),document.body.classList.add("playing"),b.touch){vu();try{let i=document.documentElement,e=i.requestFullscreen&&i.requestFullscreen({navigationUI:"hide"});e&&e.then&&e.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}hi("menu").classList.add("hidden"),hi("hud").classList.remove("hidden"),b.started||(b.started=!0,re.big("PUNTA CANA","#ffd34d",4,"Calle y Playa"),b.progress===0&&re.say('Ve a la marca <b style="color:#ffd34d">amarilla</b> frente a la casa para empezar la historia. '+(b.touch?"Toca <b>MAPA</b> para ver el mapa.":"Pulsa <b>M</b> para ver el mapa."),7)),b.paused=!1,hi("pause").classList.add("hidden"),hp()}b.pauseGame=()=>{!b.started||b.uiOpen||(b.paused=!0,hi("pause").classList.remove("hidden"),Do(),vu())};document.addEventListener("pointerlockerror",()=>{tt.free=!0});document.addEventListener("pointerlockchange",()=>{let i=document.pointerLockElement===Js;!i&&b.started&&!b.uiOpen&&!b.paused&&(b.paused=!0,hi("pause").classList.remove("hidden"),Do()),i&&(b.paused=!1,hi("pause").classList.add("hidden"))});Js.addEventListener("click",()=>{b.started&&!b.uiOpen&&document.pointerLockElement!==Js&&hp()});function bE(){dE(),Ig(Js),Tu&&op(),addEventListener("touchstart",()=>{b.touch||op()},{once:!0,passive:!0}),ig(),Ex=sg(Gi),pE(),gE(),Sg(),re.init();let i=fE();b.player=new xu,i&&(b.money=i.money||0,b.progress=i.progress||0,i.owned&&(b.player.owned=i.owned),i.ammo&&(b.player.ammo=i.ammo),i.clip&&(b.player.clip=i.clip),typeof i.hour=="number"&&(b.hour=i.hour),hi("continueInfo").textContent=`Partida guardada: ${jt(b.money)} \xB7 Misi\xF3n ${Math.min(b.progress+1,ep)} de ${ep}`),b.player.camYaw=b.player.heading,tx(),ax(),cx(),kg(),ox(e=>re.big(e,"#ffd34d",2.5),e=>fl({x:e.x,y:e.y,z:e.z},1.5)),Dl=new pr,Dl.connect&&Dl.connect(document),b.player.updateCamera(.016),wx(),hi("loading").classList.add("hidden"),hi("playBtn").disabled=!1,hi("playBtn").onclick=bx,hi("resumeBtn").onclick=bx,hi("shopClose").onclick=Sx,hi("newBtn").onclick=()=>{let e=hi("newBtn");if(e.dataset.sure){try{localStorage.removeItem(cp)}catch{}location.reload()}else e.dataset.sure="1",e.textContent="\xBFSeguro? Click otra vez",setTimeout(()=>{delete e.dataset.sure,e.textContent="Nueva partida"},3e3)},document.querySelectorAll("[data-q]").forEach(e=>{e.dataset.q===b.quality&&e.classList.add("sel"),e.onclick=()=>{try{localStorage.setItem("pcQuality",e.dataset.q)}catch{}location.reload()}}),addEventListener("keydown",e=>{e.code==="Escape"&&b.uiOpen&&Sx()}),window.__G=b,window.__step=(e,t)=>{for(let n=0;n<t;n++)Ax(e),Od()}}try{bE()}catch(i){console.error(i),hi("loading").innerHTML="No se pudo iniciar el juego: "+(i&&i.message?i.message:i)+"<br><small>Tu navegador necesita WebGL. Prueba con Chrome, Edge o Firefox actualizados.</small>"}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
