(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ip=0,bu=1,sp=2;var Su=1,lc=2,es=3,Fi=0,_n=1,Ut=2,As=0,fr=1,Es=2,wu=3,Tu=4,rp=5,qs=100,op=101,ap=102,lp=103,cp=104,hp=200,up=201,fp=202,dp=203,Bl=204,zl=205,pp=206,mp=207,gp=208,xp=209,vp=210,_p=211,yp=212,Mp=213,bp=214,cc=0,hc=1,uc=2,dr=3,fc=4,dc=5,pc=6,mc=7,Au=0,Sp=1,wp=2,Rs=0,Tp=1,Ap=2,Ep=3,gc=4,Rp=5,Cp=6,Ip=7,uu="attached",Pp="detached",Eu=300,wr=301,Tr=302,xc=303,vc=304,ka=306,Ys=1e3,Yi=1001,so=1002,gn=1003,_c=1004;var Ar=1005;var On=1006,bo=1007;var si=1008;var yn=1009,Ru=1010,Cu=1011,So=1012,yc=1013,Zs=1014,vi=1015,Zn=1016,Mc=1017,bc=1018,wo=1020,Iu=35902,Pu=35899,Lu=1021,Du=1022,ri=1023,ro=1026,To=1027,Sc=1028,wc=1029,Uu=1030,Tc=1031;var Ac=1033,Va=33776,Ha=33777,Ga=33778,Wa=33779,Ec=35840,Rc=35841,Cc=35842,Ic=35843,Pc=36196,Lc=37492,Dc=37496,Uc=37808,Nc=37809,Fc=37810,Oc=37811,Bc=37812,zc=37813,kc=37814,Vc=37815,Hc=37816,Gc=37817,Wc=37818,Xc=37819,qc=37820,Yc=37821,$c=36492,Zc=36494,Kc=36495,jc=36283,Jc=36284,Qc=36285,eh=36286;var pr=2300,mr=2301,Ol=2302,fu=2400,du=2401,pu=2402,Lp=2500;var Nu=0,Xa=1,Ao=2,Dp=3200,Up=3201;var Fu=0,Np=1,Cs="",en="srgb",xn="srgb-linear",ua="linear",Rt="srgb";var ur=7680;var mu=519,Fp=512,Op=513,Bp=514,Ou=515,zp=516,kp=517,Vp=518,Hp=519,kl=35044,Bu=35048;var zu="300 es",Ui=2e3,fa=2001;var xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,aa=Math.PI/180,gr=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function ku(i,e){return(i%e+e)%e}function gg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xg(i,e,t){return i!==e?(t-i)/(e-i):0}function la(i,e,t){return(1-t)*i+t*e}function vg(i,e,t,n){return la(i,e,1-Math.exp(-t*n))}function _g(i,e=1){return e-Math.abs(ku(i,e*2)-e)}function yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sg(i,e){return i+Math.random()*(e-i)}function wg(i){return i*(.5-Math.random())}function Tg(i){i!==void 0&&(yd=i);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ag(i){return i*aa}function Eg(i){return i*gr}function Rg(i){return(i&i-1)===0&&i!==0}function Cg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ig(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Eo={DEG2RAD:aa,RAD2DEG:gr,generateUUID:Ni,clamp:ut,euclideanModulo:ku,mapLinear:gg,inverseLerp:xg,lerp:la,damp:vg,pingpong:_g,smoothstep:yg,smootherstep:Mg,randInt:bg,randFloat:Sg,randFloatSpread:wg,seededRandom:Tg,degToRad:Ag,radToDeg:Eg,isPowerOfTwo:Rg,ceilPowerOfTwo:Cg,floorPowerOfTwo:Ig,setQuaternionFromProperEuler:Pg,normalize:Et,denormalize:Di},Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),w=Math.atan2(A,p*M);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let b=a*M;if(c=c*m+f*b,l=l*m+d*b,h=h*m+g*b,u=u*m+x*b,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nh.copy(this).projectOnVector(e),this.sub(Nh)}reflect(e){return this.sub(Nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nh=new O,Md=new mi,st=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],y=s[4],b=s[7],A=s[2],w=s[5],T=s[8];return r[0]=o*x+a*M+c*A,r[3]=o*m+a*y+c*w,r[6]=o*p+a*b+c*T,r[1]=l*x+h*M+u*A,r[4]=l*m+h*y+u*w,r[7]=l*p+h*b+u*T,r[2]=f*x+d*M+g*A,r[5]=f*m+d*y+g*w,r[8]=f*p+d*b+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fh.makeScale(e,t)),this}rotate(e){return this.premultiply(Fh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fh=new st;function Vu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gp(){let i=oo("canvas");return i.style.display="block",i}var bd={};function ao(i){i in bd||(bd[i]=!0,console.warn(i))}function Wp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lg(){let i={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=io(s.r),s.g=io(s.g),s.b=io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ao("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ao("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xn]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var mt=Lg();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function io(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,Vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=oo("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dg=0,lo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oh(s[o].image)):r.push(Oh(s[o]))}else r=Oh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ug=0,Bh=new O,ln=class i extends xs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=On,o=si,a=ri,c=yn,l=i.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Ni(),this.name="",this.source=new lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ys:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ys:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Eu;ln.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(d+1)/2,A=(p+1)/2,w=(h+f)/4,T=(u+x)/4,C=(g+m)/4;return y>b&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=T/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=C/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends xs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new ln(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fl.copy(n.boundingBox)),fl.applyMatrix4(e.matrixWorld),this.union(fl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qo),dl.subVectors(this.max,Qo),Wr.subVectors(e.a,Qo),Xr.subVectors(e.b,Qo),qr.subVectors(e.c,Qo),zs.subVectors(Xr,Wr),ks.subVectors(qr,Xr),ar.subVectors(Wr,qr);let t=[0,-zs.z,zs.y,0,-ks.z,ks.y,0,-ar.z,ar.y,zs.z,0,-zs.x,ks.z,0,-ks.x,ar.z,0,-ar.x,-zs.y,zs.x,0,-ks.y,ks.x,0,-ar.y,ar.x,0];return!zh(t,Wr,Xr,qr,dl)||(t=[1,0,0,0,1,0,0,0,1],!zh(t,Wr,Xr,qr,dl))?!1:(pl.crossVectors(zs,ks),t=[pl.x,pl.y,pl.z],zh(t,Wr,Xr,qr,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new O,new O,new O,new O,new O,new O,new O,new O],Ii=new O,fl=new ii,Wr=new O,Xr=new O,qr=new O,zs=new O,ks=new O,ar=new O,Qo=new O,dl=new O,pl=new O,lr=new O;function zh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){lr.fromArray(i,r);let a=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),c=e.dot(lr),l=t.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ng=new ii,ea=new O,kh=new O,Rn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ng.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(kh)),this.expandByPoint(ea.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},us=new O,Vh=new O,ml=new O,Vs=new O,Hh=new O,gl=new O,Gh=new O,xr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vh.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),Vs.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ml),a=Vs.dot(this.direction),c=-Vs.dot(ml),l=Vs.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vh).addScaledVector(ml,f),d}intersectSphere(e,t){us.subVectors(e.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,s,r){Hh.subVectors(t,e),gl.subVectors(n,e),Gh.crossVectors(Hh,gl);let o=this.direction.dot(Gh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vs.subVectors(this.origin,e);let c=a*this.direction.dot(gl.crossVectors(Vs,gl));if(c<0)return null;let l=a*this.direction.dot(Hh.cross(Vs));if(l<0||c+l>o)return null;let h=-a*Vs.dot(Gh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),o=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fg,e,Og)}lookAt(e,t,n){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Hs.crossVectors(n,ei),Hs.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Hs.crossVectors(n,ei)),Hs.normalize(),xl.crossVectors(ei,Hs),s[0]=Hs.x,s[4]=xl.x,s[8]=ei.x,s[1]=Hs.y,s[5]=xl.y,s[9]=ei.y,s[2]=Hs.z,s[6]=xl.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],y=n[7],b=n[11],A=n[15],w=s[0],T=s[4],C=s[8],v=s[12],_=s[1],S=s[5],E=s[9],I=s[13],P=s[2],U=s[6],F=s[10],X=s[14],B=s[3],j=s[7],se=s[11],z=s[15];return r[0]=o*w+a*_+c*P+l*B,r[4]=o*T+a*S+c*U+l*j,r[8]=o*C+a*E+c*F+l*se,r[12]=o*v+a*I+c*X+l*z,r[1]=h*w+u*_+f*P+d*B,r[5]=h*T+u*S+f*U+d*j,r[9]=h*C+u*E+f*F+d*se,r[13]=h*v+u*I+f*X+d*z,r[2]=g*w+x*_+m*P+p*B,r[6]=g*T+x*S+m*U+p*j,r[10]=g*C+x*E+m*F+p*se,r[14]=g*v+x*I+m*X+p*z,r[3]=M*w+y*_+b*P+A*B,r[7]=M*T+y*S+b*U+A*j,r[11]=M*C+y*E+b*F+A*se,r[15]=M*v+y*I+b*X+A*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,b=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,A=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=t*M+n*y+s*b+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=M*T,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*T,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*T,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*T,e[4]=y*T,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*T,e[8]=b*T,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*T,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*T,e[12]=A*T,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=c*l,y=c*h,b=c*u,A=n.x,w=n.y,T=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+b)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(f+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+y)*T,s[9]=(m-M)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Yr.set(s[0],s[1],s[2]).length(),o=Yr.set(s[4],s[5],s[6]).length(),a=Yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pi.copy(this);let l=1/r,h=1/o,u=1/a;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,t.setFromRotationMatrix(Pi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ui,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ui)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ui,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ui)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===fa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yr=new O,Pi=new Ze,Fg=new O(0,0,0),Og=new O(1,1,1),Hs=new O,xl=new O,ei=new O,Td=new Ze,Ad=new mi,Oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bg=0,Ed=new O,$r=new mi,fs=new Ze,vl=new O,ta=new O,zg=new O,kg=new mi,Rd=new O(1,0,0),Cd=new O(0,1,0),Id=new O(0,0,1),Pd={type:"added"},Vg={type:"removed"},Zr={type:"childadded",child:null},Wh={type:"childremoved",child:null},gt=class i extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Oi,n=new mi,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new st}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vl.copy(e):vl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(ta,vl,this.up):fs.lookAt(vl,ta,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),$r.setFromRotationMatrix(fs),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vg),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};gt.DEFAULT_UP=new O(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new O,ds=new O,Xh=new O,ps=new O,Kr=new O,jr=new O,Ld=new O,qh=new O,Yh=new O,$h=new O,Zh=new vt,Kh=new vt,jh=new vt,Xs=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Li.subVectors(e,t),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Li.subVectors(s,t),ds.subVectors(n,t),Xh.subVectors(e,t);let o=Li.dot(Li),a=Li.dot(ds),c=Li.dot(Xh),l=ds.dot(ds),h=ds.dot(Xh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ps.x),c.addScaledVector(o,ps.y),c.addScaledVector(a,ps.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zh.setScalar(0),Kh.setScalar(0),jh.setScalar(0),Zh.fromBufferAttribute(e,t),Kh.fromBufferAttribute(e,n),jh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zh,r.x),o.addScaledVector(Kh,r.y),o.addScaledVector(jh,r.z),o}static isFrontFacing(e,t,n,s){return Li.subVectors(n,t),ds.subVectors(e,t),Li.cross(ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Li.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Kr.subVectors(s,n),jr.subVectors(r,n),qh.subVectors(e,n);let c=Kr.dot(qh),l=jr.dot(qh);if(c<=0&&l<=0)return t.copy(n);Yh.subVectors(e,s);let h=Kr.dot(Yh),u=jr.dot(Yh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Kr,o);$h.subVectors(e,r);let d=Kr.dot($h),g=jr.dot($h);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(jr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ld.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Ld,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Kr,o).addScaledVector(jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},_l={h:0,s:0,l:0};function Jh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=ku(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jh(o,r,e+1/3),this.g=Jh(o,r,e),this.b=Jh(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return mt.workingToColorSpace(En.copy(this),e),Math.round(ut(En.r*255,0,255))*65536+Math.round(ut(En.g*255,0,255))*256+Math.round(ut(En.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=en){mt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gs),this.setHSL(Gs.h+e,Gs.s+t,Gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gs),e.getHSL(_l);let n=la(Gs.h,_l.h,t),s=la(Gs.s,_l.s,t),r=la(Gs.l,_l.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new we;we.NAMES=Xp;var Hg=0,Yn=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=fr,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bl&&(n.blendSrc=this.blendSrc),this.blendDst!==zl&&(n.blendDst=this.blendDst),this.blendEquation!==qs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kt=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var rn=new O,yl=new Be,Gg=0,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kl,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kl&&(e.usage=this.usage),e}};var ma=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ga=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wg=0,di=new Ze,Qh=new gt,Jr=new O,ti=new ii,na=new ii,pn=new O,bt=class i extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vu(e)?ga:ma)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return Qh.lookAt(e),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];na.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(ti.min,na.min),ti.expandByPoint(pn),pn.addVectors(ti.max,na.max),ti.expandByPoint(pn)):(ti.expandByPoint(na.min),ti.expandByPoint(na.max))}ti.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pn.fromBufferAttribute(a,l),c&&(Jr.fromBufferAttribute(e,l),pn.add(Jr)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new O,c[C]=new O;let l=new O,h=new O,u=new O,f=new Be,d=new Be,g=new Be,x=new O,m=new O;function p(C,v,_){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,v),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(S),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(S),a[C].add(x),a[v].add(x),a[_].add(x),c[C].add(m),c[v].add(m),c[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,v=M.length;C<v;++C){let _=M[C],S=_.start,E=_.count;for(let I=S,P=S+E;I<P;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new O,b=new O,A=new O,w=new O;function T(C){A.fromBufferAttribute(s,C),w.copy(A);let v=a[C];y.copy(v),y.sub(A.multiplyScalar(A.dot(v))).normalize(),b.crossVectors(w,v);let S=b.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,S)}for(let C=0,v=M.length;C<v;++C){let _=M[C],S=_.start,E=_.count;for(let I=S,P=S+E;I<P;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Gt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dd=new Ze,cr=new xr,Ml=new Rn,Ud=new O,bl=new O,Sl=new O,wl=new O,eu=new O,Tl=new O,Nd=new O,Al=new O,Lt=class extends gt{constructor(e=new bt,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Tl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(eu.fromBufferAttribute(u,e),o?Tl.addScaledVector(eu,h):Tl.addScaledVector(eu.sub(t),h))}t.add(Tl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(Ml.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Ml,Ud)===null||cr.origin.distanceToSquared(Ud)>(e.far-e.near)**2))&&(Dd.copy(r).invert(),cr.copy(e.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,A=y;b<A;b+=3){let w=a.getX(b),T=a.getX(b+1),C=a.getX(b+2);s=El(this,p,e,n,l,h,u,w,T,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);s=El(this,o,e,n,l,h,u,M,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,A=y;b<A;b+=3){let w=b,T=b+1,C=b+2;s=El(this,p,e,n,l,h,u,w,T,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,y=m+1,b=m+2;s=El(this,o,e,n,l,h,u,M,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xg(i,e,t,n,s,r,o,a){let c;if(e.side===_n?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Fi,a),c===null)return null;Al.copy(a),Al.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Al);return l<t.near||l>t.far?null:{distance:l,point:Al.clone(),object:i}}function El(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,bl),i.getVertexPosition(c,Sl),i.getVertexPosition(l,wl);let h=Xg(i,e,t,n,bl,Sl,wl,Nd);if(h){let u=new O;Xs.getBarycoord(Nd,bl,Sl,wl,u),s&&(h.uv=Xs.getInterpolatedAttribute(s,a,c,l,u,new Be)),r&&(h.uv1=Xs.getInterpolatedAttribute(r,a,c,l,u,new Be)),o&&(h.normal=Xs.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new O,materialIndex:0};Xs.getNormal(bl,Sl,wl,f.normal),h.face=f,h.barycoord=u}return h}var Ct=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function g(x,m,p,M,y,b,A,w,T,C,v){let _=b/T,S=A/C,E=b/2,I=A/2,P=w/2,U=T+1,F=C+1,X=0,B=0,j=new O;for(let se=0;se<F;se++){let z=se*S-I;for(let ie=0;ie<U;ie++){let W=ie*_-E;j[x]=W*M,j[m]=z*y,j[p]=P,l.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=w>0?1:-1,h.push(j.x,j.y,j.z),u.push(ie/T),u.push(1-se/C),X+=1}}for(let se=0;se<C;se++)for(let z=0;z<T;z++){let ie=f+z+U*se,W=f+z+U*(se+1),re=f+(z+1)+U*(se+1),Q=f+(z+1)+U*se;c.push(ie,W,Q),c.push(W,re,Q),B+=6}a.addGroup(d,B,v),d+=B,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=Er(i[t]);for(let s in n)e[s]=n[s]}return e}function qg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var th={clone:Er,merge:In},Yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=qg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xa=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ws=new O,Fd=new Be,Od=new Be,Bt=class extends xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Od),t.subVectors(Od,Fd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(aa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qr=-90,eo=1,co=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(Qr,eo,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Qr,eo,e,t);r.layers=this.layers,this.add(r);let o=new Bt(Qr,eo,e,t);o.layers=this.layers,this.add(o);let a=new Bt(Qr,eo,e,t);a.layers=this.layers,this.add(a);let c=new Bt(Qr,eo,e,t);c.layers=this.layers,this.add(c);let l=new Bt(Qr,eo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},va=class extends ln{constructor(e=[],t=wr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ho=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:As});r.uniforms.tEquirect.value=t;let o=new Lt(s,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=On),new co(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ni=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zg={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_a=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vs=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new O,po=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Bd=new O,zd=new vt,kd=new vt,Kg=new O,Vd=new Ze,Rl=new O,tu=new Rn,Hd=new Ze,nu=new xr,ya=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingBox.expandByPoint(Rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingSphere.expandByPoint(Rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tu.copy(this.boundingSphere),tu.applyMatrix4(s),e.ray.intersectsSphere(tu)!==!1&&(Hd.copy(s).invert(),nu.copy(e.ray).applyMatrix4(Hd),!(this.boundingBox!==null&&nu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;zd.fromBufferAttribute(s.attributes.skinIndex,e),kd.fromBufferAttribute(s.attributes.skinWeight,e),Bd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=kd.getComponent(r);if(o!==0){let a=zd.getComponent(r);Vd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Kg.copy(Bd).applyMatrix4(Vd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},mo=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ma=class extends ln{constructor(e=null,t=1,n=1,s,r,o,a,c,l=gn,h=gn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gd=new Ze,jg=new Ze,ba=class i{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:jg;Gd.multiplyMatrices(a,t[r]),Gd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ma(t,e,e,ri,vi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new mo),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Bi=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},to=new Ze,Wd=new Ze,Cl=[],Xd=new ii,Jg=new Ze,ia=new Lt,sa=new Rn,on=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,to),Xd.copy(e.boundingBox).applyMatrix4(to),this.boundingBox.union(Xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,to),sa.copy(e.boundingSphere).applyMatrix4(to),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,to),Wd.multiplyMatrices(n,to),ia.matrixWorld=Wd,ia.raycast(e,Cl);for(let o=0,a=Cl.length;o<a;o++){let c=Cl[o];c.instanceId=r,c.object=this,t.push(c)}Cl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ma(new Float32Array(s*this.count),s,this.count,Sc,vi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},iu=new O,Qg=new O,e0=new st,pi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=iu.subVectors(n,t).cross(Qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(iu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e0.getNormalMatrix(e),s=this.coplanarPoint(iu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new Rn,t0=new Be(.5,.5),Il=new O,go=class{constructor(e=new pi,t=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ui,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],y=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-o,d-h,p-g,A-M).normalize(),s[1].setComponents(l+o,d+h,p+g,A+M).normalize(),s[2].setComponents(l+a,d+u,p+x,A+y).normalize(),s[3].setComponents(l-a,d-u,p-x,A-y).normalize(),n)s[4].setComponents(c,f,m,b).normalize(),s[5].setComponents(l-c,d-f,p-m,A-b).normalize();else if(s[4].setComponents(l-c,d-f,p-m,A-b).normalize(),t===Ui)s[5].setComponents(l+c,d+f,p+m,A+b).normalize();else if(t===fa)s[5].setComponents(c,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let t=t0.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Il.x=s.normal.x>0?e.max.x:e.min.x,Il.y=s.normal.y>0?e.max.y:e.min.y,Il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xo=class extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wl=new O,Xl=new O,qd=new Ze,ra=new xr,Pl=new Rn,su=new O,Yd=new O,vr=class extends gt{constructor(e=new bt,t=new xo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wl.fromBufferAttribute(t,s-1),Xl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wl.distanceTo(Xl);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;qd.copy(s).invert(),ra.copy(e.ray).applyMatrix4(qd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),M=h.getX(x+1),y=Ll(this,e,ra,c,p,M,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Ll(this,e,ra,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=Ll(this,e,ra,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ll(this,e,ra,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ll(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Wl.fromBufferAttribute(a,s),Xl.fromBufferAttribute(a,r),t.distanceSqToSegment(Wl,Xl,su,Yd)>n)return;su.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(su);if(!(l<e.near||l>e.far))return{distance:l,point:Yd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var $d=new O,Zd=new O,Sa=class extends vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)$d.fromBufferAttribute(t,s),Zd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$d.distanceTo(Zd);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wa=class extends vr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vo=class extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kd=new Ze,gu=new xr,Dl=new Rn,Ul=new O,_r=class extends gt{constructor(e=new bt,t=new vo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;Kd.copy(s).invert(),gu.copy(e.ray).applyMatrix4(Kd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Ul.fromBufferAttribute(u,m),jd(Ul,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ul.fromBufferAttribute(u,g),jd(Ul,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jd(i,e,t,n,s,r,o){let a=gu.distanceSqToPoint(i);if(a<t){let c=new O;gu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _s=class extends ln{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ta=class extends ln{constructor(e,t,n=Zs,s,r,o,a=gn,c=gn,l,h=ro,u=1){if(h!==ro&&h!==To)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Aa=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ea=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,h=new Be;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bn=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function M(){let b=new O,A=new O,w=0,T=(t-e)/n;for(let C=0;C<=r;C++){let v=[],_=C/r,S=_*(t-e)+e;for(let E=0;E<=s;E++){let I=E/s,P=I*c+a,U=Math.sin(P),F=Math.cos(P);A.x=S*U,A.y=-_*n+m,A.z=S*F,u.push(A.x,A.y,A.z),b.set(U,T,F).normalize(),f.push(b.x,b.y,b.z),d.push(I,1-_),v.push(g++)}x.push(v)}for(let C=0;C<s;C++)for(let v=0;v<r;v++){let _=x[v][C],S=x[v+1][C],E=x[v+1][C+1],I=x[v][C+1];(e>0||v!==0)&&(h.push(_,S,I),w+=3),(t>0||v!==r-1)&&(h.push(S,E,I),w+=3)}l.addGroup(p,w,0),p+=w}function y(b){let A=g,w=new Be,T=new O,C=0,v=b===!0?e:t,_=b===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let S=g;for(let E=0;E<=s;E++){let P=E/s*c+a,U=Math.cos(P),F=Math.sin(P);T.x=v*F,T.y=m*_,T.z=v*U,u.push(T.x,T.y,T.z),f.push(0,_,0),w.x=U*.5+.5,w.y=F*.5*_+.5,d.push(w.x,w.y),g++}for(let E=0;E<s;E++){let I=A+E,P=S+E;b===!0?h.push(P,P+1,I):h.push(P+1,P,I),C+=3}l.addGroup(p,C,b===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gi=class i extends Bn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_o=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new O,b=new O,A=new O;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],b),d(t[w+2],A),c(y,b,A,M)}function c(M,y,b,A){let w=A+1,T=[];for(let C=0;C<=w;C++){T[C]=[];let v=M.clone().lerp(b,C/w),_=y.clone().lerp(b,C/w),S=w-C;for(let E=0;E<=S;E++)E===0&&C===w?T[C][E]=v:T[C][E]=v.clone().lerp(_,E/S)}for(let C=0;C<w;C++)for(let v=0;v<2*(w-C)-1;v++){let _=Math.floor(v/2);v%2===0?(f(T[C][_+1]),f(T[C+1][_]),f(T[C][_])):(f(T[C][_+1]),f(T[C+1][_+1]),f(T[C+1][_]))}}function l(M){let y=new O;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(M),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let M=new O;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let b=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(b,1-A)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],b=o[M+2],A=o[M+4],w=Math.max(y,b,A),T=Math.min(y,b,A);w>.9&&T<.1&&(y<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){let b=M*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let M=new O,y=new O,b=new O,A=new O,w=new Be,T=new Be,C=new Be;for(let v=0,_=0;v<r.length;v+=9,_+=6){M.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),w.set(o[_+0],o[_+1]),T.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),A.copy(M).add(y).add(b).divideScalar(3);let S=m(A);x(w,_+0,M,S),x(T,_+2,y,S),x(C,_+4,b,S)}}function x(M,y,b,A){A<0&&M.x===1&&(o[y]=M.x-1),b.x===0&&b.z===0&&(o[y]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ys=class i extends _o{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Be:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new Ze;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ra=class extends xi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends Ra{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Nl=new O,ru=new Gu,ou=new Gu,au=new Gu,$s=class extends xi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Nl.subVectors(s[0],s[1]).add(s[0]),l=Nl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ru.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),ou.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),au.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ru.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ou.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),au.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ru.calc(c),ou.calc(c),au.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function n0(i,e){let t=1-i;return t*t*e}function i0(i,e){return 2*(1-i)*i*e}function s0(i,e){return i*i*e}function ca(i,e,t,n){return n0(i,e)+i0(i,t)+s0(i,n)}function r0(i,e){let t=1-i;return t*t*t*e}function o0(i,e){let t=1-i;return 3*t*t*i*e}function a0(i,e){return 3*(1-i)*i*i*e}function l0(i,e){return i*i*i*e}function ha(i,e,t,n,s){return r0(i,e)+o0(i,t)+a0(i,n)+l0(i,s)}var Yl=class extends xi{constructor(e=new Be,t=new Be,n=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(e,s.x,r.x,o.x,a.x),ha(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$l=class extends xi{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(e,s.x,r.x,o.x,a.x),ha(e,s.y,r.y,o.y,a.y),ha(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends xi{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kl=class extends xi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends xi{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,s.x,r.x,o.x),ca(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends xi{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,s.x,r.x,o.x),ca(e,s.y,r.y,o.y),ca(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Jd(a,c.x,l.x,h.x,u.x),Jd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Be().fromArray(s))}return this}},c0=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:$s,CubicBezierCurve:Yl,CubicBezierCurve3:$l,EllipseCurve:Ra,LineCurve:Zl,LineCurve3:Kl,QuadraticBezierCurve:jl,QuadraticBezierCurve3:Ca,SplineCurve:Jl});var Ia=class i extends _o{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Pa=class i extends _o{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mn=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let y=0;y<l;y++){let b=y*u-r;g.push(b,-M,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let y=M+l*p,b=M+l*(p+1),A=M+1+l*(p+1),w=M+1+l*p;d.push(y,b,w),d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},La=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new O,g=new Be;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,y=M,b=M+n+1,A=M+n+2,w=M+1;a.push(y,b,w),a.push(b,A,w)}}this.setIndex(a),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var yr=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,f=new O,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],y=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+b,1-y),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let y=h[p][M+1],b=h[p][M],A=h[p+1][M],w=h[p+1][M+1];(p!==0||o>0)&&d.push(y,b,w),(p!==n-1||c<Math.PI)&&d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yo=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new O,u=new O,f=new O;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Da=class i extends bt{constructor(e=new Ca(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new Be,h=new O,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),M(),p()}function m(y){h=e.getPointAt(y/t,h);let b=o.normals[y],A=o.binormals[y];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,C=Math.sin(T),v=-Math.cos(T);c.x=v*b.x+C*A.x,c.y=v*b.y+C*A.y,c.z=v*b.z+C*A.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let b=1;b<=s;b++){let A=(s+1)*(y-1)+(b-1),w=(s+1)*y+(b-1),T=(s+1)*y+b,C=(s+1)*(y-1)+b;g.push(A,w,C),g.push(w,T,C)}}function M(){for(let y=0;y<=t;y++)for(let b=0;b<=s;b++)l.x=y/t,l.y=b/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new c0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var zi=class extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends zi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ql=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ec=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function h0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function u0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Qd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function qp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tc=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=e,a=2*t-n;break;case pu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case du:o=e,c=2*n-t;break;case pu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,b=d*m-d*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+M*o[l+A]+y*o[c+A]+b*o[u+A];return r}},nc=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},ic=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fl(t,this.TimeBufferType),this.values=Fl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fl(e.times,Array),values:Fl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case Ol:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&h0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ol,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=mr;var bs=class extends $n{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=pr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="color";var Zi=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Zi.prototype.ValueTypeName="number";var sc=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)mi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ki=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends $n{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=pr;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};ji.prototype.ValueTypeName="vector";var Na=class{constructor(e="",t=-1,n=[],s=Lp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(d0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push($n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=u0(c);c=Qd(c,1,h),l=Qd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Zi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];qp(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let M=0;M!==f[g].morphTargets.length;++M){let y=f[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Zi(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(ji,d+".position",f,"pos",s),n(Ki,d+".quaternion",f,"rot",s),n(ji,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function f0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return ji;case"color":return Ua;case"quaternion":return Ki;case"bool":case"boolean":return bs;case"string":return Ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function d0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=f0(i.type);if(i.times===void 0){let t=[],n=[];qp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var $i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},rc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yp=new rc,Ji=class{constructor(e){this.manager=e!==void 0?e:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms={},xu=class extends Error{constructor(e,t){super(e),this.response=t}},Mo=class extends Ji{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$i.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ms[e]!==void 0){ms[e].push({onLoad:t,onProgress:n,onError:s});return}ms[e]=[],ms[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ms[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:y,value:b})=>{if(y)p.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,T=h.length;w<T;w++){let C=h[w];C.onProgress&&C.onProgress(A)}p.enqueue(b),M()}},y=>{p.error(y)})}}});return new Response(m)}else throw new xu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{$i.add(`file:${e}`,l);let h=ms[e];delete ms[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=ms[e];if(h===void 0)throw this.manager.itemError(e),l;delete ms[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var no=new WeakMap,oc=class extends Ji{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$i.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=no.get(o);u===void 0&&(u=[],no.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=oo("img");function c(){h(),t&&t(this);let u=no.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}no.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),$i.remove(`image:${e}`);let f=no.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}no.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$i.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Fa=class extends Ji{constructor(e){super(e)}load(e,t,n,s){let r=new ln,o=new oc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Mr=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},br=class extends Mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},lu=new Ze,ep=new O,tp=new O,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new go,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),lu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vu=class extends Oa{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Sr=class extends Mr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},np=new Ze,oa=new O,cu=new O,_u=class extends Oa{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),oa.setFromMatrixPosition(e.matrixWorld),n.position.copy(oa),cu.copy(n.position),cu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(cu),n.updateMatrixWorld(),s.makeTranslation(-oa.x,-oa.y,-oa.z),np.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(np,n.coordinateSystem,n.reversedDepth)}},Ba=class extends Mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ws=class extends xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yu=class extends Oa{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new yu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ts=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var hu=new WeakMap,za=class extends Ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$i.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(hu.has(o)===!0)s&&s(hu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return $i.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),hu.set(c,l),$i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$i.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ac=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wu="\\[\\]\\.:\\/",p0=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",m0="[^"+Wu.replace("\\.","")+"]",g0=/((?:WC+[\/:])*)/.source.replace("WC",Xu),x0=/(WCOD+)?/.source.replace("WCOD",m0),v0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),y0=new RegExp("^"+g0+x0+v0+_0+"$"),M0=["material","materials","bones","map"],Mu=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p0,"")}static parseTrackName(e){let t=y0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);M0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Mu;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yy=new Float32Array(1);function qu(i,e,t,n){let s=b0(n);switch(t){case Lu:return i*e;case Sc:return i*e/s.components*s.byteLength;case wc:return i*e/s.components*s.byteLength;case Uu:return i*e*2/s.components*s.byteLength;case Tc:return i*e*2/s.components*s.byteLength;case Du:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case Ac:return i*e*4/s.components*s.byteLength;case Va:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Ic:return Math.max(i,16)*Math.max(e,8)/4;case Ec:case Cc:return Math.max(i,8)*Math.max(e,8)/2;case Pc:case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $c:case Zc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qc:case eh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b0(i){switch(i){case yn:case Ru:return{byteLength:1,components:1};case So:case Cu:case Zn:return{byteLength:2,components:1};case Mc:case bc:return{byteLength:2,components:4};case Zs:case yc:case vi:return{byteLength:4,components:1};case Iu:case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function w0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P0=`#ifdef USE_AOMAP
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
#endif`,L0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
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
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B0=`#ifdef USE_IRIDESCENCE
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
#endif`,z0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,Z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fx=`#ifdef USE_GRADIENTMAP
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
}`,dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gx=`uniform bool receiveShadow;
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
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bx=`PhysicalMaterial material;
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
#endif`,Sx=`struct PhysicalMaterial {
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
}`,wx=`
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ux=`#if defined( USE_POINTS_UV )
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
#endif`,Nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yx=`#ifdef USE_NORMALMAP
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
#endif`,$x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c1=`float getShadowMask() {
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
}`,h1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,f1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,p1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T1=`uniform sampler2D t2D;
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`#include <common>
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
}`,P1=`#if DEPTH_PACKING == 3200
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
}`,L1=`#define DISTANCE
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
}`,D1=`#define DISTANCE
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`uniform float scale;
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,z1=`uniform vec3 diffuse;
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
}`,k1=`#define LAMBERT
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
}`,V1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,G1=`#define MATCAP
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
}`,W1=`#define NORMAL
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
}`,X1=`#define NORMAL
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
}`,q1=`#define PHONG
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
}`,Y1=`#define PHONG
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
}`,$1=`#define STANDARD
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
}`,Z1=`#define STANDARD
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
}`,K1=`#define TOON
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
}`,j1=`#define TOON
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
}`,J1=`uniform float size;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:T0,alphahash_pars_fragment:A0,alphamap_fragment:E0,alphamap_pars_fragment:R0,alphatest_fragment:C0,alphatest_pars_fragment:I0,aomap_fragment:P0,aomap_pars_fragment:L0,batching_pars_vertex:D0,batching_vertex:U0,begin_vertex:N0,beginnormal_vertex:F0,bsdfs:O0,iridescence_fragment:B0,bumpmap_pars_fragment:z0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:G0,color_fragment:W0,color_pars_fragment:X0,color_pars_vertex:q0,color_vertex:Y0,common:$0,cube_uv_reflection_fragment:Z0,defaultnormal_vertex:K0,displacementmap_pars_vertex:j0,displacementmap_vertex:J0,emissivemap_fragment:Q0,emissivemap_pars_fragment:ex,colorspace_fragment:tx,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:sx,envmap_pars_fragment:rx,envmap_pars_vertex:ox,envmap_physical_pars_fragment:xx,envmap_vertex:ax,fog_vertex:lx,fog_pars_vertex:cx,fog_fragment:hx,fog_pars_fragment:ux,gradientmap_pars_fragment:fx,lightmap_pars_fragment:dx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:vx,lights_toon_pars_fragment:_x,lights_phong_fragment:yx,lights_phong_pars_fragment:Mx,lights_physical_fragment:bx,lights_physical_pars_fragment:Sx,lights_fragment_begin:wx,lights_fragment_maps:Tx,lights_fragment_end:Ax,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:Ix,map_fragment:Px,map_pars_fragment:Lx,map_particle_fragment:Dx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ox,morphcolor_vertex:Bx,morphnormal_vertex:zx,morphtarget_pars_vertex:kx,morphtarget_vertex:Vx,normal_fragment_begin:Hx,normal_fragment_maps:Gx,normal_pars_fragment:Wx,normal_pars_vertex:Xx,normal_vertex:qx,normalmap_pars_fragment:Yx,clearcoat_normal_fragment_begin:$x,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:jx,opaque_fragment:Jx,packing:Qx,premultiplied_alpha_fragment:e1,project_vertex:t1,dithering_fragment:n1,dithering_pars_fragment:i1,roughnessmap_fragment:s1,roughnessmap_pars_fragment:r1,shadowmap_pars_fragment:o1,shadowmap_pars_vertex:a1,shadowmap_vertex:l1,shadowmask_pars_fragment:c1,skinbase_vertex:h1,skinning_pars_vertex:u1,skinning_vertex:f1,skinnormal_vertex:d1,specularmap_fragment:p1,specularmap_pars_fragment:m1,tonemapping_fragment:g1,tonemapping_pars_fragment:x1,transmission_fragment:v1,transmission_pars_fragment:_1,uv_pars_fragment:y1,uv_pars_vertex:M1,uv_vertex:b1,worldpos_vertex:S1,background_vert:w1,background_frag:T1,backgroundCube_vert:A1,backgroundCube_frag:E1,cube_vert:R1,cube_frag:C1,depth_vert:I1,depth_frag:P1,distanceRGBA_vert:L1,distanceRGBA_frag:D1,equirect_vert:U1,equirect_frag:N1,linedashed_vert:F1,linedashed_frag:O1,meshbasic_vert:B1,meshbasic_frag:z1,meshlambert_vert:k1,meshlambert_frag:V1,meshmatcap_vert:H1,meshmatcap_frag:G1,meshnormal_vert:W1,meshnormal_frag:X1,meshphong_vert:q1,meshphong_frag:Y1,meshphysical_vert:$1,meshphysical_frag:Z1,meshtoon_vert:K1,meshtoon_frag:j1,points_vert:J1,points_frag:Q1,shadow_vert:ev,shadow_frag:tv,sprite_vert:nv,sprite_frag:iv},Pe={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ts={basic:{uniforms:In([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:In([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new we(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:In([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:In([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:In([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new we(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:In([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:In([Pe.points,Pe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:In([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:In([Pe.common,Pe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:In([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:In([Pe.sprite,Pe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:In([Pe.common,Pe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:In([Pe.lights,Pe.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ts.physical={uniforms:In([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var nh={r:0,b:0,g:0},Rr=new Oi,sv=new Ze;function rv(i,e,t,n,s,r,o){let a=new we(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function x(y){let b=!1,A=g(y);A===null?p(a,c):A&&A.isColor&&(p(A,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,b){let A=g(b);A&&(A.isCubeTexture||A.mapping===ka)?(h===void 0&&(h=new Lt(new Ct(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Er(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rr.copy(b.backgroundRotation),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Rr)),h.material.toneMapped=mt.getTransfer(A.colorSpace)!==Rt,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Lt(new mn(2,2),new Dt({name:"BackgroundMaterial",uniforms:Er(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=mt.getTransfer(A.colorSpace)!==Rt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(nh,Hu(i)),n.buffers.color.setClear(nh.r,nh.g,nh.b,b,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:M}}function ov(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,S,E,I,P){let U=!1,F=u(I,E,S);r!==F&&(r=F,l(r.object)),U=d(_,I,E,P),U&&g(_,I,E,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(_,S,E,I),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,S,E){let I=E.wireframe===!0,P=n[_.id];P===void 0&&(P={},n[_.id]=P);let U=P[S.id];U===void 0&&(U={},P[S.id]=U);let F=U[I];return F===void 0&&(F=f(c()),U[I]=F),F}function f(_){let S=[],E=[],I=[];for(let P=0;P<t;P++)S[P]=0,E[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:E,attributeDivisors:I,object:_,attributes:{},index:null}}function d(_,S,E,I){let P=r.attributes,U=S.attributes,F=0,X=E.getAttributes();for(let B in X)if(X[B].location>=0){let se=P[B],z=U[B];if(z===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),se===void 0||se.attribute!==z||z&&se.data!==z.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function g(_,S,E,I){let P={},U=S.attributes,F=0,X=E.getAttributes();for(let B in X)if(X[B].location>=0){let se=U[B];se===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(se=_.instanceColor));let z={};z.attribute=se,se&&se.data&&(z.data=se.data),P[B]=z,F++}r.attributes=P,r.attributesNum=F,r.index=I}function x(){let _=r.newAttributes;for(let S=0,E=_.length;S<E;S++)_[S]=0}function m(_){p(_,0)}function p(_,S){let E=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;E[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),P[_]!==S&&(i.vertexAttribDivisor(_,S),P[_]=S)}function M(){let _=r.newAttributes,S=r.enabledAttributes;for(let E=0,I=S.length;E<I;E++)S[E]!==_[E]&&(i.disableVertexAttribArray(E),S[E]=0)}function y(_,S,E,I,P,U,F){F===!0?i.vertexAttribIPointer(_,S,E,P,U):i.vertexAttribPointer(_,S,E,I,P,U)}function b(_,S,E,I){x();let P=I.attributes,U=E.getAttributes(),F=S.defaultAttributeValues;for(let X in U){let B=U[X];if(B.location>=0){let j=P[X];if(j===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),j!==void 0){let se=j.normalized,z=j.itemSize,ie=e.get(j);if(ie===void 0)continue;let W=ie.buffer,re=ie.type,Q=ie.bytesPerElement,k=re===i.INT||re===i.UNSIGNED_INT||j.gpuType===yc;if(j.isInterleavedBufferAttribute){let G=j.data,Z=G.stride,ae=j.offset;if(G.isInstancedInterleavedBuffer){for(let ue=0;ue<B.locationSize;ue++)p(B.location+ue,G.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ue=0;ue<B.locationSize;ue++)m(B.location+ue);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ue=0;ue<B.locationSize;ue++)y(B.location+ue,z/B.locationSize,re,se,Z*Q,(ae+z/B.locationSize*ue)*Q,k)}else{if(j.isInstancedBufferAttribute){for(let G=0;G<B.locationSize;G++)p(B.location+G,j.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let G=0;G<B.locationSize;G++)m(B.location+G);i.bindBuffer(i.ARRAY_BUFFER,W);for(let G=0;G<B.locationSize;G++)y(B.location+G,z/B.locationSize,re,se,z*Q,z/B.locationSize*G*Q,k)}}else if(F!==void 0){let se=F[X];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(B.location,se);break;case 3:i.vertexAttrib3fv(B.location,se);break;case 4:i.vertexAttrib4fv(B.location,se);break;default:i.vertexAttrib1fv(B.location,se)}}}}M()}function A(){C();for(let _ in n){let S=n[_];for(let E in S){let I=S[E];for(let P in I)h(I[P].object),delete I[P];delete S[E]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let S=n[_.id];for(let E in S){let I=S[E];for(let P in I)h(I[P].object),delete I[P];delete S[E]}delete n[_.id]}function T(_){for(let S in n){let E=n[S];if(E[_.id]===void 0)continue;let I=E[_.id];for(let P in I)h(I[P].object),delete I[P];delete E[_.id]}}function C(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function av(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==ri&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==yn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==vi&&!C)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:A,maxSamples:w}}function cv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new pi,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,y=M*4,b=p.clippingState||null;c.value=b,b=h(g,f,y,d);for(let A=0;A!==y;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=d;y!==x;++y,b+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function hv(i){let e=new WeakMap;function t(o,a){return a===xc?o.mapping=wr:a===vc&&(o.mapping=Tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xc||a===vc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ho(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Co=4,$p=[.125,.215,.35,.446,.526,.582],Pr=20,Yu=new ws,Zp=new we,$u=null,Zu=0,Ku=0,ju=!1,Ir=(1+Math.sqrt(5))/2,Ro=1/Ir,Kp=[new O(-Ir,Ro,0),new O(Ir,Ro,0),new O(-Ro,0,Ir),new O(Ro,0,Ir),new O(0,Ir,-Ro),new O(0,Ir,Ro),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],uv=new O,Po=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=uv}=r;$u=this._renderer.getRenderTarget(),Zu=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($u,Zu,Ku),this._renderer.xr.enabled=ju,e.scissorTest=!1,ih(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$u=this._renderer.getRenderTarget(),Zu=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:Zn,format:ri,colorSpace:xn,depthBuffer:!1},s=jp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fv(r)),this._blurMaterial=dv(r,e,t)}return s}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Yu)}_sceneToCubeUV(e,t,n,s,r){let c=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Zp),u.toneMapping=Rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Kt({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new Lt(new Ct,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(Zp),p=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):b===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let A=this._cubeSize;ih(s,b*A,y>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===wr||e.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ih(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Yu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kp[(s-r-1)%Kp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Lt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Pr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Pr;m>Pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pr}`);let p=[],M=0;for(let T=0;T<Pr;++T){let C=T/x,v=Math.exp(-C*C/2);p.push(v),T===0?M+=v:T<m&&(M+=2*v)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let b=this._sizeLods[s],A=3*b*(s>y-Co?s-y+Co:0),w=4*(this._cubeSize-b);ih(t,A,w,3*b,2*b),c.setRenderTarget(t),c.render(u,Yu)}};function fv(i){let e=[],t=[],n=[],s=i,r=i-Co+1+$p.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Co?c=$p[o-i+Co-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),y=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,C=w>2?0:-1,v=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(v,x*g*w),y.set(f,m*g*w);let _=[w,w,w,w,w,w];b.set(_,p*g*w)}let A=new bt;A.setAttribute("position",new Gt(M,x)),A.setAttribute("uv",new Gt(y,m)),A.setAttribute("faceIndex",new Gt(b,p)),e.push(A),s>Co&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jp(i,e,t){let n=new vn(i,e,t);return n.texture.mapping=ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ih(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function dv(i,e,t){let n=new Float32Array(Pr),s=new O(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lf(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Jp(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lf(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Qp(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function lf(){return`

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
	`}function pv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===xc||c===vc,h=c===wr||c===Tr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Po(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Po(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ao("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let y=0,b=M.length;y<b;y+=3){let A=M[y+0],w=M[y+1],T=M[y+2];f.push(A,w,w,T,T,A)}}else if(g!==void 0){let M=g.array;x=g.version;for(let y=0,b=M.length/3-1;y<b;y+=3){let A=y+0,w=y+1,T=y+2;f.push(A,w,w,T,T,A)}}else return;let m=new(Vu(f)?ga:ma)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function xv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _v(i,e,t){let n=new WeakMap,s=new vt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let b=a.attributes.position.count*y,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*A*4*u),T=new da(w,b,A,u);T.type=vi,T.needsUpdate=!0;let C=y*4;for(let _=0;_<u;_++){let S=m[_],E=p[_],I=M[_],P=b*A*4*_;for(let U=0;U<S.count;U++){let F=U*C;d===!0&&(s.fromBufferAttribute(S,U),w[P+F+0]=s.x,w[P+F+1]=s.y,w[P+F+2]=s.z,w[P+F+3]=0),g===!0&&(s.fromBufferAttribute(E,U),w[P+F+4]=s.x,w[P+F+5]=s.y,w[P+F+6]=s.z,w[P+F+7]=0),x===!0&&(s.fromBufferAttribute(I,U),w[P+F+8]=s.x,w[P+F+9]=s.y,w[P+F+10]=s.z,w[P+F+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Be(b,A)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function yv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var vm=new ln,em=new Ta(1,1),_m=new da,ym=new Gl,Mm=new va,tm=[],nm=[],im=new Float32Array(16),sm=new Float32Array(9),rm=new Float32Array(4);function Lo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tm[s];if(r===void 0&&(r=new Float32Array(s),tm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oh(i,e){let t=nm[e];t===void 0&&(t=new Int32Array(e),nm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;rm.set(n),i.uniformMatrix2fv(this.addr,!1,rm),hn(t,n)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;sm.set(n),i.uniformMatrix3fv(this.addr,!1,sm),hn(t,n)}}function Ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;im.set(n),i.uniformMatrix4fv(this.addr,!1,im),hn(t,n)}}function Rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function Lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function Fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(em.compareFunction=Ou,r=em):r=vm,t.setTexture2D(e||r,s)}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ym,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Mm,s)}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_m,s)}function kv(i){switch(i){case 5126:return Mv;case 35664:return bv;case 35665:return Sv;case 35666:return wv;case 35674:return Tv;case 35675:return Av;case 35676:return Ev;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Uv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}function Vv(i,e){i.uniform1fv(this.addr,e)}function Hv(i,e){let t=Lo(e,this.size,2);i.uniform2fv(this.addr,t)}function Gv(i,e){let t=Lo(e,this.size,3);i.uniform3fv(this.addr,t)}function Wv(i,e){let t=Lo(e,this.size,4);i.uniform4fv(this.addr,t)}function Xv(i,e){let t=Lo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qv(i,e){let t=Lo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yv(i,e){let t=Lo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $v(i,e){i.uniform1iv(this.addr,e)}function Zv(i,e){i.uniform2iv(this.addr,e)}function Kv(i,e){i.uniform3iv(this.addr,e)}function jv(i,e){i.uniform4iv(this.addr,e)}function Jv(i,e){i.uniform1uiv(this.addr,e)}function Qv(i,e){i.uniform2uiv(this.addr,e)}function e_(i,e){i.uniform3uiv(this.addr,e)}function t_(i,e){i.uniform4uiv(this.addr,e)}function n_(i,e,t){let n=this.cache,s=e.length,r=oh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vm,r[o])}function i_(i,e,t){let n=this.cache,s=e.length,r=oh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ym,r[o])}function s_(i,e,t){let n=this.cache,s=e.length,r=oh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Mm,r[o])}function r_(i,e,t){let n=this.cache,s=e.length,r=oh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_m,r[o])}function o_(i){switch(i){case 5126:return Vv;case 35664:return Hv;case 35665:return Gv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return $v;case 35667:case 35671:return Zv;case 35668:case 35672:return Kv;case 35669:case 35673:return jv;case 5125:return Jv;case 36294:return Qv;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}},ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},tf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ju=/(\w+)(\])?(\[|\.)?/g;function om(i,e){i.seq.push(e),i.map[e.id]=e}function a_(i,e,t){let n=i.name,s=n.length;for(Ju.lastIndex=0;;){let r=Ju.exec(n),o=Ju.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){om(t,l===void 0?new Qu(a,i,e):new ef(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new tf(a),om(t,u)),t=u}}}var Io=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);a_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function am(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l_=37297,c_=0;function h_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var lm=new st;function u_(i){mt._getMatrix(lm,mt.workingColorSpace,i);let e=`mat3( ${lm.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(e),a)}else return r}function f_(i,e){let t=u_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function d_(i,e){let t;switch(e){case Tp:t="Linear";break;case Ap:t="Reinhard";break;case Ep:t="Cineon";break;case gc:t="ACESFilmic";break;case Cp:t="AgX";break;case Ip:t="Neutral";break;case Rp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sh=new O;function p_(){mt.getLuminanceCoefficients(sh);let i=sh.x.toFixed(4),e=sh.y.toFixed(4),t=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function g_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function qa(i){return i!==""}function hm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function um(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(i){return i.replace(v_,y_)}var __=new Map;function y_(i,e){let t=rt[e];if(t===void 0){let n=__.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nf(t)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fm(i){return i.replace(M_,b_)}function b_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function S_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Su?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===es&&(e="SHADOWMAP_TYPE_VSM"),e}function w_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Tr:e="ENVMAP_TYPE_CUBE";break;case ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Tr&&(e="ENVMAP_MODE_REFRACTION"),e}function A_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Au:e="ENVMAP_BLENDING_MULTIPLY";break;case Sp:e="ENVMAP_BLENDING_MIX";break;case wp:e="ENVMAP_BLENDING_ADD";break}return e}function E_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function R_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=S_(t),l=w_(t),h=T_(t),u=A_(t),f=E_(t),d=m_(t),g=g_(r),x=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qa).join(`
`),p.length>0&&(p+=`
`)):(m=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),p=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rs?"#define TONE_MAPPING":"",t.toneMapping!==Rs?rt.tonemapping_pars_fragment:"",t.toneMapping!==Rs?d_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),p_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),o=nf(o),o=hm(o,t),o=um(o,t),a=nf(a),a=hm(a,t),a=um(a,t),o=fm(o),a=fm(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+m+o,b=M+p+a,A=am(s,s.VERTEX_SHADER,y),w=am(s,s.FRAGMENT_SHADER,b);s.attachShader(x,A),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(S){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(A)||"",P=s.getShaderInfoLog(w)||"",U=E.trim(),F=I.trim(),X=P.trim(),B=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,w);else{let se=cm(s,A,"vertex"),z=cm(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+se+`
`+z)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||X==="")&&(j=!1);j&&(S.diagnostics={runnable:B,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(A),s.deleteShader(w),C=new Io(s,x),v=x_(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,l_)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var C_=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rf(e),t.set(e,n)),n}},rf=class{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}};function I_(i,e,t,n,s,r,o){let a=new pa,c=new sf,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,_,S,E,I){let P=E.fog,U=I.geometry,F=v.isMeshStandardMaterial?E.environment:null,X=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),B=X&&X.mapping===ka?X.image.height:null,j=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let se=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,z=se!==void 0?se.length:0,ie=0;U.morphAttributes.position!==void 0&&(ie=1),U.morphAttributes.normal!==void 0&&(ie=2),U.morphAttributes.color!==void 0&&(ie=3);let W,re,Q,k;if(j){let ot=ts[j];W=ot.vertexShader,re=ot.fragmentShader}else W=v.vertexShader,re=v.fragmentShader,c.update(v),Q=c.getVertexShaderID(v),k=c.getFragmentShaderID(v);let G=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),ae=I.isInstancedMesh===!0,ue=I.isBatchedMesh===!0,Ee=!!v.map,Ve=!!v.matcap,N=!!X,Qe=!!v.aoMap,oe=!!v.lightMap,fe=!!v.bumpMap,ge=!!v.normalMap,We=!!v.displacementMap,ve=!!v.emissiveMap,He=!!v.metalnessMap,Re=!!v.roughnessMap,Ge=v.anisotropy>0,D=v.clearcoat>0,R=v.dispersion>0,H=v.iridescence>0,ee=v.sheen>0,le=v.transmission>0,q=Ge&&!!v.anisotropyMap,Ie=D&&!!v.clearcoatMap,ye=D&&!!v.clearcoatNormalMap,Ce=D&&!!v.clearcoatRoughnessMap,Y=H&&!!v.iridescenceMap,ce=H&&!!v.iridescenceThicknessMap,Me=ee&&!!v.sheenColorMap,Ne=ee&&!!v.sheenRoughnessMap,De=!!v.specularMap,Se=!!v.specularColorMap,Xe=!!v.specularIntensityMap,V=le&&!!v.transmissionMap,_e=le&&!!v.thicknessMap,Ae=!!v.gradientMap,Le=!!v.alphaMap,xe=v.alphaTest>0,de=!!v.alphaHash,Fe=!!v.extensions,Ye=Rs;v.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let _t={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:re,defines:v.defines,customVertexShaderID:Q,customFragmentShaderID:k,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:ue,batchingColor:ue&&I._colorsTexture!==null,instancing:ae,instancingColor:ae&&I.instanceColor!==null,instancingMorph:ae&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:xn,alphaToCoverage:!!v.alphaToCoverage,map:Ee,matcap:Ve,envMap:N,envMapMode:N&&X.mapping,envMapCubeUVHeight:B,aoMap:Qe,lightMap:oe,bumpMap:fe,normalMap:ge,displacementMap:f&&We,emissiveMap:ve,normalMapObjectSpace:ge&&v.normalMapType===Np,normalMapTangentSpace:ge&&v.normalMapType===Fu,metalnessMap:He,roughnessMap:Re,anisotropy:Ge,anisotropyMap:q,clearcoat:D,clearcoatMap:Ie,clearcoatNormalMap:ye,clearcoatRoughnessMap:Ce,dispersion:R,iridescence:H,iridescenceMap:Y,iridescenceThicknessMap:ce,sheen:ee,sheenColorMap:Me,sheenRoughnessMap:Ne,specularMap:De,specularColorMap:Se,specularIntensityMap:Xe,transmission:le,transmissionMap:V,thicknessMap:_e,gradientMap:Ae,opaque:v.transparent===!1&&v.blending===fr&&v.alphaToCoverage===!1,alphaMap:Le,alphaTest:xe,alphaHash:de,combine:v.combine,mapUv:Ee&&x(v.map.channel),aoMapUv:Qe&&x(v.aoMap.channel),lightMapUv:oe&&x(v.lightMap.channel),bumpMapUv:fe&&x(v.bumpMap.channel),normalMapUv:ge&&x(v.normalMap.channel),displacementMapUv:We&&x(v.displacementMap.channel),emissiveMapUv:ve&&x(v.emissiveMap.channel),metalnessMapUv:He&&x(v.metalnessMap.channel),roughnessMapUv:Re&&x(v.roughnessMap.channel),anisotropyMapUv:q&&x(v.anisotropyMap.channel),clearcoatMapUv:Ie&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ye&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(v.sheenRoughnessMap.channel),specularMapUv:De&&x(v.specularMap.channel),specularColorMapUv:Se&&x(v.specularColorMap.channel),specularIntensityMapUv:Xe&&x(v.specularIntensityMap.channel),transmissionMapUv:V&&x(v.transmissionMap.channel),thicknessMapUv:_e&&x(v.thicknessMap.channel),alphaMapUv:Le&&x(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ge||Ge),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Ee||Le),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ie,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Ee&&v.map.isVideoTexture===!0&&mt.getTransfer(v.map.colorSpace)===Rt,decodeVideoTextureEmissive:ve&&v.emissiveMap.isVideoTexture===!0&&mt.getTransfer(v.emissiveMap.colorSpace)===Rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ut,flipSided:v.side===_n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Fe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&v.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function p(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let S in v.defines)_.push(S),_.push(v.defines[S]);return v.isRawShaderMaterial===!1&&(M(_,v),y(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function M(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function y(v,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){let _=g[v.type],S;if(_){let E=ts[_];S=th.clone(E.uniforms)}else S=v.uniforms;return S}function A(v,_){let S;for(let E=0,I=h.length;E<I;E++){let P=h[E];if(P.cacheKey===_){S=P,++S.usedTimes;break}}return S===void 0&&(S=new R_(i,_,v,r),h.push(S)),S}function w(v){if(--v.usedTimes===0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function T(v){c.remove(v)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:C}}function P_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function L_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function pm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||L_),n.length>1&&n.sort(f||pm),s.length>1&&s.sort(f||pm)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function D_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new mm,i.set(n,[o])):s>=r.length?(o=new mm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function U_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new we};break;case"SpotLight":t={position:new O,direction:new O,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function N_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F_=0;function O_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function B_(i){let e=new U_,t=N_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Ze,o=new Ze;function a(l){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,y=0,b=0,A=0,w=0,T=0;l.sort(O_);for(let v=0,_=l.length;v<_;v++){let S=l[v],E=S.color,I=S.intensity,P=S.distance,U=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=E.r*I,u+=E.g*I,f+=E.b*I;else if(S.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(S.sh.coefficients[F],I);T++}else if(S.isDirectionalLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let X=S.shadow,B=t.get(S);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=S.shadow.matrix,M++}n.directional[d]=F,d++}else if(S.isSpotLight){let F=e.get(S);F.position.setFromMatrixPosition(S.matrixWorld),F.color.copy(E).multiplyScalar(I),F.distance=P,F.coneCos=Math.cos(S.angle),F.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),F.decay=S.decay,n.spot[x]=F;let X=S.shadow;if(S.map&&(n.spotLightMap[A]=S.map,A++,X.updateMatrices(S),S.castShadow&&w++),n.spotLightMatrix[x]=X.matrix,S.castShadow){let B=t.get(S);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=U,b++}x++}else if(S.isRectAreaLight){let F=e.get(S);F.color.copy(E).multiplyScalar(I),F.halfWidth.set(S.width*.5,0,0),F.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=F,m++}else if(S.isPointLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),F.distance=S.distance,F.decay=S.decay,S.castShadow){let X=S.shadow,B=t.get(S);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=S.shadow.matrix,y++}n.point[g]=F,g++}else if(S.isHemisphereLight){let F=e.get(S);F.skyColor.copy(S.color).multiplyScalar(I),F.groundColor.copy(S.groundColor).multiplyScalar(I),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==b||C.numSpotMaps!==A||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=b,C.numSpotMaps=A,C.numLightProbes=T,n.version=F_++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let y=l[p];if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function gm(i){let e=new B_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function z_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gm(i),e.set(s,[a])):r>=o.length?(a=new gm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V_=`uniform sampler2D shadow_pass;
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
}`;function H_(i,e,t){let n=new go,s=new Be,r=new Be,o=new vt,a=new Ql({depthPacking:Up}),c=new ec,l={},h=t.maxTextureSize,u={[Fi]:_n,[_n]:Fi,[Ut]:Ut},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:k_,fragmentShader:V_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let p=this.type;this.render=function(w,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),E=i.state;E.setBlending(As),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let I=p!==es&&this.type===es,P=p===es&&this.type!==es;for(let U=0,F=w.length;U<F;U++){let X=w[U],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();if(s.multiply(j),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,B.mapSize.y=r.y)),B.map===null||I===!0||P===!0){let z=this.type!==es?{minFilter:gn,magFilter:gn}:{};B.map!==null&&B.map.dispose(),B.map=new vn(s.x,s.y,z),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let se=B.getViewportCount();for(let z=0;z<se;z++){let ie=B.getViewport(z);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),E.viewport(o),B.updateMatrices(X,z),n=B.getFrustum(),b(T,C,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===es&&M(B,C),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,_,S)};function M(w,T){let C=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,C,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,C,d,x,null)}function y(w,T,C,v){let _=null,S=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)_=S;else if(_=C.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let E=_.uuid,I=T.uuid,P=l[E];P===void 0&&(P={},l[E]=P);let U=P[I];U===void 0&&(U=_.clone(),P[I]=U,T.addEventListener("dispose",A)),_=U}if(_.visible=T.visible,_.wireframe=T.wireframe,v===es?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let E=i.properties.get(_);E.light=C}return _}function b(w,T,C,v,_){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===es)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let I=e.update(w),P=w.material;if(Array.isArray(P)){let U=I.groups;for(let F=0,X=U.length;F<X;F++){let B=U[F],j=P[B.materialIndex];if(j&&j.visible){let se=y(w,j,v,_);w.onBeforeShadow(i,w,T,C,I,se,B),i.renderBufferDirect(C,null,I,se,w,B),w.onAfterShadow(i,w,T,C,I,se,B)}}}else if(P.visible){let U=y(w,P,v,_);w.onBeforeShadow(i,w,T,C,I,U,null),i.renderBufferDirect(C,null,I,U,w,null),w.onAfterShadow(i,w,T,C,I,U,null)}}let E=w.children;for(let I=0,P=E.length;I<P;I++)b(E[I],T,C,v,_)}function A(w){w.target.removeEventListener("dispose",A);for(let C in l){let v=l[C],_=w.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var G_={[cc]:hc,[uc]:pc,[fc]:mc,[dr]:dc,[hc]:cc,[pc]:uc,[mc]:fc,[dc]:dr};function W_(i,e){function t(){let V=!1,_e=new vt,Ae=null,Le=new vt(0,0,0,0);return{setMask:function(xe){Ae!==xe&&!V&&(i.colorMask(xe,xe,xe,xe),Ae=xe)},setLocked:function(xe){V=xe},setClear:function(xe,de,Fe,Ye,_t){_t===!0&&(xe*=Ye,de*=Ye,Fe*=Ye),_e.set(xe,de,Fe,Ye),Le.equals(_e)===!1&&(i.clearColor(xe,de,Fe,Ye),Le.copy(_e))},reset:function(){V=!1,Ae=null,Le.set(-1,0,0,0)}}}function n(){let V=!1,_e=!1,Ae=null,Le=null,xe=null;return{setReversed:function(de){if(_e!==de){let Fe=e.get("EXT_clip_control");de?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),_e=de;let Ye=xe;xe=null,this.setClear(Ye)}},getReversed:function(){return _e},setTest:function(de){de?G(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(de){Ae!==de&&!V&&(i.depthMask(de),Ae=de)},setFunc:function(de){if(_e&&(de=G_[de]),Le!==de){switch(de){case cc:i.depthFunc(i.NEVER);break;case hc:i.depthFunc(i.ALWAYS);break;case uc:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case fc:i.depthFunc(i.EQUAL);break;case dc:i.depthFunc(i.GEQUAL);break;case pc:i.depthFunc(i.GREATER);break;case mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=de}},setLocked:function(de){V=de},setClear:function(de){xe!==de&&(_e&&(de=1-de),i.clearDepth(de),xe=de)},reset:function(){V=!1,Ae=null,Le=null,xe=null,_e=!1}}}function s(){let V=!1,_e=null,Ae=null,Le=null,xe=null,de=null,Fe=null,Ye=null,_t=null;return{setTest:function(ot){V||(ot?G(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(ot){_e!==ot&&!V&&(i.stencilMask(ot),_e=ot)},setFunc:function(ot,at,te){(Ae!==ot||Le!==at||xe!==te)&&(i.stencilFunc(ot,at,te),Ae=ot,Le=at,xe=te)},setOp:function(ot,at,te){(de!==ot||Fe!==at||Ye!==te)&&(i.stencilOp(ot,at,te),de=ot,Fe=at,Ye=te)},setLocked:function(ot){V=ot},setClear:function(ot){_t!==ot&&(i.clearStencil(ot),_t=ot)},reset:function(){V=!1,_e=null,Ae=null,Le=null,xe=null,de=null,Fe=null,Ye=null,_t=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,b=null,A=null,w=null,T=new we(0,0,0),C=0,v=!1,_=null,S=null,E=null,I=null,P=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=X>=2);let j=null,se={},z=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),W=new vt().fromArray(z),re=new vt().fromArray(ie);function Q(V,_e,Ae,Le){let xe=new Uint8Array(4),de=i.createTexture();i.bindTexture(V,de),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Ae;Fe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(_e+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return de}let k={};k[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(dr),fe(!1),ge(bu),G(i.CULL_FACE),Qe(As);function G(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Z(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function ae(V,_e){return u[V]!==_e?(i.bindFramebuffer(V,_e),u[V]=_e,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function ue(V,_e){let Ae=d,Le=!1;if(V){Ae=f.get(_e),Ae===void 0&&(Ae=[],f.set(_e,Ae));let xe=V.textures;if(Ae.length!==xe.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Fe=xe.length;de<Fe;de++)Ae[de]=i.COLOR_ATTACHMENT0+de;Ae.length=xe.length,Le=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Ae)}function Ee(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let Ve={[qs]:i.FUNC_ADD,[op]:i.FUNC_SUBTRACT,[ap]:i.FUNC_REVERSE_SUBTRACT};Ve[lp]=i.MIN,Ve[cp]=i.MAX;let N={[hp]:i.ZERO,[up]:i.ONE,[fp]:i.SRC_COLOR,[Bl]:i.SRC_ALPHA,[vp]:i.SRC_ALPHA_SATURATE,[gp]:i.DST_COLOR,[pp]:i.DST_ALPHA,[dp]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[xp]:i.ONE_MINUS_DST_COLOR,[mp]:i.ONE_MINUS_DST_ALPHA,[_p]:i.CONSTANT_COLOR,[yp]:i.ONE_MINUS_CONSTANT_COLOR,[Mp]:i.CONSTANT_ALPHA,[bp]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(V,_e,Ae,Le,xe,de,Fe,Ye,_t,ot){if(V===As){x===!0&&(Z(i.BLEND),x=!1);return}if(x===!1&&(G(i.BLEND),x=!0),V!==rp){if(V!==m||ot!==v){if((p!==qs||b!==qs)&&(i.blendEquation(i.FUNC_ADD),p=qs,b=qs),ot)switch(V){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,y=null,A=null,w=null,T.set(0,0,0),C=0,m=V,v=ot}return}xe=xe||_e,de=de||Ae,Fe=Fe||Le,(_e!==p||xe!==b)&&(i.blendEquationSeparate(Ve[_e],Ve[xe]),p=_e,b=xe),(Ae!==M||Le!==y||de!==A||Fe!==w)&&(i.blendFuncSeparate(N[Ae],N[Le],N[de],N[Fe]),M=Ae,y=Le,A=de,w=Fe),(Ye.equals(T)===!1||_t!==C)&&(i.blendColor(Ye.r,Ye.g,Ye.b,_t),T.copy(Ye),C=_t),m=V,v=!1}function oe(V,_e){V.side===Ut?Z(i.CULL_FACE):G(i.CULL_FACE);let Ae=V.side===_n;_e&&(Ae=!Ae),fe(Ae),V.blending===fr&&V.transparent===!1?Qe(As):Qe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Le=V.stencilWrite;a.setTest(Le),Le&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ve(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(V){_!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),_=V)}function ge(V){V!==ip?(G(i.CULL_FACE),V!==S&&(V===bu?i.cullFace(i.BACK):V===sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),S=V}function We(V){V!==E&&(F&&i.lineWidth(V),E=V)}function ve(V,_e,Ae){V?(G(i.POLYGON_OFFSET_FILL),(I!==_e||P!==Ae)&&(i.polygonOffset(_e,Ae),I=_e,P=Ae)):Z(i.POLYGON_OFFSET_FILL)}function He(V){V?G(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function Re(V){V===void 0&&(V=i.TEXTURE0+U-1),j!==V&&(i.activeTexture(V),j=V)}function Ge(V,_e,Ae){Ae===void 0&&(j===null?Ae=i.TEXTURE0+U-1:Ae=j);let Le=se[Ae];Le===void 0&&(Le={type:void 0,texture:void 0},se[Ae]=Le),(Le.type!==V||Le.texture!==_e)&&(j!==Ae&&(i.activeTexture(Ae),j=Ae),i.bindTexture(V,_e||k[V]),Le.type=V,Le.texture=_e)}function D(){let V=se[j];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(V){W.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),W.copy(V))}function Ne(V){re.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),re.copy(V))}function De(V,_e){let Ae=l.get(_e);Ae===void 0&&(Ae=new WeakMap,l.set(_e,Ae));let Le=Ae.get(V);Le===void 0&&(Le=i.getUniformBlockIndex(_e,V.name),Ae.set(V,Le))}function Se(V,_e){let Le=l.get(_e).get(V);c.get(_e)!==Le&&(i.uniformBlockBinding(_e,Le,V.__bindingPointIndex),c.set(_e,Le))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,se={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,b=null,A=null,w=null,T=new we(0,0,0),C=0,v=!1,_=null,S=null,E=null,I=null,P=null,W.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:Z,bindFramebuffer:ae,drawBuffers:ue,useProgram:Ee,setBlending:Qe,setMaterial:oe,setFlipSided:fe,setCullFace:ge,setLineWidth:We,setPolygonOffset:ve,setScissorTest:He,activeTexture:Re,bindTexture:Ge,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:H,texImage2D:Y,texImage3D:ce,updateUBOMapping:De,uniformBlockBinding:Se,texStorage2D:ye,texStorage3D:Ce,texSubImage2D:ee,texSubImage3D:le,compressedTexSubImage2D:q,compressedTexSubImage3D:Ie,scissor:Me,viewport:Ne,reset:Xe}}function X_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return d?new OffscreenCanvas(D,R):oo("canvas")}function x(D,R,H){let ee=1,le=Ge(D);if((le.width>H||le.height>H)&&(ee=H/Math.max(le.width,le.height)),ee<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let q=Math.floor(ee*le.width),Ie=Math.floor(ee*le.height);u===void 0&&(u=g(q,Ie));let ye=R?g(q,Ie):u;return ye.width=q,ye.height=Ie,ye.getContext("2d").drawImage(D,0,0,q,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+q+"x"+Ie+")."),ye}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,R,H,ee,le=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let q=R;if(R===i.RED&&(H===i.FLOAT&&(q=i.R32F),H===i.HALF_FLOAT&&(q=i.R16F),H===i.UNSIGNED_BYTE&&(q=i.R8)),R===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.R8UI),H===i.UNSIGNED_SHORT&&(q=i.R16UI),H===i.UNSIGNED_INT&&(q=i.R32UI),H===i.BYTE&&(q=i.R8I),H===i.SHORT&&(q=i.R16I),H===i.INT&&(q=i.R32I)),R===i.RG&&(H===i.FLOAT&&(q=i.RG32F),H===i.HALF_FLOAT&&(q=i.RG16F),H===i.UNSIGNED_BYTE&&(q=i.RG8)),R===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RG8UI),H===i.UNSIGNED_SHORT&&(q=i.RG16UI),H===i.UNSIGNED_INT&&(q=i.RG32UI),H===i.BYTE&&(q=i.RG8I),H===i.SHORT&&(q=i.RG16I),H===i.INT&&(q=i.RG32I)),R===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(q=i.RGB16UI),H===i.UNSIGNED_INT&&(q=i.RGB32UI),H===i.BYTE&&(q=i.RGB8I),H===i.SHORT&&(q=i.RGB16I),H===i.INT&&(q=i.RGB32I)),R===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),H===i.UNSIGNED_INT&&(q=i.RGBA32UI),H===i.BYTE&&(q=i.RGBA8I),H===i.SHORT&&(q=i.RGBA16I),H===i.INT&&(q=i.RGBA32I)),R===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),R===i.RGBA){let Ie=le?ua:mt.getTransfer(ee);H===i.FLOAT&&(q=i.RGBA32F),H===i.HALF_FLOAT&&(q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(q=Ie===Rt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(D,R){let H;return D?R===null||R===Zs||R===wo?H=i.DEPTH24_STENCIL8:R===vi?H=i.DEPTH32F_STENCIL8:R===So&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Zs||R===wo?H=i.DEPTH_COMPONENT24:R===vi?H=i.DEPTH_COMPONENT32F:R===So&&(H=i.DEPTH_COMPONENT16),H}function A(D,R){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==gn&&D.minFilter!==On?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function w(D){let R=D.target;R.removeEventListener("dispose",w),C(R),R.isVideoTexture&&h.delete(R)}function T(D){let R=D.target;R.removeEventListener("dispose",T),_(R)}function C(D){let R=n.get(D);if(R.__webglInit===void 0)return;let H=D.source,ee=f.get(H);if(ee){let le=ee[R.__cacheKey];le.usedTimes--,le.usedTimes===0&&v(D),Object.keys(ee).length===0&&f.delete(H)}n.remove(D)}function v(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let H=D.source,ee=f.get(H);delete ee[R.__cacheKey],o.memory.textures--}function _(D){let R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(R.__webglFramebuffer[ee]))for(let le=0;le<R.__webglFramebuffer[ee].length;le++)i.deleteFramebuffer(R.__webglFramebuffer[ee][le]);else i.deleteFramebuffer(R.__webglFramebuffer[ee]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ee])}else{if(Array.isArray(R.__webglFramebuffer))for(let ee=0;ee<R.__webglFramebuffer.length;ee++)i.deleteFramebuffer(R.__webglFramebuffer[ee]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ee=0;ee<R.__webglColorRenderbuffer.length;ee++)R.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ee]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let H=D.textures;for(let ee=0,le=H.length;ee<le;ee++){let q=n.get(H[ee]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(H[ee])}n.remove(D)}let S=0;function E(){S=0}function I(){let D=S;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),S+=1,D}function P(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function U(D,R){let H=n.get(D);if(D.isVideoTexture&&He(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){let ee=D.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(H,D,R);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+R)}function F(D,R){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){k(H,D,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+R)}function X(D,R){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){k(H,D,R);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+R)}function B(D,R){let H=n.get(D);if(D.version>0&&H.__version!==D.version){G(H,D,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+R)}let j={[Ys]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[so]:i.MIRRORED_REPEAT},se={[gn]:i.NEAREST,[_c]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},z={[Fp]:i.NEVER,[Hp]:i.ALWAYS,[Op]:i.LESS,[Ou]:i.LEQUAL,[Bp]:i.EQUAL,[Vp]:i.GEQUAL,[zp]:i.GREATER,[kp]:i.NOTEQUAL};function ie(D,R){if(R.type===vi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===On||R.magFilter===bo||R.magFilter===Ar||R.magFilter===si||R.minFilter===On||R.minFilter===bo||R.minFilter===Ar||R.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,j[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,j[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,j[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,se[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,se[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,z[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===gn||R.minFilter!==Ar&&R.minFilter!==si||R.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function W(D,R){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",w));let ee=R.source,le=f.get(ee);le===void 0&&(le={},f.set(ee,le));let q=P(R);if(q!==D.__cacheKey){le[q]===void 0&&(le[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),le[q].usedTimes++;let Ie=le[D.__cacheKey];Ie!==void 0&&(le[D.__cacheKey].usedTimes--,Ie.usedTimes===0&&v(R)),D.__cacheKey=q,D.__webglTexture=le[q].texture}return H}function re(D,R,H){return Math.floor(Math.floor(D/H)/R)}function Q(D,R,H,ee){let q=D.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,H,ee,R.data);else{q.sort((ce,Me)=>ce.start-Me.start);let Ie=0;for(let ce=1;ce<q.length;ce++){let Me=q[Ie],Ne=q[ce],De=Me.start+Me.count,Se=re(Ne.start,R.width,4),Xe=re(Me.start,R.width,4);Ne.start<=De+1&&Se===Xe&&re(Ne.start+Ne.count-1,R.width,4)===Se?Me.count=Math.max(Me.count,Ne.start+Ne.count-Me.start):(++Ie,q[Ie]=Ne)}q.length=Ie+1;let ye=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Y=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let ce=0,Me=q.length;ce<Me;ce++){let Ne=q[ce],De=Math.floor(Ne.start/4),Se=Math.ceil(Ne.count/4),Xe=De%R.width,V=Math.floor(De/R.width),_e=Se,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Xe,V,_e,Ae,H,ee,R.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y)}}function k(D,R,H){let ee=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ee=i.TEXTURE_3D);let le=W(D,R),q=R.source;t.bindTexture(ee,D.__webglTexture,i.TEXTURE0+H);let Ie=n.get(q);if(q.version!==Ie.__version||le===!0){t.activeTexture(i.TEXTURE0+H);let ye=mt.getPrimaries(mt.workingColorSpace),Ce=R.colorSpace===Cs?null:mt.getPrimaries(R.colorSpace),Y=R.colorSpace===Cs||ye===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ce=x(R.image,!1,s.maxTextureSize);ce=Re(R,ce);let Me=r.convert(R.format,R.colorSpace),Ne=r.convert(R.type),De=y(R.internalFormat,Me,Ne,R.colorSpace,R.isVideoTexture);ie(ee,R);let Se,Xe=R.mipmaps,V=R.isVideoTexture!==!0,_e=Ie.__version===void 0||le===!0,Ae=q.dataReady,Le=A(R,ce);if(R.isDepthTexture)De=b(R.format===To,R.type),_e&&(V?t.texStorage2D(i.TEXTURE_2D,1,De,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,De,ce.width,ce.height,0,Me,Ne,null));else if(R.isDataTexture)if(Xe.length>0){V&&_e&&t.texStorage2D(i.TEXTURE_2D,Le,De,Xe[0].width,Xe[0].height);for(let xe=0,de=Xe.length;xe<de;xe++)Se=Xe[xe],V?Ae&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,Me,Ne,Se.data):t.texImage2D(i.TEXTURE_2D,xe,De,Se.width,Se.height,0,Me,Ne,Se.data);R.generateMipmaps=!1}else V?(_e&&t.texStorage2D(i.TEXTURE_2D,Le,De,ce.width,ce.height),Ae&&Q(R,ce,Me,Ne)):t.texImage2D(i.TEXTURE_2D,0,De,ce.width,ce.height,0,Me,Ne,ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,De,Xe[0].width,Xe[0].height,ce.depth);for(let xe=0,de=Xe.length;xe<de;xe++)if(Se=Xe[xe],R.format!==ri)if(Me!==null)if(V){if(Ae)if(R.layerUpdates.size>0){let Fe=qu(Se.width,Se.height,R.format,R.type);for(let Ye of R.layerUpdates){let _t=Se.data.subarray(Ye*Fe/Se.data.BYTES_PER_ELEMENT,(Ye+1)*Fe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ye,Se.width,Se.height,1,Me,_t)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Se.width,Se.height,ce.depth,Me,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,De,Se.width,Se.height,ce.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Se.width,Se.height,ce.depth,Me,Ne,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,De,Se.width,Se.height,ce.depth,0,Me,Ne,Se.data)}else{V&&_e&&t.texStorage2D(i.TEXTURE_2D,Le,De,Xe[0].width,Xe[0].height);for(let xe=0,de=Xe.length;xe<de;xe++)Se=Xe[xe],R.format!==ri?Me!==null?V?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,De,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ae&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,Me,Ne,Se.data):t.texImage2D(i.TEXTURE_2D,xe,De,Se.width,Se.height,0,Me,Ne,Se.data)}else if(R.isDataArrayTexture)if(V){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,De,ce.width,ce.height,ce.depth),Ae)if(R.layerUpdates.size>0){let xe=qu(ce.width,ce.height,R.format,R.type);for(let de of R.layerUpdates){let Fe=ce.data.subarray(de*xe/ce.data.BYTES_PER_ELEMENT,(de+1)*xe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ce.width,ce.height,1,Me,Ne,Fe)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Me,Ne,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,ce.width,ce.height,ce.depth,0,Me,Ne,ce.data);else if(R.isData3DTexture)V?(_e&&t.texStorage3D(i.TEXTURE_3D,Le,De,ce.width,ce.height,ce.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Me,Ne,ce.data)):t.texImage3D(i.TEXTURE_3D,0,De,ce.width,ce.height,ce.depth,0,Me,Ne,ce.data);else if(R.isFramebufferTexture){if(_e)if(V)t.texStorage2D(i.TEXTURE_2D,Le,De,ce.width,ce.height);else{let xe=ce.width,de=ce.height;for(let Fe=0;Fe<Le;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,De,xe,de,0,Me,Ne,null),xe>>=1,de>>=1}}else if(Xe.length>0){if(V&&_e){let xe=Ge(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Le,De,xe.width,xe.height)}for(let xe=0,de=Xe.length;xe<de;xe++)Se=Xe[xe],V?Ae&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Me,Ne,Se):t.texImage2D(i.TEXTURE_2D,xe,De,Me,Ne,Se);R.generateMipmaps=!1}else if(V){if(_e){let xe=Ge(ce);t.texStorage2D(i.TEXTURE_2D,Le,De,xe.width,xe.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Ne,ce)}else t.texImage2D(i.TEXTURE_2D,0,De,Me,Ne,ce);m(R)&&p(ee),Ie.__version=q.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function G(D,R,H){if(R.image.length!==6)return;let ee=W(D,R),le=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+H);let q=n.get(le);if(le.version!==q.__version||ee===!0){t.activeTexture(i.TEXTURE0+H);let Ie=mt.getPrimaries(mt.workingColorSpace),ye=R.colorSpace===Cs?null:mt.getPrimaries(R.colorSpace),Ce=R.colorSpace===Cs||Ie===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Y=R.isCompressedTexture||R.image[0].isCompressedTexture,ce=R.image[0]&&R.image[0].isDataTexture,Me=[];for(let de=0;de<6;de++)!Y&&!ce?Me[de]=x(R.image[de],!0,s.maxCubemapSize):Me[de]=ce?R.image[de].image:R.image[de],Me[de]=Re(R,Me[de]);let Ne=Me[0],De=r.convert(R.format,R.colorSpace),Se=r.convert(R.type),Xe=y(R.internalFormat,De,Se,R.colorSpace),V=R.isVideoTexture!==!0,_e=q.__version===void 0||ee===!0,Ae=le.dataReady,Le=A(R,Ne);ie(i.TEXTURE_CUBE_MAP,R);let xe;if(Y){V&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Xe,Ne.width,Ne.height);for(let de=0;de<6;de++){xe=Me[de].mipmaps;for(let Fe=0;Fe<xe.length;Fe++){let Ye=xe[Fe];R.format!==ri?De!==null?V?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,0,0,Ye.width,Ye.height,De,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,Xe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,0,0,Ye.width,Ye.height,De,Se,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe,Xe,Ye.width,Ye.height,0,De,Se,Ye.data)}}}else{if(xe=R.mipmaps,V&&_e){xe.length>0&&Le++;let de=Ge(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Xe,de.width,de.height)}for(let de=0;de<6;de++)if(ce){V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Me[de].width,Me[de].height,De,Se,Me[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Xe,Me[de].width,Me[de].height,0,De,Se,Me[de].data);for(let Fe=0;Fe<xe.length;Fe++){let _t=xe[Fe].image[de].image;V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,0,0,_t.width,_t.height,De,Se,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,Xe,_t.width,_t.height,0,De,Se,_t.data)}}else{V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,De,Se,Me[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Xe,De,Se,Me[de]);for(let Fe=0;Fe<xe.length;Fe++){let Ye=xe[Fe];V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,0,0,De,Se,Ye.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe+1,Xe,De,Se,Ye.image[de])}}}m(R)&&p(i.TEXTURE_CUBE_MAP),q.__version=le.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Z(D,R,H,ee,le,q){let Ie=r.convert(H.format,H.colorSpace),ye=r.convert(H.type),Ce=y(H.internalFormat,Ie,ye,H.colorSpace),Y=n.get(R),ce=n.get(H);if(ce.__renderTarget=R,!Y.__hasExternalTextures){let Me=Math.max(1,R.width>>q),Ne=Math.max(1,R.height>>q);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,q,Ce,Me,Ne,R.depth,0,Ie,ye,null):t.texImage2D(le,q,Ce,Me,Ne,0,Ie,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ve(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,le,ce.__webglTexture,0,We(R)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,le,ce.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(D,R,H){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let ee=R.depthTexture,le=ee&&ee.isDepthTexture?ee.type:null,q=b(R.stencilBuffer,le),Ie=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=We(R);ve(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,q,R.width,R.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,q,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,D)}else{let ee=R.textures;for(let le=0;le<ee.length;le++){let q=ee[le],Ie=r.convert(q.format,q.colorSpace),ye=r.convert(q.type),Ce=y(q.internalFormat,Ie,ye,q.colorSpace),Y=We(R);H&&ve(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,Ce,R.width,R.height):ve(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y,Ce,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(R.depthTexture);ee.__renderTarget=R,(!ee.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let le=ee.__webglTexture,q=We(R);if(R.depthTexture.format===ro)ve(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(R.depthTexture.format===To)ve(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ee(D){let R=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let ee=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ee){let le=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ee.removeEventListener("dispose",le)};ee.addEventListener("dispose",le),R.__depthDisposeCallback=le}R.__boundDepthTexture=ee}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let ee=D.texture.mipmaps;ee&&ee.length>0?ue(R.__webglFramebuffer[0],D):ue(R.__webglFramebuffer,D)}else if(H){R.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ee]),R.__webglDepthbuffer[ee]===void 0)R.__webglDepthbuffer[ee]=i.createRenderbuffer(),ae(R.__webglDepthbuffer[ee],D,!1);else{let le=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=R.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,q)}}else{let ee=D.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ae(R.__webglDepthbuffer,D,!1);else{let le=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(D,R,H){let ee=n.get(D);R!==void 0&&Z(ee.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ee(D)}function N(D){let R=D.texture,H=n.get(D),ee=n.get(R);D.addEventListener("dispose",T);let le=D.textures,q=D.isWebGLCubeRenderTarget===!0,Ie=le.length>1;if(Ie||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=R.version,o.memory.textures++),q){H.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer[ye]=[];for(let Ce=0;Ce<R.mipmaps.length;Ce++)H.__webglFramebuffer[ye][Ce]=i.createFramebuffer()}else H.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer=[];for(let ye=0;ye<R.mipmaps.length;ye++)H.__webglFramebuffer[ye]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ye=0,Ce=le.length;ye<Ce;ye++){let Y=n.get(le[ye]);Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ve(D)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ye=0;ye<le.length;ye++){let Ce=le[ye];H.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ye]);let Y=r.convert(Ce.format,Ce.colorSpace),ce=r.convert(Ce.type),Me=y(Ce.internalFormat,Y,ce,Ce.colorSpace,D.isXRRenderTarget===!0),Ne=We(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Me,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,H.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(H.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),ie(i.TEXTURE_CUBE_MAP,R);for(let ye=0;ye<6;ye++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)Z(H.__webglFramebuffer[ye][Ce],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ce);else Z(H.__webglFramebuffer[ye],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(R)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ye=0,Ce=le.length;ye<Ce;ye++){let Y=le[ye],ce=n.get(Y),Me=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Me=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,ce.__webglTexture),ie(Me,Y),Z(H.__webglFramebuffer,D,Y,i.COLOR_ATTACHMENT0+ye,Me,0),m(Y)&&p(Me)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ye=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ee.__webglTexture),ie(ye,R),R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)Z(H.__webglFramebuffer[Ce],D,R,i.COLOR_ATTACHMENT0,ye,Ce);else Z(H.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,ye,0);m(R)&&p(ye),t.unbindTexture()}D.depthBuffer&&Ee(D)}function Qe(D){let R=D.textures;for(let H=0,ee=R.length;H<ee;H++){let le=R[H];if(m(le)){let q=M(D),Ie=n.get(le).__webglTexture;t.bindTexture(q,Ie),p(q),t.unbindTexture()}}}let oe=[],fe=[];function ge(D){if(D.samples>0){if(ve(D)===!1){let R=D.textures,H=D.width,ee=D.height,le=i.COLOR_BUFFER_BIT,q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(D),ye=R.length>1;if(ye)for(let Y=0;Y<R.length;Y++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Ce=D.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Y=0;Y<R.length;Y++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Y]);let ce=n.get(R[Y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,H,ee,0,0,H,ee,le,i.NEAREST),c===!0&&(oe.length=0,fe.length=0,oe.push(i.COLOR_ATTACHMENT0+Y),D.depthBuffer&&D.resolveDepthBuffer===!1&&(oe.push(q),fe.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Y=0;Y<R.length;Y++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Y]);let ce=n.get(R[Y]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function We(D){return Math.min(s.maxSamples,D.samples)}function ve(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function He(D){let R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Re(D,R){let H=D.colorSpace,ee=D.format,le=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==xn&&H!==Cs&&(mt.getTransfer(H)===Rt?(ee!==ri||le!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),R}function Ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=E,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=Ve,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=ve}function q_(i,e){function t(n,s=Cs){let r,o=mt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===Cu)return i.SHORT;if(n===So)return i.UNSIGNED_SHORT;if(n===yc)return i.INT;if(n===Zs)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===Lu)return i.ALPHA;if(n===Du)return i.RGB;if(n===ri)return i.RGBA;if(n===ro)return i.DEPTH_COMPONENT;if(n===To)return i.DEPTH_STENCIL;if(n===Sc)return i.RED;if(n===wc)return i.RED_INTEGER;if(n===Uu)return i.RG;if(n===Tc)return i.RG_INTEGER;if(n===Ac)return i.RGBA_INTEGER;if(n===Va||n===Ha||n===Ga||n===Wa)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Rc||n===Cc||n===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Lc||n===Dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pc||n===Lc)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uc||n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===Zc||n===Kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Jc||n===Qc||n===eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`,of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:Y_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends xs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new of,p={},M=t.getContextAttributes(),y=null,b=null,A=[],w=[],T=new Be,C=null,v=new Bt;v.viewport=new vt;let _=new Bt;_.viewport=new vt;let S=[v,_],E=new ac,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let G=A[k];return G===void 0&&(G=new uo,A[k]=G),G.getTargetRaySpace()},this.getControllerGrip=function(k){let G=A[k];return G===void 0&&(G=new uo,A[k]=G),G.getGripSpace()},this.getHand=function(k){let G=A[k];return G===void 0&&(G=new uo,A[k]=G),G.getHandSpace()};function U(k){let G=w.indexOf(k.inputSource);if(G===-1)return;let Z=A[G];Z!==void 0&&(Z.update(k.inputSource,k.frame,l||o),Z.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let k=0;k<A.length;k++){let G=w[k];G!==null&&(w[k]=null,A[k].disconnect(G))}I=null,P=null,m.reset();for(let k in p)delete p[k];e.setRenderTarget(y),d=null,f=null,u=null,s=null,b=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ae=null,ue=null;M.depth&&(ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=M.stencil?To:ro,ae=M.stencil?wo:Zs);let Ee={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new vn(f.textureWidth,f.textureHeight,{format:ri,type:yn,depthTexture:new Ta(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new vn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(k){for(let G=0;G<k.removed.length;G++){let Z=k.removed[G],ae=w.indexOf(Z);ae>=0&&(w[ae]=null,A[ae].disconnect(Z))}for(let G=0;G<k.added.length;G++){let Z=k.added[G],ae=w.indexOf(Z);if(ae===-1){for(let Ee=0;Ee<A.length;Ee++)if(Ee>=w.length){w.push(Z),ae=Ee;break}else if(w[Ee]===null){w[Ee]=Z,ae=Ee;break}if(ae===-1)break}let ue=A[ae];ue&&ue.connect(Z)}}let B=new O,j=new O;function se(k,G,Z){B.setFromMatrixPosition(G.matrixWorld),j.setFromMatrixPosition(Z.matrixWorld);let ae=B.distanceTo(j),ue=G.projectionMatrix.elements,Ee=Z.projectionMatrix.elements,Ve=ue[14]/(ue[10]-1),N=ue[14]/(ue[10]+1),Qe=(ue[9]+1)/ue[5],oe=(ue[9]-1)/ue[5],fe=(ue[8]-1)/ue[0],ge=(Ee[8]+1)/Ee[0],We=Ve*fe,ve=Ve*ge,He=ae/(-fe+ge),Re=He*-fe;if(G.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Re),k.translateZ(He),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ue[10]===-1)k.projectionMatrix.copy(G.projectionMatrix),k.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Ge=Ve+He,D=N+He,R=We-Re,H=ve+(ae-Re),ee=Qe*N/D*Ge,le=oe*N/D*Ge;k.projectionMatrix.makePerspective(R,H,ee,le,Ge,D),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function z(k,G){G===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(G.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let G=k.near,Z=k.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),E.near=_.near=v.near=G,E.far=_.far=v.far=Z,(I!==E.near||P!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,P=E.far),E.layers.mask=k.layers.mask|6,v.layers.mask=E.layers.mask&3,_.layers.mask=E.layers.mask&5;let ae=k.parent,ue=E.cameras;z(E,ae);for(let Ee=0;Ee<ue.length;Ee++)z(ue[Ee],ae);ue.length===2?se(E,v,_):E.projectionMatrix.copy(v.projectionMatrix),ie(k,E,ae)};function ie(k,G,Z){Z===null?k.matrix.copy(G.matrixWorld):(k.matrix.copy(Z.matrixWorld),k.matrix.invert(),k.matrix.multiply(G.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(G.projectionMatrix),k.projectionMatrixInverse.copy(G.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=gr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(k){return p[k]};let W=null;function re(k,G){if(h=G.getViewerPose(l||o),g=G,h!==null){let Z=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ae=!1;Z.length!==E.cameras.length&&(E.cameras.length=0,ae=!0);for(let N=0;N<Z.length;N++){let Qe=Z[N],oe=null;if(d!==null)oe=d.getViewport(Qe);else{let ge=u.getViewSubImage(f,Qe);oe=ge.viewport,N===0&&(e.setRenderTargetTextures(b,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(b))}let fe=S[N];fe===void 0&&(fe=new Bt,fe.layers.enable(N),fe.viewport=new vt,S[N]=fe),fe.matrix.fromArray(Qe.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Qe.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(oe.x,oe.y,oe.width,oe.height),N===0&&(E.matrix.copy(fe.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ae===!0&&E.cameras.push(fe)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let N=u.getDepthInformation(Z[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<Z.length;N++){let Qe=Z[N].camera;if(Qe){let oe=p[Qe];oe||(oe=new Aa,p[Qe]=oe);let fe=u.getCameraImage(Qe);oe.sourceTexture=fe}}}}for(let Z=0;Z<A.length;Z++){let ae=w[Z],ue=A[Z];ae!==null&&ue!==void 0&&ue.update(ae,G,l||o)}W&&W(k,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let Q=new xm;Q.setAnimationLoop(re),this.setAnimationLoop=function(k){W=k},this.dispose=function(){}}},Cr=new Oi,Z_=new Ze;function K_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),y=M.envMap,b=M.envMapRotation;y&&(m.envMap.value=y,Cr.copy(b),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),m.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(Cr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let b=y.program;n.uniformBlockBinding(M,b)}function l(M,y){let b=s[M.id];b===void 0&&(g(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(M,A);let w=e.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function h(M){let y=u();M.__bindingPointIndex=y;let b=i.createBuffer(),A=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=s[M.id],b=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,T=b.length;w<T;w++){let C=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,_=C.length;v<_;v++){let S=C[v];if(d(S,w,v,A)===!0){let E=S.__offset,I=Array.isArray(S.value)?S.value:[S.value],P=0;for(let U=0;U<I.length;U++){let F=I[U],X=x(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,E+P,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,P),P+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,b,A){let w=M.value,T=y+"_"+b;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{let C=A[T];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[T]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(M){let y=M.uniforms,b=0,A=16;for(let T=0,C=y.length;T<C;T++){let v=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,S=v.length;_<S;_++){let E=v[_],I=Array.isArray(E.value)?E.value:[E.value];for(let P=0,U=I.length;P<U;P++){let F=I[P],X=x(F),B=b%A,j=B%X.boundary,se=B+j;b+=j,se!==0&&A-se<X.storage&&(b+=A-se),E.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=b,b+=X.storage}}}let w=b%A;return w>0&&(b+=A-w),M.__size=b,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var rh=class{constructor(e={}){let{canvas:t=Gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1;this._outputColorSpace=en;let w=0,T=0,C=null,v=-1,_=null,S=new vt,E=new vt,I=null,P=new we(0),U=0,F=t.width,X=t.height,B=1,j=null,se=null,z=new vt(0,0,F,X),ie=new vt(0,0,F,X),W=!1,re=new go,Q=!1,k=!1,G=new Ze,Z=new O,ae=new vt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Ve(){return C===null?B:1}let N=n;function Qe(L,$){return t.getContext(L,$)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",xe,!1),N===null){let $="webgl2";if(N=Qe($,L),N===null)throw Qe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let oe,fe,ge,We,ve,He,Re,Ge,D,R,H,ee,le,q,Ie,ye,Ce,Y,ce,Me,Ne,De,Se,Xe;function V(){oe=new mv(N),oe.init(),De=new q_(N,oe),fe=new lv(N,oe,e,De),ge=new W_(N,oe),fe.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),We=new vv(N),ve=new P_,He=new X_(N,oe,ge,ve,fe,De,We),Re=new hv(b),Ge=new pv(b),D=new w0(N),Se=new ov(N,D),R=new gv(N,D,We,Se),H=new yv(N,R,D,We),ce=new _v(N,fe,He),ye=new cv(ve),ee=new I_(b,Re,Ge,oe,fe,Se,ye),le=new K_(b,ve),q=new D_,Ie=new z_(oe),Y=new rv(b,Re,Ge,ge,H,d,c),Ce=new H_(b,H,fe),Xe=new j_(N,We,fe,ge),Me=new av(N,oe,We),Ne=new xv(N,oe,We),We.programs=ee.programs,b.capabilities=fe,b.extensions=oe,b.properties=ve,b.renderLists=q,b.shadowMap=Ce,b.state=ge,b.info=We}V();let _e=new af(b,N);this.xr=_e,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let L=oe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=oe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(L){L!==void 0&&(B=L,this.setSize(F,X,!1))},this.getSize=function(L){return L.set(F,X)},this.setSize=function(L,$,J=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=L,X=$,t.width=Math.floor(L*B),t.height=Math.floor($*B),J===!0&&(t.style.width=L+"px",t.style.height=$+"px"),this.setViewport(0,0,L,$)},this.getDrawingBufferSize=function(L){return L.set(F*B,X*B).floor()},this.setDrawingBufferSize=function(L,$,J){F=L,X=$,B=J,t.width=Math.floor(L*J),t.height=Math.floor($*J),this.setViewport(0,0,L,$)},this.getCurrentViewport=function(L){return L.copy(S)},this.getViewport=function(L){return L.copy(z)},this.setViewport=function(L,$,J,ne){L.isVector4?z.set(L.x,L.y,L.z,L.w):z.set(L,$,J,ne),ge.viewport(S.copy(z).multiplyScalar(B).round())},this.getScissor=function(L){return L.copy(ie)},this.setScissor=function(L,$,J,ne){L.isVector4?ie.set(L.x,L.y,L.z,L.w):ie.set(L,$,J,ne),ge.scissor(E.copy(ie).multiplyScalar(B).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(L){ge.setScissorTest(W=L)},this.setOpaqueSort=function(L){j=L},this.setTransparentSort=function(L){se=L},this.getClearColor=function(L){return L.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(L=!0,$=!0,J=!0){let ne=0;if(L){let K=!1;if(C!==null){let Te=C.texture.format;K=Te===Ac||Te===Tc||Te===wc}if(K){let Te=C.texture.type,Ue=Te===yn||Te===Zs||Te===So||Te===wo||Te===Mc||Te===bc,ze=Y.getClearColor(),Oe=Y.getClearAlpha(),et=ze.r,it=ze.g,qe=ze.b;Ue?(g[0]=et,g[1]=it,g[2]=qe,g[3]=Oe,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=et,x[1]=it,x[2]=qe,x[3]=Oe,N.clearBufferiv(N.COLOR,0,x))}else ne|=N.COLOR_BUFFER_BIT}$&&(ne|=N.DEPTH_BUFFER_BIT),J&&(ne|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Y.dispose(),q.dispose(),Ie.dispose(),ve.dispose(),Re.dispose(),Ge.dispose(),H.dispose(),Se.dispose(),Xe.dispose(),ee.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",te),_e.removeEventListener("sessionend",Ri),Zt.stop()};function Ae(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let L=We.autoReset,$=Ce.enabled,J=Ce.autoUpdate,ne=Ce.needsUpdate,K=Ce.type;V(),We.autoReset=L,Ce.enabled=$,Ce.autoUpdate=J,Ce.needsUpdate=ne,Ce.type=K}function xe(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function de(L){let $=L.target;$.removeEventListener("dispose",de),Fe($)}function Fe(L){Ye(L),ve.remove(L)}function Ye(L){let $=ve.get(L).programs;$!==void 0&&($.forEach(function(J){ee.releaseProgram(J)}),L.isShaderMaterial&&ee.releaseShaderCache(L))}this.renderBufferDirect=function(L,$,J,ne,K,Te){$===null&&($=ue);let Ue=K.isMesh&&K.matrixWorld.determinant()<0,ze=Tn(L,$,J,ne,K);ge.setMaterial(ne,Ue);let Oe=J.index,et=1;if(ne.wireframe===!0){if(Oe=R.getWireframeAttribute(J),Oe===void 0)return;et=2}let it=J.drawRange,qe=J.attributes.position,pt=it.start*et,Pt=(it.start+it.count)*et;Te!==null&&(pt=Math.max(pt,Te.start*et),Pt=Math.min(Pt,(Te.start+Te.count)*et)),Oe!==null?(pt=Math.max(pt,0),Pt=Math.min(Pt,Oe.count)):qe!=null&&(pt=Math.max(pt,0),Pt=Math.min(Pt,qe.count));let nn=Pt-pt;if(nn<0||nn===1/0)return;Se.setup(K,ne,ze,J,Oe);let Ht,Nt=Me;if(Oe!==null&&(Ht=D.get(Oe),Nt=Ne,Nt.setIndex(Ht)),K.isMesh)ne.wireframe===!0?(ge.setLineWidth(ne.wireframeLinewidth*Ve()),Nt.setMode(N.LINES)):Nt.setMode(N.TRIANGLES);else if(K.isLine){let $e=ne.linewidth;$e===void 0&&($e=1),ge.setLineWidth($e*Ve()),K.isLineSegments?Nt.setMode(N.LINES):K.isLineLoop?Nt.setMode(N.LINE_LOOP):Nt.setMode(N.LINE_STRIP)}else K.isPoints?Nt.setMode(N.POINTS):K.isSprite&&Nt.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ao("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Nt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let $e=K._multiDrawStarts,Jt=K._multiDrawCounts,Mt=K._multiDrawCount,Jn=Oe?D.get(Oe).bytesPerElement:1,Hr=ve.get(ne).currentProgram.getUniforms();for(let Qn=0;Qn<Mt;Qn++)Hr.setValue(N,"_gl_DrawID",Qn),Nt.render($e[Qn]/Jn,Jt[Qn])}else if(K.isInstancedMesh)Nt.renderInstances(pt,nn,K.count);else if(J.isInstancedBufferGeometry){let $e=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Jt=Math.min(J.instanceCount,$e);Nt.renderInstances(pt,nn,Jt)}else Nt.render(pt,nn)};function _t(L,$,J){L.transparent===!0&&L.side===Ut&&L.forceSinglePass===!1?(L.side=_n,L.needsUpdate=!0,Un(L,$,J),L.side=Fi,L.needsUpdate=!0,Un(L,$,J),L.side=Ut):Un(L,$,J)}this.compile=function(L,$,J=null){J===null&&(J=L),p=Ie.get(J),p.init($),y.push(p),J.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),L!==J&&L.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ne=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Te=K.material;if(Te)if(Array.isArray(Te))for(let Ue=0;Ue<Te.length;Ue++){let ze=Te[Ue];_t(ze,J,K),ne.add(ze)}else _t(Te,J,K),ne.add(Te)}),p=y.pop(),ne},this.compileAsync=function(L,$,J=null){let ne=this.compile(L,$,J);return new Promise(K=>{function Te(){if(ne.forEach(function(Ue){ve.get(Ue).currentProgram.isReady()&&ne.delete(Ue)}),ne.size===0){K(L);return}setTimeout(Te,10)}oe.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let ot=null;function at(L){ot&&ot(L)}function te(){Zt.stop()}function Ri(){Zt.start()}let Zt=new xm;Zt.setAnimationLoop(at),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(L){ot=L,_e.setAnimationLoop(L),L===null?Zt.stop():Zt.start()},_e.addEventListener("sessionstart",te),_e.addEventListener("sessionend",Ri),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera($),$=_e.getCamera()),L.isScene===!0&&L.onBeforeRender(b,L,$,C),p=Ie.get(L,y.length),p.init($),y.push(p),G.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),re.setFromProjectionMatrix(G,Ui,$.reversedDepth),k=this.localClippingEnabled,Q=ye.init(this.clippingPlanes,k),m=q.get(L,M.length),m.init(),M.push(m),_e.enabled===!0&&_e.isPresenting===!0){let Te=b.xr.getDepthSensingMesh();Te!==null&&It(Te,$,-1/0,b.sortObjects)}It(L,$,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(j,se),Ee=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Ee&&Y.addToRenderList(m,L),this.info.render.frame++,Q===!0&&ye.beginShadows();let J=p.state.shadowsArray;Ce.render(J,L,$),Q===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,K=m.transmissive;if(p.setupLights(),$.isArrayCamera){let Te=$.cameras;if(K.length>0)for(let Ue=0,ze=Te.length;Ue<ze;Ue++){let Oe=Te[Ue];an(ne,K,L,Oe)}Ee&&Y.render(L);for(let Ue=0,ze=Te.length;Ue<ze;Ue++){let Oe=Te[Ue];Vt(m,L,Oe,Oe.viewport)}}else K.length>0&&an(ne,K,L,$),Ee&&Y.render(L),Vt(m,L,$);C!==null&&T===0&&(He.updateMultisampleRenderTarget(C),He.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(b,L,$),Se.resetDefaultState(),v=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],Q===!0&&ye.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function It(L,$,J,ne){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)J=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||re.intersectsSprite(L)){ne&&ae.setFromMatrixPosition(L.matrixWorld).applyMatrix4(G);let Ue=H.update(L),ze=L.material;ze.visible&&m.push(L,Ue,ze,J,ae.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||re.intersectsObject(L))){let Ue=H.update(L),ze=L.material;if(ne&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ae.copy(L.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ae.copy(Ue.boundingSphere.center)),ae.applyMatrix4(L.matrixWorld).applyMatrix4(G)),Array.isArray(ze)){let Oe=Ue.groups;for(let et=0,it=Oe.length;et<it;et++){let qe=Oe[et],pt=ze[qe.materialIndex];pt&&pt.visible&&m.push(L,Ue,pt,J,ae.z,qe)}}else ze.visible&&m.push(L,Ue,ze,J,ae.z,null)}}let Te=L.children;for(let Ue=0,ze=Te.length;Ue<ze;Ue++)It(Te[Ue],$,J,ne)}function Vt(L,$,J,ne){let K=L.opaque,Te=L.transmissive,Ue=L.transparent;p.setupLightsView(J),Q===!0&&ye.setGlobalState(b.clippingPlanes,J),ne&&ge.viewport(S.copy(ne)),K.length>0&&Sn(K,$,J),Te.length>0&&Sn(Te,$,J),Ue.length>0&&Sn(Ue,$,J),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function an(L,$,J,ne){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new vn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Zn:yn,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Te=p.state.transmissionRenderTarget[ne.id],Ue=ne.viewport||S;Te.setSize(Ue.z*b.transmissionResolutionScale,Ue.w*b.transmissionResolutionScale);let ze=b.getRenderTarget(),Oe=b.getActiveCubeFace(),et=b.getActiveMipmapLevel();b.setRenderTarget(Te),b.getClearColor(P),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),Ee&&Y.render(J);let it=b.toneMapping;b.toneMapping=Rs;let qe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),Q===!0&&ye.setGlobalState(b.clippingPlanes,ne),Sn(L,J,ne),He.updateMultisampleRenderTarget(Te),He.updateRenderTargetMipmap(Te),oe.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Pt=0,nn=$.length;Pt<nn;Pt++){let Ht=$[Pt],Nt=Ht.object,$e=Ht.geometry,Jt=Ht.material,Mt=Ht.group;if(Jt.side===Ut&&Nt.layers.test(ne.layers)){let Jn=Jt.side;Jt.side=_n,Jt.needsUpdate=!0,Ci(Nt,J,ne,$e,Jt,Mt),Jt.side=Jn,Jt.needsUpdate=!0,pt=!0}}pt===!0&&(He.updateMultisampleRenderTarget(Te),He.updateRenderTargetMipmap(Te))}b.setRenderTarget(ze,Oe,et),b.setClearColor(P,U),qe!==void 0&&(ne.viewport=qe),b.toneMapping=it}function Sn(L,$,J){let ne=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Te=L.length;K<Te;K++){let Ue=L[K],ze=Ue.object,Oe=Ue.geometry,et=Ue.group,it=Ue.material;it.allowOverride===!0&&ne!==null&&(it=ne),ze.layers.test(J.layers)&&Ci(ze,$,J,Oe,it,et)}}function Ci(L,$,J,ne,K,Te){L.onBeforeRender(b,$,J,ne,K,Te),L.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(b,$,J,ne,L,Te),K.transparent===!0&&K.side===Ut&&K.forceSinglePass===!1?(K.side=_n,K.needsUpdate=!0,b.renderBufferDirect(J,$,ne,K,L,Te),K.side=Fi,K.needsUpdate=!0,b.renderBufferDirect(J,$,ne,K,L,Te),K.side=Ut):b.renderBufferDirect(J,$,ne,K,L,Te),L.onAfterRender(b,$,J,ne,K,Te)}function Un(L,$,J){$.isScene!==!0&&($=ue);let ne=ve.get(L),K=p.state.lights,Te=p.state.shadowsArray,Ue=K.state.version,ze=ee.getParameters(L,K.state,Te,$,J),Oe=ee.getProgramCacheKey(ze),et=ne.programs;ne.environment=L.isMeshStandardMaterial?$.environment:null,ne.fog=$.fog,ne.envMap=(L.isMeshStandardMaterial?Ge:Re).get(L.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&L.envMap===null?$.environmentRotation:L.envMapRotation,et===void 0&&(L.addEventListener("dispose",de),et=new Map,ne.programs=et);let it=et.get(Oe);if(it!==void 0){if(ne.currentProgram===it&&ne.lightsStateVersion===Ue)return Xn(L,ze),it}else ze.uniforms=ee.getUniforms(L),L.onBeforeCompile(ze,b),it=ee.acquireProgram(ze,Oe),et.set(Oe,it),ne.uniforms=ze.uniforms;let qe=ne.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(qe.clippingPlanes=ye.uniform),Xn(L,ze),ne.needsLights=hi(L),ne.lightsStateVersion=Ue,ne.needsLights&&(qe.ambientLightColor.value=K.state.ambient,qe.lightProbe.value=K.state.probe,qe.directionalLights.value=K.state.directional,qe.directionalLightShadows.value=K.state.directionalShadow,qe.spotLights.value=K.state.spot,qe.spotLightShadows.value=K.state.spotShadow,qe.rectAreaLights.value=K.state.rectArea,qe.ltc_1.value=K.state.rectAreaLTC1,qe.ltc_2.value=K.state.rectAreaLTC2,qe.pointLights.value=K.state.point,qe.pointLightShadows.value=K.state.pointShadow,qe.hemisphereLights.value=K.state.hemi,qe.directionalShadowMap.value=K.state.directionalShadowMap,qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qe.spotShadowMap.value=K.state.spotShadowMap,qe.spotLightMatrix.value=K.state.spotLightMatrix,qe.spotLightMap.value=K.state.spotLightMap,qe.pointShadowMap.value=K.state.pointShadowMap,qe.pointShadowMatrix.value=K.state.pointShadowMatrix),ne.currentProgram=it,ne.uniformsList=null,it}function wn(L){if(L.uniformsList===null){let $=L.currentProgram.getUniforms();L.uniformsList=Io.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function Xn(L,$){let J=ve.get(L);J.outputColorSpace=$.outputColorSpace,J.batching=$.batching,J.batchingColor=$.batchingColor,J.instancing=$.instancing,J.instancingColor=$.instancingColor,J.instancingMorph=$.instancingMorph,J.skinning=$.skinning,J.morphTargets=$.morphTargets,J.morphNormals=$.morphNormals,J.morphColors=$.morphColors,J.morphTargetsCount=$.morphTargetsCount,J.numClippingPlanes=$.numClippingPlanes,J.numIntersection=$.numClipIntersection,J.vertexAlphas=$.vertexAlphas,J.vertexTangents=$.vertexTangents,J.toneMapping=$.toneMapping}function Tn(L,$,J,ne,K){$.isScene!==!0&&($=ue),He.resetTextureUnits();let Te=$.fog,Ue=ne.isMeshStandardMaterial?$.environment:null,ze=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xn,Oe=(ne.isMeshStandardMaterial?Ge:Re).get(ne.envMap||Ue),et=ne.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,it=!!J.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),qe=!!J.morphAttributes.position,pt=!!J.morphAttributes.normal,Pt=!!J.morphAttributes.color,nn=Rs;ne.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(nn=b.toneMapping);let Ht=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Nt=Ht!==void 0?Ht.length:0,$e=ve.get(ne),Jt=p.state.lights;if(Q===!0&&(k===!0||L!==_)){let Nn=L===_&&ne.id===v;ye.setState(ne,L,Nn)}let Mt=!1;ne.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Jt.state.version||$e.outputColorSpace!==ze||K.isBatchedMesh&&$e.batching===!1||!K.isBatchedMesh&&$e.batching===!0||K.isBatchedMesh&&$e.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&$e.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&$e.instancing===!1||!K.isInstancedMesh&&$e.instancing===!0||K.isSkinnedMesh&&$e.skinning===!1||!K.isSkinnedMesh&&$e.skinning===!0||K.isInstancedMesh&&$e.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&$e.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&$e.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&$e.instancingMorph===!1&&K.morphTexture!==null||$e.envMap!==Oe||ne.fog===!0&&$e.fog!==Te||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ye.numPlanes||$e.numIntersection!==ye.numIntersection)||$e.vertexAlphas!==et||$e.vertexTangents!==it||$e.morphTargets!==qe||$e.morphNormals!==pt||$e.morphColors!==Pt||$e.toneMapping!==nn||$e.morphTargetsCount!==Nt)&&(Mt=!0):(Mt=!0,$e.__version=ne.version);let Jn=$e.currentProgram;Mt===!0&&(Jn=Un(ne,$,K));let Hr=!1,Qn=!1,Jo=!1,Qt=Jn.getUniforms(),ui=$e.uniforms;if(ge.useProgram(Jn.program)&&(Hr=!0,Qn=!0,Jo=!0),ne.id!==v&&(v=ne.id,Qn=!0),Hr||_!==L){ge.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Qt.setValue(N,"projectionMatrix",L.projectionMatrix),Qt.setValue(N,"viewMatrix",L.matrixWorldInverse);let qn=Qt.map.cameraPosition;qn!==void 0&&qn.setValue(N,Z.setFromMatrixPosition(L.matrixWorld)),fe.logarithmicDepthBuffer&&Qt.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Qt.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),_!==L&&(_=L,Qn=!0,Jo=!0)}if(K.isSkinnedMesh){Qt.setOptional(N,K,"bindMatrix"),Qt.setOptional(N,K,"bindMatrixInverse");let Nn=K.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Qt.setValue(N,"boneTexture",Nn.boneTexture,He))}K.isBatchedMesh&&(Qt.setOptional(N,K,"batchingTexture"),Qt.setValue(N,"batchingTexture",K._matricesTexture,He),Qt.setOptional(N,K,"batchingIdTexture"),Qt.setValue(N,"batchingIdTexture",K._indirectTexture,He),Qt.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&Qt.setValue(N,"batchingColorTexture",K._colorsTexture,He));let fi=J.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&ce.update(K,J,Jn),(Qn||$e.receiveShadow!==K.receiveShadow)&&($e.receiveShadow=K.receiveShadow,Qt.setValue(N,"receiveShadow",K.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(ui.envMap.value=Oe,ui.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&$.environment!==null&&(ui.envMapIntensity.value=$.environmentIntensity),Qn&&(Qt.setValue(N,"toneMappingExposure",b.toneMappingExposure),$e.needsLights&&Bs(ui,Jo),Te&&ne.fog===!0&&le.refreshFogUniforms(ui,Te),le.refreshMaterialUniforms(ui,ne,B,X,p.state.transmissionRenderTarget[L.id]),Io.upload(N,wn($e),ui,He)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Io.upload(N,wn($e),ui,He),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Qt.setValue(N,"center",K.center),Qt.setValue(N,"modelViewMatrix",K.modelViewMatrix),Qt.setValue(N,"normalMatrix",K.normalMatrix),Qt.setValue(N,"modelMatrix",K.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Nn=ne.uniformsGroups;for(let qn=0,Uh=Nn.length;qn<Uh;qn++){let or=Nn[qn];Xe.update(or,Jn),Xe.bind(or,Jn)}}return Jn}function Bs(L,$){L.ambientLightColor.needsUpdate=$,L.lightProbe.needsUpdate=$,L.directionalLights.needsUpdate=$,L.directionalLightShadows.needsUpdate=$,L.pointLights.needsUpdate=$,L.pointLightShadows.needsUpdate=$,L.spotLights.needsUpdate=$,L.spotLightShadows.needsUpdate=$,L.rectAreaLights.needsUpdate=$,L.hemisphereLights.needsUpdate=$}function hi(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,$,J){let ne=ve.get(L);ne.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ve.get(L.texture).__webglTexture=$,ve.get(L.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:J,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,$){let J=ve.get(L);J.__webglFramebuffer=$,J.__useDefaultFramebuffer=$===void 0};let jo=N.createFramebuffer();this.setRenderTarget=function(L,$=0,J=0){C=L,w=$,T=J;let ne=!0,K=null,Te=!1,Ue=!1;if(L){let Oe=ve.get(L);if(Oe.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(N.FRAMEBUFFER,null),ne=!1;else if(Oe.__webglFramebuffer===void 0)He.setupRenderTarget(L);else if(Oe.__hasExternalTextures)He.rebindTextures(L,ve.get(L.texture).__webglTexture,ve.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let qe=L.depthTexture;if(Oe.__boundDepthTexture!==qe){if(qe!==null&&ve.has(qe)&&(L.width!==qe.image.width||L.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(L)}}let et=L.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ue=!0);let it=ve.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(it[$])?K=it[$][J]:K=it[$],Te=!0):L.samples>0&&He.useMultisampledRTT(L)===!1?K=ve.get(L).__webglMultisampledFramebuffer:Array.isArray(it)?K=it[J]:K=it,S.copy(L.viewport),E.copy(L.scissor),I=L.scissorTest}else S.copy(z).multiplyScalar(B).floor(),E.copy(ie).multiplyScalar(B).floor(),I=W;if(J!==0&&(K=jo),ge.bindFramebuffer(N.FRAMEBUFFER,K)&&ne&&ge.drawBuffers(L,K),ge.viewport(S),ge.scissor(E),ge.setScissorTest(I),Te){let Oe=ve.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+$,Oe.__webglTexture,J)}else if(Ue){let Oe=$;for(let et=0;et<L.textures.length;et++){let it=ve.get(L.textures[et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+et,it.__webglTexture,J,Oe)}}else if(L!==null&&J!==0){let Oe=ve.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Oe.__webglTexture,J)}v=-1},this.readRenderTargetPixels=function(L,$,J,ne,K,Te,Ue,ze=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){ge.bindFramebuffer(N.FRAMEBUFFER,Oe);try{let et=L.textures[ze],it=et.format,qe=et.type;if(!fe.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=L.width-ne&&J>=0&&J<=L.height-K&&(L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ze),N.readPixels($,J,ne,K,De.convert(it),De.convert(qe),Te))}finally{let et=C!==null?ve.get(C).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(L,$,J,ne,K,Te,Ue,ze=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe)if($>=0&&$<=L.width-ne&&J>=0&&J<=L.height-K){ge.bindFramebuffer(N.FRAMEBUFFER,Oe);let et=L.textures[ze],it=et.format,qe=et.type;if(!fe.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.bufferData(N.PIXEL_PACK_BUFFER,Te.byteLength,N.STREAM_READ),L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ze),N.readPixels($,J,ne,K,De.convert(it),De.convert(qe),0);let Pt=C!==null?ve.get(C).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,Pt);let nn=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Wp(N,nn,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Te),N.deleteBuffer(pt),N.deleteSync(nn),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,$=null,J=0){let ne=Math.pow(2,-J),K=Math.floor(L.image.width*ne),Te=Math.floor(L.image.height*ne),Ue=$!==null?$.x:0,ze=$!==null?$.y:0;He.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Ue,ze,K,Te),ge.unbindTexture()};let pg=N.createFramebuffer(),mg=N.createFramebuffer();this.copyTextureToTexture=function(L,$,J=null,ne=null,K=0,Te=null){Te===null&&(K!==0?(ao("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=K,K=0):Te=0);let Ue,ze,Oe,et,it,qe,pt,Pt,nn,Ht=L.isCompressedTexture?L.mipmaps[Te]:L.image;if(J!==null)Ue=J.max.x-J.min.x,ze=J.max.y-J.min.y,Oe=J.isBox3?J.max.z-J.min.z:1,et=J.min.x,it=J.min.y,qe=J.isBox3?J.min.z:0;else{let fi=Math.pow(2,-K);Ue=Math.floor(Ht.width*fi),ze=Math.floor(Ht.height*fi),L.isDataArrayTexture?Oe=Ht.depth:L.isData3DTexture?Oe=Math.floor(Ht.depth*fi):Oe=1,et=0,it=0,qe=0}ne!==null?(pt=ne.x,Pt=ne.y,nn=ne.z):(pt=0,Pt=0,nn=0);let Nt=De.convert($.format),$e=De.convert($.type),Jt;$.isData3DTexture?(He.setTexture3D($,0),Jt=N.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(He.setTexture2DArray($,0),Jt=N.TEXTURE_2D_ARRAY):(He.setTexture2D($,0),Jt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,$.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,$.unpackAlignment);let Mt=N.getParameter(N.UNPACK_ROW_LENGTH),Jn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Hr=N.getParameter(N.UNPACK_SKIP_PIXELS),Qn=N.getParameter(N.UNPACK_SKIP_ROWS),Jo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ht.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ht.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,et),N.pixelStorei(N.UNPACK_SKIP_ROWS,it),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);let Qt=L.isDataArrayTexture||L.isData3DTexture,ui=$.isDataArrayTexture||$.isData3DTexture;if(L.isDepthTexture){let fi=ve.get(L),Nn=ve.get($),qn=ve.get(fi.__renderTarget),Uh=ve.get(Nn.__renderTarget);ge.bindFramebuffer(N.READ_FRAMEBUFFER,qn.__webglFramebuffer),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Uh.__webglFramebuffer);for(let or=0;or<Oe;or++)Qt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.get(L).__webglTexture,K,qe+or),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.get($).__webglTexture,Te,nn+or)),N.blitFramebuffer(et,it,Ue,ze,pt,Pt,Ue,ze,N.DEPTH_BUFFER_BIT,N.NEAREST);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||L.isRenderTargetTexture||ve.has(L)){let fi=ve.get(L),Nn=ve.get($);ge.bindFramebuffer(N.READ_FRAMEBUFFER,pg),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,mg);for(let qn=0;qn<Oe;qn++)Qt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fi.__webglTexture,K,qe+qn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fi.__webglTexture,K),ui?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nn.__webglTexture,Te,nn+qn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Nn.__webglTexture,Te),K!==0?N.blitFramebuffer(et,it,Ue,ze,pt,Pt,Ue,ze,N.COLOR_BUFFER_BIT,N.NEAREST):ui?N.copyTexSubImage3D(Jt,Te,pt,Pt,nn+qn,et,it,Ue,ze):N.copyTexSubImage2D(Jt,Te,pt,Pt,et,it,Ue,ze);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ui?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(Jt,Te,pt,Pt,nn,Ue,ze,Oe,Nt,$e,Ht.data):$.isCompressedArrayTexture?N.compressedTexSubImage3D(Jt,Te,pt,Pt,nn,Ue,ze,Oe,Nt,Ht.data):N.texSubImage3D(Jt,Te,pt,Pt,nn,Ue,ze,Oe,Nt,$e,Ht):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Te,pt,Pt,Ue,ze,Nt,$e,Ht.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Te,pt,Pt,Ht.width,Ht.height,Nt,Ht.data):N.texSubImage2D(N.TEXTURE_2D,Te,pt,Pt,Ue,ze,Nt,$e,Ht);N.pixelStorei(N.UNPACK_ROW_LENGTH,Mt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Jn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Hr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Jo),Te===0&&$.generateMipmaps&&N.generateMipmap(Jt),ge.unbindTexture()},this.initRenderTarget=function(L){ve.get(L).__webglFramebuffer===void 0&&He.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?He.setTextureCube(L,0):L.isData3DTexture?He.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?He.setTexture2DArray(L,0):He.setTexture2D(L,0),ge.unbindTexture()},this.resetState=function(){w=0,T=0,C=null,ge.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Ya=new O;function yi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ya.copy(e),Ya[n]=0,Ya.normalize();let l=.5*o/(o+a),h=1-Ya.angleTo(i)/c;return Math.sign(Ya[t])===1?h*l:a/(o+a)+l+l*(1-h)}var ah=class i extends Ct{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,h=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new O,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[M+0]=yi(x,l,"z","y",r,n),d[M+1]=1-yi(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[M+0]=1-yi(x,l,"z","y",r,n),d[M+1]=1-yi(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[M+0]=1-yi(x,l,"x","z",r,e),d[M+1]=yi(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[M+0]=1-yi(x,l,"x","z",r,e),d[M+1]=1-yi(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[M+0]=1-yi(x,l,"x","y",r,e),d[M+1]=1-yi(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[M+0]=yi(x,l,"x","y",r,e),d[M+1]=1-yi(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Sm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new bt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=bm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=bm(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function bm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Gt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function cf(i,e){if(e===Nu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ao||e===Xa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ao)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Wt=(...i)=>new O(...i),tt=Math.PI,zn=2*tt,pe=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),nt=(i,e,t)=>i+(e-i)*t,Tt=(i,e)=>(i%e+e)%e;function oi(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}var lt=(i,e=0,t=.68,n={})=>new zi({color:i,roughness:t,metalness:e,...n}),un=(i,e=1)=>new Kt({color:new we(i).multiplyScalar(e)});function jt(i,e=0,t=0,n=0){let s=new ni;return s.position.set(e,t,n),i?.add(s),s}function Xt(i,e,t,n=0,s=0,r=0){let o=new Lt(e,t);return o.position.set(n,s,r),i.add(o),o}function ct(i,e,t,n,s,r,o,a,c=0){return Xt(i,c?new ah(r,o,a,2,c):new Ct(r,o,a),e,t,n,s)}function hf(i,e,t,n=.008,s=0){let r=new $s(t.map(o=>Wt(...o)));return Xt(i,new Da(r,s||Math.max(1,t.length*2),n,6,!1),e)}function ns(i,e,t,n,s,r=!1){let o=[],a=[],c=[];for(let h=0;h<=n;h++)for(let u=0;u<=t;u++){let f=u/t,d=h/n,g=s(f,d,u,h);if(o.push(...g),a.push(f,d),u&&h){let x=h*(t+1)+u,m=x-1,p=x-t-1,M=p-1;c.push(...r?[M,m,p,p,m,x]:[M,p,m,p,x,m])}}let l=new bt;return l.setAttribute("position",new Ke(o,3)),l.setAttribute("uv",new Ke(a,2)),l.setIndex(c),l.computeVertexNormals(),Xt(i,l,e)}function ki(i,e=!1,t=!1){i.updateWorldMatrix(!0,!0);let n=i.matrixWorld.clone().invert(),s=new Map,r=new Set;i.traverse(o=>{if(o.isMesh){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(new Ze().multiplyMatrices(n,o.matrixWorld)),s.has(o.material)||s.set(o.material,[]),s.get(o.material).push(a),r.add(o.geometry)}}),i.clear();for(let[o,a]of s){let c=Xt(i,Sm(a),o);c.castShadow=e,c.receiveShadow=t;for(let l of a)l.dispose()}for(let o of r)o.dispose();return i}function Lr(i){let e=new Set,t=new Set;i.traverse(n=>{n.isMesh&&(t.add(n.geometry),e.add(n.material),n.isInstancedMesh&&n.dispose())});for(let n of e)n.dispose();for(let n of t)n.userData.fleet||n.dispose();i.removeFromParent()}function lh(i,e,t,n=.8){let s=new Dt({transparent:!0,depthWrite:!1,uniforms:{op:{value:n}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;uniform float op;void main(){vec2 a=q*q;gl_FragColor=vec4(0.002,0.004,0.008,op*(1.-smoothstep(.1,1.,sqrt(length(a)))));}"}),r=Xt(i,new mn(e,t),s,0,.018,0);return r.rotation.x=-tt/2,r}var Mi={},ai=[],is=[],Ks=[],kn=10.5,qt=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),bi=(i,e)=>Math.atan2(e.x-i.x,i.z-e.z),Pn=i=>Tt(i+tt,tt*2)-tt,be=(i,e,t=0)=>({x:i.x+Math.cos(i.h)*e+Math.sin(i.h)*t,z:i.z+Math.sin(i.h)*e-Math.cos(i.h)*t,h:i.h}),ff=i=>pe(i)**2*(3-2*pe(i)),Ot=(i,e)=>ff((-e-685)/1090)*(104+16*Math.sin(i*.009)+13*Math.sin(e*.014)),wm=i=>ff((735-Math.max(Math.abs(i.x),Math.abs(i.z)))/445);function Do(i,e){if(i.region!=="city")return 2;let t=Tt(e+(i.a.x===i.b.x?0:10),20);return t<7?2:t<8.6?1:0}function ss(i){let e=be(i,0,1);return Math.atan(Ot(e.x,e.z)-Ot(i.x,i.z))}function Si(i,e,t,n){let s=Mi[i]={id:i,x:e,z:t,name:n,links:[]};n&&Ks.push(s)}Si("peak",-530,-1730,"Mountain Pass");Si("forest",-1134,-1200,"Forest Road");Si("hill",252,-1200,"Hillside");Si("old",-1134,-630,"Old Town");Si("town",252,-630,"Downtown");Si("sub",-1134,0,"Suburbs");Si("works",1134,0,"Industrial");Si("sea",-1134,756,"Coast");Si("hwy",0,756,"Highway");Si("port",1134,756,"Docks");for(let i=0;i<5;i++)for(let e=0;e<5;e++)Si(""+i+e,(i-2)*126,(e-2)*126,i===2&&e===2?"Neon City":"");var ch=new Map;function J_(i,e,t){let n=e.x-i.x,s=e.z-i.z,r=Math.hypot(n,s),o={p:i,q:e,e:t,dx:n,dz:s,l:r,h:Math.atan2(n,-s)};e.s=i.s+r;for(let a=Math.floor((i.x-32)/40);a<=Math.floor((i.x+32)/40);a++)for(let c=Math.floor((i.z-32)/40);c<=Math.floor((i.z+32)/40);c++){let l=a*1e3+c;ch.has(l)||ch.set(l,[]),ch.get(l).push(o)}}function zt(i,e=!1){let t=1/0,n;for(let s of ch.get(Math.floor(i.x/40)*1e3+Math.floor(i.z/40))||[]){let r=i.x-s.p.x,o=i.z-s.p.z,a=pe((r*s.dx+o*s.dz)/(s.l*s.l)),c=r-a*s.dx,l=o-a*s.dz;if(e){if(a===0&&s.p.s===0||a===1&&s.q.s===s.e.len){let u=(c*s.dx+l*s.dz)/s.l,f=(c*s.dz-l*s.dx)/s.l,d=u-pe(u,-kn,kn),g=f-pe(f,-kn,kn);c=(d*s.dx+g*s.dz)/s.l,l=(d*s.dz-g*s.dx)/s.l}else{let u=Math.max(0,1-kn/Math.max(.001,Math.hypot(c,l)));c*=u,l*=u}if(!c&&!l)return{d:0}}let h=c*c+l*l;h>=t||(t=h,n={x:i.x-c,z:i.z-l,h:s.h,edge:s.e,s:s.p.s+a*s.l,d:Math.sqrt(h)})}return n}function Yt(i,e){e=pe(e,0,i.len);let t=Math.min(i.pts.length-2,Math.floor(e/i.len*(i.pts.length-1)));for(;t>0&&i.pts[t].s>e;)t--;for(;t<i.pts.length-2&&i.pts[t+1].s<e;)t++;let n=i.pts[t],s=i.pts[t+1],r=(e-n.s)/(s.s-n.s);return{x:nt(n.x,s.x,r),z:nt(n.z,s.z,r),h:n.h+Pn(s.h-n.h)*r}}function yt(i,e,t,...n){let s=Mi[i],r=Mi[e],o=[],a=[s,...n.map(([l,h])=>({x:l,z:h})),r],c={a:s,b:r,region:t,pts:o,id:ai.length};ai.push(c),t==="city"&&is.push(c),s.links.push(c),r.links.push(c);for(let l=0;l<a.length-1;l++){let h=a[l],u=a[l+1],f=a[l-1]||h,d=a[l+2]||u,g=Math.ceil(qt(h,u)/4);for(let x=0;x<g;x++){let p=function(M){return nt(h[M],u[M],ff(m))+m*(1-m)*.5*((1-m)*(u[M]-f[M])-m*(d[M]-h[M]))},m=x/g;o.push({x:p("x"),z:p("z"),s:0})}}o.push({x:r.x,z:r.z}),o.forEach((l,h)=>{h&&J_(o[h-1],l,c),l.h=bi(o[h-1]||l,o[h+1]||l)}),c.len=o.at(-1).s}for(let i=0;i<5;i++)for(let e=0;e<5;e++)i<4&&yt(""+i+e,""+(i+1)+e,"city"),e<4&&yt(""+i+(e+1),""+i+e,"city");for(let[i,e,t]of[["wgate",-1570,-630],["mill",-1570,-1200],["falls",-1570,-1830],["summit",-530,-2010],["ridge",660,-1880],["look",1160,-1200],["quarry",1600,-1200],["east",1600,-630],["vale",-602,-1200],["orchard",-602,-906],["lodge",-925,-900],["terrace",-122,-918],["court",-602,-630],["library",-252,-630],["square",-252,-431],["opera",0,-431],["museum",0,-630],["bank",252,-431],["plaza",530,-630],["arena",530,-252],["estate",-1134,-316],["gardens",-602,-316],["west",-602,0],["parks",-602,375],["cove",-602,740],["school",-1134,375],["oaks",-1570,0],["villa",-1570,375],["cliff",-1570,735],["pier",-1134,1120],["isle",0,1120],["wharf",610,740],["south",0,458],["arc",-252,458],["slip",252,458],["plant",610,458],["pierRd",1134,458],["freight",1600,458],["depot",1600,0],["silos",1600,756],["supply",1134,-630],["factory",1134,-252],["market",610,0],["tower",610,252],["garage",-854,0],["lane",-854,214],["courtEnd",-854,-195],["bend",-1356,204],["toll",-1356,-316],["runway",878,0],["yards",878,252],["shed",878,458],["steps",0,-910],["chapel",-924,-630],["arch",-924,-466],["baths",-602,-466],["green",-1356,375]])Si(i,e,t);function xt(i,...e){for(let t=1;t<e.length;t++)yt(e[t-1],e[t],i)}yt("peak","forest","pass",[-744,-1670],[-773,-1480],[-962,-1512],[-1108,-1415]);yt("peak","hill","pass",[-280,-1660],[-206,-1494],[83,-1550],[228,-1426]);yt("forest","old","forest",[-1052,-1019],[-1162,-827]);yt("hill","town","hill",[352,-986],[240,-856]);yt("mill","falls","pass",[-1660,-1377],[-1430,-1540]);yt("falls","summit","pass",[-1280,-1926],[-1050,-1777],[-831,-1998]);yt("summit","ridge","pass",[-252,-1937],[85,-2060],[423,-1864]);yt("ridge","look","pass",[877,-1750],[834,-1516],[1052,-1444]);xt("pass","summit","peak");yt("ridge","hill","hill",[509,-1643],[545,-1405]);yt("forest","mill","forest",[-1341,-1255]);yt("forest","vale","trail",[-953,-1136],[-781,-1277]);yt("vale","hill","forest",[-394,-1300],[-89,-1167],[120,-1287]);yt("hill","look","forest",[594,-1057],[820,-1238]);yt("look","quarry","trail",[1426,-1086]);yt("mill","wgate","forest",[-1460,-911]);yt("quarry","east","hill",[1471,-922]);yt("look","supply","hill",[1189,-984],[1071,-839]);yt("vale","orchard","forest",[-556,-1048]);xt("hill","orchard","court");yt("orchard","terrace","hill",[-310,-826]);xt("old","terrace","steps","museum");xt("trail","orchard","lodge","chapel");xt("old","wgate","old","chapel","court","library");xt("old","chapel","arch","baths","court");xt("town","library","museum","town","plaza");xt("town","library","square","00");xt("town","square","opera","bank","town");xt("town","museum","opera","20");xt("town","bank","40");xt("town","42","market");xt("town","40","arena","plaza");xt("town","arena","factory");xt("works","plaza","supply","east");xt("sub","old","estate","sub");xt("sub","oaks","sub","garage","west","02");xt("sub","estate","gardens","baths");xt("sub","gardens","west","parks");xt("sub","courtEnd","garage","lane");yt("lane","parks","sub",[-714,228]);yt("sub","school","sub",[-1068,155]);yt("school","sea","sea",[-1194,555]);yt("wgate","toll","sub",[-1535,-397]);xt("sub","toll","estate");yt("toll","oaks","sub",[-1360,-118]);yt("oaks","villa","sub",[-1676,211]);xt("sub","villa","green","school","parks");yt("green","bend","sub");yt("villa","cliff","sea",[-1630,572]);xt("sea","cliff","sea","cove");yt("cove","hwy","sea",[-382,676],[-180,741]);xt("sea","parks","cove");xt("bridge","sea","pier","isle","hwy");xt("hwy","24","south","hwy");xt("hwy","04","arc","south","slip","44");yt("parks","arc","hwy",[-424,505]);xt("hwy","slip","plant","wharf");xt("hwy","market","tower","plant");xt("port","hwy","wharf","port","silos");xt("works","supply","factory","works","pierRd","port");xt("works","east","depot","freight","silos");xt("works","market","runway","works","depot");xt("works","44","tower","yards","runway");xt("works","yards","shed","pierRd","freight");xt("works","plant","shed");yt("arena","market","town",[593,-148]);yt("runway","factory","works",[895,-166]);var Ln=[{name:"Arcade Sprint",reward:2450,stops:["23","21","41","44","14","10","30"]},{name:"Harbor Run",reward:4200,stops:["32","42","40","town","works","port","hwy"]},{name:"Westbound",reward:5200,stops:["port","hwy","sea","sub","old","town"]},{name:"Summit Rush",reward:6800,stops:["old","forest","peak","hill","town","40","42","22"]},{name:"City Limits",reward:8900,stops:["24","hwy","sea","old","peak","town","works","port"]},{name:"Bay Crossing",reward:4600,stops:["04","arc","south","hwy","isle","pier","sea","cliff"]},{name:"Timberline",reward:6800,stops:["forest","vale","hill","ridge","summit","falls","mill"]},{name:"Freight Shift",reward:3800,stops:["works","depot","freight","shed","yards","runway","factory","arena"]},{name:"Old Town Dash",reward:3400,stops:["00","square","opera","museum","court","chapel","arch","baths","west","02"]}],uf=new Map;function Is(i,e){let t=i.id+">"+e.id;if(uf.has(t))return uf.get(t);let n={[i.id]:0},s={},r=new Set([i]);for(;r.size;){let c=[...r].sort((l,h)=>n[l.id]-n[h.id])[0];if(r.delete(c),c===e)break;for(let l of c.links){let h=c===l.a?l.b:l.a,u=n[c.id]+l.len;u>=(n[h.id]??1/0)-.001||(n[h.id]=u,s[h.id]={p:c,e:l},r.add(h))}}let o=[];for(let c=e;c!==i;){let{p:l,e:h}=s[c.id];o.unshift({e:h,forward:l===h.a}),c=l}let a={length:n[e.id],steps:o};return uf.set(t,a),a}const routeGeometry=new WeakMap();
function Tm(steps){
  if(!routeGeometry.has(steps))routeGeometry.set(steps,steps.flatMap(({e,forward})=>forward?e.pts.slice(1):e.pts.slice(0,-1).reverse()));
  return routeGeometry.get(steps);
}function Uo(i,e){let t=zt(i),n=t.edge,s=Is(n.a,e),r=Is(n.b,e),o=t.s+s.length<=n.len-t.s+r.length,a=o?n.pts.filter(c=>c.s<t.s).reverse():n.pts.filter(c=>c.s>t.s);return[i,...a,...Tm((o?s:r).steps)]}function No(i){return Math.max(Math.abs(i.x),Math.abs(i.z))<309?Mi[22]:Ks.reduce((e,t)=>qt(i,e)<qt(i,t)?e:t)}function df(i){i.gates=i.stops.map(e=>Mi[e]),i.path=[i.gates[0]],i.length=0,i.splits=[0],i.ends=[0];for(let e=1;e<i.gates.length;e++){let t=Is(i.gates[e-1],i.gates[e]);i.path.push(...Tm(t.steps)),i.length+=t.length,i.splits.push(i.length),i.ends.push(i.path.length-1)}return i.exits=i.gates.map((e,t)=>GateExit(i,t)),i.origin={...i.gates[0],h:bi(i.path[0],i.path[1])},i}function GateExit(i,k){let P=i.path,g=i.gates[k],q=i.ends[k];if(k<i.gates.length-1){for(;q<P.length-1&&qt(P[q],g)<14;)q++;return qt(P[q],g)>1?bi(g,P[q]):null}for(;q>0&&qt(P[q],g)<14;)q--;return qt(P[q],g)>1?bi(P[q],g):null}function GatePass(s,k,y){let g=s.gates[k],d=qt(y,g);if(d<12.5)return!0;let h=s.exits?.[k];if(h==null||d>36)return!1;let ex=Math.sin(h),ez=-Math.cos(h),px=y.x-g.x,pz=y.z-g.z,a=px*ex+pz*ez,l=Math.abs(px*ez-pz*ex);return a>2&&l<kn+1.5&&Math.cos(y.h-h)>.25}Ln.forEach(df);var pf=["Economy","Hot hatches","Japanese sport","Muscle","European sport","Supercars","Hypercars","Legends"];function Am(i){[[0,"1.6 I4","FWD"],[1,"2.0 I4 turbo","FWD"],[2,"3.0 straight-six","RWD"],[3,"5.2 V8","RWD"],[5,"5.0 V10","RWD"],[6,"6.0 V12","AWD"]].forEach(([n,s,r],o)=>Object.assign(i[o],{family:n,engine:s,drive:r})),i[4].price=198e3,i[5].price=1e6;function t(n,s,r,o,a,c,l,h,u,f,d,g,x){let[m,p,M,...y]=x;i.push({family:n,name:s,type:r,grade:o,price:a,speed:c,acc:l,grip:h,armor:u,color:f,engine:d,drive:g,z:[m/2,p/2,M/2,...y]})}t(0,"Pico 12","City hatch","D",2e3,151,5.28,10.8,98,5,"1.2 I3","FWD",[1.66,3.62,2.36,.98,1.485,-1.07,-.47,1.26,1.69,.294]),t(0,"Hale LX","Family sedan","D",3800,174,5.59,10.2,122,3,"1.8 I4","FWD",[1.76,4.48,2.64,.936,1.46,-1.12,-.38,.85,1.56,.316]),t(0,"Otto 80","Classic liftback","D",5200,181,5.96,10.6,107,8,"1.8 I4","RWD",[1.69,4.02,2.48,.879,1.322,-.87,-.28,.53,1.67,.302]),t(0,"Norr 240","Estate","C",7900,188,6.12,10.41,154,9,"2.3 I5","RWD",[1.84,4.77,2.78,1.012,1.513,-1.09,-.5,1.85,2.246,.333]),t(1,"Lumo A2","Pocket rocket","C",9400,199,6.91,11.72,111,1,"1.5 I3 turbo","FWD",[1.76,3.83,2.45,.967,1.419,-1.08,-.51,1.17,1.758,.317]),t(1,"Brix R","Rally hatch","C",17600,216,7.41,12.41,138,2,"1.6 I4 turbo","AWD",[1.85,4.09,2.54,1.01,1.442,-1.16,-.47,1.17,1.86,.331]),t(1,"Sable ST","Shooting brake","B",24700,231,7.82,12.68,135,10,"2.5 I5 turbo","AWD",[1.87,4.42,2.69,.957,1.357,-1.05,-.31,1.13,1.94,.341]),t(2,"Aki ZR","Roadster","C",20800,208,7.08,13.38,106,0,"2.0 I4","RWD",[1.74,3.97,2.33,.85,1.231,-.757,-.065,.491,1.13,.313]),t(2,"Kite 86","Drift coupe","B",32300,245,8.14,12.87,122,3,"2.0 boxer","RWD",[1.79,4.32,2.56,.878,1.287,-.92,-.136,.54,1.62,.326]),t(2,"Sora TT","Rotary coupe","B",45500,261,8.81,13.37,119,1,"Twin rotor","RWD",[1.84,4.34,2.47,.857,1.224,-.872,-.11,.37,1.63,.33]),t(2,"Raiden 4","Rally sedan","A",58800,267,9.87,13.54,157,2,"2.5 boxer turbo","AWD",[1.86,4.56,2.66,1,1.427,-1.14,-.411,.91,1.621,.343]),t(2,"Kumo R","Twin-turbo GT","A",74800,289,10.57,14.02,159,8,"3.8 V6 turbo","AWD",[1.948,4.657,2.785,.965,1.326,-1.026,-.23,.58,1.64,.357]),t(3,"Duke 69","Classic fastback","B",35700,239,8.98,11.22,160,10,"6.4 V8","RWD",[1.93,4.86,2.81,.948,1.312,-.842,-.17,.67,1.86,.355]),t(3,"Marauder","Muscle sedan","A",64800,279,10.42,12.84,190,4,"6.2 V8","RWD",[2,4.99,2.958,1.038,1.455,-1.179,-.402,.95,1.826,.366]),t(3,"Bison Z","Supercharged GT","A",98900,304,11.27,13.74,176,0,"6.8 V8","RWD",[2,4.72,2.735,.93,1.288,-.705,.015,.67,1.82,.36]),t(4,"Kern M3","Sport saloon","A",61200,272,9.89,13.64,149,5,"3.0 straight-six","RWD",[1.887,4.716,2.85,.981,1.41,-1.084,-.286,.866,1.627,.348]),t(4,"Aero 6","Sport wagon","A",88900,296,10.77,13.83,181,8,"4.0 V8 turbo","AWD",[1.966,4.948,2.93,1.03,1.443,-1.237,-.465,1.624,2.241,.37]),t(4,"Lenz SL","Grand roadster","A",115e3,307,10.79,14.16,142,9,"4.2 V8","RWD",[1.942,4.615,2.72,.948,1.278,-.659,.123,.698,1.424,.355]),t(4,"Falk 9","Rear-engine GT","S",149500,323,11.53,15.15,146,10,"3.8 flat-six","RWD",[1.916,4.483,2.45,.882,1.261,-1.206,-.45,.254,1.818,.35]),t(4,"Voss GTR","Touring special","S",178e3,329,11.99,15.48,161,3,"4.4 V8 turbo","AWD",[2,4.824,2.83,.892,1.257,-.725,.077,.67,1.736,.363]),t(5,"Orsa V","Mid-engine V8","S",21e4,331,12.1,15.29,151,0,"3.9 V8 turbo","RWD",[1.984,4.502,2.66,.877,1.194,-1.314,-.316,.27,1.59,.352]),t(5,"Talon S","Speedster","S",295e3,319,12.42,16.23,132,5,"4.6 V8","RWD",[1.981,4.303,2.53,.834,1.127,-1.186,-.46,.236,1.401,.338]),t(5,"Dardo 12","V12 wedge","S",421e3,350,12.83,15.93,158,1,"6.5 V12","AWD",[2.056,4.772,2.792,.875,1.154,-1.531,-.389,.284,1.344,.36]),t(5,"Fiero LM","Endurance GT","X",629e3,362,13.1,16.74,154,2,"4.0 V6 turbo","RWD",[2.043,4.68,2.73,.855,1.135,-1.368,-.372,.29,1.42,.356]),t(5,"Veloce","Front-engine V12","X",879e3,377,13.67,16.25,169,9,"6.8 V12","RWD",[2.014,4.89,2.9,.904,1.207,-.71,.125,.61,1.79,.366]),t(6,"Prism E","Electric GT","X",114e4,365,15.71,16.94,189,7,"Quad electric","AWD",[2.016,4.713,2.85,.922,1.25,-1.24,-.419,.51,1.89,.364]),t(6,"Aster V16","Grand hypercar","X",245e4,415,15.02,17.03,200,8,"8.0 V16","AWD",[2.067,4.8,2.756,.891,1.187,-1.294,-.37,.4,1.611,.37]),t(6,"Nova XR","Active aero","X",475e4,441,16.83,18.03,178,6,"5.0 V8 hybrid","AWD",[2.086,4.787,2.847,.848,1.123,-1.417,-.455,.312,1.57,.354]),t(7,"Ghost 73","Street legend","S",0,322,11.7,16.07,166,3,"3.2 straight-six","RWD",[1.89,4.29,2.548,.894,1.286,-.819,-.198,.67,1.482,.33]),t(7,"Helix P1","Prototype","X",0,426,16.27,19.33,167,10,"V10 hybrid","AWD",[2.06,4.92,2.916,.842,1.142,-1.373,-.48,.234,1.443,.357])}var je=[{name:"Kora S1",type:"Street Coupe",grade:"D",price:0,speed:162,acc:5.45,grip:10.1,armor:100,color:0,z:[.895,2.135,1.29,.91,1.342,-.98,-.23,.57,1.48,.322]},{name:"Mori XR",type:"Hot Hatch",grade:"C",price:5600,speed:189,acc:6.35,grip:11.3,armor:112,color:3,z:[.9,2.02,1.31,.98,1.455,-1.13,-.34,1.34,1.86,.336]},{name:"Vanta GT",type:"Grand Tourer",grade:"B",price:14500,speed:222,acc:7.6,grip:12.2,armor:126,color:2,z:[.961,2.305,1.39,.904,1.292,-.84,-.015,.69,1.78,.35]},{name:"Rook V8",type:"Muscle",grade:"A",price:28500,speed:260,acc:9.6,grip:13,armor:148,color:4,z:[.99,2.41,1.435,.994,1.376,-.89,-.1,.72,1.82,.36]},{name:"Arden RS",type:"Track Special",grade:"S",price:49e3,speed:301,acc:11,grip:14.4,armor:152,color:1,z:[1,2.28,1.36,.867,1.218,-1.26,-.27,.47,1.71,.35]},{name:"Ion X",type:"Hypercar",grade:"X",price:84500,speed:345,acc:13,grip:16,armor:175,color:6,z:[1.008,2.19,1.295,.872,1.249,-1.195,-.29,.421,1.55,.36]}];Am(je);
// Stable model IDs also index the garage, saved upgrades and downloadable assets.
const starterIds=[0,1,6,7,8,9,10,11,13,36,37,38,39,40,41,42,43,44];
const newStarters=[{"name":"Nami 16","type":"Light drift coupe","grade":"D","price":5500,"speed":166,"acc":5.68,"grip":9.85,"armor":96,"color":5,"family":2,"engine":"1.6 I4","drive":"RWD","base":14,"scale":[0.96,1.09,0.94],"livery":"offset","rim":"silver"},{"name":"Flint 68","type":"Classic muscle","grade":"D","price":12000,"speed":184,"acc":6.32,"grip":9.64,"armor":123,"color":1,"family":3,"engine":"4.1 V8","drive":"RWD","base":18,"scale":[0.97,1.08,0.935],"livery":"twin","rim":"black"},{"name":"Vale ES","type":"Compact tourer","grade":"D","price":4500,"speed":159,"acc":5.31,"grip":10.55,"armor":129,"color":8,"family":0,"engine":"1.4 I4","drive":"FWD","base":12,"scale":[0.92,1.21,0.9],"livery":"sill","rim":"silver"},{"name":"Kiri 4","type":"All-weather sedan","grade":"D","price":14500,"speed":176,"acc":5.92,"grip":11.46,"armor":115,"color":2,"family":2,"engine":"1.8 boxer","drive":"AWD","base":16,"scale":[0.95,1.13,0.95],"livery":"rally","rim":"bronze"},{"name":"Rei RS","type":"Club racer","grade":"C","price":36500,"speed":201,"acc":6.72,"grip":12.87,"armor":98,"color":6,"family":2,"engine":"1.8 I4 turbo","drive":"RWD","base":15,"scale":[0.945,1.22,0.943],"livery":"blade","rim":"black"},{"name":"Elden 20","type":"Sport compact","grade":"D","price":9500,"speed":173,"acc":5.86,"grip":10.92,"armor":110,"color":7,"family":4,"engine":"2.0 I4","drive":"RWD","base":21,"scale":[0.93,1.14,0.91],"livery":"pinstripe","rim":"silver"},{"name":"Ridge 6","type":"Pursuit sedan","grade":"C","price":27500,"speed":205,"acc":7.16,"grip":10.79,"armor":136,"color":4,"family":3,"engine":"3.6 V6","drive":"RWD","base":19,"scale":[0.943,1.1,0.947],"livery":"cowl","rim":"black"},{"name":"Torvik T5","type":"Turbo estate","grade":"C","price":40500,"speed":209,"acc":6.68,"grip":11.82,"armor":151,"color":10,"family":4,"engine":"2.1 I5 turbo","drive":"AWD","base":22,"scale":[0.957,1.23,0.95],"livery":"touring","rim":"bronze"},{"name":"Senka GT","type":"Highway coupe","grade":"C","price":52000,"speed":219,"acc":7.1,"grip":12.03,"armor":117,"color":3,"family":2,"engine":"2.5 straight-six","drive":"RWD","base":17,"scale":[0.95,1.08,0.97],"livery":"wide","rim":"black"}];
const priceList = [
  0,18000,60000,180000,760000,1800000, // original lineup
  2000,7500,15000,25000,32000,45000,95000,55000,110000,160000,215000,310000,
  105000,245000,405000,225000,350000,500000,550000,690000,850000,1100000,
  1500000,2750000,5200000,8000000,9000000,15000000,620000,12000000
];
if(priceList.length!==je.length)throw Error('Missing car price');
je.forEach((car,index)=>{
  car.price=priceList[index];
  car.elite=car.price>=9000000;
});
function legendEarned(id) {
  const {street,circuit}=he.victories;
  return id===34?street.length>=4:id===35&&street.length>=Ln.length&&circuit.length>=sn.length;
}
function purchaseCost(id){
  return he.levels[id]||legendEarned(id)?0:je[id].price;
}
function legendInfo(id){
  if(legendEarned(id))return 'Free claim earned';
  return id===34?'Buy now or win 4 different street races':'Buy now or win all 4 circuits and 9 street races';
}

// New entries are appended after every archived car to keep paint and upgrades stable.
for(const {base,scale,...spec} of newStarters){
  const [wide,roof,size]=scale;
  const z=je[base].z.map((value,index)=>index===0?value*wide:
    index===4?(.83+(value-.83)*roof)*size:value*size);
  je.push({...spec,z});
}
function selectStarter(save){
  if(!starterIds.includes(save.id)){
    save.parkedCar=save.id;
    save.id=0;
  }
  save.levels[0]??=[0,0,0,0];
}

var Fo=[15804171,16757010,1070574,15330801,2369845,37750,8861934,11729936,9872563,7409440,46806,15257233],Ps=starterIds.slice().sort((i,e)=>je[i].family-je[e].family||je[i].price-je[e].price),Oo=[0,6,7,1,9,10,38,8,41,39,11,13],js=i=>({D:1,C:1.1,B:1.25,A:1.5,S:1.75,X:2})[i.grade],Js=i=>i.engine==="Quad electric";function hh(i){return Ps.filter(e=>je[e].name!==i.name&&je[e].family!==7).sort((e,t)=>Math.abs(je[e].speed-i.speed)-Math.abs(je[t].speed-i.speed))}var Bo=class i extends Lt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Bt;let n=this,s=t.color!==void 0?new we(t.color):new we(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new pi,u=new O,f=new O,d=new O,g=new Ze,x=new O(0,0,-1),m=new vt,p=new O,M=new O,y=new vt,b=new Ze,A=this.camera,w=new vn(r,o,{samples:l,type:Zn}),T=new Dt({name:c.name!==void 0?c.name:"unspecified",uniforms:th.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=b,this.material=T,this.onBeforeRender=function(C,v,_){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),g.extractRotation(_.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),M.subVectors(f,x),M.reflect(u).negate(),M.add(f),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(u),A.lookAt(M),A.far=_.far,A.updateMatrixWorld(),A.projectionMatrix.copy(_.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(A.projectionMatrix),b.multiply(A.matrixWorldInverse),b.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=A.projectionMatrix;y.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],y.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],y.z=-1,y.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(y)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let I=C.getRenderTarget(),P=C.xr.enabled,U=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(w),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(v,A),C.xr.enabled=P,C.shadowMap.autoUpdate=U,C.setRenderTarget(I);let F=_.viewport;F!==void 0&&C.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};Bo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var uh=class extends Ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Mf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Nf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ts.extractUrlBase(e);o=Ts.resolveURL(l,this.path)}else o=Ts.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Mo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Pm){try{o[dt.KHR_BINARY_GLTF]=new Ff(e)}catch(u){s&&s(u);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Gf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:o[u]=new _f;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Of(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[u]=new Bf;break;case dt.KHR_MESH_QUANTIZATION:o[u]=new zf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Q_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vf=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new we(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],xn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Qi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ba(h),l.distance=u;break;case"spot":l=new Sr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),rs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},_f=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,en))}return Promise.all(s)}},yf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Mf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(r)}},bf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Sf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],xn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,en)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Tf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Af=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(a[0],a[1],a[2],xn),Promise.all(r)}},Ef=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Rf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(a[0],a[1],a[2],xn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,en)),Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},If=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Pf=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Lf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Df=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Uf=class{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Nf=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==wi.TRIANGLES&&l.mode!==wi.TRIANGLE_STRIP&&l.mode!==wi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new Ze,m=new O,p=new mi,M=new O(1,1,1),y=new on(g.geometry,g.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&M.fromBufferAttribute(c.SCALE,b),y.setMatrixAt(b,x.compose(m,p,M));for(let b in c)if(b==="_COLOR_0"){let A=c[b];y.instanceColor=new Bi(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);gt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Pm="glTF",$a=12,Em={JSON:1313821514,BIN:5130562},Ff=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-$a,r=new DataView(e,$a),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Em.JSON){let l=new Uint8Array(e,$a+o,a);this.content=n.decode(l)}else if(c===Em.BIN){let l=$a+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Of=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Vf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Vf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=zo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,xn,f)})})}},Bf=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},zf=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},fh=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,M=1-m,y=p-f+u;for(let b=0;b!==a;b++){let A=o[x+b+a],w=o[x+b+c]*h,T=o[g+b+a],C=o[g+b]*h;r[b]=M*A+y*w+m*T+p*C}return r}},ey=new mi,kf=class extends fh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ey.fromArray(r).normalize().toArray(r),r}},wi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Rm={9728:gn,9729:On,9984:_c,9985:bo,9986:Ar,9987:si},Cm={33071:Yi,33648:so,10497:Ys},mf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ty={CUBICSPLINE:void 0,LINEAR:mr,STEP:pr},gf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ny(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new zi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fi})),i.DefaultMaterial}function Dr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function rs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function iy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function sy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ry(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xf(t.attributes):e=i.indices+":"+xf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+xf(i.targets[n]);return e}function xf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Hf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ay=new Ze,Gf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Q_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Fa(this.options.manager):this.textureLoader=new za(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Dr(r,a,s),rs(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ts.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=mf[s.type],a=zo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Gt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=mf[s.type],l=zo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(M);y||(x=new l(a,p*d,s.count*d/h),y=new fo(x,d/h),t.cache.add(M,y)),m=new po(y,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new Gt(x,c,g);if(s.sparse!==void 0){let p=mf.SCALAR,M=zo[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new M(o[1],y,s.sparse.count*p),w=new l(o[2],b,s.sparse.count*c);a!==null&&(m=new Gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,C=A.length;T<C;T++){let v=A[T];if(m.setX(v,w[T*c]),c>=2&&m.setY(v,w[T*c+1]),c>=3&&m.setZ(v,w[T*c+2]),c>=4&&m.setW(v,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Rm[f.magFilter]||On,h.minFilter=Rm[f.minFilter]||si,h.wrapS=Cm[f.wrapS]||Ys,h.wrapT=Cm[f.wrapT]||Ys,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==gn&&h.minFilter!==On,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new ln(x);m.needsUpdate=!0,f(m)}),t.load(Ts.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),rs(u,o),u.userData.mimeType=o.mimeType||oy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new vo,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new xo,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return zi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let u=s[dt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],xn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,en)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ut);let h=r.alphaMode||gf.OPAQUE;if(h===gf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===gf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Kt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Kt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Kt){let u=r.emissiveFactor;a.emissive=new we().setRGB(u[0],u[1],u[2],xn)}return r.emissiveTexture!==void 0&&o!==Kt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,en)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),rs(u,r),t.associations.set(u,{materials:e}),r.extensions&&Dr(s,u,r),u})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Im(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=ry(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Im(new bt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?ny(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,M=l[d];if(m.mode===wi.TRIANGLES||m.mode===wi.TRIANGLE_STRIP||m.mode===wi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ya(x,M):new Lt(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===wi.TRIANGLE_STRIP?p.geometry=cf(p.geometry,Xa):m.mode===wi.TRIANGLE_FAN&&(p.geometry=cf(p.geometry,Ao));else if(m.mode===wi.LINES)p=new Sa(x,M);else if(m.mode===wi.LINE_STRIP)p=new vr(x,M);else if(m.mode===wi.LINE_LOOP)p=new wa(x,M);else if(m.mode===wi.POINTS)p=new _r(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&sy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),rs(p,r),m.extensions&&Dr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Dr(s,u[0],r),u[0];let f=new ni;r.extensions&&Dr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Eo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ws(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ze;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ba(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,b=f.length;y<b;y++){let A=f[y],w=d[y],T=g[y],C=x[y],v=m[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let _=n._createAnimationTracks(A,w,T,C,v);if(_)for(let S=0;S<_.length;S++)p.push(_[S])}let M=new Na(r,void 0,p);return rs(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ay)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new mo:l.length>1?h=new ni:l.length===1?h=l[0]:h=new gt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),rs(h,r),r.extensions&&Dr(n,h,r),r.matrix!==void 0){let u=new Ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ni;n.name&&(r.name=s.createUniqueName(n.name)),rs(r,n),n.extensions&&Dr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Yn||f instanceof ln)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Qs[r.path]===Qs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Qs[r.path]){case Qs.weights:l=Zi;break;case Qs.rotation:l=Ki;break;case Qs.translation:case Qs.scale:l=ji;break;default:n.itemSize===1?l=Zi:l=ji;break}let h=s.interpolation!==void 0?ty[s.interpolation]:mr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+Qs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Hf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ki?kf:fh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ly(i,e,t){let n=e.attributes,s=new ii;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let h=Hf(zo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,c=new O;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Hf(zo[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Rn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Im(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Vf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return mt.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),rs(i,e),ly(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?iy(i,e.targets,t):i})}var cy=["cars/kora-6e9ac007a5c4c7.bin","cars/1-7cbaf660a601f6.bin","cars/2-0c48bc8c3c627b.bin","cars/3-4ea81eab30633a.bin","cars/4-7153dd04a4b7d0.bin","cars/5-7594544c5b56e0.bin","cars/6-6e7f3ef3611016.bin","cars/7-0489731e81d685.bin","cars/8-7f4062ff32eb1f.bin","cars/9-252ae4e610bb93.bin","cars/10-8f51edbf5e7a97.bin","cars/11-59170a5fc4b0f8.bin","cars/12-c2f166105afb7d.bin","cars/13-746fe4b9ffac41.bin","cars/14-c254b7e14ae1bc.bin","cars/15-2359c65f734a51.bin","cars/16-178770589ff5bd.bin","cars/17-26d6dc094ca913.bin","cars/18-1afa6a9bd57622.bin","cars/19-481369f3056f80.bin","cars/20-81f6797e1c1525.bin","cars/21-fa620a0151884a.bin","cars/22-fcdbe4b136cada.bin","cars/23-3632c85960759c.bin","cars/24-5795eaead6044c.bin","cars/25-d7f717e6796eaa.bin","cars/26-b31a585f83951b.bin","cars/27-e070fc1322ab1f.bin","cars/28-7700c7cfd016dd.bin","cars/29-0a385270804464.bin","cars/30-7d31ad3acb54ff.bin","cars/31-f06b2d4cf12131.bin","cars/32-597fc6ec2fa889.bin","cars/33-5a63ae785810fc.bin","cars/34-fabf87b54e0165.bin","cars/35-10b93c7d1985c0.bin","cars/nami-bb2fd206b73cb7.bin","cars/flint-154d2b2a172871.bin","cars/vale-b8fda46aa005b9.bin","cars/kiri-52ae4187ba2a45.bin","cars/rei-fc98ec0d218957.bin","cars/elden-54081c00d4d39d.bin","cars/ridge-a9c23b37e4197a.bin","cars/torvik-b1ad82de4c6a8b.bin","cars/senka-0b71630bb2f58e.bin","cars/36-428e21a3dda7e5.bin","cars/37-62e80627b6c72d.bin","cars/38-4c6146c5edea4f.bin","cars/39-50486424c092e8.bin","cars/40-a542d5009cd4ad.bin","cars/41-8d5bebb880e095.bin","cars/42-92567f46bdd8de.bin","cars/43-caec7c990f39cb.bin","cars/44-829daed81c6fe3.bin","cars/45-13a65068f4c103.bin","cars/46-dbe7fe335da480.bin","cars/47-d548646dc232e0.bin","cars/48-e59c748a68635d.bin","cars/49-17fa19eac4357c.bin","cars/50-323bb948ca4e12.bin","cars/51-214ca6b8254fc3.bin","cars/52-939204558af286.bin","cars/53-17003acf3d5268.bin","cars/54-2580371dbb73e8.bin","cars/55-2847f208c897e3.bin","cars/56-68efbb4f46e1d1.bin","cars/57-7ede3a00c7f0b5.bin","cars/58-f10817760871a5.bin","cars/59-d07ece7d626004.bin","cars/60-b2406dd9c9b2eb.bin","cars/61-2578322fa69bbd.bin","cars/62-2544531baf6c1d.bin","cars/63-818b4b657c9376.bin","cars/64-d51501fa732282.bin","cars/65-635099215d6a5e.bin","cars/66-8cccab56b4a1a6.bin","cars/67-55d476047886a2.bin","cars/68-5df73bce52452c.bin","cars/69-ebbc0f138c87d7.bin","cars/70-f6462a9852b5ae.bin","cars/71-04ca72527af6d1.bin","cars/nami-grid-f337be152eb218.bin","cars/flint-grid-88efa725dd0b6e.bin","cars/vale-grid-01223c55f22c34.bin","cars/kiri-grid-d8d690509617c6.bin","cars/rei-grid-9425b951d1ed07.bin","cars/elden-grid-382a658bab04fa.bin","cars/ridge-grid-47c3d1211e4728.bin","cars/torvik-grid-3530ca5096c5a1.bin","cars/senka-grid-672843b9a180b0.bin"];var ko=[],hy=new uh,dh=new Map,Za=new Set;async function uy(i){let e=await fetch(cy[i]);if(!e.ok)throw Error("Car unavailable. Reconnect and try again.");let t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=(await hy.parseAsync(t,"")).scene.children[0];n.traverse(s=>{s.geometry&&(s.geometry.userData.fleet=!0)}),ko[i]=n}function Ka(i,e=!1){let t=i+(e?je.length:0);return ko[t]?Promise.resolve():(dh.has(t)||dh.set(t,uy(t).finally(()=>dh.delete(t))),dh.get(t))}function ph(i){return!!ko[i]}function Lm(i){if(Za.delete(i),Za.add(i),Za.size<=4)return;let e=Za.values().next().value;Za.delete(e),ko[e]?.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.map?.dispose(),t.material.dispose())}),ko[e]=null}function fy(i,e){let[t,,,n,s,r,,o]=je[e].z,a=jt(i,-t*.389,0,o-.164),c=lt(1647406,.12,.62),l=lt(1120294,.66,.105),h=lt(15593200,.41,.2),u=(d,g,x,m,p,M,y)=>{Xt(a,new yr(1,20,13),d,g,x,m).scale.set(p,M,y)},f=s-.113;u(c,0,f-.341,-.241,.196,.314,.141),u(h,0,f,-.195,.151,.169,.166),u(l,0,f+.008,-.245,.155,.084,.144),u(h,0,f-.086,-.247,.136,.057,.148);for(let d of[-1,1]){let g=[d*.136,n+.036,r+(e===27?.71:.629)-o+.164],x=[[d*.143,f-.207,-.218],[d*.212,n-.144,-.311],g];hf(a,c,x,.061,16),u(h,...g,.054,.048,.057),hf(a,h,[[d*.072,f-.173,-.31],[d*.084,f-.305,-.38],[d*.047,f-.49,-.328]],.019)}ki(a,!0)}// Player and showroom only. Keep the same PBR light path and draw calls.
// Fine satin-metallic finish under a sharper lacquer highlight. Limit grain
// at distance using the screen-space footprint so it doesn't sparkle in motion.
function finishKora(material) {
  material.vertexColors=true;
  material.metalness=.53;
  material.roughness=.228;
  material.clearcoatRoughness=.105;
  material.envMapIntensity=1.205;
  material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 koraPanel;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nkoraPanel=position;');
    shader.fragmentShader='varying vec3 koraPanel;\n'+shader.fragmentShader.replace(
      '#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      vec3 pK=fract(koraPanel*vec3(137.35,143.92,152.76));
      pK+=dot(pK,pK.yzx+19.19);
      float grainK=fract((pK.x+pK.y)*pK.z)-.5;
      float weightK=1.-smoothstep(.0015,.006,length(fwidth(koraPanel)));
      roughnessFactor+=grainK*weightK*.064;
      diffuseColor.rgb*=1.+grainK*weightK*.075;`);
  };
}

function Ur(i,e,t=!1,n=!1){let s=ko[i+(t?je.length:0)].clone(),r=s.getObjectByName("Coachwork"),o=s.children.filter(d=>d.name.startsWith("Wheel_")),a=new Map;s.traverse(d=>{if(!d.isMesh)return;let g=d.material.name;if(!a.has(g)){let x=d.material.clone();g==="Paint"&&(t&&(x=new zi({metalness:.44,roughness:.248,side:Ut})),t||(x=new Cn({metalness:.56,roughness:.19,clearcoat:1,clearcoatRoughness:.079,envMapIntensity:1.24,side:Ut}),x.name="Paint",i===0&&finishKora(x)),x.color.setHex(Fo[e])),g==="Stop"&&(x.emissiveIntensity=!t&&i===0?.42:1,x.emissive.setRGB(2.5,.014,.02)),g==="Smoke"&&!t&&(x.depthWrite=!1,x.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
 float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
 diffuseColor.a += (gl_FrontFacing ? 0.62 : 0.16)*edge*edge*edge;
 #include <opaque_fragment>`)}),a.set(g,x)}d.material=a.get(g),d.castShadow=g!=="Smoke"&&(d.parent===r||g==="Rubber"),d.receiveShadow=!t&&["Paint","Trim","Rubber","Graphite"].includes(g)});let[c,l,h]=je[i].z;if(n&&[13,23,27].includes(i)&&fy(r,i),lh(s,2.64,2*l+1,.96),!t){lh(s,3.83,2*l+2.6,.58);for(let d of o)lh(s,.63,.86,.87).position.set(Math.sign(d.position.x)*(c-.11),.022,d.position.z)}let u=0;function f(d){if(u===d.count||(u=d.count,d.smack<.39))return;let g=d.hitX,x=d.hitZ,m=Math.abs(x)>l-.27,p=m?-.022*g/c:-.088*Math.sign(g),M=m?-.175*Math.sign(x):0,y=d.smack**2;for(let b of r.children){if(!b.isMesh)continue;b.userData.original||(b.userData.original=b.geometry,b.geometry=b.geometry.clone(),b.geometry.userData={fleet:!1});let A=b.userData.original.attributes.position,w=b.geometry.attributes.position;for(let T=0;T<w.count;T++){let C=A.getX(T),v=A.getY(T),_=A.getZ(T),S=(C-g)**2+1.65*(v-.53)**2+(_-x)**2;if(S>1.05)continue;let E=1+.16*Math.sin(28*v+6*C+5*_),I=y*(1-S/1.05)**2*E;w.setXYZ(T,C+Eo.clamp(w.getX(T)-C+p*I,-.11,.11),v+Math.min(.048,w.getY(T)-v+.035*I),_+Eo.clamp(w.getZ(T)-_+M*I,-.21,.21))}w.needsUpdate=!0}}return{root:s,body:r,wheels:o,damage:f,rotor:a.get("Brakes"),shell:a.get("Paint"),tail:a.get("Stop")}}function Wf(i,e,t,n=128){let s=new ho(n,{type:i.extensions.has("EXT_color_buffer_float")?Zn:yn,generateMipmaps:!0,minFilter:si}),r=new co(.1,2400,s);return r.position.copy(t),r.update(i,e),e.environment=s.texture,s}function Dm(i,e){let t=new vs,n=new Bt(26,1,.08,100);t.background=new we(2371904);let s=jt(t),r=lt(3159104,.64,.4),o=lt(4278094,.17,.68),a=lt(592912,.25,.56),c=un(15726079,6),l=un(16774891,4),h=un(13565728,1.3),u=un(12640255,3),f=jt(s);f.rotation.y=.29,ct(f,a,0,6.2,0,40,.3,36);for(let _=-5;_<=5;_++)ct(f,r,_*3.2,5.85,0,.19,.6,36),_%2===0&&ct(f,c,_*3.2,5.508,0,.17,.035,36);for(let _ of[-1,1]){ct(f,a,_*12,3,0,.3,6,36),ct(f,a,0,3,_*13,28,6,.3);for(let S=-6;S<=6;S++)ct(f,o,S*2.31,2.4,_*12.78,2.29,4.78,.11),ct(f,r,_*11.8,2.56,S*2.22,.11,5.1,2.19);for(let S=0;S<3;S++)ct(f,l,0,2.4+S*.78,-12.65,21,.55,.06);ct(f,u,-11.6,3,0,.12,2.91,21)}for(let _=-8;_<=8;_++){let S=_*1.5;ct(f,a,S,2.82,9,.058,5.64,.17),ct(f,r,S,5.6,8.86,1.48,.44,.45)}ct(f,u,0,3.17,10.5,24,4.67,.06);for(let _=0;_<14;_++)ct(f,a,0,1+_*.329,9.68,24,.148,.31).rotation.x=.26;ct(f,r,0,.395,9,24,.79,.41),ct(f,c,0,.713,8.767,24,.043,.07);for(let _=-1;_<4;_++){let S=_*3.6;ct(f,a,8,2.7,S,.55,5.42,.56),ct(f,r,7.675,2.7,S,.14,5.4,.61),ct(f,c,7.59,2.7,S,.045,5.2,.087),ct(f,o,8.282,2.7,S+1.8,.17,5.4,3.58)}for(let _=0;_<3;_++)ct(f,h,7.95,2.2,1.02+_*.688,.1,1.68,.426).rotation.x=-.43;ct(f,c,7.51,.21,0,.049,.052,19),ct(f,r,0,4.66,0,20,.19,3.9);for(let _ of[-1,1])ct(f,c,0,4.544,_*1.56,18,.06,.413),ct(f,l,_*3.65,4.53,0,.37,.09,3.18);ki(s),s.scale.set(1,1.12,1);let d=(_,S,E,I,P)=>{let U=new Qi(_,S);U.position.set(E,I,P),t.add(U)};t.add(new br(14674431,4806254,.62)),d(16774628,2.25,-4,7,-3),d(13098495,3,2,4,5),d(14543871,.68,2,1,-4);let g=ct(t,lt(3159356),0,-.11,0,30,.2,30);Wf(i,t,Wt(0,1,0),e?128:512),t.environmentIntensity=1.014,g.visible=!1;let x=Bo.ReflectorShader,m={...x,vertexShader:`varying vec2 f;
`+x.vertexShader.replace("vUv =","f=position.xy; vUv ="),fragmentShader:`varying vec2 f;
`+x.fragmentShader.replace(/vec4 base = texture2DProj[^]*?#include <tonemapping_fragment>/,`
 vec2 p=vUv.xy/vUv.w;
 vec2 uv1=fract(f*vec2(361.3,753.2));
 float h=fract(dot(uv1,uv1.yx+33.63)*83.7);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
 vec3 col=vec3(0.);
 float blur=.004+smoothstep(1.,6.,length(f))*.015;
 for(int j=0;j<12;j++){
 float a=2.4*float(j)+grain*6.283;
 col+=min(vec3(2.5),texture2D(tDiffuse,p+vec2(.7*cos(a),sin(a))*blur*sqrt(float(j))*.43).rgb);
 }
 vec2 tile=abs(fract((f+.3)/2.9)-.5);
 float t=smoothstep(.001,.003,min(tile.x,tile.y));
 vec3 concrete=vec3(.064,.078,.099)*(.82+.25*h+.17*grain+.14*sin(f.x*2.+cos(f.y*3.)));
 vec3 result=concrete+col*(.011+.009*grain);
 gl_FragColor=vec4(result*(.52+.48*t),1.);
 #include <tonemapping_fragment>`)},p=new Bo(new mn(36,36),{textureWidth:e?384:1024,textureHeight:e?256:512,shader:m,multisample:0});p.rotation.x=-tt/2,t.add(p);let M,y=.807,b=.16,A,w=y,T=b;function C(_,S){A!==_&&(M&&Lr(M.root),M=Ur(_,S),t.add(M.root),A=_)}function v(_,S,E){let I=1-Math.exp(-26*_);y+=(w-y)*I,b+=(T-b)*I;let P=Math.abs(w-y)+Math.abs(T-b)>15e-5;P||(y=w,b=T);let U=6.75,F=S<=1.1,X=S<=1.5,B=F?Math.max(6.88/S,7.6+4.5*Math.sin(b)):Math.max((X?10.42:9.88)/S,3.92+4.46*Math.sin(b));return n.fov=2*Math.atan(B/(2*U))*180/tt,n.position.set(-Math.sin(y)*U*Math.cos(b),.64+U*Math.sin(b),-Math.cos(y)*U*Math.cos(b)),n.lookAt(0,.64,0),n.setViewOffset(S*1e3,1e3,-S*(F?0:X?174:155),F?141:E==="drive"?-13:14,S*1e3,1e3),i.render(t,n),P}return{scene:t,setCar:C,render:v,spin(_,S){w+=_,T=pe(T+S,.045,.67)},paint(_){M.shell.color.setHex(_)}}}function dy(){let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d");e.fillStyle="black",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";function t(c,l,h,u,f,d=!1){e.font=(d?"bold ":"900 ")+u+"px Arial, sans-serif",d?(e.lineWidth=2.8,e.strokeText(c,l,h,f)):e.fillText(c,l,h,f)}function n(c,l){e.lineWidth=l,e.beginPath();for(let h=0;h<c.length;h+=2)e.lineTo(c[h],c[h+1]);e.stroke()}function s(c,l,h,u){e.save(),e.translate(c%4*512+8,Math.floor(c/4)*512+8),e.scale(496/l,496/h),e.fillStyle=e.strokeStyle="white",e.lineJoin="round",e.lineCap="round",u(),e.restore()}let r=["VECTOR","RAMEN BAR","SKYLINE","HYPER MART","NIGHT OWL","NOVA CLUB","ARCADE","MOTO LAB"];for(let c=0;c<8;c++)s(c,600,124,()=>{if(e.lineWidth=3,e.strokeRect(5,5,590,114),c%2===0)for(let l=0;l<3;l++){let h=22+l*23;n([h,91,h+34,33],12)}else{e.lineWidth=5,e.beginPath(),e.arc(65,62,40,0,zn),e.stroke();for(let l=-1;l<=1;l++)n([45,62+12*l,85,62+12*l],5)}t(r[c],350,67,80,441,c===2||c===6)});let o={N:[[24,22,76,22,47,52,20,64],[49,10,50,22],[50,50,50,90],[61,53,82,70]],E:[[19,34,80,34],[59,11,59,84,42,81],[55,35,36,60,14,71]],n:[[20,21,40,32],[19,81,49,71,68,54,82,29]],A:[[15,20,85,20,64,46],[50,37,46,64,24,85]],R:[[16,34,81,34,74,74,65,85,51,82],[51,12,47,47,39,65,19,82]],D:[[37,10,37,89],[37,37,72,56],[61,11,68,21],[77,8,84,17]],X:[[15,50,85,50]],L:[[24,15,76,15],[13,40,82,40,69,67,41,86]],M:[[72,13,56,46,39,69,15,86],[27,30,56,48,80,72]]};["NEn","ARXD","LXMn","HOTEL","CLUB","","","OPEN"].forEach((c,l)=>s(8+l,120,430,()=>{if(c)if(e.lineWidth=3,e.strokeRect(4,4,112,422),l<3)for(let h=0;h<c.length;h++){e.save(),e.translate(10,(430-c.length*100)/2+h*100);for(let u of o[c[h]])n(u,8);e.restore()}else for(let h=0;h<c.length;h++)t(c[h],60,218+(h-(c.length-1)/2)*78,72,90)}));for(let c=0;c<2;c++)s(13+c,300,480,()=>{e.fillStyle="black",e.fillRect(0,0,300,480),e.fillStyle="white",e.lineWidth=3,e.strokeRect(5,5,290,470),t(c?"ORBIT":"SYNTH",150,54,61,260,!0);for(let l=0;l<12;l++)e.lineWidth=2+l*.27,e.beginPath(),e.ellipse(150,219,112-l*3,126-l*8,l*.26,0,Math.PI*2),e.stroke();t(c?"LUNAR  /  07":"LIVE  +  03",150,394,33,244),t(c?"S P A C E   T R A V E L":"E L E C T R O   F M",150,437,17,242)});let a=new _s(i);return a.anisotropy=4,a}var py=`
 attribute vec2 kind;
 varying vec2 uv0;
 varying vec3 dims,tint,normal0,pos;
 varying vec2 tag;
 void main(){
   dims=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   tag=kind;uv0=uv;tint=instanceColor;normal0=normal;
   vec4 pt=modelMatrix*instanceMatrix*vec4(position,1.);
   pos=pt.xyz;
   gl_Position=projectionMatrix*viewMatrix*pt;
 }`;function Xf(i,e,t,n,s){let{at:r,len:o,width:a,endless:c}=i,l=oi(30667),h=dy(),u={value:0},f={value:new we(5073022)},d=new Dt({vertexShader:py,fragmentShader:gy,uniforms:{clockTime:u,letters:{value:h},mist:f,openWorld:{value:!!i.open}}}),g=1582382,x=3754325,m=2307649,p=13300991,M=[2290927,16724892,4769535,16017919,6422486,16731527,9534207,2613503,16755527],y=W=>Math.floor(W*l()),b=W=>W[y(W.length)],A=(W,re)=>new we(W).multiplyScalar(re),w=new Map,T,C,v,_=new gt;function S(W,re,Q,k,G,Z,ae,ue,Ee,Ve=0,N=0,Qe=0){_.position.set(re,Q,k),_.scale.set(G,Z,ae),_.rotation.set(Qe,ue,N,"YXZ"),_.updateMatrix(),W.push([_.matrix.clone(),Ee,Ve,l()])}function E(W){let re=Math.floor(W/90);w.has(re)||w.set(re,[[],[],[]]),[v,T,C]=w.get(re)}let I=[];function P(W,re,Q,k,G=0){I.push([W.x,W.y,W.z,re,Q,k,G,l()])}function U(W,re){let Q=r(W,re*a),k=Math.cos(Q.h),G=Math.sin(Q.h);function Z(ue,Ee,Ve=0){return{x:Q.x+k*ue*re-G*Ve,y:Q.y+Ee,z:Q.z+G*ue*re+k*Ve}}function ae(ue,Ee,Ve,N,Qe,oe,fe,ge,We=0,ve=0,He=0,Re=0){let Ge=Z(Ee,Ve,N);S(ue,Ge.x,Ge.y,Ge.z,Qe,oe,fe,-Q.h+He,ge,We,ve*re,Re)}return{B:(...ue)=>ae(T,...ue),D:(...ue)=>ae(C,...ue),H:(...ue)=>ae(v,...ue),pt:Z}}let F=i.open?i.streets.length:Math.round(o/110),X=o/F,B=X/6;if(!i.open)for(let W of[-1,1]){let re=new Dt({side:Ut,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;
     void main(){
       vec2 m=vec2(max(0.,q.x*3.-1.)*.28+max(0.,q.x*3.-2.)*6.44,q.y*${o}.0);
       vec2 f=fract(m*vec2(1.45,.82));
       vec3 c=m.x<.29?vec3(.128,.167,.19):vec3(.032,.049,.063);
       c*=.56+.44*smoothstep(.0,.03,min(f.x,f.y));
       c+=vec3(.031,.048,.057)*pow(.5+.5*sin(m.y*.7),3.);
       c+=mix(vec3(.005,.031,.063),vec3(.062,.001,.019),.5+.5*sin(.281*m.y))*smoothstep(.22,3.,m.x);
       c*=1.-.67*smoothstep(2.8,5.1,m.x);
       gl_FragColor=vec4(c,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
     }`});ns(e,re,3,Math.ceil(o/2),(Q,k,G)=>{let Z=[.24,.24,.52,7.24][G],ae=r(k*o,W*(a+Z));return[ae.x,ae.y+(G?.174:-.2),ae.z]})}for(let W=0;W<F*6;W++){let re=i.open?Math.floor(W/6)*126+26.6+W%6*18.2:(W+.5)*B;E(re);for(let Q of[-1,1]){let{H:k,B:G,D:Z,pt:ae}=U(re,Q),ue=oe=>{if(i.open)return 18.2;let fe=r(re-B*.5,Q*(a+oe)),ge=r(re+B*.5,Q*(a+oe));return Math.hypot(fe.x-ge.x,fe.z-ge.z)},Ee=i.open?W%6===5:W%6===3,Ve=Q>0?1:0;if(i.open&&Ee)continue;let N=b(M),Qe=b([2438983,1584186,3029315,2434617,1520968]);if(W%2===Ve&&(!i.open||W%6===2||W%6===3)){let oe=32+l()**1.7*118,fe=29+l()*12,ge=pe(ue(fe)*1.68,10,39);k(fe,oe*.5-4,0,19,oe,ge,Qe,1),k(fe,oe-1.4,0,14,6,ge*.8,x,1),k(fe,oe+6,0,.32,11,.32,x),k(fe,oe+11.6,0,.49,.49,.49,A(16727098,3),3)}if(Ee){G(1,3.38,6,.14,6.68,.14,x),G(-.48,6.52,6,3,.12,.14,x),G(-1.47,6,6,.51,1.48,.39,g);for(let oe=0;oe<3;oe++)G(-1.47,6.48-.48*oe,6.21,.29,.29,.06,oe===2?A(2555859,3):2693924,3);G(1,4.39,6.11,2.06,.67,.12,3596781,4);for(let oe=0;oe<6;oe++)Z(8.7+1.4*oe,.12,0,.66,.14,4.3,x)}else{let oe=4.7+l()*.82,fe=pe(ue(oe)-.76,11.6,20),ge=fe*.5,We=14+l()**1.9*52;k(oe+5.5,(We+5.1)*.5,0,11,We-5.1,fe,Qe,1),k(oe+6,We+1.01,0,8,2.2,fe*.74,m),k(oe+5.42,We,0,11.44,.45,fe+.24,x),k(oe+5.5,2.16,0,10.91,6.54,fe,g);for(let q of[-ge+.18,ge-.18])G(oe-.1,We*.5,q,.45,We,.53,m);if(W%3===Ve)for(let q=0;q<4;q++){let Ie=6+q*3.35;G(oe-.52,Ie,0,1.31,.26,fe-.54,x),Z(oe-1.11,Ie+.52,0,.077,.82,fe-.52,g),Z(oe-1.13,Ie+.98,0,.082,.08,fe-.47,x)}else{for(let q of[-.29,0,.29])G(oe-.13,We*.5+2.7,fe*q,.35,We-5.4,.21,x);l()<.5&&G(oe-.27,12,ge-.51,.15,12,.16,A(N,1.74),3)}let ve=(W*5+Ve*4+Math.floor(W/6)*3)%8,He=Math.min(7.5+ve*.47,fe*.69),Re=ve===1||ve===4,Ge=ve===7||ve===0,D=(ve%3-1)*fe*.24,R=Re?16756331:ve===3?p:N;if(G(oe-.1,1.65,0,.25,2.88,fe-1.04,A(R,Re?.56:.42),2),G(oe-.29,1.43,D,.17,2.58,2.14,g),G(oe-.4,1.5,D,.13,2.26,1.81,A(p,.32),2),Z(oe-.48,1.46,D,.08,2.46,.08,x),Z(oe-.51,1.3,D+.14,.07,.48,.048,p),Ge)for(let q of[-1,1])Math.abs(q*fe*.275-D)>3&&G(oe-.51,1.65,q*fe*.275,.35,2.95,fe*.39,x,3.5);else if(Re){G(oe-.58,.62,0,.32,.91,fe-1.3,g);for(let q=-4;q<=4;q++)Z(oe-1.23,2.87,q*1.25,.17,.53,1.22,q%2?9911362:9919306),Z(oe-1.35,2.33,q*1.25,.19,.38,.19,A(16748869,2.3),3);Z(oe-1.11,1.13,-3,1.32,.11,3.6,m);for(let q=0;q<3;q++)Z(oe-1.84,.5,-4+q,.33,.81,.39,x)}else if(ve===5||ve===6)for(let q of[-1,1])G(oe-.47,1.6,q*fe*.364,.46,2.84,1.63,g),G(oe-.73,1.63,q*fe*.364,.12,2.45,1.47,N,17+q*.5+.5);G(oe-.5,4.34,0,1.25,2.24,fe-.18,m),G(oe-1.18,4.32,(ve%3-1)*.92,.17,Re?1.53:2.01,He,N,4+ve),G(oe-.93,3.18,0,2.17,.23,fe,x),G(oe-1.99,3.15,0,.066,.069,fe-.12,A(N,2.24),3);for(let q of[-.4,-.18,.04,.33,.44])Z(oe-.27,1.68,fe*q,.35,3.2,.17,x),Z(oe-1.56,3.04,fe*q,.28,.064,.53,A(p,2.7),3);let H=ge-1.93,ee=b(M.slice(0,8)),le=5+l()*3.4;if(l()>.1){let q=ve===1?10:ve===6?9:b([8,9,11,12,15]);G(oe-1.62,5.82+le*.5,H,le*.288+.16,le+.26,.4,g),G(oe-1.62,5.82+le*.5,H+.22,le*.288,le,.11,ee,q+4);for(let Ie of[6.1,5.54+le])Z(oe-.36,Ie,H,.99,.14,.15,x);P(ae(oe-1.62,5.82+le*.5,H+.35),le*1.5,ee,.072)}if((W+Ve*3)%4===1&&(G(oe-1.3,12.32,0,.39,11.6,7.43,g),G(oe-1.54,12.32,0,.16,11.38,7.16,b([16725144,2424790,13583871]),17+y(2))),(W%3===1||W%5===Ve)&&D>=0&&(Z(oe-1,1.29,-ge+1.73,1.15,2.25,1.46,m),Z(oe-1.6,1.65,-ge+1.73,.12,1.18,1.22,A(p,2.2),2),Z(oe-1.61,.61,-ge+1.73,.12,.29,.95,528152),Z(oe-1.61,.9,-ge+2,.12,.1,.25,A(ee,2),3)),!n){for(let q=0;q<3;q++){Z(oe-.41,6.6+1.49*q,-ge+1.2,.97,.83,1.65,x);for(let Ie=0;Ie<3;Ie++)Z(oe-.92,6.4+1.49*q+Ie*.18,-ge+1.2,.073,.096,1.41,g)}for(let q=0;q<2;q++)Z(oe-.32,6.7,-ge+.28+q*.22,.13,13.2,.12,x)}P(ae(oe-1.76,3.65,.02),8.8,N,.104)}for(let oe of[-6,0,6])Z(.67,.62,oe,.115,1.02,.115,x),Z(.67,.97,oe,.12,.13,.12,A(p,.82),3);if(W%2===Ve&&(G(1.25,3.45,0,.146,6.89,.146,x),Z(1.25,.71,0,.31,1.2,.31,g),G(.06,6.97,0,2.58,.118,.156,x,0,-.16),G(-1.79,7.14,0,1.55,.164,.49,x),G(-1.81,7.02,0,1.45,.089,.39,A(p,6),3),P(ae(-1.76,6.96),6.2,p,.4),P(ae(-1.81,4.16),6.1,p,.104,2)),(W+Ve)%4===1){Z(.96,.192,3.2,.95,.06,1.72,g);for(let oe=0;oe<9;oe++)Z(.96,.232,2.51+oe*.17,.84,.035,.061,x);P(ae(.96,1.72,3.22),4.1,p,.57,1)}}if(W%6===2&&!n)for(let Q=0;Q<3;Q++)for(let k=0;k<8;k++){let{D:G}=U(re,1),Z=-a+(k-3.5)*(a+5)/4,ae=(k-3.5)*.23;G(Z,10+(k-3.5)**2*.117+Q*.18,1+Q*.83,(a+5)/4+.18,.037,.037,g,0,Math.atan2(ae,(a+5)/4))}if(W%24===9){let{B:Q}=U(re,1);Q(-a,10.56,0,64,1.44,10,m);for(let k of[-5,5])Q(-a,11.42,k,65,.92,.24,x),Q(-a,11.74,k+.14,65,.08,.07,A(5500159,2.1),3),Q(-a,9.79,k*.75,26,.085,.26,A(p,2.7),3);for(let k of[-1,1])Q(k*(a+2)-a,5.12,0,1.52,10.1,2.29,x);for(let k=-4;k<=4;k++)Q(-a+k*2,9.73,0,.41,.43,9.79,g)}}function j(W,re,Q){if(!W.length)return;let k=new Ct,G=[],Z=new on(k,d,W.length);W.forEach(([ae,ue,Ee,Ve],N)=>{Z.setMatrixAt(N,ae),Z.setColorAt(N,new we(ue)),G.push(Ee,Ve)}),k.setAttribute("kind",new Bi(new Float32Array(G),2)),Z.layers.enable(1),Q&&(Z.userData.distance=Q),re.add(Z)}for(let[W,re]of w)re.forEach((Q,k)=>{let G=e.children.length;j(Q,e,i.open?[0,n?235:350,n?85:135][k]:[410,n?140:226,n?56:99][k]),e.children.length>G&&(e.children[G].userData.s=W*90+45)});let se=[];if(i.open)for(let W=-8;W<8;W++)for(let re=-9;re<9;re++){let Q=W*63+31.5,k=re*63+31.5,G=Math.hypot(Q,k);if(G>562||l()<.24)continue;let Z=Math.max(Math.abs(Q),Math.abs(k))<252;if(Z){if(W%2===0||re%2===0)continue;Q-=31.5,k-=31.5}else if(zt({x:Q,z:k}))continue;let ae=46+(1-G/810)*(65+l()**2*252),ue=Z?21:22+l()*17,Ee=b([1714489,2374994,3359571,2109509]);S(se,Q,ae*.5-1,k,ue,ae+2,ue*.9,0,Ee,1),S(se,Q,ae+5,k,ue*.72,10,ue*.63,0,x,1),l()<.44&&(S(se,Q,ae+21,k,.72,22,.72,0,x),S(se,Q,ae+32,k,.96,1.53,.96,0,A(16728385,4),3))}else for(let W=0;W<234;W++){let re=W*2.39996,Q=213+l()*407,k=Math.cos(re)*Q,G=Math.sin(re)*Q,Z=45+l()**1.92*267,ae=16+l()*33;S(se,k,Z*.5-18,G,ae,Z,ae*.9,re,1714489,1),W%3===0&&(S(se,k,Z-11,G,ae*.68,22,ae*.62,re,x,1),S(se,k,Z+12,G,.72,26,.72,re,x),S(se,k,Z+25,G,.96,1.53,.96,re,A(16728385,4),3))}j(se,t);let z=my(e,s,I,u,n),ie=[];for(let W=0;W<7;W++){let re=jt(s),Q=[],k=(G,Z,ae,ue,Ee,Ve,N,Qe=0)=>S(Q,G,Z,ae,ue,Ee,Ve,0,N,Qe);k(0,0,0,2.22,.67,4.61,x),k(0,.49,.22,1.87,.59,2.85,g);for(let G of[-1,1])k(G*.84,.04,2.34,.53,.21,.11,A(16722503,4),3),k(G*.84,.04,-2.34,.53,.21,.11,A(p,5),3),k(G*1.21,-.16,.31,.44,.49,2.86,m),k(G*1.21,-.43,.31,.26,.04,2.67,A(4190207,3),3);if(j(Q,re),W%2&&!n){let G=new Dt({transparent:!0,depthWrite:!1,blending:Es,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
       void main(){
         float intensity=pow(st.y,2.)*.098;
         gl_FragColor=vec4(.31,.72,1.,intensity);
       }`}),Z=new Lt(new Bn(.31,3.4,18,18,1,!0),G);Z.position.set(0,-5.4,-9.47),Z.rotation.x=1.012,re.add(Z)}ie.push(re)}return{period:X,update(W,re,Q,k,G){u.value=Q,z(W,k,Q);for(let Z of G)if(Z.visible)for(let ae of Z.children){let ue=ae.userData.distance;if(!ue)continue;if(i.open){ae.boundingSphere||ae.computeBoundingSphere();let Ve=ae.boundingSphere.center;ae.visible=Math.hypot(Ve.x-W.position.x,Ve.z-W.position.z)<ue+78;continue}let Ee=ae.userData.s-Z.position.z-re;c||(Ee=Tt(Ee+o*.5,o)-o*.5),ae.visible=Ee>=-68&&Ee<ue+50}ie.forEach((Z,ae)=>{let ue=ae%2?1:-1,Ee=Tt(ae*57+Q*ue*(11+ae)-re,o/Math.round(o/350))-60,Ve=r(re+Ee,Math.sin(ae*37+Q*.42)*7);i.open&&(Ve={x:(ae%5-2)*126,z:Tt(ae*89-Q*ue*15,620)-310,h:0},Ee=120),Z.position.set(Ve.x,15+3.6*ae+Math.sin(Q+ae),Ve.z),Z.rotation.y=-Ve.h+(ue===-1?tt:0),Z.visible=Ee>0&&Ee<277&&k>.5,Z.scale.setScalar(Math.min(1,Math.max(0,277-Ee)*.04))})},dispose(){h.dispose()}}}function my(i,e,t,n,s){let r=new mn,o=new Dt({uniforms:{t:n},transparent:!0,blending:Es,depthWrite:!1,vertexShader:`
     attribute vec3 data;
     varying vec2 q;
     varying vec3 rgb;
     varying vec2 fx;
     void main(){
       q=uv*2.-1.;fx=data.yz;
       vec4 p=modelViewMatrix*instanceMatrix[3];
       rgb=instanceColor*data.x*(1.-smoothstep(23.,149.,-p.z));
       p.xy+=q*instanceMatrix[0][0]*.5;
       gl_Position=projectionMatrix*p;
     }`,fragmentShader:`
     varying vec2 q,fx;varying vec3 rgb;uniform float t;
     float n(vec2 p){return fract(sin(dot(p,vec2(53.52,12.34)))*4325.3);}
     float smoke(vec2 p){
       vec2 f=fract(p),a=f*f*(3.-2.*f),b=floor(p);
       return mix(mix(n(b),n(b+vec2(1,0)),a.x),mix(n(b+vec2(0,1)),n(b+1.),a.x),a.y);
     }
     void main(){
       float d=dot(q,q),a=0.;
       if(fx.x<.5){
         a=pow(max(0.,1.-length(q)),3.)+.55*exp(-d*62.)+.47*exp(-abs(q.y)*43.-abs(q.x)*4.);
       }else if(fx.x<1.5){
         float h=.5+.5*q.y;
         vec2 p=vec2(q.x+sin(q.y*4.+t*1.2)*h*.26,q.y-t*.63)*3.52+fx.y*71.;
         float f=smoke(p)*.59+smoke(p*2.21)*.26+smoke(p*5.)*.15;
         a=smoothstep(.14,.76,f)*smoothstep(.03,.25,h)*(1.-smoothstep(.22,.97,h));
         a*=1.-smoothstep(.01,.13+h*.95,abs(q.x+h*h*.42+f*.26-.13));
       }else{
         float h=(1.-q.y)*.5;
         a=(1.-smoothstep(.02,.19+h*.81,abs(q.x)))*(1.-h)*smoothstep(.018,.12,h);
       }
       gl_FragColor=vec4(rgb*a,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
     }`}),a=new on(r,o,t.length),c=[];t.forEach(([f,d,g,x,m,p,M,y],b)=>{a.setMatrixAt(b,new Ze().makeScale(x,x,x).setPosition(f,d,g)),a.setColorAt(b,new we(m)),c.push(p,M,y)}),r.setAttribute("data",new Bi(new Float32Array(c),3)),a.renderOrder=3,i.add(a);let l=s?600:1900,h=oi(4432),u=new on(new mn,new Dt({transparent:!0,depthWrite:!1,blending:Es,uniforms:{t:n,alpha:{value:0},height:{value:0}},vertexShader:`
     uniform float t,height,alpha;
     varying float power;
     varying vec2 v;
     void main(){
       vec3 p=instanceMatrix[3].xyz;
       float m=p.x*.02;
       p.y=mod(p.y-t*(14.+m*8.),14.)+height;
       p.xz=mod(p.xz+vec2(t*1.7,0.)-cameraPosition.xz+18.,36.)-18.+cameraPosition.xz;
       float d=length(cameraPosition-p);
       power=alpha*(1.-smoothstep(9.,18.,d))*smoothstep(1.,4.,d)*(.15+.82*m);
       p.y+=position.y*.365;p.x+=position.y*-.046;
       vec4 pos=viewMatrix*vec4(p,1.);
       pos.x+=position.x*max(.009,d*.0017);
       v=uv;
       gl_Position=projectionMatrix*pos;
     }`,fragmentShader:`
     varying float power;
     varying vec2 v;
     void main(){
     gl_FragColor=vec4(.55,.77,.91,power*(1.-abs(v.x*2.-1.))*v.y*.37);
     }`}),l);for(let f=0;f<l;f++)u.setMatrixAt(f,new Ze().makeTranslation(h()*36,h()*14,h()*36));return u.frustumCulled=!1,u.renderOrder=6,e.add(u),(f,d)=>{u.visible=d>.001,u.material.uniforms.alpha.value=d,u.material.uniforms.height.value=f.position.y-2.4}}function Um(i,e){let t=new vn(e?336:672,e?192:384,{type:!e&&i.extensions.has("EXT_color_buffer_float")?Zn:yn}),n=new Bt,s=new Ze,r=Wt(),o=Wt(),a=Wt();return n.layers.set(1),{projection:s,texture:t.texture,draw(c,l,h){r.set(-Math.sin(h.h)*Math.sin(h.g),Math.cos(h.g),Math.cos(h.h)*Math.sin(h.g)),o.set(h.x,h.y,h.z),n.position.copy(l.position).sub(o).reflect(r).add(o),l.getWorldDirection(a).reflect(r),n.up.set(0,1,0).applyQuaternion(l.quaternion).reflect(r).negate(),n.lookAt(a.add(n.position)),n.aspect=l.aspect,n.fov=l.fov+8,n.far=510,n.updateProjectionMatrix(),n.updateMatrixWorld(),s.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let u=i.getRenderTarget(),f=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,i.setRenderTarget(t),i.render(c,n),i.setRenderTarget(u),i.shadowMap.autoUpdate=f},dispose(){t.dispose()}}}var gy=`
 uniform sampler2D letters;
 uniform float clockTime;
 uniform vec3 mist;
 uniform bool openWorld;
 varying vec2 uv0,tag;
 varying vec3 dims,tint,normal0,pos;
 float rnd(vec2 p){
   vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
   a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
 }
 void main(){
   float dist=distance(cameraPosition,pos);
   float type=tag.x,seed=tag.y;
   vec2 size=vec2(abs(normal0.x)>.5?dims.z:dims.x,dims.y);
   vec2 unit=uv0*size;
   vec3 col=tint;
   if(type<.5){
     col*=.45+.4*abs(normal0.z)+max(normal0.y,0.)*.89;
   }else if(type<1.5){
     // Stepped office blocks with floors, mullions, blinds and lit suites.
     vec2 cells=uv0*max(vec2(1.),floor(size/vec2(1.15+seed*.83,3.45)));
     vec2 f=fract(cells),idx=floor(cells);
     float room=rnd(floor(idx*vec2(.25,1.))+seed);
     float lamp=rnd(idx+seed);
     float floorLight=rnd(vec2(idx.y,seed));
     float edge=step(.079,f.x)*step(.21+.21*seed,f.y)*step(f.y,.92);
     float sky=smoothstep(-3.,61.,pos.y);
     float glass=.15+.7*edge+.39*lamp*edge;
     col*=glass*(.38+.69*sky)+.33*(1.-smoothstep(.015,.04,abs(f.y-.12)));
     col+=vec3(.019,.046,.069)*sky*glass*(.4+.55*sin(unit.x*.23+seed*30.));
     vec3 hue=mix(vec3(.23,.61,.92),vec3(.84,.62,.47),step(.83,room));
     float lit=step(.77,room*.7+floorLight*.3+.12*lamp);
     col+=hue*edge*lit*(.036+.4*lamp*lamp)*(.56+step(.75,f.y))*(.48+.53*sky);
     if(seed>.63)col+=vec3(.026,.18,.26)*step(.969,floorLight)*step(f.y,.06);
     if(abs(normal0.y)>.5)col=tint*.31;
   }else if(type<2.5){
     // Lit interiors behind glass, shelving and a line of recessed ceiling fixtures.
     vec2 b=fract(unit*vec2(.79,1.));
     float panes=step(.047,b.x);
     vec2 shelf=unit*vec2(8.1,3.4);
     float goods=rnd(floor(shelf)+seed);
     float rack=step(.21,fract(shelf.y))*step(fract(shelf.y),goods)*step(uv0.y,.51);
     float blinds=smoothstep(.69,.78,uv0.y)*step(.4,fract(unit.y*16.));
     float shop=.46+.54*rnd(vec2(floor(unit.x*.54),seed));
     col=vec3(.004,.012,.018)+tint*(.034+.63*pow(uv0.y,3.)+.33*rack*goods);
     col+=mix(tint,vec3(.56,.73,.88),.64)*step(.811,uv0.y)*step(uv0.y,.849)*step(.2,b.x)*step(b.x,.82);
     col+=tint*.23*step(.576,uv0.y)*step(uv0.y,.595);
     col+=vec3(.019,.04,.05)*smoothstep(.4,.82,sin(unit.x*4.+seed*9.));
     col*=panes*shop*(.19+.81*step(.14,uv0.y))*(1.-.32*blinds)+.026;
     if(size.x<.3||abs(normal0.y)>.5)col=vec3(.009);
   }else if(type>3.4&&type<4.){
     col*=.36+.2*sin(unit.y*42.)+.51*uv0.y;
     col*=.57+.43*step(.06,fract(unit.x*.42));
   }else if(type>=4.){
     float i=type-4.;
     vec2 xy=(vec2(mod(i,4.),3.-floor(i/4.))+.016+uv0*.968)*.25;
     float light=texture2D(letters,xy).r;
     bool ad=i==13.||i==14.;
     float scan=fract(uv0.y-clockTime*.32-seed);
     float energy=ad?.68+.61*smoothstep(.63,1.,scan):1.;
     if(ad)col=mix(col,vec3(.12,.66,.99),uv0.y);
     col=vec3(.006,.012,.025)+col*(.039+light*2.55)*energy+light*light*.16;
     if(size.x<.24||abs(normal0.y)>.5)col=tint*.031;
   }
   float veil=1.-exp(-dist*(openWorld?.00068+.0000013*dist:.00067+.000011*dist));
   vec3 air=mist*(.65+.43*smoothstep(0.,68.,pos.y));
   col=mix(col,air,veil);
   gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`;function xy(i){let e=["ROAST   &   CO.","PROVISIONS","MERCATO","PIZZERIA","THE   RECORD   ROOM","BAKERY","BAY   SURF","MARINA   CLUB","EASTPORT","EXPRESS   FREIGHT","RIDGELINE","SUMMIT   LODGE","OCTANE   98","APEX   MOTORSPORT","BAY   GRAND   PRIX","NORTHSTAR"],t=["#763621","#22594f","#cb3929","#9a2d22","#192132","#185e80","#e05d21","#145473","#bf4222","#154667","#163c37","#54392f","#e84a1e","#15213a","#136179","#3d285b"],n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d"),r=[],o=[],a=[];return e.forEach((c,l)=>{s.save(),s.translate(l%2*512,Math.floor(l/2)*128),s.fillStyle=t[l],s.fillRect(0,0,512,128),s.fillStyle=l>11?"#ffdf66":"#fff1ce",s.fillRect(15,10,482,3),s.fillRect(15,115,482,3),s.textAlign="center",s.textBaseline="middle",s.font=l<6?"bold 64px Georgia":"italic 900 72px Arial",s.fillText(c,256,67,456),s.restore()}),{add(c,l,h,u,f){let d=r.length/3;for(let g of[0,1])for(let x of[0,1]){let m=be(c,(x-.5)*h);r.push(m.x,Ot(c.x,c.z)+l+(g-.5)*u,m.z),o.push((f%2+.005+.99*x)/2,1-(Math.floor(f/2)+.015+.97*(1-g))/8)}a.push(d,d+1,d+2,d+2,d+1,d+3)},finish(){let c=new _s(n);c.colorSpace=en,c.anisotropy=4;let l=new Kt({map:c});l.addEventListener("dispose",()=>c.dispose());let h=new bt;h.setAttribute("position",new Ke(r,3)),h.setAttribute("uv",new Ke(o,2)),h.setIndex(a),Xt(i,h,l)}}}function vy(i,e){let a=lt(15788760,.16),c=un(16764545,2.6),l=lt(14830385,.32),h=jt(i,-790,0,787);h.rotation.y=-1.11;let u=jt(h,0,34,0),f=jt(h);ct(f,a,0,-.19,0,65,1.5,19);for(let A of[-1,1]){for(let w of[-1,1])ct(f,l,7.6*A,17,4*w,1.32,37.3,1.46).rotation.z=A*.425;Xt(u,new yo(28,.43,6,72),a,0,0,A*1.63),Xt(u,new yo(26,.17,5,72),c,0,0,A*1.63);for(let w=0;w<12;w++)ct(u,a,0,0,A*1.63,.15,56,.18).rotation.z=w*tt/12}let d=Xt(f,new Bn(2.6,2.6,11,20),l,0,34,0);d.rotation.x=tt/2;let g=new on(new Ct,lt(16777215,.15),72),x=new gt;for(let A=0;A<24;A++)g.setColorAt(A*3,new we([14830385,2465724,15905590][A%3])),g.setColorAt(A*3+1,new we(2308688)),g.setColorAt(A*3+2,new we(15788760));h.add(g),g.boundingSphere=new Rn(new O(0,34,0),33),ki(f,!0,!0),ki(u);let m={x:-1335,z:796,h:0};e(m,-1,19,9,16,6511956,"rock");for(let A=0;A<7;A++)e(m,3.6+A*4,5-A*.28,4.08,5-A*.28,A%2?14830385:15788760,"round");e(m,30,5,1.28,5,2308688,"round"),e(m,32.4,2.68,3.7,2.68,16768143,"round","lit"),e(m,35.5,4.16,3.49,4.16,14830385,"canopy");for(let A=0;A<13;A++){let w={x:-1930+A*132,z:864+A*79%153,h:A*2.4};zt(w)||(e(w,-1,3.5,1.55,12,A%2?2308688:15788760),e(w,6.5,.13,15,.13,2308688),e(w,6.84,.18,13,5.88,A%4?15788760:15905590,"canopy"))}let p={x:-1050,z:-555,h:0};e(p,17,13,36,13,11762769);for(let A of[8,21,34,44])e(p,A,14.5,1.24,14.5,15788760);for(let A=0;A<4;A++){let w={...p,h:A*tt/2};for(let T of[-5,5])e(be(w,5,T),39,2.1,10,2.1,13806720);e(be(w,6.55),27.5,.18,8.8,8.8,15788760),e(be(w,6.69),29,.16,3.45,.38,2308688),e(be(w,6.69,1.15),27.5,.18,.38,2.5,2308688)}e(p,53,10.3,18,10.3,3695703,"spire");let M={x:422,z:-520,h:0};for(let A=0;A<4;A++){let w=42-7*A;e(M,24+A*49,w,51,w,9483716,"box","window"),e(M,49+A*49,w+1,2,w+1,15788760);for(let T of[-1,1])for(let C of[-1,1])e(be(M,T*w*.49,C*w*.49),24+A*49,1.24,51,1.24,15788760)}e(M,216,1.2,40,1.2,2308688),e(M,236,1.7,2,1.7,14830385,"box","lit");let y=[];for(let[A,w]of[[720,-950],[840,-1040],[960,-986],[1300,-1070],[1400,-1360],[-298,-1470],[-85,-1380],[105,-1460]]){let T={x:A,z:w,h:0};if((zt(T)?.d??100)<45)continue;e(T,35,1.87,81,1.87,15788760,"round"),e(T,75,5,5,9,15788760);let C=jt(i,A,Ot(A,w)+75,w+5);for(let v=0;v<3;v++){let _=v*zn/3;ct(C,a,-Math.sin(_)*16,Math.cos(_)*16,0,2,32,.77).rotation.z=_,ct(C,l,-Math.sin(_)*32,Math.cos(_)*32,0,1.86,3,.79).rotation.z=_}ki(C),y.push(C)}function b(A,w){if(y.forEach((T,C)=>T.rotation.z=C*1.53+A*(.56+.031*C)),!(w&&h.position.distanceToSquared(w.position)>2600**2)){u.rotation.z=A*.081;for(let T=0;T<24;T++){let C=T*zn/24+u.rotation.z,v=Math.cos(C)*28,_=Math.sin(C)*28+34;for(let S=0;S<3;S++)x.position.set(v,_+S*.94-1.81,0),x.scale.set(3.2,S===2?.23:1,3.45),x.updateMatrix(),g.setMatrixAt(T*3+S,x.matrix)}g.instanceMatrix.needsUpdate=!0}}return b(0),b}function Nm(i,e,t){let n=oi(894392),s=w=>w[Math.floor(n()*w.length)],r=xy(i),o=16050639,a=5529706,c=2372420,l=13126193,h=16164398,u=1603215,f=[4809015,3757879,5729332,6518843,3757382],d=(w,T)=>(zt(w)?.d??100)>T;function g(w,T){e(w,T*.28,.34,T*.78,.34,5587508);let C=s(f);for(let v=0;v<4;v++){let _=be(w,(n()-.5)*T*.42,(n()-.5)*T*.42),S=T*(.21+n()*.14),E=T*(.6+n()*.24),I=n();(!t||v<2)&&d(_,10.6+S)&&e(_,E,S,S*1.12,S,C,"crown","solid",I)}}function x(w){let T=6+n()*5;e(w,T*.48,.32,T+.6,.32,7950390,"round");for(let C=0;C<9;C++){let v={...w,h:C*2.4},_=be(v,1.69);e(_,T+.19-n()*.64,2.1,.18,.47,s(f),"crown","solid",-.18-n()*.33)}}function m(w,T){let C=11.5;e(w,3.7,.65,8,.65,a),e(w,8.1,C,3.63,.55,c),e(w,6.21,C+.33,.21,1.5,a);for(let v of[0,tt]){let _={...w,h:w.h+v};r.add(be(_,0,-.3),8.1,C-.3,3.26,T);for(let S of[-4,0,4])e(be(_,S,-.54),10,.78,.13,.64,o,"box","lit")}}function p(w,T,C,v){let _=s(v==="sea"?[6,7]:v==="old"?[0,2,3,5]:[0,1,4,5]),S=be(w,-T*6.8),E=[8470066,2185025,12077865,9516322,1646898,u,l,u][_];e(S,1.68,.6,3.4,C+.1,c);for(let I=-2;I<=2;I++)e(be(S,-T*.31,I*C*.19),1.65,.09,2.51,C*.17,I===0?2176580:6124412,"box","window");e(be(S,-T*.18),4.14,.49,1.5,C,E),r.add({...be(S,-T*.51),h:S.h+T*tt/2},4.14,Math.min(9,C-.8),1.43,_);for(let I=-4;I<=4;I++)e(be(S,-T*1.18,I*C/9),3.02,2.13,.16,C/9+.01,I%2?o:E,"box","solid",T*.21);for(let I of[-1,1]){let P=be(S,-T*2.66,I*(C*.5-.7));e(P,.41,.94,.86,1,9983547),e(P,1.13,.69,.86,.68,s(f),"crown")}}function M(w,T,C,v){let _=w.region,S=Yt(w,T),E=(I,P=0)=>be(S,I*C,P);if(v){let{q:I,d:P}=v;if((_==="town"||_==="old"||_==="sea")&&n()<.61&&p(I,C,P,_),(_==="sub"||_==="old")&&(n()<.68&&e(be(I,C*3.1,3.2),v.h+1.58,1.15,3.62,1.08,8410694),n()<.57))for(let U of[-1,1]){let F=E(17.22,U*5.5);d(F,14)&&e(F,.44,1.13,1.14,6.3,s(f))}}if(_==="sea"&&S.z>635){d(E(14),12.7)&&x(E(14));let I=E(28);if(I.z>S.z&&I.z<802&&d(I,18)&&n()<.68){e(I,1.12,.09,2.5,.09,o),e(I,2.5,2.28,.91,2.28,s([l,u,h,o]),"canopy");for(let P of[-1,1])e(be(I,P*1.3),.21,.91,.34,2.55,o)}}else if(["sub","town","old"].includes(_)){let I=E(15.45,7);d(I,14)&&n()<.6&&(e(I,.23,1.48,.39,2.12,a),g(I,5+n()*4.5))}else if(_==="hwy")d(E(17),14)&&(n()<.75&&g(E(18),6+n()*8),d(E(14),13)&&e(E(14),.39,1.91,1.55,8+n()*6,s(f)));else if(_==="works"||_==="port"){if(d(E(16),15)){e(E(16),.41,.42,1.32,15.9,a);for(let I of[-7,7])e(E(16,I),1.22,.29,2.8,.32,h);e(E(16),2.33,.14,.14,14.2,h)}}else if(_==="forest"||_==="hill"||_==="pass"||_==="trail")for(let I=0;I<3;I++){let P=E(14+n()*9,n()*17-8);d(P,13.5)&&e(P,.45,1+n()*1.48,.64+n()*1.5,1+n()*1.38,s(f),"crown")}}let y=new Map;for(let w of ai){let T=w.a.id+"-"+w.b.id,C={"slip-plant":1,"peak-forest":-1,"forest-mill":1,"hill-look":-1}[T];if(!C)continue;let v=w.len*.52,_=Yt(w,v),S=(E,I=0)=>be(_,C*E,I);if(y.set(w,{mid:v,side:C}),w.region==="hwy"){e(S(33),-.34,44,.6,52,a),e(S(43),2.74,13,6,35,o),e(S(43),5.95,14,.62,36,l);for(let E=-3;E<=3;E++)e(S(36.4,E*4.43),2.09,.22,3.7,4.1,u,"box","window");e(S(23),6.22,16,.76,36,l),e(S(23),5.77,15.9,.22,35.9,o,"box","lit"),r.add({...S(14.94),h:_.h+tt/2},6.22,6,.72,12);for(let E of[-12,0,12]){e(S(23,E),2.85,.53,6,.57,o),e(S(23,E),.15,2.2,.31,7,o);for(let I of[-2,2])e(S(23,E+I),1.33,1.23,2.41,1.13,l),e(S(23,E+I),1.82,1.29,.86,1.18,c)}m(S(19,-23),12)}else{let E=T==="peak-forest",I=S(32),P=Ot(I.x,I.z),U=(X,B,j,se,z,ie,W,re=0)=>{let Q=S(X,B);e(Q,P-Ot(Q.x,Q.z)+j,se,z,ie,W,"box","solid",re)};U(32,0,1,14,15,22,6701358);for(let X of[-1,1])U(32+X*4,0,10,9.54,.56,24,3293503,-C*X*.48);U(27,6,10.21,1.4,6.7,1.4,8735288);for(let X=-2;X<=2;X++)U(24.94,X*4,5,.23,2.75,2.43,16566914),U(24.75,X*4,5,.26,3,.19,5516834);U(24.48,0,8,.82,1.98,12,c);let F=S(24.04);r.add({...F,h:_.h+C*tt/2},8+P-Ot(F.x,F.z),11.8,1.86,E?11:10)}}function b(w,T,C){let v=y.get(w);return v&&v.side===C&&Math.abs(T-v.mid)<(w.region==="hwy"?39:32)}function A(){for(let w of ai){let T=w.region;if(T==="pass"||T==="forest"){let v=w.id%2?1:-1;for(let _=58;_<w.len-40;_+=193){let S=Yt(w,_);if(!(S.z>-1e3||b(w,_,v)))for(let E=-3;E<=3;E++){let I=be(S,v*(48+10*Math.cos(E)),E*15);if(!d(I,31))continue;let P=(T==="pass"?48:22)*(1-.18*Math.abs(E));e(I,-4,15,P,17,[7433829,6446678,5526618][(w.id+E+3)%3],"rock")}}}if(["city","bridge","trail","pass","forest","hill"].includes(T))continue;let C=T==="works"||T==="port";for(let v of[-1,1])for(let _=44;_<w.len-34;_+=C?75:47){let S=Yt(w,_),E=be(S,v*(C?81:65));if(!(E.z>771||Math.max(Math.abs(E.x),Math.abs(E.z))<355||!d(E,31)))if(C){if([-20,0,20].some(U=>[-28,0,28].some(F=>!d(be(E,U,F),14))))continue;let I=9+n()*11,P=s([8754336,4284800,12237748,9724234]);e(E,I*.5-1,38,I+2,54,P),e(E,I,39,.81,55,a),e(E,I-1.3,38.6,1.34,54.4,s([h,l,u]));for(let U=-2;U<=2;U++){let F=be(E,-19.1*v,U*9.5);e(F,3.22,.41,6.46,7.5,c),e(F,3.01,.5,5.97,6.85,a),e(F,7.1,.69,.24,4,o,"box","lit")}r.add({...be(E,-v*19.42),h:E.h+v*tt/2},I-3.35,12,2.33,s([8,9]))}else if(n()<.34||T==="sub"&&n()<.54)for(let I=0;I<5;I++)g(be(E,n()*31-15,n()*32-16),7+n()*10);else{let I=T==="town"?28+n()*67:T==="hwy"?11+n()*32:7+n()*11,P=s([10467269,11904919,13283985,8757176]);e(E,I/2-1,20,I+2,29,P,"box","window"),e(E,I,21,.76,30,o),e(be(E,3),I+1.33,8,2.22,13,a);for(let U of[-1,1])e(be(E,-10*v,U*13.8),I/2,1.4,I,2.6,o)}}if(w.len>265&&["works","hwy","port","sea","town"].includes(T))for(let v=107;v<w.len-50;v+=268){let _=be(Yt(w,v),s([-1,1])*23);d(_,18)&&_.z<794&&m(_,s(C?[8,9]:[12,13,14,15]))}}}return{street:M,reserved:b,finish(){A();let w=vy(i,e);return r.finish(),w}}}var Fm={open:!0,width:kn,streets:is,id:3,endless:!1,len:is.length*126,at(i,e=0){let t=is[Tt(Math.floor(i/126),is.length)];return{...be(Yt(t,Tt(i,126)),e),y:0,g:0}}};function Om(i,e){let t=[],n=[],s=[],r=[],o=[];for(let c of ai){let l=t.length/3,h=[{...be(c.pts[0],0,-kn),s:-kn},...c.pts,{...be(c.pts.at(-1),0,kn),s:c.len+kn}];for(let[u,f]of h.entries())for(let d=-1;d<=1;d++){let g=be(f,kn*d);t.push(g.x,Ot(g.x,g.z)+c.id*16e-5,g.z),n.push(d*kn,f.s),s.push(Math.min(f.s,c.len-f.s)),r.push(c.region==="trail"?2:["town","city","sub","old","works"].includes(c.region)?0:1);let x=t.length/3-1;x>=l+3&&d>-1&&o.push(x-4,x-3,x-1,x-3,x,x-1)}}let a=new bt;a.setAttribute("position",new Ke(t,3)),a.setAttribute("uv",new Ke(n,2)),a.setAttribute("crossing",new Ke(s,1)),a.setAttribute("paving",new Ke(r,1)),a.setIndex(o),a.computeVertexNormals(),Xt(i,a,e).receiveShadow=!0}function Bm(i,e){let t=oi(98274),n=lt(16777215,.02,.93,{vertexColors:!0}),s=[];ns(i,n,262,196,(v,_)=>{let S=(v-.5)*4740,E=936-_*3670,I=Math.max(Math.abs(S),Math.abs(E))<350,P=new we(I?1648433:E>653?12099969:S>700?5922912:E<-930?4479554:7635274);return s.push(...P.multiplyScalar(.78+t()*.31).toArray()),[S,Ot(S,E)-(E>813?5:I?.08:.54),E]}).geometry.setAttribute("color",new Ke(s,3)),n.onBeforeCompile=v=>{v.vertexShader=`varying vec2 ground;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ground=position.xz;`),v.fragmentShader=`varying vec2 ground;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 tile=floor(ground*8.);
   float fleck=fract(dot(fract(tile*.1031),fract(tile.yx*.1079+22.))*75.);
   diffuseColor.rgb*=.66+.28*fleck+.11*sin(ground.x*.41+sin(ground.y*.56)*2.);
   `)};let r=lt(554891,.38,.24);r.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
   vec2 wave=vViewPosition.xy;
   diffuseColor.rgb+=vec3(.15,.24,.25)*pow(abs(sin(wave.y*15.+sin(wave.x*4.))*sin(wave.x*.6+wave.y*19.)),8.);`)},Xt(i,new mn(5500,3200),r,0,-1.25,2395).rotation.x=-tt*.5;let o=5529449,a=14926484,c=11683633,l=15131861,h=2503236,u=2260393,f=16755751,d=new Map,g=new gt,x={box:new Ct,pine:new gi(1,1,e?8:12,3),round:new Bn(1,1,1,10),rock:new ys(1,0)};x.crown=new Ia(1,0),x.canopy=new gi(1,1,10),x.spire=new gi(1,1,4).rotateY(tt/4);let m=x.pine.attributes.position;for(let v=0;v<m.count;v++){let _=m.getX(v),S=m.getZ(v),E=m.getY(v),I=Math.atan2(_,S),P=.94+.18*Math.sin(17*I+13*E)+.13*Math.cos(8*I);m.setXYZ(v,_*P,E+.083*Math.cos(19*I)*(E-.5),S*P)}x.pine.computeVertexNormals();let p={solid:lt(16777215,.07,.71),lit:new Kt({color:16777215}),window:lt(9746383,.26,.49),pine:lt(16777215,.01,.92,{flatShading:!0}),cargo:lt(16777215,.28,.51)};p.cargo.onBeforeCompile=v=>{v.vertexShader=`varying vec2 boxUv;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
boxUv=uv;`),v.fragmentShader=`varying vec2 boxUv;
`+v.fragmentShader.replace("#include <color_fragment>",`
   float rim=step(.024,min(boxUv.x,1.-boxUv.x))*step(.066,min(boxUv.y,1.-boxUv.y));
   float ridge=smoothstep(.05,.22,fract(boxUv.x*36.));
   diffuseColor.rgb*=vColor.rgb*mix(.26,.56+ridge*.34,rim);
   if(boxUv.x>.78&&boxUv.x<.95&&boxUv.y>.65&&boxUv.y<.85)diffuseColor.rgb=vec3(.69);`)},p.window.onBeforeCompile=v=>{v.vertexShader=`varying vec3 p;varying float style;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
p=(instanceMatrix*vec4(position,1.)).xyz;style=fract(dot(instanceMatrix[3].xz,vec2(.139,.463)));`),v.fragmentShader=`varying vec3 p;varying float style;
`+v.fragmentShader.replace("#include <color_fragment>",`
   vec2 cell=vec2((p.x+p.z)*(.31+style*.4),p.y*.3);
   vec2 f=fract(cell);float lit=fract(sin(dot(floor(cell),vec2(12.2,31.)))*882.);
   float panel=step(style<.35?.046:.19,f.x)*step(style>.7?.075:.27,f.y);
   vec3 wall=mix(vec3(.087,.105,.133),vColor.rgb*vec3(.69,.62,.55),smoothstep(.36,.64,style));
   vec3 glass=vColor.rgb*vec3(.25,.36,.46)*(.28+.52*lit+.4*smoothstep(0.,48.,p.y));
   diffuseColor.rgb=mix(wall,glass,panel);
   totalEmissiveRadiance+=vec3(.19,.14,.065)*step(.82,lit)*panel;`)};function M(v,_,S,E,I,P,U="box",F="solid",X=0,B=0){let j=F==="window"||Math.max(S,E,I)>=12||_>12,se=j?780:260,z=U+F+se+":"+Math.floor(v.x/se)+","+Math.floor(v.z/se);d.has(z)||d.set(z,{shape:U,material:F,landmark:j,items:[]}),g.position.set(v.x,Ot(v.x,v.z)+_,v.z),g.rotation.set(B,-(v.h||0),X,"YXZ"),g.scale.set(S,E,I),g.updateMatrix(),d.get(z).items.push([g.matrix.clone(),P])}function y(v,_,S=!0){if(!S){t(),t(),t();return}M(v,_*.23,.19,_*.62,.19,4799536,"round");for(let E=0;E<3;E++)M(v,_*(.41+.205*E),_*(.23-.046*E),_*.55,_*(.23-.046*E),[2178354,3165750,3757364,4875572][Math.floor(t()*4)],"pine","pine")}let b=Nm(i,M,e),A=oi(12553);function w(v,_,S,E){let I=S==="town"?20+t()*66:S==="old"?8+t()*12:5+t()*3,P=S==="town"?[8828624,11057083,14992038,8951199][Math.floor(A()*4)]:[a,l,14064762,8756653][Math.floor(t()*4)];if(!((zt(v)?.d??40)<22)){if(M(v,I/2-1.5,13,I+3.5,_,P,"box",S==="town"?"window":"solid"),S==="town"){let U=A();if(U<.33)for(let F=6;F<I;F+=6.67)M(v,F,14.7,.44,_+1.65,l);else if(U<.7)for(let F of[-.46,-.22,.22,.46])M(be(v,-6.6*E,_*F),I*.5,.97,I,.58,U<.5?o:a);else M(v,I+4,10,9,_*.71,P,"box","window");M(v,I+1,10,2.4,_*.8,o),M(v,I+4,.11,8,.11,o),M(v,1.93,14.2,6.44,_+.6,h);for(let F of[-4,-2,0,2,4])M(be(v,-7.15*E,F),2.05,.16,3.7,1.67,u,"box","window");M(be(v,-7.7*E),4.45,2.1,.24,_+1,o)}else{let U=A()<.29,F=S==="old"?c:[h,8737603,4677995][Math.floor(A()*3)];U&&(M(v,I+.37,14,.55,_+1.2,F),M(v,I+1.1,3,1.58,3,o));for(let B of[-1,1]){U||M(be(v,B*3.42),I+1.17,7.65,.43,_+1.15,F,"box","solid",-B*.31);for(let j of[-1,1])for(let se=2.32;se<I-.5;se+=3.42)M(be(v,3*j,_*.505*B),se,2.36,2.15,.22,h)}let X=be(v,-E*6.58);M(X,1.49,.19,3.19,1.91,5518641);for(let B=-1;B<=1;B++)for(let j=1.94;j<I-1;j+=3.38){if(!B&&j<3)continue;let se=be(X,0,B*3.66);M(se,j,.24,1.9,2.16,h),M(se,j,.28,1.95,.075,l),M(se,j,.29,.08,2.21,l),M(se,j-1,.64,.17,2.47,l)}M(be(v,-E*7.35),3.27,2.32,.2,S==="old"?_:3.65,S==="old"?c:h),M(be(v,-E*9.67),-.14,6.75,.38,_+4.2,8814199),S==="old"&&M(be(v,-E*8.04),3.04,.24,.36,_-.29,16768135,"box","lit")}return{q:v,d:_,h:I}}}for(let v of ai){if(v.region==="bridge"){let S=Yt(v,v.len/2);M(S,-.56,22.2,1.1,v.len+21,o);for(let E of[-1,1]){for(let P=20;P<v.len-14;P+=12){let U=be(Yt(v,P),E*10.75);M(U,.48,.44,1.08,12.04,h),M(U,.95,.49,.105,11.96,14861195,"box","lit"),M(U,3.19,.15,6.4,.15,o),M(U,6.41,.34,.29,.36,16762501,"box","lit")}if(v.len<600)continue;for(let P of[.24,.76]){let U=be(Yt(v,v.len*P),E*12.25);if(M(U,22.1,2.9,62,4.28,c),M(U,1.5,5.8,10,9.2,o),M(U,53.5,.72,.89,.82,16725815,"box","lit"),E>0)for(let F of[14,32,49])M(Yt(v,v.len*P),F,26,2.33,3.45,c)}let I=P=>6+45*Math.min(1,(Math.abs(P-.5)>.26?(.5-Math.abs(P-.5))/.24:(P-.5)/.26)**2);for(let P=0;P<100;P++){let U=I(P/100),F=I((P+1)/100),X=v.len/100;M(be(Yt(v,X*(P+.5)),E*12.25),(U+F)*.5,.51,.51,Math.hypot(X,F-U)+.12,c,"box","solid",0,Math.atan2(F-U,X)),P>0&&M(be(Yt(v,X*P),E*12.25),U*.5,.12,U,.12,o)}}continue}if(v.region==="city"){let S=Yt(v,63);for(let E of[-1,1])M(be(S,14*E),.035,7,.24,105,3424588),M(be(S,10.69*E),.084,.31,.21,105,9084319);continue}let _=v.region;for(let S=26;S<v.len-23;S+=_==="town"?23:20){if(v.a.id==="east"&&v.b.id==="depot"&&S>166&&S<460)continue;let E=Yt(v,S);for(let I of[-1,1]){let P=(X,B=0)=>be(E,I*X,B);if(b.reserved(v,S,I))continue;["forest","pass","hill","trail","coast","hwy"].includes(_)&&(M(P(11.15),.56,.15,1.12,.16,3225927),M(P(11.15),1.04,.17,.22,.18,I>0?16760130:16449517));let U=P(27);if((zt(U)?.d??40)<19)continue;let F;if(["forest","pass","hill","trail"].includes(_)){for(let X=0;X<4;X++){let B=P(14+t()*49,t()*17-8),j=zt(B)?.d??40;j>13&&y(B,6+t()*14,j>16&&(!e||X<2))}if(_==="pass"&&t()<.6&&M(P(24),2,6,5+t()*13,8,6907488,"rock"),_==="hill"&&t()<.27&&w(P(33),12,"sub",I),_==="trail")for(let X=0;X<3;X++)M(P(11.9+t()*5,t()*18-9),.2,.9+t(),.42+t(),1.5,5398585,"rock")}else if(_==="sea"&&(v.a.id==="sea"&&I===1||U.x<-1215))t()<.42&&M(P(20),-.3,6,3.1,4,9208940,"rock");else if(["works","port"].includes(_))if(_==="works"&&M(P(13.84),-.37,6.66,.79,20.2,6185578),t()>.42)for(let X=0;X<2+t()*3;X++)M(P(21),1.45+2.95*X,7.2,2.92,13,[u,c,o,f][Math.floor(t()*4)],"box","cargo");else{M(P(27),6,6.4,14,6.4,12371398,"round");for(let X of[3,11.5])M(P(27),X,6.51,.42,6.51,c,"round");if(t()<.28&&(zt(P(43))?.d??40)>14)for(let X=0;X<6;X++)M(P(43),3+6*X,1.79,6,1.79,X%2?c:l,"round")}else if(_==="hwy")S%72<18&&M(P(32),8,11,18,22,9616331,"box","window");else if(t()<(_==="sub"?.64:.77)?F=w(P(24+t()*4),11+t()*5,_==="old"&&E.x>-230?"town":_,I):y(P(19),10),(_==="old"||_==="town"||_==="sub")&&(M(P(13.9),-.34,6.65,.9,20.22,6909555),M(P(10.81),.08,.42,.25,20.22,l),t()<.25&&Math.abs(Tt(S-58+44,88)-44)>7)){M(P(11.75),.62,.57,.94,.67,2573636),M(P(11.75),1.14,.62,.15,.73,o),M(P(12.28,2.7),.63,.66,.16,2.89,7619889),M(P(12.55,2.7),.93,.12,.67,2.89,10185026);for(let X of[-1,1])M(P(12.28,2.7+X),.4,.5,.62,.12,h)}b.street(v,S,I,F),S%40<20&&!["pass","forest","trail"].includes(_)&&(M(P(11.65),3.71,.16,8,.16,o),M(P(10),7.62,3.52,.16,.23,o),M(P(8.79),7.48,1.74,.14,.44,16771511,"box","lit"))}}if(["sea","forest","pass","hill","hwy","port"].includes(_))for(let S=16;S<v.len-13;S+=5)for(let E of[-1,1]){let I=be(Yt(v,S-2.5),E*10.75),P=be(Yt(v,S+2.5),E*10.75),U={x:(I.x+P.x)*.5,z:(I.z+P.z)*.5,h:Math.atan2(P.x-I.x,I.z-P.z)},F=Math.hypot(P.x-I.x,P.z-I.z);zt(U).d<10.19||(M(U,.62,.19,.36,F+.16,11450302,"box","solid",0,Math.atan2(Ot(P.x,P.z)-Ot(I.x,I.z),F)),M(U,.09,.16,1.4,.14,o))}}let T=b.finish();for(let v=0;v<(e?800:1450);v++){let _={x:t()*3800-1900,z:t()*2730-1960};if(!(Math.max(Math.abs(_.x),Math.abs(_.z))<550||_.x>820&&_.z>-500||zt(_))){_.z<-780&&M(_,1.8,9+t()*7,4+t()*15,10+t()*5,5793357,"rock");for(let S=0;S<3;S++){let E={x:_.x+t()*38-19,z:_.z+t()*38-19};if((zt(E)?.d??45)<19)continue;let I=5+t()*9;M(E,I*.28,.35,I*.79,.35,4602153),M(E,I*.72,I*.38,I*.46,I*.4,[3429682,4281906,6517052][v%3],"rock")}}}let C=ai.find(v=>v.a.id==="east"&&v.b.id==="depot");for(let v=192;v<=432;v+=8){let _=Yt(C,v);M(_,8.45,26,1.6,8.05,o);for(let S of[-1,1])M(be(_,11.06*S),3.6,.98,8.5,8.04,h),M(be(_,10.53*S),1.36,.08,.155,8.04,3075327,"box","lit"),M(be(_,4.8*S),7.56,.28,.12,5.88,16185855,"box","lit"),M(be(_,24*S),.1,13,14+t()*4,17,5460046,"rock")}for(let v of Object.values(Mi))for(let _ of[0,tt*.5,tt,tt*1.5]){if(v.links.some(E=>Math.cos((E.a===v?E.pts[0].h:E.pts.at(-1).h+tt)-_)>.68))continue;let S=be({...v,h:_},0,11.18);if(!(Math.min(...[-9,-5,0,5,9].map(E=>zt(be(S,E)).d))<10.2)){M(S,.4,20,1.24,.48,h);for(let E=-4;E<=4;E++)M(be(S,E*2.2,-.26),.6,1.18,.44,.1,f,"box","lit",-.53)}}for(let v=0;v<106;v++){let _={x:t()*4200-2100,z:-2340-t()*380};M(_,-16,101+t()*144,68+t()*231,94+t()*128,6713980,"rock")}for(let v=0;v<7;v++){let _={x:433+v*115,z:801,h:0};for(let S of[-1,1])M(be(_,S*7),14,2.3,31,2.4,f);M(_,29,2,3.1,68,f),M(_,30,19,3,6,f),M(be(_,0,-24),21,.28,16,.28,o),M(be(_,0,-26),12,8,3.5,4,c)}for(let v=0;v<4;v++){let _={x:125+v*319,z:919+t()*100,h:0};M(_,1,131,8,22,h),M(be(_,43),9,21,11,18,l);for(let S=0;S<6;S++)M(be(_,-52+S*14),7,13,5.4,18,S%2?u:c)}for(let{shape:v,material:_,landmark:S,items:E}of d.values()){let I=new on(x[v],p[_],E.length);E.forEach(([P,U],F)=>{I.setMatrixAt(F,P),I.setColorAt(F,new we(U))}),I.castShadow=!e&&_!=="lit",I.receiveShadow=_!=="lit",I.computeBoundingSphere(),I.userData.scenery=!S,i.add(I)}return T}var sn=[{name:"Azure Coast",circuit:"Harbor Bend",sky:3177160,haze:13427694,sun:16772565,fog:.00169,dir:[-.54,.63,-.69],land:8360012,peak:5400918,time:"Afternoon",pts:[[0,0],[0,-214],[65,-331],[270,-397],[454,-280],[490,-150],[359,-57],[354,54],[467,198],[397,312],[159,283],[18,173]]},{name:"Red Canyon",circuit:"Mesa Ridge",sky:3761827,haze:16764312,sun:16764816,fog:.00195,dir:[.4,.29,-.81],land:12219720,peak:10442560,time:"Sunset",pts:[[0,0],[1,-240],[114,-412],[232,-409],[355,-201],[541,-292],[678,-109],[631,7],[377,81],[324,248],[478,329],[361,428],[172,371],[9,174]]},{name:"Alpine Pass",circuit:"Pine Summit",sky:2380434,haze:14150655,sun:16773855,fog:.00265,dir:[-.59,.58,-.44],land:6648897,peak:5662840,time:"Morning",pts:[[0,0],[0,-270],[-96,-421],[54,-549],[185,-491],[193,-319],[347,-257],[478,-455],[647,-304],[582,-92],[694,59],[467,163],[348,15],[214,87],[283,317],[113,366],[-15,197]]},{name:"Neon City",circuit:"Midnight Loop",sky:1322048,haze:7706284,sun:11395839,fog:.0052,dir:[.5,.58,-.7],land:2635329,peak:658722,time:"Midnight",pts:[[0,0],[0,-320],[95,-442],[509,-460],[657,-318],[534,-195],[304,-197],[251,-41],[446,61],[758,48],[817,251],[657,453],[126,414],[-82,306],[-12,163]]}],Vo=1800;const trackGeometry=new Map();
function Ls(i,e,t=false){
  const key=i*4+2*Number(!!e)+Number(!!t);
  if(!trackGeometry.has(key))trackGeometry.set(key,createTrack(i,e,t));
  return trackGeometry.get(key);
}
function createTrack(i,e,t){let n=sn[i],s=e?null:new $s(n.pts.map(([f,d],g)=>Wt(f,0,d)),!0,"catmullrom",.53);s&&(s.arcLengthDivisions=1800);let r=e?Vo:Math.round(s.getLength()),o=Math.ceil(r/1.95),a=r/o,c=[4,10,16,3][i];function l(f){let d=f*zn;t&&!e&&(f=-f,d=-d);let g=e?Wt(43*(1-Math.cos(d*2))+12*(1-Math.cos(d*5)),0,-r*f):s.getPointAt(Tt(f,1));return g.y=e?3*(1-Math.cos(3*d)):c*(Math.sin(2*d-.5)+.35*Math.sin(5*d+.4)),g}let h=[];for(let f=0;f<=o;f++){let d=f/o,g=l(d),x=l(d+2e-4).sub(l(d-2e-4)),m=Math.atan2(x.x,-x.z);h.push({x:g.x,y:g.y,z:g.z,h:m,g:Math.atan2(x.y,Math.hypot(x.x,x.z))})}function u(f,d=0){let g=Tt(f,r)/a,x=Math.min(o-1,Math.floor(g)),m=g-x,p=h[x],M=h[x+1],y=p.h+ja(M.h-p.h)*m;return{x:nt(p.x,M.x,m)+d*Math.cos(y),y:nt(p.y,M.y,m),z:nt(p.z,M.z,m)+d*Math.sin(y)-(e?Math.floor(f/r)*r:0),h:y,g:nt(p.g,M.g,m)}}return{at:u,len:r,table:h,endless:e,id:i,width:e?8.4:7.5}}function ja(i){return Tt(i+tt,zn)-tt}function Ja(i,e,t=0,n=0){i.position.set(e.x,e.y+t,e.z),i.rotation.set(e.g,-e.h-n,0,"YXZ")}var er=`
float hash(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
 a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){return .55*noise2(p)+.27*noise2(p*2.15)+.13*noise2(p*4.5)+.05*noise2(p*9.2);}
`;function _y(i,e,t){let n=Xt(i,new yr(1920,36,20),new Dt({side:_n,depthWrite:!1,uniforms:{dusk:{value:0},zen:{value:new we(e.sky)},haze:{value:new we(e.haze)},dir:{value:Wt(...e.dir).normalize()},sun:{value:new we(e.sun)}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;uniform vec3 zen,haze,dir,sun;uniform float dusk;
 ${er}
 void main(){vec3 v=normalize(ray);float y=max(v.y,0.);
 vec3 c=mix(haze,zen,smoothstep(0.,.77,pow(y,.61)));
 float d=distance(v,dir);
 c+=sun*.039*(1.-dusk)/(.015+d*d);
 vec2 p=v.xz/(y+.072)*2.52;
 float nn=fbm(p+fbm(p*1.1)*.89);
 c=mix(c,sun*(.63+nn*.65),smoothstep(.49,.77,nn)*smoothstep(.01,.2,y)*mix(.83,.095,dusk));
 c+=sun*(1.-smoothstep(.018,.023,d))*5.*(1.-dusk);
 c=mix(c,haze*(.45+.81*nn+.23*y),dusk*.87);
 ${t?`
 if(v.y<.23&&dusk<.998){
   vec2 bearing=normalize(v.xz);
   float distant=.022+.16*fbm(bearing*8.)+.008*noise2(bearing*144.);
   float nearRidge=.003+.105*fbm(bearing*15.+31.)+.006*noise2(bearing*225.);
   float hazeBand=1.-smoothstep(-.021,.066,v.y);
   vec3 remote=mix(vec3(.152,.159,.189),haze*.74,hazeBand);
   vec3 foothills=mix(vec3(.084,.109,.132),vec3(.235,.211,.202),hazeBand);
   c=mix(c,remote,(1.-dusk)*(1.-smoothstep(distant-.002,distant+.001,v.y)));
   c=mix(c,foothills,(1.-dusk)*(1.-smoothstep(nearRidge-.001,nearRidge+.001,v.y)));
 }`:""}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));return n.renderOrder=-2,n}function qf(i,e,t,n,s){let{width:r,at:o,len:a,endless:c}=e,l=lt(16777215,.035,t?.32:.77);if(l.customProgramCacheKey=()=>`pavement-${a}-${t}-${c}`,l.onBeforeCompile=f=>{f.uniforms.twilight=n,t&&(f.uniforms.roadView={value:s.texture},f.uniforms.roadProj={value:s.projection},f.uniforms.rainTime=s.time,f.uniforms.wet=s.amount,f.uniforms.tailPos=s.tail,f.vertexShader=`uniform mat4 roadProj;varying vec4 mirrored;
`+f.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
mirrored=roadProj*modelMatrix*vec4(position,1.);`),f.fragmentShader=`uniform sampler2D roadView;uniform float rainTime,wet;uniform vec3 tailPos;varying vec4 mirrored;
`+f.fragmentShader),f.vertexShader=`varying vec2 track;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
track=uv;`),e.open&&(f.vertexShader=`attribute float crossing,paving;varying float junction,pave;varying vec2 cityPos;
`+f.vertexShader.replace("track=uv;","track=uv;junction=crossing;pave=paving;cityPos=position.xz;"),f.fragmentShader=`varying float junction,pave;varying vec2 cityPos;uniform vec3 driver;
`+f.fragmentShader,f.uniforms.driver=s.driver),f.fragmentShader=`uniform float twilight; varying vec2 track;
`+er+f.fragmentShader.replace("#include <color_fragment>",`
 vec2 p=track*vec2(${(r+1)*2},${a}.0);p.x-=${r+1};
 ${e.open?"p=track;":""}
 float edge=abs(p.x);
 ${c?`float endMix=smoothstep(1735.,1799.,p.y);
 float wrap=p.y-1800.;`:""}
 float detail=hash(floor(p*204.));
 float n=fbm(p*vec2(1.95,.39));
  ${c?"if(endMix>0.)n=mix(n,fbm(vec2(p.x,wrap)*vec2(1.95,.39)),endMix);":""}
 float streak=smoothstep(.2,.96,sin(p.x*3.31+.22*n+p.y*.013962634))*.078;
 vec3 tar=vec3(.069,.076,.084)*(.52+.63*n+.27*detail-streak+.138*noise2(p*31.));
 float tireWear=pow(abs(sin(p.x*1.57+sin(p.y*.04537856)*.54)),6.)*smoothstep(.42,.82,n);
 tar*=1.-tireWear*.51;
 float shoulder=${r}-edge;
 float dash=1.-smoothstep(4.94,5.,mod(p.y,12.));
 float line=1.-smoothstep(.076,.105,abs(shoulder-.536));
 ${e.open?"line=max(line,step(abs(edge-5.),.08)*dash);":c?`line=max(line,(1.-smoothstep(.057,.09,abs(mod(p.x+2.,4.)-2.)))*dash);
 line=max(line,1.-smoothstep(.048,.07,abs(edge-7.6)));`:`
 float gridZ=${a}.0-p.y;
 float bracket=step(abs(abs(p.x)-2.13),1.33)*step(mod(gridZ,8.),.14);
 if(gridZ<54.&&gridZ>6.)line=max(line,bracket);
 if(p.y<1.65)tar=mix(vec3(.024),vec3(.77),mod(floor(p.y/.55)+floor(p.x/.55),2.));
 ${t?"":"if(shoulder<.12)tar=mix(vec3(.81,.032,.015),vec3(.82),step(2.,mod(p.y,4.)))*(.81+detail*.34);"}`}
 ${t?`
 float crossStreet=abs(fract(p.y/${a/Math.round(a/110)}-.583333+.5)-.5)*${a/Math.round(a/110)};
 ${e.open?"crossStreet=junction-4.;":""}
 if(crossStreet<11.)line=0.;
 if(abs(crossStreet-9.)<1.61&&edge<${r-.7})line=.84*step(.47,fract(p.x*.93));
 if(abs(crossStreet-11.6)<.13)line=1.;
 if(crossStreet>11.6&&abs(edge-.15)<.045)line=.85;
 if(edge>${r-.36}&&edge<${r+.14}&&mod(p.y,19.)<1.42){
   tar*=.11+.43*step(.55,fract(p.y*10.));
 }
 float fissure=abs(fract(p.y*.043+noise2(p*.36)*.16+.013*noise2(p*6.))-.5);
 tar*=.52+.43*smoothstep(.0003,.0025,fissure);
 tar*=vec3(.34,.43,.54);
 line*=.32*(.38+.62*smoothstep(.07,.57,detail));
 ${e.open?`
 tar=mix(tar,vec3(.078,.081,.087)*(.51+.64*n+.29*detail),1.-twilight);
 if(pave>.5&&junction<17.)line=0.;
 if(pave>1.5){
   line=0.;
   float ruts=pow(abs(cos(p.x*1.6+n*.43)),5.);
   tar=vec3(.196,.102,.046)*(.39+.53*n+.54*detail+.36*noise2(cityPos*.66)-.29*ruts);
 }
 if(junction<11.){line=0.;tar=mix(vec3(.061),vec3(.023,.031,.039),twilight)*(.82+.28*hash(floor(cityPos*167.)));}
 line*=1.+(1.-twilight)*1.35;
 `:""}
 `:""}
 // Sealed repairs, worn edges and aggregate, eased out before they shimmer.
 float nearTar=1.-smoothstep(.03,.17,length(fwidth(p)));
 float scar=abs(fract(p.y*.019+noise2(p*.27)*.065+.009*n)-.5);
 float repair=smoothstep(.72,.75,n+.06*detail);
 tar*=1.-nearTar*(.32*(1.-smoothstep(.0003,.002,scar))+.135*repair);
 tar=mix(tar,vec3(.8,.812,.823),line*(.76+.22*detail)*(1.-nearTar*.4*repair));
 tar*=1.-.23*smoothstep(5.9,8.44,edge);
 diffuseColor.rgb*=tar;
 `),t&&(f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
 if(wet>.001&&mirrored.w>0.){
   float patchiness=fbm(p*vec2(.59,.73))+.14*n+.063*detail;
   float puddle=smoothstep(.598,.705,patchiness);
   vec2 dropCell=p*2.;
   float life=fract(rainTime*1.83+hash(floor(dropCell)));
   float ripple=(1.-smoothstep(.014,.059,abs(length(fract(dropCell)-.5)-life*.49)))*(1.-life)*puddle;
   vec2 sampleUV=mirrored.xy/mirrored.w*.5+.5;
   float grain=noise2(p*vec2(9.,32.))-.5;
   float wave=sin(p.x*17.+p.y*27.+rainTime*4.)*.0007+.004*ripple;
   float focus=1.-smoothstep(12.,48.,mirrored.w);
   sampleUV+=vec2(.009*(n-.5)+.004*grain,wave+(.039*grain+.016*(detail-.5))*(1.-.82*puddle))*(.26+.74*focus);
   float smear=.0015+.008*(1.-puddle);
   vec3 reflected=texture2D(roadView,sampleUV).rgb*.46;
   reflected+=(texture2D(roadView,sampleUV+vec2(.001,smear)).rgb+texture2D(roadView,sampleUV-vec2(.001,smear)).rgb)*.27;
   float fresnel=pow(1.-abs(dot(normal,geometryViewDir)),3.);
   float f=wet*(.085+.29*fresnel+.36*puddle)*(.71+detail*.32)*(1.-line);
   outgoingLight=outgoingLight*(1.-wet*.48)+reflected*min(f,.83);
   float aft=mod(tailPos.y-p.y+10.,${a}.0)-10.;
   float lateral=abs(p.x-tailPos.x)-.66+.16*grain;
   ${e.open?`
   vec2 offset=cityPos-driver.xy;
   aft=dot(offset,vec2(-sin(driver.z),cos(driver.z)));
   lateral=abs(dot(offset,vec2(cos(driver.z),sin(driver.z))))-.66+.16*grain;
   `:""}
   float rear=exp(-lateral*lateral*19.-abs(aft-3.18)*1.41);
   outgoingLight+=vec3(1.,.012,.002)*tailPos.z*rear*wet*(.21+.68*detail+.44*puddle);
 }
 #include <opaque_fragment>`))},e.open)return Om(i,l),l;let h=Math.ceil(a/2.6),u=ns(i,l,2,h,(f,d)=>{let g=o(d*a,(f*2-1)*(r+1));return[g.x,g.y,g.z]});return u.receiveShadow=!0,l}function yy(i,e,t,n){let{width:s,at:r,len:o,endless:a}=e,c=lt(sn[t].land,0,.98,{side:Ut,flatShading:!0});c.onBeforeCompile=h=>{h.vertexShader=`varying vec3 loc;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
loc=position;`),h.fragmentShader=`varying vec3 loc;
`+er+h.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb*=.47+.85*fbm(loc.xz*.37)+.29*noise2(loc.xz*8.);")};let l=Math.ceil(o/5);for(let h of[-1,1]){let u=t===0&&h===-1,f=ns(i,c,15,l,(d,g,x,m)=>{let p=d*d*25+d*16,M=r(g*o,h*(s+.8+p)),y=u?-p*.64:t===3?-.15:Math.sin(g*zn*6+h)*p*.32+p*.27;return[M.x,M.y-.105+pe((p-2)/19)*(y+n()*p*(t===3?.005:.14)),M.z]});f.receiveShadow=!0}}function My(i,e,t){let n=oi(332+e);function s(l,h){let u=Math.floor(l),f=Math.floor(h),d=l-u,g=h-f,x=(m,p)=>Tt(Math.sin(m*136.7+p*183.1)*43872.4,1);return nt(nt(x(u,f),x(u+1,f),d),nt(x(u,f+1),x(u+1,f+1),d),g)}let r=lt(16777215,.025,.91,{side:Ut,vertexColors:!0});r.onBeforeCompile=l=>{l.vertexShader=`varying vec3 mountain;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 mountain=position;`),l.fragmentShader=`varying vec3 mountain;
`+er+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.52+.76*fbm(mountain.xz*.18+mountain.y*.064)+.18*noise2(mountain.xy*1.4);`)};let o=ns(i,r,t?288:612,t?23:47,(l,h)=>{let u=l*zn,f=323+h*813,d=Math.sin(u)*f,g=Math.cos(u)*f,x=d*.0034,m=g*.0034,p=.64*s(x,m)+.36*s(x*2.3,m*2.3)+.145*s(x*6,m*6)+.087*s(x*12,m*12)+.044*s(x*28,m*28),M=pe((p-.27)*1.5),b=[208,211,398][e]*(e===1?Math.floor(M*5)*.144+M*.15:M**1.52)*Math.sin(tt*h)**.9-37+4*n();return e===0&&d<0&&(b*=.63),[d,b,g]}),a=[],c=o.geometry.attributes.position;for(let l=0;l<c.count;l++){let h=c.getY(l),u=new we(sn[e].peak);e===2&&u.lerp(new we(15661055),pe((h-120+37*n())/41)),e===1&&u.multiplyScalar(.71+.39*Math.sin(h*.46)),u.multiplyScalar(.69+.43*n()),a.push(...u.toArray())}o.geometry.setAttribute("color",new Ke(a,3));for(let l of[0,1]){let h=lt([5335418,10048568,7901094][e],0,.95,{side:Ut,flatShading:!0});ns(i,h,t?288:612,8,(u,f)=>{let d=u*zn,g=Math.sin(d),x=Math.cos(d),m=l?891:248,p=s(g*9+l*41,x*9)*.56+s(g*19,x*19)*.28+s(g*44,x*44)*.12+s(g*98,x*98)*.04,M=e===1?.11*Math.floor(p*7)+.22*p:p,y=(l?[252,209,430]:[48,67,97])[e]*(.22+M);e===0&&g<.25&&(y*=l?.65:.17);let b=m+(l?225:105)*f,A=y*(1-(1-f)**(e===1?.44:1.16))-23;return[g*b,A,x*b]})}}function zm(){let i=lt(16777215,.045,.95,{flatShading:!0});return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 stonePos;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
stonePos=(instanceMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 stonePos;
`+er+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float a=stonePos.y+.51*noise2(stonePos.xz*.29);
 float fine=noise2(stonePos.xz*6.+vec2(stonePos.y*6.,-11.*stonePos.y));
 float layers=fbm(vec2(a*2.11,stonePos.x*.09+stonePos.z*.19));
 diffuseColor.rgb*=.21+layers*.88+fine*.41+.158*noise2(stonePos.xz);
 diffuseColor.rgb+=vec3(.091,.055,.026)*smoothstep(.35,.91,layers);`)},i}function km(){let i=lt(16777215,.01,.92);return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 leaf;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
leaf=(instanceMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 leaf;
`+er+e.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 pp=leaf.xy+leaf.zy*vec2(.81,.44);
 float q=noise2(pp*9.)*.54+noise2(pp*19.)*.46;
 if(q<.196)discard;
 diffuseColor.rgb*=.45*q+.59*noise2(pp*3.)+.53*q*q;
 `)},i}function by(){let i=new gi(1,1,24,5),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t),o=Math.atan2(n,r),a=Math.sin(17*o)*.19+Math.cos(11*o+2)*.12+Math.sin(84*s+o*6)*.09,c=.86+a+.12*Math.sin(s*27+o*3);e.setXYZ(t,n*c,s-Math.abs(a)*.57*(.5-s),r*c)}return i.computeVertexNormals(),i}function Sy(i){let e=lt(i?1250089:7112860,.39,.38);return e.customProgramCacheKey=()=>`facades-${i}`,e.onBeforeCompile=t=>{t.vertexShader=`varying vec3 localP;varying vec2 size;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
 size=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));`),t.fragmentShader=`varying vec3 localP;varying vec2 size;
`+er+t.fragmentShader.replace("#include <color_fragment>",`
 vec2 cells=vMapUV*vec2(floor(size.x*.56),floor(size.y*.31));
 vec2 inner=fract(cells);
 float windowPane=step(.19,inner.x)*step(.32,inner.y);
 float r1=hash(floor(cells)+size);
 float r2=hash(size);
 vec3 neon=mix(vec3(.05,.6,1.),vec3(.99,.01,.46),step(.5,r2));
 float strips=step(.959,fract(vMapUV.x*3.))*step(.38,r2);
 strips=max(strips,step(.985,vMapUV.y));
 diffuseColor.rgb*=.32+.65*windowPane+.38*r2;
 `).replace("#include <emissivemap_fragment>",i?`
 totalEmissiveRadiance+=mix(vec3(.28,.59,1.),vec3(1.,.65,.33),step(.81,r1))*windowPane*step(.585,r1)*(.12+r1*.69);
 totalEmissiveRadiance+=neon*strips*(1.8+r2*2.3);
 `:"totalEmissiveRadiance+=vec3(.11,.16,.19)*windowPane;").replaceAll("vMapUV","vTowerUv"),t.vertexShader=`varying vec2 vTowerUv;
`+t.vertexShader.replace("localP=","vTowerUv=uv;localP="),t.fragmentShader=`varying vec2 vTowerUv;
`+t.fragmentShader},e}function wy(i,e,t,n,s,r){let o=e===3,a=e===0,c=e===1,{at:l,len:h,width:u,endless:f}=i,d=oi(e*7543+451),g=jt();if(i.open){let S=jt(),E=qf(g,i,!0,n,s),I=Bm(g,t);return{g,far:S,road:E,animate:I,city:Xf(i,g,S,t,r)}}let x=qf(g,i,o,n,s);yy(g,i,e,d);let m=new Map,p={rail:[new Ct,lt(11912139,.56,.36)],post:[new Ct,lt(4541521,.57,.52)],wall:[new Ct,lt(6711671,.1,.71)],lamp:[new Ct,un(o?4651775:16777192,3)],amber:[new Ct,un(o?16716956:16759314,3)],banner:[new Ct,lt(1185308,.17,.44)],flag:[new Ct,un(13565718,1.12)],crown:[by(),km()],leaf:[new ys(1,0),km()],bark:[new Bn(.67,1,1,6),lt(5255972)],rock:[new ys(1,0),zm()],cliff:[new Bn(.72,1,1,12),zm()],tower:[new Ct,Sy(o)],ice:[new gi(1,1,11),lt(15003128,0,.89,{flatShading:!0})]},M=new gt;function y(S,E,I,P,U,F=0,X=null,B=0,j=0){let se=E.s===void 0?"far":Math.floor(E.s/220),z=S+se;m.has(z)||m.set(z,{name:S,arr:[]}),M.position.set(E.x,E.y,E.z),M.rotation.set(j,F,B,"YXZ"),M.scale.set(I,P,U),M.updateMatrix(),m.get(z).arr.push({matrix:M.matrix.clone(),color:X})}function b(S,E,I,P,U,F,X,B=0,j=null,se=0,z=!1){let ie=l(E,I);ie.y+=P,ie.s=E,y(S,ie,U,F,X,-ie.h+B,j,se,z?ie.g:0)}function A(S,E,I){let P=new we().setHSL(.19+d()*.117,.32+d()*.27,.13+.145*d());if(b("bark",S,E,I*.29-1,.027*I,.95*I+2,I*.027),a&&d()>.14)for(let U=0;U<11;U++)b("leaf",S+(d()-.5)*I*.36,E+(d()-.5)*I*.34,I*(.58+.37*d()),I*.199,I*.18,I*.204,d(),P.clone().multiplyScalar(.57+.68*d()),d()*2.4);else for(let U=0;U<4;U++)b("crown",S,E,I*(.36+U*.153),I*(.23-.032*U),I*(.48-.03*U),I*(.22-.03*U),d()*2,P.clone().multiplyScalar(.68+U*.18))}let w=Math.ceil(h/4),T=h/w;for(let S=0;S<w;S++){let E=S*T;for(let I of[-1,1]){let P=(u+.68)*I,U=ja(l(E+T).h-l(E).h),F=Math.hypot(l(E+T,P).x-l(E,P).x,l(E+T,P).z-l(E,P).z)+.07;if(!o){b("post",E,P,.371,.127,.85,.15);for(let X of[.37,.67])b("rail",E+T/2,P,X,.132,.204,F,0,null,0,!0);S%4===0&&(b("post",E,P,.64,.14,1.28,.14),b("lamp",E,P,1.16,.16,.21,.17),b("amber",E,P,.94,.16,.12,.17))}if(!(f&&(e<3&&E>h-124||e>i.id&&E<124)&&!o)){if(I*U<-.015&&S%3===0){b("post",E,P+I*.73,.825,.122,1.85,.12),b("banner",E,P+I*.73,1.65,1.39,1.129,.132,-.52*I);for(let X of[-1,1])b("flag",E-.091,P+I*.74,1.65+X*.192,.67,.187,.162,-.52*I,null,X*I*.67)}if(!o&&(S%17===0&&(b("post",E,P+I*.622,3.86,.146,7.88,.146),b("rail",E,P-I*1.09,7.645,3.73,.1,.131,0,null,-I*.123),b(o&&I>0?"amber":"lamp",E,P-I*2.53,7.77,1.16,.11,.46)),!(a&&I<0))){let X=d(),B=I*(u+3+d()*13);if(c){let j=new we(11101250).multiplyScalar(.59+.59*d());if(X>.74){let se=7+d()*23;b("cliff",E,B+I*10,se*.31,8+d()*5,se,9+d()*7,d(),j),b("cliff",E,B+I*10,se*.767,8,se*.15,8,d(),j.clone().multiplyScalar(.68));for(let z=0;z<3;z++)b("cliff",E+z*3,B+I*(8+z*.78),se*(.12+z*.18),12-z*1.65,se*(.45-z*.048),11-z*1.6,z*.7,j.clone().multiplyScalar(.78+z*.11))}X<.25&&b("leaf",E,B,.44,1.15,.79,.92,d(),7497783)}else X>.25&&(A(E,B,4+d()*13),t||A(E+2,B+I*11,6+d()*17));if(X<.42&&b("rock",E,B,.25,1+d()*2,1+d()*3,1+d()*3,d(),c?10771764:6775635),!t)for(let j=0;j<3;j++)b("leaf",E+j*1.37,I*(u+1.5+d()*3),.065,.55+d(),.16+d()*.62,.97,d(),c?9728824:7570233)}}}}function C(S,E){for(let I of[-1,1])b("post",S,I*(u+.21),3.47,.43,7.14,.52),b("flag",S,I*(u+.21),3.31,.45,2.82,.535);if(b("banner",S,0,6.419,u*2+1,1.8,.533),b("flag",S,0,5.53,u*2+1,.091,.56),E)for(let I=-13;I<=13;I++)for(let P=-1;P<=1;P++)(I+P)%2===0&&b("lamp",S-.288,I*.52,6.434+P*.513,.519,.515,.034);else for(let I=-3;I<=3;I+=2)for(let P of[-1,1])b("lamp",S-.31,I*2+P*.28,6.4,.86,.17,.066,0,null,P*.682)}if(f){if(!o)for(let S=290;S<h;S+=535)C(S,!1)}else C(0,!0);let v=jt();o||My(v,e,t);let _=o?Xf(i,g,v,t,r):null;for(let S=0;!o&&S<117;S++){let E=S*2.39997,I=(f?507:633)+d()*389,P=o?50+d()*253:c?74+d()*211:26+Math.pow(d(),1.8)*(e===2?492:87),U=Math.sin(E)*I,F=Math.cos(E)*I,X=96+235*d();if(a&&U<0&&(P*=.45),o||a&&S%3===0){if(a&&U<106)continue;let B=24+45*d(),j=U*.69,se=F*.69;if(y("tower",{x:j,y:P*.5-12,z:se},B,P,B,E),a)for(let z of[-1,1]){let ie=P*(z===1?.53:.72);y("tower",{x:j+z*B*.82,y:ie*.5-12,z:se+B*.14},B*.59,ie,B*.52,E)}o&&S%3===0&&(y("tower",{x:j,y:P-13,z:se},B*.63,32,B*.63,E),y(S%2?"amber":"lamp",{x:j,y:P+13,z:se},1.1,23,1.1))}}if(a){let S=jt(v),E=lt(11423288,.31,.58),I=lt(5521467,.29,.53);S.position.set(-388,0,-372),S.rotation.y=-.22;for(let U of[-1,1])Xt(S,new ys(1,1),lt(4740155),U*278,-14,0).scale.set(62,39,52),ct(S,I,U*222,2,0,5,31,16),ct(S,E,U*234,22,0,17,12,18);for(let U of[-117,117]){for(let F of[-1,1])ct(S,E,U,30,F*7,4.1,97,3.5);for(let F of[13,49,69])ct(S,E,U,F,0,4,4,14)}ct(S,I,0,17,0,537,3,15);for(let U of[-1,1]){let F;for(let X=-37;X<=37;X++){let B=X*7.31,j=Math.abs(B)/117,se=j<1?26+51*j*j:77-55*(j-1)*.81,z=Math.max(17,se);if(F){let[ie,W]=F;ct(S,E,(B+ie)/2,(z+W)/2,U*7,Math.hypot(B-ie,z-W)+.15,.82,.82).rotation.z=Math.atan2(z-W,B-ie)}ct(S,I,B,(17+z)/2,U*7,.24,Math.max(.1,z-17),.24),F=[B,z]}}ki(S);let P=lt(490646,.37,.265);P.onBeforeCompile=U=>{U.vertexShader=`varying vec2 sea;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sea=position.xy;`),U.fragmentShader=`varying vec2 sea;
`+er+U.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb+=vec3(.1,.17,.18)*pow(noise2(sea*vec2(.55,5.)),4.);")},Xt(v,new mn(2960,2960),P,0,-9,0).rotation.x=-tt/2;for(let U=0;U<9;U++){let F=-94-d()*245,X=-221+U*76;y("bark",{x:F,y:2,z:X},.081,21,.081),y("rail",{x:F,y:-7.56,z:X},3.59,1.32,13,1.32);let B=lt(16777215);ns(v,B,1,5,(j,se)=>[F+j*8*(1-se),-5+se*17,X+Math.sin(j*tt)*2*(1-se)]),B.side=Ut}}for(let[S,{name:E,arr:I}]of m){let[P,U]=p[E],F=new on(P,U,I.length);I.forEach(({matrix:X,color:B},j)=>{F.setMatrixAt(j,X),B&&F.setColorAt(j,new we(B))}),F.castShadow=!t&&!S.endsWith("far")&&!["lamp","amber","flag"].includes(E),F.receiveShadow=!S.endsWith("far")&&E!=="tower",S.endsWith("far")?v.add(F):g.add(F)}return{g,far:v,road:x,city:_}}function Ty(i,e,t){let n=jt(i),s=lt(3160132,.25,.58),r=lt(6646131,.17,.75,{side:Ut}),o=un([0,16754780,8446975,15415790][t],2.4),a=un(13823487,3.5),c=112;function l(h,u,f,d,g,x,m,p=0){let M=e.at(u,f);ct(n,h,M.x,M.y+d,M.z,g,x,m).rotation.set(M.g,-M.h,p,"YXZ")}for(let h of[-1,1]){for(let u=0;u<56;u++){let f=-c+u*4+2;l(r,f,h*9.92,2.9,.68,6.6,4.44),l(s,f,h*9.47,1.46,.28,.66,4.42),l(o,f,h*9.31,1.6,.045,.09,4.42),l(s,f,h*8.65,5.93,3.26,.63,4.4,h*-.694),l(s,f,h*3.74,6.78,7.71,.38,4.4),l(a,f,h*4.93,6.52,.19,.1,3.89),u%2===0&&(l(s,f,h*9.52,3.06,.24,5.8,.18),l(a,f,h*9.35,3.49,.09,1.52,.169))}for(let u of[-1,1]){l(s,u*c,h*11.32,3.62,3.75,8.06,1.53),l(s,u*c,h*4.82,7.34,9.68,1.59,1.54),l(o,u*(c+.79),h*9.82,3.3,.181,6.36,.1),l(o,u*(c+.79),h*4.96,6.52,9.92,.131,.1);for(let f=0;f<4;f++)l(a,u*(c+.83),h*10.9,2.34+f*.694,.97,.21,.07,h*.43)}}ki(n,!0,!0);for(let h of n.children)h.material.isMeshBasicMaterial&&(h.castShadow=!1);return n}function Vm(i,e,t,n){let{at:s,len:r,endless:o}=e,a=new vs,c=sn[t],l=_y(a,c,e.open),h=l.material.uniforms;a.background=new we(c.haze),a.fog=new _a(c.haze,c.fog);let u=new Qi,f=new br,d=new Qi(12444159,.52);a.add(f,u,u.target,d,d.target),u.castShadow=!n;let g=54;Object.assign(u.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:.35,far:275}),u.shadow.mapSize.set(2048,2048),u.shadow.normalBias=.027,u.shadow.bias=-105e-6;let x=[-1,1].map(()=>{let z=new Sr(14085631,0,71,.375,.59,1.49);return a.add(z,z.target),z}),m=sn.map((z,ie)=>({zen:new we(z.sky),haze:new we(z.haze),sun:new we(z.sun),dir:Wt(...z.dir).normalize(),air:new we([7836582,8814203,8558503,4611698][ie]),up:new we([12705791,11255790,13493759,9816044][ie]),ground:new we([11111800,12415301,9734006,7237782][ie]),fog:[92e-5,98e-5,.00108,.00335][ie],strength:[3.12,3.42,3.37,.73][ie],skyPower:[1.23,1.29,1.26,.93][ie],night:ie===3?1:0})),p=Wt(),M=Wt(),y=Wt(),b=Wt(),A=z=>pe(z)**2*(3-2*pe(z));function w(z,ie,W,re,Q){let k=m[z],G=m[ie],Z=ue=>nt(k[ue],G[ue],W),ae=Z("night");p.lerpVectors(k.dir,G.dir,W).normalize();for(let ue of["zen","sun","haze"])h[ue].value.lerpColors(k[ue],G[ue],W);h.dir.value.copy(p),h.dusk.value=ae,a.fog.color.lerpColors(k.air,G.air,W).lerp(new we(4673892),re*.87),a.fog.density=Z("fog")+re*(.004+.014*4*W*(1-W)),u.color.copy(h.sun.value),u.intensity=Z("strength")*(1-.93*re),f.color.lerpColors(k.up,G.up,W),f.groundColor.lerpColors(k.ground,G.ground,W),f.intensity=Z("skyPower")*(1-.45*re),d.intensity=.38+ae*.32+re*.21,d.position.set(Q.x-p.x*40,Q.y+27,Q.z-p.z*40),d.target.position.set(Q.x,Q.y,Q.z),b.set(Q.x+Math.sin(Q.h)*19,Q.y,Q.z-Math.cos(Q.h)*19),M.set(p.z,0,-p.x).normalize(),y.crossVectors(p,M);for(let ue of[M,y]){let Ee=g*2/2048,Ve=ue.dot(b);b.addScaledVector(ue,Math.round(Ve/Ee)*Ee-Ve)}return u.target.position.copy(b),u.position.copy(b).addScaledVector(p,147),u.shadow.intensity=.93,a.environmentIntensity=(.56+.59*ae)*(1-.65*re),i.toneMappingExposure=1.024+.178*ae+.106*re,ae}let T=[],C=[],v=o?3:t,_={value:0},S=v===3?{...Um(i,n),amount:{value:0},time:{value:0},tail:{value:Wt()},driver:{value:Wt()}}:null,E=jt(a);E.visible=!1;let I=new Po(i);for(let z=t;z<=v;z++){_.value=z===3?1:0;let ie=wy(e,z,n,_,S,E);a.add(ie.g,ie.far),w(z,z,0,0,s(0)),a.environment=null,e.open&&ie.city.update({position:Wt()},0,0,1,[ie.g]);let W=Wf(i,a,Wt(0,s(0).y+1.75,0),n?64:128);a.environment=null,ie.reflection=I.fromCubemap(W.texture),W.dispose(),ie.g.visible=ie.far.visible=!1,T.push(ie)}if(I.dispose(),o)for(let z=t+1;z<=v;z++)C.push(Ty(a,e,z));let P=T.length-1,U=o&&P>0?jt(a):null;U&&(qf(U,e,!1,_),U.position.z=r);let F=o?T[P].g.clone():null,X=o?T[P].g.clone():null;if(o&&a.add(F,X),!n){let z=new Set;a.traverse(ie=>{let W=ie.material;if(!ie.receiveShadow||!W?.isMeshStandardMaterial||z.has(W))return;z.add(W);let re=W.onBeforeCompile,Q=W.customProgramCacheKey();W.customProgramCacheKey=()=>Q+"-soft-edge",W.onBeforeCompile=(k,G)=>{re.call(W,k,G),k.fragmentShader=k.fragmentShader.replace("#include <shadowmap_pars_fragment>",rt.shadowmap_pars_fragment.replace("shadowCoord.z += shadowBias;",`
 vec2 border = abs(shadowCoord.xy - 0.5);
 shadowIntensity *= 1.0-smoothstep(0.335,0.498,max(border.x,border.y));
 shadowCoord.z += shadowBias;`))},W.needsUpdate=!0})}function B(z,ie,W){z.position.z=-ie,z.visible=ie-W<1300&&ie+r-W>-45}const scenery=e.open?T[0].g.children.filter(obj=>obj.userData.scenery):[];let j=T[P].city,se=[F,T[P].g,X].filter(Boolean);return{scene:a,get rain(){return S?.amount.value||0},update(z,ie,W,re,Q,k,G,Z=0){let ae=o?Math.floor(Q/r):0,ue=Math.min(ae,P),Ee=ue,Ve=ue,N=0,Qe=0;o&&(U&&(U.visible=ae===0&&W<45),B(F,-r,W),F.visible=F.visible&&(ae>P||ae===0&&P===0),B(X,r,W),X.visible=X.visible&&ae>=P,C.forEach((fe,ge)=>{let We=(ge+1-ae)*r;fe.position.z=-We,fe.visible=We-W<1280&&We-W>-162;let ve=W-We;Math.abs(ve)<137&&(Ee=ge,Ve=ge+1,N=A((ve+78)/156),Qe=A((132-Math.abs(ve))/39))})),T.forEach(({g:fe,far:ge},We)=>{if(o){let ve=(We-ae)*r;We===P&&ae>P&&(ve=0),B(fe,ve,W),We===P&&ve-W>338&&(fe.visible=!1)}else fe.visible=!0;ge.visible=We===ue,ge.visible&&!e.open&&ge.position.set(z.position.x*.9,0,z.position.z+(o?Math.sin(W*zn/r)*48:-z.position.z*.091))}),l.position.copy(z.position),e.open&&Math.abs(ie.x-1600)<13&&(Qe=A((141-Math.abs(ie.z+318))/28));let oe=e.open?w(1,3,wm(ie),Qe,ie):w(t+Ee,t+Ve,N,Qe,ie);if(e.open){T[0].animate(k,z),a.fog.density*=.8,h.haze.value.lerp(a.fog.color,.57);for(let fe of scenery){let ge=fe.boundingSphere;fe.visible=ge.center.distanceToSquared(z.position)<(ge.radius+(n?850:1320))**2}}_.value=oe;for(let fe of T)fe.road.roughness=nt(.76,.56,oe);if(a.environment=T[ue].reflection.texture,a.environmentIntensity*=1-4*N*(1-N),x.forEach((fe,ge)=>{if(fe.intensity=245*Math.max(Qe,oe),!fe.intensity)return;let We={...ie,h:ie.h+Z},ve=be(We,ge*1.18-.59,2.22),He=be(We,(ge-.5)*4.5,25);ve.y=ie.y+2.22*ie.g,He.y=ie.y+25*ie.g,e.open&&(ve.y=Ot(ve.x,ve.z),He.y=Ot(He.x,He.z)),fe.position.set(ve.x,ve.y+.77,ve.z),fe.target.position.set(He.x,He.y-.36,He.z)}),j){let fe=oe*(1-Qe);E.visible=fe>.001,S.amount.value=fe,S.time.value=k,S.tail.value.set(re,W,G?1.26:.47),e.open&&S.driver.value.set(ie.x,ie.z,ie.h);let ge=(e.open?ie.x+ie.z:W)*zn/j.period;d.color.setHex(12444159).lerp(new we(16730015),fe*(.42+.41*Math.sin(ge*2))),d.intensity+=fe*(.46+.39*Math.cos(ge*3)),(oe>0||T[P].g.visible)&&(j.update(z,W,k,fe,se),E.visible&&S.draw(a,z,ie))}return oe},destroy(){j?.dispose(),S?.dispose();for(let z of T)z.reflection.dispose();a.traverse(z=>{z.isInstancedMesh&&z.dispose()}),u.shadow.dispose(),Lr(a)}}}function mh(i){let e=i.tank||0,t=i.diff||0,n={nitro:e,boost:0,drift:0,side:0,meters:0,hitX:0,hitZ:0},s=0,r=0,o=0,a=!1,c=n.skills={total:0,label:"",timer:0};n.award=(f,d)=>{c.total+=d,c.label=f+" +"+d+" CR",c.timer=1.65};let l=0,h=0,u=!1;return n.score=(f,d,g,x)=>{c.timer=Math.max(0,c.timer-f),x&&n.drift>.07&&(u=!0),n.drift>.32&&d>10&&g*n.side>.16&&!u&&(l+=f*d,h+=f*d*(1.5+n.drift*2+pe((d-12)/24))*(1-.8*n.fade)),n.drift<.07&&(!u&&!x&&l>=8&&d>7&&n.award("DRIFT",Math.round(h)),l=h=0,u=!1)},n.reset=()=>{l=h=0,u=!1,s=r=n.drift=n.side=n.meters=n.boost=0},n.step=(f,d,g,x,m=0)=>{let p=pe(Math.abs(x)*1.33+Math.abs(m)*28),M=Math.sign(x+m*12);d.hand&&g>7&&p>.2&&(!r||n.drift<.16||x*n.side>0)&&(r=.55+.09*t,n.side=M);let y=n.side*x<-.17;y||g<6||d.brake>.55?r=0:r=Math.max(0,r-f*(d.gas>.35&&p>.36?.42:1));let b=r?pe((.44+.56*p)*(i.slip??1)+.045*t)*pe((g-4)/6):0;n.drift=nt(n.drift,b,1-Math.exp(-f*(b?10:y?9:5.3))),s=pe(s+f*(n.drift>.24?n.drift:-.66),0,2),n.fade=pe((s-.38)/1.12),n.scrub=n.drift*(1.05+pe(g/46)*1.5+6*n.fade),n.drift>.24?n.meters+=f*Math.max(0,g):n.drift<.07&&(n.meters=0),o-=f,n.nitro>=Math.min(1,e*.36)&&(a=!1);let A=e&&d.nitro&&!a&&d.gas>.1&&d.brake<.1&&g>2&&n.nitro>0;return A?(n.nitro=Math.max(0,n.nitro-f),o=1.65,n.nitro||(a=!0)):e&&o<0&&g>6&&(n.nitro=Math.min(e,n.nitro+f*(i.refill+.32*n.drift*p*(1-n.fade)))),n.boost=nt(n.boost,A?1:0,1-Math.exp(-f*(A?11:15))),A?i.thrust*n.boost:0},n}function Hm(i,e){let[t,n]=i.z,s=Math.cos(e),r=Math.sin(e),o=i.mass??Yf(i);return{w:t,l:n,c:s,s:r,m:o,I:o*(t*t+n*n)/3,extent:(a,c)=>t*Math.abs(a*s-c*r)+n*Math.abs(a*r+c*s)}}function Yf(i){let[e,t,,,n]=i.z;return pe(1370*e*t*n/2.6+(i.drive==="AWD"?95:0)+(i.engine?.includes("electric")?290:0),910,2300)}function gh(i,e,t,n,s,r,o,a){let c=Hm(i,t),l=Hm(e,n),h=1/0,u,f;for(let I of[c,l])for(let[P,U]of[[I.c,-I.s],[I.s,I.c]]){let F=s*P+r*U,X=c.extent(P,U)+l.extent(P,U)-Math.abs(F);if(X<=0)return null;X<h&&(h=X,u=F<0?-P:P,f=F<0?-U:U)}let d=f,g=-u,x=d*s+g*r,m=c.extent(d,g),p=l.extent(d,g),M=(Math.max(x-m,-p)+Math.min(x+m,p))*.5,y=M-x,b=M,A=Math.max(0,-o*u-a*f),w=A*(1.17-.1*pe(A/26))/(1/c.m+1/l.m+y**2/c.I+b**2/l.I),T=pe(-(o*d+a*g)/(1/c.m+1/l.m),-.32*w,.32*w),C=u*w+d*T,v=f*w+g*T,_=c.extent(u,f)-h*.5,S=y*d-_*u,E=y*g-_*f;return{closing:A,nx:u,ny:f,depth:h,share:l.m/(c.m+l.m),ax:C/c.m,ay:v/c.m,bx:-C/l.m,by:-v/l.m,spin:pe((E*C-S*v)/c.I,-3,3),otherSpin:pe(((S+s)*v-(E+r)*C)/l.I,-3,3),hitX:pe(S*c.c-E*c.s,-c.w,c.w),hitZ:pe(-S*c.s-E*c.c,-c.l,c.l)}}function xh(i,e){i.spin=(i.spin||0)*Math.exp(-e*4.7),i.yaw=pe(((i.yaw||0)+i.spin*e)*Math.exp(-e*2.7),-.85,.85)}var Ho=[["Engine","+8 km/h and more power",900],["Transmission","Shorter shifts \xB7 +2 km/h",720],["Sport tires","More grip and braking",630],["Reinforcement","+24 HP in Endless",500],["Nitro","Boost on demand",1150],["Turbo","Extra pull above 60 km/h",980],["Racing brakes","+9% stopping force",680],["Suspension","Quicker turn-in and recovery",740],["Limited slip","Hold longer, tighter drifts",820],["Weight reduction","Lighter body \xB7 faster launch",1080],["Aero kit","More grip at high speed",930],["Nitro recovery","Faster boost refill",690]];function Go(i,e=[]){let t=je[i],[n,s,r,o,a,c,l,h,u,f,d,g]=Ho.map((x,m)=>e[m]||0);return{...t,speed:t.speed+8*n+2*s,acc:t.acc*(1+n*.053+s*.091)*(1+.031*f),grip:t.grip*(1+.078*r),armor:t.armor+o*24,traction:t.drive==="AWD"?1.065:t.drive==="FWD"?.955:1,slip:t.drive==="AWD"?.86:t.drive==="FWD"?.75:1.08,mass:Yf(t)*(1-.034*f),tank:a?1.6+.85*a:0,thrust:a?4.7+1.15*a:0,refill:.116+.042*g,brakes:1+.09*l,response:1+.105*h,diff:u,aero:d*.043,turbo:.069*c}}function $f(i,e,t){return Math.round(Ho[e][2]*(1+Math.sqrt(je[i].price/15500))*[1,1.7,2.9][t]/10)*10}var Qa=[0,1800,3600,5400],Zf=[4200,6600,10500,16200];function vh(i,e,t,n=0,s=null){let r=Ls(i,e,s?.reverse),{at:o,len:a}=r,c=oi(517+i+(s?s.id*71:0)),l=[],h=s?.laps??2,u=s?.rivals??5,f=1,d=!1,g=e?-2:2.13,x=e?0:-48,m=0,p=0,M=0,y=0,b=0,A=-3,w=0,T=1,C=!1,v=0,_=0,S=!1,E=0,I=0,P=6,U=0,F=0,X=0,B=0,j=[],se=0,z=0,ie=0,W=0,re=0,Q=0,k=0,G=0;s&&!e&&(x=-8*(u+1),P=u+1);let Z=mh(t),ae=0,ue=0,Ee=0,Ve=2*t.z[2],N=s?Math.max(32,Math.min(66,t.speed/3.6)-20)*(1.38-.26*s.difficulty):0,Qe=()=>N*(s.format==="distance"?1.14:1)*(.75+c()*.65),oe=()=>e?Math.min(3,n+Math.floor(x/Vo)):i;function fe(Re,Ge){let D=Math.floor(c()*4),R=le=>l.some(q=>q!==Re&&q.lane===le&&Math.abs(q.s-Ge)<22);for(let le=0;le<4&&R(D);le++)D=(D+1)%4;R(D)&&(Ge+=28);let H=c()*6.28,ee=s?16+D*.64+c()*2+oe()*.7:12+D*1.38+c()*9+oe()*1.35;Object.assign(Re,{lane:D,x:D*4-6,phase:H,s:Ge,v:ee,cruise:ee,lat:0,shift:0,spin:0,yaw:0,hit:!1,passed:!1})}if(e){let Re=49;for(let Ge=0;Ge<(s?9:17);Ge++){let D={id:Oo[Ge%Oo.length],color:Ge%8};fe(D,Re),l.push(D),Re+=s?Qe():21+28*c()}}else{let Re=Math.ceil(a/3),Ge=a/Re,D=Array.from({length:Re},(H,ee)=>ge(ee*Ge,14)),R=hh(t);for(let H=0;H<u;H++){let ee=[1,.98,.963,.945,.921][H],le=Math.max([42,49,59,72][i],t.speed/3.6*.981)*ee,q=Math.max([9.35,10.3,11.6,13.1][i],t.grip*(.981+i*.008))*ee,Ie=Math.max(5.25+i*1.15,t.acc*.98)*ee;if(s){let Y=je.find(De=>De.name===t.name),ce=s.difficulty-(s.traffic?.35:0),Me=1-(.028-.011*ce)*H;le=nt(Y.speed,t.speed,.93)/3.6*(.974+.025*ce)*Me;let Ne=[0,.023,.021,.008][i];q=nt(Y.grip,t.grip,.93)*(.97+.071*ce+.038*pe((t.speed-205)/120)+Ne)*Me,Ie=nt(Y.acc,t.acc,.935)*(.943+.065*ce)*Me,s.finale&&(R[0]=s.driver)}let ye=D.map(Y=>Math.min(le,Math.sqrt(q/(Math.abs(Y)+6e-5))));for(let Y=Re*2-1;Y>=0;Y--){let ce=Y%Re;ye[ce]=Math.min(ye[ce],Math.sqrt(ye[(ce+1)%Re]**2+2*q*1.31*Ge))}let Ce=D.map((Y,ce)=>{let Me=pe(Y*136,-1,1),Ne=pe(D[(ce+16+H)%Re]*135,-1,1);return(3.85*Me-1.62*Ne)*(.97-.047*H)+(H%2?-.56:.56)});l.push({id:R[H],color:s?.finale?je[s.driver].color:[1,3,2,5,6][H],x:(H%2?1:-1)*2.13,s:-8*(H+1),v:0,finish:0,vmax:le,power:Ie,grip:q,speeds:ye,line:Ce,step:Ge,lat:0})}}if(!e)addCircuitTraffic(s,l,a);function ge(Re,Ge=8){return ja(o(Re+Ge*.5).h-o(Re-Ge*.5).h)/Ge}function We(Re,Ge){return Math.sqrt(Ge/(Math.abs(ge(Re,13))+85e-6))}function ve(Re){return e?Re.s-x:Tt(Re.s-x+a/2,a)-a/2}function He(Re,Ge){if(C||(A+=Re,A<0))return;v=Math.max(0,v-Re),_*=Math.exp(-Re*4.8);let D=pe(Ge.turn,-1,1),R=Ge.brake,H=Ge.gas,ee=D*M<=0||Math.abs(D)<Math.abs(M);M=nt(M,D,1-Math.exp(-Re*(ee?21:14.5-3*pe(m/67))*(t.response??1)));let le=ge(x),q=t.grip,Ie=t.speed/3.6,ye=e?pe(1-b/t.armor):1,Ce=Z.step(Re,Ge,m,M,le);F=Z.drift;let Y=Ie*(.79+.21*ye),ce=m,Me=Y*(1+.146*Z.boost),Ne=m/Me;q*=1+(t.aero||0)*pe(m/51)**2,S=R>.08||Ge.hand;let De=q*(1+(.085+.016*(t.diff||0)-.29*Z.fade)*F+.035*R),Se=Math.abs(le)*m*m,Xe=Math.max(Se-De,0),V=.31+.22*Ne*Ne+Math.abs(M)*.41+Math.min(7,Xe*.36),_e=H*(1-R)*t.acc*nt(t.traction??1,1,pe(m/24))*(1-.87*Ne**2.4)*(1+(t.turbo||0)*pe((m-16)/19))+Ce-R*q*1.49*(t.brakes??1)-V-(Ge.hand?4.6-2.3*F:0)-Z.scrub-o(x).g*7.5;m=pe(m+Re*_e,0,Math.max(Me,m-Re*3.6)),E=nt(E,(m-ce)/Re,1-Math.exp(-Re*6));let Ae=De*(1-.17*R-.09*H*pe(E/q)),Le=1/Math.hypot(Ve/Math.tan(.54),m*m/(Ae*1.32)),xe=M*(.76+.24*Math.abs(M));k=nt(k,Math.atan(Ve*xe*Le),1-Math.exp(-Re*26)),Q=k;let de=pe(m*Math.tan(k)/Ve,-m*Le,m*Le);re=nt(re,de,1-Math.exp(-Re*(24-7*F)*(t.response??1))),W=pe(W+re*Re,-1.25,1.25),p=m*Math.sin(W);let Fe=pe(m*re/q,-1,1);G=nt(G,F*Z.side*(.45+.17*Math.abs(Fe)),1-Math.exp(-Re*10)),Q=pe(Q-G*.59,-.58,.58),ae*=Math.exp(-Re*4.7),ue=pe((ue+ae*Re)*Math.exp(-Re*2.7),-.75,.75),I=nt(I,Fe,1-Math.exp(-Re*8)),y=W+G+ue+I*.043*pe(m/12),z*=Math.exp(-Re*3.6),g+=Re*(p+z);let Ye=Re*m*Math.cos(W)/pe(1-g*le,.88,1.12);W-=ja(o(x+Ye).h-o(x).h),y=W+G+ue+I*.043*pe(m/12),x+=Ye,w+=Ye;function _t(at,te,Ri,Zt){if(at<1.45)return;let It=pe(.16+te/13);(v<=0||It>_+.45)&&(v=.41,ie++,_=It,b+=Math.min(78,2.1+te*1.65+.025*te*te),Z.hitX=Ri,Z.hitZ=Zt,at>7&&Z.reset())}let ot=r.width-t.z[0]*Math.abs(Math.cos(y))-t.z[1]*Math.abs(Math.sin(y));if(Ee=Math.max(0,Ee-Re),Math.abs(g)>ot){let at=Math.sign(g),te=Math.max(0,at*(p+z));g=at*ot,(Ee===0||te>5)&&_t(te,te,at*t.z[0],-Math.sign(y*at)*t.z[1]),Ee=.21,m=Math.max(0,m*Math.cos(W)-.59*te),z=-at*te*.19,ae-=at*Math.min(1.6,te*.12),p=W=re=Q=k=0}if(Ee>0){let at=pe(1-(ot-Math.abs(g))/.63);m=Math.max(0,m-Re*at*pe((m-9)/10)*(3.7+Math.min(77,Xe*1.48)+Math.min(21,m*.3)))}for(let[at,te]of l.entries()){if(te.out)continue;xh(te,Re);if(te.traffic)moveCircuitTraffic(te,Re);else if(e){if(te.s<x-41||te.s>x+740){let Vt=Math.max(...l.filter(an=>an!==te&&an.s<x+612).map(an=>an.s),x+295);fe(te,Vt+(s?Qe():14+c()*Math.max(17,46-oe()*8)))}te.lat+=Re*(-5*te.lat-3.7*te.shift),te.shift=pe(te.shift+Re*te.lat,-7-te.lane*4+6,7-te.lane*4+6),te.v+=pe(te.cruise-te.v,-4*Re,2*Re),te.x=te.shift+te.lane*4-6+.335*Math.sin(te.phase+te.s*.029)+.16*Math.sin(te.s*.051+te.phase);let It=l.find(Vt=>Vt!==te&&Vt.lane===te.lane&&Vt.s>te.s&&Vt.s<te.s+11);It&&(te.v=Math.min(te.v,It.v))}else{let It=(Un,wn)=>{let Xn=Tt(te.s+wn,a)/te.step,Tn=Math.floor(Xn);return nt(Un[Tn],Un[(Tn+1)%Un.length],Xn-Tn)},Vt=It(te.speeds,.07*te.v),an=It(te.line,.32*te.v),Sn=1/0;for(let Un=-1;Un<l.length;Un++){let wn=l[Un];if(wn===te||wn?.out)continue;let Xn=wn?Tt(wn.s-te.s+a/2,a)-a/2:-ve(te),Tn=wn?wn.x:g,Bs=wn?wn.v:m;if(Xn<-4||Xn>Math.max(16,(te.v-Bs)*1.45+10)||Xn>=Sn||Math.abs(an-Tn)>2.54&&Math.abs(te.x-Tn)>2.44)continue;Sn=Xn;let hi=Math.abs(te.x-Tn)>.42?Math.sign(te.x-Tn):Tn>0?-1:1;Math.abs(Tn+hi*2.86)>6.07&&(hi=-hi),an=Tn+hi*2.86,Xn>0&&Xn<7+Math.max(0,te.v-Bs)*.39&&Math.abs(te.x-Tn)<2.04&&(Vt=Math.min(Vt,Bs*.97))}te.lat+=pe((pe((an-te.x)*2.27,-5.7,5.7)-te.lat)*6,-te.grip*1.4,te.grip*1.4)*Re,te.x=pe(te.x+te.lat*Re,-6.18,6.18);let Ci=pe((Vt-te.v)*9,-te.grip*1.34,te.power*(1-.82*(te.v/te.vmax)**2.4)-.33-o(te.s).g*7.5);te.braking=Ci<-2.4,te.v=Math.max(0,te.v+Ci*Re)}te.s+=e?te.v*Re:Math.sqrt(Math.max(0,te.v*te.v-te.lat*te.lat))*Re/pe(1-te.x*ge(te.s),.91,1.09),!e&&!te.traffic&&te.s>=h*a&&!te.finish&&(te.finish=A);let Ri=ve(te),Zt=g-te.x;if(Math.abs(Ri)<6&&Math.abs(Zt)<6){let It=gh(t,je[te.id],y,te.yaw+Math.atan2(te.lat,te.v+5),Zt,-Ri,p+z-te.lat,m*Math.cos(W)-te.v);if(It){let{nx:Vt,ny:an,depth:Sn,share:Ci,ax:Un,ay:wn,bx:Xn,by:Tn}=It;if((!e||!te.hit||It.closing>4)&&_t(It.closing,Math.hypot(Un,wn),It.hitX,It.hitZ),e){if(!te.hit&&Ri>0&&It.closing>1.45){let Bs=Zt>0?-1:1;for(let hi of[te.lane+Bs,te.lane-Bs])if(!(hi<0||hi>3||l.some(jo=>jo!==te&&jo.lane===hi&&Math.abs(jo.s-te.s)<14))){te.shift+=4*(te.lane-hi),te.lane=hi;break}}te.hit=!0}g+=Vt*Sn*Ci,x+=an*Sn*Ci,te.x-=Vt*Sn*(1-Ci),te.s-=an*Sn*(1-Ci),e&&(te.shift-=Vt*Sn*(1-Ci)),z+=Un,te.lat+=Xn,m=Math.max(0,m+wn),te.v=Math.max(0,te.v+Tn),ae+=It.spin,te.spin+=It.otherSpin}}e&&Ri<-4.2&&!te.passed&&(te.passed=!0,!te.hit&&Math.abs(Zt)<3.21&&(U+=120,X=A+1.14))}if(Z.score(Re,m,M,Ee>0||v>0),se=0,e)b>=t.armor&&(C=!0);else{if(s?.knock&&f<h){let at=l.filter(te=>!te.out&&te.s<f*a);at.length+ +(x<f*a)<=1&&(x<f*a?C=d=!0:at.length&&(at[0].out=!0),f++)}P=1+l.filter(at=>!at.traffic&&!at.out&&(at.s>x||at.finish)).length,x>=T*a&&(j.push(A-B),B=A,T===h?C=!0:T++);for(let at=0;at<=7;at++){let te=We(x+at*12,t.grip);if(m*m>te*te*1.06+at*12*15*(t.brakes??1)){se=Math.sign(ge(x+at*12));break}}}}return{step:He,path:r,opponents:l,gap:ve,car:t,endless:e,zone:oe,laps:h,get eliminated(){return d},get state(){return{skills:Z.skills,nitro:Z.nitro,boost:Z.boost,meters:Z.meters,hitX:Z.hitX,hitZ:Z.hitZ,s:x,x:g,v:m,lat:p,steer:M,wheelAngle:Q,yaw:y,damage:b,clock:A,distance:w,lap:T,done:C,smack:_,braking:S,accel:E,turn:I,place:P,drift:F,bonus:U,close:X>A&&A>0,condition:pe(1-b/t.armor),lapTimes:j,warn:se,count:ie,money:e?Math.floor(w*.93)+U:C?Math.round(js(t)*Zf[i]*[1,.79,.64,.49,.36,.25][P-1]):0}}}}function Ay(i,e){let t=i.path,n=[0];for(let a=1;a<t.length;a++)n.push(n.at(-1)+qt(t[a-1],t[a]));function s(a){if(a<=0)return be(i.origin,0,a);if(a>=i.length)return be({...t.at(-1),h:bi(t.at(-2),t.at(-1))},0,a-i.length);let c=0,l=n.length-1;for(;l-c>1;){let u=c+l>>1;n[u]<a?c=u:l=u}let h=(a-n[c])/(n[l]-n[c]);return{x:nt(t[c].x,t[l].x,h),z:nt(t[c].z,t[l].z,h)}}let r=[],samples=Array.from({length:17},(_,idx)=>s((idx-8)*2));for(let a=0;a<i.length+55;a+=2){if(a)samples[(a/2+16)%17]=s(a+16);let c=0,l=0;for(let h=-8;h<=8;h++){let u=samples[(a/2+h+8)%17];c+=u.x/17,l+=u.z/17}r.push({x:c,z:l})}r.forEach((a,c)=>a.h=bi(r[Math.max(0,c-1)],r[Math.min(c+1,r.length-1)]));let o=110;for(let a=r.length-1;a>=0;a--){let c=r[a],l=r[Math.max(0,a-2)],h=r[Math.min(r.length-1,a+2)],u=Pn(h.h-l.h)/qt(l,h);c.limit=o=Math.min(Math.sqrt(e/(Math.abs(u)+3e-5)),Math.sqrt(o*o+4*e*1.16)),c.curve=u}return(a,c)=>{let l=pe(a/2,0,r.length-1.01),h=Math.floor(l),u=r[h],f=r[h+1];return l-=h,{...be({x:nt(u.x,f.x,l),z:nt(u.z,f.z,l),h:u.h+Pn(f.h-u.h)*l},c),limit:u.limit,curve:u.curve}}}function Vn(i,e,t){let n=[],s=0;for(let r=0;r<i.length;r++)for(let{e:o,forward:a}of Is(Mi[i[r]],Mi[i[(r+1)%i.length]]).steps)n.push({e:o,forward:a,start:s}),s+=o.len;function edgeAt(distance){
  let lo=0,hi=n.length-1;
  while(lo<hi){
    const mid=(lo+hi)>>1,part=n[mid];
    if(part.start+part.e.len>distance)hi=mid;
    else lo=mid+1;
  }
  return n[lo];
}
return Array.from({length:e},(r,o)=>{let a=9.8+t*.34;function c(h,u,f=0,d=[]){let g=edgeAt(h.s),x=g.start+g.e.len-h.s-20.2,m=a;x>-.12&&Do(g.e,f)!==2&&(m=Math.min(a,Math.sqrt(Math.max(0,9*x))));for(let w of d){if(w===h||Math.abs(w.x-h.x)>24||Math.abs(w.z-h.z)>24||Math.abs(Pn(w.h-h.h))>.25)continue;let T=w.x-h.x,C=w.z-h.z,v=T*Math.sin(h.h)-C*Math.cos(h.h);v>0&&v<22&&Math.abs(T*Math.cos(h.h)+C*Math.sin(h.h))<2&&(m=Math.min(m,Math.max(0,(v-5)*.97)))}h.braking=m<h.v-.25||m<.9,h.v+=pe(m-h.v,-u*9,u*3.6),h.s=Tt(h.s+h.v*u,s);function p(w){let T=Tt(w,s),C=edgeAt(T);return Yt(C.e,C.forward?T-C.start:C.e.len-T+C.start)}let M=p(h.s-7),y=p(h.s+7),b=p(h.s),A=bi(M,y);Object.assign(h,be({x:(M.x+2*b.x+y.x)*.25,z:(M.z+2*b.z+y.z)*.25,h:A},3.35))}let l={s:(o+.24)*s/e,v:a,update:c,color:(o+t)%8,id:Oo[(o+t)%Oo.length]};return c(l,0),l})}function _h(i,e,t,n=null){let s=n?.street??Ln[i],r=!!s,o=je.find(z=>z.name===e.name)||e,a=n?.91:.8,c={speed:nt(o.speed,e.speed,a),grip:nt(o.grip,e.grip,a),acc:nt(o.acc,e.acc,a)},l=n?.difficulty||0,h=r?Ay(s,c.grip*(n?1.04+.21*l:.85)):null,f=(n?.headStart?.885:.918)+.062*l-(n?.traffic?.025:0),
d=n?Math.min(1,(s.gates.length-1)*265/s.length):0;function g(z,ie,W){let re=Math.min(c.speed/3.6*W,ie.limit*W),Q=z*3.6/c.speed,k=n?c.acc*W*(1-.9*Q**2.4)-.34-.27*Q*Q:c.acc*W*(1-.85*Q**2.4);return{limit:re,push:pe((re-z)*8,-c.grip*1.4,k)}}let x=[];if(n&&isTimed(n)){let z=0,ie=0,W=3;for(let re of s.splits.slice(1)){for(;W<re-11.3&&z<1800;)ie+=g(ie,h(W,0),.92+.062*l).push/30,W+=ie/30,z+=1/30;x.push(z*(1.012-.022*l+.035*d)+3+.25*x.length)}}let m=hh(e),p=r?Array.from({length:n?.rivals??3},(z,ie)=>{let W=ie%2?-2.46:2.46,re=n?.headStart?n.headStart+3:ie===2?3:10,Q=n?.finale?n.driver:m[ie];return{id:Q,color:n?.finale?je[Q].color:[3,1,5][ie],lane:W,v:0,s:re,finish:0,pace:n?f-ie*(.045-.018*l):[.904,.831,.752][ie],...h(re,W)}}):[...Vn(["00","40","44","04"],6,0),...Vn(["13","33","31","11"],4,1),...Vn(["02","42","44","24","22"],3,2),...Vn(["old","forest","peak","hill","town"],12,3),...Vn(["town","works","port","hwy","24","40"],12,4),...Vn(["sea","sub","old","town","40","24","hwy"],12,5),...Vn(["sea","pier","isle","hwy"],6,6),...Vn(["villa","wgate","mill","falls","summit","ridge","hill","vale","court","west","sub","school"],9,7),...Vn(["plaza","east","depot","freight","pierRd","works","market","arena"],7,8),...Vn(["port","pierRd","plant","slip","south","hwy","wharf"],10,9),...Vn(["old","estate","sub","west","gardens","baths","arch","chapel"],8,10),...Vn(["sea","cove","parks","school","villa","cliff"],9,11),...Vn(["town","museum","library","square","opera","bank"],6,12),...Vn(["works","pierRd","freight","depot"],7,13),...Vn(["hill","ridge","look","supply","plaza","town"],7,14)],M=r?h(3,-2.46):t||{x:2.6,z:181,h:0},y={...M,s:0,v:0,yaw:0,body:M.h,clock:r?-3:0,lap:1,place:4,done:!1,braking:!1,turn:0,wheelAngle:0,accel:0,smack:0,drift:0,count:0,distance:0,money:0,gate:1,reverse:!1,reset:0},b=0,A=0,w=0,T=0,C=0,v=0,_=null,S=mh(e);y.skills=S.skills;let E=0,I=0,P=0,U=0,F=0;y.nitro=S.nitro,y.boost=0,y.pitch=0,y.place=p.length+1;addStreetTraffic(n,p,h);function X(){return r?s.gates[y.gate]:_}function B(){let z=zt(y),ie=X(),W=z.h,re=ie?bi(y,Uo(y,ie).find(Q=>qt(Q,y)>10)||ie):y.h;Math.cos(W-re)<0&&(W+=tt),Object.assign(y,{x:z.x,z:z.z,h:W,body:W,v:0,reverse:!1,drift:0,turn:0,smack:0,wheelAngle:0}),S.reset(),P=U=F=0,b=A=w=T=v=E=I=y.pitch=0,y.reset++}function j(z,ie,W,re){let Q=pe(.16+ie/13);z<1.45||C>0&&Q<y.smack+.45||(C=.41,y.smack=Q,y.count++,y.hitX=W,y.hitZ=re,z>7&&S.reset())}function se(z,ie){if(y.done||(y.clock+=z,y.clock<0))return;y.smack*=Math.exp(-z*5),C-=z;let{gas:W,brake:re,turn:Q,hand:k}=ie,G=b,Z=Math.abs(b),ae=Q*w<=0||Math.abs(Q)<Math.abs(w);w=nt(w,Q,1-Math.exp(-z*(ae?22:16-4*pe(Z/53))*(e.response??1)));let ue=S.step(z,ie,b,w),Ee=e.speed/3.6*(1+.146*S.boost);y.boost=S.boost,y.nitro=S.nitro,y.drift=S.drift,y.meters=S.meters,re>.2&&Z<.35&&!W?v+=z:(!re||W)&&(v=0),y.braking=re>.09||k;let Ve=(.38+.32*(Z/Ee)**2+(k?4.8-2.35*y.drift:0)+S.scrub+(W||re?0:.69))*z;b=Math.sign(b)*Math.max(0,Z-Ve);let N=e.acc*nt(e.traction??1,1,pe(Z/24))*(1-.89*(Z/Ee)**2.4)*(1+(e.turbo||0)*pe((Z-16)/19));W&&(b=Math.min(Math.max(Ee,Z-3.6*z),b+z*(W*(b<0?14:N)+ue))),re&&(b=b>0?Math.max(0,b-z*re*e.grip*1.46*(e.brakes??1)):v>.28?Math.max(-8,b-z*re*5.4):0),Math.abs(b)>.8&&(b-=ss(y)*z*6),y.accel=nt(y.accel,(b-G)/z,1-Math.exp(-8*z));let Qe=2*e.z[2],oe=zt(y),fe=Math.abs(w),We=e.grip*(oe.edge.region==="trail"?.84:1)*(1+(e.aero||0)*pe(Z/51)**2)*(1.21+.045*Math.min(29,Z)+(.47+.055*(e.diff||0)-.81*S.fade)*y.drift+.09*re),ve=1/Math.hypot(Qe/Math.tan(.61),Z*Z/We),He=w*(.8+.2*fe),Re=He*ve*b;Z>11&&(b-=Math.sign(b)*z*fe**3*Math.min(9,(Z-11)*.25)*(1-.08*y.drift)),y.wheelAngle=pe(Math.atan(Qe*He*ve)-T*.63,-.61,.61),A=nt(A,Re,1-Math.exp(-z*(17-5*y.drift)*(e.response??1))),y.h=Pn(y.h+A*z);let Ge=pe(A*b/We,-1,1);T=nt(T,y.drift*S.side*(.47+.14*fe)+Ge*.062,1-Math.exp(-z*10)),P*=Math.exp(-z*3.1),U*=Math.exp(-z*4.7),F=pe((F+U*z)*Math.exp(-z*2.7),-.85,.85),E+=z*(147*(Ge-y.turn)-17*E),y.turn+=z*E,I+=z*(168*(pe(y.accel*.004,-.053,.043)-y.pitch)-19*I),y.pitch+=z*I;let D=y.x,R=y.z,H=be(y,P*z,b*z),ee=!1;function le(Ce){if(zt(Ce).d<kn-Math.hypot(e.z[0],e.z[2]))return Ce;let Y={...Ce,h:y.h+T+F},ce=null,Me;for(let _e of[-1,1])for(let Ae of[-1,1]){let Le=be(Y,_e*(e.z[0]-.12),Ae*e.z[2]),xe=zt(Le,!0);xe.d>(ce?.d??.12)&&(ce=xe,Me=Le)}if(!ce)return Ce;ee=!0;let Ne=(Me.x-ce.x)/ce.d,De=(Me.z-ce.z)/ce.d,Se=Ne*Math.sin(y.h)-De*Math.cos(y.h),Xe=Ne*Math.cos(y.h)+De*Math.sin(y.h),V=Se*b+Xe*P;if(V>0){j(V,V,Xe*e.z[0],-Math.sign(Se)*e.z[1]);let _e=Math.min(Math.abs(b),.21*V+z*3);if(b-=Math.sign(b)*_e*(1-Se*Se)+1.09*V*Se,P-=1.09*V*Xe,U-=Xe*Math.sign(Se)*Math.min(2.3,V*.14),Math.abs(Se)<.89){let Ae=ce.h+(Math.cos(ce.h-y.h)<0?tt:0);y.h=Pn(y.h+Pn(Ae-y.h)*Math.min(1,z*14))}}return{x:Ce.x-Ne*(ce.d-.1),z:Ce.z-De*(ce.d-.1)}}H=le(H);let q=0;for(let[Ce,Y]of p.entries()){if(Y.out)continue;if(!r||Y.traffic)Y.update(Y,z,y.clock,p);else if(Y.finish)Y.s<s.length+6?(Y.s+=z*Y.v,Object.assign(Y,h(Y.s,Y.lane))):Y.v=0;else{if(n){let Zt=Ce%2?-2.46:2.46,It=Zt;if(qt(Y,y)<15&&Math.abs(Pn(y.h-Y.h))<.83){let Vt=(y.x-Y.x)*Math.cos(Y.h)+(y.z-Y.z)*Math.sin(Y.h),an=Y.lane+Vt;if(Math.abs(Zt-an)<2.55){let Sn=Math.abs(Vt)>.33?-Math.sign(Vt):Math.sign(Zt);It=pe(an+2.73*Sn,-4.35,4.35),Math.abs(It-an)<2.15&&(It=an-2.73*Sn)}}p.some(Vt=>Vt!==Y&&Math.abs(Vt.s-Y.s)<9&&Math.abs(Vt.lane-It)<2.26)||(Y.lane+=pe(It-Y.lane,-3.6*z,3.6*z))}let ot=h(Y.s,Y.lane),at=n?Y.pace:Y.pace*(1+Math.min(i,3)*.009),{limit:te,push:Ri}=g(Y.v,ot,at);for(let Zt of p)Zt!==Y&&Zt.s>Y.s&&Zt.s-Y.s<6&&Math.abs(Zt.lane-Y.lane)<2.2&&(te=Math.min(te,Zt.v*.92));Y.braking=Y.v>te+1,Y.v+=z*Math.min(Ri,Math.max(-c.grip*1.4,(te-Y.v)*8)),Y.s+=z*Y.v/pe(1-Y.lane*ot.curve,.8,1.23),Object.assign(Y,h(Y.s,Y.lane)),Y.s>=s.length-11.3&&(Y.finish=y.clock)}if(Y.out)continue;if(r&&!Y.traffic&&Y.s>y.s&&q++,Y.bump&&(xh(Y,z),Y.kx*=Math.exp(-z*3),Y.kz*=Math.exp(-z*3),Y.ox=(Y.ox+Y.kx*z)*Math.exp(-z*1.22),Y.oz=(Y.oz+Y.kz*z)*Math.exp(-z*1.22),Y.x+=Y.ox,Y.z+=Y.oz),qt(H,Y)>6)continue;let ce=Math.cos(y.h),Me=Math.sin(y.h),Ne=Math.cos(Y.h),De=Math.sin(Y.h),Se=gh(e,je[Y.id],y.h+T+F,Y.h+(Y.yaw||0),H.x-Y.x,Y.z-H.z,b*Me+P*ce-Y.v*De-(Y.kx||0),b*ce-P*Me-Y.v*Ne+(Y.kz||0));if(!r){let ot=(Y.x-H.x)*Me-(Y.z-H.z)*ce,at=Math.abs((Y.x-H.x)*ce+(Y.z-H.z)*Me)-e.z[0]-je[Y.id].z[0],te=!Se&&!ee&&C<=0&&b>13&&Math.abs(ce*Ne+Me*De)>.8&&b-Y.v*(ce*Ne+Me*De)>3;(!te||Y.resetId!==y.reset||y.clock-Y.seen>.05)&&(Y.pass=0),Y.seen=y.clock,Y.resetId=y.reset,te&&!(Y.paidUntil>y.clock)&&(ot>1.5&&(Y.pass=1),Y.pass===1&&Math.abs(ot)<.65&&at>=0&&at<1.3&&(Y.pass=2),Y.pass===2&&ot<-e.z[1]-je[Y.id].z[1]&&(S.award("CLOSE PASS",120),Y.pass=0,Y.paidUntil=y.clock+10))}if(!Se)continue;ee=!0;let{nx:Xe,ny:V,depth:_e,share:Ae,ax:Le,ay:xe,bx:de,by:Fe}=Se;j(Se.closing,Math.hypot(Le,xe),Se.hitX,Se.hitZ),b+=Le*Me+xe*ce,P+=Le*ce-xe*Me,U+=Se.spin,H=le({x:H.x+Xe*_e*Ae,z:H.z-V*_e*Ae}),Y.bump||Object.assign(Y,{bump:!0,spin:0,kx:0,kz:0,ox:0,oz:0}),Y.spin+=Se.otherSpin;let Ye=Math.max(-Y.v,de*De+Fe*Ne);Y.v+=Ye,Y.kx+=de-Ye*De,Y.kz-=Fe-Ye*Ne;let _t=_e*(1-Ae);Y.x-=Xe*_t,Y.ox-=Xe*_t,Y.z+=V*_t,Y.oz+=V*_t}if(S.score(z,b,w,ee||C>0),y.x=H.x,y.z=H.z,y.v=Math.abs(b),y.reverse=b<0,y.body=y.h+T+F,y.distance+=Math.min(y.v*z,Math.hypot(y.x-D,y.z-R)),!r){y.s=y.distance;return}let Ie=X(),ye=y.gate;if(GatePass(s,y.gate,y))y.gate++,y.s=s.splits[ye],y.gate===s.gates.length&&(y.done=!0,y.place=1+p.filter(Ce=>!Ce.traffic&&Ce.finish).length,n||(y.money=Math.round(s.reward*js(e)*[1,.74,.5,.32][y.place-1])));else{let Ce=zt(y),Y=Ce.edge,ce=Math.min(Ce.s+Is(Y.a,Ie).length,Y.len-Ce.s+Is(Y.b,Ie).length);y.s=Math.max(s.splits[ye-1],s.splits[ye]-ce)}y.done||(y.place=1+q)}return{state:y,opponents:p,car:e,event:s,eventId:i,step:se,reset:B,target:X,splits:x,setGoal:z=>_=z,zone:()=>3}}// West Coast career. The engine supplies df (street routes), Ls (tracks) and Go (car stats).
const difficulties = ['Easy', 'Normal', 'Hard', 'Extreme'];
const chapterSize = 15;
const Nr = [
  // Chapter, rival, sweep car, regular prize range, final prize, theme
  ['Breakwater',    'Mara',  10, 1000, 2000,  5000, '#45e4ce'],
  ['Iron District', 'Knox',  42, 2000, 3500, 10000, '#ff955a'],
  ['High Country',  'Yuna',  40, 3500, 6000, 20000, '#bbdf70'],
  ['After Hours',   'Silas', 44, 6000, 9000, 35000, '#c695ff']
];
const yh = {
  sprint:'Street sprint', rush:'Checkpoint rush', chase:'Pursuit',
  circuit:'Circuit', knockout:'Eliminator', traffic:'Close passes',
  distance:'Survival', duel:'Boss duel', drift:'Drift trial',
  delivery:'Clean delivery', trial:'Time trial', loop:'Street circuit'
};
function street(name,format,path,loan,goal) {
  const stops=path.split(' ');
  return {name,format,street:df({name,stops}),loan,goal};
}
function track(name,zone,laps,reverse=false,loan,format='circuit') {
  return {name,format,zone,laps,reverse,loan};
}
function highway(name,zone,meters,passes,impacts,loan) {
  return {name,zone,meters,passes,impacts,loan,format:passes?'traffic':'distance'};
}
function loopRace(name,path,loan) {
  const start=path.split(' ')[0];
  return street(name,'loop',path+' '+path+' '+start,loan);
}
const Ds = [
  [
    track('Harbor Lights',0,1),
    street('Shore Leave','sprint','cliff sea pier isle hwy south 24'),
    highway('Thread the Needle',0,2150,4,2),
    street('Salt Air','trial','sea cove parks school green villa cliff'),
    street('First Slide','drift','oaks villa cliff sea cove parks school sub',null,45),
    street('Rush Delivery','rush','villa green school parks arc south hwy wharf port',1),
    street('Marina Express','delivery','port wharf hwy isle pier sea school',9),
    loopRace('Promenade','sea cove parks school'),
    street('Catch the Tide','chase','oaks sub west parks cove hwy isle pier'),
    track('Breakers',0,2,true,11),
    highway('Coast Guard',0,3350,0,1),
    street('Low Tide','drift','24 south arc parks cove hwy isle pier sea cliff villa',8,95),
    street('Bay to Bay','sprint','villa green school sea pier isle hwy wharf port silos'),
    track('Coastal Cup',0,3,false,undefined,'knockout'),
    street('Mara’s Mile','duel','pier sea school parks arc 04 44 tower market works')
  ],[
    street('Container Run','sprint','silos port pierRd shed yards runway factory supply east'),
    street('Dock Receipt','delivery','supply factory works pierRd port wharf plant',38),
    street('Freight Line','trial','port silos freight depot works factory runway'),
    loopRace('Shipyard','port pierRd shed plant wharf'),
    street('Forklift Alley','drift','44 tower plant shed yards runway works pierRd port',null,100),
    street('Shift Change','rush','town plaza supply east depot freight pierRd works runway market 42'),
    highway('Heat Shield',1,3200,0,1),
    street('Runway Intercept','chase','freight depot works factory runway yards tower market arena'),
    street('Heavy Cargo','delivery','silos freight pierRd works supply east depot',42),
    street('Loading Zone','sprint','market runway works pierRd freight silos port wharf hwy'),
    highway('Split Lanes',1,3650,7,2,41),
    street('Burn Rubber','drift','east supply factory works depot freight pierRd shed plant tower',37,165),
    loopRace('Overtime','works depot freight pierRd',13),
    street('Last Shipment','rush','hwy wharf port silos freight depot east supply factory runway yards tower plant'),
    street('Knox Unleashed','duel','silos port wharf plant tower yards runway market arena factory works depot freight silos')
  ],[
    street('Gravel Line','sprint','chapel lodge orchard vale forest mill falls summit'),
    highway('Pine Gap',2,3150,7,2,11),
    track('Thin Air',2,2),
    street('Alpine Post','delivery','town museum steps terrace orchard vale forest mill',39),
    street('Hairpin School','drift','look ridge summit falls mill forest vale hill',null,160),
    street('Switchback','chase','town hill peak forest old chapel court library'),
    street('Cold Front','rush','quarry look ridge hill vale orchard terrace steps museum opera 20'),
    track('Downhill Club',2,1,true,40),
    street('Ridgeline','trial','wgate mill falls summit ridge look quarry east'),
    street('Timber Run','sprint','mill forest vale hill look supply plaza town museum'),
    highway('Tree Line',2,4100,0,1),
    street('Snow Line','drift','wgate mill falls summit ridge look hill vale orchard lodge chapel',36,260),
    loopRace('Valley Circuit','hill vale forest peak'),
    track('High Stakes',2,3,true,undefined,'knockout'),
    street('Summit Rival','duel','wgate mill falls summit ridge look supply east depot')
  ],[
    street('Night Market','rush','04 01 31 33 13 10 40 bank opera museum town'),
    street('Midnight Courier','delivery','old chapel court library square 00 03 43 40 arena',43),
    street('Blackout','sprint','44 41 11 14 04 arc parks lane garage sub estate old'),
    highway('Rain Check',3,3650,9,1),
    street('Head Start','chase','port wharf hwy south 24 20 opera bank town plaza arena 40 42'),
    track('Underpass',3,2),
    street('Grid Slide','drift','04 00 40 44 14 11 31 33 03 02 west parks',null,130),
    street('City Limit','trial','sub west 02 00 square opera bank 40 44 slip plant tower market'),
    loopRace('Financial District','town bank opera museum',44),
    street('Closing Time','chase','old estate sub west 02 42 market arena plaza town library'),
    track('Last Train',3,3,true,11,'knockout'),
    street('Afterglow','drift','plaza arena 40 41 01 04 44 42 12 10 30 33 03',40,190),
    street('Green Wave','rush','00 04 arc south slip 44 40 arena plaza town museum library square 00'),
    track('Night Shift',3,3,true),
    track('Silas at Midnight',3,2,false,undefined,'duel')
  ]
];
const os=Ds.flat();
function isTimed(event) {
  return ['rush','drift','delivery','trial'].includes(event.format);
}
// Density is a property of the route. Highway events already have their own
// rolling traffic and spacing tuned to the required number of close passes.
function trafficLevel(event,rivals) {
  if(rivals>1)return 0;
  if(event.meters)return event.passes?3:2;
  if(['delivery','drift'].includes(event.format))return 1;
  if(event.format==='rush'||event.format==='trial')return event.chapter===0?2:3;
  return event.chapter===3&&!event.finale?3:2;
}
function addStreetTraffic(event,cars,at) {
  if(!event?.traffic)return;
  const spacing=[0,255,165,108][event.traffic];
  // Leave room for the grid and chase head start. Flow on the outer lanes
  // keeps the racing line and both sides of a checkpoint passable.
  for(let i=0,start=130;start<event.length-65;i++,start+=spacing){
    const direction=i%3===1?-1:1;
    const lane=direction<0?-5.65:event.rivals?5.5:3.6;
    const cruise=11+event.id%4;
    const car={traffic:true,id:Oo[(event.id+i)%Oo.length],color:i%8,
      s:start,v:cruise,lane,...at(start,lane)};
    if(direction<0)car.h=Pn(car.h+tt);
    car.update=(vehicle,dt)=>{
      vehicle.v+=pe(cruise-vehicle.v,-5*dt,2*dt);
      vehicle.s+=direction*vehicle.v*dt;
      if(vehicle.s < -35 || vehicle.s > event.length+40){
        vehicle.out=true;
        return;
      }
      const point=at(Math.max(0,vehicle.s),lane);
      Object.assign(vehicle,vehicle.s<0?be(point,0,vehicle.s):point);
      if(direction<0)vehicle.h=Pn(vehicle.h+tt);
    };
    cars.push(car);
  }
}
function addCircuitTraffic(event,cars,length) {
  if(!event?.traffic)return;
  const count=Math.floor(length/185);
  for(let i=0;i<count;i++){
    const lane=i%2?4.7:-4.7;
    cars.push({traffic:true,id:Oo[i%Oo.length],color:i%8,s:(i+.75)*length/count,
      x:lane,lane,lat:0,v:18,yaw:0,spin:0});
  }
}
function moveCircuitTraffic(car,dt){
  car.v+=pe(18-car.v,-5*dt,2*dt);
  car.lat+=dt*(4*(car.lane-car.x)-4*car.lat);
  car.x=pe(car.x+dt*car.lat,-6.1,6.1);
}
const rewardPercent = [75,100,125,150];
function configureMission(event,level) {
  const {chapter,finale,baseReward}=event;
  const scale=[.65,1,1.25,1.5][level];
  Object.assign(event,{
    level,reward:Math.round(baseReward*rewardPercent[level]/100),
    difficulty:chapter*.2+(finale?.085:0)+[-.55,0,.32,.55][level],
    timeScale:[1.25,1,.94,.89][level],
    goalPoints:Math.round((event.goal||0)*scale),
    headStart:event.format==='chase'?Math.round((40+chapter*8)*scale):0
  });
}
Ds.forEach((events,chapter)=>{
  const [title,boss,driver,low,high,prize,tint]=Nr[chapter];
  events.forEach((event,slot)=>{
    const finale=event.format==='duel', knock=event.format==='knockout';
    const rivals=event.meters||isTimed(event)?0:finale||event.format==='chase'?1:event.street||knock?3:5;
    const length=event.meters||event.street?.length||Ls(event.zone,false,event.reverse).len*event.laps;
    Object.assign(event,{
      id:chapter*chapterSize+slot,chapter,slot,title,boss,driver,tint,finale,knock,rivals,length,traffic:trafficLevel(event,rivals),
      baseReward:finale?prize:Math.round((low+(high-low)*slot/13)/50)*50
    });
    configureMission(event,1);
  });
});
function chooseDifficulty(save,event,level) {
  if(!Number.isInteger(level)||!difficulties[level])return;
  save.missionDifficulty[event.id]=level;
  configureMission(event,level);
}
function migrateCareer(save) {
  if (save.westCoastVersion!==1) {
    const old=save.career||{};
    save.legacyCareer=old;
    save.career={};
    // Only transfer equivalent events. Keep completed chapters accessible even
    // when the old duel has been replaced. Old IDs 24–35 belong to other regions.
    const matches=[0,1,2,5,8,14,15,null,20,21,null,null,30,31,32,35,36,44,45,55,47,48,49,59];
    matches.forEach((id,index)=>{
      if(id!=null && old[index]?.win)save.career[id]={...old[index]};
    });
    save.career.openThrough=0;
    for(let chapter=0;chapter<3;chapter++)
      if(old[chapter*6+5]?.win)save.career.openThrough=chapter+1;
    save.westCoastVersion=1;
  }
  // Keep earlier players' preference, independently of their highest winning tier.
  const previous=save.missionDifficulty;
  const fallback=Number.isInteger(save.difficulty)&&difficulties[save.difficulty]?save.difficulty:1;
  save.missionDifficulty=os.map(event=>{
    const selected=previous?.[event.id];
    const level=Number.isInteger(selected)&&difficulties[selected]?selected:fallback;
    configureMission(event,level);
    return level;
  });
  delete save.difficulty;
}
const Xo=(scores,c)=>Ds[c].slice(0,-1).filter(event=>scores[event.id]?.win).length;
const Mh=(scores,c)=>c<=(scores.openThrough||0)||!!scores[c*chapterSize-1]?.win;
const requirement=event=>event.finale?11:event.slot>=10?7:event.slot>=5?3:0;
function qo(scores,event) {
  return !!scores[event.id]?.win || (Mh(scores,event.chapter)&&Xo(scores,event.chapter)>=requirement(event));
}
function Fr(scores) {
  for (const [chapter,events] of Ds.entries()) {
    if (!Mh(scores,chapter)||scores[events.at(-1).id]?.win)continue;
    if(qo(scores,events.at(-1)))return events.at(-1);
    return events.find(event=>qo(scores,event)&&!scores[event.id]?.win);
  }
  return os.find(event=>!scores[event.id]?.win&&qo(scores,event))||os.at(-1);
}
function bh(event,save) {
  const id=event.loan??save.id;
  return Go(id,event.loan==null?save.levels[id]:undefined);
}
const jf=(scores,c)=>Ds[c].every(event=>scores[event.id]?.win);
const Jf=id=>Math.round(je[id].price*.5);
const Qf=(event,scores)=>scores[event.id]?.win?Math.round(event.reward*.75):event.reward;
function Gm(event,scores,state,won,levels) {
  const record=scores[event.id]??={};
  const first=won&&!record.win, clean=won&&!state.count&&!state.reset;
  const prize=won?Qf(event,scores):0;
  const bonus=clean&&!record.clean?Math.round(event.reward*.2):0;
  const perfect=clean&&event.level>=2&&!record.perfect?Math.round(event.reward*.1):0;
  if(won){
    record.win=true;
    if(clean)record.clean=true;
    if(perfect)record.perfect=true;
    record.best=Math.min(record.best||Infinity,state.clock);
    record.level=Math.max(record.level??0,event.level);
  }
  let gift='',credit=0;
  if(first&&jf(scores,event.chapter)){
    if(levels[event.driver])credit=Jf(event.driver);
    else {levels[event.driver]=[0,0,0,0];gift=je[event.driver].name;}
  }
  return {first,prize,bonus,perfect,gift,credit,total:prize+bonus+perfect+credit};
}

function Kf(event,car) {
  const top=car.speed/3.6;
  let speed=0,seconds=0;
  for(let distance=0;distance<event.meters;seconds+=.05){
    speed=Math.min(top,speed+.05*(car.acc*(1-.87*(speed/top)**2.4)-.31-.22*(speed/top)**2));
    distance+=speed*.05;
  }
  return Math.ceil((Math.max(seconds*(1.19-.087*event.difficulty),
    event.meters/(53+6*event.difficulty)+5)+event.passes*.38)*event.timeScale);
}
function Wm(event,car) {
  const race=event.street?_h(-1,car,null,event):vh(event.zone,!!event.meters,car,event.zone,event);
  const step=race.step, rush=event.format==='rush';
  let done=false,reason='',notice='',until=0,gate=1,remaining=event.rivals;
  let limit=event.meters?Kf(event,car):0;
  if(isTimed(event)){
    const slack=event.format==='drift'?1.55:event.format==='delivery'?1.22:1;
    race.splits=race.splits.map(seconds=>seconds*event.timeScale*slack*(1+.04*event.traffic));
    limit=rush?race.splits[0]:race.splits.at(-1);
  }
  race.step=(dt,input)=>{
    if(done)return;
    step(dt,input);
    const state=race.state;
    if(state.clock<0)return;
    if(isTimed(event)){
      if(state.clock>limit)reason='Out of time';
      else if(event.format==='delivery'&&(state.count||state.reset))reason='Delivery damaged';
      else if(event.format==='drift'&&state.done&&state.skills.total<event.goalPoints)reason='Drift target missed';
      else if(rush&&state.gate!==gate&&!state.done){
        gate=state.gate;
        const next=race.splits[gate-1];
        notice='Gate  +'+(next-limit).toFixed(1)+' s';
        until=state.clock+1.55;
        limit=next;
      }
    }else if(event.meters){
      if(state.count>event.impacts||state.done)reason='Impact limit exceeded';
      else if(state.clock>limit)reason='Out of time';
      else if(state.distance>=event.meters){
        done=true;
        if(state.bonus/120<event.passes)reason='Too few close passes';
      }
    }else if(race.eliminated)reason='Eliminated';
    else if(state.done&&state.place!==1)reason=event.finale?event.boss+' won':'Finished P'+state.place;
    if(event.knock&&state.lap>1&&remaining!==event.rivals-state.lap+1){
      remaining=event.rivals-state.lap+1;
      notice='Lap '+state.lap+' · '+(remaining===1?'Final duel':'Knockout');
      until=state.clock+1.55;
    }
    done=done||state.done||!!reason;
  };
  race.result=()=>({done,reason,won:done&&!reason});
  race.status=state=>({left:limit-Math.max(0,state.clock),notice:state.clock<until?notice:'',
    field:event.knock?1+race.opponents.filter(car=>!car.out).length:event.rivals+1});
  return race;
}
function el(event,car){
  switch(event.format){
    case 'traffic':case 'distance':return (event.passes?'Make '+event.passes+' close passes. ':'')+
      'Finish in '+Kf(event,car)+'s with at most '+event.impacts+' impact'+(event.impacts===1?'':'s')+'.';
    case 'drift':return 'Bank '+event.goalPoints+' drift points and beat the clock. Straighten out after a clean slide to score.';
    case 'trial':return 'Beat the clock through every gate. One timer covers the entire route.';
    case 'delivery':return 'Deliver the loan car on time. Any impact or reset ends the run.';
    case 'loop':return 'Win two laps on city streets. Follow the blue gates in order.';
    case 'knockout':return 'Last place drops out each lap. Be the last driver standing.';
    case 'rush':return 'Race the clock. Every blue gate adds time. Bank seconds for the tight turns.';
    case 'chase':return 'Catch a rival with a '+event.headStart+' m lead and finish first.';
    case 'duel':return 'Beat '+event.boss+' in the '+je[event.driver].name+' to '+(event===os.at(-1)?'win the West Coast.':'unlock '+Nr[event.chapter+1][0]+'.');
    default:return 'Finish first against '+event.rivals+' rivals. '+(event.street?'Hit every blue gate in order.':'Brake early and cut inside on the bends.');
  }
}

var Xm=i=>String(i).padStart(2,"0");function Ey(i){return i.outline??=courseOutline(i)}function courseOutline(i){let e=i.street?.path||Ls(i.zone,!!i.meters,i.reverse).table,t=e.map(h=>h.x),n=e.map(h=>h.z),s=(Math.max(...t)+Math.min(...t))/2,r=(Math.max(...n)+Math.min(...n))/2,o=Math.min(380/(Math.max(...t)-Math.min(...t)),118/(Math.max(...n)-Math.min(...n))),a=h=>i.meters?[216-(h.z-r)*.207,74+(h.x-s)*.77]:[216+(h.x-s)*o,74+(h.z-r)*o],c=e.filter((h,u)=>u%3===0).concat(e.at(-1)).map(h=>a(h).map(Math.round).join(",")).join(" "),l=(h,u,f)=>{let[d,g]=a(h);return`<circle cx="${d}" cy="${g}" r="${u}" fill="${f}" stroke="#0c1421" stroke-width="2"/>`};return`<svg viewBox="0 0 432 148" aria-label="Course outline"><polyline points="${c}" stroke="currentColor" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${(i.street?.gates||[]).map(h=>l(h,3.6,"white")).join("")}${l(e.at(-1),6,"white")}${l(e[0],7,"#d2ff29")}</svg>`}function qm(save,event,{btn,nf,km,time}) {
  const scores=save.career, chapter=event.chapter, record=scores[event.id], car=bh(event,save);
  const wins=Xo(scores,chapter), page=Math.floor(event.slot/5), unlocked=qo(scores,event);
  const chapterOpen=Mh(scores,chapter), final=Ds[chapter].at(-1);
  const stages=['Qualifying','Contenders','Finals'];
  const status=!chapterOpen?'Beat '+Nr[chapter-1][1]+' to enter':
    !unlocked?'Win '+(requirement(event)-wins)+' more to enter':
    scores[final.id]?.win?'Chapter complete':wins>=11?'Boss duel open':(11-wins)+' wins to '+event.boss;
  const sweep=jf(scores,chapter)?'Sweep earned':'Win all 15 for '+(save.levels[event.driver]?nf(Jf(event.driver))+' CR':je[event.driver].name);
  const course=event.street?No(event.street.origin).name+' · '+(event.street.gates.length-1)+' gates':
    event.meters?sn[event.zone].name+' · Highway':sn[event.zone].circuit+(event.reverse?' · Reverse':'')+' · '+event.laps+' lap'+(event.laps>1?'s':'');
  const chapters=Nr.map(([name],index)=>{
    const won=Ds[index].filter(item=>scores[item.id]?.win).length;
    return btn('chapter'+index,`<div class="small">Ch. ${Xm(index+1)} &nbsp; ${Mh(scores,index)?won+' / 15':'Locked'}</div><div class="heading">${name}</div>`,index===chapter?'active':'');
  }).join('');
  const choices=difficulties.map((name,index)=>btn('difficulty'+index,
    name+' <span>'+rewardPercent[index]+'%</span>','tier',
    'aria-pressed="'+(event.level===index)+'" aria-label="'+name+', '+rewardPercent[index]+'% reward"')).join('');
  const rounds=Ds[chapter].slice(page*5,page*5+5).map(item=>{
    const result=scores[item.id];
    const label=result?.perfect?'Perfect':result?.clean?'Clean':result?.win?'Won':qo(scores,item)?nf(item.reward)+' CR':'Locked';
    return btn('entry'+item.id,`<span class="roundno">${result?.win?'✓':Xm(item.slot+1)}</span>
      <div class="info"><div class="small">${yh[item.format]}</div><div class="heading">${item.name}</div></div>
      <span class="small">${label}</span>`,'card '+(event===item?'selected ':'')+(item.finale?'boss':''));
  }).join('');
  return `<div class="season" style="--tint:${event.tint}">
    <div class="chapters">${chapters}</div>
    <div class="split mission"><span>${status}</span><span class="small">${sweep} · ${os.filter(item=>scores[item.id]?.win).length} / 60 wins</span></div>
    <div class="schedule"><div class="stages">
      <div class="stage-tabs">${stages.map((stage,index)=>btn('stage'+index,stage+' <span>'+Ds[chapter].slice(index*5,index*5+5).filter(item=>scores[item.id]?.win).length+'/5</span>',index===page?'current':'')).join('')}</div>
      <div class="rounds">${rounds}</div></div>
      <section class="brief">
        <div class="course">${Ey(event)}</div>
        <div class="split"><span class="small">${course}</span><b>${km(event.length)}</b></div>
        <div class="heading">${event.name}</div><p>${event.traffic?['','Light','Moderate','Heavy'][event.traffic]+' traffic · ':''}${el(event,car)}</p>
        <div class="tiers" role="group" aria-label="Mission difficulty">${choices}</div>
        <div class="split detail"><span>${event.loan!=null?'Loan car':'Equipped'} · ${car.name}</span>
          <strong>${record?.win?'Replay 75% · ':''}${nf(Qf(event,scores))} CR</strong></div>
        <div class="sub">${record?.best?'Best '+time(record.best)+' · ':''}${record?.clean?'Clean ✓':'Clean +20%'} · ${record?.perfect?'Perfect ✓':'Perfect +10% on Hard or Extreme'}</div>
        ${btn('careerStart',unlocked?(record?.win?'Race again':'Start event')+' <span>→</span>':status,'action',unlocked?'':'disabled')}
      </section>
    </div></div>`;
}
function al(event=Ns) {
  Ns=event;
  const heading=Fs[os.at(-1).id]?.win?'West Coast champion':'West Coast / Career';
  ci(heading,qm(he,event,{btn:ke,nf:qi,km:Dn,time:Xi}),'career');
}
function Uy(){
  const state=me.state, {won,reason}=me.result();
  const {first,prize,bonus,perfect,gift,credit,total}=Gm(Je,Fs,state,won,he.levels);
  he.total+=state.distance;
  he.money+=total;
  Hi();
  const champion=Je===os.at(-1)&&first;
  const next=Fr(Fs);
  const message=!won?el(Je,me.car):champion?'All four West Coast bosses defeated':
    first&&Je.finale?Nr[Je.chapter+1][0]+' unlocked':jf(Fs,Je.chapter)&&os.every(item=>Fs[item.id]?.win)?'West Coast complete':
    'Next · '+next.name;
  const title=!won?reason:champion?'West Coast champion':perfect?'Perfect win':bonus?'Clean victory':'Victory';
  const summary=Je.meters?At('Distance',Dn(state.distance))+At('Close passes',state.bonus/120):
    Je.format==='drift'?At('Drift points',state.skills.total+' / '+Je.goalPoints):
    isTimed(Je)?At('Gates cleared',(state.gate-1)+' / '+(Je.street.gates.length-1)):
    At('Position','P'+state.place+' / '+(Je.rivals+1));
  ci(title,'<p>'+Je.name+' · '+me.car.name+' · '+difficulties[Je.level]+' · '+rewardPercent[Je.level]+'%</p>'+summary+
    At('Time',Xi(state.clock))+At('Impacts / Resets',state.count+' / '+(state.reset||0))+
    At(first?'Win reward':won?'Replay · 75%':'Credits earned',ls(prize))+
    (bonus?At('Clean bonus',ls(bonus)):'')+(perfect?At('Perfect bonus',ls(perfect)):'')+
    (gift?At('Won all 15 · New car',gift):credit?At('Won all 15 · Car owned',ls(credit)):'')+
    At('Balance',ls(he.money))+'<p class="good">'+message+'</p>'+
    (won?ke('continueCareer',Ko('Continue'),'action')+ke('retry','Race again','secondary'):
    ke('retry',Ko('Retry'),'action')+ke('exit','Chapter events','secondary')),'results');
  Us(won?870:290,.28);
}

function Ry(i){let e=new bt,t=new Gt(new Float32Array(512*36),3);e.setAttribute("position",t.setUsage(Bu));let n=new Lt(e,new Kt({color:394505,transparent:!0,opacity:.54,depthWrite:!1,side:Ut,polygonOffset:!0,polygonOffsetFactor:-1}));n.frustumCulled=!1,n.renderOrder=1,i.add(n);let s=null,r=0;return(o,a,c,l,h)=>{if(h&&(s=null,r=0,e.setDrawRange(0,0)),!l){s=null;return}let u=d=>Wt(d,.018,c).applyQuaternion(o.quaternion).add(o.position),f=[u(-a-.103),u(-a+.103),u(a-.103),u(a+.103)];if(s){let d=s[0].distanceTo(f[0]);if(d<.28)return;if(d<10){let g=r++%512*12;for(let x of[0,2])for(let m of[s[x],s[x+1],f[x],f[x],s[x+1],f[x+1]])t.setXYZ(g++,m.x,m.y,m.z);t.needsUpdate=!0,e.setDrawRange(0,Math.min(r,512)*12)}}s=f}}function Ym(i,e,t,n){let s=Ry(i),[r,o,a]=t.z,c=0,l=0,h=0,u=0,f=[];if(!t.engine.includes("electric")){let T=[15,27,29,33,35].includes(n),C=new Kt({color:new we(3.8,.86,.13),transparent:!0,depthWrite:!1,blending:Es}),v=new gi(.06,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,.5);for(let _ of n>=6&&n<=9?[-1]:[-1,1]){let S=new Lt(v,C);S.position.set(_*(n===0?.597:r*(T?.088:.745)),T?.25:n<6?.223:.201,o+(T?.08:-.035)),S.visible=!1,e.body.add(S),f.push(S)}}let d=124,g=new bt,x=new Gt(new Float32Array(d*3),3),m=new Gt(new Float32Array(d*3),3);g.setAttribute("position",x),g.setAttribute("particle",m);let p=new Dt({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 particle;varying vec3 data;void main(){
 vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;
 data=particle;gl_PointSize=clamp(particle.x/(-mv.z),1.,214.);
 }`,fragmentShader:`varying vec3 data;
 void main(){
 vec2 uv=gl_PointCoord*2.-1.;
 float shape=1.-smoothstep(.0,1.,dot(uv,uv));
 vec3 col=data.z>2.5?vec3(.72,.38,.15):data.z>1.5?vec3(.39,.53,.68):data.z>.5?vec3(4.,1.65,.21):data.z<-.5?vec3(.054,.068,.082):vec3(.65,.68,.7);
 gl_FragColor=vec4(col,data.y*shape);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),M=new _r(g,p);M.frustumCulled=!1,M.renderOrder=3,i.add(M);let y=Array.from({length:d},()=>({age:1,life:0})),b=0,A=0,w=0;return(T,C,v,_,S,E,I)=>{let P=_&&T.s<w-20;s(v,r-.12,a,!T.air&&!T.terrain&&T.drift>.27&&T.v>7,P);let U=T.braking&&T.v>6?pe(-T.accel/13):0;c=pe(c+C*(U*pe(T.v/30)*.68-.16)),e.rotor?.emissive.setRGB(3.1*c**2,.23*c**3,.012*c),(I>h&&T.v>14||T.boost<.5&&u>=.5)&&(l=.13),h=I,u=T.boost,l-=C;for(let B of f)B.visible=l>0,B.visible&&(B.scale.z=(.32+Math.random()*.32)*Math.sqrt(l/.13));if(E>.17&&T.v>8&&Math.random()<E*pe(T.v/24))for(let B of[-1,1])F(2,B*(r-.1),.09,a);if(_&&T.s<w-20)for(let B of y)B.p&&(B.p.z+=S);w=T.s;function F(B,j,se,z){let ie=y[b++%d],W=Math.random,re=B===1?12:2.7;ie.p=Wt(j,se,z).applyQuaternion(v.quaternion).add(v.position),ie.vel=Wt((W()-.5)*re,W()*(B===1?4:1.22)+.43,(W()-.5)*re),B===2&&ie.vel.add(Wt(Math.sign(j)*2,.5,3).applyQuaternion(v.quaternion)),ie.age=0,ie.kind=B,ie.life=(B===1?.17:.29)+W()*.34}if(A!==T.count&&T.smack>.1)for(let B=0;B<46*T.smack;B++)F(1,T.hitX,.33+Math.random()*.3,T.hitZ+(Math.random()-.5)*.36);A=T.count;if(T.terrain>0&&!T.air&&T.v>4){for(let B of[-1,1])F(3,B*(r-.12),.12,a)}else if(!T.air&&T.drift>.22&&T.v>7)for(let B of[-1,1])F(0,B*(r-.12),.11,a);_&&T.condition<.32&&T.clock>0&&F(-1,Math.random()*.53,.9,-1.71);let X=!1;for(let B=0;B<d;B++){let j=y[B];if(j.age>=j.life){m.setXYZ(B,0,0,0);continue}X=!0,j.age+=C;let se=pe(j.age/j.life);j.kind===1&&(j.vel.y-=C*12.6),j.p.addScaledVector(j.vel,C),x.setXYZ(B,j.p.x,j.p.y,j.p.z),m.setXYZ(B,j.kind===1?54:152+677*se,(1-se)*(j.kind===3?.24:j.kind===1?.97:j.kind===2?.16:.43),j.kind)}M.visible=X,x.needsUpdate=m.needsUpdate=!0}}function $m(i){let e=new vs,t=new ws(-1,1,1,-1,0,1),n=i.extensions.has("EXT_color_buffer_float")&&i.extensions.has("OES_texture_float_linear"),s=new vn(1,1,{type:n?Zn:yn,samples:2}),r=[0,1].map(()=>new vn(1,1,{depthBuffer:!1})),o="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",a=new Dt({vertexShader:o,uniforms:{source:{value:null},direction:{value:new Be},k:{value:1}},fragmentShader:`varying vec2 v;uniform sampler2D source;uniform vec2 direction;uniform float k;
 vec3 readColor(vec2 p){return max(vec3(0.),texture2D(source,p).rgb-vec3(k));}
 void main(){
 vec3 c=readColor(v)*.227;
 for(int i=1;i<=4;i++){
 float r=float(i);
 c+=(readColor(v+direction*r)+readColor(v-direction*r))*.227*exp(-r*r*.152);
 }
 gl_FragColor=vec4(c,1.);
 }`}),c=new Dt({vertexShader:o,uniforms:{source:{value:s.texture},bloom:{value:r[1].texture},strength:{value:.21},rush:{value:0},rain:{value:0},clock:{value:0}},fragmentShader:`varying vec2 v;uniform sampler2D source,bloom;uniform float strength,rush,rain,clock;
 void main(){
 vec2 ray=v-.5;
 float r=dot(ray,ray);
 vec3 c=texture2D(source,v).rgb;
 float edge=smoothstep(.05,.30,r)*smoothstep(.10,.34,abs(ray.x)+.3*max(ray.y,0.));
 if(rush*edge>.005){
 vec2 dif=vec2(ray.x,ray.y-.054)*edge*rush*.014;
 c=(c*2.+texture2D(source,v-dif).rgb+texture2D(source,v-2.*dif).rgb+texture2D(source,v-3.*dif).rgb)*.2;
 }
 if(rain>.05&&r>.065){
   vec2 grid=v*vec2(32.,18.);
   float seed=fract(sin(dot(floor(grid),vec2(43.1,97.7)))*1733.);
   float age=fract(seed*42.+clock*.39);
   vec2 q=fract(grid)-vec2(.28+.4*seed,.37+.3*age*age);
   float drop=(1.-smoothstep(.047,.095,length(q)))*smoothstep(.73,.99,seed)*sin(age*3.14159)*rain;
   if(drop>.01)c=mix(c,texture2D(source,v-q*.22).rgb+vec3(.17)*smoothstep(.012,.062,q.y),drop);
 }
 c+=texture2D(bloom,v).rgb*strength;
 c=mix(c,vec3(dot(c,vec3(.21,.72,.07))),-.085);
 c*=1.08-.55*r;
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),l=new Lt(new mn(2,2),a);return l.frustumCulled=!1,e.add(l),(h,u,f,d,g,x=0,m=0)=>{if(c.uniforms.rain.value=x,c.uniforms.clock.value=m,!g){i.render(h,u);return}let p=i.domElement.width,M=i.domElement.height;s.samples=g===2?4:2,s.setSize(p,M),i.setRenderTarget(s),i.render(h,u),l.material=a;for(let y=0;y<2;y++)r[y].setSize(Math.ceil(p/4),Math.ceil(M/4)),a.uniforms.source.value=y?r[0].texture:s.texture,a.uniforms.direction.value.set(y?0:5.75/p,y?5.75/M:0),a.uniforms.k.value=y?0:.89-f*.4,i.setRenderTarget(r[y]),i.render(e,t);l.material=c,c.uniforms.strength.value=.143+f*.207,c.uniforms.rush.value=Math.max(0,Math.min(1,(d-15)/45)),i.setRenderTarget(null),i.render(e,t)}}var tn,Br,td=[],zr,nl,nd,id,sd,rd,ed=-1;function il(i){if(!(!i&&!tn))try{if(!tn){tn=new(window.AudioContext||window.webkitAudioContext),Br=tn.createGain(),Br.connect(tn.destination),Br.gain.value=.48,zr=tn.createGain(),nl=tn.createBiquadFilter(),nl.frequency.value=480,zr.gain.value=0,zr.connect(nl),nl.connect(Br);for(let t of[1,.502,1.503,2.01]){let n=tn.createOscillator();n.type=t===1?"sawtooth":"triangle",n.connect(zr),n.start(),td.push([n,t])}rd=tn.createBuffer(1,tn.sampleRate*2,tn.sampleRate);let e=rd.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;nd=Sh(540,.47),id=Sh(1820,2.5),sd=Sh(1140,.72)}Br.gain.setTargetAtTime(i?.47:0,tn.currentTime,.025),tn.state==="suspended"&&tn.resume().catch(()=>{})}catch{}}function Sh(i,e){let t=tn.createBufferSource(),n=tn.createBiquadFilter(),s=tn.createGain();return t.buffer=rd,t.loop=!0,n.type="bandpass",n.frequency.value=i,n.Q.value=e,t.connect(n),n.connect(s),s.connect(Br),s.gain.value=0,t.start(),i===124&&(t.stop(tn.currentTime+.4),t.onended=()=>{t.disconnect(),n.disconnect(),s.disconnect()}),s.gain}function Us(i=540,e=.072){if(!tn)return;let t=tn.createOscillator(),n=tn.createGain(),s=tn.currentTime;t.frequency.value=i,t.connect(n),n.connect(Br),n.gain.value=.128,n.gain.exponentialRampToValueAtTime(1e-4,s+e),t.start(),t.stop(s+e)}var Or="",Zm=1,Km=1,tl=!1;function tr(i,e=0,t=0,n){if(!zr)return;let s=tn.currentTime;if(!i){zr.gain.setTargetAtTime(0,s,.04),nd.setTargetAtTime(0,s,.06),id.setTargetAtTime(0,s,.04),sd.setTargetAtTime(0,s,.04),ed=-1;return}if(Or!==n.engine){Or=n.engine,tl=Or.includes("electric");let a=Or.includes("V8")||Or.includes("V16"),c=/rotor|V10|V12/.test(Or);Zm=(a?.79:c?1.41:Or.includes("boxer")?.87:1.06)*(.89+n.speed/1920),Km=a?.77:c?1.54:1;let l=tl?[1,1.01,1.502,2]:a?[1,.501,.744,1.49]:c?[1,1.5,2.003,2.501]:[1,.502,1.503,2.01];td.forEach((h,u)=>{h[0].type=tl?"sine":u===0?"sawtooth":"triangle",h[1]=l[u]})}let r=pe(Math.floor(e*5.65),0,5),o=tl?81+e*825:((e*5.65-r)*(r===0?108:57)+(r===0?39:106))*Zm;if(td.forEach(([a,c])=>a.frequency.setTargetAtTime(c*(o+t*21),s,.069)),nl.frequency.setTargetAtTime((310+t*392+e*455)*Km,s,.08),zr.gain.setTargetAtTime(tl?.009+.029*t:.056+.086*t,s,.074),sd.setTargetAtTime(.38*i.boost,s,.046),nd.setTargetAtTime(.245*e,s,.04),id.setTargetAtTime(i.v>6?.29*i.drift+.056*Math.abs(i.turn):0,s,.06),ed!==i.count&&i.count){let a=Sh(124,.39);a.value=.18+1.74*i.smack,a.exponentialRampToValueAtTime(1e-4,s+.38),Us(68,.179)}ed=i.count}function Cy(i){let e=document.createElement("canvas");e.width=1024,e.height=2048;let t=e.getContext("2d");t.textAlign="left",t.textBaseline="middle",i.forEach((s,r)=>{t.save(),t.translate(512*(r%2),128*Math.floor(r/2)),t.fillStyle=r%3===0?"#103758":"#085049",t.fillRect(0,0,512,128),t.strokeStyle="#e2f7f5",t.lineWidth=4,t.strokeRect(6,6,500,116),t.fillStyle="white",t.font="bold 52px Arial",t.fillText(s,31,65,355),t.lineWidth=10,t.beginPath(),t.moveTo(443,101),t.lineTo(443,29),t.moveTo(416,57),t.lineTo(443,30),t.lineTo(470,57),t.stroke(),t.restore()});let n=new _s(e);return n.colorSpace=en,n.anisotropy=4,n}function jm(i,e){let t=jt(i),n=[],s=[],r=[],o=new gt,a=[];function c(w,T,C,v,_,S){o.position.set(w.x,Ot(w.x,w.z)+T,w.z),o.rotation.set(0,-w.h,0),o.scale.set(C,v,_),o.updateMatrix(),a.push([o.matrix.clone(),S])}for(let w of is)for(let T of[!1,!0]){let C=Yt(w,T?18:w.len-18);T&&(C.h+=tt),c(be(C,11.51),3.34,.18,6.63,.18,3821658),c(be(C,8.18),6.53,6.82,.19,.19,4348520),c(be(C,5.1),5.81,.69,1.93,.48,1317667),n.push({p:be(C,5.1,-.265),e:w})}let l=[];function h(w,T,C){let v=Mi[w].links.find(E=>E.a.id===T||E.b.id===T);if(!v)return;let _=Yt(v,v.a.id===w?38:v.len-38);v.a.id!==w&&(_.h+=tt),l.includes(C)||l.push(C);let S=be(_,5.28);c(be(_,11.35),3.76,.3,8.54,.34,5924466),c(be(_,6.34,.3),7.21,10.1,.38,.31,7043464),c(S,7.22,8.47,2.18,.33,2437700),r.push([be(S,0,-.223),l.indexOf(C)])}for(let w of[["40","bank","Downtown"],["bank","40","Neon City"],["00","square","Old Town"],["20","opera","Downtown"],["42","market","Industrial"],["02","west","Suburbs"],["24","south","Highway"],["south","24","Neon City"],["old","forest","Forest Road"],["forest","peak","Mountain Pass"],["hill","peak","Mountain Pass"],["town","hill","Hillside"],["works","pierRd","Docks"],["hwy","wharf","Docks"],["port","wharf","Highway"],["hwy","cove","Coast"],["sea","pier","Bay Bridge"],["hwy","isle","Bay Bridge"],["sea","school","Suburbs"],["market","42","Neon City"],["west","02","Neon City"],["library","court","Old Town"],["museum","town","Downtown"],["forest","vale","Valley Trail"],["mill","falls","Ridge Road"]])h(...w);let u=Cy(l),f=new Kt({map:u,color:new we(1.48,1.48,1.48)});f.addEventListener("dispose",()=>u.dispose());let d=[],g=[],x=[];for(let[w,T]of r){let C=d.length/3;for(let v of[0,1])for(let _ of[0,1]){let S=be(w,(_-.5)*8.38);d.push(S.x,Ot(w.x,w.z)+7.22+(v-.5)*2.1,S.z),g.push((T%2+.003+_*.994)/2,1-(Math.floor(T/2)+.008+(1-v)*.984)/16)}x.push(C,C+1,C+2,C+2,C+1,C+3)}let m=new bt;m.setAttribute("position",new Ke(d,3)),m.setAttribute("uv",new Ke(g,2)),m.setIndex(x),Xt(t,m,f);let p=new on(new Ct,un(16777215),a.length);a.forEach(([w,T],C)=>{p.setMatrixAt(C,w),p.setColorAt(C,new we(T))}),t.add(p);let M=new on(new Ea(.239,12),un(16777215,3.1),n.length*3);for(let[w,{p:T}]of n.entries())for(let C=0;C<3;C++)o.position.set(T.x,6.39-C*.58,T.z),o.rotation.set(0,-T.h,0),o.scale.setScalar(1),o.updateMatrix(),M.setMatrixAt(w*3+C,o.matrix);M.layers.enable(1),t.add(M);let y=[16722969,16755480,2686895,857113].map(w=>new we(w)),b=-1;for(let w of ai)if(["sub","old","town","works"].includes(w.region)){if(w.a.id==="east"&&w.b.id==="depot")continue;for(let T=58;T<w.len-40;T+=88){let C=(Math.floor(T/88)+w.id)%2?1:-1,v=be(Yt(w,T),12.85*C);zt(v).d<12.32||Math.abs(ss(v))>.04||(C<0&&(v.h+=tt),s.push({...v,y:w.region==="works"?.04:.137,index:s.length}))}}let A=[1,0,7,6,0,1].map((w,T)=>{let C=Ur(w,[4,2,5,3,0,1][T],!0);return C.tail.emissive.setRGB(.07,.001,0),t.add(C.root),C.root});return w=>{let T=e?2:Do(is[0],w.clock)*3+Do(is[1],w.clock);if(T!==b){b=T;for(let[v,{e:_}]of n.entries()){let S=e?2:Do(_,w.clock);for(let E=0;E<3;E++)M.setColorAt(v*3+E,y[E===S?E:3])}M.instanceColor.needsUpdate=!0}A.forEach(v=>v.visible=!1);let C=s.filter(v=>qt(v,w)<115).sort((v,_)=>qt(v,w)-qt(_,w));for(let v of C){let _=A[v.index%A.length];_.visible||(_.visible=!0,_.position.set(v.x,Ot(v.x,v.z)+v.y,v.z),_.rotation.set(ss(v),-v.h,0,"YXZ"))}}}var sl="#d2ff29",Jm="#59ebff";function od(i,e,t=null,n=!1){let s=i.getContext("2d"),r=i.width,o=i.height,a=e?.state,c=n?Math.min(r/3750,o/3570):r/(360+a.v*3),l=n?{x:0,z:-445}:a,h=n?0:a.body,u=Math.cos(h),f=Math.sin(h),d=p=>{let M=p.x-l.x,y=p.z-l.z;return[r*.5+c*(M*u+y*f),o*(n?.5:.59)+c*(y*u-M*f)]};s.clearRect(0,0,r,o),s.save(),s.fillStyle="#0b131eeb",s.fillRect(0,0,r,o),s.lineJoin="round",s.lineCap="round";function g(p,M,y,b=1){s.beginPath();for(let A=0;A<p.length;A+=b)s.lineTo(...d(p[A]));s.lineTo(...d(p.at(-1))),s.strokeStyle=M,s.lineWidth=y,s.stroke()}function x(p,M,y){s.beginPath(),s.arc(...d(p),M,0,zn),s.fillStyle=y,s.fill(),s.strokeStyle="#101822",s.lineWidth=2,s.stroke()}n&&(s.fillStyle="#112c3e",s.fillRect(0,d({x:0,z:819})[1],r,o),s.fillStyle="#172831",s.beginPath(),s.moveTo(0,0),s.lineTo(r*.72,0),s.lineTo(r*.65,o*.35),s.lineTo(0,o*.29),s.fill());for(let p of ai)!n&&Math.min(qt(a,p.a),qt(a,p.b))>p.len*.65+r/c||g(p.pts,p.region==="trail"?"#be875b":p.region==="bridge"?"#a5c9e8":n?"#61758a":"#778698",n?Math.max(3,r*.006):20,4);let m=e?.target();if(t&&g(t.path,"#b6ef31",n?r*.012:5,2),m&&a&&g(Uo(a,m),Jm,n?6:8,2),n){if(s.font="bold "+Math.round(r*.031)+"px Arial",s.textAlign="center",!t)for(let p of Ln)x(p.origin,11,sl);for(let p of Ks){x(p,8,p===m?sl:"#f5fbff");let[M,y]=d(p),b=pe(M,s.measureText(p.name).width*.5+9,r-s.measureText(p.name).width*.5-9);s.lineWidth=9,s.strokeStyle="#0c161f",s.strokeText(p.name,b,y-15),s.fillStyle=p===m?sl:"white",s.fillText(p.name,b,y-15)}}else{if(!t)for(let p of Ln)x(p.origin,10,sl);for(let p of e.opponents)if(!p.out)x(p,t&&!p.traffic?7:4,t&&!p.traffic?"#ff608d":"#f1f4ff")}return m&&x(m,11,Jm),a&&(s.translate(...d(a)),s.rotate(a.body-h),s.fillStyle=sl,s.strokeStyle="#10141e",s.lineWidth=3,s.beginPath(),s.moveTo(0,-18),s.lineTo(12,12),s.lineTo(0,7),s.lineTo(-12,12),s.closePath(),s.fill(),s.stroke()),s.restore(),d}function Qm(i,e){let t=jt(i),n=un(e,2.6),s=Xt(t,new La(10.55,10.85,64),n,0,.076,0);s.rotation.x=-tt/2,n.side=Ut;let r=Xt(t,new Pa(1.25),n,0,5.2,0),o=new Kt({color:e,transparent:!0,opacity:.071,depthWrite:!1,side:Ut});return Xt(t,new Bn(10.85,10.85,.85,64,1,!0),o,0,.43,0),(a,c)=>{t.visible=!!a,a&&(t.position.set(a.x,Ot(a.x,a.z)+.12,a.z),t.rotation.set(ss({...a,h:0}),0,ss({...a,h:tt/2})),r.rotation.y=c*1.56,r.position.y=5.5+.34*Math.sin(c*2.7))}}function eg(i,e){let t=jm(i,!!e.event),n=e.state.body,s=0,r=Qm(i,3336959);e.event||Ln.forEach(c=>Qm(i,13303574)(c.origin,0));let o=new on(new Ct(1.06,.034,.39),un(2746879,1.84),64);i.add(o),o.frustumCulled=!1;let a=new gt;return(c,l,h,u,f,d,g)=>{let x=e.state,m=x.v*3.6/e.car.speed;t(x);function p(P,U){let F={x:P.x,z:P.z,h:U};return{...F,y:Ot(P.x,P.z)+.031,g:ss(F)}}let M=p(x,x.body);function y(P,U,F,X,B){Ja(P.root,U,.012),P.root.rotation.z=ss({...U,h:U.h+tt/2}),P.tail.emissive.setRGB(B?9:1.88,B?.106:.012,.01);for(let j of P.wheels)j.rotation.order="YXZ",j.rotation.x-=F*f/X,P===l&&j.position.z<0&&(j.rotation.y=-x.wheelAngle)}y(l,M,x.reverse?-x.v:x.v,e.car.z[9],x.braking),e.opponents.forEach((P,U)=>{let F=h[U];F.root.visible=!P.out&&qt(x,P)<(e.event?256:215),F.root.visible&&y(F,p(P,P.h+(P.yaw||0)),P.v,je[P.id].z[9],P.braking)});let b=u===2,A=u===1;s!==x.reset&&(s=x.reset,n=M.h),n+=Pn(x.h-n)*(1-Math.exp(-f*9.3));let w=(A?8.5:6.65)+g.lag,T=b?0:-.38*g.sway,C={...M,h:b?M.h:n},v=be(C,T,b?1:-w);for(;!b&&w>3.6&&zt(v).d>10.76;)w-=.42,v=be(C,T,-w);let _=be(C,0,b?19:8.7);c.position.set(v.x,Ot(v.x,v.z)+(b?e.car.z[4]-.09:A?3.84:2.76)+.091*x.smack*Math.sin(d*173),v.z),c.lookAt(_.x,Ot(_.x,_.z)+(b?.55:.69),_.z),c.rotateZ(-.032*g.sway),c.fov=(b?69:A?68:63)+g.fov+pe(1.27-c.aspect)*21,c.updateProjectionMatrix();let S=e.target(),E="",I=0;if(r(S,d),S){let P=Uo(x,S),U=0,F=6,X=null,B=P.find(W=>qt(x,W)>7)||S,j=bi(x,B),se=Pn(j-x.h);for(let W=1;W<P.length;W++){let re=P[W-1],Q=P[W],k=qt(re,Q);if(k<.01)continue;let G=bi(re,Q);if(!X&&U>5&&Math.abs(Pn(G-j))>.84&&(X={d:U,side:Pn(G-j)>0?"Right":"Left"}),U>=F&&I<64){for(let Z of[-1,1]){let ae=be({...re,h:G},.41*Z);a.position.set(ae.x,Ot(ae.x,ae.z)+.128,ae.z),a.rotation.set(0,-G-.58*Z,0),a.updateMatrix(),o.setMatrixAt(I++,a.matrix)}F+=9}U+=k}let z=Math.abs(se)>2.44?"Turn around":Math.abs(se)>1.14?se>0?"Right":"Left":X&&X.d<130?X.side+" in "+Math.round(X.d)+" m":"Straight",ie=qt(x,S);if(e.event&&ie<98&&e.event.gates[x.gate+1]){let W=e.event.gates[x.gate+1],re=Uo(S,W).find(k=>qt(S,k)>9)||W,Q=Pn(bi(S,re)-j);Math.abs(Q)>.85&&(z=(Q>0?"Right":"Left")+" at gate")}if(z.includes("at gate")&&x.v>13&&ie<x.v*x.v/(2*e.car.grip*e.car.brakes)+23&&(z="Brake \xB7 "+z),e.event&&x.v>18&&Math.abs(se)<.9){let W=x.v**2/(2.46*e.car.grip*e.car.brakes)+x.v*.23+10,re=X,Q=U,k=S,G=P.at(-2)||x,Z=bi(G,S);for(let ae=x.gate+1;!re&&ae<e.event.gates.length&&Q<W;ae++){let ue=e.event.gates[ae];for(let{e:Ee,forward:Ve}of Is(k,ue).steps){let N=Ve?Ee.pts[0].h:Ee.pts.at(-1).h+tt,Qe=Pn(N-Z);if(Math.abs(Qe)>.82){re={d:Q,side:Qe>0?"Right":"Left"};break}Q+=Ee.len,Z=Ve?Ee.pts.at(-1).h:Ee.pts[0].h+tt}k=ue}re&&re.d>9&&re.d<W&&(z="Brake \xB7 "+re.side+" in "+Math.round(re.d)+" m")}z.includes(" in ")?E=z:E=z+"  \xB7  "+Math.round(U)+" m"}return o.count=I,o.instanceMatrix.needsUpdate=!0,{p:M,nav:E}}}const terrainFiles={"tar":"asphalt_02_diff_2k","normal":"asphalt_02_nor_gl_1k","rough":"asphalt_02_rough_1k","grass":"grass_ground_diff_2k","trail":"gravel_road_diff_1k","rock":"rock_face_diff_2k","sand":"sand_01_diff_1k","snow":"snow_02_diff_1k","wall":"plastered_wall_diff_2k","bark":"pine_bark_diff_1k"};
// The four lightweight models are already generated and cached by starters.py.
// Load them only when entering an expedition. The player model stays separate.
const expeditionModels=[36,37,38,42];
const graphicsTiers=[
  {tree:100,building:620,reach:9000,car:52,mid:150,traffic:1800,grass:80,ground:900,aniso:2,shadow:0},
  {tree:140,building:850,reach:9000,car:85,mid:230,traffic:1800,grass:115,ground:1200,aniso:4,shadow:2048},
  {tree:185,building:1100,reach:9000,car:132,mid:320,traffic:1800,grass:150,ground:1500,aniso:8,shadow:3072}
];
// Distances reach past the point where an object is a pixel or two wide, so
// nothing appears in view. Skipping what is behind the camera pays for it.
// Keep nearby objects in every direction, because their shadows can be seen.
function expeditionView(drive,keep,margin){
  // Draw everything until the first frame, including into the reflection probe.
  if(!drive.live)return ()=>true;
  const dir=Wt(0,0,0);
  Wn.getWorldDirection(dir);
  const len=Math.hypot(dir.x,dir.z)||1,fx=dir.x/len,fz=dir.z/len;
  const ox=Wn.position.x,oz=Wn.position.z,wide=Math.tan(Wn.fov*Math.PI/360)*Wn.aspect*1.25;
  return (x,z,d)=>{
    if(d<keep*keep)return true;
    const u=x-ox,v=z-oz,front=u*fx+v*fz;
    return front>-margin&&Math.abs(u*fz-v*fx)<Math.max(0,front)*wide+margin;
  };
}
// Ease dynamic shadows out before the edge of their map.
function softShadowEdge(scene){
  const seen=new Set();
  scene.traverse(obj=>{
    const mat=obj.material;
    if(!obj.receiveShadow||!mat?.isMeshStandardMaterial||seen.has(mat))return;
    seen.add(mat);
    const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey();
    mat.customProgramCacheKey=()=>key+'-soft-edge';
    mat.onBeforeCompile=(shader,renderer)=>{
      compile.call(mat,shader,renderer);
      shader.fragmentShader=shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',
        rt.shadowmap_pars_fragment.replace('shadowCoord.z += shadowBias;',`
          vec2 border=abs(shadowCoord.xy-.5);
          shadowIntensity*=1.-smoothstep(.36,.498,max(border.x,border.y));
          shadowCoord.z+=shadowBias;`));
    };
    mat.needsUpdate=true;
  });
}
async function prepareExpedition(drive,quality){
  const w=drive.world,files=['tar','normal','rough','trail','rock','wall'];
  files.push('bark');
  if(w.region)files.push(w.ice?'snow':'grass');
  if(!w.region||w.isle)files.push('sand');
  const textures={};
  await Promise.all(files.map(async name=>{
    const img=new Image();
    img.src='materials/'+terrainFiles[name]+'.jpg';
    await img.decode();
    const map=new _s(img);
    if(!['rough','normal'].includes(name))map.colorSpace=en;
    map.wrapS=map.wrapT=Ys;
    map.anisotropy=graphicsTiers[quality].aniso;
    textures[name]=map;
  }));
  drive.maps=textures;
  drive.profile=graphicsTiers[quality];
}
const trafficPaint=[0xdbb779,0xdbdfe8,0x2f4151,0x4489b8,0xb12a22,0xb3b5be,0x19191f,0x2d6153,0x912820,0x303963,0xc16523,0x767986];

// Pack the generator's material groups once per body style. Further passes
// weld vertices on a coarse grid for distant cars, preserving each finish.
// compact is the number of grid cells per metre, or 0 for full detail.
// Wheel vertices keep their hub coordinates so one draw can animate every car.
function fleetGeometry(model,compact){
  const pts=[],norm=[],color=[],metal=[],wheel=[],indices=[];
  model.updateMatrixWorld(true);
  model.traverse(mesh=>{
    if(!mesh.isMesh)return;
    const geo=mesh.geometry,attr=geo.attributes,material=mesh.material;
    const name=material.name,glass=name==='Smoke',paint=name==='Paint';
    const tail=name==='Stop',lamp=name==='LED',part=mesh.parent;
    const hub=part.name.startsWith('Wheel_')?part:part.parent?.name.startsWith('Wheel_')?part.parent:null;
    const base=glass?new we(0x243846):material.color;
    const vertex=Wt(0,0,0),dir=vertex.clone(),seen=new Map(),map=[];
    const smooth=glass||paint;
    for(let i=0;i<attr.position.count;i++){
      vertex.fromBufferAttribute(attr.position,i).applyMatrix4(mesh.matrixWorld);
      const cell=compact?Math.round(vertex.x*compact)+64*Math.round(vertex.y*compact)+4096*Math.round(vertex.z*compact):i;
      if(compact&&seen.has(cell)){map.push(seen.get(cell));continue}
      const index=pts.length/3;
      if(compact)seen.set(cell,index);
      map.push(index);
      dir.fromBufferAttribute(attr.normal,i).transformDirection(mesh.matrixWorld);
      pts.push(vertex.x,vertex.y,vertex.z);norm.push(dir.x,dir.y,dir.z);
      color.push(base.r,base.g,base.b);
      metal.push(paint?1:tail?2:lamp?3:0,smooth?.49:material.metalness,smooth?.185:material.roughness);
      wheel.push(hub&&!compact?1:0,hub?.position.y||0,hub?.position.z||0);
    }
    const source=geo.index?.array;
    for(let j=0;j<(source?.length??map.length);j+=3){
      const a=map[source?source[j]:j],b=map[source?source[j+1]:j+1],c=map[source?source[j+2]:j+2];
      if(a!==b&&b!==c&&a!==c)indices.push(a,b,c);
    }
  });
  const g=new bt();
  for(const [name,data] of [['position',pts],['normal',norm],['finish',metal],['alloy',color],['hub',wheel]])
    g.setAttribute(name,new Ke(data,3));
  g.setIndex(indices);
  return g;
}
function expeditionFleet(scene,drive){
  if(!drive.maps)return ()=>{};
  const cars=[...drive.traffic.cars,...drive.parked],profile=drive.profile,w=drive.world;
  const paint=trafficPaint.map(value=>new we(value));
  const fleet=expeditionModels.map((id,index)=>{
    const body=ko[id+je.length],material=lt(0xffffff,.24,.45,{side:Ut});
    material.envMapIntensity=1.36;
    material.onBeforeCompile=shader=>{
      shader.vertexShader='attribute vec3 finish,alloy,hub;attribute vec2 motion;varying vec3 finishV,coat;varying float stopV;\n'+shader.vertexShader
        .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
          float spin=motion.x*hub.x;
          mat2 rotateHub=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
          objectNormal.yz=rotateHub*objectNormal.yz;`)
        .replace('#include <begin_vertex>',`#include <begin_vertex>
          transformed.yz=rotateHub*(position.yz-hub.yz)+hub.yz;
          finishV=finish;coat=finish.x==1.?instanceColor:alloy;stopV=motion.y;`);
      shader.uniforms.twilight=drive.light;
      shader.fragmentShader='uniform float twilight;varying vec3 finishV,coat;varying float stopV;\n'+shader.fragmentShader
        .replace('#include <color_fragment>','diffuseColor.rgb=coat;')
        .replace('#include <roughnessmap_fragment>','float roughnessFactor=finishV.z;')
        .replace('#include <metalnessmap_fragment>','float metalnessFactor=finishV.y;')
        .replace('#include <emissivemap_fragment>',`
          if(finishV.x==2.)totalEmissiveRadiance=vec3(1.9,.009,.008)*(1.+stopV*3.);
          if(finishV.x==3.)totalEmissiveRadiance=vec3(.93,1.,1.09)*(.87+twilight*4.);`);
    };
    return [0,10,2.6].map(compact=>{
      const geo=fleetGeometry(body,compact);
      geo.setAttribute('motion',new Bi(new Float32Array(cars.length*2),2));
      const mesh=new on(geo,material,cars.length);
      mesh.setColorAt(0,paint[0]);mesh.frustumCulled=false;
      mesh.castShadow=!compact;mesh.receiveShadow=!compact;
      scene.add(mesh);return mesh;
    });
  });
  const anchor=jt(scene);anchor.visible=false;
  const contact=lh(anchor,2.55,5.16,.88);
  contact.material.vertexShader=contact.material.vertexShader.replace('modelViewMatrix*vec4','modelViewMatrix*instanceMatrix*vec4');
  const shadows=new on(contact.geometry,contact.material,cars.length);
  shadows.frustumCulled=false;scene.add(shadows);
  contact.updateMatrix();
  const matrix=new Ze();
  let clock=0;
  return (x,z)=>{
    const now=drive.state.clock,dt=Math.min(.2,now-clock);clock=now;
    for(const set of fleet)for(const mesh of set)mesh.count=0;
    shadows.count=0;
    const seen=expeditionView(drive,60,12);
    for(const c of cars){
      const d=(c.x-x)**2+(c.z-z)**2;
      if(d>profile.traffic**2||!seen(c.x,c.z,d))continue;
      const level=d>profile.mid**2?2:d>profile.car**2?1:0;
      const id=c.paint%fleet.length,mesh=fleet[id][level],slot=mesh.count++;
      const r=Math.cos(c.h),t=Math.sin(c.h),y=c.y??w.sample(c.x,c.z);
      const slope=(a,b)=>c.y!=null?0:Math.atan((w.sample(c.x+a,c.z+b)-w.sample(c.x-a,c.z-b))*.5);
      anchor.position.set(c.x,y+.021,c.z);
      anchor.rotation.set(slope(t,-r),-c.h,slope(r,t),'YXZ');anchor.updateMatrix();
      mesh.setMatrixAt(slot,anchor.matrix);mesh.setColorAt(slot,paint[c.paint%paint.length]);
      c.spin=((c.spin||0)-(c.hold?0:c.v||0)*dt/je[expeditionModels[id]].z[9])%zn;
      mesh.geometry.attributes.motion.setXY(slot,c.spin,c.hold?1:0);
      if(d<450**2)shadows.setMatrixAt(shadows.count++,matrix.multiplyMatrices(anchor.matrix,contact.matrix));
    }
    shadows.instanceMatrix.needsUpdate=true;
    for(const group of fleet)for(const mesh of group){
      mesh.visible=mesh.count>0;
      if(!mesh.visible)continue;
      mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=mesh.geometry.attributes.motion.needsUpdate=true;
    }
  };
}

// Blend physical surface scans in world metres. Use a rotated second octave
// on large ground areas so a repeating square isn't visible on the hills.
function terrainShader(shader,drive){
  const {world:w,maps}=drive;
  if(!maps)return;
  const names=['tar','normal','rough','trail','rock',w.ice?'snow':w.region?'grass':'sand'];
  if(w.isle)names.push('sand');
  for(const name of names){
    shader.uniforms['scan_'+name]={value:maps[name]};
    shader.fragmentShader='uniform sampler2D scan_'+name+';\n'+shader.fragmentShader;
  }
  shader.fragmentShader=shader.fragmentShader.replace('// SURFACE_SCANS',`
    float pathSurface=1.-smoothstep(6.6,6.97,road);
    float offsetD=distance(cameraPosition,land);
    vec2 turnUV=mat2(.782,.623,-.623,.782)*p;
    vec2 roadUV=p*.188;
    vec3 pavement=texture2D(scan_tar,roadUV).rgb;
    float asphaltR=texture2D(scan_rough,roadUV).r;
    vec2 asphaltN=texture2D(scan_normal,roadUV).rg*2.-1.;
    vec3 scree=texture2D(scan_trail,turnUV*.214).rgb;
    vec3 granite=texture2D(scan_rock,vec2(p.x*.49+p.y*.77,land.y+.24*p.y)*.087).rgb;
    vec3 cover=texture2D(scan_${names[5]},p*.183).rgb;
    cover=mix(cover,texture2D(scan_${names[5]},turnUV*.038).rgb,.16+.26*broadScale);
    ${w.isle?'cover=mix(cover,texture2D(scan_sand,turnUV*.13).rgb,dunes);':''}
    vec3 vegetation=mix(vec3(.32),clamp(cover*4.8,vec3(.08),vec3(2.6)),.82);
    ${w.region&&!w.ice?'vegetation=vec3(.31)+clamp(cover*4.6,vec3(.02),vec3(1.54));':''}
    ${w.ice?'vegetation=vec3(.48)+cover*.91;':''}
    ${!w.region?'vegetation=vec3(.42)+cover*1.7;':''}
    float cliffs=${w.region?'max(ridge,biome.y*.78)':'rock'};
    vec3 patina=mix(vegetation,clamp(.21+granite*4.,vec3(.21),vec3(1.75)),cliffs);
    float rut=max(gravel,1.-smoothstep(7.13,9.2,road));
    patina=mix(patina,vec3(.4)+scree*2.6,rut*${w.ice?'.37':'.88'});
    ${w.region?'if(abs(city.x)<377.&&abs(city.y)<217.)patina=.74+scree*.95;':
      'if(p.x> -550.&&p.x<210.&&p.y>780.&&p.y<1170.)patina=.71+scree*1.14;'}
    vec3 finish=clamp(.39+pavement*5.84,vec3(.29),vec3(1.72));
    float paintLine=smoothstep(.17,.62,max(diffuseColor.r,diffuseColor.g));
    finish=mix(finish,vec3(.92+.12*grit),paintLine);
    diffuseColor.rgb*=mix(vec3(.86),mix(patina,finish,pathSurface),1.-smoothstep(99.,635.,offsetD));
  `.replace('broadScale','noise2(p*.011)'))
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,clamp(asphaltR*.7+.21,.48,.93),pathSurface);
      ${w.ice?'roughnessFactor=mix(roughnessFactor,.21,dunes*(1.-pathSurface));':''}`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      vec3 bump=mat3(viewMatrix)*vec3(asphaltN.x,0.,asphaltN.y);
      normal=normalize(normal+bump*pathSurface*.61*(1.-smoothstep(45.,105.,offsetD)));`);
}

// Every face carries a surface kind in the high byte of its colour, a seed and
// its own size in metres. One shader can then lay bricks, boards and tiles, or
// look through a window into a room, without textures or extra draw calls.
const SKIN={glass:1,shop:2,brick:3,plaster:4,boards:5,tiles:6,rock:7,leaf:8,planks:9,lamp:10,tower:11,rail:12,snow:13,fabric:14};
const skin=(kind,hex)=>SKIN[kind]*0x1000000+hex;
function structureBatch(){return {p:[],c:[],pane:[],skin:[],indices:[]}}
function pushFace(batch,pts,rgb,kind,shade){
  const idx=batch.p.length/3,low=[0,1,2].map(i=>Math.min(...pts.map(p=>p[i])));
  const size=[0,1,2].map(i=>Math.max(...pts.map(p=>p[i]))-low[i]);
  const flat=size[1]<.001,u=flat||size[0]>size[2]?0:2,v=flat?2:1;
  const seed=Math.abs(Math.sin(low[0]*12.99+low[1]*78.23+low[2]*37.72+size[u])*43758.5)%1;
  for(const pt of pts){
    batch.p.push(...pt);batch.c.push(rgb.r*shade,rgb.g*shade,rgb.b*shade);
    batch.pane.push(pt[u]-low[u],pt[v]-low[v],size[u],size[v]);
    batch.skin.push(kind,seed);
  }
  batch.indices.push(idx,idx+1,idx+2,idx,idx+2,idx+3);
}
// Round off gentle edges and leave sharp ones. Batched scenery smooths only
// its rocks, leaves and snow, which keeps loading quick.
function softenNormals(g,batch,all){
  const p=batch.p,n=g.attributes.normal.array,count=p.length/3,next=new Int32Array(count),heads=new Map(),out=n.slice();
  const natural=i=>{const k=batch.skin[2*i];return all||k===7||k===8||k===13};
  const key=i=>((Math.round(p[3*i]*40)+262144)*524288+Math.round(p[3*i+2]*40)+262144)*16384+(Math.round(p[3*i+1]*25)+2048&16383);
  for(let i=0;i<count;i++)if(natural(i)){const k=key(i);next[i]=heads.get(k)??-1;heads.set(k,i)}
  for(const head of heads.values())for(let i=head;i>=0;i=next[i]){
    let x=0,y=0,z=0;
    for(let j=head;j>=0;j=next[j]){
      const dot=n[3*i]*n[3*j]+n[3*i+1]*n[3*j+1]+n[3*i+2]*n[3*j+2];
      if(dot>.6){x+=n[3*j];y+=n[3*j+1];z+=n[3*j+2]}
    }
    const l=1/(Math.hypot(x,y,z)||1);out[3*i]=x*l;out[3*i+1]=y*l;out[3*i+2]=z*l;
  }
  n.set(out);
}
// Refine a coarse ring-by-ring rock shape and cut gullies into it.
function carveRock(face,rows,tints,shades,around,along,crag){
  const U=rows[0].length;
  const curve=(row,u)=>{
    const i=Math.floor(u),f=u-i,q=k=>row[(i+k+U)%U],[a,b,c,d]=[q(-1),q(0),q(1),q(2)];
    return b.map((v,k)=>v+.35*f*(c[k]-a[k]+f*(2*a[k]-5*v+4*c[k]-d[k]+f*(3*(v-c[k])+d[k]-a[k])))+.3*f*(c[k]-v));
  };
  const middle=rows.map(r=>[0,1,2].map(k=>r.reduce((s,p)=>s+p[k],0)/U));
  let last;
  for(let v=0;v<rows.length-1;v++){
    const steps=along(v);
    for(let s=v?1:0;s<=steps;s++){
      const t=s/steps,c=middle[v].map((q,k)=>nt(q,middle[v+1][k],t)),ring=[];
      for(let i=0;i<U*around;i++){
        const a=curve(rows[v],i/around),b=curve(rows[v+1],i/around),k=1+crag(i/around/U*zn,v+t);
        ring.push(a.map((q,j)=>c[j]+(nt(q,b[j],t)-c[j])*k));
      }
      if(last&&s)for(let i=0;i<ring.length;i++){
        const j=(i+1)%ring.length;
        face(last[i],ring[i],ring[j],last[j],skin('rock',tints[v]),shades[v][Math.floor(i/around)]);
      }
      last=ring;
    }
  }
}
function structureGeometry(batch,all=false){
  const g=new bt();
  for(const [name,data,width] of [['position',batch.p,3],['color',batch.c,3],['pane',batch.pane,4],['skin',batch.skin,2]])
    g.setAttribute(name,new Ke(data,width));
  g.setIndex(batch.indices);g.computeVertexNormals();softenNormals(g,batch,all);
  return g;
}
// A leafy ball: an outer shell with gaps between the leaves over a dark core.
function foliageBall(face,x,y,z,rx,ry,rz,col,sides=9,rings=5){
  for(const [k,hex] of [[.83,0x16240f],[1,skin('leaf',col)]]){
    let prev;
    for(let j=0;j<=rings;j++){
      const a=Math.PI*j/rings,row=[];
      for(let i=0;i<=sides;i++){
        const b=zn*i/sides,bump=k*(1+.09*Math.sin(i%sides*2.4+j*1.7+x)+.06*Math.sin(i%sides*4.1-j));
        row.push([x+rx*bump*Math.sin(a)*Math.cos(b),y+ry*k*Math.cos(a),z+rz*bump*Math.sin(a)*Math.sin(b)]);
      }
      if(prev)for(let i=0;i<sides;i++)face(prev[i],prev[i+1],row[i+1],row[i],hex);
      prev=row;
    }
  }
}

function structureShader(shader,drive){
  if(!drive.maps)return;
  const maps=drive.maps,region=drive.world.region;
  Object.assign(shader.uniforms,{facade:{value:maps.wall},stoneMap:{value:maps.rock},dark:drive.light});
  shader.vertexShader=`attribute vec4 pane;attribute vec2 skin;
    varying vec3 blockPos,faceN,worldP,worldN,worldT;varying vec4 paneV;varying vec2 skinV;\n`+
    shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    blockPos=position;faceN=normal;paneV=pane;skinV=skin;
    mat4 placed=modelMatrix;
    #ifdef USE_INSTANCING
      placed=modelMatrix*instanceMatrix;
      skinV.y=fract(skin.y+dot(instanceMatrix[3].xz,vec2(.1371,.2713)));
    #endif
    worldP=(placed*vec4(position,1.)).xyz;
    worldN=mat3(placed)*normal;
    worldT=mat3(placed)*(abs(normal.x)>abs(normal.z)?vec3(0.,0.,1.):vec3(1.,0.,0.));
  `);
  shader.fragmentShader=`uniform sampler2D facade,stoneMap;uniform float dark;
    varying vec3 blockPos,faceN,worldP,worldN,worldT;varying vec4 paneV;varying vec2 skinV;
\n`+(shader.fragmentShader
    .replace('void main() {',`    vec3 skinGlow;float skinHeight;
    ${region?er:''}
    // Packaging colours: mostly cream, brown and grey with the odd accent.
    vec3 stock(float r,float seed){
      vec3 hue=.5+.5*cos(6.28*(r*5.3+seed+vec3(0.,.31,.63)));
      vec3 plain=mix(vec3(.44,.37,.27),vec3(.20,.17,.14),fract(r*9.));
      return mix(plain,hue*vec3(.46,.36,.32),.28+.42*step(.72,fract(r*17.)))*(.6+.55*fract(r*23.));
    }
    // March into a box room behind the glass. x runs along the pane, z goes in.
    vec3 interior(vec2 at,vec2 size,vec3 dir,float seed,float far,bool shop,float calm){
      float depth=shop?5.2:3.4;
      vec3 o=vec3(at,0.);
      // Keep the sign at eye level, where the ray runs parallel to the floor.
      if(abs(dir.x)<.002)dir.x=dir.x<0.?-.002:.002;
      if(abs(dir.y)<.002)dir.y=dir.y<0.?-.002:.002;
      float tx=((dir.x>0.?size.x:0.)-o.x)/dir.x;
      float ty=((dir.y>0.?size.y:0.)-o.y)/dir.y;
      float tz=depth/dir.z,t=min(tz,min(tx,ty));
      vec3 hit=o+dir*t;
      vec3 paint=mix(vec3(.50,.40,.29),vec3(.36,.42,.41),step(.5,fract(seed*7.3)));
      paint=mix(paint,vec3(.52,.30,.21),step(.78,fract(seed*3.7)));
      vec3 col=paint*(.72+.2*noise2(hit.xy*3.));
      if(t==ty){
        col=dir.y>0.?vec3(.62,.58,.50):vec3(.22,.13,.07)*(.8+.4*step(.5,fract(hit.x*2.6)));
        if(dir.y>0.&&shop)col+=vec3(1.3,1.12,.8)*step(.8,fract(hit.z*.55))*step(.25,fract(hit.x*.8));
      }else if(shop&&(t==tz||fract(seed*5.)>.4)){
        // Shelves of goods, as blocks of colour that even out with distance.
        float along=t==tz?hit.x:hit.z;
        vec2 cell=vec2(along*5.2,hit.y*2.1),id=floor(cell),f=fract(cell);
        float r=hash(id+seed*91.);
        vec3 goods=stock(r,seed);
        float item=step(f.x,.86)*step(.12,f.y)*step(f.y,.42+.5*hash(id.yx+3.))*step(hit.y,size.y*.84);
        vec3 shelf=mix(vec3(.17,.105,.062)*(f.y<.12?1.9:1.),goods,item);
        col=mix(mix(vec3(.22,.17,.12),col,.35),shelf,calm*.9);
      }
      float light=(shop?.8:.5)*(1.-.62*hit.z/depth)*(.72+.28*hit.y/size.y);
      col*=light;
      if(shop){
        // A counter with boxes and jars, then plants and a menu board by the glass.
        for(int layer=0;layer<2;layer++){
          vec3 d=o+dir*((layer==0?2.1:.55)/dir.z);
          if(d.x<0.||d.x>size.x||d.y<0.)continue;
          float rate=layer==0?3.1:1.15,slot=floor(d.x*rate+seed*7.),r=hash(vec2(slot,seed*57.+float(layer)));
          vec2 c=vec2((fract(d.x*rate+seed*7.)-.5)/rate,d.y-(layer==0?.78:.26));
          float base=step(d.y,layer==0?.78:.26);
          vec2 half2=vec2(.07+.07*r,.10+.17*fract(r*7.));
          float body=step(length(max(abs(c-vec2(0.,half2.y))-half2+.035,0.)),.035)*step(.3,fract(r*13.));
          vec3 ware=stock(r,seed+.3);
          if(layer==1&&r>.5){
            // Potted plant: a ragged crown over a clay pot.
            float crown=length((c-vec2(0.,.46))*vec2(1.,.85));
            body=max(step(abs(c.x),.1-.06*(.2-c.y))*step(c.y,.2),step(crown,.24+.08*noise2(d.xy*23.)));
            ware=c.y>.2?vec3(.10,.17,.06)*(.6+.9*noise2(d.xy*31.)):vec3(.33,.16,.09);
          }
          col=mix(col,ware*(layer==0?.75:.95),body*calm);
          col=mix(col,mix(vec3(.20,.125,.075),vec3(.13,.15,.145),step(.5,fract(seed*9.)))*(.8+.2*step(.06,fract(d.x*1.6))),base);
        }
      }
      return col;
    }
    vec3 bumped(vec3 n,float h){
      vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
      vec3 r1=cross(py,n),r2=cross(n,px);
      float det=dot(px,r1);
      vec3 grad=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);
      return normalize(abs(det)*n-grad);
    }
    void main() {
      skinGlow=vec3(0.);skinHeight=0.;`)
    .replace('#include <metalnessmap_fragment>',`
      #include <metalnessmap_fragment>
      int kind=int(skinV.x+.5);float seed=skinV.y,away=length(vViewPosition);
      vec2 q=abs(faceN.y)>.72?blockPos.xz:vec2(abs(faceN.x)>.66?blockPos.z:blockPos.x,blockPos.y);
      vec2 px=fwidth(q)+.0001;
      vec3 base=diffuseColor.rgb;
      if(kind==1||kind==2||kind==11){
        bool shop=kind==2,tower=kind==11;
        vec2 at=paneV.xy,size=paneV.zw;
        float room=seed;
        if(tower){
          // Curtain wall: split one tall face into floors and bays.
          vec2 bay=vec2(size.x/max(1.,floor(size.x/2.4)),4.4),id=floor(at/bay);
          at=mod(at,bay);size=bay;room=hash(id+seed*37.);
        }
        vec3 eye=normalize(worldP-cameraPosition),n=normalize(worldN);
        if(dot(n,eye)>0.)n=-n;
        vec3 dir=vec3(dot(eye,normalize(worldT)),eye.y,max(.07,-dot(n,eye)));
        float calm=1.-smoothstep(38.,130.,away);
        vec3 view=interior(clamp(at,vec2(0.),size),size,dir,room,away,shop,calm);
        float lit=step(shop?.06:tower?.5:.42,fract(room*13.7));
        float power=shop?mix(.5,1.3,dark):mix(.16+.2*step(.86,fract(room*5.1)),lit*1.35+.02,dark);
        vec3 tone=mix(vec3(1.),mix(vec3(1.,.72,.42),vec3(.86,.91,1.),step(.82,fract(room*23.))),dark);
        view*=power*tone;
        if(!shop&&!tower){
          // Curtains and roller blinds, different in every window.
          float gap=.30+.62*fract(room*31.),side=abs(at.x/size.x-.5)*2.;
          vec3 cloth=mix(vec3(.70,.66,.58),vec3(.52,.33,.27),step(.72,fract(room*17.)));
          float folds=.72+.28*sin(at.x*44.+sin(at.y*2.)*.6)*calm;
          float drawn=smoothstep(gap,gap+.03,side)*step(.18,fract(room*11.));
          drawn=max(drawn,step(size.y*(.35+.6*fract(room*41.)),at.y)*step(.66,fract(room*19.)));
          view=mix(view,cloth*folds*mix(.30,.06+lit*.85,dark)*tone,drawn);
        }
        // Painted frame and glazing bars, kept a pixel wide at range.
        vec2 rim=min(at,size-at),wide=fwidth(at)+.0001;
        float bar=1.-smoothstep(.07,.07+wide.x*1.2,rim.x);
        bar=max(bar,1.-smoothstep(.07,.07+wide.y*1.2,rim.y));
        if(shop){
          bar=max(bar,1.-smoothstep(.03,.03+wide.y,abs(at.y-size.y*.8)));
          if(size.x>3.)bar=max(bar,1.-smoothstep(.028,.028+wide.x,abs(abs(at.x-size.x*.5)-size.x*.17)));
        }else if(!tower){
          bar=max(bar,1.-smoothstep(.026,.026+wide.x,abs(at.x-size.x*.5)));
          bar=max(bar,1.-smoothstep(.026,.026+wide.y,abs(at.y-size.y*.64)));
        }
        if(min(size.x,size.y)<.3)bar=1.;
        vec3 frame=shop||tower?vec3(.045,.052,.06):vec3(.74,.71,.64);
        skinGlow=view*(1.-bar);
        diffuseColor.rgb=mix(tower?vec3(.30,.37,.43):vec3(.15,.175,.19),frame,bar);
        metalnessFactor=1.-bar;
        roughnessFactor=mix(tower?.09:.045,.5,bar);
      }else if(kind==3){
        vec2 brick=vec2(.31,.105);
        float row=floor(q.y/brick.y);
        vec2 b=vec2(q.x/brick.x+.5*mod(row,2.),q.y/brick.y),id=floor(b),f=fract(b);
        vec2 w=px/brick;
        float clear=1.-smoothstep(.22,.75,max(w.x,w.y));
        float joint=min(smoothstep(.02,.035+w.x,min(f.x,1.-f.x)),smoothstep(.055,.1+w.y,min(f.y,1.-f.y)));
        float r=hash(id);
        vec3 clay=base*(.70+.5*r)*mix(vec3(1.),vec3(1.1,.9,.8),step(.8,hash(id+7.)));
        vec3 mortar=mix(vec3(.31,.28,.245),base,.42);
        diffuseColor.rgb=mix(base*.92,mix(mortar,clay,joint),clear)*(.82+.3*noise2(q*.7+seed*9.));
        skinHeight=clear*(joint*.011+.004*noise2(q*26.));
        roughnessFactor=.9;
      }else if(kind==4){
        vec3 clay=texture2D(facade,q*.21).rgb;
        float stain=noise2(vec2(q.x*1.7,q.y*.22)+seed*31.);
        diffuseColor.rgb=base*clamp(.26+clay*1.42,.5,1.4)*(.87+.2*noise2(q*.43+seed*17.)-.13*smoothstep(.6,.95,stain));
        skinHeight=(1.-smoothstep(14.,45.,away))*(.016*dot(clay,vec3(.4))+.005*noise2(q*19.));
        roughnessFactor=.93;
      }else if(kind==5||kind==9){
        vec2 g=kind==5?q.yx:q;
        float pitch=kind==5?.19:.27,id=floor(g.x/pitch),f=fract(g.x/pitch);
        float w=px[kind==5?1:0]/pitch,clear=1.-smoothstep(.2,.7,w);
        float grain=noise2(vec2(g.x*38.,g.y*1.4)+id*13.);
        float seam=smoothstep(.0,.07+w,f)*smoothstep(0.,.05+w,1.-f);
        float worn=noise2(vec2(g.y*.6,id*3.1));
        diffuseColor.rgb=base*mix(.9,(.74+.2*grain+.22*hash(vec2(id,3.)))*mix(.34,1.,seam),clear)*(.88+.2*worn);
        skinHeight=clear*(.016*f*seam+.002*grain);
        roughnessFactor=.84;
      }else if(kind==6){
        // Overlapping tiles. The slope runs along x on every pitched roof.
        vec2 tile=vec2(.34,.27);float run=abs(q.x);
        float row=floor(run/tile.x);
        vec2 b=vec2(run/tile.x,q.y/tile.y+.5*mod(row,2.)),id=floor(b),f=fract(b);
        vec2 w=px/tile;float clear=1.-smoothstep(.22,.75,max(w.x,w.y));
        float curve=1.-pow(abs(f.y-.5)*2.,3.);
        float lip=smoothstep(0.,.14,1.-f.x);
        diffuseColor.rgb=base*mix(.82,(.6+.46*hash(id))*(.5+.5*lip)*(.7+.34*curve),clear)*(.82+.3*noise2(q*.5));
        skinHeight=clear*(.03*f.x*lip+.018*curve);
        roughnessFactor=.8;
      }else if(kind==7){
        vec3 nn=pow(abs(faceN),vec3(4.));nn/=nn.x+nn.y+nn.z;
        vec3 s=blockPos*.105;
        vec3 skinA=texture2D(stoneMap,s.zy).rgb*nn.x+texture2D(stoneMap,s.xz).rgb*nn.y+texture2D(stoneMap,s.xy).rgb*nn.z;
        s*=4.3;
        vec3 skinB=texture2D(stoneMap,s.zy).rgb*nn.x+texture2D(stoneMap,s.xz).rgb*nn.y+texture2D(stoneMap,s.xy).rgb*nn.z;
        float close=1.-smoothstep(18.,75.,away);
        float l=dot(skinA,vec3(.4)),m=dot(skinB,vec3(.4));
        ${region?'':`vec3 far3=blockPos*.019;
        float big=dot(texture2D(stoneMap,far3.zy).rgb*nn.x+texture2D(stoneMap,far3.xz).rgb*nn.y+texture2D(stoneMap,far3.xy).rgb*nn.z,vec3(.4));
        base*=.5+big*2.;`}
        ${region?'':'l=mix(l,.2,.85*smoothstep(35.,190.,away));'}
        diffuseColor.rgb=base*(.34+l*2.5)*mix(1.,.62+m*1.35,close);
        skinHeight=l*.85*(1.-smoothstep(120.,420.,away))+m*.1*close;
        roughnessFactor=.95;
      }else if(kind==8){
        // Two staggered layers of leaves. Only the gaps between both are open.
        vec2 g=q*13.+noise2(q*3.)*1.2,id=floor(g),f=fract(g)-.5;
        vec2 g2=q*11.+vec2(3.4,7.7),id2=floor(g2),f2=fract(g2)-.5;
        float r=hash(id),turn=r*6.28;
        float under=length(f2*vec2(1.,1.4));
        bool top=length(f*vec2(1.,1.5))<.47;
        if(!top){r=hash(id2)*.6;turn=r*9.;f=f2;}
        f=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*f;
        float near=1.-smoothstep(18.,50.,away);
        if(!top&&under>.56&&near>.4)discard;
        diffuseColor.rgb=base*mix(.9,(top?.72:.42)+.62*r,near)*(.78+.44*noise2(q*1.6))*(1.-.22*step(abs(f.y),.035)*near);
        skinHeight=near*.016*(r+f.x*.5);
        roughnessFactor=.78;
      }else if(kind==10){
        skinGlow=base*mix(.45,4.2,dark);
      }else if(kind==12){
        diffuseColor.rgb=base*.5;metalnessFactor=1.;roughnessFactor=.1;
        skinGlow=base*.09*(1.-dark);
      }else if(kind==13){
        diffuseColor.rgb=base*(.9+.12*noise2(q*1.4));
        skinHeight=.05*noise2(q*2.3)+.004*noise2(q*31.)*(1.-smoothstep(10.,40.,away));
        roughnessFactor=.72;
      }else if(kind==14){
        float weave=sin(q.x*190.)*sin(q.y*190.)*(1.-smoothstep(4.,14.,away));
        diffuseColor.rgb=base*(.93+.07*weave)*(.9+.16*noise2(q*2.));
        roughnessFactor=.95;
      }else{
        vec3 clay=texture2D(facade,q*.27).rgb;
        vec3 rockSkin=texture2D(stoneMap,q*.157).rgb;
        vec3 detail=mix(clamp(.15+clay*1.62,.47,1.53),.43+rockSkin*2.73,${region?'smoothstep(.07,.33,1.-max(max(abs(faceN.y),abs(faceN.z)),abs(faceN.x)))':'.67'});
        diffuseColor.rgb*=detail;
      }
      #ifdef USE_INSTANCING
        // Splash dirt around the foot of a wall.
        if(kind>=3&&kind<=5){
          diffuseColor.rgb*=.62+.38*smoothstep(-.2,1.9,blockPos.y+.5*noise2(q*2.));
          // Shade under the eaves of a full-height wall.
          if(paneV.w>5.&&abs(faceN.y)<.3)diffuseColor.rgb*=.58+.42*smoothstep(0.,1.5,paneV.w-paneV.y);
        }
        if(kind==1||kind==2){
          float lid=.45+.55*smoothstep(0.,kind==2?.9:.4,paneV.w-paneV.y);
          diffuseColor.rgb*=lid;skinGlow*=mix(lid,1.,dark);
        }
      #endif
    `)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      if(skinHeight!=0.)normal=bumped(normal,skinHeight);`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      totalEmissiveRadiance+=skinGlow;`));
}

// Soft contact shading where things meet the ground. Each footprint is one
// instanced quad with a falloff in metres, so there is no screen-space pass.
function contactShade(scene,drive){
  const items=[],{sample}=drive.world,limit=1100,range=120;
  const add=(x,z,angle,hw,hd,soft,power,y)=>{items.push({x,z,y,angle,hw,hd,soft:soft*1.7,power:Math.min(.9,power*1.45)})};
  if(!drive.maps)return {add,update(){}};
  const quad=new mn(2,2);quad.rotateX(-tt/2);
  const foot=new Bi(new Float32Array(limit*4),4);quad.setAttribute('foot',foot);
  const mat=new Kt({color:0,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  mat.customProgramCacheKey=()=>'contact';
  mat.onBeforeCompile=s=>{
    s.vertexShader='attribute vec4 foot;varying vec4 footV;varying vec3 spot;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      footV=foot;spot=vec3(position.xz*(foot.xy+foot.z),
        1.-smoothstep(${range*.65}.,${range}.,distance(cameraPosition.xz,instanceMatrix[3].xz)));
    `);
    s.fragmentShader='varying vec4 footV;varying vec3 spot;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      float gap=1.-min(1.,length(max(abs(spot.xy)-footV.xy,0.))/footV.z);
      diffuseColor.a=footV.w*gap*sqrt(gap)*spot.z;
    `);
  };
  const mesh=new on(quad,mat,limit);mesh.count=0;mesh.frustumCulled=false;scene.add(mesh);
  const m=new Ze();let px=Infinity,pz=Infinity;
  function settle(p){
    const y=p.y??sample(p.x,p.z),{x,z}=p,u=p.hw+p.soft,v=p.hd+p.soft,c=Math.cos(p.angle),s=Math.sin(p.angle);
    const e=Math.max(.5,Math.min(u,v));
    const gx=p.y!=null?0:(sample(x+e,z)-sample(x-e,z))/(2*e),gz=p.y!=null?0:(sample(x,z+e)-sample(x,z-e))/(2*e);
    // Leave out a wide footprint when the ground below it isn't flat.
    const bent=p.y==null&&u>3&&[[1,1],[1,-1],[-1,1],[-1,-1]].some(([a,b])=>{
      const dx=c*u*a+s*v*b,dz=-s*u*a+c*v*b;return Math.abs(sample(x+dx,z+dz)-y-gx*dx-gz*dz)>.14;
    });
    p.m=bent?null:[c*u,0,s*v,x,(gx*c-gz*s)*u,1,(gx*s+gz*c)*v,y+.03,-s*u,0,c*v,z,0,0,0,1];
  }
  return {add,update(x,z){
    if((px-x)**2+(pz-z)**2<64)return;
    px=x;pz=z;let n=0;
    for(const p of items){
      if(n===limit||(p.x-x)**2+(p.z-z)**2>(range+12)**2)continue;
      if(p.m===undefined)settle(p);
      if(!p.m)continue;
      foot.setXYZW(n,p.hw,p.hd,p.soft,p.power);mesh.setMatrixAt(n++,m.set(...p.m));
    }
    mesh.count=n;mesh.visible=n>0;foot.needsUpdate=mesh.instanceMatrix.needsUpdate=true;
  }};
}

// Town buildings. level 2 is the close model, 1 drops the small trim, and
// 0 keeps the walls, roof and windows. All three use the same surfaces, so
// the change between them is hard to see.
function townBuilding(kit,theme,i,level){
  const {box,face,beam}=kit,{ice,isle}=theme;
  const cottage=i>=6,floors=cottage?2:isle?4+i*2:3+i%3,H=floors*3.4+1;
  const stone=0xb3aa97,slate=0x2b333b,wood=0x5b4030,ivory=ice?0xe9e4d8:0xded5c0;
  const wall=ice?[skin('boards',0x8e3329),skin('boards',0xc08c3a),skin('boards',0x41677a),skin('plaster',0xd9d2c1),skin('boards',0x5b3a2e),skin('boards',0x47684f)][i%6]:
    isle?skin('plaster',[0xead2ab,0x8fbfc0,0xdf9478,0xe9e4d3,0x7fb5a6,0xdcb3b0][i%6]):
    [skin('brick',0xa5573d),skin('plaster',0xdcc592),skin('brick',0x8f4636),skin('plaster',0xe2d8c3),skin('plaster',0xa9b39f),skin('brick',0xb98a62)][i%6];
  const roof=ice?skin('snow',0xe7f0f7):skin('tiles',i%2?0x4a525b:0x96492f);
  const trim=ice?0x3a2a22:[0x1f4a3d,0x30475c,0x5f2a26][i%3],glass=skin('glass',0x8fa3ad);
  // Open-backed box for trim that sits against a wall.
  const slab=(x,y,z,w,h,d,col,dir=1)=>{
    const a=x-w/2,b=x+w/2,f=z+dir*d,t=y+h;
    face([a,y,f],[b,y,f],[b,t,f],[a,t,f],col);
    face([a,t,z],[b,t,z],[b,t,f],[a,t,f],col);
    face([a,y,z],[a,y,f],[a,t,f],[a,t,z],col);
    face([b,y,z],[b,y,f],[b,t,f],[b,t,z],col);
    if(level>1)face([a,y,z],[b,y,z],[b,y,f],[a,y,f],col,.7);
  };
  const side=(s,y,z,w,h,d,col)=>{
    const x=s*8,f=s*(8+d),a=z-w/2,b=z+w/2,t=y+h;
    face([f,y,a],[f,y,b],[f,t,b],[f,t,a],col);
    face([x,t,a],[x,t,b],[f,t,b],[f,t,a],col);
    if(level<2)return;
    for(const e of [a,b])face([x,y,e],[f,y,e],[f,t,e],[x,t,e],col);
  };
  const paneZ=(x,y,w,h,z,col=glass)=>face([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],col);
  const paneX=(s,y,z,w,h,d=.03)=>face([s*(8+d),y,z-w/2],[s*(8+d),y,z+w/2],[s*(8+d),y+h,z+w/2],[s*(8+d),y+h,z-w/2],glass);

  box(0,cottage?-7:-2,0,16,H+(cottage?7:2),13,wall);
  if(isle){
    box(0,H,0,16.5,.75,13.5,skin('plaster',0xe9e4d6));
    box(0,H+.1,0,15.4,.67,12.4,0x77736a);
    if(level)for(const x of [-3.2,2.6])box(x,H+.7,x*.5,3.4,1.5,2.6,0x8c8f8f);
  }else{
    // Pitched roof with a real overhang, bargeboards and a ridge.
    const rise=ice?6.1:4.3,run=8.75,z=7.1,drop=.28;
    for(const d of [-1,1]){
      face([0,H+rise,-z],[0,H+rise,z],[d*run,H-drop,z],[d*run,H-drop,-z],roof);
      face([d*8,H,d*0+6.5],[0,H,6.5],[0,H+rise-.36,6.5],[d*8,H,6.5],wall);
      face([d*8,H,-6.5],[0,H,-6.5],[0,H+rise-.36,-6.5],[d*8,H,-6.5],wall);
      if(level){
        face([0,H+rise-.3,-z],[0,H+rise-.3,z],[d*run,H-drop-.3,z],[d*run,H-drop-.3,-z],wood,.6);
        for(const e of [-z,z])face([0,H+rise,e],[0,H+rise-.42,e],[d*run,H-drop-.42,e],[d*run,H-drop,e],ice?ivory:wood);
        face([d*run,H-drop,-z],[d*run,H-drop,z],[d*run,H-drop-.3,z],[d*run,H-drop-.3,-z],slate);
      }
    }
    if(level)beam([0,H+rise+.02,-z],[0,H+rise+.02,z],.17,ice?0xeef4f8:0x6b3a2a,6);
    paneZ(0,H+.75,1.5,1.75,6.54);
    if(level){slab(0,H+.55,6.5,1.95,.16,.3,stone);slab(0,H+2.54,6.5,1.9,.18,.16,stone)}
    for(const d of [-1,1])for(const k of [-3.7,0,3.7]){
      // Dormers on both slopes, each with its own little roof.
      const x0=d*5.9,f=d*6.7,y=H+rise*.2,top=y+1.75;
      face([f,y,k-.85],[f,y,k+.85],[f,top,k+.85],[f,top,k-.85],ivory);
      face([f+d*.03,y+.2,k-.6],[f+d*.03,y+.2,k+.6],[f+d*.03,top-.12,k+.6],[f+d*.03,top-.12,k-.6],glass);
      for(const e of [-1,1]){
        face([f,y,k+e*.85],[f,top,k+e*.85],[d*(run*(1-(top-H)/rise)),top,k+e*.85],[x0,y,k+e*.85],wall);
        face([f+d*.2,top+.62,k],[d*2.6,top+.62,k],[d*2.6,top-.1,k+e*1.1],[f+d*.2,top-.1,k+e*1.1],roof);
        face([f,top,k+e*.85],[f,top,k],[f,top+.56,k],[f,top,k+e*.85],ivory);
      }
    }
    const cx=3.9;
    box(cx,H+rise*.3,-2.6,1.25,rise*.95+.9,1.7,skin('brick',ice?0x7b4436:0x8a4b39));
    if(level){
      box(cx,H+rise*1.25+.85,-2.6,1.5,.22,1.95,stone);
      for(const k of [-.45,.45])beam([cx,H+rise*1.25+1.05,-2.6+k],[cx,H+rise*1.25+1.65,-2.6+k],.17,0x9a5638,7,.85);
    }
  }

  const bays=isle?[-5.6,-2.8,0,2.8,5.6]:cottage?[-5,0,5]:[-5.7,-1.9,1.9,5.7];
  for(let f=1;f<floors;f++){
    const y=1.3+f*3.4;
    if(isle){
      for(const d of [-1,1])for(const x of bays)paneZ(x,y-.28,2.55,2.6,d*6.53);
      // Deep balconies with glass fronts and thin handrails.
      slab(0,y-.62,6.5,15.6,.26,1.85,skin('plaster',0xe9e4d6));
      if(level){
        face([-7.7,y-.36,8.25],[7.7,y-.36,8.25],[7.7,y+.55,8.25],[-7.7,y+.55,8.25],skin('rail',0x9fc7c6));
        slab(0,y+.55,8.2,15.5,.07,.12,0xd9dcda);
        for(const e of [-1,1])face([e*7.72,y-.36,6.5],[e*7.72,y-.36,8.25],[e*7.72,y+.55,8.25],[e*7.72,y+.55,6.5],skin('rail',0x9fc7c6));
        if(level>1)for(const x of [-3.9,3.9])slab(x,y-.36,6.5,.16,2.9,1.7,skin('plaster',0xe2dccb));
      }
      for(const d of [-1,1])for(const z of [-4,0,4])paneX(d,y-.05,z,2.2,2.1);
      continue;
    }
    for(const x of bays){
      paneZ(x,y,1.5,2.05,6.54);
      paneZ(x,y,1.4,1.95,-6.54);
      if(!level)continue;
      if(ice){
        // White carved surrounds on the timber houses.
        for(const e of [-1,1])slab(x+e*.86,y-.06,6.5,.22,2.2,.16,ivory);
        slab(x,y+2.06,6.5,2.2,.3,.24,ivory);slab(x,y-.22,6.5,2.1,.17,.34,ivory);
      }else{
        slab(x,y+2.06,6.5,1.95,.27,.12,stone);slab(x,y-.18,6.5,1.95,.17,.3,stone);
        if(i%3!==2)for(const e of [-1,1])slab(x+e*1.08,y-.02,6.5,.56,2.1,.09,skin('boards',trim));
      }
      if(level>1&&(f*3+Math.round(x)+i)%4===0){
        slab(x,y-.02,6.62,1.45,.26,.34,wood);
        for(const q of [-.45,0,.45])foliageBall(face,x+q,y+.3,6.82,.3,.22,.2,[0x54743a,0x8f3a46,0x5d7f3e][(f+Math.round(q*3)+3)%3],6,3);
      }
    }
    for(const s of [-1,1])for(const z of [-4.2,0,4.2]){
      paneX(s,y,z,1.4,2);
      if(level){side(s,y-.17,z,1.85,.16,.26,ice?ivory:stone);side(s,y+2.01,z,1.85,.25,.1,ice?ivory:stone)}
    }
    if(level&&f<floors-1&&!ice&&i%2)slab(0,y+2.78,6.5,16.1,.16,.14,stone);
  }
  if(!isle&&level){
    // Cornice, downpipes and quoins.
    if(!ice)slab(0,H-.42,6.5,16.2,.3,.3,stone);
    for(const x of [-7.75,7.75]){
      if(ice)slab(x,0,6.5,.34,H,.1,ivory);
      else if(level>1&&i%3!==1)for(let y=0,n=0;y<H-.8;y+=.62,n++)slab(x-Math.sign(x)*(n%2?.1:0),y,6.5,n%2?.72:.5,.56,.06,stone);
    }
    if(level>1)beam([7.2,0,6.62],[7.2,H-.4,6.62],.07,slate,5);
  }

  // Ground floor. Two wide shop windows either side of the door.
  box(0,-1,0,16.2,1.35,13.2,0x7f796d);
  const shopfront=ice?[0x24414e,0x3f2a22,0x4c1f1c][i%3]:isle?[0xe4ded0,0x2b6468,0xd9cdb6][i%3]:[0x17362e,0x1d2b3c,0x47201d][i%3];
  const open=skin('shop',0x8fa3ad),doorway=1.55;
  for(const s of [-1,1]){
    const w=cottage?2.5:5.1,x=s*(cottage?4.6:4.25);
    if(level){
      slab(x,.3,6.5,w+.4,.62,.24,shopfront);
      slab(x,.92,6.5,w+.5,.08,.34,ice?ivory:stone);
    }
    paneZ(x,level?1:.5,w,level?2.3:2.8,6.6,cottage?glass:open);
  }
  paneZ(0,.36,doorway,2.5,6.58,cottage?skin('planks',trim):open);
  if(!cottage){
    if(level){
      for(const x of [-7.5,-1.15,1.15,7.5]){
        slab(x,.3,6.5,.42,3.05,.36,shopfront);
        if(level>1){slab(x,.3,6.5,.54,.4,.44,shopfront);slab(x,3.12,6.5,.56,.22,.46,shopfront)}
      }
      slab(0,3.34,6.5,15.7,1.08,.42,shopfront);
      slab(0,4.42,6.5,16,.16,.66,ice?ivory:isle?0xe9e4d6:stone);
    }else paneZ(0,3.34,15.7,1.1,6.7,shopfront);
    if(level>1){
      slab(0,1.28,6.6,.06,.5,.12,0xb08b46);
      // Striped canvas awnings on some shops only, with a scalloped front.
      if(i%3!==1)for(const s of [-1,1])for(let k=0;k<8;k++){
        const a=s*4.25-2.75+k*.6875,b=a+.6875,col=skin('fabric',k%2?0xd8d0bd:[0x2f5a49,0x7b2f2a,0x2d4560][i%3]);
        face([a,3.5,6.86],[b,3.5,6.86],[b,2.94,8.25],[a,2.94,8.25],col);
        face([a,2.94,8.25],[b,2.94,8.25],[b,2.7,8.27],[a,2.7,8.27],col,.92);
        face([a,2.7,8.27],[b,2.7,8.27],[(a+b)/2,2.6,8.27],[(a+b)/2,2.6,8.27],col,.92);
      }else{
        // A hanging sign on an iron bracket instead.
        beam([6.7,4.2,6.9],[6.7,4.2,8.1],.035,slate,5);
        box(6.7,3.2,7.6,.08,.85,.8,shopfront);box(6.7,3.28,7.6,.1,.69,.64,0xc9b98e);
      }
      for(const s of [-1,1])box(s*4.25,3.02,7.05,1.2,.1,.12,skin('lamp',0xffe2ae));
    }
  }
  if(level)slab(0,0,6.5,2.5,.22,1.15,stone);
  if(level>1)for(const x of [-7.35,7.35]){
    // Clipped bushes in square planters.
    box(x,0,7.5,.82,.62,.82,ice?0x4d3a2e:0x5f5a52);
    box(x,.6,7.5,.92,.07,.92,ice?0x3a2c23:0x4b463f);
    foliageBall(face,x,1.14,7.5,.5,.55,.5,ice?0x3f5b41:0x49682f,9,6);
  }
}

// Street furniture. Placed with its own random stream, so the town layout,
// its collisions and every saved position stay the same.
function streetFurniture(kit,theme){
  const {box,face,beam}=kit,{ice,isle}=theme;
  const iron=isle?0x9aa3a6:0x1d2529,wood=0x76512f,stone=0x9a9387;
  return {
    lamp(detail){
      if(isle){
        beam([0,-.3,0],[0,7.6,0],.1,iron,detail?8:4,.62);
        beam([0,7.55,0],[0,7.95,1.9],.06,iron,detail?6:3);
        box(0,7.86,2.1,.34,.1,1.25,iron);box(0,7.8,2.1,.28,.07,1.15,skin('lamp',0xfff0d0));
        if(detail){beam([0,-.1,0],[0,.75,0],.2,iron,8,.75);box(0,-.1,0,.55,.14,.55,stone)}
        return;
      }
      // Cast-iron column with a swan neck and a glazed lantern.
      beam([0,-.3,0],[0,5.6,0],.11,iron,detail?9:4,.6);
      if(detail){
        beam([0,-.1,0],[0,.5,0],.27,iron,9,.8);beam([0,.5,0],[0,1.15,0],.2,iron,9,.62);
        for(const y of [1.15,3.4,5.35])beam([0,y,0],[0,y+.1,0],.17,iron,9);
        for(const s of [-1,1])beam([0,4.7,0],[s*.48,4.7,0],.028,iron,5);
      }
      const arc=detail?7:3;let last=[0,5.6,0];
      for(let k=1;k<=arc;k++){
        const a=Math.PI*k/arc,p=[0,5.6+Math.sin(a)*.95+.35*k/arc,.85-Math.cos(a)*.85];
        beam(last,p,.05,iron,detail?6:3);last=p;
      }
      const y=last[1]-.98,z=last[2];
      beam([0,y+.2,z],[0,y+.82,z],.2,skin('lamp',0xffdf9f),detail?6:4,1.5);
      beam([0,y+.82,z],[0,y+1.06,z],.36,iron,detail?6:4,.25);
      if(detail){
        beam([0,y+.1,z],[0,y+.2,z],.12,iron,6,1.6);
        for(let k=0;k<6;k++){
          const a=k*zn/6,c=Math.cos(a),s=Math.sin(a);
          beam([.21*c,y+.2,z+.21*s],[.31*c,y+.82,z+.31*s],.016,iron,3);
        }
        if(!ice)for(const s of [-1,1]){
          beam([s*.46,4.28,0],[s*.46,4.7,0],.012,iron,3);
          foliageBall(face,s*.46,4.14,0,.33,.25,.33,s>0?0x5c7d3c:0x7d4252,7,4);
        }
      }
    },
    bench(){
      for(const x of [-.8,.8]){
        box(x,-.1,.08,.07,.55,.5,iron);box(x,.4,-.2,.07,.5,.07,iron);
      }
      for(let k=0;k<4;k++)box(0,.44,-.1+k*.13,1.95,.045,.105,wood);
      for(let k=0;k<3;k++)box(0,.58+k*.14,-.24-k*.025,1.95,.1,.04,wood);
    },
    bin(){
      beam([0,-.1,0],[0,.92,0],.27,isle?0x4a7a78:0x24463b,10,1.08);
      beam([0,.92,0],[0,1.02,0],.32,iron,10);beam([0,1.02,0],[0,1.16,0],.3,iron,10,.35);
    },
    planter(){
      box(0,-.1,0,2.3,.66,.78,0x8f877a);box(0,.52,0,2.4,.08,.88,stone);
      for(let k=-2;k<=2;k++)foliageBall(face,k*.43,.8+.07*Math.sin(k*5),.04*Math.sin(k*3),.34,.32,.34,ice?[0x3b5641,0x57705a][k&1]:[0x4d7232,0x6d8a3d,0x8a4152][(k+2)%3],7,4);
    },
    box(){
      if(isle||ice){
        // Utility cabinet.
        box(0,-.1,0,.95,1.35,.45,0x5d6a66);box(0,1.25,0,1.02,.06,.52,iron);
        for(let k=0;k<5;k++)box(0,.75+k*.08,.23,.6,.03,.03,iron);
        return;
      }
      beam([0,-.1,0],[0,.22,0],.3,iron,12);beam([0,.22,0],[0,1.36,0],.26,0x9c2019,12);
      beam([0,1.36,0],[0,1.46,0],.3,0x9c2019,12);beam([0,1.46,0],[0,1.6,0],.28,0x9c2019,12,.25);
      box(0,1.12,.25,.26,.05,.05,iron);
    },
    bollard(){
      beam([0,-.1,0],[0,.86,0],.09,iron,8,.8);beam([0,.82,0],[0,.95,0],.1,iron,8,.5);
      beam([0,.62,0],[0,.7,0],.095,0xd8d4c8,8);
    }
  };
}
function foliageSnow(face,x,y,z,r){
  for(let n=0;n<8;n++){
    const a=n*zn/8,b=(n+1)*zn/8,p=(q,k,h)=>[x+Math.cos(q)*r*k,y+h,z+Math.sin(q)*r*k];
    face([x,y+.2,z],p(a,.6,.15),p(b,.6,.15),[x,y+.2,z],skin('snow',0xeaf3fa));
    face(p(a,.6,.15),p(a,1,-.08),p(b,1,-.08),p(b,.6,.15),skin('snow',0xe3edf5));
  }
}
// Ploughed snow along the kerb.
function snowMound(face,x,y,z,rx,h,rz,seed){
  let last;
  for(let j=0;j<=4;j++){
    const t=j/4,ring=[];
    for(let i=0;i<=12;i++){
      const a=i%12*zn/12,r=Math.cos(t*Math.PI/2)*(1+.12*Math.sin(a*3+seed)+.07*Math.sin(a*5-seed*2));
      ring.push([x+rx*r*Math.cos(a),y+h*Math.sin(t*Math.PI/2)*(1+.13*Math.sin(a*2+seed)*(1-t)),z+rz*r*Math.sin(a)]);
    }
    if(last)for(let i=0;i<12;i++)face(last[i],ring[i],ring[i+1],last[i+1],skin('snow',0xdfeaf3));
    last=ring;
  }
}

// Draw sprays of leaves and needles once. The alpha cutouts follow individual
// boughs on the 3D tree, never the full silhouette of a near tree.
function foliageSprites(snow){
  const atlas=document.createElement('canvas');
  atlas.width=atlas.height=1024;
  const pen=atlas.getContext('2d'),random=oi(83877),{sin,cos}=Math;
  for(let id=0;id<4;id++){
    pen.save();pen.translate(id%2*512+255,Math.floor(id/2)*512+501);
    pen.scale(.94,.95);
    function line(x,y,a,b,width,color){
      pen.strokeStyle=color;pen.lineWidth=width;pen.beginPath();pen.moveTo(x,y);pen.lineTo(a,b);pen.stroke();
    }
    function twig(x,y,angle,length,order){
      const x1=x+sin(angle)*length,y1=y-cos(angle)*length;
      line(x,y,x1,y1,order*1.6+.6,'#533f26');
      if(order)for(let i=0;i<6;i++){
        const t=.17+i*.137+random()*.099,d=i%2?1:-1;
        twig(nt(x,x1,t),nt(y,y1,t),angle+d*(.28+.68*random()),length*(.36+.19*random()),order-1);
      }
      if(!order)for(let i=0;i<21;i++){
        const t=random(),u=nt(x,x1,t),v=nt(y,y1,t),a=angle+(random()-.5)*3.7;
        const h=10+random()*14,L=32+random()*37;
        pen.fillStyle='hsl('+(69+random()*37)+',42%,'+L+'%)';
        pen.beginPath();pen.ellipse(u+sin(a)*h*.6,v-cos(a)*h*.6,h*.49,h,a,0,zn);pen.fill();
        line(u,v,u+sin(a)*h,v-cos(a)*h,1,'#b0b556');
      }
    }
    if(id===0){
      line(0,0,0,-493,5,'#473627');
      for(let k=0;k<44;k++){
        const t=(k+1)/46,side=k%2?1:-1,ax=side*(.55+random()*.75);
        const len=(145+76*random())*(1-t**2),z=-t*478;
        line(0,z,len*sin(ax),z-len*cos(ax),2.8,'#58432d');
        for(let i=0;i<20;i++){
          const a=ax+(random()-.5)*2.45,u=len*sin(ax)*i/20,v=z-len*cos(ax)*i/20;
          const hue=79+random()*42;
          for(let j=0;j<32;j++){
            const stem=1.9*j,ang=a+(random()-.5)*2.57;
            const x=u+sin(a)*stem,y=v-cos(a)*stem;
            const light=Math.round(17+random()*22+stem*.21);
            line(x,y,x+21*sin(ang),y-21*cos(ang),2+random()*2,
              snow&&random()<.54?'#dfedff':'hsl('+hue+',29%,'+light+'%)');
          }
        }
      }
    }else if(id===3){
      for(let i=0;i<84;i++){
        const t=i/84,y=-t*487,r=(98+34*random())*Math.sin((t+.08)*2.9)**.66;
        for(const d of [-1,1]){
          const h=32+t*67;
          pen.fillStyle='hsl('+(83+random()*33)+',54%,'+(24+random()*31)+'%)';
          pen.beginPath();pen.moveTo(0,y);pen.quadraticCurveTo(d*r*.7,y-h*.2,d*r,y-h);
          pen.lineTo(d*r*.57,y-h*.31);pen.lineTo(0,y+11);pen.fill();
        }
      }
      line(0,0,0,-493,4,'#93a456');
    }else{
      for(let i=-1;i<=1;i++)twig(0,-4,i*.32,235+random()*22,3);
    }
    pen.restore();
  }
  const map=new _s(atlas);map.colorSpace=en;map.anisotropy=2;return map;
}
function forestTree(type,w){
  const random=oi(795+type*1021),{sin,cos}=Math;
  // 3 is a plain broadleaf, 4 a slender birch and 5 a wide, low oak.
  const palm=w.isle&&type<2,pine=!w.isle&&(type<3||w.ice),birch=type===4,oak=type===5;
  const H=palm?11+type*2:pine?12+type*2:oak?12.4:14;
  const wood={p:[],uv:[],c:[],ix:[]},leaf={p:[],uv:[],c:[],ix:[]};
  function quad(batch,a,b,c,d,uv,tint){
    const n=batch.p.length/3;
    batch.p.push(...a,...b,...c,...d);
    batch.uv.push(...uv);
    for(let k=0;k<4;k++)batch.c.push(...tint);
    batch.ix.push(n,n+1,n+2,n,n+2,n+3);
  }
  function branch(a,b,r,end,n=5){
    const dir=Wt(...b).sub(Wt(...a)),len=dir.length();dir.normalize();
    const u=Wt(1,0,0).cross(dir).normalize(),v=dir.clone().cross(u);
    function point(origin,width,i){
      const x=width*cos(zn*i/n),y=width*sin(zn*i/n);
      return origin.map((t,k)=>t+u.getComponent(k)*x+v.getComponent(k)*y);
    }
    for(let i=0;i<n;i++){
      const s=i/n,t=(i+1)/n,k=len/2.7;
      quad(wood,point(a,r,i),point(a,r,i+1),point(b,end,i+1),point(b,end,i),[s,0,t,0,t,k,s,k],birch?[2.5,2.45,2.3]:[.84,.76,.66]);
    }
  }
  function spray(from,to,side,shade,style){
    const add=(o,d)=>o.map((x,i)=>x+side[i]*d);
    const u=style%2*.5+.004,v=style<2?.504:.004;
    const l=.492;
    quad(leaf,add(from,-1),add(from,1),add(to,1),add(to,-1),
      [u,v,u+l,v,u+l,v+l,u,v+l],w.ice?[shade*.89,shade,shade*1.12]:
      pine?[shade*.54,shade*.63,shade*.65]:palm?[shade*.74,shade*.60,shade*.52]:birch?[shade*.86,shade*.86,shade*.50]:oak?[shade*.50,shade*.66,shade*.47]:
      type===3?[shade*.76,shade*.69,shade*.56]:[shade*.63,shade*.86,shade*.67]);
  }
  const trunk=h=>[palm?1.32*(h/H)**2:.11*sin(h*.56),h,.13*sin(h*.72)];
  const radius=t=>(palm?.27:birch?.24:oak?.56:.4)*(1-t*(palm?.45:.95));
  for(let i=0;i<8;i++)branch(trunk(i?i*H/8:-1.24),trunk((i+1)*H/8),radius(i/8),radius((i+1)/8),9);
  if(palm){
    for(let i=0;i<21;i++){
      const a=i*2.4,r=3.6+random()*2.2,drop=4.75*i/20;
      const p=t=>[1.32+sin(a)*r*t,H+.12+5.5*t-(3.37+drop)*t*t,cos(a)*r*t];
      for(let j=0;j<4;j++){
        const root=p(j/4),tip=p((j+1)/4);
        branch(root,tip,.071-j*.013,.059-j*.013,3);
        spray(root,p((j+1.36)/4),[cos(a)*1.24,.27,sin(a)*-1.24],1.28-drop*.15,3);
      }
    }
  }else if(pine){
    for(let i=0;i<57;i++){
      const a=i*2.399+random()*.5,t=i/57,origin=trunk(2.74+t*(H-2.85));
      const r=(2.9+random()*1.76)*(1-.86*t),drop=(.45+random()*.56)*r*.47;
      const p=(u,l,h)=>[origin[0]+sin(a)*r*u+cos(a)*l,origin[1]-drop*u+h,origin[2]+cos(a)*r*u-sin(a)*l];
      branch(origin,p(.85,0,0),.078*(1-t)+.019,.009,3);
      const k=.39+t*.81+random()*.44;
      for(const b of [-1,1]){
        const reach=r*.35;
        spray(origin,p(1.03,b*.21,.12),[reach*cos(a),b*reach*.58,-reach*sin(a)],k,0);
      }
      spray(p(.29,0,.03),p(.9,.16,r*.34),[cos(a)*r*.27,0,-sin(a)*r*.27],k*1.12,0);
    }
  }else{
    for(let i=0;i<20;i++){
      const a=i*2.39,t=i/20,origin=trunk(oak?2.5+t*6.4:2.7+t*8.83),r=(2.6+random()*1.82)*(1-.58*t)*(birch?.66:oak?1.34:1);
      const fork=[r*.65*sin(a),origin[1]+2,r*.65*cos(a)];
      branch(origin,fork,.18-.09*t,.071);
      for(let j=0;j<4;j++){
        const angle=a+(random()-.5)*2.63;
        const tip=[fork[0]+r*.55*sin(angle),fork[1]+random()*2.15,fork[2]+r*.55*cos(angle)];
        branch(fork,tip,.073,.023,3);
        for(let k=0;k<4;k++){
          const q=angle+1.57*k,l=1.22+random()*.82;
          const end=[tip[0]+sin(q)*l,tip[1]+.7+random()*1.3,tip[2]+cos(q)*l];
          spray(tip,end,[cos(q)*l*.94,(random()-.5)*1.3,-sin(q)*l*.94],.46+t*.57+random()*.36,1+k%2);
        }
      }
    }
  }
  function mesh(data){
    const g=new bt();
    for(const [key,array,n] of [['position',data.p,3],['uv',data.uv,2],['color',data.c,3]])g.setAttribute(key,new Ke(array,n));
    g.setIndex(data.ix);g.computeVertexNormals();return g;
  }
  return [mesh(wood),mesh(leaf)];
}

// Each distant silhouette comes from a render of the exact tree it replaces.
// Capture the four templates once per region, before the environment probe.
function forestCache(drive,species,foliage){
  const result=new vn(2048,1024,{generateMipmaps:true,minFilter:si});
  const preview=new vs(),camera=new ws(-10,10,18,-2,.1,60);
  camera.position.set(0,0,30);
  const old=li.getRenderTarget(),clear=li.getClearColor(new we()),alpha=li.getClearAlpha();
  const bark=new Kt({map:drive.maps.bark,side:Ut,toneMapped:false});
  const spray=new Kt({map:foliage,side:Ut,vertexColors:true,alphaTest:.37,toneMapped:false});
  li.setClearColor(0,0);
  for(const [i,tree] of species.entries()){
    preview.clear();Xt(preview,tree.assets[0],bark);Xt(preview,tree.assets[1],spray);
    result.viewport.set(i%4*512,Math.floor(i/4)*512,512,512);
    result.scissor.copy(result.viewport);result.scissorTest=true;
    li.setRenderTarget(result);li.render(preview,camera);
  }
  li.setRenderTarget(old);li.setClearColor(clear,alpha);bark.dispose();spray.dispose();
  drive.canopy=result;
  return result.texture;
}

function expeditionForest(scene,drive,species,look=drive.world){
  const {profile}=drive,w=look;
  if(!drive.maps)return ()=>{};
  const leaves=foliageSprites(w.ice);
  for(const [i,sp] of species.entries())sp.assets=forestTree(i,w);
  const atlas=forestCache(drive,species,leaves);
  const clock={value:0},center={value:[0,0]};
  const uniforms={treeClock:clock,treeEye:center,night:drive.light,reach:{value:profile.reach},nearLimit:{value:profile.tree}};
  function shade(mat,far,bark){
    mat.customProgramCacheKey=()=>(far?'canopy':bark?'bark':'fronds')+(w.ice?'-ice':'');
    mat.onBeforeCompile=s=>{
      Object.assign(s.uniforms,uniforms);
      const header='varying float lodD,treeLight;uniform float treeClock,night,reach,nearLimit;uniform vec2 treeEye;\n';
      s.vertexShader=header+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vec3 base=instanceMatrix[3].xyz;
        lodD=length(base.xz-treeEye);
        treeLight=.66+.55*fract(dot(base.xz,vec2(.137,.343)));
        ${bark?'treeLight*=mix(.42,1.,smoothstep(-.2,2.2,position.y));':''}
        ${far?`
          vec3 side=normalize(vec3(cameraPosition.z-base.z,0.,base.x-cameraPosition.x));
          transformed.xz=vec2(dot(instanceMatrix[0].xyz,side),dot(instanceMatrix[2].xyz,side))*position.x/length(instanceMatrix[0].xyz);
        `:bark?'':`
          transformed.xz+=.046*sin(treeClock*1.45+base.x*.27+position.y*.72+position.z)*smoothstep(2.,10.,position.y);
        `}`);
      s.fragmentShader=header+s.fragmentShader.replace('#include <alphatest_fragment>',`
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        float change=smoothstep(nearLimit*.68,nearLimit,lodD);
        if(${far?'grain>=change || grain>1.-smoothstep(reach*.78,reach,lodD)':'grain<change'})discard;
        ${bark?'':far?`
          if(diffuseColor.a<mix(.29,.065,smoothstep(160.,1100.,lodD)))discard;
          diffuseColor.rgb/=max(diffuseColor.a,.32);
        `:'if(diffuseColor.a<.32)discard;'}
        ${bark||w.ice?'':'float hue=fract(treeLight*47.3);diffuseColor.rgb*=mix(vec3(1.17,1.02,.74),vec3(.84,.99,1.06),hue);'}
        diffuseColor.rgb*=treeLight*mix(vec3(1.),vec3(.105,.16,.28),night);
      `);
    };
    return mat;
  }
  const bark=shade(new Kt({map:drive.maps.bark,vertexColors:true,side:Ut}),false,true);
  const spray=shade(new Kt({map:leaves,vertexColors:true,side:Ut,alphaTest:.32}),false,false);
  const farMat=shade(new Kt({map:atlas,side:Ut,alphaTest:.25}),true,false);
  for(const [i,sp] of species.entries()){
    const card=new mn(20,20);card.translate(0,8,0);
    const uv=card.attributes.uv;
    for(let k=0;k<4;k++)uv.setXY(k,(i%4+uv.getX(k))*.25,(Math.floor(i/4)+uv.getY(k))*.5);
    sp.meshes=[...sp.assets,card].map((geo,j)=>{
      const model=new on(geo,[bark,spray,farMat][j],sp.items.length);
      model.frustumCulled=false;model.castShadow=j!==2;scene.add(model);return model;
    });
  }
  let lastX=Infinity,lastZ=Infinity;
  return (x,z)=>{
    center.value[0]=x;center.value[1]=z;clock.value=drive.state.clock;
    if((lastX-x)**2+(lastZ-z)**2<8**2)return;
    lastX=x;lastZ=z;
    for(const {items,meshes} of species){
      const [wood,leaf,card]=meshes;
      for(const m of meshes)m.count=0;
      for(const p of items){
        const d=(p.x-x)**2+(p.z-z)**2;
        if(d<(profile.tree+9)**2){
          wood.setMatrixAt(wood.count++,p.m);leaf.setMatrixAt(leaf.count++,p.m);
        }
        if(d>(profile.tree*.68-9)**2&&d<(profile.reach+9)**2)card.setMatrixAt(card.count++,p.m);
      }
      for(const m of meshes){m.visible=m.count>0;m.instanceMatrix.needsUpdate=true}
    }
  };
}

// Scatter a moving ring of deterministic meadow patches. Recycle only cells
// entering view, keeping the roots fixed to the same triangles as the tyres.
function expeditionGrass(scene,drive,open){
  const {profile,world:w}=drive;
  if(!profile||w.ice||!drive.maps)return ()=>{};
  const canvas=document.createElement('canvas');
  canvas.width=256;canvas.height=128;
  const ctx=canvas.getContext('2d'),random=oi(6419);
  for(let i=0;i<150;i++){
    const x=10+random()*236,tip=x+random()*38-19;
    const y=127-(30+random()*92)*(1-.42*Math.abs(x-128)/128);
    const blade=ctx.createLinearGradient(x,128,tip,y),L=52+random()*26;
    blade.addColorStop(0,'hsl(70,9%,'+L*.68+'%)');
    blade.addColorStop(1,random()>.12?'hsl(64,9%,'+L+'%)':'hsl(44,24%,'+L+'%)');
    ctx.fillStyle=blade;ctx.beginPath();ctx.moveTo(x-2.6,128);
    ctx.quadraticCurveTo(x-.6,y+16,tip,y);ctx.quadraticCurveTo(x+1.6,y+20,x+2.6,128);ctx.fill();
  }
  const map=new _s(canvas);map.colorSpace=en;
  const mat=lt(0xffffff,0,.95,{map,alphaTest:.34,side:Ut});
  const eye={value:[0,0]};
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{eye,extent:{value:profile.grass},time:drive.time});
    s.vertexShader='uniform vec2 eye;uniform float time,extent;varying vec3 turf;\n'+er+'\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec2 root=instanceMatrix[3].xz;
      float fade=1.-smoothstep(extent*.56,extent,length(root-eye));
      // Take the colour of the ground below, with the same noise.
      float broad=noise2(root*.007),rows=0.;
      turf=${w.isle?'mix(vec3(.05,.15,.055),vec3(.33,.46,.10),broad)':'mix(vec3(.075,.185,.07),vec3(.30,.44,.135),broad)'};
      ${w.isle?'':`rows=.83*smoothstep(.44,.54,noise2(floor(root*.005)))*smoothstep(780.,1200.,root.y);
      turf=mix(turf,vec3(.67,.485,.096)*(.81+.21*sin(root.x*.85+root.y*.33)),rows);`}
      turf*=(.82+.36*hash(root))*(.79+.32*noise2(root*.041));
      transformed.y*=fade*(1.+.7*rows);
      float sway=max(0.,position.y);
      transformed.x+=sway*.26*sin(root.x+root.y*.37+time*2.);
      transformed.z+=sway*.12*sin(root.x*.7-root.y*.21+time*1.6);
    `);
    // Light every blade like the turf it stands on.
    s.fragmentShader='varying vec3 turf;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=turf*3.5;').replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);
    `);
  };
  // Each patch is a loose tuft of crossed cards about two metres wide.
  const card=new bt(),points=[],coords=[],normals=[],order=[],blades=profile.shadow?6:4;
  for(let i=0;i<blades;i++){
    const a=i*2.4+.3,d=.18+.62*Math.sqrt(i/blades),x=d*Math.cos(a*1.7),z=d*Math.sin(a*1.7),u=.56*Math.cos(a),v=.56*Math.sin(a),h=.34+.12*Math.sin(i*2.1),lean=.09*Math.sin(i*3.7);
    const k=points.length/3;
    points.push(x-u,-.05,z-v,x+u,-.05,z+v,x+u-v*lean,h,z+v+u*lean,x-u-v*lean,h,z-v+u*lean);
    coords.push(0,0,1,0,1,1,0,1);order.push(k,k+1,k+2,k,k+2,k+3);
    for(let q=0;q<4;q++)normals.push(0,1,0);
  }
  for(const [name,data,size] of [['position',points,3],['uv',coords,2],['normal',normals,3]])card.setAttribute(name,new Ke(data,size));
  card.setIndex(order);
  const span=16,r=Math.ceil(profile.grass/span),n=2*r+1,density=profile.shadow?118:60;
  const tilt=new Ze();
  const grass=new on(card,mat,n*n*density);grass.frustumCulled=false;grass.receiveShadow=true;scene.add(grass);
  const m=new Ze(),scale=Wt(0,0,0),cells=[];
  let px,pz;
  return (x,z)=>{
    eye.value[0]=x;eye.value[1]=z;
    x=Math.floor(x/span);z=Math.floor(z/span);
    if(px===x&&pz===z)return;
    px=x;pz=z;
    for(let i=x-r;i<=x+r;i++)for(let j=z-r;j<=z+r;j++){
      const slot=((i%n+n)%n)*n+(j%n+n)%n,id=i*8192+j;
      if(cells[slot]===id)continue;
      cells[slot]=id;
      const rand=oi(984623^Math.imul(id,17369));
      for(let k=0;k<density;k++){
        const a=(i+rand())*span,b=(j+rand())*span;
        const h=w.sample(a,b);
        if(h<3||h>270||w.town(a,b)>.05||w.dune(a,b)>.27||!open(a,b,.53)){
          m.makeScale(0,0,0);
        }else{
          // Shear the tuft so its cards follow the slope.
          const dx=w.sample(a+.8,b)-w.sample(a-.8,b),dz=w.sample(a,b+.8)-w.sample(a,b-.8),wide=.85+rand()*.6;
          const height=(.5+rand()*.75)*(.8+.28*Math.sin(a*.35+b*.11));
          tilt.set(1,0,0,0,dx/1.6,1,dz/1.6,0,0,0,1,0,0,0,0,1);
          m.makeRotationY(rand()*zn).scale(scale.set(wide,height,wide)).premultiply(tilt).setPosition(a,h,b);
        }
        grass.setMatrixAt(slot*density+k,m);
      }
    }
    grass.instanceMatrix.needsUpdate=true;
  };
}

// Dust Junction. Street centrelines are also used for the road paint,
// the atlas, recovery and testing clearance along the new streets.
const dustGrid=[
  [-535,952,190,952],[-371,1038,166,1038],[-169,866,166,866],[-200,1114,10,1114],
  [-308,982,-308,1104],[-220,905,-220,1139],[-132,844,-132,1156],
  [-44,813,-44,1140],[44,798,44,1100],[132,866,132,1054]
];
const dustTrial=[[-176,952],[2,952],[108,952],[132,895],[78,866],[-105,866],
  [-132,910],[-132,1010],[-65,1038],[44,1038],[112,1038],[132,983],[76,952],[-176,952]];
const dustBends={3:[132,952],4:[132,866],6:[-132,866],8:[-132,1038],11:[132,1038],12:[132,952]};
const dustCards=[
  [-174,971,'Cactus Court'],[96,858,'Radio Hill'],[-254,1047,'Motor Row'],
  [-871,245,'The Narrows'],[312,-1102,'Copper Works'],[902,711,'The Dunes'],
  [-93,144,'Cinder Wash'],[-239,-560,'Windmill Flats']
];
function dustDistance(x,z){
  if(x< -555||x>210||z<775||z>1175)return Infinity;
  let best=Infinity;
  for(const [a,b,c,d] of dustGrid){
    const u=x-pe(x,a,c),v=z-pe(z,b,d);
    best=Math.min(best,u*u+v*v);
  }
  return Math.sqrt(best);
}
function dustTown(x,z){
  return x>=-331&&x<=158&&z>=835&&z<=1070||x>=-227&&x<=47&&z>1070&&z<=1120;
}
function dustStreets(){
  return dustGrid.map(([x,z,b,d])=>{
    const n=Math.ceil(Math.hypot(b-x,d-z)/4),h=Math.atan2(b-x,z-d);
    return Array.from({length:n+1},(_,i)=>({x:x+(b-x)*i/n,z:z+(d-z)*i/n,h}));
  });
}
// Rounded corners keep traffic inside its lane at each junction.
function dustLoop(left,north,right,south){
  const points=[],r=12;
  for(const [x,z,angle] of [[left+r,north+r,Math.PI],[right-r,north+r,1.5*Math.PI],
    [right-r,south-r,0],[left+r,south-r,Math.PI/2]]){
    for(let j=0;j<=10;j++){
      const a=angle+j*Math.PI/20;
      points.push({x:x+r*Math.cos(a),z:z+r*Math.sin(a)});
    }
  }
  points.push({...points[0]});
  let len=0;
  points.forEach((p,i)=>{
    const q=points[i+1];
    p.s=len;
    if(q){p.h=Math.atan2(q.x-p.x,p.z-q.z);len+=Math.hypot(q.x-p.x,q.z-p.z)}
  });
  points.at(-1).h=points[0].h;
  return points;
}
function dustTraffic(w){
  const cars=[];
  function add(path,dir,count,v,phase){
    const length=path.at(-1).s,start=cars.length;
    for(let i=0;i<count;i++){
      const s=length*(i+phase)/count;
      cars.push({next:start+(i+dir+count)%count,path,dir,s,length,v,index:0,paint:(cars.length*7+3)%12,hold:0});
    }
  }
  // Clockwise around adjacent blocks so the shared avenue has one flow
  // per direction. Faster through traffic stays on the rim highway.
  if(w.region){
    const {cx,cz}=w;
    add(dustLoop(cx-360,cz-100,cx+360,cz),1,19,11,.29);
    add(dustLoop(cx-240,cz-200,cx+240,cz-100),1,15,9,.63);
    for(const dir of [-1,1])add(w.paths[0],dir,31,18,dir>0?.42:.82);
  }else{
  add(dustLoop(-220,952,132,1038),1,12,10.8,.31);
  add(dustLoop(-132,866,132,952),1,9,9.3,.64);
  for(const dir of [-1,1])add(w.paths[0],dir,18,19,dir>0?.28:.71);
  }
  function tick(dt,player){
    for(const c of cars){
      const path=c.path;
      if(player){
        const dx=player.x-c.x,dz=player.z-c.z;
        const ahead=dx*Math.sin(c.h)-dz*Math.cos(c.h);
        c.hold=Math.max(0,c.hold-dt);
        if(ahead>0&&ahead<6&&Math.abs(dx*Math.cos(c.h)+dz*Math.sin(c.h))<1.96)c.hold=.25;
      }
      const gap=Tt((cars[c.next].s-c.s)*c.dir,c.length);
      if(gap<6)c.hold=.18;
      if(c.hold===0)c.s=Tt(c.s+c.dir*c.v*dt,c.length);
      if(path[c.index].s>c.s){
        if(c.index===0)c.index=path.length-2;
        while(c.index>0&&path[c.index].s>c.s)c.index--;
      }
      while(path[c.index+1].s<=c.s)c.index++;
      const p=path[c.index],q=path[c.index+1],t=(c.s-p.s)/(q.s-p.s);
      const angle=p.h+Math.atan2(Math.sin(q.h-p.h),Math.cos(q.h-p.h))*t;
      c.h=angle+(c.dir===1?0:Math.PI);
      c.x=p.x+(q.x-p.x)*t+Math.cos(c.h)*3.05;
      c.z=p.z+(q.z-p.z)*t+Math.sin(c.h)*3.05;
    }
  }
  tick(0);
  return {cars,tick};
}
function dustActivities(s){
  if(s.trial){
    const [x,z]=dustTrial[s.trial.gate];
    if(Math.hypot(s.x-x,s.z-z)<8){
      if(++s.trial.gate===dustTrial.length){
        s.finish=s.clock-s.trial.start;s.trial=null;
      }
    }
  }
  for(let i=0;i<dustCards.length;i++){
    const [x,z]=dustCards[i],bit=1<<i;
    if(!(s.cards&bit)&&(s.x-x)**2+(s.z-z)**2<42){
      s.cards|=bit;s.pickup=i;
    }
  }
}

function dustService(s){
  return s.x>=-188&&s.x<=-167&&s.z>=930&&s.z<=944&&s.v<1.8;
}

// Road markings are evaluated on the same triangles as the canyon floor.
// The paint is restricted to the bounds of the grid.
function dustPaint(){
  const segments=horizontal=>dustGrid.filter(([x,z,b])=>(x!==b)===horizontal)
    .map(([x,z,b,d])=>'length(p-clamp(p,vec2('+x+'.,'+z+'.),vec2('+b+'.,'+d+'.)))')
    .reduce((a,b)=>'min('+a+','+b+')');
  return `
    if(p.x > -550. && p.x < 210. && p.y > 780. && p.y < 1170.){
      float ew=${segments(true)},ns=${segments(false)};
      float curb=min(ew,ns),crossing=max(ew,ns);
      float stripe=(ew<ns?p.x:p.y);
      float walk=(ew<ns?p.y:p.x);
      vec3 concrete=vec3(.39,.32,.26)*(.85+.19*grit+.24*patchiness);
      float square=step(.047,min(mod(p.x,2.2),mod(p.y,2.2)));
      concrete*=.8+.2*square;
      float urban=max(max(-331.-p.x,p.x-158.),max(835.-p.y,p.y-1070.));
      vec3 yard=mix(vec3(.14,.12,.105),vec3(.28,.21,.15),patchiness)*(.94+.19*grit);
      float bay=max(abs(p.x+177.5)-10.,abs(p.y-937.)-6.5);
      yard=mix(yard,vec3(.96,.61,.054),1.-smoothstep(.065,.14,abs(bay)));
      float yardMask=(1.-smoothstep(0.,5.,urban))*smoothstep(6.7,8.,road)*smoothstep(4.,5.,trail);
      diffuseColor.rgb=mix(diffuseColor.rgb,yard,yardMask);
      float pavedWalk=(1.-smoothstep(9.4,9.55,curb))*smoothstep(7.,8.,road)*smoothstep(4.,5.,trail);
      diffuseColor.rgb=mix(diffuseColor.rgb,concrete,pavedWalk);
      vec3 street=vec3(.086,.084,.09)*(.89+.19*patchiness+.15*grit+.13*grain);
      float edgeAA=clamp(fwidth(curb)*.54,.015,.42);
      float stripeMask=1.-smoothstep(.073-edgeAA,.073+edgeAA,abs(curb-.155));
      float border=1.-smoothstep(.09-edgeAA,.09+edgeAA,abs(curb-6.36));
      float stripes=step(.44,fract((walk+.3)*1.24))*step(curb,5.95)*step(7.45,crossing)*step(crossing,9.64);
      float visible=1.-smoothstep(45.,145.,distance(cameraPosition,land));
      street=mix(street,vec3(.95,.49,.07),visible*stripeMask*step(10.7,crossing));
      street=mix(street,vec3(.76,.73,.63),visible*max(stripes,border*step(8.,crossing)));
      diffuseColor.rgb=mix(diffuseColor.rgb,street,(1.-smoothstep(6.74,6.86,curb))*smoothstep(4.9,6.45,road));
    }`;
}
function dustDistrict(scene,drive,kit){
  const {at,face,box,beam,shadow,palms,contact}=kit;
  const w=drive.world,{sample}=w,rand=oi(95671);
  const teal=0x137e80,cream=0xffedbe,ink=0x202935,red=0xcf4937,gold=0xe89b28;
  const paints=[0xd5593d,0xf1bc65,0xdce5df,0x48858b,0x264158,0xc9d5d9,0x4d4e54,0x899593];
  const signs=document.createElement('canvas');
  signs.width=2048;signs.height=4096;
  const ctx=signs.getContext('2d'),quads=[],uv=[],idx=[],labels=new Map();
  function panel(text,x,y,z,width,height,side,bg='#183e43',fg='#fff3c9',axis=0){
    // Inset UVs prevent bleeding at distance.
    const key=text+bg+fg;
    if(!labels.has(key)){
      const id=labels.size;
      labels.set(key,id);
      const a=id%4*512,b=Math.floor(id/4)*128;
      ctx.fillStyle=bg;ctx.fillRect(a,b,512,128);
      ctx.strokeStyle=fg;ctx.lineWidth=4;ctx.strokeRect(a+9,b+9,494,110);
      ctx.font='italic 900 84px sans-serif';ctx.fillStyle=fg;ctx.textAlign='center';
      ctx.fillText(text,a+256,b+94,465);
    }
    const slot=labels.get(key),u=slot%4/4,v=1-Math.floor(slot/4)/32,j=quads.length/3;
    for(const [i,k] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      quads.push(x+(axis?0:side*i*width/2),y+k*height/2,z-(axis?side*i*width/2:0));
      uv.push(u+(i<0?.002:.248),v-(k<0?.0305:.0005));
    }
    idx.push(j,j+1,j+2,j,j+2,j+3);
  }
  function pole(x,z,h,col=ink){
    const y=sample(x,z);
    beam([x,y-.4,z],[x,y+h,z],.135,col,6,.69);
  }
  function palm(x,z,h){
    const y=sample(x,z),turn=rand()*zn;
    // The old fronds drew 24 more values. Skip them to keep the town layout.
    for(let i=0;i<24;i++)rand();
    const type=Math.floor(turn*9)%2,k=h/(11+2*type);
    const m=new Ze().makeRotationY(turn);m.scale(Wt(k*.92,k,k*.92));m.setPosition(x,y,z);
    palms[type].items.push({x,z,m});
    contact.add(x,z,0,1.1,.95,.6,.5);
    at(x,z);
    shadow(x+2,z+3,4,.38);
  }
  function lamp(x,z,side){
    const y=sample(x,z);
    at(x,z);pole(x,z,7.5);contact.add(x,z,0,.18,.18,.45,.6);
    beam([x,y+7.4,z],[x,y+8,z+side*2.3],.09,ink);
    box(x,y+7.91,z+side*2.8,.47,.21,1.54,ink);
    box(x,y+7.84,z+side*2.8,.43,.08,1.37,cream);
    box(x,y+.02,z,.37,.57,.37,0x60564b);
  }
  function parked(x,z){
    drive.parked.push({x,z,h:0,paint:Math.floor(rand()*paints.length)});
    shadow(x,z,3,.66);drive.block(x,z,1.66);
  }
  // Storefronts are individual parcels. Keep dirt access routes and
  // highway junctions open, including the diagonal trail to Dune Sea.
  const clear=(x,z,r)=>w.offset(x,z,0)>6.9+r&&w.offset(x,z,2)>4.9+r&&dustDistance(x,z)>6.8+r;
  const stores=['SUNRISE CAFE','MESA SUPPLY','PALM MARKET','RADIO 93.7','ORBIT CINEMA','DRIFT TIRE',
    'ARROYO BANK','CANYON PRINT','AZUL PHARMACY','COPPER CLUB','SODA FOUNTAIN','RIM RECORDS',
    'ROUTE 87','NORTH STAR','TACO ROJO','CITY HOTEL','OASIS BAKERY','RIO HARDWARE','LAUNDRY','COFFEE'];
  const colors=[0xe0ac79,0xeac899,0xbf694d,0xe2cfab,0x6baba3,0xefaa72,0xc08260,0xd6c3a7];
  const trims=[teal,red,ink,0x934452,0x137383,0x52687a];
  const signBG=['#126664','#b43827','#203245','#752f47','#076474','#383e53'];
  let serial=0;
  function storefront(x,z,width,depth,side,kind='shop',floors=1){
    at(x,z);
    const id=serial++,motel=kind==='motel',garage=kind==='garage';
    const ground=sample(x,z),accent=motel?0:garage?1:id%6;
    const tone=(id*5)%8,masonry=!motel&&!garage&&(tone===2||tone===6);
    const facade=masonry?skin('brick',tone===2?0xa9583e:0xb27a58):skin('plaster',motel?0xe6c08d:garage?0xa9aca6:colors[tone]),trim=trims[accent];
    const front=z+side*depth*.5,H=5.15+(floors-1)*3.35;
    const part=(a,b,c,u,v,k,col)=>box(x+a,ground+b,front+side*c,u,v,k,col);
    const label=(name,a,b,c,u,v)=>panel(name,x+a,ground+b,front+side*c,u,v,side,signBG[accent]);
    box(x,ground-1.75,z,width,H+1.75,depth,facade);
    box(x,ground+H,z,width+.52,.38,depth+.62,trim);
    box(x,ground+H+.38,z,width-.3,.25,depth-.3,cream);
    box(x-2,ground+H+.64,z+2,3.7,1.25,2.4,0x776960);
    for(let j=0;j<4;j++)box(x-2,ground+H+.73+j*.24,z+3.24,3.52,.095,.13,ink);
    shadow(x+width*.26,z+depth*.29,Math.max(width,depth)*.9,.72);
    contact.add(x,z,0,width/2+.1,depth/2+.1,2,.6);
    const radius=depth/2;
    for(let t=radius;t<=width-radius+.1;t+=radius)drive.block(x-width/2+t,z,radius);
    drive.block(x+width/2-radius,z,radius);
    const n=Math.round(width/(garage?6.6:4.25));
    for(let j=0;j<n;j++){
      const w=width/n,t=(j+.5)*w-width/2;
      part(t,.04,.08,w-.32,3.52,.15,ink);
      if(garage){
        for(let k=0;k<11;k++)part(t,.21+k*.288,.19,w-.52,.255,.12,k===8?0x355264:0x888f90);
        part(t-w*.47,-.2,.4,.22,4.5,.65,red);
      }else{
        part(t,.46,.18,w-.52,2.79,.09,skin('shop',0x8fa3ad));
        part(t,.47,.24,.092,2.79,.055,0xe1cab0);
        part(t,2.6,.24,w-.42,.09,.05,cream);
        part(t,1.17,.25,w-.56,.12,.06,0xffb24f);
      }
    }
    // Windows wrap the corners. Stone plinths and service doors face the alleys.
    for(const s of [-1,1]){
      const ax=x+s*width/2;
      box(ax,ground-.84,z,.22,1.2,depth,trim);
      box(ax,ground+3.6,z,.26,.24,depth,trim);
      for(let j=-1;j<=1;j++){
        box(ax,ground+.56,z+j*4,.16,2.65,3.6,skin(garage?'glass':'shop',0x8fa3ad));
        box(ax,ground+2.73,z+j*4,.22,.12,3.6,cream);
        box(ax,ground+.34,z+j*4,.38,.2,3.8,cream);
      }
    }
    if(!garage){
      if(id%4===2){
        for(const k of [-1,1])part(k*width*.41,-.4,.2,.77,H+.79,.62,cream);
        part(0,H+.4,.29,width*.44,1.57,.64,trim);
        part(0,H+1.97,.29,width*.28,.4,.64,cream);
      }
      part(-2,.01,.31,1.97,2.8,.12,0x132332);
      part(-2,1.2,.39,.13,1.1,.05,cream);
      part(0,3.37,.78,width+.4,.27,1.84,trim);
      part(0,3.26,1.69,width+.4,.13,.07,cream);
      if(id%3===0&&!motel){
        for(let j=0;j<18;j++)part((j-8.5)*width/18,2.94,1.74,width/18,.44,.095,skin('fabric',j%2?cream:trim));
      }
      for(const u of [-1,1])part(u*(width*.5-.4),-.6,1.53,.16,4.1,.16,trim);
    }
    label(motel?'CACTUS COURT':garage?'JUNCTION AUTO':stores[id%stores.length],0,4.36,.16,Math.min(width-.8,12.4),1.42);
    for(let f=1;f<floors;f++){
      const y=5.5+(f-1)*3.35;
      for(let j=0;j<n;j++){
        const t=(j+.5)*width/n-width/2;
        part(t,y,.08,width/n-.66,2.25,.16,skin('glass',0x8fa3ad));
        part(t,y-.18,.16,width/n-.44,.19,.4,cream);
        if(motel)part(t+1.31,y-.28,.13,.97,2.64,.18,teal);
      }
      for(const s of [-1,1]){
        box(x+s*width*.5,ground+y,z,.12,2,depth-3,skin('glass',0x8fa3ad));
        box(x+s*width*.5,ground+y-.35,z,.33,.29,depth-1,trim);
        for(let t=-depth*.5+4;t<depth*.5-1;t+=3)box(x+s*width*.5,ground+y,z+t,.25,2,.45,facade);
      }
      if(motel||f%3===0){
        part(0,y-.39,.9,width+.42,.28,2.02,cream);
        for(let k=0;k<3;k++)part(0,y-.1+k*.41,1.84,width,.069,.067,trim);
        for(let k=0;k<=n;k++)part(width*k/n-width/2,y-.21,1.84,.09,1.05,.09,trim);
      }
    }
  }
  for(const [street,side,centres] of [
    [952,-1,[-176,-88,0,88]],[952,1,[-264,-176,-88,0,88]],
    [866,1,[-88,0,88]],[866,-1,[-88,0,88]],
    [1038,-1,[-264,-176,-88,0,88]],[1038,1,[-264,-176,-88,0,88]],
    [1114,-1,[-176,-88]]
  ]){
    for(const cx of centres){
      const special=street===952&&cx===-176;
      const count=special?1:3,width=special?52:20.2,depth=special?17:15;
      const z=street+side*(special?31:21);
      for(let j=0;j<count;j++){
        const x=cx+22*(j-(count-1)/2);
        if(!special&&(!clear(x,z,10)||!clear(x-8,z,6)||!clear(x+8,z,6)))continue;
        const high=street===952&&cx>=-88||street===866&&side===1;
        const floors=special?(side>0?2:1):high?2+Math.floor(rand()*6):1+Math.floor(rand()*3);
        storefront(x,z,width,depth,-side,special?(side>0?'motel':'garage'):'shop',floors);
      }
      for(const u of [-31,31]){
        const x=cx+u,z=street+side*10.5;
        if(!clear(x,z,.5))continue;
        palm(x,z,7+rand()*5);
        lamp(x+3,street+side*8.4,-side);
        at(x,z);box(x,sample(x,z)-.14,z,2.28,.45,1.91,0xb77b5d);
      }
      if(clear(cx,street+side*10.5,1)){
        const height=9+rand()*6;
        if(!special)palm(cx,street+side*10.5,height);
        else rand(); // Keep the rest of the seeded district unchanged.
      }
      const rear=street+side*35;
      for(const a of [-25,-18,-5,7,24]){
        const x=cx+a;
        if(special||rand()<.39||!clear(x,rear,3.1))continue;
        at(x,rear);parked(x,rear,false);
      }
    }
  }
  // Motel forecourt and the open apron in front of the rolling doors.
  for(const z of [969,935])for(const x of [-198,-191,-164,-157]){
    at(x,z);parked(x,z,false);
    for(const t of [-2,2])box(x+t,sample(x+t,z)+.045,z,.1,.04,5.65,cream);
  }
  for(const [x,z,side,name,sub] of [[-200,965,1,'MOTEL','VACANCY'],[-159,939,-1,'AUTO','SERVICE']]){
    at(x,z);
    const y=sample(x,z);
    for(const dz of [-1.2,1.2])pole(x,z+dz,12,teal);
    box(x,y+7.5,z,.55,4.62,6.6,cream);
    for(const s of [-1,1]){
      panel(name,x+s*.29,y+10.47,z,6.56,2.79,s,'#a0252c','#fff6ad',1);
      panel(sub,x+s*.29,y+8.25,z,6.55,1.51,s,'#09575d','#9cfff1',1);
    }
    for(let k=0;k<6;k++)box(x,y+12.14+k*.25,z,.3,.21,5.9-k*.94,gold);
  }
  for(const x of [-220,-132,-44,44,132]){
    for(const z of [952,1038,866]){
      if(dustDistance(x,z)>1)continue;
      for(const s of [-1,1]){
        const a=x+s*8,b=z-s*8;
        if(!clear(a,b,.1))continue;
        at(a,b);pole(a,b,4.95);
        panel(z===952?'MAIN ST':z===866?'NORTH ST':'MOTOR ROW',a,sample(a,b)+4.35,b,3.2,.68,s,'#116555');
        panel('AVE '+(1+(x+220)/88),a,sample(a,b)+3.65,b,3.15,.67,s,'#116555','#ffffff',1);
      }
    }
  }
  // The main boulevard gets a gateway, stall canopies, outdoor seating,
  // litter bins, planters and a pair of shaded bus shelters.
  function parasol(x,z,col){
    at(x,z);
    const y=sample(x,z);
    pole(x,z,3.38,0xb59b6c);
    for(let j=0;j<10;j++){
      const tip=(a,r,h)=>[x+Math.cos(a)*r,y+h,z+Math.sin(a)*r];
      const a=j*zn/10,b=(j+1)*zn/10;
      face(tip(a,.07,3.53),tip(b,.07,3.53),tip(b,1.77,2.81),tip(a,1.77,2.81),j%2?cream:col);
      face(tip(a,1.77,2.81),tip(b,1.77,2.81),tip(b,1.77,2.62),tip(a,1.77,2.62),j%2?cream:col);
    }
    beam([x,y+.76,z],[x,y+.87,z],.76,cream,9);
    for(const s of [-1,1]){
      box(x+s*1.12,y-.08,z,.45,.68,.58,col);
      box(x+s*1.35,y+.38,z,.07,.77,.58,col);
    }
    shadow(x,z,3,.55);
  }
  for(const x of [-99,-93,13,19,77,83]){
    parasol(x,x<0?941.4:962.6,x<0?gold:0xde5942);
  }
  for(const x of [-195,-104,-70,-23,21,63,106]){
    for(const side of [-1,1]){
      const z=952+side*8.4,y=sample(x,z);
      at(x,z);
      beam([x,y-.03,z],[x,y+1,z],.37,ink,8);
      beam([x,y+.88,z],[x,y+.97,z],.39,teal,8);
      contact.add(x,z,0,.3,.3,.4,.6);contact.add(x+2,z,0,1.1,.44,.45,.6);
      box(x+2,y-.15,z,2.2,.65,.88,0xaf7860);
      for(let n=0;n<5;n++)foliageBall(face,x+1.17+n*.42,y+.62+rand()*.14,z+.06*Math.sin(n*4),.33,.3,.33,[0x507139,0x66803f,0x8c4a3f][n%3],7,4);
    }
  }
  for(const [x,z,s] of [[-71,877,-1],[70,1027,1]]){
    at(x,z);
    const y=sample(x,z);
    box(x,y+3.23,z,8,.31,2.8,teal);
    for(const t of [-1,1])box(x+t*3.52,y-.38,z,.19,3.67,.19,ink);
    box(x,y+.38,z,5.7,.21,.84,0xc27d4b);
    for(const t of [-2,2])box(x+t,y-.23,z,.26,.67,.68,ink);
    panel('CITY BUS',x,y+3.41,z+s*1.43,4.1,.81,s);
  }
  for(const x of [-211,120]){
    const y=sample(x,952);
    at(x,952);
    for(const z of [944.3,959.7]){
      pole(x,z,9.22,0x275356);
      box(x,y-.38,z,.55,1.18,.55,0xd7b083);
    }
    for(const dy of [7.1,9.18])box(x,y+dy,952,.42,.24,15.8,teal);
    box(x,y+7.26,952,.3,1.87,13,ink);
    for(const side of [-1,1])panel('DUST  JUNCTION',x+.26*side,y+8.23,952,12.9,1.98,side,'#195556','#ffefbc',1);
    for(let i=-6;i<=6;i++)box(x,y+9.43,952+i,.26,.21,.23,gold);
  }
  // A stepped Art Deco hotel and the red-white radio mast identify downtown
  // from the highway and the cross streets.
  for(const [x,z] of [[-66,931],[66,973],[110,887]]){
    at(x,z);
    const y=sample(x,z);
    for(let n=0;n<3;n++){
      const width=13-n*2.5,height=12-n*3,y0=y+17+12*n;
      box(x,n?y0-4:y,z,width,height+(n?4:17),width,0x50727a);
      for(let j=0;j<height;j+=3)box(x,y0+j,z,width+.38,.45,width+.38,cream);
      for(const d of [-1,1]){
        box(x+width*d*.48,y0-4,z,.64,height+4,width+.57,0xe5bb87);
        box(x,y0-4,z+width*d*.51,1.54,height+4,.69,0xecc996);
      }
    }
    for(let i=0;i<7;i++)beam([x,y+47+i*2.4,z],[x,y+49.4+i*2.4,z],.19,i%2?cream:red);
  }
  const map=new _s(signs);map.colorSpace=en;map.anisotropy=4;
  const g=new bt();
  g.setAttribute('position',new Ke(quads,3));g.setAttribute('uv',new Ke(uv,2));g.setIndex(idx);
  Xt(scene,g,new Kt({map,side:Ut}));
}

function dustMoving(scene,drive){
  const fleet=expeditionFleet(scene,drive);
  const {sample}=drive.world;
  const cards=(drive.world.cards||dustCards).map(([x,z])=>{
    const token=Xt(scene,new Ct(1.72,1.22,.14),un(0xffbd28,1.5),x,sample(x,z)+1.78,z);
    Xt(token,new Ct(1.42,.91,.16),new Kt({color:0x146c74}));
    for(let i=-1;i<=1;i++)Xt(token,new Ct(.77,.43,.18),new Kt({color:0xffeeb5}),0,i*.21,0).scale.x=i===0?1.12:.66;
    return token;
  });
  const gate=new vs();
  scene.add(gate);
  for(const s of [-1,1]){
    Xt(gate,new Ct(.32,5.1,.32),un(0xc6ff27,2),s*6.5,2.55,0);
    for(let i=0;i<4;i++)Xt(gate,new Ct(.38,.33,.38),new Kt({color:0x151628}),s*6.5,.55+i*.75,0);
  }
  Xt(gate,new Ct(13.32,.41,.39),un(0xc6ff27,2),0,5.16,0);
  return (x,z)=>{
    fleet(x,z);
    const s=drive.state;
    cards.forEach((m,i)=>{
      m.visible=!(Math.floor(s.cards/2**i)%2)&&(m.position.x-x)**2+(m.position.z-z)**2<500**2;
      if(m.visible)m.rotation.y=s.clock*1.65;
    });
    gate.visible=!!s.trial;
    if(s.trial){
      const w=drive.world,trial=w.trial||dustTrial;
      const i=s.trial.gate,[a,b]=trial[i],[u,v]=w.bends?.[i]||(i?trial[i-1]:w.start?[w.start.x,w.start.z]:[-250,952]);
      gate.position.set(a,sample(a,b)+(w.deck?.(a,b)||0)-.2,b);
      gate.rotation.y=-Math.atan2(a-u,v-b);
    }
  };
}

// All coordinates in metres. The first route is a closed traffic loop.
// Additional routes share control points at junctions. Asphalt comes first.
const frontierRegions=[
  {
    name:'Emerald Hills',size:5000,city:[-780,1340],paved:6,sky:0x348cd5,haze:0xc9e3ec,
    tires:'Trail',ground:['Asphalt','Gravel','Mud','Rock','Grass'],
    trial:'Clocktower Run',places:[
      ['Kingsbridge',-1080,1340,0,'Market street · clock tower'],
      ['Greenfield Valley',1120,1450,0,'Vineyards and hillside barns'],
      ['Highland Pass',-1220,-1740,0,'Cliff galleries and switchbacks'],
      ['Pinewood Forest',-1490,-520,6,'Logging tracks · rally stage'],
      ['Silver Lake',390,250,1,'Lake road · fishing village'],
      ['Crown Circuit',1650,-460,4,'Pit straight · grandstands'],
      ['Windmill Ridge',1080,-1370,0,'Turbines and valley views'],
      ['Station Garage',-1080,1440,-1,'Drive east up two ramps to jump']
    ],
    routes:[
      [[-1080,1340],[-780,1340],[-480,1340],[180,1520],[560,1790],[1120,1450],[1750,1600],[2160,1180],[2010,370],[1810,0],[1780,-910],[1080,-1370],[640,-1860],[20,-2110],[-460,-1990],[-810,-1420],[-1270,-1280],[-1380,-1460],[-940,-1610],[-1220,-1740],[-1780,-1810],[-2120,-1270],[-1940,-830],[-2120,-260],[-1960,520],[-1580,950]],
      [[-1960,520],[-1360,310],[-670,600],[-80,400],[390,250],[650,-200],[1050,-400],[1810,0]],
      [[-780,1340],[-670,600],[-900,30],[-790,-520],[-1060,-910],[-1270,-1280]],
      [[1120,1450],[780,980],[390,250],[950,110],[1320,350],[2010,370]],
      [[1810,0],[1550,-110],[1650,-460],[1400,-620],[1270,-300],[1120,-630],[1440,-910],[1780,-910],[2110,-790],[2220,-390],[1950,-340],[1810,0]],
      [[1080,-1370],[580,-1260],[210,-950],[-390,-1050],[-790,-520]],
      [[-1940,-830],[-1490,-520],[-1670,-90],[-1360,310],[-1320,790],[-1580,950]],
      [[-810,-1420],[-390,-1050],[-380,-580],[-790,-520],[-1490,-520]],
      [[-480,1340],[120,940],[780,980],[1270,740],[1750,1600]],
      [[640,-1860],[580,-1260],[820,-720],[650,-200]],
      [[-1080,1340],[-1450,1730],[-1060,2050],[-390,1940],[180,1520]],
      [[-2120,-1270],[-1590,-1020],[-1060,-910],[-780,-90],[-900,30],[-1360,310]],
      [[-80,400],[-540,830],[-670,600],[-1330,850],[-1960,520]],
      [[-390,1940],[-276,1830],[120,940]]
    ]
  },
  {
    name:'Black Ice',size:5000,city:[520,1600],paved:6,sky:0x4779ae,haze:0xc1daee,
    tires:'Winter',ground:['Asphalt','Packed snow','Ice','Rock','Deep snow'],
    trial:'Polar Express',places:[
      ['Frosthaven',220,1600,0,'Nordic waterfront · market district'],
      ['Glacier Peak',-320,-2050,0,'Summit hairpins · high exposure'],
      ['Frozen Lake',-1250,425,6,'Low grip · ice circuit'],
      ['Summit Resort',1020,-980,1,'Cableway · alpine lodges'],
      ['Northport',1750,1150,0,'Container harbor · sea cranes'],
      ['White Forest',-1760,-740,7,'Timber road · deep snow'],
      ['Aurora Highway',-1890,1600,0,'Fjord crossing · coastal viaduct'],
      ['Polar Garage',220,1700,-1,'Third-floor jump · approach from west']
    ],
    routes:[
      [[220,1600],[520,1600],[820,1600],[1270,1400],[1750,1150],[2050,720],[1870,40],[2160,-710],[1830,-1320],[1120,-1730],[710,-2020],[350,-1800],[740,-1510],[180,-1580],[-320,-2050],[-780,-1870],[-430,-1550],[-940,-1320],[-1220,-1660],[-1910,-1720],[-2180,-1220],[-2050,-450],[-2210,430],[-1890,1600],[-1380,1880],[-520,1790]],
      [[520,1600],[480,970],[180,480],[540,80],[940,-280],[680,-600],[1020,-980],[1510,-770],[1830,-1320]],
      [[-2050,-450],[-1410,-240],[-690,-310],[70,-680],[680,-600]],
      [[-520,1790],[-390,1150],[-630,530],[-480,90],[-690,-310],[-940,-1320]],
      [[1870,40],[1420,-130],[940,-280],[1240,450],[1750,1150]],
      [[-2210,430],[-1850,1010],[-1140,1250],[-390,1150],[480,970],[1270,1400]],
      [[-630,530],[-930,690],[-1250,425],[-1390,740],[-1730,530],[-1640,180],[-1150,110],[-940,270],[-630,530]],
      [[-2180,-1220],[-1760,-740],[-1320,-920],[-1410,-240],[-1640,180]],
      [[-940,-1320],[-140,-1260],[70,-680],[540,80],[-480,90],[-940,270]],
      [[1020,-980],[1410,-430],[2160,-710],[1760,-260],[1870,40]],
      [[-1140,1250],[-1390,740],[-1850,1010],[-1890,1600]],
      [[-430,-1550],[-140,-1260],[740,-1510],[1020,-980]],
      [[180,480],[760,600],[1240,450],[1550,840],[1270,1400]]
    ]
  },
  {
    name:'Paradise Island',size:6000,city:[770,1340],paved:8,sky:0x0b94e5,haze:0xffeed0,
    tires:'Trail',ground:['Asphalt','Dirt','Sand','Lava rock','Jungle'],
    trial:'Neon Launch',places:[
      ['Ocean City',470,1340,0,'Hotel district · rooftop stunt'],
      ['Sunset Blvd',-530,1790,0,'Beach clubs · palm promenade'],
      ['Millionaire Hills',1790,-520,0,'Cliff villas · ocean outlook'],
      ['Emerald Jungle',-1490,-920,8,'Rainforest tracks · temple ruins'],
      ['Volcano Ridge',-150,-1760,0,'Caldera switchbacks'],
      ['Royal Marina',1690,990,0,'Yacht harbor · boardwalk'],
      ['Island Airport',-2100,800,4,'Runway · drag strip'],
      ['Coral Islands',2380,2230,5,'Ocean crossing · lighthouse']
    ],
    routes:[
      [[470,1340],[770,1340],[1070,1340],[1690,990],[2010,370],[1790,-520],[1930,-1090],[1480,-1510],[770,-1830],[400,-1560],[610,-1230],[90,-1340],[-150,-1760],[-640,-1470],[-390,-1090],[-980,-1290],[-1610,-1720],[-2070,-1160],[-2220,-400],[-2100,800],[-1750,1260],[-1150,1360],[-530,1790],[10,1660]],
      [[-2220,-400],[-1690,-90],[-980,-190],[-540,160],[130,60],[730,230],[1160,-110],[1790,-520]],
      [[770,1340],[730,800],[340,550],[130,60],[470,-380],[190,-730],[-390,-1090]],
      [[1690,990],[1280,600],[1160,-110],[1040,-660],[610,-1230]],
      [[-2100,800],[-1680,800],[-1240,800],[-900,800],[-710,590],[-1210,430],[-1900,440],[-2100,800]],
      [[1070,1340],[1520,1560],[1950,1950],[2380,2230],[2690,1860],[2530,1270],[2240,1030],[1690,990]],
      [[-1750,1260],[-2030,1740],[-2440,2090],[-2100,2450],[-1480,2400],[-530,1790]],
      [[-530,1790],[-390,1100],[-710,590],[-540,160],[-320,-570],[-980,-1290]],
      [[-2070,-1160],[-1490,-920],[-1780,-550],[-1690,-90],[-1250,60],[-1210,430]],
      [[-980,-190],[-1230,-710],[-1490,-920],[-980,-1290],[-700,-820],[-320,-570],[190,-730]],
      [[-1610,-1720],[-1330,-2050],[-720,-2030],[-150,-1760],[230,-2080],[770,-1830]],
      [[1480,-1510],[1310,-1030],[1040,-660],[470,-380],[730,230],[1280,600]],
      [[-390,1100],[-40,820],[340,550],[-150,390],[-540,160]],
      [[2010,370],[1590,280],[1790,-520],[1550,-810],[1930,-1090]],
      [[-1150,1360],[-1050,1090],[-1240,800],[-1460,280],[-980,-190]],
      [[-2070,-1160],[-1770,-1250],[-1610,-1720],[-1420,-1330],[-1490,-920]],
      [[-320,-570],[50,-340],[470,-380],[730,-810],[610,-1230],[850,-1450],[1480,-1510]],
      [[-2100,2450],[-1800,2140],[-2030,1740],[-1390,1580],[-1050,1090]],
      [[-390,-1090],[-20,-1070],[-320,-570],[-540,-380],[-980,-190]]
    ]
  }
];
function frontierLayout(region){
  const [cx,cz]=region.city,grid=[];
  for(let z=-200;z<=200;z+=100)if(z)grid.push([[-360,z],[360,z]]);
  for(const x of [-360,-240,-120,120,240,360])grid.push([[x,-200],[x,200]]);
  const routes=region.routes.concat(grid.map(pair=>pair.map(([x,z])=>[x+cx,z+cz])));
  routes[0]=[...routes[0].slice(0,3),[cx+394,cz],...routes[0].slice(3),[cx-394,cz]];
  const paved=i=>i<region.paved||i>=region.routes.length;
  return {routes,paved};
}
function frontierLand(region){
  const [cx,cz]=region.city,ice=region===frontierRegions[1],isle=region===frontierRegions[2];
  const {sin,cos,hypot,min,max}=Math;
  const hill=(x,z)=>Math.exp(-x*x-z*z);
  const town=(x,z)=>ff(1-max(Math.abs(x-cx)-400,Math.abs(z-cz)-235)/270);
  const lake=(x,z)=>ice?hypot((x+1230)/564,(z-429)/380):hypot((x+50)/615,(z+150)/436);
  const coast=(x,z)=>isle?max(
    (1-hypot(x/2130,(z+90)/1970))*1850+65*cos(x/171+z/231)+49*sin(z/103-x/244),
    390-hypot(x-2390,z-2100),325-hypot(x+2120,z-2270),280-hypot(x-2500,z-1200),
    min(355-Math.abs(z-750),800-Math.abs(x+1430))):
    ice?1770-z+149*sin(x/319)-340*hill((x-1790)/410,(z-1460)/420):420*(lake(x,z)-1);
  function profile(x,z){
    const surf=coast(x,z),wave=sin(x/247+z/303)*12+8*cos(z/151-x/420)+4*sin(x/78+z/98);
    let y;
    if(isle){
      y=min(35,5+surf*.097)+567*hill((x+30)/1040,(z+1540)/1040)+115*hill((x-1600)/586,(z+650)/800);
      const inland=max(surf,1480-hypot(x,z+1540));
      y=(y+wave)*ff(inland/330)+min(8,.12*inland)*(1-ff(inland/330));
    }else if(ice){
      y=12+757*ff((1050-z)/2950)*(.62+.38*hill(x/1450,(z+1880)/2010))+wave;
      y=13+(y-13)*ff((lake(x,z)-1)/1.38);
      y=min(y,surf*.28);
    }else{
      y=55+454*hill((x+1310)/1260,(z+1660)/1300)+160*hill((x-1060)/1000,(z+1640)/930)+wave;
      y=min(y,surf*.24);
    }
    if(isle){
      const runway=ff(1-max(Math.abs(x+1490)-625,Math.abs(z-800)-87)/204);
      y=nt(y,14,runway);
    }
    return nt(max(-26,y),isle?8:ice?17:52,town(x,z));
  }
  const dune=(x,z)=>ice?ff((1.02-lake(x,z))*12):isle?ff(1-coast(x,z)/94):ff((z+1340)/470)*ff((-x-780)/660)*ff((240-z)/520);
  const stone=(x,z)=>ff((profile(x,z)-(isle?200:ice?490:285))/105);
  function build(height,lanes,projection,size,step,edge){
    const stride=size+1;
    for(let j=0;j<=size;j++)for(let i=0;i<=size;i++){
      const x=i*step-edge,z=j*step-edge,k=j*stride+i;
      const paved=lanes[k*4+1],trail=lanes[k*4+3],d=min(paved-6.8,trail-4.6);
      const fold=sin(x/53+cos(z/75))*cos(z/52)+.42*sin(x/25+z/37)+.18*cos(z/12+x/20);
      const wild=ff((d-1)/34)*(1-town(x,z))*(ice?1-dune(x,z):1);
      const natural=profile(x,z);
      let base=natural;
      if(paved<25){
        const a=projection[k*2],b=projection[k*2+1];
        base=nt(natural,profile(a,b),.89*ff((25-paved)/15));
      }
      // Coastal roads are raised causeways. Leave a shallow beach on either side.
      height[k]=max(base+wild*fold*(2+ff(natural/240)*11)*ff(natural/25),
        5-31*ff((d-7)/18));
    }
    // Shape a sun terrace for the ski lodges ahead of the pass.
    if(ice)for(let j=0;j<=size;j++)for(let i=0;i<=size;i++){
      const x=i*step-edge,z=j*step-edge,k=j*stride+i;
      const pad=ff((370-hypot(x-1110,z+932))/260);
      height[k]=nt(height[k],417+.023*(x-1110),pad);
    }
    // Ease the steepest approaches before rendering or sampling the mesh.
    for(let pass=0;pass<12;pass++)for(const dir of [1,-1]){
      const start=dir===1?0:size,limit=dir===1?size+1:-1;
      for(let j=start;j!==limit;j+=dir)for(let i=start;i!==limit;i+=dir){
        const k=j*stride+i;
        if(i===start||j===start||i===size-start||pass>1&&lanes[4*k+1]>15&&lanes[4*k+3]>11)continue;
        const rise=step*(lanes[4*k+1]<15?.23:lanes[4*k+3]<11?.298:.63);
        const cap=min(height[k-dir]+rise,height[k-dir*stride]+rise,
          height[k-dir*stride-1]+rise*1.414,height[k-dir*stride+1]+rise*1.414);
        height[k]=min(height[k],max(5,cap));
      }
    }
  }
  return {ice,isle,cx,cz,dune,stone,coast,town,build};
}
function frontierDetails(w,region){
  const {cx,cz,isle,ice}=w;
  const stops=region.places.map(([name,x,z,road,desc])=>{
    const point=w.nearest(x,z,road);
    return {...point,name,desc,road,y:w.sample(point.x,point.z)};
  });
  const cards=[],trial=[],bends={};
  for(const [i,path] of w.paths.slice(0,region.routes.length).entries()){
    const count=(isle?40:30),base=region.routes.length;
    for(let j=i;j<count;j+=base){
      const point=path[Math.floor(path.length*(.19+.29*Math.floor(j/base)))];
      cards.push([point.x,point.z,region.name+' #'+(cards.length+1)]);
    }
  }
  // Two separate climbs, level landings, then a short kicker over the exit.
  const deck=(x,z)=>{
    const t=x-cx+108;
    if(t<0||t>202||Math.abs(z-cz-100)>7.5)return 0;
    return 5.4*ff(t/60)+5.4*ff((t-82)/60)+.0075*Math.max(t-182,0)**2;
  };
  for(const [x,z,b,d] of [[-135,100],[-44,100],[65,100],[190,100],[360,31,360,100],
    [360,-146],[233,-200,360,-200],[-120,-200],[-360,-84,-360,-200],[-360,121],[-208,200,-360,200],[140,200],[320,200]]){
    if(b!=null)bends[trial.length]=[cx+b,cz+d];
    trial.push([cx+x,cz+z]);
  }
  // Every sprint starts with the launch. The finish then follows a
  // different stretch of the region's highway, including its climbing turns.
  if(!isle){
    trial.pop();trial.pop();
    trial.push([cx,cz+200],[cx+240,cz+200],[cx+240,cz+24]);
    bends[trial.length-1]=[cx+240,cz+200];
    if(!ice){
      trial.push([cx+120,cz],[cx-120,cz]);
    }
  }else{
    bends[trial.length]=[cx+360,cz+200];
    trial.push([cx+360,cz+51]);
  }
  const finish=ice?2050:isle?1320:2310;
  const highway=w.paths[0],length=highway.at(-1).s;
  const group=ice||isle?highway:highway.slice().reverse();
  let next=ice||isle?710:50;
  for(const p of group){
    const distance=ice||isle?p.s:length-p.s;
    if(distance>=next&&distance<finish){
      trial.push([p.x,p.z]);next+=81;
    }
  }
  const start={x:cx-310,z:cz+100,h:Math.PI/2};
  const garages=stops.slice(0,isle?5:4).map((p,i)=>{
    if(!i)return {x:cx-178,z:cz+81,h:Math.PI/2};
    // Pick a clear pull-off close to the district, on the less steep shoulder.
    let best=Infinity,bay;
    for(const q of w.paths[p.road])if(Math.abs(q.s-p.s)<108)for(const dir of [-1,1]){
      const x=q.x+dir*19*Math.cos(q.h),z=q.z+dir*19*Math.sin(q.h);
      const score=Math.abs(w.sample(x,z)-w.sample(q.x,q.z))+.01*Math.abs(q.s-p.s)
        +Math.max(0,17-Math.min(w.offset(x,z,0),w.offset(x,z,2)))*10+(w.sample(x,z)<2?100:0);
      if(score<best){best=score;bay={x,z,h:q.h}}
    }
    return bay;
  });
  const junction=new Uint8Array(w.height.length),covered=new Uint8Array(junction.length);
  for(const [i,path] of w.paths.entries())if(w.paved(i))for(const p of path){
    const a=Math.round((p.x+w.edge)/w.step),b=Math.round((p.z+w.edge)/w.step);
    for(let j=b-3;j<=b+3;j++)for(let k=a-3;k<=a+3;k++){
      const index=j*w.stride+k;
      if(covered[index]&&covered[index]!==i+1)junction[index]=1;
      covered[index]=i+1;
    }
  }
  // Level service platforms without changing the road's centre line.
  for(const bay of garages){
    const a=Math.round((bay.x+w.edge)/w.step),b=Math.round((bay.z+w.edge)/w.step);
    const y=w.sample(bay.x,bay.z);
    for(let j=b-5;j<=b+5;j++)for(let i=a-5;i<=a+5;i++){
      const k=j*w.stride+i,x=i*w.step-w.edge,z=j*w.step-w.edge;
      const r=Math.max(Math.abs(x-bay.x),Math.abs(z-bay.z));
      const weight=ff((22-r)/13)*ff((Math.min(w.lanes[k*4+1],w.lanes[k*4+3])-7)/7);
      w.height[k]=nt(w.height[k],y,weight);
    }
  }
  for(const p of stops)p.y=w.sample(p.x,p.z);
  return Object.assign(w,{region,junction,stops,trial,start,bends,deck,cards,garages,
    service:s=>s.v<1.8&&garages.some(g=>Math.hypot(s.x-g.x,s.z-g.z)<10)});
}
function frontierActivities(w,s){
  if(s.trial){
    const [x,z]=w.trial[s.trial.gate];
    const height=w.deck(x,z);
    if(Math.hypot(s.x-x,s.z-z)<11&&(!height||s.y>=w.sample(x,z)+height-1.5)&&++s.trial.gate===w.trial.length){
      s.finish=s.clock-s.trial.start;s.trial=null;
    }
  }
  for(let i=0;i<w.cards.length;i++){
    const [x,z]=w.cards[i],bit=2**i;
    if(Math.floor(s.cards/bit)%2===0&&(s.x-x)**2+(s.z-z)**2<49){s.cards+=bit;s.pickup=i}
  }
}

// Red Canyon coordinates are metres east/south. Terrain, tyres and the relief
// map all use this grid. Build it only when entering the Frontier.
const canyonStops=[
  ['Dust Junction',-250,955,0,'Main Street · shops, motel & time trial'],
  ['Split Arch',-855,340,0,'Stone arch · narrow pass'],
  ['Eagle Point',-1040,-984,0,'High rim · hairpin descent'],
  ['Copper Mine',286,-1070,0,'Headframe · gravel switchbacks'],
  ['Sunset Bend',1060,-550,0,'Paved downhill · valley view'],
  ['Dune Sea',945,730,2,'Soft sand · rolling dunes'],
  ['Dry River',-100,184,1,'Gravel wash · rock gardens'],
  ['Windmill Flats',-260,-515,3,'Trail junction · water tower']
];
const canyonRoutes=[
  // Clockwise highway, its two ends meet at the trading post.
  [[-398,1060],[-535,951],[-679,754],[-828,522],[-855,340],[-914,186],[-1158,85],[-1250,-144],[-1211,-338],[-985,-420],[-876,-513],[-948,-601],[-1168,-611],[-1234,-741],[-1040,-984],[-754,-1125],[-473,-1150],[-208,-994],[42,-977],[286,-1070],[476,-1232],[749,-1215],[913,-1025],[901,-845],[1060,-550],[1288,-345],[1232,-92],[1041,79],[1104,294],[1240,559],[1195,916],[995,1120],[681,1173],[458,1030],[210,1025],[-113,1156]],
  [[-828,522],[-685,418],[-554,243],[-302,280],[-100,184],[79,197],[268,87],[552,165],[778,5],[1041,79]],
  [[-398,1060],[-135,845],[121,764],[260,542],[576,489],[735,665],[945,730],[1195,916]],
  [[-985,-420],[-788,-351],[-632,-532],[-410,-455],[-260,-515],[-141,-716],[42,-977]],
  [[-302,280],[-228,10],[-342,-198],[-260,-515],[47,-414],[321,-530],[423,-775],[286,-1070]],
  [[268,87],[461,-146],[633,-264],[557,-504],[779,-638],[1060,-550]],
  [[210,1025],[121,764],[-70,595],[-100,184],[122,-68],[47,-414]],
  [[778,5],[753,288],[576,489],[427,340],[268,87]]
];
const canyonSurfaces=['Asphalt','Gravel','Sand','Slickrock','Hardpack'];
let canyonCache;
function canyonWorld(region=null){
  if(canyonCache&&(canyonCache.region||null)===region)return canyonCache;
  canyonCache=null;
  const land=region?frontierLand(region):null;
  const {routes,paved}=region?frontierLayout(region):{routes:canyonRoutes,paved:id=>id===0};
  const size=region?region.size/5:640,span=region?.size||3072,edge=span/2,step=span/size,stride=size+1;
  const height=new Float32Array(stride*stride);
  const lanes=new Float32Array(height.length*4);
  lanes.fill(25);
  const projection=new Float32Array(height.length*2);
  const paths=routes.map((control,id)=>{
    const asphalt=paved(id),loop=id===0, n=control.length, points=[];
    const at=i=>control[loop?(i+n)%n:pe(i,0,n-1)];
    const cubic=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
    for(let i=0;i<n-(loop?0:1);i++){
      const [a,b,c,d]=[at(i-1),at(i),at(i+1),at(i+2)];
      const count=Math.ceil(Math.hypot(b[0]-c[0],b[1]-c[1])/6);
      for(let j=0;j<count;j++){
        const x=cubic(a[0],b[0],c[0],d[0],j/count),z=cubic(a[1],b[1],c[1],d[1],j/count);
        points.push({x,z});
      }
    }
    const last=at(loop?0:n-1);
    points.push({x:last[0],z:last[1]});
    let distance=0;
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz);
      a.h=Math.atan2(dx,-dz);a.s=distance;distance+=len;
      // Store nearest signed and unsigned distances, including the ends.
      // The shader uses signed values for sub-grid paint lines.
      const cx=Math.round((a.x+edge)/step),cz=Math.round((a.z+edge)/step);
      for(let j=cz-7;j<=cz+7;j++)for(let k=cx-7;k<=cx+7;k++){
        const x=k*step-edge-a.x,z=j*step-edge-a.z,t=pe((x*dx+z*dz)/(len*len));
        const r=x-dx*t,u=z-dz*t,key=(j*stride+k)*4+(asphalt?0:2);
        const dist=r*r+u*u;
        if(dist<lanes[key+1]**2){
          const d=Math.sqrt(dist);
          if(asphalt){
            projection[key/2]=a.x+t*dx;
            projection[key/2+1]=a.z+t*dz;
          }
          lanes[key+1]=d;
          lanes[key]=dx*z-dz*x<0?-d:d;
        }
      }
    }
    points.at(-1).s=distance;points.at(-1).h=points.at(-2).h;
    return points;
  });
  const fade=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  const {sin,cos,exp}=Math;
  const gauss=(x,z)=>exp(-x*x-z*z);
  const dune=(x,z)=>fade((x-285)/485)*fade((z-145)/340);
  const stone=(x,z)=>fade((-x-305)/480)*fade((-z+465)/680);
  // Follow the longitudinal profile while grading the highway across its width.
  // Gravel tracks retain the natural cross slope.
  const naturalProfile=(x,z)=>96+114*gauss((x+975)/720,(z+941)/702)+71*gauss((x-404)/652,(z+1127)/663)
    +32*gauss((x+695)/430,(z-852)/419)-53*gauss((x-172)/625,(z-160)/590)
    +12*sin(x/198+z/293)+9*cos(z/125-x/320)+4.7*sin(z/67+x/92)+2.1*cos(x/45-z/76);
  // Blend the street grid into the rim before grading across each lane.
  // This avoids a sharp lip where the downtown streets join the highway.
  const townWeight=(x,z)=>fade(1-Math.max(-332-x,x-162,832-z,z-1120)/134);
  function profile(x,z){
    const y=naturalProfile(x,z);
    return y+(98-.032*x-y)*townWeight(x,z);
  }
  const streets=region?[]:dustStreets();
  const station={x:-412,z:1017};
  const pad=profile(station.x,station.z);
  if(land)land.build(height,lanes,projection,size,step,edge);
  else for(let j=0;j<=size;j++)for(let i=0;i<=size;i++){
    const x=i*step-edge,z=j*step-edge,k=j*stride+i;
    const dist=Math.min(lanes[4*k+1]-6.8,lanes[4*k+3]-4.6);
    const rough=fade((dist-1)/18);
    const bank=fade((Math.max(Math.abs(x),Math.abs(z))-1330)/206);
    const natural=profile(x,z),paved=lanes[4*k+1];
    const base=paved<25?natural+.92*fade((25-paved)/14)*
      (profile(projection[k*2],projection[k*2+1])-natural):natural;
    const sand=dune(x,z),rock=stone(x,z);
    const folds=sin(x/42+cos(z/53))*cos(z/43)+.55*sin(x/18+z/31)+.22*cos(z/9+x/14);
    const dunes=6.4*sin(z/23+1.4*sin(x/72)) + 3.6*cos(x/18-z/33) + .45*sin(z/5+x/11);
    height[k]=base+rough*((1-sand)*(2.8+rock*4.6)*folds+sand*dunes)
      +bank*(74+15*cos(x/36)*sin(z/49));
    const padRadius=Math.max(Math.abs(x-station.x+4),Math.abs(z-station.z-5));
    const town=townWeight(x,z);
    const street=fade((24-dustDistance(x,z))/14);
    height[k]+=(base-height[k])*Math.max(street,town);
    height[k]+=(pad-height[k])*fade((26-padRadius)/10)*fade((paved-11)/7);
  }
  // Match the exact triangle diagonal used by the rendered mesh.
  function sample(x,z,data=height,channel=0){
    const i=pe((x+edge)/step,0,size-.0001),j=pe((z+edge)/step,0,size-.0001);
    const a=i|0,b=j|0,u=i-a,v=j-b,m=data===height?1:4,k=(a+b*stride)*m+channel;
    if(u+v<=1)return data[k]*(1-u-v)+data[k+m]*u+data[k+m*stride]*v;
    return data[k+m*(stride+1)]*(u+v-1)+data[k+m]*(1-v)+data[k+m*stride]*(1-u);
  }
  const offset=(x,z,ch)=>Math.max(Math.abs(sample(x,z,lanes,ch)),sample(x,z,lanes,ch+1)-3);
  function surface(x,z){
    if(land?.isle&&x> -2070&&x< -920&&Math.abs(z-800)<17)return 0;
    if(offset(x,z,0)<6.8||!region&&dustDistance(x,z)<6.8)return 0;
    if(land?.ice&&land.dune(x,z)>.5)return 2;
    if(offset(x,z,2)<4.6)return 1;
    if(land)return land.dune(x,z)>.42?2:land.stone(x,z)>.42?3:4;
    return dune(x,z)>.42?2:stone(x,z)>.42?3:4;
  }
  function nearest(x,z,only=-1){
    let best=Infinity,spot;
    paths.forEach((path,id)=>{
      if(only>=0&&id!==only)return;
      for(const p of path){
        const d=(x-p.x)**2+(z-p.z)**2;
        if(d<best){best=d;spot=p;}
      }
    });
    if(only<0)for(const path of streets)for(const p of path){
      const d=(x-p.x)**2+(z-p.z)**2;
      if(d<best){best=d;spot=p}
    }
    return spot;
  }
  if(land)return canyonCache=frontierDetails({...land,streets,size,stride,step,span,edge,height,lanes,sample,offset,surface,paths,nearest,paved},region);
  const stops=canyonStops.map(([name,x,z,road,desc])=>({name,desc,road,...nearest(x,z,road),y:sample(x,z)}));
  Object.assign(stops[0],{x:-250,z:955,h:Math.PI/2});
  canyonCache={streets,size,stride,step,span,edge,height,lanes,sample,offset,surface,paths,nearest,stops,station,dune,stone};
  return canyonCache;
}
function canyonDrive(car,start=0,kit=true,region=null){
  const world=canyonWorld(region), {sample,surface}=world;
  const boundary=region?world.edge-36:1425;
  const state={cards:0,clock:0,v:0,s:0,distance:0,accel:0,turn:0,wheelAngle:0,drift:0,reverse:false,
    braking:false,boost:0,nitro:car.tank,skills:{total:0,timer:0},count:0,smack:0,meters:0,condition:1};
  const traffic=dustTraffic(world);
  const walls=new Map();
  const hash=(x,z)=>Math.floor(x/40)+256*Math.floor(z/40);
  function block(x,z,r){
    for(let i=Math.floor((x-r-2)/40);i<=Math.floor((x+r+2)/40);i++)
      for(let j=Math.floor((z-r-2)/40);j<=Math.floor((z+r+2)/40);j++){
        const key=i+j*256;
        if(!walls.has(key))walls.set(key,[]);
        walls.get(key).push({x,z,r});
      }
  }
  let velocity=0,yawRate=0,slide=0,vert=0,reverseDelay=0;
  const s=state;
  function tilt(){
    const x=s.x,z=s.z,fx=Math.sin(s.h),fz=-Math.cos(s.h);
    const deck=region?world.deck(x,z):0;
    const above=deck>0&&(deck<.25||s.onDeck||s.y>sample(x,z)+deck-.45);
    s.onDeck=above;
    const floor=(u,v)=>sample(u,v)+(above?world.deck(pe(u,world.cx-108,world.cx+94),pe(v,world.cz+93,world.cz+107)):0);
    const slope=(a,b,d)=>(floor(x+a*d,z+b*d)-floor(x-a*d,z-b*d))/(2*d);
    s.grade=slope(fx,fz,car.z[2]);s.cross=slope(-fz,fx,car.z[0]);
    s.terrain=surface(x,z);s.floor=floor(x,z);
  }
  function warp(point){
    velocity=yawRate=slide=vert=reverseDelay=0;
    s.trial=null;s.onDeck=false;s.y=-Infinity;
    for(const c of traffic.cars)if(Math.hypot(point.x-c.x,point.z-c.z)<6)c.s=Tt(c.s+12*c.dir,c.length);
    traffic.tick(0);
    s.wheelAngle=s.accel=s.edgeTime=0;s.braking=false;
    Object.assign(s,{x:point.x,z:point.z,h:point.h,body:point.h,v:0,smack:0,reverse:false,boost:0,turn:0,drift:0,air:false});
    tilt();s.y=s.floor;s.pitch=Math.atan(s.grade);s.roll=Math.atan(s.cross);
  }
  warp(world.stops[start]);
  function step(dt,input){
    s.clock+=dt;s.smack*=Math.exp(-dt*5);
    const type=s.terrain,rough=type!==0,hand=input.hand;
    const grip=world.ice&&type===2?(kit?.56:.23):(kit?[.92,1,.80,.88,.91]:[1,.70,.38,.62,.56])[type];
    const drive=world.ice&&type===2?(kit?.84:.54):(kit?[.93,.98,.82,.96,.95]:[1,.78,.34,.65,.58])[type];
    const resistance=(kit?[.23,.4,.79,.45,.55]:[.2,.65,1.22,.93,.86])[type];
    if(input.brake&&velocity<.1&&!input.gas)reverseDelay+=dt;else reverseDelay=0;
    const reverse=reverseDelay>.27||velocity<-.1;
    const braking=reverse?input.gas:input.brake;
    const gas=reverse?input.brake:input.gas;
    s.braking=!!(braking||hand);
    const boost=input.nitro&&s.nitro>0&&gas&&!reverse&&!s.air;
    s.nitro=pe(s.nitro+(boost?-1:car.refill)*dt,0,car.tank);
    s.boost=nt(s.boost,boost?1:0,dt*10);
    const top=reverse?10:car.speed/3.6*(kit?.94:1);
    const load=pe(s.v/top,0,1.4);
    const power=gas*(car.acc*drive*car.traction*(1-.85*load**2.4)+(boost?car.thrust:0));
    const force=s.air?0:(reverse?-1:1)*power-9.81*s.grade/Math.hypot(1,s.grade);
    const drag=s.air?0:resistance+.48*load**2+(braking*14*car.brakes+(hand?5.8:0))*grip;
    const prev=velocity;
    velocity+=force*dt;
    velocity=Math.sign(velocity)*Math.max(0,Math.abs(velocity)-drag*dt);
    if(!gas&&Math.abs(velocity)<.12&&Math.abs(force)<3)velocity=0;
    velocity=pe(velocity,-11,top*1.3);
    s.accel=(velocity-prev)/dt;
    const steer=input.turn*(.75+.25*Math.abs(input.turn));
    const curve=1/Math.hypot(4.15,s.v*s.v/(car.grip*grip*(1.24+.038*Math.min(32,s.v))));
    s.wheelAngle=nt(s.wheelAngle,steer*pe(curve*car.z[2]*2,.09,.58),dt*14);
    const yaw=steer*velocity*curve*(hand?1.32:1);
    yawRate=nt(yawRate,s.air?0:yaw,dt*(hand?6:10)*car.response);
    s.h+=yawRate*dt;
    s.turn=pe(yawRate*velocity/(car.grip*1.8),-1,1);
    s.drift=nt(s.drift,pe(Math.abs(s.turn)*(hand?1.2:rough?.32:.09)),dt*6);
    slide=nt(slide,Math.sign(s.turn)*s.drift*.48,dt*6);
    s.body=s.h+slide;
    const distance=velocity*dt/Math.hypot(1,s.grade);
    s.x+=Math.sin(s.h)*distance;s.z-=Math.cos(s.h)*distance;
    traffic.tick(dt,s);
    for(const c of traffic.cars){
      const dx=s.x-c.x,dz=s.z-c.z;
      if(dx*dx+dz*dz>23||s.y-s.floor>2)continue;
      const along=pe(dx*Math.sin(c.h)-dz*Math.cos(c.h),-1.3,1.3);
      const u=dx-along*Math.sin(c.h),v=dz+along*Math.cos(c.h),r=car.z[0]+1;
      const d=Math.hypot(u,v);
      if(d>=r||d<.001)continue;
      c.hold=.8;s.x+=u/d*(r-d+.03);s.z+=v/d*(r-d+.03);
      if(Math.abs(velocity)>3){
        s.hitX=0;s.hitZ=-Math.sign(velocity)*car.z[1];
        s.smack=pe(Math.abs(velocity)/26);s.count++;velocity*=-.16;
      }
    }
    const obstacles=walls.get(hash(s.x,s.z));
    if(obstacles)for(const o of obstacles){
      const dx=s.x-o.x,dz=s.z-o.z,r=o.r+car.z[0],d2=dx*dx+dz*dz;
      if(d2>=r*r)continue;
      const len=Math.sqrt(d2)||.001;
      s.x=o.x+dx/len*(r+.02);s.z=o.z+dz/len*(r+.02);
      if(Math.abs(velocity)>2){
        s.smack=pe(Math.abs(velocity)/30);s.count++;
        s.hitX=-car.z[0]*(dx*Math.cos(s.h)+dz*Math.sin(s.h))/len;
        s.hitZ=-Math.sign(velocity)*car.z[1];
      }
      velocity*=-.13;
    }
    if(Math.abs(s.x)>boundary||Math.abs(s.z)>boundary||region&&sample(s.x,s.z)<-.35){
      warp(world.nearest(s.x,s.z));s.edgeTime=s.clock+2;return;
    }
    s.v=Math.abs(velocity);s.reverse=velocity<-.08;
    s.s+=distance;s.distance+=Math.abs(distance);
    if(region)frontierActivities(world,s);else dustActivities(s);
    tilt();
    const groundRate=velocity*s.grade/Math.hypot(1,s.grade);
    vert-=9.81*dt;
    s.y+=vert*dt;
    if(s.y<=s.floor+.001){
      s.y=s.floor;vert=groundRate;s.air=false;
    }else s.air=s.y-s.floor>.08;
    s.pitch=nt(s.pitch,Math.atan(s.air?vert/Math.max(6,s.v):s.grade),dt*14);
    s.roll=nt(s.roll,Math.atan(s.cross),dt*13);
  }
  return {canyon:true,car,world,traffic,state,step,block,get kit(){return kit},
    switchKit(){kit=!kit},warp,zone:()=>0,opponents:[],
    reset:()=>warp(world.nearest(s.x,s.z)),target:null};
}

// The daytime ground and the night sprint use the same surface coordinates
// as the tyre model. The city grid is painted separately at intersections.
function frontierPaint(w){
  const {isle,ice,cx,cz}=w;
  return `
  float broad=noise2(p*.007)+grit*.09;
  vec3 meadow=${ice?'mix(vec3(.57,.71,.87),vec3(.94,.98,1.),broad)':isle?'mix(vec3(.031,.129,.046),vec3(.32,.46,.085),broad)':'mix(vec3(.059,.175,.067),vec3(.29,.451,.134),broad)'};
  float ridge=smoothstep(.17,.65,1.-abs(normalize(cross(dFdx(land),dFdy(land))).y)+.24*biome.y+.16*grit);
  meadow=mix(meadow,${isle?'vec3(.102,.087,.09)':'vec3(.245,.26,.267)'}*(.64+.52*patchiness),max(ridge,biome.y*${ice?'.21':'.72'}));
  ${ice?`
    float crack=abs(sin(p.y*.47+5.*noise2(p*.14)+p.x*.19));
    vec3 frozen=mix(vec3(.18,.38,.58),vec3(.61,.86,.94),broad)+.18*(1.-smoothstep(.0,.031,crack));
    meadow=mix(meadow,frozen,dunes);
  `:isle?`meadow=mix(meadow,vec3(.91,.725,.438),max(dunes,1.-smoothstep(1.,5.,land.y))); `:
  `float rows=smoothstep(.44,.54,noise2(floor(p*.005)))*smoothstep(780.,1200.,p.y);
    meadow=mix(meadow,vec3(.67,.485,.096)*(.81+.21*sin(p.x*.85+p.y*.33)),rows*.83);
    meadow=mix(meadow,vec3(.148,.083,.043)*(.58+.9*patchiness),dunes*.85);`}
  meadow*=.79+.32*patchiness+.21*grit+.105*grain;
  vec3 trailMat=${ice?'mix(vec3(.54,.68,.81),frozen,dunes)':'mix(vec3(.23,.125,.064),vec3(.41,.30,.185),patchiness)'};
  meadow=mix(meadow,trailMat*(1.-.29*wear+.19*grit+.1*grain),gravel);
  meadow=mix(meadow,vec3(.23,.218,.19)*(.8+.2*grit),1.-smoothstep(6.9,8.3,road+.65*grit));
  tar=mix(tar,vec3(.073,.087,.101)*(.87+.17*grit+.14*grain),smoothstep(.03,.55,biome.w));
  vec2 city=p-vec2(${cx}.,${cz}.);
  if(abs(city.x)<377. && abs(city.y)<217.){
    float ew=abs(mod(city.y+50.,100.)-50.);
    float ns=abs(mod(city.x+60.,120.)-60.);
    if(abs(city.x)<60.)ns=60.;
    float curb=min(ew,ns),corner=max(ew,ns);
    float tile=step(.055,min(mod(p.x,1.75),mod(p.y,1.75)));
    meadow=mix(${ice?'vec3(.63,.74,.84)':'vec3(.168,.186,.175)'},vec3(.44,.429,.39)*(.8+.2*tile),1.-smoothstep(10.5,10.7,curb))*(.92+.15*grit);
    if(abs(city.x)<360. && abs(city.y)<201.){
      road=min(road,curb);
      float bar=step(.46,fract((ew<ns?p.y:p.x)*1.04))*step(road,5.96)*step(7.6,corner)*step(corner,10.);
      tar=mix(vec3(.073,.087,.101)*(.87+.17*grit+.14*grain),vec3(.995,.75,.16),yellow*fade*step(10.5,corner));
      tar=mix(tar,vec3(.9),max(bar,white*step(10.5,corner))*fade);
      // Grime and shade in the gutter below the kerb.
      tar*=1.-.42*smoothstep(6.45,6.95,curb)*step(7.4,corner);
      meadow*=1.-.3*(1.-smoothstep(7.36,7.75,curb))*step(7.4,corner);
    }
  }
  ${isle?`if(p.x> -2070.&&p.x< -920.&&abs(p.y-800.)<17.){
    float dist=abs(p.y-800.);
    road=0.;
    tar=mix(vec3(.092,.102,.117),vec3(.95),max(step(dist,.38)*step(.43,fract(p.x/24.)),step(15.,dist)*step(dist,15.32)));
  }`:''}
  diffuseColor.rgb=mix(tar,meadow,smoothstep(6.66,6.91,road+.15*grit));
  vec2 delta=p-driver.xy;
  float front=dot(delta,driver.zw),across=abs(dot(delta,vec2(-driver.w,driver.z)));
  float lamp=smoothstep(0.,3.,front)*(1.-smoothstep(12.,68.,front))*(1.-smoothstep(1.7+.14*front,3.+.29*front,across));
  diffuseColor.rgb*=1.+night*lamp*4.;
  `;
}
function frontierSky(sky,drive){
  const w=drive.world,mat=sky.material;
  mat.uniforms.night=drive.light;
  mat.fragmentShader='uniform float night;\n'+mat.fragmentShader.replace('gl_FragColor=vec4(c,1.);',`
    vec3 twilight=mix(vec3(.083,.082,.213),vec3(.002,.006,.036),smoothstep(0.,.54,y));
    vec2 stars=v.xz/(y+.36)*375.;
    float star=hash(floor(stars));
    twilight+=step(.997,star)*(1.-smoothstep(.02,.39,length(fract(stars)-.5)))*smoothstep(.01,.28,y);
    float moon=length(v-normalize(vec3(.76,.39,-.39)));
    twilight+=vec3(.7,.84,1.)*(1.-smoothstep(.027,.029,moon)+.003/(.015+moon*moon));
    ${w.ice?`float north=.36+.11*sin(v.x*6.+v.z*2.)+.15*noise2(v.xz*4.);
    twilight+=vec3(.05,.8,.65)*exp(-abs(y-north)*9.)*(.16+.35*noise2(v.xz*79.));`:''}
    c=mix(c,twilight,night);
    gl_FragColor=vec4(c,1.);`);
}
// Outer foothills, jagged rock faces and snow caps are true parallax geometry.
// A second chain sits beyond the first with a cooler atmospheric tint.
function frontierHorizon(scene,w,drive){
  const rand=oi(w.isle?187:w.ice?135:39),{sin,cos,max,abs}=Math;
  const positions=[];
  for(let layer=0;layer<2;layer++){
    let prev,first;
    const n=768;
    for(let j=0;j<=n;j++){
      const a=zn*j/n,dx=sin(a),dz=cos(a),edge=w.edge/max(abs(dx),abs(dz));
      const shape=.47+.16*sin(a*13+layer*4)+.13*cos(a*23)+.1*sin(a*7-layer)+.05*cos(a*49)+.043*cos(a*91);
      const ocean=w.isle?ff(.5+.63*cos(a*6.7)+.41*sin(a*9)):w.ice?ff((.9-dz)*4):1;
      const peak=(w.ice?1920:w.isle?885:1490)*(shape+layer*.29)*ocean;
      const row=[];
      for(let i=0;i<16;i++){
        const t=i/15,r=edge+layer*1670+(w.isle?550:0)+t*(w.ice?2040:1450)+rand()*128;
        const h=peak*(t**1.25+.07*rand())-(1-t)**3*220;
        const q=j===n?first[i]:[dx*r+rand()*19,h,dz*r+rand()*19];
        if(i&&prev){
          positions.push(...prev[i-1],...prev[i],...q,...prev[i-1],...q,...row[i-1]);
        }
        row.push(q);
      }
      if(!j)first=row;prev=row;
    }
  }
  const g=new bt();g.setAttribute('position',new Ke(positions,3));
  // Distant rock uses world-space projections. A broken snow line follows
  // the ridges, independent of the triangles used to draw the silhouette.
  const mat=new Kt({side:Ut,fog:false});
  mat.customProgramCacheKey=()=>w.region.name;
  mat.onBeforeCompile=s=>{
    s.uniforms.night=drive.light;
    s.uniforms.cliff={value:drive.maps.rock};
    s.vertexShader='varying vec3 peak;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npeak=position;');
    s.fragmentShader='varying vec3 peak;uniform float night;uniform sampler2D cliff;\n'+er+'\n'+s.fragmentShader.replace('#include <color_fragment>',`
      vec3 slope=normalize(cross(dFdx(peak),dFdy(peak)));
      vec3 axis=abs(slope);
      float rough=noise2(peak.xz*.004)+.46*noise2(peak.xz*.023)+.18*noise2(peak.xz*.104);
      vec2 plane=vec2(length(peak.xz)*atan(peak.z,peak.x),peak.y);
      vec3 stone=mix(texture2D(cliff,peak.zy*.004).rgb,texture2D(cliff,peak.xy*.004).rgb,axis.z/(axis.z+axis.x+.001));
      float strata=dot(stone,vec3(.84,1.51,.64))+texture2D(cliff,plane*.021).g;
      float sun=.54+.32*dot(slope,normalize(vec3(-.48,.56,-.76)))+.19*rough;
      float line=peak.y+(rough-.76)*506.+235.*axis.y+230.*strata;
      vec3 rockTint=${w.isle?'vec3(.105,.174,.155)':'vec3(.22,.25,.29)'};
      vec3 cliffFace=rockTint*(.4+strata*1.27);
      float snow=${w.isle?'0.':w.ice?'smoothstep(713.,845.,line)':'smoothstep(967.,1070.,line)'};
      vec3 shade=mix(${w.ice?'vec3(.17,.24,.31)':'vec3(.044,.124,.086)'}*(.36+.77*rough),cliffFace,smoothstep(207.,691.,line));
      shade=mix(shade,vec3(.9,.94,1.)*(.68+strata*.47),snow);
      float haze=smoothstep(610.,7650.,distance(cameraPosition,peak));
      diffuseColor.rgb=mix(shade*sun,vec3(.59,.735,.84),.077+haze*.76);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.06,.07,.159),night);`);
  };
  Xt(scene,g,mat);
  const water=lt(w.isle?0x079eae:w.ice?0x234865:0x177184,.12,.2);
  water.envMapIntensity=1.24;
  water.onBeforeCompile=shader=>{
    shader.uniforms.tide=drive.time;
    shader.vertexShader='varying vec3 sea;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsea=position;');
    shader.fragmentShader='varying vec3 sea;uniform float tide;\n'+er+'\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      float m=noise2(sea.xy*vec2(.054,.87)+noise2(sea.xy*.19)+tide*.46);
      float n=noise2(sea.xy*vec2(.81,.19)-tide*.39);
      diffuseColor.rgb*=.76+.35*m+.16*n;
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      float ripple=.24*(1.-smoothstep(78.,730.,length(vViewPosition)));
      normal=normalize(normal+mat3(viewMatrix)*vec3(m-.5,0.,n-.5)*ripple);
    `);
  };
  const ocean=Xt(scene,new mn(17800,17800),water);
  ocean.rotation.x=-tt/2;
}

// High-detail local models share buffers and switch to simplified silhouettes
// in the distance. Group by species and building style, independent of paint.
function frontierScenery(scene,drive,kit){
  const {at,box,face,beam,shadow,template,mat,contact}=kit,w=drive.world;
  const {ice,isle,cx,cz,sample,offset}=w;
  const {sin,cos,abs,max,min,hypot,floor}=Math;
  const rand=oi(ice?7700:isle?8800:6100);
  const glass=0x356179,slate=0x273849,ivory=0xf3e8cc,copper=0x9e5436,
    accent=ice?0xd93b29:isle?0x08c9c6:0x136454,stone=0x82827d,wood=0x604536;
  const styles=[];
  function style(draw,range=300){
    const model={high:template(()=>draw(2)),mid:template(()=>draw(1)),low:template(()=>draw(0)),items:[],range};
    styles.push(model);return model;
  }
  function place(kind,x,y,z,angle=0,scale=1,rise=scale){
    const m=new Ze().makeRotationY(angle);
    m.scale(Wt(scale,rise,scale));m.setPosition(x,y,z);kind.items.push({x,z,m});
    if(kind.foot){const [a,b,soft,k]=kind.foot;contact.add(x,z,angle,a*scale,b*scale,soft*max(.6,min(scale,2)),k)}
  }
  function finish(){
    const drawForest=expeditionForest(scene,drive,trees);
    const drawGrass=expeditionGrass(scene,drive,open);
    const profile=drive.profile||graphicsTiers[1];
    const sets=styles.filter(k=>k.items.length).map(k=>{
      const make=(geo,shadow)=>{
        const mesh=new on(geo,mat,k.items.length);
        mesh.castShadow=shadow;mesh.receiveShadow=shadow;mesh.frustumCulled=false;
        scene.add(mesh);return mesh;
      };
      return {...k,close:make(k.high,true),mid:make(k.mid,false),far:make(k.low,false)};
    });
    let lastX=Infinity,lastZ=Infinity,lastYaw=Infinity,live;
    const gaze=Wt(0,0,0);
    return (x,z)=>{
      drawForest(x,z);drawGrass(x,z);
      if(drive.live)Wn.getWorldDirection(gaze);
      const yaw=Math.atan2(gaze.x,gaze.z),turn=Math.abs(Math.atan2(sin(yaw-lastYaw),cos(yaw-lastYaw)));
      if((x-lastX)**2+(z-lastZ)**2<11**2&&turn<.09&&live===drive.live)return;
      lastX=x;lastZ=z;lastYaw=yaw;live=drive.live;
      const seen=expeditionView(drive,210,45);
      for(const {items,range,close,mid,far} of sets){
        close.count=mid.count=far.count=0;
        const detail=min(profile.building,range*profile.building/255);
        for(const p of items){
          const d=(x-p.x)**2+(z-p.z)**2;
          if(d>profile.reach**2||!seen(p.x,p.z,d))continue;
          const mesh=d>detail**2?far:d>210**2?mid:close;
          mesh.setMatrixAt(mesh.count++,p.m);
        }
        for(const mesh of [close,mid,far]){
          mesh.visible=!!mesh.count;mesh.instanceMatrix.needsUpdate=true;
        }
      }
    };
  }
  function open(x,z,r=1){
    return abs(x)<w.edge-20&&abs(z)<w.edge-20&&sample(x,z)>1&&
      offset(x,z,0)>7.5+r&&offset(x,z,2)>5.4+r&&
      !(isle&&x>-2150&&x< -870&&abs(z-800)<r+26)&&
      w.garages.every(g=>hypot(g.x-x,g.z-z)>r+13);
  }
  // Canvas signs use one atlas, including shop names, direction boards
  // and race banners. Planes are oriented to the approaching driver.
  const signs=document.createElement('canvas');signs.width=2048;signs.height=2048;
  const ctx=signs.getContext('2d'),labels=new Map(),v=[],uv=[],idx=[];
  function panel(label,x,y,z,h,width,height,bg='#13463f',fg='#fff9cc'){
    const key=label+bg;
    if(!labels.has(key)){
      const slot=labels.size,px=slot%4*512,py=floor(slot/4)*128;
      labels.set(key,slot);
      ctx.fillStyle=bg;ctx.fillRect(px,py,512,128);
      ctx.strokeStyle=ctx.fillStyle=fg;ctx.lineWidth=4;ctx.strokeRect(px+8,py+8,496,112);
      ctx.font='italic 900 76px sans-serif';ctx.textAlign='center';ctx.fillText(label,px+256,py+91,457);
    }
    const i=labels.get(key),k=v.length/3;
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      v.push(x+cos(h)*a*width/2,y+b*height/2,z+sin(h)*a*width/2);
      uv.push(i%4/4+(a<0?.001:.249),1-floor(i/4)/16-(b<0?.061:.001));
    }
    idx.push(k,k+1,k+2,k,k+2,k+3);
  }
  function atlas(){
    const map=new _s(signs);map.colorSpace=en;map.anisotropy=4;
    const g=new bt();g.setAttribute('position',new Ke(v,3));g.setAttribute('uv',new Ke(uv,2));g.setIndex(idx);
    Xt(scene,g,new Kt({map,side:Ut}));
  }

  const townhouses=Array.from({length:9},(_,i)=>style(level=>townBuilding(kit,w,i,level),255));
  for(const t of townhouses)t.foot=[8.1,6.6,1.9,.62];
  const trees=Array.from({length:isle||ice?4:6},()=>({items:[],foot:[.2,.2,1.5,.5]}));
  // Weathered boulders: cracked, flat-topped and half buried.
  const boulder=style(detail=>{
    const rock=skin('rock',ice?0x8792a0:isle?0x5d4f49:0x85847a),sides=detail>1?11:detail?8:6,rings=detail>1?6:detail?4:3;
    for(let k=0;k<(detail?3:1);k++){
      const a=k*2.1,r=k?.62-k*.12:1.5,ox=k?sin(a)*1.45:.1,oz=k?cos(a)*1.35:0,top=k?.75:1.75;
      let prev;
      for(let j=0;j<=rings;j++){
        const u=j/rings,row=[];
        for(let n=0;n<=sides;n++){
          const b=zn*n/sides,m=n%sides;
          const bulge=sin(Math.PI*(.28+.72*u))**.6*(1+.2*sin(m*2.3+k*5+u*2)+.12*sin(m*4.7-j*1.9+k));
          row.push([ox+r*bulge*cos(b),-.6+(top+.6)*u**.85+.12*sin(m*3.1+j)*u,oz+r*bulge*sin(b)*.9]);
        }
        if(prev)for(let n=0;n<sides;n++)face(prev[n],prev[n+1],row[n+1],row[n],rock);
        prev=row;
      }
      if(ice&&detail&&!k)foliageSnow(face,ox,top-.06,oz,r*.78);
    }
  },170);
  const street=streetFurniture(kit,w);
  const lamp=style(street.lamp);
  const furniture=Object.fromEntries(['bench','bin','planter','box','bollard'].map(name=>[name,style(street[name],180)]));
  boulder.foot=[1.25,1.15,.95,.6];lamp.foot=[.16,.16,.5,.6];
  for(const [name,foot] of Object.entries({bench:[.95,.28,.4,.5],bin:[.24,.24,.35,.6],planter:[1.15,.4,.4,.6],box:[.36,.28,.4,.6],bollard:[.07,.07,.25,.55]}))furniture[name].foot=foot;
  function park(x,z,y){
    drive.parked.push({x,z,y,h:0,paint:Math.floor(rand()*12)});
  }
  function tree(x,z,type,k){
    const y=sample(x,z),mix=abs(sin(x*12.99+z*78.23)*43758.5)%1;
    // Broadleaf woods mix birch and oak in groves.
    if(type===3&&!isle&&!ice)type=sin(x/83)+sin(z/67)+mix*2.2>1.3?mix>.42?4:3:mix>.5?5:3;
    place(trees[type],x,y,z,rand()*6.28,k,k*(.82+rand()*.44));
    shadow(x+2*k,z+3*k,5.8*k,.75);
    drive.block(x,z,.36*k);
  }
  const stores=ice?['NORD COFFEE','SKI CLUB','POLAR POST','FJORD INN','GLACIER GEAR','HAVN BAKERY','ARCTIC SPA','SNOWLINE']:
    isle?['OCEAN HOTEL','BLUE FIN','PALM SOCIAL','KAI SURF','PEARL CLUB','MANGO BAR','REEF HOUSE','SUNSET 88']:
    ['KINGS BAKERY','HIGHLAND INN','THE THISTLE','GREEN GROCER','OLD MILL','RIVERSIDE','CYCLE WORKS','LAKE CAFE'];
  const paint=['#154539','#982b24','#172e41','#993f21','#1f5e72','#463363'];
  function house(x,z,angle,id,label=false,scale=1){
    const y=sample(x,z),dx=sin(angle),dz=cos(angle);
    place(townhouses[id],x,y,z,angle,scale);
    for(const s of [-7.35,7.35])contact.add(x+(dz*s+dx*7.5)*scale,z+(7.5*dz-dx*s)*scale,angle,.41,.41,.45,.5);
    if(label)panel(stores[floor(rand()*stores.length)],x+dx*6.96*scale,y+3.92*scale,z+dz*6.96*scale,-angle,9.4*scale,.99*scale,paint[id%6]);
    shadow(x+3,z+4,14*scale,.81);
    for(const side of [-1,1])drive.block(x+dz*side*3.65*scale,z-dx*side*3.65*scale,6.19*scale);
  }
  function reserved(x,z){
    return abs(x-cx)<119&&abs(z-cz-100)<32||abs(x-cx+178)<23&&abs(z-cz-81)<17;
  }
  for(const dz of [-200,-100,0,100,200])for(const d of [-1,1]){
    const z=cz+dz;
    for(let b=-360;b<360;b+=120){
      for(let i=0;i<5;i++){
        const x=cx+b+23+i*18.4;
        if(reserved(x,z+20*d)||!open(x,z+20*d,10.2)||rand()<.118)continue;
        house(x,z+20*d,d===1?tt:0,floor(rand()*6),true,.96+rand()*.14);
      }
      for(const dx of [15,48,82]){
        const x=cx+b+dx,a=z+9.5*d;
        if(reserved(x,a)||!open(x,a,.34))continue;
        if(dx===48)tree(x,a,isle?0:ice?1:3,.72);
        else place(lamp,x,sample(x,a),a,d===1?tt:0);
      }
      const x=cx+b+60,r=z+35*d;
      if(!reserved(x,r)&&open(x,r,3)){
        for(let k=-2;k<3;k++){
          const px=x+3.3*k;if(!open(px,r,2))continue;
          park(px,r);
          shadow(px,r,3,.62);drive.block(px,r,1.69);
        }
      }
    }
  }
  for(let b=-360;b<=360;b+=120)if(b)for(let dz=-150;dz<=150;dz+=100)for(const d of [-1,1]){
    const x=cx+b+21*d,z=cz+dz;
    if(open(x,z,10)&&!reserved(x,z))house(x,z,-d*tt/2,floor(rand()*6),true);
  }
  // Raised stone kerbs and pavement furniture. Own random stream.
  const decor=oi(40961),kerb=ice?0x9aa3a9:0x9d968a;
  const clear=(x,z,r)=>offset(x,z,0)>=r+6.95&&offset(x,z,2)>=r+5.2&&sample(x,z)>1&&!reserved(x,z);
  function edging(x0,z0,x1,z1,nx,nz){
    const n=Math.ceil(hypot(x1-x0,z1-z0)/5.5);
    for(let k=0;k<n;k++){
      const a=[x0+(x1-x0)*k/n,z0+(z1-z0)*k/n],b=[x0+(x1-x0)*(k+1)/n,z0+(z1-z0)*(k+1)/n];
      if(!clear(a[0],a[1],-.16)||!clear(b[0],b[1],-.16))continue;
      at(a[0],a[1]);
      const p=(q,d,h)=>[q[0]+nx*d,sample(q[0]+nx*d,q[1]+nz*d)+h,q[1]+nz*d];
      face(p(a,0,-.1),p(b,0,-.1),p(b,.04,.15),p(a,.04,.15),kerb);
      face(p(a,.04,.15),p(b,.04,.15),p(b,.36,.15),p(a,.36,.15),kerb);
      face(p(a,.36,.15),p(b,.36,.15),p(b,.36,-.1),p(a,.36,-.1),kerb);
    }
  }
  for(const dz of [-200,-100,0,100,200])for(const d of [-1,1])for(let b=-360;b<360;b+=120){
    const z=cz+dz+7.02*d,inner=b===0?0:7.4,outer=b===-120?120:112.6;
    edging(cx+b+inner,z,cx+b+outer,z,0,d);
    for(const [dx,name,r] of [[8.4,'bollard',.12],[10,'bollard',.12],[28,'bench',.85],[31,'bin',.32],[58,'planter',.95],[66,'bench',.85],[92,'box',.36],[110,'bollard',.12],[111.6,'bollard',.12]]){
      const x=cx+b+dx,pz=cz+dz+(name==='bollard'?7.8:9.35)*d;
      if(decor()<(name==='bollard'?0:.22)||!clear(x,pz,r)||!open(x,pz,.2))continue;
      place(furniture[name],x,sample(x,pz),pz,d===1?tt:0);
      drive.block(x,pz,r);
    }
  }
  for(let b=-360;b<=360;b+=120)if(b)for(const dz of [-200,-100,0,100])for(const d of [-1,1]){
    const x=cx+b+7.02*d;
    edging(x,cz+dz+7.4,x,cz+dz+92.6,d,0);
  }
  // Eastbound parking structure. The central spine is clear to the roof.
  const y0=sample(cx,cz),gz=cz+100;
  // Each downtown has its own arrival point and skyline.
  at(cx-152,cz);
  if(ice){
    for(let x=-204;x<290;x+=64){
      for(let j=-10;j<10;j++){
        const y=y0+7.5+.017*j*j;
        beam([cx+x,y,cz+j],[cx+x,y0+7.5+.017*(j+1)**2,cz+j+1],.044,slate,3);
        box(cx+x,y-.22,cz+j,.23,.28,.21,[0xffce59,0xff5948,ivory][(j+12)%3]);
      }
      for(const d of [-1,1])box(cx+x,y0,cz+10*d,.16,9.31,.16,slate);
    }
    for(let j=-344;j<352;j+=6){
      if(abs(j%120)<13||abs(j%120)>107)continue;
      for(const d of [-1,1])snowMound(face,cx+j,y0-.12,cz+d*8.05,1.55+.5*sin(j*2.3+d),.42+.16*sin(j*1.7),.92,j+d);
    }
  }else if(isle){
    for(const d of [-1,1]){
      box(cx-158,y0,cz+9.45*d,1.26,12.3,1.41,ivory);
      box(cx-158.7,y0,cz+9.45*d,.2,12.3,.8,accent);
    }
    for(let j=-2;j<=2;j++)box(cx-158,y0+10+j*.66,cz,1.31,.53,25-abs(j)*4,j%2?0xff8e71:ivory);
    panel('OCEAN  CITY',cx-158.81,y0+10.26,cz,tt/2,14.25,3.47,'#005963');
    for(const x of [-316,-274,-206,-138,-88,-22,31,76,162])for(const d of [-1,1]){
      if(open(cx+x,cz+d*8.47,.35))tree(cx+x,cz+d*8.47,0,1.29);
    }
  }else{
    for(let i=-197;i<180;i+=126){
      for(let j=-9;j<9;j++){
        const y=y0+7.32+.016*j*j;
        const point=(d,h)=>[cx+i,y+h,cz+j+d];
        face(point(0,0),point(.93,0),point(.5,-1.18),point(.5,-1.18),[0xbf4339,accent,ivory][(j+9)%3]);
      }
      for(const d of [-1,1])box(cx+i,y0,cz+9*d,.17,8.72,.17,slate);
    }
  }
  at(cx,gz);shadow(cx,gz,65,.66);
  for(let i=-108;i<94;i++){
    const strip=(x,d,h)=>[cx+x,y0+w.deck(cx+x,gz)+h,gz+d];
    for(const [a,b,col] of [[-7.52,7.52,0x707578],[-6.8,-6.58,0xffb61a],[6.58,6.8,0xffb61a],[-.09,.09,ivory]]){
      const dy=a===-7.52?.035:.065;
      face(strip(i,a,dy),strip(i,b,dy),strip(i+1,b,dy),strip(i+1,a,dy),col);
    }
    for(const d of [-1,1]){
      const col=i%8<4?accent:ivory;
      face(strip(i,d*7.48,.01),strip(i,d*7.48,.77),strip(i+1,d*7.48,.77),strip(i+1,d*7.48,.01),col);
      if(i%3===0)drive.block(cx+i,gz+d*7.58,.31);
    }
  }
  for(const d of [-1,1]){
    for(let level=0;level<3;level++){
      const y=y0+level*5.4;
      box(cx-6,y-.42,gz+14*d,198,.45,13,stone);
      box(cx-6,y,gz+20*d,198,1.21,.4,ivory);
      box(cx-6,y+.57,gz+20.24*d,198,.36,.1,accent);
      for(let i=-98;i<90;i+=12){
        for(const dz of [8.1,19.64]){
          box(cx+i,y,gz+dz*d,.79,5.38,.79,stone);
          box(cx+i,y+1.06,gz+dz*d,.83,.72,.83,accent);
        }
        if(i%4===-2||rand()<.6)park(cx+i+4,gz+d*14,y+.05);
      }
    }
    for(let x=-104;x<93;x+=3)drive.block(cx+x,gz+d*20,.6);
  }
  for(const [dx,level] of [[-106,0],[-39,1],[43,2]]){
    const y=y0+level*5.4;
    box(cx+dx,y+5.03,gz,16,.54,1.26,slate);
    box(cx+dx,y+4.96,gz,13,.12,.73,0xffefb9);
    panel(['P   /   01    ↑','02    /    ROOF   ↑','03   /   LAUNCH'][level],cx+dx-.67,y+5.42,gz,tt/2,11,1.71,'#173144');
  }
  for(const g of w.garages){
    const {x,z}=g,y=sample(x,z);
    at(x,z);shadow(x,z,11,.7);
    box(x,y+4.65,z,15,.67,13,accent);
    box(x,y+5.32,z,15.12,.18,13.12,ivory);
    for(const d of [-1,1]){
      panel('G  /  TIRES',x,y+5.27,z+d*6.65,d===1?0:tt,8,1.66,'#12618a');
      panel('G  /  TIRES',x+d*7.61,y+5.27,z,-d*tt/2,8,1.66,'#12618a');
      for(const b of [-1,1]){
        box(x+d*6,y-4,z+b*5,.48,8.75,.48,slate);
        box(x+d*6,y+.36,z+b*5,.65,1.36,.65,0xffb412);
        contact.add(x+d*6,z+b*5,0,.33,.33,.6,.55);
        drive.block(x+d*6,z+b*5,.39);
      }
    }
  }
  // Big silhouettes above the town roofline.
  for(let i=0;i<(isle?32:ice?14:6);i++){
    const x=cx-348+i*97%702,z=cz-(i%2?298:386);
    if(!open(x,z,18))continue;
    const y=sample(x,z),H=35+rand()*(isle?126:45);
    at(x,z,true);
    box(x,y-17,z,29,H+17,24,skin('tower',0x6f8794));
    for(let k=1;k<H;k+=4.4)box(x,y+k,z,29.6,.83,24.6,ice?stone:ivory);
    for(const d of [-1,1])for(const a of [-1,1])box(x+14*d,y,z+11.8*a,1.36,H+2,1.47,ivory);
    box(x,y+H,z,20,6,17,slate);
    beam([x,y+H+6,z],[x,y+H+19,z],.27,ivory);
    drive.block(x,z,14);
  }
  if(!isle){
    const x=cx+58,z=cz-50;
    at(x,z,true);
    box(x,y0,z,14,34,14,skin('brick',ice?0x8d4236:0xb08a62));
    for(let j=0;j<4;j++){
      const a=j*tt/2;
      const p=(u,h,d)=>[x+sin(a)*d+cos(a)*u,y0+h,z+cos(a)*d-sin(a)*u];
      beam(p(0,28,7.1),p(0,28,7.34),4.43,slate,24);
      for(let i=0;i<12;i++)beam(p(sin(i*tt/6)*3.2,28+cos(i*tt/6)*3.2,7.42),p(sin(i*tt/6)*3.91,28+cos(i*tt/6)*3.91,7.42),.14,ivory);
      beam(p(0,28,7.45),p(2.66,29.4,7.45),.18,slate);
      beam(p(0,28,7.45),p(-1.2,29.6,7.45),.23,slate);
    }
    box(x,y0+34,z,16,1.2,16,ivory);
    beam([x,y0+35,z],[x,y0+55,z],11.4,ice?skin('snow',0xe4efff):0x2a5d5e,8,.05);
    drive.block(x,z,8);
  }
  // Dense clusters alternate with open vistas. Secondary scatter follows
  // the shoulders so trail verges retain detail even above the treeline.
  function plant(x,z,roadside){
    if(w.town(x,z)>.05||!open(x,z,1.2))return;
    if(w.stops.some((p,i)=>i!==3&&!ice&&hypot(p.x-x,p.z-z)<164||ice&&i!==5&&hypot(p.x-x,p.z-z)<190))return;
    const y=sample(x,z);
    if(ice&&w.dune(x,z)>.2)return;
    const patch=.44+.23*sin(x/141+cos(z/260))+.18*sin(z/96+x/185)+.16*cos(z/42-x/95);
    const rocky=y>(isle?289:ice?525:301);
    if(rocky||rand()<.091){
      const r=roadside?.45+rand()*.64:.91+rand()*4.1;
      if(!open(x,z,2*r))return;
      place(boulder,x,y,z,rand()*6,r);shadow(x,z,2.6*r,.63);
      drive.block(x,z,r);return;
    }
    if(!roadside&&patch<.35)return;
    const type=isle?(w.dune(x,z)>.1||roadside?floor(rand()*2):2+floor(rand()*2)):ice?floor(rand()*3):patch>.61?floor(rand()*2):2+floor(rand()*2);
    tree(x,z,type,(roadside?.59:.65)+rand()*.85);
  }
  for(let i=0;i<21400;i++){
    const x=(rand()-.5)*w.span,z=(rand()-.5)*w.span;
    plant(x,z,false);
    if(rand()<.47)for(let k=1;k<4;k++)plant(x+rand()*46,z+rand()*46,false);
  }
  const post=style(detail=>{
    box(0,-.44,0,.19,1.56,.18,ice?0xf78929:ivory);
    if(detail){
      box(0,.69,0,.21,.26,.21,slate);
      box(0,.74,0,.23,.11,.23,0xffad34);
    }
  },107);
  for(const [i,path] of w.paths.slice(0,w.region.routes.length).entries()){
    const asphalt=w.paved(i);
    for(let j=1;j<path.length-1;j++){
      const p=path[j];
      if(w.town(p.x,p.z)>.31)continue;
      const bridge=asphalt&&w.coast(p.x,p.z)<12&&sample(p.x,p.z)<9;
      for(const d of [-1,1]){
        const r=d*(asphalt?8.33:6.24),x=p.x+r*cos(p.h),z=p.z+r*sin(p.h);
        const y=sample(x,z);
        if(!bridge&&rand()<.52)plant(x+cos(p.h)*d*(4+rand()*18),z+sin(p.h)*d*(4+rand()*18),true);
        if(!open(x,z,.1))continue;
        if(j%(asphalt?5:9)===0)place(post,x,y,z);
        if(bridge||asphalt&&abs(sin(path[j+1].h-path[j-1].h))>.102){
          const q=path[j+1],a=q.x+r*cos(q.h),b=q.z+r*sin(q.h);
          if(!open(a,b,.1))continue;
          at(x,z);
          const h=sample(a,b);
          box(x,y-.6,z,.19,1.72,.18,slate);
          beam([x,y+.86,z],[a,h+.86,b],.18,bridge?ivory:stone,4);
          if(bridge){
            beam([x,y+.39,z],[a,h+.39,b],.1,slate,4);
            if(j%9===0)place(lamp,x,y,z,-p.h-d*tt/2);
          }
        }
      }
    }
  }
  for(const [id,p] of w.stops.entries()){
    if(id===7&&!isle)continue;
    const path=w.paths[p.road],a=path.find(q=>q.s>p.s+50)||p;
    const x=a.x+11.2*cos(a.h),z=a.z+11.2*sin(a.h),y=sample(x,z);
    if(open(x,z,.5)){
      at(x,z);
      panel(p.name.toUpperCase(),x,y+3.8,z,a.h,7.9,1.92,ice?'#1a4060':'#0d5945');
      for(const d of [-1,1])box(x+d*2.5*cos(a.h),y-2,z+d*2.5*sin(a.h),.14,5,.14,stone);
    }
  }
  frontierSights(w,drive,{...kit,open,house,panel,tree,rand});
  atlas();return finish();
}

function frontierSights(w,drive,kit){
  const {face,at,beam,box,panel,shadow,house,open,tree,rand}=kit;
  const {sample,ice,isle,stops}=w,{sin,cos,abs,hypot}=Math;
  const ivory=0xfff4d6,slate=0x283744,red=0xcb382d,gold=0xffaa23,wood=0x80452b;
  const point=(p,r,d=0)=>[p.x+cos(p.h)*r+sin(p.h)*d,p.z+sin(p.h)*r-cos(p.h)*d];
  function ahead(id,d){
    const stop=stops[id];
    return w.paths[stop.road].find(p=>p.s>=stop.s+d)||stop;
  }
  // Covered galleries follow the bank and longitudinal grade of the road.
  function gallery(id,start,count,label){
    let last;
    for(let i=0;i<=count;i++){
      const p=ahead(id,start+12*i),y=sample(p.x,p.z),row=[];
      at(p.x,p.z);shadow(p.x,p.z,13,.94);
      for(const d of [-1,1]){
        const [x,z]=point(p,d*9.6),h=y+9.8;
        const a=[x,h,z],b=[x,sample(x,z)-3,z];
        row.push(a);
        beam(b,a,1.19,slate,6);
        if(open(x,z,1.24))drive.block(x,z,1.19);
        for(let k=0;k<4;k++)beam([x,y+k,z],[x,y+k+.52,z],1.24,gold,6);
        if(last)beam(last[d<0?0:1],a,.76,slate,5);
      }
      if(last)face(last[0],last[1],row[1],row[0],ice?0xb8d0dc:slate);
      beam(row[0],row[1],.62,slate,4);
      beam([row[0][0],y+8.94,row[0][2]],[row[1][0],y+8.94,row[1][2]],.11,ivory,4);
      if(i===0){
        const [x,z]=point(p,0,-.91);
        panel(label,x,y+9.8,z,p.h,15.9,3.4,ice?'#1a4265':'#195845');
      }
      last=row;
    }
  }
  function village(id,n){
    for(let i=0;i<n;i++){
      const p=ahead(id,21+24*i);
      for(const d of [-1,1]){
        const [x,z]=point(p,d*(27+rand()*11));
        if(!open(x,z,11)||abs(sample(x,z)-sample(p.x,p.z))>5.5)continue;
        house(x,z,-p.h-d*tt/2,6+i%3,false,1.09);
      }
    }
  }
  function circuit(id,label){
    gallery(id,66,1,label);
    for(let i=0;i<32;i++){
      const p=ahead(id,12+i*6);
      for(const d of [-1,1]){
        const [x,z]=point(p,d*7.7),y=sample(x,z);
        at(x,z);
        const u=(r,h,l)=>[x+cos(p.h)*d*r+sin(p.h)*l,y+h,z+sin(p.h)*d*r-cos(p.h)*l];
        if(open(x,z,.1))face(u(0,-.5,-4),u(0,1,-4),u(0,1,4),u(0,-.5,4),i%2?ivory:red);
        if(d===1&&i>3&&i<23){
          for(let j=0;j<9;j++){
            const r=6+j*1.6;
            face(u(r,j+1,-4),u(r,j+1,4),u(r+1.7,j+1,4),u(r+1.7,j+1,-4),j%3?red:ivory);
            face(u(r,j+1,-4),u(r,j+1,4),u(r,j-2,4),u(r,j-2,-4),slate);
          }
          beam(u(21,-4,0),u(21,15,0),.33,slate);
          face(u(21,15,-4),u(21,15,4),u(4,18,4),u(4,18,-4),ivory);
        }
        if(d<0&&i%5===0&&open(x,z,.1)){
          beam(u(2,-1,0),u(2,8,0),.12,slate);
          face(u(2,8,0),u(2,6,0),u(2,6.4,4),u(2,8.1,4),i%2?red:gold);
        }
      }
    }
  }
  function tower(x,z,H){
    const y=sample(x,z);at(x,z,true);
    for(let j=0;j<6;j++)beam([x,y+H*j/6,z],[x,y+H*(j+1)/6,z],5-j*.38,j%2?red:ivory,16,.92);
    beam([x,y+H,z],[x,y+H+1,z],5.4,slate,16);
    beam([x,y+H+1,z],[x,y+H+6,z],3,0xffd459,16);
    beam([x,y+H+6,z],[x,y+H+9,z],4.25,slate,16,.04);
    drive.block(x,z,5);
  }
  function boats(x,z,count){
    for(let j=0;j<count;j++){
      const a=x+j*23,b=z+sin(j)*11;
      if(sample(a,b)>-1)continue;
      at(a,b,true);
      box(a,.12,b,5,1.71,14,ivory);
      box(a,1.83,b,4,.96,8,slate);
      box(a,2.79,b,4.3,.27,8.44,ivory);
      beam([a,2,b],[a,22,b],.16,slate);
      face([a,4,b],[a,21,b],[a+7,5,b+4],[a+5,4,b+3],j%3?ivory:red);
      box(a+.1,.47,b-3,5.25,.32,6.8,red);
    }
  }
  if(!isle&&!ice){
    gallery(2,74,11,'HIGHLAND PASS');
    circuit(5,'CROWN  /  MOTOR CLUB');
    village(4,9);boats(-80,174,8);
    // Timber yard and drystone vineyard lanes.
    for(let j=0;j<6;j++){
      const p=ahead(3,30+j*25),[x,z]=point(p,14);
      if(!open(x,z,4))continue;
      at(x,z);
      for(let level=0;level<4;level++)for(let k=0;k<5-level;k++){
        const [a,b]=point(p,14+k+level*.5),y=sample(a,b)+level*.92+.46;
        beam([a-5*sin(p.h),y,b+5*cos(p.h)],[a+5*sin(p.h),y,b-5*cos(p.h)],.54,wood,9);
      }
    }
    for(let i=0;i<8;i++){
      const p=ahead(1,22+i*39),[x,z]=point(p,i%2?-44:41);
      if(!open(x,z,13))continue;
      const y=sample(x,z);at(x,z);
      if(i%3===0){
        // Plank barn: gambrel roof, braced doors, hayloft and side windows.
        const red=skin('planks',0x8b3527),tin=skin('tiles',0x5d656a),white=0xd9d3c2;
        box(x,y-4,z,17,11,23,red);
        for(const d of [-1,1]){
          face([x+d*9.4,y+6.7,z-12.3],[x+d*9.4,y+6.7,z+12.3],[x+d*6,y+11.1,z+12.3],[x+d*6,y+11.1,z-12.3],tin);
          face([x+d*6,y+11.1,z-12.3],[x+d*6,y+11.1,z+12.3],[x,y+13.6,z+12.3],[x,y+13.6,z-12.3],tin);
          const e=z+d*11.5,f=e+d*.06;
          face([x-8.5,y+7,e],[x+8.5,y+7,e],[x+5.9,y+10.9,e],[x-5.9,y+10.9,e],red);
          face([x-5.9,y+10.9,e],[x+5.9,y+10.9,e],[x,y+13.3,e],[x,y+13.3,e],red);
          for(const s of [-1,1]){
            beam([x+s*9.4,y+6.7,z+d*12.3],[x+s*6,y+11.1,z+d*12.3],.16,white,4);
            beam([x+s*6,y+11.1,z+d*12.3],[x,y+13.6,z+d*12.3],.16,white,4);
            box(x+s*8.35,y-1,z+d*11.4,.42,8,.4,white);
            face([x+s*.08,y,f],[x+s*3.1,y,f],[x+s*3.1,y+5,f],[x+s*.08,y+5,f],skin('planks',0x6d2a20));
            for(const h of [.15,2.5,4.8])box(x+s*1.6,y+h,f,3,.2,.14,white);
            for(const u of [.14,3.04])box(x+s*u,y,f,.2,5,.14,white);
            beam([x+s*.2,y+.3,f+d*.05],[x+s*3,y+2.5,f+d*.05],.07,white,4);
            beam([x+s*3,y+2.7,f+d*.05],[x+s*.2,y+4.8,f+d*.05],.07,white,4);
          }
          face([x-1.1,y+7.7,f],[x+1.1,y+7.7,f],[x+1.1,y+9.8,f],[x-1.1,y+9.8,f],skin('planks',0x6d2a20));
          for(const h of [7.6,9.75])box(x,y+h,f,2.5,.16,.14,white);
          beam([x,y+11.9,e],[x,y+11.9,e+d*1.9],.1,wood,5);
          for(const k of [-7,-2.4,2.4,7]){
            face([x+d*8.54,y+2.3,z+k-.8],[x+d*8.54,y+2.3,z+k+.8],[x+d*8.54,y+3.9,z+k+.8],[x+d*8.54,y+3.9,z+k-.8],skin('glass',0x8fa3ad));
            box(x+d*8.56,y+2.12,z+k,.2,.16,2,white);box(x+d*8.56,y+3.9,z+k,.2,.18,2,white);
          }
        }
        box(x,y-4,z,17.4,4.5,23.4,skin('rock',0x8b867b));
        box(x,y+12.6,z,1.9,2.2,1.9,white);beam([x,y+14.8,z],[x,y+16.2,z],1.6,0x4d565a,4,.06);
        kit.contact.add(x,z,0,8.7,11.7,2,.6);
        drive.block(x,z,9);
      }else for(let r=-4;r<=4;r++){
        const a=x+r*3.3;
        for(let k=-12;k<=12;k+=4){
          const h=sample(a,z+k);
          // Staked vines, uneven along the wire.
          beam([a,h-.3,z+k],[a,h+1.85,z+k],.06,wood,5);
          for(const q of [-1.2,1])foliageBall(face,a+.1*sin(k*3+q),h+1.02+.12*sin(k*5+r+q),z+k+q,.52+.09*sin(k+r),.66,1.2,[0x5f7d31,0x6d8a38,0x567230][abs(r*3+k/4)%3],6,4);
        }
      }
    }
    for(let i=0;i<12;i++){
      const p=ahead(6,36+i*118),[x,z]=point(p,(i%2?-1:1)*(77+rand()*87));
      if(!open(x,z,6))continue;
      const y=sample(x,z),h=y+67;at(x,z,true);
      beam([x,y-3,z],[x,h,z],3,ivory,12,.43);drive.block(x,z,2.91);
      box(x,h-1.7,z,4.3,3.4,7.4,ivory);
      for(let j=0;j<3;j++){
        const a=j*zn/3+i*.34;
        const blade=(r,c)=>[x+cos(a)*r-sin(a)*c,h+sin(a)*r+cos(a)*c,z+4.1];
        face(blade(0,-.8),blade(11,-2),blade(36,.8),blade(10,1.1),ivory);
        face(blade(32,.16),blade(35,.63),blade(35,.83),blade(32,.94),red);
      }
    }
  }else if(ice){
    gallery(1,90,14,'GLACIER PEAK   '+Math.round(stops[1].y)+' M');
    circuit(2,'FROZEN LAKE   /   ICE CUP');
    village(3,10);village(5,5);
    // Cable cars above the resort. Suspended lines run between paired towers.
    let last;
    for(let i=0;i<11;i++){
      const x=915+51*i,z=-897-62*i,y=sample(x,z)+40;
      at(x,z,true);
      if(open(x,z,2)){
        beam([x,y-44,z],[x,y,z],1.49,slate,6,.56);
        box(x,y-1,z,13,1,1.27,slate);
        drive.block(x,z,1.4);
      }
      if(last)for(const d of [-1,1]){
        const a=[x+d*5,y,z],b=[last[0]+d*5,last[1],last[2]];
        const mid=a.map((v,i)=>(v+b[i])*.5-(i===1?5:0));
        beam(a,mid,.13,slate);beam(b,mid,.13,slate);
        const [u,h,v]=mid;
        box(u,h-5,v,.34,5,.34,slate);
        box(u,h-7,v,4.3,2,4.1,red);
        box(u,h-5,v,4.1,1.9,4,0x356179);
        box(u,h-3.1,v,4.5,.4,4.45,ivory);
      }
      last=[x,y,z];
    }
    for(let j=0;j<5;j++){
      const p=ahead(4,42+j*71),[x,z]=point(p,45),y=sample(x,z);
      at(x,z,true);
      if(!open(x,z,11))continue;
      for(const d of [-1,1]){
        box(x+8*d,y-3,z,2,38,2,gold);
        for(let i=0;i<3;i++)box(x+8*d,y+10*i,z+5,6,6,18,[red,0x275c78,0x348575][(j+i)%3]);
        drive.block(x+8*d,z,3);
      }
      box(x,y+34,z+16,21,3,55,gold);
      box(x,y+37,z,7,4,11,slate);
      beam([x,y+34,z+31],[x,y+17,z+31],.13,slate);
    }
    tower(-1960,1510,32);
    for(let d=0;d<3;d++){
      const p=ahead(6,48+d*82),[x,z]=point(p,0),y=sample(x,z);
      at(x,z,true);
      for(const sign of [-1,1]){
        const [a,b]=point(p,sign*10);
        box(a,y-11,b,2,41,2,slate);
        for(let i=1;i<=3;i++){
          const q=ahead(6,48+d*82+i*12),[u,v]=point(q,sign*8);
          beam([a,y+29,b],[u,sample(u,v)+1,v],.16,ivory);
        }
      }
      const [a,b]=point(p,-10),[c,e]=point(p,10);
      beam([a,y+27,b],[c,y+27,e],1.37,red,5);
    }
  }else{
    village(1,9);village(2,10);
    boats(1820,1060,13);boats(1910,1160,10);boats(1890,940,14);
    village(5,9);
    for(let i=0;i<21;i++){
      const p=ahead(5,20+i*14),[u,v]=point(p,13);
      if(open(u,v,1.2))tree(u,v,0,1.13);
    }
    for(let i=0;i<3;i++){
      const a=1860+i*64,b=982;
      at(a,b,true);
      for(let j=0;j<12;j++){
        if(sample(a,b+j*9)>1)continue;
        box(a,.93,b+j*9,4.3,.48,9.1,wood);
        for(const d of [-1,1])box(a+2*d,-3,b+j*9,.39,5.2,.39,ivory);
      }
    }
    const [x,z]=point(ahead(7,98),-43);if(open(x,z,6))tower(x,z,47);
    for(let i=0;i<22;i++){
      const p=ahead(7,i*14),[u,v]=point(p,(i%2?1:-1)*(14+i%5*5));
      if(open(u,v,1))tree(u,v,i%2,1+i%3*.24);
    }
    for(let i=0;i<26;i++){
      const p=ahead(1,i*14),[x,z]=point(p,14);
      if(open(x,z,1))tree(x,z,i%2,.8+rand()*.4);
    }
    for(let i=0;i<5;i++){
      const [x,z]=point(ahead(3,42+i*53),i%2?25:-31),y=sample(x,z);
      if(!open(x,z,11))continue;
      at(x,z);
      for(let k=0;k<7;k++)box(x,y-3+k*2,z,22-k*2,4,22-k*2,k%2?0x656148:0x888464);
      for(const d of [-1,1])box(x+d*3,y+13,z,2,6,2,0x999274);
      box(x,y+19,z,11,1.83,6,0x767254);drive.block(x,z,10);
    }
    gallery(4,80,9,'CALDERA   /   RIDGE');
    for(let i=0;i<9;i++){
      const p=ahead(6,64+i*121),x=p.x,z=p.z-51,y=sample(x,z);
      if(!open(x,z,17)||!open(x-18,z,16)||!open(x+18,z,16))continue;
      at(x,z,true);
      box(x,y-9,z,58,21,38,0x9bb0b7);
      box(x,y+12,z,60,1,40,ivory);
      box(x,y-2,z+19.16,48,12,.56,slate);
      for(let k=-3;k<=3;k++)box(x+k*7,y+6,z+19.5,6.7,2,.28,0x356179);
      panel('AIR   /   0'+(i+1),x,y+11,z+19.84,0,14,2.8,'#164879');
      for(const d of [-1,0,1])drive.block(x+18*d,z,16);
      if(i===1){
        box(x,y+12,z,8,39,8,ivory);
        box(x,y+51,z,17,7,17,0x356179);
        box(x,y+58,z,18,.87,18,red);
        beam([x,y+58,z],[x,y+78,z],.38,slate);
      }
    }
    for(let i=0;i<50;i++)for(const d of [-1,1]){
      const x=-2040+i*22,z=800+15.94*d,y=sample(x,z);
      at(x,z);box(x,y-.2,z,.24,.56,.3,0x58bcfc);
    }
    // Paired pylons and radiating stays frame the long sea crossing.
    for(let i=0;i<3;i++){
      const path=w.paths[5],p=path.find(p=>p.s>450+i*227);
      const y=sample(p.x,p.z);
      at(p.x,p.z,true);
      for(const d of [-1,1]){
        const [a,b]=point(p,11*d);
        box(a,y-12,b,4,91,4,ivory);
        for(let k=-4;k<=4;k++)if(k){
          const q=path.find(q=>q.s>p.s+k*23),[u,v]=point(q,d*8.53);
          beam([a,y+54+5*abs(k),b],[u,sample(u,v)+1,v],.28,ivory,5);
        }
        if(open(a,b,2))drive.block(a,b,2);
      }
      const [a,b]=point(p,11),[u,v]=point(p,-11);
      beam([a,y+68,b],[u,y+68,v],2.34,ivory,4);
    }
  }
}

// Terrain materials use signed lane coordinates, so the markings and gravel
// sit directly on the ground, without any separate floating road meshes.
function canyonGround(scene,w,shade,drive){
  const {size,stride,step,height,edge,lanes}=w;
  const ground=lt(0xffffff,0,.92);
  ground.customProgramCacheKey=()=>w.region?.name||'red';
  ground.onBeforeCompile=shader=>{
    if(w.region){
      shader.uniforms.driver=drive.driver;
      shader.uniforms.night=drive.light;
      shader.fragmentShader='uniform vec4 driver;uniform float night;\n'+shader.fragmentShader;
    }
    shader.vertexShader='attribute vec4 routes;attribute vec4 climate;varying vec4 lane;varying vec4 biome;varying vec3 land;\n'+
      shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlane=routes;biome=climate;land=position;');
    shader.fragmentShader='varying vec4 lane;varying vec4 biome;varying vec3 land;\n'+er+'\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      vec2 p=land.xz;
      float grain=hash(floor(p*36.))-.5;
      float grit=noise2(p*3.8)-.5;
      float patchiness=noise2(p*.041)+.36*noise2(p*.4);
      float dunes=smoothstep(.24,.58,biome.x+.15*grit);
      float rock=smoothstep(.23,.58,biome.y+.12*grit);
      vec3 dirt=mix(vec3(.31,.101,.044),vec3(.64,.332,.139),patchiness*.91);
      dirt=mix(dirt,vec3(.72,.445,.202)*(1.+.055*sin(p.y*10.+6.*noise2(p*.33))),dunes);
      dirt=mix(dirt,mix(vec3(.29,.077,.042),vec3(.57,.198,.099),.5+.5*sin(land.y*1.45+patchiness*2.)),rock*.81);
      // The signed distance keeps the centre lines sharp. It tears where two
      // bends meet, so the road edge follows the plain distance instead.
      float road=max(mix(abs(lane.x),lane.y,smoothstep(3.6,5.2,lane.y)),lane.y-3.);
      float trail=max(mix(abs(lane.z),lane.w,smoothstep(2.6,4.,lane.w)),lane.w-3.);
      float gravel=1.-smoothstep(4.,5.7,trail+.78*grit);
      float wear=1.-smoothstep(.25,.85,abs(abs(trail-2.15)-.85));
      vec3 track=mix(vec3(.58,.324,.158),vec3(.34,.139,.058),wear*.63);
      dirt=mix(dirt,track,gravel);
      dirt*=.91+.21*grit+.14*grain;
      dirt=mix(dirt,vec3(.28,.18,.114)*(.94+.23*grit+.11*grain),1.-smoothstep(7.,9.5,road+grit));
      float aa=clamp(fwidth(road)*.56,.012,.65);
      vec3 tar=vec3(.076,.079,.086)*(.89+.14*patchiness+.11*grit+.19*grain);
      tar*=1.-.116*(1.-smoothstep(.08,.62,abs(abs(road-3.27)-.87)));
      float yellow=1.-smoothstep(.076-aa,.076+aa,abs(road-.165));
      float white=1.-smoothstep(.085-aa,.085+aa,abs(road-6.21));
      float fade=(.88+.17*grit)*(1.-smoothstep(70.,210.,distance(cameraPosition,land)));
      tar=mix(tar,vec3(.94,.54,.066),yellow*fade);
      tar=mix(tar,vec3(.85,.80,.665),white*fade*smoothstep(4.1,5.1,trail));
      diffuseColor.rgb=mix(tar,dirt,smoothstep(6.68,6.91,road+.13*grit));
      ${w.region?frontierPaint(w):dustPaint()}
      // SURFACE_SCANS
      diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.48,.60),biome.z);
    `);
    terrainShader(shader,drive);
  };
  const tile=w.region?100:40,indices=[];
  for(let j=0;j<tile;j++)for(let i=0;i<tile;i++){
    const a=j*(tile+1)+i,b=a+tile+1;
    indices.push(a,b,a+1,a+1,b,b+1);
  }
  // Preserve every perimeter vertex at distance, so adjacent tiles can
  // switch independently without opening cracks at the seam.
  const coarse=[],tiles=[];
  for(let j=0;j<tile;j+=4)for(let i=0;i<tile;i+=4){
    const a=j*(tile+1)+i,b=a+4*(tile+1),mid=a+2*(tile+1)+2;
    const ring=[a];
    if(!i)for(let k=1;k<4;k++)ring.push(a+k*(tile+1));
    ring.push(b);
    if(j+4===tile)for(let k=1;k<4;k++)ring.push(b+k);
    ring.push(b+4);
    if(i+4===tile)for(let k=1;k<4;k++)ring.push(b+4-k*(tile+1));
    ring.push(a+4);
    if(!j)for(let k=1;k<4;k++)ring.push(a+4-k);
    for(let k=0;k<ring.length;k++)coarse.push(mid,ring[k],ring[(k+1)%ring.length]);
  }
  const high=new bt().setIndex(indices).index,low=new bt().setIndex(coarse).index;
  for(let z=0;z<size;z+=tile)for(let x=0;x<size;x+=tile){
    const g=new bt(),v=[],n=[],l=[],t=[];
    for(let j=z;j<=z+tile;j++)for(let i=x;i<=x+tile;i++){
      const k=j*stride+i,a=i*step-edge,b=j*step-edge;
      v.push(a,height[k],b);
      const dx=(height[k-1]??height[k])-(height[k+1]??height[k]);
      const dz=(height[k-stride]??height[k])-(height[k+stride]??height[k]);
      const norm=1/Math.hypot(dx,2*step,dz);
      n.push(dx*norm,2*step*norm,dz*norm);
      l.push(lanes[4*k],lanes[4*k+1],lanes[4*k+2],lanes[4*k+3]);
      t.push(w.dune(a,b),w.region?ff((height[k]-(w.isle?200:w.ice?490:285))/105):w.stone(a,b),shade[k],w.junction?.[k]||0);
    }
    g.setIndex(high);
    for(const [name,data,width] of [['position',v,3],['normal',n,3],['routes',l,4],['climate',t,4]])
      g.setAttribute(name,new Ke(data,width));
    const mesh=Xt(scene,g,ground);
    mesh.receiveShadow=true;
    mesh.renderOrder=-1;
    if(w.region)tiles.push({g,x:(x+tile/2)*step-edge,z:(z+tile/2)*step-edge});
  }
  return (x,z)=>{
    for(const tile of tiles){
      const index=(tile.x-x)**2+(tile.z-z)**2<(drive.profile?.ground||1200)**2?high:low;
      if(tile.g.index!==index)tile.g.setIndex(index);
    }
  };
}

// Small static details are merged into regional buffers instead of individual
// draw calls. Local coordinates make the same batches usable for a distant mesa
// or a roadside marker.
function canyonScenery(scene,drive){
  drive.parked=[];
  const w=drive.world,rand=oi(975831),{sample,offset}=w;
  const colors=new Map(),chunks=new Map();
  const color=hex=>{
    if(!colors.has(hex))colors.set(hex,new we(hex));
    return colors.get(hex);
  };
  const mat=lt(0xffffff,0,.86,{vertexColors:true,side:Ut});
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 desertPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndesertPos=position;');
    shader.fragmentShader='varying vec3 desertPos;\n'+er+'\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 p=desertPos;
      float dust=noise2(p.xz*.18+p.y*.16);
      float layers=p.y*1.82+.42*sin(p.x*.14)+.62*cos(p.z*.11)+dust*.6;
      float sandstone=smoothstep(.07,.25,diffuseColor.r-diffuseColor.g);
      diffuseColor.rgb*=.91+.15*dust+.08*(hash(floor((p.xy+p.z*.45)*7.))-.5)
          +sandstone*(.075*sin(layers)+.044*sin(layers*4.)+.15*smoothstep(.75,.92,sin(layers*.23)));
    `);
  };
  let batch;
  function at(x,z,far=false){
    const key=far?'geology':Math.floor(x/375)+Math.floor(z/375)*32;
    if(!chunks.has(key))chunks.set(key,{...structureBatch(),x:(Math.floor(x/375)+.5)*375,z:(Math.floor(z/375)+.5)*375,far});
    batch=chunks.get(key);
  }
  function face(a,b,c,d,col,shade=1){
    pushFace(batch,[a,b,c,d],color(col%0x1000000),Math.floor(col/0x1000000),shade);
  }
  function beam(a,b,r,col,sides=5,taper=1){
    const axis=Wt(...b).sub(Wt(...a)).normalize();
    const u=Wt(0,Math.abs(axis.y)>.9?0:1,Math.abs(axis.y)>.9?1:0).cross(axis).normalize().multiplyScalar(r);
    const v=axis.clone().cross(u);
    let low,high;
    for(let k=0;k<=sides;k++){
      const theta=k*zn/sides,s=Math.sin(theta),c=Math.cos(theta);
      const dir=[u.x*c+v.x*s,u.y*c+v.y*s,u.z*c+v.z*s];
      const l=a.map((x,i)=>x+dir[i]),h=b.map((x,i)=>x+dir[i]*taper);
      if(k)face(low,l,h,high,col);
      low=l;high=h;
    }
  }
  function box(x,y,z,sx,sy,sz,col){
    const a=x-sx/2,b=x+sx/2,c=z-sz/2,d=z+sz/2,f=y+sy;
    face([a,y,c],[a,f,c],[b,f,c],[b,y,c],col);
    face([a,y,d],[b,y,d],[b,f,d],[a,f,d],col);
    face([a,y,c],[a,y,d],[a,f,d],[a,f,c],col);
    face([b,y,c],[b,f,c],[b,f,d],[b,y,d],col);
    face([a,f,c],[a,f,d],[b,f,d],[b,f,c],col);
    face([a,y,c],[b,y,c],[b,y,d],[a,y,d],col);
  }
  // Bake soft distant cliff shadows into the terrain vertices. This also
  // works in Performance mode where the dynamic shadow map is disabled.
  const shade=new Float32Array(w.height.length);
  function shadow(x,z,r,opacity){
    const cx=(x+w.edge)/w.step,cz=(z+w.edge)/w.step,radius=r/w.step;
    for(let j=Math.max(0,Math.floor(cz-radius));j<=Math.min(w.size,cz+radius);j++){
      for(let i=Math.max(0,Math.floor(cx-radius));i<=Math.min(w.size,cx+radius);i++){
        const k=j*w.stride+i,d=((cx-i)**2+(cz-j)**2)/(radius*radius);
        shade[k]=Math.max(shade[k],opacity*pe((1-d)*3));
      }
    }
  }
  let frontierCull,palmCull;
  const contact=contactShade(scene,drive);
  if(w.region){
    mat.customProgramCacheKey=()=> 'frontierStructures';
    mat.onBeforeCompile=shader=>{
      shader.uniforms.night=drive.light;
      shader.fragmentShader='uniform float night;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float pane=1.-step(.012,distance(diffuseColor.rgb,vec3(.0356,.1195,.1912)));
        totalEmissiveRadiance+=night*(pane*vec3(1.,.61,.235)+smoothstep(.79,.97,diffuseColor.r)*vec3(.05,.04,.022));
      `);
    };
    function template(fn){
      const saved=batch;
      batch=structureBatch();fn();
      const g=structureGeometry(batch,true);batch=saved;
      return g;
    }
    frontierCull=frontierScenery(scene,drive,{at,box,face,beam,shadow,template,mat,contact});
  }else{
  const geology=oi(8271);
  function mesa(x,z,r,h,background=false){
    at(x,z,true);
    const y=background?54:sample(x,z),sides=11;
    const shape=geology(),width=.41+shape*1.16;
    if(!background){
      const slices=Math.ceil(h/r*9);
      for(let n=0;n<=slices;n++){
        const u=n/slices;
        shadow(x+h*u*.88,z+h*u*1.55,r*(1.18-(1.13-width*.49)*Math.sqrt(u)),.86);
      }
    }
    const radii=Array.from({length:sides},()=>.78+.37*rand());
    const phase=rand()*3,tilt=rand()*.22-.11;
    const rows=[],tints=[],shades=[];
    for(const [dy,scale,shade] of [[-1,1.22,0x743824],[.04,1.07,0xa64124],[.19,.82,0xb3502c],[.25,.77,0x90351f],[.28,.74,0xc76036],[.52,.67,0xa84b2d],[.55,.61,0xe07843],[.57,.56,0x9e432a],[.84,.52,0xbc5631],[.88,.48,0x833a29],[.91,.54,0xe1844d],[1,.46,0xba5e3d],[1.025,.02,0xf09960]]){
      const ring=radii.map((value,i)=>{
        const a=phase+i*zn/sides;
        const ledge=dy<=0?1:1+(width-1)*Math.sqrt(dy);
        const k=r*value*scale*ledge*(.91+.18*geology());
        return [x+k*Math.cos(a)+tilt*dy*r,y+h*dy+.067*k*Math.sin(a*2)+rand()*.016*h,z+k*Math.sin(a)];
      });
      if(rows.length){tints.push(shade);shades.push(ring.map(()=>.82+rand()*.2))}
      rows.push(ring);
    }
    // Water-cut gullies and buttresses between the hard ledges.
    carveRock(face,rows,tints,shades,background?2:3,v=>background?1:v===4||v===7?3:v===1?2:1,(a,v)=>{
      const deep=Math.max(0,Math.sin(a*8+phase*4+.5*Math.sin(v*1.9)))**7;
      return (v>10.5?.3:1)*(.045*Math.sin(a*13+v*2.1+phase)+.032*Math.sin(a*21-v*3.3)-.115*deep);
    });
    if(!background)drive.block(x,z,r*1.01);
  }
  for(let i=0;i<60;i++){
    // Enclose the square play area, including its diagonal corners.
    const a=i*zn/60,jitter=rand()*178,width=115+rand()*165;
    const r=(1450+jitter+width*1.57)/Math.max(Math.abs(Math.sin(a)),Math.abs(Math.cos(a)));
    mesa(Math.sin(a)*r,Math.cos(a)*r,width,112+rand()*245,true);
  }
  const safe=(x,z,r)=>dustDistance(x,z)>r+28&&!dustTown(x,z)&&w.paths.every(path=>path.every(p=>(p.x-x)**2+(p.z-z)**2>(r+13)**2));
  for(const [x,z,r,h] of [[-730,680,37,77],[-575,545,78,135],[-967,560,74,161],[-1070,364,65,111],[-1192,-493,52,87],[708,-936,80,162],[957,419,75,99],[455,666,49,106],[-70,-125,91,124],[566,-641,55,133],[-511,-791,101,144],[-383,715,56,133]]){
    if(safe(x,z,r*1.3))mesa(x,z,r,h);
  }
  for(let i=0;i<118;i++){
    const x=rand()*2760-1380,z=rand()*2760-1380,r=17+rand()*83;
    if(w.dune(x,z)>.55||!safe(x,z,r*1.23)||Math.hypot(x+409,z-1060)<140)continue;
    mesa(x,z,r,r*(.84+rand()*1.7));
    if(i%2===0&&safe(x+r,z,r*.52))mesa(x+r,z,r*.38,r*1.26);
  }
  // A drive-through sandstone arch spans the rim road.
  const ahead=(stop,dist)=>w.paths[stop.road].find(p=>p.s>=stop.s+dist);
  const arch=ahead(w.stops[1],92);
  const archY=sample(arch.x,arch.z);
  at(arch.x,arch.z,true);
  const rockPoint=(l,up,depth)=>[arch.x+l*Math.cos(arch.h)+depth*Math.sin(arch.h),archY+up,arch.z+l*Math.sin(arch.h)-depth*Math.cos(arch.h)];
  const ribs=[],bands=[],light=[];
  for(let i=0;i<=26;i++){
    const a=Math.PI*i/26,ring=[];
    for(let j=0;j<9;j++){
      const b=j*zn/9,width=6+rand()*2+9*Math.abs(Math.cos(a))**6;
      ring.push(rockPoint((29+width*Math.cos(b))*Math.cos(a),
        (43+8*Math.cos(b))*Math.sin(a)-5,Math.sin(b)*(9+rand()*2)));
    }
    if(ribs.length){bands.push(0xbd6039);light.push(ring.map(()=>.9+rand()*.1))}
    ribs.push(ring);
  }
  carveRock(face,ribs,bands,light,3,()=>2,(a,v)=>.07*Math.sin(a*3+v*1.3)+.045*Math.sin(a*7-v*2.1)-.09*Math.max(0,Math.sin(a*4+v*.5))**6);
  for(const sign of [-1,1]){
    const [x,,z]=rockPoint(sign*28,0,0);
    drive.block(x,z,13);
  }
  // The Narrows: staggered sandstone fins hug both sides of the highway.
  for(let d=75;d<690;d+=34){
    const p=ahead(w.stops[1],d);
    for(const side of [-1,1]){
      const r=14+geology()*18,dist=side*(r*1.42+17+geology()*9);
      const x=p.x+Math.cos(p.h)*dist,z=p.z+Math.sin(p.h)*dist;
      if(safe(x,z,r*1.35))mesa(x,z,r,r*(1.6+geology()*1.65));
    }
  }
  // Desert scrub, agave, cacti and angular talus. No plants in driving lanes.
  function scatter(x,z,near){
    const road=offset(x,z,0),trail=offset(x,z,2);
    if(dustTown(x,z)||dustDistance(x,z)<12||road<10||trail<6||Math.hypot(x+420,z-1060)<65)return;
    at(x,z);
    const y=sample(x,z),choice=rand(),k=.5+rand()*1.13;
    if(choice<.10&&w.dune(x,z)<.6){
      // Ribbed saguaro with rounded tips.
      const h=2.5*k,col=rand()<.5?0x46592f:0x566a36,n=near?9:6;
      const dome=(a,b,c,r)=>{beam([a,b,c],[a,b+r*.6,c],r,col,n,.74);beam([a,b+r*.6,c],[a,b+r*.95,c],r*.74,col,n,.2)};
      beam([x,y-.33,z],[x,y+h,z],.21*k,col,n,.8);dome(x,y+h,z,.168*k);
      for(const sign of [-1,1]){
        const yy=y+h*(.27+rand()*.23),u=x+sign*.53*k,top=yy+k*(.64+rand()*.41);
        beam([x,yy,z],[u,yy+.21*k,z],.12*k,col,n);
        beam([u,yy+.1*k,z],[u,top,z],.14*k,col,n,.82);dome(u,top,z,.115*k);
      }
    }else if(choice<.46){
      const r=(near?.23:.61)*k*(.4+rand()*1.4),col=skin('rock',choice<.25?0x93503a:0xb57a52);
      const shades=[0,1,2,3,4].map(()=>.8+rand()*.24),sides=r>.6?9:6;
      let prev;
      for(const [u,wide] of [[-.4,1.02],[.16,1.06],[.5,.8],[.74,.44],[.8,0]]){
        const ring=[];
        for(let i=0;i<=sides;i++){
          const a=(i%sides)*zn/sides,b=r*wide*(1+.21*Math.sin(a*2+x)+.13*Math.sin(a*5+z+u*4));
          ring.push([x+b*Math.cos(a),y+r*(u+.07*Math.sin(a*3+z)*(u>0?1:0)),z+b*.87*Math.sin(a)]);
        }
        if(prev)for(let i=0;i<sides;i++)face(prev[i],ring[i],ring[i+1],prev[i+1],col,shades[i%5]);
        prev=ring;
      }
      contact.add(x,z,0,r*.8,r*.7,.25+r*.6,.5);
      if(r>1)drive.block(x,z,r*.77);
    }else{
      const sage=choice<.75,tints=sage?[0x6f7544,0x7f8250,0x5f6a3e]:[0xb99a5c,0xc8ab6b,0xa98a4e];
      for(let j=0;j<6;j++){
        const a=j*2.4,r=k*(rand()*.6+.21),light=.65+rand()*.51;
        // Each stem fans into three tapering blades.
        for(let b=0;b<(near?3:1);b++){
          const q=a+b*.8,s=r*(1-b*.17),u=x+Math.cos(q)*s,v=z+Math.sin(q)*s,wide=near?.05:.11,cx=-Math.sin(q)*wide,cz=Math.cos(q)*wide;
          const mx=nt(x,u,.45),mz=nt(z,v,.45),my=y+r*(.62+b*.13);
          face([x-cx,y-.08,z-cz],[x+cx,y-.08,z+cz],[mx+cx,my,mz+cz],[mx-cx,my,mz-cz],tints[(j+b)%3],light*.78);
          face([mx-cx,my,mz-cz],[mx+cx,my,mz+cz],[u,y+r*(1.05-b*.12),v],[u,y+r*(1.05-b*.12),v],tints[(j+b)%3],light);
        }
      }
    }
  }
  for(let i=0;i<7000;i++)scatter(rand()*2850-1425,rand()*2850-1425,false);
  function chevron(x,y,z,h,turn){
    // The board faces approaching traffic and points into the bend.
    const point=(u,v,d=0)=>[x+u*Math.cos(h)-d*Math.sin(h),y+v,z+u*Math.sin(h)+d*Math.cos(h)];
    box(x,y-.44,z,.13,2.42,.13,0x67635c);
    face(point(-.72,1.15),point(.72,1.15),point(.72,2.75),point(-.72,2.75),0xffb510);
    const ink=(u,v)=>point(u*turn,v,.023);
    for(const dir of [-1,1]){
      face(ink(-.58,1.95+dir*.68),ink(-.04,1.95+dir*.68),ink(.58,1.95),ink(.04,1.95),0x251e1b);
    }
  }
  for(const [id,path] of w.paths.entries()){
    let wire;
    for(let j=0;j<path.length-1;j++){
      const p=path[j],sx=Math.cos(p.h),sz=Math.sin(p.h);
      if(!id&&j>4&&j+5<path.length&&j%4===0){
        const bend=Math.sin(path[j+4].h-path[j-4].h),turn=Math.sign(bend);
        const x=p.x-turn*9.2*sx,z=p.z-turn*9.2*sz;
        if(Math.abs(bend)>.235&&offset(x,z,2)>7)chevron(x,sample(x,z),z,p.h-bend*.7,turn);
      }
      for(const sign of [-1,1]){
        const r=sign*((id?6:10)+rand()*21);
        scatter(p.x+sx*r,p.z+sz*r,true);
        if(j%(id?12:6))continue;
        const x=p.x+sign*sx*(id?5.8:8),z=p.z+sign*sz*(id?5.8:8),y=sample(x,z);
        if(dustTown(x,z)||dustDistance(x,z)<9||offset(x,z,0)<7.5||offset(x,z,2)<5.3)continue;
        at(x,z);
        box(x,y-.2,z,.135,1.13,.135,id?0x613b25:0xf5e3ba);
        box(x,y+.69,z,.154,.15,.154,id?0xffae27:0x291f1e);
      }
      if(id||j%10)continue;
      const x=p.x-13*sx,z=p.z-13*sz,y=sample(x,z);
      if(dustDistance(x,z)<10||offset(x,z,2)<6.2)continue;
      at(x,z);
      box(x,y-.36,z,.21,8.1,.21,0x55362a);
      box(x,y+7.2,z,3.3,.17,.19,0x513830);
      for(const dx of [-1.39,1.39]){
        box(x+dx,y+7.3,z,.15,.27,.16,0x2a3435);
        if(wire){
          const a=[x+dx,y+7.5,z],b=[wire.x+dx,wire.y+7.5,wire.z];
          const mid=a.map((v,i)=>(v+b[i])/2-(i===1?.8:0));
          beam(a,mid,.038,0x36251f,3);beam(mid,b,.038,0x36251f,3);
        }
      }
      wire={x,y,z};
    }
  }
  function sign(text,x,z,angle,height,width,fill='#16514c'){
    const canvas=document.createElement('canvas');
    canvas.width=512;canvas.height=136;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle=fill;ctx.fillRect(0,0,512,136);
    ctx.strokeStyle=ctx.fillStyle='#fff1c8';ctx.lineWidth=6;
    ctx.strokeRect(9,9,494,118);
    ctx.textAlign='center';ctx.font='bold 63px sans-serif';ctx.fillText(text.toUpperCase(),256,89,460);
    const map=new _s(canvas);map.colorSpace=en;map.anisotropy=4;
    const y=sample(x,z);
    const mesh=Xt(scene,new mn(width,width*136/512),new Kt({map,side:Ut}),x,y+height,z);
    mesh.rotation.y=-angle;
    at(x,z);
    for(const k of [-.32,.32])box(x+k*width*Math.cos(angle),y-1,z+k*width*Math.sin(angle),.14,height+1,.14,0x665045);
    box(x,y+height-.16,z-.13,.3,.3,.3,0x352c24);
  }
  for(const stop of w.stops.slice(1)){
    const a=ahead(stop,45);
    const r=stop.road?9:11.5;
    sign(stop.name,a.x+r*Math.cos(a.h),a.z+r*Math.sin(a.h),a.h,3.2,6.4);
  }
  // Painted fuel canopy and a row of pumps on the right of the starting grid.
  const camp=w.paths[0][0];
  const right=(p,r,d)=>[p.x+Math.cos(p.h)*r+Math.sin(p.h)*d,p.z+Math.sin(p.h)*r-Math.cos(p.h)*d];
  const {x:fx,z:fz}=w.station,fy=sample(fx,fz);
  at(fx,fz);
  box(fx,fy-2,fz,18,6.2,11,0xdbba84);
  box(fx,fy+4.2,fz,19,.55,12,0xbc3824);
  box(fx,fy+4.75,fz,19,.18,12,0xe9d19b);
  for(const z of [-5.56,5.56])for(const x of [-6,-2,2,6])box(fx+x,fy+1.2,fz+z,3.5,2.1,.12,0x294448);
  for(const x of [-6,0,6])drive.block(fx+x,fz,5.5);
  const px=fx-13,pz=fz+8,py=sample(px,pz);
  shadow(px,pz,10,.58);shadow(fx,fz,13,.49);
  box(px,py+4.35,pz,10,.86,18,0xe34524);
  box(px,py+4.65,pz,10.1,.24,18.1,0xfbe4b0);
  for(const dz of [-6,0,6]){
    box(px,py-1.5,pz+dz,.51,6,.51,0xf3d39b);
    box(px-1,py-1,pz+dz,1.1,2.8,.83,0xc74127);
    box(px-1,py+1.12,pz+dz,1.13,.39,.86,0x263944);
    drive.block(px-.5,pz+dz,1.2);
  }
  sign('FUEL   87',px,pz+6,camp.h,6.9,10,'#ae311b');
  // Lattice mine headframe and a steel water tower.
  for(const id of [3,7]){
    const [x,z]=right(w.stops[id],-35,56),y=sample(x,z),mine=id===3,H=mine?26:16;
    at(x,z,true);
    shadow(x,z,10,.44);
    for(let k=0;k<4;k++){
      const a=k*tt/2+tt/4;
      const leg=(a,h)=>[x+Math.sin(a)*(6-h*.11),y+h,z+Math.cos(a)*(6-h*.11)];
      beam(leg(a,-3),leg(a,H),.33,0x49332a);
      for(let h=0;h<H-3;h+=4)beam(leg(a,h),leg(a+tt/2,h+4),.18,0x684733);
      const p=leg(a,0);drive.block(p[0],p[2],.45);
    }
    if(mine){
      box(x,y+H,z,9,4,6,0x934526);
      box(x,y+H+4,z,10,.51,7,0x423433);
      for(let i=0;i<3;i++)box(x+3*i-3,y+H+1,z+3,1.7,1.32,.2,0x263638);
    }else{
      beam([x,y+H,z],[x,y+H+7,z],6,0xc9b086,18);
      beam([x,y+H+7,z],[x,y+H+10,z],6.45,0x914020,18,.02);
      for(let i=0;i<3;i++)beam([x,y+H+3*i,z],[x,y+H+3*i+.4,z],6.13,0x834331,18);
      beam([x+14,y-3,z],[x+14,y+24,z],.55,0xc9b086,6,.48);
      for(let i=0;i<12;i++){
        const a=i*tt/6;
        const blade=(r,b)=>[x+14+r*Math.sin(b),y+23+r*Math.cos(b),z+.65];
        face(blade(1,a),blade(6,a+.05),blade(6,a+.37),blade(1,a+.12),0xdcccb6);
      }
    }
  }
  const palms=[{items:[]},{items:[]}];
  dustDistrict(scene,drive,{at,box,face,beam,shadow,palms,contact});
  palmCull=expeditionForest(scene,drive,palms,{isle:true});
  }
  const decorate=mat.onBeforeCompile;
  mat.onBeforeCompile=shader=>{decorate(shader);structureShader(shader,drive)};
  const near=[];
  for(const b of chunks.values()){
    const g=structureGeometry(b);g.computeBoundingSphere();
    const mesh=Xt(scene,g,mat);
    mesh.castShadow=mesh.receiveShadow=true;
    if(!b.far)near.push({mesh,x:b.x,z:b.z});
  }
  const moving=dustMoving(scene,drive);
  const groundCull=canyonGround(scene,w,shade,drive);
  return (x,z)=>{
    groundCull(x,z);frontierCull?.(x,z);palmCull?.(x,z);contact.update(x,z);moving(x,z);
    for(const part of near)part.mesh.visible=(x-part.x)**2+(z-part.z)**2<((drive.profile?.reach||2400)+266)**2;
  };
}

function canyonScene(drive,model){
  const w=drive.world,region=w.region;
  drive.time={value:0};drive.light={value:0};drive.driver={value:[0,0,0,0]};
  drive.state.cards=frontierBook(w).dustCards||0;
  const scene=new vs(),sky=_y(scene,{sky:region?.sky||0x3885bf,haze:region?.haze||0xffd5a0,sun:0xffe1a8,dir:[-.48,.44,-.76]},!region);
  if(region)frontierSky(sky,drive);
  scene.background=new we(0xffd1a1);
  scene.fog=new _a(region?.haze||0xffd1a1,region?.00044:.00096);
  const sun=new Qi(0xffebc3,2.46);
  sun.castShadow=he.quality>0;
  const shadowSize=drive.profile?.shadow||2048;
  sun.shadow.mapSize.set(shadowSize,shadowSize);
  // Cover the road ahead. Shadows used to start 56 m in front of the car.
  const spread=105,lead=62,sunDir=Wt(-64,72,-112).normalize();
  const sunRight=Wt(sunDir.z,0,-sunDir.x).normalize(),sunUp=sunDir.clone().cross(sunRight),focus=Wt(0,0,0);
  Object.assign(sun.shadow.camera,{left:-spread,right:spread,top:spread,bottom:-spread,near:.1,far:540});
  sun.shadow.normalBias=.06;sun.shadow.bias=-.00009;
  const fill=new br(0xc8e1ff,region?0xa59684:0xeeb394,1.34);
  scene.add(sun,sun.target,fill);
  if(region)frontierHorizon(scene,w,drive);

  const cull=canyonScenery(scene,drive),s=drive.state;
  sky.position.set(s.x,s.y,s.z);
  cull(s.x,s.z);
  // Filter the probe here. The renderer never frees the copy it makes itself.
  const probe=Wf(li,scene,Wt(s.x,s.y+2,s.z),he.quality===2?256:128),filter=new Po(li);
  const env=filter.fromCubemap(probe.texture);
  scene.environment=env.texture;
  filter.dispose();probe.dispose();
  scene.environmentIntensity=.59;
  if(sun.castShadow)softShadowEdge(scene);
  scene.add(model.root);
  const axle=model.wheels.map(w=>w.position.y);
  let fitted;
  const trail=Ym(scene,model,drive.car,he.id);
  let heading=s.h,night=null;
  return {scene,render(dt){
    drive.time.value=s.clock;
    const {world,car}=drive;
    if(region){
      const dark=!!s.trial;
      if(night!==dark){
        night=dark;drive.light.value=dark?1:0;
        scene.fog.color.set(dark?0x192340:region.haze);
        scene.environmentIntensity=dark?.12:.56;
        sun.color.set(dark?0x90acff:w.ice?0xfff7ef:0xffedcb);
        sun.intensity=dark?.64:w.ice?1.93:2.46;
        fill.intensity=dark?.45:1.37;
      }
      const a=drive.driver.value;
      a[0]=s.x;a[1]=s.z;a[2]=Math.sin(s.h);a[3]=-Math.cos(s.h);
    }
    const speed=s.v*3.6/car.speed;
    Ja(model.root,{x:s.x,y:s.y,z:s.z,g:s.pitch,h:s.body},.024);
    model.root.rotation.z=s.roll;
    if(fitted!==drive.kit){
      fitted=drive.kit;
      model.wheels.forEach((wheel,i)=>{
        const scale=fitted?1.09:1;
        wheel.scale.set(fitted?1.105:1,scale,scale);
        wheel.position.y=axle[i]*scale;
      });
    }
    if(drive.kit)model.body.position.y+=.079;
    model.tail.emissive.setRGB(s.braking?9:2.5,s.braking?.106:.012,.01);
    for(const wheel of model.wheels){
      wheel.rotation.order='YXZ';
      wheel.rotation.x-=(s.reverse?-1:1)*s.v*dt/(car.z[9]*wheel.scale.y);
      if(wheel.position.z<0)wheel.rotation.y=-s.wheelAngle;
    }
    heading+=Math.atan2(Math.sin(s.h-heading),Math.cos(s.h-heading))*(dt?1-Math.exp(-dt*8):1);
    const hood=he.cam===2,dist=hood?-1.04:(he.cam===1?9.3:6.9)+as.lag;
    const h=hood?s.body:heading,fx=Math.sin(h),fz=-Math.cos(h);
    const x=s.x-fx*dist,z=s.z-fz*dist,up=hood?car.z[3]+.33:he.cam===1?3.55:2.57;
    const y=Math.max(world.sample(x,z)+(hood?1:1.18),s.y+up-dist*pe(Math.tan(s.pitch),-.31,.31)*.83);
    Wn.position.set(x,y,z);
    const look=hood?21:11;
    Wn.lookAt(s.x+fx*look,s.y+(hood?.87:.75)+pe(Math.tan(s.pitch),-.38,.38)*look*.77,s.z+fz*look);
    Wn.fov=60+as.fov;Wn.updateProjectionMatrix();
    sky.position.copy(Wn.position);
    focus.set(s.x+Math.sin(heading)*lead,0,s.z-Math.cos(heading)*lead);
    focus.y=(s.y+world.sample(focus.x,focus.z))/2;
    // Move the shadow map in whole texels so edges don't crawl at speed.
    const texel=2*spread/shadowSize;
    for(const axis of [sunRight,sunUp]){
      const at=axis.dot(focus);
      focus.addScaledVector(axis,Math.round(at/texel)*texel-at);
    }
    sun.target.position.copy(focus);sun.position.copy(focus).addScaledVector(sunDir,270);
    Wn.updateMatrixWorld();drive.live=true;
    cull(s.x,s.z);
    trail(s,dt,model.root,false,0,0,as.kick);
    sg(scene,Wn,0,s.v,he.quality,0,nr);
    canyonHUD(drive,speed);
  },destroy(){
    env.dispose();
    const textures=new Set(Object.values(drive.maps||{}));
    drive.canopy?.dispose();
    const mats=new Set(),geos=new Set();
    scene.traverse(obj=>{if(obj.isInstancedMesh)obj.dispose();if(obj.geometry)geos.add(obj.geometry);if(obj.material)mats.add(obj.material)});
    for(const m of mats){if(m.map&&m.map!==drive.canopy?.texture)textures.add(m.map);m.dispose()}
    for(const map of textures)map.dispose();
    for(const g of geos)g.dispose();
    sun.shadow.dispose();
  }};
}

let frontierChoice=null;
function frontierBook(w){
  if(!w.region)return he;
  he.frontier??={};
  return he.frontier[w.region.name]??={};
}
function markerPosition(w,p,i){
  if(!w.region||w.isle||i!==0&&i!==7)return p;
  return {x:p.x,z:p.z+(i?67:-67)};
}
function openWorlds(){
  const places=[
    ['West Coast','Metropolitan streets','Free drive · Street races','Road'],
    ['Red Canyon','Dust Junction','Dunes · Canyons · Gravel','Off-road'],
    ['Emerald Hills','Kingsbridge','Lake roads · Forest rally','Trail'],
    ['Black Ice','Frosthaven','Glaciers · Ice circuit','Winter'],
    ['Paradise Island','Ocean City','Beaches · Volcano · Runway','Trail']
  ];
  ci('Open Worlds','<div class="worldShelf">'+places.map(([name,place,desc,tires],i)=>{
    const book=i===1?he:he.frontier?.[name];
    const count=(book?.dustCards||0).toString(2).split('1').length-1;
    return ke('world'+i,`<span class="worldArt art${i}"><small>0${i+1} &nbsp; / &nbsp; ${place}</small>
      <strong>${name}</strong></span><span class="worldText">${desc}<small>${tires} tires · ${i?count+' / '+[0,8,30,30,40][i]+' discoveries':'City map'} &nbsp; →</small></span>`,'worldCard');
  }).join('')+'</div>','worlds');
}
let canyonLaunch=null,canyonStart=0,canyonKit=true,canyonRelief;
function canyonAtlas(w){
  if(canyonRelief?.world===w)return canyonRelief.atlas;
  const tile=document.createElement('canvas');
  tile.width=tile.height=w.size;
  const pen=tile.getContext('2d'),image=pen.createImageData(w.size,w.size);
  for(let j=0;j<w.size;j++)for(let i=0;i<w.size;i++){
    const k=j*w.stride+i,H=w.height[k],x=i*w.step-w.edge,z=j*w.step-w.edge;
    const east=w.height[k+1]-H,south=w.height[k+w.stride]-H;
    const shade=pe(.92+.13*(east+south),.44,1.55);
    const line=H%12<Math.min(2.2,.36+Math.abs(east)+Math.abs(south))?.77:1;
    const l=shade*line,d=w.dune(x,z),r=w.region?ff((H-(w.isle?200:w.ice?490:285))/105):w.stone(x,z),h=pe((H-30)/190);
    if(w.region){
      const base=H<=0?[23,109,156]:w.ice?[129-77*d,168+12*d,194+27*d]:w.isle?[42+145*d+91*r,120+53*d-49*r,90+16*d-36*r]:[76+72*r,126-36*r,74+36*r];
      const k0=4*(j*w.size+i);
      for(let c=0;c<3;c++)image.data[k0+c]=base[c]*l;
      image.data[k0+3]=255;
      continue;
    }
    image.data.set([l*(116+64*h+84*d+12*r),l*(57+54*h+82*d+22*r),l*(46+40*h+34*d+13*r),255],4*(j*w.size+i));
  }
  pen.putImageData(image,0,0);
  const atlas=document.createElement('canvas');
  atlas.width=atlas.height=1536;
  const ctx=atlas.getContext('2d');
  ctx.drawImage(tile,0,0,1536,1536);
  ctx.translate(768,768);ctx.scale(1536/w.span,1536/w.span);
  ctx.strokeStyle='#ffe2af2d';ctx.lineWidth=1;
  for(let i=-1280;i<=1280;i+=256){
    ctx.beginPath();ctx.moveTo(i,-1536);ctx.lineTo(i,1536);
    ctx.moveTo(-1536,i);ctx.lineTo(1536,i);ctx.stroke();
  }
  ctx.lineJoin='round';ctx.lineCap='round';
  for(const [id,path] of [...w.paths.entries()].reverse()){
    const i=w.region?!w.paved(id):id;
    ctx.beginPath();
    for(const p of path)ctx.lineTo(p.x,p.z);
    ctx.lineWidth=i?17:28;ctx.strokeStyle=i?'#713a27':'#35292e';ctx.stroke();
    ctx.lineWidth=i?10:15;ctx.strokeStyle=i?'#ffb460':'#fff2cc';ctx.stroke();
    if(i){
      ctx.lineWidth=4;ctx.setLineDash([12,12]);ctx.strokeStyle='#99502d';ctx.stroke();ctx.setLineDash([]);
    }
  }
  for(const [x,z,a,b] of w.region?[]:dustGrid){
    ctx.beginPath();ctx.moveTo(x,z);ctx.lineTo(a,b);
    ctx.lineWidth=22;ctx.strokeStyle='#3b2e2a';ctx.stroke();
    ctx.lineWidth=12;ctx.strokeStyle='#fff0be';ctx.stroke();
  }
  canyonRelief={world:w,atlas};
  return atlas;
}
function canyonChart(canvas,w,s,selection,full){
  const ctx=canvas.getContext('2d'),size=canvas.width;
  ctx.save();ctx.fillStyle='#331f1c';ctx.fillRect(0,0,size,size);
  const scale=size/(full?w.span:540);
  ctx.translate(size/2,size/2);ctx.scale(scale,scale);
  if(!full){ctx.rotate(-s.h);ctx.translate(-s.x,-s.z)}
  ctx.drawImage(canyonAtlas(w),-w.edge,-w.edge,w.span,w.span);
  for(const {x,z} of w.garages||[]){
    const r=full?58:14;
    ctx.fillStyle='#18649b';ctx.fillRect(x-r,z-r,r*2,r*2);
    ctx.fillStyle='white';ctx.font='bold '+r*1.54+'px sans-serif';ctx.textAlign='center';ctx.fillText('G',x,z+r*.56);
  }
  (w.cards||dustCards).forEach(([x,z],i)=>{
    if(Math.floor((s?.cards??frontierBook(w).dustCards??0)/2**i)%2)return;
    const r=full?(w.region?43:29):11;
    ctx.fillStyle='#ffca37';ctx.strokeStyle='#482011';ctx.lineWidth=full?7:3;
    ctx.beginPath();ctx.moveTo(x,z-r);ctx.lineTo(x+r,z);ctx.lineTo(x,z+r);ctx.lineTo(x-r,z);ctx.closePath();ctx.fill();ctx.stroke();
  });
  if(s?.trial){
    const route=(w.trial||dustTrial).slice(s.trial.gate);
    ctx.beginPath();ctx.moveTo(s.x,s.z);
    for(const [j,p] of route.entries()){
      const bend=(w.bends||dustBends)[j+s.trial.gate];
      if(bend&&(j>0||Math.hypot(s.x-p[0],s.z-p[1])>Math.hypot(bend[0]-p[0],bend[1]-p[1])))ctx.lineTo(...bend);
      ctx.lineTo(...p);
    }
    ctx.lineWidth=full?12:5;ctx.strokeStyle='#bbff19';ctx.stroke();
    ctx.fillStyle='#ccff18';ctx.beginPath();ctx.arc(...route[0],full?30:13,0,zn);ctx.fill();
  }
  const dest=w.stops[selection];
  if(s&&dest){
    ctx.strokeStyle='#deff46';ctx.setLineDash(full?[22,18]:[12,7]);ctx.lineWidth=full?9:4;
    ctx.beginPath();ctx.moveTo(s.x,s.z);ctx.lineTo(dest.x,dest.z);ctx.stroke();ctx.setLineDash([]);
  }
  if(full){
    ctx.textAlign='center';ctx.font='italic 800 82px C, sans-serif';ctx.fillStyle='#fff3d6de';
    if(w.region){
      ctx.save();ctx.scale(w.span/3072,w.span/3072);
      ctx.fillText('▲ N',1360,-1330);
      ctx.restore();
      ctx.fillRect(130-w.edge,w.edge-120,500,12);
      ctx.fillText('500 m',380-w.edge,w.edge-151);
    }else{
    ctx.fillText('RIM HIGHWAY',-725,-1287);ctx.fillText('SALT BASIN',674,906);
    ctx.fillText('THE NARROWS',-825,-94);ctx.fillText('CINDER WASH',282,310);
    ctx.fillStyle='#ffedce';ctx.font='bold 57px sans-serif';
    ctx.fillText('▲ N',1360,-1330);
    ctx.fillRect(-1340,1330,500,9);ctx.fillText('500 m',-1090,1303);
    }
    w.stops.forEach((p,i)=>{
      const pos=markerPosition(w,p,i),x=0,z=0;
      ctx.save();ctx.translate(pos.x,pos.z);
      const k=w.region?1.39:1;ctx.scale(k,k);
      ctx.font='bold 57px sans-serif';
      ctx.fillStyle='#231c23';ctx.beginPath();ctx.arc(x,z,74,0,zn);ctx.fill();
      ctx.lineWidth=10;ctx.strokeStyle=i===selection?'#d2ff29':'#ffdec0';ctx.stroke();
      ctx.fillStyle=ctx.strokeStyle;ctx.font='italic 800 89px C, sans-serif';ctx.fillText(i+1,x,z+31);ctx.restore();
    });
  }
  if(s){
    ctx.translate(s.x,s.z);ctx.rotate(s.h);ctx.scale(full?3:1,full?3:1);
    ctx.beginPath();ctx.moveTo(0,-24);ctx.lineTo(15,16);ctx.lineTo(0,10);ctx.lineTo(-15,16);ctx.closePath();
    ctx.lineWidth=5;ctx.strokeStyle='#24292f';ctx.stroke();ctx.fillStyle='#ccff37';ctx.fill();
  }
  ctx.restore();
}
function canyonMenu(){
  const drive=me?.canyon?me:null,w=drive?.world||canyonWorld(frontierChoice);
  const region=w.region,book=frontierBook(w),name=region?.name||'Red Canyon';
  if(drive){Ei=true;tr(null);rr()}
  const stop=w.stops[canyonStart];
  const places=w.stops.map((p,i)=>ke('outpost'+i,
    '<b>'+(i+1)+'</b><span>'+p.name+'</span><small>'+Math.round(p.y)+' m</small>',
    'outpost','aria-pressed="'+(i===canyonStart)+'"')).join('');
  const kit=drive?'':`<div class="kit">${ke('kit0','Road','', 'aria-pressed="'+!canyonKit+'"')}${ke('kit1',region?.tires||'Off-road','', 'aria-pressed="'+canyonKit+'"')}</div>
    <div class="sub">${canyonKit?(w.ice?'Studded tires. More grip on ice and snow.':'Raised suspension and all-terrain tires. More grip on loose ground.'):'Standard ride height and tires. Best for paved roads.'}</div>`;
  const activity=drive?(drive.state.trial?ke('endTrial','End time trial','secondary'):
    ke('dustRun',region?region.trial+' · Night sprint →':'Main Street time trial →','secondary')):'';
  const progress=(book.dustCards||0).toString(2).split('1').length-1;
  const actions=drive?ke('navigate','Set waypoint','action')+ke('travel','Travel here','secondary')+
    (drive.target?ke('clearNav','Clear waypoint','secondary'):''):ke('explore','Enter '+name+' →','action');
  ci(name,`<div class="expedition"><div class="atlas"><canvas id="canyonChart" width="1024" height="1024"></canvas>
    <div class="legend"><i></i>Paved<i></i>Trail<span>${region?region.size/1000+' km × '+region.size/1000+' km · G Tires':'Contours · 12 m'}</span></div></div>
    <section><div class="caption">The Frontier &nbsp; / &nbsp; ${drive?'Waypoints':'Start location'}</div>
    <div class="outposts">${places}</div><div class="heading">${stop.name}</div>
    <div class="sub">${stop.desc} · ${Math.round(stop.y)} m</div>${kit}${actions}${activity}
    <div class="sub"><span style="color:#ffca37">◆</span> ${progress}/${w.cards?.length||8} postcards · ${book.dustBest?'Best '+book.dustBest.toFixed(2)+' s':drive?'Find gold diamonds':region?'Night sprint via the in-game map':'Time trial via the in-game map'}</div></section></div>`,drive?'map':'canyon');
  const canvas=wt('canyonChart');
  canyonChart(canvas,w,drive?.state,canyonStart,true);
  canvas.onclick=e=>{
    const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*w.span-w.edge,z=(e.clientY-b.top)/b.height*w.span-w.edge;
    let best=Infinity;
    w.stops.forEach((p,i)=>{const pos=markerPosition(w,p,i),d=Math.hypot(pos.x-x,pos.z-z);if(d<best){best=d;canyonStart=i}});
    canyonMenu();
  };
}
function canyonAction(action){
  if(action==='worlds'&&!me){openWorlds();return true}
  if($t==='canyon'&&action==='close'&&!me){openWorlds();return true}
  if(!me&&/^world[0-4]$/.test(action)){
    const i=+action.at(-1);
    if(!i){kt=true;ht=false;jn=-1;cd=null;fd();return true}
    frontierChoice=frontierRegions[i-2]||null;canyonStart=0;canyonKit=true;canyonRelief=null;
    canyonMenu();return true;
  }
  if($t==='canyon'||($t==='map'&&me?.canyon)){
    if(/^outpost[0-7]$/.test(action)){canyonStart=+action.at(-1);canyonMenu();return true}
    if(action==='kit1'||action==='kit0'){canyonKit=action==='kit1';canyonMenu();return true}
    if(action==='explore'&&!me){
      canyonLaunch={kt,ht,jn};
      kt=true;ht=false;jn=-1;fd();return true;
    }
    if(me?.canyon&&action==='dustRun'){
      me.warp(me.world.start||me.world.stops[0]);me.target=null;canyonStart=0;
      me.state.trial={gate:0,start:me.state.clock};
      me.mapTime=0;fg(0);ol();return true;
    }
    if(me?.canyon&&action==='endTrial'){me.state.trial=null;ol();return true}
    if(me?.canyon&&['travel','navigate','clearNav'].includes(action)){
      if(action==='navigate')me.state.trial=null;
      me.target=action==='navigate'?canyonStart:null;
      if(action==='travel'){me.warp(me.world.stops[canyonStart]);me.mapTime=0;fg(0)}
      ol();return true;
    }
  }
  if(!me?.canyon)return false;
  if(action==='street'&&(me.world.service||dustService)(me.state)){
    me.switchKit();canyonKit=me.kit;Kn(canyonKit?(me.world.region?.tires||'Off-road')+' setup fitted':'Road setup fitted');return true;
  }
  if(['map','events','street'].includes(action)){canyonMenu();return true}
  if(action==='reset'){me.reset();me.mapTime=0;fg(0);if(Ei)ol();Kn('Back on the trail');return true}
  return false;
}
function canyonHUD(drive,speed){
  const s=drive.state,w=drive.world,goal=w.stops[drive.target],book=frontierBook(w),cards=w.cards||dustCards,trial=w.trial||dustTrial;
  const place=w.region?.name||(dustTown(s.x,s.z)?'Dust Junction':'Red Canyon');
  St('gear',s.reverse?'R':Math.min(6,1+Math.floor(5.65*speed)));
  St('speed',String(Math.round(s.v*3.6)));
  St('rank',(w.region?.ground||canyonSurfaces)[s.terrain]);St('lap',drive.kit?(w.region?.tires||'Off-road'):'Road tires');
  St('clock',Math.round(s.y)+' m');St('region',Math.round(s.grade*100)+'% grade');
  St('condition',Dn(s.distance)+' · '+place);
  St('cue','');
  let hint=s.clock<5?(w.region?place+' · Map for night sprint':dustTown(s.x,s.z)?'Dust Junction · Main Street':'Explore Red Canyon'):'';
  if(s.pickup!=null){
    book.dustCards=s.cards;Hi();
    Kn('Postcard · '+cards[s.pickup][2]+' · '+(s.cards.toString(2).split('1').length-1)+'/'+cards.length);s.pickup=null;
  }
  if(s.finish!=null){
    const best=!book.dustBest||book.dustBest>s.finish;
    if(best){book.dustBest=s.finish;Hi()}
    Kn((best?'Personal best · ':'Finished · ')+s.finish.toFixed(2)+' s');s.finish=null;
  }
  if(s.trial){
    const [x,z]=trial[s.trial.gate];
    const a=Math.atan2(x-s.x,s.z-z)-s.h;
    const arrow=['↑','↗','→','↘','↓','↙','←','↖'][Tt(Math.round(a*4/tt),8)];
    hint=arrow+' '+Math.round(Math.hypot(x-s.x,z-s.z))+' m · '+(s.trial.gate+1)+'/'+trial.length+' · '+(s.clock-s.trial.start).toFixed(1)+' s';
  }
  if(goal){
    const d=Math.hypot(goal.x-s.x,goal.z-s.z);
    if(d<18){drive.target=null;Kn('Arrived · '+goal.name)}
    else{
      const angle=Math.atan2(goal.x-s.x,s.z-goal.z)-s.h;
      const arrow=['↑','↗','→','↘','↓','↙','←','↖'][Tt(Math.round(angle*4/tt),8)];
      hint=arrow+'  '+goal.name+' · '+Dn(d);
    }
  }
  const service=(w.service||dustService)(s);
  wt('pitService').hidden=!service;
  if(service&&!s.trial)hint='Garage · E or Tires to switch setup';
  St('message',s.edgeTime>s.clock?'Off route · Returned to road':hint);
  if(!drive.mapTime||Math.abs(s.clock-drive.mapTime)>.055){
    drive.mapTime=s.clock;canyonChart(wt('map'),drive.world,s,drive.target,false);
  }
}

var wt=i=>document.getElementById(i),Rh=wt("app"),ll=wt("modal"),Gn=wt("hud"),cs=wt("pad"),ir=wt("loader"),pd=navigator.maxTouchPoints>0,Iy=pd||navigator.hardwareConcurrency<=4,he={money:1200,id:0,levels:{0:[0,0,0,0]},paint:je.map(i=>i.color),total:0,best:0,times:[0,0,0,0],sound:!0,quality:Iy?0:1,cam:0,touch:pd,steer:0,sens:1},md=!0;try{Object.assign(he,JSON.parse(localStorage.getItem("overdrive-1")||"{}"))}catch{md=!1}var ad=0,Py=[[0,1,5,4],[2,6,7,8],[3,9,10,11]];selectStarter(he);he.paint=je.map((i,e)=>Fo[he.paint?.[e]]!=null?he.paint[e]:i.color);he.victories??(he.victories={street:[],circuit:[]});
function Ly(i,e){const wins=he.victories[i];if(!wins.includes(e))wins.push(e)}
function Hi(){try{localStorage.setItem("overdrive-1",JSON.stringify(he))}catch{md=!1}}var li=new rh({antialias:!pd,powerPreference:"high-performance"});document.body.prepend(li.domElement);var sg=$m(li),$o=li.domElement;li.toneMapping=gc;li.toneMappingExposure=1.04;li.shadowMap.type=lc;var Ti="drive",ht=!1,ft=he.id,Ai=0,sr=0,Ei=!1,me=null,Mn=null,bn,Vr=[],$t="",Gi=-1;var nr=0,Wi=null,ld,Zo=!0;var Ih=!1,Wn=new Bt(63,1,.06,2250),cl=Dm(li,he.quality===0),kt=!1,jn=-1,gd,cd=null,hd=1;he.streetTimes??(he.streetTimes=[]);migrateCareer(he);var Ns=Fr(he.career),Je=null,ud=null,Fs=he.career;
function Dy(){!qo(Fs,Ns)||me||(ud={open:kt,eventId:jn,endless:ht,circuit:Ai,region:sr},Je=Ns,kt=!!Je.street,jn=-1,ht=!!Je.meters,Ai=sr=Je.zone??0,fd())}
var qi=i=>Math.round(i).toLocaleString("en-US"),Dn=i=>(i/1e3).toFixed(2)+" km",Xi=i=>Math.floor(i/60)+":"+(i%60).toFixed(2).padStart(5,"0"),ls=i=>'<div class="money"><span class="coin">CR</span>'+qi(i)+"</div>",ke=(i,e,t="",n="")=>`<button class="${t}" data-do="${i}" ${n}>${e}</button>`,Ko=i=>i+" <span>\u2192</span>";function Kn(i){clearTimeout(ld),wt("toast").innerHTML=i,wt("toast").hidden=!1,ld=setTimeout(()=>wt("toast").hidden=!0,2350)}function xd(){let i=innerWidth/innerHeight,e=Math.min(devicePixelRatio,[1,1.25,2][he.quality],Math.sqrt([93e4,219e4,415e4][he.quality]/(innerWidth*innerHeight)));li.setPixelRatio(e),li.setSize(innerWidth,innerHeight),li.shadowMap.enabled=he.quality>0,Wn.aspect=i,Wn.updateProjectionMatrix(),Zo=!0}window.addEventListener("resize",xd);xd();var Ny='<div class="brand"><img alt="" width="44" height="44" src="icon-180.png" style="height:1.38em;width:1.38em;border-radius:22%;margin-right:.26em">Overdrive</div>',Yo=-1;function Fy(){ci("Car collection",'<div class="find"><input id="query" placeholder="Search car, engine or drivetrain" aria-label="Search cars" autocomplete="off"><select id="family" aria-label="Filter collection">'+["All "+Ps.length+" cars","Owned ("+Ps.filter(e=>he.levels[e]).length+")",...pf.slice(0,5)].map((e,t)=>'<option value="'+(t-2)+'">'+e+"</option>").join("")+'</select></div><div id="inventory"></div>',"catalog"),wt("family").value=Yo;function i(){Yo=+wt("family").value;let e=wt("query").value.trim().toLowerCase();wt("inventory").innerHTML=Ps.map(t=>{let n=je[t],s=!!he.levels[t];return Yo===-1&&!s||Yo>=0&&Yo!==n.family||![n.name,n.type,n.engine,n.drive,n.grade].join(" ").toLowerCase().includes(e)?"":ke("show"+t,'<span class="class">'+(n.elite?'X+':n.grade)+'</span><div class="info"><div class="heading">'+n.name+'</div><div class="sub">'+n.type+" \xB7 "+n.drive+" \xB7 "+Go(t,he.levels[t]).speed+' km/h</div></div><b class="small">'+(s?t===he.id?"Equipped":"Owned":purchaseCost(t)?qi(purchaseCost(t))+" CR":"Claim")+"</b>","card "+(ft===t?"selected":""))}).join("")||"<p>No matching cars</p>",Gi=-1}wt("query").oninput=wt("family").onchange=i,i()}var wh=!1;function Hn(){ft=Ti==="garage"?ft:he.id;let i=he.levels[ft],e=Go(ft,i),t=e.elite?"X+":e.grade;if(!ph(ft)){wh||(wh=!0,Ka(ft).then(()=>{wh=!1,!me&&ir.hidden&&Hn()}).catch(()=>{wh=!1,Kn("Could not load model")}));return}cl.setCar(ft,he.paint[ft]),Lm(ft),cl.paint(Fo[he.paint[ft]]),Zo=!0;let n="",s="",r=(c,l)=>ke(c,l,Ti===c?"on":""),o=`<header>${Ny}<nav>${r("drive","Play")}${r("career","Career")}${r("garage","Garage")}${r("parts","Upgrades")}</nav><div class="row">${ls(he.money)}${ke("options","\u2699","icon",'aria-label="Settings"')}</div></header>`,a=`<div class="vehicle"><span class="class">${t}</span>${e.name}</div>`;if(Ti==="drive"){let c=(h,u,f,d)=>ke(h==="city"?"city":h?"endless":"race",`<div class="symbol">${u}</div><div><div class="title">${f}</div><div class="sub">${d}</div></div><i class="radio"></i>`,"mode "+((kt?h==="city":ht===h)?"chosen":"")),l=sn[ht?sr:Ai];n='<div class="caption">Select mode</div>'+c(!1,'<i class="flag"></i>',"Circuit Race","2 laps \xB7 5 rivals")+c(!0,'<i class="infinity">\u221E</i>',"Endless Run","Dodge traffic \xB7 Earn credits")+ke("worlds",'<div class="symbol">◇</div><div><div class="title">Open Worlds</div><div class="sub">5 regions · Free drive</div></div>',"mode worldButton")
+(kt?ke("events",'<div><div class="small">11 districts &nbsp; / &nbsp; '+Ln.length+' races</div><div class="title">'+(Ln[jn]?.name||"Free roam")+'</div></div><span class="chev">\u203A</span>',"picker"):ke("tracks",`<div><div class="small">${ht?"Starting region":"Circuit"} &nbsp; / &nbsp; ${l.name}</div><div class="title">${ht?"Open highway":l.circuit}</div></div><span class="chev">\u203A</span>`,"picker"))+ke("start",Ko(kt&&jn<0?"Enter city":ht?"Start run":"Start race"),"action"),s=`<div class="vehiclebox">${a}<div class="foot">${e.type} &nbsp; / &nbsp; ${e.speed} km/h &nbsp; / &nbsp; ${e.armor} HP</div></div>`}else if(Ti==="garage"){let c=(l,h,u,f)=>`<div><div class="stat"><div class="small">${l}</div><strong>${u}</strong></div><div class="bar"><div style="width:${pe(h/f)*100}%"></div></div></div>`;n=`<div class="caption">${pf[e.family]} &nbsp; ${Ps.indexOf(ft)+1} / ${Ps.length}</div>
 <div class="row model"><h1>${e.name}</h1><span class="class">${t}</span></div>
 <div class="sub specs">${e.type} \xB7 ${e.engine} \xB7 ${e.drive}<br>${e.family===7&&!i?legendInfo(ft):(i?"Owned":"Available")+" \xB7 "+js(e)+"\xD7 race rewards"}</div>
 ${c("Top speed",e.speed,e.speed+" km/h",475)}
 ${c("Acceleration",e.acc,e.acc.toFixed(1)+" m/s\xB2",19)}
 ${c("Lateral grip",e.grip,(e.grip/9.81).toFixed(2)+" G",24)}
 ${c("Durability",e.armor,e.armor+" HP",280)}
 <div class="swatches">${Fo.map((l,h)=>ke("paint"+h,"",h===he.paint[ft]?"on":"",'aria-label="Paint '+(h+1)+'" style="background:#'+l.toString(16).padStart(6,"0")+'"')).join("")}</div>
 ${ke("buy",i?he.id===ft?"Equipped \u2713":Ko("Equip car"):purchaseCost(ft)?"Buy · "+qi(purchaseCost(ft))+" CR":"Claim legend","action",he.id===ft?"disabled":"")}`,s=`<div class="carousel">${ke("prev","\u2039","icon",'aria-label="Previous car"')}${ke("catalog","Browse cars &nbsp; \xB7 &nbsp; "+(Ps.indexOf(ft)+1)+" / "+Ps.length,"browse small")}${ke("next","\u203A","icon",'aria-label="Next car"')}</div>`}else n=`<div class="caption">Performance shop</div><h1>${e.name}</h1><div class="sub">${e.speed} km/h &nbsp; \xB7 &nbsp; ${(e.grip/9.81).toFixed(2)} G &nbsp; \xB7 &nbsp; ${e.armor} HP</div><div class="shopTabs">`+["Power","Handling","Race tech"].map((c,l)=>ke("group"+l,c,"small "+(l===ad?"active":""))).join("")+"</div>"+Py[ad].map(c=>{let[l,h]=Ho[c],u=i[c]||0,f=$f(ft,c,u);return c===4&&(h=(u===3?e.tank:2.45+.85*u).toFixed(2)+"s \xB7 "+(he.touch?"Hold N\u2082O":"Shift / RB")),c===5&&Js(e)&&(l="Power module"),c===11&&!e.tank&&(h="Install Nitro in Power first"),Js(e)&&c<2&&([l,h]=c?["Inverter","Quicker acceleration"]:["Motors","More power and top speed"]),ke("part"+c,`<div><div class="heading">${l}</div><div class="sub">${h}</div><div class="tiers">${[1,2,3].map(d=>'<i class="'+(u>=d?"on":"")+'"></i>').join("")}</div></div>${u===3?'<b class="small good">Max</b>':ls(f)}`,"part",u===3?"disabled":"")}).join(""),s='<div class="vehiclebox">'+a+'<div class="foot">Installed upgrades &nbsp; '+i.reduce((c,l)=>c+l,0)+" / "+Ho.length*3+"</div></div>";Rh.innerHTML=o+'<main class="panel">'+n+"</main>"+s+`<footer><div class="row">${he.touch?"Swipe to rotate":'<span class="key">Drag</span> Rotate car &nbsp; <span class="key">C</span> Controls'}</div><span>${md?"":"Session only"}</span></footer>`,Rh.hidden=!1,Gi=-1}function ci(i,e,t){$t=t,ll.hidden=!1,Gi=-1,ll.innerHTML=`<div class="dialog"><div class="split"><h2>${i}</h2>${t==="results"?"":ke("close","\xD7","icon",'aria-label="Close"')}</div>${e}</div>`}function kr(){$t="",ll.hidden=!0,ll.innerHTML="",Gi=-1}// Circuit coordinates never change during a race. Retain the precise vector path,
// including both strokes, and redraw only the markers from live race positions.
const circuitMaps=new WeakMap();
function rg(canvas,zone,state=null) {
  const ctx=canvas.getContext('2d'), width=canvas.width, height=canvas.height;
  const track=state?me.path:Ls(zone,false);
  let map=circuitMaps.get(track);
  if(!map||map.width!==width||map.height!==height){
    const x=track.table.map(point=>point.x), z=track.table.map(point=>point.z);
    const minX=Math.min(...x),maxX=Math.max(...x),minZ=Math.min(...z),maxZ=Math.max(...z);
    const cx=(minX+maxX)/2,cz=(minZ+maxZ)/2;
    const scale=Math.min(width/(maxX-minX),height/(maxZ-minZ))*.864;
    const project=point=>[width*.5+(point.x-cx)*scale,height*.5+(point.z-cz)*scale];
    const path=new Path2D();
    for(let index=0;index<track.table.length;index+=4)path.lineTo(...project(track.table[index]));
    path.closePath();
    map={width,height,path,project};
    circuitMaps.set(track,map);
  }
  ctx.clearRect(0,0,width,height);
  ctx.lineJoin='round';
  ctx.strokeStyle='#080a10bc';
  ctx.lineWidth=width*.055;
  ctx.stroke(map.path);
  ctx.strokeStyle=state?'#f3f5fbdf':'#d2ff29';
  ctx.lineWidth=width*.027;
  ctx.stroke(map.path);
  if(!state)return;
  function dot(distance,size,color){
    ctx.beginPath();
    ctx.arc(...map.project(track.at(distance)),width*size,0,tt*2);
    ctx.fillStyle=color;
    ctx.fill();
    ctx.strokeStyle='#111';
    ctx.lineWidth=width*.007;
    ctx.stroke();
  }
  for(const rival of me.opponents)if(!rival.out)dot(rival.s,rival.traffic?.011:.019,rival.traffic?'#aaa':'#eee');
  dot(0,.02,'#10141b');
  dot(state.s,.037,'#d2ff29');
}

function Oy(){ci(ht?"Start region":"Select circuit",`<p>${ht?"Drive until your car breaks down. Earn 930 CR per km and 120 CR for each close pass. Regions change every 1.8 km.":"Unlock regions with distance driven in either mode. Win races for the biggest payout."}</p>
 <div class="split small"><span>Career distance</span><span class="good">${Dn(he.total)}</span></div>`+sn.map((i,e)=>{let t=he.total<Qa[e];return ke("track"+e,`<canvas id="c${e}" width=164 height=140></canvas><div class="info"><div class="heading">${ht?i.name:i.circuit}</div><div class="sub">${ht?i.time:i.name+" \xB7 "+Dn(Ls(e,!1).len)}</div></div><div class="small">${t?"At "+Dn(Qa[e]):ht?"Open":qi(Zf[e]*js(je[he.id]))+" CR"}</div>`,"card "+((ht?sr:Ai)===e?"selected":""),t?"disabled":"")}).join(""),"tracks"),sn.forEach((i,e)=>rg(wt("c"+e),e))}var At=(i,e)=>`<div class="split setting"><span>${i}</span><strong>${e}</strong></div>`;function rl(){let i=(e,t)=>ke(e,t,"switch");ci("Settings",At("Sound",i("sound",he.sound?"On":"Off"))+At("Graphics",i("quality",["Performance","High","Ultra"][he.quality]))+At("Camera",i("camera",["Chase","Wide chase","Hood"][he.cam]))+At("Touch controls",i("touch",he.touch?"On":"Off"))+At("Touch steering",i("steer",["Drag","Tilt","Buttons"][he.steer]))+At("Steering sensitivity",i("sens",["Low","Medium","High"][he.sens]))+At("Career distance",Dn(he.total))+At("Longest run",Dn(he.best))+At("Version","1.10.0")+"<p>Choose difficulty in each mission to adjust rewards, opponents, timers and targets. Clean means no impacts or resets. Perfect requires a clean win on Hard or Extreme. Each bonus pays once. Graphics changes apply on the next event. Progress saves in this browser.</p>"+ke("controls","Driving controls","secondary")+ke("full","Toggle fullscreen","secondary"),"options")}function By(){ci("Controls","<p>Use gentle steering on bends. Brake before a corner. Tap the handbrake while turning above 30 km/h. Hold gas to sustain the drift and countersteer to catch it. Install Nitro under Power, then hold boost with gas. Drifting refills it faster. Slide at speed for 8 m or more and straighten out cleanly to earn credits. Close passes in free roam earn 120 CR.</p><p><b>Open World</b> \xB7 Hold brake after stopping to reverse. Use M for the map, E for street races and R to reset. On a controller use D-pad up, A and D-pad down.</p>"+[["Accelerate","W / \u2191","RT"],["Brake","S / \u2193","LT"],["Steer","A D / \u2190 \u2192","Left stick"],["Handbrake","Space","X"],["Nitro","Shift","RB"],["Camera","V","Y"],["Pause","Esc / P","Menu"],["Select","Enter","A"],["Back","Esc","B"]].map(([i,e,t])=>At(i,e+" &nbsp; / &nbsp; "+t)).join("")+"<p>On touchscreens, hold GAS and drag your left thumb sideways to steer. The further you drag, the more the car turns. Settings can switch to tilt steering or the classic arrow buttons and change sensitivity. Use landscape orientation for the widest view.</p>","controls")}function tg(){me&&(Ei=!0,tr(null),rr()),ci("Street races","<p>Race three rivals through the blue gates. Pick an event to "+(me?"start from its grid.":"see it on the Play screen.")+"</p>"+ke("event-1",'<div class="info"><div class="heading">Free roam</div><div class="sub">Explore 11 districts \xB7 Two-way traffic</div></div><b>\u25C7</b>',"card "+(jn<0?"selected":""))+Ln.map((i,e)=>ke("event"+e,'<div class="info"><div class="heading">'+i.name+'</div><div class="sub">'+Dn(i.length)+" \xB7 "+No(i.gates[0]).name+" \u2192 "+No(i.gates.at(-1)).name+(he.streetTimes[e]?" \xB7 Best "+Xi(he.streetTimes[e]):"")+'</div></div><b class="good">'+qi(i.reward*js(je[he.id]))+" CR</b>","card "+(e===jn?"selected":""))).join(""),"events")}function zy(){Ei=!0,tr(null),rr(),ci("World map",'<canvas id="fullmap" width="848" height="842"></canvas><p>'+(me.event?me.event.name+" \xB7 Follow the blue line to the next gate.":"Choose a district for directions. Green markers show race starts. Brown roads are dirt trails.")+"</p>"+(me.event?"":'<div class="targets">'+Ks.map(t=>ke("gps-"+t.id,t.name,"switch")).join("")+"</div>"+(me.target()?ke("gps-clear","Clear route","secondary"):""))+ke("resume","Resume","action"),"map");let i=wt("fullmap"),e=od(i,me,me.event,!0);me.event||(i.onclick=t=>{let n=i.getBoundingClientRect(),s=(t.clientX-n.left)*i.width/n.width,r=(t.clientY-n.top)*i.height/n.height,o=c=>Math.hypot(s-e(c)[0],r-e(c)[1]),a=Ks.reduce((c,l)=>o(c)<o(l)?c:l);o(a)<111&&dn("gps-"+a.id)})}function og(){return Ln.findIndex(i=>qt(me.state,i.origin)<19)}function dn(i){var e;if(ir.hidden&&canyonAction(i))return;
 if(ir.hidden&&!me&&$t==="career"&&/^difficulty[0-3]$/.test(i)){
   const scroll=ll.querySelector('.dialog').scrollTop;
   chooseDifficulty(he,Ns,+i.at(-1));
   Hi();
   al();
   ll.querySelector('.dialog').scrollTop=scroll;
   return;
 }
 if(ir.hidden&&/^stage[012]$/.test(i)&&$t==="career"){
   const group=Ds[Ns.chapter].slice(+i.slice(5)*5,+i.slice(5)*5+5);
   al(group.find(item=>qo(Fs,item)&&!Fs[item.id]?.win)||group[0]);
   return;
 }if(!(!i||!ir.hidden)){if(il(he.sound),he.sound&&Us(590,.043),["drive","garage","parts"].includes(i)&&(Ti=i,ft=he.id,Hn()),["endless","race","city"].includes(i)&&(kt=i==="city",ht=i==="endless",Hn()),i==="career"&&al(),/^chapter\d+$/.test(i)){let t=+i.slice(7),n=Fr(Fs);al(n.chapter===t?n:Ds[t].find(s=>!Fs[s.id]?.win)||Ds[t][0])}if(/^entry\d+$/.test(i)&&al(os[+i.slice(5)]),i==="careerStart"&&Dy(),i==="continueCareer"&&(Ns=Fr(Fs),Eh()),i==="events"&&tg(),i==="map"&&zy(),i==="reset"&&(me.reset(),Ei&&ol(),Kn("Back on the road")),i.startsWith("gps-")){let t=Ks.find(n=>n.id===i.slice(4));me.setGoal(t),ol(),Kn(t?"Route set \xB7 "+t.name:"Route cleared")}if(i==="street"){let t=og();t<0?tg():dn("event"+t)}if(/^event-?\d+$/.test(i)){let t=Number(i.slice(5));if(me&&jn===-1&&t===-1)return ol();me&&t===-1&&(cd={x:me.state.x,z:me.state.z,h:me.state.h}),jn=t,me?fd():(kr(),Hn())}if(i==="options"&&rl(),i==="controls"&&By(),i==="tracks"&&Oy(),i.startsWith("track")&&i!=="tracks"&&(ht?sr=+i.at(-1):Ai=+i.at(-1),kr(),Hn()),i==="catalog"&&(Yo=-2,Fy()),/^show\d+$/.test(i)&&Ps.includes(+i.slice(4))&&(kr(),ft=+i.slice(4),Hn()),(i==="prev"||i==="next")&&(ft=Ps[Tt(Ps.indexOf(ft)+(i==="prev"?-1:1),Ps.length)],Hn()),i.startsWith("paint")&&ph(ft)&&(he.paint[ft]=+i.slice(5),Hi(),Hn()),i==="buy"){if(!Ps.includes(ft)||!ph(ft))return;let t=purchaseCost(ft);if(t>he.money)return Kn("Earn "+qi(t-he.money)+" more CR to buy this car");he.money-=t,he.id=ft,(e=he.levels)[ft]??(e[ft]=[0,0,0,0]),Hi(),Hn(),Kn(je[ft].name+" equipped")}if(/^group[0-2]$/.test(i)&&(ad=+i.at(-1),Hn()),/^part\d/.test(i)){let t=+i.slice(4),n=he.levels[ft][t]||0,s=$f(ft,t,n);if(t===11&&!he.levels[ft][4])return Kn("Install Nitro in Power first");if(n>=3)return;if(he.money<s)return Kn("You need "+qi(s-he.money)+" more CR");he.money-=s,he.levels[ft][t]=n+1,Hi(),Hn(),Kn(Ho[t][0]+" \xB7 Stage "+(n+1)+" installed")}i==="sound"&&(he.sound=!he.sound,il(he.sound),Hi(),rl()),i==="quality"&&(he.quality=(he.quality+1)%3,Hi(),xd(),rl()),i==="camera"&&(he.cam=(he.cam+1)%3,Hi(),$t==="options"?rl():Kn(["Chase","Wide chase","Hood"][he.cam])),i==="touch"&&(he.touch=!he.touch,Hi(),me?hg():Hn(),rl()),i==="steer"&&(he.steer=(he.steer+1)%3,he.steer===1&&TouchCtl.tilt(!0),Hi(),me&&hg(),rl()),i==="sens"&&(he.sens=(he.sens+1)%3,Hi(),rl()),i==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>Kn("Fullscreen unavailable"))),(i==="start"||i==="retry")&&fd(),i==="pause"&&Lh(),i==="resume"&&ol(),i==="bank"&&cg(!0),i==="exit"&&Eh(),i==="close"&&($t==="pause"||($t==="map"||$t==="events")&&me?ol():$t==="results"?Eh():Ei?Lh():kr())}}document.addEventListener("pointerdown",()=>il(he.sound),{once:!0});document.addEventListener("click",i=>{he.steer===1&&he.touch&&TouchCtl.tilt(!1);let e=i.target.closest("button[data-do]");e&&!e.disabled&&(e.blur(),dn(e.dataset.do))});var vd,Os,_d=0,Ph=0,hl=-1,Th=0,Ah=0;function ag(){Mn&&(bn.root.removeFromParent(),Vr.forEach(i=>i.root.removeFromParent()),Mn.destroy(),Mn=null,gd=null)}function lg(){ag(),bn&&(Lr(bn.root),bn=null);for(let i of Vr)Lr(i.root);Vr=[],me=null}function ky(){ag();Os=me.zone();if(me.canyon){Wn.far=me.world.region?11500:3200;Wn.updateProjectionMatrix();li.toneMappingExposure=.97;Mn=canyonScene(me,bn);return;}Wn.far=kt?3600:2250,Wn.updateProjectionMatrix(),Mn=Vm(li,kt?Fm:me.path,Os,he.quality===0),kt&&(gd=eg(Mn.scene,me),hd=1),Mn.scene.add(bn.root),vd=Ym(Mn.scene,bn,me.car,Je?.loan??he.id),Vr.forEach(i=>Mn.scene.add(i.root)),li.toneMappingExposure=Os===3?1.29:1.007,_d=me.state.clock+2.4}function fd(){clearTimeout(ld),wt("toast").hidden=!0,kr(),tr(null),lg(),Ei=!1,Ih=!1,rr(),ir.hidden=!1,Rh.hidden=Gn.hidden=cs.hidden=!0;let i=kt?3:ht?sr:Ai;wt("loading").textContent="Loading "+(canyonLaunch?(frontierChoice?.name||"Red Canyon"):Je?.name||sn[i].name),requestAnimationFrame(()=>requestAnimationFrame(async()=>{let e=Je?.loan??he.id,t=Je?bh(Je,he):Go(e,he.levels[e]),n=canyonLaunch?canyonDrive(t,canyonStart,canyonKit,frontierChoice):Je?Wm(Je,t):kt?_h(jn,t,cd):vh(i,ht,t,sr),s=new Set(n.opponents.map(r=>r.id));if(kt&&!canyonLaunch)for(let r of[0,1,6,7])s.add(r);if(n.canyon)for(const id of expeditionModels)s.add(id);try{await Promise.all([Ka(e),...Array.from(s,r=>Ka(r,!0)),n.canyon?prepareExpedition(n,he.quality):null])}catch{ir.hidden=!0,Eh(),Kn("Could not load the grid");return}me=n,cd=null,bn=Ur(e,he.paint[e],!1,!0),Vr=me.opponents.map(r=>Ur(r.id,r.color,!0)),ky(),hg(),hl=-1,Ah=me.state.x,Th=0,as={roll:0,rollV:0,pitch:0,pitchV:0,speed:0,load:0,sway:0,gear:1,kick:0},fg(0),ir.hidden=!0,Ph=performance.now()}))}function Eh(){if(canyonLaunch){({kt,ht,jn}=canyonLaunch);canyonLaunch=null}if(kr(),tr(null),rr(),Ei=!1,lg(),li.toneMappingExposure=1.04,Je){({open:kt,eventId:jn,endless:ht,circuit:Ai,region:sr}=ud),Je=null,ud=null,Gn.hidden=cs.hidden=!0,Ti="drive",Hn(),al();return}Gn.hidden=cs.hidden=!0,Ti="drive",Hn()}function Lh(){if(!(!me||Ih)){if(Ei=!0,tr(null),rr(),Je)return ci(Je.name,"<p>"+el(Je,me.car)+"</p>"+ke("resume","Resume","action")+(kt?ke("map","World map","secondary")+ke("reset","Reset car","secondary"):"")+ke("retry","Restart event","secondary")+ke("options","Settings","secondary")+ke("exit","Chapter events","secondary"),"pause");if(me.canyon)return ci(me.world.region?.name||"Red Canyon",At("Distance",Dn(me.state.distance))+ke("resume","Resume","action")+ke("map","Map & travel","secondary")+ke("reset","Reset car","secondary")+ke("options","Settings","secondary")+ke("exit","Back to menu","secondary"),"pause");if(kt)return ci("Paused","<p>"+(me.event?.name||"Free roam")+" \xB7 "+Dn(me.state.distance)+"</p>"+ke("resume","Resume","action")+ke("map","World map","secondary")+ke("reset","Reset car","secondary")+(me.event?ke("retry","Restart race","secondary")+ke("event-1","Leave race & free roam","secondary"):ke("events","Street races","secondary"))+ke("options","Settings","secondary")+ke("exit","Back to menu","secondary"),"pause");ci("Paused","<p>"+sn[Os].name+" &nbsp; / &nbsp; "+Dn(me.state.distance)+"</p>"+ke("resume","Resume","action")+ke("options","Settings","secondary")+ke("controls","Controls","secondary")+(ht?ke("bank","End run & collect "+qi(me.state.money)+" CR","secondary"):ke("retry","Restart race","secondary")+ke("exit","Quit race","secondary")),"pause")}}function ol(){rr(),kr(),Ei=!1,Ph=performance.now()}function cg(i=!1){if(Ih)return;if(Ih=!0,Ei=!0,rr(),tr(null),Je)return Uy();let e=me.state,t=he.total;if(he.total+=e.distance,he.money+=e.money,!ht&&e.place===1&&Ly(kt?"street":"circuit",kt?jn:Ai),kt){he.streetTimes[jn]=Math.min(e.clock,he.streetTimes[jn]||1/0),Hi(),ci(["","Victory","2nd place","3rd place","4th place"][e.place],"<p>"+me.event.name+" \xB7 "+je[he.id].name+"</p>"+At("Race time",Xi(e.clock))+At("Best time",Xi(he.streetTimes[jn]))+At("Credits earned",ls(e.money))+At("Balance",ls(he.money))+ke("event-1",Ko("Keep exploring"),"action")+ke("retry","Race again","secondary")+ke("exit","Back to menu","secondary"),"results"),Us(820,.32);return}ht?he.best=Math.max(e.distance,he.best):he.times[Ai]=Math.min(e.clock,he.times[Ai]||1/0),Hi();let n=sn.filter((s,r)=>Qa[r]>t&&Qa[r]<=he.total).map(s=>'<p class="good">Unlocked \xB7 '+s.name+"</p>").join("");ci(ht?i?"Run complete":"Breakdown":["","Victory","2nd place","3rd place","4th place","5th place","6th place"][e.place],"<p>"+sn[Os].name+" \xB7 "+je[he.id].name+"</p>"+At("Distance",Dn(e.distance))+(ht?At("Close passes",e.bonus/120)+At("Best run",Dn(he.best)):At("Race time",Xi(e.clock))+At("Fastest lap",Xi(Math.min(...e.lapTimes)))+At("Best time",Xi(he.times[Ai])))+At("Credits earned",ls(e.money))+At("Balance",ls(he.money))+n+ke("retry",Ko(ht?"Drive again":"Race again"),"action")+ke("exit","Back to menu","secondary"),"results"),Us(820,.32)}function hg(){if(Gn.hidden=!1,Gn.style.boxShadow="none",Gn.className=he.touch?"touch":"",Gn.innerHTML=`
 <div class="topleft"><div class="label">${ht?"Distance":"Position"}</div><div id="rank" class="num"></div><div class="metric accent" id="lap"></div></div>
 <div class="topright"><div class="label">${ht?"Run earnings":"Race time"}</div><div class="num" id="clock"></div><div class="metric" id="region"></div></div>
 <div class="viewtools row">${ke("pause","\u2161","icon",'aria-label="Pause"')}${ke("camera","\u25C9","icon",'aria-label="Camera"')}</div>
 <div class="center"><div id="cue"></div><div id="message"></div></div>
 <div class="bottomleft">${ht?"":'<canvas id="map" width=320 height=320></canvas>'}</div>
 <div class="bottomright"><div id="slideReadout"></div>${me.car.tank?'<div id="charge"><span>N\u2082O</span><i><b></b></i><strong></strong></div>':""}<div class="cluster"><div class="dial"><span id="gear"></span><div class="big" id="speed"></div><span>KM/H</span></div><div class="rev"><div id="rpm"></div></div><div class="revLabel"><span>${Js(me.car)?"MOTOR":"RPM \xD7 1000"}</span><b id="revNum"></b></div></div><div class="label" id="condition" style="margin-top:.75em"></div></div>`,cs.hidden=!he.touch,kt&&(Gn.classList.add("open"),Gn.querySelector(".topleft .label").textContent=me.event?"Position":"Free roam",Gn.querySelector(".topright .label").textContent=me.event?"Race time":"Distance",Gn.querySelector(".viewtools").insertAdjacentHTML("beforeend",ke("map","Map","streetBtn")+(me.event?"":ke("street","Races","streetBtn"))+ke("reset","\u21BB","icon",'aria-label="Reset car"')),wt("map").width=wt("map").height=360),Je){let i=isTimed(Je);Gn.querySelector(".topleft .label").textContent=i?"Gates":ht?"To finish":"Position",Gn.querySelector(".topright .label").textContent=i||ht?"Time left":"Race time"}cs.innerHTML=(he.steer===2?'<div class="row"><button data-key="left">\u25C0</button><button data-key="right">\u25B6</button></div>':TouchCtl.html())+'<div class="row">'+(me.car.tank?'<button data-key="nitro">N\u2082O</button>':"")+'<button data-key="hand">DRIFT</button><button data-key="brake">BRAKE</button><button data-key="gas">GAS</button></div>',TouchCtl.rebuilt();if(me.canyon){
  Gn.querySelector(".topleft .label").textContent="Terrain";
  Gn.querySelector(".topright .label").textContent="Elevation";
  const shop=Gn.querySelector("[data-do=street]");shop.id="pitService";shop.textContent="Tires";shop.hidden=true;
}}function St(i,e){let t=wt(i);t.textContent!==e&&(t.textContent=e)}function ug(i){let{left:e,notice:t,field:n}=me.status(i),s=isTimed(Je),r=Je.rivals===1?me.opponents[0].s-i.s:null,o=r!=null?(r>0?"Behind ":"Ahead ")+Math.round(Math.abs(r))+" m":Je.knock?"Last out each lap":yh[Je.format];s||ht?(St("clock",Xi(Math.max(0,e))),wt("clock").style.color=e<6?"#ff754c":"",St("region",Je.name),St("rank",s?Math.min(i.gate-1,Je.street.gates.length-1)+" / "+(Je.street.gates.length-1):Dn(Math.max(0,Je.meters-i.distance))),St("lap",s?Je.format==="drift"?"Drift "+i.skills.total+" / "+Je.goalPoints:yh[Je.format]:Je.passes?"Passes "+i.bonus/120+" / "+Je.passes:"Car "+Math.ceil(i.condition*100)+"%")):(St("rank",i.place+" / "+n),kt||St("lap","Lap "+i.lap+" / "+Je.laps),St("region",o)),St("condition",ht?"Hits "+i.count+" / "+Je.impacts:i.count||i.reset?"Impacts "+i.count+" \xB7 Resets "+(i.reset||0):"Clean run"),i.clock<0?St("message",ht?Je.passes?"Make "+Je.passes+" close passes":"Survive the traffic":s?Je.format==="rush"?"Gates add time":Je.format==="drift"?"Bank "+Je.goalPoints+" drift points":Je.format==="delivery"?"No impacts or resets":"Beat the clock":o):t&&!i.warn&&!wt("message").textContent.startsWith("Brake")?St("message",t):ht&&i.close&&i.smack<.27&&St("message","Close pass")}function updateNitroLabel(container,seconds){
  const label=container.querySelector("strong"),text=seconds.toFixed(1)+"s";
  if(label.textContent!==text)label.textContent=text;
}
function Vy(i){let e=i.v*3.6/me.car.speed,t=Js(me.car),n=t?pe(e):.12+.88*pe(e*5.65/as.gear);wt("rpm").style.clipPath="inset(0 "+(1-n)*100+"% 0 0)",St("revNum",t?Math.round(100*n)+"%":(8*n).toFixed(1)),bn.damage(i),Gn.style.boxShadow=i.smack>.04?"inset 0 0 9vw rgba(255,49,13,"+i.smack*.78+")":"none",St("slideReadout",i.skills.timer>0?i.skills.label:i.meters>2?"DRIFT  "+Math.floor(i.meters)+" M":"");let s=wt("charge");s&&(s.querySelector("b").style.transform="scaleX("+i.nitro/me.car.tank+")",updateNitroLabel(s,i.nitro),s.classList.toggle("burn",i.boost>.2))}function Hy(i,e){let t=i.clock,n=Js(me.car)?"D":Math.min(6,1+Math.floor(5.65*e));St("gear",String(n)),St("speed",String(Math.round(i.v*3.6))),St("rank",ht?Dn(i.distance):i.place+" / 6"),St("lap",ht?"Car  "+Math.ceil(i.condition*100)+"%":"Lap "+i.lap+" / 2"),wt("lap").style.color=ht&&i.condition<.35?"#ff6440":"",St("region",sn[Os].name),St("clock",ht?qi(i.money)+" CR":Xi(Math.max(0,t))),St("condition",ht?i.count+" impacts":Dn(i.distance));let s=t<0?Math.ceil(-t):t<.78?"GO":"";s!==hl&&(s&&Us(s==="GO"?960:540,.23),hl=s,St("cue",String(s)));let r=t<-.1?he.touch?"Hold gas to launch":"Accelerate  \xB7  W / \u2191 / RT":t<_d?sn[Os].name:i.smack>.27?"Impact":i.close?"Close pass   +120 CR":i.warn?i.warn>0?"Brake   \u21B1":"\u21B0   Brake":"";St("message",r),wt("message").style.color=i.warn||i.smack>.27?"#ff6544":"",ht||rg(wt("map"),Ai,i),Je&&ug(i)}function Gy(i){let e=me.state,t=me.event,n=e.v*3.6/me.car.speed,{p:s,nav:r}=gd(Wn,bn,Vr,he.cam,i,nr,as),o=Mn.update(Wn,s,e.s,e.x,e.s,nr,e.braking);vd(e,i,bn.root,!1,0,Mn.rain,as.kick),sg(Mn.scene,Wn,o,e.v,he.quality,Mn.rain,nr),St("gear",e.reverse?"R":Js(me.car)?"D":String(Math.min(6,1+Math.floor(5.65*n)))),St("speed",String(Math.round(e.v*3.6))),St("rank",t?e.place+" / 4":No(e).name),St("lap",t?"Gate "+Math.min(e.gate,t.gates.length-1)+" / "+(t.gates.length-1):me.target()?"To "+me.target().name:["North","NE","East","SE","South","SW","West","NW"][Tt(Math.round(e.h*4/tt),8)]),St("clock",t?Xi(Math.max(0,e.clock)):Dn(e.distance)),St("region",t?t.name:e.skills.total?"+"+qi(e.skills.total)+" CR":"Open world"),St("condition",he.touch?"Hold brake to reverse":"M Map \xB7 R Reset");let a=t?e.clock<0?Math.ceil(-e.clock):e.clock<.69?"GO":"":"";a!==hl&&(a&&Us(810,.12),St("cue",String(a)),hl=a),e.gate!==hd&&(Us(980,.09),hd=e.gate);let c=t?-1:og();if(!t){const button=Gn.querySelector("[data-do=street]"),text=c<0?"Races":"Start race";if(button.textContent!==text)button.textContent=text;}let l=t?e.clock<0?"Follow the blue gates":r:c>=0?(he.touch?"Start race":"E to race")+" \xB7 "+Ln[c].name:r||(e.clock<6?he.touch?"Map for routes \xB7 Races for events":"M  Map   \xB7   E  Street races   \xB7   Hold S to reverse":"");!t&&me.target()&&qt(e,me.target())<14&&(Kn("Arrived \xB7 "+me.target().name),me.setGoal(null)),St("message",l),wt("message").style.color=l.startsWith("Brake")?"#ff845a":"",od(wt("map"),me,t),Je&&ug(e)}var as;function Wy(i,e){let t=as,n=Math.min(6,1+Math.floor(i.v*3.6/me.car.speed*5.65));n>t.gear&&!Js(me.car)&&i.accel>0&&(t.kick=1);let s=me.car.response||1;for(let r=e;r>0;r-=.01){let o=Math.min(r,.01);t.rollV+=o*(184*s*(i.turn*.061/s-t.roll)-19*t.rollV),t.pitchV+=o*(196*s*(pe(i.accel*.005,-.061,.047)/s-t.pitch)-18*t.pitchV),t.roll+=o*t.rollV,t.pitch+=o*t.pitchV}bn.body.rotation.z=t.roll,bn.body.rotation.x=t.pitch,bn.body.position.y=.005*Math.sin(i.distance*1.75)*pe(i.v/18)-.016*t.kick,t.gear=n,t.kick*=Math.exp(-e*12),t.load=nt(t.load,pe(i.accel/10,-1,1),1-Math.exp(-e*6)),t.sway=nt(t.sway,i.turn*pe(i.v/22),1-Math.exp(-e*5)),t.speed=nt(t.speed,pe(i.v/69),1-Math.exp(-e*5)),t.lag=.55*t.load-.16*t.kick,t.fov=13*t.speed+4.5*i.boost-.76*t.kick}function fg(i,e=me.state){if(!Mn)return;Wy(e,i);Vy(e);if(me.canyon)return Mn.render(i);if(kt)return Gy(i);let t=e.v*3.6/me.car.speed,n=me.path,s=ht?Tt(e.s,Vo):e.s,r=n.at(s,e.x);Ja(bn.root,r,.012,e.yaw),bn.tail.emissive.setRGB(e.braking?9:2.5,e.braking?.106:.012,.01);for(let m of bn.wheels)m.rotation.order="YXZ",m.rotation.x-=e.v*i/me.car.z[9],m.position.z<0&&(m.rotation.y=-e.wheelAngle);for(let[m,p]of me.opponents.entries()){let M=Vr[m],y=me.gap(p);if(M.root.visible=!p.out&&y>-11&&y<(he.quality?355:205),!M.root.visible)continue;let b=n.at(s+y,p.x);Ja(M.root,b,.011,(p.yaw||0)+Math.atan2(p.lat,p.v+5)),M.tail.emissive.setRGB(p.braking?7:1.62,p.braking?.09:.009,.015);for(let A of M.wheels)A.rotation.x-=i*p.v/je[p.id].z[9]}let o=he.cam,a=o===2,c=o===1,l=e.smack*.102,h=a?-1.03:(c?8.35:6.47)+as.lag;Th=nt(Th,e.yaw,1-Math.exp(-i*6.4)),Ah=nt(Ah,e.x,1-Math.exp(-i*13));let u=pe(Th*.56,-.28,.28),f=n.at(s-h*Math.cos(u),pe(Ah-.39*as.sway-h*Math.sin(u),-n.width+.35,n.width-.35)),d=12+t*4,g=n.at(s+d,e.x+d*Math.sin(u)*.68);if(a){let m=r.h+e.yaw;f={x:r.x+Math.sin(m),y:r.y+r.g,z:r.z-Math.cos(m)},g={x:f.x+18*Math.sin(m),y:f.y+18*r.g,z:f.z-18*Math.cos(m)}}Wn.position.set(f.x+l*Math.sin(nr*119),f.y+(a?me.car.z[4]-.129:c?3.48:2.49)+l*Math.cos(nr*121),f.z),Wn.lookAt(g.x,g.y+(a?.49:.31),g.z),Wn.rotateZ(-as.sway*.031),Wn.fov=(a?68:c?65:59)+as.fov+pe(1.27-Wn.aspect)*21,Wn.updateProjectionMatrix();let x=Mn.update(Wn,r,s,e.x,e.s,nr,e.braking,e.yaw);vd({...e,s},i,bn.root,ht,Vo,Mn.rain,as.kick),sg(Mn.scene,Wn,x,e.v,he.quality,Mn.rain,nr),Hy(e,t)}var Dh=new Set,ul=new Map;function rr(){Wi=null,Dh.clear(),ul.clear(),TouchCtl?.clear(),cs.querySelectorAll(".held").forEach(i=>i.classList.remove("held"))}$o.addEventListener("pointerdown",i=>{me||$t||Wi||!i.isPrimary||i.button!==0||(Wi={id:i.pointerId,x:i.clientX,y:i.clientY},$o.setPointerCapture(i.pointerId))});$o.addEventListener("pointermove",i=>{if(Wi?.id!==i.pointerId||$t||me)return;let e=pe(6.6/innerWidth,.003,.009);cl.spin((Wi.x-i.clientX)*e,(i.clientY-Wi.y)*e*.54),Wi.x=i.clientX,Wi.y=i.clientY,Zo=!0});$o.onpointerup=$o.onpointercancel=$o.onlostpointercapture=i=>{Wi?.id===i.pointerId&&(Wi=null)};var TouchCtl=(()=>{
 // Every finger on the touch pad, keyed "t"+touch id (touch events) or "p"+pointer id (mouse/pen).
 // {kind:"key",el} holds a pad button; {kind:"steer",ax,x} drags the steering zone.
 const T=new Map(),hasTouch="ontouchstart" in window;
 let tiltOn=!1,tiltAsked=!1,tiltVal=0,tiltAt=0;
 const lock=()=>[24,18,13][he.sens??1],range=()=>innerWidth*[.13,.095,.07][he.sens??1],
 active=()=>!!me&&!cs.hidden&&!$t,
 zone=()=>cs.querySelector(".steer"),
 keyOf=el=>el?.closest?.("#pad [data-key]")||null,
 keyAt=(x,y)=>keyOf(document.elementFromPoint(x,y));
 function inSteer(x,y,target){
  let z=zone();
  if(!z||he.steer===2)return!1;
  if(target?.closest?.("#pad .steer"))return!0;
  let r=z.getBoundingClientRect();
  return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom
 }
 function dragValue(){
  for(let s of T.values())if(s.kind==="steer"){
   let v=pe((s.x-s.ax)/range(),-1,1),a=Math.abs(v);
   return a<.05?0:Math.sign(v)*(a-.05)/.95
  }
  return null
 }
 function draw(){
  let z=zone();if(!z)return;
  let s=[...T.values()].find(s=>s.kind==="steer"),track=z.querySelector(".track"),knob=z.querySelector(".track i");
  if(!track||!knob)return;
  let v=s?dragValue():tiltLive()?tiltVal:0;
  z.classList.toggle("on",!!s);
  if(s){let r=z.getBoundingClientRect(),hw=track.offsetWidth/2;track.style.left=pe(s.ax-r.left,hw,r.width-hw)+"px",track.style.top=s.y0-r.top+"px"}
  else track.style.left=track.style.top="";
  knob.style.transform="translateX("+(v*(track.offsetWidth-knob.offsetWidth)/2).toFixed(1)+"px)"
 }
 function sync(){
  ul.clear();
  for(let[id,s]of T)s.kind==="key"&&s.el.isConnected&&ul.set(id,s.el);
  let held=new Set(ul.values());
  cs.querySelectorAll("[data-key]").forEach(b=>b.classList.toggle("held",held.has(b)));
  draw()
 }
 function start(id,x,y,target){
  if(!active())return!1;
  let k=keyOf(target)||keyAt(x,y);
  if(k)return il(he.sound),T.set(id,{kind:"key",el:k}),sync(),!0;
  if(inSteer(x,y,target)&&![...T.values()].some(s=>s.kind==="steer"))return il(he.sound),T.set(id,{kind:"steer",ax:x,x,y0:y}),sync(),!0;
  return!1
 }
 function move(id,x,y){
  let s=T.get(id);if(!s)return;
  if(s.kind==="steer"){
   // The anchor follows the finger past full lock, so reversing the drag answers at once.
   let R=range();s.x=x,x-s.ax>R&&(s.ax=x-R),s.ax-x>R&&(s.ax=x+R),draw();return
  }
  let k=keyAt(x,y);k&&k!==s.el&&(s.el=k,sync())
 }
 function end(id){T.delete(id)&&sync()}
 function clear(){T.clear(),sync()}
 // A touch list names every finger still down. Anything missing from it was released,
 // even if the phone never sent its end event, so a lost release cannot leave a button held.
 function prune(e){
  let live=new Set([...e.touches].map(t=>"t"+t.identifier)),gone=!1;
  for(let id of[...T.keys()])id[0]==="t"&&!live.has(id)&&(T.delete(id),gone=!0);
  gone&&sync()
 }
 let opt={passive:!1,capture:!0};
 document.addEventListener("touchstart",e=>{
  prune(e);let mine=!1;
  for(let t of e.changedTouches)start("t"+t.identifier,t.clientX,t.clientY,t.target)&&(mine=!0);
  mine&&e.cancelable&&e.preventDefault()
 },opt);
 document.addEventListener("touchmove",e=>{
  prune(e);let mine=!1;
  for(let t of e.changedTouches)T.has("t"+t.identifier)&&(move("t"+t.identifier,t.clientX,t.clientY),mine=!0);
  mine&&e.cancelable&&e.preventDefault()
 },opt);
 let lift=e=>{for(let t of e.changedTouches)end("t"+t.identifier);prune(e)};
 document.addEventListener("touchend",lift,opt);
 document.addEventListener("touchcancel",lift,opt);
 // Mouse and pen, or touch on browsers without touch events.
 let skip=e=>e.pointerType==="touch"&&hasTouch;
 cs.addEventListener("pointerdown",e=>{skip(e)||e.button>0||start("p"+e.pointerId,e.clientX,e.clientY,e.target)&&e.preventDefault()});
 addEventListener("pointermove",e=>{skip(e)||move("p"+e.pointerId,e.clientX,e.clientY)});
 addEventListener("pointerup",e=>{skip(e)||end("p"+e.pointerId)});
 addEventListener("pointercancel",e=>{skip(e)||end("p"+e.pointerId)});
 addEventListener("pagehide",clear);
 addEventListener("blur",clear);
 document.addEventListener("visibilitychange",()=>document.hidden&&clear());
 // Tilt: the roll of the screen around its own axis, measured against gravity, so the
 // centre is always level whatever angle the device is held back at.
 function onOri(e){
  if(e.beta==null||e.gamma==null)return;
  let b=e.beta*tt/180,g=e.gamma*tt/180,ux=-Math.sin(g)*Math.cos(b),uy=Math.sin(b),
  deg0=screen.orientation?.angle??window.orientation??0,a=(innerWidth>innerHeight&&deg0%180===0?90:deg0)*tt/180,
  sx=ux*Math.cos(a)-uy*Math.sin(a),sy=ux*Math.sin(a)+uy*Math.cos(a),target=0;
  if(Math.hypot(sx,sy)>.25){
   let deg=Math.atan2(-sx,sy)*180/tt,d=Math.abs(deg);
   target=d<1.5?0:Math.sign(deg)*pe((d-1.5)/(lock()-1.5))
  }
  tiltVal+=(target-tiltVal)*.5,tiltAt=performance.now(),T.size||draw()
 }
 function tiltLive(){return he.steer===1&&tiltOn&&performance.now()-tiltAt<1e3}
 function tilt(ask){
  if(tiltOn)return;
  let D=window.DeviceOrientationEvent,go=()=>{tiltOn||(addEventListener("deviceorientation",onOri),tiltOn=!0)};
  if(!D){ask&&Kn("Tilt is not available here \xB7 Drag to steer instead");return}
  if(typeof D.requestPermission!=="function")return go();
  if(!ask&&tiltAsked)return;
  tiltAsked=!0;
  D.requestPermission().then(s=>s==="granted"?go():ask&&Kn("Motion access declined \xB7 Drag to steer instead")).catch(()=>ask&&Kn("Tap again to allow motion access"))
 }
 function html(){
  let t=he.steer===1;
  return'<div class="steer'+(t?" tilt":"")+'"><div class="track"><i></i></div><span>'+(t?"Tilt to steer \xB7 or drag":"Drag to steer")+"</span></div>"
 }
 function rebuilt(){
  for(let[id,s]of[...T])if(s.kind==="key"){let k=cs.querySelector('[data-key="'+s.el.dataset.key+'"]');k?s.el=k:T.delete(id)}
  sync()
 }
 function turn(){
  if(!active())return null;
  let v=dragValue();
  return v!=null?v:tiltLive()?tiltVal:null
 }
 return{html,rebuilt,turn,tilt,clear}
})();window.oncontextmenu=i=>i.preventDefault();function ng(i=1){let e=Array.from(($t?ll:Rh).querySelectorAll("button:enabled"));if(e.length){if(Gi<0&&i===0){let t=e.findIndex(n=>n.dataset.do==="start"||n.classList.contains("action"));Gi=Math.max(0,t)}else Gi=Tt(Gi+i,e.length);e.forEach((t,n)=>t.classList.toggle("focused",n===Gi)),e[Gi].scrollIntoView({block:"nearest"}),i===0&&e[Gi].click()}}function dd(i){if(ir.hidden){if(i==="Escape"||i==="KeyP"){$t?dn("close"):me?dn("pause"):Ti!=="drive"&&dn("drive");return}if(!$t&&me){i==="KeyV"&&dn("camera"),kt&&i==="KeyM"&&dn("map"),kt&&i==="KeyR"&&dn("reset"),kt&&!me.event&&(i==="KeyE"||i==="Enter")&&dn("street");return}if($t==="career"&&["ArrowLeft","ArrowRight","ArrowDown","ArrowUp"].includes(i)){let e={ArrowLeft:-chapterSize,ArrowRight:chapterSize,ArrowDown:1,ArrowUp:-1}[i],
 t=Math.abs(e)===chapterSize?pe(Ns.chapter+Math.sign(e),0,Ds.length-1)*chapterSize+Ns.slot:Ns.chapter*chapterSize+Tt(Ns.slot+e,chapterSize);
al(os[t]);return}if(i==="Enter"){$t==="career"?dn("careerStart"):ng(0);return}!$t&&i==="KeyK"&&dn("career"),!$t&&i==="KeyC"&&dn("controls"),["ArrowRight","ArrowLeft"].includes(i)&&Ti==="garage"&&!$t?dn(i==="ArrowRight"?"next":"prev"):["ArrowDown","ArrowUp","ArrowRight","ArrowLeft"].includes(i)&&ng(i==="ArrowDown"||i==="ArrowRight"?1:-1)}}window.addEventListener("keydown",i=>{if(i.target.matches?.("input,select")&&i.code!=="Escape"){i.code==="Enter"&&i.target.id==="query"&&wt("inventory").querySelector("button")?.click();return}i.metaKey||i.ctrlKey||i.altKey||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter"].includes(i.code)&&i.preventDefault(),i.repeat||(Dh.add(i.code),dd(i.code)))});window.addEventListener("keyup",i=>Dh.delete(i.code));window.addEventListener("blur",()=>{rr(),me&&!Ei&&Lh()});document.addEventListener("visibilitychange",()=>{document.hidden&&me&&!Ei&&Lh()});var ig=[];function qy(i){let e=Array.from(navigator.getGamepads?.()||[]).find(o=>o?.connected),t=e?.axes[0]||0,n=o=>e?.buttons[o]?.value||0,s=[n(9),n(1),n(3),n(0),n(12),n(13),n(14),n(15),n(4),n(5)];s.forEach((o,a)=>{if(!(!o||ig[a])){if(a>=8&&$t==="career"){dd(a===8?"ArrowLeft":"ArrowRight");return}if(a>=8&&!$t&&!me){dn(["drive","garage","parts","career"][Tt(["drive","garage","parts","career"].indexOf(Ti)+(a===9?1:-1),4)]);return}if(kt&&me&&!$t&&a===4)dn("map");else if(kt&&me&&!$t&&a===5)dn("reset");else if(a===0&&me&&$t==="pause")dn("resume");else if(a===0&&!me&&!$t)dn("start");else{if(a===1&&me&&!$t)return;dd(["KeyP","Escape","KeyV","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"][a])}}}),ig=s,e&&!Wi&&!me&&!$t&&Math.abs(e.axes[2])>.23&&(cl.spin(-e.axes[2]*2.16*i,0),Zo=!0);let r=(...o)=>o.some(a=>Dh.has(a)||Array.from(ul.values()).some(c=>c.dataset.key===a));return{nitro:r("ShiftLeft","ShiftRight","nitro")||n(5)>.3,gas:r("KeyW","ArrowUp","gas")?1:n(7),brake:r("KeyS","ArrowDown","brake")?1:n(6),hand:r("Space","hand")||n(2)>.3,turn:r("KeyA","ArrowLeft","left")?-1:r("KeyD","ArrowRight","right")?1:TouchCtl.turn()??Math.sign(t)*pe((Math.abs(t)-.076)/.924)**1.12}}function dg(i){let e=pe((i-Ph)/1e3,0,.1);Ph=i,nr+=e;let t=qy(e);if(me&&!Ei){for(let r=e;r>0;r-=1/120)me.step(Math.min(1/120,r),t);let s=me.state,n=s.skills;n.total>(n.paid||0)&&(he.money+=n.total-(n.paid||0),n.paid=n.total,Hi()),Os!==me.zone()&&(Os=me.zone(),_d=me.state.clock+2.4),fg(e,s);tr(s,s.v*3.6/me.car.speed,t.gas,me.car),(Je?me.result().done:s.done)&&cg()}else!me&&ir.hidden&&Zo&&(Zo=cl.render(e,innerWidth/innerHeight,Ti));requestAnimationFrame(dg)}Ka(he.id).then(()=>{Hn(),ir.hidden=!0,requestAnimationFrame(dg)}).catch(i=>{loading.textContent="Model loading failed. Open in a recent Chrome, Edge or Safari. "+i.message,console.error(i)});})();
