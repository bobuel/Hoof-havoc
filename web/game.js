(()=>{var Hf=0,su=1,Wf=2;var ru=1,Zl=2,Pi=3,$i=0,dn=1,Bt=2,is=0,Ki=1,yi=2,ou=3,au=4,Xf=5,Ss=100,qf=101,Yf=102,Zf=103,Jf=104,$f=200,Kf=201,jf=202,Qf=203,ml=204,gl=205,ed=206,td=207,nd=208,id=209,sd=210,rd=211,od=212,ad=213,ld=214,Jl=0,$l=1,Kl=2,Ws=3,jl=4,Ql=5,ec=6,tc=7,nc=0,cd=1,hd=2,ss=0,ud=1,fd=2,dd=3,pd=4,md=5,gd=6,xd=7;var lu=300,$s=301,Ks=302,jr=303,ic=304,pa=306,ws=1e3,Ms=1001,xl=1002,Vn=1003,_d=1004;var ma=1005;var $n=1006,sc=1007;var Rs=1008,cu=1008,Hn=1009,hu=1010,uu=1011,Qr=1012,rc=1013,Is=1014,ti=1015,Di=1016,oc=1017,ac=1018,eo=1020,fu=35902,du=35899,pu=1021,mu=1022,Wn=1023,zr=1026,to=1027,no=1028,lc=1029,gu=1030,cc=1031;var hc=1033,ga=33776,xa=33777,_a=33778,va=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,xc=37496,_c=37808,vc=37809,yc=37810,bc=37811,Mc=37812,Sc=37813,wc=37814,Tc=37815,Ec=37816,Ac=37817,Cc=37818,Rc=37819,Ic=37820,Pc=37821,Dc=36492,Lc=36494,Uc=36495,Nc=36283,Fc=36284,Bc=36285,Oc=36286;var Ho=2300,_l=2301,pl=2302,Kh=2400,jh=2401,Qh=2402;var vd=3200,yd=3201;var zc=0,bd=1,rs="",bn="srgb",Xs="srgb-linear",Wo="linear",Wt="srgb";var Hs=7680;var eu=519,Md=512,Sd=513,wd=514,xu=515,Td=516,Ed=517,Ad=518,Cd=519,vl=35044,ya=35048;var _u="300 es",_i=2e3,Xo=2001;var ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=1234567,zo=Math.PI/180,kr=180/Math.PI;function Zi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function vu(i,e){return(i%e+e)%e}function n0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function i0(i,e,t){return i!==e?(t-i)/(e-i):0}function ko(i,e,t){return(1-t)*i+t*e}function s0(i,e,t,n){return ko(i,e,1-Math.exp(-t*n))}function r0(i,e=1){return e-Math.abs(vu(i,e*2)-e)}function o0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function a0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function l0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function c0(i,e){return i+Math.random()*(e-i)}function h0(i){return i*(.5-Math.random())}function u0(i){i!==void 0&&(df=i);let e=df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function f0(i){return i*zo}function d0(i){return i*kr}function p0(i){return(i&i-1)===0&&i!==0}function m0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function g0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function x0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),m=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*m,a*l);break;case"YZY":i.set(c*m,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*m,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rn={DEG2RAD:zo,RAD2DEG:kr,generateUUID:Zi,clamp:Et,euclideanModulo:vu,mapLinear:n0,inverseLerp:i0,lerp:ko,damp:s0,pingpong:r0,smoothstep:o0,smootherstep:a0,randInt:l0,randFloat:c0,randFloatSpread:h0,seededRandom:u0,degToRad:f0,radToDeg:d0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:g0,setQuaternionFromProperEuler:x0,normalize:Gt,denormalize:xi},ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],m=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=m,e[t+1]=f,e[t+2]=p,e[t+3]=x;return}if(u!==x||c!==m||l!==f||h!==p){let g=1-a,d=c*m+l*f+h*p+u*x,A=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let M=Math.sqrt(T),L=Math.atan2(M,d*A);g=Math.sin(g*L)/M,a=Math.sin(a*L)/M}let b=a*A;if(c=c*g+m*b,l=l*g+f*b,h=h*g+p*b,u=u*g+x*b,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],m=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*f-l*m,e[t+1]=c*p+h*m+l*u-a*f,e[t+2]=l*p+h*f+a*m-c*u,e[t+3]=h*p-a*u-c*m-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),m=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=m*h*u+l*f*p,this._y=l*f*u-m*h*p,this._z=l*h*p+m*f*u,this._w=l*h*u-m*f*p;break;case"YXZ":this._x=m*h*u+l*f*p,this._y=l*f*u-m*h*p,this._z=l*h*p-m*f*u,this._w=l*h*u+m*f*p;break;case"ZXY":this._x=m*h*u-l*f*p,this._y=l*f*u+m*h*p,this._z=l*h*p+m*f*u,this._w=l*h*u-m*f*p;break;case"ZYX":this._x=m*h*u-l*f*p,this._y=l*f*u+m*h*p,this._z=l*h*p-m*f*u,this._w=l*h*u+m*f*p;break;case"YZX":this._x=m*h*u+l*f*p,this._y=l*f*u+m*h*p,this._z=l*h*p-m*f*u,this._w=l*h*u-m*f*p;break;case"XZY":this._x=m*h*u-l*f*p,this._y=l*f*u-m*h*p,this._z=l*h*p+m*f*u,this._w=l*h*u+m*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],m=n+a+u;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,m=Math.sin(t*h)/l;return this._w=o*u+this._w*m,this._x=n*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sh.copy(this).projectOnVector(e),this.sub(Sh)}reflect(e){return this.sub(Sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new G,pf=new Fn,yt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],m=n[2],f=n[5],p=n[8],x=s[0],g=s[3],d=s[6],A=s[1],T=s[4],b=s[7],M=s[2],L=s[5],N=s[8];return r[0]=o*x+a*A+c*M,r[3]=o*g+a*T+c*L,r[6]=o*d+a*b+c*N,r[1]=l*x+h*A+u*M,r[4]=l*g+h*T+u*L,r[7]=l*d+h*b+u*N,r[2]=m*x+f*A+p*M,r[5]=m*g+f*T+p*L,r[8]=m*d+f*b+p*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,m=a*c-h*r,f=l*r-o*c,p=t*u+n*m+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=m*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wh.makeScale(e,t)),this}rotate(e){return this.premultiply(wh.makeRotation(-e)),this}translate(e,t){return this.premultiply(wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wh=new yt;function yu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){let i=qo("canvas");return i.style.display="block",i}var mf={};function Vr(i){i in mf||(mf[i]=!0,console.warn(i))}function Id(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gf=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _0(){let i={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Wt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xs]:{primaries:e,whitePoint:n,transfer:Wo,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var Pt=_0();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=qo("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v0=0,Gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Th(s[o].image)):r.push(Th(s[o]))}else r=Th(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var y0=0,Eh=new G,Bn=class i extends ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ms,s=Ms,r=$n,o=Rs,a=Wn,c=Hn,l=i.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Zi(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=lu;Bn.DEFAULT_ANISOTROPY=1;var Ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],m=c[1],f=c[5],p=c[9],x=c[2],g=c[6],d=c[10];if(Math.abs(h-m)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,b=(f+1)/2,M=(d+1)/2,L=(h+m)/4,N=(u+x)/4,y=(p+g)/4;return T>b&&T>M?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=L/n,r=N/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=L/s,r=y/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=N/r,s=y/r),this.set(n,s,r,t),this}let A=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(m-h)*(m-h));return Math.abs(A)<.001&&(A=1),this.x=(g-p)/A,this.y=(u-x)/A,this.z=(m-h)/A,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Bn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yo=class extends Bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends Bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),Wa.subVectors(this.max,Co),Mr.subVectors(e.a,Co),Sr.subVectors(e.b,Co),wr.subVectors(e.c,Co),gs.subVectors(Sr,Mr),xs.subVectors(wr,Sr),zs.subVectors(Mr,wr);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-zs.z,zs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,zs.z,0,-zs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-zs.y,zs.x,0];return!Ah(t,Mr,Sr,wr,Wa)||(t=[1,0,0,0,1,0,0,0,1],!Ah(t,Mr,Sr,wr,Wa))?!1:(Xa.crossVectors(gs,xs),t=[Xa.x,Xa.y,Xa.z],Ah(t,Mr,Sr,wr,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new G,new G,new G,new G,new G,new G,new G,new G],pi=new G,Ha=new Ci,Mr=new G,Sr=new G,wr=new G,gs=new G,xs=new G,zs=new G,Co=new G,Wa=new G,Xa=new G,ks=new G;function Ah(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),c=e.dot(ks),l=t.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var b0=new Ci,Ro=new G,Ch=new G,Qi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):b0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);let t=Ro.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ro,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(Ch)),this.expandByPoint(Ro.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hi=new G,Rh=new G,qa=new G,_s=new G,Ih=new G,Ya=new G,Ph=new G,Zo=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rh.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(Rh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qa),a=_s.dot(this.direction),c=-_s.dot(qa),l=_s.lengthSq(),h=Math.abs(1-o*o),u,m,f,p;if(h>0)if(u=o*c-a,m=o*a-c,p=r*h,u>=0)if(m>=-p)if(m<=p){let x=1/h;u*=x,m*=x,f=u*(u+o*m+2*a)+m*(o*u+m+2*c)+l}else m=r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*c)+l;else m=-r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*c)+l;else m<=-p?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+m*(m+2*c)+l):m<=p?(u=0,m=Math.min(Math.max(-r,-c),r),f=m*(m+2*c)+l):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+m*(m+2*c)+l);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rh).addScaledVector(qa,m),f}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(n=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(n=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),h>=0?(r=(e.min.y-m.y)*h,o=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,o=(e.min.y-m.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-m.z)*u,c=(e.max.z-m.z)*u):(a=(e.max.z-m.z)*u,c=(e.min.z-m.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,s,r){Ih.subVectors(t,e),Ya.subVectors(n,e),Ph.crossVectors(Ih,Ya);let o=this.direction.dot(Ph),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,e);let c=a*this.direction.dot(Ya.crossVectors(_s,Ya));if(c<0)return null;let l=a*this.direction.dot(Ih.cross(_s));if(l<0||c+l>o)return null;let h=-a*_s.dot(Ph);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,m,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,m,f,p,x,g)}set(e,t,n,s,r,o,a,c,l,h,u,m,f,p,x,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=m,d[3]=f,d[7]=p,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let m=o*h,f=o*u,p=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=m-x*l,t[9]=-a*c,t[2]=x-m*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let m=c*h,f=c*u,p=l*h,x=l*u;t[0]=m+x*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*h,f=c*u,p=l*h,x=l*u;t[0]=m-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-m*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*h,f=o*u,p=a*h,x=a*u;t[0]=c*h,t[4]=p*l-f,t[8]=m*l+x,t[1]=c*u,t[5]=x*l+m,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,f=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=x-m*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+p,t[10]=m-x*u}else if(e.order==="XZY"){let m=o*c,f=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=m*u+x,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=x*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(M0,e,S0)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),vs.crossVectors(n,Zn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),vs.crossVectors(n,Zn)),vs.normalize(),Za.crossVectors(Zn,vs),s[0]=vs.x,s[4]=Za.x,s[8]=Zn.x,s[1]=vs.y,s[5]=Za.y,s[9]=Zn.y,s[2]=vs.z,s[6]=Za.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],m=n[9],f=n[13],p=n[2],x=n[6],g=n[10],d=n[14],A=n[3],T=n[7],b=n[11],M=n[15],L=s[0],N=s[4],y=s[8],S=s[12],R=s[1],k=s[5],X=s[9],z=s[13],W=s[2],Z=s[6],$=s[10],ce=s[14],ne=s[3],V=s[7],ae=s[11],pe=s[15];return r[0]=o*L+a*R+c*W+l*ne,r[4]=o*N+a*k+c*Z+l*V,r[8]=o*y+a*X+c*$+l*ae,r[12]=o*S+a*z+c*ce+l*pe,r[1]=h*L+u*R+m*W+f*ne,r[5]=h*N+u*k+m*Z+f*V,r[9]=h*y+u*X+m*$+f*ae,r[13]=h*S+u*z+m*ce+f*pe,r[2]=p*L+x*R+g*W+d*ne,r[6]=p*N+x*k+g*Z+d*V,r[10]=p*y+x*X+g*$+d*ae,r[14]=p*S+x*z+g*ce+d*pe,r[3]=A*L+T*R+b*W+M*ne,r[7]=A*N+T*k+b*Z+M*V,r[11]=A*y+T*X+b*$+M*ae,r[15]=A*S+T*z+b*ce+M*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],m=e[10],f=e[14],p=e[3],x=e[7],g=e[11],d=e[15];return p*(+r*c*u-s*l*u-r*a*m+n*l*m+s*a*f-n*c*f)+x*(+t*c*f-t*l*m+r*o*m-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+d*(-s*a*h-t*c*u+t*a*m+s*o*u-n*o*m+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],m=e[10],f=e[11],p=e[12],x=e[13],g=e[14],d=e[15],A=u*g*l-x*m*l+x*c*f-a*g*f-u*c*d+a*m*d,T=p*m*l-h*g*l-p*c*f+o*g*f+h*c*d-o*m*d,b=h*x*l-p*u*l+p*a*f-o*x*f-h*a*d+o*u*d,M=p*u*c-h*x*c-p*a*m+o*x*m+h*a*g-o*u*g,L=t*A+n*T+s*b+r*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return e[0]=A*N,e[1]=(x*m*r-u*g*r-x*s*f+n*g*f+u*s*d-n*m*d)*N,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*d+n*c*d)*N,e[3]=(u*c*r-a*m*r-u*s*l+n*m*l+a*s*f-n*c*f)*N,e[4]=T*N,e[5]=(h*g*r-p*m*r+p*s*f-t*g*f-h*s*d+t*m*d)*N,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*d-t*c*d)*N,e[7]=(o*m*r-h*c*r+h*s*l-t*m*l-o*s*f+t*c*f)*N,e[8]=b*N,e[9]=(p*u*r-h*x*r-p*n*f+t*x*f+h*n*d-t*u*d)*N,e[10]=(o*x*r-p*a*r+p*n*l-t*x*l-o*n*d+t*a*d)*N,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*N,e[12]=M*N,e[13]=(h*x*s-p*u*s+p*n*m-t*x*m-h*n*g+t*u*g)*N,e[14]=(p*a*s-o*x*s-p*n*c+t*x*c+o*n*g-t*a*g)*N,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*m+t*a*m)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,m=r*l,f=r*h,p=r*u,x=o*h,g=o*u,d=a*u,A=c*l,T=c*h,b=c*u,M=n.x,L=n.y,N=n.z;return s[0]=(1-(x+d))*M,s[1]=(f+b)*M,s[2]=(p-T)*M,s[3]=0,s[4]=(f-b)*L,s[5]=(1-(m+d))*L,s[6]=(g+A)*L,s[7]=0,s[8]=(p+T)*N,s[9]=(g-A)*N,s[10]=(1-(m+x))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mi.copy(this);let l=1/r,h=1/o,u=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,t.setFromRotationMatrix(mi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=_i,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),m=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===_i)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Xo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=_i,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),m=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===_i)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Xo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tr=new G,mi=new Dt,M0=new G(0,0,0),S0=new G(1,1,1),vs=new G,Za=new G,Zn=new G,_f=new Dt,vf=new Fn,An=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],m=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _f.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_f,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vf.setFromEuler(this),this.setFromQuaternion(vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},w0=0,yf=new G,Er=new Fn,Wi=new Dt,Ja=new G,Io=new G,T0=new G,E0=new Fn,bf=new G(1,0,0),Mf=new G(0,1,0),Sf=new G(0,0,1),wf={type:"added"},A0={type:"removed"},Ar={type:"childadded",child:null},Dh={type:"childremoved",child:null},jt=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new An,n=new Fn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new yt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(Mf,e)}rotateZ(e){return this.rotateOnAxis(Sf,e)}translateOnAxis(e,t){return yf.copy(e).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(Mf,e)}translateZ(e){return this.translateOnAxis(Sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Io,Ja,this.up):Wi.lookAt(Ja,Io,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Wi),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(A0),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,T0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,E0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),m=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};jt.DEFAULT_UP=new G(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new G,Xi=new G,Lh=new G,qi=new G,Cr=new G,Rr=new G,Tf=new G,Uh=new G,Nh=new G,Fh=new G,Bh=new Ht,Oh=new Ht,zh=new Ht,Yi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gi.subVectors(s,t),Xi.subVectors(n,t),Lh.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(Xi),c=gi.dot(Lh),l=Xi.dot(Xi),h=Xi.dot(Lh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,f=(l*c-a*h)*m,p=(o*h-a*c)*m;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(o,qi.y),c.addScaledVector(a,qi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Bh.setScalar(0),Oh.setScalar(0),zh.setScalar(0),Bh.fromBufferAttribute(e,t),Oh.fromBufferAttribute(e,n),zh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bh,r.x),o.addScaledVector(Oh,r.y),o.addScaledVector(zh,r.z),o}static isFrontFacing(e,t,n,s){return gi.subVectors(n,t),Xi.subVectors(e,t),gi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),gi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Cr.subVectors(s,n),Rr.subVectors(r,n),Uh.subVectors(e,n);let c=Cr.dot(Uh),l=Rr.dot(Uh);if(c<=0&&l<=0)return t.copy(n);Nh.subVectors(e,s);let h=Cr.dot(Nh),u=Rr.dot(Nh);if(h>=0&&u<=h)return t.copy(s);let m=c*u-h*l;if(m<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Cr,o);Fh.subVectors(e,r);let f=Cr.dot(Fh),p=Rr.dot(Fh);if(p>=0&&f<=p)return t.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Rr,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Tf.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Tf,a);let d=1/(g+x+m);return o=x*d,a=m*d,t.copy(n).addScaledVector(Cr,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},$a={h:0,s:0,l:0};function kh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Pt.workingColorSpace){if(e=vu(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=kh(o,r,e+1/3),this.g=kh(o,r,e),this.b=kh(o,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=Pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Pt.workingToColorSpace(Tn.copy(this),e),Math.round(Et(Tn.r*255,0,255))*65536+Math.round(Et(Tn.g*255,0,255))*256+Math.round(Et(Tn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=bn){Pt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL($a);let n=ko(ys.h,$a.h,t),s=ko(ys.s,$a.s,t),r=ko(ys.l,$a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Ze;Ze.NAMES=Pd;var C0=0,vi=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Ki,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==$i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ml&&(n.blendSrc=this.blendSrc),this.blendDst!==gl&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xt=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fn=new G,Ka=new ze,R0=0,nn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vl&&(e.usage=this.usage),e}};var $o=class extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ko=class extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},I0=0,ai=new Dt,Vh=new jt,Ir=new G,Jn=new Ci,Po=new Ci,yn=new G,Ft=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yu(e)?Ko:$o)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Jn.min,Po.min),Jn.expandByPoint(yn),yn.addVectors(Jn.max,Po.max),Jn.expandByPoint(yn)):(Jn.expandByPoint(Po.min),Jn.expandByPoint(Po.max))}Jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)yn.fromBufferAttribute(a,l),c&&(Ir.fromBufferAttribute(e,l),yn.add(Ir)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let y=0;y<n.count;y++)a[y]=new G,c[y]=new G;let l=new G,h=new G,u=new G,m=new ze,f=new ze,p=new ze,x=new G,g=new G;function d(y,S,R){l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,R),m.fromBufferAttribute(r,y),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,R),h.sub(l),u.sub(l),f.sub(m),p.sub(m);let k=1/(f.x*p.y-p.x*f.y);isFinite(k)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(k),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(k),a[y].add(x),a[S].add(x),a[R].add(x),c[y].add(g),c[S].add(g),c[R].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let y=0,S=A.length;y<S;++y){let R=A[y],k=R.start,X=R.count;for(let z=k,W=k+X;z<W;z+=3)d(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let T=new G,b=new G,M=new G,L=new G;function N(y){M.fromBufferAttribute(s,y),L.copy(M);let S=a[y];T.copy(S),T.sub(M.multiplyScalar(M.dot(S))).normalize(),b.crossVectors(L,S);let k=b.dot(c[y])<0?-1:1;o.setXYZW(y,T.x,T.y,T.z,k)}for(let y=0,S=A.length;y<S;++y){let R=A[y],k=R.start,X=R.count;for(let z=k,W=k+X;z<W;z+=3)N(e.getX(z+0)),N(e.getX(z+1)),N(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(e)for(let m=0,f=e.count;m<f;m+=3){let p=e.getX(m+0),x=e.getX(m+1),g=e.getX(m+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,f=t.count;m<f;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,m=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let d=0;d<h;d++)m[p++]=l[f++]}return new nn(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let m=l[h],f=e(m,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,m=l.length;u<m;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let m=0,f=u.length;m<f;m++)h.push(u[m].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ef=new Dt,Vs=new Zo,ja=new Qi,Af=new G,Qa=new G,el=new G,tl=new G,Gh=new G,nl=new G,Cf=new G,il=new G,lt=class extends jt{constructor(e=new Ft,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){nl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Gh.fromBufferAttribute(u,e),o?nl.addScaledVector(Gh,h):nl.addScaledVector(Gh.sub(t),h))}t.add(nl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(ja.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(ja,Af)===null||Vs.origin.distanceToSquared(Af)>(e.far-e.near)**2))&&(Ef.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(Ef),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=m.length;p<x;p++){let g=m[p],d=o[g.materialIndex],A=Math.max(g.start,f.start),T=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=A,M=T;b<M;b+=3){let L=a.getX(b),N=a.getX(b+1),y=a.getX(b+2);s=sl(this,d,e,n,l,h,u,L,N,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,d=x;g<d;g+=3){let A=a.getX(g),T=a.getX(g+1),b=a.getX(g+2);s=sl(this,o,e,n,l,h,u,A,T,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=m.length;p<x;p++){let g=m[p],d=o[g.materialIndex],A=Math.max(g.start,f.start),T=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=A,M=T;b<M;b+=3){let L=b,N=b+1,y=b+2;s=sl(this,d,e,n,l,h,u,L,N,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,d=x;g<d;g+=3){let A=g,T=g+1,b=g+2;s=sl(this,o,e,n,l,h,u,A,T,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function P0(i,e,t,n,s,r,o,a){let c;if(e.side===dn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===$i,a),c===null)return null;il.copy(a),il.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(il);return l<t.near||l>t.far?null:{distance:l,point:il.clone(),object:i}}function sl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Qa),i.getVertexPosition(c,el),i.getVertexPosition(l,tl);let h=P0(i,e,t,n,Qa,el,tl,Cf);if(h){let u=new G;Yi.getBarycoord(Cf,Qa,el,tl,u),s&&(h.uv=Yi.getInterpolatedAttribute(s,a,c,l,u,new ze)),r&&(h.uv1=Yi.getInterpolatedAttribute(r,a,c,l,u,new ze)),o&&(h.normal=Yi.getInterpolatedAttribute(o,a,c,l,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new G,materialIndex:0};Yi.getNormal(Qa,el,tl,m.normal),h.face=m,h.barycoord=u}return h}var Cn=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],m=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function p(x,g,d,A,T,b,M,L,N,y,S){let R=b/N,k=M/y,X=b/2,z=M/2,W=L/2,Z=N+1,$=y+1,ce=0,ne=0,V=new G;for(let ae=0;ae<$;ae++){let pe=ae*k-z;for(let be=0;be<Z;be++){let We=be*R-X;V[x]=We*A,V[g]=pe*T,V[d]=W,l.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[d]=L>0?1:-1,h.push(V.x,V.y,V.z),u.push(be/N),u.push(1-ae/y),ce+=1}}for(let ae=0;ae<y;ae++)for(let pe=0;pe<N;pe++){let be=m+pe+Z*ae,We=m+pe+Z*(ae+1),Ce=m+(pe+1)+Z*(ae+1),Je=m+(pe+1)+Z*ae;c.push(be,We,Je),c.push(We,Ce,Je),ne+=6}a.addGroup(f,ne,S),f+=ne,m+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=js(i[t]);for(let s in n)e[s]=n[s]}return e}function D0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var Dd={clone:js,merge:Rn},L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=D0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},jo=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bs=new G,Rf=new ze,If=new ze,Mn=class extends jo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,Rf,If),t.subVectors(If,Rf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Dr=1,Sl=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Pr,Dr,e,t);s.layers=this.layers,this.add(s);let r=new Mn(Pr,Dr,e,t);r.layers=this.layers,this.add(r);let o=new Mn(Pr,Dr,e,t);o.layers=this.layers,this.add(o);let a=new Mn(Pr,Dr,e,t);a.layers=this.layers,this.add(a);let c=new Mn(Pr,Dr,e,t);c.layers=this.layers,this.add(c);let l=new Mn(Pr,Dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,m,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qo=class extends Bn{constructor(e=[],t=$s,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wl=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:is});r.uniforms.tEquirect.value=t;let o=new lt(s,r),a=t.minFilter;return t.minFilter===Rs&&(t.minFilter=$n),new Sl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},En=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},N0={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),d=this._getHandJoint(l,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&m>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ea=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ta=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},na=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nn=new G,Wr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xr=class extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,Do=new G,Ur=new G,Nr=new G,Fr=new ze,Lo=new ze,Ld=new Dt,rl=new G,Uo=new G,ol=new G,Pf=new ze,Hh=new ze,Df=new ze,ia=class extends jt{constructor(e=new Xr){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new na(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Wr(n,3,0,!1)),Lr.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),Ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;al(rl.set(-.5,-.5,0),Nr,o,Ur,s,r),al(Uo.set(.5,-.5,0),Nr,o,Ur,s,r),al(ol.set(.5,.5,0),Nr,o,Ur,s,r),Pf.set(0,0),Hh.set(1,0),Df.set(1,1);let a=e.ray.intersectTriangle(rl,Uo,ol,!1,Do);if(a===null&&(al(Uo.set(-.5,.5,0),Nr,o,Ur,s,r),Hh.set(0,1),a=e.ray.intersectTriangle(rl,ol,Uo,!1,Do),a===null))return;let c=e.ray.origin.distanceTo(Do);c<e.near||c>e.far||t.push({distance:c,point:Do.clone(),uv:Yi.getInterpolation(Do,rl,Uo,ol,Pf,Hh,Df,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function al(i,e,t,n,s,r){Fr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Lo.x=r*Fr.x-s*Fr.y,Lo.y=s*Fr.x+r*Fr.y):Lo.copy(Fr),i.copy(e),i.x+=Lo.x,i.y+=Lo.y,i.applyMatrix4(Ld)}var qs=class extends Bn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Vn,h=Vn,u,m){super(null,o,a,c,l,h,s,r,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Br=new Dt,Lf=new Dt,ll=[],Uf=new Ci,F0=new Dt,No=new lt,Fo=new Qi,li=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,F0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Uf.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(Uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Fo.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),e.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),Lf.multiplyMatrices(n,Br),No.matrixWorld=Lf,No.raycast(e,ll);for(let o=0,a=ll.length;o<a;o++){let c=ll[o];c.instanceId=r,c.object=this,t.push(c)}ll.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,no,ti));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wh=new G,B0=new G,O0=new yt,Ai=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wh.subVectors(n,t).cross(B0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||O0.getNormalMatrix(e),s=this.coplanarPoint(Wh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new Qi,z0=new ze(.5,.5),cl=new G,Yr=class{constructor(e=new Ai,t=new Ai,n=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],m=r[6],f=r[7],p=r[8],x=r[9],g=r[10],d=r[11],A=r[12],T=r[13],b=r[14],M=r[15];if(s[0].setComponents(l-o,f-h,d-p,M-A).normalize(),s[1].setComponents(l+o,f+h,d+p,M+A).normalize(),s[2].setComponents(l+a,f+u,d+x,M+T).normalize(),s[3].setComponents(l-a,f-u,d-x,M-T).normalize(),n)s[4].setComponents(c,m,g,b).normalize(),s[5].setComponents(l-c,f-m,d-g,M-b).normalize();else if(s[4].setComponents(l-c,f-m,d-g,M-b).normalize(),t===_i)s[5].setComponents(l+c,f+m,d+g,M+b).normalize();else if(t===Xo)s[5].setComponents(c,m,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=z0.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(cl.x=s.normal.x>0?e.max.x:e.min.x,cl.y=s.normal.y>0?e.max.y:e.min.y,cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zr=class extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tl=new G,El=new G,Nf=new Dt,Bo=new Zo,hl=new Qi,Xh=new G,Ff=new G,Al=class extends jt{constructor(e=new Ft,t=new Zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Tl.fromBufferAttribute(t,s-1),El.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Tl.distanceTo(El);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;Nf.copy(s).invert(),Bo.copy(e.ray).applyMatrix4(Nf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let d=h.getX(x),A=h.getX(x+1),T=ul(this,e,Bo,c,d,A,x);T&&t.push(T)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),d=ul(this,e,Bo,c,x,g,p-1);d&&t.push(d)}}else{let f=Math.max(0,o.start),p=Math.min(m.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let d=ul(this,e,Bo,c,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=ul(this,e,Bo,c,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ul(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Tl.fromBufferAttribute(a,s),El.fromBufferAttribute(a,r),t.distanceSqToSegment(Tl,El,Xh,Ff)>n)return;Xh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xh);if(!(l<e.near||l>e.far))return{distance:l,point:Ff.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Bf=new G,Of=new G,sa=class extends Al{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bf.fromBufferAttribute(t,s),Of.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bf.distanceTo(Of);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var es=class extends Bn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ts=class extends Bn{constructor(e,t,n=Is,s,r,o,a=Vn,c=Vn,l,h=zr,u=1){if(h!==zr&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:u};super(m,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ra=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var oa=class i extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new G,h=new ze;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,m=3;u<=t;u++,m+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[m]/e+1)/2,h.y=(o[m+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kn=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],f=[],p=0,x=[],g=n/2,d=0;A(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(m,3)),this.setAttribute("uv",new ht(f,2));function A(){let b=new G,M=new G,L=0,N=(t-e)/n;for(let y=0;y<=r;y++){let S=[],R=y/r,k=R*(t-e)+e;for(let X=0;X<=s;X++){let z=X/s,W=z*c+a,Z=Math.sin(W),$=Math.cos(W);M.x=k*Z,M.y=-R*n+g,M.z=k*$,u.push(M.x,M.y,M.z),b.set(Z,N,$).normalize(),m.push(b.x,b.y,b.z),f.push(z,1-R),S.push(p++)}x.push(S)}for(let y=0;y<s;y++)for(let S=0;S<r;S++){let R=x[S][y],k=x[S+1][y],X=x[S+1][y+1],z=x[S][y+1];(e>0||S!==0)&&(h.push(R,k,z),L+=3),(t>0||S!==r-1)&&(h.push(k,X,z),L+=3)}l.addGroup(d,L,0),d+=L}function T(b){let M=p,L=new ze,N=new G,y=0,S=b===!0?e:t,R=b===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,g*R,0),m.push(0,R,0),f.push(.5,.5),p++;let k=p;for(let X=0;X<=s;X++){let W=X/s*c+a,Z=Math.cos(W),$=Math.sin(W);N.x=S*$,N.y=g*R,N.z=S*Z,u.push(N.x,N.y,N.z),m.push(0,R,0),L.x=Z*.5+.5,L.y=$*.5*R+.5,f.push(L.x,L.y),p++}for(let X=0;X<s;X++){let z=M+X,W=k+X;b===!0?h.push(W,W+1,z):h.push(W+1,W,z),y+=3}l.addGroup(d,y,b===!0?1:2),d+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},aa=class i extends Kn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jr=class i extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let T=new G,b=new G,M=new G;for(let L=0;L<t.length;L+=3)f(t[L+0],T),f(t[L+1],b),f(t[L+2],M),c(T,b,M,A)}function c(A,T,b,M){let L=M+1,N=[];for(let y=0;y<=L;y++){N[y]=[];let S=A.clone().lerp(b,y/L),R=T.clone().lerp(b,y/L),k=L-y;for(let X=0;X<=k;X++)X===0&&y===L?N[y][X]=S:N[y][X]=S.clone().lerp(R,X/k)}for(let y=0;y<L;y++)for(let S=0;S<2*(L-y)-1;S++){let R=Math.floor(S/2);S%2===0?(m(N[y][R+1]),m(N[y+1][R]),m(N[y][R])):(m(N[y][R+1]),m(N[y+1][R+1]),m(N[y+1][R]))}}function l(A){let T=new G;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(A),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function h(){let A=new G;for(let T=0;T<r.length;T+=3){A.x=r[T+0],A.y=r[T+1],A.z=r[T+2];let b=g(A)/2/Math.PI+.5,M=d(A)/Math.PI+.5;o.push(b,1-M)}p(),u()}function u(){for(let A=0;A<o.length;A+=6){let T=o[A+0],b=o[A+2],M=o[A+4],L=Math.max(T,b,M),N=Math.min(T,b,M);L>.9&&N<.1&&(T<.2&&(o[A+0]+=1),b<.2&&(o[A+2]+=1),M<.2&&(o[A+4]+=1))}}function m(A){r.push(A.x,A.y,A.z)}function f(A,T){let b=A*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function p(){let A=new G,T=new G,b=new G,M=new G,L=new ze,N=new ze,y=new ze;for(let S=0,R=0;S<r.length;S+=9,R+=6){A.set(r[S+0],r[S+1],r[S+2]),T.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),L.set(o[R+0],o[R+1]),N.set(o[R+2],o[R+3]),y.set(o[R+4],o[R+5]),M.copy(A).add(T).add(b).divideScalar(3);let k=g(M);x(L,R+0,A,k),x(N,R+2,T,k),x(y,R+4,b,k)}}function x(A,T,b,M){M<0&&A.x===1&&(o[T]=A.x-1),b.x===0&&b.z===0&&(o[T]=M/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function d(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ys=class i extends Jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],m=n[s+1]-h,f=(o-h)/m;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ze:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,c=new Dt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},la=class extends ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ze){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=c-this.aX,f=l-this.aY;c=m*h-f*u+this.aX,l=m*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cl=class extends la{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let m=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;m*=h,f*=h,s(o,a,m,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var fl=new G,qh=new Mu,Yh=new Mu,Zh=new Mu,$r=class extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(fl.subVectors(s[0],s[1]).add(s[0]),l=fl);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(m),f),g=Math.pow(m.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),qh.initNonuniformCatmullRom(l.x,u.x,m.x,h.x,p,x,g),Yh.initNonuniformCatmullRom(l.y,u.y,m.y,h.y,p,x,g),Zh.initNonuniformCatmullRom(l.z,u.z,m.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(l.x,u.x,m.x,h.x,this.tension),Yh.initCatmullRom(l.y,u.y,m.y,h.y,this.tension),Zh.initCatmullRom(l.z,u.z,m.z,h.z,this.tension));return n.set(qh.calc(c),Yh.calc(c),Zh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function k0(i,e){let t=1-i;return t*t*e}function V0(i,e){return 2*(1-i)*i*e}function G0(i,e){return i*i*e}function Vo(i,e,t,n){return k0(i,e)+V0(i,t)+G0(i,n)}function H0(i,e){let t=1-i;return t*t*t*e}function W0(i,e){let t=1-i;return 3*t*t*i*e}function X0(i,e){return 3*(1-i)*i*i*e}function q0(i,e){return i*i*i*e}function Go(i,e,t,n,s){return H0(i,e)+W0(i,t)+X0(i,n)+q0(i,s)}var Rl=class extends ci{constructor(e=new ze,t=new ze,n=new ze,s=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ze){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Go(e,s.x,r.x,o.x,a.x),Go(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Il=class extends ci{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Go(e,s.x,r.x,o.x,a.x),Go(e,s.y,r.y,o.y,a.y),Go(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends ci{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends ci{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends ci{constructor(e=new ze,t=new ze,n=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ze){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Vo(e,s.x,r.x,o.x),Vo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends ci{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Vo(e,s.x,r.x,o.x),Vo(e,s.y,r.y,o.y),Vo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(zf(a,c.x,l.x,h.x,u.x),zf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ze().fromArray(s))}return this}},Y0=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:$r,CubicBezierCurve:Rl,CubicBezierCurve3:Il,EllipseCurve:la,LineCurve:Pl,LineCurve3:Dl,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:ca,SplineCurve:Ul});var Ri=class i extends Jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ts=class i extends Jr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},sn=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,m=t/c,f=[],p=[],x=[],g=[];for(let d=0;d<h;d++){let A=d*m-o;for(let T=0;T<l;T++){let b=T*u-r;p.push(b,-A,0),x.push(0,0,1),g.push(T/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let A=0;A<a;A++){let T=A+l*d,b=A+l*(d+1),M=A+1+l*(d+1),L=A+1+l*d;f.push(T,b,L),f.push(b,M,L)}this.setIndex(f),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},jn=class i extends Ft{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,m=(t-e)/s,f=new G,p=new ze;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let d=r+g/n*o;f.x=u*Math.cos(d),f.y=u*Math.sin(d),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=m}for(let x=0;x<s;x++){let g=x*(n+1);for(let d=0;d<n;d++){let A=d+g,T=A,b=A+n+1,M=A+n+2,L=A+1;a.push(T,b,L),a.push(b,M,L)}}this.setIndex(a),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ns=class i extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new G,m=new G,f=[],p=[],x=[],g=[];for(let d=0;d<=n;d++){let A=[],T=d/n,b=0;d===0&&o===0?b=.5/t:d===n&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let L=M/t;u.x=-e*Math.cos(s+L*r)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(s+L*r)*Math.sin(o+T*a),p.push(u.x,u.y,u.z),m.copy(u).normalize(),x.push(m.x,m.y,m.z),g.push(L+b,1-T),A.push(l++)}h.push(A)}for(let d=0;d<n;d++)for(let A=0;A<t;A++){let T=h[d][A+1],b=h[d][A],M=h[d+1][A],L=h[d+1][A+1];(d!==0||o>0)&&f.push(T,b,L),(d!==n-1||c<Math.PI)&&f.push(b,M,L)}this.setIndex(f),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ii=class i extends Ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new G,u=new G,m=new G;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),m.subVectors(u,h).normalize(),c.push(m.x,m.y,m.z),l.push(p/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,d=(s+1)*(f-1)+p,A=(s+1)*f+p;o.push(x,g,A),o.push(g,d,A)}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ha=class i extends Ft{constructor(e=new ca(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,c=new G,l=new ze,h=new G,u=[],m=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(m,3)),this.setAttribute("uv",new ht(f,2));function x(){for(let T=0;T<t;T++)g(T);g(r===!1?t:0),A(),d()}function g(T){h=e.getPointAt(T/t,h);let b=o.normals[T],M=o.binormals[T];for(let L=0;L<=s;L++){let N=L/s*Math.PI*2,y=Math.sin(N),S=-Math.cos(N);c.x=S*b.x+y*M.x,c.y=S*b.y+y*M.y,c.z=S*b.z+y*M.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let T=1;T<=t;T++)for(let b=1;b<=s;b++){let M=(s+1)*(T-1)+(b-1),L=(s+1)*T+(b-1),N=(s+1)*T+b,y=(s+1)*(T-1)+b;p.push(M,L,y),p.push(L,N,y)}}function A(){for(let T=0;T<=t;T++)for(let b=0;b<=s;b++)l.x=T/t,l.y=b/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Y0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Gn=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Qn=class extends vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nl=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Z0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends Zs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jh:r=e,a=2*t-n;break;case Qh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jh:o=e,c=2*n-t;break;case Qh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,d=-m*g+2*m*x-m*p,A=(1+m)*g+(-1.5-2*m)*x+(-.5+m)*p+1,T=(-1-f)*g+(1.5+f)*x+.5*p,b=f*g-f*x;for(let M=0;M!==a;++M)r[M]=d*o[h+M]+A*o[l+M]+T*o[c+M]+b*o[u+M];return r}},Ol=class extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let m=0;m!==a;++m)r[m]=o[l+m]*u+o[c+m]*h;return r}},zl=class extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dl(t,this.TimeBufferType),this.values=dl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dl(e.times,Array),values:dl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ho:t=this.InterpolantFactoryMethodDiscrete;break;case _l:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Z0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,m=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[m+p]||x!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,m=o*n;for(let f=0;f!==n;++f)t[m+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=_l;var Es=class extends ei{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ho;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};kl.prototype.ValueTypeName="color";var Vl=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="number";var Gl=class extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Fn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ua=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends ei{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Ho;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Hl.prototype.ValueTypeName="vector";var Wl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=l.length;u<m;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ud=new Wl,Xl=class{constructor(e){this.manager=e!==void 0?e:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fa=class extends Kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jh=new Dt,kf=new G,Vf=new G,ql=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kf.setFromMatrixPosition(e.matrixWorld),t.position.copy(kf),Vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vf),t.updateMatrixWorld(),Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gf=new Dt,Oo=new G,$h=new G,tu=class extends ql{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Oo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Oo),$h.copy(n.position),$h.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($h),n.updateMatrixWorld(),s.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Gf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf,n.coordinateSystem,n.reversedDepth)}},da=class extends Kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Cs=class extends jo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends ql{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new nu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yl=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Su="\\[\\]\\.:\\/",J0=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",$0="[^"+Su.replace("\\.","")+"]",K0=/((?:WC+[\/:])*)/.source.replace("WC",wu),j0=/(WCOD+)?/.source.replace("WCOD",$0),Q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),tm=new RegExp("^"+K0+j0+Q0+em+"$"),nm=["material","materials","bones","map"],iu=class{constructor(e,t,n){let s=n||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J0,"")}static parseTrackName(e){let t=tm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=iu;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _v=new Float32Array(1);function Tu(i,e,t,n){let s=im(n);switch(t){case pu:return i*e;case no:return i*e/s.components*s.byteLength;case lc:return i*e/s.components*s.byteLength;case gu:return i*e*2/s.components*s.byteLength;case cc:return i*e*2/s.components*s.byteLength;case mu:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case hc:return i*e*4/s.components*s.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _a:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:case pc:return Math.max(i,16)*Math.max(e,8)/4;case uc:case dc:return Math.max(i,8)*Math.max(e,8)/2;case mc:case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dc:case Lc:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bc:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function im(i){switch(i){case Hn:case hu:return{byteLength:1,components:1};case Qr:case uu:case Di:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case Is:case rc:case ti:return{byteLength:4,components:1};case fu:case du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lm(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let m=0;for(let f=1;f<u.length;f++){let p=u[m],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++m,u[m]=x)}u.length=m+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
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
#endif`,ag=`struct PhysicalMaterial {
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yg=`float getShadowMask() {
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c1=`uniform sampler2D t2D;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`#include <common>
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
}`,m1=`#if DEPTH_PACKING == 3200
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
}`,g1=`#define DISTANCE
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
}`,x1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`uniform float scale;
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
}`,b1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,w1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,C1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,I1=`#define PHONG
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
}`,P1=`#define PHONG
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
}`,D1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,U1=`#define TOON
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
}`,N1=`#define TOON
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
}`,F1=`uniform float size;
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
}`,B1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,z1=`uniform vec3 color;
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
}`,k1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:cm,alphahash_pars_fragment:hm,alphamap_fragment:um,alphamap_pars_fragment:fm,alphatest_fragment:dm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:xm,batching_vertex:_m,begin_vertex:vm,beginnormal_vertex:ym,bsdfs:bm,iridescence_fragment:Mm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Am,color_fragment:Cm,color_pars_fragment:Rm,color_pars_vertex:Im,color_vertex:Pm,common:Dm,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Nm,displacementmap_vertex:Fm,emissivemap_fragment:Bm,emissivemap_pars_fragment:Om,colorspace_fragment:zm,colorspace_pars_fragment:km,envmap_fragment:Vm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Hm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:tg,envmap_vertex:Xm,fog_vertex:qm,fog_pars_vertex:Ym,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Km,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Qm,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:og,lights_physical_pars_fragment:ag,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:xg,map_particle_pars_fragment:_g,metalnessmap_fragment:vg,metalnessmap_pars_fragment:yg,morphinstance_vertex:bg,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:wg,morphtarget_vertex:Tg,normal_fragment_begin:Eg,normal_fragment_maps:Ag,normal_pars_fragment:Cg,normal_pars_vertex:Rg,normal_vertex:Ig,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Ng,opaque_fragment:Fg,packing:Bg,premultiplied_alpha_fragment:Og,project_vertex:zg,dithering_fragment:kg,dithering_pars_fragment:Vg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:qg,shadowmask_pars_fragment:Yg,skinbase_vertex:Zg,skinning_pars_vertex:Jg,skinning_vertex:$g,skinnormal_vertex:Kg,specularmap_fragment:jg,specularmap_pars_fragment:Qg,tonemapping_fragment:e1,tonemapping_pars_fragment:t1,transmission_fragment:n1,transmission_pars_fragment:i1,uv_pars_fragment:s1,uv_pars_vertex:r1,uv_vertex:o1,worldpos_vertex:a1,background_vert:l1,background_frag:c1,backgroundCube_vert:h1,backgroundCube_frag:u1,cube_vert:f1,cube_frag:d1,depth_vert:p1,depth_frag:m1,distanceRGBA_vert:g1,distanceRGBA_frag:x1,equirect_vert:_1,equirect_frag:v1,linedashed_vert:y1,linedashed_frag:b1,meshbasic_vert:M1,meshbasic_frag:S1,meshlambert_vert:w1,meshlambert_frag:T1,meshmatcap_vert:E1,meshmatcap_frag:A1,meshnormal_vert:C1,meshnormal_frag:R1,meshphong_vert:I1,meshphong_frag:P1,meshphysical_vert:D1,meshphysical_frag:L1,meshtoon_vert:U1,meshtoon_frag:N1,points_vert:F1,points_frag:B1,shadow_vert:O1,shadow_frag:z1,sprite_vert:k1,sprite_frag:V1},ke={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Li={basic:{uniforms:Rn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Rn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Rn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Rn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Rn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Ze(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Rn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Rn([ke.points,ke.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Rn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Rn([ke.common,ke.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Rn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Rn([ke.sprite,ke.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Rn([ke.common,ke.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Rn([ke.lights,ke.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Li.physical={uniforms:Rn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var kc={r:0,b:0,g:0},Qs=new An,G1=new Dt;function H1(i,e,t,n,s,r,o){let a=new Ze(0),c=r===!0?0:1,l,h,u=null,m=0,f=null;function p(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?t:e).get(b)),b}function x(T){let b=!1,M=p(T);M===null?d(a,c):M&&M.isColor&&(d(M,1),b=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,b){let M=p(b);M&&(M.isCubeTexture||M.mapping===pa)?(h===void 0&&(h=new lt(new Cn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:js(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,N,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qs.copy(b.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(Qs)),h.material.toneMapped=Pt.getTransfer(M.colorSpace)!==Wt,(u!==M||m!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,m=M.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new lt(new sn(2,2),new ln({name:"BackgroundMaterial",uniforms:js(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(M.colorSpace)!==Wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||m!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,m=M.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function d(T,b){T.getRGB(kc,bu(i)),n.buffers.color.setClear(kc.r,kc.g,kc.b,b,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),c=b,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,d(a,c)},render:x,addToRenderList:g,dispose:A}}function W1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(R,k,X,z,W){let Z=!1,$=u(z,X,k);r!==$&&(r=$,l(r.object)),Z=f(R,z,X,W),Z&&p(R,z,X,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,b(R,k,X,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,k,X){let z=X.wireframe===!0,W=n[R.id];W===void 0&&(W={},n[R.id]=W);let Z=W[k.id];Z===void 0&&(Z={},W[k.id]=Z);let $=Z[z];return $===void 0&&($=m(c()),Z[z]=$),$}function m(R){let k=[],X=[],z=[];for(let W=0;W<t;W++)k[W]=0,X[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:z,object:R,attributes:{},index:null}}function f(R,k,X,z){let W=r.attributes,Z=k.attributes,$=0,ce=X.getAttributes();for(let ne in ce)if(ce[ne].location>=0){let ae=W[ne],pe=Z[ne];if(pe===void 0&&(ne==="instanceMatrix"&&R.instanceMatrix&&(pe=R.instanceMatrix),ne==="instanceColor"&&R.instanceColor&&(pe=R.instanceColor)),ae===void 0||ae.attribute!==pe||pe&&ae.data!==pe.data)return!0;$++}return r.attributesNum!==$||r.index!==z}function p(R,k,X,z){let W={},Z=k.attributes,$=0,ce=X.getAttributes();for(let ne in ce)if(ce[ne].location>=0){let ae=Z[ne];ae===void 0&&(ne==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),ne==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor));let pe={};pe.attribute=ae,ae&&ae.data&&(pe.data=ae.data),W[ne]=pe,$++}r.attributes=W,r.attributesNum=$,r.index=z}function x(){let R=r.newAttributes;for(let k=0,X=R.length;k<X;k++)R[k]=0}function g(R){d(R,0)}function d(R,k){let X=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;X[R]=1,z[R]===0&&(i.enableVertexAttribArray(R),z[R]=1),W[R]!==k&&(i.vertexAttribDivisor(R,k),W[R]=k)}function A(){let R=r.newAttributes,k=r.enabledAttributes;for(let X=0,z=k.length;X<z;X++)k[X]!==R[X]&&(i.disableVertexAttribArray(X),k[X]=0)}function T(R,k,X,z,W,Z,$){$===!0?i.vertexAttribIPointer(R,k,X,W,Z):i.vertexAttribPointer(R,k,X,z,W,Z)}function b(R,k,X,z){x();let W=z.attributes,Z=X.getAttributes(),$=k.defaultAttributeValues;for(let ce in Z){let ne=Z[ce];if(ne.location>=0){let V=W[ce];if(V===void 0&&(ce==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),ce==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){let ae=V.normalized,pe=V.itemSize,be=e.get(V);if(be===void 0)continue;let We=be.buffer,Ce=be.type,Je=be.bytesPerElement,ue=Ce===i.INT||Ce===i.UNSIGNED_INT||V.gpuType===rc;if(V.isInterleavedBufferAttribute){let H=V.data,ee=H.stride,se=V.offset;if(H.isInstancedInterleavedBuffer){for(let w=0;w<ne.locationSize;w++)d(ne.location+w,H.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let w=0;w<ne.locationSize;w++)g(ne.location+w);i.bindBuffer(i.ARRAY_BUFFER,We);for(let w=0;w<ne.locationSize;w++)T(ne.location+w,pe/ne.locationSize,Ce,ae,ee*Je,(se+pe/ne.locationSize*w)*Je,ue)}else{if(V.isInstancedBufferAttribute){for(let H=0;H<ne.locationSize;H++)d(ne.location+H,V.meshPerAttribute);R.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let H=0;H<ne.locationSize;H++)g(ne.location+H);i.bindBuffer(i.ARRAY_BUFFER,We);for(let H=0;H<ne.locationSize;H++)T(ne.location+H,pe/ne.locationSize,Ce,ae,pe*Je,pe/ne.locationSize*H*Je,ue)}}else if($!==void 0){let ae=$[ce];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(ne.location,ae);break;case 3:i.vertexAttrib3fv(ne.location,ae);break;case 4:i.vertexAttrib4fv(ne.location,ae);break;default:i.vertexAttrib1fv(ne.location,ae)}}}}A()}function M(){y();for(let R in n){let k=n[R];for(let X in k){let z=k[X];for(let W in z)h(z[W].object),delete z[W];delete k[X]}delete n[R]}}function L(R){if(n[R.id]===void 0)return;let k=n[R.id];for(let X in k){let z=k[X];for(let W in z)h(z[W].object),delete z[W];delete k[X]}delete n[R.id]}function N(R){for(let k in n){let X=n[k];if(X[R.id]===void 0)continue;let z=X[R.id];for(let W in z)h(z[W].object),delete z[W];delete X[R.id]}}function y(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:L,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:g,disableUnusedAttributes:A}}function X1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function c(l,h,u,m){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],m[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,m,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*m[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function q1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Wn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let y=N===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Hn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==ti&&!y)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:A,maxVaryings:T,maxFragmentUniforms:b,vertexTextures:M,maxSamples:L}}function Y1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ai,a=new yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let f=u.length!==0||m||n!==0||s;return s=m,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){t=h(u,m,0)},this.setState=function(u,m,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let A=r?0:n,T=A*4,b=d.clippingState||null;c.value=b,b=h(p,m,T,f);for(let M=0;M!==T;++M)b[M]=t[M];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,m,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let d=f+x*4,A=m.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<d)&&(g=new Float32Array(d));for(let T=0,b=f;T!==x;++T,b+=4)o.copy(u[T]).applyMatrix4(A,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Z1(i){let e=new WeakMap;function t(o,a){return a===jr?o.mapping=$s:a===ic&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===jr||a===ic)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new wl(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var so=4,Nd=[.125,.215,.35,.446,.526,.582],nr=20,Eu=new Cs,Fd=new Ze,Au=null,Cu=0,Ru=0,Iu=!1,tr=(1+Math.sqrt(5))/2,io=1/tr,Bd=[new G(-tr,io,0),new G(tr,io,0),new G(-io,0,tr),new G(io,0,tr),new G(0,tr,-io),new G(0,tr,io),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],J1=new G,Hc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=J1}=r;Au=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Au,Cu,Ru),this._renderer.xr.enabled=Iu,e.scissorTest=!1,Vc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Au=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Ru=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Di,format:Wn,colorSpace:Xs,depthBuffer:!1},s=Od(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Od(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$1(r)),this._blurMaterial=K1(r,e,t)}return s}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Eu)}_sceneToCubeUV(e,t,n,s,r){let c=new Mn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,f=u.toneMapping;u.getClearColor(Fd),u.toneMapping=ss,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Xt({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new lt(new Cn,x),d=!1,A=e.background;A?A.isColor&&(x.color.copy(A),e.background=null,d=!0):(x.color.copy(Fd),d=!0);for(let T=0;T<6;T++){let b=T%3;b===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):b===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let M=this._cubeSize;Vc(s,b*M,T>2?M:0,M,M),u.setRenderTarget(s),d&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=m,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===$s||e.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Vc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Eu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bd[(s-r-1)%Bd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new lt(this._lodPlanes[s],l),m=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*nr-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):nr;g>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let d=[],A=0;for(let N=0;N<nr;++N){let y=N/x,S=Math.exp(-y*y/2);d.push(S),N===0?A+=S:N<g&&(A+=2*S)}for(let N=0;N<d.length;N++)d[N]=d[N]/A;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=d,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:T}=this;m.dTheta.value=p,m.mipInt.value=T-n;let b=this._sizeLods[s],M=3*b*(s>T-so?s-T+so:0),L=4*(this._cubeSize-b);Vc(t,M,L,3*b,2*b),c.setRenderTarget(t),c.render(u,Eu)}};function $1(i){let e=[],t=[],n=[],s=i,r=i-so+1+Nd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-so?c=Nd[o-i+so-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,m=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,d=1,A=new Float32Array(x*p*f),T=new Float32Array(g*p*f),b=new Float32Array(d*p*f);for(let L=0;L<f;L++){let N=L%3*2/3-1,y=L>2?0:-1,S=[N,y,0,N+2/3,y,0,N+2/3,y+1,0,N,y,0,N+2/3,y+1,0,N,y+1,0];A.set(S,x*p*L),T.set(m,g*p*L);let R=[L,L,L,L,L,L];b.set(R,d*p*L)}let M=new Ft;M.setAttribute("position",new nn(A,x)),M.setAttribute("uv",new nn(T,g)),M.setAttribute("faceIndex",new nn(b,d)),e.push(M),s>so&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Od(i,e,t){let n=new On(i,e,t);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function K1(i,e,t){let n=new Float32Array(nr),s=new G(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ku(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function zd(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ku(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function kd(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function ku(){return`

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
	`}function j1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===jr||c===ic,h=c===$s||c===Ks;if(l||h){let u=e.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Hc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Hc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Q1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ex(i,e,t,n){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id];let f=r.get(m);f&&(e.remove(f),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function c(u){let m=u.attributes;for(let f in m)e.update(m[f],i.ARRAY_BUFFER)}function l(u){let m=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let A=f.array;x=f.version;for(let T=0,b=A.length;T<b;T+=3){let M=A[T+0],L=A[T+1],N=A[T+2];m.push(M,L,L,N,N,M)}}else if(p!==void 0){let A=p.array;x=p.version;for(let T=0,b=A.length/3-1;T<b;T+=3){let M=T+0,L=T+1,N=T+2;m.push(M,L,L,N,N,M)}}else return;let g=new(yu(m)?Ko:$o)(m,1);g.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,g)}function h(u){let m=r.get(u);if(m){let f=u.index;f!==null&&m.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function tx(i,e,t){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,f){i.drawElements(n,f,r,m*o),t.update(f,n,1)}function l(m,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,m*o,p),t.update(f,n,p))}function h(m,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,p);let g=0;for(let d=0;d<p;d++)g+=f[d];t.update(g,n,1)}function u(m,f,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<m.length;d++)l(m[d]/o,f[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,m,0,x,0,p);let d=0;for(let A=0;A<p;A++)d+=f[A]*x[A];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function nx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ix(i,e,t){let n=new WeakMap,s=new Ht;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=n.get(a);if(m===void 0||m.count!==u){let S=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let b=a.attributes.position.count*T,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let L=new Float32Array(b*M*4*u),N=new Yo(L,b,M,u);N.type=ti,N.needsUpdate=!0;let y=T*4;for(let R=0;R<u;R++){let k=g[R],X=d[R],z=A[R],W=b*M*4*R;for(let Z=0;Z<k.count;Z++){let $=Z*y;f===!0&&(s.fromBufferAttribute(k,Z),L[W+$+0]=s.x,L[W+$+1]=s.y,L[W+$+2]=s.z,L[W+$+3]=0),p===!0&&(s.fromBufferAttribute(X,Z),L[W+$+4]=s.x,L[W+$+5]=s.y,L[W+$+6]=s.z,L[W+$+7]=0),x===!0&&(s.fromBufferAttribute(z,Z),L[W+$+8]=s.x,L[W+$+9]=s.y,L[W+$+10]=s.z,L[W+$+11]=z.itemSize===4?s.w:1)}}m={count:u,texture:N,size:new ze(b,M)},n.set(a,m),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function sx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var rp=new Bn,Vd=new Ts(1,1),op=new Yo,ap=new Ml,lp=new Qo,Gd=[],Hd=[],Wd=new Float32Array(16),Xd=new Float32Array(9),qd=new Float32Array(4);function oo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gd[s];if(r===void 0&&(r=new Float32Array(s),Gd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xc(i,e){let t=Hd[e];t===void 0&&(t=new Int32Array(e),Hd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;qd.set(n),i.uniformMatrix2fv(this.addr,!1,qd),mn(t,n)}}function hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Xd.set(n),i.uniformMatrix3fv(this.addr,!1,Xd),mn(t,n)}}function ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Wd.set(n),i.uniformMatrix4fv(this.addr,!1,Wd),mn(t,n)}}function fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vd.compareFunction=xu,r=Vd):r=rp,t.setTexture2D(e||r,s)}function bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ap,s)}function Mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||lp,s)}function Sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||op,s)}function wx(i){switch(i){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}function Tx(i,e){i.uniform1fv(this.addr,e)}function Ex(i,e){let t=oo(e,this.size,2);i.uniform2fv(this.addr,t)}function Ax(i,e){let t=oo(e,this.size,3);i.uniform3fv(this.addr,t)}function Cx(i,e){let t=oo(e,this.size,4);i.uniform4fv(this.addr,t)}function Rx(i,e){let t=oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ix(i,e){let t=oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Px(i,e){let t=oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dx(i,e){i.uniform1iv(this.addr,e)}function Lx(i,e){i.uniform2iv(this.addr,e)}function Ux(i,e){i.uniform3iv(this.addr,e)}function Nx(i,e){i.uniform4iv(this.addr,e)}function Fx(i,e){i.uniform1uiv(this.addr,e)}function Bx(i,e){i.uniform2uiv(this.addr,e)}function Ox(i,e){i.uniform3uiv(this.addr,e)}function zx(i,e){i.uniform4uiv(this.addr,e)}function kx(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||rp,r[o])}function Vx(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ap,r[o])}function Gx(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||lp,r[o])}function Hx(i,e,t){let n=this.cache,s=e.length,r=Xc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||op,r[o])}function Wx(i){switch(i){case 5126:return Tx;case 35664:return Ex;case 35665:return Ax;case 35666:return Cx;case 35674:return Rx;case 35675:return Ix;case 35676:return Px;case 5124:case 35670:return Dx;case 35667:case 35671:return Lx;case 35668:case 35672:return Ux;case 35669:case 35673:return Nx;case 5125:return Fx;case 36294:return Bx;case 36295:return Ox;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Hx}}var Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wx(t.type)}},Lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wx(t.type)}},Uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function Yd(i,e){i.seq.push(e),i.map[e.id]=e}function Xx(i,e,t){let n=i.name,s=n.length;for(Pu.lastIndex=0;;){let r=Pu.exec(n),o=Pu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yd(t,l===void 0?new Du(a,i,e):new Lu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Uu(a),Yd(t,u)),t=u}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Xx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Zd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qx=37297,Yx=0;function Zx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Jd=new yt;function Jx(i){Pt._getMatrix(Jd,Pt.workingColorSpace,i);let e=`mat3( ${Jd.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case Wo:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $d(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Zx(i.getShaderSource(e),a)}else return r}function $x(i,e){let t=Jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Kx(i,e){let t;switch(e){case ud:t="Linear";break;case fd:t="Reinhard";break;case dd:t="Cineon";break;case pd:t="ACESFilmic";break;case gd:t="AgX";break;case xd:t="Neutral";break;case md:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gc=new G;function jx(){Pt.getLuminanceCoefficients(Gc);let i=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function e_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ba(i){return i!==""}function Kd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(i){return i.replace(n_,s_)}var i_=new Map;function s_(i,e){let t=wt[e];if(t===void 0){let n=i_.get(e);if(n!==void 0)t=wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nu(t)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(i){return i.replace(r_,o_)}function o_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ep(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function a_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ru?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function l_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case Ks:e="ENVMAP_TYPE_CUBE";break;case pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function c_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ks&&(e="ENVMAP_MODE_REFRACTION"),e}function h_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nc:e="ENVMAP_BLENDING_MULTIPLY";break;case cd:e="ENVMAP_BLENDING_MIX";break;case hd:e="ENVMAP_BLENDING_ADD";break}return e}function u_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function f_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=a_(t),l=l_(t),h=c_(t),u=h_(t),m=u_(t),f=Qx(t),p=e_(r),x=s.createProgram(),g,d,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ba).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ba).join(`
`),d.length>0&&(d+=`
`)):(g=[ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),d=[ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?wt.tonemapping_pars_fragment:"",t.toneMapping!==ss?Kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,$x("linearToOutputTexel",t.outputColorSpace),jx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ba).join(`
`)),o=Nu(o),o=Kd(o,t),o=jd(o,t),a=Nu(a),a=Kd(a,t),a=jd(a,t),o=Qd(o),a=Qd(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=A+g+o,b=A+d+a,M=Zd(s,s.VERTEX_SHADER,T),L=Zd(s,s.FRAGMENT_SHADER,b);s.attachShader(x,M),s.attachShader(x,L),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function N(k){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(L)||"",Z=X.trim(),$=z.trim(),ce=W.trim(),ne=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,L);else{let ae=$d(s,M,"vertex"),pe=$d(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+Z+`
`+ae+`
`+pe)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):($===""||ce==="")&&(V=!1);V&&(k.diagnostics={runnable:ne,programLog:Z,vertexShader:{log:$,prefix:g},fragmentShader:{log:ce,prefix:d}})}s.deleteShader(M),s.deleteShader(L),y=new ro(s,x),S=t_(s,x)}let y;this.getUniforms=function(){return y===void 0&&N(this),y};let S;this.getAttributes=function(){return S===void 0&&N(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,qx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=L,this}var d_=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bu(e),t.set(e,n)),n}},Bu=class{constructor(e){this.id=d_++,this.code=e,this.usedTimes=0}};function p_(i,e,t,n,s,r,o){let a=new Jo,c=new Fu,l=new Set,h=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,R,k,X,z){let W=X.fog,Z=z.geometry,$=S.isMeshStandardMaterial?X.environment:null,ce=(S.isMeshStandardMaterial?t:e).get(S.envMap||$),ne=ce&&ce.mapping===pa?ce.image.height:null,V=p[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ae=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pe=ae!==void 0?ae.length:0,be=0;Z.morphAttributes.position!==void 0&&(be=1),Z.morphAttributes.normal!==void 0&&(be=2),Z.morphAttributes.color!==void 0&&(be=3);let We,Ce,Je,ue;if(V){let Lt=Li[V];We=Lt.vertexShader,Ce=Lt.fragmentShader}else We=S.vertexShader,Ce=S.fragmentShader,c.update(S),Je=c.getVertexShaderID(S),ue=c.getFragmentShaderID(S);let H=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),se=z.isInstancedMesh===!0,w=z.isBatchedMesh===!0,q=!!S.map,Y=!!S.matcap,D=!!ce,me=!!S.aoMap,Re=!!S.lightMap,Se=!!S.bumpMap,xe=!!S.normalMap,nt=!!S.displacementMap,De=!!S.emissiveMap,rt=!!S.metalnessMap,It=!!S.roughnessMap,St=S.anisotropy>0,O=S.clearcoat>0,C=S.dispersion>0,K=S.iridescence>0,oe=S.sheen>0,_e=S.transmission>0,fe=St&&!!S.anisotropyMap,je=O&&!!S.clearcoatMap,Ie=O&&!!S.clearcoatNormalMap,$e=O&&!!S.clearcoatRoughnessMap,Qe=K&&!!S.iridescenceMap,we=K&&!!S.iridescenceThicknessMap,Ne=oe&&!!S.sheenColorMap,ct=oe&&!!S.sheenRoughnessMap,Ke=!!S.specularMap,Oe=!!S.specularColorMap,pt=!!S.specularIntensityMap,J=_e&&!!S.transmissionMap,Ee=_e&&!!S.thicknessMap,Le=!!S.gradientMap,Ve=!!S.alphaMap,Me=S.alphaTest>0,ve=!!S.alphaHash,Xe=!!S.extensions,mt=ss;S.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Yt={shaderID:V,shaderType:S.type,shaderName:S.name,vertexShader:We,fragmentShader:Ce,defines:S.defines,customVertexShaderID:Je,customFragmentShaderID:ue,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:w,batchingColor:w&&z._colorsTexture!==null,instancing:se,instancingColor:se&&z.instanceColor!==null,instancingMorph:se&&z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Xs,alphaToCoverage:!!S.alphaToCoverage,map:q,matcap:Y,envMap:D,envMapMode:D&&ce.mapping,envMapCubeUVHeight:ne,aoMap:me,lightMap:Re,bumpMap:Se,normalMap:xe,displacementMap:m&&nt,emissiveMap:De,normalMapObjectSpace:xe&&S.normalMapType===bd,normalMapTangentSpace:xe&&S.normalMapType===zc,metalnessMap:rt,roughnessMap:It,anisotropy:St,anisotropyMap:fe,clearcoat:O,clearcoatMap:je,clearcoatNormalMap:Ie,clearcoatRoughnessMap:$e,dispersion:C,iridescence:K,iridescenceMap:Qe,iridescenceThicknessMap:we,sheen:oe,sheenColorMap:Ne,sheenRoughnessMap:ct,specularMap:Ke,specularColorMap:Oe,specularIntensityMap:pt,transmission:_e,transmissionMap:J,thicknessMap:Ee,gradientMap:Le,opaque:S.transparent===!1&&S.blending===Ki&&S.alphaToCoverage===!1,alphaMap:Ve,alphaTest:Me,alphaHash:ve,combine:S.combine,mapUv:q&&x(S.map.channel),aoMapUv:me&&x(S.aoMap.channel),lightMapUv:Re&&x(S.lightMap.channel),bumpMapUv:Se&&x(S.bumpMap.channel),normalMapUv:xe&&x(S.normalMap.channel),displacementMapUv:nt&&x(S.displacementMap.channel),emissiveMapUv:De&&x(S.emissiveMap.channel),metalnessMapUv:rt&&x(S.metalnessMap.channel),roughnessMapUv:It&&x(S.roughnessMap.channel),anisotropyMapUv:fe&&x(S.anisotropyMap.channel),clearcoatMapUv:je&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Qe&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:we&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ct&&x(S.sheenRoughnessMap.channel),specularMapUv:Ke&&x(S.specularMap.channel),specularColorMapUv:Oe&&x(S.specularColorMap.channel),specularIntensityMapUv:pt&&x(S.specularIntensityMap.channel),transmissionMapUv:J&&x(S.transmissionMap.channel),thicknessMapUv:Ee&&x(S.thicknessMap.channel),alphaMapUv:Ve&&x(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(xe||St),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(q||Ve),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:be,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:q&&S.map.isVideoTexture===!0&&Pt.getTransfer(S.map.colorSpace)===Wt,decodeVideoTextureEmissive:De&&S.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(S.emissiveMap.colorSpace)===Wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Bt,flipSided:S.side===dn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||w)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function d(S){let R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(let k in S.defines)R.push(k),R.push(S.defines[k]);return S.isRawShaderMaterial===!1&&(A(R,S),T(R,S),R.push(i.outputColorSpace)),R.push(S.customProgramCacheKey),R.join()}function A(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapCubeUVHeight),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.morphAttributeCount),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbes),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function T(S,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),R.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){let R=p[S.type],k;if(R){let X=Li[R];k=Dd.clone(X.uniforms)}else k=S.uniforms;return k}function M(S,R){let k;for(let X=0,z=h.length;X<z;X++){let W=h[X];if(W.cacheKey===R){k=W,++k.usedTimes;break}}return k===void 0&&(k=new f_(i,R,S,r),h.push(k)),k}function L(S){if(--S.usedTimes===0){let R=h.indexOf(S);h[R]=h[h.length-1],h.pop(),S.destroy()}}function N(S){c.remove(S)}function y(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:b,acquireProgram:M,releaseProgram:L,releaseShaderCache:N,programs:h,dispose:y}}function m_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function tp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function np(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,m,f,p,x,g){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:m,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[e]=d):(d.id=u.id,d.object=u,d.geometry=m,d.material=f,d.groupOrder=p,d.renderOrder=u.renderOrder,d.z=x,d.group=g),e++,d}function a(u,m,f,p,x,g){let d=o(u,m,f,p,x,g);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):t.push(d)}function c(u,m,f,p,x,g){let d=o(u,m,f,p,x,g);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,m){t.length>1&&t.sort(u||g_),n.length>1&&n.sort(m||tp),s.length>1&&s.sort(m||tp)}function h(){for(let u=e,m=i.length;u<m;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function x_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new np,i.set(n,[o])):s>=r.length?(o=new np,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function __(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Ze};break;case"SpotLight":t={position:new G,direction:new G,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function v_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var y_=0;function b_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function M_(i){let e=new __,t=v_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new Dt,o=new Dt;function a(l){let h=0,u=0,m=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,x=0,g=0,d=0,A=0,T=0,b=0,M=0,L=0,N=0;l.sort(b_);for(let S=0,R=l.length;S<R;S++){let k=l[S],X=k.color,z=k.intensity,W=k.distance,Z=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=X.r*z,u+=X.g*z,m+=X.b*z;else if(k.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(k.sh.coefficients[$],z);N++}else if(k.isDirectionalLight){let $=e.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ce=k.shadow,ne=t.get(k);ne.shadowIntensity=ce.intensity,ne.shadowBias=ce.bias,ne.shadowNormalBias=ce.normalBias,ne.shadowRadius=ce.radius,ne.shadowMapSize=ce.mapSize,n.directionalShadow[f]=ne,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=k.shadow.matrix,A++}n.directional[f]=$,f++}else if(k.isSpotLight){let $=e.get(k);$.position.setFromMatrixPosition(k.matrixWorld),$.color.copy(X).multiplyScalar(z),$.distance=W,$.coneCos=Math.cos(k.angle),$.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),$.decay=k.decay,n.spot[x]=$;let ce=k.shadow;if(k.map&&(n.spotLightMap[M]=k.map,M++,ce.updateMatrices(k),k.castShadow&&L++),n.spotLightMatrix[x]=ce.matrix,k.castShadow){let ne=t.get(k);ne.shadowIntensity=ce.intensity,ne.shadowBias=ce.bias,ne.shadowNormalBias=ce.normalBias,ne.shadowRadius=ce.radius,ne.shadowMapSize=ce.mapSize,n.spotShadow[x]=ne,n.spotShadowMap[x]=Z,b++}x++}else if(k.isRectAreaLight){let $=e.get(k);$.color.copy(X).multiplyScalar(z),$.halfWidth.set(k.width*.5,0,0),$.halfHeight.set(0,k.height*.5,0),n.rectArea[g]=$,g++}else if(k.isPointLight){let $=e.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),$.distance=k.distance,$.decay=k.decay,k.castShadow){let ce=k.shadow,ne=t.get(k);ne.shadowIntensity=ce.intensity,ne.shadowBias=ce.bias,ne.shadowNormalBias=ce.normalBias,ne.shadowRadius=ce.radius,ne.shadowMapSize=ce.mapSize,ne.shadowCameraNear=ce.camera.near,ne.shadowCameraFar=ce.camera.far,n.pointShadow[p]=ne,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=k.shadow.matrix,T++}n.point[p]=$,p++}else if(k.isHemisphereLight){let $=e.get(k);$.skyColor.copy(k.color).multiplyScalar(z),$.groundColor.copy(k.groundColor).multiplyScalar(z),n.hemi[d]=$,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=m;let y=n.hash;(y.directionalLength!==f||y.pointLength!==p||y.spotLength!==x||y.rectAreaLength!==g||y.hemiLength!==d||y.numDirectionalShadows!==A||y.numPointShadows!==T||y.numSpotShadows!==b||y.numSpotMaps!==M||y.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=d,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=b+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=N,y.directionalLength=f,y.pointLength=p,y.spotLength=x,y.rectAreaLength=g,y.hemiLength=d,y.numDirectionalShadows=A,y.numPointShadows=T,y.numSpotShadows=b,y.numSpotMaps=M,y.numLightProbes=N,n.version=y_++)}function c(l,h){let u=0,m=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let d=0,A=l.length;d<A;d++){let T=l[d];if(T.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(T.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(T.isRectAreaLight){let b=n.rectArea[p];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(T.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),p++}else if(T.isPointLight){let b=n.point[m];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),m++}else if(T.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function ip(i){let e=new M_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function S_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ip(i),e.set(s,[a])):r>=o.length?(a=new ip(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var w_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T_=`uniform sampler2D shadow_pass;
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
}`;function E_(i,e,t){let n=new Yr,s=new ze,r=new ze,o=new Ht,a=new Nl({depthPacking:yd}),c=new Fl,l={},h=t.maxTextureSize,u={[$i]:dn,[dn]:$i,[Bt]:Bt},m=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:w_,fragmentShader:T_}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ft;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(p,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ru;let d=this.type;this.render=function(L,N,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;let S=i.getRenderTarget(),R=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),X=i.state;X.setBlending(is),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let z=d!==Pi&&this.type===Pi,W=d===Pi&&this.type!==Pi;for(let Z=0,$=L.length;Z<$;Z++){let ce=L[Z],ne=ce.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);let V=ne.getFrameExtents();if(s.multiply(V),r.copy(ne.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,ne.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,ne.mapSize.y=r.y)),ne.map===null||z===!0||W===!0){let pe=this.type!==Pi?{minFilter:Vn,magFilter:Vn}:{};ne.map!==null&&ne.map.dispose(),ne.map=new On(s.x,s.y,pe),ne.map.texture.name=ce.name+".shadowMap",ne.camera.updateProjectionMatrix()}i.setRenderTarget(ne.map),i.clear();let ae=ne.getViewportCount();for(let pe=0;pe<ae;pe++){let be=ne.getViewport(pe);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),X.viewport(o),ne.updateMatrices(ce,pe),n=ne.getFrustum(),b(N,y,ne.camera,ce,this.type)}ne.isPointLightShadow!==!0&&this.type===Pi&&A(ne,y),ne.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(S,R,k)};function A(L,N){let y=e.update(x);m.defines.VSM_SAMPLES!==L.blurSamples&&(m.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new On(s.x,s.y)),m.uniforms.shadow_pass.value=L.map.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(N,null,y,m,x,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(N,null,y,f,x,null)}function T(L,N,y,S){let R=null,k=y.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(k!==void 0)R=k;else if(R=y.isPointLight===!0?c:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let X=R.uuid,z=N.uuid,W=l[X];W===void 0&&(W={},l[X]=W);let Z=W[z];Z===void 0&&(Z=R.clone(),W[z]=Z,N.addEventListener("dispose",M)),R=Z}if(R.visible=N.visible,R.wireframe=N.wireframe,S===Pi?R.side=N.shadowSide!==null?N.shadowSide:N.side:R.side=N.shadowSide!==null?N.shadowSide:u[N.side],R.alphaMap=N.alphaMap,R.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,R.map=N.map,R.clipShadows=N.clipShadows,R.clippingPlanes=N.clippingPlanes,R.clipIntersection=N.clipIntersection,R.displacementMap=N.displacementMap,R.displacementScale=N.displacementScale,R.displacementBias=N.displacementBias,R.wireframeLinewidth=N.wireframeLinewidth,R.linewidth=N.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let X=i.properties.get(R);X.light=y}return R}function b(L,N,y,S,R){if(L.visible===!1)return;if(L.layers.test(N.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&R===Pi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,L.matrixWorld);let z=e.update(L),W=L.material;if(Array.isArray(W)){let Z=z.groups;for(let $=0,ce=Z.length;$<ce;$++){let ne=Z[$],V=W[ne.materialIndex];if(V&&V.visible){let ae=T(L,V,S,R);L.onBeforeShadow(i,L,N,y,z,ae,ne),i.renderBufferDirect(y,null,z,ae,L,ne),L.onAfterShadow(i,L,N,y,z,ae,ne)}}}else if(W.visible){let Z=T(L,W,S,R);L.onBeforeShadow(i,L,N,y,z,Z,null),i.renderBufferDirect(y,null,z,Z,L,null),L.onAfterShadow(i,L,N,y,z,Z,null)}}let X=L.children;for(let z=0,W=X.length;z<W;z++)b(X[z],N,y,S,R)}function M(L){L.target.removeEventListener("dispose",M);for(let y in l){let S=l[y],R=L.target.uuid;R in S&&(S[R].dispose(),delete S[R])}}}var A_={[Jl]:$l,[Kl]:ec,[jl]:tc,[Ws]:Ql,[$l]:Jl,[ec]:Kl,[tc]:jl,[Ql]:Ws};function C_(i,e){function t(){let J=!1,Ee=new Ht,Le=null,Ve=new Ht(0,0,0,0);return{setMask:function(Me){Le!==Me&&!J&&(i.colorMask(Me,Me,Me,Me),Le=Me)},setLocked:function(Me){J=Me},setClear:function(Me,ve,Xe,mt,Yt){Yt===!0&&(Me*=mt,ve*=mt,Xe*=mt),Ee.set(Me,ve,Xe,mt),Ve.equals(Ee)===!1&&(i.clearColor(Me,ve,Xe,mt),Ve.copy(Ee))},reset:function(){J=!1,Le=null,Ve.set(-1,0,0,0)}}}function n(){let J=!1,Ee=!1,Le=null,Ve=null,Me=null;return{setReversed:function(ve){if(Ee!==ve){let Xe=e.get("EXT_clip_control");ve?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Ee=ve;let mt=Me;Me=null,this.setClear(mt)}},getReversed:function(){return Ee},setTest:function(ve){ve?H(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(ve){Le!==ve&&!J&&(i.depthMask(ve),Le=ve)},setFunc:function(ve){if(Ee&&(ve=A_[ve]),Ve!==ve){switch(ve){case Jl:i.depthFunc(i.NEVER);break;case $l:i.depthFunc(i.ALWAYS);break;case Kl:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case jl:i.depthFunc(i.EQUAL);break;case Ql:i.depthFunc(i.GEQUAL);break;case ec:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ve=ve}},setLocked:function(ve){J=ve},setClear:function(ve){Me!==ve&&(Ee&&(ve=1-ve),i.clearDepth(ve),Me=ve)},reset:function(){J=!1,Le=null,Ve=null,Me=null,Ee=!1}}}function s(){let J=!1,Ee=null,Le=null,Ve=null,Me=null,ve=null,Xe=null,mt=null,Yt=null;return{setTest:function(Lt){J||(Lt?H(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(Lt){Ee!==Lt&&!J&&(i.stencilMask(Lt),Ee=Lt)},setFunc:function(Lt,si,ri){(Le!==Lt||Ve!==si||Me!==ri)&&(i.stencilFunc(Lt,si,ri),Le=Lt,Ve=si,Me=ri)},setOp:function(Lt,si,ri){(ve!==Lt||Xe!==si||mt!==ri)&&(i.stencilOp(Lt,si,ri),ve=Lt,Xe=si,mt=ri)},setLocked:function(Lt){J=Lt},setClear:function(Lt){Yt!==Lt&&(i.clearStencil(Lt),Yt=Lt)},reset:function(){J=!1,Ee=null,Le=null,Ve=null,Me=null,ve=null,Xe=null,mt=null,Yt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},m=new WeakMap,f=[],p=null,x=!1,g=null,d=null,A=null,T=null,b=null,M=null,L=null,N=new Ze(0,0,0),y=0,S=!1,R=null,k=null,X=null,z=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ce=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(ne)[1]),$=ce>=1):ne.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),$=ce>=2);let V=null,ae={},pe=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),We=new Ht().fromArray(pe),Ce=new Ht().fromArray(be);function Je(J,Ee,Le,Ve){let Me=new Uint8Array(4),ve=i.createTexture();i.bindTexture(J,ve),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<Le;Xe++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(Ee+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ve}let ue={};ue[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(Ws),Se(!1),xe(su),H(i.CULL_FACE),me(is);function H(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function ee(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function se(J,Ee){return u[J]!==Ee?(i.bindFramebuffer(J,Ee),u[J]=Ee,J===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ee),J===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function w(J,Ee){let Le=f,Ve=!1;if(J){Le=m.get(Ee),Le===void 0&&(Le=[],m.set(Ee,Le));let Me=J.textures;if(Le.length!==Me.length||Le[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Xe=Me.length;ve<Xe;ve++)Le[ve]=i.COLOR_ATTACHMENT0+ve;Le.length=Me.length,Ve=!0}}else Le[0]!==i.BACK&&(Le[0]=i.BACK,Ve=!0);Ve&&i.drawBuffers(Le)}function q(J){return p!==J?(i.useProgram(J),p=J,!0):!1}let Y={[Ss]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};Y[Zf]=i.MIN,Y[Jf]=i.MAX;let D={[$f]:i.ZERO,[Kf]:i.ONE,[jf]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[sd]:i.SRC_ALPHA_SATURATE,[nd]:i.DST_COLOR,[ed]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[id]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[rd]:i.CONSTANT_COLOR,[od]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[ld]:i.ONE_MINUS_CONSTANT_ALPHA};function me(J,Ee,Le,Ve,Me,ve,Xe,mt,Yt,Lt){if(J===is){x===!0&&(ee(i.BLEND),x=!1);return}if(x===!1&&(H(i.BLEND),x=!0),J!==Xf){if(J!==g||Lt!==S){if((d!==Ss||b!==Ss)&&(i.blendEquation(i.FUNC_ADD),d=Ss,b=Ss),Lt)switch(J){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}A=null,T=null,M=null,L=null,N.set(0,0,0),y=0,g=J,S=Lt}return}Me=Me||Ee,ve=ve||Le,Xe=Xe||Ve,(Ee!==d||Me!==b)&&(i.blendEquationSeparate(Y[Ee],Y[Me]),d=Ee,b=Me),(Le!==A||Ve!==T||ve!==M||Xe!==L)&&(i.blendFuncSeparate(D[Le],D[Ve],D[ve],D[Xe]),A=Le,T=Ve,M=ve,L=Xe),(mt.equals(N)===!1||Yt!==y)&&(i.blendColor(mt.r,mt.g,mt.b,Yt),N.copy(mt),y=Yt),g=J,S=!1}function Re(J,Ee){J.side===Bt?ee(i.CULL_FACE):H(i.CULL_FACE);let Le=J.side===dn;Ee&&(Le=!Le),Se(Le),J.blending===Ki&&J.transparent===!1?me(is):me(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let Ve=J.stencilWrite;a.setTest(Ve),Ve&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),De(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(J){R!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),R=J)}function xe(J){J!==Hf?(H(i.CULL_FACE),J!==k&&(J===su?i.cullFace(i.BACK):J===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),k=J}function nt(J){J!==X&&($&&i.lineWidth(J),X=J)}function De(J,Ee,Le){J?(H(i.POLYGON_OFFSET_FILL),(z!==Ee||W!==Le)&&(i.polygonOffset(Ee,Le),z=Ee,W=Le)):ee(i.POLYGON_OFFSET_FILL)}function rt(J){J?H(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function It(J){J===void 0&&(J=i.TEXTURE0+Z-1),V!==J&&(i.activeTexture(J),V=J)}function St(J,Ee,Le){Le===void 0&&(V===null?Le=i.TEXTURE0+Z-1:Le=V);let Ve=ae[Le];Ve===void 0&&(Ve={type:void 0,texture:void 0},ae[Le]=Ve),(Ve.type!==J||Ve.texture!==Ee)&&(V!==Le&&(i.activeTexture(Le),V=Le),i.bindTexture(J,Ee||ue[J]),Ve.type=J,Ve.texture=Ee)}function O(){let J=ae[V];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function oe(){try{i.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function _e(){try{i.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function fe(){try{i.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ie(){try{i.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function $e(){try{i.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Qe(){try{i.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function we(){try{i.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ne(J){We.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),We.copy(J))}function ct(J){Ce.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),Ce.copy(J))}function Ke(J,Ee){let Le=l.get(Ee);Le===void 0&&(Le=new WeakMap,l.set(Ee,Le));let Ve=Le.get(J);Ve===void 0&&(Ve=i.getUniformBlockIndex(Ee,J.name),Le.set(J,Ve))}function Oe(J,Ee){let Ve=l.get(Ee).get(J);c.get(Ee)!==Ve&&(i.uniformBlockBinding(Ee,Ve,J.__bindingPointIndex),c.set(Ee,Ve))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,ae={},u={},m=new WeakMap,f=[],p=null,x=!1,g=null,d=null,A=null,T=null,b=null,M=null,L=null,N=new Ze(0,0,0),y=0,S=!1,R=null,k=null,X=null,z=null,W=null,We.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:ee,bindFramebuffer:se,drawBuffers:w,useProgram:q,setBlending:me,setMaterial:Re,setFlipSided:Se,setCullFace:xe,setLineWidth:nt,setPolygonOffset:De,setScissorTest:rt,activeTexture:It,bindTexture:St,unbindTexture:O,compressedTexImage2D:C,compressedTexImage3D:K,texImage2D:Qe,texImage3D:we,updateUBOMapping:Ke,uniformBlockBinding:Oe,texStorage2D:Ie,texStorage3D:$e,texSubImage2D:oe,texSubImage3D:_e,compressedTexSubImage2D:fe,compressedTexSubImage3D:je,scissor:Ne,viewport:ct,reset:pt}}function R_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,u,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,C){return f?new OffscreenCanvas(O,C):qo("canvas")}function x(O,C,K){let oe=1,_e=St(O);if((_e.width>K||_e.height>K)&&(oe=K/Math.max(_e.width,_e.height)),oe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let fe=Math.floor(oe*_e.width),je=Math.floor(oe*_e.height);u===void 0&&(u=p(fe,je));let Ie=C?p(fe,je):u;return Ie.width=fe,Ie.height=je,Ie.getContext("2d").drawImage(O,0,0,fe,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+fe+"x"+je+")."),Ie}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),O;return O}function g(O){return O.generateMipmaps}function d(O){i.generateMipmap(O)}function A(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(O,C,K,oe,_e=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let fe=C;if(C===i.RED&&(K===i.FLOAT&&(fe=i.R32F),K===i.HALF_FLOAT&&(fe=i.R16F),K===i.UNSIGNED_BYTE&&(fe=i.R8)),C===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.R8UI),K===i.UNSIGNED_SHORT&&(fe=i.R16UI),K===i.UNSIGNED_INT&&(fe=i.R32UI),K===i.BYTE&&(fe=i.R8I),K===i.SHORT&&(fe=i.R16I),K===i.INT&&(fe=i.R32I)),C===i.RG&&(K===i.FLOAT&&(fe=i.RG32F),K===i.HALF_FLOAT&&(fe=i.RG16F),K===i.UNSIGNED_BYTE&&(fe=i.RG8)),C===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RG8UI),K===i.UNSIGNED_SHORT&&(fe=i.RG16UI),K===i.UNSIGNED_INT&&(fe=i.RG32UI),K===i.BYTE&&(fe=i.RG8I),K===i.SHORT&&(fe=i.RG16I),K===i.INT&&(fe=i.RG32I)),C===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),K===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),K===i.UNSIGNED_INT&&(fe=i.RGB32UI),K===i.BYTE&&(fe=i.RGB8I),K===i.SHORT&&(fe=i.RGB16I),K===i.INT&&(fe=i.RGB32I)),C===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),K===i.UNSIGNED_INT&&(fe=i.RGBA32UI),K===i.BYTE&&(fe=i.RGBA8I),K===i.SHORT&&(fe=i.RGBA16I),K===i.INT&&(fe=i.RGBA32I)),C===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(fe=i.R11F_G11F_B10F)),C===i.RGBA){let je=_e?Wo:Pt.getTransfer(oe);K===i.FLOAT&&(fe=i.RGBA32F),K===i.HALF_FLOAT&&(fe=i.RGBA16F),K===i.UNSIGNED_BYTE&&(fe=je===Wt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function b(O,C){let K;return O?C===null||C===Is||C===eo?K=i.DEPTH24_STENCIL8:C===ti?K=i.DEPTH32F_STENCIL8:C===Qr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Is||C===eo?K=i.DEPTH_COMPONENT24:C===ti?K=i.DEPTH_COMPONENT32F:C===Qr&&(K=i.DEPTH_COMPONENT16),K}function M(O,C){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==Vn&&O.minFilter!==$n?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function L(O){let C=O.target;C.removeEventListener("dispose",L),y(C),C.isVideoTexture&&h.delete(C)}function N(O){let C=O.target;C.removeEventListener("dispose",N),R(C)}function y(O){let C=n.get(O);if(C.__webglInit===void 0)return;let K=O.source,oe=m.get(K);if(oe){let _e=oe[C.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&S(O),Object.keys(oe).length===0&&m.delete(K)}n.remove(O)}function S(O){let C=n.get(O);i.deleteTexture(C.__webglTexture);let K=O.source,oe=m.get(K);delete oe[C.__cacheKey],o.memory.textures--}function R(O){let C=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(C.__webglFramebuffer[oe]))for(let _e=0;_e<C.__webglFramebuffer[oe].length;_e++)i.deleteFramebuffer(C.__webglFramebuffer[oe][_e]);else i.deleteFramebuffer(C.__webglFramebuffer[oe]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[oe])}else{if(Array.isArray(C.__webglFramebuffer))for(let oe=0;oe<C.__webglFramebuffer.length;oe++)i.deleteFramebuffer(C.__webglFramebuffer[oe]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let oe=0;oe<C.__webglColorRenderbuffer.length;oe++)C.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[oe]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let K=O.textures;for(let oe=0,_e=K.length;oe<_e;oe++){let fe=n.get(K[oe]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(K[oe])}n.remove(O)}let k=0;function X(){k=0}function z(){let O=k;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),k+=1,O}function W(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function Z(O,C){let K=n.get(O);if(O.isVideoTexture&&rt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&K.__version!==O.version){let oe=O.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(K,O,C);return}}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+C)}function $(O,C){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){ue(K,O,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+C)}function ce(O,C){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){ue(K,O,C);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+C)}function ne(O,C){let K=n.get(O);if(O.version>0&&K.__version!==O.version){H(K,O,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+C)}let V={[ws]:i.REPEAT,[Ms]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},ae={[Vn]:i.NEAREST,[_d]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[Rs]:i.LINEAR_MIPMAP_LINEAR},pe={[Md]:i.NEVER,[Cd]:i.ALWAYS,[Sd]:i.LESS,[xu]:i.LEQUAL,[wd]:i.EQUAL,[Ad]:i.GEQUAL,[Td]:i.GREATER,[Ed]:i.NOTEQUAL};function be(O,C){if(C.type===ti&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===$n||C.magFilter===sc||C.magFilter===ma||C.magFilter===Rs||C.minFilter===$n||C.minFilter===sc||C.minFilter===ma||C.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,V[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,V[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,V[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,ae[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,ae[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,pe[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Vn||C.minFilter!==ma&&C.minFilter!==Rs||C.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function We(O,C){let K=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",L));let oe=C.source,_e=m.get(oe);_e===void 0&&(_e={},m.set(oe,_e));let fe=W(C);if(fe!==O.__cacheKey){_e[fe]===void 0&&(_e[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),_e[fe].usedTimes++;let je=_e[O.__cacheKey];je!==void 0&&(_e[O.__cacheKey].usedTimes--,je.usedTimes===0&&S(C)),O.__cacheKey=fe,O.__webglTexture=_e[fe].texture}return K}function Ce(O,C,K){return Math.floor(Math.floor(O/K)/C)}function Je(O,C,K,oe){let fe=O.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,K,oe,C.data);else{fe.sort((we,Ne)=>we.start-Ne.start);let je=0;for(let we=1;we<fe.length;we++){let Ne=fe[je],ct=fe[we],Ke=Ne.start+Ne.count,Oe=Ce(ct.start,C.width,4),pt=Ce(Ne.start,C.width,4);ct.start<=Ke+1&&Oe===pt&&Ce(ct.start+ct.count-1,C.width,4)===Oe?Ne.count=Math.max(Ne.count,ct.start+ct.count-Ne.start):(++je,fe[je]=ct)}fe.length=je+1;let Ie=i.getParameter(i.UNPACK_ROW_LENGTH),$e=i.getParameter(i.UNPACK_SKIP_PIXELS),Qe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let we=0,Ne=fe.length;we<Ne;we++){let ct=fe[we],Ke=Math.floor(ct.start/4),Oe=Math.ceil(ct.count/4),pt=Ke%C.width,J=Math.floor(Ke/C.width),Ee=Oe,Le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,pt,J,Ee,Le,K,oe,C.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,Qe)}}function ue(O,C,K){let oe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(oe=i.TEXTURE_3D);let _e=We(O,C),fe=C.source;t.bindTexture(oe,O.__webglTexture,i.TEXTURE0+K);let je=n.get(fe);if(fe.version!==je.__version||_e===!0){t.activeTexture(i.TEXTURE0+K);let Ie=Pt.getPrimaries(Pt.workingColorSpace),$e=C.colorSpace===rs?null:Pt.getPrimaries(C.colorSpace),Qe=C.colorSpace===rs||Ie===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let we=x(C.image,!1,s.maxTextureSize);we=It(C,we);let Ne=r.convert(C.format,C.colorSpace),ct=r.convert(C.type),Ke=T(C.internalFormat,Ne,ct,C.colorSpace,C.isVideoTexture);be(oe,C);let Oe,pt=C.mipmaps,J=C.isVideoTexture!==!0,Ee=je.__version===void 0||_e===!0,Le=fe.dataReady,Ve=M(C,we);if(C.isDepthTexture)Ke=b(C.format===to,C.type),Ee&&(J?t.texStorage2D(i.TEXTURE_2D,1,Ke,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,Ke,we.width,we.height,0,Ne,ct,null));else if(C.isDataTexture)if(pt.length>0){J&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ve,Ke,pt[0].width,pt[0].height);for(let Me=0,ve=pt.length;Me<ve;Me++)Oe=pt[Me],J?Le&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Oe.width,Oe.height,Ne,ct,Oe.data):t.texImage2D(i.TEXTURE_2D,Me,Ke,Oe.width,Oe.height,0,Ne,ct,Oe.data);C.generateMipmaps=!1}else J?(Ee&&t.texStorage2D(i.TEXTURE_2D,Ve,Ke,we.width,we.height),Le&&Je(C,we,Ne,ct)):t.texImage2D(i.TEXTURE_2D,0,Ke,we.width,we.height,0,Ne,ct,we.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){J&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Ke,pt[0].width,pt[0].height,we.depth);for(let Me=0,ve=pt.length;Me<ve;Me++)if(Oe=pt[Me],C.format!==Wn)if(Ne!==null)if(J){if(Le)if(C.layerUpdates.size>0){let Xe=Tu(Oe.width,Oe.height,C.format,C.type);for(let mt of C.layerUpdates){let Yt=Oe.data.subarray(mt*Xe/Oe.data.BYTES_PER_ELEMENT,(mt+1)*Xe/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,mt,Oe.width,Oe.height,1,Ne,Yt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Oe.width,Oe.height,we.depth,Ne,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Ke,Oe.width,Oe.height,we.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Oe.width,Oe.height,we.depth,Ne,ct,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Ke,Oe.width,Oe.height,we.depth,0,Ne,ct,Oe.data)}else{J&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ve,Ke,pt[0].width,pt[0].height);for(let Me=0,ve=pt.length;Me<ve;Me++)Oe=pt[Me],C.format!==Wn?Ne!==null?J?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Oe.width,Oe.height,Ne,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Ke,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Le&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Oe.width,Oe.height,Ne,ct,Oe.data):t.texImage2D(i.TEXTURE_2D,Me,Ke,Oe.width,Oe.height,0,Ne,ct,Oe.data)}else if(C.isDataArrayTexture)if(J){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Ke,we.width,we.height,we.depth),Le)if(C.layerUpdates.size>0){let Me=Tu(we.width,we.height,C.format,C.type);for(let ve of C.layerUpdates){let Xe=we.data.subarray(ve*Me/we.data.BYTES_PER_ELEMENT,(ve+1)*Me/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,we.width,we.height,1,Ne,ct,Xe)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ne,ct,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ke,we.width,we.height,we.depth,0,Ne,ct,we.data);else if(C.isData3DTexture)J?(Ee&&t.texStorage3D(i.TEXTURE_3D,Ve,Ke,we.width,we.height,we.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ne,ct,we.data)):t.texImage3D(i.TEXTURE_3D,0,Ke,we.width,we.height,we.depth,0,Ne,ct,we.data);else if(C.isFramebufferTexture){if(Ee)if(J)t.texStorage2D(i.TEXTURE_2D,Ve,Ke,we.width,we.height);else{let Me=we.width,ve=we.height;for(let Xe=0;Xe<Ve;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,Ke,Me,ve,0,Ne,ct,null),Me>>=1,ve>>=1}}else if(pt.length>0){if(J&&Ee){let Me=St(pt[0]);t.texStorage2D(i.TEXTURE_2D,Ve,Ke,Me.width,Me.height)}for(let Me=0,ve=pt.length;Me<ve;Me++)Oe=pt[Me],J?Le&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ne,ct,Oe):t.texImage2D(i.TEXTURE_2D,Me,Ke,Ne,ct,Oe);C.generateMipmaps=!1}else if(J){if(Ee){let Me=St(we);t.texStorage2D(i.TEXTURE_2D,Ve,Ke,Me.width,Me.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,ct,we)}else t.texImage2D(i.TEXTURE_2D,0,Ke,Ne,ct,we);g(C)&&d(oe),je.__version=fe.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function H(O,C,K){if(C.image.length!==6)return;let oe=We(O,C),_e=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+K);let fe=n.get(_e);if(_e.version!==fe.__version||oe===!0){t.activeTexture(i.TEXTURE0+K);let je=Pt.getPrimaries(Pt.workingColorSpace),Ie=C.colorSpace===rs?null:Pt.getPrimaries(C.colorSpace),$e=C.colorSpace===rs||je===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let Qe=C.isCompressedTexture||C.image[0].isCompressedTexture,we=C.image[0]&&C.image[0].isDataTexture,Ne=[];for(let ve=0;ve<6;ve++)!Qe&&!we?Ne[ve]=x(C.image[ve],!0,s.maxCubemapSize):Ne[ve]=we?C.image[ve].image:C.image[ve],Ne[ve]=It(C,Ne[ve]);let ct=Ne[0],Ke=r.convert(C.format,C.colorSpace),Oe=r.convert(C.type),pt=T(C.internalFormat,Ke,Oe,C.colorSpace),J=C.isVideoTexture!==!0,Ee=fe.__version===void 0||oe===!0,Le=_e.dataReady,Ve=M(C,ct);be(i.TEXTURE_CUBE_MAP,C);let Me;if(Qe){J&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,pt,ct.width,ct.height);for(let ve=0;ve<6;ve++){Me=Ne[ve].mipmaps;for(let Xe=0;Xe<Me.length;Xe++){let mt=Me[Xe];C.format!==Wn?Ke!==null?J?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,0,0,mt.width,mt.height,Ke,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,pt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,0,0,mt.width,mt.height,Ke,Oe,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,pt,mt.width,mt.height,0,Ke,Oe,mt.data)}}}else{if(Me=C.mipmaps,J&&Ee){Me.length>0&&Ve++;let ve=St(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,pt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(we){J?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ne[ve].width,Ne[ve].height,Ke,Oe,Ne[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pt,Ne[ve].width,Ne[ve].height,0,Ke,Oe,Ne[ve].data);for(let Xe=0;Xe<Me.length;Xe++){let Yt=Me[Xe].image[ve].image;J?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,0,0,Yt.width,Yt.height,Ke,Oe,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,pt,Yt.width,Yt.height,0,Ke,Oe,Yt.data)}}else{J?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ke,Oe,Ne[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,pt,Ke,Oe,Ne[ve]);for(let Xe=0;Xe<Me.length;Xe++){let mt=Me[Xe];J?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,0,0,Ke,Oe,mt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,pt,Ke,Oe,mt.image[ve])}}}g(C)&&d(i.TEXTURE_CUBE_MAP),fe.__version=_e.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function ee(O,C,K,oe,_e,fe){let je=r.convert(K.format,K.colorSpace),Ie=r.convert(K.type),$e=T(K.internalFormat,je,Ie,K.colorSpace),Qe=n.get(C),we=n.get(K);if(we.__renderTarget=C,!Qe.__hasExternalTextures){let Ne=Math.max(1,C.width>>fe),ct=Math.max(1,C.height>>fe);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,fe,$e,Ne,ct,C.depth,0,je,Ie,null):t.texImage2D(_e,fe,$e,Ne,ct,0,je,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),De(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,_e,we.__webglTexture,0,nt(C)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,_e,we.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(O,C,K){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){let oe=C.depthTexture,_e=oe&&oe.isDepthTexture?oe.type:null,fe=b(C.stencilBuffer,_e),je=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=nt(C);De(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,fe,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,fe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,fe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,je,i.RENDERBUFFER,O)}else{let oe=C.textures;for(let _e=0;_e<oe.length;_e++){let fe=oe[_e],je=r.convert(fe.format,fe.colorSpace),Ie=r.convert(fe.type),$e=T(fe.internalFormat,je,Ie,fe.colorSpace),Qe=nt(C);K&&De(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,$e,C.width,C.height):De(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,$e,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,$e,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function w(O,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=n.get(C.depthTexture);oe.__renderTarget=C,(!oe.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),Z(C.depthTexture,0);let _e=oe.__webglTexture,fe=nt(C);if(C.depthTexture.format===zr)De(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_e,0);else if(C.depthTexture.format===to)De(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function q(O){let C=n.get(O),K=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let oe=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),oe){let _e=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,oe.removeEventListener("dispose",_e)};oe.addEventListener("dispose",_e),C.__depthDisposeCallback=_e}C.__boundDepthTexture=oe}if(O.depthTexture&&!C.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let oe=O.texture.mipmaps;oe&&oe.length>0?w(C.__webglFramebuffer[0],O):w(C.__webglFramebuffer,O)}else if(K){C.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[oe]),C.__webglDepthbuffer[oe]===void 0)C.__webglDepthbuffer[oe]=i.createRenderbuffer(),se(C.__webglDepthbuffer[oe],O,!1);else{let _e=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=C.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,fe)}}else{let oe=O.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),se(C.__webglDepthbuffer,O,!1);else{let _e=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,fe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(O,C,K){let oe=n.get(O);C!==void 0&&ee(oe.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&q(O)}function D(O){let C=O.texture,K=n.get(O),oe=n.get(C);O.addEventListener("dispose",N);let _e=O.textures,fe=O.isWebGLCubeRenderTarget===!0,je=_e.length>1;if(je||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=C.version,o.memory.textures++),fe){K.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer[Ie]=[];for(let $e=0;$e<C.mipmaps.length;$e++)K.__webglFramebuffer[Ie][$e]=i.createFramebuffer()}else K.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ie=0;Ie<C.mipmaps.length;Ie++)K.__webglFramebuffer[Ie]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(je)for(let Ie=0,$e=_e.length;Ie<$e;Ie++){let Qe=n.get(_e[Ie]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&De(O)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ie=0;Ie<_e.length;Ie++){let $e=_e[Ie];K.__webglColorRenderbuffer[Ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Ie]);let Qe=r.convert($e.format,$e.colorSpace),we=r.convert($e.type),Ne=T($e.internalFormat,Qe,we,$e.colorSpace,O.isXRRenderTarget===!0),ct=nt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Ne,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,K.__webglColorRenderbuffer[Ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),se(K.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),be(i.TEXTURE_CUBE_MAP,C);for(let Ie=0;Ie<6;Ie++)if(C.mipmaps&&C.mipmaps.length>0)for(let $e=0;$e<C.mipmaps.length;$e++)ee(K.__webglFramebuffer[Ie][$e],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,$e);else ee(K.__webglFramebuffer[Ie],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);g(C)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let Ie=0,$e=_e.length;Ie<$e;Ie++){let Qe=_e[Ie],we=n.get(Qe),Ne=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ne=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,we.__webglTexture),be(Ne,Qe),ee(K.__webglFramebuffer,O,Qe,i.COLOR_ATTACHMENT0+Ie,Ne,0),g(Qe)&&d(Ne)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ie=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,oe.__webglTexture),be(Ie,C),C.mipmaps&&C.mipmaps.length>0)for(let $e=0;$e<C.mipmaps.length;$e++)ee(K.__webglFramebuffer[$e],O,C,i.COLOR_ATTACHMENT0,Ie,$e);else ee(K.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,Ie,0);g(C)&&d(Ie),t.unbindTexture()}O.depthBuffer&&q(O)}function me(O){let C=O.textures;for(let K=0,oe=C.length;K<oe;K++){let _e=C[K];if(g(_e)){let fe=A(O),je=n.get(_e).__webglTexture;t.bindTexture(fe,je),d(fe),t.unbindTexture()}}}let Re=[],Se=[];function xe(O){if(O.samples>0){if(De(O)===!1){let C=O.textures,K=O.width,oe=O.height,_e=i.COLOR_BUFFER_BIT,fe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,je=n.get(O),Ie=C.length>1;if(Ie)for(let Qe=0;Qe<C.length;Qe++)t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer);let $e=O.texture.mipmaps;$e&&$e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Qe=0;Qe<C.length;Qe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),Ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,je.__webglColorRenderbuffer[Qe]);let we=n.get(C[Qe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,K,oe,0,0,K,oe,_e,i.NEAREST),c===!0&&(Re.length=0,Se.length=0,Re.push(i.COLOR_ATTACHMENT0+Qe),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Re.push(fe),Se.push(fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ie)for(let Qe=0;Qe<C.length;Qe++){t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,je.__webglColorRenderbuffer[Qe]);let we=n.get(C[Qe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function nt(O){return Math.min(s.maxSamples,O.samples)}function De(O){let C=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function rt(O){let C=o.render.frame;h.get(O)!==C&&(h.set(O,C),O.update())}function It(O,C){let K=O.colorSpace,oe=O.format,_e=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||K!==Xs&&K!==rs&&(Pt.getTransfer(K)===Wt?(oe!==Wn||_e!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),C}function St(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=X,this.setTexture2D=Z,this.setTexture2DArray=$,this.setTexture3D=ce,this.setTextureCube=ne,this.rebindTextures=Y,this.setupRenderTarget=D,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=De}function I_(i,e){function t(n,s=rs){let r,o=Pt.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===du)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hu)return i.BYTE;if(n===uu)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Di)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===mu)return i.RGB;if(n===Wn)return i.RGBA;if(n===zr)return i.DEPTH_COMPONENT;if(n===to)return i.DEPTH_STENCIL;if(n===no)return i.RED;if(n===lc)return i.RED_INTEGER;if(n===gu)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===hc)return i.RGBA_INTEGER;if(n===ga||n===xa||n===_a||n===va)if(o===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===fc||n===dc||n===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return o===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_c||n===vc||n===yc||n===bc||n===Mc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Cc||n===Rc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Lc||n===Uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return o===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Fc||n===Bc||n===Oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:P_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zu=class extends ji{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,m=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Ou,d={},A=t.getContextAttributes(),T=null,b=null,M=[],L=[],N=new ze,y=null,S=new Mn;S.viewport=new Ht;let R=new Mn;R.viewport=new Ht;let k=[S,R],X=new Yl,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let H=M[ue];return H===void 0&&(H=new Hr,M[ue]=H),H.getTargetRaySpace()},this.getControllerGrip=function(ue){let H=M[ue];return H===void 0&&(H=new Hr,M[ue]=H),H.getGripSpace()},this.getHand=function(ue){let H=M[ue];return H===void 0&&(H=new Hr,M[ue]=H),H.getHandSpace()};function Z(ue){let H=L.indexOf(ue.inputSource);if(H===-1)return;let ee=M[H];ee!==void 0&&(ee.update(ue.inputSource,ue.frame,l||o),ee.dispatchEvent({type:ue.type,data:ue.inputSource}))}function $(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ce);for(let ue=0;ue<M.length;ue++){let H=L[ue];H!==null&&(L[ue]=null,M[ue].disconnect(H))}z=null,W=null,g.reset();for(let ue in d)delete d[ue];e.setRenderTarget(T),f=null,m=null,u=null,s=null,b=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ue){l=ue},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ce),A.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(N),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,se=null,w=null;A.depth&&(w=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=A.stencil?to:zr,se=A.stencil?eo:Is);let q={colorFormat:t.RGBA8,depthFormat:w,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(q),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),b=new On(m.textureWidth,m.textureHeight,{format:Wn,type:Hn,depthTexture:new Ts(m.textureWidth,m.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let ee={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new On(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(ue){for(let H=0;H<ue.removed.length;H++){let ee=ue.removed[H],se=L.indexOf(ee);se>=0&&(L[se]=null,M[se].disconnect(ee))}for(let H=0;H<ue.added.length;H++){let ee=ue.added[H],se=L.indexOf(ee);if(se===-1){for(let q=0;q<M.length;q++)if(q>=L.length){L.push(ee),se=q;break}else if(L[q]===null){L[q]=ee,se=q;break}if(se===-1)break}let w=M[se];w&&w.connect(ee)}}let ne=new G,V=new G;function ae(ue,H,ee){ne.setFromMatrixPosition(H.matrixWorld),V.setFromMatrixPosition(ee.matrixWorld);let se=ne.distanceTo(V),w=H.projectionMatrix.elements,q=ee.projectionMatrix.elements,Y=w[14]/(w[10]-1),D=w[14]/(w[10]+1),me=(w[9]+1)/w[5],Re=(w[9]-1)/w[5],Se=(w[8]-1)/w[0],xe=(q[8]+1)/q[0],nt=Y*Se,De=Y*xe,rt=se/(-Se+xe),It=rt*-Se;if(H.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(It),ue.translateZ(rt),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),w[10]===-1)ue.projectionMatrix.copy(H.projectionMatrix),ue.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let St=Y+rt,O=D+rt,C=nt-It,K=De+(se-It),oe=me*D/O*St,_e=Re*D/O*St;ue.projectionMatrix.makePerspective(C,K,oe,_e,St,O),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function pe(ue,H){H===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(H.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let H=ue.near,ee=ue.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),X.near=R.near=S.near=H,X.far=R.far=S.far=ee,(z!==X.near||W!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),z=X.near,W=X.far),X.layers.mask=ue.layers.mask|6,S.layers.mask=X.layers.mask&3,R.layers.mask=X.layers.mask&5;let se=ue.parent,w=X.cameras;pe(X,se);for(let q=0;q<w.length;q++)pe(w[q],se);w.length===2?ae(X,S,R):X.projectionMatrix.copy(S.projectionMatrix),be(ue,X,se)};function be(ue,H,ee){ee===null?ue.matrix.copy(H.matrixWorld):(ue.matrix.copy(ee.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(H.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(H.projectionMatrix),ue.projectionMatrixInverse.copy(H.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=kr*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(m===null&&f===null))return c},this.setFoveation=function(ue){c=ue,m!==null&&(m.fixedFoveation=ue),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ue)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(ue){return d[ue]};let We=null;function Ce(ue,H){if(h=H.getViewerPose(l||o),p=H,h!==null){let ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let se=!1;ee.length!==X.cameras.length&&(X.cameras.length=0,se=!0);for(let D=0;D<ee.length;D++){let me=ee[D],Re=null;if(f!==null)Re=f.getViewport(me);else{let xe=u.getViewSubImage(m,me);Re=xe.viewport,D===0&&(e.setRenderTargetTextures(b,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(b))}let Se=k[D];Se===void 0&&(Se=new Mn,Se.layers.enable(D),Se.viewport=new Ht,k[D]=Se),Se.matrix.fromArray(me.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(me.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Re.x,Re.y,Re.width,Re.height),D===0&&(X.matrix.copy(Se.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),se===!0&&X.cameras.push(Se)}let w=s.enabledFeatures;if(w&&w.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(ee[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(w&&w.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ee.length;D++){let me=ee[D].camera;if(me){let Re=d[me];Re||(Re=new ra,d[me]=Re);let Se=u.getCameraImage(me);Re.sourceTexture=Se}}}}for(let ee=0;ee<M.length;ee++){let se=L[ee],w=M[ee];se!==null&&w!==void 0&&w.update(se,H,l||o)}We&&We(ue,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),p=null}let Je=new sp;Je.setAnimationLoop(Ce),this.setAnimationLoop=function(ue){We=ue},this.dispose=function(){}}},er=new An,L_=new Dt;function U_(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,bu(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,A,T,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),m(g,d),d.isMeshPhysicalMaterial&&f(g,d,b)):d.isMeshMatcapMaterial?(r(g,d),p(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,A,T):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===dn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===dn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let A=e.get(d),T=A.envMap,b=A.envMapRotation;T&&(g.envMap.value=T,er.copy(b),er.x*=-1,er.y*=-1,er.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),g.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(er)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,A,T){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*A,g.scale.value=T*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function m(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,A){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===dn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let A=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,T){let b=T.program;n.uniformBlockBinding(A,b)}function l(A,T){let b=s[A.id];b===void 0&&(p(A),b=h(A),s[A.id]=b,A.addEventListener("dispose",g));let M=T.program;n.updateUBOMapping(A,M);let L=e.render.frame;r[A.id]!==L&&(m(A),r[A.id]=L)}function h(A){let T=u();A.__bindingPointIndex=T;let b=i.createBuffer(),M=A.__size,L=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,b),b}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){let T=s[A.id],b=A.uniforms,M=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let L=0,N=b.length;L<N;L++){let y=Array.isArray(b[L])?b[L]:[b[L]];for(let S=0,R=y.length;S<R;S++){let k=y[S];if(f(k,L,S,M)===!0){let X=k.__offset,z=Array.isArray(k.value)?k.value:[k.value],W=0;for(let Z=0;Z<z.length;Z++){let $=z[Z],ce=x($);typeof $=="number"||typeof $=="boolean"?(k.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,X+W,k.__data)):$.isMatrix3?(k.__data[0]=$.elements[0],k.__data[1]=$.elements[1],k.__data[2]=$.elements[2],k.__data[3]=0,k.__data[4]=$.elements[3],k.__data[5]=$.elements[4],k.__data[6]=$.elements[5],k.__data[7]=0,k.__data[8]=$.elements[6],k.__data[9]=$.elements[7],k.__data[10]=$.elements[8],k.__data[11]=0):($.toArray(k.__data,W),W+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,T,b,M){let L=A.value,N=T+"_"+b;if(M[N]===void 0)return typeof L=="number"||typeof L=="boolean"?M[N]=L:M[N]=L.clone(),!0;{let y=M[N];if(typeof L=="number"||typeof L=="boolean"){if(y!==L)return M[N]=L,!0}else if(y.equals(L)===!1)return y.copy(L),!0}return!1}function p(A){let T=A.uniforms,b=0,M=16;for(let N=0,y=T.length;N<y;N++){let S=Array.isArray(T[N])?T[N]:[T[N]];for(let R=0,k=S.length;R<k;R++){let X=S[R],z=Array.isArray(X.value)?X.value:[X.value];for(let W=0,Z=z.length;W<Z;W++){let $=z[W],ce=x($),ne=b%M,V=ne%ce.boundary,ae=ne+V;b+=V,ae!==0&&M-ae<ce.storage&&(b+=M-ae),X.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=b,b+=ce.storage}}}let L=b%M;return L>0&&(b+=M-L),A.__size=b,A.__cache={},this}function x(A){let T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=48,T.storage=48):A.isMatrix4?(T.boundary=64,T.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),T}function g(A){let T=A.target;T.removeEventListener("dispose",g);let b=o.indexOf(T.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Wc=class{constructor(e={}){let{canvas:t=Rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,d=null,A=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,M=!1;this._outputColorSpace=bn;let L=0,N=0,y=null,S=-1,R=null,k=new Ht,X=new Ht,z=null,W=new Ze(0),Z=0,$=t.width,ce=t.height,ne=1,V=null,ae=null,pe=new Ht(0,0,$,ce),be=new Ht(0,0,$,ce),We=!1,Ce=new Yr,Je=!1,ue=!1,H=new Dt,ee=new G,se=new Ht,w={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function Y(){return y===null?ne:1}let D=n;function me(U,Q){return t.getContext(U,Q)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Me,!1),D===null){let Q="webgl2";if(D=me(Q,U),D===null)throw me(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Re,Se,xe,nt,De,rt,It,St,O,C,K,oe,_e,fe,je,Ie,$e,Qe,we,Ne,ct,Ke,Oe,pt;function J(){Re=new Q1(D),Re.init(),Ke=new I_(D,Re),Se=new q1(D,Re,e,Ke),xe=new C_(D,Re),Se.reversedDepthBuffer&&m&&xe.buffers.depth.setReversed(!0),nt=new nx(D),De=new m_,rt=new R_(D,Re,xe,De,Se,Ke,nt),It=new Z1(b),St=new j1(b),O=new lm(D),Oe=new W1(D,O),C=new ex(D,O,nt,Oe),K=new sx(D,C,O,nt),we=new ix(D,Se,rt),Ie=new Y1(De),oe=new p_(b,It,St,Re,Se,Oe,Ie),_e=new U_(b,De),fe=new x_,je=new S_(Re),Qe=new H1(b,It,St,xe,K,f,c),$e=new E_(b,K,Se),pt=new N_(D,nt,Se,xe),Ne=new X1(D,Re,nt),ct=new tx(D,Re,nt),nt.programs=oe.programs,b.capabilities=Se,b.extensions=Re,b.properties=De,b.renderLists=fe,b.shadowMap=$e,b.state=xe,b.info=nt}J();let Ee=new zu(b,D);this.xr=Ee,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let U=Re.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Re.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(U){U!==void 0&&(ne=U,this.setSize($,ce,!1))},this.getSize=function(U){return U.set($,ce)},this.setSize=function(U,Q,le=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=U,ce=Q,t.width=Math.floor(U*ne),t.height=Math.floor(Q*ne),le===!0&&(t.style.width=U+"px",t.style.height=Q+"px"),this.setViewport(0,0,U,Q)},this.getDrawingBufferSize=function(U){return U.set($*ne,ce*ne).floor()},this.setDrawingBufferSize=function(U,Q,le){$=U,ce=Q,ne=le,t.width=Math.floor(U*le),t.height=Math.floor(Q*le),this.setViewport(0,0,U,Q)},this.getCurrentViewport=function(U){return U.copy(k)},this.getViewport=function(U){return U.copy(pe)},this.setViewport=function(U,Q,le,he){U.isVector4?pe.set(U.x,U.y,U.z,U.w):pe.set(U,Q,le,he),xe.viewport(k.copy(pe).multiplyScalar(ne).round())},this.getScissor=function(U){return U.copy(be)},this.setScissor=function(U,Q,le,he){U.isVector4?be.set(U.x,U.y,U.z,U.w):be.set(U,Q,le,he),xe.scissor(X.copy(be).multiplyScalar(ne).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(U){xe.setScissorTest(We=U)},this.setOpaqueSort=function(U){V=U},this.setTransparentSort=function(U){ae=U},this.getClearColor=function(U){return U.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(U=!0,Q=!0,le=!0){let he=0;if(U){let te=!1;if(y!==null){let Te=y.texture.format;te=Te===hc||Te===cc||Te===lc}if(te){let Te=y.texture.type,Fe=Te===Hn||Te===Is||Te===Qr||Te===eo||Te===oc||Te===ac,qe=Qe.getClearColor(),He=Qe.getClearAlpha(),ut=qe.r,ot=qe.g,tt=qe.b;Fe?(p[0]=ut,p[1]=ot,p[2]=tt,p[3]=He,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=ut,x[1]=ot,x[2]=tt,x[3]=He,D.clearBufferiv(D.COLOR,0,x))}else he|=D.COLOR_BUFFER_BIT}Q&&(he|=D.DEPTH_BUFFER_BIT),le&&(he|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Qe.dispose(),fe.dispose(),je.dispose(),De.dispose(),It.dispose(),St.dispose(),K.dispose(),Oe.dispose(),pt.dispose(),oe.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",ri),Ee.removeEventListener("sessionend",Ba),wi.stop()};function Le(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let U=nt.autoReset,Q=$e.enabled,le=$e.autoUpdate,he=$e.needsUpdate,te=$e.type;J(),nt.autoReset=U,$e.enabled=Q,$e.autoUpdate=le,$e.needsUpdate=he,$e.type=te}function Me(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ve(U){let Q=U.target;Q.removeEventListener("dispose",ve),Xe(Q)}function Xe(U){mt(U),De.remove(U)}function mt(U){let Q=De.get(U).programs;Q!==void 0&&(Q.forEach(function(le){oe.releaseProgram(le)}),U.isShaderMaterial&&oe.releaseShaderCache(U))}this.renderBufferDirect=function(U,Q,le,he,te,Te){Q===null&&(Q=w);let Fe=te.isMesh&&te.matrixWorld.determinant()<0,qe=di(U,Q,le,he,te);xe.setMaterial(he,Fe);let He=le.index,ut=1;if(he.wireframe===!0){if(He=C.getWireframeAttribute(le),He===void 0)return;ut=2}let ot=le.drawRange,tt=le.attributes.position,Tt=ot.start*ut,Nt=(ot.start+ot.count)*ut;Te!==null&&(Tt=Math.max(Tt,Te.start*ut),Nt=Math.min(Nt,(Te.start+Te.count)*ut)),He!==null?(Tt=Math.max(Tt,0),Nt=Math.min(Nt,He.count)):tt!=null&&(Tt=Math.max(Tt,0),Nt=Math.min(Nt,tt.count));let zt=Nt-Tt;if(zt<0||zt===1/0)return;Oe.setup(te,he,qe,le,He);let kt,Vt=Ne;if(He!==null&&(kt=O.get(He),Vt=ct,Vt.setIndex(kt)),te.isMesh)he.wireframe===!0?(xe.setLineWidth(he.wireframeLinewidth*Y()),Vt.setMode(D.LINES)):Vt.setMode(D.TRIANGLES);else if(te.isLine){let at=he.linewidth;at===void 0&&(at=1),xe.setLineWidth(at*Y()),te.isLineSegments?Vt.setMode(D.LINES):te.isLineLoop?Vt.setMode(D.LINE_LOOP):Vt.setMode(D.LINE_STRIP)}else te.isPoints?Vt.setMode(D.POINTS):te.isSprite&&Vt.setMode(D.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)Vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Vt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))Vt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let at=te._multiDrawStarts,en=te._multiDrawCounts,Rt=te._multiDrawCount,Dn=He?O.get(He).bytesPerElement:1,P=De.get(he).currentProgram.getUniforms();for(let I=0;I<Rt;I++)P.setValue(D,"_gl_DrawID",I),Vt.render(at[I]/Dn,en[I])}else if(te.isInstancedMesh)Vt.renderInstances(Tt,zt,te.count);else if(le.isInstancedBufferGeometry){let at=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,en=Math.min(le.instanceCount,at);Vt.renderInstances(Tt,zt,en)}else Vt.render(Tt,zt)};function Yt(U,Q,le){U.transparent===!0&&U.side===Bt&&U.forceSinglePass===!1?(U.side=dn,U.needsUpdate=!0,an(U,Q,le),U.side=$i,U.needsUpdate=!0,an(U,Q,le),U.side=Bt):an(U,Q,le)}this.compile=function(U,Q,le=null){le===null&&(le=U),d=je.get(le),d.init(Q),T.push(d),le.traverseVisible(function(te){te.isLight&&te.layers.test(Q.layers)&&(d.pushLight(te),te.castShadow&&d.pushShadow(te))}),U!==le&&U.traverseVisible(function(te){te.isLight&&te.layers.test(Q.layers)&&(d.pushLight(te),te.castShadow&&d.pushShadow(te))}),d.setupLights();let he=new Set;return U.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Te=te.material;if(Te)if(Array.isArray(Te))for(let Fe=0;Fe<Te.length;Fe++){let qe=Te[Fe];Yt(qe,le,te),he.add(qe)}else Yt(Te,le,te),he.add(Te)}),d=T.pop(),he},this.compileAsync=function(U,Q,le=null){let he=this.compile(U,Q,le);return new Promise(te=>{function Te(){if(he.forEach(function(Fe){De.get(Fe).currentProgram.isReady()&&he.delete(Fe)}),he.size===0){te(U);return}setTimeout(Te,10)}Re.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Lt=null;function si(U){Lt&&Lt(U)}function ri(){wi.stop()}function Ba(){wi.start()}let wi=new sp;wi.setAnimationLoop(si),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(U){Lt=U,Ee.setAnimationLoop(U),U===null?wi.stop():wi.start()},Ee.addEventListener("sessionstart",ri),Ee.addEventListener("sessionend",Ba),this.render=function(U,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(Q),Q=Ee.getCamera()),U.isScene===!0&&U.onBeforeRender(b,U,Q,y),d=je.get(U,T.length),d.init(Q),T.push(d),H.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Ce.setFromProjectionMatrix(H,_i,Q.reversedDepth),ue=this.localClippingEnabled,Je=Ie.init(this.clippingPlanes,ue),g=fe.get(U,A.length),g.init(),A.push(g),Ee.enabled===!0&&Ee.isPresenting===!0){let Te=b.xr.getDepthSensingMesh();Te!==null&&xr(Te,Q,-1/0,b.sortObjects)}xr(U,Q,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(V,ae),q=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,q&&Qe.addToRenderList(g,U),this.info.render.frame++,Je===!0&&Ie.beginShadows();let le=d.state.shadowsArray;$e.render(le,U,Q),Je===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=g.opaque,te=g.transmissive;if(d.setupLights(),Q.isArrayCamera){let Te=Q.cameras;if(te.length>0)for(let Fe=0,qe=Te.length;Fe<qe;Fe++){let He=Te[Fe];_r(he,te,U,He)}q&&Qe.render(U);for(let Fe=0,qe=Te.length;Fe<qe;Fe++){let He=Te[Fe];So(g,U,He,He.viewport)}}else te.length>0&&_r(he,te,U,Q),q&&Qe.render(U),So(g,U,Q);y!==null&&N===0&&(rt.updateMultisampleRenderTarget(y),rt.updateRenderTargetMipmap(y)),U.isScene===!0&&U.onAfterRender(b,U,Q),Oe.resetDefaultState(),S=-1,R=null,T.pop(),T.length>0?(d=T[T.length-1],Je===!0&&Ie.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function xr(U,Q,le,he){if(U.visible===!1)return;if(U.layers.test(Q.layers)){if(U.isGroup)le=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Q);else if(U.isLight)d.pushLight(U),U.castShadow&&d.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Ce.intersectsSprite(U)){he&&se.setFromMatrixPosition(U.matrixWorld).applyMatrix4(H);let Fe=K.update(U),qe=U.material;qe.visible&&g.push(U,Fe,qe,le,se.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Ce.intersectsObject(U))){let Fe=K.update(U),qe=U.material;if(he&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),se.copy(U.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),se.copy(Fe.boundingSphere.center)),se.applyMatrix4(U.matrixWorld).applyMatrix4(H)),Array.isArray(qe)){let He=Fe.groups;for(let ut=0,ot=He.length;ut<ot;ut++){let tt=He[ut],Tt=qe[tt.materialIndex];Tt&&Tt.visible&&g.push(U,Fe,Tt,le,se.z,tt)}}else qe.visible&&g.push(U,Fe,qe,le,se.z,null)}}let Te=U.children;for(let Fe=0,qe=Te.length;Fe<qe;Fe++)xr(Te[Fe],Q,le,he)}function So(U,Q,le,he){let te=U.opaque,Te=U.transmissive,Fe=U.transparent;d.setupLightsView(le),Je===!0&&Ie.setGlobalState(b.clippingPlanes,le),he&&xe.viewport(k.copy(he)),te.length>0&&Fs(te,Q,le),Te.length>0&&Fs(Te,Q,le),Fe.length>0&&Fs(Fe,Q,le),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function _r(U,Q,le,he){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[he.id]===void 0&&(d.state.transmissionRenderTarget[he.id]=new On(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?Di:Hn,minFilter:Rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let Te=d.state.transmissionRenderTarget[he.id],Fe=he.viewport||k;Te.setSize(Fe.z*b.transmissionResolutionScale,Fe.w*b.transmissionResolutionScale);let qe=b.getRenderTarget(),He=b.getActiveCubeFace(),ut=b.getActiveMipmapLevel();b.setRenderTarget(Te),b.getClearColor(W),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),q&&Qe.render(le);let ot=b.toneMapping;b.toneMapping=ss;let tt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),d.setupLightsView(he),Je===!0&&Ie.setGlobalState(b.clippingPlanes,he),Fs(U,le,he),rt.updateMultisampleRenderTarget(Te),rt.updateRenderTargetMipmap(Te),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Nt=0,zt=Q.length;Nt<zt;Nt++){let kt=Q[Nt],Vt=kt.object,at=kt.geometry,en=kt.material,Rt=kt.group;if(en.side===Bt&&Vt.layers.test(he.layers)){let Dn=en.side;en.side=dn,en.needsUpdate=!0,Ti(Vt,le,he,at,en,Rt),en.side=Dn,en.needsUpdate=!0,Tt=!0}}Tt===!0&&(rt.updateMultisampleRenderTarget(Te),rt.updateRenderTargetMipmap(Te))}b.setRenderTarget(qe,He,ut),b.setClearColor(W,Z),tt!==void 0&&(he.viewport=tt),b.toneMapping=ot}function Fs(U,Q,le){let he=Q.isScene===!0?Q.overrideMaterial:null;for(let te=0,Te=U.length;te<Te;te++){let Fe=U[te],qe=Fe.object,He=Fe.geometry,ut=Fe.group,ot=Fe.material;ot.allowOverride===!0&&he!==null&&(ot=he),qe.layers.test(le.layers)&&Ti(qe,Q,le,He,ot,ut)}}function Ti(U,Q,le,he,te,Te){U.onBeforeRender(b,Q,le,he,te,Te),U.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),te.onBeforeRender(b,Q,le,he,U,Te),te.transparent===!0&&te.side===Bt&&te.forceSinglePass===!1?(te.side=dn,te.needsUpdate=!0,b.renderBufferDirect(le,Q,he,te,U,Te),te.side=$i,te.needsUpdate=!0,b.renderBufferDirect(le,Q,he,te,U,Te),te.side=Bt):b.renderBufferDirect(le,Q,he,te,U,Te),U.onAfterRender(b,Q,le,he,te,Te)}function an(U,Q,le){Q.isScene!==!0&&(Q=w);let he=De.get(U),te=d.state.lights,Te=d.state.shadowsArray,Fe=te.state.version,qe=oe.getParameters(U,te.state,Te,Q,le),He=oe.getProgramCacheKey(qe),ut=he.programs;he.environment=U.isMeshStandardMaterial?Q.environment:null,he.fog=Q.fog,he.envMap=(U.isMeshStandardMaterial?St:It).get(U.envMap||he.environment),he.envMapRotation=he.environment!==null&&U.envMap===null?Q.environmentRotation:U.envMapRotation,ut===void 0&&(U.addEventListener("dispose",ve),ut=new Map,he.programs=ut);let ot=ut.get(He);if(ot!==void 0){if(he.currentProgram===ot&&he.lightsStateVersion===Fe)return Oa(U,qe),ot}else qe.uniforms=oe.getUniforms(U),U.onBeforeCompile(qe,b),ot=oe.acquireProgram(qe,He),ut.set(He,ot),he.uniforms=qe.uniforms;let tt=he.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(tt.clippingPlanes=Ie.uniform),Oa(U,qe),he.needsLights=oi(U),he.lightsStateVersion=Fe,he.needsLights&&(tt.ambientLightColor.value=te.state.ambient,tt.lightProbe.value=te.state.probe,tt.directionalLights.value=te.state.directional,tt.directionalLightShadows.value=te.state.directionalShadow,tt.spotLights.value=te.state.spot,tt.spotLightShadows.value=te.state.spotShadow,tt.rectAreaLights.value=te.state.rectArea,tt.ltc_1.value=te.state.rectAreaLTC1,tt.ltc_2.value=te.state.rectAreaLTC2,tt.pointLights.value=te.state.point,tt.pointLightShadows.value=te.state.pointShadow,tt.hemisphereLights.value=te.state.hemi,tt.directionalShadowMap.value=te.state.directionalShadowMap,tt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,tt.spotShadowMap.value=te.state.spotShadowMap,tt.spotLightMatrix.value=te.state.spotLightMatrix,tt.spotLightMap.value=te.state.spotLightMap,tt.pointShadowMap.value=te.state.pointShadowMap,tt.pointShadowMatrix.value=te.state.pointShadowMatrix),he.currentProgram=ot,he.uniformsList=null,ot}function Yn(U){if(U.uniformsList===null){let Q=U.currentProgram.getUniforms();U.uniformsList=ro.seqWithValue(Q.seq,U.uniforms)}return U.uniformsList}function Oa(U,Q){let le=De.get(U);le.outputColorSpace=Q.outputColorSpace,le.batching=Q.batching,le.batchingColor=Q.batchingColor,le.instancing=Q.instancing,le.instancingColor=Q.instancingColor,le.instancingMorph=Q.instancingMorph,le.skinning=Q.skinning,le.morphTargets=Q.morphTargets,le.morphNormals=Q.morphNormals,le.morphColors=Q.morphColors,le.morphTargetsCount=Q.morphTargetsCount,le.numClippingPlanes=Q.numClippingPlanes,le.numIntersection=Q.numClipIntersection,le.vertexAlphas=Q.vertexAlphas,le.vertexTangents=Q.vertexTangents,le.toneMapping=Q.toneMapping}function di(U,Q,le,he,te){Q.isScene!==!0&&(Q=w),rt.resetTextureUnits();let Te=Q.fog,Fe=he.isMeshStandardMaterial?Q.environment:null,qe=y===null?b.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Xs,He=(he.isMeshStandardMaterial?St:It).get(he.envMap||Fe),ut=he.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,ot=!!le.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),tt=!!le.morphAttributes.position,Tt=!!le.morphAttributes.normal,Nt=!!le.morphAttributes.color,zt=ss;he.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(zt=b.toneMapping);let kt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Vt=kt!==void 0?kt.length:0,at=De.get(he),en=d.state.lights;if(Je===!0&&(ue===!0||U!==R)){let B=U===R&&he.id===S;Ie.setState(he,U,B)}let Rt=!1;he.version===at.__version?(at.needsLights&&at.lightsStateVersion!==en.state.version||at.outputColorSpace!==qe||te.isBatchedMesh&&at.batching===!1||!te.isBatchedMesh&&at.batching===!0||te.isBatchedMesh&&at.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&at.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&at.instancing===!1||!te.isInstancedMesh&&at.instancing===!0||te.isSkinnedMesh&&at.skinning===!1||!te.isSkinnedMesh&&at.skinning===!0||te.isInstancedMesh&&at.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&at.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&at.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&at.instancingMorph===!1&&te.morphTexture!==null||at.envMap!==He||he.fog===!0&&at.fog!==Te||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Ie.numPlanes||at.numIntersection!==Ie.numIntersection)||at.vertexAlphas!==ut||at.vertexTangents!==ot||at.morphTargets!==tt||at.morphNormals!==Tt||at.morphColors!==Nt||at.toneMapping!==zt||at.morphTargetsCount!==Vt)&&(Rt=!0):(Rt=!0,at.__version=he.version);let Dn=at.currentProgram;Rt===!0&&(Dn=an(he,Q,te));let P=!1,I=!1,v=!1,_=Dn.getUniforms(),E=at.uniforms;if(xe.useProgram(Dn.program)&&(P=!0,I=!0,v=!0),he.id!==S&&(S=he.id,I=!0),P||R!==U){xe.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),_.setValue(D,"projectionMatrix",U.projectionMatrix),_.setValue(D,"viewMatrix",U.matrixWorldInverse);let j=_.map.cameraPosition;j!==void 0&&j.setValue(D,ee.setFromMatrixPosition(U.matrixWorld)),Se.logarithmicDepthBuffer&&_.setValue(D,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&_.setValue(D,"isOrthographic",U.isOrthographicCamera===!0),R!==U&&(R=U,I=!0,v=!0)}if(te.isSkinnedMesh){_.setOptional(D,te,"bindMatrix"),_.setOptional(D,te,"bindMatrixInverse");let B=te.skeleton;B&&(B.boneTexture===null&&B.computeBoneTexture(),_.setValue(D,"boneTexture",B.boneTexture,rt))}te.isBatchedMesh&&(_.setOptional(D,te,"batchingTexture"),_.setValue(D,"batchingTexture",te._matricesTexture,rt),_.setOptional(D,te,"batchingIdTexture"),_.setValue(D,"batchingIdTexture",te._indirectTexture,rt),_.setOptional(D,te,"batchingColorTexture"),te._colorsTexture!==null&&_.setValue(D,"batchingColorTexture",te._colorsTexture,rt));let F=le.morphAttributes;if((F.position!==void 0||F.normal!==void 0||F.color!==void 0)&&we.update(te,le,Dn),(I||at.receiveShadow!==te.receiveShadow)&&(at.receiveShadow=te.receiveShadow,_.setValue(D,"receiveShadow",te.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(E.envMap.value=He,E.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),he.isMeshStandardMaterial&&he.envMap===null&&Q.environment!==null&&(E.envMapIntensity.value=Q.environmentIntensity),I&&(_.setValue(D,"toneMappingExposure",b.toneMappingExposure),at.needsLights&&hn(E,v),Te&&he.fog===!0&&_e.refreshFogUniforms(E,Te),_e.refreshMaterialUniforms(E,he,ne,ce,d.state.transmissionRenderTarget[U.id]),ro.upload(D,Yn(at),E,rt)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(ro.upload(D,Yn(at),E,rt),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&_.setValue(D,"center",te.center),_.setValue(D,"modelViewMatrix",te.modelViewMatrix),_.setValue(D,"normalMatrix",te.normalMatrix),_.setValue(D,"modelMatrix",te.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let B=he.uniformsGroups;for(let j=0,ie=B.length;j<ie;j++){let de=B[j];pt.update(de,Dn),pt.bind(de,Dn)}}return Dn}function hn(U,Q){U.ambientLightColor.needsUpdate=Q,U.lightProbe.needsUpdate=Q,U.directionalLights.needsUpdate=Q,U.directionalLightShadows.needsUpdate=Q,U.pointLights.needsUpdate=Q,U.pointLightShadows.needsUpdate=Q,U.spotLights.needsUpdate=Q,U.spotLightShadows.needsUpdate=Q,U.rectAreaLights.needsUpdate=Q,U.hemisphereLights.needsUpdate=Q}function oi(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(U,Q,le){let he=De.get(U);he.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),De.get(U.texture).__webglTexture=Q,De.get(U.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:le,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,Q){let le=De.get(U);le.__webglFramebuffer=Q,le.__useDefaultFramebuffer=Q===void 0};let Ut=D.createFramebuffer();this.setRenderTarget=function(U,Q=0,le=0){y=U,L=Q,N=le;let he=!0,te=null,Te=!1,Fe=!1;if(U){let He=De.get(U);if(He.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(D.FRAMEBUFFER,null),he=!1;else if(He.__webglFramebuffer===void 0)rt.setupRenderTarget(U);else if(He.__hasExternalTextures)rt.rebindTextures(U,De.get(U.texture).__webglTexture,De.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let tt=U.depthTexture;if(He.__boundDepthTexture!==tt){if(tt!==null&&De.has(tt)&&(U.width!==tt.image.width||U.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(U)}}let ut=U.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Fe=!0);let ot=De.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ot[Q])?te=ot[Q][le]:te=ot[Q],Te=!0):U.samples>0&&rt.useMultisampledRTT(U)===!1?te=De.get(U).__webglMultisampledFramebuffer:Array.isArray(ot)?te=ot[le]:te=ot,k.copy(U.viewport),X.copy(U.scissor),z=U.scissorTest}else k.copy(pe).multiplyScalar(ne).floor(),X.copy(be).multiplyScalar(ne).floor(),z=We;if(le!==0&&(te=Ut),xe.bindFramebuffer(D.FRAMEBUFFER,te)&&he&&xe.drawBuffers(U,te),xe.viewport(k),xe.scissor(X),xe.setScissorTest(z),Te){let He=De.get(U.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Q,He.__webglTexture,le)}else if(Fe){let He=Q;for(let ut=0;ut<U.textures.length;ut++){let ot=De.get(U.textures[ut]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ut,ot.__webglTexture,le,He)}}else if(U!==null&&le!==0){let He=De.get(U.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,He.__webglTexture,le)}S=-1},this.readRenderTargetPixels=function(U,Q,le,he,te,Te,Fe,qe=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=De.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Fe!==void 0&&(He=He[Fe]),He){xe.bindFramebuffer(D.FRAMEBUFFER,He);try{let ut=U.textures[qe],ot=ut.format,tt=ut.type;if(!Se.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=U.width-he&&le>=0&&le<=U.height-te&&(U.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+qe),D.readPixels(Q,le,he,te,Ke.convert(ot),Ke.convert(tt),Te))}finally{let ut=y!==null?De.get(y).__webglFramebuffer:null;xe.bindFramebuffer(D.FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(U,Q,le,he,te,Te,Fe,qe=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=De.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Fe!==void 0&&(He=He[Fe]),He)if(Q>=0&&Q<=U.width-he&&le>=0&&le<=U.height-te){xe.bindFramebuffer(D.FRAMEBUFFER,He);let ut=U.textures[qe],ot=ut.format,tt=ut.type;if(!Se.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.bufferData(D.PIXEL_PACK_BUFFER,Te.byteLength,D.STREAM_READ),U.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+qe),D.readPixels(Q,le,he,te,Ke.convert(ot),Ke.convert(tt),0);let Nt=y!==null?De.get(y).__webglFramebuffer:null;xe.bindFramebuffer(D.FRAMEBUFFER,Nt);let zt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Id(D,zt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Te),D.deleteBuffer(Tt),D.deleteSync(zt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,Q=null,le=0){let he=Math.pow(2,-le),te=Math.floor(U.image.width*he),Te=Math.floor(U.image.height*he),Fe=Q!==null?Q.x:0,qe=Q!==null?Q.y:0;rt.setTexture2D(U,0),D.copyTexSubImage2D(D.TEXTURE_2D,le,0,0,Fe,qe,te,Te),xe.unbindTexture()};let wo=D.createFramebuffer(),To=D.createFramebuffer();this.copyTextureToTexture=function(U,Q,le=null,he=null,te=0,Te=null){Te===null&&(te!==0?(Vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=te,te=0):Te=0);let Fe,qe,He,ut,ot,tt,Tt,Nt,zt,kt=U.isCompressedTexture?U.mipmaps[Te]:U.image;if(le!==null)Fe=le.max.x-le.min.x,qe=le.max.y-le.min.y,He=le.isBox3?le.max.z-le.min.z:1,ut=le.min.x,ot=le.min.y,tt=le.isBox3?le.min.z:0;else{let F=Math.pow(2,-te);Fe=Math.floor(kt.width*F),qe=Math.floor(kt.height*F),U.isDataArrayTexture?He=kt.depth:U.isData3DTexture?He=Math.floor(kt.depth*F):He=1,ut=0,ot=0,tt=0}he!==null?(Tt=he.x,Nt=he.y,zt=he.z):(Tt=0,Nt=0,zt=0);let Vt=Ke.convert(Q.format),at=Ke.convert(Q.type),en;Q.isData3DTexture?(rt.setTexture3D(Q,0),en=D.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(rt.setTexture2DArray(Q,0),en=D.TEXTURE_2D_ARRAY):(rt.setTexture2D(Q,0),en=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Q.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Q.unpackAlignment);let Rt=D.getParameter(D.UNPACK_ROW_LENGTH),Dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),P=D.getParameter(D.UNPACK_SKIP_PIXELS),I=D.getParameter(D.UNPACK_SKIP_ROWS),v=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,kt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,kt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ut),D.pixelStorei(D.UNPACK_SKIP_ROWS,ot),D.pixelStorei(D.UNPACK_SKIP_IMAGES,tt);let _=U.isDataArrayTexture||U.isData3DTexture,E=Q.isDataArrayTexture||Q.isData3DTexture;if(U.isDepthTexture){let F=De.get(U),B=De.get(Q),j=De.get(F.__renderTarget),ie=De.get(B.__renderTarget);xe.bindFramebuffer(D.READ_FRAMEBUFFER,j.__webglFramebuffer),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let de=0;de<He;de++)_&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.get(U).__webglTexture,te,tt+de),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.get(Q).__webglTexture,Te,zt+de)),D.blitFramebuffer(ut,ot,Fe,qe,Tt,Nt,Fe,qe,D.DEPTH_BUFFER_BIT,D.NEAREST);xe.bindFramebuffer(D.READ_FRAMEBUFFER,null),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(te!==0||U.isRenderTargetTexture||De.has(U)){let F=De.get(U),B=De.get(Q);xe.bindFramebuffer(D.READ_FRAMEBUFFER,wo),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,To);for(let j=0;j<He;j++)_?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,F.__webglTexture,te,tt+j):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,F.__webglTexture,te),E?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,B.__webglTexture,Te,zt+j):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,B.__webglTexture,Te),te!==0?D.blitFramebuffer(ut,ot,Fe,qe,Tt,Nt,Fe,qe,D.COLOR_BUFFER_BIT,D.NEAREST):E?D.copyTexSubImage3D(en,Te,Tt,Nt,zt+j,ut,ot,Fe,qe):D.copyTexSubImage2D(en,Te,Tt,Nt,ut,ot,Fe,qe);xe.bindFramebuffer(D.READ_FRAMEBUFFER,null),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else E?U.isDataTexture||U.isData3DTexture?D.texSubImage3D(en,Te,Tt,Nt,zt,Fe,qe,He,Vt,at,kt.data):Q.isCompressedArrayTexture?D.compressedTexSubImage3D(en,Te,Tt,Nt,zt,Fe,qe,He,Vt,kt.data):D.texSubImage3D(en,Te,Tt,Nt,zt,Fe,qe,He,Vt,at,kt):U.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Te,Tt,Nt,Fe,qe,Vt,at,kt.data):U.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Te,Tt,Nt,kt.width,kt.height,Vt,kt.data):D.texSubImage2D(D.TEXTURE_2D,Te,Tt,Nt,Fe,qe,Vt,at,kt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,P),D.pixelStorei(D.UNPACK_SKIP_ROWS,I),D.pixelStorei(D.UNPACK_SKIP_IMAGES,v),Te===0&&Q.generateMipmaps&&D.generateMipmap(en),xe.unbindTexture()},this.initRenderTarget=function(U){De.get(U).__webglFramebuffer===void 0&&rt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?rt.setTextureCube(U,0):U.isData3DTexture?rt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?rt.setTexture2DArray(U,0):rt.setTexture2D(U,0),xe.unbindTexture()},this.resetState=function(){L=0,N=0,y=null,xe.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var{clamp:Jc,smoothstep:Yc,lerp:Zc}=rn,{sin:qc,PI:as,abs:F_,sign:cp}=Math;function up(i){return Zc(.39,1,Yc(i,.29,.51))}var fp={gentle:{air:.39,height:.26,width:1.56,depth:1.3,pitch:0,roll:1,lean:.2},lasso:{air:.58,height:2.33,width:2.72,depth:3.3,pitch:0,roll:3,lean:.7},collision:{air:.55,height:2.35,width:2.38,depth:3.4,pitch:1,roll:1,lean:.42},finish:{air:.555,height:2.4,width:2.42,depth:2.9,pitch:0,roll:1,lean:.94},sit:{air:.55,height:2.18,width:2.46,depth:2.6,pitch:0,roll:1,lean:.88},stand:{air:.57,height:2.26,width:1.66,depth:2.9,pitch:-1,roll:1,lean:.17},hang:{air:.51,height:1.78,width:2.92,depth:2,pitch:0,roll:3,lean:.28},gun:{air:.54,height:1.93,width:1.96,depth:3.2,pitch:0,roll:1,lean:1.37},dash:{air:.63,height:2.84,width:2.05,depth:5.16,pitch:1,roll:1,lean:.34},blast:{air:.65,height:3.08,width:2.81,depth:3.67,pitch:0,roll:5,lean:.64}};function dp(i,e,t,n=!1){let s=e.x-i.x,r=n?"gentle":t==="saber"?i.stance:t,o=r==="stand"?.46:r==="hang"?.183:.295-.064*cp(s),a=t==="saber"?Jc(o-i.phase*i.style.duration,.015,.14):0,c=cp(s)||(e.id%2?-1:1),l=F_(s)>.86?-c:c,h=Jc((l<0?2.65:2.25)-s*l,1.72,4.12);return{start:i.time,move:r,delay:a,side:l,width:h,reduced:n,saber:t==="saber",duration:a+fp[r].air+.26}}function pp(i){if(!i.flight)return;i.spine.add(i.rider),i.rider.scale.setScalar(1),i.rider.position.set(0,0,0),i.rider.rotation.set(0,0,0),i.left.rotation.set(0,0,0),i.boots.forEach(t=>t.rotation.set(0,0,0));let e=i.flight.weapon;e&&(i.arm.add(e.object),e.object.position.copy(e.grip),e.object.quaternion.copy(e.rest),e.object.scale.setScalar(1)),i.fade(1),i.flight=null,i.pose(0,0)}var hp=new G(0,0,1);function B_(i,e){let t=e.position.clone(),n=e.quaternion.clone();return i.attach(e),{object:e,grip:t,rest:n,from:e.position.clone(),rotation:e.quaternion.clone()}}function mp(i,e,t,n,s,r,o,a="finish",c){let l=fp[a],h=Math.max(0,n-s),u=Jc(h/l.air,0,1),m=Jc((h-l.air)/.15,0,1),f=Yc(h,0,.16),p=a==="finish",x=a==="gentle",g=x?.48:p?1:1.36;if(e.root.position.set(t.x,0,-t.d),e.root.rotation.y=as-r*(.15+.48*f),e.animal.rotation.z=r*.14*qc(as*u),e.animal.position.y=0,e.pose(t.age*12.64+t.id+n*14,0,0,0,.48),n<s)return;if(!e.flight){i.attach(e.rider);let y=a==="dash"||a==="blast"||a==="stand"?B_(i,e.gun.visible?e.gun:e.blade):null;e.flight={from:e.rider.position.clone(),rotation:e.rider.quaternion.clone(),landed:!1,weapon:y}}e.root.position.set(t.x-r*h*(1.7+2.4*f)*g,0,-t.d+h*6.8*g);let{from:d,rotation:A,weapon:T}=e.flight,b=e.scale,M=qc(as*u),L=u+.12*m*(2-m),N=x||p||c===void 0?l.width:Zc(l.width,c,.87);if(e.rider.position.set(d.x+(x||p?r*N:t.throwX??r*N)*L,Zc(d.y,.51*b,u)+4*l.height*u*(1-u)+.17*qc(as*m),d.z-(x||p?l.depth:t.throwD??l.depth)*L),e.rider.quaternion.copy(A),e.rider.rotateOnWorldAxis(hp,-r*(as/2*l.roll*u+.19*M+.12*qc(as*m))),e.rider.rotateX(l.lean*M+l.pitch*2*as*u),e.torso.rotation.set(-.42+.4*f,r*.53*M,-r*.18*M),e.left.rotation.set(.9*f,.99*f,-.32*M),e.arm.rotation.set(.38+.92*M,-1.1-.41*M,.46*f),e.boots.forEach((y,S)=>{let R=S?1:-1;y.rotation.set((.33+R*.92)*M,0,R*(-.56*f+.33*M))}),T){let y=T.object;y.position.set(T.from.x-r*1.65*L,Zc(T.from.y,.17,u)+11*u*(1-u),T.from.z-2.1*L),y.quaternion.copy(T.rotation),y.rotateOnWorldAxis(hp,r*as*2.5*u),y.rotateX(1.32*u);let S=Yc(u,.78,1);if(S){let R=new Fn().setFromEuler(new An(0,r*.48,r*as/2,"YXZ"));y.quaternion.slerp(R,S)}}u===1&&!e.flight.landed&&(e.flight.landed=!0,o(e.rider.position)),!p&&u===1&&e.fade(1-Yc(h-l.air,.07,.26))}function xp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ft,l=0;for(let h=0;h<i.length;++h){let u=i[h],m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let m=0;m<i.length;++m){let f=i[m].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[m].attributes.position.count}c.setIndex(u)}for(let h in r){let u=gp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let m=0;m<u;++m){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][m]);let p=gp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function gp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new nn(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let m=0,f=h.count;m<f;m++)for(let p=0;p<t;p++){let x=h.getComponent(m,p);a.setComponent(m+u,p,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var{sin:et,cos:qt,PI:bt,abs:gn,min:Xn,max:Qt,sqrt:fb,hypot:sr}=Math,_t=(...i)=>new G(...i),xn=(i,e,t)=>Qt(e,Xn(i,t));function cs(i){return()=>(i=1664525*i+1013904223>>>0)/4294967296}function it(i,e=0,t=0,n=0){let s=new En;return i.add(s),s.position.set(e,t,n),s}var O_=new Ri(1,1),z_=new Ri(1,0),k_=new Ys(1),V_=new Cn,vp=new Qn({vertexColors:!0,flatShading:!0,side:Bt}),Vu=new Map,ao=new Gn({vertexColors:!0,side:Bt,roughness:.57,metalness:.18});ao.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
 float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.65);
 float key=clamp(dot(normal,normalize(vec3(-.68,.38,-.56)))+.46,.0,1.);
 outgoingLight+=vec3(1.,.54,.154)*edge*(.09+key*.6);
 #include <opaque_fragment>`)};function $c(i,e,t,n,s,r,o=1,a=1,c=1,l=0,h=0){let u=new lt(e,vp);return u.userData.color=t,u.position.set(n,s,r),u.scale.set(o,a,c),u.rotation.set(l,0,h),i.add(u),u}var vt=(i,...e)=>$c(i,e[4]<.09?z_:O_,...e),bi=(i,...e)=>$c(i,k_,...e),st=(i,...e)=>$c(i,V_,...e);function Ct(i,e,t,n,s,r,o,a,c=9,l=0,h=0){let u=r/o+"-"+c;return Vu.has(u)||Vu.set(u,new Kn(r/o,1,1,c)),$c(i,Vu.get(u),e,t,n,s,o,a,o,l,h)}var G_=_t(0,1,0);function Jt(i,e,t,n,s,r=s,o=7){let a=_t(...n).sub(_t(...t)),c=Ct(i,e,..._t(...t).lerp(_t(...n),.5).toArray(),r,s,a.length(),o);return c.quaternion.setFromUnitVectors(G_,a.normalize()),c}function ni(i,e,t){for(let n=1;n<t.length;n++)Jt(i,e,t[n-1].slice(0,3),t[n].slice(0,3),t[n-1][3],t[n][3])}function ii(i,e=vp){let t=[];i.updateWorldMatrix(!0,!0);let n=i.matrixWorld.clone().invert();i.traverse(r=>{if(!r.isMesh)return;let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();o.deleteAttribute("uv"),o.applyMatrix4(new Dt().multiplyMatrices(n,r.matrixWorld));let a=new Ze(r.userData.color),c=new Float32Array(o.attributes.position.count*3);for(let l=0;l<c.length;l+=3)a.toArray(c,l);o.setAttribute("color",new nn(c,3)),t.push(o)});let s=new lt(xp(t),e);return i.clear(),i.add(s),s}var Ui=2365484,_p=2168102,ir=5777450,on=16757819,ls=16773059,H_=16775920,W_=50109;function lo(i,e,t,n=!1){let s=e==="horse",r=e==="rhino",o=e==="bird",a=e==="bull",c=e==="mammoth",l=e==="boar",h=it(i),u=it(h),m=it(u),f=it(m),p=it(m,0,1.52,-.69),x=it(m,0,1.49,1),g=[],d=r?5793144:s?12142879:o?2171712:a?7549480:c?5324881:5518408,A=s?4267560:a?3743013:2957361,T=s||n?W_:c?on:15938593,b=d,M=o?1.64:c?2:r?1.88:1.75;if(o){vt(f,d,0,1.27,0,.53,.54,.85);for(let w of[-1,1])vt(f,15981764,.4*w,1.33,.24,.22,.36,.69,-.3),bi(f,Ui,.48*w,1.4,.18,.21,.34,.61,-.29);ni(p,12284247,[[0,-.26,.21,.22],[0,.51,-.18,.13],[0,1.18,-.08,.097],[0,1.57,-.35,.14]]),vt(p,11826e3,0,1.58,-.39,.245,.22,.26),Jt(p,on,[0,1.55,-.5],[0,1.51,-.96],.17,.024);for(let w of[-1,1])vt(p,H_,.155*w,1.64,-.55,.095,.108,.1),vt(p,Ui,.17*w,1.66,-.63,.048,.061,.051);for(let w of[-1,1])for(let q=0;q<8;q++)vt(f,q%2?4609137:2500153,w*(.484+.012*q),1.53-q*.041,-.183+q*.106,.108,.164,.44,-.58),Jt(p,q%2?15117663:11745553,[.04*w,1.71,-.363],[w*(.05+q*.024),2.06-.043*q,-.09+.05*q],.058,.002);for(let w=-1;w<=1;w++)bi(x,ls,.15*w,.16,-.12,.15,.44,.18,.89)}else if(r){vt(f,d,0,1.34,.07,.76,.8,1.26),vt(f,4344413,0,1.55,-.56,.82,.8,.82),vt(p,d,0,-.16,-.79,.65,.68,.94),vt(p,4278102,0,-.42,-1.46,.51,.36,.54),ni(p,ls,[[0,-.2,-1.62,.26],[0,.23,-1.77,.16],[0,.6,-1.92,.088],[0,1.04,-1.96,.003]]),ni(p,13678203,[[0,.21,-1.17,.18],[0,.69,-1.26,.006]]);for(let w of[-1,1]){vt(p,Ui,w*.22,-.39,-1.905,.092,.073,.06),vt(p,2497828,w*.48,-.02,-1.26,.14,.108,.1),vt(p,16756267,w*.5,.01,-1.31,.089,.044,.067),vt(p,d,w*.43,.526,-.43,.14,.274,.13,-.28,-w*.4);for(let q=0;q<4;q++){let Y=-.88+q*.488;vt(f,2307403,w*.639,1.53,Y,.24,.535,.374),vt(f,11366960,w*.703,1.55,Y,.208,.461,.307),vt(f,5532547,w*.73,1.57,Y,.193,.43,.281),vt(f,on,w*.922,1.61,Y,.04,.065,.065)}Jt(p,ir,[w*.55,-.17,-1.07],[w*.53,.315,-.65],.083)}Jt(x,Ui,[0,0,0],[0,-.64,.21],.066,.036)}else{let q=function(Y){return Y%3?A:d};vt(f,d,0,1.32,.08,.65,c?.86:.67,1.18),vt(f,A,0,1.52,-.55,.72,.78,.78),vt(p,d,0,-.08,-.57,.66,.65,.6),vt(p,A,0,.3,-.5,.72,.54,.65);for(let Y=-3;Y<=3;Y++)bi(p,A,.175*Y,.18,-.93,.19,.38,.24);let w=cs(34);for(let Y of[-1,1])for(let D=0;D<29;D++){let me=w()*3.8-.61,Re=Y*(.33+w()*.31),Se=.137+.39*qt(me),xe=-.63-.345*et(me);Jt(p,q(D),[Re*.87,Se,xe],[Re*1.17,Se-.201-w()*.288,xe-.09],.133,.005,5)}for(let Y of[-1,1])if(vt(p,3283234,.418*Y,-.022,-1.011,.145,.104,.105),Jt(p,on,[.17*Y,.027,-1.175],[.56*Y,.134,-1.057],.029),c){for(let D=0;D<5;D++)Ct(p,14003546,(.138*D+.024)*Y,.626-.045*D,-.91,.002,.084,.48-.05*D,8,0,-Y*.17);for(let D=0;D<4;D++)vt(p,5321802,Y*(.747+D*.085),.146-D*.05,-.35,.244,.566-D*.054,.134)}if(a||c){let Y=c?on:8754861;for(let D=0;D<3;D++){st(p,Y,0,.48-D*.185,-1.093,.89-D*.23,.188,.085,-.12);for(let me of[-1,1])vt(p,on,me*(.37-D*.114),.46-D*.18,-1.151,.035,.035,.027)}st(p,c?16721204:on,0,.345,-1.177,.195,.195,.071,0,.785)}c||vt(p,l?9059381:3416888,0,-.31,-1.06,l?.37:.44,.256,.27);for(let Y of[-1,1])vt(p,Ui,.145*Y,-.31,-1.29,.067,.085,.04),vt(p,new Ze(4.8,.39,.016),.42*Y,-.046,-1.102,.069,.044,.048),bi(p,c?d:A,.67*Y,.099,-.39,c?.39:.22,c?.59:.14,.16),a?ni(p,ls,[[.45*Y,.25,-.64,.183],[.82*Y,.216,-.68,.131],[1.024*Y,.267,-.72,.098],[1.224*Y,.428,-.713,.068],[1.32*Y,.72,-.679,.009]]):ni(p,ls,[[.34*Y,-.43,-.89,.16],[.63*Y,-.5,-1.32,.124],[.788*Y,-.361,-1.525,.088],[(c?.944:.796)*Y,c?-.098:-.239,c?-1.86:-1.624,.054],[(c?1.037:.861)*Y,c?.31:-.03,c?-2:-1.69,.004]]);c&&ni(p,d,[[0,-.16,-.88,.34],[0,-.9,-1.38,.214],[0,-1.08,-1.82,.126],[0,-.84,-2.13,.12]]),Jt(x,Ui,[0,0,0],[0,-.66,.38],.062,.027)}for(let w of[-1,1])for(let q of o?[!1]:[!1,!0]){let Y=it(u,w*(o?.23:s?.29:.39),1.39,o?0:q?-.647:.72),D=it(Y),me=it(Y),Re=it(Y),Se=o?16756071:d,xe=o?.078:r?.226:s?.14:c?.26:.185;Jt(D,Se,[0,0,0],[0,-.77,0],xe*1.62,xe*.81),o||vt(D,q?d:b,0,-.21,0,xe*1.4,.39,xe*1.79),Jt(me,o?Se:c?d:A,[0,.035,0],[0,-1,0],xe*.87,xe*.71),s&&Jt(me,ls,[0,-.65,0],[0,-.98,0],.099,.102),Ct(Re,o?on:Ui,0,0,-.028,xe*.82,xe*1.07,.155),o&&bi(Re,on,0,0,-.15,.103,.105,.31),[D,me,Re].forEach(nt=>ii(nt)),g.push({hip:Y,upper:D,lower:me,foot:Re,front:q,off:o?w*bt*.5:(q?0:2.5)+w*.51})}let L=it(f,0,M,0);st(L,ir,0,.24,.09,1.04,.28,1.08);for(let w of[-1,1])st(L,T,.498*w,.076,.135,.083,.56,.958),st(L,ls,.545*w,-.12,.135,.016,.045,.934),st(L,ir,.55*w,.055,.423,.19,.369,.387),st(L,10834214,.559*w,.17,.422,.21,.17,.405),st(L,on,.67*w,.087,.422,.045,.093,.09);Jt(L,13404745,[-.52,.41,.51],[.52,.41,.51],.15);for(let w of[-1,1])Jt(L,Ui,[w*.33,.41,.51],[w*.385,.41,.51],.155);if(n)for(let w of[-1,1])for(let q=0;q<4;q++){let Y=w*(o?.535:r?.852:.686),D=.16+q*.22,me=-.12+q*.013;st(L,1389653,Y,me,D,.072,.64,.248,-.07),st(L,on,Y+w*.035,me-.257,D,.036,.04,.25,-.07),st(L,1351069,Y+w*.032,me-.16,D,.037,.07,.245,-.07),vt(L,on,Y+w*.053,me+.054,D,.044,.044,.044)}let N=it(m,0,M+.36,0),y=it(N),S=it(y),R=it(y,0,.72,.123),k=[];for(let w of[-1,1]){let q=it(N,.17*w,.07,0),Y=it(q,-.17*w,-.43,0);k.push(q),ni(Y,2696508,[[.17*w,.43,0,.192],[.546*w,.234,-.267,.151],[.587*w,-.147,-.046,.106]]),Jt(Y,ir,[.575*w,.028,-.16],[.591*w,-.27,-.026],.134,.106),vt(Y,Ui,.59*w,-.251,-.139,.137,.104,.222),st(Y,on,.592*w,-.26,-.205,.299,.056,.058),ii(q)}let X=s?676978:c?6432372:o?2112638:l?9837339:4399159;Ct(S,_p,0,.24,0,.299,.231,.554),Ct(S,9324075,0,.127,0,.29,.289,.12),Ct(S,X,0,.494,0,.418,.33,.43,8),Ct(S,T,0,.59,0,.23,.484,.264,8),Ct(S,ls,0,.477,0,.432,.471,.048,8);for(let w of[-1,1])st(S,ls,w*.099,.448,.349,.055,.294,.042,0,-w*.783);st(S,on,0,.573,.385,.13,.13,.035,0,.785);let z=c?10647369:l?7820634:o?3561076:4411750,W=it(S,0,1.033,-.067);vt(W,z,0,.023,0,.242,.296,.254),Ct(W,2432041,0,-.061,0,.247,.193,.251,14),Ct(W,on,0,.052,0,.256,.268,.032,14),Ct(W,z,0,-.159,-.025,.241,.182,.195,12),Ct(W,on,0,-.088,-.018,.25,.248,.021,12),st(W,new Ze(4,.171,.01),0,-.026,-.239,.32,.035,.049),st(W,on,0,-.026,-.272,.034,.154,.032);for(let w of[-1,1]){for(let q=0;q<3;q++)Ct(S,z,(.31+q*.031)*w,.637-q*.067,0,.156,.215,.136,10,0,-w*.235),Ct(S,on,(.323+q*.031)*w,.575-q*.067,0,.221,.216,.019,10,0,-w*.235),st(W,_p,w*(.047+.036*q),-.161,-.241+.012*q,.014,.102,.025);if(vt(W,on,.24*w,0,0,.048,.069,.068),!o)ni(W,c?on:ls,[[w*.19,.12,.01,.087],[w*.334,.22,.01,.061],[w*.414,.432,-.053,.006]]);else for(let q=0;q<4;q++)Jt(W,13863979,[w*.09,.199,0],[w*(.15+q*.061),.456-q*.044,.182],.058,.007)}if(c)for(let w=0;w<9;w++)Ct(W,on,.211*et(w*.698),.314,.211*qt(w*.698),.005,.092,.37);ni(R,T,[[0,0,0,.121],[-.235,.026,.53,.11],[-.44,-.084,.88,.083],[-.51,.061,1.274,.006]]),ni(R,X,[[0,0,0,.092],[-.117,-.085,.47,.077],[-.245,-.195,1.07,.008]]);let Z=it(y,-.307,.56,0),$=it(Z,.307,-.56,0);ni($,X,[[-.307,.56,0,.128],[-.419,.306,-.22,.121],[-.24,.328,-.49,.088]]),vt($,ir,-.246,.327,-.494,.1,.106,.124);let ce=it(y,.341,.565,0),ne=it(ce),V=it(ce,0,0,-.625),ae=it(ce,0,0,-.618);ni(ne,X,[[0,0,0,.13],[.144,-.166,-.286,.109],[.024,0,-.56,.083]]),vt(ne,ir,0,0,-.616,.113,.113,.121),Ct(V,ir,0,0,0,.05,.047,.468),Ct(V,on,0,.158,0,.146,.146,.059),Jt(V,on,[0,.163,.132],[0,-.151,.078],.028),ni(V,s?14744831:16758343,[[0,.185,0,.073],[0,1.253,.048,.068],[0,1.55,.182,.005]]);for(let w of[-1,1])Jt(V,z,[0,1.12,0],[.031*w,1.37,.056],.169,.114),Jt(V,z,[.046*w,1.08,.02],[w*.304,1.271,.021],.134,.09),Jt(V,16642510,[w*.221,1.006,.012],[w*.34,1.429,.011],.041,.036),vt(V,new Ze(4,.177,.008),0,1.166,-.137,.041,.069,.061);st(ae,Ui,0,.113,-.176,.123,.15,.555),st(ae,on,0,.185,-.197,.075,.043,.481),Ct(ae,7893879,0,.12,-.069,.106,.106,.18,8,bt*.5),[f,p,x,S,R,Z,ne,V,ae].forEach(w=>ii(w));let pe=c?1.35:r?1.12:l?.86:1;u.scale.setScalar(pe),t.contact(0,.024,0,3.55*pe,5.24*pe);let be=t.group.children.at(-1);h.add(be);let We=0;function Ce(w,q,Y=0,D=0,me=0,Re=1){We=w;let Se=.093*et(w*2+.65),xe=.095*qt(w);if(m.position.y=Se,m.rotation.x=xe*.56,p.rotation.x=.088*et(w+.35)-me*.33,x.rotation.x=.176*et(w*2),x.rotation.y=.258*et(w),R.rotation.set(.12*et(w*2),.156*qt(w)-q,.15),y.rotation.x=-.196+.084*et(w)-me*.28+D*.33,y.rotation.z=-q*.26,N.position.y=M+.365+.042*qt(2*w),ce.rotation.x=D?.04+D*.31:-.255+me*1.321,ce.rotation.y=D?0:-.96-me*.21,ce.rotation.z=0,y.rotation.y=0,V.rotation.z=-.53,V.rotation.x=-.38,ae.visible=D>0||o,V.visible=!ae.visible,Y>0){let nt=xn((Y-.16)/.62,0,1),De=et(bt*Y);y.rotation.y=Re*(nt-.52)*2.53*De,ce.rotation.y=-.75+(nt-.5)*1.49*De*Re,ce.rotation.x=.28*De,V.rotation.z=-1.43*De,V.rotation.x=-.79}for(let nt of g){let De=w+nt.off,rt=1.39+Se-nt.hip.position.z*m.rotation.x;nt.hip.position.y=rt;let It=-.69*et(De),St=rt-.085-Qt(0,qt(De))*.51,O=sr(St,It),C=-Math.atan2(It,St)+(nt.front?1:-1)*Math.acos(Xn(1,O/1.54)),K=-.77*qt(C),oe=-.77*et(C);nt.upper.rotation.x=C,nt.lower.position.set(0,K,oe),nt.lower.scale.y=sr(St+K,It-oe),nt.lower.rotation.x=-Math.atan2(It-oe,St+K),nt.foot.position.set(0,-St,It),nt.foot.rotation.x=-.52*Qt(0,qt(De))}}if(u.traverse(w=>{w.isMesh&&(w.material=ao,w.castShadow=s)}),!s){let w=it(u);bi(w,0,0,1.32,0,.556,.68,1.15),bi(w,0,0,o?2.51:1.56,-1.25,.48,.49,.65);for(let D of[-1,1])for(let me of o?[0]:[-.61,.61])Jt(w,0,[D*.33,1.26,me],[D*.35,.05,me+.12],.176,.11,4);let q=ii(w);q.material=new Xt({colorWrite:!1,depthWrite:!1}),q.castShadow=!0,q.layers.set(1);let Y=bi(N,0,0,.43,0,.469,.85,.41);Y.material=q.material,Y.castShadow=!0,Y.layers.set(1)}let Je=[],ue=[],H=be.material?.opacity;u.traverse(w=>{w.isMesh&&w.material===ao?Je.push(w):w.castShadow&&ue.push(w)});let ee;function se(w){w<1&&!ee&&(ee=ao.clone(),ee.onBeforeCompile=ao.onBeforeCompile,ee.transparent=!0,ee.forceSinglePass=!0),ee&&(ee.opacity=w);for(let q of Je)q.material=w===1?ao:ee;be.material&&(be.material.opacity=H*w);for(let q of ue)q.visible=w>.5}return Ce(0,0),{root:h,pose:Ce,fade:se,animal:u,spine:m,head:p,shadow:be,seat:(M+.365)*pe,rider:N,boots:k,left:Z,torso:y,arm:ce,gun:ae,blade:V,height:pe*(M+1.94),scale:pe}}var Ps=6632230,hs=15116109,Gu=12087607,co=3420999,Ma=11346234;function X_(i){let e=new En,t=i==="cart";if(i==="fence"){for(let r of[-1,1]){st(e,Ps,r*1.25,.61,0,.19,1.3,.22),st(e,hs,r*1.25,1.2,0,.22,.1,.25),st(e,Gu,0,.7+r*.25,.116,3,.19,.142,0,r*.055);for(let o of[.45,.95])vt(e,co,r*1.25,o,.21,.048,.048,.03)}st(e,Ma,0,.68,.234,.64,.64,.05,0,bt/4);for(let r of[-1,1])st(e,16768925,0,.68,.27,.51,.09,.04,0,r*.785)}else{for(let r of[-1,1])if(st(e,Ps,r*.99,1,0,.1,t?1.04:2.45,.13),t)for(let o of[-.58,.58]){let a=it(e,r*1.12,.46,o);for(let l=0;l<6;l++)st(a,Ps,0,0,0,.09,.9,.068,l*.524);let c=new lt(new Ii(.44,.073,6,14));a.add(c),c.userData.color=co,c.rotation.y=1.571,vt(a,hs,0,0,0,.14,.125,.125)}for(let r=0;r<4;r++)st(e,r%2?Ps:Gu,0,.5+.161*r,0,2.19,.15,t?1.7:.94);if(t){for(let r=-1;r<=1;r++)for(let o=0;o<3;o++)st(e,hs,r*.53,1.1+o*.132,-.21*o,.48,.132,.88),st(e,16769674,r*.53,1.16+o*.132,-.21*o,.42,.032,.8);for(let r of[-.72,.72])st(e,co,r,.82,.86,.12,.74,.06)}else{for(let r=-4;r<=4;r++){let o=r%2?16770206:13445185;st(e,o,r*.29,2.13,0,.3,.12,1.84,.27),st(e,o,r*.29,1.77,.86,.294,.27,.061),vt(e,o,r*.29,1.64,.86,.15,.116,.043)}for(let r=-4;r<=4;r++)for(let o=0;o<3;o++)vt(e,r<0?16140316:7908393,r*.21,1.11,.235*o-.24,.118,.126,.115)}}let s=ii(e);return s.castShadow=!0,s.receiveShadow=!0,s}function yp(i){let e=it(i.spine,0,2.24,.13),t=[];st(e,Ps,0,.08,0,3.06,.21,1.43);for(let n of[-1,1]){let s=it(e,n*1.05,.14,0);for(let o of[-1,1])st(s,hs,o*.42,.35,0,.07,.71,.08),st(s,Ma,o*.42,.31,-.27,.18,.48,.044);st(s,co,0,.28,-.16,.94,.16,.39);for(let o of[-.4,-.94])Ct(s,hs,0,.34,o,.18,.18,.093,12,bt/2);Ct(s,co,0,.34,-.59,.142,.142,.81,12,bt/2),Ct(s,1249049,0,.34,-.997,.105,.105,.028,10,bt/2),Jt(s,Ps,[n*.4,0,.39],[n*.4,1.99,.39],.044),st(s,Ma,n*.4,1.64,.75,.07,.52,.91,.13),Ct(s,hs,n*.4,2.07,.39,.006,.095,.2),ii(s);let r=it(e,n*1.04,.72,.25);Ct(r,2897743,0,.24,0,.21,.16,.52),vt(r,co,0,.65,0,.197,.24,.193),st(r,hs,0,.62,-.172,.31,.05,.053),vt(r,Ma,0,.86,.07,.057,.15,.155);for(let o of[-1,1])Jt(r,hs,[o*.14,.36,0],[o*.09,.346,-.36],.069);for(let o of[-1,1])Jt(r,Ps,[0,.34,-.37],[0,.34+o*.38,-.19],.037),Jt(r,16767621,[0,.34,-.075],[0,.34+o*.38,-.19],.009);ii(r),t.push(r)}return n=>{e.visible=n.hp>0,t[0].visible=n.hp>15,t[1].visible=n.hp>8;for(let s=0;s<2;s++)t[s].rotation.x=.12*et(n.age*6+s)+(n.volley>1.28&&n.archer===2*s-1?-.46:0)}}function bp(i){let e={},t=[],n=[],s=new Cn,r=new Gn({vertexColors:!1}),o=new li(s,r,100),a=new jt;o.frustumCulled=!1,o.count=0,i.add(o);let c=it(i),l=new Xt({color:16761700}),h=new lt(new Ii(.66,.036,6,32),l);c.add(h);let u=Array.from({length:15},()=>{let g=new lt(new Kn(.028,.028,1,5),l);return c.add(g),g}),m=_t(0,1,0);function f(g){for(let d=0;d<22;d++){let A=Math.random();n.push({x:g.x+Math.random()*1.8-.9,z:-g.d,y:Math.random()*1.6+.3,vx:(Math.random()-.5)*11,vy:Math.random()*7,vz:Math.random()*9,life:.72,sz:A*.7+.24,c:g.kind==="cart"&&d%2?hs:g.kind==="stall"&&d%3===1?Ma:d%2?Ps:Gu})}n.length>100&&n.splice(0,n.length-100)}function p(){t.forEach(g=>g.visible=!1),o.count=0,n.length=0,c.visible=!1}function x(g,d,A){t.forEach(T=>T.visible=!1);for(let T of g.props){if(T.broken)continue;let b=t.find(M=>!M.visible&&M.name===T.kind);b||(e[T.kind]??=X_(T.kind),b=e[T.kind].clone(),b.name=T.kind,t.push(b),i.add(b)),b.visible=!0,b.position.set(T.x,0,-T.d),b.rotation.y=T.x>0?-.135:.135}o.count=0;for(let T=n.length-1;T>=0;T--){let b=n[T];if((b.life-=d)<=0){n.splice(T,1);continue}b.x+=d*b.vx,b.y+=d*b.vy,b.z+=d*b.vz,b.vy-=d*18,b.y<.04&&(b.y=.04,b.vy*=-.4),a.position.set(b.x,b.y,b.z),a.rotation.set(b.vx*b.life,b.vz*b.life,b.vz*2*b.life),a.scale.set(b.sz,.12,.12).multiplyScalar(Math.min(1,b.life*4)),a.updateMatrix(),o.setMatrixAt(o.count,a.matrix),o.setColorAt(o.count++,new Ze(b.c))}if(o.count&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0),c.visible=!!g.rope,c.visible){let{f:T,age:b}=g.rope,M=xn(b/.145,0,1),L=A.actor.localToWorld(_t(.147,.29,.41)),N=L.clone().lerp(_t(T.x,T.type==="mammoth"?3.59:2.46,-T.d),M);N.y+=et(M*bt)*1.4,h.position.copy(N),h.rotation.set(bt*.45,.09,b*3),h.scale.setScalar(1+.4*et(M*bt));let y=L;u.forEach((S,R)=>{let k=(R+1)/u.length,X=L.clone().lerp(N,k);X.y-=et(bt*k)*(.13+.45*(1-M)),X.x+=et(bt*k)*et(b*22+k*6)*.13,S.position.copy(y).lerp(X,.5),S.scale.y=y.distanceTo(X)+.009,S.quaternion.setFromUnitVectors(m,X.clone().sub(y).normalize()),y=X})}}return p(),{smash:f,reset:p,update:x}}var{abs:rr,hypot:Kc,sign:Hu,min:Mp,max:Xu,sin:xb}=Math,or=(i,e,t)=>Xu(e,Mp(i,t)),qu=[["King\u2019s Cut","Tight packs \xB7 faster attacks"],["Silk Market","Treasure wagons \xB7 smash for gold"],["Iron Hills","Armored riders \xB7 double bounty"]];function Sp(i,e){i.route=e,i.rope=null,i.ropeCool=0,i.flying=[],i.props=[],i.nextProp=i.distance+(i.mount==="bird"?77:25),i.propNumber=0;let t=i.seed+313*i.wave+977*e>>>0;if(i.roadRandom=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,e===0)for(let n of i.queue){let s=i.gap?3.6:0;n.at=s+(n.at-s)*.67}if(e===2)for(let[n,s]of i.queue.entries())n%2&&s.type!=="mammoth"&&(s.type=n%4===1?"bull":"rhino")}function Wu(i,e){if(e.broken)return;e.broken=!0;let t=e.kind==="cart"?250:e.kind==="stall"?90:40;i.score+=t,i.emit("smash",e,t)}function wp(i,e,t){let n=i.foes.filter(r=>r!==e&&r.hp>0&&r.state!=="loop"&&r.d>=e.d-.65&&Kc(r.x-e.x,r.d-e.d)<6.5).sort((r,o)=>Kc(r.x-e.x,r.d-e.d)-Kc(o.x-e.x,o.d-e.d))[0];n&&(e.throwX=or(n.x-e.x,-5.6,5.6),e.throwD=or(n.d-e.d,1,6.3)),t==="lasso"&&!n&&(e.throwX=Hu(e.x-i.x||1)*2.6,e.throwD=2),i.flying.push({f:e,age:0,dx:e.throwX??(Hu(e.x-i.x)||1)*2,dz:e.throwD??(t==="dash"?5:2.7)});let s=i.flying.filter(r=>r.age===0);if(s.length>1){s.sort((a,c)=>a.f.x-c.f.x||a.f.id-c.f.id);let r=s.reduce((a,c)=>a+c.f.x,0)/s.length,o=Math.min(2.45,7.6/(s.length-1));s.forEach((a,c)=>{let l=r+(c-(s.length-1)/2)*o;a.dx=a.f.throwX=or(l-a.f.x,-3.5,3.5)})}}function q_(i,e){let t=e.x-i.x,n=i.props.find(s=>!s.broken&&rr(s.d-e.d)<3.3&&rr(s.x-e.x)<4.4);n&&(e.x=n.x,e.d=n.d,Wu(i,n)),i.rope=null,i.emit("snap",e),i.damage(e,e.type==="mammoth"?5:9,"lasso"),e.hp>0&&(e.state="approach",e.d=Xu(4,e.d+1.6),e.x=or(e.x+Hu(t||1)*1.5,-5,5))}function Tp(i,e,t){if(i.ropeCool=Xu(0,i.ropeCool-e),i.distance>=i.nextProp&&!i.clear){let r=i.propNumber++,o=i.roadRandom(),a=(r%2?-1:1)*(i.roadRandom()>.5?1:-1),c=i.route===1&&r%2===0?"cart":o<.45?"fence":"stall";i.props.push({x:a*(c==="cart"?1.6:2.68+i.roadRandom()*1.74),at:i.distance+34,d:34,kind:c,width:c==="fence"?1.6:1.35}),i.nextProp=i.distance+(i.route===1?14:21)+i.roadRandom()*10}for(let r of i.props)r.kind==="cart"&&(r.at+=e*3),r.d=r.at-i.distance,!(r.broken||r.d<-1)&&(i.active&&i.inReach(r)||r.d<1.6&&rr(r.x-i.x)<r.width+.49&&!(i.mount==="bird"&&i.dash))&&Wu(i,r);if(i.props=i.props.filter(r=>!r.broken&&r.d>-5),t.lasso&&!i.rope&&!i.ropeCool&&!i.leap){let r=i.target;r&&r.d<=15&&(i.rope={f:r,age:0,x:r.x,d:r.d},i.ropeCool=i.perks.rope?1.675:3.35,i.emit("rope",r))}let n=i.rope;if(n){let r=n.f;if(r.hp<=0||i.leap||r.state==="loop")i.rope=null;else{n.age+=e;let o=i.x+or(i.v*.52,-4.4,4.4);n.age>.14&&(r.x+=or(o-r.x,-2.4,2.4)*e*5,r.x=or(r.x,-5.5,5.5),r.d+=(3.5-r.d)*e*4,(i.props.some(a=>rr(a.d-r.d)<1.4&&rr(a.x-r.x)<a.width)||n.age>=1.48||!t.lasso&&n.age>.44)&&q_(i,r))}}let s=i.flying;i.flying=[];for(let r of s){r.age+=e;let o=Mp(1,r.age/.54),a=r.f.x+r.dx*o,c=r.f.d+r.dz*o;if(r.age<.19){i.flying.push(r);continue}let l=i.foes.find(u=>u.hp>0&&u.state!=="loop"&&Kc(u.x-a,u.d-c)<1.68);if(l){i.score+=125,i.emit("pileup",l),i.damage(l,9,"collision");continue}let h=i.props.find(u=>!u.broken&&rr(u.x-a)<u.width&&rr(u.d-c)<1.3);h?Wu(i,h):r.age<.6&&i.flying.push(r)}}function Ep(i,e,t){if(e.state==="loop"||e.state==="charge"||e.d<4||(e.volley=(e.volley??1.08)-t,e.volley>0))return;let n=e.archer===1?-1:1;if(e.archer=n,e.volley=e.hp>15?1.47:1.95,e.hp<=8||n<0&&e.hp<=15)return;let s=e.x+n*1.53;i.shots.push({x:s,d:e.d,dx:(i.x-s)/e.d,arrow:!0,start:e.d}),i.emit("arrow",e,n)}var ar=[{name:"Ember Pass",count:4},{name:"Briar Wood",count:6},{name:"Devil\u2019s Bend",count:8},{name:"Broken Gate",count:10},{name:"Siege Crossing",siege:!0,packs:["m","a","b"],interval:3},{name:"Hawkwind Ridge",packs:["aa","b","aa","t","aab"],interval:2.45},{name:"Horn Valley",packs:["rt","br","tt","rb","tr"],interval:2.65},{name:"Stampede Run",packs:["bbb","bab","bbb","brb"],interval:2.85},{name:"The Iron Guard",packs:["ra","tr","aa","rt","ab","rr"],interval:2.22},{name:"The Mammoth King",siege:!0,packs:["ta","rb","m","aa"],interval:2.58}],lr=ar.length,Y_={a:"bird",b:"boar",r:"rhino",t:"bull",m:"mammoth"};function Ap(i,e){let t=ar[i-1],n=[];if(t.packs){let s=e()<.5?1:-1;t.packs.forEach((r,o)=>{let a=o%2?s:-s;for(let c=0;c<r.length;c++){let l=Y_[r[c]],h=l==="mammoth",u=r.length===1?1:c-(r.length-1)/2,m=h?0:a*u*((r.length===2?4.4:2.5)+e()*.83);n.push({at:o*t.interval+c*.14,type:l,x:m,d:h?19:18+e()*4+c*.9})}})}else{let s=e()>.5?1:-1;for(let r=0;r<t.count;r++){let o=e(),a=r===0&&i===1?"boar":r===1?"bird":r===2?"bull":o<.33?"bird":o<.67?"bull":"boar";i>=2&&r===3&&(a="rhino"),n.push({at:r*(2.65-.36*i)-(i>1&&r%2?.8:0),type:a,x:s*(r%2?1:-1)*(.84+e()*2.14),d:r===0?16:19+e()*5})}}return n}var{min:jc,max:Ds,abs:Ni,sin:Cp,cos:Mb,hypot:Sa,exp:Z_}=Math,cr=(i,e,t)=>Ds(e,jc(t,i)),Rp={boar:{hp:3,speed:5.5,reach:1.15},bird:{hp:3,speed:4.5,reach:.93},bull:{hp:7,speed:4.3,reach:1.43},rhino:{hp:8,speed:5.1,reach:1.62},mammoth:{hp:30,speed:3.9,reach:2.2}},wa={horse:{name:"Horse",action:"Dash",hint:"Dash through riders",speed:8.3,cool:4.4,time:.48,power:8,width:2.85,range:5},boar:{name:"Boar",action:"Rush",hint:"Rapid repeat rush",speed:9.6,cool:2.05,time:.39,power:8,width:2.55,range:5},bird:{name:"Ostrich",action:"Leap",hint:"Vault over danger",speed:10.5,cool:3.1,time:.84,power:9,width:2.8,range:5},bull:{name:"Bull",action:"Gore",hint:"Wide horn sweep",speed:8,cool:3.7,time:.57,power:11,width:4.6,range:5.2},rhino:{name:"Rhino",action:"Ram",hint:"Plow through a line",speed:7.3,cool:4.6,time:.95,power:17,width:3.15,range:6.5},mammoth:{name:"Mammoth",action:"Stomp",hint:"Crush nearby riders",speed:6.8,cool:4.9,time:.69,power:20,width:7.2,range:10}},ho=.52,Yu=2.25,J_=[["Ricochet","Shots bounce to a second rider.","bounce"],["Sun blade","Swing farther and hit twice as hard.","saber"],["Thunder hooves","Dash twice as often and do double damage.","thunder"],["Twin barrels","Every shot deals double damage.","twin"],["Quick draw","Faster fire and half the reload time.","quick"],["Firestorm","A takedown blasts nearby riders.","blast"],["Trail doctor","Add a heart and restore all health.","heal"],["Fast rope","Recover your lasso twice as fast.","rope"],["Chain reaction","Combos last twice as long.","chain"],["Iron will","Double protection after taking a hit.","shield"],["Whirlwind","Your saber deflects incoming shots.","guard"]],Qc={sit:{label:"SWING",duration:.64,begin:.12,end:.45,power:7,radius:4.5,fire:1},stand:{label:"CHOP",duration:.87,begin:.335,end:.59,power:13,radius:6.3,fire:1.21},hang:{label:"SLICE",duration:.48,begin:.1,end:.348,power:6,radius:5.35,fire:.71}},eh=class{constructor(e,t){this.seed=e,this.emit=t,this.r=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,Object.assign(this,{mount:"horse",offer:null,leap:null,steals:0,x:0,v:0,time:0,distance:0,health:5,life:5,score:0,wave:0,kills:0,ammo:6,fire:0,reload:0,swing:0,stance:"sit",requested:"sit",flank:1,dash:0,cool:0,immune:0,foes:[],shots:[],perks:{},combo:0,chain:0,uid:0}),this.next()}next(e=-1){this.offer=this.leap=null,this.wave++,this.mode="run",this.elapsed=0,this.clear=0;let t=this.wave;if(this.ammo=6,this.reload=this.fire=this.cool=this.dash=this.immune=this.swing=0,this.health=jc(this.life,this.health+(t>1?1:0)),this.queue=Ap(t,this.r),this.gap=this.mount==="bird"?this.distance+31:null,this.crossing=null,this.gap)for(let n of this.queue)n.at+=3.6;if(this.mount==="rhino"&&!ar[t-1].siege)for(let n=0;n<3;n++)Object.assign(this.queue[n],{at:0,x:cr(this.x+(n-1)*1.25,-5,5),d:10+n*4.25});Sp(this,e),this.count=this.queue.length,this.done=0,this.emit("wave",t)}spawn({type:e,x:t,d:n}){let s=Rp[e],r=s.hp+(e==="mammoth"?this.wave===lr?18:0:this.wave>=7?2:this.wave>=4?1:0),o={id:this.uid++,x:t,d:n,type:e,hp:r,life:r,state:"approach",t:0,age:0,cool:0,flash:0,lane:t,side:Math.sign(t)||1,reach:s.reach};this.foes.push(o),this.emit("spawn",o)}hurt(){this.leap||this.immune>0||this.dash>0||this.mode!=="run"||(this.health--,this.immune=this.perks.shield?2.5:1.25,this.combo=0,this.emit("hurt"),this.health<=0&&(this.mode="lost",this.emit("lost")))}damage(e,t,n){if(!(e.hp<=0||e.state==="loop")&&(e.hp-=t,e.flash=.115,this.emit("hit",e,t,n),e.hp<=0)){this.done++,this.kills++,this.combo=this.chain>0?jc(this.combo+1,5):1,this.chain=this.perks.chain?6.2:3.1;let s=(e.type==="mammoth"?1e3:100)*this.combo;if(this.route===2&&(e.type==="rhino"||e.type==="bull")&&(s*=2),this.rope?.f===e&&(this.rope=null),wp(this,e,n),this.score+=s,this.emit("kill",e,s,n),this.done===this.count&&!this.queue.length)this.offer=null,this.emit("finisher",e,s,n);else if(e.state!=="loop"&&e.type!==this.mount&&!this.leap&&(!this.offer||this.time>=this.offer.until)){let r=Ni(this.x)>3.8?-Math.sign(this.x):Math.sign(e.x-this.x)||1,o=this.time+cr(.36+e.d*.023,.38,.88);this.offer={foe:e,type:e.type,side:r,start:this.time,ready:o,until:o+Yu}}if(this.perks.blast){this.emit("boom",e);for(let r of this.foes)Sa(r.x-e.x,r.d-e.d)<6.8&&this.damage(r,3,"blast")}}}get style(){return Qc[this.stance]}get radius(){return this.style.radius*(this.perks.saber?1.3:1)}get active(){let e=this.style.duration-this.swing;return e>this.style.begin&&e<this.style.end}get phase(){return this.swing?1-this.swing/this.style.duration:0}inReach(e){let t=e.x-this.x;return this.stance==="stand"&&Ni(t)>1.64||this.stance==="hang"&&(t*this.flank<-.92||e.d>3.5)?!1:Sa(t,e.d)<this.radius&&e.d>-.95}changeStance(e){!Object.hasOwn(Qc,e)||this.clear||this.mode!=="run"||(this.requested=e,this.swing||this.settle())}settle(){if(this.stance=this.requested,this.stance==="hang"){let e=null,t=1/0;for(let n of this.foes){if(n.hp<=0||n.d<-.95||n.state==="loop")continue;let s=Sa(n.x-this.x,n.d);s<t&&(e=n,t=s)}e&&Ni(e.x-this.x)>.32&&(this.flank=Math.sign(e.x-this.x))}}get beast(){return wa[this.mount]}get edge(){return this.gap===null?1/0:this.gap-this.distance}get duration(){return this.beast.cool*(this.perks.thunder?.5:1)}get available(){return this.mode==="run"&&!this.clear&&this.offer&&this.time>=this.offer.ready&&this.time<this.offer.until?this.offer:null}steal(){let e=this.available;return e?(this.leap={...e,from:this.mount,start:this.time},this.offer=null,this.dash=this.swing=this.fire=0,this.emit("vault",e),!0):!1}get target(){let e=null,t=1/0;for(let n of this.foes)if(n.hp>0&&n.d>=-.55&&n.d<=22){let s=Sa(n.d,2*(n.x-this.x))-(n.state==="wind"?3:0);s<t&&(t=s,e=n)}return e}fireGun(){this.fire=(this.perks.quick?.23:.363)*this.style.fire,this.ammo--,this.ammo||(this.reload=this.perks.quick?.92:1.84);let e=this.target;if(this.emit("fire",e),!e)return;let t=e.type==="bull"||e.type==="mammoth"||e.type==="rhino";if(this.damage(e,(t&&this.stance!=="stand"?.5:1)*(this.perks.twin?2:1),"gun"),this.perks.bounce){let n=this.foes.find(s=>s!==e&&s.hp>0&&s.d>-.5&&Sa(s.d-e.d,s.x-e.x)<14);n&&(this.emit("ricochet",e,n),this.damage(n,1,"gun"))}}startWind(e){e.state="wind",e.t=e.wait=e.type==="mammoth"?1.16:e.type==="bird"?1.04:Ds(.6,.94-.05*this.wave),e.lane=this.x,this.emit("warn",e)}tick(e,t){if(this.mode!=="run")return;this.time+=e,this.elapsed+=e;let n=this.perks;for(this.offer&&this.time>=this.offer.until+.38&&(this.offer=null),this.leap&&this.time-this.leap.start>=ho&&(this.mount=this.leap.type,this.steals++,this.leap=null,this.cool=0,this.immune=Ds(this.immune,.36),this.emit("mounted",this.mount));this.queue.length&&this.elapsed>=this.queue[0].at;)this.spawn(this.queue.shift());for(let a of["immune","cool","fire","dash","chain"])this[a]=Ds(0,this[a]-e);this.reload>0&&(this.reload-=e)<=0&&(this.ammo=6,this.emit("load"));let s=(t.move||0)*(this.dash>0?12:this.beast.speed);this.v+=(s-this.v)*(1-Z_(-15*e)),this.x=cr(this.x+this.v*e,-5.43,5.43);let r=this.gap!==null&&!this.crossing;if(r&&this.edge<14&&(this.edge<=2.7||t.dash)){let a=this.edge>2.7&&t.dash;this.crossing=a?"manual":"auto",this.emit("crossing",a)}if((r?this.crossing:t.dash)&&!this.cool&&!this.leap){this.dash=this.beast.time,this.cool=this.duration,this.emit("dash");for(let a of this.foes)a.rammed=!1}if(this.distance+=(this.dash>0?30:12)*e,this.crossing&&this.edge<-8&&this.crossing!=="landed"&&!this.dash&&(this.crossing==="manual"&&(this.score+=300,this.emit("bonus",300)),this.crossing="landed",this.cool=0),this.crossing==="landed"&&this.edge<-22&&(this.gap=null),this.swing>0&&(this.swing=Ds(0,this.swing-e)),this.swing||this.settle(),t.swing&&!this.swing&&!this.leap){this.swing=this.style.duration,this.emit("swing");for(let a of this.foes)a.cut=!1}t.shoot&&!this.leap&&!this.fire&&this.ammo>0&&(!this.swing||this.swing<.15)&&this.fireGun(),Tp(this,e,t);let o=this.active;for(let a of this.foes){if(a.hp<=0)continue;let c=a.type==="bird",l=a.type==="mammoth";if(a.age+=e,a.t-=e,a.flash=Ds(0,a.flash-e),this.rope?.f!==a){if(l&&Ep(this,a,e),a.state==="approach"){a.d-=e*(Rp[a.type].speed+jc(this.wave,8)*.34),l&&a.d>9&&(a.x=3.35*Cp(a.age*1.42));let h=cr(this.x+a.side*(c?2.3:1.26)*Cp(a.age*1.4+a.id)-a.x,-3,3),u=0;for(let m of this.foes)if(m!==a&&m.hp>0&&m.state!=="loop"){let f=a.x-m.x,p=Ni(a.d-m.d);Ni(f)<2.84&&p<6.3&&(u+=(Math.sign(f)||(m.id>a.id?-1:1))*(2.84-Ni(f))*(1-p/6.3)*2.56)}a.x=cr(a.x+e*cr(h+u,-4,4),-5.5,5.5),a.d<=(c?10.8:l?7.8:5.55)&&this.startWind(a)}else if(a.state==="wind"){if(a.t<=0&&(a.state="charge",a.start=a.d,a.startX=a.x,a.t=0,c||l)){for(let h of l?[-2.85,0,2.85]:[0]){let u=a.x+Math.sign(h)*(l?1.31:0);this.shots.push({x:u,d:a.d,dx:(a.lane+h-u)/Ds(.1,a.d),cannon:l,start:a.d})}this.emit("enemyFire",a)}}else a.state==="charge"?(a.d-=e*(c?10:l?9:12),a.x=a.lane+(a.startX-a.lane)*Ds(0,a.d/a.start),a.d<-2.7&&(a.state="loop",a.t=.88)):a.t<=0&&(a.x=cr(this.x+a.side*3.5,-5.4,5.4),a.d=17+this.r()*3,a.state="approach");if(a.hp>0&&this.dash>0&&a.state!=="loop"){this.mount==="rhino"&&(a.state==="approach"||a.state==="wind")?a.d-=e*21:a.state==="approach"&&(a.d-=e*15);let h=this.mount==="mammoth";!a.rammed&&a.d<this.beast.range&&a.d>-2&&Ni(a.x-this.x)<this.beast.width&&(!h||this.dash<.39)&&(a.rammed=!0,this.damage(a,this.beast.power*(n.thunder?2:1),"dash"))}a.hp>0&&o&&!a.cut&&this.inReach(a)&&(a.cut=!0,this.damage(a,this.style.power*(n.saber?2:1),"saber"),a.hp>0&&a.d>0&&(a.d+=l?2.1:3.4,a.state="approach",this.emit("stun",a))),a.hp>0&&a.state==="charge"&&a.d<1.15&&a.d>-.79&&Ni(this.x-a.lane)<a.reach&&this.hurt()}}this.foes=this.foes.filter(a=>a.hp>0);for(let a of this.shots)a.d-=e*13,a.x+=e*13*a.dx,o&&n.guard&&a.d<this.radius&&Ni(a.x-this.x)<3&&(a.d=-3,this.emit("parry",a)),a.d<.66&&a.d>-.3&&Ni(a.x-this.x)<.9&&(this.hurt(),a.d=-3);if(this.shots=this.shots.filter(a=>a.d>-.5),this.mode==="run"&&!this.foes.length&&!this.queue.length&&(this.clear+=e)>1.02){this.shots=[],this.mode=this.wave===lr?"won":"pick";let a=J_.filter(c=>!this.perks[c[2]]);for(this.choices=[];a.length&&this.choices.length<3;)this.choices.push(a.splice(Math.floor(this.r()*a.length),1)[0]);this.emit(this.mode)}}choose(e,t=-1){if(this.mode!=="pick"||!this.choices[e])return;let n=this.choices[e][2];this.perks[n]=!0,n==="heal"&&(this.life++,this.health=this.life),this.next(t)}};var In=i=>document.getElementById(i),th=["#ff857a","#72ddff","#95f4aa","#ffd574"];function Ip({scene:i,kit:e,show:t,dialog:n,start:s,home:r,fx:o,event:a,place:c,streak:l,road:h}){let u=null,m=null,f=0,p=null,x=0,g="",d={},A={},T=0,b=0,M=!1,L=!1,N=[];function y(){u?.terminate(),u=null,f++,clearTimeout(p),M=!1,L=!1,m&&m.winner==null&&k("leave").catch(()=>{}),m=null,g="",x=0,d={},A={},T=0;for(let V of N)V&&(V.root.visible=!1,V.tag.remove());In("standings").hidden=!0}function S(){y(),t("club"),n("RACE NIGHT",'<p>2\u20134 players \xB7 First to 720 m wins.</p><p>Knock rivals back, rope the leader and dash through barriers. Three hits cost you a second.</p><div id="notice"></div>',[["HOST RACE","big",()=>X("create")],["JOIN WITH CODE","pick join",R],["BACK","plain",r]])}function R(){n("JOIN RACE",'<p>Get the five-character code from your host.</p><input id="code" aria-label="Room code" maxlength="5" autocomplete="off" autocapitalize="characters" placeholder="CODE"><div id="notice"></div>',[["JOIN","big",()=>X("join",In("code").value.toUpperCase().trim())],["BACK","plain",S]]),In("code").focus()}In("race").onclick=S;async function k(V,ae){let pe={op:V,code:ae||m?.code,key:m?.key};V==="sync"&&M&&(pe.input={...d,...A},A={});let be=await fetch("/api/race",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(pe),signal:AbortSignal.timeout(6500)});if(!be.headers.get("content-type")?.includes("application/json"))throw Error("Race server unavailable");let We=await be.json();if(We.error)throw Error(We.error);return We}async function X(V,ae){if(L)return;if(V==="join"&&!/^[A-Z2-9]{5}$/.test(ae)){In("notice").textContent="Enter all five characters.";return}L=!0;let pe=f;In("notice")&&(In("notice").textContent="Connecting\u2026");try{let be=await k(V,ae);if(pe!==f)return;m=be,b=performance.now(),W()}catch(be){f===pe&&In("notice")&&(In("notice").textContent=be.message)}finally{f===pe&&(L=!1)}}function z(){let V=m,ae=V.host===V.id,pe=V.players.map(We=>We.id).join("")+":"+V.host;if(g===pe)return;g=pe;let be=[];ae&&V.players.length>1&&be.push(["START RACE","big",()=>{clearTimeout(p),Z("start")}]),be.push(["LEAVE ROOM","plain",r]),n("ROOM "+V.code,'<p>Share the game link and this room code.</p><div id="grid">'+V.players.map(We=>'<b style="color:'+th[We.id]+'">'+We.name+(We.id===V.id?" \xB7 You":"")+(We.id===V.host?" \u2605":"")+"</b>").join("")+'</div><p id="notice">'+(ae?V.players.length===1?"Waiting for riders\u2026":"Ready to race":"Waiting for the host\u2026")+"</p>",be)}function W(){let V=m;if(V.winner!=null){let ae=V.players.find(pe=>pe.id===V.winner);t("results"),n(V.id===V.winner?"VICTORY":ae.name.toUpperCase()+" WINS","<p>720 m \xB7 Race complete</p>"+V.players.slice().sort((pe,be)=>pe.id===V.winner?-1:be.id===V.winner?1:be.d-pe.d).map((pe,be)=>'<p style="color:'+th[pe.id]+'">'+(be+1)+" \xB7 "+pe.name+(pe.id===V.id?" (you)":"")+" \xB7 "+Math.min(V.finish,Math.floor(pe.d))+" m</p>").join(""),[["NEW ROOM","big",()=>{r(),S()}],["MENU","plain",r]]),u?.terminate(),u=null,M=!1,o(V.id===V.winner?"won":"lost");return}if(!V.start)z();else if(!M){M=!0;let ae=s(V.seed,!0);ae.racing=!0,ae.queue=[],ae.life=ae.health=3,ae.count=V.finish,ae.foes=[],ae.x=V.players.find(pe=>pe.id===V.id).x,In("standings").hidden=!1;try{let pe=u=new Worker("/race-sync.js");pe.onmessage=({data:be})=>{if(pe===u){if(be.error){r(),S(),In("notice").textContent=be.error;return}m=be.view,b=performance.now(),m.winner!=null&&W()}},pe.onerror=()=>{u===pe&&(pe.terminate(),u=null,Z("sync"))},pe.postMessage({room:{key:V.key,code:V.code}})}catch{u=null}}clearTimeout(p),u||(p=setTimeout(()=>Z("sync"),M?103:850))}async function Z(V){let ae=f,pe=++T;try{let be=await k(V);if(ae!==f||pe!==T)return;m=be,b=performance.now(),W()}catch(be){if(ae!==f||pe!==T)return;if(["Rejoin the room","Room unavailable or expired"].includes(be.message)){r(),S(),In("notice").textContent=be.message;return}In("notice")&&(In("notice").textContent=be.message),p=setTimeout(()=>Z("sync"),650)}}function $(V){if(!N[V]){let ae=lo(i,["bull","bird","boar","rhino"][V],e),pe=document.createElement("b");pe.className="rival",pe.style.color=th[V],N[V]={...ae,tag:pe}}return N[V]}function ce(V,ae,pe,be){let We=m,Ce=We.players.find(q=>q.id===We.id),Je=(performance.now()-b)/1e3,ue=(We.start-We.now)/1e3-Je;d={...pe,stance:V.requested};for(let q of["swing","shoot","dash","lasso"])be[q]&&(A[q]=!0);u&&(u.postMessage({controls:d,taps:A}),A={});let H=1-Math.exp(-ae*14),ee=q=>q.d+(ue>=0||q.stun?0:Math.min(.23,Je)*(q.dash>3.4?30:13));V.time+=ae,V.elapsed+=ae,V.x+=(Ce.x-V.x)*H+(!Ce.stun&&ue<=0?pe.move*ae*4:0),V.x=xn(V.x,-5.4,5.4),V.distance+=(ee(Ce)-V.distance)*H,V.done=V.distance,V.v=8*pe.move,V.health=Ce.hp,V.ammo=Ce.ammo,V.stance=Ce.stance,V.dash=xn(Ce.dash-3.4-Je,0,.48),V.cool=Math.max(0,Ce.dash-Je),V.ropeCool=Math.max(0,Ce.rope-Je),V.swing=Math.max(0,Ce.swing-Je),V.fire=Math.max(0,Ce.gun-Je),V.immune=Ce.stun>0?1.1:0,V.props=We.gates.filter(q=>!q.broken&&q.d>V.distance-4&&q.d<V.distance+50).map(q=>({kind:"fence",x:q.x,d:q.d-V.distance}));let se=We.players.filter(q=>!q.left).sort((q,Y)=>Y.d-q.d);V.rank=se.indexOf(Ce)+1,V.total=se.length;for(let q of N)q&&(q.root.visible=!1,q.tag.hidden=!0);for(let q of se){if(q===Ce)continue;let Y=$(q.id),D=ee(q)-V.distance;Y.tag.isConnected||In("pops").append(Y.tag),Y.root.visible=D>=-2&&D<46,Y.tag.hidden=!Y.root.visible,Y.root.visible&&(Y.root.position.x+=(q.x-Y.root.position.x)*H,Y.root.position.z+=(-D-Y.root.position.z)*H,Y.root.rotation.y=0,Y.pose(q.d*1.2,0,q.swing?1-q.swing/Qc[q.stance].duration:0,q.gun),Y.animal.rotation.z=q.stun?.69:0,Y.tag.textContent=q.name+" "+"\u2665".repeat(q.hp))}for(let q of We.events)if(q.n>x){x=q.n;let Y=We.players.find(me=>me.id===q.id),D=We.players.find(me=>me.id===q.target);if(q.kind==="smash"){let me=We.gates[q.target];a("smash",{x:me.x,d:me.d-V.distance,kind:"fence"},0);continue}q.id===Ce.id&&o(q.kind==="lasso"?"rope":q.kind),q.kind==="fire"&&D&&l(_t(Y.x,2.42,V.distance-Y.d),_t(D.x,2.34,V.distance-D.d)),q.kind==="lasso"&&D&&Y===Ce&&(V.rope={f:{x:D.x,d:D.d-V.distance},age:0}),q.target===Ce.id&&["down","hit"].includes(q.kind)&&a("hurt")}V.rope&&(V.rope.age+=ae)>.49&&(V.rope=null),V.message=Je>2?"RECONNECTING\u2026":ue>0?Math.ceil(ue)+"":Ce.stun?"UNSEATED":ue>-.55?"RIDE!":"";let w=se.map(q=>'<span style="color:'+th[q.id]+'">'+(q===Ce?"YOU":q.name)+" "+Math.floor(q.d)+"</span>").join(" ");w!==g&&(In("standings").innerHTML=w,g=w)}function ne(){for(let V of N)V?.root.visible&&c(V.tag,V.root.position.x,V.height+.3,V.root.position.z)}return{clear:y,sample:ce,labels:ne,menu:S}}var $_=[[0,-.462,.393,.363,.31,0,.34,0],[.13,-.61,.755,.065,.76,-1.74,.21,-.66],[.2,-.769,.757,.203,1.08,-1.42,.14,-.62],[.34,-.6,.737,.578,1.19,-.72,.03,-.32],[.46,-.255,.674,.766,1.29,.07,0,.19],[.61,.222,.548,.73,1.65,1.12,0,.78],[.72,.411,.421,.482,1.94,1.99,0,1.02],[.79,.424,.413,.39,1.76,2.18,0,1.04],[.89,.124,.605,.56,.77,1.21,.11,.59],[1,-.462,.393,.363,.31,0,.34,0]],K_=[[0,-.45,.52,.31,.17,-.16,.31,-.09],[.15,-.39,.92,.08,-.63,-.24,.16,-.25],[.29,-.26,1.03,-.12,-1.08,-.09,.07,-.34],[.4,-.2,1.04,.27,.12,.02,.1,-.24],[.54,-.14,.62,.68,1.71,.13,.06,.16],[.67,-.1,.078,.68,2.56,.22,.03,.35],[.77,-.18,.13,.67,2.32,.19,.11,.26],[.92,-.48,.42,.52,.69,-.19,.38,-.05],[1,-.45,.52,.31,.17,-.16,.31,-.09]],j_=[[0,-.89,.27,.29,.59,-.95,.75,-.12],[.14,-.85,.18,-.32,1.48,-2.57,.34,-.61],[.23,-1.03,.06,-.16,1.69,-2.21,.25,-.43],[.43,-1.13,-.09,.14,1.86,-1.33,.15,-.2],[.62,-.92,.06,.57,1.65,-.44,.04,.28],[.76,-.63,.19,.63,1.21,.12,.04,.4],[.89,-.75,.31,.48,.88,-.26,.4,.04],[1,-.89,.27,.29,.59,-.95,.75,-.12]];function hr(i,e,t,n){let s=i[t-1][e],r=i[t][e],o=t===1?0:(r-i[t-2][e])*.5,a=t===i.length-1?0:(i[t+1][e]-s)*.5;return s+(o+(3*(r-s)-2*o-a+(2*(s-r)+o+a)*n)*n)*n}function Zu(i,e,t,n,s="sit"){let r=s==="stand"?K_:s==="hang"?j_:$_,o=1;for(;o<r.length-1&&r[o][0]<i;)o++;let a=(i-r[o-1][0])/(r[o][0]-r[o-1][0]),c=1-rn.smoothstep(i,0,.12)+rn.smoothstep(i,.89,1);return t.set(hr(r,1,o,a),hr(r,2,o,a)+c*.078*Math.sin(e*.92),hr(r,3,o,a)),n.set(hr(r,4,o,a)+c*.101*Math.cos(e),hr(r,5,o,a),hr(r,6,o,a),"YXZ"),hr(r,7,o,a)}function Pp(i){let t=new Float32Array(252),n=[],s=[];for(let f=0;f<42;f++){let p=f/41,x=2*f;s.push(p,0,p,1),f&&n.push(x-2,x-1,x,x,x-1,x+1)}let r=new Ft,o=new nn(t,3).setUsage(ya);r.setAttribute("position",o),r.setAttribute("uv",new ht(s,2)),r.setIndex(n);let a={value:1},c=new lt(r,new ln({side:Bt,transparent:!0,depthWrite:!1,blending:yi,uniforms:{strength:a},vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st; uniform float strength;
  void main(){
   float u=st.x,y=st.y;
   float fade=pow(1.-u,.92)*strength;
   float edge=1.-smoothstep(.007,.044,abs(y-.943));
   float wire=1.-smoothstep(.0,.012,abs(y-.74-.13*u));
   float wake=pow(y,2.)*(1.-smoothstep(.915,1.,y));
   vec3 color=vec3(.016,.82,1.85)*wake+vec3(1.9,2.97,3.9)*edge+vec3(.13,.69,1.3)*wire;
   gl_FragColor=vec4(color,fade);
   #include <colorspace_fragment>
  }`}));c.frustumCulled=!1,c.visible=!1,c.renderOrder=2,i.add(c);let l=new G,h=new An,u=new G;function m(f,p,x,g){let d=g==="stand"?.706:.773,A=Math.min(f,d),T=x?.26:.52;if(c.visible=f>(g==="stand"?.302:.115)&&f<.986,!!c.visible){a.value=rn.smoothstep(f,.115,.265)*(1-rn.smoothstep(f,.698,.986))*(x?.63:1);for(let b=0;b<42;b++){let M=b/41,L=A-M*Math.min(T,A-(g==="stand"?.298:.109));Zu(L,p,l,h,g);let N=.18+.91*M*M;u.set(0,N,0).applyEuler(h).add(l).toArray(t,b*6),u.set(0,1.382,0).applyEuler(h).add(l).toArray(t,b*6+3)}o.needsUpdate=!0}}return{mesh:c,update:m}}function Dp(i){return rn.smootherstep(i,0,.144)*(1-rn.smootherstep(i,.385,.782))}function Fi(i,e,t,n=16,s="z",r){let o=[],a=[],c=[];for(let m=0;m<t.length;m++){let[f,p,x,g,d=0]=t[m],A=m/(t.length-1);for(let T=0;T<=n;T++){let b=T*bt*2/n,M=_t(d+x*et(b),p+g*qt(b),f);s==="y"&&M.set(M.x,f,-M.y),r&&r(M,b,A,m),o.push(...M.toArray()),a.push(T/n,A);let L=m*(n+1)+T;T*m&&c.push(L-n-2,L-1,L,L-n-2,L,L-n-1)}}let l=new Ft;l.setAttribute("position",new ht(o,3)),l.setAttribute("uv",new ht(a,2)),l.setIndex(c),l.computeVertexNormals();let h=l.attributes.normal;for(let m=0;m<t.length;m++){let f=m*(n+1),p=_t().fromBufferAttribute(h,f).add(_t().fromBufferAttribute(h,f+n)).normalize();h.setXYZ(f,p.x,p.y,p.z),h.setXYZ(f+n,p.x,p.y,p.z)}let u=new lt(l,e);return u.castShadow=u.receiveShadow=!0,i.add(u),u}function Q_(i,e,t,n,s,r,o=.015){let a=new lt(new Ii(r,o,6,20),e);return a.rotation.y=bt/2,a.position.set(t,n,s),i.add(a),a}function Lp(i,e){let t=cs(8142),n=it(i),s=it(n),r=it(s),o=it(r,0,1.61,-.72),a=it(r,0,1.71,1.1),{skin:c,orb:l,cord:h,form:u}=e,m=c(8336930,.04,.56,.0026),f=c(3546144,.01,.61),p=c(2102562,.025,.52,.003),x=c(4727068,.08,.68),g=c(16770747,.02,.68),d=c(1052183,.27,.18),A=c(10032681,.02,.73),T=c(1258579,.04,.66),b=c(3480345,.05,.65),M=c(15381074,.84,.27),L=c(4544621,.78,.28),N=new Xt({color:16774095});Fi(r,m,[[-1.23,1.52,.01,.01],[-1.18,1.49,.21,.32],[-1.05,1.49,.35,.47],[-.85,1.48,.445,.543],[-.64,1.49,.455,.551],[-.33,1.465,.415,.526],[0,1.415,.437,.487],[.3,1.426,.42,.434],[.47,1.48,.401,.41],[.69,1.506,.468,.467],[.89,1.498,.49,.475],[1.08,1.453,.44,.45],[1.21,1.47,.31,.338],[1.27,1.46,.165,.213],[1.285,1.46,.008,.014]],26),Fi(o,m,[[-.31,.028,.327,.322],[-.12,.042,.382,.46],[.13,.108,.354,.467],[.38,.225,.298,.411],[.65,.38,.235,.323],[.87,.514,.197,.234],[1.04,.58,.168,.138],[1.1,.603,.089,.074]],22,"y");let y=it(o,0,1.01,-.67);y.rotation.x=2.39,Fi(y,m,[[-.17,0,.03,.03],[-.11,0,.161,.147],[0,.01,.215,.237],[.151,.043,.229,.251],[.27,.04,.208,.235],[.4,.003,.165,.164],[.562,-.01,.148,.139],[.63,-.016,.152,.133],[.69,-.03,.11,.098]],22),Fi(y,f,[[.558,-.013,.146,.13],[.628,-.009,.171,.143],[.744,-.018,.169,.135],[.814,-.021,.139,.097],[.84,-.019,.065,.042],[.844,-.019,0,0]],18);for(let z of[-1,1]){let W=it(o,z*.122,1.08,-.58);W.rotation.z=-z*.27,W.rotation.x=-.19,u(W,m,[[0,.064,.064],[.109,.073,.069],[.217,.044,.04],[.31,.002,.005]],void 0,12),l(W,f,0,.146,-.037,.036,.108,.024),l(y,d,z*.197,-.098,.188,.038,.047,.049),l(y,N,z*.23,-.115,.193,.007),l(y,p,z*.129,-.092,.733,.038,.053,.059).rotation.z=z*.7,h(y,p,[[z*.151,.043,.696],[z*.124,.062,.776],[0,.072,.832]],.009),h(y,b,[[z*.144,-.096,-.094],[z*.232,.055,.136],[z*.196,.101,.326],[z*.172,.051,.622]],.023),h(y,M,[[z*.16,-.119,-.071],[z*.242,.058,.123],[z*.207,.095,.326],[z*.178,.057,.612]],.006),Q_(y,M,z*.177,.048,.625,.055,.012),l(y,M,z*.232,.049,.149,.022,.052,.052),h(r,b,[[z*.201,2.15,-1.85],[z*.32,1.947,-1.361],[z*.381,1.947,-.925],[z*.212,2.398,-.532]],.019),h(r,M,[[z*.458,1.543,-.66],[z*.389,1.46,-1.004],[z*.258,1.405,-1.137],[0,1.36,-1.231]],.036),h(r,b,[[z*.45,1.633,-.651],[z*.403,1.52,-1.004],[z*.25,1.458,-1.15],[0,1.405,-1.224]],.059);for(let Z=0;Z<6;Z++)l(r,M,z*(.47-.009*Z*Z),1.63-.031*Z,-.683-.111*Z,.02)}for(let[z,W,Z,$]of[[.134,.236,.254,b],[.535,.161,.158,b],[.562,.158,.151,M],[.509,.162,.159,M]]){let ce=z<.2?.043:-.007;Fi(y,$,[[z-.015,ce,W,Z],[z+.016,ce,W,Z]],28)}for(let z of[-1,1]){let W=[[0,-.235,0],[z*.095,-.217,.103],[z*.106,-.178,.224],[z*.054,-.168,.391],[0,-.174,.525]];h(y,M,W,.013)}h(y,M,[[0,-.255,-.01],[0,-.222,.231],[0,-.177,.507]],.024),l(y,L,0,-.185,.164,.128,.059,.157),l(y,M,0,-.247,.129,.042,.019,.065);let S=t;for(let z=0;z<31;z++){let W=z/30,Z=(S()-.5)*.15,$=1.164-W*.702,ce=-.608+W*.833;Fi(o,z%6?p:x,[[ce,$,.061,.098,Z],[ce+.079,$+.066,.067,.089,Z+.035],[ce+.241,$+.035,.066,.067,Z+.071],[ce+.343,$-.086,.042,.049,Z+.145],[ce+.41+S()*.091,$-.184-S()*.13,.001,.001,Z+.148]],6)}for(let z=0;z<25;z++){let W=(S()-.5)*.29,Z=S()*.13,$=.99+S()*.525;Fi(a,z%6?p:x,[[0,0,.086,.06],[.221,.024-Z,.103,.103,W*.45],[.485,-.087-Z,.091,.09,W],[.792,-.29-Z,.059,.066,W*1.21],[$,-.28-Z*2.3,.003,.008,W*1.7+S()*.118]],6)}for(let[z,W,Z,$]of[[T,-.56,.767,.022],[M,-.536,-.5,.031],[M,.677,.717,.039],[b,-.285,-.17,.044]]){let ce=[];for(let ne=0;ne<=10;ne++){let V=W+(Z-W)*ne/10;ce.push([V,1.514,.449+$+.057*Qt(0,V),.48+$])}Fi(r,z,ce,28,"z",(ne,V)=>{ne.y=Qt(ne.y,1.29-.137*qt(ne.z*5))})}for(let z of[-1,1]){for(let W=0;W<7;W++){let Z=.11*W-.053;l(r,M,z*(.472+.054*Z),1.416-.069*qt(Z*6),Z,.019,.025,.022)}for(let W=0;W<3;W++){let Z=.45+W*.153,$=it(r,z*(.455+.007*W),1.62-W*.089,.834);$.rotation.z=z*(.28-W*.22),u($,L,[[-.054,.067,.337],[.081,.098,.313],[.145,.034,.216]],void 0,16),u($,M,[[-.06,.068,.34],[-.04,.078,.342]],void 0,16)}}l(r,b,0,1.934,.04,.386,.13,.461);let R=[];for(let z of[-1,1])for(let W of[!0,!1]){let Z=it(s,z*(W?.279:.295),1.48,W?-.784:.834),$=it(Z),ce=it(Z),ne=it(Z),V=W?.19:.236;Fi($,m,[[-.791,0,.079,.084],[-.694,0,.092,.107],[-.421,.044,.126,.168],[-.221,.021,V,V*1.22],[.011,0,V*1.04,V*1.41],[.252,-.028,V*.78,V*1.067],[.357,0,.031,.044]],15,"y"),l(ce,m,0,0,0,.106,.111,.117),Fi(ce,f,[[-1,0,.066,.078],[-.832,0,.074,.091],[-.732,0,.06,.059],[-.335,.006,.066,.075],[0,0,.086,.096]],12,"y"),u(ce,L,[[-.54,.066,.067],[-.365,.079,.086],[-.15,.102,.122]],void 0,12);for(let ae of[-.53,-.188])u(ce,M,[[ae,ae<-.4?.072:.101,ae<-.4?.076:.12],[ae+.042,ae<-.4?.076:.103,ae<-.4?.079:.124]],void 0,12);u(ce,g,[[-.995,.072,.071],[-.85,.081,.086],[-.737,.064,.067]],void 0,12),u(ne,p,[[-.093,.104,.147,-.043],[-.065,.114,.148,-.04],[.051,.082,.097,0],[.089,.063,.062,0]],void 0,15),u(ne,L,[[-.1,.104,.147,-.043],[-.078,.109,.149,-.043]],void 0,14),R.push({hip:Z,thigh:$,shin:ce,hoof:ne,front:W,offset:(W?0:2.74)+z*.526})}e.consolidate(s);let k=ev(r,e,!1,1.965);tv(s,e),e.contact(0,.017,0,3.53,5.42),n.add(e.group.children.at(-1));function X(z,W,Z=0,$=0,ce="sit",ne=1,V=0,ae=0,pe=0){let be=.074*qt(z+.6),We=.087*et(2*z-.38);r.position.y=We,r.rotation.x=be,o.rotation.x=.079*et(z+.45),a.rotation.set(.052+.118*et(z*2),.208*et(z*.72)-W*.34,.082*qt(z)),k.animate(z,W,Z,$,ce,ne,V,ae,pe);for(let Ce of R){let Je=1.447+We-Ce.hip.position.z*be,ue=z+Ce.offset;Ce.hip.position.y=Je;let H=-.769*et(ue),ee=Qt(0,qt(ue)),se=Je-.089-ee*(Ce.front?.55:.431),w=sr(se,H),q=-Math.atan2(H,se)+(Ce.front?1:-1)*Math.acos(Xn(1,w/1.58)),Y=-.79*qt(q),D=-.79*et(q);Ce.thigh.rotation.x=q,Ce.shin.position.set(0,Y,D),Ce.shin.scale.y=sr(se+Y,H-D),Ce.shin.rotation.x=-Math.atan2(H-D,se+Y),Ce.hoof.position.set(0,-se,H),Ce.hoof.rotation.x=-.81*ee}}return{...k,root:n,animal:s,pose:X,height:3.59,scale:1}}function ev(i,e,t,n){let s=e.champion({ashen:t,autoplay:!1}),{actor:r,blade:o,torso:a,head:c,cape:l,sash:h,legs:u,arms:m,hips:f,along:p,hinge:x,armor:g,brass:d,darkSteel:A,leather:T,fire:b}=s;i.add(r),r.rotation.y=bt,r.scale.setScalar(t?1.34:1.45),f.visible=!1;let M=it(r),L=m[0].upper;e.cord(M,A,[[0,.06,-.055],[0,.072,.14],[0,.072,.47]],.046),e.cord(M,d,[[0,.118,.01],[0,.116,.17],[0,.116,.46]],.014),e.cord(M,T,[[0,.075,.013],[0,0,0],[0,-.112,-.067]],.047),e.orb(M,d,0,.068,.094,.068,.061,.098),e.orb(M,b,0,.072,.47,.031,.031,.015),e.consolidate(M);let N=l.geometry.attributes.position,y=l.geometry.attributes.uv;l.frustumCulled=!1;for(let z=0;z<N.count;z++){let W=y.getX(z),Z=y.getY(z),$=Math.abs(W-.5),ce=Math.abs($-.28*Math.pow(Qt(0,1-Math.abs(Z-.54)*3.3),2))<.021&&$<.27&&Z>.27&&Z<.81,ne=W<.037||W>.963||Z<.035||Math.abs(Z-.095)<.016||ce;l.geometry.attributes.color.setXYZ(z,...new Ze(ne?16762200:t?5840431:12324649).toArray())}function S(z,W,Z,$){for(let{k:ce,boot:ne,shin:V,thigh:ae,knee:pe}of u){let be=ce>0,We=_t(ce*.144,.083,.012),Ce=_t(ce*.426,-.514,.087).lerp(_t(ce*.192,-.69+Z,.119*ce),z),Je=_t(ce*.367,-.119,.235).lerp(_t(ce*.194,-.28+Z*.5,.22+.06*ce+Z),z);Je.lerp(be?_t(.476,.13,.19):_t(.075,-.26,.289),W),Ce.lerp(be?_t(.822,-.09,.013):_t(.066,-.64,.163),W),Je.lerp(_t(ce*.251,.019,.411),$),Ce.lerp(_t(ce*.296,-.235,.112),$),ne.position.copy(Ce),ne.position.y-=.086,ne.rotation.set(-W*.4,.167*ce,-W*.52*ce),pe.position.copy(Je),p(ae,Je,We,.46),p(V,Ce,Je,.44)}}for(let z of[c,...m.map(W=>W.pad)]){z.updateWorldMatrix(!0,!0);let W=z.matrixWorld.clone().invert(),Z=[];z.traverse($=>{$.isMesh&&$.parent!==z&&Z.push($)});for(let $ of Z){let ce=W.clone().multiply($.matrixWorld);z.add($),ce.decompose($.position,$.quaternion,$.scale)}e.consolidate(z)}r.traverse(z=>{z.isMesh&&(z.receiveShadow=!1,z.castShadow=z.geometry.attributes.position.count>220)});let R=_t(),k=_t();function X(z,W,Z=0,$=0,ce="sit",ne=1,V=0,ae=0,pe=0){let be=et(Z*bt),We=Zu(Z,z,R,o.rotation,ce),Ce=.128*Math.exp(-(((Z-.665)*8)**2))+.027*(1-qt(z*2)),Je=ae>.001&&ne<0?-1:1;r.scale.x=Je*r.scale.y,r.position.set(Je*.664*ae,n+.037*qt(z*2)*(1-V)+V*(1.17-Ce*r.scale.y)-.27*ae,.08*V),S(V,ae,Ce,pe),a.position.set(0,.054,0),a.rotation.set(.19+.059*et(z)-$*.18+.125*be+V*(Ce*2.65-.12),We,W*.19-.142*We+ae*1.32),c.rotation.set(-a.rotation.x+.009,.13-a.rotation.y*.8-W*.17,-ae*.45),a.updateMatrix(),($||!1)&&R.set(-.259-.567*ae,.393+.078*et(z*.92)+$*.106-ae*.35,.741),M.position.copy(R),M.rotation.x=-.23*$,M.visible=$>0,o.visible=!M.visible,o.position.copy(R);for(let{k:H,upper:ee,lower:se,hand:w,pad:q}of m){let Y=_t(H*.245,.47,0).applyMatrix4(a.matrix),D=H<0?R:_t(.122,.235+.041*qt(z),.457).lerp(_t(.51,.414,.23),V).lerp(_t(.169,.16,.253),ae),me=x(Y,D,k.set(H*.86,-.97,-.26),.338);q.position.copy(Y),q.rotation.set(.24+.38*be,0,H*.07),p(ee,Y,me,.31),p(se,me,D,.305),w.position.copy(D),H<0&&!$?w.quaternion.copy(o.quaternion):w.rotation.set(.27,0,0)}for(let H=0;H<N.count;H++){let ee=y.getX(H)-.5,se=1-y.getY(H),w=z*.66,q=.043*qt(31*ee+se*3-w)+.035*et(47*ee-se*5+w);N.setXYZ(H,ee*(.423+.478*se)+se*(.176+.193*et(se*4-w*.54)+W*.45-.12*ae),.54-(.456+V*.344)*se+.098*et(se*5-w)*se+q*(.24+se)+Math.abs(ee)*.14*se,-.143-se*(1.189+.072*et(w+ee))-.081*qt(ee*5)+.09*qt(26*ee)*se**6)}N.needsUpdate=!0,l.geometry.computeVertexNormals()}return{actor:r,blade:o,arm:L,gun:M,torso:a,animate:X}}function tv(i,e){let t=e.skin(16777215,0,.64,.0016);t.vertexColors=!0,t.onBeforeCompile=n=>{n.vertexShader=`attribute vec2 surfaceFinish; varying vec2 vFinish;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFinish=surfaceFinish;`),n.fragmentShader=`varying vec2 vFinish;
`+n.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vFinish.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vFinish.y;")},i.traverse(n=>{if(!n.isGroup)return;let s=n.children.filter(f=>f.isMesh&&f.material.isMeshStandardMaterial&&!f.userData.dynamic);if(!s.length)return;let r=[],o=[],a=[],c=[],l=[],h=[];for(let f of s){f.updateMatrix();let p=f.geometry.applyMatrix4(f.matrix),x=p.attributes.position.count,g=r.length/3;for(let d=0;d<x;d++)h.push(f.material.roughness,f.material.metalness),a.push(f.material.color.r,f.material.color.g,f.material.color.b);for(let[d,A]of[["position",r],["normal",o],["uv",l]])for(let T of p.attributes[d].array)A.push(T);if(p.index)for(let d of p.index.array)c.push(d+g);else for(let d=0;d<x;d++)c.push(g+d);n.remove(f),p.dispose()}let u=new Ft;for(let[f,p,x]of[["position",r,3],["normal",o,3],["color",a,3],["uv",l,2],["surfaceFinish",h,2]])u.setAttribute(f,new ht(p,x));u.setIndex(c);let m=new lt(u,t);m.castShadow=!0,m.receiveShadow=!1,n.add(m)})}function Up(i,e){let t=1;for(let{fall:n}of i.values())n&&!n.reduced&&(t=Math.min(t,up(Math.max(0,e-n.start-n.delay))));return t}function Np(i,e,t,n,s){let r=0,o=0,a=0,c=0,l=0,h=[];for(let[p,x]of i){let g=x.fall;if(!g||g.reduced)continue;let d=e-g.start,A=Dp(d-Math.min(d*.55,g.delay*.75));if(A<=0)continue;let T=x.flight?x.rider.position:null,b=T?T.x:p.x,M=T?T.y:x.seat,L=T?-T.z:p.d;o+=A*b,a+=A*M,c+=A*L,r+=A,l=Math.max(l,A),h.push({x:b,d:L,weight:A})}if(!r)return null;o/=r,c/=r,a=2.15+(a/r-2)*.54;let u=4.7;for(let p of h){let x=(Math.abs(p.x-o)+1.28)/t,g=(n+c)/Math.max(4,n+p.d);u=Math.max(u,rn.lerp(4.7,x*g,p.weight))}let m=2*Math.atan(u/(n+Math.max(1,c)))*180/Math.PI,f=rn.clamp(m,16,t<1?58:43);return{x:o,y:a,d:c,fov:f,push:l*(s?.58:1)}}var{lerp:ur}=rn,Pn=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let i=0;i<256;i++)Pn[256+i]=Pn[i];function Ju(i){return i*i*i*(i*(i*6-15)+10)}function Ls(i,e,t,n){let s=i&15,r=s<8?e:t,o=s<4?t:s==12||s==14?e:n;return((s&1)==0?r:-r)+((s&2)==0?o:-o)}var nh=class{noise(e,t,n){let s=Math.floor(e),r=Math.floor(t),o=Math.floor(n),a=s&255,c=r&255,l=o&255;e-=s,t-=r,n-=o;let h=e-1,u=t-1,m=n-1,f=Ju(e),p=Ju(t),x=Ju(n),g=Pn[a]+c,d=Pn[g]+l,A=Pn[g+1]+l,T=Pn[a+1]+c,b=Pn[T]+l,M=Pn[T+1]+l;return ur(ur(ur(Ls(Pn[d],e,t,n),Ls(Pn[b],h,t,n),f),ur(Ls(Pn[A],e,u,n),Ls(Pn[M],h,u,n),f),p),ur(ur(Ls(Pn[d+1],e,t,m),Ls(Pn[b+1],h,t,m),f),ur(Ls(Pn[A+1],e,u,m),Ls(Pn[M+1],h,u,m),f),p),x)}};var Ta=new G;function hi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ta.copy(e),Ta[n]=0,Ta.normalize();let l=.5*o/(o+a),h=1-Ta.angleTo(i)/c;return Math.sign(Ta[t])===1?h*l:a/(o+a)+l+l*(1-h)}var ih=class i extends Cn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new G,l=new G,h=new G(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,m=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new G,g=.5/o;for(let d=0,A=0;d<u.length;d+=3,A+=2)switch(c.fromArray(u,d),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[d+0]=h.x*Math.sign(c.x)+l.x*r,u[d+1]=h.y*Math.sign(c.y)+l.y*r,u[d+2]=h.z*Math.sign(c.z)+l.z*r,m[d+0]=l.x,m[d+1]=l.y,m[d+2]=l.z,Math.floor(d/p)){case 0:x.set(1,0,0),f[A+0]=hi(x,l,"z","y",r,n),f[A+1]=1-hi(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[A+0]=1-hi(x,l,"z","y",r,n),f[A+1]=1-hi(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[A+0]=1-hi(x,l,"x","z",r,e),f[A+1]=hi(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[A+0]=1-hi(x,l,"x","z",r,e),f[A+1]=1-hi(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[A+0]=1-hi(x,l,"x","y",r,e),f[A+1]=1-hi(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[A+0]=hi(x,l,"x","y",r,e),f[A+1]=1-hi(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Fp({scene:i,camera:e,renderer:t,preset:n="lake",seed:s=741,enhanced:r=!1}={}){if(!i?.isScene)throw new TypeError("Supply your THREE.Scene");if(!["lake","camp","duel"].includes(n))throw new RangeError("Unknown preset");let o=new En;o.name="Wayfarer "+n;let a=new Set,c=n,l=c==="camp",h=c==="duel",u=!l&&!h,m=(...P)=>new G(...P),f=P=>new Ze(P),{sin:p,cos:x,PI:g,abs:d,max:A,min:T,pow:b}=Math,M=2*g,L=s,N=()=>(L=Math.imul(L,1664525)+1013904223>>>0)/4294967296,y=(P,I)=>P+(I-P)*N(),S=P=>P[Math.floor(N()*P.length)],R=new nh,k=(P,I)=>R.noise(P,I,7.46),X=(P,I)=>k(P,I)+.5*k(P*2.1,I*2.1)+.23*k(P*4.7,I*4.7)+.11*k(P*11,I*11)+.055*k(P*23,I*23),z=l?3891320:h?14593680:12837101,W=new ea(z,u?.0091:l?.046:.026),Z=new fa(l?10276863:14216703,l?5259093:11634550,l?.64:1.55),$=new Js(l?9489919:16768938,l?1.7:2.5);$.position.set(...l?[9,12,-8]:h?[-8,13,-6]:[-11,12,4]),$.castShadow=!0;let ce=u?27:14;Object.assign($.shadow.camera,{left:-ce,right:ce,bottom:-ce,top:ce,far:90}),$.shadow.mapSize.set(2048,2048),$.shadow.bias=-23e-5,$.shadow.normalBias=.023;let ne=new En;o.add(ne);let V=o,ae=[],pe={value:0},be={box:new Cn,round:new ih(1,1,1,1,.1),ball:new ns(.5,12,8),rock:new Ys(.55),leaf:new ts(.5),cyl:new Kn(.5,.5,1,5,1,!0),cone:new aa(.5,1,7),taper:new Kn(.32,.5,1,5,1,!0)},We=new Uint8Array(256*256);for(let P=0;P<We.length;P++)We[P]=Math.floor(128+87*X(P%256/35,Math.floor(P/256)/35)+y(-18,18));let Ce=new qs(We,256,256,no);Ce.wrapS=Ce.wrapT=ws,Ce.magFilter=$n,Ce.minFilter=cu,Ce.generateMipmaps=!0,Ce.needsUpdate=!0;function Je(P=0){let I=new Gn({roughness:P?.35:.91,metalness:P});return I.onBeforeCompile=v=>{v.uniforms.grain={value:Ce},v.vertexShader=`varying vec3 wp;
`+v.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
  vec4 pp=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   pp=instanceMatrix*pp;
  #endif
  wp=(modelMatrix*pp).xyz;`),v.fragmentShader=`uniform sampler2D grain; varying vec3 wp;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec2 coord=wp.xz+wp.y*vec2(.45,.78);
    float gr=texture2D(grain,coord*.52).r+texture2D(grain,coord*2.6).r*.55;
    diffuseColor.rgb*=.56+gr*.55;
 ${r?`float grainFine=texture2D(grain,vec2(wp.x*.33+wp.z*.19,wp.y*4.3)+.027*gr).r;
 float woodMask=step(diffuseColor.b*1.35,diffuseColor.r);
 diffuseColor.rgb*=mix(.69+texture2D(grain,coord*6.).r*.65,.56+.87*grainFine,woodMask);`:""}
 `)},I.customProgramCacheKey=()=>r?"weathered":"original",I}let ue={stone:Je(),metal:Je(.48),lit:new Xt,plant:new Qn({side:Bt})},H=new Map,ee=new jt,se=m(0,1,0);function w(P,I,v,_,E=[0,0,0],F="stone"){let B=V.id+"-"+P+"-"+F;H.has(B)||H.set(B,{g:P,m:F,root:V,list:[]}),ee.position.set(...I),ee.scale.set(...v),E.isQuaternion?ee.quaternion.copy(E):ee.rotation.set(...E.length?E:[0,0,0],"YXZ"),ee.updateMatrix(),H.get(B).list.push([ee.matrix.clone(),f(_)])}function q(){for(let{g:P,m:I,root:v,list:_}of H.values()){let E=new li(be[P],ue[I],_.length);_.forEach(([F,B],j)=>{E.setMatrixAt(j,F),E.setColorAt(j,B)}),E.castShadow=I!=="lit"&&P!=="blade"&&!(u&&P==="leaf"),E.receiveShadow=!0,v.add(E)}H.clear()}function Y(P,I,v,_,E="cyl",F="stone",B=v){let j=m(...I).sub(m(...P));w(E,m(...P).addScaledVector(j,.5).toArray(),[v,j.length(),B],_,new Fn().setFromUnitVectors(se,j.normalize()),F)}function D(P,I,v){let _=V,E=new En;_.add(E),V=E,E.position.set(...P),E.rotation.y=I;try{v(E)}finally{V=_}return E}function me(P,I,v,_){let E=new da(I,v,_,1.7);return E.position.set(...P),V.add(E),E}function Re(){let P=document.createElement("canvas");P.width=P.height=128;let I=P.getContext("2d"),v=I.createRadialGradient(64,64,0,64,64,64);for(let _ of[0,.05,.15,.3,.5,.7,1])v.addColorStop(_,"rgba(255,255,255,"+b(1-_,3)+")");return I.fillStyle=v,I.fillRect(0,0,128,128),new es(P)}let Se=Re();function xe(P,I,v,_=v,E=.6){let F=new ia(new Xr({map:Se,color:I,blending:yi,opacity:E,transparent:!0,depthWrite:!1,fog:!1}));return F.position.set(...P),F.scale.set(v,_,1),V.add(F),F}function nt(P,I,v,_,E){let F=new lt(new sn(_,E),new Xt({color:1510419,map:Se,transparent:!0,opacity:.83,depthWrite:!1}));F.rotation.x=-g/2,F.position.set(P,I,v),V.add(F)}let De=new lt(new ns(330,48,24),new ln({side:dn,depthWrite:!1,uniforms:{grain:{value:Ce},top:{value:f(l?1055028:h?3428973:1203350)},haze:{value:f(z)}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D grain;uniform vec3 top,haze;varying vec3 dir;
 void main(){
 vec3 v=normalize(dir);float y=max(0.,v.y);
 vec3 c=mix(haze,top,1.-exp(-4.3*y));
 vec2 uv=v.xz/(y+.055)*.048;
 float n=texture2D(grain,uv).r*.65+texture2D(grain,uv*2.4).r*.25+texture2D(grain,uv*6.).r*.1;
 c=mix(c,haze*1.2,smoothstep(.47,.68,n)*smoothstep(.01,.22,y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));function rt(P,I,v,_,E,F){let B=new sn(P,I,v,v);B.rotateX(-g/2),B.translate(0,0,_);let j=B.attributes.position,ie=[];for(let re=0;re<j.count;re++){let ge=j.getX(re),Pe=j.getZ(re),Be=E(ge,Pe);j.setY(re,Be),ie.push(...F(ge,Be,Pe).toArray())}B.setAttribute("color",new ht(ie,3)),B.computeVertexNormals();let de=Je();de.vertexColors=!0;let Ae=new lt(B,de);return Ae.receiveShadow=!0,V.add(Ae),Ae}function It(){for(let P=0;P<2;P++){let I=-65-P*50;rt(275,65,151,I,(v,_)=>{let E=1-d(_-I)/32;return-5+A(0,E)*(19+P*25+12*p(.11*v+P*3)+14*X(v*.09,_*.077)+6*X(v*.32,_*.22))},(v,_,E)=>f(_+8*X(v*.16,E*.21)>27?16774890:_>10?6513786:2707801))}}function St(P,I,v,_,E=_,F=_,B=7959920){w("rock",[P,I,v],[_,E,F],f(B).multiplyScalar(y(.65,1.25)),[y(-.4,.4),y(0,6),y(-.3,.3)])}function O(P,I,v,_,E=!1){w("taper",[P,I+_*.43,v],[_*.047,_*.9,_*.047],4731178);let B=f(S([2309944,2115648,2905153,1850167])).multiplyScalar(y(.7,1.3));if(!E){if(r)for(let j=0;j<10;j++){let ie=j*2.4,de=_*(1-j/20)*.22;w("card",[P+.42*de*x(ie),I+_*(.34+.037*j),v+.42*de*p(ie)],[de*1.75,de*.99,1],B,[.84,-ie,-.28],"fir")}for(let j=0;j<4;j++)w("cone",[P,I+_*(.39+.15*j),v],[_*(.43-.072*j)*(r?.61:1),_*.39,_*(.43-.072*j)*(r?.61:1)],B,[0,y(0,6),.04],"plant");return}for(let j=0;j<77;j++){let ie=j/77,de=j*2.4,Ae=_*(1-ie)*y(.115,.218),re=I+_*(.2+.77*ie),ge=[P+Ae*x(de),re-Ae*.33,v+Ae*p(de)];Y([P,re,v],ge,.014*_,4731178,"taper");for(let Pe=0;Pe<3;Pe++){let Be=de+(Pe-1)*.35,gt=Ae*(Pe===1?1:.76);w(r?"card":"leaf",[P+gt*.57*x(Be),re-gt*.12,v+gt*.57*p(Be)],[gt*1.45+.04*_,r?gt*.91+.04*_:_*.067,gt*.48+.03*_],B.clone().multiplyScalar(y(.65,1.4)),[r?1.1+.57*p(j*13+Pe):0,-Be,-.23],r?"fir":"plant")}}}be.blade=new Ft,be.blade.setAttribute("position",new ht([-.5,0,0,.5,0,0,.18,.63,.09,-.17,.63,.09,0,1,.38],3)),be.blade.setIndex([0,1,2,0,2,3,3,2,4]),be.blade.computeVertexNormals(),ue.blades=new Qn({side:Bt}),ue.blades.onBeforeCompile=P=>{P.uniforms.clock=pe,P.vertexShader=`uniform float clock;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=position.y*position.y*.17*sin(clock*2.+instanceMatrix[3].x*2.+instanceMatrix[3].z);`)};function C(P,I,v,_,E=!1){for(let F=0;F<7;F++){let B=y(0,M);w("blade",[P+.06*p(B),I-.044,v+.06*x(B)],[_*.16,_*y(.66,1.3),_],f(S([8557380,11709780,6652215,5728304])).multiplyScalar(y(.64,1.3)),[y(.1,.75),B,0],"blades")}if(E){Y([P,I,v],[P,I+_*1.3,v],.011,6849590,"cyl","plant");let F=S([16763463,16774876,16218694,14662143]);for(let B=0;B<5;B++)w("leaf",[P+.038*x(B*1.257),I+_*1.3,v+.038*p(B*1.257)],[.093,.04,.066],F,[0,-B*1.257,.32],"plant")}}let K=6436645,oe=3218972,_e=15248722;function fe(P,I,v,_,E,F=0,B=!1,j=!1){return D([P,I,v],F,()=>{let ie=_*.95,de=j?_*1.37:_*.59;if(w("box",[0,E*.5,0],[_,E,ie],B?K:S([14858372,13668704,16768426])),B)for(let re=0;re<14;re++)w("round",[0,.12+re*E/14,0],[_+.16,E/14*.94,ie+.14],f(K).multiplyScalar(y(.6,1.2)));if(!j)for(let re=0;re<20;re++)w("box",[0,E+re*de/20,0],[_*(1-re/20),de/19,ie],B?K:15318665);let Ae=B?3489867:S([9978670,12142375,6435637]);if(j)w("cone",[0,E+de*.5,0],[_*1.55,de,_*1.55],3752025),w("box",[0,E,0],[_*1.22,.27,_*1.22],K),Y([0,E+de,0],[0,E+de+1,0],.08,_e);else for(let re of[-1,1]){let ge=Math.atan2(de,_*.5),Pe=Math.hypot(_*.5,de);if(w("box",[re*_*.267,E+de*.468,0],[Pe*1.14,.14,ie+.76],Ae,[0,0,-re*ge]),B){for(let Be=0;Be<14;Be++)for(let gt=0;gt<10;gt++){let Ge=(Be+.5)/14*1.11;w("box",[re*(_*.5*Ge+.08),E+de*(1-Ge)+.13,(gt-8)*(ie+.77)/17],[Pe*.108,.082,(ie+.76)/17*.97],f(Ae).multiplyScalar(y(.64,1.45)),[0,0,-re*(ge-.09)])}for(let Be of[-1,1])Y([0,E+de+.15,Be*(ie/2+.42)],[re*_*.57,E-de*.14,Be*(ie/2+.42)],.23,K,"box")}}for(let re of[-1,1]){w("box",[re*_*.47,E*.5,ie*.51],[_*.052,E*1.07,.23],oe);let ge=j?E-.99:E*.59,Pe=re*_*.307,Be=B?.85:_*.16;if(w("box",[Pe,ge,ie*.5+.11],[Be*1.28,Be*1.55,.11],oe),w("box",[Pe,ge,ie*.5+.174],[Be,Be*1.26,.032],B?16759381:r&&!j&&p(P*81+re)>.03?16755269:4665655,[],B||r&&!j&&p(P*81+re)>.03?"lit":"stone"),B){for(let gt of[-.25,0,.25])w("box",[Pe+gt*Be,ge,ie*.5+.207],[.034,Be*1.3,.046],oe);w("box",[Pe,ge,ie*.5+.21],[Be,.054,.046],oe),xe([Pe,ge,ie*.5+.27],16745764,2.6,2.7,.52),me([Pe,ge,ie*.5+.62],16745005,2,3)}}if(j){for(let re=0;re<3;re++)w("box",[0,E-.42-re*2.32,0],[_*1.13,.18,_*1.13],9069383);for(let re of[-1,1])for(let ge of[-1,1])w("box",[re*_*.48,E*.5,ge*ie*.48],[.18,E,.18],9925464);w("cyl",[0,E-1.58,ie*.5+.21],[1.49,.15,1.49],oe,[g/2,0,0]),w("cyl",[0,E-1.58,ie*.5+.31],[1.29,.13,1.29],16767882,[g/2,0,0]);for(let re of[.5,-1.18])Y([0,E-1.58,ie*.5+.4],[.51*p(re),E-1.58+.51*x(re),ie*.5+.4],.083,oe,"box");for(let re of[-1,1])w("box",[re*.32,E-3.93,ie*.5+.03],[.29,1.13,.15],oe);Y([0,E+de+.99,0],[1.8,E+de+.77,.1],.43,11871509,"box","stone",.052)}else if(!B){w("box",[0,E,ie*.5+.09],[_,.137,.17],oe),w("box",[0,E+de*.27,ie*.5+.09],[.12,de*.63,.16],oe);for(let re of[-1,1])Y([0,E+de*.73,ie*.5+.12],[_*.4*re,E,ie*.5+.12],.092,K,"box"),w("box",[re*_*.307,E*.59,ie*.5+.21],[.045,_*.21,.05],12359261),w("box",[re*_*.307,E*.59,ie*.5+.21],[_*.16,.043,.05],12359261),w("box",[re*_*.307,E*.59-.38,ie*.5+.2],[_*.25,.077,.21],K);for(let re=1;re<7;re++)for(let ge of[-1,1])w("box",[ge*_*.5*re/7,E+de*(1-re/7)+.083,0],[.11,.096,ie+.73],7354405)}if(!j){if(w("box",[0,E*.42,ie/2+.12],[_*.237,E*.84,.15],oe),!B){for(let re of[-1,1])for(let ge of[-1,1])w("box",[ge*(_/2+.035),E*.67,re*ie*.231],[.08,.65,.46],oe),w("box",[ge*(_/2+.083),E*.67,re*ie*.231],[.052,.054,.46],_e);w("box",[0,E*.81,ie/2+.38],[.974,.097,.75],9124135,[.29,0,0]);for(let re=0;re<4;re++)w("box",[(re-1.5)*.134,E*.42,ie/2+.21],[_*.035,E*.8,.039],7750450,[0,0,0])}if(w("box",[_*.29,E+de*.65,-.45],[_*.142,de*1.11,_*.15],6706770),B){for(let re=-3;re<=3;re++)w("box",[re*.165,1.01,ie/2+.22],[.15,2,.09],8013099);for(let re of[.39,1.66])w("box",[0,re,ie/2+.28],[1.2,.12,.08],oe);w("ball",[.38,1,ie/2+.36],[.13,.13,.13],_e);for(let re=0;re<3;re++)w("round",[0,.1-re*.09,ie/2+.5+re*.26],[2+re*.25,.22,.54],K);for(let re of[-1,1])Y([0,E+de-.25,ie/2+.07],[re*_*.46,E,ie/2+.07],.14,oe,"box");w("box",[0,E,ie/2+.13],[_,.19,.19],oe),w("cyl",[0,E+.86,ie/2+.07],[.81,.2,.81],16757564,[g/2,0,0],"lit");for(let re of[0,g/2])w("box",[0,E+.86,ie/2+.2],[.06,.86,.08],oe,[0,0,re])}}})}function je(P,I,v,_,E=[16291352,16631614,14965271,16626706]){function F(B,j,ie,de,Ae){let re=[B[0]+ie*x(j)*Ae,B[1]+ie*(1.1-.65*Ae),B[2]+ie*p(j)*Ae];if(Y(B,re,ie*.19,5255462,"taper"),de)for(let ge=0;ge<3;ge++)F(re,j+ge*2.094+y(-.7,.7),ie*y(.59,.8),de-1,y(.42,1.1));else for(let ge=0;ge<9;ge++){let Pe=ie*y(.2,.98),Be=[re[0]+y(-ie,ie),re[1]+y(-.42,.55)*ie,re[2]+y(-ie,ie)],gt=f(S(E)).multiplyScalar(y(.75,1.25));if(w(r?"card":"rock",Be,[Pe*(r?1.62:1.42),Pe*(r?1.4:.8),Pe],gt,[r?p(ge)*.73:0,y(0,6),y(-.5,.5)],r?"autumn":"plant"),ge%7===0)for(let Ge=0;Ge<3;Ge++){let dt=Ge*2.4+ge;w("leaf",[Be[0]+x(dt)*Pe*.71,Be[1]+Pe*.35*p(Ge*2),Be[2]+p(dt)*Pe*.63],[.22,.06,.119],gt.clone().multiplyScalar(1.05+.4*x(dt)),[dt,dt*.5,.72],"plant")}}}F([P,I,v],y(0,6),_*.46,3,.12)}function Ie(){It();let P=(v,_)=>1.46+.43*X(v*.38,_*.38)+.21*_-.17*A(0,3-_)+.08*d(v);rt(44,27,145,3,P,(v,_,E)=>f(11371081).lerp(f(7440175),T(1,d(v)*.57)));let I=(v,_)=>3.39-.017*(v+3)**2-.086*(_+23)**2+X(v*.18,_*.17)*.81;rt(54,29,115,-23,I,()=>f(7569467));for(let v=0;v<24;v++){let _=-11+v%6*3.19+y(-.26,.26),E=-27+Math.floor(v/6)*2.88+y(-.51,.51),F=y(2.42,3.12),B=y(2.3,4.1),j=y(-.45,.45);if(v===19||v===22){let ie=L;si(_,1,E,v===19?5.2:3.87),L=ie}fe(_,Math.max(.47,I(_,E)-.93),E-(v===19||v===22?2.2:0),F,B*(v===21?1.23:1),j+(v===20?1.21:0))}fe(-6.2,2,-23,2.82,9.32,-.24,!1,!0);for(let v=0;v<120;v++){let _=y(-18,11),E=y(-30,-14),F=I(_,E);F>-.1&&d(_+6)>1.4&&O(_,F-.3,E,y(2.1,5.5))}for(let v of[-1,1])for(let _=0;_<60;_++){let E=v*y(15,36),F=y(-38,-2);St(E,0,F,y(6,12),y(6,19),9,5331029),O(E,4,F,y(5,11))}xr(),V=ne;for(let v=0;v<390;v++){let _=y(-17,11),E=y(-28,-12),F=I(_,E);d(F)<.66&&St(_,F,E,y(.7,2.2),y(.56,2.2),y(.72,2),9208179)}for(let v=0;v<4400;v++){let _=y(-9,9),E=y(-3,8),F=P(_,E);d(_+.58*p(E))<.83&&N()<.9||(v<180?St(_,F-.1,E,y(.17,.95)):C(_,F,E,y(.19,.61)*(r&&_>0&&_<2.4?.53:1),N()<.23))}for(let[v,_]of[[-5,3],[6,2],[-7,-1],[7,-3]])je(v,P(v,_)-.5,_,6.9,[16291352,16631614,14965271,16626706]);for(let v=0;v<14;v++){let _=y(7,13),E=y(-6,3);O(_,P(_,E),E,y(5,11),!0)}for(let v=0;v<13;v++){let _=-7+v*.58,E=-15.27;if(w("box",[_,.54,E],[.57,.21,1.1],K),v%3===0)for(let F of[-1,1])w("cyl",[_,.44,E+F*.5],[.18,1.84,.18],oe)}for(let v=0;v<25;v++)St(y(-14,6),.15,y(-16.9,-15.9),y(1,2),y(1.4,2.6),y(1,2));for(let v=0;v<120;v++){let _=y(-4,4),E=y(1,7);d(_+.58*p(E))<1&&St(_,P(_,E),E,y(.05,.29),.067,.17)}for(let v=0;v<5;v++){let _=2.1+v*.86,E=3.6-v*.53,F=P(_,E);if(Y([_,F-.4,E],[_,F+1,E],.14,K,"box"),v)for(let B of[.34,.8])Y([_,F+B,E],[_-.86,P(_-.86,E+.53)+B,E+.53],.126,K,"box")}}function $e(){for(let P=0;P<275;P++){let I=y(-35,35),v=y(-41,4);if(v>-9&&d(I)<7)continue;let _=y(9,26),E=y(.28,1.2);w("taper",[I,_*.48,v],[E,_,E],3221300);for(let F=0;F<3;F++){let B=y(0,M),j=y(5,12);Y([I,j,v],[I+3*x(B),j+1,v+3*p(B)],E*.24,oe,"taper")}}}function Qe(){$e();let P=(I,v)=>.13*X(I*.73,v*.6)+A(0,d(I)-4)*.24+A(0,-v-7)*.28;rt(51,46,148,-9,P,(I,v,_)=>f(8543807).lerp(f(4805422),T(1,d(I)*.27))),fe(-2.34,-.04,-5.12,5.66,2.54,-.26,!0),V=ne;for(let I=0;I<29;I++){let v=y(4.7,12)*S([-1,1]),_=y(-14,4);O(v,P(v,_)-.25,_,y(7,17),!0)}for(let I=0;I<4700;I++){let v=y(-8,8),_=y(-7,6),E=P(v,_);if(I<550){St(v,E,_,y(.025,.14),y(.021,.09),y(.05,.22));continue}if(!(d(v)<2.3+.38*x(_*2)&&_>-3||v<0&&v>-5.2&&_<-1.7)){if(I<750&&v<-1.7&&v>-4.9&&_<.1){St(v,E,_,y(.13,.27),.056);continue}I<750?St(v,E,_,y(.3,1.3)):C(v,E,_,y(.16,.57),!1)}}So([.54,.06,1.06]);for(let I=0;I<14;I++){let v=2.7+I%4*.25,_=.16+Math.floor(I/4)*.26,E=-.95+y(-.12,.12);Y([v,_,E],[v,_,E-1.8],.26,K),Y([v,_,E+.01],[v,_,E+.03],.215,15247194)}for(let I of[-2.75,-3.84]){let v=I===-2.75?1.96:.66;w("box",[I,.51,v],[1.06,.93,.96],K);for(let _=-2;_<=2;_++)w("box",[I+.2*_,.5,v+.49],[.18,.86,.038],9523244);for(let _ of[.12,.91])w("box",[I,_,v],[1.17,.15,1.09],11695421);Y([I-.47,.16,v+.54],[I+.47,.86,v+.54],.13,K,"box")}for(let I=0;I<115;I++){let v=S([-1,1])*y(2.05,5.8),_=y(-2.1,5),E=P(v,_);for(let F=0;F<9;F++){let B=y(0,6.28),j=y(.21,.59);w("leaf",[v+.22*x(B),E+.12,_+.22*p(B)],[j*1.3,.079,j*.4],S([9149496,5337389,7641927]),[0,-B,.59],"plant")}}_r(.54,1.56,1.05);for(let I=0;I<85;I++){let v=y(-6,7),_=y(-10,4),E=y(.3,4.5),F=xe([v,E,_],16766801,.079,.079,.93);ae.push(B=>{F.position.y=E+.17*p(B+I),F.material.opacity=.58+.4*p(B*2+I)})}for(let I=0;I<8;I++)w("box",[2.19+.38*x(I*.785),.45,2.43+.38*p(I*.785)],[.079,.93,.104],oe,[0,-I*.785,0]);for(let I=1;I<5;I++)Ve([2.19,.973,2.43],I*.066,.006,10118205);we(-2.69,1.02,1.93),w("cyl",[2.19,.47,2.43],[.79,.95,.79],K),w("cyl",[2.19,.95,2.43],[.74,.025,.74],12947034),Y([2.15,1.05,2.44],[2.9,1.81,2.45],.087,K),w("round",[2.14,1.13,2.44],[.51,.38,.14],9146522,[0,.1,.74],"metal")}function we(P,I,v){w("cyl",[P,I+.25,v],[.21,.41,.21],16761694,[],"lit");for(let _ of[.05,.46])w("cyl",[P,I+_,v],[.31,.085,.31],oe);for(let _=0;_<6;_++)w("box",[P+.11*x(_),I+.24,v+.11*p(_)],[.019,.4,.019],oe);w("cone",[P,I+.58,v],[.33,.19,.33],oe),xe([P,I+.25,v+.12],16747296,1.9,2,.58),me([P,I+.29,v],16747308,3.3,3.5)}let Ne=null,ct=null,Ke=!1,Oe=!1,pt=!1,J;function Ee(){return pt||(J=i.fog,i.fog=W,o.add(Z,$,De),pt=!0),{sun:$,hemi:Z,sky:De,mist:W}}function Le(){if(Rt(),Oe)throw new Error("Use one world per kit");return Oe=!0,Ee(),u?(Ie(),Lt()):l?(Qe(),ri(),wi()):r?He():(mt(),Ba()),r&&!h&&Nt(),q(),V=o,o}function Ve(P,I,v,_,E=[g/2,0,0],F=!1){let B=new lt(new Ii(I,v,6,64),F?new Xt({color:_}):new Gn({color:_,roughness:.44,metalness:.3}));return B.position.set(...P),B.rotation.set(...E),V.add(B),B}function Me(P,I,v,_=!1){let E=new sn(P,I,30,26),F=E.attributes.position,B=[];for(let de=0;de<F.count;de++){let Ae=F.getX(de)/P,re=.5-F.getY(de)/I,ge=(.22*d(Ae)*2+y(0,.09))*b(re,9);F.setXYZ(de,Ae*P*(_?1:.54+re*.63)+re*re*.29,-re*I+ge,(_?.04:-.59)*re+(.087+re*.08)*p(17*Ae+re*3)+.08*p(Ae*28+re*2)),B.push(...f(d(Ae)>.46||re>.949||d(re-.89)<.014||d(d(Ae)*.84+d(re-.45)-.225)<.022||d(Ae)<.038&&re>.31&&re<.57?_e:v).multiplyScalar(.76+.25*x(Ae*17+re*3)).toArray())}E.setAttribute("color",new ht(B,3)),E.computeVertexNormals();let j=new lt(E,new Gn({side:Bt,vertexColors:!0}));j.castShadow=j.receiveShadow=!0,V.add(j);let ie=F.array.slice();return ae.push(de=>{for(let Ae=0;Ae<F.count;Ae++){let re=F.getY(Ae);F.setZ(Ae,ie[Ae*3+2]+.123*re*p(3*de+4*re+F.getX(Ae)*3))}F.needsUpdate=!0,E.computeVertexNormals()}),j}function ve(P){return b(A(0,p(1.75*P-2.82)),8)}function Xe(P,I,v=0,_=!1,E=!0){let F=_?2368310:4613246,B=_?13399619:16434802,j=_?4268881:12590113,ie=_?16726034:5110527,de=(Ae,re,ge,Pe=F,Be=[])=>w(Ae,re,ge,Pe,Be,"metal");return D([P,0,I],v,Ae=>{Ae.scale.setScalar(_?1.39:1.08);for(let ge of[-1,1]){let Pe=[ge*.32,.13,ge*.43],Be=[ge*.24,.59,.13+ge*.31],gt=[ge*.14,1.01,0];Y(Pe,Be,.245,F,"taper","metal"),Y(Be,gt,.283,oe,"cyl"),de("round",[Pe[0],.117,Pe[2]+.086],[.245,.22,.46],F,[0,ge*.3,0]);for(let Ge=0;Ge<3;Ge++)de("round",[Pe[0]+ge*Ge*.027,.131-Ge*.012,Pe[2]+.09+Ge*.111],[.262,.214-Ge*.028,.137],Ge===0?B:F,[.17,ge*.24,0]);de("rock",Be,[.32,.34,.34]);for(let Ge of[.22,.71,.89]){let dt=m(...Pe).lerp(m(...Be),Ge),Ei=m(...Pe).lerp(m(...Be),Ge+.08);Y(dt.toArray(),Ei.toArray(),.236,B,"cyl","metal")}for(let Ge=0;Ge<3;Ge++)de("taper",[ge*(.19+.03*Ge),1.085-Ge*.101,ge*.05],[.27,.16,.48],Ge===2?B:F,[.12,0,-ge*.24])}de("taper",[0,1.31,0],[.78,.62,.48],F,[.11,0,g]),de("rock",[0,1.47,.032],[.73,.52,.53]);for(let ge=0;ge<4;ge++)de("cyl",[0,1.03+ge*.085,0],[.59+.025*ge,.062,.479],ge===1?B:F);de("round",[0,1.11,.244],[.19,.15,.06],_e),de("cyl",[0,1.67,0],[.57,.19,.52],B),de("ball",[0,1.912,.038],[.51,.6,.53]),de("taper",[0,1.84,.11],[.45,.36,.49],F,[.14,0,g]),w("box",[0,1.936,.292],[.33,.058,.129],ie,[],"lit"),de("box",[0,1.991,.217],[.478,.046,.28],B),de("leaf",[0,1.48,.31],[.22,.31,.082],B),w("leaf",[0,1.48,.345],[.131,.19,.054],ie,[],"lit");for(let ge=0;ge<4;ge++)for(let Pe of[-1,1])de("box",[Pe*.194,1.38+ge*.053,.211],[.316,.024,.049],B,[0,Pe*.37,Pe*.37]);de("box",[0,1.9,.342],[.041,.245,.06],B,[.16,0,0]);for(let ge of[-1,1]){for(let Pe=1;Pe<=3;Pe++)de("box",[ge*Pe*.04,1.82,.336-Pe*.011],[.022,.084,.02],1119518);de("ball",[ge*.244,1.94,.024],[.07,.22,.23],B),_&&(Y([ge*.18,1.96,.02],[ge*.41,2.19,-.13],.164,B,"taper","metal"),Y([ge*.41,2.19,-.13],[ge*.47,2.56,-.18],.113,B,"cone","metal"))}if(!_)for(let ge=0;ge<11;ge++)w("leaf",[0,2.21+.13*p(ge*.4),.15-ge*.064],[.092,.24,.25],j,[.25+ge*.19,0,0]);Me(1.28,1.46,j).position.set(0,1.641,-.22);for(let ge of[-1,1]){nt(ge*.32,.026,ge*.43,1.05,1.59);let Pe=[ge*.394,1.536,.01],Be=[ge*.545,1.176,.24],gt=[ge*.38,1.34,.68];if(ge>0&&(Be=_?[.59,1.81,.12]:[.57,1.21,.05],gt=_?[.38,2.06,.45]:[.46,1.04,.53]),Y(Pe,Be,.215,oe),Y(Be,gt,.23,F,"taper","metal"),ge<0&&!_){let Ge=D(gt,-.34,()=>{for(let[dt,Ei,Bs]of[[.76,.067,B],[.68,.089,F],[.48,.097,B],[.43,.121,2307140],[.206,.132,B]])de("cyl",[0,0,Ei],[dt,.069,dt],Bs,[g/2,0,0]);for(let dt=0;dt<8;dt++)de("ball",[.298*x(dt*.785),.298*p(dt*.785),.135],[.055,.055,.055],_e)})}de("rock",gt,[.234,.235,.242],F);for(let Ge=0;Ge<3;Ge++)de("rock",[ge*(.412+.028*Ge),1.61-.069*Ge,.035],[.405,.293,.541],Ge===1?B:F,[0,0,-ge*.23]);_&&Y([ge*.437,1.65,0],[ge*.74,2,-.18],.212,B,"cone","metal");for(let Ge of[.15,.74])Y(m(...Be).lerp(m(...gt),Ge).toArray(),m(...Be).lerp(m(...gt),Ge+.09).toArray(),.232,B,"cyl","metal");if(ge>0){let Ge=Fs(gt,_);Ae.userData.weapon=Ge.uuid,E&&ae.push(dt=>{Ge.rotation.x=_?-.78+.09*p(dt*2)+2.57*ve(dt):1.17+.12*p(dt*2)})}}nt(0,.037,0,3.66,3.4),xe([0,1.93,.39],ie,.64,.38,.49)})}function mt(){It(),w("cyl",[0,-.24,0],[22,.44,22],6643555);for(let v=-12;v<7;v++)for(let _=-9;_<9;_++){let E=(_+v%2*.5)*1.31;w("box",[E,-.097,v],[1.293,.19,.984],f(6709877).multiplyScalar(y(.72,1.12)),[0,y(-.008,.008),0])}for(let v of[-9,-6,-3,3,6,9])for(let _ of[-15,-9,-4,1]){if(d(v)===3&&_>-9)continue;let E=y(6,13);w("taper",[v,E*.5,_],[1.32,E,1.32],6903386)}V=ne;for(let v of[2.93,3.04,3.21,4.38,4.51])Ve([0,.018,0],v,.022,_e);for(let v=0;v<64;v++){let _=M*v/64;w("box",[3.12*x(_),.017,3.12*p(_)],[.107,.023,v%4?.063:.29],_e,[0,-_,0],"metal"),v%8===0&&w("box",[3.78*x(_),.012,3.78*p(_)],[.43,.021,.43],_e,[0,-_+g/4,0],"metal")}for(let v of[-9,-4,1])for(let _ of[-1,1]){let E=(v===-9?3:6)*_;for(let B=0;B<8;B++){w("cyl",[E,B*.94+.46,v],[1.18,.915,1.18],f(7232601).multiplyScalar(y(.84,1.1)));for(let j=0;j<10;j++)w("cyl",[E+.59*x(j*M/10),B*.94+.46,v+.59*p(j*M/10)],[.13,.91,.13],9863534)}for(let B of[.13,.45,.79,4.65,6.78,7.22])w("cyl",[E,B,v],[B===.13?2:1.68,.21,1.68],B===4.65?_e:9008488);for(let B=0;B<13;B++){let j=(B+.5)*g/26;w("box",[_*d(E)*x(j),4.77+d(E)*p(j),v],[d(E)*.119,.77,1.21],f(8942949).multiplyScalar(y(.82,1.16)),[0,0,g/2+_*j])}Me(1.18,4.33,10227745,!0).position.set(E-_*1.04,5.71,v+.63),Y([E,5.74,v+.65],[E-_*1.78,5.74,v+.65],.091,_e)}for(let v=0;v<310;v++){let _=y(-9,9),E=y(-9,5);if(Math.hypot(_,E)<3.55)continue;let F=y(.04,.38)*(d(_)>4?3:1);w("round",[_,.16*F,E],[F,F*.51,F*.7],7561562,[y(-.4,.4),y(0,6),y(-.29,.29)]),N()<.44&&C(_,0,E,.24)}let I=[0,4,-12];for(let v of[1.71,1.93,2.02])Ve(I,v,.032,16767607,[0,0,0],!0);for(let v=0;v<28;v++){let _=v*M/28;w("box",[2.25*p(_),4+2.25*x(_),-12],[.052,v%7?.24:.78,.06],16767607,[0,0,-_],"lit")}xe(I,16759609,9,9,.7);for(let v of[-3.4,3.4]){w("taper",[v,.67,-3],[.76,1.35,.76],3747374),w("taper",[v,1.36,-3],[.96,.42,.96],_e,[0,0,g]);for(let _=0;_<12;_++)w("leaf",[v+y(-.22,.22),1.78,-3+y(-.23,.23)],[.33,y(.43,1.23),.31],S([16747032,16765767]),[0,0,y(-.34,.34)],"lit");me([v,1.91,-3],16739603,8,6),xe([v,1.85,-2.81],16741922,4,4,.84)}Xe(-1.37,1.04,2.08,!1),Xe(1.38,-.78,-1.02,!0),me([-1,3,3],16764817,6,6),me([.9,2,-2],16725267,9,5),me([-2,1.6,1.75],3713791,2,3.6);for(let v=0;v<3;v++){let _=new lt(new jn(3.15+v*.093,3.19+v*.093,68,1,-.18,1.57),new Xt({color:16732446,side:Bt}));_.material.transparent=!0,_.material.depthWrite=!1,ae.push(E=>{_.material.opacity=.09+.91*A(0,p(1.75*E-1.96))}),_.rotation.x=g/2,_.position.set(1.38,.03,-.78),_.rotation.z=g-.55-1.57/2,V.add(_)}for(let v=0;v<190;v++){let _=y(-5,5),E=y(-4,4),F=y(0,5);w("leaf",[_,F,E],[.021,.064,.016],16759863,[0,0,-.62],"lit")}}function Yt(){let P=new ze;t.getDrawingBufferSize(P);let{x:I,y:v}=P;if(!t.extensions.has("EXT_color_buffer_float"))return()=>t.render(i,e);let _=new On(I,v,{type:Di,samples:4,depthTexture:new Ts(I,v)}),E=new Cs(-1,1,1,-1,0,1),F=new ln({uniforms:{image:{value:_.texture},dep:{value:_.depthTexture},planes:{value:new ze},px:{value:new ze(1/I,1/v)},lamp:{value:new ze}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D image,dep;uniform vec2 px,lamp;
 uniform vec2 planes;float depth(vec2 p){return planes.x*planes.y/(planes.y-texture2D(dep,p).r*(planes.y-planes.x));}
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
 void main(){
 float z=depth(v),noise=hash(gl_FragCoord.xy);
 vec3 c=texture2D(image,v).rgb;
 vec2 r=vec2(cos(noise*6.28),sin(noise*6.28));
 mat2 rot=mat2(-.737,.676,-.676,-.737);
 float ao=0.;vec3 bloom=vec3(0.);
 for(int i=0;i<16;i++){
 float u=(float(i)+.5)/16.;
 float radius=clamp(.33/z,.003,.052);
 vec2 offset=r*u*radius*vec2(px.x/px.y,1.);
 float dz=z-depth(v+offset);
 ao+=smoothstep(.012,.06,dz)*(1.-smoothstep(.11,.49,dz));
 vec3 l=texture2D(image,v+r*u*u*vec2(px.x/px.y,1.)*.049).rgb;
 bloom+=max(l-.78,vec3(0.));
 r=rot*r;
 }
 c*=1.-.94*ao/16.;
 c+=bloom*.026;
 float shaft=0.;
 for(int i=0;i<22;i++){
 vec2 a=mix(v,lamp,(float(i)+noise)*.033);
 shaft+=smoothstep(16.,65.,depth(a))*smoothstep(.3,1.,texture2D(image,a).r);
 }
 c+=smoothstep(5.,21.,z)*shaft/39.*${l?"vec3(.08,.19,.29)":h?"vec3(.24,.135,.035)":"vec3(.12,.078,.039)"}*max(0.,1.-distance(v,lamp));
 c*=${l?"1.26":h?"1.12":"1.21"};
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.09);
 c=clamp(c,vec3(.0),vec3(6.));
 c=(c*(1.62*c+.48))/(c*(1.58*c+.91)+.22);
 c+=vec3(.003,.004,.009)*(1.-smoothstep(.0,.16,c.g));
 c*=1.-.59*smoothstep(.28,.79,length(v-.5));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(noise-.5)*.021;
 }`}),B=new lt(new sn(2,2),F);return a.add(B.geometry),a.add(F),a.add(_),()=>{t.getDrawingBufferSize(P),I=P.x,v=P.y,_.setSize(I,v),F.uniforms.planes.value.set(e.near,e.far),F.uniforms.px.value.set(1/I,1/v);let j=m(...l?[9,12,-20]:h?[-8,12,-19]:[-11,12,-58]).project(e);F.uniforms.lamp.value.set(.5+.5*j.x,.5+.5*j.y);let ie=t.getRenderTarget();try{t.setRenderTarget(_),t.render(i,e)}finally{t.setRenderTarget(ie)}t.render(B,E)}}function Lt(){D(r?[2.79,0,-10.41]:[3.68,0,-8.46],-.31,P=>{w("taper",[0,.194,0],[3.02,.56,1.13],K,[0,0,g]),w("cyl",[0,.47,0],[3.12,.097,1.14],_e),Y([0,.38,0],[0,3.89,0],.074,oe),Y([-.16,.73,0],[1.53,.73,0],.053,K);for(let I of[-1,1]){let v=new sn(1,1,18,21),_=v.attributes.position,E=[];for(let F=0;F<_.count;F++){let B=_.getX(F)+.5,j=_.getY(F)+.5;_.setXYZ(F,I*(.061+B*(1-j)*(I<0?.97:1.45)),.76+j*(I<0?2.17:2.81),.29*p(B*g)*(1-j)),E.push(...f(j<.1||j>.68&&j<.78?15483937:16773837).toArray())}v.setAttribute("color",new ht(E,3)),v.computeVertexNormals(),V.add(new lt(v,new Qn({vertexColors:!0,side:Bt})))}ae.push(I=>{P.position.y=.052*p(I*1.21),P.rotation.z=.053*p(I*1.54)})});for(let P=0;P<13;P++){let I=y(-6,11),v=y(10,14),_=y(-34,-27);for(let E of[-1,1])Y([I,v,_],[I+.32*E,v+.14,_+.04],.06,3485236,"cone")}for(let P=0;P<32;P++){let I=y(-17,16),v=y(-24,-18);d(I)<10||si(I,1,v,3.3)}for(let P=0;P<17;P++){let I=y(-14,8),v=y(-17,-16),_=y(.13,.47);w("rock",[I,_,v],[1.1,.71,1],6652984,[],"plant")}}function si(P,I,v,_){w("cyl",[P,I+_*.36,v],[.22,_*.75,.22],K);for(let E=0;E<24;E++)w(r?"card":"rock",[P+y(-1,1),I+_*.72+y(-.63,.88),v+y(-1,1)],[1.53,1.38,1.64],S([13198626,14127895,16556311]),r?[.4*p(E),.17*E,E*.31]:[],r?"autumn":"plant")}function ri(){for(let P=0;P<8;P++){let I=2.34-P*.56,v=-.71-.348*P;St(v,.026,I,.79,.127,.47,10389363)}for(let P=0;P<7;P++)for(let I of[-1,1]){let v=y(2.25,3.25)*I,_=y(2.54,3.58);w("cyl",[v,.17,_],[.064,.29,.064],16764572),w("ball",[v,.302,_],[.23,.16,.23],14302742);for(let E=0;E<4;E++)w("ball",[v+.068*p(E*1.57),.367,_+.068*x(E*1.57)],[.03,.026,.03],16769198)}D([-2.34,-.04,-5.12],-.26,()=>{for(let P=0;P<13;P++){let I=.12+P*2.54/14;for(let v of[-1,1])w("cyl",[v*2.8,I,2.83],[.163,.41,.163],10184252,[g/2,0,0]),w("cyl",[v*2.8,I,3.042],[.122,.018,.122],13207889,[g/2,0,0])}for(let P of[-1.1,1.1])Y([P,0,3.42],[P,2.81,3.42],.16,oe,"box"),Y([P,1.99,3.42],[P*.46,2.52,3.42],.138,K,"box");for(let P=0;P<15;P++)w("box",[(P-7)*.201,2.71,3.19],[.194,.16,1.24],6569772,[.26,0,0]);for(let P=0;P<7;P++)w("box",[0,2.71+P*.309,2.733],[5.47-P*.52,.057,.057],3480858);for(let P of[-1,1])Y([0,5.97,2.852],[P*3.26,2.04,2.852],.14,10249527,"box");for(let P=0;P<4;P++)w("box",[0,.14-P*.046,3.04+P*.28],[2.59,.18,.29],10380087);we(1.1,1.21,3.57)});for(let P=0;P<22;P++){let I=y(0,M),v=y(.28,.76);w("rock",[.54+x(I)*v,.21,1.06+p(I)*v],[.092,.081,.069],16737569,[],"lit")}}function Ba(){for(let P of[-1,1])for(let I=0;I<15;I++){let v=P*(3.06+y(-.69,.69)),_=-8.34+y(-.07,.07),E=y(5.8,7.19);for(let F=0;F<14;F++){let B=v+p(F*.72)*.078;w("leaf",[B,E-.113*F,_],[.218,.261,.07],S([2773290,5591844,8022058]),[0,y(-1,1),F%2?.63:-.63],"plant")}}for(let P=0;P<150;P++){let I=y(0,M),v=y(1.9,5.5);w("leaf",[v*x(I),.031,v*p(I)],[y(.052,.169),.012,.074],S([10037271,11034140,6038294]),[0,y(0,6),0])}for(let P=0;P<4;P++){let I=P*g*.5;Y([.45*x(I),.025,.45*p(I)],[2.87*x(I),.025,2.87*p(I)],.028,11631164,"box","metal")}Ve([0,.024,0],.52,.031,_e)}function wi(P=ne){let I=[],v=[];P.traverse(_=>{_.isSprite&&I.push(_),_.geometry?.type==="OctahedronGeometry"&&!_.isInstancedMesh&&v.push(_)});for(let _ of[I,v]){if(!_.length)continue;let E=_===I,F=new li(E?new sn:new ts(1),new Xt(E?{map:Se,blending:yi,transparent:!0,depthWrite:!1,fog:!1}:{}),_.length);F.frustumCulled=!1,F.instanceMatrix.setUsage(ya),P.add(F);for(let Pe of _)Pe.visible=!1;let B=m(),j=m(),ie=new Fn,de=new Dt,Ae=f(16777215),re=new Dt,ge=new Fn;ae.push(()=>{P.updateWorldMatrix(!0,!0),re.copy(P.matrixWorld).invert(),E&&e.getWorldQuaternion(ge),_.forEach((Pe,Be)=>{Pe.matrixWorld.decompose(B,ie,j),E&&ie.copy(ge),F.setMatrixAt(Be,de.compose(B,ie,j).premultiply(re)),F.setColorAt(Be,Ae.copy(Pe.material.color).multiplyScalar(Pe.material.opacity))}),F.instanceMatrix.needsUpdate=!0,F.instanceColor.needsUpdate=!0})}}function xr({width:P=120,depth:I=130,y:v=0}={}){if(Rt(),Ne)throw new Error("Only one reflective surface per kit");let _=new On(704,396),E=new lt(new sn(P,I),new ln({uniforms:{refl:{value:_.texture},clock:pe,grain:{value:Ce}},vertexShader:"varying vec4 clip;varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;clip=projectionMatrix*viewMatrix*vec4(world,1.);gl_Position=clip;}",fragmentShader:`varying vec4 clip;varying vec3 world;uniform sampler2D refl,grain;uniform float clock;
 void main(){vec2 uv=.5+.5*clip.xy/clip.w;uv.y=1.-uv.y;
 float w=texture2D(grain,world.xz*vec2(.052,.59)+clock*.022).r-.5;
 float w2=texture2D(grain,world.xz*vec2(.2,1.6)-clock*.039).r-.5;
 uv.y+=(w+w2*.33)*.07;
 vec3 view=normalize(cameraPosition-world);
 vec3 c=mix(vec3(.008,.23,.26),texture2D(refl,uv).rgb,.19+.76*pow(1.-abs(view.y),2.));
 c+=.24*smoothstep(.29,.45,w+w2*.36);
 ${r?`c+=vec3(1.,.85,.47)*smoothstep(.194,.37,w+w2*.59)*.73;
 c*=vec3(.93,1.13,1.21);`:""}
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));E.rotation.x=-g/2,E.position.y=v,o.add(E),a.add(_);let F=e.clone(),B=[];return Ne=j=>{if(!E.visible)return;let ie=t.getRenderTarget(),de=[];try{E.visible=!1,F.copy(e),B.length||ne.traverse(re=>{re.isInstancedMesh&&(re.geometry===be.blade||re.geometry===be.leaf||re.geometry===be.card)&&B.push(re)}),B.forEach(re=>{re.visible&&(de.push(re),re.visible=!1)}),e.getWorldPosition(F.position),F.position.y=2*v-F.position.y;let Ae=j?j.clone():e.getWorldDirection(m()).add(e.getWorldPosition(m()));Ae.y=2*v-Ae.y,F.lookAt(Ae),t.setRenderTarget(_),t.render(i,F)}finally{t.setRenderTarget(ie),E.visible=!0,de.forEach(Ae=>Ae.visible=!0)}},E}function So(P){return D(P,0,()=>{nt(0,.1,0,4,3);for(let v=0;v<15;v++)St(.78*x(v*M/15),.115,.78*p(v*M/15),y(.26,.48),y(.26,.45),.36,6904149);for(let v=0;v<8;v++){let _=v*M/8;Y([.65*x(_),.13,.65*p(_)],[.02,.63,.08],.148,4462610)}let I=me([0,.85,.22],16742435,19,8);xe([0,.65,.47],16740366,4,3,.75),r&&(ot(V,0,.13,.28,1.23,1.07),ot(V,.03,.13,-.15,1.32,1.31).rotation.y=.86,ot(V,-.07,.11,.17,.98,.94).rotation.y=-.86);for(let v=0;v<54;v++){let _=new lt(new ts(1),new Xt({color:S([16739590,16757772,16774049])})),E=y(-.36,.36),F=y(-.3,.3),B=y(.055,.19),j=y(.2,.62)-d(E)*.43;_.position.set(E,.46,F),r&&_.material.color.multiplyScalar(2.3),V.add(_),ae.push(ie=>{let de=.8+.3*p(8*ie+v);_.scale.set(B,j*de,B).multiplyScalar(r?.48:1),_.rotation.z=.3*p(v+ie*4),_.position.y=.34+.48*j*de})}ae.push(v=>I.intensity=18+2*p(v*7)+p(v*14.7));for(let v=0;v<3;v++)Y([1.17*x(v*M/3),-.1,1.17*p(v*M/3)],[0,2.03,0],.067,K);Y([0,2.04,0],[0,1.13,0],.021,1644311),w("ball",[0,1.04,0],[.65,.51,.65],2433834,[],"metal"),w("cyl",[0,1.23,0],[.61,.075,.61],4735045,[],"metal");for(let v=0;v<52;v++){let _=N()*6,E=xe([0,0,0],16748839,y(.035,.095),.135,1);ae.push(F=>{let B=(F*.43+v*.076)%1;E.position.set(p(v+B*7)*(.28+B*.33),.43+B*2.53,x(_)*.39),E.material.opacity=1-B*B})}})}function _r(P,I,v){for(let _=0;_<23;_++){let E=xe([0,0,0],12039613,1,1,.14);ae.push(F=>{let B=(_/23+F*.19)%1;E.position.set(P+1.22*B*B+.16*p(6*B+F),I+B*3.73,v+.17*p(_)),E.scale.setScalar(.61+1.54*B),E.material.opacity=.086*p(g*B)})}}function Fs(P=[0,0,0],I=!1){let v=I?2368310:4613246,_=I?13399619:16434802,E=I?16726034:5110527,F=(B,j,ie,de=v,Ae=[])=>w(B,j,ie,de,Ae,"metal");return D(P,0,B=>{B.rotation.x=I?-.96:1.19,F("cyl",[0,.018,0],[.077,.65,.077],oe),F("rock",[0,-.31,0],[.139,.16,.14],_),F("box",[0,.237,0],[.17,.082,.63],_),F("rock",[0,.258,0],[.225,.26,.247],_),F("box",[0,.971,0],[.089,1.323,.229],I?3483192:13031387),F("cone",[0,1.76,0],[.114,.27,.245],14673639);for(let j of[-1,1])w("box",[j*.05,.981,0],[.017,1.29,.039],E,[],"lit");for(let j of[-1,1])w("box",[0,.981,j*.116],[.093,1.32,.02],E,[],"lit");xe([.05,.96,0],E,.56,2,.69),me([0,.81,.07],E,1.7,1.8)})}let Ti=P=>(a.add(P),P);function an(P,I=0,v=0,_=0){let E=new En;return P.add(E),E.position.set(I,v,_),E}function Yn(P,I,v,_=0,E=0,F=0){let B=new lt(I,v);return B.position.set(_,E,F),B.receiveShadow=B.castShadow=!v.isMeshBasicMaterial&&!v.transparent,P.add(B),B}function Oa(P,I=1){return new Xt({color:f(P).multiplyScalar(I),side:Bt})}function di(P,I=.05,v=.7,_=.001){return new Gn({color:P,metalness:I,roughness:v,bumpMap:Ce,bumpScale:_,side:Bt})}function hn(P,I,v,_,E,F,B=F,j=F){let ie=Yn(P,new ns(1,F<.03?6:10,F<.03?4:7),I,v,_,E);return ie.scale.set(F,B,j),ie}function oi(P,I,v,_,E=7){return Yn(P,new ha(new $r(v.map(F=>m(...F))),E,_,6),I)}function Ut(P,I,v,_=()=>{},E=20){let F=[],B=[],j=[];v.forEach(([de,Ae,re=Ae,ge=0],Pe)=>{for(let Be=0;Be<=E;Be++){let gt=M*Be/E,Ge=m(Ae*p(gt),de,ge+re*x(gt));_(Ge,gt,Pe),F.push(...Ge.toArray()),B.push(Be/E,Pe/(v.length-1));let dt=Pe*(E+1)+Be;Pe&&Be&&j.push(dt-E-2,dt-E-1,dt,dt-E-2,dt,dt-1)}});let ie=new Ft;return ie.setAttribute("position",new ht(F,3)),ie.setAttribute("uv",new ht(B,2)),ie.setIndex(j),ie.computeVertexNormals(),Yn(P,ie,I)}function wo(P){for(let v of[...P.children])v.isGroup&&wo(v);let I=new Map;for(let v of P.children)v.isMesh&&!v.userData.dynamic&&!v.isInstancedMesh&&(I.has(v.material)||I.set(v.material,[]),I.get(v.material).push(v));for(let[v,_]of I){if(_.length<2)continue;let E={position:[],normal:[],uv:[]},F=[];for(let j of _){j.updateMatrix();let ie=j.geometry.applyMatrix4(j.matrix),de=E.position.length/3;for(let Ae of Object.keys(E))for(let re of ie.attributes[Ae].array)E[Ae].push(re);if(ie.index)for(let Ae of ie.index.array)F.push(Ae+de);else for(let Ae=0;Ae<ie.attributes.position.count;Ae++)F.push(Ae+de);P.remove(j),ie.dispose()}let B=new Ft;for(let j of Object.keys(E))B.setAttribute(j,new ht(E[j],j==="uv"?2:3));B.setIndex(F),Yn(P,B,v)}}function To(P=.49){return zt||(zt=U()),i.environment=zt,i.environmentIntensity=P,zt}function U(){let v=new Float32Array(131072);for(let E=0;E<128;E++)for(let F=0;F<256;F++){let B=M*F/256,j=E/128,ie=4*(E*256+F),de=b(j,3),Ae=b(A(0,x(3*B+.7)),24)*Math.exp(-34*(j-.61)**2),re=b(A(0,p(B*2)),24)*Math.exp(-94*(j-.39)**2);v[ie]=.026+de*.64+Ae*4+re*5,v[ie+1]=.034+de*.94+Ae*5+re*1.85,v[ie+2]=.054+de*1.44+Ae*7+re*.38,v[ie+3]=1}let _=Ti(new qs(v,256,128,Wn,ti));return _.mapping=jr,_.needsUpdate=!0,_}function Q(P){let I=[[0,0,0],[.98,-.13,0],[1.37,-.2,0],[1.8,1,0],[1.93,1,0],[2.28,.5,.54],[2.84,.08,.94],[3.22,1,.22],[3.34,1,.22],[3.95,.15,0],[4.8,0,0]];P=(P%4.8+4.8)%4.8;let v=1;for(;I[v][0]<P;)v++;let _=I[v-1],E=I[v],F=(P-_[0])/(E[0]-_[0]);return F=F*F*(3-2*F),[_[1]+(E[1]-_[1])*F,_[2]+(E[2]-_[2])*F]}function le({position:P=[0,0,0],yaw:I=0,ashen:v=!1,autoplay:_=!0}={}){let E=an(V,...P);E.rotation.y=I;let F=di(v?5329252:9019315,.83,.275,8e-4),B=di(v?12479282:14263636,.81,.26,32e-5),j=di(3224130,.72,.36),ie=di(2562333,.13,.73),de=di(14870505,.75,.19),Ae=di(v?5117488:10228514,.02,.74,.003),re=Oa(v?16733718:4710399,5),ge=di(v?11215380:13706790,.13,.55),Pe=an(E),Be=an(Pe,0,.71,.018),gt=an(E),Ge=(ye,Ue)=>{ye.z+=.016*b(A(0,x(Ue)),12),ye.y-=.048*b(d(x(Ue)),3)};Ut(Pe,ie,[[-.1,.17,.12],[.36,.232,.132],[.57,.132,.12],[.72,.094,.084]]);for(let ye=0;ye<4;ye++){let Ue=.046+ye*.066,xt=.183+ye*.009;Ut(Pe,F,[[Ue-.04,xt,.137],[Ue,xt+.009,.143],[Ue+.09,xt-.011,.128]],Ge),Ut(Pe,B,[[Ue-.033,xt+.005,.14],[Ue-.02,xt+.009,.146]],Ge)}Ut(Pe,F,[[.236,.185,.126],[.284,.229,.166],[.421,.251,.187],[.531,.21,.144],[.587,.114,.103]],Ge,48),Ut(Pe,B,[[.268,.22,.165],[.283,.234,.17],[.296,.236,.172]],Ge);for(let ye of[-1,1]){for(let Ue=0;Ue<4;Ue++)oi(Pe,B,[[0,.256+Ue*.028,.196],[ye*.116,.315+Ue*.028,.171],[ye*.211,.411+Ue*.023,.109]],.004);for(let Ue=0;Ue<6;Ue++)hn(Pe,B,ye*(.081+Ue*.021),.434+Ue*.008,.178-Ue*.015,.009)}for(let ye=0;ye<3;ye++)Ut(Pe,ye===1?B:j,[[.504+ye*.032,.189-ye*.015,.16],[.556+ye*.032,.17-ye*.015,.133]],Ge);Ut(Pe,ie,[[-.03,.2,.146],[.042,.199,.145]]);for(let ye=0;ye<16;ye++){let Ue=M*ye/16;hn(Pe,B,.203*p(Ue),.008,.147*x(Ue),.013,.022,.013)}Ut(Be,F,[[-.112,.118,.123],[.016,.134,.148],[.091,.121,.127],[.135,.081,.094],[.164,.019,.029],[.167,0,0]],(ye,Ue)=>ye.y-=.032*A(0,-x(Ue)));let dt=(ye,Ue)=>{let xt=A(0,x(Ue));ye.z+=.057*xt**8,ye.y-=.024*xt**3};Ut(Be,j,[[-.11,.11,.132],[.066,.141,.161]],dt),Ut(Be,F,[[-.134,.096,.102],[-.067,.126,.144],[.004,.139,.158]],dt),Ut(Be,B,[[.002,.14,.16],[.011,.141,.161]],dt),Ut(Be,re,[[.02,.137,.161],[.029,.138,.16]],dt),Ut(Be,F,[[.038,.15,.17],[.077,.13,.151],[.124,.086,.107]],dt),Ut(Be,B,[[.036,.151,.172],[.047,.15,.178],[.053,.15,.17]],dt),oi(Be,B,[[0,-.067,.204],[0,.045,.228],[0,.164,.055],[0,.15,-.053],[0,.071,-.137]],.012);for(let ye of[-1,1]){oi(Be,B,[[ye*.121,-.038,.018],[ye*.13,.012,-.03],[ye*.119,.081,-.079],[ye*.052,.149,-.083]],.005);for(let Ue=0;Ue<3;Ue++)oi(Be,B,[[ye*.104,.048,.123-Ue*.018],[ye*.084,.109,.066-Ue*.014],[ye*.039,.161,.016-Ue*.018]],.003);hn(Be,B,ye*.139,.044,.012,.023,.043,.043),hn(Be,j,ye*.157,.044,.012,.014,.025,.025);for(let Ue=0;Ue<6;Ue++){let xt=.33+Ue*.171;oi(Be,ie,[[ye*.117*p(xt),-.074,.133*x(xt)+.058*x(xt)**8],[ye*.14*p(xt),-.013,.16*x(xt)+.057*x(xt)**8]],.006,3)}if(v)for(let Ue=0;Ue<3;Ue++){let xt=an(Be,ye*.111,.086,-.053*Ue);Ut(xt,Ue===0?B:j,[[0,.054],[.059,.049],[.108,.043],[.173,.032],[.246,.021],[.316,.009],[.355,0]],(At,$t)=>{At.x+=ye*(.144*p(At.y*6)+.03),At.z-=At.y*.45,At.y*=1-Ue*.21},14)}else for(let Ue=0;Ue<10;Ue++){let xt=an(Be,ye*(.016+.026*p(Ue)),.142,.041-Ue*.006);Ut(xt,Ue%7?ge:B,[[0,.023],[.08,.026],[.17,.022],[.3,.017],[.46,.003]],(At,$t)=>{let Ln=At.y;At.z-=Ln*(.65+.021*Ue),At.y=.186*p(Ln*8)+.037-Ue*.005,At.x+=.016*p(Ln*13+Ue)},8)}}let Ei=di(v?3477284:8590630,.02,.83),Bs=Yn(gt,new sn(1,1,18,22),Ei);Bs.userData.dynamic=!0;let _h=Bs.geometry.attributes.position,uf=Bs.geometry.attributes.uv,ki=Yn(Pe,new sn(1,1,30,22),Ae);ki.userData.dynamic=!0;let Eo=ki.geometry.attributes.position,za=ki.geometry.attributes.uv,ff=new Float32Array(Eo.count*3);ki.geometry.setAttribute("color",new nn(ff,3)),Ae.vertexColors=!0;for(let ye=0;ye<Eo.count;ye++){let Ue=za.getX(ye),xt=za.getY(ye),At=Ue<.035||Ue>.965||xt<.046||d(xt-.089)<.012||d(d(Ue-.5)+d(xt-.52)-.22)<.018,$t=f(At?14723924:v?4528176:12392229);ff.set($t.toArray(),ye*3)}Ae.color.set(16777215);let vh=[],yh=[];function ka(ye,Ue,xt,At){Ut(ye,Ue,[[0,At*.66],[xt*.21,At*.92],[xt*.58,At],[xt*.9,At*.83],[xt,At*.72]],($t,Ln)=>{$t.z+=.008*x(8*Ln)},24);for(let $t of[.18,.82])Ut(ye,B,[[$t*xt,At*.984],[$t*xt+.016,At*.98]])}for(let ye of[-1,1]){let Ue=an(E),xt=an(E),At=an(E),$t=an(E);vh.push({k:ye,thigh:Ue,shin:xt,knee:At,boot:$t}),$t.position.set(.167*ye,.009,ye*.421),$t.rotation.y=ye*.36,Ut($t,ie,[[0,.087,.173,.059],[.048,.086,.168,.059],[.151,.077,.092,0]]);for(let Ye=0;Ye<6;Ye++){let Kt=an($t,0,.048,.196-Ye*.046);Kt.rotation.x=-.14,Ut(Kt,Ye===0?B:F,[[0,.08,.056],[.029+Ye*.009,.081,.06],[.057+Ye*.012,.031,.036],[.062+Ye*.012,0,0]])}ka(Ue,j,.46,.124),ka(xt,F,.44,.096);for(let Ye of[-1,0,1])oi(xt,Ye===0?B:j,[[Ye*.023,.039,.069],[Ye*.041,.194,.093],[Ye*.032,.374,.081]],.005);hn(At,F,0,0,.024,.112,.121,.13),hn(At,B,0,0,.13,.063,.068,.028),hn(At,j,0,0,.15,.04,.044,.021);let Ln=an(gt,.123*ye,.055,.071*ye);Ln.rotation.z=.32*ye,Ln.rotation.x=-.44*ye;for(let Ye=0;Ye<4;Ye++){let Kt=-Ye*.067;Ut(Ln,F,[[Kt-.079,.149,.171],[Kt+.02,.135,.152]],Ge),Ut(Ln,B,[[Kt-.078,.151,.176],[Kt-.069,.151,.176]],Ge)}let Ga=an(E),vr=an(E),Zt=an(E),un=an(E);yh.push({k:ye,upper:Ga,lower:vr,pad:Zt,hand:un}),ka(Ga,j,.31,.088),ka(vr,F,.305,.082),hn(vr,F,0,0,0,.091,.1,.099);for(let Ye=0;Ye<3;Ye++){let Kt=.09-Ye*.062,Os=(Un,Vi)=>{Un.y-=.042*d(x(Vi))+.033*ye*p(Vi)};Ut(Zt,F,[[Kt-.034,.168,.191],[Kt+.055,.158,.178],[Kt+.119,.105,.127],[Kt+.146,0,0]],Os),Ut(Zt,B,[[Kt-.034,.17,.193],[Kt-.019,.172,.194],[Kt-.013,.17,.193]],Os);for(let Un=0;Un<M;Un+=.63)hn(Zt,B,.169*p(Un),Kt+.006-.042*d(x(Un))-.033*ye*p(Un),.191*x(Un),.009)}for(let Ye=-2;Ye<=2;Ye++)oi(Zt,B,[[ye*.147,.018,Ye*.033],[ye*.164,.092,Ye*.032],[ye*.148,.137,Ye*.024],[ye*.089,.184,Ye*.009]],.004);if(hn(Zt,B,ye*.161,.091,0,.019,.057,.044),hn(Zt,j,ye*.178,.09,0,.012,.042,.03),hn(Zt,re,ye*.189,.089,0,.006,.019,.011),v)for(let Ye=0;Ye<4;Ye++){let Kt=an(Zt,ye*.099,.127,-.13+Ye*.074);Kt.rotation.z=-ye*(.38+.17*Ye),Ut(Kt,B,[[0,.04],[.073,.032],[.187-Ye*.019,.002]])}hn(un,ie,0,0,0,.08,.083,.071);for(let Ye=0;Ye<4;Ye++)hn(un,F,.006,.05-Ye*.032,.038,.077,.02,.049)}let kn=an(E),Va=v?1.38:1.32;Ut(kn,ie,[[-.346,.027],[.095,.027]]);for(let ye=0;ye<15;ye++)Ut(kn,ye%3?j:B,[[-.31+ye*.026,.029],[-.303+ye*.026,.029]],void 0,12);hn(kn,B,0,-.344,0,.051,.077,.051);for(let ye of[-1,1])oi(kn,B,[[0,.116,0],[0,.125,.117*ye],[0,.169,.201*ye],[0,.159,.259*ye]],.022),hn(kn,B,0,.158,ye*.253,.035);Ut(kn,de,[[.118,.024,.065],[.304,.026,.059],[Va-.18,.016,.039],[Va,.001,.001]],void 0,4);for(let ye of[-1,1])oi(kn,re,[[ye*.026,.171,0],[ye*.025,.47,0],[ye*.019,Va-.15,0],[0,Va,0]],.004),hn(kn,B,ye*.022,.132,0,.041,.077,.059),hn(kn,re,ye*.057,.132,0,.014,.039,.026);wo(E);function Ao(ye,Ue,xt,At){let $t=xt.clone().sub(Ue);ye.position.copy(Ue),ye.scale.y=$t.length()/At,ye.quaternion.setFromUnitVectors(se,$t.normalize())}function bh(ye,Ue,xt,At){let $t=Ue.clone().sub(ye),Ln=$t.length()*.5;return $t.normalize(),ye.clone().lerp(Ue,.5).addScaledVector(xt.addScaledVector($t,-$t.dot(xt)).normalize(),Math.sqrt(A(.001,At*At-Ln*Ln)))}function Mh(ye){let[Ue,xt]=Q(ye),At=.047+.249*Ue-.092*xt;ki.rotation.x=-At*.94,ki.position.z=.55*p(At*.94),ki.position.y=.548*(1-x(At*.94))-.13*p(At*.94),gt.position.set(0,.916-.112*Ue+.014*p(4*ye),-.088+.204*Ue),Pe.position.copy(gt.position),Pe.rotation.x=At,Pe.rotation.y=.19-.29*Ue,Be.rotation.x=-At+.07,Be.rotation.y=-Pe.rotation.y;for(let{k:Zt,boot:un,shin:Ye,thigh:Kt,knee:Os}of vh){let Un=un.position.clone().add(m(0,.101,0)),Vi=gt.position.clone().add(m(Zt*.101,0,0)),yr=bh(Un,Vi,m(Zt*.46,0,1),.48);Os.position.copy(yr),Ao(Ye,Un,yr,.44),Ao(Kt,yr,Vi,.46)}let $t=v?1:0,Ln=(v?-.49:.26)+(v?1.41:.62)*Ue+(v?2.42:-.81)*xt,Ga=T(1,A(0,xt/.22))*A(0,Ue)**3,vr=Ln+(v?-.392:.725)*Ga;kn.rotation.x=vr,kn.position.set(0,1.07+$t*.74+(.062-$t*.69)*Ue+(.58-$t*1.52)*xt,.48+.298*Ue),Pe.updateMatrix(),kn.updateMatrix();for(let{k:Zt,upper:un,lower:Ye,pad:Kt,hand:Os}of yh){let Un=m(Zt*.245,.47,0).applyMatrix4(Pe.matrix),Vi=m(0,Zt<0?.008:-.169,0).applyMatrix4(kn.matrix),yr=bh(Un,Vi,m(Zt*.86,-1,-.26),.348);Kt.position.copy(Un),Kt.rotation.x=.29+.36*Ue,Ao(un,Un,yr,.31),Ao(Ye,yr,Vi,.305),Os.position.copy(Vi),Os.rotation.x=vr}for(let Zt=0;Zt<_h.count;Zt++){let un=uf.getX(Zt)-.5,Ye=1-uf.getY(Zt);_h.setXYZ(Zt,un*(.21+Ye*.17),-.62*Ye+.16*d(un)*Ye*Ye,.156+.14*Ye+.045*p(un*16+ye)*Ye-.16*Ye*Ye*Ue)}_h.needsUpdate=!0,Bs.geometry.computeVertexNormals();for(let Zt=0;Zt<Eo.count;Zt++){let un=za.getX(Zt)-.5,Ye=1-za.getY(Zt),Kt=.064*x(33*un+Ye*3+ye*2)+.036*p(51*un-Ye*5+ye);Eo.setXYZ(Zt,un*(.46+Ye*.74)+.109*Ye*p(Ye*3-ye*2),.548-Ye*(1.41-.117*Ue)+Ye**5*(.079*x(29*un)+.17*d(un)+.108*p(ye*3+un*4)),-.165-.023*x(un*5)-Ye*(.32+.137*Ue)-Ye*Ye*(.43+.12*p(3*ye+un))+Kt*(.42+Ye))}Eo.needsUpdate=!0,ki.geometry.computeVertexNormals()}return Mh(0),_&&ae.push(Mh),{actor:E,perform:Mh,blade:kn,head:Be,torso:Pe,legs:vh,arms:yh,hips:gt,cape:ki,sash:Bs,along:Ao,hinge:bh,brass:B,armor:F,leather:ie,darkSteel:j,edge:de,fire:re}}function he(){let P=document.createElement("canvas");P.width=P.height=1024;let I=P.getContext("2d");I.translate(512,512),I.fillStyle="#0b1324",I.fillRect(-512,-512,1024,1024);function v(F,B,j){I.beginPath(),I.arc(0,0,F,0,M),I.lineWidth=j,I.strokeStyle=B,I.stroke()}for(let F=0;F<3;F++){let B=[12,24,48][F];for(let j=0;j<B;j++){I.save(),I.rotate(j*M/B);let ie=[48,222,381][F],de=[284,414,488][F],Ae=[72,67,41][F];for(let re=0;re<3;re++){I.beginPath(),I.moveTo(0,ie+5*re);for(let ge of[1,-1])ge===-1&&I.moveTo(0,ie+5*re),I.bezierCurveTo(ge*(Ae-13*re),ie+(de-ie)*.42,ge*(Ae-13*re),de-31,0,de-6*re);I.fillStyle=re===0?"#ffdb96":re===1?"#101c39":S(["#54c8fe","#229bc3","#d2673a","#dcdffd","#1394c9"]),I.fill("evenodd"),I.strokeStyle=I.fillStyle,I.lineWidth=5,I.stroke()}I.restore()}}for(let F of[38,184,210,364,377,486,499])v(F,"#ffda89",5);v(12,"#fff0ba",39);for(let F=0;F<3200;F++)I.fillStyle=N()<.5?"#ffffff36":"#00081555",I.fillRect(y(-512,512),y(-512,512),y(1,19),y(2,9));let _=Ti(new es(P));_.colorSpace=bn;let E=new Xt({map:_,color:f(16777215).multiplyScalar(1.56),fog:!1});Yn(o,new oa(2.41,96),E,0,5.33,-11.3);for(let F of[2.41,2.55,2.76])Ve([0,5.33,-11.25],F,.091,3686989,[0,0,0]);xe([0,5.33,-11.19],6344703,9,9,.28)}function te(){let P=4936030;w("box",[0,6,-11.8],[27,17,.77],2502978),he();for(let I=-7;I<=7;I++)w("box",[I*.161,1.27,-11.02],[.118,2.77-d(I)*.068,.08],1512225);w("box",[0,1.33,-10.88],[.032,2.6,.035],f(16759890).multiplyScalar(4),[],"lit"),xe([0,1.37,-10.8],16741140,4,2,1.4);for(let I of[-1,1]){for(let v=0;v<6;v++){let _=(1.47+.236*v)*I;w("cyl",[_,2.02,-10.71],[.194,3.74,.194],P),w("cone",[_,4.757-v*.21,-10.71],[.29,1.63,.29],7439770);for(let E of[1.32,2.82,3.03])w("cyl",[_,E,-10.71],[.233,.073,.233],12097888)}for(let v=0;v<9;v++){let _=(v+.5)*g/26;w("box",[I*1.43*x(_),1.71+1.43*p(_),-10.83],[.161,.151,.214],P,[0,0,I*_])}for(let v=0;v<5;v++){let _=2.4-3.35*v,E=I*3.69;for(let F=0;F<10;F++)w("cyl",[E,.39+F*.78,_],[1.01,.77,1.01],f(P).multiplyScalar(.74+.18*p(v+F)));for(let F=0;F<12;F++)w("cyl",[E+.49*p(F*g/6),3.85,_+.49*x(F*g/6)],[.192,7.7,.192],5923436);for(let[F,B]of[[.12,1.67],[.29,1.49],[.41,1.33],[.49,1.28],[.86,1.23],[3.05,1.27],[3.21,1.41],[3.36,1.54],[3.44,1.62]])w("cyl",[E,F,_],[B,.121,B],P);for(let F=0;F<20;F++){let B=(F+.5)*1.307/20;w("box",[I*(-1.31+5*x(B)),3.48+5*p(B),_],[.73,.318,.86],P,[0,0,I*B])}for(let F=0;F<18;F++){let B=(F+.5)*1.29/18;for(let j of[-1,1])w("box",[E,3.54+2.3*p(B),_+j*(2.3*x(B)-2.3)],[.79,.162,.52],P,[j*B,0,0])}if(v>0)for(let F=0;F<3;F++){let B=_+.85+F*.79;w("box",[I*5.06,3.4,B],[.16,6.7,.68],6525354,[],"lit");for(let j of[-1,1])w("cyl",[I*4.91,3.2,B+j*.26],[.077,6.4,.077],P);for(let j=.8;j<7;j+=.8)w("box",[I*4.92,j,B],[.14,.054,.78],P)}v>=2&&(Me(1.08,3.63,6756138,!0).position.set(I*2.87,4.9,_+.18),Y([E,4.93,_+.18],[I*2.12,4.93,_+.18],.046,_e))}for(let v=0;v<7;v++){let _=I*(2.73+.26*p(v*2)),E=1.3-v*1.76;w("taper",[_,.371,E],[.21,.72,.21],2563617);for(let F of[.1,.46,.68,.78])w("cyl",[_,F,E],[.269,.066,.269],_e);w("taper",[_,.84,E],[.52,.185,.52],9528113,[0,0,g]),ot(V,_,.86,E,.64,.89),ot(V,_,.83,E+.054,.46,.75).rotation.y=.75,xe([_,1.09,E+.19],16740386,2.11,2.15,1.2),(v===1||v===4)&&me([_,1.07,E],16738595,3.1,5);for(let F=0;F<15;F++){let B=_+y(-.49,.56),j=E+y(-.55,.54),ie=y(.046,.33);w("cyl",[B,ie*.5,j],[.072,ie,.072],12821102),w("leaf",[B,ie+.032,j],[.038,.092,.038],f(16760664).multiplyScalar(4),[],"lit")}}}for(let I=0;I<7;I++)w("box",[0,.072+I*.15,-6.8-I*.54],[7.1,.16,.57],P);for(let I=0;I<190;I++){let v=S([-1,1])*y(2.78,5),_=y(-10,3),E=y(.068,.55);w("box",[v,E*.21,_],[E,E*.8,E],P,[N(),N(),N()])}}function Te(){let P=Ti(new On(768,432,{type:t.extensions.has("EXT_color_buffer_float")?Di:Hn})),I=Yn(o,new sn(32,36),new ln({uniforms:{map:{value:P.texture},grain:{value:Ce},clock:pe},vertexShader:"varying vec3 wp;varying vec4 clip;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;clip=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position=clip;}",fragmentShader:`uniform sampler2D map,grain;uniform float clock;varying vec3 wp;varying vec4 clip;
 void main(){
 vec2 p=wp.xz;vec2 uv=clip.xy/clip.w*.5+.5;uv.y=1.-uv.y;
 float v=texture2D(grain,p*.23).r;
 vec2 block=p*vec2(.85,1.5);block.x+=.5*mod(floor(block.y),2.);
 vec2 seam=abs(fract(block)-.5);
 float edge=smoothstep(.471,.502,max(seam.x,seam.y)+.022*(v-.5));
 vec2 cellXY=fract(p*3.)-.5;
 float phase=fract(clock*1.41+texture2D(grain,floor(p*3.)*.307).r*21.);
 float wave=sin((length(cellXY)-phase*.49)*126.)*(1.-phase)*exp(-abs(length(cellXY)-phase*.49)*16.);
 float gr=texture2D(grain,p*1.9).r;
 uv+=vec2(.006,.032)*(vec2(v,gr)-.5+wave*.25+edge*.39);
 vec3 reflection=texture2D(map,uv).rgb;
 float ring=abs(length(p)-1.88);
 float angle=atan(p.x,p.y)*32.;
 float inlay=1.-smoothstep(.005,.012,min(abs(ring-.04),abs(ring-.093)));
 inlay+=step(.95,sin(angle))*(1.-smoothstep(.053,.086,ring));
 reflection+=vec3(.29,.105,.037)*inlay;
 vec3 stone=vec3(.022,.035,.048)*(.19+gr*.69);
 float wet=smoothstep(.32,.66,v);
 vec3 col=mix(stone,reflection,.27+.42*wet);
 col*=1.-edge*.79;
 float ao=1.;
 for(int k=-1;k<=1;k+=2){
 for(int j=-1;j<=1;j+=2){
 vec2 dif=p-vec2(float(k)*(1.47+float(j)*.421),float(j*k)*.167);
 ao*=1.-.84*exp(-dot(dif*vec2(4.,8.),dif*vec2(4.,8.)));
 }}
 col*=ao;
 col+=vec3(.009,.019,.035)*v;
 col+=vec3(.12,.21,.31)*pow(max(0.,wave),2.);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}));I.rotation.x=-g/2,I.receiveShadow=I.castShadow=!1;let v=e.clone();Ne=_=>{let E=t.getRenderTarget();try{I.visible=!1,v.copy(e),e.getWorldPosition(v.position),v.position.y*=-1;let F=_?_.clone():e.getWorldDirection(m()).add(e.getWorldPosition(m()));F.y*=-1,v.lookAt(F),t.setRenderTarget(P),t.render(i,v)}finally{I.visible=!0,t.setRenderTarget(E)}}}function Fe(P,I){let v=P==="rain",_=P==="sparks",E=new Float32Array(I*6),F=new Ft;F.setAttribute("position",new nn(E,3));let B=new Zr({color:_?16751158:v?9947119:16766859,transparent:!0,opacity:v?.17:_?1:.59,depthWrite:!1,blending:yi}),j=new sa(F,B);j.frustumCulled=!1,o.add(j);let ie=Array.from({length:I},()=>[N(),N(),N(),N()]);ae.push(de=>{let Ae=((de-1.8)%4.8+4.8)%4.8;Ae>=1.42&&(Ae-=1.42);for(let re=0;re<I;re++){let[ge,Pe,Be,gt]=ie[re],Ge=re*6;if(_){let dt=Ae*(1+Pe*6);E[Ge]=dt*x(ge*M),E[Ge+1]=qe(de)+dt*p(ge*M)*.73-4*Ae*Ae,E[Ge+2]=dt*(gt-.5),E[Ge+3]=E[Ge]+.142*Be*x(ge*M),E[Ge+4]=E[Ge+1]+.126*Be*p(ge*M)-Ae*.09,E[Ge+5]=E[Ge+2]}else{let dt=((Be*13-de*(v?6.2:.2))%7+7)%7;E[Ge]=(ge-.5)*14+dt*.101+(v?0:p(gt*6+de)*.47),E[Ge+1]=dt,E[Ge+2]=Pe*14-10,E[Ge+3]=E[Ge]+(v?.016:.009),E[Ge+4]=dt+(v?.117+.122*gt:.014),E[Ge+5]=E[Ge+2]}}_&&(j.visible=Ae<.4,B.opacity=A(0,1-Ae*2.53),B.color.set(16744745).multiplyScalar(6)),F.attributes.position.needsUpdate=!0})}function qe(P){let I=P%4.8;return I>=3.22&&I<4.6?1.36:1.65}function He(){W.color.set(2111569),W.density=.061,o.remove(De),Z.intensity=.25,Z.color.set(9616127),Z.groundColor.set(8537171),$.position.set(-3,6,4),$.color.set(12181503),$.intensity=.54,$.castShadow=!1,To(.49),i.background=kt=f(3757683),te(),Te();let P=le({position:[-1.47,0,0],yaw:g/2}),I=le({position:[1.47,0,0],yaw:-g/2,ashen:!0});for(let E of[-1,1])nt(1.44*E,.011,0,2.19,1.11),me([E*1.31,2.26,-1.21],E>0?16740902:7391999,4,4.6),me([E*.9,1.42,.34],E>0?16730130:1622015,.34,1.41);let v=me([0,1.65,.1],16756562,1,2.36),_=xe([0,1.65,.08],16755260,1.48,1.48,1);ae.push(E=>{let F=T(d(E%4.8-1.8),d(E%4.8-3.22)),B=Math.exp(-F*12);v.position.y=_.position.y=E%4.8>2.51?1.36:1.65,v.intensity=B*2.64,_.material.opacity=B*3}),tt(P,4377599),tt(I,16741651),Fe("rain",1110),Fe("sparks",143)}function ut(){let P=new ze,I=new Cs(-1,1,1,-1,0,1),v=Ti(new sn(2,2)),_=t.extensions.has("EXT_color_buffer_float"),E=(ge=!1)=>Ti(new On(2,2,{type:_?Di:Hn,depthBuffer:ge,depthTexture:ge?new Ts(2,2):null,samples:0})),F=E(!0),B=Array.from({length:5},()=>E());function j(ge,Pe){return new lt(v,Ti(new ln({uniforms:ge,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v; uniform sampler2D src;uniform vec2 inv;
`+Pe})))}let ie=j({src:{value:null},inv:{value:new ze},first:{value:!1}},`
 uniform bool first;
 void main(){
 vec3 s=vec3(0.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
 vec3 c=texture2D(src,v+vec2(float(x),float(y))*inv*1.14).rgb;
 if(first)c=clamp(c-.69,0.,5.);
 s+=c*(x==0?2.:1.)*(y==0?2.:1.);
 }
 gl_FragColor=vec4(s/16.,1.);
 }`),de=j({src:{value:F.texture},inv:{value:new ze},dep:{value:F.depthTexture},a:{value:B[1].texture},b:{value:B[2].texture},c:{value:B[3].texture},d:{value:B[4].texture},planes:{value:new ze},lightXY:{value:new ze}},`
 uniform sampler2D dep,a,b,c,d;
 uniform vec2 planes,lightXY;
 float depth(vec2 uv){return planes.x*planes.y/(planes.y-texture2D(dep,uv).r*(planes.y-planes.x));}
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
 void main(){
 vec3 raw=texture2D(src,v).rgb;
 float z=depth(v),n=hash(gl_FragCoord.xy);
 vec2 dir=vec2(sin(n*6.28),cos(n*6.28))*vec2(inv.x/inv.y,1.);
 float ao=0.;
 for(int i=0;i<5;i++){
 dir=mat2(-.737,.676,-.676,-.737)*dir;
 float dz=z-depth(v+dir*min(.045,.23/z)*((float(i)+.5)/6.));
 ao+=smoothstep(.012,.058,dz)*(1.-smoothstep(.09,.52,dz));
 }
 raw*=1.-ao*.084;
 vec3 glow=texture2D(a,v).rgb*.14+texture2D(b,v).rgb*.16+texture2D(c,v).rgb*.19+texture2D(d,v).rgb*.28;
 vec3 rays=vec3(0.);
 for(int i=0;i<5;i++){
 vec2 uv=mix(v,lightXY,.082*(float(i)+n));
 rays+=smoothstep(${h?"10.,14.":"10.,27."},depth(uv))*max(vec3(0.),texture2D(b,uv).rgb);
 }
 vec3 col=raw+glow*${h?".54":l?".51":".36"}+rays*.049*smoothstep(3.,10.,z);
 col*=${h?"vec3(.86,.91,.99)":l?"vec3(1.14,1.16,1.19)":"vec3(.91,.95,1.)"};
 col*=1.-.39*smoothstep(.26,.75,distance(v,vec2(.5)));
 col=max(col,vec3(0.));
 col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
 col=mix(vec3(dot(col,vec3(.21,.72,.07))),col,${h?".9":"1.04"});
 col+=vec3(.002,.004,.008)*(1.-smoothstep(.0,.22,col.g));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(n-.5)*.016;
 }`),Ae=j({src:{value:F.texture},inv:{value:new ze},halo:{value:B[1].texture}},`
    uniform sampler2D halo;
    void main(){
      vec3 base=texture2D(src,v).rgb;
      vec3 col=(base+texture2D(halo,v).rgb*.22)*vec3(.91,.95,1.);
      col*=1.-.39*smoothstep(.26,.75,distance(v,vec2(.5)));
      col=max(col,vec3(0.));
      col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`),re=m(...h?[0,5.33,-11.3]:l?[9,12,-20]:[-11,12,-58]);return(ge=!1)=>{let Pe=t.getRenderTarget();t.getDrawingBufferSize(P),F.setSize(P.x,P.y);let Be=de.material.uniforms,gt=ie.material.uniforms;try{t.setRenderTarget(F),t.render(i,e);let dt=F;for(let Ei of B)if(Ei.setSize(A(1,dt.width>>1),A(1,dt.height>>1)),gt.src.value=dt.texture,gt.inv.value.set(1/dt.width,1/dt.height),gt.first.value=dt===F,t.setRenderTarget(Ei),t.render(ie,I),dt=Ei,ge&&Ei===B[1])break}finally{t.setRenderTarget(Pe)}Be.inv.value.set(1/P.x,1/P.y),Be.planes.value.set(e.near,e.far);let Ge=re.clone().project(e);Be.lightXY.value.set(Ge.x*.5+.5,Ge.y*.5+.5),t.render(ge?Ae:de,I)}}function ot(P,I,v,_,E,F){let B=new ln({transparent:!0,depthWrite:!1,blending:yi,side:Bt,uniforms:{noiseMap:{value:Ce},tick:pe,offset:{value:I*3+_}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D noiseMap;uniform float tick,offset;varying vec2 v;
 void main(){
 vec2 p=v*vec2(.51,.76)+vec2(offset,-tick*.55);
 float n=texture2D(noiseMap,p).r;
 float q=texture2D(noiseMap,p*vec2(3.,1.5)+vec2(tick*.14,tick*.36)).r;
 float l=1.-v.y-abs(v.x-.5+(n-.5)*v.y*.91)*1.89+(q-.5)*.75+(n-.5)*.74;
 l*=smoothstep(.0,.12,v.y)*(1.-smoothstep(.68,.97,v.y));
 vec3 fire=mix(vec3(1.9,.1,.008),vec3(4.8,2.1,.17),smoothstep(.18,.65,l));
 gl_FragColor=vec4(fire,smoothstep(.03,.26,l)*smoothstep(0.,.19,min(v.x,1.-v.x))*.78);
 #include <colorspace_fragment>
 }`});return Yn(P,new sn(E,F),B,I,v+F*.5,_)}function tt(P,I){let _=new Float32Array(54),E=[],F=[];for(let de=0;de<9;de++)F.push(de/8,0,de/8,1),de&&E.push(de*2-2,de*2-1,de*2,de*2,de*2-1,de*2+1);let B=new Ft;B.setAttribute("position",new nn(_,3)),B.setAttribute("uv",new ht(F,2)),B.setIndex(E);let j=Yn(P.actor,B,new ln({transparent:!0,side:Bt,depthWrite:!1,blending:yi,uniforms:{tint:{value:f(I)}},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 coord;uniform vec3 tint;void main(){gl_FragColor=vec4(tint,(1.-coord.x)*pow(coord.y,1.45)*.87);
 #include <colorspace_fragment>
 }`}));j.frustumCulled=!1;let ie=-1;ae.push(de=>{let Ae=ie<0||de<ie||de-ie>.15;ie=de,_.copyWithin(6,0),P.blade.updateWorldMatrix(!0,!1);let re=P.actor.matrixWorld.clone().invert().multiply(P.blade.matrixWorld);for(let ge=0;ge<2;ge++)_.set(m(0,ge?1.32:.16,0).applyMatrix4(re).toArray(),ge*3);if(Ae)for(let ge=1;ge<9;ge++)_.set(_.subarray(0,6),ge*6);B.attributes.position.needsUpdate=!0})}function Tt(){let P=L;for(let I of[!1,!0]){let v=document.createElement("canvas");v.width=v.height=256;let _=v.getContext("2d");if(_.lineCap="round",I)for(let B=0;B<15;B++){let j=128+(B%2?1:-1)*(B*6.7),ie=y(30,90);_.lineWidth=3,_.strokeStyle="#706c53",_.beginPath(),_.moveTo(5,125),_.lineTo(ie,128),_.lineTo(234,j),_.stroke();for(let de=0;de<55;de++){let Ae=N(),re=ie+Ae*(237-ie),ge=128+(j-128)*Ae;_.strokeStyle=S(["#acb8a5","#cad4a7","#778373","#efefd9"]),_.lineWidth=y(.9,2.3),_.beginPath(),_.moveTo(re,ge),_.lineTo(re+y(3,17),ge+y(-13,13)),_.stroke()}}else for(let B=0;B<182;B++){let j=N()*M,ie=Math.sqrt(N())*108;_.fillStyle=S(["#fffacf","#dfd3ad","#c8ab95","#fbefc3","#c18f65"]),_.beginPath(),_.ellipse(128+ie*x(j),128+ie*p(j),y(6,19),y(3,9),y(0,M),0,M),_.fill()}let E=Ti(new es(v));E.colorSpace=bn;let F=new Qn({map:E,alphaTest:.48,side:Bt,emissive:I?133127:2625793});F.onBeforeCompile=B=>{B.uniforms.clock=pe,B.vertexShader=`uniform float clock;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y+=.038*uv.x*sin(clock*1.87+instanceMatrix[3].x*2.+instanceMatrix[3].z);
 `)},ue[I?"fir":"autumn"]=F}be.card=new sn(1,1,2,1),L=P}function Nt(){if(To(l?.085:.32),l){W.color.set(2443367),W.density=.065,$.color.set(7916543),$.intensity=1.82,Z.intensity=.51,Fe("motes",97);for(let P=0;P<4;P++){let I=-6-P*1.66;xe([2.05+.24*P,3.39,I],9097215,6.5,9,.26)}for(let P=0;P<8;P++){let I=1.21+P*.83,v=-5.48+.27*P,_=A(0,d(I)-4)*.24;if(w("taper",[I,.57+_,v],[.141,1.62,.14],K),P>0)for(let E of[.38,.84])Y([I-.87,E+_,v-.3],[I+.02,E+_,v],.113,8410165,"box");(P===0||P===4)&&we(I,_+1.32,v)}for(let P=0;P<50;P++){let I=y(-2.43,.37),v=y(-1.2,4.25);d(I-.54)<1.19&&d(v-1.06)<1.3||w("leaf",[I,.062,v],[.097,.022,.058],S([12415553,15309649,10375972]),[0,y(0,6),.026])}for(let P=0;P<68;P++){let I=S([-1,1])*y(2.2,4.5),v=y(-1.12,4.23);for(let _=0;_<5;_++){let E=y(0,M),F=y(.26,.83);for(let B=0;B<3;B++){let j=B/8;for(let ie of[-1,1])w("leaf",[I+F*j*x(E)+ie*.046*p(E),.075+F*(1.34*j-j*j),v+F*j*p(E)-ie*.046*x(E)],[.181-.104*j,.02,.053-.018*j],S([5733427,4751689,6854979]),[.33,-E+ie*.93,.31],"plant")}}}}else{$.position.set(-14,9,1),$.color.set(16765601),$.intensity=3.15,Z.intensity=1.36,W.color.set(16244942),W.density=.0101,Fe("motes",158),xe([18,15,-34],16764536,39,39,.48);for(let P=0;P<18;P++){let I=-y(8.2,12.52),v=y(-11.72,-5);St(I,.01,v,y(1,3.31),y(.45,1.41),y(1,1.69),6710622),P%3===0&&O(I,.52,v,y(2.89,6.46),!0)}for(let P=0;P<23;P++){let I=-12+P*.806,v=-16.62+.68*x(P*.41);if(!(I>-7.5&&I<.5)){for(let _=0;_<4;_++)w("box",[I,.261+_*.339,v],[.78,.32,.53],f(10193012).multiplyScalar(y(.61,1.08)),[.016,.094*p(P*.41),.019]);w("box",[I,1.481,v],[.781,.136,.69],7823437)}}for(let P=0;P<22;P++){let I=P/21,v=-8.1+I*9.3,_=3.32-.77*p(I*g);(!P||P===21)&&Y([v,0,-15.2],[v,_+.26,-15.2],.084,K),P&&Y([v,_,-15.2],[v-9.3/21,3.32-.77*p((I-1/21)*g),-15.2],.022,K),w("cone",[v,_-.24,-15.2],[.316,.51,.057],S([13841939,1281172,16756537,16774620]),[0,0,g],"plant")}for(let P=0;P<80;P++){let I=y(-1,6.34),v=y(1.03,4.79)*S([-1,1]),_=y(.5,.99),E=1.46+.43*X(v*.38,I*.38)+.21*I-.17*A(0,3-I)+.08*d(v);Y([v,E,I],[v,E+_,I],.012,6394678,"cyl","plant");let F=S([12620031,7754201,16765770,16747605]);for(let B=0;B<18;B++){let j=B*2.4,ie=.048-B*.0017;w("leaf",[v+x(j)*ie,E+_-B*.014,I+p(j)*ie],[ie*1.61,.05,ie],F,[0,-j,.84],"plant")}}for(let P=0;P<10;P++){let I=y(-14,6),v=y(-21,-17);xe([I,1.89,v],16762473,1.46,1.36,.39)}}}let zt=null,kt=null,Vt=i.environmentIntensity,at=i.environment,en=i.background;function Rt(){if(!t?.isWebGLRenderer||!e?.isPerspectiveCamera)throw new TypeError("Supply WebGLRenderer and PerspectiveCamera")}function Dn(){if(!Ke){Ke=!0,o.removeFromParent(),zt&&i.environment===zt&&(i.environment=at,i.environmentIntensity=Vt),kt&&i.background===kt&&(i.background=en),pt&&i.fog===W&&(i.fog=J);for(let P of[...Object.values(be),...Object.values(ue),Ce,Se,De.geometry,De.material])a.add(P);o.traverse(P=>{P.isInstancedMesh&&a.add(P),P.geometry&&!P.isSprite&&a.add(P.geometry),P.material&&a.add(P.material),P.shadow&&a.add(P.shadow)});for(let P of a)P.dispose();a.clear(),H.clear(),o.clear(),ae.length=0,ct=null,Ne=null}}return r&&Tt(),i.add(o),{group:o,detail:ne,world:Le,lighting:Ee,grid:rt,mountains:It,noise:X,forest:$e,pine:O,branching:je,tuft:C,boulder:St,house:fe,lantern:we,cloth:Me,ring:Ve,champion:le,form:Ut,cord:oi,orb:hn,skin:di,consolidate:wo,atmosphere:Fe,reflections:To,swipe:tt,knight:Xe,weapon:Fs,smoke:_r,water:xr,fire(P=0,I=0,v=0){return D([P,I,v],0,_=>{So([0,0,0]),_r(0,1.5,0),e&&wi(_)})},cluster:D,put:w,beam:Y,glow:xe,light:me,contact:nt,flush:q,update(P){if(Ke)throw new Error("Kit disposed");q(),pe.value=P,ae.forEach(I=>I(P))},reflect(P){Ne&&Ne(P)},finish(P=!1){Rt(),ct??=r?ut():Yt(),ct(P)},dispose:Dn}}function Bp(i,e){let{hemi:t,sun:n,sky:s,mist:r}=e.lighting();s.visible=!1,n.castShadow=!0,n.position.set(-9,9,-14),n.color.set(16767637),n.intensity=3.1,n.target.position.set(0,0,-6),i.add(n.target),Object.assign(n.shadow.camera,{left:-14,right:14,top:15,bottom:-15,near:.5,far:46}),n.shadow.camera.updateProjectionMatrix(),n.shadow.mapSize.set(1024,1024),n.shadow.bias=-37e-5,n.shadow.normalBias=.041,t.color.set(11256550),t.groundColor.set(12087632),t.intensity=.78;let o=new Js(11782911,.77);o.position.set(6,6,9),i.add(o),r.color.set(15650480),r.density=.012,e.atmosphere("motes",113);let a=new lt(new ns(201,36,22),new ln({side:dn,depthWrite:!1,uniforms:{sx:{value:-.13},sy:{value:.165},dusk:{value:0},clock:{value:0}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v; uniform float sx,sy,dusk,clock;
 float hsh(vec2 q){vec3 k=fract(q.xyx*vec3(.1031,.103,.0973)); k+=dot(k,k.yzx+33.33);return fract((k.x+k.y)*k.z);}
 float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hsh(i),hsh(i+vec2(1.,0.)),u.x),mix(hsh(i+vec2(0.,1.)),hsh(i+1.),u.x),u.y);}
 void main(){vec3 p=normalize(v);float h=p.y;
 vec3 c=mix(vec3(1.5,.708,.318),vec3(.12,.295,.52),smoothstep(-.01,.42,h));
 c=mix(c,vec3(.029,.078,.196),smoothstep(.28,.84,h));
 c=mix(c,mix(vec3(.831,.191,.079),vec3(.039,.032,.162),smoothstep(.008,.31,h)),dusk);
 vec2 q=p.xy*vec2(4.,11.)+vec2(clock*.013,0.);
 float n=noise(q)*.48+noise(q*2.3)*.26+noise(q*4.9)*.14+noise(q*10.2)*.075+noise(q*22.)*.04;
 c=mix(c,mix(vec3(1.,.716,.581),vec3(.26,.276,.37),smoothstep(.45,.72,n)),smoothstep(.42,.59,n)*.85);
 float d=length(p-normalize(vec3(sx,sy,-1.)));
 c+=vec3(2.6,1.36,.56)*exp(-d*9.)+vec3(6.,3.1,1.2)*exp(-d*35.);
 c+=vec3(8.,7.,4.)*(1.-smoothstep(.045,.048,d));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));i.add(a);let c=cs(1608),l=(H,ee)=>H+c()*(ee-H),h=H=>H[Math.floor(c()*H.length)],u=it(i),m=it(i),f=it(i),p=[3496004,1654326,2703925],x=[14042127,15955475,12984332,16755752],g=[14972679,11750409,15245589,16762171];function d(H,ee,se,w=!0){w?e.branching(H,-.17,ee,se,c()>.48?x:g):e.pine(H,-.14,ee,se,!1)}function A(H,ee,se,w,q,Y,D){let me=bi(H,h([5788775,7039074,4538181,5327190]),ee,w,se,q,D,Y,l(-.21,.22),l(-.3,.32));me.rotation.y=l(-.68,.65)}function T(H,ee,se,w,q,Y,D){Ct(H,D,ee,se+Y*.5,w,q,q*1.1,Y,10);for(let me of[.1,.67,.91,1])Ct(H,5326936,ee,se+Y*me,w,q*1.16,q*1.12,q*.14,10);for(let me=0;me<4;me++){let Re=(me-1.5)*.628;st(H,2104880,ee+et(Re)*q,se+.803*Y,w+qt(Re)*q,q*.14,Y*.134,q*.14),st(H,15439949,ee+et(Re)*q*1.028,se+.798*Y,w+qt(Re)*q*1.028,q*.092,Y*.093,q*.123)}Ct(H,2372686,ee,se+Y+q*1.32,w,.028,q*1.34,q*2.71,10),Jt(H,6109489,[ee,se+Y+q*2.59,w],[ee,se+Y+q*3.6,w],.043*q),st(H,12197922,ee+.58*q,se+Y+3.31*q,w,1.16*q,.52*q,.034)}for(let H=0;H<2;H++){let ee=-96-H*37,se=new sn(260,48,160,19).rotateX(-bt/2),w=se.attributes.position,q=[];for(let D=0;D<w.count;D++){let me=w.getX(D),Re=w.getZ(D),Se=e.noise(me*.11,Re*.11+H*4),xe=e.noise(me*.31+12,Re*.408),nt=-6+Qt(0,1-gn(Re)/24)*(18+H*13+6*et(me*.23+H*5)+10*Se+6*xe+Xn(9,gn(me)*.23));w.setXYZ(D,me+l(-.68,.68),nt,ee+Re);let De=new Ze(nt+4*xe>23?15131351:nt>10?5003115:1652805);De.multiplyScalar(1+Se*.42),q.push(...De.toArray())}se.setAttribute("color",new ht(q,3)),se.computeVertexNormals();let Y=new lt(se,new Qn({vertexColors:!0,flatShading:!0}));i.add(Y)}let b=it(f,-3,0,-68);b.scale.setScalar(.87);for(let H=0;H<39;H++){let ee=l(-22,22),se=Qt(2,9-gn(ee)*.41);A(b,ee,l(-4,4),1.8,l(3,6),l(4,7),se)}for(let H=-3;H<=3;H++){let ee=9-gn(H)*1.7;st(b,8811366,H*3.7,ee*.65,-1,3.97,ee*1.56,6);for(let se=-2;se<=2;se++)st(b,9140333,H*3.7+se*.741,ee*1.44,2,.49,.77,.86);H%2&&T(b,H*3.79,2,2,1.53,ee+2,8681327)}T(b,0,8,0,2.49,11.2,12034445),T(b,-4.3,7,-2.3,1.59,9.52,13149584),T(b,4.59,6,-2.5,1.27,11.6,9731442),T(b,1.3,5.3,4.18,1.18,9.2,9141624),ii(b);let M=it(f);for(let H=0;H<118;H++){let ee=l(-67,67),se=l(2,12)+Xn(11,gn(ee)*.32),w=l(-66,-43);gn(ee)<7&&(se*=.46);let q=h(p);for(let Y=0;Y<3;Y++)Ct(M,q,ee,se*(.24+Y*.233),w,.04,se*(.24-Y*.053),se*.64,6)}ii(M);let L=1024,N=document.createElement("canvas");N.width=N.height=L;let y=N.getContext("2d"),S=y.createImageData(L,L),R=cs(420);for(let H=0;H<L;H++)for(let ee=0;ee<L;ee++){let se=2*bt*H/L,w=2*bt*ee/L,q=e.noise(qt(w)*4+et(se*2),et(w)*3+qt(se)*3),Y=R(),D=gn(gn(ee-512+4*et(se)+5*et(3*se))-98),me=D<9?38:D<16?-19:0,Re=166+q*41+et(se*28+et(w*7)*2.5+4*q)*7+Y*44-me;Y<.056&&(Re-=76);let Se=4*(ee+L*H);S.data[Se]=Re,S.data[Se+1]=Re,S.data[Se+2]=Re,S.data[Se+3]=255}y.putImageData(S,0,0);for(let H=0;H<4800;H++){let ee=c()*L,se=c()*L,w=l(.45,4.5);y.fillStyle="rgba(22,15,18,.42)",y.beginPath(),y.ellipse(ee,se+1,w,w*.55,0,0,bt*2),y.fill(),y.fillStyle=h(["#97989a","#afa698","#e3c999","#867872","#978b84"]),y.beginPath(),y.ellipse(ee,se,w,w*.57,l(-.4,.4),0,bt*2),y.fill()}let k=new es(N);k.colorSpace=bn,k.wrapS=k.wrapT=ws,k.repeat.set(9,10),k.anisotropy=4;let X={value:1e3},z=it(u),W=cs(86);for(let H of[-1,1]){st(z,3286068,0,-6,-4+H*4.5,20,11.7,1.1);for(let ee=-11;ee<=11;ee++){let se=ee*.82,w=5+W()*3.5,q=[4798272,6899524,9001026,5717313][Math.floor(W()*4)];Ct(z,q,se,-w*.5-.07,-4+H*4.15,.56,.91,w,6,0,.02),bi(z,10841160,se,-.105,-4+H*4.24,.69,.19,.59)}for(let ee of[-5.6,5.6]){Ct(z,4335417,ee,.77,-4+H*4.65,.103,.154,1.64);for(let se=0;se<3;se++)Ct(z,16761682,ee,.92+se*.25,-4+H*4.65,.138,.138,.125);st(z,13316897,ee+Math.sign(ee)*.39,1.37,-4+H*4.65,.79,.46,.05)}}for(let H of[-8.36,8.36])st(z,3745329,H,-5,-4,1,10,9);st(z,1532790,0,-6.31,-4,20,.15,10);for(let H=0;H<78;H++)st(z,H%4?4229274:12378845,W()*16-8,-6.2,-1-W()*6,W()*2.2+.21,.08,.03+W()*.13);ii(z),z.visible=!1;function Z(H,ee){let se=new sn(130,150,92,32).rotateX(-bt/2),w=se.attributes.position,q=[];for(let me=0;me<w.count;me++){let Re=w.getX(me),Se=w.getZ(me),xe=e.noise(Re*.13,Se*.131),nt=Qt(0,gn(Re)-(ee?2.5:5.9));w.setY(me,nt*.085*(1+xe)*.77-.038);let De=new Ze(11172183).lerp(new Ze(7436075),Xn(1,nt*.79));De.multiplyScalar(1+xe*.22+c()*.07),q.push(...De.toArray())}se.setAttribute("color",new ht(q,3)),se.computeVertexNormals();let Y=ee?k.clone():k,D=new lt(se,new Gn({map:Y,bumpMap:Y,bumpScale:.039,vertexColors:!0,roughness:.81}));D.receiveShadow=!0,H.add(D),D.position.z=-46,ee||(D.material.onBeforeCompile=me=>{me.uniforms.edgeZ=X,me.vertexShader=`varying vec3 terrainPos;
`+me.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
terrainPos=(modelMatrix*vec4(position,1.)).xyz;`),me.fragmentShader=`uniform float edgeZ;varying vec3 terrainPos;
`+me.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(abs(terrainPos.x)<8.&&terrainPos.z<edgeZ&&terrainPos.z>edgeZ-8.)discard;`)})}Z(u,!1),Z(m,!0);function $(H,ee,se,w){Ct(H,3813425,ee,w*.5,se,.117,.186,w),Ct(H,2039084,ee,w,se,.358,.12,.417);for(let q of[.3,.94,1.06])Ct(H,11829304,ee,w*q,se,q>1?.368:.176,q>1?.368:.176,.083,8)}function ce(H,ee,se){e.put("ball",[H,se+.31,ee],[.37,.79,.37],new Ze(7,2.2,.18),[],"lit"),e.glow([H,se+.36,ee],16743972,4.1,4.3,.68),e.glow([H,se+.41,ee],16757798,1.3,2.16,.88)}function ne(H,ee,se=!1){let w=it(H);for(let Y of[-1,1]){if(ee%4===1&&T(w,Y*12.29,0,.46,2.12,8.64,6707797),ee%3===0){for(let D=-2;D<=2;D++)st(w,4338484,Y*7.28,.55,D*3,.18,1.51,.18,0,l(-.12,.1));for(let D of[.41,.95])st(w,6636582,Y*7.28,D,0,.12,.149,12.57)}for(let D=0;D<13;D++){let me=l(7.7,16)*Y,Re=l(-7.4,7.4),Se=l(.43,1.95);A(w,me,Re,.19,Se,.82*Se,Se*.65)}if(ee%2===0&&$(w,Y*6.91,1,2.4),ee%3===2){let D=7.48*Y;Ct(w,3811638,D,3.25,1,.068,.13,6.5),Ct(w,14720067,D,6.66,1,.012,.15,.46),Jt(w,13211466,[D-.93,6.13,1],[D+.93,6.13,1],.058),st(w,9769767,D,4.59,1,1.38,3,.09);for(let me of[-1,1])st(w,13540152,D+me*.631,4.59,1.06,.034,2.97,.03);st(w,15840069,D,4.77,1.07,.52,.52,.06,0,bt/4),st(w,9116960,D,4.77,1.12,.32,.32,.03,0,bt/4)}}ii(w).castShadow=!0;let q=e.cluster([0,0,0],0,()=>{for(let Y of[-1,1]){let D=se?3.48:6.3;ee%2===0&&ce(Y*6.91,1,2.4);for(let me=0;me<6;me++)d(Y*l(D+3,D+14),l(-7.3,7.3),l(6.8,14),!1);d(Y*(D+l(.92,2.4)),l(-6,4),l(6.9,10.1));for(let me=0;me<54;me++){let Re=Y*l(D-.46,D+3.3),Se=l(-7.45,7.46),xe=l(.19,.76);e.tuft(Re,.012,Se,xe,me%9===0)}for(let me=0;me<90;me++){let Re=l(.1,D+.17)*Y,Se=l(-7.5,7.5);e.put("leaf",[Re,-.004,Se],[l(.044,.14),.018,l(.043,.186)],h([13199125,15112471,11682828,9791028,9204319]),[.1,l(-3,3),.1],"plant")}}});return e.flush(),w.add(q),q.traverse(Y=>{Y.isMesh&&(Y.castShadow=!1,Y.userData.near=Y.isInstancedMesh&&Y.count>16&&!Y.material.map&&!Y.material.bumpMap&&!Y.material.alphaTest&&Y.material.side===Bt&&Y.geometry.attributes.position.count<40&&Y.geometry.type!=="ConeGeometry")}),w}let V=[];for(let H=0;H<7;H++)V.push(ne(u,H));let ae=ne(m,2,!0);ae.position.z=-3;for(let H=1;H<=3;H++){let ee=ne(m,H);ee.position.z=-14*H-2}let pe=new li(new ts(1,0),new Qn,108),be=new jt;pe.frustumCulled=!1,i.add(pe);for(let H=0;H<pe.count;H++)pe.setColorAt(H,new Ze(h(g.concat(x))));let We=1;function Ce(H){We=H,c=cs(H),V.sort((ee,se)=>ee.id-se.id);for(let ee=V.length-1;ee>0;ee--){let se=Math.floor(c()*(ee+1));[V[ee],V[se]]=[V[se],V[ee]]}}let Je=-1;function ue(H,ee,se,w,q=1,Y=!1,D=1/0){z.visible=!se&&Number.isFinite(D),X.value=z.visible?-D:1e3,z.visible&&(z.position.z=-D);let me=se?.06:(q-1)/(lr-1)*.92;Je!==me&&(Je=me,r.color.set(10793925).lerp(new Ze(6441079),me),t.color.set(12571894).lerp(new Ze(8099041),me),n.color.set(16769698).lerp(new Ze(16745814),me),n.intensity=3.24-1.6*me);let Re=a.material.uniforms;Re.dusk.value=me,Re.clock.value=H,m.visible=se,u.visible=!se,a.position.copy(w.position),Re.sx.value=se?w.aspect<1?-.14:.373:-.185,Re.sy.value=se?.334:.194-.035*me,f.position.z=se?6:0,f.position.x=se?w.aspect>1?0:-6:-4;for(let Se=0;Se<V.length;Se++){let xe=V[Se],nt=ee+(6-Se)*15,De=Math.floor(nt/105);if(xe.position.z=nt%105-89,xe.visible=xe.position.z>(Y?-46:-69)&&xe.position.z<15,xe.children[0].castShadow=xe.position.z>-21,xe.visible)for(let It of xe.children[1].children)It.userData.near?It.visible=xe.position.z>(Y?-15:-27):It.material?.alphaTest&&(It.visible=!Y||xe.position.z>-21);let rt=cs((De*4377+Se*3321+We)*7163);xe.scale.set((rt()>.5?1:-1)*(.995+rt()*.064),.945+rt()*.16,1)}k.offset.y=ee/15;for(let Se=0;Se<pe.count;Se++){let xe=(Se*11.71+H*.81)%8;be.position.set(et(Se*3.19)*9+et(H+Se)*.83,8-xe,(Se*2.31+ee+H*1.7)%24-20),be.rotation.set(xe,Se+H*2.3,Se+H*1.5),be.scale.set(.063,.009,.103),be.updateMatrix(),pe.setMatrixAt(Se,be.matrix)}pe.instanceMatrix.needsUpdate=!0,e.update(H)}return{update:ue,reset:Ce}}var{lerp:Ea,smoothstep:sh}=rn;function Op(i,e,t,n){let s=t.actor.parent,r=it(i),o=new Map([["horse",t]]),a=new Xt({color:16764498,transparent:!0,opacity:.96,depthWrite:!1}),c=new lt(new jn(.925,1,48),a);c.rotation.x=-bt/2,i.add(c),c.visible=!1;let l=it(i);for(let p=0;p<2;p++)for(let x of[-1,1]){let g=new lt(new Cn(.32,.082,.09),a);g.position.set(x*.132,p*.18,0),g.rotation.z=x*.52,l.add(g)}l.visible=!1;function h(p){if(!o.has(p)){let x=lo(i,p,e,!0);x.rider.visible=!1,o.set(p,x)}return o.get(p)}function u(){for(let p of o.values())p.root.visible=p===t;s.add(t.actor),c.visible=l.visible=!1,t.root.position.set(0,0,0)}function m(p,x,g,d,A,T,b=0){p.root.visible=!0,p.root.position.set(x,0,g),p.root.rotation.y=d,p.animal.rotation.x=0,p.animal.rotation.z=T,p.animal.position.y=b,p!==t&&(p.shadow.visible=!0,p.pose(A,T))}function f(p,x){let g=p.offer,d=p.leap,A=h(p.mount),T=p.distance*1.098,b=t.root.rotation.y,M=-x*.1;for(let S of o.values())S.root.visible=!1;c.visible=l.visible=!1;let L=p.dash?1-p.dash/p.beast.time:0,N=4*L*(1-L),y=p.mount==="bird"?N*(n?.65:2.15):p.mount==="mammoth"?.48*et(bt*Math.min(1,L*2)):.32*N;if(m(A,p.x,0,b,T,M,y),A!==t&&(p.mount==="bird"?(A.animal.rotation.x=.18*et(2*bt*L),A.shadow.visible=!(p.edge<0&&p.edge>-8)):A.head.rotation.x-=.35*N),p.mount==="horse"&&!d?t.actor.parent!==s&&s.add(t.actor):(t.actor.parent!==r&&r.add(t.actor),r.position.set(p.x,(A.seat||1.965)-1.965+y+.085*et(T*2),0),r.rotation.set(.053*qt(T),b,M,"YXZ")),d){let S=h(d.type),R=xn((p.time-d.start)/ho,0,1),k=sh(R,0,1),X=d.side,z=sh(R,.24,1);m(A,p.x-X*z*3.9,z*5.8,b+X*.53*z,T,M);let W=X*2.08*(1-k);m(S,p.x+W,-1.54*(1-k),Ea(.025*X,b,k),T,M*k);let Z=4*R*(1-R);r.position.set(p.x+X*1.17*Z,Ea(A.seat||1.965,S.seat,k)-1.965+Z*(n?.36:1.66),-Z*.87),r.rotation.set(.17*Z,b-X*.35*Z,-X*.29*Z,"YXZ")}else if(g&&p.time-g.start>=.16){let S=h(g.type),R=g.foe,k=g.side,X=sh(p.time,g.start+.16,g.ready),z=sh(p.time,g.until,g.until+.38),W=Ea(R.x+k*.52,p.x+k*2.08,X)+k*3.7*z,Z=Ea(-R.d+1.39,-1.54,X)+5.9*z;m(S,W,Z,k*Ea(-bt+.5,.025,X)-k*.6*z,T,-k*.14*et(bt*X)),p.available&&(l.visible=c.visible=!0,c.position.set(W,.05,Z),c.scale.setScalar(S.scale*(1.14+.065*et(p.time*9))),l.position.set(W,S.seat+.48+.078*et(p.time*9),Z))}}return{update:f,reset:u}}var zn,$u,zp=!1;function rh(i=!0){if(zp=!i,!!i)try{if(!zn){zn=new AudioContext,$u=zn.createBuffer(1,zn.sampleRate*.5,zn.sampleRate);let e=$u.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}zn.state==="suspended"&&zn.resume()}catch{}}function Ot(i,e,t,n,s="sine",r=0){if(!zn||zp||zn.state!=="running")return;let o=zn.currentTime+r,a=zn.createGain(),c,l;if(s==="noise"){c=zn.createBufferSource(),c.buffer=$u;let h=zn.createBiquadFilter();h.type="lowpass",c.connect(h),h.connect(a),l=h.frequency}else c=zn.createOscillator(),c.type=s,l=c.frequency,c.connect(a);l.setValueAtTime(i,o),l.exponentialRampToValueAtTime(e,o+n),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(t,o+.005),a.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(zn.destination),c.start(o),c.stop(o+n+.01)}function Bi(i){switch(i){case"vault":Ot(480,2900,.19,.32,"noise"),Ot(136,410,.13,.27,"triangle");break;case"mounted":Ot(143,39,.19,.15),Ot(970,1450,.095,.23,"triangle",.04);break;case"smash":Ot(3500,98,.22,.31,"noise"),Ot(181,39,.2,.2,"triangle");break;case"arrow":case"rope":Ot(150,2210,.18,.24,"noise");break;case"snap":Ot(4600,148,.27,.09,"noise");break;case"enemyFire":Ot(105,32,.18,.28),Ot(2400,110,.14,.32,"noise");break;case"land":Ot(109,35,.18,.16),Ot(810,90,.19,.11,"noise");break;case"hoof":Ot(136,48,.085,.102),Ot(610,290,.1,.084,"noise"),Ot(105,48,.06,.092,"sine",.087);break;case"swing":Ot(5200,310,.21,.32,"noise");break;case"fire":Ot(6800,74,.42,.28,"noise"),Ot(186,38,.27,.19,"triangle");break;case"hit":Ot(1160,740,.075,.14,"triangle"),Ot(270,52,.19,.1);break;case"kill":Ot(560,1136,.13,.21,"triangle");break;case"hurt":Ot(221,31,.32,.39,"sawtooth");break;case"dash":Ot(530,4900,.32,.46,"noise"),Ot(64,281,.145,.39);break;case"boom":Ot(1200,42,.48,.43,"noise");break;case"warn":Ot(350,690,.066,.24,"triangle");break;case"load":case"click":Ot(1810,581,.08,.08,"square"),Ot(2380,912,.053,.075,"square",.084);break;case"lost":Ot(280,42,.2,.85,"triangle");break;case"won":case"pick":Ot(378,1512,.163,.42,"triangle");break}}var ft=i=>document.querySelector("#"+i),fi=new ta,_n=new Mn(55,1,.1,230),gr=new Wc({canvas:ft("view"),antialias:!0,alpha:!1});_n.layers.enable(1);gr.shadowMap.enabled=!0;gr.shadowMap.type=Zl;var zi=Fp({scene:fi,camera:_n,renderer:gr,preset:"lake",seed:713,enhanced:!0}),rf=Bp(fi,zi),cn=Lp(fi,zi);zi.reflections(.56);zi.lighting().sun.shadow.camera.layers.enable(1);var gh=bp(fi),Wp=Pp(cn.actor),nv=Wp.mesh,Ia=null,fr=0,Mi=0,fh=Array.from({length:6},()=>{let i=zi.glow([0,0,0],16757300,3,3,.78);return i.visible=!1,i}),dh=Array.from({length:16},()=>{let i=zi.glow([0,0,0],16759928,1,1,.4);return i.visible=!1,i.material.blending=Ki,i}),iv=0;function vo(i,e,t){let n=dh[iv++%dh.length];n.visible=!0,n.position.set(i,.18,e),n.speed=t,n.life=.54,n.material.rotation=Math.random()*bt,n.material.opacity=.57}var sv=0,ah=0,lh=0;function Pa(i,e,t,n,s){let r=fh[sv++%fh.length];r.visible=!0,r.life=.174,r.position.set(i,e,t),r.material.color.set(n),r.scale.set(s,s,1)}var us,fs,ds,ui=1.55,Na=0,dr=0,vn="menu",kp=performance.now(),Oi=matchMedia("(prefers-reduced-motion: reduce)").matches,Xp=Op(fi,zi,cn,Oi),mo=!1,fo=0;function qp(){zi.finish(mo)}function po(){us=innerWidth,fs=innerHeight,ds=us<=fs,gr.setPixelRatio(Xn(ui,devicePixelRatio,Math.sqrt(175e4/(us*fs)))),gr.setSize(us,fs,!1),_n.aspect=us/fs,Mt&&["pause","pick","lost","won"].includes(vn)&&(e0(0),qp())}window.addEventListener("resize",po);function rv(){let i=us/fs;_n.fov=ds?51:40,_n.position.set(0,ds?1.72:1.29,ds?Qt(8.6,5.22/i):Qt(7.9,11.6/i)),_n.lookAt(0,ds?2.38:1.79,0),_n.updateProjectionMatrix(),cn.root.position.set(ds?0:Qt(1.96,i*1.11),0,0),cn.root.rotation.y=-2.19,cn.pose(Oi?.15:Na*3.7,0),cn.blade.rotation.x=.07,cn.blade.rotation.z=1.11,rf.update(Na,0,!0,_n,1,mo)}var Mt;var go={},Da={},qn=null,xo=0,ps=!0,Qu=0,Ra=0,Us=0,mr=0,ef=0;try{Ra=+localStorage.hoofBest||0,ps=localStorage.hoofSound!=="off"}catch{}var Ns={lasso:"lasso",swing:"slash",shoot:"shoot",dash:"dash"},La=new Map;function ov(){La.clear(),go={},Da={},qn=null,xo=0;for(let i of Object.values(Ns))ft(i).classList.remove("down");ft("stick").querySelector("i").style.transform=""}function Si(i){vn=i,ov(),ft("menu").hidden=!["menu","help"].includes(i),ft("hud").hidden=!["run","pause"].includes(i),ft("pause").hidden=i!=="run",ft("sound").hidden=!["menu","pause","help"].includes(i),ft("overlay").hidden=i==="menu"||i==="run"}function yo(i,e,t){ft("panel").innerHTML="<h1>"+i+"</h1>"+e;for(let[n,s,r]of t){let o=document.createElement("button");o.className=s,o.innerHTML=n,o.onclick=()=>{rh(ps),Bi("click"),r()},ft("panel").append(o)}}function av(){Si("help"),yo("HOW TO PLAY","<p>Survive ten levels and beat the Mammoth King. Your horse gallops on its own.</p><p><strong>Drag left or right</strong> to steer. Dodge red paths.</p><p><strong>Sit</strong> for a wide swing. <strong>Stand</strong> to chop straight ahead and shoot through armor. <strong>Hang</strong> for fast shots and low cuts on the nearest side.</p><p>Hold to attack. Hold Lasso and steer to drag a rider. Release to throw them. Smash stalls and carts for points.</p><p>Tap <strong>Steal</strong> when a loose animal runs beside you. Its special replaces Dash. Keep an ostrich to leap a ravine or a rhino to ram a formation.</p><p><strong>Dash</strong> through enemies to smash them and avoid damage.</p><p>R \xB7 lasso &nbsp; E \xB7 steal &nbsp; 1 / 2 / 3 \xB7 stance &nbsp; A / D \xB7 steer &nbsp; J \xB7 swing &nbsp; K \xB7 shoot &nbsp; L \xB7 dash</p>",[["RIDE OUT","big",()=>Fa()],["BACK","plain",()=>Si("menu")]])}var xh=Ip({scene:fi,kit:zi,show:Si,dialog:yo,start:Fa,home:ph,fx:Bi,event:Qp,place:hf,streak:cf,road:gh});function bo(){if(vn==="pause"){Si("run");return}if(vn==="run"){if(Mt.racing){Si("pause"),yo("LEAVE RACE?","<p>The other riders are still racing.</p>",[["RESUME","big",bo],["LEAVE","plain",ph]]);return}Si("pause"),yo("PAUSED","<p>Level "+Mt.wave+" &nbsp; \xB7 &nbsp; "+Mt.kills+" riders down &nbsp; \xB7 &nbsp; "+Mt.score+" points</p><p><strong>"+Mt.beast.name+"</strong> \xB7 "+Mt.beast.hint+"</p><p>Tap Steal or press E when a loose animal comes alongside. Your mount stays with you across levels.</p>",[["RESUME","big",bo],["QUIT RIDE","plain",ph]])}}function ph(){xh.clear(),jp(),Si("menu")}function lv(){Si("pick"),yo("CHOOSE A ROUTE","<p>Next \xB7 "+ar[Mt.wave].name+" &nbsp; \xB7 &nbsp; "+(Mt.health<Mt.life?"+1 heart":"Full health")+"</p>",Mt.choices.map(([i,e],t)=>["<b>"+qu[t][0].toUpperCase()+"</b>"+qu[t][1]+"<span>"+i+" \xB7 "+e+"</span>","pick",()=>{Si("run"),Mt.choose(t,t)}]))}function cv(i){Si(i?"won":"lost"),Ra=Qt(Mt.score,Ra);try{localStorage.hoofBest=Ra}catch{}yo(i?"TRAIL TAMED":"DUSTED","<p>Level "+Mt.wave+" &nbsp; \xB7 &nbsp; "+Mt.kills+" riders down</p><p><strong>"+Mt.score+" POINTS</strong> &nbsp; \xB7 &nbsp; BEST "+Ra+"</p><p>Mounts stolen \xB7 "+Mt.steals+"</p><p>Trail #"+Qu+"</p>",[["NEW RIDE","big",()=>Fa()],["RETRY TRAIL","plain",()=>Fa(Qu)],["MENU","plain",ph]])}function Fa(i=Math.floor(1e4+9e4*Math.random()),e=!1){return e||xh.clear(),fr=Mi=ah=lh=0,Qu=i,rh(ps),Bi("load"),jp(),rf.reset(i),Si("run"),Mt=new eh(i,Qp),af(),dr=0,mr=0,ef=0,cn.root.position.set(0,0,0),cn.root.rotation.y=0,Mt}function Yp(){ft("speaker").setAttribute("d",ps?"M16 8q3 4 0 8M19 5q6 7 0 14":"M16 9l6 6m0-6-6 6"),ft("sound").setAttribute("aria-label",ps?"Mute sound":"Enable sound")}ft("sound").onclick=()=>{ps=!ps,rh(ps),Bi("click"),Yp();try{localStorage.hoofSound=ps?"on":"off"}catch{}};ft("start").onclick=()=>Fa();ft("help").onclick=av;ft("pause").onclick=bo;Yp();function Zp(i,e){La.set(i,e),go[e]=!0,Da[e]=!0,Ns[e]&&ft(Ns[e]).classList.add("down")}function Jp(i){let e=La.get(i);La.delete(i),e&&![...La.values()].includes(e)&&(go[e]=!1,Ns[e]&&ft(Ns[e]).classList.remove("down")),qn&&i===qn.id&&(xo=0,qn=null,ft("stick").querySelector("i").style.transform="")}var of=[...ft("stances").querySelectorAll("button")],Vp="";function af(){let i=Mt.stance+Mt.requested;if(Vp!==i){Vp=i;for(let e of of){let t=e.dataset.stance;e.setAttribute("aria-pressed",t===Mt.stance),e.toggleAttribute("data-queued",t===Mt.requested&&t!==Mt.stance)}ft("slash").lastElementChild.textContent=Mt.style.label}}function lf(i){vn!=="run"||Mt.clear||(Mt.changeStance(i),af(),Bi("click"))}for(let i of of)i.onclick=e=>{e.detail||lf(i.dataset.stance)};ft("hud").addEventListener("pointerdown",i=>{if(vn!=="run"||i.target.closest("#pause"))return;if(i.preventDefault(),ft("hud").setPointerCapture(i.pointerId),i.target.closest("#steal")){Mt.steal();return}let e=i.target.closest("[data-stance]");if(e){lf(e.dataset.stance);return}let t=Object.keys(Ns).find(n=>ft(Ns[n]).contains(i.target));if(t)Zp(i.pointerId,t);else if(!qn){let n=ft("stick").getBoundingClientRect(),s=i.clientX<n.right+14&&i.clientY>n.top-25?n.left+n.width/2:i.clientX;qn={id:i.pointerId,start:s,range:n.width*.3},$p(i)}});ft("steal").onclick=i=>{!i.detail&&vn==="run"&&Mt.steal()};function $p(i){if(!qn||i.pointerId!==qn.id)return;let e=i.clientX-qn.start;xo=xn(e/qn.range,-1,1),gn(e)>qn.range&&(qn.start=i.clientX-xo*qn.range),ft("stick").querySelector("i").style.transform="translateX("+xo*qn.range+"px)"}addEventListener("pointermove",$p);for(let i of["pointerup","pointercancel","lostpointercapture"])addEventListener(i,e=>Jp(e.pointerId));var Gp={KeyR:"lasso",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyJ:"swing",Space:"swing",KeyK:"shoot",KeyL:"dash",ShiftLeft:"dash"};addEventListener("keydown",i=>{if(!(i.repeat||i.target.tagName==="INPUT")){if(i.code==="KeyE"&&vn==="run"){Mt.steal();return}if(vn==="run"&&/^Digit[123]$/.test(i.code)){lf(of[+i.code[5]-1].dataset.stance);return}i.code==="Escape"||i.code==="KeyP"?bo():vn==="run"&&Gp[i.code]&&(i.preventDefault(),Zp(i.code,Gp[i.code]))}});addEventListener("keyup",i=>Jp(i.code));addEventListener("blur",()=>{vn==="run"&&bo()});document.addEventListener("visibilitychange",()=>{document.hidden&&vn==="run"&&bo()});addEventListener("contextmenu",i=>i.preventDefault());var tf=[],ms=new Map,_o=[],Ua=[],mh=[],ch=[],pr=new li(new Ri(1,0),new Xt,300);pr.frustumCulled=!1;fi.add(pr);var Aa=new jt,hv=new Ze,Ku=_t();function Sn(i,e,t,n,s,r=1,o=!1){for(let a=0;a<s&&_o.length<260;a++){let c=Math.random,l=o?.28+c()*.24:.15+c()*.22;_o.push({x:i,y:e,z:t,c:n,l,t:l,vx:(c()-.5)*r*10,vy:c()*r*6,vz:(c()-.5)*r*8+(o?8:0),dust:o,s:o?.07+c()*.105:.031+c()*.061})}}function cf(i,e,t=16774054){let n=mh.find(r=>!r.visible);n||(n=new lt(new Kn(.022,.046,1,5),new Xt),fi.add(n),mh.push(n)),n.visible=!0,n.life=.104,n.material.color.set(t),n.position.copy(i).lerp(e,.5);let s=e.clone().sub(i);n.scale.y=s.length(),n.quaternion.setFromUnitVectors(_t(0,1,0),s.normalize())}function ju(i,e,t,n,s="#ffea85"){let r=document.createElement("b");r.innerText=n,r.style.color=s,ft("pops").append(r),Ua.push({x:i,y:e,z:t,el:r,t:.79,pad:Math.max(27,n.length*5.7+6)})}function hf(i,e,t,n,s=23){Ku.set(e,t,n).project(_n),i.style.left=xn((Ku.x*.5+.5)*us,s,us-s)+"px",i.style.top=xn((.5-.5*Ku.y)*fs,72,fs*.86)+"px"}function Mo(i,e,t){let n=new lt(i,new Xt({color:e,transparent:!0,opacity:t,depthWrite:!1,side:Bt}));return n.rotation.x=-bt/2,fi.add(n),n.visible=!1,n}var nf=Mo(new jn(.969,1,45,1,-.17,bt+.34),9633791,.76),sf=Mo(new jn(.969,1,28,1,bt/2-.26,.52),16769932,.92),hh=Mo(new jn(.969,1,28,1,-.16,.86),9633791,.85),uh=Mo(new jn(1.82,2,32),16764727,.84);function uv(i){let e=tf.find(t=>!t.busy&&t.type===i.type);if(!e){let t=lo(fi,i.type,zi);i.type==="mammoth"&&(t.fort=yp(t));let n=Array.from({length:i.type==="mammoth"?3:1},()=>{let o=Mo(new sn,14752535,.48);for(let a of[-1,1]){let c=new lt(new sn(.034,1),new Xt({color:16767611}));c.position.x=a*.482,o.add(c)}return o}),s=document.createElement("div");s.className="enemy",s.innerHTML="<i></i><span>!</span>";let r=Mo(new jn(.88,.95,32),16769905,.95);e={...t,lanes:n,type:i.type,hp:s,target:r},tf.push(e)}e.fall=null,e.busy=!0,e.root.visible=!0,ft("pops").append(e.hp),ms.set(i,e)}function Kp(i){pp(i),i.root.visible=i.busy=i.target.visible=!1,i.hp.remove(),i.lanes.forEach(e=>e.visible=!1)}function jp(){gh.reset(),Xp.reset(),fo=0,ft("steal").hidden=!0,Ia=null,tf.forEach(Kp),ms.clear(),_o.length=Ua.length=0,ft("pops").replaceChildren();for(let i of[...dh,...fh,...mh,...ch,nf,sf,hh,uh,nv])i.visible=!1;cn.animal.rotation.set(0,0,0),cn.animal.position.y=0}function Qp(i,e,t,n){switch(Bi(i),i){case"spawn":uv(e);break;case"smash":gh.smash(e),Sn(e.x,1,-e.d,16761163,14,1.58),t&&ju(e.x,1.64,-e.d,"+"+t);break;case"pileup":ju(e.x,3.74,-e.d,"PILEUP +125","#9ffcff");break;case"arrow":Pa(e.x+t*1.45,4.1,-e.d,16772244,1.9);break;case"enemyFire":if(e.type==="mammoth")for(let s of[-1,1])Pa(e.x+s*1.4,3.58,-e.d+1.3,16746540,4.8),Sn(e.x+s*1.4,3.52,-e.d+1.3,16758320,19,1.1);break;case"crossing":Us=0;break;case"bonus":ft("toast").textContent="PERFECT LEAP  +300",Us=1.18,Bi("mounted");break;case"vault":ft("steal").hidden=!0,vo(Mt.x,.18,4),Sn(Mt.x,1.4,.1,16767576,17,.7);break;case"mounted":ft("toast").textContent=wa[e].name.toUpperCase()+" \xB7 "+wa[e].action.toUpperCase(),Us=1.18,vo(Mt.x,.28,6),Sn(Mt.x,.69,.22,16768358,22,1);break;case"wave":ft("toast").textContent=ar[e-1].name.toUpperCase(),Us=1.7;break;case"hit":Pa(e.x,2,-e.d,n==="saber"?7142143:16758311,4.7),Sn(e.x,1.84,-e.d,16764732,17),Sn(e.x,1.84,-e.d,16776941,7),n!=="gun"&&(mr=.12);break;case"kill":{let s=ms.get(e);s.fall=dp(Mt,e,n,Oi),mr=0,Sn(e.x,1.7,-e.d,16740626,19,1.88),ju(e.x-s.fall.side*1.1,2.5,-e.d,"+"+t+(Mt.combo>1?"  \xD7"+Mt.combo:""));break}case"finisher":ms.get(e).fall.final=!0;break;case"hurt":mr=.23;break;case"fire":Ia=e?_t(e.x,2.1,-e.d):_t(Mt.x,.9,-40);break;case"ricochet":cf(_t(e.x,2,-e.d),_t(t.x,2,-t.d),6356981);break;case"boom":Sn(e.x,1,-e.d,16728345,50,2.7);break;case"pick":lv();break;case"lost":case"won":cv(i==="won");break}}function fv(i){for(let t of dh)if(t.visible){t.life-=i,t.position.y+=i*.6,t.position.z+=t.speed*i,t.material.opacity=Qt(0,t.life*.99);let n=1.24+(.54-t.life)*3.6;t.scale.set(n,n*.73,1),t.life<=0&&(t.visible=!1)}for(let t of fh)t.visible&&(t.life-=i,t.material.opacity=Xn(1,Qt(0,t.life*7)),t.life<=0&&(t.visible=!1));let e=0;for(let t=_o.length-1;t>=0;t--){let n=_o[t];if(n.t-=i,n.t<=0){_o.splice(t,1);continue}n.x+=n.vx*i,n.y+=n.vy*i,n.z+=n.vz*i,n.vy-=(n.dust?2:12)*i;let s=n.s*(n.t/n.l);Aa.position.set(n.x,n.y,n.z),Aa.scale.set(s,n.dust?s:s*2.6,s),Aa.rotation.z=n.vx,Aa.updateMatrix(),pr.setMatrixAt(e,Aa.matrix),pr.setColorAt(e++,hv.set(n.c))}pr.count=e,pr.instanceMatrix.needsUpdate=!0,e&&(pr.instanceColor.needsUpdate=!0);for(let t of mh)t.visible&&(t.life-=i,t.scale.x=t.scale.z=Qt(0,t.life*12),t.life<=0&&(t.visible=!1));for(let t=Ua.length-1;t>=0;t--){let n=Ua[t];n.t-=i,n.y+=i*1.6,hf(n.el,n.x,n.y,n.z,n.pad),n.el.style.opacity=Xn(1,n.t*3),n.t<=0&&(n.el.remove(),Ua.splice(t,1))}}var Hp={};function uo(i,e){Hp[i]!==e&&(ft(i).innerHTML=e,Hp[i]=e)}function dv(i,e){af(),uo("health","\u2665".repeat(i.health)+'<span style="color:#622932">'+"\u2665".repeat(i.life-i.health)+"</span>"),uo("ammo",i.ammo?"<i></i>".repeat(i.ammo):"RELOADING"),uo("wave",i.racing?"PLACE "+i.rank+" / "+i.total:"LEVEL "+i.wave+" / "+lr),uo("points",i.racing?Math.floor(i.distance)+"m":String(i.score)),ft("progress").firstElementChild.style.width=i.done/i.count*100+"%";let t=i.gap!==null&&!i.crossing,n=t&&i.edge<14;if(t){let o=n?"LEAP NOW  +300":"RAVINE AHEAD";ft("toast").textContent!==o&&(ft("toast").textContent=o),Us=1}ft("dash").classList.toggle("ready",n),ft("lasso").lastElementChild.textContent=i.rope?"FLING":i.ropeCool>0?i.ropeCool.toFixed(1):"LASSO",ft("lasso").style.opacity=!i.rope&&i.ropeCool>0?.56:1,ft("dash").style.opacity=i.cool>.001||t&&!n?.64:1,ft("dash").lastElementChild.textContent=i.cool>0?i.cool.toFixed(1):i.beast.action.toUpperCase();let s=i.available,r=ft("steal");if(r.hidden=!s,s){let o=wa[s.type];uo("animal","STEAL "+o.name.toUpperCase()),uo("ability",o.hint),ft("timer").style.transform="scaleX("+xn((s.until-i.time)/Yu,0,1)+")"}ft("hurt").style.opacity=xn((i.immune-.85)*2.5,0,1),i.racing&&(ft("toast").textContent=i.message,Us=i.message?1:0,xh.labels()),Us-=e,ft("toast").style.opacity=xn(Us*2.5,0,1)}function pv(i){return vn==="run"&&!Mt.racing&&!Oi?i*Up(ms,Mt.time):i}function mv({x:i,z:e}){vo(i,e,1.8),Sn(i,.21,e,16759396,24,.72,!0),Bi("land")}function gv(i){for(let[e,t]of ms){if(t.fort?.(e),e.hp>0)continue;let n=t.fall;if(!n||i.time-n.start>=n.duration){Kp(t),ms.delete(e);continue}let s=i.time-n.start;if(n.saber&&!n.flared&&s>=n.delay){n.flared=!0;let r=2.31*t.scale;Pa(e.x,r,-e.d+.45,9957375,n.final?4.6:3.2),Sn(e.x,r,-e.d+.45,16775354,18,1.35),Sn(e.x,r,-e.d+.45,6548223,12,1.41)}t.hp.hidden=!0,t.target.visible=!1,t.lanes.forEach(r=>r.visible=!1),t.root.visible=!0,mp(fi,t,e,s,n.delay,n.side,mv,n.move,n.width),(i.offer?.foe===e||i.leap?.foe===e)&&s>=.16&&(n.transferred=!0),n.transferred&&(t.root.visible=!1)}}function e0(i){let e=Mt,t={move:go.left?-1:go.right?1:xo};for(let M of Object.keys(Ns))t[M]=!e.clear&&!!(go[M]||Da[M]);let n=i;for(e.racing&&(xh.sample(e,i,t,Da),n=0);n>0&&vn==="run";){let M=Xn(n,.011111111111111112);e.tick(M,t),n-=M}Da={},dr=e.distance;let s=e.v/9,r=e.dash>0,o=e.phase,a=xn(e.fire*5,0,1),c=e.x;dr>=ef&&!(r&&e.mount==="bird")&&(Bi("hoof"),ef=dr+4.6,vo(c,.86,6),Sn(c,.13,.9,16363622,7,.43,!0)),r&&e.mount!=="bird"&&Sn(c,.9,.3,16761397,5,1),cn.root.position.x=c,cn.root.rotation.y=-s*.43-(e.mount==="horse"?.163:.335)*(1-gn(Mi))+.038*et(e.time*1.86),cn.animal.rotation.z=-s*.1,cn.animal.position.y=0;let l=!e.leap&&e.stance==="stand"?1:0,h=!e.leap&&e.stance==="hang"?e.flank:0;if(fr=Oi?l:rn.damp(fr,l,20,i),Mi=Oi?h:rn.damp(Mi,h,20,i),cn.pose(dr*1.098,s,o,e.swing?0:a,e.stance,Math.sign(Mi),gn(fr),gn(Mi),e.leap?et(bt*(e.time-e.leap.start)/ho):0),Xp.update(e,s),gh.update(e,i,cn),a&&!e.swing&&e.target){let M=-Math.atan2(e.target.x-c,Qt(1,e.target.d));cn.torso.rotation.y=xn(M,-.65,.65)*(Mi<-.5?-1:1)}if(Ia){let M=cn.gun.visible?cn.gun.localToWorld(_t(0,.072,.47)):cn.blade.localToWorld(_t());Pa(M.x,M.y,M.z,16757551,2.6),cf(M,Ia),Sn(M.x,M.y,M.z,16766309,7,.52),Ia=null}ah=rn.damp(ah,c,14,i),lh=rn.damp(lh,r&&!Oi?6:0,11,i);let u=e.mount==="mammoth"?1.17:e.mount==="rhino"?.54:e.mount==="bird"&&r?1.65:e.mount==="bull"?.18:0,m=e.leap?et(bt*(e.time-e.leap.start)/ho):0;fo=rn.damp(fo,u+m*.8,10,i),gv(e),_n.fov=(ds?60:51)+lh,mr=Qt(0,mr-i);let f=Oi?0:mr*et(229*Na)*.47,p=ds?Qt(8.3,4.02*fs/us):9.2;_n.position.set(ah*.91+1.03*(1-gn(Mi))+f+Mi*1.24,5.65+f+fo*.86+fr*.95,p+fo*.85+fr*.7+gn(Mi)*1.54);let x=_t(c*.91-.014+s*.25+Mi*1.34,(ds?1.87:1.64)+fo*.37+fr*.37,-5.8),g=e.shots.length>0||e.foes.some(M=>M.state==="charge"||M.state==="wind"&&M.t<.4),d=Np(ms,e.time,_n.aspect,_n.position.z,g);d&&(_n.fov=rn.lerp(_n.fov,d.fov,d.push),x.lerp(_t(d.x,d.y,-d.d),d.push)),_n.lookAt(x),_n.updateProjectionMatrix(),_n.updateMatrixWorld(),rf.update(Na,dr,!1,_n,e.wave,mo,e.edge),Wp.update(o,dr*1.098,Oi,e.stance),nf.visible=sf.visible=hh.visible=!1;let A=e.stance==="stand"?sf:e.stance==="hang"?hh:nf;A.visible=e.active,A.position.set(c,.06,0),A.scale.setScalar(e.radius),A===hh&&(A.scale.x*=e.flank),uh.visible=r&&e.mount!=="bird",uh.position.set(c,.06,0),uh.scale.setScalar(e.mount==="mammoth"?1+3*(1-e.dash/e.beast.time):e.mount==="bull"?1.9:1);let T=e.target,b=[];for(let[M,L]of ms){if(M.hp<=0)continue;let N=e.rope?.f!==M&&M.state==="wind",y=e.rope?.f!==M&&M.state==="charge",S=M.state!=="loop"&&M.d>-1.04;if(L.root.visible=S,L.hp.hidden=!S,L.target.visible=S&&M===T,L.root.position.set(M.x,0,-M.d),L.root.rotation.y=bt+Math.atan2((N||y?M.lane:c)-M.x,Qt(M.d,1))+.19*et(M.age*1.6),L.animal.rotation.z=M.flash*2.14,L.animal.position.y=M.flash*1.37,S){L.pose(M.age*12.64+M.id,0,y?xn(.5+M.t*.68,.02,.99):0,0,N?1-M.t/M.wait:0),L.target.position.set(M.x,.046,-M.d),L.target.scale.setScalar(L.scale*1.22),hf(L.hp,M.x,L.height+.22,-M.d);let R=parseFloat(L.hp.style.left),k=parseFloat(L.hp.style.top);for(let X=0;X<6&&b.some(([z,W])=>gn(R-z)<43&&gn(k-W)<26);X++)k-=27;L.hp.style.top=k+"px",b.push([R,k]),L.hp.firstChild.style.width=M.hp/M.life*100+"%",L.hp.lastChild.hidden=!N,L.hp.classList.toggle("steel",M.type==="bull"||M.type==="rhino"||M.type==="mammoth"),Math.random()<i*8&&(vo(M.x,-M.d-.55,-3.2),Sn(M.x,.21,-M.d-.52,15642729,3,.32,!0))}L.lanes.forEach((R,k)=>{if(R.visible=N,!N)return;let X=M.type==="mammoth"?(k-1)*2.85:0,z=M.lane+X,W=z-M.x;R.position.set((z+M.x)/2,.022+k*.002,-M.d/2),R.rotation.z=Math.atan2(W,M.d),R.scale.set((M.type==="bird"||X?.9:M.reach)*2,sr(W,M.d),1),R.material.opacity=.34+.28*(1-M.t/M.wait)})}for(;ch.length<e.shots.length;){let M=new lt(new Ri(.235,1),new Xt({color:16728850})),L=new lt(new Ri(.149,1),new Xt({color:16776079}));L.position.z=.145,M.add(L),ch.push(M),fi.add(M)}ch.forEach((M,L)=>{let N=e.shots[L];M.visible=!!N,N&&(M.position.set(N.x,1.5+(N.start?N.d/N.start*(N.arrow?2.65:N.cannon?2.03:0):0),-N.d),M.scale.set(N.arrow?.23:1,N.arrow?.23:1,N.arrow?2:1),M.material.color.set(N.arrow?16773038:16728850),M.rotation.y=Math.atan(N.dx),i&&Sn(N.x,1.5,-N.d-.31,16738057,2,.14))}),dv(e,i)}var Ca=0,oh=0,xv=0;function t0(i){requestAnimationFrame(t0);let e=(i-kp)/1e3,t=xn(e,0,.1);kp=i,!document.hidden&&(vn!=="run"&&vn!=="menu"&&vn!=="help"||(e>.036?(Ca+=e>.12?2:1,oh=0):(oh++,Ca=Qt(0,Ca-.4)),Ca>25&&(ui>1.05?(ui=Qt(1.05,ui-.25),po()):mo?e>.074&&ui>.79&&(ui=.79,po()):(mo=!0,ui=.91,po()),Ca=0),oh>360&&ui<1.55&&(ui=Xn(1.55,ui+.15),ui>=1.2&&(mo=!1),oh=0,po()),t=pv(t),Na+=t,vn==="menu"||vn==="help"?(rv(),!Oi&&Math.random()<t*9&&(Sn(cn.root.position.x-.89,.07,-.27,16760176,3,.27,!0),vo(cn.root.position.x-1.02,-.47,-2.2))):e0(t),fv(t),gr.shadowMap.autoUpdate=!1,gr.shadowMap.needsUpdate=ui>1||++xv%2===0,qp()))}po();ft("start").disabled=!1;ft("start").innerText="RIDE OUT";requestAnimationFrame(t0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
