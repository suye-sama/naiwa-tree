(()=>{var ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sh=0,zl=1,bh=2;var Mr=1,Th=2,ps=3,Un=0,Be=1,Qe=2,yn=0,xi=1,ms=2,kl=3,Vl=4,Eh=5;var Zn=100,wh=101,Ah=102,Ch=103,Rh=104,Ih=200,Ph=201,Dh=202,Lh=203,ua=204,da=205,Nh=206,Uh=207,Fh=208,Oh=209,Bh=210,zh=211,kh=212,Vh=213,Gh=214,fa=0,pa=1,ma=2,vi=3,ga=4,_a=5,xa=6,va=7,Gl=0,Hh=1,Wh=2,hn=0,Hl=1,Wl=2,Xl=3,Sr=4,ql=5,Yl=6,Zl=7;var Jl=300,oi=301,Ti=302,Ja=303,$a=304,br=306,ya=1e3,pn=1001,Ma=1002,Ee=1003,Xh=1004;var Tr=1005;var Ce=1006,Ka=1007;var li=1008;var ze=1009,$l=1010,Kl=1011,gs=1012,ja=1013,un=1014,tn=1015,Mn=1016,Qa=1017,to=1018,_s=1020,jl=35902,Ql=35899,tc=1021,ec=1022,en=1023,gn=1026,ci=1027,eo=1028,no=1029,Ei=1030,io=1031;var so=1033,Er=33776,wr=33777,Ar=33778,Cr=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,ho=37492,uo=37496,fo=37488,po=37489,mo=37490,go=37491,_o=37808,xo=37809,vo=37810,yo=37811,Mo=37812,So=37813,bo=37814,To=37815,Eo=37816,wo=37817,Ao=37818,Co=37819,Ro=37820,Io=37821,Po=36492,Do=36494,Lo=36495,No=36283,Uo=36284,Fo=36285,Oo=36286;var Fs=2300,Sa=2301,ca=2302,wl=2303,Al=2400,Cl=2401,Rl=2402;var qh=3200;var nc=0,Yh=1,Bn="",Fe="srgb",yi="srgb-linear",Os="linear",ie="srgb";var _i=7680;var Il=519,Zh=512,Jh=513,$h=514,Bo=515,Kh=516,jh=517,zo=518,Qh=519,ba=35044;var ic="300 es",ln=2e3,ji=2001;function ud(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tu(){let i=Qi("canvas");return i.style.display="block",i}var Gc={},ts=null;function Bs(...i){let t="THREE."+i.shift();ts?ts("log",t,...i):console.log(t,...i)}function eu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=eu(i);let t="THREE."+i.shift();if(ts)ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Bt(...i){i=eu(i);let t="THREE."+i.shift();if(ts)ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zs(...i){let t=i.join(" ");t in Gc||(Gc[t]=!0,zt(...i))}function nu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var iu={[fa]:pa,[ma]:xa,[ga]:va,[vi]:_a,[pa]:fa,[xa]:ma,[va]:ga,[_a]:vi},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hc=1234567,Ds=Math.PI/180,es=180/Math.PI;function mn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function sc(i,t){return(i%t+t)%t}function fd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function pd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ls(i,t,e){return(1-e)*i+e*t}function md(i,t,e,n){return Ls(i,t,1-Math.exp(-e*n))}function gd(i,t=1){return t-Math.abs(sc(i,t*2)-t)}function _d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yd(i,t){return i+Math.random()*(t-i)}function Md(i){return i*(.5-Math.random())}function Sd(i){i!==void 0&&(Hc=i);let t=Hc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bd(i){return i*Ds}function Td(i){return i*es}function Ed(i){return(i&i-1)===0&&i!==0}function wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ad(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),h=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sn={DEG2RAD:Ds,RAD2DEG:es,generateUUID:mn,clamp:Xt,euclideanModulo:sc,mapLinear:fd,inverseLerp:pd,lerp:Ls,damp:md,pingpong:gd,smoothstep:_d,smootherstep:xd,randInt:vd,randFloat:yd,randFloatSpread:Md,seededRandom:Sd,degToRad:bd,radToDeg:Td,isPowerOfTwo:Ed,ceilPowerOfTwo:wd,floorPowerOfTwo:Ad,setQuaternionFromProperEuler:Cd,normalize:re,denormalize:on},tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*v;m<0&&(h=-h,f=-f,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);p=Math.sin(p*M)/b,o=Math.sin(o*M)/b,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+v*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+v*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*f-c*h,t[e+1]=l*g+u*h+c*d-o*f,t[e+2]=c*g+u*f+o*h-l*d,t[e+3]=u*g-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new I,Wc=new Oe,Wt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],b=s[4],y=s[7],C=s[2],A=s[5],P=s[8];return r[0]=a*v+o*M+l*C,r[3]=a*m+o*b+l*A,r[6]=a*p+o*y+l*P,r[1]=c*v+u*M+d*C,r[4]=c*m+u*b+d*A,r[7]=c*p+u*y+d*P,r[2]=h*v+f*M+g*C,r[5]=h*m+f*b+g*A,r[8]=h*p+f*y+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=e*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new Wt,Xc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){let i={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?Os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yi]:{primaries:t,whitePoint:n,transfer:Os,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var Jt=Rd();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Li,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Li===void 0&&(Li=Qi("canvas")),Li.width=t.width,Li.height=t.height;let s=Li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Id=0,ns=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=mn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nl(s[a].image)):r.push(nl(s[a]))}else r=nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Pd=0,il=new I,Le=class i extends _n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pn,s=pn,r=Ce,a=li,o=en,l=ze,c=i.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=mn(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Jl;Le.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,C=(p+1)/2,A=(u+h)/4,P=(d+v)/4,x=(g+m)/4;return b>y&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=P/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=x/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=x/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-v)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends _n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Le(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ns(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ks=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ee=class i{constructor(t,e,n,s,r,a,o,l,c,u,d,h,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,f,g,v,m)}set(t,e,n,s,r,a,o,l,c,u,d,h,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),a=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,g=c*u,v=c*d;e[0]=h+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,g=c*u,v=c*d;e[0]=h-v*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-h*d,e[8]=g*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+g,e[10]=h-v*d}else if(t.order==="XZY"){let h=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dd,t,Ld)}lookAt(t,e,n){let s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Gn.crossVectors(n,Ge),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Gn.crossVectors(n,Ge)),Gn.normalize(),Nr.crossVectors(Ge,Gn),s[0]=Gn.x,s[4]=Nr.x,s[8]=Ge.x,s[1]=Gn.y,s[5]=Nr.y,s[9]=Ge.y,s[2]=Gn.z,s[6]=Nr.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],b=n[7],y=n[11],C=n[15],A=s[0],P=s[4],x=s[8],T=s[12],k=s[1],R=s[5],B=s[9],N=s[13],O=s[2],z=s[6],V=s[10],G=s[14],at=s[3],nt=s[7],dt=s[11],gt=s[15];return r[0]=a*A+o*k+l*O+c*at,r[4]=a*P+o*R+l*z+c*nt,r[8]=a*x+o*B+l*V+c*dt,r[12]=a*T+o*N+l*G+c*gt,r[1]=u*A+d*k+h*O+f*at,r[5]=u*P+d*R+h*z+f*nt,r[9]=u*x+d*B+h*V+f*dt,r[13]=u*T+d*N+h*G+f*gt,r[2]=g*A+v*k+m*O+p*at,r[6]=g*P+v*R+m*z+p*nt,r[10]=g*x+v*B+m*V+p*dt,r[14]=g*T+v*N+m*G+p*gt,r[3]=M*A+b*k+y*O+C*at,r[7]=M*P+b*R+y*z+C*nt,r[11]=M*x+b*B+y*V+C*dt,r[15]=M*T+b*N+y*G+C*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15],M=l*f-c*h,b=o*f-c*d,y=o*h-l*d,C=a*f-c*u,A=a*h-l*u,P=a*d-o*u;return e*(v*M-m*b+p*y)-n*(g*M-m*C+p*A)+s*(g*b-v*C+p*P)-r*(g*y-v*A+m*P)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=e*o-n*a,b=e*l-s*a,y=e*c-r*a,C=n*l-s*o,A=n*c-r*o,P=s*c-r*l,x=u*v-d*g,T=u*m-h*g,k=u*p-f*g,R=d*m-h*v,B=d*p-f*v,N=h*p-f*m,O=M*N-b*B+y*R+C*k-A*T+P*x;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(o*N-l*B+c*R)*z,t[1]=(s*B-n*N-r*R)*z,t[2]=(v*P-m*A+p*C)*z,t[3]=(h*A-d*P-f*C)*z,t[4]=(l*k-a*N-c*T)*z,t[5]=(e*N-s*k+r*T)*z,t[6]=(m*y-g*P-p*b)*z,t[7]=(u*P-h*y+f*b)*z,t[8]=(a*B-o*k+c*x)*z,t[9]=(n*k-e*B-r*x)*z,t[10]=(g*A-v*y+p*M)*z,t[11]=(d*y-u*A-f*M)*z,t[12]=(o*T-a*R-l*x)*z,t[13]=(e*R-n*T+s*x)*z,t[14]=(v*b-g*C-m*M)*z,t[15]=(u*C-d*b+h*M)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,v=a*u,m=a*d,p=o*d,M=l*c,b=l*u,y=l*d,C=n.x,A=n.y,P=n.z;return s[0]=(1-(v+p))*C,s[1]=(f+y)*C,s[2]=(g-b)*C,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(h+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+b)*P,s[9]=(m-M)*P,s[10]=(1-(h+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ni.set(s[0],s[1],s[2]).length(),o=Ni.set(s[4],s[5],s[6]).length(),l=Ni.set(s[8],s[9],s[10]).length();r<0&&(a=-a),sn.copy(this);let c=1/a,u=1/o,d=1/l;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=u,sn.elements[5]*=u,sn.elements[6]*=u,sn.elements[8]*=d,sn.elements[9]*=d,sn.elements[10]*=d,e.setFromRotationMatrix(sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ln,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===ln)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ji)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ln,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===ln)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ji)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ni=new I,sn=new ee,Dd=new I(0,0,0),Ld=new I(1,1,1),Gn=new I,Nr=new I,Ge=new I,Yc=new ee,Zc=new Oe,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nd=0,Jc=new I,Ui=new Oe,An=new ee,Ur=new I,Ss=new I,Ud=new I,Fd=new Oe,$c=new I(1,0,0),Kc=new I(0,1,0),jc=new I(0,0,1),Qc={type:"added"},Od={type:"removed"},Fi={type:"childadded",child:null},sl={type:"childremoved",child:null},ve=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new cn,n=new Oe,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Wt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(Kc,t)}rotateZ(t){return this.rotateOnAxis(jc,t)}translateOnAxis(t,e){return Jc.copy(t).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(Kc,t)}translateZ(t){return this.translateOnAxis(jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Ss,Ur,this.up):An.lookAt(Ur,Ss,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(An),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,Ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ve.DEFAULT_UP=new I(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bd={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=sc(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rl(a,r,t+1/3),this.g=rl(a,r,t),this.b=rl(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Jt.workingToColorSpace(Pe.copy(this),t),Math.round(Xt(Pe.r*255,0,255))*65536+Math.round(Xt(Pe.g*255,0,255))*256+Math.round(Xt(Pe.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Pe.copy(this),e);let n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Fe){Jt.workingToColorSpace(Pe.copy(this),t);let e=Pe.r,n=Pe.g,s=Pe.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(Fr);let n=Ls(Hn.h,Fr.h,e),s=Ls(Hn.s,Fr.s,e),r=Ls(Hn.l,Fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pe=new Gt;Gt.NAMES=su;var Vs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gs=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},rn=new I,Cn=new I,al=new I,Rn=new I,Oi=new I,Bi=new I,th=new I,ol=new I,ll=new I,cl=new I,hl=new pe,ul=new pe,dl=new pe,Dn=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rn.subVectors(t,e),s.cross(rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rn.subVectors(s,e),Cn.subVectors(n,e),al.subVectors(t,e);let a=rn.dot(rn),o=rn.dot(Cn),l=rn.dot(al),c=Cn.dot(Cn),u=Cn.dot(al),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(a,Rn.y),l.addScaledVector(o,Rn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return hl.setScalar(0),ul.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(t,e),ul.fromBufferAttribute(t,n),dl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hl,r.x),a.addScaledVector(ul,r.y),a.addScaledVector(dl,r.z),a}static isFrontFacing(t,e,n,s){return rn.subVectors(n,e),Cn.subVectors(t,e),rn.cross(Cn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),rn.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Oi.subVectors(s,n),Bi.subVectors(r,n),ol.subVectors(t,n);let l=Oi.dot(ol),c=Bi.dot(ol);if(l<=0&&c<=0)return e.copy(n);ll.subVectors(t,s);let u=Oi.dot(ll),d=Bi.dot(ll);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Oi,a);cl.subVectors(t,r);let f=Oi.dot(cl),g=Bi.dot(cl);if(g>=0&&f<=g)return e.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Bi,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return th.subVectors(r,s),o=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(th,o);let p=1/(m+v+h);return a=v*p,o=h*p,e.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),Br.subVectors(this.max,bs),zi.subVectors(t.a,bs),ki.subVectors(t.b,bs),Vi.subVectors(t.c,bs),Wn.subVectors(ki,zi),Xn.subVectors(Vi,ki),fi.subVectors(zi,Vi);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-fi.z,fi.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,fi.z,0,-fi.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-fi.y,fi.x,0];return!fl(e,zi,ki,Vi,Br)||(e=[1,0,0,0,1,0,0,0,1],!fl(e,zi,ki,Vi,Br))?!1:(zr.crossVectors(Wn,Xn),e=[zr.x,zr.y,zr.z],fl(e,zi,ki,Vi,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},In=[new I,new I,new I,new I,new I,new I,new I,new I],an=new I,Or=new xn,zi=new I,ki=new I,Vi=new I,Wn=new I,Xn=new I,fi=new I,bs=new I,Br=new I,zr=new I,pi=new I;function fl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),u=n.dot(pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var xe=new I,kr=new tt,zd=0,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ba,this.updateRanges=[],this.gpuType=tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=on(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=on(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=on(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=on(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ba&&(t.usage=this.usage),t}};var Hs=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ws=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},kd=new xn,Ts=new I,pl=new I,Fn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);let e=Ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(pl)),this.expandByPoint(Ts.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vd=0,$e=new ee,ml=new ve,Gi=new I,He=new xn,Es=new xn,Te=new I,me=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ud(t)?Ws:Hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,n){return $e.makeTranslation(t,e,n),this.applyMatrix4($e),this}scale(t,e,n){return $e.makeScale(t,e,n),this.applyMatrix4($e),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(He.min,Es.min),He.expandByPoint(Te),Te.addVectors(He.max,Es.max),He.expandByPoint(Te)):(He.expandByPoint(Es.min),He.expandByPoint(Es.max))}He.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Te.fromBufferAttribute(o,c),l&&(Gi.fromBufferAttribute(t,c),Te.add(Gi)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new I,l[x]=new I;let c=new I,u=new I,d=new I,h=new tt,f=new tt,g=new tt,v=new I,m=new I;function p(x,T,k){c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,k),h.fromBufferAttribute(r,x),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,k),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),o[x].add(v),o[T].add(v),o[k].add(v),l[x].add(m),l[T].add(m),l[k].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let x=0,T=M.length;x<T;++x){let k=M[x],R=k.start,B=k.count;for(let N=R,O=R+B;N<O;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new I,y=new I,C=new I,A=new I;function P(x){C.fromBufferAttribute(s,x),A.copy(C);let T=o[x];b.copy(T),b.sub(C.multiplyScalar(C.dot(T))).normalize(),y.crossVectors(A,T);let R=y.dot(l[x])<0?-1:1;a.setXYZW(x,b.x,b.y,b.z,R)}for(let x=0,T=M.length;x<T;++x){let k=M[x],R=k.start,B=k.count;for(let N=R,O=R+B;N<O;N+=3)P(t.getX(N+0)),P(t.getX(N+1)),P(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,d=new I;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Ae(h,u,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Aa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ba,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ue=new I,Xs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=on(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=on(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=on(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=on(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Bs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Bs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Gd=0,vn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=xi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=da,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rs=class extends vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hi,ws=new I,Wi=new I,Xi=new I,qi=new tt,As=new tt,ru=new ee,Vr=new I,Cs=new I,Gr=new I,eh=new tt,gl=new tt,nh=new tt,qs=class extends ve{constructor(t=new rs){if(super(),this.isSprite=!0,this.type="Sprite",Hi===void 0){Hi=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Aa(e,5);Hi.setIndex([0,1,2,0,2,3]),Hi.setAttribute("position",new Xs(n,3,0,!1)),Hi.setAttribute("uv",new Xs(n,2,3,!1))}this.geometry=Hi,this.material=t,this.center=new tt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),ru.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Hr(Vr.set(-.5,-.5,0),Xi,a,Wi,s,r),Hr(Cs.set(.5,-.5,0),Xi,a,Wi,s,r),Hr(Gr.set(.5,.5,0),Xi,a,Wi,s,r),eh.set(0,0),gl.set(1,0),nh.set(1,1);let o=t.ray.intersectTriangle(Vr,Cs,Gr,!1,ws);if(o===null&&(Hr(Cs.set(-.5,.5,0),Xi,a,Wi,s,r),gl.set(0,1),o=t.ray.intersectTriangle(Vr,Gr,Cs,!1,ws),o===null))return;let l=t.ray.origin.distanceTo(ws);l<t.near||l>t.far||e.push({distance:l,point:ws.clone(),uv:Dn.getInterpolation(ws,Vr,Cs,Gr,eh,gl,nh,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Hr(i,t,e,n,s,r){qi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(As.x=r*qi.x-s*qi.y,As.y=s*qi.x+r*qi.y):As.copy(qi),i.copy(t),i.x+=As.x,i.y+=As.y,i.applyMatrix4(ru)}var Pn=new I,_l=new I,Wr=new I,qn=new I,xl=new I,Xr=new I,vl=new I,Jn=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_l.copy(t).add(e).multiplyScalar(.5),Wr.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(_l);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wr),o=qn.dot(this.direction),l=-qn.dot(Wr),c=qn.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_l).addScaledVector(Wr,h),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){xl.subVectors(e,t),Xr.subVectors(n,t),vl.crossVectors(xl,Xr);let a=this.direction.dot(vl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,t);let l=o*this.direction.dot(Xr.crossVectors(qn,Xr));if(l<0)return null;let c=o*this.direction.dot(xl.cross(qn));if(c<0||l+c>a)return null;let u=-o*qn.dot(vl);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ih=new ee,mi=new Jn,qr=new Fn,sh=new I,Yr=new I,Zr=new I,Jr=new I,yl=new I,$r=new I,rh=new I,Kr=new I,Qt=class extends ve{constructor(t=new me,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){$r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(yl.fromBufferAttribute(d,t),a?$r.addScaledVector(yl,u):$r.addScaledVector(yl.sub(e),u))}e.add($r)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(qr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(qr,sh)===null||mi.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(r).invert(),mi.copy(t.ray).applyMatrix4(ih),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,C=b;y<C;y+=3){let A=o.getX(y),P=o.getX(y+1),x=o.getX(y+2);s=jr(this,p,t,n,c,u,d,A,P,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=jr(this,a,t,n,c,u,d,M,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,C=b;y<C;y+=3){let A=y,P=y+1,x=y+2;s=jr(this,p,t,n,c,u,d,A,P,x),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let M=m,b=m+1,y=m+2;s=jr(this,a,t,n,c,u,d,M,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Hd(i,t,e,n,s,r,a,o){let l;if(t.side===Be?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Un,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kr);return c<e.near||c>e.far?null:{distance:c,point:Kr.clone(),object:i}}function jr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Yr),i.getVertexPosition(l,Zr),i.getVertexPosition(c,Jr);let u=Hd(i,t,e,n,Yr,Zr,Jr,rh);if(u){let d=new I;Dn.getBarycoord(rh,Yr,Zr,Jr,d),s&&(u.uv=Dn.getInterpolatedAttribute(s,o,l,c,d,new tt)),r&&(u.uv1=Dn.getInterpolatedAttribute(r,o,l,c,d,new tt)),a&&(u.normal=Dn.getInterpolatedAttribute(a,o,l,c,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};Dn.getNormal(Yr,Zr,Jr,h.normal),u.face=h,u.barycoord=d}return u}var Ys=class extends Le{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ee,u=Ee,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yi=new ee,ah=new ee,Qr=[],oh=new xn,Wd=new ee,Rs=new Qt,Is=new Fn,Mi=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),oh.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(oh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Is.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),t.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yi),ah.multiplyMatrices(n,Yi),Rs.matrixWorld=ah,Rs.raycast(t,Qr);for(let a=0,o=Qr.length;a<o;a++){let l=Qr[a];l.instanceId=r,l.object=this,e.push(l)}Qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(s*this.count),s,this.count,eo,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ml=new I,Xd=new I,qd=new Wt,Ke=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ml.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ml),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qd.getNormalMatrix(t),s=this.coplanarPoint(Ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new Fn,Yd=new tt(.5,.5),ta=new I,as=class{constructor(t=new Ke,e=new Ke,n=new Ke,s=new Ke,r=new Ke,a=new Ke){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],b=r[13],y=r[14],C=r[15];if(s[0].setComponents(c-a,f-u,p-g,C-M).normalize(),s[1].setComponents(c+a,f+u,p+g,C+M).normalize(),s[2].setComponents(c+o,f+d,p+v,C+b).normalize(),s[3].setComponents(c-o,f-d,p-v,C-b).normalize(),n)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,f-h,p-m,C-y).normalize();else if(s[4].setComponents(c-l,f-h,p-m,C-y).normalize(),e===ln)s[5].setComponents(c+l,f+h,p+m,C+y).normalize();else if(e===ji)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);let e=Yd.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Si=class extends vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lh=new ee,Pl=new Jn,ea=new Fn,na=new I,Js=class extends ve{constructor(t=new me,e=new Si){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,t.ray.intersectsSphere(ea)===!1)return;lh.copy(s).invert(),Pl.copy(t.ray).applyMatrix4(lh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,v=f;g<v;g++){let m=c.getX(g);na.fromBufferAttribute(d,m),ch(na,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,v=f;g<v;g++)na.fromBufferAttribute(d,g),ch(na,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ch(i,t,e,n,s,r,a){let o=Pl.distanceSqToPoint(i);if(o<e){let l=new I;Pl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var $s=class extends Le{constructor(t=[],e=oi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ks=class extends Le{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kn=class extends Le{constructor(t,e,n=un,s,r,a,o=Ee,l=Ee,c,u=gn,d=1){if(u!==gn&&u!==ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ca=class extends Kn{constructor(t,e=un,n=oi,s,r,a=Ee,o=Ee,l,c=gn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},js=class extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jn=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2));function g(v,m,p,M,b,y,C,A,P,x,T){let k=y/P,R=C/x,B=y/2,N=C/2,O=A/2,z=P+1,V=x+1,G=0,at=0,nt=new I;for(let dt=0;dt<V;dt++){let gt=dt*R-N;for(let pt=0;pt<z;pt++){let Ft=pt*k-B;nt[v]=Ft*M,nt[m]=gt*b,nt[p]=O,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[p]=A>0?1:-1,u.push(nt.x,nt.y,nt.z),d.push(pt/P),d.push(1-dt/x),G+=1}}for(let dt=0;dt<x;dt++)for(let gt=0;gt<P;gt++){let pt=h+gt+z*dt,Ft=h+gt+z*(dt+1),Kt=h+(gt+1)+z*(dt+1),ne=h+(gt+1)+z*dt;l.push(pt,Ft,ne),l.push(Ft,Kt,ne),at+=6}o.addGroup(f,at,T),f+=at,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var On=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,v=[],m=n/2,p=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function M(){let y=new I,C=new I,A=0,P=(e-t)/n;for(let x=0;x<=r;x++){let T=[],k=x/r,R=k*(e-t)+t;for(let B=0;B<=s;B++){let N=B/s,O=N*l+o,z=Math.sin(O),V=Math.cos(O);C.x=R*z,C.y=-k*n+m,C.z=R*V,d.push(C.x,C.y,C.z),y.set(z,P,V).normalize(),h.push(y.x,y.y,y.z),f.push(N,1-k),T.push(g++)}v.push(T)}for(let x=0;x<s;x++)for(let T=0;T<r;T++){let k=v[T][x],R=v[T+1][x],B=v[T+1][x+1],N=v[T][x+1];(t>0||T!==0)&&(u.push(k,R,N),A+=3),(e>0||T!==r-1)&&(u.push(R,B,N),A+=3)}c.addGroup(p,A,0),p+=A}function b(y){let C=g,A=new tt,P=new I,x=0,T=y===!0?t:e,k=y===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*k,0),h.push(0,k,0),f.push(.5,.5),g++;let R=g;for(let B=0;B<=s;B++){let O=B/s*l+o,z=Math.cos(O),V=Math.sin(O);P.x=T*V,P.y=m*k,P.z=T*z,d.push(P.x,P.y,P.z),h.push(0,k,0),A.x=z*.5+.5,A.y=V*.5*k+.5,f.push(A.x,A.y),g++}for(let B=0;B<s;B++){let N=C+B,O=R+B;y===!0?u.push(O,O+1,N):u.push(O+1,O,N),x+=3}c.addGroup(p,x,y===!0?1:2),p+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qs=class i extends On{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new tt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new ee;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Xt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},os=class extends Xe{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ra=class extends os{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ia=new I,Sl=new rc,bl=new rc,Tl=new rc,Qn=class extends Xe{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ia.subVectors(s[0],s[1]).add(s[0]),c=ia);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ia),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Sl.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,v,m),bl.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,v,m),Tl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),bl.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Tl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Sl.calc(l),bl.calc(l),Tl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Zd(i,t){let e=1-i;return e*e*t}function Jd(i,t){return 2*(1-i)*i*t}function $d(i,t){return i*i*t}function Ns(i,t,e,n){return Zd(i,t)+Jd(i,e)+$d(i,n)}function Kd(i,t){let e=1-i;return e*e*e*t}function jd(i,t){let e=1-i;return 3*e*e*i*t}function Qd(i,t){return 3*(1-i)*i*i*t}function tf(i,t){return i*i*i*t}function Us(i,t,e,n,s){return Kd(i,t)+jd(i,e)+Qd(i,n)+tf(i,s)}var tr=class extends Xe{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,s.x,r.x,a.x,o.x),Us(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends Xe{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Us(t,s.x,r.x,a.x,o.x),Us(t,s.y,r.y,a.y,o.y),Us(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},er=class extends Xe{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Xe{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nr=class extends Xe{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ir=class extends Xe{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ns(t,s.x,r.x,a.x),Ns(t,s.y,r.y,a.y),Ns(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sr=class extends Xe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(hh(o,l.x,c.x,u.x,d.x),hh(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this}},Da=Object.freeze({__proto__:null,ArcCurve:Ra,CatmullRomCurve3:Qn,CubicBezierCurve:tr,CubicBezierCurve3:Ia,EllipseCurve:os,LineCurve:er,LineCurve3:Pa,QuadraticBezierCurve:nr,QuadraticBezierCurve3:ir,SplineCurve:sr}),La=class extends Xe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Da[s.type]().fromJSON(s))}return this}},rr=class extends La{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new er(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new nr(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new tr(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new os(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ls=class extends rr{constructor(t){super(t),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new rr().fromJSON(s))}return this}};function ef(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=au(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=of(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,d=l;for(let h=e;h<s;h+=e){let f=i[h],g=i[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return ar(r,a,e,o,l,c,0),a}function au(i,t,e,n,s){let r;if(s===xf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=uh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=uh(a/n|0,i[a],i[a+1],r);return r&&cs(r,r.next)&&(lr(r),r=r.next),r}function bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cs(e,e.next)||fe(e.prev,e,e.next)===0)){if(lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ar(i,t,e,n,s,r,a){if(!i)return;!a&&r&&df(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?sf(i,n,s,r):nf(i)){t.push(l.i,i.i,c.i),lr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=rf(bi(i),t),ar(i,t,e,n,s,r,2)):a===2&&af(i,t,e,n,s,r):ar(bi(i),t,e,n,s,r,1);break}}}function nf(i){let t=i.prev,e=i,n=i.next;if(fe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Ps(s,o,r,l,a,c,g.x,g.y)&&fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(fe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),v=Math.max(o,l,c),m=Math.max(u,d,h),p=Dl(f,g,t,e,n),M=Dl(v,m,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=M;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ps(o,u,l,d,c,h,b.x,b.y)&&fe(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ps(o,u,l,d,c,h,y.x,y.y)&&fe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ps(o,u,l,d,c,h,b.x,b.y)&&fe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ps(o,u,l,d,c,h,y.x,y.y)&&fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function rf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!cs(n,s)&&lu(n,e,e.next,s)&&or(n,s)&&or(s,n)&&(t.push(n.i,e.i,s.i),lr(e),lr(e.next),e=i=s),e=e.next}while(e!==i);return bi(e)}function af(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mf(a,o)){let l=cu(a,o);a=bi(a,a.next),l=bi(l,l.next),ar(a,t,e,n,s,r,0),ar(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function of(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=au(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(pf(c))}s.sort(lf);for(let r=0;r<s.length;r++)e=cf(s[r],e);return e}function lf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function cf(i,t){let e=hf(i,t);if(!e)return t;let n=cu(e,i);return bi(n,n.next),bi(e,e.next)}function hf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(cs(i,e))return e;do{if(cs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ou(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);or(e,i)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&uf(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function uf(i,t){return fe(i.prev,i,t.prev)<0&&fe(t.next,i,i.next)<0}function df(i,t,e,n){let s=i;do s.z===0&&(s.z=Dl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ff(s)}function ff(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Dl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ou(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ps(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&ou(i,t,e,n,s,r,a,o)}function mf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gf(i,t)&&(or(i,t)&&or(t,i)&&_f(i,t)&&(fe(i.prev,i,t.prev)||fe(i,t.prev,t))||cs(i,t)&&fe(i.prev,i,i.next)>0&&fe(t.prev,t,t.next)>0)}function fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cs(i,t){return i.x===t.x&&i.y===t.y}function lu(i,t,e,n){let s=ra(fe(i,t,e)),r=ra(fe(i,t,n)),a=ra(fe(e,n,i)),o=ra(fe(e,n,t));return!!(s!==r&&a!==o||s===0&&sa(i,e,t)||r===0&&sa(i,n,t)||a===0&&sa(e,i,n)||o===0&&sa(e,t,n))}function sa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ra(i){return i>0?1:i<0?-1:0}function gf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&lu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function or(i,t){return fe(i.prev,i,i.next)<0?fe(i,t,i.next)>=0&&fe(i,i.prev,t)>=0:fe(i,t,i.prev)<0||fe(i,i.next,t)<0}function _f(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cu(i,t){let e=Ll(i.i,i.x,i.y),n=Ll(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function uh(i,t,e,n){let s=Ll(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ll(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nl=class{static triangulate(t,e,n=2){return ef(t,e,n)}},Ln=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];dh(t),fh(n,t);let a=t.length;e.forEach(dh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,fh(n,e[l]);let o=Nl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function dh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var cr=class i extends me{constructor(t=new ls([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:vf,b,y=!1,C,A,P,x;if(p){b=p.getSpacedPoints(u),y=!0,h=!1;let j=p.isCatmullRomCurve3?p.closed:!1;C=p.computeFrenetFrames(u,j),A=new I,P=new I,x=new I}h||(m=0,f=0,g=0,v=0);let T=o.extractPoints(c),k=T.shape,R=T.holes;if(!Ln.isClockWise(k)){k=k.reverse();for(let j=0,it=R.length;j<it;j++){let Q=R[j];Ln.isClockWise(Q)&&(R[j]=Q.reverse())}}function N(j){let Q=10000000000000001e-36,U=j[0];for(let E=1;E<=j.length;E++){let et=E%j.length,st=j[et],Mt=st.x-U.x,K=st.y-U.y,w=Mt*Mt+K*K,_=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(U.x),Math.abs(U.y)),D=Q*_*_;if(w<=D){j.splice(et,1),E--;continue}U=st}}N(k),R.forEach(N);let O=R.length,z=k;for(let j=0;j<O;j++){let it=R[j];k=k.concat(it)}function V(j,it,Q){return it||Bt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(it,Q)}let G=k.length;function at(j,it,Q){let U,E,et,st=j.x-it.x,Mt=j.y-it.y,K=Q.x-j.x,w=Q.y-j.y,_=st*st+Mt*Mt,D=st*w-Mt*K;if(Math.abs(D)>Number.EPSILON){let q=Math.sqrt(_),$=Math.sqrt(K*K+w*w),Y=it.x-Mt/q,Tt=it.y+st/q,ft=Q.x-w/$,Dt=Q.y+K/$,Ot=((ft-Y)*w-(Dt-Tt)*K)/(st*w-Mt*K);U=Y+st*Ot-j.x,E=Tt+Mt*Ot-j.y;let rt=U*U+E*E;if(rt<=2)return new tt(U,E);et=Math.sqrt(rt/2)}else{let q=!1;st>Number.EPSILON?K>Number.EPSILON&&(q=!0):st<-Number.EPSILON?K<-Number.EPSILON&&(q=!0):Math.sign(Mt)===Math.sign(w)&&(q=!0),q?(U=-Mt,E=st,et=Math.sqrt(_)):(U=st,E=Mt,et=Math.sqrt(_/2))}return new tt(U/et,E/et)}let nt=[];for(let j=0,it=z.length,Q=it-1,U=j+1;j<it;j++,Q++,U++)Q===it&&(Q=0),U===it&&(U=0),nt[j]=at(z[j],z[Q],z[U]);let dt=[],gt,pt=nt.concat();for(let j=0,it=O;j<it;j++){let Q=R[j];gt=[];for(let U=0,E=Q.length,et=E-1,st=U+1;U<E;U++,et++,st++)et===E&&(et=0),st===E&&(st=0),gt[U]=at(Q[U],Q[et],Q[st]);dt.push(gt),pt=pt.concat(gt)}let Ft;if(m===0)Ft=Ln.triangulateShape(z,R);else{let j=[],it=[];for(let Q=0;Q<m;Q++){let U=Q/m,E=f*Math.cos(U*Math.PI/2),et=g*Math.sin(U*Math.PI/2)+v;for(let st=0,Mt=z.length;st<Mt;st++){let K=V(z[st],nt[st],et);Nt(K.x,K.y,-E),U===0&&j.push(K)}for(let st=0,Mt=O;st<Mt;st++){let K=R[st];gt=dt[st];let w=[];for(let _=0,D=K.length;_<D;_++){let q=V(K[_],gt[_],et);Nt(q.x,q.y,-E),U===0&&w.push(q)}U===0&&it.push(w)}}Ft=Ln.triangulateShape(j,it)}let Kt=Ft.length,ne=g+v;for(let j=0;j<G;j++){let it=h?V(k[j],pt[j],ne):k[j];y?(P.copy(C.normals[0]).multiplyScalar(it.x),A.copy(C.binormals[0]).multiplyScalar(it.y),x.copy(b[0]).add(P).add(A),Nt(x.x,x.y,x.z)):Nt(it.x,it.y,0)}for(let j=1;j<=u;j++)for(let it=0;it<G;it++){let Q=h?V(k[it],pt[it],ne):k[it];y?(P.copy(C.normals[j]).multiplyScalar(Q.x),A.copy(C.binormals[j]).multiplyScalar(Q.y),x.copy(b[j]).add(P).add(A),Nt(x.x,x.y,x.z)):Nt(Q.x,Q.y,d/u*j)}for(let j=m-1;j>=0;j--){let it=j/m,Q=f*Math.cos(it*Math.PI/2),U=g*Math.sin(it*Math.PI/2)+v;for(let E=0,et=z.length;E<et;E++){let st=V(z[E],nt[E],U);Nt(st.x,st.y,d+Q)}for(let E=0,et=R.length;E<et;E++){let st=R[E];gt=dt[E];for(let Mt=0,K=st.length;Mt<K;Mt++){let w=V(st[Mt],gt[Mt],U);y?Nt(w.x,w.y+b[u-1].y,b[u-1].x+Q):Nt(w.x,w.y,d+Q)}}}J(),lt();function J(){let j=s.length/3;if(h){let it=0,Q=G*it;for(let U=0;U<Kt;U++){let E=Ft[U];It(E[2]+Q,E[1]+Q,E[0]+Q)}it=u+m*2,Q=G*it;for(let U=0;U<Kt;U++){let E=Ft[U];It(E[0]+Q,E[1]+Q,E[2]+Q)}}else{for(let it=0;it<Kt;it++){let Q=Ft[it];It(Q[2],Q[1],Q[0])}for(let it=0;it<Kt;it++){let Q=Ft[it];It(Q[0]+G*u,Q[1]+G*u,Q[2]+G*u)}}n.addGroup(j,s.length/3-j,0)}function lt(){let j=s.length/3,it=0;ct(z,it),it+=z.length;for(let Q=0,U=R.length;Q<U;Q++){let E=R[Q];ct(E,it),it+=E.length}n.addGroup(j,s.length/3-j,1)}function ct(j,it){let Q=j.length;for(;--Q>=0;){let U=Q,E=Q-1;E<0&&(E=j.length-1);for(let et=0,st=u+m*2;et<st;et++){let Mt=G*et,K=G*(et+1),w=it+U+Mt,_=it+E+Mt,D=it+E+K,q=it+U+K;kt(w,_,D,q)}}}function Nt(j,it,Q){l.push(j),l.push(it),l.push(Q)}function It(j,it,Q){te(j),te(it),te(Q);let U=s.length/3,E=M.generateTopUV(n,s,U-3,U-2,U-1);Ut(E[0]),Ut(E[1]),Ut(E[2])}function kt(j,it,Q,U){te(j),te(it),te(U),te(it),te(Q),te(U);let E=s.length/3,et=M.generateSideWallUV(n,s,E-6,E-3,E-2,E-1);Ut(et[0]),Ut(et[1]),Ut(et[3]),Ut(et[1]),Ut(et[2]),Ut(et[3])}function te(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Ut(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Da[s.type]().fromJSON(s)),new i(n,t.options)}},vf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new tt(r,a),new tt(o,l),new tt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-d),new tt(h,1-g),new tt(v,1-p)]:[new tt(o,1-l),new tt(u,1-d),new tt(f,1-g),new tt(m,1-p)]}};function yf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hr=class i extends me{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,d=new I,h=new tt,f=new I,g=new I,v=new I,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=e;M++){let b=n+M*u*s,y=Math.sin(b),C=Math.cos(b);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*y,d.y=t[A].y,d.z=t[A].x*C,a.push(d.x,d.y,d.z),h.x=M/e,h.y=A/(t.length-1),o.push(h.x,h.y);let P=l[3*A+0]*y,x=l[3*A+1],T=l[3*A+0]*C;c.push(P,x,T)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let y=b+M*t.length,C=y,A=y+t.length,P=y+t.length+1,x=y+1;r.push(C,A,x),r.push(P,x,A)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ti=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let M=p*h-a;for(let b=0;b<c;b++){let y=b*d-r;g.push(y,-M,0),v.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let b=M+c*p,y=M+c*(p+1),C=M+1+c*(p+1),A=M+1+c*p;f.push(b,y,A),f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ur=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new I,h=new I,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let M=[],b=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let A=C/e;d.x=-t*Math.cos(s+A*r)*Math.sin(a+b*o),d.y=t*Math.cos(a+b*o),d.z=t*Math.sin(s+A*r)*Math.sin(a+b*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(A+y,1-b),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let b=u[p][M+1],y=u[p][M],C=u[p+1][M],A=u[p+1][M+1];(p!==0||a>0)&&f.push(b,y,A),(p!==n-1||l<Math.PI)&&f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ei=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new I,f=new I,g=new I;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let p=0;p<=s;p++){let M=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(p,M,y),l.push(M,b,y)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var dr=class i extends me{constructor(t=new ir(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new tt,u=new I,d=[],h=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function v(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),M(),p()}function m(b){u=t.getPointAt(b/e,u);let y=a.normals[b],C=a.binormals[b];for(let A=0;A<=s;A++){let P=A/s*Math.PI*2,x=Math.sin(P),T=-Math.cos(P);l.x=T*y.x+x*C.x,l.y=T*y.y+x*C.y,l.z=T*y.z+x*C.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let C=(s+1)*(b-1)+(y-1),A=(s+1)*b+(y-1),P=(s+1)*b+y,x=(s+1)*(b-1)+y;g.push(C,A,x),g.push(A,P,x)}}function M(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Da[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=wi(i[e]);for(let s in n)t[s]=n[s]}return t}function Mf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ac(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var hu={clone:wi,merge:Ne},Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wi(t.uniforms),this.uniformsGroups=Mf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Na=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ye=class extends vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ua=class extends vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fa=class extends vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function aa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}var ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oa=class extends ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cl:r=t,o=2*e-n;break;case Rl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cl:a=t,l=2*n-e;break;case Rl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-h*m+2*h*v-h*g,M=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let C=0;C!==o;++C)r[C]=p*a[u+C]+M*a[c+C]+b*a[l+C]+y*a[d+C];return r}},Ba=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},za=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ka=class extends ni{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.settings||this.DefaultSettings_,d=u.inTangents,h=u.outTangents;if(!d||!h){let v=(n-e)/(s-e),m=1-v;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*v;return r}let f=o*2,g=t-1;for(let v=0;v!==o;++v){let m=a[c+v],p=a[l+v],M=g*f+v*2,b=h[M],y=h[M+1],C=t*f+v*2,A=d[C],P=d[C+1],x=(n-e)/(s-e),T,k,R,B,N;for(let O=0;O<8;O++){T=x*x,k=T*x,R=1-x,B=R*R,N=B*R;let V=N*e+3*B*x*b+3*R*T*A+k*s-n;if(Math.abs(V)<1e-10)break;let G=3*B*(b-e)+6*R*x*(A-b)+3*T*(s-A);if(Math.abs(G)<1e-10)break;x=x-V/G,x=Math.max(0,Math.min(1,x))}r[v]=N*m+3*B*x*y+3*R*T*P+k*p}return r}},Ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=aa(e,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:aa(t.times,Array),values:aa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.settings=this.settings),e}setInterpolation(t){let e;switch(t){case Fs:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case ca:e=this.InterpolantFactoryMethodSmooth;break;case wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[h+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ze.prototype.ValueTypeName="";Ze.prototype.TimeBufferType=Float32Array;Ze.prototype.ValueBufferType=Float32Array;Ze.prototype.DefaultInterpolation=Sa;var ii=class extends Ze{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Fs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="color";var Ga=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="number";var Ha=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Oe.slerpFlat(r,0,a,c-o,a,c,l);return r}},fr=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends Ze{constructor(t,e,n){super(t,e,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Fs;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="vector";var ha={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(ph(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!ph(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ph(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Xa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Xa,hs=class{constructor(t){this.manager=t!==void 0?t:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi=new WeakMap,qa=class extends hs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ha.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Zi.get(a);d===void 0&&(d=[],Zi.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Qi("img");function l(){u(),e&&e(this);let d=Zi.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Zi.delete(this),r.manager.itemEnd(t)}function c(d){u(),s&&s(d),ha.remove(`image:${t}`);let h=Zi.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}Zi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ha.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var pr=class extends hs{constructor(t){super(t)}load(t,e,n,s){let r=new Le,a=new qa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},mr=class extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},gr=class extends mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},El=new ee,mh=new I,gh=new I,Ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=ze,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(mh),gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gh),e.updateMatrixWorld(),El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===ji||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(El)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oa=new I,la=new Oe,fn=new I,_r=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,la,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(oa,la,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yn=new I,_h=new tt,xh=new tt,De=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=es*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,_h,xh),e.subVectors(xh,_h)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var us=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fl=class extends Ul{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Fl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ji=-90,$i=1,Ya=class extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Ji,$i,t,e);s.layers=this.layers,this.add(s);let r=new De(Ji,$i,t,e);r.layers=this.layers,this.add(r);let a=new De(Ji,$i,t,e);a.layers=this.layers,this.add(a);let o=new De(Ji,$i,t,e);o.layers=this.layers,this.add(o);let l=new De(Ji,$i,t,e);l.layers=this.layers,this.add(l);let c=new De(Ji,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Za=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var oc="\\[\\]\\.:\\/",Tf=new RegExp("["+oc+"]","g"),lc="[^"+oc+"]",Ef="[^"+oc.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",lc),Af=/(WCOD+)?/.source.replace("WCOD",Ef),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),Rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),If=new RegExp("^"+wf+Af+Cf+Rf+"$"),Pf=["material","materials","bones","map"],Ol=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tf,"")}static parseTrackName(t){let e=If.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Ol;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var vh=new ee,xr=class{constructor(t,e,n=0,s=1/0){this.ray=new Jn(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Bt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vh),this}intersectObject(t,e=!0,n=[]){return Bl(t,this,n,e),n.sort(yh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Bl(t[s],this,n,e);return n.sort(yh),n}};function yh(i,t){return i.distance-t.distance}function Bl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bl(r[a],t,e,!0)}}var fs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Xt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Xt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Mh=new tt,vr=class{constructor(t=new tt(1/0,1/0),e=new tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var yr=class extends _n{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){zt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function cc(i,t,e,n){let s=Df(n);switch(e){case tc:return i*t;case eo:return i*t/s.components*s.byteLength;case no:return i*t/s.components*s.byteLength;case Ei:return i*t*2/s.components*s.byteLength;case io:return i*t*2/s.components*s.byteLength;case ec:return i*t*3/s.components*s.byteLength;case en:return i*t*4/s.components*s.byteLength;case so:return i*t*4/s.components*s.byteLength;case Er:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ao:case lo:return Math.max(i,16)*Math.max(t,8)/4;case ro:case oo:return Math.max(i,8)*Math.max(t,8)/2;case co:case ho:case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Po:case Do:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case No:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Df(i){switch(i){case ze:case $l:return{byteLength:1,components:1};case gs:case Kl:case Mn:return{byteLength:2,components:1};case Qa:case to:return{byteLength:2,components:4};case un:case ja:case tn:return{byteLength:4,components:1};case jl:case Ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Nu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nf(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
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
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Jf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sp=`#define PI 3.141592653589793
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
} // validated`,rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
#endif`,Ap=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Lp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Np=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,Km=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,jm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,eg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,og=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Uf,alphahash_pars_fragment:Ff,alphamap_fragment:Of,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:kf,aomap_fragment:Vf,aomap_pars_fragment:Gf,batching_pars_vertex:Hf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:Zf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Qf,color_fragment:tp,color_pars_fragment:ep,color_pars_vertex:np,color_vertex:ip,common:sp,cube_uv_reflection_fragment:rp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:hp,colorspace_fragment:up,colorspace_pars_fragment:dp,envmap_fragment:fp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ap,envmap_vertex:_p,fog_vertex:xp,fog_pars_vertex:vp,fog_fragment:yp,fog_pars_fragment:Mp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:bp,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ep,lights_pars_begin:wp,lights_toon_fragment:Cp,lights_toon_pars_fragment:Rp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Pp,lights_physical_fragment:Dp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Np,lights_fragment_maps:Up,lights_fragment_end:Fp,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:kp,map_fragment:Vp,map_pars_fragment:Gp,map_particle_fragment:Hp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphinstance_vertex:Yp,morphcolor_vertex:Zp,morphnormal_vertex:Jp,morphtarget_pars_vertex:$p,morphtarget_vertex:Kp,normal_fragment_begin:jp,normal_fragment_maps:Qp,normal_pars_fragment:tm,normal_pars_vertex:em,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:am,iridescence_pars_fragment:om,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:hm,project_vertex:um,dithering_fragment:dm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:_m,shadowmap_vertex:xm,shadowmask_pars_fragment:vm,skinbase_vertex:ym,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:Tm,specularmap_pars_fragment:Em,tonemapping_fragment:wm,tonemapping_pars_fragment:Am,transmission_fragment:Cm,transmission_pars_fragment:Rm,uv_pars_fragment:Im,uv_pars_vertex:Pm,uv_vertex:Dm,worldpos_vertex:Lm,background_vert:Nm,background_frag:Um,backgroundCube_vert:Fm,backgroundCube_frag:Om,cube_vert:Bm,cube_frag:zm,depth_vert:km,depth_frag:Vm,distance_vert:Gm,distance_frag:Hm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:Zm,meshbasic_frag:Jm,meshlambert_vert:$m,meshlambert_frag:Km,meshmatcap_vert:jm,meshmatcap_frag:Qm,meshnormal_vert:tg,meshnormal_frag:eg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:ag,meshtoon_frag:og,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:ug,sprite_vert:dg,sprite_frag:fg},_t={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Tn={basic:{uniforms:Ne([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ne([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ne([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ne([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ne([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ne([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ne([_t.points,_t.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ne([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ne([_t.common,_t.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ne([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ne([_t.sprite,_t.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Ne([_t.common,_t.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Ne([_t.lights,_t.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Tn.physical={uniforms:Ne([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var ko={r:0,b:0,g:0},Ai=new cn,pg=new ee;function mg(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let y=M.backgroundBlurriness>0;b=t.get(b,y)}return b}function g(M){let b=!1,y=f(M);y===null?m(a,o):y&&y.isColor&&(m(y,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,b){let y=f(b);y&&(y.isCubeTexture||y.mapping===br)?(c===void 0&&(c=new Qt(new jn(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:wi(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Ai.copy(b.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(Ai)),c.material.toneMapped=Jt.getTransfer(y.colorSpace)!==ie,(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Qt(new ti(2,2),new qe({name:"BackgroundMaterial",uniforms:wi(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(y.colorSpace)!==ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB(ko,ac(i)),e.buffers.color.setClear(ko.r,ko.g,ko.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:v,dispose:p}}function gg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(R,B,N,O,z){let V=!1,G=d(R,O,N,B);r!==G&&(r=G,c(r.object)),V=f(R,O,N,z),V&&g(R,O,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(R,B,N,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function d(R,B,N,O){let z=O.wireframe===!0,V=n[B.id];V===void 0&&(V={},n[B.id]=V);let G=R.isInstancedMesh===!0?R.id:0,at=V[G];at===void 0&&(at={},V[G]=at);let nt=at[N.id];nt===void 0&&(nt={},at[N.id]=nt);let dt=nt[z];return dt===void 0&&(dt=h(l()),nt[z]=dt),dt}function h(R){let B=[],N=[],O=[];for(let z=0;z<e;z++)B[z]=0,N[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:O,object:R,attributes:{},index:null}}function f(R,B,N,O){let z=r.attributes,V=B.attributes,G=0,at=N.getAttributes();for(let nt in at)if(at[nt].location>=0){let gt=z[nt],pt=V[nt];if(pt===void 0&&(nt==="instanceMatrix"&&R.instanceMatrix&&(pt=R.instanceMatrix),nt==="instanceColor"&&R.instanceColor&&(pt=R.instanceColor)),gt===void 0||gt.attribute!==pt||pt&&gt.data!==pt.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function g(R,B,N,O){let z={},V=B.attributes,G=0,at=N.getAttributes();for(let nt in at)if(at[nt].location>=0){let gt=V[nt];gt===void 0&&(nt==="instanceMatrix"&&R.instanceMatrix&&(gt=R.instanceMatrix),nt==="instanceColor"&&R.instanceColor&&(gt=R.instanceColor));let pt={};pt.attribute=gt,gt&&gt.data&&(pt.data=gt.data),z[nt]=pt,G++}r.attributes=z,r.attributesNum=G,r.index=O}function v(){let R=r.newAttributes;for(let B=0,N=R.length;B<N;B++)R[B]=0}function m(R){p(R,0)}function p(R,B){let N=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;N[R]=1,O[R]===0&&(i.enableVertexAttribArray(R),O[R]=1),z[R]!==B&&(i.vertexAttribDivisor(R,B),z[R]=B)}function M(){let R=r.newAttributes,B=r.enabledAttributes;for(let N=0,O=B.length;N<O;N++)B[N]!==R[N]&&(i.disableVertexAttribArray(N),B[N]=0)}function b(R,B,N,O,z,V,G){G===!0?i.vertexAttribIPointer(R,B,N,z,V):i.vertexAttribPointer(R,B,N,O,z,V)}function y(R,B,N,O){v();let z=O.attributes,V=N.getAttributes(),G=B.defaultAttributeValues;for(let at in V){let nt=V[at];if(nt.location>=0){let dt=z[at];if(dt===void 0&&(at==="instanceMatrix"&&R.instanceMatrix&&(dt=R.instanceMatrix),at==="instanceColor"&&R.instanceColor&&(dt=R.instanceColor)),dt!==void 0){let gt=dt.normalized,pt=dt.itemSize,Ft=t.get(dt);if(Ft===void 0)continue;let Kt=Ft.buffer,ne=Ft.type,J=Ft.bytesPerElement,lt=ne===i.INT||ne===i.UNSIGNED_INT||dt.gpuType===ja;if(dt.isInterleavedBufferAttribute){let ct=dt.data,Nt=ct.stride,It=dt.offset;if(ct.isInstancedInterleavedBuffer){for(let kt=0;kt<nt.locationSize;kt++)p(nt.location+kt,ct.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let kt=0;kt<nt.locationSize;kt++)m(nt.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let kt=0;kt<nt.locationSize;kt++)b(nt.location+kt,pt/nt.locationSize,ne,gt,Nt*J,(It+pt/nt.locationSize*kt)*J,lt)}else{if(dt.isInstancedBufferAttribute){for(let ct=0;ct<nt.locationSize;ct++)p(nt.location+ct,dt.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ct=0;ct<nt.locationSize;ct++)m(nt.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let ct=0;ct<nt.locationSize;ct++)b(nt.location+ct,pt/nt.locationSize,ne,gt,pt*J,pt/nt.locationSize*ct*J,lt)}}else if(G!==void 0){let gt=G[at];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(nt.location,gt);break;case 3:i.vertexAttrib3fv(nt.location,gt);break;case 4:i.vertexAttrib4fv(nt.location,gt);break;default:i.vertexAttrib1fv(nt.location,gt)}}}}M()}function C(){T();for(let R in n){let B=n[R];for(let N in B){let O=B[N];for(let z in O){let V=O[z];for(let G in V)u(V[G].object),delete V[G];delete O[z]}}delete n[R]}}function A(R){if(n[R.id]===void 0)return;let B=n[R.id];for(let N in B){let O=B[N];for(let z in O){let V=O[z];for(let G in V)u(V[G].object),delete V[G];delete O[z]}}delete n[R.id]}function P(R){for(let B in n){let N=n[B];for(let O in N){let z=N[O];if(z[R.id]===void 0)continue;let V=z[R.id];for(let G in V)u(V[G].object),delete V[G];delete z[R.id]}}}function x(R){for(let B in n){let N=n[B],O=R.isInstancedMesh===!0?R.id:0,z=N[O];if(z!==void 0){for(let V in z){let G=z[V];for(let at in G)u(G[at].object),delete G[at];delete z[V]}delete N[O],Object.keys(N).length===0&&delete n[B]}}}function T(){k(),a=!0,r!==s&&(r=s,c(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:k,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function _g(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function o(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];e.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*h[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function xg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==en&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let x=P===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ze&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==tn&&!x)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,maxSamples:C,samples:A}}function vg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ke,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,b=M*4,y=p.clippingState||null;l.value=y,y=u(g,h,b,f);for(let C=0;C!==b;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==v;++b,y+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var hi=4,du=[.125,.215,.35,.446,.526,.582],Ri=20,yg=256,Rr=new us,fu=new Gt,hc=null,uc=0,dc=0,fc=!1,Mg=new I,Go=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Mg}=r;hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,dc),this._renderer.xr.enabled=fc,t.scissorTest=!1,xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===oi||t.mapping===Ti?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ce,minFilter:Ce,generateMipmaps:!1,type:Mn,format:en,colorSpace:yi,depthBuffer:!1},s=pu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=Tg(r,t,e),this._ggxMaterial=bg(r,t,e)}return s}_compileMaterial(t){let e=new Qt(new me,t);this._renderer.compile(e,Rr)}_sceneToCubeUV(t,e,n,s,r){let l=new De(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(fu),d.toneMapping=hn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Qt(new jn,new $n({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,p=!1,M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,p=!0):(m.color.copy(fu),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let C=this._cubeSize;xs(s,y*C,b>2?C:0,C,C),d.setRenderTarget(s),p&&d.render(v,l),d.render(t,l)}d.toneMapping=f,d.autoClear=h,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===oi||t.mapping===Ti;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;xs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Rr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,f=d*h,{_lodMax:g}=this,v=this._sizeLods[n],m=3*v*(n>g-hi?n-g+hi:0),p=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,xs(r,m,p,3*v,2*v),s.setRenderTarget(r),s.render(o,Rr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,xs(t,m,p,3*v,2*v),s.setRenderTarget(t),s.render(o,Rr)}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Bt("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=c;let h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ri;m>Ri&&zt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);let p=[],M=0;for(let P=0;P<Ri;++P){let x=P/v,T=Math.exp(-x*x/2);p.push(T),P===0?M+=T:P<m&&(M+=2*T)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;let y=this._sizeLods[s],C=3*y*(s>b-hi?s-b+hi:0),A=4*(this._cubeSize-y);xs(e,C,A,3*y,2*y),l.setRenderTarget(e),l.render(d,Rr)}};function Sg(i){let t=[],e=[],n=[],s=i,r=i-hi+1+du.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-hi?l=du[a-i+hi-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),b=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let A=0;A<f;A++){let P=A%3*2/3-1,x=A>2?0:-1,T=[P,x,0,P+2/3,x,0,P+2/3,x+1,0,P,x,0,P+2/3,x+1,0,P,x+1,0];M.set(T,v*g*A),b.set(h,m*g*A);let k=[A,A,A,A,A,A];y.set(k,p*g*A)}let C=new me;C.setAttribute("position",new Ae(M,v)),C.setAttribute("uv",new Ae(b,m)),C.setAttribute("faceIndex",new Ae(y,p)),n.push(new Qt(C,null)),s>hi&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function pu(i,t,e){let n=new We(i,t,e);return n.texture.mapping=br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function bg(i,t,e){return new qe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:yg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Tg(i,t,e){let n=new Float32Array(Ri),s=new I(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xo(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function mu(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xo(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function gu(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Xo(){return`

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
	`}var Ho=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $s(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:yn});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=Ce),new Ya(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Eg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ja||f===$a)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new Ho(g.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,g=f===Ja||f===$a,v=f===oi||f===Ti;if(g||v){let m=e.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Go(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return g&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Go(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Ja?h.mapping=oi:f===$a&&(h.mapping=Ti),h}function l(h){let f=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function wg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zs("WebGLRenderer: "+n+" extension not supported."),s}}}function Ag(i,t,e,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)t.update(h[f],i.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,g=d.attributes.position,v=0;if(g===void 0)return;if(f!==null){let M=f.array;v=f.version;for(let b=0,y=M.length;b<y;b+=3){let C=M[b+0],A=M[b+1],P=M[b+2];h.push(C,A,A,P,P,C)}}else{let M=g.array;v=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let C=b+0,A=b+1,P=b+2;h.push(C,A,A,P,P,C)}}let m=new(g.count>=65535?Ws:Hs)(h,1);m.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Cg(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*a,g),e.update(f,n,g))}function u(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(h,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Rg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ig(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let T=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*C*4*d),P=new ks(A,y,C,d);P.type=tn,P.needsUpdate=!0;let x=b*4;for(let k=0;k<d;k++){let R=m[k],B=p[k],N=M[k],O=y*C*4*k;for(let z=0;z<R.count;z++){let V=z*x;f===!0&&(s.fromBufferAttribute(R,z),A[O+V+0]=s.x,A[O+V+1]=s.y,A[O+V+2]=s.z,A[O+V+3]=0),g===!0&&(s.fromBufferAttribute(B,z),A[O+V+4]=s.x,A[O+V+5]=s.y,A[O+V+6]=s.z,A[O+V+7]=0),v===!0&&(s.fromBufferAttribute(N,z),A[O+V+8]=s.x,A[O+V+9]=s.y,A[O+V+10]=s.z,A[O+V+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:P,size:new tt(y,C)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Pg(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Dg={[Hl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[Xl]:"CINEON_TONE_MAPPING",[Sr]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function Lg(i,t,e,n,s){let r=new We(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),a=new We(t,e,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),o=new me;o.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new $t([0,2,0,0,2,0],2));let l=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Qt(o,l),u=new us(-1,1,1,-1,0,1),d=null,h=null,f=!1,g,v=null,m=[],p=!1;this.setSize=function(M,b){r.setSize(M,b),a.setSize(M,b);for(let y=0;y<m.length;y++){let C=m[y];C.setSize&&C.setSize(M,b)}},this.setEffects=function(M){m=M,p=m.length>0&&m[0].isRenderPass===!0;let b=r.width,y=r.height;for(let C=0;C<m.length;C++){let A=m[C];A.setSize&&A.setSize(b,y)}},this.begin=function(M,b){if(f||M.toneMapping===hn&&m.length===0)return!1;if(v=b,b!==null){let y=b.width,C=b.height;(r.width!==y||r.height!==C)&&this.setSize(y,C)}return p===!1&&M.setRenderTarget(r),g=M.toneMapping,M.toneMapping=hn,!0},this.hasRenderPass=function(){return p},this.end=function(M,b){M.toneMapping=g,f=!0;let y=r,C=a;for(let A=0;A<m.length;A++){let P=m[A];if(P.enabled!==!1&&(P.render(M,C,y,b),P.needsSwap!==!1)){let x=y;y=C,C=x}}if(d!==M.outputColorSpace||h!==M.toneMapping){d=M.outputColorSpace,h=M.toneMapping,l.defines={},Jt.getTransfer(d)===ie&&(l.defines.SRGB_TRANSFER="");let A=Dg[h];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(v),M.render(c,u),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Uu=new Le,gc=new Kn(1,1),Fu=new ks,Ou=new wa,Bu=new $s,_u=[],xu=[],vu=new Float32Array(16),yu=new Float32Array(9),Mu=new Float32Array(4);function ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_u[s];if(r===void 0&&(r=new Float32Array(s),_u[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qo(i,t){let e=xu[t];e===void 0&&(e=new Int32Array(t),xu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;Mu.set(n),i.uniformMatrix2fv(this.addr,!1,Mu),Me(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),Me(e,n)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;vu.set(n),i.uniformMatrix4fv(this.addr,!1,vu),Me(e,n)}}function Vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gc.compareFunction=e.isReversedDepthBuffer()?zo:Bo,r=gc):r=Uu,e.setTexture2D(t||r,s)}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ou,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bu,s)}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fu,s)}function Qg(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return kg;case 5124:case 35670:return Vg;case 35667:case 35671:return Gg;case 35668:case 35672:return Hg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return jg}}function t0(i,t){i.uniform1fv(this.addr,t)}function e0(i,t){let e=ys(t,this.size,2);i.uniform2fv(this.addr,e)}function n0(i,t){let e=ys(t,this.size,3);i.uniform3fv(this.addr,e)}function i0(i,t){let e=ys(t,this.size,4);i.uniform4fv(this.addr,e)}function s0(i,t){let e=ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function r0(i,t){let e=ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function a0(i,t){let e=ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o0(i,t){i.uniform1iv(this.addr,t)}function l0(i,t){i.uniform2iv(this.addr,t)}function c0(i,t){i.uniform3iv(this.addr,t)}function h0(i,t){i.uniform4iv(this.addr,t)}function u0(i,t){i.uniform1uiv(this.addr,t)}function d0(i,t){i.uniform2uiv(this.addr,t)}function f0(i,t){i.uniform3uiv(this.addr,t)}function p0(i,t){i.uniform4uiv(this.addr,t)}function m0(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=gc:a=Uu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function g0(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ou,r[a])}function _0(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Bu,r[a])}function x0(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fu,r[a])}function v0(i){switch(i){case 5126:return t0;case 35664:return e0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return x0}}var _c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qg(e.type)}},xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v0(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Su(i,t){i.seq.push(t),i.map[t.id]=t}function y0(i,t,e){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),a=pc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Su(e,c===void 0?new _c(o,i,t):new xc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new vc(o),Su(e,d)),e=d}}}var vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);y0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function bu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var M0=37297,S0=0;function b0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Tu=new Wt;function T0(i){Jt._getMatrix(Tu,Jt.workingColorSpace,i);let t=`mat3( ${Tu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Os:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+b0(i.getShaderSource(t),o)}else return r}function E0(i,t){let e=T0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var w0={[Hl]:"Linear",[Wl]:"Reinhard",[Xl]:"Cineon",[Sr]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function A0(i,t){let e=w0[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vo=new I;function C0(){Jt.getLuminanceCoefficients(Vo);let i=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function I0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function P0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pr(i){return i!==""}function wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D0=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(D0,N0)}var L0=new Map;function N0(i,t){let e=qt[t];if(e===void 0){let n=L0.get(t);if(n!==void 0)e=qt[n],zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}var U0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(i){return i.replace(U0,F0)}function F0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ru(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var O0={[Mr]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function B0(i){return O0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z0={[oi]:"ENVMAP_TYPE_CUBE",[Ti]:"ENVMAP_TYPE_CUBE",[br]:"ENVMAP_TYPE_CUBE_UV"};function k0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":z0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var V0={[Ti]:"ENVMAP_MODE_REFRACTION"};function G0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H0={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[Hh]:"ENVMAP_BLENDING_MIX",[Wh]:"ENVMAP_BLENDING_ADD"};function W0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":H0[i.combine]||"ENVMAP_BLENDING_NONE"}function X0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function q0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=B0(e),c=k0(e),u=G0(e),d=W0(e),h=X0(e),f=R0(e),g=I0(r),v=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hn?"#define TONE_MAPPING":"",e.toneMapping!==hn?qt.tonemapping_pars_fragment:"",e.toneMapping!==hn?A0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,E0("linearToOutputTexel",e.outputColorSpace),C0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),a=yc(a),a=wu(a,e),a=Au(a,e),o=yc(o),o=wu(o,e),o=Au(o,e),a=Cu(a),o=Cu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+a,y=M+p+o,C=bu(s,s.VERTEX_SHADER,b),A=bu(s,s.FRAGMENT_SHADER,y);s.attachShader(v,C),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(R){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(C)||"",O=s.getShaderInfoLog(A)||"",z=B.trim(),V=N.trim(),G=O.trim(),at=!0,nt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,A);else{let dt=Eu(s,C,"vertex"),gt=Eu(s,A,"fragment");Bt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+dt+`
`+gt)}else z!==""?zt("WebGLProgram: Program Info Log:",z):(V===""||G==="")&&(nt=!1);nt&&(R.diagnostics={runnable:at,programLog:z,vertexShader:{log:V,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(C),s.deleteShader(A),x=new vs(s,v),T=P0(s,v)}let x;this.getUniforms=function(){return x===void 0&&P(this),x};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(v,M0)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=A,this}var Y0=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sc(t),e.set(t,n)),n}},Sc=class{constructor(t){this.id=Y0++,this.code=t,this.usedTimes=0}};function Z0(i,t,e,n,s,r){let a=new is,o=new Mc,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,T,k,R,B){let N=R.fog,O=B.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||z,V),at=G&&G.mapping===br?G.image.height:null,nt=f[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let dt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,gt=dt!==void 0?dt.length:0,pt=0;O.morphAttributes.position!==void 0&&(pt=1),O.morphAttributes.normal!==void 0&&(pt=2),O.morphAttributes.color!==void 0&&(pt=3);let Ft,Kt,ne,J;if(nt){let se=Tn[nt];Ft=se.vertexShader,Kt=se.fragmentShader}else Ft=x.vertexShader,Kt=x.fragmentShader,o.update(x),ne=o.getVertexShaderID(x),J=o.getFragmentShaderID(x);let lt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Nt=B.isInstancedMesh===!0,It=B.isBatchedMesh===!0,kt=!!x.map,te=!!x.matcap,Ut=!!G,j=!!x.aoMap,it=!!x.lightMap,Q=!!x.bumpMap,U=!!x.normalMap,E=!!x.displacementMap,et=!!x.emissiveMap,st=!!x.metalnessMap,Mt=!!x.roughnessMap,K=x.anisotropy>0,w=x.clearcoat>0,_=x.dispersion>0,D=x.iridescence>0,q=x.sheen>0,$=x.transmission>0,Y=K&&!!x.anisotropyMap,Tt=w&&!!x.clearcoatMap,ft=w&&!!x.clearcoatNormalMap,Dt=w&&!!x.clearcoatRoughnessMap,Ot=D&&!!x.iridescenceMap,rt=D&&!!x.iridescenceThicknessMap,ht=q&&!!x.sheenColorMap,Et=q&&!!x.sheenRoughnessMap,At=!!x.specularMap,yt=!!x.specularColorMap,Yt=!!x.specularIntensityMap,L=$&&!!x.transmissionMap,mt=$&&!!x.thicknessMap,ut=!!x.gradientMap,bt=!!x.alphaMap,ot=x.alphaTest>0,Z=!!x.alphaHash,wt=!!x.extensions,Vt=hn;x.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let ue={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:Ft,fragmentShader:Kt,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:It,batchingColor:It&&B._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&B.instanceColor!==null,instancingMorph:Nt&&B.morphTexture!==null,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:yi,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:te,envMap:Ut,envMapMode:Ut&&G.mapping,envMapCubeUVHeight:at,aoMap:j,lightMap:it,bumpMap:Q,normalMap:U,displacementMap:E,emissiveMap:et,normalMapObjectSpace:U&&x.normalMapType===Yh,normalMapTangentSpace:U&&x.normalMapType===nc,metalnessMap:st,roughnessMap:Mt,anisotropy:K,anisotropyMap:Y,clearcoat:w,clearcoatMap:Tt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Dt,dispersion:_,iridescence:D,iridescenceMap:Ot,iridescenceThicknessMap:rt,sheen:q,sheenColorMap:ht,sheenRoughnessMap:Et,specularMap:At,specularColorMap:yt,specularIntensityMap:Yt,transmission:$,transmissionMap:L,thicknessMap:mt,gradientMap:ut,opaque:x.transparent===!1&&x.blending===xi&&x.alphaToCoverage===!1,alphaMap:bt,alphaTest:ot,alphaHash:Z,combine:x.combine,mapUv:kt&&g(x.map.channel),aoMapUv:j&&g(x.aoMap.channel),lightMapUv:it&&g(x.lightMap.channel),bumpMapUv:Q&&g(x.bumpMap.channel),normalMapUv:U&&g(x.normalMap.channel),displacementMapUv:E&&g(x.displacementMap.channel),emissiveMapUv:et&&g(x.emissiveMap.channel),metalnessMapUv:st&&g(x.metalnessMap.channel),roughnessMapUv:Mt&&g(x.roughnessMap.channel),anisotropyMapUv:Y&&g(x.anisotropyMap.channel),clearcoatMapUv:Tt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ft&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Et&&g(x.sheenRoughnessMap.channel),specularMapUv:At&&g(x.specularMap.channel),specularColorMapUv:yt&&g(x.specularColorMap.channel),specularIntensityMapUv:Yt&&g(x.specularIntensityMap.channel),transmissionMapUv:L&&g(x.transmissionMap.channel),thicknessMapUv:mt&&g(x.thicknessMap.channel),alphaMapUv:bt&&g(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(U||K),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(kt||bt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&U===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:pt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&Jt.getTransfer(x.map.colorSpace)===ie,decodeVideoTextureEmissive:et&&x.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(x.emissiveMap.colorSpace)===ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qe,flipSided:x.side===Be,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&x.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function m(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)T.push(k),T.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(p(T,x),M(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function p(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function M(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),x.push(a.mask)}function b(x){let T=f[x.type],k;if(T){let R=Tn[T];k=hu.clone(R.uniforms)}else k=x.uniforms;return k}function y(x,T){let k=u.get(T);return k!==void 0?++k.usedTimes:(k=new q0(i,T,x,s),c.push(k),u.set(T,k)),k}function C(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function P(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:b,acquireProgram:y,releaseProgram:C,releaseShaderCache:A,programs:c,dispose:P}}function J0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,v,m,p){let M=i[t];return M===void 0?(M={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:p},i[t]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=g,M.materialVariant=a(h),M.groupOrder=v,M.renderOrder=h.renderOrder,M.z=m,M.group=p),t++,M}function l(h,f,g,v,m,p){let M=o(h,f,g,v,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(h,f,g,v,m,p){let M=o(h,f,g,v,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function u(h,f){e.length>1&&e.sort(h||$0),n.length>1&&n.sort(f||Iu),s.length>1&&s.sort(f||Iu)}function d(){for(let h=t,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function K0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pu,i.set(n,[a])):s>=r.length?(a=new Pu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function j0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Gt};break;case"SpotLight":e={position:new I,direction:new I,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Q0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var t_=0;function e_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function n_(i){let t=new j0,e=Q0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new ee,a=new ee;function o(c){let u=0,d=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,b=0,y=0,C=0,A=0,P=0;c.sort(e_);for(let T=0,k=c.length;T<k;T++){let R=c[T],B=R.color,N=R.intensity,O=R.distance,z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ei?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=B.r*N,d+=B.g*N,h+=B.b*N;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],N);P++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,at=e.get(R);at.shadowIntensity=G.intensity,at.shadowBias=G.bias,at.shadowNormalBias=G.normalBias,at.shadowRadius=G.radius,at.shadowMapSize=G.mapSize,n.directionalShadow[f]=at,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=R.shadow.matrix,M++}n.directional[f]=V,f++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(B).multiplyScalar(N),V.distance=O,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[v]=V;let G=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,G.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=G.matrix,R.castShadow){let at=e.get(R);at.shadowIntensity=G.intensity,at.shadowBias=G.bias,at.shadowNormalBias=G.normalBias,at.shadowRadius=G.radius,at.shadowMapSize=G.mapSize,n.spotShadow[v]=at,n.spotShadowMap[v]=z,y++}v++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(B).multiplyScalar(N),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let G=R.shadow,at=e.get(R);at.shadowIntensity=G.intensity,at.shadowBias=G.bias,at.shadowNormalBias=G.normalBias,at.shadowRadius=G.radius,at.shadowMapSize=G.mapSize,at.shadowCameraNear=G.camera.near,at.shadowCameraFar=G.camera.far,n.pointShadow[g]=at,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(N),V.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let x=n.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==v||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==M||x.numPointShadows!==b||x.numSpotShadows!==y||x.numSpotMaps!==C||x.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,x.directionalLength=f,x.pointLength=g,x.spotLength=v,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=M,x.numPointShadows=b,x.numSpotShadows=y,x.numSpotMaps=C,x.numLightProbes=P,n.version=t_++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(b.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Du(i){let t=new n_(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function i_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Du(i),t.set(s,[o])):r>=a.length?(o=new Du(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`,a_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],o_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Lu=new ee,Ir=new I,mc=new I;function l_(i,t,e){let n=new as,s=new tt,r=new tt,a=new pe,o=new Ua,l=new Fa,c={},u=e.maxTextureSize,d={[Un]:Be,[Be]:Un,[Qe]:Qe},h=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let p=this.type;this.render=function(A,P,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Th&&(zt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Mr);let T=i.getRenderTarget(),k=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),B=i.state;B.setBlending(yn),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=p!==this.type;N&&P.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=A.length;O<z;O++){let V=A[O],G=V.shadow;if(G===void 0){zt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let at=G.getFrameExtents();s.multiply(at),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/at.x),s.x=r.x*at.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/at.y),s.y=r.y*at.y,G.mapSize.y=r.y));let nt=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=nt,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ps){if(V.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new We(s.x,s.y,{format:Ei,type:Mn,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new Kn(s.x,s.y,tn),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=gn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ee,G.map.depthTexture.magFilter=Ee}else V.isPointLight?(G.map=new Ho(s.x),G.map.depthTexture=new Ca(s.x,un)):(G.map=new We(s.x,s.y),G.map.depthTexture=new Kn(s.x,s.y,un)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=gn,this.type===Mr?(G.map.depthTexture.compareFunction=nt?zo:Bo,G.map.depthTexture.minFilter=Ce,G.map.depthTexture.magFilter=Ce):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ee,G.map.depthTexture.magFilter=Ee);G.camera.updateProjectionMatrix()}let dt=G.map.isWebGLCubeRenderTarget?6:1;for(let gt=0;gt<dt;gt++){if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,gt),i.clear();else{gt===0&&(i.setRenderTarget(G.map),i.clear());let pt=G.getViewport(gt);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),B.viewport(a)}if(V.isPointLight){let pt=G.camera,Ft=G.matrix,Kt=V.distance||pt.far;Kt!==pt.far&&(pt.far=Kt,pt.updateProjectionMatrix()),Ir.setFromMatrixPosition(V.matrixWorld),pt.position.copy(Ir),mc.copy(pt.position),mc.add(a_[gt]),pt.up.copy(o_[gt]),pt.lookAt(mc),pt.updateMatrixWorld(),Ft.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Lu.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Lu,pt.coordinateSystem,pt.reversedDepth)}else G.updateMatrices(V);n=G.getFrustum(),y(P,x,G.camera,V,this.type)}G.isPointLightShadow!==!0&&this.type===ps&&M(G,x),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,k,R)};function M(A,P){let x=t.update(v);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new We(s.x,s.y,{format:Ei,type:Mn})),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,x,h,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,x,f,v,null)}function b(A,P,x,T){let k=null,R=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)k=R;else if(k=x.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let B=k.uuid,N=P.uuid,O=c[B];O===void 0&&(O={},c[B]=O);let z=O[N];z===void 0&&(z=k.clone(),O[N]=z,P.addEventListener("dispose",C)),k=z}if(k.visible=P.visible,k.wireframe=P.wireframe,T===ps?k.side=P.shadowSide!==null?P.shadowSide:P.side:k.side=P.shadowSide!==null?P.shadowSide:d[P.side],k.alphaMap=P.alphaMap,k.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,k.map=P.map,k.clipShadows=P.clipShadows,k.clippingPlanes=P.clippingPlanes,k.clipIntersection=P.clipIntersection,k.displacementMap=P.displacementMap,k.displacementScale=P.displacementScale,k.displacementBias=P.displacementBias,k.wireframeLinewidth=P.wireframeLinewidth,k.linewidth=P.linewidth,x.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let B=i.properties.get(k);B.light=x}return k}function y(A,P,x,T,k){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&k===ps)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let N=t.update(A),O=A.material;if(Array.isArray(O)){let z=N.groups;for(let V=0,G=z.length;V<G;V++){let at=z[V],nt=O[at.materialIndex];if(nt&&nt.visible){let dt=b(A,nt,T,k);A.onBeforeShadow(i,A,P,x,N,dt,at),i.renderBufferDirect(x,null,N,dt,A,at),A.onAfterShadow(i,A,P,x,N,dt,at)}}}else if(O.visible){let z=b(A,O,T,k);A.onBeforeShadow(i,A,P,x,N,z,null),i.renderBufferDirect(x,null,N,z,A,null),A.onAfterShadow(i,A,P,x,N,z,null)}}let B=A.children;for(let N=0,O=B.length;N<O;N++)y(B[N],P,x,T,k)}function C(A){A.target.removeEventListener("dispose",C);for(let x in c){let T=c[x],k=A.target.uuid;k in T&&(T[k].dispose(),delete T[k])}}}function c_(i,t){function e(){let L=!1,mt=new pe,ut=null,bt=new pe(0,0,0,0);return{setMask:function(ot){ut!==ot&&!L&&(i.colorMask(ot,ot,ot,ot),ut=ot)},setLocked:function(ot){L=ot},setClear:function(ot,Z,wt,Vt,ue){ue===!0&&(ot*=Vt,Z*=Vt,wt*=Vt),mt.set(ot,Z,wt,Vt),bt.equals(mt)===!1&&(i.clearColor(ot,Z,wt,Vt),bt.copy(mt))},reset:function(){L=!1,ut=null,bt.set(-1,0,0,0)}}}function n(){let L=!1,mt=!1,ut=null,bt=null,ot=null;return{setReversed:function(Z){if(mt!==Z){let wt=t.get("EXT_clip_control");Z?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),mt=Z;let Vt=ot;ot=null,this.setClear(Vt)}},getReversed:function(){return mt},setTest:function(Z){Z?lt(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(Z){ut!==Z&&!L&&(i.depthMask(Z),ut=Z)},setFunc:function(Z){if(mt&&(Z=iu[Z]),bt!==Z){switch(Z){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case vi:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Z}},setLocked:function(Z){L=Z},setClear:function(Z){ot!==Z&&(ot=Z,mt&&(Z=1-Z),i.clearDepth(Z))},reset:function(){L=!1,ut=null,bt=null,ot=null,mt=!1}}}function s(){let L=!1,mt=null,ut=null,bt=null,ot=null,Z=null,wt=null,Vt=null,ue=null;return{setTest:function(se){L||(se?lt(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(se){mt!==se&&!L&&(i.stencilMask(se),mt=se)},setFunc:function(se,En,wn){(ut!==se||bt!==En||ot!==wn)&&(i.stencilFunc(se,En,wn),ut=se,bt=En,ot=wn)},setOp:function(se,En,wn){(Z!==se||wt!==En||Vt!==wn)&&(i.stencilOp(se,En,wn),Z=se,wt=En,Vt=wn)},setLocked:function(se){L=se},setClear:function(se){ue!==se&&(i.clearStencil(se),ue=se)},reset:function(){L=!1,mt=null,ut=null,bt=null,ot=null,Z=null,wt=null,Vt=null,ue=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,y=null,C=null,A=null,P=new Gt(0,0,0),x=0,T=!1,k=null,R=null,B=null,N=null,O=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,G=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(at)[1]),V=G>=1):at.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),V=G>=2);let nt=null,dt={},gt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),Ft=new pe().fromArray(gt),Kt=new pe().fromArray(pt);function ne(L,mt,ut,bt){let ot=new Uint8Array(4),Z=i.createTexture();i.bindTexture(L,Z),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<ut;wt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(mt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return Z}let J={};J[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(vi),Q(!1),U(zl),lt(i.CULL_FACE),j(yn);function lt(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function ct(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Nt(L,mt){return d[L]!==mt?(i.bindFramebuffer(L,mt),d[L]=mt,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function It(L,mt){let ut=f,bt=!1;if(L){ut=h.get(mt),ut===void 0&&(ut=[],h.set(mt,ut));let ot=L.textures;if(ut.length!==ot.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,wt=ot.length;Z<wt;Z++)ut[Z]=i.COLOR_ATTACHMENT0+Z;ut.length=ot.length,bt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,bt=!0);bt&&i.drawBuffers(ut)}function kt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let te={[Zn]:i.FUNC_ADD,[wh]:i.FUNC_SUBTRACT,[Ah]:i.FUNC_REVERSE_SUBTRACT};te[Ch]=i.MIN,te[Rh]=i.MAX;let Ut={[Ih]:i.ZERO,[Ph]:i.ONE,[Dh]:i.SRC_COLOR,[ua]:i.SRC_ALPHA,[Bh]:i.SRC_ALPHA_SATURATE,[Fh]:i.DST_COLOR,[Nh]:i.DST_ALPHA,[Lh]:i.ONE_MINUS_SRC_COLOR,[da]:i.ONE_MINUS_SRC_ALPHA,[Oh]:i.ONE_MINUS_DST_COLOR,[Uh]:i.ONE_MINUS_DST_ALPHA,[zh]:i.CONSTANT_COLOR,[kh]:i.ONE_MINUS_CONSTANT_COLOR,[Vh]:i.CONSTANT_ALPHA,[Gh]:i.ONE_MINUS_CONSTANT_ALPHA};function j(L,mt,ut,bt,ot,Z,wt,Vt,ue,se){if(L===yn){v===!0&&(ct(i.BLEND),v=!1);return}if(v===!1&&(lt(i.BLEND),v=!0),L!==Eh){if(L!==m||se!==T){if((p!==Zn||y!==Zn)&&(i.blendEquation(i.FUNC_ADD),p=Zn,y=Zn),se)switch(L){case xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.ONE,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Bt("WebGLState: Invalid blending: ",L);break}else switch(L){case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kl:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",L);break}M=null,b=null,C=null,A=null,P.set(0,0,0),x=0,m=L,T=se}return}ot=ot||mt,Z=Z||ut,wt=wt||bt,(mt!==p||ot!==y)&&(i.blendEquationSeparate(te[mt],te[ot]),p=mt,y=ot),(ut!==M||bt!==b||Z!==C||wt!==A)&&(i.blendFuncSeparate(Ut[ut],Ut[bt],Ut[Z],Ut[wt]),M=ut,b=bt,C=Z,A=wt),(Vt.equals(P)===!1||ue!==x)&&(i.blendColor(Vt.r,Vt.g,Vt.b,ue),P.copy(Vt),x=ue),m=L,T=!1}function it(L,mt){L.side===Qe?ct(i.CULL_FACE):lt(i.CULL_FACE);let ut=L.side===Be;mt&&(ut=!ut),Q(ut),L.blending===xi&&L.transparent===!1?j(yn):j(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let bt=L.stencilWrite;o.setTest(bt),bt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),et(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(L){k!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),k=L)}function U(L){L!==Sh?(lt(i.CULL_FACE),L!==R&&(L===zl?i.cullFace(i.BACK):L===bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),R=L}function E(L){L!==B&&(V&&i.lineWidth(L),B=L)}function et(L,mt,ut){L?(lt(i.POLYGON_OFFSET_FILL),(N!==mt||O!==ut)&&(N=mt,O=ut,a.getReversed()&&(mt=-mt),i.polygonOffset(mt,ut))):ct(i.POLYGON_OFFSET_FILL)}function st(L){L?lt(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function Mt(L){L===void 0&&(L=i.TEXTURE0+z-1),nt!==L&&(i.activeTexture(L),nt=L)}function K(L,mt,ut){ut===void 0&&(nt===null?ut=i.TEXTURE0+z-1:ut=nt);let bt=dt[ut];bt===void 0&&(bt={type:void 0,texture:void 0},dt[ut]=bt),(bt.type!==L||bt.texture!==mt)&&(nt!==ut&&(i.activeTexture(ut),nt=ut),i.bindTexture(L,mt||J[L]),bt.type=L,bt.texture=mt)}function w(){let L=dt[nt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function q(){try{i.texSubImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function $(){try{i.texSubImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function ft(){try{i.texStorage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function Dt(){try{i.texStorage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function Ot(){try{i.texImage2D(...arguments)}catch(L){Bt("WebGLState:",L)}}function rt(){try{i.texImage3D(...arguments)}catch(L){Bt("WebGLState:",L)}}function ht(L){Ft.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ft.copy(L))}function Et(L){Kt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Kt.copy(L))}function At(L,mt){let ut=c.get(mt);ut===void 0&&(ut=new WeakMap,c.set(mt,ut));let bt=ut.get(L);bt===void 0&&(bt=i.getUniformBlockIndex(mt,L.name),ut.set(L,bt))}function yt(L,mt){let bt=c.get(mt).get(L);l.get(mt)!==bt&&(i.uniformBlockBinding(mt,bt,L.__bindingPointIndex),l.set(mt,bt))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},nt=null,dt={},d={},h=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,y=null,C=null,A=null,P=new Gt(0,0,0),x=0,T=!1,k=null,R=null,B=null,N=null,O=null,Ft.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:ct,bindFramebuffer:Nt,drawBuffers:It,useProgram:kt,setBlending:j,setMaterial:it,setFlipSided:Q,setCullFace:U,setLineWidth:E,setPolygonOffset:et,setScissorTest:st,activeTexture:Mt,bindTexture:K,unbindTexture:w,compressedTexImage2D:_,compressedTexImage3D:D,texImage2D:Ot,texImage3D:rt,updateUBOMapping:At,uniformBlockBinding:yt,texStorage2D:ft,texStorage3D:Dt,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:Y,compressedTexSubImage3D:Tt,scissor:ht,viewport:Et,reset:Yt}}function h_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return f?new OffscreenCanvas(w,_):Qi("canvas")}function v(w,_,D){let q=1,$=K(w);if(($.width>D||$.height>D)&&(q=D/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Y=Math.floor(q*$.width),Tt=Math.floor(q*$.height);d===void 0&&(d=g(Y,Tt));let ft=_?g(Y,Tt):d;return ft.width=Y,ft.height=Tt,ft.getContext("2d").drawImage(w,0,0,Y,Tt),zt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Y+"x"+Tt+")."),ft}else return"data"in w&&zt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,_,D,q,$=!1){if(w!==null){if(i[w]!==void 0)return i[w];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=_;if(_===i.RED&&(D===i.FLOAT&&(Y=i.R32F),D===i.HALF_FLOAT&&(Y=i.R16F),D===i.UNSIGNED_BYTE&&(Y=i.R8)),_===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.R8UI),D===i.UNSIGNED_SHORT&&(Y=i.R16UI),D===i.UNSIGNED_INT&&(Y=i.R32UI),D===i.BYTE&&(Y=i.R8I),D===i.SHORT&&(Y=i.R16I),D===i.INT&&(Y=i.R32I)),_===i.RG&&(D===i.FLOAT&&(Y=i.RG32F),D===i.HALF_FLOAT&&(Y=i.RG16F),D===i.UNSIGNED_BYTE&&(Y=i.RG8)),_===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RG8UI),D===i.UNSIGNED_SHORT&&(Y=i.RG16UI),D===i.UNSIGNED_INT&&(Y=i.RG32UI),D===i.BYTE&&(Y=i.RG8I),D===i.SHORT&&(Y=i.RG16I),D===i.INT&&(Y=i.RG32I)),_===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),D===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),D===i.UNSIGNED_INT&&(Y=i.RGB32UI),D===i.BYTE&&(Y=i.RGB8I),D===i.SHORT&&(Y=i.RGB16I),D===i.INT&&(Y=i.RGB32I)),_===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),D===i.UNSIGNED_INT&&(Y=i.RGBA32UI),D===i.BYTE&&(Y=i.RGBA8I),D===i.SHORT&&(Y=i.RGBA16I),D===i.INT&&(Y=i.RGBA32I)),_===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),_===i.RGBA){let Tt=$?Os:Jt.getTransfer(q);D===i.FLOAT&&(Y=i.RGBA32F),D===i.HALF_FLOAT&&(Y=i.RGBA16F),D===i.UNSIGNED_BYTE&&(Y=Tt===ie?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(w,_){let D;return w?_===null||_===un||_===_s?D=i.DEPTH24_STENCIL8:_===tn?D=i.DEPTH32F_STENCIL8:_===gs&&(D=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===un||_===_s?D=i.DEPTH_COMPONENT24:_===tn?D=i.DEPTH_COMPONENT32F:_===gs&&(D=i.DEPTH_COMPONENT16),D}function C(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ee&&w.minFilter!==Ce?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function A(w){let _=w.target;_.removeEventListener("dispose",A),x(_),_.isVideoTexture&&u.delete(_)}function P(w){let _=w.target;_.removeEventListener("dispose",P),k(_)}function x(w){let _=n.get(w);if(_.__webglInit===void 0)return;let D=w.source,q=h.get(D);if(q){let $=q[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&T(w),Object.keys(q).length===0&&h.delete(D)}n.remove(w)}function T(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let D=w.source,q=h.get(D);delete q[_.__cacheKey],a.memory.textures--}function k(w){let _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let $=0;$<_.__webglFramebuffer[q].length;$++)i.deleteFramebuffer(_.__webglFramebuffer[q][$]);else i.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)i.deleteFramebuffer(_.__webglFramebuffer[q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let D=w.textures;for(let q=0,$=D.length;q<$;q++){let Y=n.get(D[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(D[q])}n.remove(w)}let R=0;function B(){R=0}function N(){let w=R;return w>=s.maxTextures&&zt("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function O(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function z(w,_){let D=n.get(w);if(w.isVideoTexture&&st(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&D.__version!==w.version){let q=w.image;if(q===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(D,w,_);return}}else w.isExternalTexture&&(D.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+_)}function V(w,_){let D=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){J(D,w,_);return}else w.isExternalTexture&&(D.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+_)}function G(w,_){let D=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){J(D,w,_);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+_)}function at(w,_){let D=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&D.__version!==w.version){lt(D,w,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+_)}let nt={[ya]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},dt={[Ee]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[Ce]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},gt={[Zh]:i.NEVER,[Qh]:i.ALWAYS,[Jh]:i.LESS,[Bo]:i.LEQUAL,[$h]:i.EQUAL,[zo]:i.GEQUAL,[Kh]:i.GREATER,[jh]:i.NOTEQUAL};function pt(w,_){if(_.type===tn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ce||_.magFilter===Ka||_.magFilter===Tr||_.magFilter===li||_.minFilter===Ce||_.minFilter===Ka||_.minFilter===Tr||_.minFilter===li)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,nt[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,nt[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,nt[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,dt[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,dt[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,gt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ee||_.minFilter!==Tr&&_.minFilter!==li||_.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ft(w,_){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",A));let q=_.source,$=h.get(q);$===void 0&&($={},h.set(q,$));let Y=O(_);if(Y!==w.__cacheKey){$[Y]===void 0&&($[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),$[Y].usedTimes++;let Tt=$[w.__cacheKey];Tt!==void 0&&($[w.__cacheKey].usedTimes--,Tt.usedTimes===0&&T(_)),w.__cacheKey=Y,w.__webglTexture=$[Y].texture}return D}function Kt(w,_,D){return Math.floor(Math.floor(w/D)/_)}function ne(w,_,D,q){let Y=w.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,D,q,_.data);else{Y.sort((rt,ht)=>rt.start-ht.start);let Tt=0;for(let rt=1;rt<Y.length;rt++){let ht=Y[Tt],Et=Y[rt],At=ht.start+ht.count,yt=Kt(Et.start,_.width,4),Yt=Kt(ht.start,_.width,4);Et.start<=At+1&&yt===Yt&&Kt(Et.start+Et.count-1,_.width,4)===yt?ht.count=Math.max(ht.count,Et.start+Et.count-ht.start):(++Tt,Y[Tt]=Et)}Y.length=Tt+1;let ft=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ot=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let rt=0,ht=Y.length;rt<ht;rt++){let Et=Y[rt],At=Math.floor(Et.start/4),yt=Math.ceil(Et.count/4),Yt=At%_.width,L=Math.floor(At/_.width),mt=yt,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,Yt,L,mt,ut,D,q,_.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ft),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function J(w,_,D){let q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=i.TEXTURE_3D);let $=Ft(w,_),Y=_.source;e.bindTexture(q,w.__webglTexture,i.TEXTURE0+D);let Tt=n.get(Y);if(Y.version!==Tt.__version||$===!0){e.activeTexture(i.TEXTURE0+D);let ft=Jt.getPrimaries(Jt.workingColorSpace),Dt=_.colorSpace===Bn?null:Jt.getPrimaries(_.colorSpace),Ot=_.colorSpace===Bn||ft===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let rt=v(_.image,!1,s.maxTextureSize);rt=Mt(_,rt);let ht=r.convert(_.format,_.colorSpace),Et=r.convert(_.type),At=b(_.internalFormat,ht,Et,_.colorSpace,_.isVideoTexture);pt(q,_);let yt,Yt=_.mipmaps,L=_.isVideoTexture!==!0,mt=Tt.__version===void 0||$===!0,ut=Y.dataReady,bt=C(_,rt);if(_.isDepthTexture)At=y(_.format===ci,_.type),mt&&(L?e.texStorage2D(i.TEXTURE_2D,1,At,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,At,rt.width,rt.height,0,ht,Et,null));else if(_.isDataTexture)if(Yt.length>0){L&&mt&&e.texStorage2D(i.TEXTURE_2D,bt,At,Yt[0].width,Yt[0].height);for(let ot=0,Z=Yt.length;ot<Z;ot++)yt=Yt[ot],L?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,yt.width,yt.height,ht,Et,yt.data):e.texImage2D(i.TEXTURE_2D,ot,At,yt.width,yt.height,0,ht,Et,yt.data);_.generateMipmaps=!1}else L?(mt&&e.texStorage2D(i.TEXTURE_2D,bt,At,rt.width,rt.height),ut&&ne(_,rt,ht,Et)):e.texImage2D(i.TEXTURE_2D,0,At,rt.width,rt.height,0,ht,Et,rt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,At,Yt[0].width,Yt[0].height,rt.depth);for(let ot=0,Z=Yt.length;ot<Z;ot++)if(yt=Yt[ot],_.format!==en)if(ht!==null)if(L){if(ut)if(_.layerUpdates.size>0){let wt=cc(yt.width,yt.height,_.format,_.type);for(let Vt of _.layerUpdates){let ue=yt.data.subarray(Vt*wt/yt.data.BYTES_PER_ELEMENT,(Vt+1)*wt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Vt,yt.width,yt.height,1,ht,ue)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,yt.width,yt.height,rt.depth,ht,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,At,yt.width,yt.height,rt.depth,0,yt.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,yt.width,yt.height,rt.depth,ht,Et,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,At,yt.width,yt.height,rt.depth,0,ht,Et,yt.data)}else{L&&mt&&e.texStorage2D(i.TEXTURE_2D,bt,At,Yt[0].width,Yt[0].height);for(let ot=0,Z=Yt.length;ot<Z;ot++)yt=Yt[ot],_.format!==en?ht!==null?L?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,yt.width,yt.height,ht,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,At,yt.width,yt.height,0,yt.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,yt.width,yt.height,ht,Et,yt.data):e.texImage2D(i.TEXTURE_2D,ot,At,yt.width,yt.height,0,ht,Et,yt.data)}else if(_.isDataArrayTexture)if(L){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,At,rt.width,rt.height,rt.depth),ut)if(_.layerUpdates.size>0){let ot=cc(rt.width,rt.height,_.format,_.type);for(let Z of _.layerUpdates){let wt=rt.data.subarray(Z*ot/rt.data.BYTES_PER_ELEMENT,(Z+1)*ot/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,rt.width,rt.height,1,ht,Et,wt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ht,Et,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,rt.width,rt.height,rt.depth,0,ht,Et,rt.data);else if(_.isData3DTexture)L?(mt&&e.texStorage3D(i.TEXTURE_3D,bt,At,rt.width,rt.height,rt.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ht,Et,rt.data)):e.texImage3D(i.TEXTURE_3D,0,At,rt.width,rt.height,rt.depth,0,ht,Et,rt.data);else if(_.isFramebufferTexture){if(mt)if(L)e.texStorage2D(i.TEXTURE_2D,bt,At,rt.width,rt.height);else{let ot=rt.width,Z=rt.height;for(let wt=0;wt<bt;wt++)e.texImage2D(i.TEXTURE_2D,wt,At,ot,Z,0,ht,Et,null),ot>>=1,Z>>=1}}else if(Yt.length>0){if(L&&mt){let ot=K(Yt[0]);e.texStorage2D(i.TEXTURE_2D,bt,At,ot.width,ot.height)}for(let ot=0,Z=Yt.length;ot<Z;ot++)yt=Yt[ot],L?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ht,Et,yt):e.texImage2D(i.TEXTURE_2D,ot,At,ht,Et,yt);_.generateMipmaps=!1}else if(L){if(mt){let ot=K(rt);e.texStorage2D(i.TEXTURE_2D,bt,At,ot.width,ot.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Et,rt)}else e.texImage2D(i.TEXTURE_2D,0,At,ht,Et,rt);m(_)&&p(q),Tt.__version=Y.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function lt(w,_,D){if(_.image.length!==6)return;let q=Ft(w,_),$=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+D);let Y=n.get($);if($.version!==Y.__version||q===!0){e.activeTexture(i.TEXTURE0+D);let Tt=Jt.getPrimaries(Jt.workingColorSpace),ft=_.colorSpace===Bn?null:Jt.getPrimaries(_.colorSpace),Dt=_.colorSpace===Bn||Tt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Ot=_.isCompressedTexture||_.image[0].isCompressedTexture,rt=_.image[0]&&_.image[0].isDataTexture,ht=[];for(let Z=0;Z<6;Z++)!Ot&&!rt?ht[Z]=v(_.image[Z],!0,s.maxCubemapSize):ht[Z]=rt?_.image[Z].image:_.image[Z],ht[Z]=Mt(_,ht[Z]);let Et=ht[0],At=r.convert(_.format,_.colorSpace),yt=r.convert(_.type),Yt=b(_.internalFormat,At,yt,_.colorSpace),L=_.isVideoTexture!==!0,mt=Y.__version===void 0||q===!0,ut=$.dataReady,bt=C(_,Et);pt(i.TEXTURE_CUBE_MAP,_);let ot;if(Ot){L&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Yt,Et.width,Et.height);for(let Z=0;Z<6;Z++){ot=ht[Z].mipmaps;for(let wt=0;wt<ot.length;wt++){let Vt=ot[wt];_.format!==en?At!==null?L?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,0,0,Vt.width,Vt.height,At,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,Yt,Vt.width,Vt.height,0,Vt.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,0,0,Vt.width,Vt.height,At,yt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt,Yt,Vt.width,Vt.height,0,At,yt,Vt.data)}}}else{if(ot=_.mipmaps,L&&mt){ot.length>0&&bt++;let Z=K(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Yt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(rt){L?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ht[Z].width,ht[Z].height,At,yt,ht[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Yt,ht[Z].width,ht[Z].height,0,At,yt,ht[Z].data);for(let wt=0;wt<ot.length;wt++){let ue=ot[wt].image[Z].image;L?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,0,0,ue.width,ue.height,At,yt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,Yt,ue.width,ue.height,0,At,yt,ue.data)}}else{L?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,At,yt,ht[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Yt,At,yt,ht[Z]);for(let wt=0;wt<ot.length;wt++){let Vt=ot[wt];L?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,0,0,At,yt,Vt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,wt+1,Yt,At,yt,Vt.image[Z])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),Y.__version=$.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ct(w,_,D,q,$,Y){let Tt=r.convert(D.format,D.colorSpace),ft=r.convert(D.type),Dt=b(D.internalFormat,Tt,ft,D.colorSpace),Ot=n.get(_),rt=n.get(D);if(rt.__renderTarget=_,!Ot.__hasExternalTextures){let ht=Math.max(1,_.width>>Y),Et=Math.max(1,_.height>>Y);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,Y,Dt,ht,Et,_.depth,0,Tt,ft,null):e.texImage2D($,Y,Dt,ht,Et,0,Tt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,$,rt.__webglTexture,0,E(_)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,$,rt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(w,_,D){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let q=_.depthTexture,$=q&&q.isDepthTexture?q.type:null,Y=y(_.stencilBuffer,$),Tt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;et(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,E(_),Y,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,E(_),Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,w)}else{let q=_.textures;for(let $=0;$<q.length;$++){let Y=q[$],Tt=r.convert(Y.format,Y.colorSpace),ft=r.convert(Y.type),Dt=b(Y.internalFormat,Tt,ft,Y.colorSpace);et(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,E(_),Dt,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,E(_),Dt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(w,_,D){let q=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(_.depthTexture);if($.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),q){if($.__webglInit===void 0&&($.__webglInit=!0,_.depthTexture.addEventListener("dispose",A)),$.__webglTexture===void 0){$.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),pt(i.TEXTURE_CUBE_MAP,_.depthTexture);let Ot=r.convert(_.depthTexture.format),rt=r.convert(_.depthTexture.type),ht;_.depthTexture.format===gn?ht=i.DEPTH_COMPONENT24:_.depthTexture.format===ci&&(ht=i.DEPTH24_STENCIL8);for(let Et=0;Et<6;Et++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ht,_.width,_.height,0,Ot,rt,null)}}else z(_.depthTexture,0);let Y=$.__webglTexture,Tt=E(_),ft=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,Dt=_.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===gn)et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,ft,Y,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,ft,Y,0);else if(_.depthTexture.format===ci)et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,ft,Y,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,ft,Y,0);else throw new Error("Unknown depthTexture format")}function kt(w){let _=n.get(w),D=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let q=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=q}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(D)for(let q=0;q<6;q++)It(_.__webglFramebuffer[q],w,q);else{let q=w.texture.mipmaps;q&&q.length>0?It(_.__webglFramebuffer[0],w,0):It(_.__webglFramebuffer,w,0)}else if(D){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=i.createRenderbuffer(),Nt(_.__webglDepthbuffer[q],w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}else{let q=w.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Nt(_.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(w,_,D){let q=n.get(w);_!==void 0&&ct(q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&kt(w)}function Ut(w){let _=w.texture,D=n.get(w),q=n.get(_);w.addEventListener("dispose",P);let $=w.textures,Y=w.isWebGLCubeRenderTarget===!0,Tt=$.length>1;if(Tt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=_.version,a.memory.textures++),Y){D.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer[ft]=[];for(let Dt=0;Dt<_.mipmaps.length;Dt++)D.__webglFramebuffer[ft][Dt]=i.createFramebuffer()}else D.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer=[];for(let ft=0;ft<_.mipmaps.length;ft++)D.__webglFramebuffer[ft]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ft=0,Dt=$.length;ft<Dt;ft++){let Ot=n.get($[ft]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&et(w)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ft=0;ft<$.length;ft++){let Dt=$[ft];D.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[ft]);let Ot=r.convert(Dt.format,Dt.colorSpace),rt=r.convert(Dt.type),ht=b(Dt.internalFormat,Ot,rt,Dt.colorSpace,w.isXRRenderTarget===!0),Et=E(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ht,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,D.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(D.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),pt(i.TEXTURE_CUBE_MAP,_);for(let ft=0;ft<6;ft++)if(_.mipmaps&&_.mipmaps.length>0)for(let Dt=0;Dt<_.mipmaps.length;Dt++)ct(D.__webglFramebuffer[ft][Dt],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt);else ct(D.__webglFramebuffer[ft],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ft=0,Dt=$.length;ft<Dt;ft++){let Ot=$[ft],rt=n.get(Ot),ht=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ht=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,rt.__webglTexture),pt(ht,Ot),ct(D.__webglFramebuffer,w,Ot,i.COLOR_ATTACHMENT0+ft,ht,0),m(Ot)&&p(ht)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ft=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,q.__webglTexture),pt(ft,_),_.mipmaps&&_.mipmaps.length>0)for(let Dt=0;Dt<_.mipmaps.length;Dt++)ct(D.__webglFramebuffer[Dt],w,_,i.COLOR_ATTACHMENT0,ft,Dt);else ct(D.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,ft,0);m(_)&&p(ft),e.unbindTexture()}w.depthBuffer&&kt(w)}function j(w){let _=w.textures;for(let D=0,q=_.length;D<q;D++){let $=_[D];if(m($)){let Y=M(w),Tt=n.get($).__webglTexture;e.bindTexture(Y,Tt),p(Y),e.unbindTexture()}}}let it=[],Q=[];function U(w){if(w.samples>0){if(et(w)===!1){let _=w.textures,D=w.width,q=w.height,$=i.COLOR_BUFFER_BIT,Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(w),ft=_.length>1;if(ft)for(let Ot=0;Ot<_.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let Dt=w.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ot=0;Ot<_.length;Ot++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ot]);let rt=n.get(_[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,D,q,0,0,D,q,$,i.NEAREST),l===!0&&(it.length=0,Q.length=0,it.push(i.COLOR_ATTACHMENT0+Ot),w.depthBuffer&&w.resolveDepthBuffer===!1&&(it.push(Y),Q.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Ot=0;Ot<_.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ot]);let rt=n.get(_[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function E(w){return Math.min(s.maxSamples,w.samples)}function et(w){let _=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function st(w){let _=a.render.frame;u.get(w)!==_&&(u.set(w,_),w.update())}function Mt(w,_){let D=w.colorSpace,q=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==yi&&D!==Bn&&(Jt.getTransfer(D)===ie?(q!==en||$!==ze)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",D)),_}function K(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=B,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=G,this.setTextureCube=at,this.rebindTextures=te,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=et,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function u_(i,t){function e(n,s=Bn){let r,a=Jt.getTransfer(s);if(n===ze)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===to)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===Kl)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===un)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===tc)return i.ALPHA;if(n===ec)return i.RGB;if(n===en)return i.RGBA;if(n===gn)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===eo)return i.RED;if(n===no)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===io)return i.RG_INTEGER;if(n===so)return i.RGBA_INTEGER;if(n===Er||n===wr||n===Ar||n===Cr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===co||n===ho)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fo)return r.COMPRESSED_R11_EAC;if(n===po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mo)return r.COMPRESSED_RG11_EAC;if(n===go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo||n===To||n===Eo||n===wo||n===Ao||n===Co||n===Ro||n===Io)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Io)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Do||n===Lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Po)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Uo||n===Fo||n===Oo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new js(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:d_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends _n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new bc,p={},M=e.getContextAttributes(),b=null,y=null,C=[],A=[],P=new tt,x=null,T=new De;T.viewport=new pe;let k=new De;k.viewport=new pe;let R=[T,k],B=new Za,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let lt=C[J];return lt===void 0&&(lt=new ss,C[J]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(J){let lt=C[J];return lt===void 0&&(lt=new ss,C[J]=lt),lt.getGripSpace()},this.getHand=function(J){let lt=C[J];return lt===void 0&&(lt=new ss,C[J]=lt),lt.getHandSpace()};function z(J){let lt=A.indexOf(J.inputSource);if(lt===-1)return;let ct=C[lt];ct!==void 0&&(ct.update(J.inputSource,J.frame,c||a),ct.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",G);for(let J=0;J<C.length;J++){let lt=A[J];lt!==null&&(A[J]=null,C[J].disconnect(lt))}N=null,O=null,m.reset();for(let J in p)delete p[J];t.setRenderTarget(b),f=null,h=null,d=null,s=null,y=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Nt=null,It=null;M.depth&&(It=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=M.stencil?ci:gn,Nt=M.stencil?_s:un);let kt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(kt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new We(h.textureWidth,h.textureHeight,{format:en,type:ze,depthTexture:new Kn(h.textureWidth,h.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ct={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new We(f.framebufferWidth,f.framebufferHeight,{format:en,type:ze,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(J){for(let lt=0;lt<J.removed.length;lt++){let ct=J.removed[lt],Nt=A.indexOf(ct);Nt>=0&&(A[Nt]=null,C[Nt].disconnect(ct))}for(let lt=0;lt<J.added.length;lt++){let ct=J.added[lt],Nt=A.indexOf(ct);if(Nt===-1){for(let kt=0;kt<C.length;kt++)if(kt>=A.length){A.push(ct),Nt=kt;break}else if(A[kt]===null){A[kt]=ct,Nt=kt;break}if(Nt===-1)break}let It=C[Nt];It&&It.connect(ct)}}let at=new I,nt=new I;function dt(J,lt,ct){at.setFromMatrixPosition(lt.matrixWorld),nt.setFromMatrixPosition(ct.matrixWorld);let Nt=at.distanceTo(nt),It=lt.projectionMatrix.elements,kt=ct.projectionMatrix.elements,te=It[14]/(It[10]-1),Ut=It[14]/(It[10]+1),j=(It[9]+1)/It[5],it=(It[9]-1)/It[5],Q=(It[8]-1)/It[0],U=(kt[8]+1)/kt[0],E=te*Q,et=te*U,st=Nt/(-Q+U),Mt=st*-Q;if(lt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Mt),J.translateZ(st),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),It[10]===-1)J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let K=te+st,w=Ut+st,_=E-Mt,D=et+(Nt-Mt),q=j*Ut/w*K,$=it*Ut/w*K;J.projectionMatrix.makePerspective(_,D,q,$,K,w),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function gt(J,lt){lt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(lt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let lt=J.near,ct=J.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),B.near=k.near=T.near=lt,B.far=k.far=T.far=ct,(N!==B.near||O!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),N=B.near,O=B.far),B.layers.mask=J.layers.mask|6,T.layers.mask=B.layers.mask&-5,k.layers.mask=B.layers.mask&-3;let Nt=J.parent,It=B.cameras;gt(B,Nt);for(let kt=0;kt<It.length;kt++)gt(It[kt],Nt);It.length===2?dt(B,T,k):B.projectionMatrix.copy(T.projectionMatrix),pt(J,B,Nt)};function pt(J,lt,ct){ct===null?J.matrix.copy(lt.matrixWorld):(J.matrix.copy(ct.matrixWorld),J.matrix.invert(),J.matrix.multiply(lt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=es*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(J){return p[J]};let Ft=null;function Kt(J,lt){if(u=lt.getViewerPose(c||a),g=lt,u!==null){let ct=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Nt=!1;ct.length!==B.cameras.length&&(B.cameras.length=0,Nt=!0);for(let Ut=0;Ut<ct.length;Ut++){let j=ct[Ut],it=null;if(f!==null)it=f.getViewport(j);else{let U=d.getViewSubImage(h,j);it=U.viewport,Ut===0&&(t.setRenderTargetTextures(y,U.colorTexture,U.depthStencilTexture),t.setRenderTarget(y))}let Q=R[Ut];Q===void 0&&(Q=new De,Q.layers.enable(Ut),Q.viewport=new pe,R[Ut]=Q),Q.matrix.fromArray(j.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(j.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(it.x,it.y,it.width,it.height),Ut===0&&(B.matrix.copy(Q.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Nt===!0&&B.cameras.push(Q)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Ut=d.getDepthInformation(ct[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(It&&It.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Ut=0;Ut<ct.length;Ut++){let j=ct[Ut].camera;if(j){let it=p[j];it||(it=new js,p[j]=it);let Q=d.getCameraImage(j);it.sourceTexture=Q}}}}for(let ct=0;ct<C.length;ct++){let Nt=A[ct],It=C[ct];Nt!==null&&It!==void 0&&It.update(Nt,lt,c||a)}Ft&&Ft(J,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let ne=new Nu;ne.setAnimationLoop(Kt),this.setAnimationLoop=function(J){Ft=J},this.dispose=function(){}}},Ci=new cn,p_=new ee;function m_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ac(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,y){p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Be&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Be&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,Ci.copy(y),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(Ci)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let y=b.program;n.uniformBlockBinding(M,y)}function c(M,b){let y=s[M.id];y===void 0&&(g(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",m));let C=b.program;n.updateUBOMapping(M,C);let A=t.render.frame;r[M.id]!==A&&(h(M),r[M.id]=A)}function u(M){let b=d();M.__bindingPointIndex=b;let y=i.createBuffer(),C=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Bt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let b=s[M.id],y=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,P=y.length;A<P;A++){let x=Array.isArray(y[A])?y[A]:[y[A]];for(let T=0,k=x.length;T<k;T++){let R=x[T];if(f(R,A,T,C)===!0){let B=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],O=0;for(let z=0;z<N.length;z++){let V=N[z],G=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,B+O,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,O),O+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,y,C){let A=M.value,P=b+"_"+y;if(C[P]===void 0)return typeof A=="number"||typeof A=="boolean"?C[P]=A:C[P]=A.clone(),!0;{let x=C[P];if(typeof A=="number"||typeof A=="boolean"){if(x!==A)return C[P]=A,!0}else if(x.equals(A)===!1)return x.copy(A),!0}return!1}function g(M){let b=M.uniforms,y=0,C=16;for(let P=0,x=b.length;P<x;P++){let T=Array.isArray(b[P])?b[P]:[b[P]];for(let k=0,R=T.length;k<R;k++){let B=T[k],N=Array.isArray(B.value)?B.value:[B.value];for(let O=0,z=N.length;O<z;O++){let V=N[O],G=v(V),at=y%C,nt=at%G.boundary,dt=at+nt;y+=nt,dt!==0&&C-dt<G.storage&&(y+=C-dt),B.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=G.storage}}}let A=y%C;return A>0&&(y+=C-A),M.__size=y,M.__cache={},this}function v(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):zt("WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var __=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function x_(){return bn===null&&(bn=new Ys(__,16,16,Ei,Mn),bn.name="DFG_LUT",bn.minFilter=Ce,bn.magFilter=Ce,bn.wrapS=pn,bn.wrapT=pn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var Wo=class{constructor(t={}){let{canvas:e=tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ze}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,m=new Set([so,io,no]),p=new Set([ze,un,gs,_s,Qa,to]),M=new Uint32Array(4),b=new Int32Array(4),y=null,C=null,A=[],P=[],x=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,k=!1;this._outputColorSpace=Fe;let R=0,B=0,N=null,O=-1,z=null,V=new pe,G=new pe,at=null,nt=new Gt(0),dt=0,gt=e.width,pt=e.height,Ft=1,Kt=null,ne=null,J=new pe(0,0,gt,pt),lt=new pe(0,0,gt,pt),ct=!1,Nt=new as,It=!1,kt=!1,te=new ee,Ut=new I,j=new pe,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function U(){return N===null?Ft:1}let E=n;function et(S,F){return e.getContext(S,F)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"183"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",ue,!1),E===null){let F="webgl2";if(E=et(F,S),E===null)throw et(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw Bt("WebGLRenderer: "+S.message),S}let st,Mt,K,w,_,D,q,$,Y,Tt,ft,Dt,Ot,rt,ht,Et,At,yt,Yt,L,mt,ut,bt;function ot(){st=new wg(E),st.init(),mt=new u_(E,st),Mt=new xg(E,st,t,mt),K=new c_(E,st),Mt.reversedDepthBuffer&&h&&K.buffers.depth.setReversed(!0),w=new Rg(E),_=new J0,D=new h_(E,st,K,_,Mt,mt,w),q=new Eg(T),$=new Nf(E),ut=new gg(E,$),Y=new Ag(E,$,w,ut),Tt=new Pg(E,Y,$,ut,w),yt=new Ig(E,Mt,D),ht=new vg(_),ft=new Z0(T,q,st,Mt,ut,ht),Dt=new m_(T,_),Ot=new K0,rt=new i_(st),At=new mg(T,q,K,Tt,g,l),Et=new l_(T,Tt,Mt),bt=new g_(E,w,Mt,K),Yt=new _g(E,st,w),L=new Cg(E,st,w),w.programs=ft.programs,T.capabilities=Mt,T.extensions=st,T.properties=_,T.renderLists=Ot,T.shadowMap=Et,T.state=K,T.info=w}ot(),v!==ze&&(x=new Lg(v,e.width,e.height,s,r));let Z=new Tc(T,E);this.xr=Z,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let S=st.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=st.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ft},this.setPixelRatio=function(S){S!==void 0&&(Ft=S,this.setSize(gt,pt,!1))},this.getSize=function(S){return S.set(gt,pt)},this.setSize=function(S,F,X=!0){if(Z.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=S,pt=F,e.width=Math.floor(S*Ft),e.height=Math.floor(F*Ft),X===!0&&(e.style.width=S+"px",e.style.height=F+"px"),x!==null&&x.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(gt*Ft,pt*Ft).floor()},this.setDrawingBufferSize=function(S,F,X){gt=S,pt=F,Ft=X,e.width=Math.floor(S*X),e.height=Math.floor(F*X),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(v===ze){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(V)},this.getViewport=function(S){return S.copy(J)},this.setViewport=function(S,F,X,W){S.isVector4?J.set(S.x,S.y,S.z,S.w):J.set(S,F,X,W),K.viewport(V.copy(J).multiplyScalar(Ft).round())},this.getScissor=function(S){return S.copy(lt)},this.setScissor=function(S,F,X,W){S.isVector4?lt.set(S.x,S.y,S.z,S.w):lt.set(S,F,X,W),K.scissor(G.copy(lt).multiplyScalar(Ft).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(S){K.setScissorTest(ct=S)},this.setOpaqueSort=function(S){Kt=S},this.setTransparentSort=function(S){ne=S},this.getClearColor=function(S){return S.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,X=!0){let W=0;if(S){let H=!1;if(N!==null){let xt=N.texture.format;H=m.has(xt)}if(H){let xt=N.texture.type,St=p.has(xt),vt=At.getClearColor(),Ct=At.getClearAlpha(),Pt=vt.r,Ht=vt.g,Zt=vt.b;St?(M[0]=Pt,M[1]=Ht,M[2]=Zt,M[3]=Ct,E.clearBufferuiv(E.COLOR,0,M)):(b[0]=Pt,b[1]=Ht,b[2]=Zt,b[3]=Ct,E.clearBufferiv(E.COLOR,0,b))}else W|=E.COLOR_BUFFER_BIT}F&&(W|=E.DEPTH_BUFFER_BIT),X&&(W|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&E.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",ue,!1),At.dispose(),Ot.dispose(),rt.dispose(),_.dispose(),q.dispose(),Tt.dispose(),ut.dispose(),bt.dispose(),ft.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Nc),Z.removeEventListener("sessionend",Uc),ui.stop()};function wt(S){S.preventDefault(),Bs("WebGLRenderer: Context Lost."),k=!0}function Vt(){Bs("WebGLRenderer: Context Restored."),k=!1;let S=w.autoReset,F=Et.enabled,X=Et.autoUpdate,W=Et.needsUpdate,H=Et.type;ot(),w.autoReset=S,Et.enabled=F,Et.autoUpdate=X,Et.needsUpdate=W,Et.type=H}function ue(S){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function se(S){let F=S.target;F.removeEventListener("dispose",se),En(F)}function En(S){wn(S),_.remove(S)}function wn(S){let F=_.get(S).programs;F!==void 0&&(F.forEach(function(X){ft.releaseProgram(X)}),S.isShaderMaterial&&ft.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,X,W,H,xt){F===null&&(F=it);let St=H.isMesh&&H.matrixWorld.determinant()<0,vt=rd(S,F,X,W,H);K.setMaterial(W,St);let Ct=X.index,Pt=1;if(W.wireframe===!0){if(Ct=Y.getWireframeAttribute(X),Ct===void 0)return;Pt=2}let Ht=X.drawRange,Zt=X.attributes.position,Lt=Ht.start*Pt,oe=(Ht.start+Ht.count)*Pt;xt!==null&&(Lt=Math.max(Lt,xt.start*Pt),oe=Math.min(oe,(xt.start+xt.count)*Pt)),Ct!==null?(Lt=Math.max(Lt,0),oe=Math.min(oe,Ct.count)):Zt!=null&&(Lt=Math.max(Lt,0),oe=Math.min(oe,Zt.count));let _e=oe-Lt;if(_e<0||_e===1/0)return;ut.setup(H,W,vt,X,Ct);let ge,le=Yt;if(Ct!==null&&(ge=$.get(Ct),le=L,le.setIndex(ge)),H.isMesh)W.wireframe===!0?(K.setLineWidth(W.wireframeLinewidth*U()),le.setMode(E.LINES)):le.setMode(E.TRIANGLES);else if(H.isLine){let Re=W.linewidth;Re===void 0&&(Re=1),K.setLineWidth(Re*U()),H.isLineSegments?le.setMode(E.LINES):H.isLineLoop?le.setMode(E.LINE_LOOP):le.setMode(E.LINE_STRIP)}else H.isPoints?le.setMode(E.POINTS):H.isSprite&&le.setMode(E.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)zs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))le.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Re=H._multiDrawStarts,Rt=H._multiDrawCounts,Ve=H._multiDrawCount,jt=Ct?$.get(Ct).bytesPerElement:1,nn=_.get(W).currentProgram.getUniforms();for(let dn=0;dn<Ve;dn++)nn.setValue(E,"_gl_DrawID",dn),le.render(Re[dn]/jt,Rt[dn])}else if(H.isInstancedMesh)le.renderInstances(Lt,_e,H.count);else if(X.isInstancedBufferGeometry){let Re=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rt=Math.min(X.instanceCount,Re);le.renderInstances(Lt,_e,Rt)}else le.render(Lt,_e)};function Lc(S,F,X){S.transparent===!0&&S.side===Qe&&S.forceSinglePass===!1?(S.side=Be,S.needsUpdate=!0,Lr(S,F,X),S.side=Un,S.needsUpdate=!0,Lr(S,F,X),S.side=Qe):Lr(S,F,X)}this.compile=function(S,F,X=null){X===null&&(X=S),C=rt.get(X),C.init(F),P.push(C),X.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(C.pushLight(H),H.castShadow&&C.pushShadow(H))}),S!==X&&S.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(C.pushLight(H),H.castShadow&&C.pushShadow(H))}),C.setupLights();let W=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let xt=H.material;if(xt)if(Array.isArray(xt))for(let St=0;St<xt.length;St++){let vt=xt[St];Lc(vt,X,H),W.add(vt)}else Lc(xt,X,H),W.add(xt)}),C=P.pop(),W},this.compileAsync=function(S,F,X=null){let W=this.compile(S,F,X);return new Promise(H=>{function xt(){if(W.forEach(function(St){_.get(St).currentProgram.isReady()&&W.delete(St)}),W.size===0){H(S);return}setTimeout(xt,10)}st.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let jo=null;function sd(S){jo&&jo(S)}function Nc(){ui.stop()}function Uc(){ui.start()}let ui=new Nu;ui.setAnimationLoop(sd),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(S){jo=S,Z.setAnimationLoop(S),S===null?ui.stop():ui.start()},Z.addEventListener("sessionstart",Nc),Z.addEventListener("sessionend",Uc),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;let X=Z.enabled===!0&&Z.isPresenting===!0,W=x!==null&&(N===null||X)&&x.begin(T,N);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),S.isScene===!0&&S.onBeforeRender(T,S,F,N),C=rt.get(S,P.length),C.init(F),P.push(C),te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Nt.setFromProjectionMatrix(te,ln,F.reversedDepth),kt=this.localClippingEnabled,It=ht.init(this.clippingPlanes,kt),y=Ot.get(S,A.length),y.init(),A.push(y),Z.enabled===!0&&Z.isPresenting===!0){let St=T.xr.getDepthSensingMesh();St!==null&&Qo(St,F,-1/0,T.sortObjects)}Qo(S,F,0,T.sortObjects),y.finish(),T.sortObjects===!0&&y.sort(Kt,ne),Q=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Q&&At.addToRenderList(y,S),this.info.render.frame++,It===!0&&ht.beginShadows();let H=C.state.shadowsArray;if(Et.render(H,S,F),It===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&x.hasRenderPass())===!1){let St=y.opaque,vt=y.transmissive;if(C.setupLights(),F.isArrayCamera){let Ct=F.cameras;if(vt.length>0)for(let Pt=0,Ht=Ct.length;Pt<Ht;Pt++){let Zt=Ct[Pt];Oc(St,vt,S,Zt)}Q&&At.render(S);for(let Pt=0,Ht=Ct.length;Pt<Ht;Pt++){let Zt=Ct[Pt];Fc(y,S,Zt,Zt.viewport)}}else vt.length>0&&Oc(St,vt,S,F),Q&&At.render(S),Fc(y,S,F)}N!==null&&B===0&&(D.updateMultisampleRenderTarget(N),D.updateRenderTargetMipmap(N)),W&&x.end(T),S.isScene===!0&&S.onAfterRender(T,S,F),ut.resetDefaultState(),O=-1,z=null,P.pop(),P.length>0?(C=P[P.length-1],It===!0&&ht.setGlobalState(T.clippingPlanes,C.state.camera)):C=null,A.pop(),A.length>0?y=A[A.length-1]:y=null};function Qo(S,F,X,W){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)C.pushLight(S),S.castShadow&&C.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Nt.intersectsSprite(S)){W&&j.setFromMatrixPosition(S.matrixWorld).applyMatrix4(te);let St=Tt.update(S),vt=S.material;vt.visible&&y.push(S,St,vt,X,j.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Nt.intersectsObject(S))){let St=Tt.update(S),vt=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),j.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),j.copy(St.boundingSphere.center)),j.applyMatrix4(S.matrixWorld).applyMatrix4(te)),Array.isArray(vt)){let Ct=St.groups;for(let Pt=0,Ht=Ct.length;Pt<Ht;Pt++){let Zt=Ct[Pt],Lt=vt[Zt.materialIndex];Lt&&Lt.visible&&y.push(S,St,Lt,X,j.z,Zt)}}else vt.visible&&y.push(S,St,vt,X,j.z,null)}}let xt=S.children;for(let St=0,vt=xt.length;St<vt;St++)Qo(xt[St],F,X,W)}function Fc(S,F,X,W){let{opaque:H,transmissive:xt,transparent:St}=S;C.setupLightsView(X),It===!0&&ht.setGlobalState(T.clippingPlanes,X),W&&K.viewport(V.copy(W)),H.length>0&&Dr(H,F,X),xt.length>0&&Dr(xt,F,X),St.length>0&&Dr(St,F,X),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Oc(S,F,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[W.id]===void 0){let Lt=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[W.id]=new We(1,1,{generateMipmaps:!0,type:Lt?Mn:ze,minFilter:li,samples:Mt.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let xt=C.state.transmissionRenderTarget[W.id],St=W.viewport||V;xt.setSize(St.z*T.transmissionResolutionScale,St.w*T.transmissionResolutionScale);let vt=T.getRenderTarget(),Ct=T.getActiveCubeFace(),Pt=T.getActiveMipmapLevel();T.setRenderTarget(xt),T.getClearColor(nt),dt=T.getClearAlpha(),dt<1&&T.setClearColor(16777215,.5),T.clear(),Q&&At.render(X);let Ht=T.toneMapping;T.toneMapping=hn;let Zt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),C.setupLightsView(W),It===!0&&ht.setGlobalState(T.clippingPlanes,W),Dr(S,X,W),D.updateMultisampleRenderTarget(xt),D.updateRenderTargetMipmap(xt),st.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let oe=0,_e=F.length;oe<_e;oe++){let ge=F[oe],{object:le,geometry:Re,material:Rt,group:Ve}=ge;if(Rt.side===Qe&&le.layers.test(W.layers)){let jt=Rt.side;Rt.side=Be,Rt.needsUpdate=!0,Bc(le,X,W,Re,Rt,Ve),Rt.side=jt,Rt.needsUpdate=!0,Lt=!0}}Lt===!0&&(D.updateMultisampleRenderTarget(xt),D.updateRenderTargetMipmap(xt))}T.setRenderTarget(vt,Ct,Pt),T.setClearColor(nt,dt),Zt!==void 0&&(W.viewport=Zt),T.toneMapping=Ht}function Dr(S,F,X){let W=F.isScene===!0?F.overrideMaterial:null;for(let H=0,xt=S.length;H<xt;H++){let St=S[H],{object:vt,geometry:Ct,group:Pt}=St,Ht=St.material;Ht.allowOverride===!0&&W!==null&&(Ht=W),vt.layers.test(X.layers)&&Bc(vt,F,X,Ct,Ht,Pt)}}function Bc(S,F,X,W,H,xt){S.onBeforeRender(T,F,X,W,H,xt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(T,F,X,W,S,xt),H.transparent===!0&&H.side===Qe&&H.forceSinglePass===!1?(H.side=Be,H.needsUpdate=!0,T.renderBufferDirect(X,F,W,H,S,xt),H.side=Un,H.needsUpdate=!0,T.renderBufferDirect(X,F,W,H,S,xt),H.side=Qe):T.renderBufferDirect(X,F,W,H,S,xt),S.onAfterRender(T,F,X,W,H,xt)}function Lr(S,F,X){F.isScene!==!0&&(F=it);let W=_.get(S),H=C.state.lights,xt=C.state.shadowsArray,St=H.state.version,vt=ft.getParameters(S,H.state,xt,F,X),Ct=ft.getProgramCacheKey(vt),Pt=W.programs;W.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Ht=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;W.envMap=q.get(S.envMap||W.environment,Ht),W.envMapRotation=W.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Pt===void 0&&(S.addEventListener("dispose",se),Pt=new Map,W.programs=Pt);let Zt=Pt.get(Ct);if(Zt!==void 0){if(W.currentProgram===Zt&&W.lightsStateVersion===St)return kc(S,vt),Zt}else vt.uniforms=ft.getUniforms(S),S.onBeforeCompile(vt,T),Zt=ft.acquireProgram(vt,Ct),Pt.set(Ct,Zt),W.uniforms=vt.uniforms;let Lt=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=ht.uniform),kc(S,vt),W.needsLights=od(S),W.lightsStateVersion=St,W.needsLights&&(Lt.ambientLightColor.value=H.state.ambient,Lt.lightProbe.value=H.state.probe,Lt.directionalLights.value=H.state.directional,Lt.directionalLightShadows.value=H.state.directionalShadow,Lt.spotLights.value=H.state.spot,Lt.spotLightShadows.value=H.state.spotShadow,Lt.rectAreaLights.value=H.state.rectArea,Lt.ltc_1.value=H.state.rectAreaLTC1,Lt.ltc_2.value=H.state.rectAreaLTC2,Lt.pointLights.value=H.state.point,Lt.pointLightShadows.value=H.state.pointShadow,Lt.hemisphereLights.value=H.state.hemi,Lt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Lt.spotLightMatrix.value=H.state.spotLightMatrix,Lt.spotLightMap.value=H.state.spotLightMap,Lt.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=Zt,W.uniformsList=null,Zt}function zc(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=vs.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function kc(S,F){let X=_.get(S);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function rd(S,F,X,W,H){F.isScene!==!0&&(F=it),D.resetTextureUnits();let xt=F.fog,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,vt=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:yi,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pt=q.get(W.envMap||St,Ct),Ht=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Zt=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,_e=!!X.morphAttributes.color,ge=hn;W.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ge=T.toneMapping);let le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Re=le!==void 0?le.length:0,Rt=_.get(W),Ve=C.state.lights;if(It===!0&&(kt===!0||S!==z)){let be=S===z&&W.id===O;ht.setState(W,S,be)}let jt=!1;W.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Ve.state.version||Rt.outputColorSpace!==vt||H.isBatchedMesh&&Rt.batching===!1||!H.isBatchedMesh&&Rt.batching===!0||H.isBatchedMesh&&Rt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Rt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Rt.instancing===!1||!H.isInstancedMesh&&Rt.instancing===!0||H.isSkinnedMesh&&Rt.skinning===!1||!H.isSkinnedMesh&&Rt.skinning===!0||H.isInstancedMesh&&Rt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Rt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Rt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Rt.instancingMorph===!1&&H.morphTexture!==null||Rt.envMap!==Pt||W.fog===!0&&Rt.fog!==xt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==ht.numPlanes||Rt.numIntersection!==ht.numIntersection)||Rt.vertexAlphas!==Ht||Rt.vertexTangents!==Zt||Rt.morphTargets!==Lt||Rt.morphNormals!==oe||Rt.morphColors!==_e||Rt.toneMapping!==ge||Rt.morphTargetsCount!==Re)&&(jt=!0):(jt=!0,Rt.__version=W.version);let nn=Rt.currentProgram;jt===!0&&(nn=Lr(W,F,H));let dn=!1,di=!1,Pi=!1,he=nn.getUniforms(),we=Rt.uniforms;if(K.useProgram(nn.program)&&(dn=!0,di=!0,Pi=!0),W.id!==O&&(O=W.id,di=!0),dn||z!==S){K.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),he.setValue(E,"projectionMatrix",S.projectionMatrix),he.setValue(E,"viewMatrix",S.matrixWorldInverse);let Vn=he.map.cameraPosition;Vn!==void 0&&Vn.setValue(E,Ut.setFromMatrixPosition(S.matrixWorld)),Mt.logarithmicDepthBuffer&&he.setValue(E,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(E,"isOrthographic",S.isOrthographicCamera===!0),z!==S&&(z=S,di=!0,Pi=!0)}if(Rt.needsLights&&(Ve.state.directionalShadowMap.length>0&&he.setValue(E,"directionalShadowMap",Ve.state.directionalShadowMap,D),Ve.state.spotShadowMap.length>0&&he.setValue(E,"spotShadowMap",Ve.state.spotShadowMap,D),Ve.state.pointShadowMap.length>0&&he.setValue(E,"pointShadowMap",Ve.state.pointShadowMap,D)),H.isSkinnedMesh){he.setOptional(E,H,"bindMatrix"),he.setOptional(E,H,"bindMatrixInverse");let be=H.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),he.setValue(E,"boneTexture",be.boneTexture,D))}H.isBatchedMesh&&(he.setOptional(E,H,"batchingTexture"),he.setValue(E,"batchingTexture",H._matricesTexture,D),he.setOptional(E,H,"batchingIdTexture"),he.setValue(E,"batchingIdTexture",H._indirectTexture,D),he.setOptional(E,H,"batchingColorTexture"),H._colorsTexture!==null&&he.setValue(E,"batchingColorTexture",H._colorsTexture,D));let kn=X.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&yt.update(H,X,nn),(di||Rt.receiveShadow!==H.receiveShadow)&&(Rt.receiveShadow=H.receiveShadow,he.setValue(E,"receiveShadow",H.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(we.envMapIntensity.value=F.environmentIntensity),we.dfgLUT!==void 0&&(we.dfgLUT.value=x_()),di&&(he.setValue(E,"toneMappingExposure",T.toneMappingExposure),Rt.needsLights&&ad(we,Pi),xt&&W.fog===!0&&Dt.refreshFogUniforms(we,xt),Dt.refreshMaterialUniforms(we,W,Ft,pt,C.state.transmissionRenderTarget[S.id]),vs.upload(E,zc(Rt),we,D)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(vs.upload(E,zc(Rt),we,D),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(E,"center",H.center),he.setValue(E,"modelViewMatrix",H.modelViewMatrix),he.setValue(E,"normalMatrix",H.normalMatrix),he.setValue(E,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let be=W.uniformsGroups;for(let Vn=0,Di=be.length;Vn<Di;Vn++){let Vc=be[Vn];bt.update(Vc,nn),bt.bind(Vc,nn)}}return nn}function ad(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function od(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(S,F,X){let W=_.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),_.get(S.texture).__webglTexture=F,_.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let X=_.get(S);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};let ld=E.createFramebuffer();this.setRenderTarget=function(S,F=0,X=0){N=S,R=F,B=X;let W=null,H=!1,xt=!1;if(S){let vt=_.get(S);if(vt.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(E.FRAMEBUFFER,vt.__webglFramebuffer),V.copy(S.viewport),G.copy(S.scissor),at=S.scissorTest,K.viewport(V),K.scissor(G),K.setScissorTest(at),O=-1;return}else if(vt.__webglFramebuffer===void 0)D.setupRenderTarget(S);else if(vt.__hasExternalTextures)D.rebindTextures(S,_.get(S.texture).__webglTexture,_.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ht=S.depthTexture;if(vt.__boundDepthTexture!==Ht){if(Ht!==null&&_.has(Ht)&&(S.width!==Ht.image.width||S.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(S)}}let Ct=S.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(xt=!0);let Pt=_.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pt[F])?W=Pt[F][X]:W=Pt[F],H=!0):S.samples>0&&D.useMultisampledRTT(S)===!1?W=_.get(S).__webglMultisampledFramebuffer:Array.isArray(Pt)?W=Pt[X]:W=Pt,V.copy(S.viewport),G.copy(S.scissor),at=S.scissorTest}else V.copy(J).multiplyScalar(Ft).floor(),G.copy(lt).multiplyScalar(Ft).floor(),at=ct;if(X!==0&&(W=ld),K.bindFramebuffer(E.FRAMEBUFFER,W)&&K.drawBuffers(S,W),K.viewport(V),K.scissor(G),K.setScissorTest(at),H){let vt=_.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,X)}else if(xt){let vt=F;for(let Ct=0;Ct<S.textures.length;Ct++){let Pt=_.get(S.textures[Ct]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ct,Pt.__webglTexture,X,vt)}}else if(S!==null&&X!==0){let vt=_.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,vt.__webglTexture,X)}O=-1},this.readRenderTargetPixels=function(S,F,X,W,H,xt,St,vt=0){if(!(S&&S.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=_.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){K.bindFramebuffer(E.FRAMEBUFFER,Ct);try{let Pt=S.textures[vt],Ht=Pt.format,Zt=Pt.type;if(S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+vt),!Mt.textureFormatReadable(Ht)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Zt)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-W&&X>=0&&X<=S.height-H&&E.readPixels(F,X,W,H,mt.convert(Ht),mt.convert(Zt),xt)}finally{let Pt=N!==null?_.get(N).__webglFramebuffer:null;K.bindFramebuffer(E.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(S,F,X,W,H,xt,St,vt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=_.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct)if(F>=0&&F<=S.width-W&&X>=0&&X<=S.height-H){K.bindFramebuffer(E.FRAMEBUFFER,Ct);let Pt=S.textures[vt],Ht=Pt.format,Zt=Pt.type;if(S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+vt),!Mt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Lt),E.bufferData(E.PIXEL_PACK_BUFFER,xt.byteLength,E.STREAM_READ),E.readPixels(F,X,W,H,mt.convert(Ht),mt.convert(Zt),0);let oe=N!==null?_.get(N).__webglFramebuffer:null;K.bindFramebuffer(E.FRAMEBUFFER,oe);let _e=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await nu(E,_e,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Lt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,xt),E.deleteBuffer(Lt),E.deleteSync(_e),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,X=0){let W=Math.pow(2,-X),H=Math.floor(S.image.width*W),xt=Math.floor(S.image.height*W),St=F!==null?F.x:0,vt=F!==null?F.y:0;D.setTexture2D(S,0),E.copyTexSubImage2D(E.TEXTURE_2D,X,0,0,St,vt,H,xt),K.unbindTexture()};let cd=E.createFramebuffer(),hd=E.createFramebuffer();this.copyTextureToTexture=function(S,F,X=null,W=null,H=0,xt=0){let St,vt,Ct,Pt,Ht,Zt,Lt,oe,_e,ge=S.isCompressedTexture?S.mipmaps[xt]:S.image;if(X!==null)St=X.max.x-X.min.x,vt=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,Ht=X.min.y,Zt=X.isBox3?X.min.z:0;else{let we=Math.pow(2,-H);St=Math.floor(ge.width*we),vt=Math.floor(ge.height*we),S.isDataArrayTexture?Ct=ge.depth:S.isData3DTexture?Ct=Math.floor(ge.depth*we):Ct=1,Pt=0,Ht=0,Zt=0}W!==null?(Lt=W.x,oe=W.y,_e=W.z):(Lt=0,oe=0,_e=0);let le=mt.convert(F.format),Re=mt.convert(F.type),Rt;F.isData3DTexture?(D.setTexture3D(F,0),Rt=E.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(D.setTexture2DArray(F,0),Rt=E.TEXTURE_2D_ARRAY):(D.setTexture2D(F,0),Rt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,F.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,F.unpackAlignment);let Ve=E.getParameter(E.UNPACK_ROW_LENGTH),jt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),nn=E.getParameter(E.UNPACK_SKIP_PIXELS),dn=E.getParameter(E.UNPACK_SKIP_ROWS),di=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,ge.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ge.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Pt),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ht),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Zt);let Pi=S.isDataArrayTexture||S.isData3DTexture,he=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let we=_.get(S),kn=_.get(F),be=_.get(we.__renderTarget),Vn=_.get(kn.__renderTarget);K.bindFramebuffer(E.READ_FRAMEBUFFER,be.__webglFramebuffer),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Di=0;Di<Ct;Di++)Pi&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_.get(S).__webglTexture,H,Zt+Di),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_.get(F).__webglTexture,xt,_e+Di)),E.blitFramebuffer(Pt,Ht,St,vt,Lt,oe,St,vt,E.DEPTH_BUFFER_BIT,E.NEAREST);K.bindFramebuffer(E.READ_FRAMEBUFFER,null),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||_.has(S)){let we=_.get(S),kn=_.get(F);K.bindFramebuffer(E.READ_FRAMEBUFFER,cd),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,hd);for(let be=0;be<Ct;be++)Pi?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,we.__webglTexture,H,Zt+be):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,we.__webglTexture,H),he?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,kn.__webglTexture,xt,_e+be):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,kn.__webglTexture,xt),H!==0?E.blitFramebuffer(Pt,Ht,St,vt,Lt,oe,St,vt,E.COLOR_BUFFER_BIT,E.NEAREST):he?E.copyTexSubImage3D(Rt,xt,Lt,oe,_e+be,Pt,Ht,St,vt):E.copyTexSubImage2D(Rt,xt,Lt,oe,Pt,Ht,St,vt);K.bindFramebuffer(E.READ_FRAMEBUFFER,null),K.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else he?S.isDataTexture||S.isData3DTexture?E.texSubImage3D(Rt,xt,Lt,oe,_e,St,vt,Ct,le,Re,ge.data):F.isCompressedArrayTexture?E.compressedTexSubImage3D(Rt,xt,Lt,oe,_e,St,vt,Ct,le,ge.data):E.texSubImage3D(Rt,xt,Lt,oe,_e,St,vt,Ct,le,Re,ge):S.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,xt,Lt,oe,St,vt,le,Re,ge.data):S.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,xt,Lt,oe,ge.width,ge.height,le,ge.data):E.texSubImage2D(E.TEXTURE_2D,xt,Lt,oe,St,vt,le,Re,ge);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ve),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,jt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,nn),E.pixelStorei(E.UNPACK_SKIP_ROWS,dn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,di),xt===0&&F.generateMipmaps&&E.generateMipmap(Rt),K.unbindTexture()},this.initRenderTarget=function(S){_.get(S).__webglFramebuffer===void 0&&D.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?D.setTextureCube(S,0):S.isData3DTexture?D.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?D.setTexture2DArray(S,0):D.setTexture2D(S,0),K.unbindTexture()},this.resetState=function(){R=0,B=0,N=null,K.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var zu={type:"change"},Ac={type:"start"},Vu={type:"end"},Yo=new Jn,ku=new Ke,v_=Math.cos(70*Sn.DEG2RAD),Se=new I,ke=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wc=1e-6,Zo=class extends yr{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ri.ROTATE,MIDDLE:ri.DOLLY,RIGHT:ri.PAN},this.touches={ONE:ai.ROTATE,TWO:ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Oe,this._lastTargetPosition=new I,this._quat=new Oe().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fs,this._sphericalDelta=new fs,this._scale=1,this._panOffset=new I,this._rotateStart=new tt,this._rotateEnd=new tt,this._rotateDelta=new tt,this._panStart=new tt,this._panEnd=new tt,this._panDelta=new tt,this._dollyStart=new tt,this._dollyEnd=new tt,this._dollyDelta=new tt,this._dollyDirection=new I,this._mouse=new tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=M_.bind(this),this._onPointerDown=y_.bind(this),this._onPointerUp=S_.bind(this),this._onContextMenu=R_.bind(this),this._onMouseWheel=E_.bind(this),this._onKeyDown=w_.bind(this),this._onTouchStart=A_.bind(this),this._onTouchMove=C_.bind(this),this._onMouseDown=b_.bind(this),this._onMouseMove=T_.bind(this),this._interceptControlDown=I_.bind(this),this._interceptControlUp=P_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zu),this.update(),this.state=ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Se.copy(e).sub(this.target),Se.applyQuaternion(this._quat),this._spherical.setFromVector3(Se),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ke:n>Math.PI&&(n-=ke),s<-Math.PI?s+=ke:s>Math.PI&&(s-=ke),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Se.setFromSpherical(this._spherical),Se.applyQuaternion(this._quatInverse),e.copy(this.target).add(Se),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Se.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Se.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Yo.origin.copy(this.object.position),Yo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yo.direction))<v_?this.object.lookAt(this.target):(ku.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yo.intersectPlane(ku,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wc||this._lastTargetPosition.distanceToSquared(this.target)>wc?(this.dispatchEvent(zu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ke/60*this.autoRotateSpeed*t:ke/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Se.setFromMatrixColumn(e,0),Se.multiplyScalar(-t),this._panOffset.add(Se)}_panUp(t,e){this.screenSpacePanning===!0?Se.setFromMatrixColumn(e,1):(Se.setFromMatrixColumn(e,0),Se.crossVectors(this.object.up,Se)),Se.multiplyScalar(t),this._panOffset.add(Se)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Se.copy(s).sub(this.target);let r=Se.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function y_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function M_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function S_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vu),this.state=ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function b_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ce.DOLLY;break;case ri.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}break;case ri.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(Ac)}function T_(i){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function E_(i){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(i.preventDefault(),this.dispatchEvent(Ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Vu))}function w_(i){this.enabled!==!1&&this._handleKeyDown(i)}function A_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ai.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ce.TOUCH_ROTATE;break;case ai.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ce.TOUCH_DOLLY_PAN;break;case ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(Ac)}function C_(i){switch(this._trackPointer(i),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ce.NONE}}function R_(i){this.enabled!==!1&&i.preventDefault()}function I_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function P_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rc(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var D_=new ur(1,26,18),L_=new I(0,1,0),Je=(i,t=.72,e=0)=>new Ye({color:i,roughness:t,metalness:e});function Ms(i,t,e,n,s,r,a,o){let l=new Qt(D_,t);return l.position.set(e,n,s),l.scale.set(r,a,o),i.add(l),l}var Gu=Je(15642716,.31,.57),Jo=i=>3.66*Math.pow(Math.max(0,1-(i-.3)/9.05),1.2),N_=new On(0,.052,1,4,1);function Cc(i,t,e,n,s,r){let a=n.clone().sub(e),o=new ee().compose(e.clone().lerp(n,.5),new Oe().setFromUnitVectors(L_,a.clone().normalize()),new I(s,a.length(),s));i.setMatrixAt(t,o),i.setColorAt(t,r)}function Hu(){let i=new je,t=Rc(42092),e=[407086,611391,1339474,2390099,3238994,5674369].map(o=>new Gt(o)),n=new Gt(7754817),s=new Qt(new On(.085,.29,8.65,11),Je(6374194));s.position.y=4.28,i.add(s);let r=new Mi(N_,Je(16777215,.92),97500),a=0;for(let o=0;o<24;o++){let l=.89+o*.35,c=Jo(l),u=Math.max(5,Math.round(8+c*2.5));for(let d=0;d<u;d++){let h=(d+t()*.72)/u*Math.PI*2+o*2.4,f=c*(.82+t()*.26),g=new I(0,l+.16+t()*.17,0),v=p=>new I(Math.cos(h)*f*p,g.y-.36*Math.sin(p*2.7)*f/3+.18*p,Math.sin(h)*f*p);Cc(r,a++,g,v(1),.43,n);let m=3+Math.round(f*3);for(let p=1;p<=m;p++){let M=p/m,b=v(M);for(let y of[-1,1]){let C=h+y*(.95+t()*.49),A=(.14+f*.26)*(1-M*.84)*(.73+t()*.37),P=b.clone().add(new I(Math.cos(C)*A,-.1+t()*.28,Math.sin(C)*A)),x=3+Math.round(A*6);for(let T=0;T<x;T++){let k=T/x,R=b.clone().lerp(P,k),B=3;for(let N=0;N<B;N++){let O=C+(N%2===0?-1:1)*(.39+t()*1.1),z=(.11+f*.067)*(.7+t()*.65)*(1-k*.56),V=R.clone().add(new I(Math.cos(O)*z,(t()-.25)*z,Math.sin(O)*z));Cc(r,a++,R,V,.44+t()*.73,e[Math.floor(t()*e.length)])}}}}for(let p=0;p<16;p++){let M=.23+p/21,b=v(M),y=h+(t()-.5)*2,C=.15+t()*.15;Cc(r,a++,b,b.clone().add(new I(Math.cos(y)*C,.05+t()*.16,Math.sin(y)*C)),.58,e[p%e.length])}}}return r.count=a,i.add(r),i}function Wu(){let i=new ls;for(let n=0;n<10;n++){let s=Math.PI/2+n*Math.PI/5,r=n%2===0?.59:.258,a=r*Math.cos(s),o=r*Math.sin(s);n===0?i.moveTo(a,o):i.lineTo(a,o)}i.closePath();let t=new cr(i,{depth:.12,bevelEnabled:!0,bevelThickness:.069,bevelSize:.062,bevelSegments:2,steps:1});t.translate(0,0,-.06);let e=new Ye({color:16767879,metalness:.4,roughness:.27,emissive:16752176,emissiveIntensity:1.08});return new Qt(t,e)}function Xu(i,t,e,n,s,r,a){let o=new je;o.position.set(t,0,e),o.rotation.y=a,i.add(o);let l=Je(s,.55),c=Je(r,.36,.25);function u(d,h,f,g,v){let m=new Qt(new jn(d,h,f),v);m.position.y=g,o.add(m)}u(n,n*.75,n,.375*n,l),u(n*1.06,n*.17,n*1.06,n*.78,l),u(n*.13,n*.88,n*1.08,n*.441,c),u(n*1.08,n*.879,n*.13,n*.443,c);for(let d of[-1,1]){let h=new Qt(new ei(n*.145,n*.032,8,18),c);h.rotation.z=d*.48,h.scale.x=1.35,h.position.set(d*n*.14,n*.99,0),o.add(h)}Ms(o,c,0,n*.884,0,n*.073,n*.062,n*.073)}var qu="data:image/webp;base64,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";var Yu="data:image/webp;base64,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";var Zu="data:image/webp;base64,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";var Ju="data:image/webp;base64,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";var $u="data:image/webp;base64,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";var Ku="data:image/webp;base64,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";var td={shy:{image:qu,outline:[[9,319],[16,285],[30,253],[37,241],[23,223],[20,194],[31,172],[46,148],[58,116],[69,104],[81,103],[97,71],[119,40],[140,20],[168,10],[193,6],[224,9],[250,21],[276,41],[287,66],[297,86],[297,113],[291,144],[288,196],[289,241],[298,282],[306,319]]},laugh:{image:Yu,outline:[[0,319],[0,250],[15,212],[30,166],[40,138],[56,111],[82,93],[111,80],[139,73],[168,72],[191,74],[224,85],[251,100],[268,116],[281,141],[288,169],[295,212],[307,250],[319,283],[319,319]]},cheer:{image:Zu,outline:[[34,319],[37,299],[17,288],[7,267],[7,247],[15,219],[35,194],[61,173],[76,163],[78,144],[84,137],[98,137],[111,108],[125,81],[137,49],[153,32],[175,19],[198,18],[224,26],[238,45],[246,63],[246,88],[245,122],[249,146],[262,175],[290,208],[307,246],[320,290],[319,319]]},wave:{image:Ju,outline:[[32,319],[24,298],[20,263],[22,226],[23,192],[30,164],[42,141],[56,130],[80,116],[95,104],[102,83],[107,61],[112,43],[125,25],[146,17],[168,16],[188,23],[199,39],[205,66],[212,91],[224,112],[243,131],[255,149],[260,174],[261,198],[252,235],[253,275],[245,319]]},angel:{image:$u,outline:[[60,319],[65,297],[55,293],[46,280],[43,259],[53,240],[76,213],[82,194],[88,176],[104,175],[108,159],[114,148],[128,142],[127,121],[120,98],[116,81],[122,64],[140,52],[160,44],[182,44],[198,49],[216,63],[228,87],[239,116],[255,149],[261,144],[271,129],[290,128],[305,134],[319,151],[319,285],[306,286],[315,319]]},dance:{image:Ku,outline:[[121,319],[116,287],[111,264],[106,232],[95,199],[87,175],[85,148],[94,128],[101,116],[88,104],[76,94],[70,80],[73,62],[88,44],[104,29],[118,28],[128,31],[143,28],[148,32],[163,22],[183,19],[198,32],[206,49],[210,62],[230,67],[247,81],[254,101],[259,128],[254,140],[243,157],[222,175],[208,183],[203,200],[195,223],[190,257],[187,286],[181,319],[170,319],[160,282],[151,249],[141,223],[135,255],[133,277],[130,304],[128,319]]}},V_=new pr,ju=new Map,G_=new Ye({color:14000462,roughness:.5,metalness:.16}),H_=new Ye({color:14788174,roughness:.42,metalness:.3,side:Qe}),Ic=new Ye({color:15711854,roughness:.31,metalness:.61}),Pc=new Map;function W_(i){return new Qn(i.map(([e,n])=>new I(e,n,0)),!0,"centripetal").getSpacedPoints(104).slice(0,-1).map(e=>new tt(Sn.clamp(e.x,0,319.8),Sn.clamp(e.y,0,319.8))).filter((e,n,s)=>!n||e.distanceToSquared(s[n-1])>1e-4)}function X_(i,t,e){let n=1/0;for(let s=0;s<e.length;s++){let r=e[s],a=e[(s+1)%e.length],o=a.x-r.x,l=a.y-r.y,c=Sn.clamp(((i-r.x)*o+(t-r.y)*l)/(o*o+l*l||1),0,1);n=Math.min(n,(i-r.x-c*o)**2+(t-r.y-c*l)**2)}return Math.sqrt(n)}function Qu(i){return i.computeVertexNormals(),i}function q_(i){let t=W_(td[i].outline),e=Ln.triangulateShape(t,[]),n=new vr().setFromPoints(t),s=n.getCenter(new tt),r=n.getSize(new tt),a=1.01/r.y,o=(g,v,m)=>{let p=Sn.clamp(X_(g,v,t)/(Math.min(r.x,r.y)*.33),0,1);return m*(.037+(m===1?.183:.194)*Math.sin(p*Math.PI/2))};function l(g){let v=[],m=[],p=[],M=new Map,b=(C,A)=>{let P=Math.round(C*1e4)+","+Math.round(A*1e4);if(M.has(P))return M.get(P);let x=v.length/3;return v.push((C-s.x)*a,(s.y-A)*a+.13,o(C,A,g)),m.push(C/320,1-A/320),M.set(P,x),x};for(let C of e){let[A,P,x]=C.map(N=>t[N]),T=6,k=[];for(let N=0;N<=T;N++){k[N]=[];for(let O=0;O<=T-N;O++)k[N][O]=b(A.x+(N*(P.x-A.x)+O*(x.x-A.x))/T,A.y+(N*(P.y-A.y)+O*(x.y-A.y))/T)}let R=(P.x-A.x)*(x.y-A.y)-(P.y-A.y)*(x.x-A.x),B=(N,O,z)=>g*R<0?p.push(N,O,z):p.push(N,z,O);for(let N=0;N<T;N++)for(let O=0;O<T-N;O++)B(k[N][O],k[N+1][O],k[N][O+1]),O<T-N-1&&B(k[N+1][O],k[N+1][O+1],k[N][O+1])}let y=new me;return y.setAttribute("position",new $t(v,3)),y.setAttribute("uv",new $t(m,2)),y.setIndex(p),Qu(y)}let c=[],u=[];for(let g of t){let v=(g.x-s.x)*a,m=(s.y-g.y)*a+.13;c.push(v,m,.037,v,m,-.037)}for(let g=0;g<t.length;g++){let v=g*2,m=(g+1)%t.length*2;u.push(v,v+1,m,m,v+1,m+1)}let d=new me;d.setAttribute("position",new $t(c,3)),d.setIndex(u);let h=l(1),f=l(-1);return{front:h,back:f,edge:Qu(d)}}function ed(i){if(!Pc.has(i)){Pc.set(i,q_(i));let r=V_.load(td[i].image);r.colorSpace=Fe,r.anisotropy=4,ju.set(i,new Ye({map:r,emissiveMap:r,emissive:11903102,emissiveIntensity:.72,roughness:.72,metalness:0}))}let t=Pc.get(i),e=new je;e.add(new Qt(t.front,ju.get(i)),new Qt(t.back,G_),new Qt(t.edge,H_));let n=new Qt(new ei(.063,.015,8,24),Ic);n.position.y=.675,e.add(n);let s=new Qt(new On(.008,.008,.23,7),Ic);if(s.position.set(0,.83,0),e.add(s),i==="angel"){let r=new Qt(new ei(.155,.015,8,30),Ic);r.rotation.x=1.02,r.position.set(.09,.61,.13),e.add(r)}return e}var ae=i=>document.getElementById(i),$o=ae("world"),Ko=matchMedia("(prefers-reduced-motion: reduce)").matches,Y_={spark:"M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z",snow:"M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M17 19l-1-4 4-1M4 14l4 1-1 4M17 5l-1 4 4 1",orbit:"M20 10a8 8 0 1 1-3-4M20 4v6h-6M12 8v4l3 2",reset:"M4 10a8 8 0 1 1 1 7M4 4v6h6",mute:"M11 5L6 9H3v6h3l5 4zM16 9l5 6m0-6-5 6",sound:"M11 5L6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12",close:"M6 6l12 12M18 6L6 18",drag:"M9 3h6m-3 0v18m-3 0h6M3 9v6m0-3h18m0-3v6"};function id(i,t){i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+Y_[t]+'"/></svg>'}document.querySelectorAll("[data-icon]").forEach(i=>id(i,i.dataset.icon));function Z_(){let i=new Wo({alpha:!0,antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(devicePixelRatio,1.65)),i.toneMapping=Sr,i.toneMappingExposure=1.35,i.domElement.tabIndex=0,i.domElement.setAttribute("aria-label","\u5723\u8BDE\u6811\u573A\u666F\u3002\u65B9\u5411\u952E\u65CB\u8F6C\uFF0C\u51CF\u53F7\u548C\u52A0\u53F7\u7F29\u653E\uFF0C\u56DE\u8F66\u4F9D\u6B21\u67E5\u770B\u5976\u86D9\u3002"),$o.append(i.domElement);let t=new Gs;t.fog=new Vs(2238271,.033);let e=new De(33,1,.15,110);e.position.set(.18,5.9,20.9);let n=new Zo(e,i.domElement);n.target.set(0,4.65,0),n.enablePan=!1,n.enableDamping=!Ko,n.minDistance=10,n.maxDistance=31,n.minPolarAngle=Math.PI*.22,n.maxPolarAngle=Math.PI*.54,n.autoRotateSpeed=.53,n.rotateSpeed=.7,n.update(),n.saveState(),t.add(new gr(15916287,4746118,1.65));let s=new ds(16767923,2.5);s.position.set(-4,8,6),t.add(s);let r=new ds(11051263,2.45);r.position.set(4,7,-6),t.add(r);let a=document.createElement("canvas");a.width=64,a.height=64;let o=a.getContext("2d"),l=o.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.14,"rgba(255,255,255,.60)"),l.addColorStop(.39,"rgba(255,255,255,.16)"),l.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=l,o.fillRect(0,0,64,64);let c=new Ks(a);function u(U,E,et,st,Mt,K,w=t){let _=new qs(new rs({color:U,map:c,transparent:!0,opacity:K,blending:ms,depthWrite:!1,fog:!1}));return _.position.set(E,et,st),_.scale.setScalar(Mt),w.add(_),_}let d=Hu();t.add(d);let h=u(8489727,-9,9,-15,15,.32);h.material.depthTest=!1,h.renderOrder=-2;let f=Wu();f.position.set(0,9.53,0),d.add(f);let g=u(16756057,0,9.53,0,3.1,.82,d),v=Rc(7234928),m=new Qt(new hr([[0,-.5],[3.88,-.5],[4.36,-.44],[4.47,-.27],[4.46,-.12],[4.37,-.025],[4.23,.014],[0,.014]].map(U=>new tt(...U)),88),Je(12767464,.82));t.add(m);let p=new Qt(new ti(43,43),new $n({color:9409215,map:c,transparent:!0,opacity:.24,depthWrite:!1,fog:!1}));p.rotation.x=-Math.PI/2,p.position.y=-.51,t.add(p);let M=new Qt(new ti(7.6,7.6),new $n({color:3162186,map:c,transparent:!0,opacity:.66,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));M.rotation.x=-Math.PI/2,M.position.y=.024,t.add(M);let b=Je(13162729,.9);for(let U=0;U<26;U++){let E=v()*Math.PI*2,et=3.35+v()*.9;Ms(t,b,Math.cos(E)*et,-.032,Math.sin(E)*et,.2+v()*.34,.07+v()*.034,.16+v()*.18)}let y=[[11090008,15316835],[3308399,16762747],[5848704,15712209],[12155725,16047046]];[[-2.72,.92,.67],[2,1.84,.86],[-1.95,2.04,.85],[2.65,1.15,.57],[1.1,2.64,.57],[-2.76,-.76,.56],[1.96,-1.36,.7]].forEach(([U,E,et],st)=>{Xu(t,U,E,et,...y[st%y.length],v()*1.5)});let C=new Mi(new Qs(1,1,9),Je(16777215,1),340),A=new ve;for(let U=0;U<85;U++){let E=v()*Math.PI*2,et=34+v()*14,st=2.8+v()*5.2,Mt=new Gt().setHSL(.6+v()*.037,.32,.12+v()*.085);for(let K=0;K<4;K++){A.position.set(Math.cos(E)*et,-.25+st*(.25+K*.167),Math.sin(E)*et);let w=st*(.26-K*.051);A.scale.set(w,st*(.61-K*.055),w),A.updateMatrix(),C.setMatrixAt(U*4+K,A.matrix),C.setColorAt(U*4+K,Mt)}}t.add(C);function P(U,E,et){let st=new Float32Array(U*3);for(let w=0;w<U;w++)st.set(E(w),w*3);let Mt=new me;Mt.setAttribute("position",new Ae(st,3));let K=new Js(Mt,et);return t.add(K),K}let x=P(620,()=>{let U=v()*Math.PI*2,E=27+v()*27;return[Math.cos(U)*E,3+v()*31,Math.sin(U)*E]},new Si({color:15588863,map:c,size:.215,opacity:.76,transparent:!0,depthWrite:!1,fog:!1,blending:ms}));x.frustumCulled=!1;let T=P(580,()=>[(v()-.5)*45,v()*21,(v()-.5)*42],new Si({color:16119551,map:c,size:.19,opacity:.94,transparent:!0,depthWrite:!1,fog:!1})),k=T.geometry.attributes.position;T.frustumCulled=!1;let R=Array.from({length:k.count},()=>.25+v()*.7),B=[16753711,15876729,16764758,4912601,12092671],N=Je(12292448,.38,.62),O=[Je(14391123,.22,.64),Je(11482967,.24,.36),Je(6137230,.24,.49)],z=[],V=[],G=[];for(let U=0;U<=304;U++){let E=U/304,et=.88+E*7.2,st=.45+E*31.42,Mt=Jo(et)*(.97+.05*Math.sin(2*st))+.035,K=new I(Math.cos(st)*Mt,et,Math.sin(st)*Mt);if(G.push(K),U%3!==0)continue;let w=B[Math.floor(v()*B.length)],_=new Ye({color:w,emissive:w,emissiveIntensity:1.4,roughness:.26}),D=Ms(d,_,K.x,K.y-.047,K.z,.042,.053,.042),q=u(w,K.x,K.y-.047,K.z,.64,.85,d);if(z.push(D),V.push(q),U%12===3&&et<7.9){let $=.085+v()*.079;Ms(d,O[U/3%3],K.x*1.045,et-.24,K.z*1.045,$,$,$),Ms(d,Gu,K.x*1.045,et-.23+$,K.z*1.045,$*.37,.027,$*.34)}}let at=new Qt(new dr(new Qn(G),250,.009,5),N);d.add(at);let nt=[{key:"angel",name:"\u5929\u4F7F\u5976\u86D9",line:"\u628A\u4ECA\u5929\u7684\u597D\u8FD0\uFF0C\u5206\u4F60\u4E00\u534A\u3002",y:7.12,a:1.47,s:.94},{key:"shy",name:"\u6367\u8138\u5976\u86D9",line:"\u88AB\u4F60\u53D1\u73B0\u5566\u3002\u5723\u8BDE\u5FEB\u4E50\uFF01",y:5.89,a:2.09,s:1.09},{key:"laugh",name:"\u5927\u7B11\u5976\u86D9",line:"\u54C8\u54C8\u54C8\uFF0C\u4ECA\u665A\u8981\u7B11\u4E2A\u591F\uFF01",y:5.1,a:.88,s:1.12},{key:"wave",name:"\u6447\u6446\u5976\u86D9",line:"\u5618\uFF0C\u8DDF\u7740\u94C3\u94DB\u7684\u8282\u62CD\u3002",y:3.72,a:1.87,s:1.04},{key:"cheer",name:"\u70B9\u8D5E\u5976\u86D9",line:"\u8FD9\u68F5\u5723\u8BDE\u6811\uFF0C\u7ED9\u4F60\u4E00\u767E\u5206\u3002",y:2.88,a:.53,s:1.12},{key:"dance",name:"\u8DF3\u821E\u5976\u86D9",line:"\u4E00\u8D77\u6765\u8DF3\u4E00\u652F\u96EA\u591C\u821E\u5427\u3002",y:2,a:2.3,s:1.18},{key:"shy",name:"\u6367\u8138\u5976\u86D9",line:"\u96EA\u82B1\u843D\u5230\u6211\u7684\u5723\u8BDE\u5E3D\u4E0A\u4E86\u3002",y:3.05,a:3.6,s:1.13},{key:"laugh",name:"\u5927\u7B11\u5976\u86D9",line:"\u8F6E\u5230\u6211\u5728\u6811\u540E\u9762\u8BB2\u7B11\u8BDD\uFF01",y:4.64,a:4.3,s:1.06},{key:"dance",name:"\u8DF3\u821E\u5976\u86D9",line:"\u4F60\u8F6C\u4E00\u5708\uFF0C\u6211\u4E5F\u8F6C\u4E00\u5708\u3002",y:5.87,a:5.2,s:1.02},{key:"cheer",name:"\u70B9\u8D5E\u5976\u86D9",line:"\u8F6C\u5230\u80CC\u9762\u4E5F\u6709\u793C\u7269\u54E6\u3002",y:2.05,a:5.35,s:1.16}];nt.forEach(U=>{let E=ed(U.key),et=Jo(U.y)*.99+.42;E.position.set(Math.cos(U.a)*et,U.y,Math.sin(U.a)*et);let st=Math.atan2(Math.cos(U.a),Math.sin(U.a));U.yaw=Math.sin(U.a)>0?st*.59:st,E.rotation.y=U.yaw,E.scale.setScalar(U.s),d.add(E),E.traverse(Mt=>{Mt.userData.frog=U}),U.model=E});let dt=!0,gt=null,pt=!1,Ft=0,Kt;function ne(U){ae("status").textContent=U,clearTimeout(Kt),Kt=setTimeout(()=>ae("status").textContent="",1850)}function J(){dt=!dt,ae("lights").setAttribute("aria-pressed",String(dt)),ae("lights").querySelector("span").textContent=dt?"\u7184\u706D\u5F69\u706F":"\u70B9\u4EAE\u5723\u8BDE\u6811",z.forEach(U=>U.material.emissiveIntensity=dt?1.4:0),V.forEach(U=>U.visible=dt),g.visible=dt,f.material.emissiveIntensity=dt?1.08:.06,Dc(dt?784:523)}ae("lights").onclick=J,ae("snow").onclick=U=>{T.visible=!T.visible,U.currentTarget.setAttribute("aria-pressed",String(T.visible))},ae("spin").onclick=U=>{n.autoRotate=!n.autoRotate,U.currentTarget.setAttribute("aria-pressed",String(n.autoRotate))},ae("reset").onclick=()=>{n.autoRotate=!1,ae("spin").setAttribute("aria-pressed","false"),n.reset(),Q(),ne("\u89C6\u89D2\u5DF2\u6062\u590D")},matchMedia("(pointer: coarse)").matches&&(ae("hint").textContent="\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u8F7B\u70B9\u5976\u86D9");function lt(){gt=null,pt=!1,ae("reaction").hidden=!0,ae("gif").hidden=!0,ae("gif").removeAttribute("src")}function ct(U){gt=U,U.tapped=performance.now(),pt=!1,ae("frog-name").textContent=U.name,ae("frog-line").textContent=U.line,ae("reaction").hidden=!1,ae("gif").hidden=!0,ae("gif").removeAttribute("src"),ae("gif-button").textContent="\u770B\u539F\u7248\u52A8\u56FE",ae("gif-button").setAttribute("aria-expanded","false"),Dc(880)}ae("close").onclick=lt,ae("gif-button").onclick=()=>{if(!gt)return;pt=!pt;let U=ae("gif");U.hidden=!pt,U.alt=gt.name+"\u52A8\u56FE",pt?U.src="assets/"+gt.key+"-anim.webp":U.removeAttribute("src"),ae("gif-button").textContent=pt?"\u6536\u8D77\u52A8\u56FE":"\u770B\u539F\u7248\u52A8\u56FE",ae("gif-button").setAttribute("aria-expanded",String(pt))};let Nt=new xr,It=new tt,kt=[f,...nt.map(U=>U.model)];function te(U){let E=i.domElement.getBoundingClientRect();It.set((U.clientX-E.left)/E.width*2-1,1-(U.clientY-E.top)/E.height*2),Nt.setFromCamera(It,e);let et=Nt.intersectObjects(kt,!0)[0];return et&&(et.object===f||et.point.x*e.position.x+et.point.z*e.position.z>-.5)?et.object:null}let Ut=null,j=-1,it=i.domElement;it.addEventListener("pointerdown",U=>{Ut=U.isPrimary?{x:U.clientX,y:U.clientY,id:U.pointerId}:null}),it.addEventListener("pointercancel",()=>{Ut=null}),it.addEventListener("pointerup",U=>{if(!Ut||U.pointerId!==Ut.id||Math.hypot(Ut.x-U.clientX,Ut.y-U.clientY)>8){Ut=null;return}Ut=null;let E=te(U);E===f?J():E?.userData.frog&&ct(E.userData.frog)}),it.addEventListener("pointermove",U=>{U.pointerType==="mouse"&&(it.style.cursor=Ut?"grabbing":te(U)?"pointer":"grab")}),it.addEventListener("keydown",U=>{let E={ArrowLeft:-.15,ArrowRight:.15};if(U.key in E){U.preventDefault();let et=e.position.clone().sub(n.target);et.applyAxisAngle(new I(0,1,0),E[U.key]),e.position.copy(n.target).add(et),n.update()}else if(["-","+","="].includes(U.key)){U.preventDefault();let et=e.position.clone().sub(n.target);et.setLength(Sn.clamp(et.length()+(U.key==="-"?1:-1),n.minDistance,n.maxDistance)),e.position.copy(n.target).add(et),n.update()}else if(U.key==="Enter"){let et=nt.filter(st=>st.model.position.x*e.position.x+st.model.position.z*e.position.z>0);et.length&&ct(et[++j%et.length])}}),document.addEventListener("keydown",U=>{U.key==="Escape"&&lt()});function Q(){let{clientWidth:U,clientHeight:E}=$o;viewportWidth=U,i.setSize(U,E,!1),e.aspect=U/E,e.fov=U>730?37:Math.min(69,Math.max(36,42*E/U*.55)),e.setViewOffset(U,E,U>730?-U*.134:0,U>730?0:-E*.035,U,E),e.updateProjectionMatrix()}new ResizeObserver(Q).observe($o),Q(),i.setAnimationLoop(U=>{let E=Math.min(.05,(U-(Ft||U))/1e3);if(Ft=U,n.update(E),!Ko){if(T.visible){for(let et=0;et<k.count;et++){let st=et*3;k.array[st]+=Math.sin(U*8e-4+et)*E*.25,k.array[st+1]-=R[et]*E,k.array[st+1]<-.28&&(k.array[st+1]=20)}k.needsUpdate=!0}dt&&V.forEach((et,st)=>et.material.opacity=.68+.2*Math.sin(U*.0019+st*1.59)),f.rotation.y=.16*Math.sin(U*.0012)}nt.forEach((et,st)=>{let Mt=U-(et.tapped??-2e3),K=Mt<870&&!Ko?Math.sin(Mt*.01)*Math.pow(1-Mt/870,2):0;et.model.position.y=et.y+K*.35,et.model.rotation.z=K*.39+(Ko?0:Math.sin(U*.0014+st)*.047),et.model.rotation.y=et.yaw+K*.54}),i.render(t,e)}),$o.dataset.ready="true"}var zn=null,nd=null,Ii=!1;function Dc(i,t=.27){if(!zn||!Ii)return;let e=zn.currentTime,n=zn.createGain();n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.1,e+.013),n.gain.exponentialRampToValueAtTime(1e-4,e+t+.11),n.connect(zn.destination);let s=zn.createOscillator();s.type="sine",s.frequency.value=i,s.connect(n),s.start(e),s.stop(e+t+.13),s.onended=()=>{s.disconnect(),n.disconnect()}}ae("sound").onclick=async i=>{let t=i.currentTarget;t.disabled=!0;try{if(Ii)Ii=!1,clearInterval(nd),await zn.suspend();else{zn=zn||new(window.AudioContext||window.webkitAudioContext),await zn.resume(),Ii=!0;let e=[659,659,659,0,659,659,659,0,659,784,523,587,659,0,0,0,698,698,698,698,698,659,659,659,659,587,587,659,587,0,784,0],n=0,s=()=>{let r=e[n++%e.length];r&&Dc(r,.37)};s(),nd=setInterval(s,319)}t.setAttribute("aria-pressed",String(Ii)),t.querySelector("span").textContent=Ii?"\u97F3\u4E50\u5F00":"\u97F3\u4E50\u5173",id(t.querySelector("i"),Ii?"sound":"mute")}catch{ae("status").textContent="\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\u97F3\u4E50"}finally{t.disabled=!1}};try{Z_()}catch(i){console.error(i),ae("unsupported").hidden=!1}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
