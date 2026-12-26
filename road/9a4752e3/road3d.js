/* three.js, meshoptimizer and fflate, MIT. Licences in licences.txt */
var xl=0,xs=1,vl=2;var Vn=1,bl=2,Tn=3,Ri=0,mt=1,Ct=2,qi=0,Xi=1,An=2,vs=3,bs=4,_l=5;var un=100,Ml=101,Sl=102,yl=103,El=104,Tl=200,Al=201,wl=202,Rl=203,Ka=204,Ya=205,Cl=206,Pl=207,Ll=208,Dl=209,Fl=210,Ul=211,Il=212,Nl=213,Ol=214,Hr=0,Vr=1,Wr=2,dn=3,qr=4,Xr=5,Kr=6,Yr=7,ja=0,Bl=1,Gl=2,pi=0,Ja=1,Za=2,Qa=3,$a=4,eo=5,to=6,io=7;var _s=300,ti=301,mi=302,Wn=303,qn=304,jr=1e3,si=1001,Jr=1002,lt=1003,no=1004;var Ms=1005;var Pt=1006,zl=1007;var gi=1008;var Nt=1009,ro=1010,ao=1011,en=1012,Xn=1013,zt=1014,Ft=1015,kt=1016,Kn=1017,Yn=1018,Ui=1020,oo=35902,so=35899,lo=1021,co=1022,jt=1023,ii=1026,li=1027,jn=1028,Jn=1029,xi=1030,Zn=1031;var Qn=1033,$n=33776,er=33777,tr=33778,ir=33779,Zr=35840,Qr=35841,$r=35842,ea=35843,ta=36196,ia=37492,na=37496,ra=37488,aa=37489,wn=37490,oa=37491,sa=37808,la=37809,ca=37810,fa=37811,ua=37812,da=37813,ha=37814,pa=37815,ma=37816,ga=37817,xa=37818,va=37819,ba=37820,_a=37821,Ma=36492,Sa=36494,ya=36495,Ea=36283,Ta=36284,Rn=36285,Aa=36286;var kl=3200;var Ss=0,Hl=1,ci="",ni="srgb",Cn="srgb-linear",Pn="linear",it="srgb";var fo=7680;var Vl=519,Wl=512,ql=513,Xl=514,uo=515,Kl=516,Yl=517,ho=518,po=519,jl=35044;var ys="300 es",qt=2e3,Ln=2001;function Zl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Ph={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ph.Float16Array=Float16Array);function rr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ql(){let n=rr("canvas");return n.style.display="block",n}var Jl={},nr=null;function Es(...n){let e="THREE."+n.shift();nr?nr("log",e,...n):console.log(e,...n)}function $l(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ce(...n){n=$l(n);let e="THREE."+n.shift();if(nr)nr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=$l(n);let e="THREE."+n.shift();if(nr)nr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function fi(...n){let e=n.join(" ");e in Jl||(Jl[e]=!0,Ce(...n))}function ec(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var tc={[Hr]:Hr,[Wr]:Kr,[qr]:qr,[dn]:Xr,[Vr]:Vr,[Kr]:Wr,[Yr]:Yr,[Xr]:dn};var Jt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,o=r.length;a<o;a++)r[a].call(this,e);e.target=null}}};var Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ic=1234567,ar=Math.PI/180,Dn=180/Math.PI;function Ii(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Ve(n,e,t){return Math.max(e,Math.min(t,n))}function mo(n,e){return(n%e+e)%e}function Lh(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Dh(n,e,t){return n!==e?(t-n)/(e-n):0}function or(n,e,t){return(1-t)*n+t*e}function Fh(n,e,t,i){return or(n,e,1-Math.exp(-t*i))}function Uh(n,e=1){return e-Math.abs(mo(n,e*2)-e)}function Ih(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Nh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Oh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Bh(n,e){return n+Math.random()*(e-n)}function Gh(n){return n*(.5-Math.random())}function zh(n){n!==void 0&&(ic=n);let e=ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kh(n){return n*ar}function Hh(n){return n*Dn}function Vh(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wh(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function sr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function qh(n,e,t,i,r){let a=Math.cos,o=Math.sin,c=a(t/2),s=o(t/2),f=a((e+i)/2),m=o((e+i)/2),h=a((e-i)/2),u=o((e-i)/2),x=a((i-e)/2),b=o((i-e)/2);switch(r){case"XYX":n.set(c*m,s*h,s*u,c*f);break;case"YZY":n.set(s*u,c*m,s*h,c*f);break;case"ZXZ":n.set(s*h,s*u,c*m,c*f);break;case"XZX":n.set(c*m,s*b,s*x,c*f);break;case"YXY":n.set(s*x,c*m,s*b,c*f);break;case"ZYZ":n.set(s*b,s*x,c*m,c*f);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function go(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ts(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=go(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function As(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=go(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ws={DEG2RAD:ar,RAD2DEG:Dn,generateUUID:Ii,clamp:Ve,euclideanModulo:mo,mapLinear:Lh,inverseLerp:Dh,lerp:or,damp:Fh,pingpong:Uh,smoothstep:Ih,smootherstep:Nh,randInt:Oh,randFloat:Bh,randFloatSpread:Gh,seededRandom:zh,degToRad:kh,radToDeg:Hh,isPowerOfTwo:Vh,ceilPowerOfTwo:Wh,floorPowerOfTwo:sr,setQuaternionFromProperEuler:qh,normalize:As,denormalize:Ts};var Rs=class Rs{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*i-o*r+e.x,this.y=a*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rs.prototype.isVector2=!0;var Ne=Rs;var ri=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,o,c){let s=i[r+0],f=i[r+1],m=i[r+2],h=i[r+3],u=a[o+0],x=a[o+1],b=a[o+2],C=a[o+3];if(h!==C||s!==u||f!==x||m!==b){let g=s*u+f*x+m*b+h*C;g<0&&(u=-u,x=-x,b=-b,C=-C,g=-g);let d=1-c;if(g<.9995){let E=Math.acos(g),R=Math.sin(E);d=Math.sin(d*E)/R,c=Math.sin(c*E)/R,s=s*d+u*c,f=f*d+x*c,m=m*d+b*c,h=h*d+C*c}else{s=s*d+u*c,f=f*d+x*c,m=m*d+b*c,h=h*d+C*c;let E=1/Math.sqrt(s*s+f*f+m*m+h*h);s*=E,f*=E,m*=E,h*=E}}e[t]=s,e[t+1]=f,e[t+2]=m,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,o){let c=i[r],s=i[r+1],f=i[r+2],m=i[r+3],h=a[o],u=a[o+1],x=a[o+2],b=a[o+3];return e[t]=c*b+m*h+s*x-f*u,e[t+1]=s*b+m*u+f*h-c*x,e[t+2]=f*b+m*x+c*u-s*h,e[t+3]=m*b-c*h-s*u-f*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,o=e._order,c=Math.cos,s=Math.sin,f=c(i/2),m=c(r/2),h=c(a/2),u=s(i/2),x=s(r/2),b=s(a/2);switch(o){case"XYZ":this._x=u*m*h+f*x*b,this._y=f*x*h-u*m*b,this._z=f*m*b+u*x*h,this._w=f*m*h-u*x*b;break;case"YXZ":this._x=u*m*h+f*x*b,this._y=f*x*h-u*m*b,this._z=f*m*b-u*x*h,this._w=f*m*h+u*x*b;break;case"ZXY":this._x=u*m*h-f*x*b,this._y=f*x*h+u*m*b,this._z=f*m*b+u*x*h,this._w=f*m*h-u*x*b;break;case"ZYX":this._x=u*m*h-f*x*b,this._y=f*x*h+u*m*b,this._z=f*m*b-u*x*h,this._w=f*m*h+u*x*b;break;case"YZX":this._x=u*m*h+f*x*b,this._y=f*x*h+u*m*b,this._z=f*m*b-u*x*h,this._w=f*m*h-u*x*b;break;case"XZY":this._x=u*m*h-f*x*b,this._y=f*x*h-u*m*b,this._z=f*m*b+u*x*h,this._w=f*m*h+u*x*b;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],o=t[1],c=t[5],s=t[9],f=t[2],m=t[6],h=t[10],u=i+c+h;if(u>0){let x=.5/Math.sqrt(u+1);this._w=.25/x,this._x=(m-s)*x,this._y=(a-f)*x,this._z=(o-r)*x}else if(i>c&&i>h){let x=2*Math.sqrt(1+i-c-h);this._w=(m-s)/x,this._x=.25*x,this._y=(r+o)/x,this._z=(a+f)/x}else if(c>h){let x=2*Math.sqrt(1+c-i-h);this._w=(a-f)/x,this._x=(r+o)/x,this._y=.25*x,this._z=(s+m)/x}else{let x=2*Math.sqrt(1+h-i-c);this._w=(o-r)/x,this._x=(a+f)/x,this._y=(s+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,o=e._w,c=t._x,s=t._y,f=t._z,m=t._w;return this._x=i*m+o*c+r*f-a*s,this._y=r*m+o*s+a*c-i*f,this._z=a*m+o*f+i*s-r*c,this._w=o*m-i*c-r*s-a*f,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,o=e._w,c=this.dot(e);c<0&&(i=-i,r=-r,a=-a,o=-o,c=-c);let s=1-t;if(c<.9995){let f=Math.acos(c),m=Math.sin(f);s=Math.sin(s*f)/m,t=Math.sin(t*f)/m,this._x=this._x*s+i*t,this._y=this._y*s+r*t,this._z=this._z*s+a*t,this._w=this._w*s+o*t,this._onChangeCallback()}else this._x=this._x*s+i*t,this._y=this._y*s+r*t,this._z=this._z*s+a*t,this._w=this._w*s+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var Ps=class Ps{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,o=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*o,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*o,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,o=e.y,c=e.z,s=e.w,f=2*(o*r-c*i),m=2*(c*t-a*r),h=2*(a*i-o*t);return this.x=t+s*f+o*h-c*m,this.y=i+s*m+c*f-a*h,this.z=r+s*h+a*m-o*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,o=t.x,c=t.y,s=t.z;return this.x=r*s-a*c,this.y=a*o-i*s,this.z=i*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cs.copy(this).projectOnVector(e),this.sub(Cs)}reflect(e){return this.sub(Cs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ps.prototype.isVector3=!0;var k=Ps,Cs=new k,nc=new ri;var Ds=class Ds{constructor(e,t,i,r,a,o,c,s,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,o,c,s,f)}set(e,t,i,r,a,o,c,s,f){let m=this.elements;return m[0]=e,m[1]=r,m[2]=c,m[3]=t,m[4]=a,m[5]=s,m[6]=i,m[7]=o,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,o=i[0],c=i[3],s=i[6],f=i[1],m=i[4],h=i[7],u=i[2],x=i[5],b=i[8],C=r[0],g=r[3],d=r[6],E=r[1],R=r[4],w=r[7],y=r[2],A=r[5],p=r[8];return a[0]=o*C+c*E+s*y,a[3]=o*g+c*R+s*A,a[6]=o*d+c*w+s*p,a[1]=f*C+m*E+h*y,a[4]=f*g+m*R+h*A,a[7]=f*d+m*w+h*p,a[2]=u*C+x*E+b*y,a[5]=u*g+x*R+b*A,a[8]=u*d+x*w+b*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],o=e[4],c=e[5],s=e[6],f=e[7],m=e[8];return t*o*m-t*c*f-i*a*m+i*c*s+r*a*f-r*o*s}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],o=e[4],c=e[5],s=e[6],f=e[7],m=e[8],h=m*o-c*f,u=c*s-m*a,x=f*a-o*s,b=t*h+i*u+r*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=h*C,e[1]=(r*f-m*i)*C,e[2]=(c*i-r*o)*C,e[3]=u*C,e[4]=(m*t-r*s)*C,e[5]=(r*a-c*t)*C,e[6]=x*C,e[7]=(i*s-f*t)*C,e[8]=(o*t-i*a)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,o,c){let s=Math.cos(a),f=Math.sin(a);return this.set(i*s,i*f,-i*(s*o+f*c)+o+e,-r*f,r*s,-r*(-f*o+s*c)+c+t,0,0,1),this}scale(e,t){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ls.makeScale(e,t)),this}rotate(e){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ls.makeRotation(-e)),this}translate(e,t){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ls.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ds.prototype.isMatrix3=!0;var Fe=Ds,Ls=new Fe;var rc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xh(){let n={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(r,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===it&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(r.r=Fn(r.r),r.g=Fn(r.g),r.b=Fn(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ci?Pn:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cn]:{primaries:e,whitePoint:i,transfer:Pn,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:it,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}var ke=Xh();function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lr,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lr===void 0&&(lr=rr("canvas")),lr.width=e.width,lr.height=e.height;let r=lr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=lr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let o=0;o<a.length;o++)a[o]=Ni(a[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var Kh=0,hn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?a.push(Fs(r[o].image)):a.push(Fs(r[o]))}else a=Fs(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Fs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var Yh=0,Us=new k,xt=class n extends Jt{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=si,r=si,a=Pt,o=gi,c=jt,s=Nt,f=n.DEFAULT_ANISOTROPY,m=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Ii(),this.name="",this.source=new hn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=s,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Us).x}get height(){return this.source.getSize(Us).y}get depth(){return this.source.getSize(Us).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_s)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jr:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jr:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=_s;xt.DEFAULT_ANISOTROPY=1;var Is=class Is{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*a,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*a,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*a,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ve(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,s=e.elements,f=s[0],m=s[4],h=s[8],u=s[1],x=s[5],b=s[9],C=s[2],g=s[6],d=s[10];if(Math.abs(m-u)<.01&&Math.abs(h-C)<.01&&Math.abs(b-g)<.01){if(Math.abs(m+u)<.1&&Math.abs(h+C)<.1&&Math.abs(b+g)<.1&&Math.abs(f+x+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(f+1)/2,w=(x+1)/2,y=(d+1)/2,A=(m+u)/4,p=(h+C)/4,S=(b+g)/4;return R>w&&R>y?R<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(R),r=A/i,a=p/i):w>y?w<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(w),i=A/r,a=S/r):y<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(y),i=p/a,r=S/a),this.set(i,r,a,t),this}let E=Math.sqrt((g-b)*(g-b)+(h-C)*(h-C)+(u-m)*(u-m));return Math.abs(E)<.001&&(E=1),this.x=(g-b)/E,this.y=(h-C)/E,this.z=(u-m)/E,this.w=Math.acos((f+x+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Is.prototype.isVector4=!0;var et=Is;var vo=class extends Jt{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new xt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,o=this.textures.length;a<o;a++){let c=this.textures[a],s=c.images?c.images[0]:c.image;s.width=e,s.height=t,s.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=s.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new hn(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xt=class extends vo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var cr=class extends xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=lt,this.minFilter=lt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends xt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=lt,this.minFilter=lt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Mo=class Mo{constructor(e,t,i,r,a,o,c,s,f,m,h,u,x,b,C,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,o,c,s,f,m,h,u,x,b,C,g)}set(e,t,i,r,a,o,c,s,f,m,h,u,x,b,C,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=a,d[5]=o,d[9]=c,d[13]=s,d[2]=f,d[6]=m,d[10]=h,d[14]=u,d[3]=x,d[7]=b,d[11]=C,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),a=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,o=Math.cos(i),c=Math.sin(i),s=Math.cos(r),f=Math.sin(r),m=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let u=o*m,x=o*h,b=c*m,C=c*h;t[0]=s*m,t[4]=-s*h,t[8]=f,t[1]=x+b*f,t[5]=u-C*f,t[9]=-c*s,t[2]=C-u*f,t[6]=b+x*f,t[10]=o*s}else if(e.order==="YXZ"){let u=s*m,x=s*h,b=f*m,C=f*h;t[0]=u+C*c,t[4]=b*c-x,t[8]=o*f,t[1]=o*h,t[5]=o*m,t[9]=-c,t[2]=x*c-b,t[6]=C+u*c,t[10]=o*s}else if(e.order==="ZXY"){let u=s*m,x=s*h,b=f*m,C=f*h;t[0]=u-C*c,t[4]=-o*h,t[8]=b+x*c,t[1]=x+b*c,t[5]=o*m,t[9]=C-u*c,t[2]=-o*f,t[6]=c,t[10]=o*s}else if(e.order==="ZYX"){let u=o*m,x=o*h,b=c*m,C=c*h;t[0]=s*m,t[4]=b*f-x,t[8]=u*f+C,t[1]=s*h,t[5]=C*f+u,t[9]=x*f-b,t[2]=-f,t[6]=c*s,t[10]=o*s}else if(e.order==="YZX"){let u=o*s,x=o*f,b=c*s,C=c*f;t[0]=s*m,t[4]=C-u*h,t[8]=b*h+x,t[1]=h,t[5]=o*m,t[9]=-c*m,t[2]=-f*m,t[6]=x*h+b,t[10]=u-C*h}else if(e.order==="XZY"){let u=o*s,x=o*f,b=c*s,C=c*f;t[0]=s*m,t[4]=-h,t[8]=f*m,t[1]=u*h+C,t[5]=o*m,t[9]=x*h-b,t[2]=b*h-x,t[6]=c*m,t[10]=C*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jh,e,Jh)}lookAt(e,t,i){let r=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),pn.crossVectors(i,vi),pn.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),pn.crossVectors(i,vi)),pn.normalize(),_o.crossVectors(vi,pn),r[0]=pn.x,r[4]=_o.x,r[8]=vi.x,r[1]=pn.y,r[5]=_o.y,r[9]=vi.y,r[2]=pn.z,r[6]=_o.z,r[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,o=i[0],c=i[4],s=i[8],f=i[12],m=i[1],h=i[5],u=i[9],x=i[13],b=i[2],C=i[6],g=i[10],d=i[14],E=i[3],R=i[7],w=i[11],y=i[15],A=r[0],p=r[4],S=r[8],B=r[12],F=r[1],O=r[5],G=r[9],N=r[13],H=r[2],j=r[6],Z=r[10],W=r[14],re=r[3],X=r[7],ne=r[11],xe=r[15];return a[0]=o*A+c*F+s*H+f*re,a[4]=o*p+c*O+s*j+f*X,a[8]=o*S+c*G+s*Z+f*ne,a[12]=o*B+c*N+s*W+f*xe,a[1]=m*A+h*F+u*H+x*re,a[5]=m*p+h*O+u*j+x*X,a[9]=m*S+h*G+u*Z+x*ne,a[13]=m*B+h*N+u*W+x*xe,a[2]=b*A+C*F+g*H+d*re,a[6]=b*p+C*O+g*j+d*X,a[10]=b*S+C*G+g*Z+d*ne,a[14]=b*B+C*N+g*W+d*xe,a[3]=E*A+R*F+w*H+y*re,a[7]=E*p+R*O+w*j+y*X,a[11]=E*S+R*G+w*Z+y*ne,a[15]=E*B+R*N+w*W+y*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],o=e[1],c=e[5],s=e[9],f=e[13],m=e[2],h=e[6],u=e[10],x=e[14],b=e[3],C=e[7],g=e[11],d=e[15],E=s*x-f*u,R=c*x-f*h,w=c*u-s*h,y=o*x-f*m,A=o*u-s*m,p=o*h-c*m;return t*(C*E-g*R+d*w)-i*(b*E-g*y+d*A)+r*(b*R-C*y+d*p)-a*(b*w-C*A+g*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],s=e[2],f=e[6],m=e[10];return t*(o*m-c*f)-i*(a*m-c*s)+r*(a*f-o*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],o=e[4],c=e[5],s=e[6],f=e[7],m=e[8],h=e[9],u=e[10],x=e[11],b=e[12],C=e[13],g=e[14],d=e[15],E=t*c-i*o,R=t*s-r*o,w=t*f-a*o,y=i*s-r*c,A=i*f-a*c,p=r*f-a*s,S=m*C-h*b,B=m*g-u*b,F=m*d-x*b,O=h*g-u*C,G=h*d-x*C,N=u*d-x*g,H=E*N-R*G+w*O+y*F-A*B+p*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/H;return e[0]=(c*N-s*G+f*O)*j,e[1]=(r*G-i*N-a*O)*j,e[2]=(C*p-g*A+d*y)*j,e[3]=(u*A-h*p-x*y)*j,e[4]=(s*F-o*N-f*B)*j,e[5]=(t*N-r*F+a*B)*j,e[6]=(g*w-b*p-d*R)*j,e[7]=(m*p-u*w+x*R)*j,e[8]=(o*G-c*F+f*S)*j,e[9]=(i*F-t*G-a*S)*j,e[10]=(b*A-C*w+d*E)*j,e[11]=(h*w-m*A-x*E)*j,e[12]=(c*B-o*O-s*S)*j,e[13]=(t*O-i*B+r*S)*j,e[14]=(C*R-b*y-g*E)*j,e[15]=(m*y-h*R+u*E)*j,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,o=e.x,c=e.y,s=e.z,f=a*o,m=a*c;return this.set(f*o+i,f*c-r*s,f*s+r*c,0,f*c+r*s,m*c+i,m*s-r*o,0,f*s-r*c,m*s+r*o,a*s*s+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,o){return this.set(1,i,a,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,o=t._y,c=t._z,s=t._w,f=a+a,m=o+o,h=c+c,u=a*f,x=a*m,b=a*h,C=o*m,g=o*h,d=c*h,E=s*f,R=s*m,w=s*h,y=i.x,A=i.y,p=i.z;return r[0]=(1-(C+d))*y,r[1]=(x+w)*y,r[2]=(b-R)*y,r[3]=0,r[4]=(x-w)*A,r[5]=(1-(u+d))*A,r[6]=(g+E)*A,r[7]=0,r[8]=(b+R)*p,r[9]=(g-E)*p,r[10]=(1-(u+C))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let o=fr.set(r[0],r[1],r[2]).length(),c=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();a<0&&(o=-o),Oi.copy(this);let f=1/o,m=1/c,h=1/s;return Oi.elements[0]*=f,Oi.elements[1]*=f,Oi.elements[2]*=f,Oi.elements[4]*=m,Oi.elements[5]*=m,Oi.elements[6]*=m,Oi.elements[8]*=h,Oi.elements[9]*=h,Oi.elements[10]*=h,t.setFromRotationMatrix(Oi),i.x=o,i.y=c,i.z=s,this}makePerspective(e,t,i,r,a,o,c=qt,s=!1){let f=this.elements,m=2*a/(t-e),h=2*a/(i-r),u=(t+e)/(t-e),x=(i+r)/(i-r),b,C;if(s)b=a/(o-a),C=o*a/(o-a);else if(c===qt)b=-(o+a)/(o-a),C=-2*o*a/(o-a);else if(c===Ln)b=-o/(o-a),C=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=m,f[4]=0,f[8]=u,f[12]=0,f[1]=0,f[5]=h,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=b,f[14]=C,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,i,r,a,o,c=qt,s=!1){let f=this.elements,m=2/(t-e),h=2/(i-r),u=-(t+e)/(t-e),x=-(i+r)/(i-r),b,C;if(s)b=1/(o-a),C=o/(o-a);else if(c===qt)b=-2/(o-a),C=-(o+a)/(o-a);else if(c===Ln)b=-1/(o-a),C=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=m,f[4]=0,f[8]=0,f[12]=u,f[1]=0,f[5]=h,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=b,f[14]=C,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Mo.prototype.isMatrix4=!0;var Xe=Mo,fr=new k,Oi=new Xe,jh=new k(0,0,0),Jh=new k(1,1,1),pn=new k,_o=new k,vi=new k;var oc=new Xe,sc=new ri,bi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],o=r[4],c=r[8],s=r[1],f=r[5],m=r[9],h=r[2],u=r[6],x=r[10];switch(t){case"XYZ":this._y=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(s,f)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,x),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(s,a));break;case"ZYX":this._y=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,x),this._z=Math.atan2(s,a)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(Ve(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,f),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-m,x),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sc.setFromEuler(this),this.setFromQuaternion(sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var Zh=0,lc=new k,dr=new ri,tn=new Xe,So=new k,wa=new k,Qh=new k,$h=new ri,cc=new k(1,0,0),fc=new k(0,1,0),uc=new k(0,0,1),dc={type:"added"},ep={type:"removed"},hr={type:"childadded",child:null},Ns={type:"childremoved",child:null},Os=!0,Bs=!0,Kt=class n extends Jt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new bi,i=new ri,r=new k(1,1,1);function a(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Fe}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Os,this.matrixWorldAutoUpdate=Bs,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.multiply(dr),this}rotateOnWorldAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.premultiply(dr),this}rotateX(e){return this.rotateOnAxis(cc,e)}rotateY(e){return this.rotateOnAxis(fc,e)}rotateZ(e){return this.rotateOnAxis(uc,e)}translateOnAxis(e,t){return lc.copy(e).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cc,e)}translateY(e){return this.translateOnAxis(fc,e)}translateZ(e){return this.translateOnAxis(uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?So.copy(e):So.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(wa,So,this.up):tn.lookAt(So,wa,this.up),this.quaternion.setFromRotationMatrix(tn),r&&(tn.extractRotation(r.matrixWorld),dr.setFromRotationMatrix(tn),this.quaternion.premultiply(dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dc),hr.child=e,this.dispatchEvent(hr),hr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dc),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,Qh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,$h,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let o=0,c=a.length;o<c;o++)a[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(c,s){return c[s.uuid]===void 0&&(c[s.uuid]=s.toJSON(e)),s.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let s=c.shapes;if(Array.isArray(s))for(let f=0,m=s.length;f<m;f++){let h=s[f];a(e.shapes,h)}else a(e.shapes,s)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let s=0,f=this.material.length;s<f;s++)c.push(a(e.materials,this.material[s]));r.material=c}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let s=this.animations[c];r.animations.push(a(e.animations,s))}}if(t){let c=o(e.geometries),s=o(e.materials),f=o(e.textures),m=o(e.images),h=o(e.shapes),u=o(e.skeletons),x=o(e.animations),b=o(e.nodes);c.length>0&&(i.geometries=c),s.length>0&&(i.materials=s),f.length>0&&(i.textures=f),m.length>0&&(i.images=m),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),x.length>0&&(i.animations=x),b.length>0&&(i.nodes=b)}return i.object=r,i;function o(c){let s=[];for(let f in c){let m=c[f];delete m.metadata,s.push(m)}return s}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Os}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Os=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bs=e}};Kt.DEFAULT_UP=new k(0,1,0);var Ci=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var tp={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,o=null,c=this._targetRay,s=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){o=!0;for(let C of e.hand.values()){let g=t.getJointPose(C,i),d=this._getHandJoint(f,C);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let m=f.joints["index-finger-tip"],h=f.joints["thumb-tip"],u=m.position.distanceTo(h.position),x=.02,b=.005;f.inputState.pinching&&u>x+b?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&u<=x-b&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return c!==null&&(c.visible=r!==null),s!==null&&(s.visible=a!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ci;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Un={h:0,s:0,l:0};function Gs(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,ke.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ke.workingColorSpace){if(e=mo(e,1),t=Ve(t,0,1),i=Ve(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,o=2*i-a;this.r=Gs(o,a,e+1/3),this.g=Gs(o,a,e),this.b=Gs(o,a,e-1/3)}return ke.colorSpaceToWorking(this,r),this}setStyle(e,t=ni){function i(a){a!==void 0&&parseFloat(a)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){let i=hc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return ke.workingToColorSpace(Qt.copy(this),e),Math.round(Ve(Qt.r*255,0,255))*65536+Math.round(Ve(Qt.g*255,0,255))*256+Math.round(Ve(Qt.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.workingToColorSpace(Qt.copy(this),t);let i=Qt.r,r=Qt.g,a=Qt.b,o=Math.max(i,r,a),c=Math.min(i,r,a),s,f,m=(c+o)/2;if(c===o)s=0,f=0;else{let h=o-c;switch(f=m<=.5?h/(o+c):h/(2-o-c),o){case i:s=(r-a)/h+(r<a?6:0);break;case r:s=(a-i)/h+2;break;case a:s=(i-r)/h+4;break}s/=6}return e.h=s,e.s=f,e.l=m,e}getRGB(e,t=ke.workingColorSpace){return ke.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=ni){ke.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,r=Qt.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Un),Bi.s===0&&(Bi.h=Un.h),Un.s===0&&(Un.h=Bi.h);let i=or(Bi.h,Un.h,t),r=or(Bi.s,Un.s,t),a=or(Bi.l,Un.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new He;He.NAMES=hc;var Ra=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Gi=new k,nn=new k,zs=new k,rn=new k,mr=new k,gr=new k,pc=new k,ks=new k,Hs=new k,Vs=new k,Ws=new et,qs=new et,Xs=new et,Ca=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Gi.subVectors(e,t),r.cross(Gi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Gi.subVectors(r,t),nn.subVectors(i,t),zs.subVectors(e,t);let o=Gi.dot(Gi),c=Gi.dot(nn),s=Gi.dot(zs),f=nn.dot(nn),m=nn.dot(zs),h=o*f-c*c;if(h===0)return a.set(0,0,0),null;let u=1/h,x=(f*s-c*m)*u,b=(o*m-c*s)*u;return a.set(1-x-b,b,x)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(e,t,i,r,a,o,c,s){return this.getBarycoord(e,t,i,r,rn)===null?(s.x=0,s.y=0,"z"in s&&(s.z=0),"w"in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(a,rn.x),s.addScaledVector(o,rn.y),s.addScaledVector(c,rn.z),s)}static getInterpolatedAttribute(e,t,i,r,a,o){return Ws.setScalar(0),qs.setScalar(0),Xs.setScalar(0),Ws.fromBufferAttribute(e,t),qs.fromBufferAttribute(e,i),Xs.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ws,a.x),o.addScaledVector(qs,a.y),o.addScaledVector(Xs,a.z),o}static isFrontFacing(e,t,i,r){return Gi.subVectors(i,t),nn.subVectors(e,t),Gi.cross(nn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Gi.cross(nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,o,c;mr.subVectors(r,i),gr.subVectors(a,i),ks.subVectors(e,i);let s=mr.dot(ks),f=gr.dot(ks);if(s<=0&&f<=0)return t.copy(i);Hs.subVectors(e,r);let m=mr.dot(Hs),h=gr.dot(Hs);if(m>=0&&h<=m)return t.copy(r);let u=s*h-m*f;if(u<=0&&s>=0&&m<=0&&s-m>0)return o=s/(s-m),t.copy(i).addScaledVector(mr,o);Vs.subVectors(e,a);let x=mr.dot(Vs),b=gr.dot(Vs);if(b>=0&&x<=b)return t.copy(a);let C=x*f-s*b;if(C<=0&&f>=0&&b<=0)return c=f/(f-b),t.copy(i).addScaledVector(gr,c);let g=m*b-x*h;if(g<=0&&h-m>=0&&x-b>=0)return pc.subVectors(a,r),c=(h-m)/(h-m+(x-b)),t.copy(r).addScaledVector(pc,c);let d=1/(g+C+u);return o=C*d,c=u*d,t.copy(i).addScaledVector(mr,o).addScaledVector(gr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var Pi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=a.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(a,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let r=e.children;for(let a=0,o=r.length;a<o;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Pa),Eo.subVectors(this.max,Pa),xr.subVectors(e.a,Pa),vr.subVectors(e.b,Pa),br.subVectors(e.c,Pa),!Ks(ip,xr,vr,br,Eo)))return!1;mn.subVectors(vr,xr),gn.subVectors(br,vr),In.subVectors(xr,br);let t=[0,-mn.z,mn.y,0,-gn.z,gn.y,0,-In.z,In.y,mn.z,0,-mn.x,gn.z,0,-gn.x,In.z,0,-In.x,-mn.y,mn.x,0,-gn.y,gn.x,0,-In.y,In.x,0];return Ks(t,xr,vr,br,Eo)?(To.crossVectors(mn,gn),t=[To.x,To.y,To.z],Ks(t,xr,vr,br,Eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(an),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},an=[new k,new k,new k,new k,new k,new k,new k,new k],zi=new k,yo=new Pi,xr=new k,vr=new k,br=new k,mn=new k,gn=new k,In=new k,Pa=new k,Eo=new k,To=new k,Nn=new k,ip=[1,0,0,0,1,0,0,0,1];function Ks(n,e,t,i,r){for(let a=0,o=n.length-3;a<=o;a+=3){Nn.fromArray(n,a);let c=r.x*Math.abs(Nn.x)+r.y*Math.abs(Nn.y)+r.z*Math.abs(Nn.z),s=e.dot(Nn),f=t.dot(Nn),m=i.dot(Nn);if(Math.max(-Math.max(s,f,m),Math.min(s,f,m))>c)return!1}return!0}var Ut=new k,Ao=new Ne,np=0,vt=class extends Jt{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jl,this.updateRanges=[],this.gpuType=Ft,this.version=0,this._normalizationScale=e!==void 0?go(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ts(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):As(e,this.array)}};var _r=class extends vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Mr=class extends vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends vt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var rp=new Pi,La=new k,Ys=new k,$t=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):rp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,o=e.length;a<o;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;La.subVectors(e,this.center);let t=La.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(La,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ys.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(La.copy(e.center).add(Ys)),this.expandByPoint(La.copy(e.center).sub(Ys))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var ap=0,Li=new Xe,js=new Kt,Sr=new k,_i=new Pi,Da=new Pi,Ki=new k,wo=new k,Ro=new k,bt=class n extends Jt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zl(e)?Mr:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Fe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,i){return Li.makeTranslation(e,t,i),this.applyMatrix4(Li),this}scale(e,t,i){return Li.makeScale(e,t,i),this.applyMatrix4(Li),this}lookAt(e){return js.lookAt(e),js.updateMatrix(),this.applyMatrix4(js.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];_i.setFromBufferAttribute(a),this.morphTargetsRelative?(wo.addVectors(this.boundingBox.min,_i.min),Ro.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(wo),this.boundingBox.expandByPoint(Ro)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){let c=t[a];Da.setFromBufferAttribute(c),this.morphTargetsRelative?(wo.addVectors(_i.min,Da.min),Ro.addVectors(_i.max,Da.max),_i.expandByPoint(wo),_i.expandByPoint(Ro)):(_i.expandByPoint(Da.min),_i.expandByPoint(Da.max))}_i.getCenter(i);let r=0;for(let a=0,o=e.count;a<o;a++)Ki.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Ki));if(t)for(let a=0,o=t.length;a<o;a++){let c=t[a],s=this.morphTargetsRelative;for(let f=0,m=c.count;f<m;f++)Ki.fromBufferAttribute(c,f),s&&(Sr.fromBufferAttribute(e,f),Ki.add(Sr)),r=Math.max(r,i.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let c=[],s=[],f=new Uint8Array(i.count);for(let B=0;B<i.count;B++)c[B]=new k,s[B]=new k;let m=new k,h=new k,u=new k,x=new Ne,b=new Ne,C=new Ne,g=new k,d=new k;function E(B,F,O){f[B]=f[F]=f[O]=1,m.fromBufferAttribute(i,B),h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,O),x.fromBufferAttribute(a,B),b.fromBufferAttribute(a,F),C.fromBufferAttribute(a,O),h.sub(m),u.sub(m),b.sub(x),C.sub(x);let G=1/(b.x*C.y-C.x*b.y);isFinite(G)&&(g.copy(h).multiplyScalar(C.y).addScaledVector(u,-b.y).multiplyScalar(G),d.copy(u).multiplyScalar(b.x).addScaledVector(h,-C.x).multiplyScalar(G),c[B].add(g),c[F].add(g),c[O].add(g),s[B].add(d),s[F].add(d),s[O].add(d))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let B=0,F=R.length;B<F;++B){let O=R[B],G=O.start,N=O.count;for(let H=G,j=Math.min(e.count,G+N);H<j;H+=3)E(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new k,y=new k,A=new k,p=new k;function S(B){A.fromBufferAttribute(r,B),p.copy(A);let F=c[B];w.copy(F),w.sub(A.multiplyScalar(A.dot(F))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),y.crossVectors(p,F);let G=y.dot(s[B])<0?-1:1;o.setXYZW(B,w.x,w.y,w.z,G)}for(let B=0,F=i.count;B<F;++B)f[B]&&S(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,x=i.count;u<x;u++)i.setXYZ(u,0,0,0);let r=new k,a=new k,o=new k,c=new k,s=new k,f=new k,m=new k,h=new k;if(e)for(let u=0,x=e.count;u<x;u+=3){let b=e.getX(u+0),C=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,C),o.fromBufferAttribute(t,g),m.subVectors(o,a),h.subVectors(r,a),m.cross(h),c.fromBufferAttribute(i,b),s.fromBufferAttribute(i,C),f.fromBufferAttribute(i,g),c.add(m),s.add(m),f.add(m),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(C,s.x,s.y,s.z),i.setXYZ(g,f.x,f.y,f.z)}else for(let u=0,x=t.count;u<x;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),m.subVectors(o,a),h.subVectors(r,a),m.cross(h),i.setXYZ(u+0,m.x,m.y,m.z),i.setXYZ(u+1,m.x,m.y,m.z),i.setXYZ(u+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ki.fromBufferAttribute(e,t),Ki.normalize(),e.setXYZ(t,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function e(c,s){let f=c.array,m=c.itemSize,h=c.normalized,u=new f.constructor(s.length*m),x=0,b=0;for(let C=0,g=s.length;C<g;C++){c.isInterleavedBufferAttribute?x=s[C]*c.data.stride+c.offset:x=s[C]*m;for(let d=0;d<m;d++)u[b++]=f[x++]}return new vt(u,m,h)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let c in r){let s=r[c],f=e(s,i);t.setAttribute(c,f)}let a=this.morphAttributes;for(let c in a){let s=[],f=a[c];for(let m=0,h=f.length;m<h;m++){let u=f[m],x=e(u,i);s.push(x)}t.morphAttributes[c]=s}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,s=o.length;c<s;c++){let f=o[c];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let s=this.parameters;for(let f in s)s[f]!==void 0&&(e[f]=s[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let s in i){let f=i[s];e.data.attributes[s]=f.toJSON(e.data)}let r={},a=!1;for(let s in this.morphAttributes){let f=this.morphAttributes[s],m=[];for(let h=0,u=f.length;h<u;h++){let x=f[h];m.push(x.toJSON(e.data))}m.length>0&&(r[s]=m,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let f in r){let m=r[f];this.setAttribute(f,m.clone(t))}let a=e.morphAttributes;for(let f in a){let m=[],h=a[f];for(let u=0,x=h.length;u<x;u++)m.push(h[u].clone(t));this.morphAttributes[f]=m}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let f=0,m=o.length;f<m;f++){let h=o[f];this.addGroup(h.start,h.count,h.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Js=new k,op=new k,sp=new Fe,Mi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Js.subVectors(i,t).cross(op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Js),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sp.getNormalMatrix(e),r=this.coplanarPoint(Js).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var lp=0,Di=class extends Jt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=Xi,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Ya,this.blendEquation=un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=dn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let o=[];for(let c in a){let s=a[c];delete s.metadata,o.push(s)}return o}if(t){let a=r(e.textures),o=r(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var on=new k,Zs=new k,Co=new k,Po=new k,yr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,on)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=on.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(on.copy(this.origin).addScaledVector(this.direction,t),on.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Zs.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),Po.copy(this.origin).sub(Zs);let a=e.distanceTo(t)*.5,o=-this.direction.dot(Co),c=Po.dot(this.direction),s=-Po.dot(Co),f=Po.lengthSq(),m=Math.abs(1-o*o),h,u,x,b;if(m>0)if(h=o*s-c,u=o*c-s,b=a*m,h>=0)if(u>=-b)if(u<=b){let C=1/m;h*=C,u*=C,x=h*(h+o*u+2*c)+u*(o*h+u+2*s)+f}else u=a,h=Math.max(0,-(o*u+c)),x=-h*h+u*(u+2*s)+f;else u=-a,h=Math.max(0,-(o*u+c)),x=-h*h+u*(u+2*s)+f;else u<=-b?(h=Math.max(0,-(-o*a+c)),u=h>0?-a:Math.min(Math.max(-a,-s),a),x=-h*h+u*(u+2*s)+f):u<=b?(h=0,u=Math.min(Math.max(-a,-s),a),x=u*(u+2*s)+f):(h=Math.max(0,-(o*a+c)),u=h>0?a:Math.min(Math.max(-a,-s),a),x=-h*h+u*(u+2*s)+f);else u=o>0?-a:a,h=Math.max(0,-(o*u+c)),x=-h*h+u*(u+2*s)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Zs).addScaledVector(Co,u),x}intersectSphere(e,t){if(e.radius<0)return null;on.subVectors(e.center,this.origin);let i=on.dot(this.direction),r=on.dot(on)-i*i,a=e.radius*e.radius;if(r>a)return null;let o=Math.sqrt(a-r),c=i-o,s=i+o;return s<0?null:c<0?this.at(s,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,o,c,s,f=1/this.direction.x,m=1/this.direction.y,h=1/this.direction.z,u=this.origin;return f>=0?(i=(e.min.x-u.x)*f,r=(e.max.x-u.x)*f):(i=(e.max.x-u.x)*f,r=(e.min.x-u.x)*f),m>=0?(a=(e.min.y-u.y)*m,o=(e.max.y-u.y)*m):(a=(e.max.y-u.y)*m,o=(e.min.y-u.y)*m),i>o||a>r||((a>i||isNaN(i))&&(i=a),(o<r||isNaN(r))&&(r=o),h>=0?(c=(e.min.z-u.z)*h,s=(e.max.z-u.z)*h):(c=(e.max.z-u.z)*h,s=(e.min.z-u.z)*h),i>s||c>r)||((c>i||i!==i)&&(i=c),(s<r||r!==r)&&(r=s),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,on)!==null}intersectTriangle(e,t,i,r,a){let o=this.origin,c=this.direction,s=c.x,f=c.y,m=c.z,h=e.x-o.x,u=e.y-o.y,x=e.z-o.z,b=t.x-o.x,C=t.y-o.y,g=t.z-o.z,d=i.x-o.x,E=i.y-o.y,R=i.z-o.z,w=Math.abs(s),y=Math.abs(f),A=Math.abs(m),p,S,B,F,O,G,N,H,j,Z,W,re;if(w>=y&&w>=A?(B=s,G=h,j=b,re=d,s>=0?(p=f,S=m,F=u,O=x,N=C,H=g,Z=E,W=R):(p=m,S=f,F=x,O=u,N=g,H=C,Z=R,W=E)):y>=A?(B=f,G=u,j=C,re=E,f>=0?(p=m,S=s,F=x,O=h,N=g,H=b,Z=R,W=d):(p=s,S=m,F=h,O=x,N=b,H=g,Z=d,W=R)):(B=m,G=x,j=g,re=R,m>=0?(p=s,S=f,F=h,O=u,N=b,H=C,Z=d,W=E):(p=f,S=s,F=u,O=h,N=C,H=b,Z=E,W=d)),B===0)return null;let X=p/B,ne=S/B,xe=1/B,_e=F-X*G,we=O-ne*G,Q=N-X*j,he=H-ne*j,ye=Z-X*re,Re=W-ne*re,ve=ye*he-Re*Q,Ue=_e*Re-we*ye,at=Q*we-he*_e;if(r){if(ve<0||Ue<0||at<0)return null}else if((ve<0||Ue<0||at<0)&&(ve>0||Ue>0||at>0))return null;let De=ve+Ue+at;if(De===0)return null;let Ye=xe*(ve*G+Ue*j+at*re);return(De>0?Ye<0:Ye>0)?null:this.at(Ye/De,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Lo=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var mc=new Xe,On=new yr,Do=new $t,gc=new k,Fo=new k,Uo=new k,Io=new k,xc=new k,vc=new k,bc=new k,No=new Ne,Oo=new Ne,Bo=new Ne,Qs=new et,Go=new et,_c=new k,zo=new k,pt=class extends Kt{constructor(e=new bt,t=new Lo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){let c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],o=r.morphAttributes[e],c=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let s=this.morphTargetInfluences;if(o&&s){Go.setScalar(0);for(let f=0,m=o.length;f<m;f++){let h=s[f];h!==0&&(Qs.fromBufferAttribute(o[f],t),c?Go.addScaledVector(Qs,h):Go.addScaledVector(Qs.sub(i),h))}i.add(Go)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(a),On.copy(e.ray).recast(e.near),!(Do.containsPoint(On.origin)===!1&&(On.intersectSphere(Do,gc)===null||On.origin.distanceToSquared(gc)>(e.far-e.near)**2))&&(mc.copy(a).invert(),On.copy(e.ray).applyMatrix4(mc),!(i.boundingBox!==null&&On.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,On)))}_computeIntersections(e,t,i){let r,a=this.geometry,o=this.material,c=a.index,s=a.attributes.position,f=a.attributes.uv,m=a.attributes.uv1,h=a.attributes.normal,u=a.groups,x=a.drawRange;if(c!==null)if(Array.isArray(o))for(let b=0,C=u.length;b<C;b++){let g=u[b],d=o[g.materialIndex],E=Math.max(g.start,x.start),R=Math.min(c.count,Math.min(g.start+g.count,x.start+x.count));for(let w=E,y=R;w<y;w+=3){let A=c.getX(w),p=c.getX(w+1),S=c.getX(w+2);r=ko(this,d,e,i,f,m,h,A,p,S),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let b=Math.max(0,x.start),C=Math.min(c.count,x.start+x.count);for(let g=b,d=C;g<d;g+=3){let E=c.getX(g),R=c.getX(g+1),w=c.getX(g+2);r=ko(this,o,e,i,f,m,h,E,R,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(o))for(let b=0,C=u.length;b<C;b++){let g=u[b],d=o[g.materialIndex],E=Math.max(g.start,x.start),R=Math.min(s.count,Math.min(g.start+g.count,x.start+x.count));for(let w=E,y=R;w<y;w+=3){let A=w,p=w+1,S=w+2;r=ko(this,d,e,i,f,m,h,A,p,S),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let b=Math.max(0,x.start),C=Math.min(s.count,x.start+x.count);for(let g=b,d=C;g<d;g+=3){let E=g,R=g+1,w=g+2;r=ko(this,o,e,i,f,m,h,E,R,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function cp(n,e,t,i,r,a,o,c){let s;if(e.side===mt?s=i.intersectTriangle(o,a,r,!0,c):s=i.intersectTriangle(r,a,o,e.side===Ri,c),s===null)return null;zo.copy(c),zo.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(zo);return f<t.near||f>t.far?null:{distance:f,point:zo.clone(),object:n}}function ko(n,e,t,i,r,a,o,c,s,f){n.getVertexAttribute("position",c,Fo),n.getVertexAttribute("position",s,Uo),n.getVertexAttribute("position",f,Io);let m=cp(n,e,t,i,Fo,Uo,Io,_c);if(m){let h=new k;Ca.getBarycoord(_c,Fo,Uo,Io,h),r&&(n.getVertexAttribute("uv",c,No),n.getVertexAttribute("uv",s,Oo),n.getVertexAttribute("uv",f,Bo),m.uv=new Ne().addScaledVector(No,h.x).addScaledVector(Oo,h.y).addScaledVector(Bo,h.z)),a&&(n.getVertexAttribute("uv1",c,No),n.getVertexAttribute("uv1",s,Oo),n.getVertexAttribute("uv1",f,Bo),m.uv1=new Ne().addScaledVector(No,h.x).addScaledVector(Oo,h.y).addScaledVector(Bo,h.z)),o&&(n.getVertexAttribute("normal",c,xc),n.getVertexAttribute("normal",s,vc),n.getVertexAttribute("normal",f,bc),m.normal=new k().addScaledVector(xc,h.x).addScaledVector(vc,h.y).addScaledVector(bc,h.z),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));let u={a:c,b:s,c:f,normal:new k,materialIndex:0};Ca.getNormal(Fo,Uo,Io,u.normal),m.face=u,m.barycoord=h}return m}var Er=class extends xt{constructor(e=null,t=1,i=1,r,a,o,c,s,f=lt,m=lt,h,u){super(null,o,c,s,f,m,r,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class extends vt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Tr=new Xe,Mc=new Xe,Ho=[],Sc=new Pi,fp=new Xe,Fa=new pt,Ua=new $t,Ar=class extends pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tr),Sc.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Sc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tr),Ua.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,o=e*a+1;for(let c=0;c<i.length;c++)i[c]=r[o+c]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(i),e.ray.intersectsSphere(Ua)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Tr),Mc.multiplyMatrices(i,Tr),Fa.matrixWorld=Mc,Fa.raycast(e,Ho);for(let o=0,c=Ho.length;o<c;o++){let s=Ho[o];s.instanceId=a,s.object=this,t.push(s)}Ho.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(r*this.count),r,this.count,jn,Ft));let a=this.morphTexture.source.data.data,o=0;for(let f=0;f<i.length;f++)o+=i[f];let c=this.geometry.morphTargetsRelative?1:1-o,s=r*e;return a[s]=c,a.set(i,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}};var Bn=new $t,up=new Ne(.5,.5),Vo=new k,sn=class{constructor(e=new Mi,t=new Mi,i=new Mi,r=new Mi,a=new Mi,o=new Mi){this.planes=[e,t,i,r,a,o]}set(e,t,i,r,a,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(r),c[4].copy(a),c[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qt,i=!1){let r=this.planes,a=e.elements,o=a[0],c=a[1],s=a[2],f=a[3],m=a[4],h=a[5],u=a[6],x=a[7],b=a[8],C=a[9],g=a[10],d=a[11],E=a[12],R=a[13],w=a[14],y=a[15];if(r[0].setComponents(f-o,x-m,d-b,y-E).normalize(),r[1].setComponents(f+o,x+m,d+b,y+E).normalize(),r[2].setComponents(f+c,x+h,d+C,y+R).normalize(),r[3].setComponents(f-c,x-h,d-C,y-R).normalize(),i)r[4].setComponents(s,u,g,w).normalize(),r[5].setComponents(f-s,x-u,d-g,y-w).normalize();else if(r[4].setComponents(f-s,x-u,d-g,y-w).normalize(),t===qt)r[5].setComponents(f+s,x+u,d+g,y+w).normalize();else if(t===Ln)r[5].setComponents(s,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(e){Bn.center.set(0,0,0);let t=up.distanceTo(e.center);return Bn.radius=.7071067811865476+t,Bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Vo.x=r.normal.x>0?e.max.x:e.min.x,Vo.y=r.normal.y>0?e.max.y:e.min.y,Vo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yc=new Xe,Wo=class n{constructor(){this.coordinateSystem=qt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];yc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new sn),i[r].setFromProjectionMatrix(yc,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sn),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var qo=class extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var Ec=new Xe,$s=new yr,Xo=new $t,Ko=new k,Ia=class extends Kt{constructor(e=new bt,t=new qo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(r),Xo.radius+=a,e.ray.intersectsSphere(Xo)===!1)return;Ec.copy(r).invert(),$s.copy(e.ray).applyMatrix4(Ec);let c=a/r.getMaxScaleOnAxis(),s=c*c,f=i.index,h=i.attributes.position;if(f!==null){let u=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let b=u,C=x;b<C;b++){let g=f.getX(b);Ko.fromBufferAttribute(h,g),Tc(Ko,g,s,r,e,t,this)}}else{let u=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let b=u,C=x;b<C;b++)Ko.fromBufferAttribute(h,b),Tc(Ko,b,s,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){let c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}};function Tc(n,e,t,i,r,a,o){let c=$s.distanceSqToPoint(n);if(c<t){let s=new k;$s.closestPointToPoint(n,s),s.applyMatrix4(i);let f=r.ray.origin.distanceTo(s);if(f<r.near||f>r.far)return;a.push({distance:f,distanceToRay:Math.sqrt(c),point:s,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wr=class extends xt{constructor(e=[],t=ti,i,r,a,o,c,s,f,m){super(e,t,i,r,a,o,c,s,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Si=class extends xt{constructor(e,t,i=zt,r,a,o,c=lt,s=lt,f,m=ii,h=1){if(m!==ii&&m!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,r,a,o,c,s,m,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var Rr=class extends Si{constructor(e,t=zt,i=ti,r,a,o=lt,c=lt,s,f=ii){let m={width:e,height:e,depth:1},h=[m,m,m,m,m,m];super(e,e,t,i,r,a,o,c,s,f),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var Cr=class extends xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var xn=class n extends bt{constructor(e=1,t=1,i=1,r=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:o};let c=this;r=Math.floor(r),a=Math.floor(a),o=Math.floor(o);let s=[],f=[],m=[],h=[],u=0,x=0;b("z","y","x",-1,-1,i,t,e,o,a,0),b("z","y","x",1,-1,i,t,-e,o,a,1),b("x","z","y",1,1,e,i,t,r,o,2),b("x","z","y",1,-1,e,i,-t,r,o,3),b("x","y","z",1,-1,e,t,i,r,a,4),b("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(s),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(m,3)),this.setAttribute("uv",new Mt(h,2));function b(C,g,d,E,R,w,y,A,p,S,B){let F=w/p,O=y/S,G=w/2,N=y/2,H=A/2,j=p+1,Z=S+1,W=0,re=0,X=new k;for(let ne=0;ne<Z;ne++){let xe=ne*O-N;for(let _e=0;_e<j;_e++){let we=_e*F-G;X[C]=we*E,X[g]=xe*R,X[d]=H,f.push(X.x,X.y,X.z),X[C]=0,X[g]=0,X[d]=A>0?1:-1,m.push(X.x,X.y,X.z),h.push(_e/p),h.push(1-ne/S),W+=1}}for(let ne=0;ne<S;ne++)for(let xe=0;xe<p;xe++){let _e=u+xe+j*ne,we=u+xe+j*(ne+1),Q=u+(xe+1)+j*(ne+1),he=u+(xe+1)+j*ne;s.push(_e,we,he),s.push(we,Q,he),re+=6}c.addGroup(x,re,B),x+=re,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Yo=class n extends bt{constructor(e=1,t=1,i=1,r=32,a=1,o=!1,c=0,s=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:o,thetaStart:c,thetaLength:s};let f=this;r=Math.floor(r),a=Math.floor(a);let m=[],h=[],u=[],x=[],b=0,C=[],g=i/2,d=0;E(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(m),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(x,2));function E(){let w=new k,y=new k,A=0,p=(t-e)/i;for(let S=0;S<=a;S++){let B=[],F=S/a,O=F*(t-e)+e;for(let G=0;G<=r;G++){let N=G/r,H=N*s+c,j=Math.sin(H),Z=Math.cos(H);y.x=O*j,y.y=-F*i+g,y.z=O*Z,h.push(y.x,y.y,y.z),w.set(j,p,Z).normalize(),u.push(w.x,w.y,w.z),x.push(N,1-F),B.push(b++)}C.push(B)}for(let S=0;S<r;S++)for(let B=0;B<a;B++){let F=C[B][S],O=C[B+1][S],G=C[B+1][S+1],N=C[B][S+1];(e>0||B!==0)&&(m.push(F,O,N),A+=3),(t>0||B!==a-1)&&(m.push(O,G,N),A+=3)}f.addGroup(d,A,0),d+=A}function R(w){let y=b,A=new Ne,p=new k,S=0,B=w===!0?e:t,F=w===!0?1:-1;for(let G=1;G<=r;G++)h.push(0,g*F,0),u.push(0,F,0),x.push(.5,.5),b++;let O=b;for(let G=0;G<=r;G++){let H=G/r*s+c,j=Math.cos(H),Z=Math.sin(H);p.x=B*Z,p.y=g*F,p.z=B*j,h.push(p.x,p.y,p.z),u.push(0,F,0),A.x=j*.5+.5,A.y=Z*.5*F+.5,x.push(A.x,A.y),b++}for(let G=0;G<r;G++){let N=y+G,H=O+G;w===!0?m.push(H,H+1,N):m.push(H+1,H,N),S+=3}f.addGroup(d,S,w===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vn=class n extends bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,o=t/2,c=Math.floor(i),s=Math.floor(r),f=c+1,m=s+1,h=e/c,u=t/s,x=[],b=[],C=[],g=[];for(let d=0;d<m;d++){let E=d*u-o;for(let R=0;R<f;R++){let w=R*h-a;b.push(w,-E,0),C.push(0,0,1),g.push(R/c),g.push(1-d/s)}}for(let d=0;d<s;d++)for(let E=0;E<c;E++){let R=E+f*d,w=E+f*(d+1),y=E+1+f*(d+1),A=E+1+f*d;x.push(R,w,A),x.push(w,y,A)}this.setIndex(x),this.setAttribute("position",new Mt(b,3)),this.setAttribute("normal",new Mt(C,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var jo=class n extends bt{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let s=Math.min(o+c,Math.PI),f=0,m=[],h=new k,u=new k,x=[],b=[],C=[],g=[];for(let d=0;d<=i;d++){let E=[],R=d/i,w=o+R*c,y=e*Math.cos(w),A=Math.sqrt(e*e-y*y),p=0;d===0&&o===0?p=.5/t:d===i&&s===Math.PI&&(p=-.5/t);for(let S=0;S<=t;S++){let B=S/t,F=r+B*a;h.x=-A*Math.cos(F),h.y=y,h.z=A*Math.sin(F),b.push(h.x,h.y,h.z),u.copy(h).normalize(),C.push(u.x,u.y,u.z),g.push(B+p,1-R),E.push(f++)}m.push(E)}for(let d=0;d<i;d++)for(let E=0;E<t;E++){let R=m[d][E+1],w=m[d][E],y=m[d+1][E],A=m[d+1][E+1];(d!==0||o>0)&&x.push(R,w,A),(d!==i-1||s<Math.PI)&&x.push(w,y,A)}this.setIndex(x),this.setAttribute("position",new Mt(b,3)),this.setAttribute("normal",new Mt(C,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ln(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Ac(r))r.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ac(r[0])){let a=[];for(let o=0,c=r.length;o<c;o++)a[o]=r[o].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ei(n){let e={};for(let t=0;t<n.length;t++){let i=ln(n[t]);for(let r in i)e[r]=i[r]}return e}function Ac(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wc(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jo(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ke.workingColorSpace}var Rc={clone:ln,merge:ei};var Cc=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Pc=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Ht=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cc,this.fragmentShader=Pc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ln(e.uniforms),this.uniformsGroups=wc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[i].value=new k().fromArray(r.value);break;case"v4":this.uniforms[i].value=new et().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Fe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Xe().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var Zo=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qo=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var $o=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var es=new k,ts=new ri,ji=new k,Pr=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(es,ts,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(es,ts,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(es,ts,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(es,ts,ji.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}};var bn=new k,Lc=new Ne,Dc=new Ne,Vt=class extends Pr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dn*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bn.x,bn.y).multiplyScalar(-e/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bn.x,bn.y).multiplyScalar(-e/bn.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Dc),t.subVectors(Dc,Lc)}setViewOffset(e,t,i,r,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let s=o.fullWidth,f=o.fullHeight;a+=o.offsetX*r/s,t-=o.offsetY*i/f,r*=o.width/s,i*=o.height/f}let c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var is=class extends Pr{constructor(e=-1,t=1,i=1,r=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,o=i+e,c=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,o=a+f*this.view.width,c-=m*this.view.offsetY,s=c-m*this.view.height}this.projectionMatrix.makeOrthographic(a,o,c,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Lr=-90,Dr=1,_n=class extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt(Lr,Dr,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Lr,Dr,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Lr,Dr,e,t);o.layers=this.layers,this.add(o);let c=new Vt(Lr,Dr,e,t);c.layers=this.layers,this.add(c);let s=new Vt(Lr,Dr,e,t);s.layers=this.layers,this.add(s);let f=new Vt(Lr,Dr,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,o,c,s]=t;for(let f of t)this.remove(f);if(e===qt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===Ln)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,o,c,s,f,m]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let C=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),i.texture.mipmapsAutoUpdate=C,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(h,u,x),e.xr.enabled=b,i.texture.needsPMREMUpdate=!0}};var ns=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};function el(n,e,t,i){let r=dp(i);switch(t){case lo:return n*e;case jn:return n*e/r.components*r.byteLength;case Jn:return n*e/r.components*r.byteLength;case xi:return n*e*2/r.components*r.byteLength;case Zn:return n*e*2/r.components*r.byteLength;case co:return n*e*3/r.components*r.byteLength;case jt:return n*e*4/r.components*r.byteLength;case Qn:return n*e*4/r.components*r.byteLength;case $n:case er:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tr:case ir:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qr:case ea:return Math.max(n,16)*Math.max(e,8)/4;case Zr:case $r:return Math.max(n,8)*Math.max(e,8)/2;case ta:case ia:case ra:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case wn:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case la:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ca:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ua:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case da:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ha:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ma:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ga:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case va:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ba:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _a:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ma:case Sa:case ya:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ea:case Ta:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rn:case Aa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dp(n){switch(n){case Nt:case ro:return{byteLength:1,components:1};case en:case ao:case kt:return{byteLength:2,components:1};case Kn:case Yn:return{byteLength:2,components:4};case zt:case Xn:case Ft:return{byteLength:4,components:1};case oo:case so:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rs(){let n=null,e=!1,t=null,i=null;function r(a,o){i=n.requestAnimationFrame(r),t(a,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Fc(n){let e=new WeakMap;function t(s,f){let m=s.array,h=s.usage,u=m.byteLength,x=n.createBuffer();n.bindBuffer(f,x),n.bufferData(f,m,h),s.onUploadCallback();let b;if(m instanceof Float32Array)b=n.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)b=n.HALF_FLOAT;else if(m instanceof Uint16Array)b=n.UNSIGNED_SHORT;else if(m instanceof Int16Array)b=n.SHORT;else if(m instanceof Uint32Array)b=n.UNSIGNED_INT;else if(m instanceof Int32Array)b=n.INT;else if(m instanceof Int8Array)b=n.BYTE;else if(m instanceof Uint8Array)b=n.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)b=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:b,bytesPerElement:m.BYTES_PER_ELEMENT,version:s.version,size:u}}function i(s,f,m){let h=f.array,u=f.updateRanges;if(n.bindBuffer(m,s),u.length===0)n.bufferSubData(m,0,h);else{u.sort(r);let x=0;for(let b=1;b<u.length;b++){let C=u[x],g=u[b];g.start<=C.start+C.count+1?C.count=Math.max(C.count,g.start+g.count-C.start):(++x,u[x]=g)}u.length=x+1;for(let b=0,C=u.length;b<C;b++){let g=u[b];n.bufferSubData(m,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(s,f){return s.start-f.start}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let f=e.get(s);f&&(n.deleteBuffer(f.buffer),e.delete(s))}function c(s,f){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let h=e.get(s);(!h||h.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let m=e.get(s);if(m===void 0)e.set(s,t(s,f));else if(m.version<s.version){if(m.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,s,f),m.version=s.version}}return{get:a,remove:o,update:c}}var Uc=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var Ic=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (\u03B1\u03C4)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids \u03B1\u03C4 == 0. Could also do \u03B1\u03C4 =1-\u03B1\u03C4
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;var Nc=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var Oc=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Bc=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var Gc=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var zc=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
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

#endif
`;var kc=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Hc=`
#ifdef USE_BATCHING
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

#endif
`;var Vc=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var Wc=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var qc=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var Xc=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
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

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;var Kc=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/publication/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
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

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;var Yc=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;var jc=`
#if NUM_CLIPPING_PLANES > 0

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

#endif
`;var Jc=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var Zc=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var Qc=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var $c=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`;var ef=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`;var tf=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`;var nf=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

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

#endif
`;var rf=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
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

#define inverseTransformDirection transformDirectionByInverseViewMatrix // @deprecated r185

vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );

}

vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;var af=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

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

#endif
`;var of=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var sf=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var lf=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var cf=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var ff=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var uf=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var df=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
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

#endif
`;var hf=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;

	#ifdef ENVMAP_TYPE_PMREM

		// Invert PMREMGenerator.lodToRoughness(). Matches Filament's perceptualRoughnessToLod().
		// https://github.com/google/filament/blob/main/shaders/src/surface_light_indirect.fs
		float roughnessToMip( const in float roughness ) {

			float r = clamp( roughness, 0.0, 1.0 );

			return ENVMAP_MAX_LOD * r * ( 2.0 - r );

		}

	#endif

#endif
`;var pf=`
#ifdef USE_ENVMAP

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

#endif
`;var mf=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;var gf=`
#ifdef USE_ENVMAP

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

#endif
`;var xf=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var vf=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var bf=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var _f=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;var Mf=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( textureLod( gradientMap, coord, 0.0 ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;var Sf=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var yf=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var Ef=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var Tf=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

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

		// GGX prefiltering of a sharp sky/ground horizon: Student-t marginal at low roughness, cosine irradiance at roughness = 1
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );

		// Box filtered over the pixel footprint, so the horizon doesn't alias on smooth surfaces
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );

		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;

	}

#endif

// Physical materials reflect ambient and hemisphere lights as a distant environment, looked up like getIBLRadiance()
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {

	// A uniform environment reflects its irradiance / PI at any roughness
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;

	#if ( NUM_HEMI_LIGHTS > 0 )

		// Mixing the lookup with the normal is more accurate for rough objects, see getIBLRadiance()
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );

		}
		#pragma unroll_loop_end

	#endif

	return radiance;

}

#include <lightprobes_pars_fragment>
`;var Af=`
#ifdef USE_ANISOTROPY

	// https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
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

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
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

				// The retroreflective lobe returns light toward its source, so the environment is sampled along the view direction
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

#endif
`;var wf=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Rf=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var Cf=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var Pf=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var Lf=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

// Minimum roughness, so even a perfect mirror samples a prefiltered level of the environment map.
// Matches Filament's desktop MIN_PERCEPTUAL_ROUGHNESS: https://github.com/google/filament/blob/main/shaders/src/surface_material.fs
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

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;var Df=`

uniform sampler2D dfgLUT;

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

// temporary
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

	// Portsmouth et al. 2025, "EON: A Practical Energy-Preserving Rough Diffuse BRDF"
	// https://jcgt.org/published/0014/01/06/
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

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney\u2019s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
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

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

		float alpha = pow2( roughness ); // UE4's roughness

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
	float roughness = max( material.roughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

	float alpha = pow2( roughness ); // UE4's roughness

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

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/main/shaders/src/surface_brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/main/shaders/src/surface_brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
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

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF".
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

// Fdez-Ag\xFCera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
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

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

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
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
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

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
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

			// LTC Fresnel Approximation for clearcoat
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

		// Minimal Retroreflective Microfacet Model:
		// https://jcgt.org/published/0015/01/04/
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );

		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );

	#endif

	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;

	// Light reflected by the specular interface is not available to the diffuse layer ( glTF fresnel_mix )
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

	// Energy reflected by the specular lobe is not available to the diffuse layer
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		// Irradiance has already integrated the cosine term, so use the directional
		// albedo to approximate EON under locally uniform incident radiance.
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

	// Compute multiscattering separately for dielectric and metallic, then mix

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

	// Mix based on metalness
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );

	// The multiple scattering lobe has the shape of the single scattering lobe, so it scales the radiance, see
	// Turquin, "Practical multiple scattering compensation for microfacet models"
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

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}

// Jimenez et al. 2016, "Practical Realtime Strategies for Accurate Indirect Occlusion"
// Light surfaces bounce light back into their crevices, so they darken less
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {

	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;

	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );

}
`;var Ff=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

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

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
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

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

		// Sample the last grid whose cells contain the fragment.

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

	// Same lookups as the environment map in lights_fragment_maps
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

#endif
`;var Uf=`
#if defined( RE_IndirectDiffuse )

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

#endif
`;var If=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var Nf=`
#if NUM_LIGHT_PROBE_GRIDS > 0

// Single atlas 3D texture that stores all 7 SH sub-volumes stacked along Z.
// Atlas depth = 7 * ( nz + 2 ) where nz = probesResolution.z.
// Each sub-volume occupies ( nz + 2 ) slices: 1 padding + nz data + 1 padding.
// Padding is a copy of the first / last data slice and prevents color bleeding
// when the hardware linear filter reads across a sub-volume boundary.
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];

uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];

bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {

	vec3 spacing = ( probesMax - probesMin ) / probesResolution;

	// An axis with a single probe isn't offset along the normal, since that offset would span the whole grid.

	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );

	// Grow the bounds by 1% of a cell, so fragments on the bounds aren't left out by
	// precision errors or samples outside of the triangle.

	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );

}

vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {

	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;

	// Offset sample position along normal by half a probe spacing
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;

	// The bounds hold one cell per probe, so they map directly to the probe grid.
	// Clamp to the texel centers of the outermost probes (XY and Z).
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );

	// Atlas UV mapping along Z:
	//   paddedSlices = nz + 2  (1 padding texel at each end of every sub-volume)
	//   atlasDepth   = 7 * paddedSlices
	//   For sub-volume t the first DATA texel sits at atlas slice t*paddedSlices + 1.
	//   Given probe-grid texel-centre UVZ = ( iz + 0.5 ) / nz the atlas UV is:
	//     atlasUvZ = ( uvw.z * nz + t * paddedSlices + 1 ) / atlasDepth
	//
	// uvZBase encodes the nz-scaled Z plus the intra-volume offset (+ 1 for padding),
	// so adding t*paddedSlices steps to each successive sub-volume.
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

	// Unpack 9 vec3 SH L2 coefficients
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;

	// Evaluate L2 irradiance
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

#endif
`;var Of=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var Bf=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Gf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var zf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var kf=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var Hf=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var Vf=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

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

#endif
`;var Wf=`
#if defined( USE_POINTS_UV )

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

#endif
`;var qf=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var Xf=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var Kf=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var Yf=`
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting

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

#endif
`;var jf=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Jf=`
#ifdef USE_MORPHTARGETS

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

#endif
`;var Zf=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Qf=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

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

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;var $f=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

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

#endif
`;var eu=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var tu=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var iu=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

		#ifdef FLIP_SIDED

			vBitangent = - vBitangent;

		#endif

	#endif

#endif
`;var nu=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;var ru=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var au=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var ou=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;var su=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var lu=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var cu=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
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
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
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

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;

	#else

		return depth * ( near - far ) - near;

	#endif
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return ( near * far ) / ( ( near - far ) * depth - near );

	#else

		return ( near * far ) / ( ( far - near ) * depth - far );

	#endif
}
`;var fu=`
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var uu=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var du=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var hu=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;var pu=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var mu=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var gu=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// must match the cascade count in SunLightShadow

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

		// Interleaved Gradient Noise for randomizing sampling patterns
		float interleavedGradientNoise( vec2 position ) {

			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );

		}

		// Vogel disk sampling for uniform circular distribution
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

				// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
				// 5 samples using Vogel disk + IGN = effectively 20 filtered taps with better distribution
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;

				// Use IGN to rotate sampling pattern per pixel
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
				
				// Early return if fully lit
				if ( hard_shadow == 1.0 ) {

					shadow = 1.0;

				} else {

					// Variance must be non-zero to avoid division by zero
					variance = max( variance, 0.0000001 );

					// Distance from mean
					float d = shadowCoord.z - mean;

					// Chebyshev's inequality for upper bound on probability
					float p_max = variance / ( variance + d * d );

					// Reduce light bleeding by remapping [amount, 1] to [0, 1]
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );

					shadow = max( hard_shadow, p_max );

				}

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#else // SHADOWMAP_TYPE_BASIC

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

			// walk the cascades back to front so each fade band can blend with the shadow behind it

			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {

				// ( begin, end, fade start ) view depths of the cascade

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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// Direction from light to fragment
		vec3 bd3D = normalize( lightToPosition );

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// Each sample is compared against the depth of the point next to the fragment in its direction,
			// on whichever face of the cube it falls, so the comparison is the same on every face. A face
			// stores the depth along its own axis, which for the point at direction * lightDistance is
			// lightDistance * max( |x|, |y|, |z| ) of the direction, and perspective depth is a + b / z.
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#else

				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#endif

			// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
			// Use Vogel disk + IGN sampling for better quality
			float texelSize = shadowRadius / shadowMapSize.x;

			// Build a tangent-space coordinate system for applying offsets
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );

			// Use IGN to rotate sampling pattern per pixel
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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// viewZ to perspective depth

			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;

			// Direction from light to fragment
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

#endif
`;var xu=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// cascade selection and shadow coordinates are computed per fragment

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;var vu=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	#ifdef HAS_NORMAL

		// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.

		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

	#else

		vec3 shadowWorldNormal = vec3( 0.0 ); // fallback, see #21483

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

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

#endif


`;var bu=`
float getShadowMask() {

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;var _u=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var Mu=`
#ifdef USE_SKINNING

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

#endif
`;var Su=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var yu=`
#ifdef USE_SKINNING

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

#endif
`;var Eu=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var Tu=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Au=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var wu=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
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

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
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

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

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

vec3 CustomToneMapping( vec3 color ) { return color; }
`;var Ru=`
#ifdef USE_TRANSMISSION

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

#endif
`;var Cu=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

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

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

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

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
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

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +\u221E, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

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

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;var Pu=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var Lu=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var Du=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var Fu=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;var Uu=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,Iu=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Nu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Ou=`

uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;

varying vec3 vWorldDirection;

#include <envmap_common_pars_fragment>

#ifndef ENVMAP_TYPE_PMREM

// Samples beyond the edges of a face continue in its plane.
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

	// Fold the cubic weights into two bilinear samples per axis.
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

}
`;var Bu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Gu=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var zu=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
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

}
`,ku=`
#if DEPTH_PACKING == 3200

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

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		// TODO Deprecate
		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`;var Hu=`
#define DISTANCE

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

}
`,Vu=`
#define DISTANCE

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
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );

}
`;var Wu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,qu=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Xu=`
uniform float scale;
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

}
`,Ku=`
uniform vec3 diffuse;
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

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var Yu=`
#include <common>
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

}
`,ju=`
uniform vec3 diffuse;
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

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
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

}
`;var Ju=`
#define LAMBERT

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

}
`,Zu=`
#define LAMBERT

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

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Qu=`
#define MATCAP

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

}
`,$u=`
#define MATCAP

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
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var ed=`
#define NORMAL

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

}
`,td=`
#define NORMAL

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

}
`;var id=`
#define PHONG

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

}
`,nd=`
#define PHONG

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

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var rd=`
#define STANDARD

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
}
`,ad=`
#define STANDARD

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

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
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

}
`;var od=`
#define TOON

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

}
`,sd=`
#define TOON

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

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var ld=`
uniform float size;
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

}
`,cd=`
uniform vec3 diffuse;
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

}
`;var fd=`
#include <common>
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

}
`,ud=`
uniform vec3 color;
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

}
`;var dd=`
uniform float rotation;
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

}
`,hd=`
uniform vec3 diffuse;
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

}
`;var We={alphahash_fragment:Uc,alphahash_pars_fragment:Ic,alphamap_fragment:Nc,alphamap_pars_fragment:Oc,alphatest_fragment:Bc,alphatest_pars_fragment:Gc,aomap_fragment:zc,aomap_pars_fragment:kc,batching_pars_vertex:Hc,batching_vertex:Vc,begin_vertex:Wc,beginnormal_vertex:qc,bsdfs:Xc,iridescence_fragment:Kc,bumpmap_pars_fragment:Yc,clipping_planes_fragment:jc,clipping_planes_pars_fragment:Jc,clipping_planes_pars_vertex:Zc,clipping_planes_vertex:Qc,color_fragment:$c,color_pars_fragment:ef,color_pars_vertex:tf,color_vertex:nf,common:rf,defaultnormal_vertex:af,displacementmap_pars_vertex:of,displacementmap_vertex:sf,emissivemap_fragment:lf,emissivemap_pars_fragment:cf,colorspace_fragment:ff,colorspace_pars_fragment:uf,envmap_fragment:df,envmap_common_pars_fragment:hf,envmap_pars_fragment:pf,envmap_pars_vertex:mf,envmap_physical_pars_fragment:Af,envmap_vertex:gf,fog_vertex:xf,fog_pars_vertex:vf,fog_fragment:bf,fog_pars_fragment:_f,gradientmap_pars_fragment:Mf,lightmap_pars_fragment:Sf,lights_lambert_fragment:yf,lights_lambert_pars_fragment:Ef,lights_pars_begin:Tf,lights_toon_fragment:wf,lights_toon_pars_fragment:Rf,lights_phong_fragment:Cf,lights_phong_pars_fragment:Pf,lights_physical_fragment:Lf,lights_physical_pars_fragment:Df,lights_fragment_begin:Ff,lights_fragment_maps:Uf,lights_fragment_end:If,lightprobes_pars_fragment:Nf,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:zf,map_fragment:kf,map_pars_fragment:Hf,map_particle_fragment:Vf,map_particle_pars_fragment:Wf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:Xf,morphinstance_vertex:Kf,morphcolor_vertex:Yf,morphnormal_vertex:jf,morphtarget_pars_vertex:Jf,morphtarget_vertex:Zf,normal_fragment_begin:Qf,normal_fragment_maps:$f,normal_pars_fragment:eu,normal_pars_vertex:tu,normal_vertex:iu,normalmap_pars_fragment:nu,clearcoat_normal_fragment_begin:ru,clearcoat_normal_fragment_maps:au,clearcoat_pars_fragment:ou,iridescence_pars_fragment:su,opaque_fragment:lu,packing:cu,premultiplied_alpha_fragment:fu,project_vertex:uu,dithering_fragment:du,dithering_pars_fragment:hu,roughnessmap_fragment:pu,roughnessmap_pars_fragment:mu,shadowmap_pars_fragment:gu,shadowmap_pars_vertex:xu,shadowmap_vertex:vu,shadowmask_pars_fragment:bu,skinbase_vertex:_u,skinning_pars_vertex:Mu,skinning_vertex:Su,skinnormal_vertex:yu,specularmap_fragment:Eu,specularmap_pars_fragment:Tu,tonemapping_fragment:Au,tonemapping_pars_fragment:wu,transmission_fragment:Ru,transmission_pars_fragment:Cu,uv_pars_fragment:Pu,uv_pars_vertex:Lu,uv_vertex:Du,worldpos_vertex:Fu,background_vert:Uu,background_frag:Iu,backgroundCube_vert:Nu,backgroundCube_frag:Ou,cube_vert:Bu,cube_frag:Gu,depth_vert:zu,depth_frag:ku,distance_vert:Hu,distance_frag:Vu,equirect_vert:Wu,equirect_frag:qu,linedashed_vert:Xu,linedashed_frag:Ku,meshbasic_vert:Yu,meshbasic_frag:ju,meshlambert_vert:Ju,meshlambert_frag:Zu,meshmatcap_vert:Qu,meshmatcap_frag:$u,meshnormal_vert:ed,meshnormal_frag:td,meshphong_vert:id,meshphong_frag:nd,meshphysical_vert:rd,meshphysical_frag:ad,meshtoon_vert:od,meshtoon_frag:sd,points_vert:ld,points_frag:cd,shadow_vert:fd,shadow_frag:ud,sprite_vert:dd,sprite_frag:hd};var Mn=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new wr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xn(5,5,5),a=new Ht({name:"CubemapFromEquirect",uniforms:ln(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mt,blending:qi});a.uniforms.tEquirect.value=t;let o=new pt(r,a),c=t.minFilter;return t.minFilter===gi&&(t.minFilter=Pt),new _n(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(a)}};var Fr=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _n(1,10,null),this._boxMesh=new pt(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ti||e.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=md(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ur(n,e,t){return new Mn(n,{minFilter:gi,generateMipmaps:e,type:kt,colorSpace:Cn,depthBuffer:t})}function Sn(n,e,t){return new Ht({name:n,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:mt,blending:qi,depthTest:!1,depthWrite:!1})}function pd(n){return Sn(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function md(n){return Sn(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Pp=256,gd=256,Lp=512,as=class{constructor(e){this._cubeMapGenerator=new Fr(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(sr(6/a),16),Pp),c=Math.min(2*o,gd),s=2/c,f=2/o,m=Math.max(Math.sqrt(Math.max(a*a-f*f/3-s*s/6,0)),.25*f);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ur(o,!1,!1),i.texture.minFilter=Pt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Dp());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(m*m),u.level.value=Math.log2(h.width/c),u.sourceSize.value=c,u.radius.value=o>16?Math.ceil(4*m/s):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===ti||e.mapping===mi?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(sr(r),gd),Lp);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ur(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Dp(){return Sn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}};var Fi={basic:{uniforms:ei([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:ei([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:ei([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:ei([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:ei([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:ei([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:ei([Ee.points,Ee.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:ei([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:ei([Ee.common,Ee.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:ei([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:ei([Ee.sprite,Ee.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:ei([Ee.common,Ee.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:ei([Ee.lights,Ee.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Fi.physical={uniforms:ei([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var os={r:0,b:0,g:0},Fp=new Xe,xd=new Fe;xd.set(-1,0,0,0,1,0,0,0,1);function vd(n,e,t,i,r,a){let o=new He(0),c=r===!0?0:1,s,f,m=null,h=0,u=null,x=new WeakMap,b=null;function C(y){let A=y.isScene===!0?y.background:null;if(A&&A.isTexture){let p=A.mapping;(p===ti||p===mi||p===Wn||p===qn)&&y.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(y):A=e.get(A)}return A}function g(y){let A=y.background,p=x.get(y);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},x.set(y,p));let S=y.backgroundBlurriness;if(p.texture!==A||p.version!==A.pmremVersion||p.blurriness!==S){let B=A.image;if(!(B&&(A.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;b===null&&(b=new as(n)),p.renderTarget=b.fromTexture(A,S,p.renderTarget),p.texture!==A&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),A.addEventListener("dispose",p.onTextureDispose),p.texture=A),p.version=A.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function d(y){let A=!1,p=C(y);p===null?R(o,c):p&&p.isColor&&(R(p,1),A=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(y,A){let p=C(A);p&&p.isCubeTexture?(f===void 0&&(f=new pt(new xn(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:ln(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,B,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=p,f.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(A.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(xd),f.material.toneMapped=ke.getTransfer(p.colorSpace)!==it,(m!==p||h!==p.version||u!==n.toneMapping)&&(f.material.needsUpdate=!0,m=p,h=p.version,u=n.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):p&&p.isTexture&&(s===void 0&&(s=new pt(new vn(2,2),new Ht({name:"BackgroundMaterial",uniforms:ln(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),s.geometry.deleteAttribute("normal"),Object.defineProperty(s.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(s)),s.material.uniforms.t2D.value=p,s.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,s.material.toneMapped=ke.getTransfer(p.colorSpace)!==it,p.matrixAutoUpdate===!0&&p.updateMatrix(),s.material.uniforms.uvTransform.value.copy(p.matrix),(m!==p||h!==p.version||u!==n.toneMapping)&&(s.material.needsUpdate=!0,m=p,h=p.version,u=n.toneMapping),s.layers.enableAll(),y.unshift(s,s.geometry,s.material,0,0,null))}function R(y,A){y.getRGB(os,Jo(n)),t.buffers.color.setClear(os.r,os.g,os.b,A,a)}function w(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),s!==void 0&&(s.geometry.dispose(),s.material.dispose(),s=void 0),x=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return o},setClearColor:function(y,A=1){o.set(y),c=A,R(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,R(o,c)},render:d,addToRenderList:E,dispose:w}}function bd(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),a=r,o=!1;function c(O,G,N,H,j){let Z=!1,W=h(O,H,N,G);a!==W&&(a=W,f(a.object)),Z=x(O,H,N,j),Z&&b(O,H,N,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,w(O,G,N,H),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function s(){return n.createVertexArray()}function f(O){return n.bindVertexArray(O)}function m(O){return n.deleteVertexArray(O)}function h(O,G,N,H){let j=H.wireframe===!0,Z=i[G.id];Z===void 0&&(Z={},i[G.id]=Z);let W=O.isInstancedMesh===!0?O.id:0,re=Z[W];re===void 0&&(re={},Z[W]=re);let X=re[N.id];X===void 0&&(X={},re[N.id]=X);let ne=X[j];return ne===void 0&&(ne=u(s()),X[j]=ne),ne}function u(O){let G=[],N=[],H=[];for(let j=0;j<t;j++)G[j]=0,N[j]=0,H[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:N,attributeDivisors:H,object:O,attributes:{},index:null}}function x(O,G,N,H){let j=a.attributes,Z=G.attributes,W=0,re=N.getAttributes();for(let X in re)if(re[X].location>=0){let xe=j[X],_e=Z[X];if(_e===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(_e=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(_e=O.instanceColor)),xe===void 0||xe.attribute!==_e||_e&&xe.data!==_e.data)return!0;W++}return a.attributesNum!==W||a.index!==H}function b(O,G,N,H){let j={},Z=G.attributes,W=0,re=N.getAttributes();for(let X in re)if(re[X].location>=0){let xe=Z[X];xe===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(xe=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(xe=O.instanceColor));let _e={};_e.attribute=xe,xe&&xe.data&&(_e.data=xe.data),j[X]=_e,W++}a.attributes=j,a.attributesNum=W,a.index=H}function C(){let O=a.newAttributes;for(let G=0,N=O.length;G<N;G++)O[G]=0}function g(O){d(O,0)}function d(O,G){let N=a.newAttributes,H=a.enabledAttributes,j=a.attributeDivisors;N[O]=1,H[O]===0&&(n.enableVertexAttribArray(O),H[O]=1),j[O]!==G&&(n.vertexAttribDivisor(O,G),j[O]=G)}function E(){let O=a.newAttributes,G=a.enabledAttributes;for(let N=0,H=G.length;N<H;N++)G[N]!==O[N]&&(n.disableVertexAttribArray(N),G[N]=0)}function R(O,G,N,H,j,Z,W){W===!0?n.vertexAttribIPointer(O,G,N,j,Z):n.vertexAttribPointer(O,G,N,H,j,Z)}function w(O,G,N,H){C();let j=H.attributes,Z=N.getAttributes(),W=G.defaultAttributeValues;for(let re in Z){let X=Z[re];if(X.location>=0){let ne=j[re];if(ne===void 0&&(re==="instanceMatrix"&&O.instanceMatrix&&(ne=O.instanceMatrix),re==="instanceColor"&&O.instanceColor&&(ne=O.instanceColor)),ne!==void 0){let xe=ne.normalized,_e=ne.itemSize,we=e.get(ne);if(we===void 0)continue;let Q=we.buffer,he=we.type,ye=we.bytesPerElement,Re=he===n.INT||he===n.UNSIGNED_INT||ne.gpuType===Xn;if(ne.isInterleavedBufferAttribute){let ve=ne.data,Ue=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,at=ne.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let De=0;De<X.locationSize;De++)d(X.location+De,ve.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let De=0;De<X.locationSize;De++)g(X.location+De);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let De=0;De<X.locationSize;De++)R(X.location+De,_e/X.locationSize,he,xe,Ue*ye,(at+_e/X.locationSize*De)*ye,Re)}else{if(ne.isInstancedBufferAttribute){for(let ve=0;ve<X.locationSize;ve++)d(X.location+ve,ne.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ve=0;ve<X.locationSize;ve++)g(X.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ve=0;ve<X.locationSize;ve++)R(X.location+ve,_e/X.locationSize,he,xe,_e*ye,_e/X.locationSize*ve*ye,Re)}}else if(W!==void 0){let xe=W[re];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(X.location,xe);break;case 3:n.vertexAttrib3fv(X.location,xe);break;case 4:n.vertexAttrib4fv(X.location,xe);break;default:n.vertexAttrib1fv(X.location,xe)}}}}E()}function y(){B();for(let O in i){let G=i[O];for(let N in G){let H=G[N];for(let j in H){let Z=H[j];for(let W in Z)m(Z[W].object),delete Z[W];delete H[j]}}delete i[O]}}function A(O){if(i[O.id]===void 0)return;let G=i[O.id];for(let N in G){let H=G[N];for(let j in H){let Z=H[j];for(let W in Z)m(Z[W].object),delete Z[W];delete H[j]}}delete i[O.id]}function p(O){for(let G in i){let N=i[G];for(let H in N){let j=N[H];if(j[O.id]===void 0)continue;let Z=j[O.id];for(let W in Z)m(Z[W].object),delete Z[W];delete j[O.id]}}}function S(O){for(let G in i){let N=i[G],H=O.isInstancedMesh===!0?O.id:0,j=N[H];if(j!==void 0){for(let Z in j){let W=j[Z];for(let re in W)m(W[re].object),delete W[re];delete j[Z]}delete N[H],Object.keys(N).length===0&&delete i[G]}}}function B(){F(),o=!0,a!==r&&(a=r,f(a.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:B,resetDefaultState:F,dispose:y,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:C,enableAttribute:g,disableUnusedAttributes:E}}function _d(n,e,t){let i;function r(s){i=s}function a(s,f){n.drawArrays(i,s,f),t.update(f,i,1)}function o(s,f,m){m!==0&&(n.drawArraysInstanced(i,s,f,m),t.update(f,i,m))}function c(s,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,f,0,m);let u=0;for(let x=0;x<m;x++)u+=f[x];t.update(u,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=c}function Md(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(p){return!(p!==jt&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(p){let S=p===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Nt&&p!==Ft&&!S&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function s(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",m=s(f);m!==f&&(Ce("WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:s,textureFormatReadable:o,textureTypeReadable:c,precision:f,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:x,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:w,maxSamples:y,samples:A}}function Sd(n){let e=this,t=null,i=0,r=!1,a=!1,o=new Mi,c=new Fe,s={value:null,needsUpdate:!1};this.uniform=s,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let x=h.length!==0||u||i!==0||r;return r=u,i=h.length,x},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=m(h,u,0)},this.setState=function(h,u,x){let b=h.clippingPlanes,C=h.clipIntersection,g=h.clipShadows,d=n.get(h);if(!r||b===null||b.length===0||a&&!g)a?m(null):f();else{let E=a?0:i,R=E*4,w=d.clippingState||null;s.value=w,w=m(b,u,R,x);for(let y=0;y!==R;++y)w[y]=t[y];d.clippingState=w,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=E}};function f(){s.value!==t&&(s.value=t,s.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function m(h,u,x,b){let C=h!==null?h.length:0,g=null;if(C!==0){if(g=s.value,b!==!0||g===null){let d=x+C*4,E=u.matrixWorldInverse;c.getNormalMatrix(E),(g===null||g.length<d)&&(g=new Float32Array(d));for(let R=0,w=x;R!==C;++R,w+=4)o.copy(h[R]).applyMatrix4(E,c),o.normal.toArray(g,w),g[w+3]=o.constant}s.value=g,s.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,g}}var yd=256,Up=3,Ip=20,Ed=256,Td=16,Np=3,Op=new k,Bp=new He,Na=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fr(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:o=256,position:c=Op}=a,s=this._renderer;this._setSize(o);let f=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);let h=s.autoClear,u=s.autoClearColor,x=s.autoClearDepth,b=s.autoClearStencil,C=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,C===null&&(e.background=s.getClearColor(Bp));let g=new _n(i,r,m);return g.position.copy(c),g.update(s,e),s.autoClear=h,s.autoClearColor=u,s.autoClearDepth=x,s.autoClearStencil=b,e.background=C,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yd,sr(e))}_fromTexture(e,t){e.mapping===ti||e.mapping===mi?this._setSize(e.image.length===0?yd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ur(e,!1,!1),i=Math.log2(e)-Up;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ur(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gp(),this._integrationMaterial=zp());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Td);for(let o=0;o<=i;o++){let c=n.lodToRoughness(o,i);if(o>i-Np)a.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let s=c>0?Math.log2(t)+.5*Math.log2(6/(Ed*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=s,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kp());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};function Gp(){return Sn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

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
	`)}function zp(){return Sn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Td}},`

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
	`)}function kp(){return Sn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ip}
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
	`)}function Ad(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,x=!1){return u==null?null:x?o(u):a(u)}function a(u){if(u&&u.isTexture){let x=u.mapping;if(x===Wn||x===qn)if(e.has(u)){let b=e.get(u).texture;return c(b,u.mapping)}else{let b=u.image;if(b&&b.height>0){let C=new Mn(b.height);return C.fromEquirectangularTexture(n,u),e.set(u,C),u.addEventListener("dispose",f),c(C.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let x=u.mapping,b=x===Wn||x===qn,C=x===ti||x===mi;if(b||C){let g=t.get(u),d=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new Na(n)),g=b?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return b&&E&&E.height>0||C&&E&&s(E)?(i===null&&(i=new Na(n)),g=b?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",m),g.texture):null}}}return u}function c(u,x){return x===Wn?u.mapping=ti:x===qn&&(u.mapping=mi),u}function s(u){let x=0,b=6;for(let C=0;C<b;C++)u[C]!==void 0&&x++;return x===b}function f(u){let x=u.target;x.removeEventListener("dispose",f);let b=e.get(x);b!==void 0&&(e.delete(x),b.dispose())}function m(u){let x=u.target;x.removeEventListener("dispose",m);let b=t.get(x);b!==void 0&&(t.delete(x),b.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function wd(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&fi("WebGLRenderer: "+i+" extension not supported."),r}}}function Rd(n,e,t,i){let r={},a=new WeakMap,o=new FinalizationRegistry(b=>delete r[b]);function c(b){s(b.target)}function s(b){b.index!==null&&e.remove(b.index);for(let g in b.attributes)e.remove(b.attributes[g]);b.removeEventListener("dispose",c),delete r[b.id],o.unregister(b);let C=a.get(b);C&&(e.remove(C),a.delete(b)),i.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function f(b,C){return r[C.id]!==void 0||(C.addEventListener("dispose",c),r[C.id]=new WeakRef(C),o.register(C,C.id,C),t.memory.geometries++),C}function m(b){let C=b.attributes;for(let g in C)e.update(C[g],n.ARRAY_BUFFER)}function h(b){let C=b.index,g=b.attributes.position,d=0;if(g===void 0)return;let E=C!==null?C.count:g.count-1,R=g.count>=65535?Mr:_r,w=new R(Math.ceil(E/3)*6,1),y=w.array;if(C!==null){let p=C.array;d=C.version;for(let S=0,B=0;S<E;S+=3){let F=p[S+0],O=p[S+1],G=p[S+2];y[B++]=F,y[B++]=O,y[B++]=O,y[B++]=G,y[B++]=G,y[B++]=F}}else{d=g.version;for(let p=0,S=0;p<E;p+=3){let B=p+0,F=p+1,O=p+2;y[S++]=B,y[S++]=F,y[S++]=F,y[S++]=O,y[S++]=O,y[S++]=B}}w.version=d;let A=a.get(b);A&&e.remove(A),a.set(b,w)}function u(b){let C=a.get(b);if(C){let g=b.index;g!==null&&C.version<g.version&&h(b)}else h(b);return a.get(b)}function x(){for(let b in r){let C=r[b].deref();C!==void 0&&s(C)}}return{get:f,update:m,getWireframeAttribute:u,dispose:x}}function Cd(n,e,t){let i;function r(h){i=h}let a,o;function c(h){a=h.type,o=h.bytesPerElement}function s(h,u){n.drawElements(i,u,a,h*o),t.update(u,i,1)}function f(h,u,x){x!==0&&(n.drawElementsInstanced(i,u,a,h*o,x),t.update(u,i,x))}function m(h,u,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,h,0,x);let C=0;for(let g=0;g<x;g++)C+=u[g];t.update(C,i,1)}this.setMode=r,this.setIndex=c,this.render=s,this.renderInstances=f,this.renderMultiDraw=m}function Pd(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,c){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=c*(a/3);break;case n.LINES:t.lines+=c*(a/2);break;case n.LINE_STRIP:t.lines+=c*(a-1);break;case n.LINE_LOOP:t.lines+=c*a;break;case n.POINTS:t.points+=c*a;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ld(n,e,t){let i=new WeakMap,r=new et;function a(o,c,s){let f=o.morphTargetInfluences,m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,h=m!==void 0?m.length:0,u=i.get(c);if(u===void 0||u.count!==h){let B=function(){p.dispose(),i.delete(c),c.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let x=c.morphAttributes.position!==void 0,b=c.morphAttributes.normal!==void 0,C=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],d=c.morphAttributes.normal||[],E=c.morphAttributes.color||[],R=0;x===!0&&(R=1),b===!0&&(R=2),C===!0&&(R=3);let w=c.attributes.position.count*R,y=1;w>e.maxTextureSize&&(y=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let A=new Float32Array(w*y*4*h),p=new cr(A,w,y,h);p.type=Ft,p.needsUpdate=!0;let S=R*4;for(let F=0;F<h;F++){let O=g[F],G=d[F],N=E[F],H=w*y*4*F;for(let j=0;j<O.count;j++){let Z=j*S;x===!0&&(r.fromBufferAttribute(O,j),A[H+Z+0]=r.x,A[H+Z+1]=r.y,A[H+Z+2]=r.z,A[H+Z+3]=0),b===!0&&(r.fromBufferAttribute(G,j),A[H+Z+4]=r.x,A[H+Z+5]=r.y,A[H+Z+6]=r.z,A[H+Z+7]=0),C===!0&&(r.fromBufferAttribute(N,j),A[H+Z+8]=r.x,A[H+Z+9]=r.y,A[H+Z+10]=r.z,A[H+Z+11]=N.itemSize===4?r.w:1)}}u={count:h,texture:p,size:new Ne(w,y)},i.set(c,u),c.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)s.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let C=0;C<f.length;C++)x+=f[C];let b=c.morphTargetsRelative?1:1-x;s.getUniforms().setValue(n,"morphTargetBaseInfluence",b),s.getUniforms().setValue(n,"morphTargetInfluences",f)}s.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),s.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function Dd(n,e,t,i,r){let a=new WeakMap;function o(f){let m=r.render.frame,h=f.geometry,u=e.get(f,h);if(a.get(u)!==m&&(e.update(u),a.set(u,m)),f.isInstancedMesh&&(f.hasEventListener("dispose",s)===!1&&f.addEventListener("dispose",s),a.get(f)!==m&&(t.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,n.ARRAY_BUFFER),a.set(f,m))),f.isSkinnedMesh){let x=f.skeleton;a.get(x)!==m&&(x.update(),a.set(x,m))}return u}function c(){a=new WeakMap}function s(f){let m=f.target;m.removeEventListener("dispose",s),i.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:o,dispose:c}}var Hp={[Ja]:"LINEAR_TONE_MAPPING",[Za]:"REINHARD_TONE_MAPPING",[Qa]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[to]:"AGX_TONE_MAPPING",[io]:"NEUTRAL_TONE_MAPPING",[eo]:"CUSTOM_TONE_MAPPING"};function Fd(n,e,t,i,r,a){let o=new Xt(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,s=null,f=null,m=new bt;m.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let h=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pt(m,h),x=new is(-1,1,1,-1,0,1),b=null,C=null,g=!1,d,E=null,R=[],w=!1,y=performance.now();this.setSize=function(A,p){o.setSize(A,p),c!==null&&c.setSize(A,p),s!==null&&s.setSize(A,p);for(let S=0;S<R.length;S++){let B=R[S];B.setSize&&B.setSize(A,p)}},this.setEffects=function(A){R=A,w=R.length>0&&R[0].isRenderPass===!0;let p=o.width,S=o.height;R.length>0&&c===null&&(c=new Xt(p,S,{type:kt,depthBuffer:!1,stencilBuffer:!1}),s=new Xt(p,S,{type:kt,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&R.some(F=>F.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&f===null&&(f=new Si(p,S),a===!0&&(f.format=li,f.type=Ui)),o.dispose(),o.depthTexture=B?f:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let F=0;F<R.length;F++){let O=R[F];O.setSize&&O.setSize(p,S),B&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(f)}},this.begin=function(A,p){if(g||A.toneMapping===pi&&R.length===0)return!1;if(E=p,p!==null){let S=p.width,B=p.height;(o.width!==S||o.height!==B)&&this.setSize(S,B)}return w===!1&&A.setRenderTarget(o),d=A.toneMapping,A.toneMapping=pi,!0},this.hasRenderPass=function(){return w},this.end=function(A){A.toneMapping=d,g=!0;let p=performance.now(),S=(p-y)/1e3;y=p;let B=o,F=c;for(let O=0;O<R.length;O++){let G=R[O];G.enabled!==!1&&(G.render(A,F,B,S),G.needsSwap!==!1&&(B=F,F=F===c?s:c))}if(b!==A.outputColorSpace||C!==A.toneMapping){b=A.outputColorSpace,C=A.toneMapping,h.defines={},ke.getTransfer(b)===it&&(h.defines.SRGB_TRANSFER="");let O=Hp[C];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=B.texture,A.setRenderTarget(E),A.render(u,x),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),s!==null&&s.dispose(),f!==null&&f.dispose(),m.dispose(),h.dispose()}}var zd=new xt,kd=new Si(1,1),Hd=new Rr(1),Vd=new cr,Wd=new bo,qd=new wr,Ud=[],Id=[],Nd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function Ir(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Ud[r];if(a===void 0&&(a=new Float32Array(r),Ud[r]=a),e!==0){i.toArray(a,0);for(let o=1,c=0;o!==e;++o)c+=t,n[o].toArray(a,c)}return a}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ss(n,e){let t=Id[e];t===void 0&&(t=new Int32Array(e),Id[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function qp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function Xp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function Kp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Bd.set(i),n.uniformMatrix2fv(this.addr,!1,Bd),Bt(t,i)}}function Yp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Od.set(i),n.uniformMatrix3fv(this.addr,!1,Od),Bt(t,i)}}function jp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Nd.set(i),n.uniformMatrix4fv(this.addr,!1,Nd),Bt(t,i)}}function Jp(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Zp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function Qp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function $p(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function em(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function im(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function nm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function ls(n){return n.version===0&&(n.compareFunction=po,n.needsUpdate=!0),n}function rm(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=ls(kd):a=zd,t.setTexture2D(e||a,r)}function am(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Wd,r)}function om(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ls(Hd):a=qd,t.setTextureCube(e||a,r)}function sm(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Vd,r)}function lm(n){switch(n){case 5126:return Vp;case 35664:return Wp;case 35665:return qp;case 35666:return Xp;case 35674:return Kp;case 35675:return Yp;case 35676:return jp;case 5124:case 35670:return Jp;case 35667:case 35671:return Zp;case 35668:case 35672:return Qp;case 35669:case 35673:return $p;case 5125:return em;case 36294:return tm;case 36295:return im;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return sm}}function cm(n,e){n.uniform1fv(this.addr,e)}function fm(n,e){let t=Ir(e,this.size,2);n.uniform2fv(this.addr,t)}function um(n,e){let t=Ir(e,this.size,3);n.uniform3fv(this.addr,t)}function dm(n,e){let t=Ir(e,this.size,4);n.uniform4fv(this.addr,t)}function hm(n,e){let t=Ir(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function pm(n,e){let t=Ir(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function mm(n,e){let t=Ir(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gm(n,e){n.uniform1iv(this.addr,e)}function xm(n,e){n.uniform2iv(this.addr,e)}function vm(n,e){n.uniform3iv(this.addr,e)}function bm(n,e){n.uniform4iv(this.addr,e)}function _m(n,e){n.uniform1uiv(this.addr,e)}function Mm(n,e){n.uniform2uiv(this.addr,e)}function Sm(n,e){n.uniform3uiv(this.addr,e)}function ym(n,e){n.uniform4uiv(this.addr,e)}function Em(n,e,t){let i=this.cache,r=e.length,a=ss(t,r);Ot(i,a)||(n.uniform1iv(this.addr,a),Bt(i,a));let o;this.type===n.SAMPLER_2D_SHADOW?o=ls(kd):o=zd;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,a[c])}function Tm(n,e,t){let i=this.cache,r=e.length,a=ss(t,r);Ot(i,a)||(n.uniform1iv(this.addr,a),Bt(i,a));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Wd,a[o])}function Am(n,e,t){let i=this.cache,r=e.length,a=ss(t,r);Ot(i,a)||(n.uniform1iv(this.addr,a),Bt(i,a));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ls(Hd):o=qd;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,a[c])}function wm(n,e,t){let i=this.cache,r=e.length,a=ss(t,r);Ot(i,a)||(n.uniform1iv(this.addr,a),Bt(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Vd,a[o])}function Rm(n){switch(n){case 5126:return cm;case 35664:return fm;case 35665:return um;case 35666:return dm;case 35674:return hm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return xm;case 35668:case 35672:return vm;case 35669:case 35673:return bm;case 5125:return _m;case 36294:return Mm;case 36295:return Sm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return wm}}var nl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lm(t.type)}},rl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rm(t.type)}},al=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,o=r.length;a!==o;++a){let c=r[a];c.setValue(e,t[c.id],i)}}},il=/(\w+)(\])?(\[|\.)?/g;function Gd(n,e){n.seq.push(e),n.map[e.id]=e}function Cm(n,e,t){let i=n.name,r=i.length;for(il.lastIndex=0;;){let a=il.exec(i),o=il.lastIndex,c=a[1],s=a[2]==="]",f=a[3];if(s&&(c=c|0),f===void 0||f==="["&&o+2===r){Gd(t,f===void 0?new nl(c,n,e):new rl(c,n,e));break}else{let h=t.map[c];h===void 0&&(h=new al(c),Gd(t,h)),t=h}}}var yn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let c=e.getActiveUniform(t,o),s=e.getUniformLocation(t,c.name);Cm(c,s,this)}let r=[],a=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,o=t.length;a!==o;++a){let c=t[a],s=i[c.id];s.needsUpdate!==!1&&c.setValue(e,s.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function ol(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Pm=37297,Lm=0;function Dm(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=r;o<a;o++){let c=o+1;i.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}var Xd=new Fe;function Fm(n){ke._getMatrix(Xd,ke.workingColorSpace,n);let e=`mat3( ${Xd.elements.map(t=>t.toFixed(4))} )`;switch(ke.getTransfer(n)){case Pn:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let o=/ERROR: 0:(\d+)/.exec(a);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Dm(n.getShaderSource(e),c)}else return a}function Um(n,e){let t=Fm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Im={[Ja]:"Linear",[Za]:"Reinhard",[Qa]:"Cineon",[$a]:"ACESFilmic",[to]:"AgX",[io]:"Neutral",[eo]:"Custom"};function Nm(n,e){let t=Im[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cs=new k;function Om(){ke.getLuminanceCoefficients(cs);let n=cs.x.toFixed(4),e=cs.y.toFixed(4),t=cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function Gm(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function zm(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),o=a.name,c=1;a.type===n.FLOAT_MAT2&&(c=2),a.type===n.FLOAT_MAT3&&(c=3),a.type===n.FLOAT_MAT4&&(c=4),t[o]={type:a.type,location:n.getAttribLocation(e,o),locationSize:c}}return t}function Oa(n){return n!==""}function Yd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var km=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(n){return n.replace(km,Hm)}function Hm(n,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sl(t)}var Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(n){return n.replace(Vm,Wm)}function Wm(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Zd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var qm={[Vn]:"SHADOWMAP_TYPE_PCF",[Tn]:"SHADOWMAP_TYPE_VSM"};function Xm(n){return qm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Km={[mi]:"ENVMAP_MODE_REFRACTION"};function Ym(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Km[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jm={[ja]:"ENVMAP_BLENDING_MULTIPLY",[Bl]:"ENVMAP_BLENDING_MIX",[Gl]:"ENVMAP_BLENDING_ADD"};function Jm(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jm[n.combine]||"ENVMAP_BLENDING_NONE"}function Qd(n,e,t,i){let r=n.getContext(),a=t.defines,o=t.vertexShader,c=t.fragmentShader,s=Xm(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=Ym(t),h=Jm(t),u=Bm(t),x=Gm(a),b=r.createProgram(),C,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Oa).join(`
`),C.length>0&&(C+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(C=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+s:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+s:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?We.tonemapping_pars_fragment:"",t.toneMapping!==pi?Nm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Um("linearToOutputTexel",t.outputColorSpace),Om(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),o=sl(o),o=Yd(o,t),o=jd(o,t),c=sl(c),c=Yd(c,t),c=jd(c,t),o=Jd(o),c=Jd(c),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,C=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,g=["#define varying in",t.glslVersion===ys?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ys?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=d+C+o,R=d+g+c,w=ol(r,r.VERTEX_SHADER,E),y=ol(r,r.FRAGMENT_SHADER,R);r.attachShader(b,w),r.attachShader(b,y),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function A(F){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(b)||"",G=r.getShaderInfoLog(w)||"",N=r.getShaderInfoLog(y)||"",H=O.trim(),j=G.trim(),Z=N.trim(),W=!0,re=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,b,w,y);else{let X=Kd(r,w,"vertex"),ne=Kd(r,y,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+H+`
`+X+`
`+ne)}else H!==""?Ce("WebGLProgram: Program Info Log:",H):(j===""||Z==="")&&(re=!1);re&&(F.diagnostics={runnable:W,programLog:H,vertexShader:{log:j,prefix:C},fragmentShader:{log:Z,prefix:g}})}r.deleteShader(w),r.deleteShader(y),p=new yn(r,b),S=zm(r,b)}let p;this.getUniforms=function(){return p===void 0&&A(this),p};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(b,Pm)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lm++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=y,this}var Zm=0,fs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ll(e),t.set(e,i)),i}},ll=class{constructor(e){this.id=Zm++,this.code=e,this.usedTimes=0}};function Qm(n){return n===xi||n===wn||n===Rn}function $d(n,e,t,i,r,a){let o=new ur,c=new fs,s=new Set,f=[],m=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return s.add(p),p===0?"uv":`uv${p}`}function b(p,S,B,F,O,G){let N=F.fog,H=O.geometry,j=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?F.environment:null,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,W=e.get(p.envMap||j,Z),re=u[p.type],X=i.precision;p.precision!==null&&(X=i.getMaxPrecision(p.precision),X!==p.precision&&Ce("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let ne=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,xe=ne!==void 0?ne.length:0,_e=0;H.morphAttributes.position!==void 0&&(_e=1),H.morphAttributes.normal!==void 0&&(_e=2),H.morphAttributes.color!==void 0&&(_e=3);let we,Q,he,ye;if(re){let me=Fi[re];we=me.vertexShader,Q=me.fragmentShader}else{we=p.vertexShader,Q=p.fragmentShader;let me=c.getVertexShaderStage(p),qe=c.getFragmentShaderStage(p);c.update(p,me,qe),he=me.id,ye=qe.id}let Re=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ue=O.isInstancedMesh===!0,at=O.isBatchedMesh===!0,De=!!p.map,Ye=!!p.matcap,st=!!W,Je=st&&W.isPMREMTexture===!0,Et=!!p.aoMap,Ie=!!p.lightMap,_t=!!p.bumpMap&&p.wireframe===!1,rt=!!p.normalMap,Tt=!!p.displacementMap,Lt=!!p.emissiveMap,Dt=!!p.metalnessMap,Yt=!!p.roughnessMap,Gt=p.anisotropy>0,z=p.clearcoat>0,Wt=p.diffuseRoughness>0,ut=p.dispersion>0,dt=p.retroreflectivity>0,le=p.iridescence>0,St=p.sheen>0,Oe=p.transmission>0,Ge=Gt&&!!p.anisotropyMap,L=z&&!!p.clearcoatMap,_=z&&!!p.clearcoatNormalMap,q=z&&!!p.clearcoatRoughnessMap,ce=Wt&&!!p.diffuseRoughnessMap,$=le&&!!p.iridescenceMap,be=le&&!!p.iridescenceThicknessMap,fe=St&&!!p.sheenColorMap,ee=St&&!!p.sheenRoughnessMap,te=!!p.specularMap,Me=!!p.specularColorMap,Te=!!p.specularIntensityMap,U=Oe&&!!p.transmissionMap,V=Oe&&!!p.thicknessMap,oe=!!p.gradientMap,ue=!!p.alphaMap,ge=p.alphaTest>0,Se=!!p.alphaHash,Be=!!p.extensions,se=pi;p.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(se=n.toneMapping);let ze=Je?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Le={shaderID:re,shaderType:p.type,shaderName:p.name,vertexShader:we,fragmentShader:Q,defines:p.defines,customVertexShaderID:he,customFragmentShaderID:ye,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:at,batchingColor:at&&O._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&O.instanceColor!==null,instancingMorph:Ue&&O.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:De,matcap:Ye,envMap:st,envMapMode:st&&W.mapping,envMapPMREM:Je,envMapMaxLod:Je?ze.length-1:null,envMapSize:Je?ze[0].width:null,aoMap:Et,lightMap:Ie,bumpMap:_t,normalMap:rt,displacementMap:Tt,emissiveMap:Lt,normalMapObjectSpace:rt&&p.normalMapType===Hl,normalMapTangentSpace:rt&&p.normalMapType===Ss,packedNormalMap:rt&&p.normalMapType===Ss&&Qm(p.normalMap.format),metalnessMap:Dt,roughnessMap:Yt,anisotropy:Gt,anisotropyMap:Ge,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:_,clearcoatRoughnessMap:q,diffuseRoughness:Wt,diffuseRoughnessMap:ce,dispersion:ut,retroreflection:dt,iridescence:le,iridescenceMap:$,iridescenceThicknessMap:be,sheen:St,sheenColorMap:fe,sheenRoughnessMap:ee,specularMap:te,specularColorMap:Me,specularIntensityMap:Te,transmission:Oe,transmissionMap:U,thicknessMap:V,gradientMap:oe,opaque:p.transparent===!1&&p.blending===Xi&&p.alphaToCoverage===!1,alphaMap:ue,alphaTest:ge,alphaHash:Se,combine:p.combine,mapUv:De&&x(p.map.channel),aoMapUv:Et&&x(p.aoMap.channel),lightMapUv:Ie&&x(p.lightMap.channel),bumpMapUv:_t&&x(p.bumpMap.channel),normalMapUv:rt&&x(p.normalMap.channel),displacementMapUv:Tt&&x(p.displacementMap.channel),emissiveMapUv:Lt&&x(p.emissiveMap.channel),metalnessMapUv:Dt&&x(p.metalnessMap.channel),roughnessMapUv:Yt&&x(p.roughnessMap.channel),anisotropyMapUv:Ge&&x(p.anisotropyMap.channel),clearcoatMapUv:L&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:_&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&x(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&x(p.diffuseRoughnessMap.channel),iridescenceMapUv:$&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:be&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:ee&&x(p.sheenRoughnessMap.channel),specularMapUv:te&&x(p.specularMap.channel),specularColorMapUv:Me&&x(p.specularColorMap.channel),specularIntensityMapUv:Te&&x(p.specularIntensityMap.channel),transmissionMapUv:U&&x(p.transmissionMap.channel),thicknessMapUv:V&&x(p.thicknessMap.channel),alphaMapUv:ue&&x(p.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(rt||Gt),vertexNormals:!!H.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(De||ue),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||H.attributes.normal===void 0&&rt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:_e,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(me=>me.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:De&&p.map.isVideoTexture===!0&&ke.getTransfer(p.map.colorSpace)===it,decodeVideoTextureEmissive:Lt&&p.emissiveMap.isVideoTexture===!0&&ke.getTransfer(p.emissiveMap.colorSpace)===it,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ct,flipSided:p.side===mt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Be&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&p.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Le.vertexUv1s=s.has(1),Le.vertexUv2s=s.has(2),Le.vertexUv3s=s.has(3),s.clear(),Le}function C(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let B in p.defines)S.push(B),S.push(p.defines[B]);return p.isRawShaderMaterial===!1&&(g(S,p),d(S,p)),S.push(p.customProgramCacheKey),S.join()}function g(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function d(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function E(p){let S=u[p.type],B;if(S){let F=Fi[S];B=Rc.clone(F.uniforms)}else B=p.uniforms;return B}function R(p,S){let B=m.get(S);return B!==void 0?++B.usedTimes:(B=new Qd(n,S,p,r),f.push(B),m.set(S,B)),B}function w(p){if(--p.usedTimes===0){let S=f.indexOf(p);f[S]=f[f.length-1],f.pop(),m.delete(p.cacheKey),p.destroy()}}function y(p){c.remove(p)}function A(){c.dispose()}return{getParameters:b,getProgramCacheKey:C,getUniforms:E,acquireProgram:R,releaseProgram:w,releaseShaderCache:y,programs:f,dispose:A}}function eh(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function r(o,c,s){n.get(o)[c]=s}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function $m(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function th(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ih(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let x=0;return u.isInstancedMesh&&(x+=2),u.isSkinnedMesh&&(x+=1),x}function c(u,x,b,C,g,d){let E=n[e];return E===void 0?(E={id:u.id,object:u,geometry:x,material:b,materialVariant:o(u),groupOrder:C,renderOrder:u.renderOrder,z:g,group:d},n[e]=E):(E.id=u.id,E.object=u,E.geometry=x,E.material=b,E.materialVariant=o(u),E.groupOrder=C,E.renderOrder=u.renderOrder,E.z=g,E.group=d),e++,E}function s(u,x,b,C,g,d,E){E.reversedDepth===!0&&(g=-g);let R=c(u,x,b,C,g,d);b.transmission>0?i.push(R):b.transparent===!0?r.push(R):t.push(R)}function f(u,x,b,C,g,d){let E=c(u,x,b,C,g,d);b.transmission>0?i.unshift(E):b.transparent===!0?r.unshift(E):t.unshift(E)}function m(u,x){t.length>1&&t.sort(u||$m),i.length>1&&i.sort(x||th),r.length>1&&r.sort(x||th)}function h(){for(let u=e,x=n.length;u<x;u++){let b=n[u];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:s,unshift:f,finish:h,sort:m}}function nh(){let n=new WeakMap;function e(i,r){let a=n.get(i),o;return a===void 0?(o=new ih,n.set(i,[o])):r>=a.length?(o=new ih,a.push(o)):o=a[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function eg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new He};break;case"SpotLight":t={position:new k,direction:new k,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function tg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ig=0;function ng(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rh(n){let e=new eg,t=tg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new k,a=new Xe,o=new Xe;function c(f){let m=0,h=0,u=0,x=0,b=0,C=0,g=0,d=0,E=0,R=0,w=0,y=0,A=0,p=0,S=0,B=0;f.sort(ng);for(let O=0,G=f.length;O<G;O++){let N=f[O],H=N.color,j=N.intensity,Z=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===xi?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)m+=H.r*j,h+=H.g*j,u+=H.b*j;else if(N.isSunLight){let re=e.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,ne=t.get(N);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[b]=ne,i.sunShadowMap[b]=W;let xe=X.getViewportCount();for(let _e=0;_e<xe;_e++)i.sunShadowMatrix[C+_e]=X.getMatrix(_e),i.sunShadowCascade[C+_e]=X._cascadeData[_e];C+=xe,b++}i.sun[x]=re,x++}else if(N.isDirectionalLight){let re=e.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,ne=t.get(N);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=N.shadow.matrix,y++}i.directional[g]=re,g++}else if(N.isSpotLight){let re=e.get(N);re.position.setFromMatrixPosition(N.matrixWorld),re.color.copy(H).multiplyScalar(j),re.distance=Z,re.coneCos=Math.cos(N.angle),re.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),re.decay=N.decay,i.spot[E]=re;let X=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,X.updateMatrices(N),N.castShadow&&B++),i.spotLightMatrix[E]=X.matrix,N.castShadow){let ne=t.get(N);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,i.spotShadow[E]=ne,i.spotShadowMap[E]=W,p++}E++}else if(N.isRectAreaLight){let re=e.get(N);re.color.copy(H).multiplyScalar(j),re.halfWidth.set(N.width*.5,0,0),re.halfHeight.set(0,N.height*.5,0),i.rectArea[R]=re,R++}else if(N.isPointLight){let re=e.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity),re.distance=N.distance,re.decay=N.decay,N.castShadow){let X=N.shadow,ne=t.get(N);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,ne.shadowCameraNear=X.camera.near,ne.shadowCameraFar=X.camera.far,i.pointShadow[d]=ne,i.pointShadowMap[d]=W,i.pointShadowMatrix[d]=N.shadow.matrix,A++}i.point[d]=re,d++}else if(N.isHemisphereLight){let re=e.get(N);re.skyColor.copy(N.color).multiplyScalar(j),re.groundColor.copy(N.groundColor).multiplyScalar(j),i.hemi[w]=re,w++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=h,i.ambient[2]=u;let F=i.hash;(F.sunLength!==x||F.directionalLength!==g||F.pointLength!==d||F.spotLength!==E||F.rectAreaLength!==R||F.hemiLength!==w||F.numSunShadows!==b||F.numDirectionalShadows!==y||F.numPointShadows!==A||F.numSpotShadows!==p||F.numSpotMaps!==S)&&(i.sun.length=x,i.directional.length=g,i.spot.length=E,i.rectArea.length=R,i.point.length=d,i.hemi.length=w,i.sunShadow.length=b,i.sunShadowMap.length=b,i.sunShadowMatrix.length=C,i.sunShadowCascade.length=C,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+S-B,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=B,F.sunLength=x,F.directionalLength=g,F.pointLength=d,F.spotLength=E,F.rectAreaLength=R,F.hemiLength=w,F.numSunShadows=b,F.numDirectionalShadows=y,F.numPointShadows=A,F.numSpotShadows=p,F.numSpotMaps=S,i.version=ig++)}function s(f,m){let h=0,u=0,x=0,b=0,C=0,g=0,d=m.matrixWorldInverse;for(let E=0,R=f.length;E<R;E++){let w=f[E];if(w.isSunLight){let y=i.sun[h];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(d),h++}else if(w.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),u++}else if(w.isSpotLight){let y=i.spot[b];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),b++}else if(w.isRectAreaLight){let y=i.rectArea[C];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(d),o.identity(),a.copy(w.matrixWorld),a.premultiply(d),o.extractRotation(a),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),C++}else if(w.isPointLight){let y=i.point[x];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(d),x++}else if(w.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(d),g++}}}return{setup:c,setupView:s,state:i}}function ah(n){let e=new rh(n),t=[],i=[],r=[];function a(h){m.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function c(h){i.push(h)}function s(){e.setup(t),r.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function f(h){e.setupView(t,h)}let m={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:m,setupLights:s,setupLightsView:f,pushLight:o,pushShadow:c}}function oh(n){let e=new WeakMap;function t(r,a=0){let o=e.get(r),c;return o===void 0?(c=new ah(n),e.set(r,[c])):a>=o.length?(c=new ah(n),o.push(c)):c=o[a],c}function i(){e=new WeakMap}return{get:t,dispose:i}}var sh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,lh=`
uniform sampler2D shadow_pass;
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

}
`;var ag=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],og=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],ch=new Xe,Ba=new k,cl=new k;function fh(n,e,t){let i=new sn,r=new Ne,a=new Ne,o=new et,c=new Qo,s=new $o,f={},m=t.maxTextureSize,h={[Ri]:mt,[mt]:Ri,[Ct]:Ct},u=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:sh,fragmentShader:lh}),x=u.clone();x.defines.HORIZONTAL_PASS=1;let b=new bt;b.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new pt(b,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vn;let d=this.type;this.render=function(A,p,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===bl&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vn);let B=n.getRenderTarget(),F=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),G=n.state;G.setBlending(qi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let N=d!==this.type;N&&p.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(j=>j.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,j=A.length;H<j;H++){let Z=A[H],W=Z.shadow;if(W===void 0){Ce("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let re=W.getFrameExtents();r.multiply(re),a.copy(W.mapSize),(r.x>m||r.y>m)&&(r.x>m&&(a.x=Math.floor(m/re.x),r.x=a.x*re.x,W.mapSize.x=a.x),r.y>m&&(a.y=Math.floor(m/re.y),r.y=a.y*re.y,W.mapSize.y=a.y));let X=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||N===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Tn){if(Z.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Xt(r.x,r.y,{format:xi,type:kt,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new Si(r.x,r.y,Ft),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=ii,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=lt,W.map.depthTexture.magFilter=lt}else Z.isPointLight?(W.map=new Mn(r.x),W.map.depthTexture=new Rr(r.x,zt)):(W.map=new Xt(r.x,r.y),W.map.depthTexture=new Si(r.x,r.y,zt)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=ii,this.type===Vn?(W.map.depthTexture.compareFunction=X?ho:uo,W.map.depthTexture.minFilter=Pt,W.map.depthTexture.magFilter=Pt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=lt,W.map.depthTexture.magFilter=lt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);let ne=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,S);let xe=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let _e=0;_e<ne;_e++){let we=W.getCamera(_e);if(Z.isPointLight){let Q=W.camera,he=W.matrix,ye=Z.distance||Q.far;ye!==Q.far&&(Q.far=ye,Q.updateProjectionMatrix()),Ba.setFromMatrixPosition(Z.matrixWorld),Q.position.copy(Ba),cl.copy(Q.position),cl.add(ag[_e]),Q.up.copy(og[_e]),Q.lookAt(cl),Q.updateMatrixWorld(),he.makeTranslation(-Ba.x,-Ba.y,-Ba.z),ch.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ch,Q.coordinateSystem,Q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,_e),n.clear();else{_e===0&&(n.setRenderTarget(W.map),n.clear());let Q=W.getViewport(_e);o.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),G.viewport(o)}i=W.getFrustum(_e),w(p,S,we,Z,xe,this.type)}W.isPointLightShadow!==!0&&this.type===Tn&&E(W,S),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(B,F,O)};function E(A,p){let S=e.update(C);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null?A.mapPass=new Xt(r.x,r.y,{format:xi,type:kt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(p,null,S,u,C,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value.set(A.map.width,A.map.height),x.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(p,null,S,x,C,null)}function R(A,p,S,B){let F=null,O=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)F=O;else if(F=S.isPointLight===!0?s:c,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let G=F.uuid,N=p.uuid,H=f[G];H===void 0&&(H={},f[G]=H);let j=H[N];j===void 0&&(j=F.clone(),H[N]=j,p.addEventListener("dispose",y)),F=j}if(F.visible=p.visible,F.wireframe=p.wireframe,B===Tn?F.side=p.shadowSide!==null?p.shadowSide:p.side:F.side=p.shadowSide!==null?p.shadowSide:h[p.side],F.alphaMap=p.alphaMap,F.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,F.map=p.map,F.clipShadows=p.clipShadows,F.clippingPlanes=p.clippingPlanes,F.clipIntersection=p.clipIntersection,F.displacementMap=p.displacementMap,F.displacementScale=p.displacementScale,F.displacementBias=p.displacementBias,F.wireframeLinewidth=p.wireframeLinewidth,F.linewidth=p.linewidth,S.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let G=n.properties.get(F);G.light=S}return F}function w(A,p,S,B,F,O){if(A.visible===!1)return;if(A.layers.test(F)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===Tn)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let H=e.update(A),j=A.material;if(Array.isArray(j)){let Z=H.groups;for(let W=0,re=Z.length;W<re;W++){let X=Z[W],ne=j[X.materialIndex];if(ne&&ne.visible){let xe=R(A,ne,B,O);A.onBeforeShadow(n,A,p,S,H,xe,X),n.renderBufferDirect(S,null,H,xe,A,X),A.onAfterShadow(n,A,p,S,H,xe,X)}}}else if(j.visible){let Z=R(A,j,B,O);A.onBeforeShadow(n,A,p,S,H,Z,null),n.renderBufferDirect(S,null,H,Z,A,null),A.onAfterShadow(n,A,p,S,H,Z,null)}}let N=A.children;for(let H=0,j=N.length;H<j;H++)w(N[H],p,S,B,F,O)}function y(A){A.target.removeEventListener("dispose",y);for(let S in f){let B=f[S],F=A.target.uuid;F in B&&(B[F].dispose(),delete B[F])}}}function uh(n,e){function t(){let U=!1,V=new et,oe=null,ue=new et(0,0,0,0);return{setMask:function(ge){oe!==ge&&!U&&(n.colorMask(ge,ge,ge,ge),oe=ge)},setLocked:function(ge){U=ge},setClear:function(ge,Se,Be,se,ze){ze===!0&&(ge*=se,Se*=se,Be*=se),V.set(ge,Se,Be,se),ue.equals(V)===!1&&(n.clearColor(ge,Se,Be,se),ue.copy(V))},reset:function(){U=!1,oe=null,ue.set(-1,0,0,0)}}}function i(){let U=!1,V=!1,oe=null,ue=null,ge=null;return{setReversed:function(Se){if(V!==Se){let Be=e.get("EXT_clip_control");Se?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),V=Se;let se=ge;ge=null,this.setClear(se)}},getReversed:function(){return V},setTest:function(Se){Se?ve(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(Se){oe!==Se&&!U&&(n.depthMask(Se),oe=Se)},setFunc:function(Se){if(V&&(Se=tc[Se]),ue!==Se){switch(Se){case Hr:n.depthFunc(n.NEVER);break;case Vr:n.depthFunc(n.ALWAYS);break;case Wr:n.depthFunc(n.LESS);break;case dn:n.depthFunc(n.LEQUAL);break;case qr:n.depthFunc(n.EQUAL);break;case Xr:n.depthFunc(n.GEQUAL);break;case Kr:n.depthFunc(n.GREATER);break;case Yr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Se}},setLocked:function(Se){U=Se},setClear:function(Se){ge!==Se&&(ge=Se,V&&(Se=1-Se),n.clearDepth(Se))},reset:function(){U=!1,oe=null,ue=null,ge=null,V=!1}}}function r(){let U=!1,V=null,oe=null,ue=null,ge=null,Se=null,Be=null,se=null,ze=null;return{setTest:function(Le){U||(Le?ve(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Le){V!==Le&&!U&&(n.stencilMask(Le),V=Le)},setFunc:function(Le,me,qe){(oe!==Le||ue!==me||ge!==qe)&&(n.stencilFunc(Le,me,qe),oe=Le,ue=me,ge=qe)},setOp:function(Le,me,qe){(Se!==Le||Be!==me||se!==qe)&&(n.stencilOp(Le,me,qe),Se=Le,Be=me,se=qe)},setLocked:function(Le){U=Le},setClear:function(Le){ze!==Le&&(n.clearStencil(Le),ze=Le)},reset:function(){U=!1,V=null,oe=null,ue=null,ge=null,Se=null,Be=null,se=null,ze=null}}}let a=new t,o=new i,c=new r,s={},f=new WeakMap,m={},h={},u={},x=new WeakMap,b=[],C=null,g=!1,d=null,E=null,R=null,w=null,y=null,A=null,p=null,S=new He(0,0,0),B=0,F=!1,O=null,G=null,N=null,H=null,j=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,re=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=re>=1):X.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=re>=2);let ne=null,xe={},_e=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),Q=new et().fromArray(_e),he=new et().fromArray(we);function ye(U,V,oe,ue){let ge=new Uint8Array(4),Se=n.createTexture();n.bindTexture(U,Se),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<oe;Be++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(V+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return Se}let Re={};Re[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),c.setClear(0),ve(n.DEPTH_TEST),o.setFunc(dn),rt(!1),Tt(xs),ve(n.CULL_FACE),Ie(qi);function ve(U){m[U]!==!0&&(n.enable(U),m[U]=!0)}function Ue(U){m[U]!==!1&&(n.disable(U),m[U]=!1)}function at(U,V){return U===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===V&&u[n.READ_FRAMEBUFFER]===V?!1:(n.bindFramebuffer(n.FRAMEBUFFER,V),u[n.DRAW_FRAMEBUFFER]=V,u[n.READ_FRAMEBUFFER]=V,!0):u[U]===V?!1:(n.bindFramebuffer(U,V),u[U]=V,!0)}function De(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),u[U]||null}function Ye(U,V){let oe=b,ue=!1;if(U){oe=x.get(V),oe===void 0&&(oe=[],x.set(V,oe));let ge=U.textures;if(oe.length!==ge.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Be=ge.length;Se<Be;Se++)oe[Se]=n.COLOR_ATTACHMENT0+Se;oe.length=ge.length,ue=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,ue=!0);ue&&n.drawBuffers(oe)}function st(U){return C!==U?(n.useProgram(U),C=U,!0):!1}let Je={[un]:n.FUNC_ADD,[Ml]:n.FUNC_SUBTRACT,[Sl]:n.FUNC_REVERSE_SUBTRACT};Je[yl]=n.MIN,Je[El]=n.MAX;let Et={[Tl]:n.ZERO,[Al]:n.ONE,[wl]:n.SRC_COLOR,[Ka]:n.SRC_ALPHA,[Fl]:n.SRC_ALPHA_SATURATE,[Ll]:n.DST_COLOR,[Cl]:n.DST_ALPHA,[Rl]:n.ONE_MINUS_SRC_COLOR,[Ya]:n.ONE_MINUS_SRC_ALPHA,[Dl]:n.ONE_MINUS_DST_COLOR,[Pl]:n.ONE_MINUS_DST_ALPHA,[Ul]:n.CONSTANT_COLOR,[Il]:n.ONE_MINUS_CONSTANT_COLOR,[Nl]:n.CONSTANT_ALPHA,[Ol]:n.ONE_MINUS_CONSTANT_ALPHA};function Ie(U,V,oe,ue,ge,Se,Be,se,ze,Le){if(U===qi){g===!0&&(Ue(n.BLEND),g=!1);return}if(g===!1&&(ve(n.BLEND),g=!0),U!==_l){if(U!==d||Le!==F){if((E!==un||y!==un)&&(n.blendEquation(n.FUNC_ADD),E=un,y=un),Le)switch(U){case Xi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFunc(n.ONE,n.ONE);break;case vs:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bs:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",U);break}else switch(U){case Xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vs:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bs:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",U);break}R=null,w=null,A=null,p=null,S.set(0,0,0),B=0,d=U,F=Le}return}ge=ge||V,Se=Se||oe,Be=Be||ue,(V!==E||ge!==y)&&(n.blendEquationSeparate(Je[V],Je[ge]),E=V,y=ge),(oe!==R||ue!==w||Se!==A||Be!==p)&&(n.blendFuncSeparate(Et[oe],Et[ue],Et[Se],Et[Be]),R=oe,w=ue,A=Se,p=Be),(se.equals(S)===!1||ze!==B)&&(n.blendColor(se.r,se.g,se.b,ze),S.copy(se),B=ze),d=U,F=!1}function _t(U,V){U.side===Ct?Ue(n.CULL_FACE):ve(n.CULL_FACE);let oe=U.side===mt;V&&(oe=!oe),rt(oe),U.blending===Xi&&U.transparent===!1?Ie(qi):Ie(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),a.setMask(U.colorWrite);let ue=U.stencilWrite;c.setTest(ue),ue&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Dt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(U){O!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),O=U)}function Tt(U){U!==xl?(ve(n.CULL_FACE),U!==G&&(U===xs?n.cullFace(n.BACK):U===vl?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),G=U}function Lt(U){U!==N&&(W&&n.lineWidth(U),N=U)}function Dt(U,V,oe){U?(ve(n.POLYGON_OFFSET_FILL),(H!==V||j!==oe)&&(H=V,j=oe,o.getReversed()&&(V=-V,oe=-oe),n.polygonOffset(V,oe))):Ue(n.POLYGON_OFFSET_FILL)}function Yt(U){U?ve(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function Gt(U){U===void 0&&(U=n.TEXTURE0+Z-1),ne!==U&&(n.activeTexture(U),ne=U)}function z(U,V,oe){oe===void 0&&(ne===null?oe=n.TEXTURE0+Z-1:oe=ne);let ue=xe[oe];ue===void 0&&(ue={type:void 0,texture:void 0},xe[oe]=ue),(ue.type!==U||ue.texture!==V)&&(ne!==oe&&(n.activeTexture(oe),ne=oe),n.bindTexture(U,V||Re[U]),ue.type=U,ue.texture=V)}function Wt(){let U=xe[ne];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ut(){try{n.compressedTexImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function dt(){try{n.compressedTexImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function le(){try{n.texSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function St(){try{n.texSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function L(){try{n.texStorage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function _(){try{n.texStorage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function q(){try{n.texImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function ce(){try{n.texImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function $(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function be(U,V){h[U]!==V&&(n.pixelStorei(U,V),h[U]=V)}function fe(U){Q.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function ee(U){he.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),he.copy(U))}function te(U,V){let oe=f.get(V);oe===void 0&&(oe=new WeakMap,f.set(V,oe));let ue=oe.get(U);ue===void 0&&(ue=n.getUniformBlockIndex(V,U.name),n.uniformBlockBinding(V,ue,ue),oe.set(U,ue))}function Me(U,V,oe){let ge=f.get(V).get(U);s[ge]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,oe),s[ge]=oe)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),m={},h={},ne=null,xe={},u={},s={},x=new WeakMap,b=[],C=null,g=!1,d=null,E=null,R=null,w=null,y=null,A=null,p=null,S=new He(0,0,0),B=0,F=!1,O=null,G=null,N=null,H=null,j=null,Q.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),c.reset()}return{buffers:{color:a,depth:o,stencil:c},enable:ve,disable:Ue,bindFramebuffer:at,getBoundFramebuffer:De,drawBuffers:Ye,useProgram:st,setBlending:Ie,setMaterial:_t,setFlipSided:rt,setCullFace:Tt,setLineWidth:Lt,setPolygonOffset:Dt,setScissorTest:Yt,activeTexture:Gt,bindTexture:z,unbindTexture:Wt,compressedTexImage2D:ut,compressedTexImage3D:dt,texImage2D:q,texImage3D:ce,pixelStorei:be,getParameter:$,updateUBOMapping:te,uniformBlockBinding:Me,texStorage2D:L,texStorage3D:_,texSubImage2D:le,texSubImage3D:St,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ge,scissor:fe,viewport:ee,reset:Te}}function dh(n,e,t,i,r,a,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,s=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ne,m=new WeakMap,h=new Set,u,x=new WeakMap,b=new Set,C=new FinalizationRegistry(L=>b.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,_){return g?new OffscreenCanvas(L,_):rr("canvas")}function E(L,_,q){let ce=1,$=Ge(L);if(($.width>q||$.height>q)&&(ce=q/Math.max($.width,$.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let be=Math.floor(ce*$.width),fe=Math.floor(ce*$.height);u===void 0&&(u=d(be,fe));let ee=_?d(be,fe):u;return ee.width=be,ee.height=fe,ee.getContext("2d").drawImage(L,0,0,be,fe),Ce("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+be+"x"+fe+")."),ee}else return"data"in L&&Ce("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),L;return L}function R(L){return L.type===Ft&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(L,_,q,ce,$,be=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let fe;ce&&(fe=e.get("EXT_texture_norm16"),fe||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=_;if(_===n.RED&&(q===n.FLOAT&&(ee=n.R32F),q===n.HALF_FLOAT&&(ee=n.R16F),q===n.UNSIGNED_BYTE&&(ee=n.R8),q===n.UNSIGNED_SHORT&&fe&&(ee=fe.R16_EXT),q===n.SHORT&&fe&&(ee=fe.R16_SNORM_EXT)),_===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.R8UI),q===n.UNSIGNED_SHORT&&(ee=n.R16UI),q===n.UNSIGNED_INT&&(ee=n.R32UI),q===n.BYTE&&(ee=n.R8I),q===n.SHORT&&(ee=n.R16I),q===n.INT&&(ee=n.R32I)),_===n.RG&&(q===n.FLOAT&&(ee=n.RG32F),q===n.HALF_FLOAT&&(ee=n.RG16F),q===n.UNSIGNED_BYTE&&(ee=n.RG8),q===n.UNSIGNED_SHORT&&fe&&(ee=fe.RG16_EXT),q===n.SHORT&&fe&&(ee=fe.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RG8UI),q===n.UNSIGNED_SHORT&&(ee=n.RG16UI),q===n.UNSIGNED_INT&&(ee=n.RG32UI),q===n.BYTE&&(ee=n.RG8I),q===n.SHORT&&(ee=n.RG16I),q===n.INT&&(ee=n.RG32I)),_===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),q===n.UNSIGNED_INT&&(ee=n.RGB32UI),q===n.BYTE&&(ee=n.RGB8I),q===n.SHORT&&(ee=n.RGB16I),q===n.INT&&(ee=n.RGB32I)),_===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),q===n.UNSIGNED_INT&&(ee=n.RGBA32UI),q===n.BYTE&&(ee=n.RGBA8I),q===n.SHORT&&(ee=n.RGBA16I),q===n.INT&&(ee=n.RGBA32I)),_===n.RGB&&(q===n.UNSIGNED_SHORT&&fe&&(ee=fe.RGB16_EXT),q===n.SHORT&&fe&&(ee=fe.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),_===n.RGBA){let te=be?Pn:ke.getTransfer($);q===n.FLOAT&&(ee=n.RGBA32F),q===n.HALF_FLOAT&&(ee=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ee=te===it?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&fe&&(ee=fe.RGBA16_EXT),q===n.SHORT&&fe&&(ee=fe.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function p(L,_){let q;return L?_===null||_===zt||_===Ui?q=n.DEPTH24_STENCIL8:_===Ft?q=n.DEPTH32F_STENCIL8:_===en&&(q=n.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===zt||_===Ui?q=n.DEPTH_COMPONENT24:_===Ft?q=n.DEPTH_COMPONENT32F:_===en&&(q=n.DEPTH_COMPONENT16),q}function S(L,_){return R(L)===!0||L.isFramebufferTexture&&L.minFilter!==lt&&L.minFilter!==Pt?Math.log2(Math.max(_.width,_.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?_.mipmaps.length:1}function B(L){let _=new WeakRef(L);i.get(L).__ref=_,b.add(_),C.register(L,_,_)}function F(L){let _=i.get(L).__ref;_!==void 0&&(b.delete(_),C.unregister(_))}function O(L){N(L.target)}function G(L){H(L.target)}function N(L){L.removeEventListener("dispose",O),F(L),Z(L),L.isVideoTexture&&m.delete(L),L.isHTMLTexture&&h.delete(L)}function H(L){L.removeEventListener("dispose",G),F(L),re(L)}function j(){for(let L of b){let _=L.deref();_!==void 0&&(_.isRenderTarget===!0?H(_):N(_))}b.clear(),h.clear()}function Z(L){let _=i.get(L);if(_.__webglInit===void 0)return;let q=L.source,ce=x.get(q);if(ce){let $=ce[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&W(L),Object.keys(ce).length===0&&x.delete(q)}i.remove(L)}function W(L){let _=i.get(L);n.deleteTexture(_.__webglTexture);let q=L.source,ce=x.get(q);delete ce[_.__cacheKey],o.memory.textures--}function re(L){let _=i.get(L);_.__depthDisposeCallback&&_.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&N(q),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let be=0;be<_.__webglFramebuffer[$].length;be++)n.deleteFramebuffer(_.__webglFramebuffer[$][be]);else n.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)n.deleteFramebuffer(_.__webglFramebuffer[$]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ce=L.textures;for(let $=0,be=ce.length;$<be;$++){let fe=i.get(ce[$]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(ce[$])}i.remove(L)}let X=0;function ne(){X=0}function xe(){return X}function _e(L){X=L}function we(){let L=X;return L>=r.maxTextures&&Ce("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,L}function Q(L){let _=[];return _.push(L.wrapS),_.push(L.wrapT),_.push(L.wrapR||0),_.push(L.magFilter),_.push(L.minFilter),_.push(L.anisotropy),_.push(L.internalFormat),_.push(L.format),_.push(L.type),_.push(L.generateMipmaps),_.push(L.mipmapsAutoUpdate),_.push(L.premultiplyAlpha),_.push(L.flipY),_.push(L.unpackAlignment),_.push(L.colorSpace),_.join()}function he(L,_){let q=i.get(L);if(L.isVideoTexture&&St(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ce=L.image;if(ce===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(q,L,_);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+_)}function ye(L,_){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Ie(q,L,_);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+_)}function Re(L,_){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Ie(q,L,_);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+_)}function ve(L,_){let q=i.get(L);if(L.version>0&&q.__version!==L.version){_t(q,L,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+_)}let Ue={[jr]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[Jr]:n.MIRRORED_REPEAT},at={[lt]:n.NEAREST,[no]:n.NEAREST_MIPMAP_NEAREST,[Ms]:n.NEAREST_MIPMAP_LINEAR,[Pt]:n.LINEAR,[zl]:n.LINEAR_MIPMAP_NEAREST,[gi]:n.LINEAR_MIPMAP_LINEAR},De={[Wl]:n.NEVER,[po]:n.ALWAYS,[ql]:n.LESS,[uo]:n.LEQUAL,[Xl]:n.EQUAL,[ho]:n.GEQUAL,[Kl]:n.GREATER,[Yl]:n.NOTEQUAL};function Ye(L,_){let q=_.magFilter,ce=_.minFilter;if(_.type===Ft&&_.format!==ii&&_.format!==li&&e.has("OES_texture_float_linear")===!1&&((q!==lt||ce!==lt&&ce!==no)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=lt,ce=ce!==lt&&ce!==Pt&&_.mipmaps.length>0?no:lt),n.texParameteri(L,n.TEXTURE_WRAP_S,Ue[_.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ue[_.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ue[_.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,at[q]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,at[ce]),_.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,De[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===lt||_.minFilter!==Ms&&_.minFilter!==gi||_.type===Ft&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function st(L,_){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,_.addEventListener("dispose",O),B(_));let ce=_.source,$=x.get(ce);$===void 0&&($={},x.set(ce,$));let be=Q(_);if(be!==L.__cacheKey){$[be]===void 0&&($[be]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),$[be].usedTimes++;let fe=$[L.__cacheKey];fe!==void 0&&($[L.__cacheKey].usedTimes--,fe.usedTimes===0&&W(_)),L.__cacheKey=be,L.__webglTexture=$[be].texture}return q}function Je(L,_,q){return Math.floor(Math.floor(L/q)/_)}function Et(L,_,q,ce){let be=L.updateRanges;if(be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,q,ce,_.data);else{be.sort((Te,U)=>Te.start-U.start);let fe=0;for(let Te=1;Te<be.length;Te++){let U=be[fe],V=be[Te],oe=U.start+U.count,ue=Je(V.start,_.width,4),ge=Je(U.start,_.width,4);V.start<=oe+1&&ue===ge&&Je(V.start+V.count-1,_.width,4)===ue?U.count=Math.max(U.count,V.start+V.count-U.start):(++fe,be[fe]=V)}be.length=fe+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let Te=0,U=be.length;Te<U;Te++){let V=be[Te],oe=Math.floor(V.start/4),ue=Math.ceil(V.count/4),ge=oe%_.width,Se=Math.floor(oe/_.width),Be=ue,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,ge,Se,Be,se,q,ce,_.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function Ie(L,_,q){let ce=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ce=n.TEXTURE_3D);let $=st(L,_),be=_.source;t.bindTexture(ce,L.__webglTexture,n.TEXTURE0+q);let fe=i.get(be);if(be.version!==fe.__version||$===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let se=ke.getPrimaries(ke.workingColorSpace),ze=_.colorSpace===ci?null:ke.getPrimaries(_.colorSpace),Le=_.colorSpace===ci||se===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let te=E(_.image,!1,r.maxTextureSize);te=Oe(_,te);let Me=a.convert(_.format,_.colorSpace),Te=a.convert(_.type),U=A(_.internalFormat,Me,Te,_.normalized,_.colorSpace,_.isVideoTexture);Ye(ce,_);let V,oe=_.mipmaps,ue=_.isVideoTexture!==!0,ge=fe.__version===void 0||$===!0,Se=be.dataReady,Be=S(_,te);if(_.isDepthTexture)U=p(_.format===li,_.type),ge&&(ue?t.texStorage2D(n.TEXTURE_2D,1,U,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,U,te.width,te.height,0,Me,Te,null));else if(_.isDataTexture)if(oe.length>0){ue&&ge&&t.texStorage2D(n.TEXTURE_2D,Be,U,oe[0].width,oe[0].height);for(let se=0,ze=oe.length;se<ze;se++)V=oe[se],ue?Se&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,V.width,V.height,Me,Te,V.data):t.texImage2D(n.TEXTURE_2D,se,U,V.width,V.height,0,Me,Te,V.data);_.generateMipmaps=!1}else ue?(ge&&t.texStorage2D(n.TEXTURE_2D,Be,U,te.width,te.height),Se&&Et(_,te,Me,Te)):t.texImage2D(n.TEXTURE_2D,0,U,te.width,te.height,0,Me,Te,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ue&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,U,oe[0].width,oe[0].height,te.depth);for(let se=0,ze=oe.length;se<ze;se++)if(V=oe[se],_.format!==jt)if(Me!==null)if(ue){if(Se)if(_.layerUpdates.size>0){let Le=el(V.width,V.height,_.format,_.type);for(let me of _.layerUpdates){let qe=V.data.subarray(me*Le/V.data.BYTES_PER_ELEMENT,(me+1)*Le/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,me,V.width,V.height,1,Me,qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,V.width,V.height,te.depth,Me,V.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,U,V.width,V.height,te.depth,0,V.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,V.width,V.height,te.depth,Me,Te,V.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,U,V.width,V.height,te.depth,0,Me,Te,V.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ue&&ge&&t.texStorage2D(n.TEXTURE_2D,Be,U,oe[0].width,oe[0].height);for(let se=0,ze=oe.length;se<ze;se++)V=oe[se],_.format!==jt?Me!==null?ue?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,V.width,V.height,Me,V.data):t.compressedTexImage2D(n.TEXTURE_2D,se,U,V.width,V.height,0,V.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Se&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,V.width,V.height,Me,Te,V.data):t.texImage2D(n.TEXTURE_2D,se,U,V.width,V.height,0,Me,Te,V.data)}else if(_.isDataArrayTexture)if(ue){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,U,te.width,te.height,te.depth),Se)if(_.layerUpdates.size>0){let se=el(te.width,te.height,_.format,_.type);for(let ze of _.layerUpdates){let Le=te.data.subarray(ze*se/te.data.BYTES_PER_ELEMENT,(ze+1)*se/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ze,te.width,te.height,1,Me,Te,Le)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Me,Te,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,te.width,te.height,te.depth,0,Me,Te,te.data);else if(_.isData3DTexture)ue?(ge&&t.texStorage3D(n.TEXTURE_3D,Be,U,te.width,te.height,te.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Me,Te,te.data)):t.texImage3D(n.TEXTURE_3D,0,U,te.width,te.height,te.depth,0,Me,Te,te.data);else if(_.isFramebufferTexture){if(ge)if(ue)t.texStorage2D(n.TEXTURE_2D,Be,U,te.width,te.height);else{let se=te.width,ze=te.height;for(let Le=0;Le<Be;Le++)t.texImage2D(n.TEXTURE_2D,Le,U,se,ze,0,Me,Te,null),se>>=1,ze>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==se){se.appendChild(te),h.add(_),se.onpaint=qe=>{let ct=qe.changedElements;for(let ui of h)ct.includes(ui.image)&&(ui.needsUpdate=!0)},se.requestPaint();return}let ze;try{ze=se.getElementImageDefaultSize(te)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;se.requestPaint();return}let Le=Math.ceil(ze.width),me=Math.ceil(ze.height);if(Le===0||me===0)return;(ge||L.__width!==Le||L.__height!==me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Le,me,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Le,L.__height=me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:Le,height:me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ue&&ge){let se=Ge(oe[0]);t.texStorage2D(n.TEXTURE_2D,Be,U,se.width,se.height)}for(let se=0,ze=oe.length;se<ze;se++)V=oe[se],ue?Se&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Me,Te,V):t.texImage2D(n.TEXTURE_2D,se,U,Me,Te,V);_.generateMipmaps=!1}else if(ue){if(ge){let se=Ge(te);t.texStorage2D(n.TEXTURE_2D,Be,U,se.width,se.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Te,te)}else t.texImage2D(n.TEXTURE_2D,0,U,Me,Te,te);R(_)&&_.mipmapsAutoUpdate===!0&&w(ce),fe.__version=be.version,_.onUpdate&&_.onUpdate(_)}L.__version=_.version}function _t(L,_,q){if(_.image.length!==6)return;let ce=st(L,_),$=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);let be=i.get($);if($.version!==be.__version||ce===!0){t.activeTexture(n.TEXTURE0+q);let fe=ke.getPrimaries(ke.workingColorSpace),ee=_.colorSpace===ci?null:ke.getPrimaries(_.colorSpace),te=_.colorSpace===ci||fe===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Me=_.isCompressedTexture||_.image[0].isCompressedTexture,Te=_.image[0]&&_.image[0].isDataTexture,U=[];for(let me=0;me<6;me++)!Me&&!Te?U[me]=E(_.image[me],!0,r.maxCubemapSize):U[me]=Te?_.image[me].image:_.image[me],U[me]=Oe(_,U[me]);let V=U[0],oe=a.convert(_.format,_.colorSpace),ue=a.convert(_.type),ge=A(_.internalFormat,oe,ue,_.normalized,_.colorSpace),Se=_.isVideoTexture!==!0,Be=be.__version===void 0||ce===!0,se=$.dataReady,ze=S(_,V);Ye(n.TEXTURE_CUBE_MAP,_);let Le;if(_.isDepthTexture){if(ge=p(_.format===li,_.type),Be)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,V.width,V.height);else for(let me=0;me<6;me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ge,V.width,V.height,0,oe,ue,null)}else if(Me){Se&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,ge,V.width,V.height);for(let me=0;me<6;me++){Le=U[me].mipmaps;for(let qe=0;qe<Le.length;qe++){let ct=Le[qe];_.format!==jt?oe!==null?Se?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,0,0,ct.width,ct.height,oe,ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,ge,ct.width,ct.height,0,ct.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,0,0,ct.width,ct.height,oe,ue,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,ge,ct.width,ct.height,0,oe,ue,ct.data)}}}else{if(Le=_.mipmaps,Se&&Be){Le.length>0&&ze++;let me=Ge(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,ge,me.width,me.height)}for(let me=0;me<6;me++)if(Te){Se?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,U[me].width,U[me].height,oe,ue,U[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ge,U[me].width,U[me].height,0,oe,ue,U[me].data);for(let qe=0;qe<Le.length;qe++){let ui=Le[qe].image[me].image;Se?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,0,0,ui.width,ui.height,oe,ue,ui.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,ge,ui.width,ui.height,0,oe,ue,ui.data)}}else{Se?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,oe,ue,U[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ge,oe,ue,U[me]);for(let qe=0;qe<Le.length;qe++){let ct=Le[qe];Se?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,0,0,oe,ue,ct.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,ge,oe,ue,ct.image[me])}}}R(_)&&_.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),be.__version=$.version,_.onUpdate&&_.onUpdate(_)}L.__version=_.version}function rt(L,_,q,ce,$,be){let fe=a.convert(q.format,q.colorSpace),ee=a.convert(q.type),te=A(q.internalFormat,fe,ee,q.normalized,q.colorSpace),Me=i.get(_),Te=i.get(q);if(Te.__renderTarget=_,!Me.__hasExternalTextures){let U=Math.max(1,_.width>>be),V=Math.max(1,_.height>>be);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,be,te,U,V,_.depth,0,fe,ee,null):t.texImage2D($,be,te,U,V,0,fe,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),le(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,$,Te.__webglTexture,0,dt(_)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,$,Te.__webglTexture,be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(L,_,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),_.depthBuffer){let ce=_.depthTexture,$=ce&&ce.isDepthTexture?ce.type:null,be=p(_.stencilBuffer,$),fe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(_)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(_),be,_.width,_.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(_),be,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,be,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,L)}else{let ce=_.textures;for(let $=0;$<ce.length;$++){let be=ce[$],fe=a.convert(be.format,be.colorSpace),ee=a.convert(be.type),te=A(be.internalFormat,fe,ee,be.normalized,be.colorSpace);le(_)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(_),te,_.width,_.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(_),te,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,te,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(L,_,q){let ce=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(_.depthTexture);$.__renderTarget=_;let be=ce?_.depthTexture.image[0]:_.depthTexture.image;(!$.__webglTexture||be.width!==_.width||be.height!==_.height)&&(be.width=_.width,be.height=_.height,_.depthTexture.needsUpdate=!0),ce?ve(_.depthTexture,0):he(_.depthTexture,0);let fe=$.__webglTexture,ee=dt(_),te=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,Me=_.depthTexture.format===li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===ii)le(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,te,fe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,Me,te,fe,0);else if(_.depthTexture.format===li)le(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,te,fe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,Me,te,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(L){let _=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ce){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ce.removeEventListener("dispose",$)};ce.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=ce}if(L.depthTexture&&!_.__autoAllocateDepthBuffer)if(q)for(let ce=0;ce<6;ce++)Lt(_.__webglFramebuffer[ce],L,ce);else L.texture.mipmaps.length>0?Lt(_.__webglFramebuffer[0],L,0):Lt(_.__webglFramebuffer,L,0);else if(q){_.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ce]),_.__webglDepthbuffer[ce]===void 0)_.__webglDepthbuffer[ce]=n.createRenderbuffer(),Tt(_.__webglDepthbuffer[ce],L,!1);else{let $=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=_.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,be)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Tt(_.__webglDepthbuffer,L,!1);else{let $=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(L,_,q){let ce=i.get(L);_!==void 0&&rt(ce.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Dt(L)}function Gt(L){let _=L.texture,q=i.get(L),ce=i.get(_);L.addEventListener("dispose",G),B(L);let $=L.textures,be=L.isWebGLCubeRenderTarget===!0,fe=$.length>1;if(fe||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=_.version,o.memory.textures++),be){q.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0){q.__webglFramebuffer[ee]=[];for(let te=0;te<_.mipmaps.length;te++)q.__webglFramebuffer[ee][te]=n.createFramebuffer()}else q.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(_.mipmaps.length>0){q.__webglFramebuffer=[];for(let ee=0;ee<_.mipmaps.length;ee++)q.__webglFramebuffer[ee]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(fe)for(let ee=0,te=$.length;ee<te;ee++){let Me=i.get($[ee]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&le(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ee=0;ee<$.length;ee++){let te=$[ee];q.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ee]);let Me=a.convert(te.format,te.colorSpace),Te=a.convert(te.type),U=A(te.internalFormat,Me,Te,te.normalized,te.colorSpace,L.isXRRenderTarget===!0),V=dt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,U,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,q.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,_);for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)rt(q.__webglFramebuffer[ee][te],L,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else rt(q.__webglFramebuffer[ee],L,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);R(_)?w(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let ee=0,te=$.length;ee<te;ee++){let Me=$[ee],Te=i.get(Me),U=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Te.__webglTexture),Ye(U,Me),rt(q.__webglFramebuffer,L,Me,n.COLOR_ATTACHMENT0+ee,U,0),R(Me)&&w(U)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ce.__webglTexture),Ye(ee,_),_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)rt(q.__webglFramebuffer[te],L,_,n.COLOR_ATTACHMENT0,ee,te);else rt(q.__webglFramebuffer,L,_,n.COLOR_ATTACHMENT0,ee,0);R(_)?w(ee):_.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Dt(L)}function z(L){let _=L.textures;for(let q=0,ce=_.length;q<ce;q++){let $=_[q];if(R($)&&$.mipmapsAutoUpdate===!0){let be=y(L),fe=i.get($).__webglTexture;t.bindTexture(be,fe),w(be),t.unbindTexture()}}}let Wt=[];function ut(L){if(L.samples>0){if(le(L)===!1){let _=L.textures,q=L.width,ce=L.height,$=n.COLOR_BUFFER_BIT,be=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(L),ee=_.length>1;if(ee)for(let Me=0;Me<_.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Me=0;Me<_.length;Me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Me]);let Te=i.get(_[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,q,ce,0,0,q,ce,$,n.NEAREST),s===!0&&(Wt.length=0,Wt.push(n.COLOR_ATTACHMENT0+Me),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Wt.push(be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let Me=0;Me<_.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Me]);let Te=i.get(_[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,Te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&s){let _=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function dt(L){return Math.min(r.maxSamples,L.samples)}function le(L){let _=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function St(L){let _=o.render.frame;m.get(L)!==_&&(m.set(L,_),L.update())}function Oe(L,_){let q=L.colorSpace,ce=L.format,$=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Cn&&q!==ci&&(ke.getTransfer(q)===it?(ce!==jt||$!==Nt)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",q)),_}function Ge(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(f.width=L.naturalWidth||L.width,f.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(f.width=L.displayWidth,f.height=L.displayHeight):(f.width=L.width,f.height=L.height),f}this.allocateTextureUnit=we,this.resetTextureUnits=ne,this.getTextureUnits=xe,this.setTextureUnits=_e,this.setTexture2D=he,this.setTexture2DArray=ye,this.setTexture3D=Re,this.setTextureCube=ve,this.rebindTextures=Yt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=le,this.dispose=j}function hh(n,e){function t(i,r=ci){let a,o=ke.getTransfer(r);if(i===Nt)return n.UNSIGNED_BYTE;if(i===Kn)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yn)return n.UNSIGNED_SHORT_5_5_5_1;if(i===oo)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===so)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ro)return n.BYTE;if(i===ao)return n.SHORT;if(i===en)return n.UNSIGNED_SHORT;if(i===Xn)return n.INT;if(i===zt)return n.UNSIGNED_INT;if(i===Ft)return n.FLOAT;if(i===kt)return n.HALF_FLOAT;if(i===lo)return n.ALPHA;if(i===co)return n.RGB;if(i===jt)return n.RGBA;if(i===ii)return n.DEPTH_COMPONENT;if(i===li)return n.DEPTH_STENCIL;if(i===jn)return n.RED;if(i===Jn)return n.RED_INTEGER;if(i===xi)return n.RG;if(i===Zn)return n.RG_INTEGER;if(i===Qn)return n.RGBA_INTEGER;if(i===$n||i===er||i===tr||i===ir)if(o===it)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===$n)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===er)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ir)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===$n)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===er)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ir)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zr||i===Qr||i===$r||i===ea)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Zr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$r)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ea)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ta||i===ia||i===na||i===ra||i===aa||i===wn||i===oa)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ta||i===ia)return o===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===na)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ra)return a.COMPRESSED_R11_EAC;if(i===aa)return a.COMPRESSED_SIGNED_R11_EAC;if(i===wn)return a.COMPRESSED_RG11_EAC;if(i===oa)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sa||i===la||i===ca||i===fa||i===ua||i===da||i===ha||i===pa||i===ma||i===ga||i===xa||i===va||i===ba||i===_a)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===sa)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===la)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ca)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fa)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ua)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===da)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ha)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pa)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ma)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ga)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xa)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===va)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ba)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_a)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ma||i===Sa||i===ya)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Ma)return o===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sa)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ya)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ea||i===Ta||i===Rn||i===Aa)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ea)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ta)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rn)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Aa)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ui?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`,us=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ht({vertexShader:sg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var ds=class extends Jt{constructor(e,t){super();let i=this,r=null,a=1,o=null,c="local-floor",s=1,f=null,m=null,h=null,u=null,x=null,b=null,C=typeof XRWebGLBinding<"u",g=new us,d={},E=t.getContextAttributes(),R=null,w=null,y=[],A=[],p=new Ne,S=null,B=null,F=new Vt;F.viewport=new et;let O=new Vt;O.viewport=new et;let G=[F,O],N=new ns,H=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let he=y[Q];return he===void 0&&(he=new pr,y[Q]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Q){let he=y[Q];return he===void 0&&(he=new pr,y[Q]=he),he.getGripSpace()},this.getHand=function(Q){let he=y[Q];return he===void 0&&(he=new pr,y[Q]=he),he.getHandSpace()};function Z(Q){let he=A.indexOf(Q.inputSource);if(he===-1)return;let ye=y[he];ye!==void 0&&(ye.update(Q.inputSource,Q.frame,f||o),ye.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",re);for(let Q=0;Q<y.length;Q++){let he=A[Q];he!==null&&(A[Q]=null,y[Q].disconnect(he))}H=null,j=null,g.reset();for(let Q in d)delete d[Q];if(e.setRenderTarget(R),x=null,u=null,h=null,r=null,w=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),B!==null){let Q=B.camera;Q.fov=B.fov,Q.zoom=B.zoom,Q.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){c=Q,i.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(Q){f=Q},this.getBaseLayer=function(){return u!==null?u:x},this.getBinding=function(){return h===null&&C&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",W),r.addEventListener("inputsourceschange",re),E.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Re=null,ve=null;E.depth&&(ve=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=E.stencil?li:ii,Re=E.stencil?Ui:zt);let Ue={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(Ue),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Xt(u.textureWidth,u.textureHeight,{format:jt,type:Nt,depthTexture:new Si(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ye={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:a};x=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new Xt(x.framebufferWidth,x.framebufferHeight,{format:jt,type:Nt,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(s),f=null,o=await r.requestReferenceSpace(c),we.setContext(r),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(Q){for(let he=0;he<Q.removed.length;he++){let ye=Q.removed[he],Re=A.indexOf(ye);Re>=0&&(A[Re]=null,y[Re].disconnect(ye))}for(let he=0;he<Q.added.length;he++){let ye=Q.added[he],Re=A.indexOf(ye);if(Re===-1){for(let Ue=0;Ue<y.length;Ue++)if(Ue>=A.length){A.push(ye),Re=Ue;break}else if(A[Ue]===null){A[Ue]=ye,Re=Ue;break}if(Re===-1)break}let ve=y[Re];ve&&ve.connect(ye)}}function X(Q,he){he===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(he.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let he=Q.near,ye=Q.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),N.near=O.near=F.near=he,N.far=O.far=F.far=ye,(H!==N.near||j!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,j=N.far),N.layers.mask=Q.layers.mask|6,F.layers.mask=N.layers.mask&-5,O.layers.mask=N.layers.mask&-3;let Re=Q.parent,ve=N.cameras;X(N,Re);for(let Ue=0;Ue<ve.length;Ue++)X(ve[Ue],Re);N.projectionMatrix.copy(F.projectionMatrix),N.projectionMatrixInverse.copy(F.projectionMatrixInverse),B===null&&Q.isPerspectiveCamera&&(B={camera:Q,fov:Q.fov,zoom:Q.zoom}),ne(Q,N,Re)};function ne(Q,he,ye){ye===null?Q.matrix.copy(he.matrixWorld):(Q.matrix.copy(ye.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(he.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(he.projectionMatrix),Q.projectionMatrixInverse.copy(he.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Dn*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&x===null))return s},this.setFoveation=function(Q){s=Q,u!==null&&(u.fixedFoveation=Q),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Q){return d[Q]};let xe=null;function _e(Q,he){if(m=he.getViewerPose(f||o),b=he,m!==null){let ye=m.views;x!==null&&(e.setRenderTargetFramebuffer(w,x.framebuffer),e.setRenderTarget(w));let Re=!1;ye.length!==N.cameras.length&&(N.cameras.length=0,Re=!0);for(let De=0;De<ye.length;De++){let Ye=ye[De],st=null;if(x!==null)st=x.getViewport(Ye);else{let Et=h.getViewSubImage(u,Ye);st=Et.viewport,De===0&&(e.setRenderTargetTextures(w,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(w))}let Je=G[De];Je===void 0&&(Je=new Vt,Je.layers.enable(De),Je.viewport=new et,G[De]=Je),Je.matrix.fromArray(Ye.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(Ye.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(st.x,st.y,st.width,st.height),De===0&&(N.matrix.copy(Je.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Re===!0&&N.cameras.push(Je)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&C){h=i.getBinding();let De=h.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&g.init(De,r.renderState)}if(ve&&ve.includes("camera-access")&&C){e.state.unbindTexture(),h=i.getBinding();for(let De=0;De<ye.length;De++){let Ye=ye[De].camera;if(Ye){let st=d[Ye];st||(st=new Cr,d[Ye]=st);let Je=h.getCameraImage(Ye);st.sourceTexture=Je}}}}for(let ye=0;ye<y.length;ye++){let Re=A[ye],ve=y[ye];Re!==null&&ve!==void 0&&ve.update(Re,he,f||o)}xe&&xe(Q,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),b=null}let we=new rs;we.setAnimationLoop(_e),this.setAnimationLoop=function(Q){xe=Q},this.dispose=function(){}}};var cg=new Xe,ph=new Fe;ph.set(-1,0,0,0,1,0,0,0,1);function mh(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Jo(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,E,R,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(g,d):d.isMeshLambertMaterial?(a(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(g,d),h(g,d)):d.isMeshPhongMaterial?(a(g,d),m(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(g,d),u(g,d),d.isMeshPhysicalMaterial&&x(g,d,w)):d.isMeshMatcapMaterial?(a(g,d),b(g,d)):d.isMeshDepthMaterial?a(g,d):d.isMeshDistanceMaterial?(a(g,d),C(g,d)):d.isMeshNormalMaterial?a(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&c(g,d)):d.isPointsMaterial?s(g,d,E,R):d.isSpriteMaterial?f(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===mt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===mt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let E=e.get(d),R=E.envMap,w=E.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ph),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function c(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function s(g,d,E,R){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*E,g.scale.value=R*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function f(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function m(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function x(g,d,E){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===mt&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,d){d.matcap&&(g.matcap.value=d.matcap)}function C(g,d){let E=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function gh(n,e,t,i){let r={},a={};function o(E,R){let w=R.program;i.uniformBlockBinding(E,w,r[E.id])}function c(E,R){let w=r[E.id];w===void 0&&(b(E),w=s(E),r[E.id]=w,E.addEventListener("dispose",g));let y=R.program;i.updateUBOMapping(E,y);let A=e.render.frame;a[E.id]!==A&&(f(E),a[E.id]=A)}function s(E){let R=n.createBuffer(),w=E.__size,y=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,w,y),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function f(E){let R=r[E.id],w=E.uniforms,y=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let A=0,p=w.length;A<p;A++){let S=w[A];if(Array.isArray(S))for(let B=0,F=S.length;B<F;B++)m(S[B],A,B,y);else m(S,A,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(E,R,w,y){if(u(E,R,w,y)===!0){let A=E.__offset,p=E.value;if(Array.isArray(p)){let S=0;for(let B=0;B<p.length;B++){let F=p[B],O=C(F,!0);h(F,E.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,E.__data)}}function h(E,R,w){typeof E=="number"||typeof E=="boolean"?R[w]=E:E.isMatrix3?(R[w]=E.elements[0],R[w+1]=E.elements[1],R[w+2]=E.elements[2],R[w+3]=0,R[w+4]=E.elements[3],R[w+5]=E.elements[4],R[w+6]=E.elements[5],R[w+7]=0,R[w+8]=E.elements[6],R[w+9]=E.elements[7],R[w+10]=E.elements[8],R[w+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-w),w):E.toArray(R,w)}function u(E,R,w,y){let A=E.value,p=R+"_"+w;if(Array.isArray(A)){y[p]===void 0&&(y[p]=[]);let S=y[p],B=!1;for(let F=0;F<A.length;F++)x(A[F],S,F)===!0&&(B=!0);return B}return x(A,y,p)}function x(E,R,w){if(R[w]===void 0)return typeof E=="number"||typeof E=="boolean"?R[w]=E:ArrayBuffer.isView(E)?R[w]=E.slice():R[w]=E.clone(),!0;{let y=R[w];if(typeof E=="number"||typeof E=="boolean"){if(y!==E)return R[w]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(y.equals(E)===!1)return y.copy(E),!0}}return!1}function b(E){let R=E.uniforms,w=0,y=16;for(let p=0,S=R.length;p<S;p++){let B=Array.isArray(R[p])?R[p]:[R[p]];for(let F=0,O=B.length;F<O;F++){let G=B[F],N=Array.isArray(G.value)?G.value:[G.value],H=Array.isArray(R[p])||Array.isArray(G.value),j=w;for(let W=0,re=N.length;W<re;W++){let X=N[W],ne=C(X,H),xe=w%y,_e=xe%ne.boundary,we=xe+_e;w+=_e,we!==0&&y-we<ne.storage&&(w+=y-we),W===0&&(j=w),w+=ne.storage}let Z=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new Z((w-j)/Float32Array.BYTES_PER_ELEMENT),G.__offset=j}}let A=w%y;return A>0&&(w+=y-A),E.__size=w,E.__cache={},this}function C(E,R){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=16,w.storage=48):E.isMatrix4?(w.boundary=16,w.storage=64):E.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(w.boundary=16,w.storage=E.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(E){let R=E.target;R.removeEventListener("dispose",g),n.deleteBuffer(r[R.id]),delete r[R.id],delete a[R.id]}function d(){for(let E in r)n.deleteBuffer(r[E]);r={},a={}}return{bind:o,update:c,dispose:d}}var fg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function xh(){return Ji===null&&(Ji=new Er(fg,16,16,xi,kt),Ji.name="DFG_LUT",Ji.minFilter=Pt,Ji.magFilter=Pt,Ji.wrapS=si,Ji.wrapT=si,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Ga=class{constructor(e={}){let{canvas:t=Ql(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:x=Nt}=e;this.isWebGLRenderer=!0;let b;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=i.getContextAttributes().alpha}else b=o;let C=x,g=new Set([Qn,Zn,Jn]),d=new Set([Nt,zt,en,Ui,Kn,Yn]),E=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,A=null,p=[],S=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,O=!1,G=null,N=null,H=null,j=null;this._outputColorSpace=ni;let Z=0,W=0,re=null,X=-1,ne=null,xe=new et,_e=new et,we=null,Q=new He(0),he=0,ye=t.width,Re=t.height,ve=1,Ue=null,at=null,De=new et(0,0,ye,Re),Ye=new et(0,0,ye,Re),st=!1,Je=new sn,Et=new Wo,Ie=!1,_t=!1,rt=new Xe,Tt=new k,Lt=new et,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function Gt(){return re===null?ve:1}let z=i;function Wt(l,v){return t.getContext(l,v)}let ut,dt,le,St,Oe,Ge,L,_,q,ce,$,be,fe,ee,te,Me,Te,U,V,oe,ue,ge,Se;try{let l={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:s,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",me,!1),z===null){let v="webgl2";if(z=Wt(v,l),z===null)throw Wt(v)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(l){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Qe("WebGLRenderer: "+l.message),l}function Be(){ut=new wd(z),ut.init(),ue=new hh(z,ut),dt=new Md(z,ut,e,ue),le=new uh(z,ut),dt.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),N=z.createFramebuffer(),H=z.createFramebuffer(),j=z.createFramebuffer(),St=new Pd(z),Oe=new eh,Ge=new dh(z,ut,le,Oe,dt,ue,St),L=new Ad(F),_=new Fc(z),ge=new bd(z,_),q=new Rd(z,_,St,ge),ce=new Dd(z,q,_,ge,St),U=new Ld(z,dt,Ge),te=new Sd(Oe),$=new $d(F,L,ut,dt,ge,te),be=new mh(F,Oe),fe=new nh,ee=new oh(ut),Te=new vd(F,L,le,ce,b,s),Me=new fh(F,ce,dt),Se=new gh(z,St,dt,le),V=new _d(z,ut,St),oe=new Cd(z,ut,St),St.programs=$.programs,F.capabilities=dt,F.extensions=ut,F.properties=Oe,F.renderLists=fe,F.shadowMap=Me,F.state=le,F.info=St}C!==Nt&&(B=new Fd(C,t.width,t.height,c,r,a));let se=new ds(F,z);this.xr=se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let l=ut.get("WEBGL_lose_context");l&&l.loseContext()},this.forceContextRestore=function(){let l=ut.get("WEBGL_lose_context");l&&l.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(l){l===void 0||l===ve||(ve=l,this.setSize(ye,Re,!1))},this.getSize=function(l){return l.set(ye,Re)},this.setSize=function(l,v,P=!0){if(se.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=l,Re=v,t.width=Math.floor(l*ve),t.height=Math.floor(v*ve),P===!0&&(t.style.width=l+"px",t.style.height=v+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,l,v)},this.getDrawingBufferSize=function(l){return l.set(ye*ve,Re*ve).floor()},this.setDrawingBufferSize=function(l,v,P){ye=l,Re=v,ve=P,t.width=Math.floor(l*P),t.height=Math.floor(v*P),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,l,v)},this.setEffects=function(l){if(C===Nt){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(l){for(let v=0;v<l.length;v++)if(l[v].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(l||[])},this.getCurrentViewport=function(l){return l.copy(xe)},this.getViewport=function(l){return l.copy(De)},this.setViewport=function(l,v,P,M){l.isVector4?De.set(l.x,l.y,l.z,l.w):De.set(l,v,P,M),le.viewport(xe.copy(De).multiplyScalar(Gt()).round())},this.getScissor=function(l){return l.copy(Ye)},this.setScissor=function(l,v,P,M){l.isVector4?Ye.set(l.x,l.y,l.z,l.w):Ye.set(l,v,P,M),le.scissor(_e.copy(Ye).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(l){le.setScissorTest(st=l)},this.setOpaqueSort=function(l){Ue=l},this.setTransparentSort=function(l){at=l},this.getClearColor=function(l){return l.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(l=!0,v=!0,P=!0){let M=0;if(l){let D=!1;if(re!==null){let I=re.texture.format;D=g.has(I)}if(D){let I=re.texture.type,Y=d.has(I),K=Te.getClearColor(),J=Te.getClearAlpha(),ae=K.r,ie=K.g,de=K.b;Y?(E[0]=ae,E[1]=ie,E[2]=de,E[3]=J,z.clearBufferuiv(z.COLOR,0,E)):(R[0]=ae,R[1]=ie,R[2]=de,R[3]=J,z.clearBufferiv(z.COLOR,0,R))}else M|=z.COLOR_BUFFER_BIT}v&&(M|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),P&&(M|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M!==0&&z.clear(M)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(l){l.setRenderer(this),G=l},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",me,!1),B!==null&&B.dispose(),Te.dispose(),fe.dispose(),ee.dispose(),Ge.dispose(),Oe.dispose(),L.dispose(),ce.dispose(),q.dispose(),ge.dispose(),Se.dispose(),$.dispose(),se.dispose(),se.removeEventListener("sessionstart",Wa),se.removeEventListener("sessionend",fn),Qi.stop()};function ze(l){l.preventDefault(),Es("WebGLRenderer: Context Lost."),O=!0}function Le(){Es("WebGLRenderer: Context Restored."),O=!1;let l=St.autoReset,v=Me.enabled,P=Me.autoUpdate,M=Me.needsUpdate,D=Me.type;Be(),St.autoReset=l,Me.enabled=v,Me.autoUpdate=P,Me.needsUpdate=M,Me.type=D}function me(l){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",l.statusMessage)}function qe(l){let v=l.target;v.removeEventListener("dispose",qe),ct(v)}function ct(l){ui(l),Oe.remove(l)}function ui(l){let v=Oe.get(l).programs;v!==void 0&&(v.forEach(function(P){$.releaseProgram(P)}),(l.isShaderMaterial||l.isNodeMaterial)&&$.releaseShaderCache(l))}this.renderBufferDirect=function(l,v,P,M,D,I){v===null&&(v=Dt);let Y=D.isMesh&&D.matrixWorld.determinantAffine()<0,K=qa(l,v,P,M,D);le.setMaterial(M,Y);let J=P.index,ae=1;if(M.wireframe===!0){if(J=q.getWireframeAttribute(P),J===void 0)return;ae=2}let ie=P.drawRange,de=P.attributes.position,pe=ie.start*ae,Pe=(ie.start+ie.count)*ae;I!==null&&(pe=Math.max(pe,I.start*ae),Pe=Math.min(Pe,(I.start+I.count)*ae)),J!==null?(pe=Math.max(pe,0),Pe=Math.min(Pe,J.count)):de!=null&&(pe=Math.max(pe,0),Pe=Math.min(Pe,de.count));let je=Pe-pe;if(je<0||je===1/0)return;ge.setup(D,M,K,P,J);let $e,Ze=V;if(J!==null&&($e=_.get(J),Ze=oe,Ze.setIndex($e)),D.isMesh)M.wireframe===!0?(le.setLineWidth(M.wireframeLinewidth*Gt()),Ze.setMode(z.LINES)):Ze.setMode(z.TRIANGLES);else if(D.isLine){let ht=M.linewidth;ht===void 0&&(ht=1),le.setLineWidth(ht*Gt()),D.isLineSegments?Ze.setMode(z.LINES):D.isLineLoop?Ze.setMode(z.LINE_LOOP):Ze.setMode(z.LINE_STRIP)}else D.isPoints?Ze.setMode(z.POINTS):D.isSprite&&Ze.setMode(z.TRIANGLES);if(D.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Ze.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let ht=D._multiDrawStarts,Ae=D._multiDrawCounts,At=D._multiDrawCount,nt=J?_.get(J).bytesPerElement:1,hi=Oe.get(M).currentProgram.getUniforms();for(let gt=0;gt<At;gt++)hi.setValue(z,"_gl_DrawID",gt),Ze.render(ht[gt]/nt,Ae[gt])}else if(D.isInstancedMesh)Ze.renderInstances(pe,je,D.count);else if(P.isInstancedBufferGeometry){let ht=P._maxInstanceCount!==void 0?P._maxInstanceCount:1/0,Ae=Math.min(P.instanceCount,ht);Ze.renderInstances(pe,je,Ae)}else Ze.render(pe,je)};function zn(l,v,P,M){G!==null&&l.isNodeMaterial&&G.setObject(M,l),Ie===!0&&te.setState(l,P,!1),l.transparent===!0&&l.side===Ct&&l.forceSinglePass===!1?(l.side=mt,l.needsUpdate=!0,Wi(l,v,M),l.side=Ri,l.needsUpdate=!0,Wi(l,v,M),l.side=Ct):Wi(l,v,M)}this.compile=function(l,v,P=null){P===null&&(P=l),G!==null&&G.renderStart(l,v,P),A=ee.get(P),A.init(v),S.push(A),P.traverseVisible(function(D){D.isLight&&D.layers.test(v.layers)&&(A.pushLight(D),D.castShadow&&A.pushShadow(D))}),l!==P&&l.traverseVisible(function(D){D.isLight&&D.layers.test(v.layers)&&(A.pushLight(D),D.castShadow&&A.pushShadow(D))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),_t=this.localClippingEnabled,Ie=te.init(this.clippingPlanes,_t),Ie===!0&&te.setGlobalState(this.clippingPlanes,v),G!==null&&Me.render(A.state.shadowsArray,P,v);let M=new Set;return l.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let I=D.material;if(I)if(Array.isArray(I))for(let Y=0;Y<I.length;Y++){let K=I[Y];zn(K,P,v,D),M.add(K)}else zn(I,P,v,D),M.add(I)}),A=S.pop(),G!==null&&G.renderEnd(),M},this.compileAsync=function(l,v,P=null){let M=this.compile(l,v,P);return new Promise(D=>{function I(){if(M.forEach(function(Y){let J=Oe.get(Y).currentProgram;(J===void 0||J.isReady())&&M.delete(Y)}),M.size===0){D(l);return}setTimeout(I,10)}ut.get("KHR_parallel_shader_compile")!==null?I():setTimeout(I,10)})};let Ti=null;function Br(l){Ti&&Ti(l)}function Wa(){Qi.stop()}function fn(){Qi.start()}let Qi=new rs;Qi.setAnimationLoop(Br),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(l){Ti=l,se.setAnimationLoop(l),l===null?Qi.stop():Qi.start()},se.addEventListener("sessionstart",Wa),se.addEventListener("sessionend",fn),this.render=function(l,v){if(v!==void 0&&v.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;G!==null&&G.renderStart(l,v);let P=se.enabled===!0&&se.isPresenting===!0,M=B!==null&&(re===null||P)&&B.begin(F,re);if(l.matrixWorldAutoUpdate===!0&&l.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(v),v=se.getCamera()),l.isScene===!0&&l.onBeforeRender(F,l,v,re),A=ee.get(l,S.length),A.init(v),A.state.textureUnits=Ge.getTextureUnits(),S.push(A),rt.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),v.isArrayCamera?Et.setFromArrayCamera(v):Je.setFromProjectionMatrix(rt,qt,v.reversedDepth),_t=this.localClippingEnabled,Ie=te.init(this.clippingPlanes,_t),y=fe.get(l,p.length),y.init(),p.push(y),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Y=F.xr.getDepthSensingMesh();Y!==null&&Gr(Y,v,-1/0,F.sortObjects)}Gr(l,v,0,F.sortObjects),y.finish(),G!==null&&G.updateLights(A.state.lightsArray),F.sortObjects===!0&&y.sort(Ue,at),Yt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Yt&&Te.addToRenderList(y,l),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&te.beginShadows();let D=A.state.shadowsArray;if(Me.render(D,l,v),Ie===!0&&te.endShadows(),(M&&B.hasRenderPass())===!1){let Y=y.opaque,K=y.transmissive;if(A.setupLights(),v.isArrayCamera){let J=v.cameras;if(K.length>0)for(let ae=0,ie=J.length;ae<ie;ae++){let de=J[ae];Vi(Y,K,l,de)}Yt&&Te.render(l);for(let ae=0,ie=J.length;ae<ie;ae++){let de=J[ae];kn(y,l,de,de.viewport)}}else K.length>0&&Vi(Y,K,l,v),Yt&&Te.render(l),kn(y,l,v)}re!==null&&W===0&&(Ge.updateMultisampleRenderTarget(re),Ge.updateRenderTargetMipmap(re)),M&&B.end(F),l.isScene===!0&&l.onAfterRender(F,l,v),ge.resetDefaultState(),X=-1,ne=null,S.pop(),S.length>0?(A=S[S.length-1],Ge.setTextureUnits(A.state.textureUnits),Ie===!0&&te.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,p.pop(),p.length>0?y=p[p.length-1]:y=null,G!==null&&G.renderEnd()};function Gr(l,v,P,M){if(l.visible===!1)return;if(l.layers.test(v.layers)){if(l.isGroup)P=l.renderOrder;else if(l.isLOD)l.autoUpdate===!0&&l.update(v);else if(l.isLight)A.pushLight(l),l.castShadow&&A.pushShadow(l);else if(l.isSprite){let Y=v.isArrayCamera?Et:Je;if(!l.frustumCulled||l.intersectsFrustum(Y)){M&&Lt.setFromMatrixPosition(l.matrixWorld).applyMatrix4(rt);let K=ce.update(l),J=l.material;J.visible&&y.push(l,K,J,P,Lt.z,null,v)}}else if(l.isMesh||l.isLine||l.isPoints){let Y=v.isArrayCamera?Et:Je;if(!l.frustumCulled||l.intersectsFrustum(Y)){let K=ce.update(l),J=l.material;if(M&&(l.boundingSphere!==void 0?(l.boundingSphere===null&&l.computeBoundingSphere(),Lt.copy(l.boundingSphere.center)):(K.boundingSphere===null&&K.computeBoundingSphere(),Lt.copy(K.boundingSphere.center)),Lt.applyMatrix4(l.matrixWorld).applyMatrix4(rt)),Array.isArray(J)){let ae=K.groups;for(let ie=0,de=ae.length;ie<de;ie++){let pe=ae[ie],Pe=J[pe.materialIndex];Pe&&Pe.visible&&y.push(l,K,Pe,P,Lt.z,pe,v)}}else J.visible&&y.push(l,K,J,P,Lt.z,null,v)}}}let I=l.children;for(let Y=0,K=I.length;Y<K;Y++)Gr(I[Y],v,P,M)}function kn(l,v,P,M){let{opaque:D,transmissive:I,transparent:Y}=l;A.setupLightsView(P),Ie===!0&&te.setGlobalState(F.clippingPlanes,P),M&&le.viewport(xe.copy(M)),D.length>0&&Ai(D,v,P),I.length>0&&Ai(I,v,P),Y.length>0&&Ai(Y,v,P),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Vi(l,v,P,M){if((P.isScene===!0?P.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[M.id]===void 0){let pe=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[M.id]=new Xt(1,1,{generateMipmaps:!0,type:pe?kt:Nt,minFilter:gi,samples:Math.max(4,dt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let I=A.state.transmissionRenderTarget[M.id],Y=M.viewport||xe;I.setSize(Y.z*F.transmissionResolutionScale,Y.w*F.transmissionResolutionScale);let K=F.getRenderTarget(),J=F.getActiveCubeFace(),ae=F.getActiveMipmapLevel();F.setRenderTarget(I),F.getClearColor(Q),he=F.getClearAlpha(),he<1&&F.setClearColor(16777215,.5),F.clear(),Yt&&Te.render(P);let ie=F.toneMapping;F.toneMapping=pi;let de=M.viewport;if(M.viewport!==void 0&&(M.viewport=void 0),A.setupLightsView(M),Ie===!0&&te.setGlobalState(F.clippingPlanes,M),Ai(l,P,M),Ge.updateMultisampleRenderTarget(I),Ge.updateRenderTargetMipmap(I),ut.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Pe=0,je=v.length;Pe<je;Pe++){let $e=v[Pe],{object:Ze,geometry:ht,material:Ae,group:At}=$e;if(Ae.side===Ct&&Ze.layers.test(M.layers)){let nt=Ae.side;Ae.side=mt,Ae.needsUpdate=!0,di(Ze,P,M,ht,Ae,At),Ae.side=nt,Ae.needsUpdate=!0,pe=!0}}pe===!0&&(Ge.updateMultisampleRenderTarget(I),Ge.updateRenderTargetMipmap(I))}F.setRenderTarget(K,J,ae),F.setClearColor(Q,he),de!==void 0&&(M.viewport=de),F.toneMapping=ie}function Ai(l,v,P){let M=v.isScene===!0?v.overrideMaterial:null;for(let D=0,I=l.length;D<I;D++){let Y=l[D],{object:K,geometry:J,group:ae}=Y,ie=Y.material;ie.allowOverride===!0&&M!==null&&(ie=M),K.layers.test(P.layers)&&di(K,v,P,J,ie,ae)}}function di(l,v,P,M,D,I){G!==null&&D.isNodeMaterial&&G.setObject(l,D),l.onBeforeRender(F,v,P,M,D,I),l.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,l.matrixWorld),l.normalMatrix.getNormalMatrix(l.modelViewMatrix),D.onBeforeRender(F,v,P,M,l,I),D.transparent===!0&&D.side===Ct&&D.forceSinglePass===!1?(D.side=mt,D.needsUpdate=!0,F.renderBufferDirect(P,v,M,D,l,I),D.side=Ri,D.needsUpdate=!0,F.renderBufferDirect(P,v,M,D,l,I),D.side=Ct):F.renderBufferDirect(P,v,M,D,l,I),l.onAfterRender(F,v,P,M,D,I)}function En(l){let v=0;for(let P of l)P.texture!==null&&v++;return v}function Wi(l,v,P){v.isScene!==!0&&(v=Dt);let M=Oe.get(l),D=A.state.lights,I=A.state.shadowsArray,Y=D.state.version,K=$.getParameters(l,D.state,I,v,P,A.state.lightProbeGridArray),J=$.getProgramCacheKey(K),ae=M.programs;M.environment=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?v.environment:null,M.fog=v.fog;let ie=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap;M.envMap=L.get(l.envMap||M.environment,ie),M.envMapRotation=M.environment!==null&&l.envMap===null?v.environmentRotation:l.envMapRotation,ae===void 0&&(l.addEventListener("dispose",qe),ae=new Map,M.programs=ae,M.programVariants=new Map);let de=ae.get(J);if(de!==void 0){if(M.currentProgram===de&&M.lightsStateVersion===Y)return kr(l,K),de}else K.uniforms=$.getUniforms(l),G!==null&&l.isNodeMaterial&&G.build(l,P,K),l.onBeforeCompile(K,F),de=$.acquireProgram(K,J),ae.set(J,de),M.uniforms=K.uniforms;let pe=M.uniforms;return(!l.isShaderMaterial&&!l.isRawShaderMaterial||l.clipping===!0)&&(pe.clippingPlanes=te.uniform),kr(l,K),M.needsLights=Xa(l),M.lightsStateVersion=Y,M.needsLights&&(pe.ambientLightColor.value=D.state.ambient,pe.sunLights.value=D.state.sun,pe.sunLightShadows.value=D.state.sunShadow,pe.directionalLights.value=D.state.directional,pe.directionalLightShadows.value=D.state.directionalShadow,pe.spotLights.value=D.state.spot,pe.spotLightShadows.value=D.state.spotShadow,pe.rectAreaLights.value=D.state.rectArea,pe.ltc_1.value=D.state.rectAreaLTC1,pe.ltc_2.value=D.state.rectAreaLTC2,pe.pointLights.value=D.state.point,pe.pointLightShadows.value=D.state.pointShadow,pe.hemisphereLights.value=D.state.hemi,pe.sunShadowMatrix.value=D.state.sunShadowMatrix,pe.sunShadowCascade.value=D.state.sunShadowCascade,pe.directionalShadowMatrix.value=D.state.directionalShadowMatrix,pe.spotLightMatrix.value=D.state.spotLightMatrix,pe.spotLightMap.value=D.state.spotLightMap,pe.pointShadowMatrix.value=D.state.pointShadowMatrix),M.numLightProbeGrids=En(A.state.lightProbeGridArray),M.currentProgram=de,M.uniformsList=null,de}function gl(l,v,P,M,D){let I=Oe.get(l),Y=I.currentProgram.id+","+M+","+D,K=I.programVariants.get(Y);return K===void 0?(K=Wi(l,v,P),I.programVariants.set(Y,K)):(I.currentProgram=K,I.uniformsList=null,I.outputColorSpace=M,I.toneMapping=D),K}function zr(l){if(l.uniformsList===null){let v=l.currentProgram.getUniforms();l.uniformsList=yn.seqWithValue(v.seq,l.uniforms)}return l.uniformsList}function kr(l,v){let P=Oe.get(l);P.outputColorSpace=v.outputColorSpace,P.batching=v.batching,P.batchingColor=v.batchingColor,P.instancing=v.instancing,P.instancingColor=v.instancingColor,P.instancingMorph=v.instancingMorph,P.skinning=v.skinning,P.morphTargets=v.morphTargets,P.morphNormals=v.morphNormals,P.morphColors=v.morphColors,P.morphTargetsCount=v.morphTargetsCount,P.numClippingPlanes=v.numClippingPlanes,P.numIntersection=v.numClipIntersection,P.vertexAlphas=v.vertexAlphas,P.vertexTangents=v.vertexTangents,P.toneMapping=v.toneMapping}function qa(l,v,P,M,D){v.isScene!==!0&&(v=Dt),Ge.resetTextureUnits();let I=v.fog,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?v.environment:null,K=re===null?F.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ke.workingColorSpace,J=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,ae=L.get(M.envMap||Y,J),ie=M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,de=!!P.attributes.tangent&&(!!M.normalMap||M.anisotropy>0),pe=!!P.morphAttributes.position,Pe=!!P.morphAttributes.normal,je=!!P.morphAttributes.color,$e=pi;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&($e=F.toneMapping);let Ze=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ht=Ze!==void 0?Ze.length:0,Ae=Oe.get(M),At=A.state.lights;if(Ie===!0&&(_t===!0||l!==ne)){let ft=l===ne&&M.id===X;te.setState(M,l,ft)}let nt=!1,hi=!1;M.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==At.state.version||D.isBatchedMesh&&Ae.batching===!1||!D.isBatchedMesh&&Ae.batching===!0||D.isBatchedMesh&&Ae.batchingColor===!0&&D._colorsTexture===null||D.isBatchedMesh&&Ae.batchingColor===!1&&D._colorsTexture!==null||D.isInstancedMesh&&Ae.instancing===!1||!D.isInstancedMesh&&Ae.instancing===!0||D.isSkinnedMesh&&Ae.skinning===!1||!D.isSkinnedMesh&&Ae.skinning===!0||D.isInstancedMesh&&Ae.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Ae.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Ae.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Ae.instancingMorph===!1&&D.morphTexture!==null||Ae.envMap!==ae||M.fog===!0&&Ae.fog!==I||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==te.numPlanes||Ae.numIntersection!==te.numIntersection)||Ae.vertexAlphas!==ie||Ae.vertexTangents!==de||Ae.morphTargets!==pe||Ae.morphNormals!==Pe||Ae.morphColors!==je||Ae.morphTargetsCount!==ht||Ae.numLightProbeGrids!==En(A.state.lightProbeGridArray)?nt=!0:(Ae.outputColorSpace!==K||Ae.toneMapping!==$e)&&(hi=!0):(nt=!0,Ae.__version=M.version);let gt=Ae.currentProgram;(nt===!0||hi===!0)&&(gt=hi===!0?gl(M,v,D,K,$e):Wi(M,v,D),G&&M.isNodeMaterial&&G.onUpdateProgram(M,gt,Ae));let oi=!1,It=!1,$i=!1,tt=gt.getUniforms(),wt=Ae.uniforms;if(le.useProgram(gt.program)&&(oi=!0,It=!0,$i=!0),M.id!==X&&(X=M.id,It=!0),oi||ne!==l){le.buffers.depth.getReversed()&&l.reversedDepth!==!0&&(l._reversedDepth=!0,l.updateProjectionMatrix()),tt.setValue(z,"projectionMatrix",l.projectionMatrix),tt.setValue(z,"viewMatrix",l.matrixWorldInverse);let yt=tt.map.cameraPosition;yt!==void 0&&yt.setValue(z,Tt.setFromMatrixPosition(l.matrixWorld)),dt.logarithmicDepthBuffer&&tt.setValue(z,"logDepthBufFC",2/(Math.log(l.far+1)/Math.LN2)),(M.isMeshPhongMaterial||M.isMeshToonMaterial||M.isMeshLambertMaterial||M.isMeshBasicMaterial||M.isMeshStandardMaterial||M.isShaderMaterial)&&tt.setValue(z,"isOrthographic",l.isOrthographicCamera===!0),ne!==l&&(ne=l,It=!0,$i=!0)}if(Ae.needsLights&&(At.state.sunShadowMap.length>0&&tt.setValue(z,"sunShadowMap",At.state.sunShadowMap,Ge),At.state.directionalShadowMap.length>0&&tt.setValue(z,"directionalShadowMap",At.state.directionalShadowMap,Ge),At.state.spotShadowMap.length>0&&tt.setValue(z,"spotShadowMap",At.state.spotShadowMap,Ge),At.state.pointShadowMap.length>0&&tt.setValue(z,"pointShadowMap",At.state.pointShadowMap,Ge)),D.isSkinnedMesh){tt.setOptional(z,D,"bindMatrix"),tt.setOptional(z,D,"bindMatrixInverse");let ft=D.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),tt.setValue(z,"boneTexture",ft.boneTexture,Ge))}D.isBatchedMesh&&(tt.setOptional(z,D,"batchingTexture"),tt.setValue(z,"batchingTexture",D._matricesTexture,Ge),tt.setOptional(z,D,"batchingIdTexture"),tt.setValue(z,"batchingIdTexture",D._indirectTexture,Ge),tt.setOptional(z,D,"batchingColorTexture"),D._colorsTexture!==null&&tt.setValue(z,"batchingColorTexture",D._colorsTexture,Ge));let Rt=P.morphAttributes;if((Rt.position!==void 0||Rt.normal!==void 0||Rt.color!==void 0)&&U.update(D,P,gt),(It||Ae.receiveShadow!==D.receiveShadow)&&(Ae.receiveShadow=D.receiveShadow,tt.setValue(z,"receiveShadow",D.receiveShadow)),(M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial)&&M.envMap===null&&v.environment!==null&&(wt.envMapIntensity.value=v.environmentIntensity),wt.dfgLUT!==void 0&&(wt.dfgLUT.value=xh()),It){if(tt.setValue(z,"toneMappingExposure",F.toneMappingExposure),Ae.needsLights&&ms(wt,$i),I&&M.fog===!0&&be.refreshFogUniforms(wt,I),be.refreshMaterialUniforms(wt,M,ve,Re,A.state.transmissionRenderTarget[l.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let ft=w,yt=0;for(let wi of A.state.lightProbeGridArray)wi.texture!==null&&(ft.textures[yt]=wi.texture,ft.min[yt]=wi.boundingBox.min,ft.max[yt]=wi.boundingBox.max,ft.resolution[yt]=wi.resolution,ft.intensity[yt]=wi.intensity,yt++);for(let wi in ft)ft[wi].length=yt;wt.probesSH.value=ft.textures,wt.probesMin.value=ft.min,wt.probesMax.value=ft.max,wt.probesResolution.value=ft.resolution,wt.probesIntensity.value=ft.intensity}yn.upload(z,zr(Ae),wt,Ge)}if(M.isShaderMaterial&&M.uniformsNeedUpdate===!0&&(yn.upload(z,zr(Ae),wt,Ge),M.uniformsNeedUpdate=!1),M.isSpriteMaterial&&tt.setValue(z,"center",D.center),tt.setValue(z,"modelViewMatrix",D.modelViewMatrix),tt.setValue(z,"normalMatrix",D.normalMatrix),tt.setValue(z,"modelMatrix",D.matrixWorld),M.uniformsGroups!==void 0){let ft=M.uniformsGroups;for(let yt=0,wi=ft.length;yt<wi;yt++){let Hn=ft[yt];Se.update(Hn,gt),Se.bind(Hn,gt)}}return gt}function ms(l,v){l.ambientLightColor.needsUpdate=v,l.sunLights.needsUpdate=v,l.sunLightShadows.needsUpdate=v,l.directionalLights.needsUpdate=v,l.directionalLightShadows.needsUpdate=v,l.pointLights.needsUpdate=v,l.pointLightShadows.needsUpdate=v,l.spotLights.needsUpdate=v,l.spotLightShadows.needsUpdate=v,l.rectAreaLights.needsUpdate=v,l.hemisphereLights.needsUpdate=v}function Xa(l){return l.isMeshLambertMaterial||l.isMeshToonMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isShadowMaterial||l.isShaderMaterial&&l.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(l,v,P){let M=Oe.get(l);M.__autoAllocateDepthBuffer=l.resolveDepthBuffer===!1,M.__autoAllocateDepthBuffer===!1&&(M.__useRenderToTexture=!1),Oe.get(l.texture).__webglTexture=v,Oe.get(l.depthTexture).__webglTexture=M.__autoAllocateDepthBuffer?void 0:P,M.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(l,v){let P=Oe.get(l);P.__webglFramebuffer=v,P.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(l,v=0,P=0){re=l,Z=v,W=P;let M=null,D=!1,I=!1;if(l){let K=Oe.get(l);if(K.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(z.FRAMEBUFFER,K.__webglFramebuffer),xe.copy(l.viewport),_e.copy(l.scissor),we=l.scissorTest,le.viewport(xe),le.scissor(_e),le.setScissorTest(we),X=-1;return}else if(K.__webglFramebuffer===void 0)Ge.setupRenderTarget(l);else if(K.__hasExternalTextures)Ge.rebindTextures(l,Oe.get(l.texture).__webglTexture,Oe.get(l.depthTexture).__webglTexture);else if(l.depthBuffer){let ie=l.depthTexture;if(K.__boundDepthTexture!==ie){if(ie!==null&&Oe.has(ie)&&(l.width!==ie.image.width||l.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(l)}}let J=l.texture;(J.isData3DTexture||J.isDataArrayTexture||J.isCompressedArrayTexture)&&(I=!0);let ae=Oe.get(l).__webglFramebuffer;l.isWebGLCubeRenderTarget?(Array.isArray(ae[v])?M=ae[v][P]:M=ae[v],D=!0):l.samples>0&&Ge.useMultisampledRTT(l)===!1?M=Oe.get(l).__webglMultisampledFramebuffer:Array.isArray(ae)?M=ae[P]:M=ae,xe.copy(l.viewport),_e.copy(l.scissor),we=l.scissorTest}else xe.copy(De).multiplyScalar(ve).round(),_e.copy(Ye).multiplyScalar(ve).round(),we=st;if(P!==0&&(M=N),le.bindFramebuffer(z.FRAMEBUFFER,M)&&le.drawBuffers(l,M),le.viewport(xe),le.scissor(_e),le.setScissorTest(we),D){let K=Oe.get(l.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+v,K.__webglTexture,P)}else if(I){let K=v;for(let J=0;J<l.textures.length;J++){let ae=Oe.get(l.textures[J]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+J,ae.__webglTexture,P,K)}}else if(l!==null&&P!==0){let K=Oe.get(l.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,K.__webglTexture,P)}X=-1};function T(l){let v=Oe.get(l);return(v.__readFormat!==l.format||v.__readType!==l.type)&&(v.__readFormat=l.format,v.__readType=l.type,v.__formatReadable=dt.textureFormatReadable(l.format),v.__typeReadable=dt.textureTypeReadable(l.type)),v}this.readRenderTargetPixels=function(l,v,P,M,D,I,Y,K=0){if(!(l&&l.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let J=Oe.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&Y!==void 0&&(J=J[Y]),Array.isArray(J)&&(J=J[0]),J){let ae=le.getBoundFramebuffer(z.READ_FRAMEBUFFER);le.bindFramebuffer(z.READ_FRAMEBUFFER,J);try{let ie=l.textures[K],de=ie.format,pe=ie.type;l.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+K);let Pe=T(ie);if(Pe.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=l.width-M&&P>=0&&P<=l.height-D&&z.readPixels(v,P,M,D,ue.convert(de),ue.convert(pe),I)}finally{le.bindFramebuffer(z.READ_FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(l,v,P,M,D,I,Y,K=0){if(!(l&&l.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let J=Oe.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&Y!==void 0&&(J=J[Y]),Array.isArray(J)&&(J=J[0]),J)if(v>=0&&v<=l.width-M&&P>=0&&P<=l.height-D){let ae=le.getBoundFramebuffer(z.READ_FRAMEBUFFER);le.bindFramebuffer(z.READ_FRAMEBUFFER,J);let ie=l.textures[K],de=ie.format,pe=ie.type;l.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+K);let Pe=T(ie);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,je),z.bufferData(z.PIXEL_PACK_BUFFER,I.byteLength,z.STREAM_READ),z.readPixels(v,P,M,D,ue.convert(de),ue.convert(pe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(z.READ_FRAMEBUFFER,ae);let $e=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ec(z,$e,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,je),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,I),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(je),z.deleteSync($e),I}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(l,v=null,P=0){let M=Math.pow(2,-P),D=Math.floor(l.image.width*M),I=Math.floor(l.image.height*M),Y=v!==null?v.x:0,K=v!==null?v.y:0;Ge.setTexture2D(l,0),le.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,P,0,0,Y,K,D,I),le.unbindTexture()},this.copyTextureToTexture=function(l,v,P=null,M=null,D=0,I=0){let Y,K,J,ae,ie,de,pe,Pe,je,$e=l.isCompressedTexture?l.mipmaps[I]:l.image;if(P!==null)Y=P.max.x-P.min.x,K=P.max.y-P.min.y,J=P.isBox3?P.max.z-P.min.z:1,ae=P.min.x,ie=P.min.y,de=P.isBox3?P.min.z:0;else{let tt=Math.pow(2,-D);Y=Math.floor(l.width*tt),K=Math.floor(l.height*tt),l.isDataArrayTexture?J=$e.depth:l.isData3DTexture?J=Math.floor($e.depth*tt):J=1,ae=0,ie=0,de=0}M!==null?(pe=M.x,Pe=M.y,je=M.z):(pe=0,Pe=0,je=0);let Ze=ue.convert(v.format),ht=ue.convert(v.type),Ae;v.isData3DTexture?(Ge.setTexture3D(v,0),Ae=z.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(Ge.setTexture2DArray(v,0),Ae=z.TEXTURE_2D_ARRAY):(Ge.setTexture2D(v,0),Ae=z.TEXTURE_2D),le.activeTexture(z.TEXTURE0),le.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,v.flipY),le.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),le.pixelStorei(z.UNPACK_ALIGNMENT,v.unpackAlignment);let At=le.getParameter(z.UNPACK_ROW_LENGTH),nt=le.getParameter(z.UNPACK_IMAGE_HEIGHT),hi=le.getParameter(z.UNPACK_SKIP_PIXELS),gt=le.getParameter(z.UNPACK_SKIP_ROWS),oi=le.getParameter(z.UNPACK_SKIP_IMAGES);le.pixelStorei(z.UNPACK_ROW_LENGTH,$e.width),le.pixelStorei(z.UNPACK_IMAGE_HEIGHT,$e.height),le.pixelStorei(z.UNPACK_SKIP_PIXELS,ae),le.pixelStorei(z.UNPACK_SKIP_ROWS,ie),le.pixelStorei(z.UNPACK_SKIP_IMAGES,de);let It=l.isDataArrayTexture||l.isData3DTexture,$i=v.isDataArrayTexture||v.isData3DTexture;if(l.isDepthTexture){let tt=Oe.get(l),wt=Oe.get(v),Rt=Oe.get(tt.__renderTarget),ft=Oe.get(wt.__renderTarget);le.bindFramebuffer(z.READ_FRAMEBUFFER,Rt.__webglFramebuffer),le.bindFramebuffer(z.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let yt=0;yt<J;yt++)It&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.get(l).__webglTexture,D,de+yt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.get(v).__webglTexture,I,je+yt)),z.blitFramebuffer(ae,ie,ae+Y,ie+K,pe,Pe,pe+Y,Pe+K,z.DEPTH_BUFFER_BIT,z.NEAREST);le.bindFramebuffer(z.READ_FRAMEBUFFER,null),le.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(D!==0||l.isRenderTargetTexture||Oe.has(l)){let tt=Oe.get(l),wt=Oe.get(v);le.bindFramebuffer(z.READ_FRAMEBUFFER,H),le.bindFramebuffer(z.DRAW_FRAMEBUFFER,j);for(let Rt=0;Rt<J;Rt++)It?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tt.__webglTexture,D,de+Rt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tt.__webglTexture,D),$i?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.__webglTexture,I,je+Rt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wt.__webglTexture,I),D!==0?z.blitFramebuffer(ae,ie,ae+Y,ie+K,pe,Pe,pe+Y,Pe+K,z.COLOR_BUFFER_BIT,z.NEAREST):$i?z.copyTexSubImage3D(Ae,I,pe,Pe,je+Rt,ae,ie,Y,K):z.copyTexSubImage2D(Ae,I,pe,Pe,ae,ie,Y,K);le.bindFramebuffer(z.READ_FRAMEBUFFER,null),le.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $i?l.isDataTexture||l.isData3DTexture?z.texSubImage3D(Ae,I,pe,Pe,je,Y,K,J,Ze,ht,$e.data):v.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,I,pe,Pe,je,$e.width,$e.height,J,Ze,$e.data):z.texSubImage3D(Ae,I,pe,Pe,je,Y,K,J,Ze,ht,$e):l.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,I,pe,Pe,Y,K,Ze,ht,$e.data):l.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,I,pe,Pe,$e.width,$e.height,Ze,$e.data):z.texSubImage2D(z.TEXTURE_2D,I,pe,Pe,Y,K,Ze,ht,$e);le.pixelStorei(z.UNPACK_ROW_LENGTH,At),le.pixelStorei(z.UNPACK_IMAGE_HEIGHT,nt),le.pixelStorei(z.UNPACK_SKIP_PIXELS,hi),le.pixelStorei(z.UNPACK_SKIP_ROWS,gt),le.pixelStorei(z.UNPACK_SKIP_IMAGES,oi),I===0&&v.generateMipmaps===!0&&v.mipmapsAutoUpdate===!0&&z.generateMipmap(Ae),le.unbindTexture()},this.initRenderTarget=function(l){Oe.get(l).__webglFramebuffer===void 0&&Ge.setupRenderTarget(l)},this.initTexture=function(l){l.isCubeTexture?Ge.setTextureCube(l,0):l.isData3DTexture?Ge.setTexture3D(l,0):l.isDataArrayTexture||l.isCompressedArrayTexture?Ge.setTexture2DArray(l,0):Ge.setTexture2D(l,0),le.unbindTexture()},this.resetState=function(){Z=0,W=0,re=null,le.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}};var Nr=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?c(e):c(n),a,o=WebAssembly.instantiate(r,{}).then(function(d){a=d.instance,a.exports.__wasm_call_ctors()});function c(d){for(var E=new Uint8Array(d.length),R=0;R<d.length;++R){var w=d.charCodeAt(R);E[R]=w>96?w-97:w>64?w-39:w+4}for(var y=0,R=0;R<d.length;++R)E[y++]=E[R]<60?i[E[R]]:(E[R]-60)*64+E[++R];return E.buffer.slice(0,y)}function s(d,E,R,w,y,A,p){var S=d.exports.sbrk,B=w+3&-4,F=S(B*y),O=S(A.length),G=new Uint8Array(d.exports.memory.buffer);G.set(A,O);var N=E(F,w,y,O,A.length);if(N==0&&p&&p(F,B,y),R.set(G.subarray(F,F+w*y)),S(F-S(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var f={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},m={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function x(d){var E={object:new Worker(d),pending:0,requests:{}};return E.object.onmessage=function(R){var w=R.data;E.pending-=w.count,E.requests[w.id][w.action](w.value),delete E.requests[w.id]},E}function b(d){for(var E="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+s.toString()+g.toString(),R=new Blob([E],{type:"text/javascript"}),w=URL.createObjectURL(R),y=h.length;y<d;++y)h[y]=x(w);for(var y=d;y<h.length;++y)h[y].object.postMessage({});h.length=d,URL.revokeObjectURL(w)}function C(d,E,R,w,y){for(var A=h[0],p=1;p<h.length;++p)h[p].pending<A.pending&&(A=h[p]);return new Promise(function(S,B){var F=new Uint8Array(R),O=++u;A.pending+=d,A.requests[O]={resolve:S,reject:B},A.object.postMessage({id:O,count:d,size:E,source:F,mode:w,filter:y},[F.buffer])})}function g(d){var E=d.data;self.ready.then(function(R){if(!E.id)return self.close();try{var w=new Uint8Array(E.count*E.size);s(R,R.exports[E.mode],w,E.count,E.size,E.source,R.exports[E.filter]),self.postMessage({id:E.id,count:E.count,action:"resolve",value:w},[w.buffer])}catch(y){self.postMessage({id:E.id,count:E.count,action:"reject",value:y})}})}return{ready:o,supported:!0,useWorkers:function(d){b(d)},decodeVertexBuffer:function(d,E,R,w,y){s(a,a.exports.meshopt_decodeVertexBuffer,d,E,R,w,a.exports[f[y]])},decodeIndexBuffer:function(d,E,R,w){s(a,a.exports.meshopt_decodeIndexBuffer,d,E,R,w)},decodeIndexSequence:function(d,E,R,w){s(a,a.exports.meshopt_decodeIndexSequence,d,E,R,w)},decodeGltfBuffer:function(d,E,R,w,y,A){s(a,a.exports[m[y]],d,E,R,w,a.exports[f[A]])},decodeGltfBufferAsync:function(d,E,R,w,y){return h.length>0?C(d,E,R,m[w],f[y]):o.then(function(){var A=new Uint8Array(d*E);return s(a,a.exports[m[w]],A,d,E,R,a.exports[f[y]]),A})}}})();var yi=Uint8Array,Or=Uint16Array,ug=Int32Array,vh=new yi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),bh=new yi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),dg=new yi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_h=function(n,e){for(var t=new Or(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new ug(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},Mh=_h(vh,2),Sh=Mh.b,hg=Mh.r;Sh[28]=258,hg[258]=28;var yh=_h(bh,0),pg=yh.b,tR=yh.r,dl=new Or(32768);for(ot=0;ot<32768;++ot)cn=(ot&43690)>>1|(ot&21845)<<1,cn=(cn&52428)>>2|(cn&13107)<<2,cn=(cn&61680)>>4|(cn&3855)<<4,dl[ot]=((cn&65280)>>8|(cn&255)<<8)>>1;var cn,ot,za=(function(n,e,t){for(var i=n.length,r=0,a=new Or(e);r<i;++r)n[r]&&++a[n[r]-1];var o=new Or(e);for(r=1;r<e;++r)o[r]=o[r-1]+a[r-1]<<1;var c;if(t){c=new Or(1<<e);var s=15-e;for(r=0;r<i;++r)if(n[r])for(var f=r<<4|n[r],m=e-n[r],h=o[n[r]-1]++<<m,u=h|(1<<m)-1;h<=u;++h)c[dl[h]>>s]=f}else for(c=new Or(i),r=0;r<i;++r)n[r]&&(c[r]=dl[o[n[r]-1]++]>>15-n[r]);return c}),ka=new yi(288);for(ot=0;ot<144;++ot)ka[ot]=8;var ot;for(ot=144;ot<256;++ot)ka[ot]=9;var ot;for(ot=256;ot<280;++ot)ka[ot]=7;var ot;for(ot=280;ot<288;++ot)ka[ot]=8;var ot,Eh=new yi(32);for(ot=0;ot<32;++ot)Eh[ot]=5;var ot;var mg=za(ka,9,1);var gg=za(Eh,5,1),fl=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ki=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},ul=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},xg=function(n){return(n+7)/8|0},vg=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new yi(n.subarray(e,t))};var bg=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Hi=function(n,e,t){var i=new Error(e||bg[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Hi),!t)throw i;return i},_g=function(n,e,t,i){var r=n.length,a=i?i.length:0,o=r*8,c=!t,s=e.i,f=c||s!=2,m=e.f||0,h=e.p||0,u=e.b||0,x=e.l,b=e.d,C=e.m,g=e.n;if(!r||m&&!x)return c?new yi(0):t.subarray(0,e.b||0);c&&(t=new yi(r*3));var d=function(De){var Ye=t.length;if(De>Ye){var st=new yi(Math.max(Ye*2,De));st.set(t),t=st}};do{if(!x){m=ki(n,h,1);var E=ki(n,h+1,3);if(h+=3,E)if(E==1)x=mg,b=gg,C=9,g=5;else if(E==2){var A=ki(n,h,31)+257,p=ki(n,h+10,15)+4,S=A+ki(n,h+5,31)+1;h+=14;for(var B=new yi(S),F=new yi(19),O=0;O<p;++O)F[dg[O]]=ki(n,h+O*3,7);h+=p*3;for(var G=fl(F),N=(1<<G)-1,H=za(F,G,1),O=0;O<S;){var j=H[ki(n,h,N)];h+=j&15;var R=j>>4;if(R<16)B[O++]=R;else{var Z=0,W=0;for(R==16?(W=3+ki(n,h,3),h+=2,Z=B[O-1]):R==17?(W=3+ki(n,h,7),h+=3):R==18&&(W=11+ki(n,h,127),h+=7);W--;)B[O++]=Z}}var re=B.subarray(0,A),X=B.subarray(A);C=fl(re),g=fl(X),x=za(re,C,1),b=za(X,g,1)}else Hi(1);else{var R=xg(h)+4,w=n[R-4]|n[R-3]<<8,y=R+w;if(y>r){s&&Hi(0);break}f&&d(u+w),t.set(n.subarray(R,Math.min(y,R+t.length-u)),u),e.b=u+=w,e.p=h=y*8,e.f=m;continue}if(h>o){s&&Hi(0);break}}f&&d(u+131072);for(var ne=(1<<C)-1,xe=(1<<g)-1,_e=h;;_e=h){var Z=x[ul(n,h)&ne],we=Z>>4;if(h+=Z&15,h>o){s&&Hi(0);break}if(Z||Hi(2),we<256)t[u++]=we;else if(we==256){_e=h,x=null;break}else{var Q=we-254;if(we>264){var O=we-257,he=vh[O];Q=ki(n,h,(1<<he)-1)+Sh[O],h+=he}var ye=b[ul(n,h)&xe],Re=ye>>4;ye||Hi(3),h+=ye&15;var X=pg[Re];if(Re>3){var he=bh[Re];X+=ul(n,h)&(1<<he)-1,h+=he}if(h>o){s&&Hi(0);break}f&&d(u+131072);var ve=u+Q;if(u<X){var Ue=a-X,at=Math.min(X,ve);for(Ue+u<0&&Hi(3);u<at;++u)t[u]=i[Ue+u]}for(;u<ve;++u)t[u]=t[u-X]}}e.l=x,e.p=_e,e.b=u,e.f=m,x&&(m=1,e.m=C,e.d=b,e.n=g)}while(!m&&(f||u<t.length));return u!=t.length&&c?vg(t,0,u):t.subarray(0,u)};var Mg=new yi(0);var Sg=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Hi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},yg=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Th(n,e){var t=Sg(n),i=n.length-t-8,r=yg(n);return(i<0||r>i*1032)&&Hi(6,"invalid gzip data"),_g(n.subarray(t,-8),{i:2},e&&e.out||new yi(r),e&&e.dictionary)}var Eg=typeof TextDecoder<"u"&&new TextDecoder,Tg=0;try{Eg.decode(Mg,{stream:!0}),Tg=1}catch{}var Ha=(n,e)=>4.6+3.1*(n-1)+e,hs=[{key:"w1",n:12,len:Ha(12,9),top:"#4f9df0",mid:"#a5d4fb",hor:"#fbf3dc",sunc:"#ffe9b0",sun:[-.45,.52,-.72],sunk:1,near:16,far:92,disc:.9993,dust:{n:90,shape:1,a:"#ffc4dc",b:"#fff6fa",size:.085,vel:[.22,-.2,.1],wob:[.5,.3,.4],op:.95},fly:{n:14,kind:"butterfly",cols:["#ffd23f","#ff8a5c","#8fc7ff","#ffffff","#ff8fc0"],flap:15,size:.17,h:[.5,1.8]},done:"#6cc24a",now:"#ffd447",veil:null,puff:["#ffffff","#a9c8ea"],puffs:9},{key:"w2",n:13,len:Ha(13,9),top:"#3f8fb5",mid:"#f6c08a",hor:"#ffe3b0",sunc:"#ffcf7a",sun:[-.5,.34,-.8],sunk:1.3,near:16,far:88,disc:.9987,dust:{n:110,shape:2,a:"#ffe6b8",b:"#ffd08a",size:.5,vel:[4.2,.05,.5],wob:[.2,.2,.3],op:.42},fly:{n:4,kind:"bird",cols:["#5a3a2a","#6e4a34"],flap:3.2,size:.6,h:[7,10]},done:"#22b3a6",now:"#ffd447",veil:"#edc489",puff:["#ffe9c4","#dba56c"]},{key:"w3",n:7,len:Ha(7,15),top:"#0e1a4a",mid:"#2f4f9a",hor:"#8fb4ea",sunc:"#cfe0ff",sun:[.42,.45,-.78],sunk:.7,near:13,far:80,disc:.999,stars:1,aur:.42,dust:{n:260,shape:0,a:"#ffffff",b:"#dbe9ff",size:.075,vel:[.3,-.9,.2],wob:[.6,0,.5],op:.95},done:"#4aa8ff",now:"#ffcf4a",veil:"#a9c3ea",puff:["#c9d8fb","#4c62b4"]},{key:"w4",n:15,len:Ha(15,9),top:"#3aa0e8",mid:"#9adcf5",hor:"#ffe6ea",sunc:"#ffe2c4",sun:[-.4,.42,-.8],sunk:1.1,near:20,far:110,disc:.9991,dust:{n:60,shape:1,a:"#ffffff",b:"#ffd6e4",size:.09,vel:[.9,.12,.3],wob:[.5,.5,.4],op:.9},fly:{n:9,kind:"bird",cols:["#ffffff","#f2f6ff"],flap:6,size:.42,h:[2,7]},done:"#25b7d3",now:"#ffd447",veil:"#e6f0fb",puff:["#fdfdff","#93abe8"],puffs:16},{key:"w5",n:13,len:Ha(13,9),top:"#1a0a18",mid:"#6a1d22",hor:"#ff7a35",sunc:"#ff8a3a",sun:[.05,.16,-1],sunk:1,near:14,far:86,disc:.99999,stars:.12,dust:{n:200,shape:0,a:"#ff7a1f",b:"#ffd060",size:.07,vel:[.35,1.15,.2],wob:[.6,.2,.5],op:1,twk:.6},fly:{n:6,kind:"bird",cols:["#2a1016","#1c0a10"],flap:9,size:.4,h:[4,8]},done:"#ff6a2a",now:"#ffe08a",veil:"#4a2a2c",puff:["#8a6660","#24131a"]},{key:"w6",n:0,len:44,top:"#03020f",mid:"#0f0a36",hor:"#33207a",sunc:"#9a6cff",sun:[.35,.3,-.9],sunk:.35,near:30,far:150,disc:.99999,stars:1.2,neb:.62,dust:{n:110,shape:3,a:"#ffffff",b:"#a8d4ff",size:.16,vel:[.05,.03,.08],wob:[.1,.1,.1],op:.9,twk:.8},done:"#8a5cff",now:"#ffd447",veil:"#251a55",puff:["#7a5ad0","#1b1048"]}];var{lerp:ai,clamp:Ei,smoothstep:Ah}=ws,Ke=(...n)=>new k(...n),Ag=Math.PI*2,wg=n=>n<.5?2*n*n:1-(2-2*n)**2/2,hl=n=>{let e=n*2654435761>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}},Zi=n=>{let e=parseInt(n.slice(1),16);return Ke((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)},Va=`uniform vec3 uTop,uMid,uHor,uSunC,uCam;uniform vec3 uSun;uniform float uSunK;
vec3 sky(vec3 d){float h=d.y;vec3 c=mix(uHor,uMid,smoothstep(-.02,.22,h));c=mix(c,uTop,smoothstep(.16,.75,h));float s=max(dot(d,uSun),0.);return c+uSunC*(pow(s,6.)*.22+pow(s,60.)*.25)*uSunK;}`,ps=`uniform float uNear,uFar,uVeil;uniform vec3 uVeilC;
vec3 haze(vec3 c,vec3 w){vec3 d=w-uCam;float l=length(d);d/=l;vec3 f=sky(vec3(d.x,max(d.y,.0)*.6+.015,d.z));float k=smoothstep(uNear,uFar,l);k=1.-(1.-k)*(1.-k*.25);c=mix(c,f,k*.97);float v=uVeil*smoothstep(2.,26.,l+4.);return mix(c,uVeilC,v);}`,Ch=`float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`,ml="precision highp float;attribute vec4 p;attribute vec4 c;uniform vec3 uC;uniform float uS,uT;varying vec3 vC;varying vec3 vW;",Gn={vertexShader:`${ml}
#ifdef TILES
uniform vec4 uTile[TILES];uniform vec4 uMove[TILES];
#endif
#ifdef INST
attribute vec2 aFade;varying float vF;uniform vec3 uLit,uShade,uLit2,uShade2;
#endif
#ifdef GLYPH
attribute float idx;
#endif
uniform vec3 uTint;uniform float uTintK,uWind;
#ifdef FAR
uniform float uPar;
#endif
void main(){vec3 q=uC+p.xyz*uS;vC=c.rgb;
#ifdef TILES
#ifdef GLYPH
int i=int(idx+.5);
#else
int i=int(p.w+.5);
#endif
vec4 t=uTile[i],m=uMove[i];q.y+=m.x;q.x+=m.y;
#ifndef GLYPH
float l=dot(c.rgb,vec3(.33,.5,.17));vC=mix(vC,vec3(l*.95),m.w*.16)*(1.-m.w*.12);vec3 a=t.rgb*min(l*1.22+.05,1.15);vC=mix(vC,a,c.a*t.a);vC+=t.rgb*m.z*(.10+.16*c.a);
#endif
#endif
#ifdef INST
vec4 w=modelMatrix*instanceMatrix*vec4(q,1.);float L=dot(c.rgb,vec3(.3333));vC=mix(mix(uShade,uShade2,aFade.y),mix(uLit,uLit2,aFade.y),L*L*(3.-2.*L)*.55+L*.45);vF=aFade.x;
#else
vec4 w=modelMatrix*vec4(q,1.);
#endif
#if !defined(TILES) && !defined(INST)
float s=p.w*uWind/255.;w.x+=(sin(uT*1.5+w.x*.55+w.z*.8)+.45*sin(uT*3.7+w.x*2.3+w.z*1.7))*s*.09;w.z+=sin(uT*1.9+w.x*.9)*s*.045;
vC=mix(vC,vC*uTint*1.55,uTintK*c.a);
#ifdef GLOW
vC*=1.+c.a*(.20*sin(uT*2.3+w.x*1.7+w.z*2.9)+.12*sin(uT*7.1+w.z*5.));
#endif
#endif
#ifdef FAR
w.z+=uPar;
#endif
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`precision highp float;varying vec3 vC;varying vec3 vW;uniform float uFadeN;${Va}${ps}
#ifdef INST
varying float vF;
#endif
void main(){vec3 c=haze(vC,vW);float a=1.;
#ifdef FAR
c=mix(c,vC,.62*(1.-uVeil));
#endif
#ifdef INST
a=vF*smoothstep(1.5,5.,length(vW-uCam));c=mix(c,vC,.45);
#endif
gl_FragColor=vec4(c,a);}`},Rg={vertexShader:`${ml}uniform vec3 uW;uniform vec2 uY;varying vec2 vU;void main(){vec3 q=uC+p.xyz*uS;float a=abs(q.x),u=a<uW.x?a/uW.x*uW.z:uW.z+(a-uW.x)/(uW.y-uW.x)*(1.-uW.z);vU=vec2(.5+.5*sign(q.x)*u,(-q.z-uY.x)/(uY.y-uY.x));vec4 w=modelMatrix*vec4(q,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`precision highp float;varying vec3 vW;varying vec2 vU;uniform sampler2D uMap;${Va}${ps}void main(){gl_FragColor=vec4(haze(texture2D(uMap,vU).rgb,vW),1.);}`},Cg={vertexShader:`${ml}varying float vA;varying float vS;varying vec3 vP;void main(){vec3 q=uC+p.xyz*uS;vP=q;vC=c.rgb;vA=c.a;vS=p.w/255.;vec4 w=modelMatrix*vec4(q,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`precision highp float;varying vec3 vC;varying vec3 vW;varying float vA;varying float vS;varying vec3 vP;uniform float uT,uKind;uniform vec3 uFoam;${Va}${ps}${Ch}
void main(){vec3 c;float a;
if(uKind<.5){ // still water: ripples, a soft shine of the sky, foam at the edge
vec2 q=vP.xz;float n=vn(q*1.6+vec2(uT*.35,uT*.22)),m=vn(q*2.7-vec2(uT*.3,uT*.42)+7.);float r=abs(n-m);float line=smoothstep(.075,.02,r)*.42;vec3 d=normalize(vW-uCam);float f=pow(1.-max(-d.y,0.),2.);c=mix(vC,sky(vec3(d.x,-d.y,d.z)),.18+.45*f);c+=line*(.30+.3*vA);float sp=step(.985,vn(q*14.+uT*1.3)*(.55+.55*n));c+=sp*.5;float e=vA+ (n-.5)*.16;float w=smoothstep(.34,.24,e)*.0+smoothstep(.05,.0,abs(e-.17-.05*sin(uT*1.1+q.x)))*.75+smoothstep(.10,.02,e);c=mix(c,uFoam,clamp(w,0.,.9));a=mix(.72,.90,vA)+w*.1;
}else if(uKind<1.5){ // falling water
float n=vn(vec2(vP.x*7.+vP.z*7.,vP.y*2.2+uT*3.6)),m=vn(vec2(vP.x*13.-vP.z*11.,vP.y*3.6+uT*5.));float k=smoothstep(.42,.75,n*.6+m*.5);c=mix(vC*.86,uFoam,k);a=(.72+.28*k)*vA;
}else{ // lava: slow crust, bright cracks
vec2 q=vP.xz;float t=uT*.16;float n=vn(q*.9+vec2(t*.5,t)),m=vn(q*1.9-vec2(t*.8,-t*1.2)+n*1.6),o=vn(q*4.6+vec2(t,t*2.)+m*2.);float k=n*.5+m*.35+o*.15;float cr=smoothstep(.52,.40,k);vec3 hot=mix(vec3(1.,.36,.05),vec3(1.,.86,.36),smoothstep(.42,.24,k));c=mix(vec3(.23,.05,.05),hot,cr);c=mix(c,vec3(.95,.22,.05),smoothstep(.60,.50,k)*.65);c=mix(c,vec3(1.,.72,.25),smoothstep(.35,.0,vA)*.7);c*=.93+.09*sin(uT*1.4+q.x*.5+q.y*.7);a=1.;}
gl_FragColor=vec4(haze(c,vW),a);}`},Pg={vertexShader:"varying vec3 vD;void main(){vD=position;vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=q.xyww;}",fragmentShader:`precision highp float;varying vec3 vD;uniform float uT,uStars,uAur,uNeb,uDisc;${Va}${Ch}
void main(){vec3 d=normalize(vD);vec3 c=sky(vec3(d.x,max(d.y,0.),d.z));float s=max(dot(d,uSun),0.);c+=uSunC*smoothstep(uDisc,uDisc+.0012,s)*.9*step(uDisc,.9999);
if(uNeb>.0){vec2 q=vec2(d.x,d.y)/(abs(d.z)+.35);float n=vn(q*1.7+3.)*.6+vn(q*3.9+n1(1.))*.28+vn(q*9.)*.12;float b=smoothstep(.42,.85,n+.25*(1.-abs(q.y*.9-q.x*.55-.35)));vec3 nb=mix(vec3(.30,.10,.62),vec3(.98,.34,.66),smoothstep(.5,.95,n));nb=mix(nb,vec3(.20,.72,.98),smoothstep(.45,.8,vn(q*1.3+9.))*.65);c+=nb*b*uNeb;}
if(uStars>.0){vec2 q=vec2(atan(d.x,-d.z),d.y)*vec2(26.,30.);vec2 i=floor(q);float h=h21(i);vec2 f=fract(q)-.5-(vec2(h21(i+3.),h21(i+7.))-.5)*.7;float r=.045+.07*h21(i+11.);float k=smoothstep(r,r*.15,length(f))*step(.62,h)*(.65+.35*sin(uT*(1.+h*2.)+h*40.));c+=k*uStars*smoothstep(.0,.10,d.y)*mix(vec3(.75,.85,1.),vec3(1.,.92,.75),h21(i+5.));}
if(uAur>.0){float x=atan(d.x,-d.z)*2.2;float y=d.y-.055-.030*sin(x*2.7+uT*.12)-.02*sin(x*5.1-uT*.17);float k=smoothstep(0.,.02,y)*smoothstep(.26,.0,y);float r=.55+.45*vn(vec2(x*7.+uT*.25,uT*.1));float w=.5+.5*sin(x*1.3+uT*.08+1.);c+=mix(vec3(.18,.98,.62),vec3(.52,.36,1.),smoothstep(.02,.16,y))*k*r*w*uAur;}
gl_FragColor=vec4(c,1.);}`.replace("n1(1.)","4.")},Lg={vertexShader:`precision highp float;attribute vec4 seed;uniform vec3 uCam,uVel,uBox,uWob;uniform float uT,uSize,uPx,uTwk;varying float vA;varying float vR;varying float vK;
void main(){vec3 q=seed.xyz*uBox+uVel*uT*(.6+.8*seed.w)+uWob*sin(uT*(.6+seed.w)+seed.zxy*40.);q=mod(q-uCam+uBox*.5,uBox)-uBox*.5+uCam;q.y=mod(seed.y*uBox.y+uVel.y*uT*(.6+.8*seed.w)+uWob.y*sin(uT*.9+seed.x*50.),uBox.y)+uCam.y-uBox.y*.62;vec4 v=viewMatrix*vec4(q,1.);float d=-v.z;vA=smoothstep(uBox.z*.5,uBox.z*.3,d)*smoothstep(.8,3.,d)*(1.-uTwk*(.5+.5*sin(uT*(2.+seed.w*4.)+seed.x*60.)));vR=seed.w*6.28+uT*(seed.w-.5)*3.;vK=seed.z;gl_PointSize=min(uSize*(.5+seed.w)*uPx/d,90.);gl_Position=projectionMatrix*v;}`,fragmentShader:"precision highp float;uniform vec3 uA,uB;uniform float uShape,uOp;varying float vA;varying float vR;varying float vK;void main(){vec2 q=gl_PointCoord-.5;float a;if(uShape<.5)a=smoothstep(.5,.05,length(q));else if(uShape<1.5){float s=sin(vR),k=cos(vR);q=mat2(k,-s,s,k)*q;q.x*=1.9;a=smoothstep(.45,.38,length(q));}else if(uShape<2.5){q.y*=9.;a=smoothstep(.5,.0,length(q));}else{float l=length(q);a=smoothstep(.16,.0,l)+.7*smoothstep(.5,.0,l)*smoothstep(.06,.0,min(abs(q.x),abs(q.y)));}gl_FragColor=vec4(mix(uA,uB,vK),a*vA*uOp);if(gl_FragColor.a<.01)discard;}"},Dg={vertexShader:"precision highp float;attribute vec4 a;attribute vec3 tint;uniform float uT,uFlap;varying vec3 vC;varying vec3 vW;void main(){vec3 q=position;float f=sin(uT*uFlap*(.8+.4*a.x)+a.x*50.)*(.75+.25*sin(uT*.7+a.x*9.));float s=abs(q.x);q.y+=s*f*.95;q.x*=1.-.35*abs(f);vec4 w=modelMatrix*instanceMatrix*vec4(q,1.);vC=tint*(uv.x>.5?.42:1.)*(.86+.2*f);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;varying vec3 vC;varying vec3 vW;${Va}${ps}void main(){gl_FragColor=vec4(haze(vC,vW),1.);}`},pl={vertexShader:"varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"precision highp float;varying vec2 vU;uniform vec3 uCol;uniform float uK,uMode,uT;void main(){float a;if(uMode<.5){float l=length(vU-.5)*2.;a=pow(max(1.-l,0.),1.7)*.9+smoothstep(.13,.0,abs(l-.62-.05*sin(uT*2.4)))*.30;}else if(uMode<1.5)a=pow(1.-vU.y,2.2)*(.55+.1*sin(uT*2.4));else{float l=length(vU-.5)*2.;a=smoothstep(1.,.25,l);}gl_FragColor=vec4(uCol,a*uK);}"};async function wh(n,e){let t=await fetch(n,{signal:e});if(!t.ok)throw Error(n+" "+t.status);let i=new Uint8Array(await t.arrayBuffer());i[0]===31&&(i=Th(i)),i=i.buffer.slice(i.byteOffset,i.byteOffset+i.length);let r=new DataView(i);if(r.getUint32(0,!0)!==1145130834)throw Error("not a road file");let a=r.getUint32(4,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,a))),c=8+a;await Nr.ready;for(let s of o.meshes){if(s.r){let m=s.kind==="leaf"?16:20;s.data=new Uint8Array(s.n*m),Nr.decodeVertexBuffer(s.data,s.n,m,new Uint8Array(i,c+s.r[0],s.r[1]));continue}s.data=new Uint8Array(s.nv*12),Nr.decodeVertexBuffer(s.data,s.nv,12,new Uint8Array(i,c+s.v[0],s.v[1]));let f=new Uint8Array(s.ni*s.w);if(Nr.decodeIndexBuffer(f,s.ni,s.w,new Uint8Array(i,c+s.i[0],s.i[1])),s.ib=s.w===2?new Uint16Array(f.buffer):new Uint32Array(f.buffer),s.j){let m=new Uint8Array(s.nj*s.w);Nr.decodeIndexBuffer(m,s.nj,s.w,new Uint8Array(i,c+s.j[0],s.j[1])),s.jb=s.w===2?new Uint16Array(m.buffer):new Uint32Array(m.buffer)}}return Ug(o),o.bmp=await Promise.all(o.images.map(([s,f])=>Fg(new Blob([new Uint8Array(i,c+s,f)],{type:"image/webp"})))),o}var Fg=async n=>{let e=URL.createObjectURL(n);try{let t=new Image;return t.src=e,await t.decode(),t}finally{setTimeout(()=>URL.revokeObjectURL(e),0)}};function Rh(n){if(!n.P){let i=n.nv,r=new Int16Array(n.data.buffer),a=255/n.lv;n.P=new Int16Array(i*4),n.K=new Uint8Array(i*4),n.I=n.ib;for(let o=0;o<i;o++)for(let c=0;c<4;c++)n.P[o*4+c]=r[o*6+c],n.K[o*4+c]=n.data[o*12+8+c]*a}let e=new bt;e.setAttribute("p",new vt(n.P,4)),e.setAttribute("c",new vt(n.K,4,!0)),e.setIndex(new vt(n.I,1));let t=Ke().addVectors(Ke(...n.box[0]),Ke(...n.box[1])).multiplyScalar(.5);return e.boundingSphere=new $t(t,t.distanceTo(Ke(...n.box[1]))+1.2),n.data=n.ib=null,e}function Ug(n){let e=new Map;for(let i of n.meshes)if(i.kind==="base"||i.kind==="fine"||i.r){let r=(i.lod||i.kind)+i.ch+(i.out?"o":"");(e.get(r)||e.set(r,[]).get(r)).push(i)}let t=n.meshes.filter(i=>!(i.kind==="base"||i.kind==="fine"||i.r));for(let i of e.values()){let r=0,a=0;for(let R of i)if(R.r){let[w,y]={leaf:[4,6],blade:[5,9],short:[3,3]}[R.kind];r+=R.n*w,a+=R.n*y}else r+=R.nv,a+=R.ni+(R.nj||R.ni);let o=[1e9,1e9,1e9],c=[-1e9,-1e9,-1e9];for(let R of i)for(let w=0;w<3;w++)o[w]=Math.min(o[w],R.box[0][w]),c[w]=Math.max(c[w],R.box[1][w]);let s=o.map((R,w)=>(R+c[w])/2),f=Math.max(...o.map((R,w)=>c[w]-R))/2/32e3+1e-9,m=new Int16Array(r*4),h=new Uint8Array(r*4),u=r>65535?new Uint32Array(a):new Uint16Array(a),x=0,b=0,C=(R,w,y,A,p,S,B,F)=>{let O=x*4;m[O]=(R-s[0])/f,m[O+1]=(w-s[1])/f,m[O+2]=(y-s[2])/f,m[O+3]=A,h[O]=p,h[O+1]=S,h[O+2]=B,h[O+3]=F,x++},g=[],d=0;for(let[R,w]of[...i.filter(y=>!y.r).map(y=>[y,0]),...i.filter(y=>y.r).map(y=>[y,1]),...i.filter(y=>y.r).map(y=>[y,2])]){w===2&&!d&&(d=b);let y=R.data;if(!R.r){let B=new Int16Array(y.buffer),F=255/R.lv;for(let G=0;G<R.nv;G++){let N=G*6,H=G*12;C(R.c[0]+B[N]*R.s,R.c[1]+B[N+1]*R.s,R.c[2]+B[N+2]*R.s,B[N+3],y[H+8]*F,y[H+9]*F,y[H+10]*F,y[H+11]*F)}let O=x-R.nv;for(let G=0;G<R.ni;G++)u[b++]=R.ib[G]+O;R.jb?g.push([R.jb,O]):g.push([R.ib,O]);continue}let A=new DataView(y.buffer),p=R.kind==="leaf"?16:20,S=(B,F)=>Math.min(255,B*4.05*F);for(let B=w===1?1:0;B<R.n;B+=2){let F=B*p,O=R.c[0]+A.getInt16(F,!0)*R.s,G=R.c[1]+A.getInt16(F+2,!0)*R.s,N=R.c[2]+A.getInt16(F+4,!0)*R.s,H=A.getInt8(F+6)*R.m,j=A.getInt8(F+7)*R.m,Z=A.getInt8(F+8)*R.m,W=x;if(p===16){let re=A.getInt8(F+9)/127,X=A.getInt8(F+10)/127,ne=A.getInt8(F+11)/127,xe=Math.hypot(H,j,Z),_e=(X*Z-ne*j)*.31,we=(ne*H-re*Z)*.31,Q=(re*j-X*H)*.31,he=xe*.1,ye=O+H*.5+re*he,Re=G+j*.5+X*he,ve=N+Z*.5+ne*he,Ue=y[F+12],at=y[F+13],De=y[F+14],Ye=y[F+15];C(O,G,N,Ye,S(Ue,.86),S(at,.86),S(De,.86),0),C(ye+_e,Re+we,ve+Q,Ye,S(Ue,1),S(at,1),S(De,1),0),C(O+H,G+j,N+Z,Ye,S(Ue,1.12),S(at,1.12),S(De,1.12),0),C(ye-_e,Re-we,ve-Q,Ye,S(Ue,1),S(at,1),S(De,1),0),u[b++]=W,u[b++]=W+2,u[b++]=W+1,u[b++]=W,u[b++]=W+3,u[b++]=W+2}else{let re=y[F+9]/255*Ag,X=y[F+10]*R.w*.5,ne=Math.cos(re)*X,xe=Math.sin(re)*X,_e=y[F+17],we=y[F+11],Q=y[F+12],he=y[F+13],ye=y[F+14],Re=y[F+15],ve=y[F+16];if(C(O-ne,G,N-xe,0,S(we,1),S(Q,1),S(he,1),0),C(O+ne,G,N+xe,0,S(we,1),S(Q,1),S(he,1),0),R.kind==="blade"&&(C(O+H*.25-ne*.72,G+j*.5,N+Z*.25-xe*.72,_e*.35,S(we*(1-.45)+ye*.45,1),S(Q*(1-.45)+Re*.45,1),S(he*(1-.45)+ve*.45,1),0),C(O+H*.25+ne*.72,G+j*.5,N+Z*.25+xe*.72,_e*.35,S(we*(1-.45)+ye*.45,1),S(Q*(1-.45)+Re*.45,1),S(he*(1-.45)+ve*.45,1),0)),C(O+H,G+j,N+Z,_e,S(ye,1),S(Re,1),S(ve,1),0),R.kind==="blade")for(let Ue of[0,1,3,0,3,2,2,3,4])u[b++]=W+Ue;else u[b++]=W,u[b++]=W+1,u[b++]=W+2}}}d||(d=b);let E=b;for(let[R,w]of g)for(let y=0;y<R.length;y++)u[b++]=R[y]+w;t.push({kind:i[0].lod||i[0].kind,out:i[0].out,c:s,s:f,box:[o,c],P:m,K:h,I:u,ni:a,near:E,mid:d})}n.meshes=t}async function dR({canvas:n,base:e="road/",counts:t=hs.map(s=>s.n),calm:i=!1,lost:r=()=>{},frame:a=()=>{},moved:o=()=>{},quality:c}){let s=new Ga({canvas:n,antialias:!0,alpha:!1,powerPreference:"default",stencil:!1});s.outputColorSpace="srgb-linear",s.autoClear=!0,s.info.autoReset=!0;let f=new Ra,m=new Vt(46,1,.3,260),h=hs.map((T,l)=>({...T,i:l,n:t[l]??T.n})),u=0,x=0;for(let T of h)T.z=u,T.first=x,u+=T.len,x+=T.n;let b=u,C=x;if(h.some((T,l)=>T.n!==hs[l].n))throw Error("puzzles and tiles differ");let g={uTop:{value:Ke()},uMid:{value:Ke()},uHor:{value:Ke()},uSunC:{value:Ke()},uSun:{value:Ke()},uSunK:{value:1},uCam:{value:Ke()},uNear:{value:16},uFar:{value:90},uVeil:{value:0},uVeilC:{value:Ke()},uT:{value:0},uDisc:{value:.999},uStars:{value:0},uAur:{value:0},uNeb:{value:0}},d=null,E=(T,l={},v={})=>new Ht({...T,uniforms:{...g,uWind:{value:i?0:1},uTint:{value:Ke(1,1,1)},uTintK:{value:0},uFadeN:{value:0},...d?{uVeil:d.uV,uVeilC:d.uVC}:{},...l},toneMapped:!1,...v}),R=(T,l)=>T.value.copy(Zi(l));for(let T of h){T.c={};for(let l of["top","mid","hor","sunc","done","now"])T.c[l]=Zi(T[l]);T.c.veil=Zi(T.veil||T.hor),T.sunv=Ke(...T.sun).normalize(),T.lit=Zi(T.puff[0]),T.shade=Zi(T.puff[1])}let w=new pt(new jo(10,24,16),E(Pg,{},{side:mt,depthWrite:!1,depthTest:!1}));w.renderOrder=-9,w.frustumCulled=!1,f.add(w);let y={tiles:Array(C).fill("lock"),me:0,veil:h.map(()=>1),reach:5,friends:[],crown:!1},A=y.me,p=null,S=!0,B=!1,F=!1,O=0,G=0,N=0,H=0,j=0,Z=!0,W=0,re={},X=T=>{let l=xe(T),v=l.data?.road;if(!v)return 0;let P=Ei(T-l.z,0,v.length-1.001),M=P|0;return ai(v[M][0],v[M+1][0],P-M)},ne=T=>{let l=xe(T),v=l.data?.road;if(!v)return 0;let P=Ei(T-l.z,0,v.length-1.001),M=P|0;return ai(v[M][1],v[M+1][1],P-M)};function xe(T){for(let l of h)if(T<l.z+l.len)return l;return h[5]}let _e=T=>h.find(l=>T<l.first+l.n)||h[5],we=T=>{let l=_e(T);return T>=C?h[5].z+22:l.z+4.6+3.1*(T-l.first)},Q=(T,l=Ke())=>{let v=_e(T),P=v.data?.tiles[T-v.first];if(T>=C){let M=we(T);return l.set(X(M),ne(M)+(v.data?.stand||.5),-M)}return P?l.set(P[0],P[1]+(v.data.top||.43)+(v.move?.[T-v.first]?.x||0),P[2]-v.z):l.set(0,.43,-we(T))},he=new Map,ye=new AbortController,Re=null;async function ve(T){if(T.data||he.has(T.i))return he.get(T.i);let l=wh(e+T.key+".bin",ye.signal).then(v=>{S&&(Ue(T,v),Z=!0,o())},v=>{if(S&&v.name!=="AbortError")throw T.bad=(T.bad||0)+1,Re=v,setTimeout(()=>he.delete(T.i),4e3*T.bad),v}).finally(()=>{T.data&&he.delete(T.i)});return he.set(T.i,l),l.catch(()=>{}),l}function Ue(T,l){d=T,T.uV??={value:0},T.uVC??={value:Ke()};let v=new Ci;v.position.z=-T.z,T.data=l,T.g=v,T.dyn=[],T.own=[];let P=I=>(T.own.push(I),I),M=I=>({uC:{value:Ke(...I.c)},uS:{value:I.s}}),D=(I,Y,K=v)=>{let J=new pt(P(Rh(I)),P(Y));return K.add(J),J};T.uTile=Array.from({length:Math.max(1,T.n)},()=>new et),T.move=Array.from({length:Math.max(1,T.n)},()=>new et);for(let I of l.meshes)if(I.kind==="base"||I.kind==="fine"){let Y=D(I,E(Gn,M(I),{defines:{GLOW:1},side:Ct}));Y.userData={fine:I.kind==="fine",out:I.out,end:-I.box[0][2],near:I.near,from:I.mid,all:I.ni,mid:-(I.box[0][2]+I.box[1][2])/2},Y.name=I.kind}else if(I.kind==="tiles"){let Y=E(Gn,{...M(I),uTile:{value:T.uTile},uMove:{value:T.move}},{defines:{TILES:T.n}});T.tm=D(I,Y),I.t&&(T.tm.material=[Y],T.tm.userData={t:I.t,u:I.u})}else if(I.kind==="ground"){let Y=P(new xt(l.bmp[I.img]));Y.colorSpace=ci,Y.minFilter=gi,Y.anisotropy=Math.min(4,s.capabilities.getMaxAnisotropy()),Y.flipY=!0,Y.needsUpdate=!0,D(I,E(Rg,{...M(I),uMap:{value:Y},uW:{value:Ke(...l.wide)},uY:{value:new Ne(I.y0,I.y1)}}))}else if(I.kind==="water"){let Y=D(I,E(Cg,{...M(I),uKind:{value:I.lava?2:I.fall?1:0},uFoam:{value:Zi(I.foam||"#ffffff")}},{transparent:!I.lava,depthWrite:!!I.lava,side:Ct}));Y.renderOrder=2}else if(I.kind==="far"){let Y=D(I,E(Gn,{...M(I),uPar:{value:0}},{defines:{FAR:1,GLOW:1},side:Ct}));T.far=Y,Y.frustumCulled=!1}else if(I.kind==="dyn"){let Y=new Ci;Y.position.set(...I.pos);let K=D(I,E(Gn,M(I),{defines:{GLOW:1},side:Ct}),Y);v.add(Y),T.dyn.push({p:Y,o:K,e:I,at:Y.position.clone()})}for(let I of T.dyn)if(I.e.in){let Y=T.dyn.find(K=>K.e.name===I.e.in);Y&&(I.p.position.sub(Y.at),I.at=I.p.position.clone(),Y.p.add(I.p))}f.add(v),Ye(T,!0),d=null}function at(T){if(T.data){f.remove(T.g);for(let l of T.own)l.dispose();T.glyph?.geometry.dispose(),T.glyph?.material.dispose(),T.glyph=T.data=T.g=T.far=null,T.dyn=[]}}let De={lock:[0,0,0,0],open:[1,1,1,0]};function Ye(T,l){if(!T.data||!p||!T.n)return;let v=T.data,P=v.glyph||{face:"#4c4a34",edge:"#fff8e6"},M=[],D=[],I=[],Y=[],K=[];for(let ae=0;ae<T.n;ae++){K.push(Y.length);let ie=T.first+ae,de=y.tiles[ie],pe=de==="done"?T.c.done:de==="now"||de==="open"?T.c.now:null;T.uTile[ae].set(pe?.x||0,pe?.y||0,pe?.z||0,pe?de==="open"?.55:.92:0),T.move[ae].z=de==="now"?.6:0,T.move[ae].w=de==="lock"?1:0;let Pe=v.tiles[ae],je=Zi(de==="done"?"#ffffff":de==="lock"?P.lock||P.face:P.on||"#3b2a08"),$e=Zi(de==="done"?P.tick||"#2c6b22":de==="lock"?P.lockEdge||P.edge:P.onEdge||"#fff6cf"),Ze=ie===y.me&&!y.crown,ht=de==="done"?["tick"]:[...String(ie+1)],Ae=(de==="done"?1:ht.length>1?.98:1.08)*(Ze?.8:1),At=ht.map(gt=>p.g[gt].adv),hi=-At.reduce((gt,oi)=>gt+oi,0)/2;ht.forEach((gt,oi)=>{let It=p.g[gt],$i=M.length/3;hi+=At[oi]/2;let tt=Math.cos(Pe[3]),wt=Math.sin(Pe[3]);for(let Rt=0;Rt<It.n;Rt++){let ft=(It.v[Rt*3]+hi)*Ae,yt=It.v[Rt*3+2]*Ae*1.1+(Ze?.4:.02),wi=It.v[Rt*3+1]*Ae*.8+(v.top||.43)-.012;M.push(Pe[0]+ft*tt+yt*wt,Pe[1]+wi,Pe[2]-ft*wt+yt*tt);let Hn=It.l[Rt],gs=It.f[Rt]?je:$e;D.push(Math.min(255,gs.x*Hn*255),Math.min(255,gs.y*Hn*255),Math.min(255,gs.z*Hn*255),255),I.push(ae)}for(let Rt of It.i)Y.push(Rt+$i);hi+=At[oi]/2})}let J=new bt;J.setAttribute("p",new vt(new Float32Array(M.flatMap((ae,ie)=>ie%3===2?[ae,0]:[ae])),4)),J.setAttribute("c",new vt(new Uint8Array(D),4,!0)),J.setAttribute("idx",new vt(new Float32Array(I),1)),J.setIndex(Y),K.push(Y.length),T.gi=K,T.glyph?(T.glyph.geometry.dispose(),T.glyph.geometry=J):(d=T,T.uV??={value:0},T.uVC??={value:Ke()},T.glyph=new pt(J,E(Gn,{uC:{value:Ke()},uS:{value:1},uTile:{value:T.uTile},uMove:{value:T.move}},{defines:{TILES:T.n,GLYPH:1}})),T.glyph.frustumCulled=!1,T.g.add(T.glyph)),d=null,Z=!0}async function st(){let T=await wh(e+"common.bin",ye.signal),l={g:{},m:{}};for(let v of T.meshes){if(v.kind!=="dyn")continue;let P=v.name;if(P[0]==="g"&&P[1]==="_"){let M=P.slice(2),D=new Int16Array(v.data.buffer),I=[],Y=[],K=[];for(let J=0;J<v.nv;J++)I.push(v.c[0]+D[J*6]*v.s,v.c[1]+D[J*6+1]*v.s,v.c[2]+D[J*6+2]*v.s),Y.push(Math.min(1.12,v.data[J*12+8]/v.lv*1.12)),K.push(v.data[J*12+11]>v.lv/2);l.g[M]={v:I,l:Y,f:K,n:v.nv,i:[...v.ib],adv:v.adv}}else{if(P.startsWith("puff")){let M=[];for(let K=0;K<v.nv;K++)M.push(v.data[K*12+8]);let D=[...M].sort((K,J)=>K-J),I=D[D.length*.04|0],Y=D[D.length*.97|0];for(let K=0;K<v.nv;K++)v.data.fill(Ei((M[K]-I)/(Y-I),0,1)*v.lv,K*12+8,K*12+11)}l.m[P]={geo:Rh(v),c:v.c,s:v.s}}}p=l}let Je=(T,l,v)=>{let P=p.m[T],M=new pt(P.geo,E(Gn,{uC:{value:Ke(...P.c)},uS:{value:P.s},uTint:{value:Zi(l)},uTintK:{value:l==="#ffffff"?0:1}},{side:Ct})),D=new Ci;M.scale.setScalar(v),D.add(M);let I=new pt(Et,E(pl,{uCol:{value:Ke(.05,.05,.12)},uK:{value:.42},uMode:{value:2}},{transparent:!0,depthWrite:!1}));return I.rotation.x=-Math.PI/2,I.scale.set(v*1.55,v*1.35,1),I.position.set(v*.16,.02,v*.05),I.renderOrder=1,D.add(I),D.o=M,D.sh=I,D.k=v,D},Et=new vn(1,1),Ie=null,_t,rt,Tt=[];function Lt(){Ie&&(f.remove(Ie),Ie.o.material.dispose(),Ie.sh.material.dispose()),Ie=Je(y.crown?"queen":"pawn","#ffffff",y.crown?.7:.74),f.add(Ie)}_t=new pt(Et,E(pl,{uCol:{value:Ke(1,.9,.5)},uK:{value:.9},uMode:{value:0}},{transparent:!0,depthWrite:!1,blending:An})),_t.rotation.x=-Math.PI/2,_t.renderOrder=3,_t.scale.set(4.6,4.4,1),f.add(_t),rt=new pt(new Yo(1.02,1.22,2.6,28,1,!0),E(pl,{uCol:{value:Ke(1,.9,.5)},uK:{value:.2},uMode:{value:1}},{transparent:!0,depthWrite:!1,blending:An,side:Ct})),rt.renderOrder=3,f.add(rt);let Dt=(T,l)=>Q(T,l).add(Ke(0,0,-.46)),Yt=140,Gt=[],z=[],Wt=new Xe,ut=new ri,dt=new bi,le=Ke(),St=Ke();function Oe(){for(let T of["puff0","puff1","puff2"]){let l=p.m[T],v=l.geo.clone(),P=new Yi(new Float32Array(Yt*2),2);v.setAttribute("aFade",P);let M=new Ar(v,E(Gn,{uC:{value:Ke(...l.c)},uS:{value:l.s},uLit:{value:Ke(1,1,1)},uShade:{value:Ke(.6,.7,.9)},uLit2:{value:Ke()},uShade2:{value:Ke()}},{defines:{INST:1},transparent:!0}),Yt);M.frustumCulled=!1,M.count=0,M.renderOrder=5,f.add(M),Gt.push(M)}for(let T of h){let l=hl(T.i*77+5);if(T.veils=[],T.sky=[],T.i){for(let v=0;v<30;v++){let P=(v%10-4.5)*3.1+(l()-.5)*2,M=v/10|0;T.veils.push([P,-.2+M*1.5+(l()-.5)*1.1+Math.abs(P)*.05,1.4+M*2.2+(l()-.5)*2.4,1.9+l()*1.3+M*.3,v%3,l()*6.3,l()])}for(let v=8;v<T.len+4;v+=3.4)for(let P of[-1,1])T.veils.push([P*(3.3+l()*3.6),.2+l()*1.6,v+(l()-.5)*2,1.4+l()*1.6,(v+P)%3|0,l()*6.3,l()])}for(let v=0;v<(T.puffs||0);v++){let P=l()<.5?-1:1;T.sky.push([P*(9+l()*34),T.i===3?-9-l()*5+(v%3===0?18:0):12+l()*9,l()*T.len*1.2+14,2.6+l()*4,v%3,l()*6.3,l()])}if(T.i===3)for(let v=0;v<34;v++)T.sky.push([(l()-.5)*58,-11-l()*4,l()*(T.len+30)-6,3.5+l()*4,v%3,l()*6.3,l()])}}function Ge(T,l,v){let P=[0,0,0],M=null,D=[];for(let ie of h)if(ie.sky&&(ie===T||ie===l&&l!==T)&&ie.sky.length&&y.veil[ie.i]<.5)for(let de of ie.sky)D.push([ie,de,1,0]);for(let ie of h)if(ie.i&&y.veil[ie.i]>.001&&ie.z-V<75&&V<ie.z+ie.len)for(let de of ie.veils)D.push([ie,de,y.veil[ie.i],1]);let I=-m.position.z,Y=Math.tan(m.fov*Math.PI/360)*ge[0]/ge[1];for(let ie of D)ie.d=ie[0].z+ie[1][2]-I;D.sort((ie,de)=>de.d-ie.d);let K=null;for(let[ie,de,pe,Pe]of D){let je=de[4],$e=Gt[je],Ze=P[je];if(Ze>=Yt)continue;let ht=Pe?wg(Ei(pe*1.5-de[6]*.5,0,1)):1,Ae=1-ht,At=Math.sign(de[0])||1,nt=de[0]+At*Ae*9+Math.sin(v*.22+de[5])*.35+(Pe?0:v*.12*(de[6]+.4)%30),hi=de[1]+Ae*2.2+Math.sin(v*.35+de[5]*2)*.14,gt=-(ie.z+de[2]),oi=de[3]*(Pe?.25+.75*ht:1),It=ie.z+de[2]-I;It<-4||Math.abs(nt+(Pe?X(ie.z+de[2]):0)-m.position.x)>(It*1.15+2)*Y+oi*2.4||(Wt.compose(le.set(nt+(Pe?X(ie.z+de[2]):0),hi+ne(ie.z+de[2]),gt),ut.setFromEuler(dt.set(0,de[5]*.35,0)),St.set(oi,oi*.8,oi*.9)),$e.setMatrixAt(Ze,Wt),$e.geometry.attributes.aFade.array[Ze*2]=Pe?Ei(ht*1.6,0,1):1,$e.geometry.attributes.aFade.array[Ze*2+1]=Pe,P[je]++,Pe&&(K=ie))}let J=K||T,ae=Gt[0].material.uniforms.uLit.value;for(let ie=0;ie<3;ie++){let de=Gt[ie];de.count=P[ie],de.visible=P[ie]>0,P[ie]&&(de.instanceMatrix.needsUpdate=!0,de.geometry.attributes.aFade.needsUpdate=!0);let pe=de.material.uniforms;pe.uLit.value.copy(T.lit),pe.uShade.value.copy(T.shade),pe.uLit2.value.lerpVectors(J.lit,T.lit,J===T?0:.4),pe.uShade2.value.lerpVectors(J.shade,T.shade,J===T?0:.45)}}let L=280,_=new bt,q=new Float32Array(L*4),ce=hl(3);for(let T=0;T<L*4;T++)q[T]=ce();_.setAttribute("position",new vt(new Float32Array(L*3),3)),_.setAttribute("seed",new vt(q,4));let $=new Ia(_,E(Lg,{uVel:{value:Ke()},uBox:{value:Ke(22,14,30)},uWob:{value:Ke()},uSize:{value:.1},uPx:{value:900},uTwk:{value:0},uA:{value:Ke()},uB:{value:Ke()},uShape:{value:0},uOp:{value:1}},{transparent:!0,depthWrite:!1}));$.frustumCulled=!1,$.renderOrder=6,f.add($);function be(T){if($.w===T)return;$.w=T;let l=T.dust,v=$.material.uniforms;_.setDrawRange(0,Math.round(l.n*(W>1?.5:1))),v.uVel.value.set(...l.vel),v.uWob.value.set(...l.wob),v.uSize.value=l.size,v.uTwk.value=l.twk||0,R(v.uA,l.a),R(v.uB,l.b),v.uShape.value=l.shape,v.uOp.value=l.op,$.material.blending=T.i>3?An:Xi,$.material.needsUpdate=!0,te(T)}let fe=null;function ee(T){let l=new bt,v=T==="bird",P=v?[0,0,-.18,.55,0,-.1,1.05,0,.16,.5,0,.1,0,0,.16]:[0,0,-.1,.75,0,-.72,1,0,-.28,.42,0,.06,.72,0,.55,.2,0,.42,0,0,.16],M=P.length/3,D=[...P,...P.map((ae,ie)=>ie%3?ae:-ae)],I=Array(M*4).fill(0),Y=[];for(let ae=1;ae<M-1;ae++)Y.push(0,ae,ae+1,M,M+ae+1,M+ae);let K=v?[0,.04,-.42,.09,0,-.1,-.09,0,-.1,0,-.03,.42]:[0,.05,-.28,.05,0,0,-.05,0,0,0,.02,.26],J=D.length/3;D.push(...K);for(let ae=0;ae<4;ae++)I.push(v?0:1,0);return Y.push(J,J+1,J+2,J+1,J+3,J+2),l.setAttribute("position",new vt(new Float32Array(D),3)),l.setAttribute("uv",new vt(new Float32Array(I.slice(0,D.length/3*2)),2)),l.setIndex(Y),l}function te(T){fe&&(f.remove(fe),fe.geometry.dispose(),fe.material.dispose(),fe.dispose(),fe=null);let l=T.fly;if(!l||i)return;let v=ee(l.kind),P=new Float32Array(l.n*4),M=new Float32Array(l.n*3),D=hl(T.i+40);for(let I=0;I<l.n;I++)P[I*4]=D(),P[I*4+1]=D(),P[I*4+2]=D(),P[I*4+3]=D(),Zi(l.cols[I%l.cols.length]).toArray(M,I*3);v.setAttribute("a",new Yi(P,4)),v.setAttribute("tint",new Yi(M,3)),fe=new Ar(v,E(Dg,{uFlap:{value:l.flap}},{side:Ct}),l.n),fe.f=l,fe.a=P,fe.w=T,fe.frustumCulled=!1,f.add(fe)}function Me(T){if(!fe)return;let l=fe.f,v=fe.a,P=fe.w,M=l.kind==="bird",D=M?46:26;for(let I=0;I<l.n;I++){let Y=v[I*4],K=v[I*4+1],J=v[I*4+2],ae=v[I*4+3],ie=je=>{let $e=M?((J*D+je*(1.1+Y))%D+D)%D-6+V-P.z:J*P.len;return le.set(M?(K-.5)*30+Math.sin(je*.3+Y*9)*5:X(P.z+$e)+(K<.5?-1:1)*(1.7+K*4)+Math.sin(je*.7*(1+ae)+Y*20)*1.3,ai(l.h[0],l.h[1],ae)+Math.sin(je*(M?.6:1.9)+Y*30)*(M?.8:.35)+ne(P.z+J*P.len),-(P.z+$e)+(M?0:Math.cos(je*.53*(1+Y)+ae*20)*1.6))},de=ie(T).clone(),pe=ie(T+.12),Pe=Math.atan2(-(pe.x-de.x),-(pe.z-de.z));Wt.compose(de,ut.setFromEuler(dt.set(0,Pe,0)),St.setScalar(l.size*(.75+.5*ae))),fe.setMatrixAt(I,Wt)}fe.instanceMatrix.needsUpdate=!0}let Te=2.1,U=1.9,V=0,oe=null,ue=0,ge=[1,1,1],Se=0,Be=0,se=()=>y.reach<5?h[y.reach+1].z-4.6:h[5].z+21.6;function ze(){let T=ge[0]/ge[1],l=Ei((T-.46)/(1.7-.46),0,1);m.fov=ai(50,36,l);let v=ai(5.7,5.6,l),P=ai(6.9,9.6,l),M=ai(10.4,8.6,l),D=Ah(V,h[5].z+6,h[5].z+20),I=V-D*2.2,Y=ai(ne(I),ne(I+3),.5),K=ai(X(I),X(I+4),.4);m.position.set(K*.8,Y+v*(1+D*.12)+Se*3,-(I-P*(1+D*.42))),m.lookAt(ai(X(I+M),X(I+M+3),.5)*.72,Y+.15+Se+D*2.1,-(I+M+D*3)),m.updateMatrixWorld(),g.uCam.value.copy(m.position)}function Le(){let T=xe(V+3),l=h[T.i+1],v=V+3-(T.z+T.len-7),P=l?Ah(v,0,14)*0+Ei(v/7,0,1)*.5:0,M=h[T.i-1],D=V+3-T.z,I=T,Y=l||T;M&&D<7&&(I=M,Y=T,P=.5+Ei(D/7,0,1)*.5),P=P*P*(3-2*P);let K=(ie,de)=>g[ie].value.lerpVectors(I.c[de],Y.c[de],P),J=(ie,de,pe=0)=>g[ie].value=ai(I[de]??pe,Y[de]??pe,P);K("uTop","top"),K("uMid","mid"),K("uHor","hor"),K("uSunC","sunc"),g.uSun.value.lerpVectors(I.sunv,Y.sunv,P).normalize(),J("uSunK","sunk",1),J("uNear","near"),J("uFar","far"),J("uDisc","disc",.999),J("uStars","stars"),J("uAur","aur"),J("uNeb","neb");for(let ie of h)ie.uV&&(ie.uV.value=ie.i?y.veil[ie.i]*.93:0,ie.uVC.value.lerpVectors(T.c.hor,ie.c.veil,ie===T?.8:.35));let ae=T.i?y.veil[T.i]:0;return g.uVeil.value=ai(g.uVeil.value,ae*.86,.25),ae&&g.uVeilC.value.copy(T.c.veil),[T,P>.5?Y:I,l]}let me=null;function qe(T){if(!me)return;me.t+=T;let l=me;if(l.wait>0){l.wait-=T,l.t=0;return}let v=Math.min(1,l.t/l.d),P=l.path[l.i],M=l.path[l.i+1],D=v<.14?0:(v-.14)/.86,I=D*D*(3-2*D)*.35+D*.65,Y=Dt(P,Ke()),K=Dt(M,Ke()),J=Y.distanceTo(K);Ie.position.lerpVectors(Y,K,I),Ie.position.y+=Math.sin(Math.PI*D)*(1.05+J*.13);let ae=v<.14?1-Math.sin(v/.14*Math.PI)*.26:D>.93?1-(1-(1-D)/.07)*.2:1+Math.sin(Math.PI*D)*.1;if(Ie.o.scale.set(Ie.k/Math.sqrt(ae),Ie.k*ae,Ie.k/Math.sqrt(ae)),Ie.sh.position.y=ai(Y.y,K.y,I)-Ie.position.y+.02,Ie.o.rotation.y=Math.sin(D*Math.PI)*.5*(l.i%2?1:-1),(oe!==null||l.follow)&&(oe=ai(we(P),we(M),I)-Te),v>=1)if(ui(M),l.i++,l.t=0,l.i>=l.path.length-1)me=null,Ie.o.rotation.y=0,Ie.o.scale.setScalar(Ie.k),A=l.to,l.done?.();else{let ie=_e(l.path[l.i+1]);y.veil[ie.i]>.5&&(Br(ie.i),l.wait=1.5)}}let ct=[];function ui(T){let l=_e(T);T<C&&l.move&&ct.push({v:l.move[T-l.first],t:0}),zn=1}let zn=0,Ti=[];function Br(T){y.veil[T]>.5&&!Ti.some(l=>l.i===T)&&Ti.push({i:T,t:0}),H=Math.max(H,4)}function Wa(T,l,v){for(let P of T.dyn){let M=P.e,D=P.p,I=P.at;if(M.loop){let[Y,K,J,ae]=M.loop,ie=l*J+ae*Math.sign(J||1);D.position.set(I.x+Math.cos(ie)*Y,I.y+Math.sin(l*2+ae)*.012,I.z+Math.sin(ie)*K);let de=-Math.sin(ie)*Y*Math.sign(J),pe=Math.cos(ie)*K*Math.sign(J);D.rotation.y=Math.atan2(-pe,de)}if(M.float){let[Y,K,J]=M.float;D.position.set(I.x+Math.sin(l*J*.6)*Y,I.y+Math.sin(l*J)*K,I.z),D.rotation.z=Math.sin(l*J*.8)*.03}if(M.spin&&(D.rotation[M.ax||"z"]=(M.rest||0)+l*M.spin),M.swing&&(D.rotation[M.ax||"z"]=Math.sin(l*M.swing[1]+(M.swing[2]||0))*M.swing[0]+(M.swing[3]||0)),M.fly){let[Y,K,J,ae,ie,de]=M.fly,pe=((l*ae+ie)%1+1)%1;D.position.set(I.x+(pe-.5)*Y,I.y+Math.sin(pe*Math.PI)*K,I.z+(pe-.5)*J)}if(M.orbit){let[Y,K,J,ae,ie]=M.orbit,de=l*ae+ie;D.position.set(I.x+Math.cos(de)*Y,I.y+Math.sin(de*2)*K,I.z+Math.sin(de)*J),D.rotation.y=-de-(ae>0?0:Math.PI),D.rotation.z=.35*Math.sign(ae)*-1}if(M.pulse){let[Y,K,J]=M.pulse,ae=(l+J)%Y/K;D.scale.setScalar(i?.001:ae<1?Math.max(.001,Math.sin(Math.PI*Math.min(1,ae*1.6))**.5*(ae>.31&&ae<.69?1:.99)+0*ae):.001)}T.act?.(P,l,v)}}let fn=Ke();function Qi(T){for(let v of Tt)f.remove(v.g),v.g.o.material.dispose(),v.g.sh.material.dispose();if(Tt.length=0,y.friends=T,!p)return;let l=new Map;for(let v of T){let P=l.get(v.at)||[];P.push(v),l.set(v.at,P)}for(let[v,P]of l)P.slice(0,3).forEach((M,D)=>{let I=Je(v>=C?"queen":"pawn",M.color,.46);I.f=M,f.add(I),Tt.push({g:I,f:M,at:v,i:D,n:P.length})});kn(),Z=!0}let Gr=[[-1.02,.3],[1.02,.3],[-1.02,-.62]];function kn(){for(let T of Tt){let l=_e(T.at),v=y.veil[l.i]>.5&&l.i>0;if(T.g.visible=!v&&!!l.data&&Math.abs(we(T.at)-V)<48,T.g.visible){let P=Gr[T.i],M=T.at>=C?1.5:1;Q(T.at,fn),T.g.position.set(fn.x+P[0]*M,fn.y-.03,fn.z+P[1]*M)}}}let Vi=Ke();function Ai(T,l,v){return Vi.set(T,l,v).project(m),{x:(Vi.x*.5+.5)*ge[0],y:(-Vi.y*.5+.5)*ge[1],in:Vi.z<1&&Vi.z>-1&&Math.abs(Vi.x)<1.15&&Math.abs(Vi.y)<1.1,d:m.position.distanceTo(fn.set(T,l,v))}}let di={N:C,LEN:b,W:h,get focus(){return V},get stats(){return re},get aim(){return oe??V},get limit(){return se()},get veilAt(){return y.reach<5?y.reach+1:0},yOf:we,palInfo:T=>({id:Tt[T].f.id,at:Tt[T].at}),get lod(){return W},get near(){return Math.abs(V-(we(y.me)-Te))<3.2},get world(){return xe(V+2.2).i},get moving(){return!!me||Ti.length>0},get busy(){return Math.abs(ue)>.3||oe!==null||!!me},head(T=null){let l=Ie?.position||Dt(y.me,Ke());return Ai(l.x,l.y+(y.crown?1.86:1.52),l.z)},pal(T){let l=Tt[T];if(!l||!l.g.visible)return null;let v=l.g.position;return{...Ai(v.x,v.y+(l.at>=C?1.24:1),v.z),f:l.f,at:l.at,i:l.i,n:l.n}},get pals(){return Tt.length},veil(){let T=h.find(v=>v.i&&y.veil[v.i]>.5&&v.z+4>V);if(!T)return null;let l=T.z+.5;return{...Ai(X(T.z-.1),ne(T.z-.1)+4,-l),w:T.i}},tileAt(T,l){let v=-1,P=1e9;for(let M of h)if(M.data)for(let D=0;D<M.n;D++){let I=M.first+D;if(Math.abs(we(I)-V)>40||(Q(I,le),le.z>m.position.z-1))continue;let Y=Ai(le.x-1.2,le.y,le.z+1.15),K=Ai(le.x+1.2,le.y,le.z-1.15),J=Math.max(0,(44-Math.abs(K.x-Y.x))/2),ae=Math.min(Y.x,K.x)-J,ie=Math.max(Y.x,K.x)+J,de=Math.min(Y.y,K.y),pe=Math.max(Y.y,K.y),Pe=Math.max(0,(34-(pe-de))/2);if(T>=ae&&T<=ie&&l>=de-Pe&&l<=pe+Pe){let je=Math.hypot(T-(ae+ie)/2,l-(de+pe)/2);je<P&&(P=je,v=I)}}return v},tileBox(T){Q(T,le);let l=Ai(le.x-1.1,le.y,le.z+1.05),v=Ai(le.x+1.1,le.y,le.z-1.05);return{x:(l.x+v.x)/2,y:(l.y+v.y)/2,w:Math.abs(v.x-l.x),h:Math.abs(l.y-v.y)}},set(T){let l=T.tiles&&T.tiles.join()!==y.tiles.join(),v=T.me!==void 0&&T.me!==y.me,P=T.crown!==void 0&&T.crown!==y.crown;if(Object.assign(y,T),P&&p&&Lt(),T.veil&&(y.veil=T.veil.map((M,D)=>Ti.some(I=>I.i===D)?y.veil[D]:M)),l||v||P)for(let M of h)Ye(M);v&&!me&&(A=y.me),!me&&Ie&&Dt(A,Ie.position),Z=!0},friends:Qi,hop(T,l,v){if(i||!Ie){A=l,y.me=l,Ie&&Dt(l,Ie.position);for(let I of h)Ye(I);for(let I=1;I<=_e(l).i;I++)y.veil[I]=0;oe=null,V=Ei(we(l)-Te,0,se()),Z=!0,v?.();return}let P=[],M=Math.abs(l-T);if(M<=5)for(let I=T;I!==l;I+=Math.sign(l-T))P.push(I);else for(let I=0;I<5;I++)P.push(Math.round(ai(T,l,I/5)));P.push(l),A=T,me={path:P,i:0,t:-.12,d:M>5?.62:.56,to:l,follow:!0,done:v,wait:0},oe=we(T)-Te;let D=_e(P[1]);y.veil[D.i]>.5&&(Br(D.i),me.wait=1.6)},reveal:Br,go(T,l){oe=Ei(T,U,se()),ue=0,(l||i)&&(V=oe,oe=null),Z=!0},home(T){di.go(we(y.me)-Te,T)},toTile(T,l){di.go(we(T)-Te,l)},push(T){oe=null,ue=0;let l=se(),v=V+T;v<U&&(v=V+T*.3*Math.max(0,1+(V-U)/2.5)),v>l&&(v=V+T*.3*Math.max(0,1-(V-l)/2.5)),V=v,Z=!0},fling(T){ue=Ei(T,-60,60),Z=!0},shake(T){let l=_e(T);l.move&&ct.push({v:l.move[T-l.first],t:0,no:1})},size(T,l,v){ge=[T,l,v],s.setPixelRatio(v),s.setSize(T,l,!1),m.aspect=T/l,ze(),m.updateProjectionMatrix(),$.material.uniforms.uPx.value=l*v*1.15,Z=!0},start(){B||!S||(B=!0,G=0,O=requestAnimationFrame(qa))},stop(){B=!1,cancelAnimationFrame(O)},draw(T,l=.016){N=T,zr(l),kr()},want:T=>ve(h[T]),get failed(){return Re},bytes(){let T=new Set,l=0;return f.traverse(v=>{let P=v.geometry;if(P)for(let M of[P.index,...Object.values(P.attributes)]){let D=M?.isInterleavedBufferAttribute?M.data.array:M?.array;D&&!T.has(D)&&(T.add(D),l+=D.byteLength)}for(let M of Object.values(v.material?.uniforms||{})){let D=M?.value;D?.isTexture&&D.image&&!T.has(D)&&(T.add(D),l+=D.image.width*D.image.height*4*(D.generateMipmaps?1.33:1))}}),l},dispose(){S=!1,di.stop(),ye.abort();for(let T of h)at(T);for(let T of Tt)T.g.o.material.dispose(),T.g.sh.material.dispose();if(p)for(let T of Object.values(p.m))T.geo.dispose();for(let T of Gt)T.geometry.dispose(),T.material.dispose(),T.dispose();fe&&(fe.geometry.dispose(),fe.material.dispose(),fe.dispose());for(let T of[w,$,_t,rt,Ie?.o,Ie?.sh])T&&(T.geometry.dispose(),T.material.dispose());Et.dispose(),n.removeEventListener("webglcontextlost",Xa),s.dispose(),s.forceContextLoss()},gl:s,scene:f,cam:m,get memory(){return{...s.info.memory,programs:s.info.programs.length}}},En=[],Wi=0,gl=2;function zr(T){if(g.uT.value=N%3600,ue){V+=ue*T,ue*=Math.exp(-T*2.6);let P=se();(V<U||V>P)&&(ue*=Math.exp(-T*14)),Math.abs(ue)<.12&&(ue=0)}if(oe!==null){let P=oe-V;V+=P*(1-Math.exp(-T*(me?7:5.5))),Math.abs(P)<.01&&!me&&(V=oe,oe=null)}let l=se();oe===null&&!ue&&!di.held&&(V<U&&(V=U+(V-U)*Math.exp(-T*12)),V>l&&(V=l+(V-l)*Math.exp(-T*12)));for(let P=Ti.length;P--;){let M=Ti[P];M.t+=T,y.veil[M.i]=1-Ei(M.t/2.6,0,1),M.t>=2.6&&(y.veil[M.i]=0,Ti.splice(P,1),kn(),o())}qe(T);for(let P=ct.length;P--;){let M=ct[P];M.t+=T,M.no?(M.v.y=Math.sin(M.t*46)*.1*Math.exp(-M.t*7),M.t>.7&&(M.v.y=0,ct.splice(P,1))):(M.v.x=-.11*Math.sin(Math.min(M.t/.42,1)*Math.PI)*(1-M.t),M.t>.42&&(M.v.x=0,ct.splice(P,1)))}zn=Math.max(0,zn-T*1.6);let v=xe(V+3).i;for(let P of h){let M=P.z-V,D=V-(P.z+P.len);M<34&&D<8&&!P.data&&(P.i<=v||y.veil[P.i]<.5||M<16)?ve(P).catch(()=>{}):P.data&&(M>70||D>30)&&!me&&at(P)}}function kr(){ze();let[T,l,v]=Le(),P=N;if(p){be(l);for(let M of h)if(M.g){let D=M.z-V<62&&V<M.z+M.len+3;if(M.g.visible=D,D){if(Wa(M,i?0:P,.016),M.far){let K=M.z+M.len;M.far.material.uniforms.uPar.value=-Math.max(0,V-M.z)*.55*0-0,M.far.visible=!(v&&M===T&&y.veil[M.i+1]<.5&&K-V<13)&&!(M!==T&&M.i<T.i)&&!(M.i>T.i&&M.z-V>18)}let I=[15,15,13,10,8][W],Y=[M.i?5.5:4,3.5,3,1,-3][W];if(M.gi){let K=M.n,J=Pe=>Ei(Math.ceil((V+Pe-M.z-4.6)/3.1),0,K),ae=J(-6.5),ie=J(Y+3),de=J(33);M.glyph.geometry.setDrawRange(M.gi[ae],M.gi[de]-M.gi[ae]);let pe=M.tm?.userData.t;if(pe){let Pe=M.tm.userData.u,je=M.tm.geometry,$e=pe[K];je.clearGroups(),ie>ae&&je.addGroup(pe[ae],pe[ie]-pe[ae],0);let Ze=Math.max(ae,ie),ht=J(46);ht>Ze&&je.addGroup($e+Pe[Ze],Pe[ht]-Pe[Ze],0)}}for(let K of M.g.children){let J=K.userData;if(J.fine!==void 0){let ae=M.z+J.mid-V;K.visible=(!J.fine||ae<I)&&(M.i<=T.i||ae<(M.i===3?26:34))&&M.z+J.end>-m.position.z+.4,ae>Y||y.veil[M.i]>.6&&M.i?K.geometry.setDrawRange(J.from,J.all-J.from):K.geometry.setDrawRange(0,J.near)}}}}if(Ie){if(!me){Dt(A,Ie.position);let Y=i?0:Math.max(0,Math.sin(P*2.2))*.035;Ie.o.scale.set(Ie.k*(1-Y*.5),Ie.k*(1+Y),Ie.k*(1-Y*.5)),Ie.sh.position.y=.02}let M=y.me;Q(M,le);let D=_e(M),I=y.tiles[M]==="now"&&!me||y.crown;_t.visible=rt.visible=I&&!!D.data,_t.position.set(le.x,le.y-.02,le.z),rt.position.set(le.x,le.y+1.25,le.z),_t.material.uniforms.uCol.value.copy(D.c.now),rt.material.uniforms.uCol.value.copy(D.c.now),_t.material.uniforms.uK.value=.62+.12*Math.sin(P*2.4),D.move&&M<C&&(D.move[M-D.first].z=.45+.2*Math.sin(P*2.4))}kn(),Ge(T,l===T?v||T:l,i?0:P),Me(P),w.visible=!0,s.render(f,m),re={calls:s.info.render.calls,tris:s.info.render.triangles,...s.info.memory},a(di)}}function qa(T){if(!B)return;O=requestAnimationFrame(qa);let l=G?Math.min(.05,(T-G)/1e3):.016,v=Z||ue||oe!==null||me||Ti.length||ct.length||di.held;Wi=v?0:Wi+l;let P=v?0:Wi>25?62:i?250:30;if(G&&T-G<P)return;let M=G?T-G:16;G=T,N+=l,Z=!1;let D=performance.now();if(zr(l),kr(),v&&Wi===0&&(En.push(M),En.length>=45)){let I=[...En].sort((Y,K)=>Y-K)[22];En.length=0,I>24&&W<4?(W++,ms()):I<11.5}}function ms(){let T=[2,1.6,1.3,1.1,1][W];ge[2]>T&&di.size(ge[0],ge[1],Math.min(ge[2],T)),$.w=null}let Xa=T=>{T.preventDefault(),di.stop(),r()};return n.addEventListener("webglcontextlost",Xa),await st(),S&&(Oe(),Lt()),di}export{dR as createRoad};
