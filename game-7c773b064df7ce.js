(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var rp=0,wu=1,op=2;var Tu=1,cc=2,ts=3,Oi=0,vn=1,Dt=2,Is=0,mr=1,Ps=2,Au=3,Eu=4,ap=5,Zs=100,lp=101,cp=102,hp=103,up=104,fp=200,dp=201,pp=202,mp=203,zl=204,kl=205,gp=206,xp=207,vp=208,_p=209,yp=210,Mp=211,bp=212,Sp=213,wp=214,hc=0,uc=1,fc=2,gr=3,dc=4,pc=5,mc=6,gc=7,Ru=0,Tp=1,Ap=2,Ls=0,Ep=1,Rp=2,Cp=3,xc=4,Ip=5,Pp=6,Lp=7,du="attached",Dp="detached",Cu=300,Er=301,Rr=302,vc=303,_c=304,Ha=306,Ks=1e3,$i=1001,ao=1002,mn=1003,yc=1004;var Cr=1005;var Nn=1006,To=1007;var ri=1008;var _n=1009,Iu=1010,Pu=1011,Ao=1012,Mc=1013,Js=1014,_i=1015,$n=1016,bc=1017,Sc=1018,Eo=1020,Lu=35902,Du=35899,Uu=1021,Nu=1022,oi=1023,lo=1026,Ro=1027,wc=1028,Tc=1029,Fu=1030,Ac=1031;var Ec=1033,Ga=33776,Wa=33777,Xa=33778,qa=33779,Rc=35840,Cc=35841,Ic=35842,Pc=35843,Lc=36196,Dc=37492,Uc=37496,Nc=37808,Fc=37809,Oc=37810,Bc=37811,zc=37812,kc=37813,Vc=37814,Hc=37815,Gc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,$c=37821,Zc=36492,Kc=36494,jc=36495,Jc=36283,Qc=36284,eh=36285,th=36286;var xr=2300,vr=2301,Bl=2302,pu=2400,mu=2401,gu=2402,Up=2500;var Ou=0,Ya=1,Co=2,Np=3200,Fp=3201;var Bu=0,Op=1,Ds="",jt="srgb",gn="srgb-linear",da="linear",Rt="srgb";var pr=7680;var xu=519,Bp=512,zp=513,kp=514,zu=515,Vp=516,Hp=517,Gp=518,Wp=519,Vl=35044,ku=35048;var Vu="300 es",Ni=2e3,pa=2001;var Ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=1234567,ca=Math.PI/180,_r=180/Math.PI;function Fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Hu(i,e){return(i%e+e)%e}function gg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xg(i,e,t){return i!==e?(t-i)/(e-i):0}function ha(i,e,t){return(1-t)*i+t*e}function vg(i,e,t,n){return ha(i,e,1-Math.exp(-t*n))}function _g(i,e=1){return e-Math.abs(Hu(i,e*2)-e)}function yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function bg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sg(i,e){return i+Math.random()*(e-i)}function wg(i){return i*(.5-Math.random())}function Tg(i){i!==void 0&&(bd=i);let e=bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ag(i){return i*ca}function Eg(i){return i*_r}function Rg(i){return(i&i-1)===0&&i!==0}function Cg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ig(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Io={DEG2RAD:ca,RAD2DEG:_r,generateUUID:Fi,clamp:ct,euclideanModulo:Hu,mapLinear:gg,inverseLerp:xg,lerp:ha,damp:vg,pingpong:_g,smoothstep:yg,smootherstep:Mg,randInt:bg,randFloat:Sg,randFloatSpread:wg,seededRandom:Tg,degToRad:Ag,radToDeg:Eg,isPowerOfTwo:Rg,ceilPowerOfTwo:Cg,floorPowerOfTwo:Ig,setQuaternionFromProperEuler:Pg,normalize:Et,denormalize:Ui},Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),w=Math.atan2(A,p*M);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let b=a*M;if(c=c*m+f*b,l=l*m+d*b,h=h*m+g*b,u=u*m+x*b,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oh.copy(this).projectOnVector(e),this.sub(Oh)}reflect(e){return this.sub(Oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new O,Sd=new gi,st=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],y=s[4],b=s[7],A=s[2],w=s[5],T=s[8];return r[0]=o*x+a*M+c*A,r[3]=o*m+a*y+c*w,r[6]=o*p+a*b+c*T,r[1]=l*x+h*M+u*A,r[4]=l*m+h*y+u*w,r[7]=l*p+h*b+u*T,r[2]=f*x+d*M+g*A,r[5]=f*m+d*y+g*w,r[8]=f*p+d*b+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new st;function Gu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xp(){let i=co("canvas");return i.style.display="block",i}var wd={};function ho(i){i in wd||(wd[i]=!0,console.warn(i))}function qp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Td=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lg(){let i={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gn]:{primaries:e,whitePoint:n,transfer:da,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var dt=Lg();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qr,Hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qr===void 0&&(qr=co("canvas")),qr.width=e.width,qr.height=e.height;let s=qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=co("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ys(t[n]/255)*255):t[n]=ys(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dg=0,uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zh(s[o].image)):r.push(zh(s[o]))}else r=zh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ug=0,kh=new O,rn=class i extends Ms{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$i,s=$i,r=Nn,o=ri,a=oi,c=_n,l=i.DEFAULT_ANISOTROPY,h=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Fi(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Cu;rn.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(d+1)/2,A=(p+1)/2,w=(h+f)/4,T=(u+x)/4,C=(g+m)/4;return y>b&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=T/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=C/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends Ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new rn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new uo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ma=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dl.copy(n.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),pl.subVectors(this.max,ta),Yr.subVectors(e.a,ta),$r.subVectors(e.b,ta),Zr.subVectors(e.c,ta),Hs.subVectors($r,Yr),Gs.subVectors(Zr,$r),hr.subVectors(Yr,Zr);let t=[0,-Hs.z,Hs.y,0,-Gs.z,Gs.y,0,-hr.z,hr.y,Hs.z,0,-Hs.x,Gs.z,0,-Gs.x,hr.z,0,-hr.x,-Hs.y,Hs.x,0,-Gs.y,Gs.x,0,-hr.y,hr.x,0];return!Vh(t,Yr,$r,Zr,pl)||(t=[1,0,0,0,1,0,0,0,1],!Vh(t,Yr,$r,Zr,pl))?!1:(ml.crossVectors(Hs,Gs),t=[ml.x,ml.y,ml.z],Vh(t,Yr,$r,Zr,pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ps=[new O,new O,new O,new O,new O,new O,new O,new O],Pi=new O,dl=new si,Yr=new O,$r=new O,Zr=new O,Hs=new O,Gs=new O,hr=new O,ta=new O,pl=new O,ml=new O,ur=new O;function Vh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ur.fromArray(i,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),c=e.dot(ur),l=t.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ng=new si,na=new O,Hh=new O,An=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ng.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(na,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(Hh)),this.expandByPoint(na.copy(e.center).sub(Hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ms=new O,Gh=new O,gl=new O,Ws=new O,Wh=new O,xl=new O,Xh=new O,yr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gh.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),Ws.copy(this.origin).sub(Gh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gl),a=Ws.dot(this.direction),c=-Ws.dot(gl),l=Ws.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gh).addScaledVector(gl,f),d}intersectSphere(e,t){ms.subVectors(e.center,this.origin);let n=ms.dot(this.direction),s=ms.dot(ms)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,n,s,r){Wh.subVectors(t,e),xl.subVectors(n,e),Xh.crossVectors(Wh,xl);let o=this.direction.dot(Xh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ws.subVectors(this.origin,e);let c=a*this.direction.dot(xl.crossVectors(Ws,xl));if(c<0)return null;let l=a*this.direction.dot(Wh.cross(Ws));if(l<0||c+l>o)return null;let h=-a*Ws.dot(Xh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Kr.setFromMatrixColumn(e,0).length(),r=1/Kr.setFromMatrixColumn(e,1).length(),o=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fg,e,Og)}lookAt(e,t,n){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Xs.crossVectors(n,ti),Xs.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Xs.crossVectors(n,ti)),Xs.normalize(),vl.crossVectors(ti,Xs),s[0]=Xs.x,s[4]=vl.x,s[8]=ti.x,s[1]=Xs.y,s[5]=vl.y,s[9]=ti.y,s[2]=Xs.z,s[6]=vl.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],y=n[7],b=n[11],A=n[15],w=s[0],T=s[4],C=s[8],v=s[12],_=s[1],S=s[5],E=s[9],I=s[13],L=s[2],U=s[6],F=s[10],X=s[14],B=s[3],K=s[7],se=s[11],z=s[15];return r[0]=o*w+a*_+c*L+l*B,r[4]=o*T+a*S+c*U+l*K,r[8]=o*C+a*E+c*F+l*se,r[12]=o*v+a*I+c*X+l*z,r[1]=h*w+u*_+f*L+d*B,r[5]=h*T+u*S+f*U+d*K,r[9]=h*C+u*E+f*F+d*se,r[13]=h*v+u*I+f*X+d*z,r[2]=g*w+x*_+m*L+p*B,r[6]=g*T+x*S+m*U+p*K,r[10]=g*C+x*E+m*F+p*se,r[14]=g*v+x*I+m*X+p*z,r[3]=M*w+y*_+b*L+A*B,r[7]=M*T+y*S+b*U+A*K,r[11]=M*C+y*E+b*F+A*se,r[15]=M*v+y*I+b*X+A*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,b=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,A=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=t*M+n*y+s*b+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=M*T,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*T,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*T,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*T,e[4]=y*T,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*T,e[8]=b*T,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*T,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*T,e[12]=A*T,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=c*l,y=c*h,b=c*u,A=n.x,w=n.y,T=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+b)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(f+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+y)*T,s[9]=(m-M)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Kr.set(s[0],s[1],s[2]).length(),o=Kr.set(s[4],s[5],s[6]).length(),a=Kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Li.copy(this);let l=1/r,h=1/o,u=1/a;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=u,Li.elements[9]*=u,Li.elements[10]*=u,t.setFromRotationMatrix(Li),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ni,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ni)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===pa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ni,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ni)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===pa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Kr=new O,Li=new Ze,Fg=new O(0,0,0),Og=new O(1,1,1),Xs=new O,vl=new O,ti=new O,Ed=new Ze,Rd=new gi,Bi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ed.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ed,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bg=0,Cd=new O,jr=new gi,gs=new Ze,_l=new O,ia=new O,zg=new O,kg=new gi,Id=new O(1,0,0),Pd=new O(0,1,0),Ld=new O(0,0,1),Dd={type:"added"},Vg={type:"removed"},Jr={type:"childadded",child:null},qh={type:"childremoved",child:null},pt=class i extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Bi,n=new gi,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new st}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Cd.copy(e).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_l.copy(e):_l.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(ia,_l,this.up):gs.lookAt(_l,ia,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(gs),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vg),qh.child=e,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};pt.DEFAULT_UP=new O(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=new O,xs=new O,Yh=new O,vs=new O,Qr=new O,eo=new O,Ud=new O,$h=new O,Zh=new O,Kh=new O,jh=new xt,Jh=new xt,Qh=new xt,$s=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Di.subVectors(e,t),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Di.subVectors(s,t),xs.subVectors(n,t),Yh.subVectors(e,t);let o=Di.dot(Di),a=Di.dot(xs),c=Di.dot(Yh),l=xs.dot(xs),h=xs.dot(Yh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vs.x),c.addScaledVector(o,vs.y),c.addScaledVector(a,vs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return jh.setScalar(0),Jh.setScalar(0),Qh.setScalar(0),jh.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,n),Qh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(Jh,r.y),o.addScaledVector(Qh,r.z),o}static isFrontFacing(e,t,n,s){return Di.subVectors(n,t),xs.subVectors(e,t),Di.cross(xs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Di.cross(xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qr.subVectors(s,n),eo.subVectors(r,n),$h.subVectors(e,n);let c=Qr.dot($h),l=eo.dot($h);if(c<=0&&l<=0)return t.copy(n);Zh.subVectors(e,s);let h=Qr.dot(Zh),u=eo.dot(Zh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Qr,o);Kh.subVectors(e,r);let d=Qr.dot(Kh),g=eo.dot(Kh);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(eo,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ud.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Ud,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Qr,o).addScaledVector(eo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},yl={h:0,s:0,l:0};function eu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Hu(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=eu(o,r,e+1/3),this.g=eu(o,r,e),this.b=eu(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=Yp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return dt.workingToColorSpace(Tn.copy(this),e),Math.round(ct(Tn.r*255,0,255))*65536+Math.round(ct(Tn.g*255,0,255))*256+Math.round(ct(Tn.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=jt){dt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qs),this.setHSL(qs.h+e,qs.s+t,qs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qs),e.getHSL(yl);let n=ha(qs.h,yl.h,t),s=ha(qs.s,yl.s,t),r=ha(qs.l,yl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new be;be.NAMES=Yp;var Hg=0,qn=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=mr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=kl,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zl&&(n.blendSrc=this.blendSrc),this.blendDst!==kl&&(n.blendDst=this.blendDst),this.blendEquation!==Zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new O,Ml=new Be,Gg=0,Vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vl,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ml.fromBufferAttribute(this,t),Ml.applyMatrix3(e),this.setXY(t,Ml.x,Ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vl&&(e.usage=this.usage),e}};var xa=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var va=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wg=0,pi=new Ze,tu=new pt,to=new O,ni=new si,sa=new si,un=new O,Mt=class i extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gu(e)?va:xa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(ni.min,sa.min),ni.expandByPoint(un),un.addVectors(ni.max,sa.max),ni.expandByPoint(un)):(ni.expandByPoint(sa.min),ni.expandByPoint(sa.max))}ni.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)un.fromBufferAttribute(a,l),c&&(to.fromBufferAttribute(e,l),un.add(to)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new O,c[C]=new O;let l=new O,h=new O,u=new O,f=new Be,d=new Be,g=new Be,x=new O,m=new O;function p(C,v,_){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,v),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(S),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(S),a[C].add(x),a[v].add(x),a[_].add(x),c[C].add(m),c[v].add(m),c[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,v=M.length;C<v;++C){let _=M[C],S=_.start,E=_.count;for(let I=S,L=S+E;I<L;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new O,b=new O,A=new O,w=new O;function T(C){A.fromBufferAttribute(s,C),w.copy(A);let v=a[C];y.copy(v),y.sub(A.multiplyScalar(A.dot(v))).normalize(),b.crossVectors(w,v);let S=b.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,S)}for(let C=0,v=M.length;C<v;++C){let _=M[C],S=_.start,E=_.count;for(let I=S,L=S+E;I<L;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Vt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nd=new Ze,fr=new yr,bl=new An,Fd=new O,Sl=new O,wl=new O,Tl=new O,nu=new O,Al=new O,Od=new O,El=new O,Pt=class extends pt{constructor(e=new Mt,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Al.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(nu.fromBufferAttribute(u,e),o?Al.addScaledVector(nu,h):Al.addScaledVector(nu.sub(t),h))}t.add(Al)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(bl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(bl,Fd)===null||fr.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(Nd.copy(r).invert(),fr.copy(e.ray).applyMatrix4(Nd),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,A=y;b<A;b+=3){let w=a.getX(b),T=a.getX(b+1),C=a.getX(b+2);s=Rl(this,p,e,n,l,h,u,w,T,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);s=Rl(this,o,e,n,l,h,u,M,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,A=y;b<A;b+=3){let w=b,T=b+1,C=b+2;s=Rl(this,p,e,n,l,h,u,w,T,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,y=m+1,b=m+2;s=Rl(this,o,e,n,l,h,u,M,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xg(i,e,t,n,s,r,o,a){let c;if(e.side===vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Oi,a),c===null)return null;El.copy(a),El.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(El);return l<t.near||l>t.far?null:{distance:l,point:El.clone(),object:i}}function Rl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Sl),i.getVertexPosition(c,wl),i.getVertexPosition(l,Tl);let h=Xg(i,e,t,n,Sl,wl,Tl,Od);if(h){let u=new O;$s.getBarycoord(Od,Sl,wl,Tl,u),s&&(h.uv=$s.getInterpolatedAttribute(s,a,c,l,u,new Be)),r&&(h.uv1=$s.getInterpolatedAttribute(r,a,c,l,u,new Be)),o&&(h.normal=$s.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new O,materialIndex:0};$s.getNormal(Sl,wl,Tl,f.normal),h.face=f,h.barycoord=u}return h}var Ct=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function g(x,m,p,M,y,b,A,w,T,C,v){let _=b/T,S=A/C,E=b/2,I=A/2,L=w/2,U=T+1,F=C+1,X=0,B=0,K=new O;for(let se=0;se<F;se++){let z=se*S-I;for(let ne=0;ne<U;ne++){let H=ne*_-E;K[x]=H*M,K[m]=z*y,K[p]=L,l.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[p]=w>0?1:-1,h.push(K.x,K.y,K.z),u.push(ne/T),u.push(1-se/C),X+=1}}for(let se=0;se<C;se++)for(let z=0;z<T;z++){let ne=f+z+U*se,H=f+z+U*(se+1),re=f+(z+1)+U*(se+1),ee=f+(z+1)+U*se;c.push(ne,H,ee),c.push(H,re,ee),B+=6}a.addGroup(d,B,v),d+=B,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=Ir(i[t]);for(let s in n)e[s]=n[s]}return e}function qg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var nh={clone:Ir,merge:Rn},Yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=qg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_a=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ys=new O,Bd=new Be,zd=new Be,Ot=class extends _a{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z)}getViewSize(e,t){return this.getViewBounds(e,Bd,zd),t.subVectors(zd,Bd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ca*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},no=-90,io=1,fo=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(no,io,e,t);s.layers=this.layers,this.add(s);let r=new Ot(no,io,e,t);r.layers=this.layers,this.add(r);let o=new Ot(no,io,e,t);o.layers=this.layers,this.add(o);let a=new Ot(no,io,e,t);a.layers=this.layers,this.add(a);let c=new Ot(no,io,e,t);c.layers=this.layers,this.add(c);let l=new Ot(no,io,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ya=class extends rn{constructor(e=[],t=Er,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},po=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ya(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Is});r.uniforms.tEquirect.value=t;let o=new Pt(s,r),a=t.minFilter;return t.minFilter===ri&&(t.minFilter=Nn),new fo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ii=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zg={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ma=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bs=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vl,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new O,xo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var kd=new O,Vd=new xt,Hd=new xt,Kg=new O,Gd=new Ze,Cl=new O,iu=new An,Wd=new Ze,su=new yr,ba=class extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=du,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cl),this.boundingBox.expandByPoint(Cl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cl),this.boundingSphere.expandByPoint(Cl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),iu.copy(this.boundingSphere),iu.applyMatrix4(s),e.ray.intersectsSphere(iu)!==!1&&(Wd.copy(s).invert(),su.copy(e.ray).applyMatrix4(Wd),!(this.boundingBox!==null&&su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,su)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vd.fromBufferAttribute(s.attributes.skinIndex,e),Hd.fromBufferAttribute(s.attributes.skinWeight,e),kd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Hd.getComponent(r);if(o!==0){let a=Vd.getComponent(r);Gd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Kg.copy(kd).applyMatrix4(Gd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},vo=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sa=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=mn,h=mn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xd=new Ze,jg=new Ze,wa=class i{constructor(e=[],t=[]){this.uuid=Fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:jg;Xd.multiplyMatrices(a,t[r]),Xd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Sa(t,e,e,oi,_i);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new vo),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},zi=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},so=new Ze,qd=new Ze,Il=[],Yd=new si,Jg=new Ze,ra=new Pt,oa=new An,sn=class extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),Yd.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(Yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),oa.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),qd.multiplyMatrices(n,so),ra.matrixWorld=qd,ra.raycast(e,Il);for(let o=0,a=Il.length;o<a;o++){let c=Il[o];c.instanceId=r,c.object=this,t.push(c)}Il.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sa(new Float32Array(s*this.count),s,this.count,wc,_i));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ru=new O,Qg=new O,e0=new st,mi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ru.subVectors(n,t).cross(Qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ru),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e0.getNormalMatrix(e),s=this.coplanarPoint(ru).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new An,t0=new Be(.5,.5),Pl=new O,_o=class{constructor(e=new mi,t=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],y=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-o,d-h,p-g,A-M).normalize(),s[1].setComponents(l+o,d+h,p+g,A+M).normalize(),s[2].setComponents(l+a,d+u,p+x,A+y).normalize(),s[3].setComponents(l-a,d-u,p-x,A-y).normalize(),n)s[4].setComponents(c,f,m,b).normalize(),s[5].setComponents(l-c,d-f,p-m,A-b).normalize();else if(s[4].setComponents(l-c,d-f,p-m,A-b).normalize(),t===Ni)s[5].setComponents(l+c,d+f,p+m,A+b).normalize();else if(t===pa)s[5].setComponents(c,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=t0.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pl.x=s.normal.x>0?e.max.x:e.min.x,Pl.y=s.normal.y>0?e.max.y:e.min.y,Pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yo=class extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xl=new O,ql=new O,$d=new Ze,aa=new yr,Ll=new An,ou=new O,Zd=new O,Mr=class extends pt{constructor(e=new Mt,t=new yo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xl.fromBufferAttribute(t,s-1),ql.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xl.distanceTo(ql);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,e.ray.intersectsSphere(Ll)===!1)return;$d.copy(s).invert(),aa.copy(e.ray).applyMatrix4($d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),M=h.getX(x+1),y=Dl(this,e,aa,c,p,M,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Dl(this,e,aa,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=Dl(this,e,aa,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Dl(this,e,aa,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Xl.fromBufferAttribute(a,s),ql.fromBufferAttribute(a,r),t.distanceSqToSegment(Xl,ql,ou,Zd)>n)return;ou.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ou);if(!(l<e.near||l>e.far))return{distance:l,point:Zd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Kd=new O,jd=new O,Ta=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Kd.fromBufferAttribute(t,s),jd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kd.distanceTo(jd);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Aa=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mo=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jd=new Ze,vu=new yr,Ul=new An,Nl=new O,br=class extends pt{constructor(e=new Mt,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(s),Ul.radius+=r,e.ray.intersectsSphere(Ul)===!1)return;Jd.copy(s).invert(),vu.copy(e.ray).applyMatrix4(Jd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Nl.fromBufferAttribute(u,m),Qd(Nl,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Nl.fromBufferAttribute(u,g),Qd(Nl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qd(i,e,t,n,s,r,o){let a=vu.distanceSqToPoint(i);if(a<t){let c=new O;vu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ss=class extends rn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ea=class extends rn{constructor(e,t,n=Js,s,r,o,a=mn,c=mn,l,h=lo,u=1){if(h!==lo&&h!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ra=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ca=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,h=new Be;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fn=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function M(){let b=new O,A=new O,w=0,T=(t-e)/n;for(let C=0;C<=r;C++){let v=[],_=C/r,S=_*(t-e)+e;for(let E=0;E<=s;E++){let I=E/s,L=I*c+a,U=Math.sin(L),F=Math.cos(L);A.x=S*U,A.y=-_*n+m,A.z=S*F,u.push(A.x,A.y,A.z),b.set(U,T,F).normalize(),f.push(b.x,b.y,b.z),d.push(I,1-_),v.push(g++)}x.push(v)}for(let C=0;C<s;C++)for(let v=0;v<r;v++){let _=x[v][C],S=x[v+1][C],E=x[v+1][C+1],I=x[v][C+1];(e>0||v!==0)&&(h.push(_,S,I),w+=3),(t>0||v!==r-1)&&(h.push(S,E,I),w+=3)}l.addGroup(p,w,0),p+=w}function y(b){let A=g,w=new Be,T=new O,C=0,v=b===!0?e:t,_=b===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let S=g;for(let E=0;E<=s;E++){let L=E/s*c+a,U=Math.cos(L),F=Math.sin(L);T.x=v*F,T.y=m*_,T.z=v*U,u.push(T.x,T.y,T.z),f.push(0,_,0),w.x=U*.5+.5,w.y=F*.5*_+.5,d.push(w.x,w.y),g++}for(let E=0;E<s;E++){let I=A+E,L=S+E;b===!0?h.push(L,L+1,I):h.push(L+1,L,I),C+=3}l.addGroup(p,C,b===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xi=class i extends Fn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bo=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new O,b=new O,A=new O;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],b),d(t[w+2],A),c(y,b,A,M)}function c(M,y,b,A){let w=A+1,T=[];for(let C=0;C<=w;C++){T[C]=[];let v=M.clone().lerp(b,C/w),_=y.clone().lerp(b,C/w),S=w-C;for(let E=0;E<=S;E++)E===0&&C===w?T[C][E]=v:T[C][E]=v.clone().lerp(_,E/S)}for(let C=0;C<w;C++)for(let v=0;v<2*(w-C)-1;v++){let _=Math.floor(v/2);v%2===0?(f(T[C][_+1]),f(T[C+1][_]),f(T[C][_])):(f(T[C][_+1]),f(T[C+1][_+1]),f(T[C+1][_]))}}function l(M){let y=new O;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(M),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let M=new O;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let b=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(b,1-A)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],b=o[M+2],A=o[M+4],w=Math.max(y,b,A),T=Math.min(y,b,A);w>.9&&T<.1&&(y<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){let b=M*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let M=new O,y=new O,b=new O,A=new O,w=new Be,T=new Be,C=new Be;for(let v=0,_=0;v<r.length;v+=9,_+=6){M.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),w.set(o[_+0],o[_+1]),T.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),A.copy(M).add(y).add(b).divideScalar(3);let S=m(A);x(w,_+0,M,S),x(T,_+2,y,S),x(C,_+4,b,S)}}function x(M,y,b,A){A<0&&M.x===1&&(o[y]=M.x-1),b.x===0&&b.z===0&&(o[y]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ws=class i extends bo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Be:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new Ze;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ct(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ct(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ia=class extends vi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yl=class extends Ia{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Fl=new O,au=new Xu,lu=new Xu,cu=new Xu,js=class extends vi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Fl.subVectors(s[0],s[1]).add(s[0]),l=Fl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),au.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),lu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),cu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(au.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),lu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),cu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(au.calc(c),lu.calc(c),cu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ep(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function n0(i,e){let t=1-i;return t*t*e}function i0(i,e){return 2*(1-i)*i*e}function s0(i,e){return i*i*e}function ua(i,e,t,n){return n0(i,e)+i0(i,t)+s0(i,n)}function r0(i,e){let t=1-i;return t*t*t*e}function o0(i,e){let t=1-i;return 3*t*t*i*e}function a0(i,e){return 3*(1-i)*i*i*e}function l0(i,e){return i*i*i*e}function fa(i,e,t,n,s){return r0(i,e)+o0(i,t)+a0(i,n)+l0(i,s)}var $l=class extends vi{constructor(e=new Be,t=new Be,n=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fa(e,s.x,r.x,o.x,a.x),fa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends vi{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fa(e,s.x,r.x,o.x,a.x),fa(e,s.y,r.y,o.y,a.y),fa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends vi{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends vi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends vi{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ua(e,s.x,r.x,o.x),ua(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends vi{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ua(e,s.x,r.x,o.x),ua(e,s.y,r.y,o.y),ua(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ep(a,c.x,l.x,h.x,u.x),ep(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Be().fromArray(s))}return this}},c0=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:js,CubicBezierCurve:$l,CubicBezierCurve3:Zl,EllipseCurve:Ia,LineCurve:Kl,LineCurve3:jl,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:Pa,SplineCurve:Ql});var La=class i extends bo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Da=class i extends bo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fn=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let y=0;y<l;y++){let b=y*u-r;g.push(b,-M,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let y=M+l*p,b=M+l*(p+1),A=M+1+l*(p+1),w=M+1+l*p;d.push(y,b,w),d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ua=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new O,g=new Be;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,y=M,b=M+n+1,A=M+n+2,w=M+1;a.push(y,b,w),a.push(b,A,w)}}this.setIndex(a),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Sr=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,f=new O,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],y=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+b,1-y),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let y=h[p][M+1],b=h[p][M],A=h[p+1][M],w=h[p+1][M+1];(p!==0||o>0)&&d.push(y,b,w),(p!==n-1||c<Math.PI)&&d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var So=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new O,u=new O,f=new O;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Na=class i extends Mt{constructor(e=new Pa(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new Be,h=new O,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),M(),p()}function m(y){h=e.getPointAt(y/t,h);let b=o.normals[y],A=o.binormals[y];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,C=Math.sin(T),v=-Math.cos(T);c.x=v*b.x+C*A.x,c.y=v*b.y+C*A.y,c.z=v*b.z+C*A.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let b=1;b<=s;b++){let A=(s+1)*(y-1)+(b-1),w=(s+1)*y+(b-1),T=(s+1)*y+b,C=(s+1)*(y-1)+b;g.push(A,w,C),g.push(w,T,C)}}function M(){for(let y=0;y<=t;y++)for(let b=0;b<=s;b++)l.x=y/t,l.y=b/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new c0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ki=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends ki{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ec=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tc=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ol(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function h0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function u0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function tp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function $p(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mu:r=e,a=2*t-n;break;case gu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mu:o=e,c=2*n-t;break;case gu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,b=d*m-d*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+M*o[l+A]+y*o[c+A]+b*o[u+A];return r}},ic=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},sc=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ol(t,this.TimeBufferType),this.values=Ol(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ol(e.times,Array),values:Ol(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&h0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=vr;var As=class extends Yn{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=xr;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="color";var Ki=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Ki.prototype.ValueTypeName="number";var rc=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)gi.slerpFlat(r,0,o,l-a,o,l,c);return r}},ji=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Yn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=xr;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Ji.prototype.ValueTypeName="vector";var Oa=class{constructor(e="",t=-1,n=[],s=Up){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(d0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=u0(c);c=tp(c,1,h),l=tp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ki(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];$p(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let M=0;M!==f[g].morphTargets.length;++M){let y=f[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Ki(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Ji,d+".position",f,"pos",s),n(ji,d+".quaternion",f,"rot",s),n(Ji,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function f0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return Fa;case"quaternion":return ji;case"bool":case"boolean":return As;case"string":return Es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function d0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=f0(i.type);if(i.times===void 0){let t=[],n=[];$p(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},oc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zp=new oc,Qi=class{constructor(e){this.manager=e!==void 0?e:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s={},_u=class extends Error{constructor(e,t){super(e),this.response=t}},wo=class extends Qi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Zi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(_s[e]!==void 0){_s[e].push({onLoad:t,onProgress:n,onError:s});return}_s[e]=[],_s[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=_s[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:y,value:b})=>{if(y)p.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,T=h.length;w<T;w++){let C=h[w];C.onProgress&&C.onProgress(A)}p.enqueue(b),M()}},y=>{p.error(y)})}}});return new Response(m)}else throw new _u(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Zi.add(`file:${e}`,l);let h=_s[e];delete _s[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=_s[e];if(h===void 0)throw this.manager.itemError(e),l;delete _s[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ro=new WeakMap,ac=class extends Qi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ro.get(o);u===void 0&&(u=[],ro.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=co("img");function c(){h(),t&&t(this);let u=ro.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ro.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Zi.remove(`image:${e}`);let f=ro.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}ro.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ba=class extends Qi{constructor(e){super(e)}load(e,t,n,s){let r=new rn,o=new ac(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},wr=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Tr=class extends wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hu=new Ze,np=new O,ip=new O,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;np.setFromMatrixPosition(e.matrixWorld),t.position.copy(np),ip.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ip),t.updateMatrixWorld(),hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yu=class extends za{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ar=class extends wr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},sp=new Ze,la=new O,uu=new O,Mu=class extends za{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),la.setFromMatrixPosition(e.matrixWorld),n.position.copy(la),uu.copy(n.position),uu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(uu),n.updateMatrixWorld(),s.makeTranslation(-la.x,-la.y,-la.z),sp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sp,n.coordinateSystem,n.reversedDepth)}},ka=class extends wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rs=class extends _a{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends za{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new bu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Cs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fu=new WeakMap,Va=class extends Qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(fu.has(o)===!0)s&&s(fu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Zi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),fu.set(c,l),Zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Zi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var lc=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var qu="\\[\\]\\.:\\/",p0=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",m0="[^"+qu.replace("\\.","")+"]",g0=/((?:WC+[\/:])*)/.source.replace("WC",Yu),x0=/(WCOD+)?/.source.replace("WCOD",m0),v0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),y0=new RegExp("^"+g0+x0+v0+_0+"$"),M0=["material","materials","bones","map"],Su=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p0,"")}static parseTrackName(e){let t=y0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);M0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Su;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yy=new Float32Array(1);function $u(i,e,t,n){let s=b0(n);switch(t){case Uu:return i*e;case wc:return i*e/s.components*s.byteLength;case Tc:return i*e/s.components*s.byteLength;case Fu:return i*e*2/s.components*s.byteLength;case Ac:return i*e*2/s.components*s.byteLength;case Nu:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case Ec:return i*e*4/s.components*s.byteLength;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Pc:return Math.max(i,16)*Math.max(e,8)/4;case Rc:case Ic:return Math.max(i,8)*Math.max(e,8)/2;case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zc:case Kc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case eh:case th:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b0(i){switch(i){case _n:case Iu:return{byteLength:1,components:1};case Ao:case Pu:case $n:return{byteLength:2,components:1};case bc:case Sc:return{byteLength:2,components:4};case Js:case Mc:case _i:return{byteLength:4,components:1};case Lu:case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _m(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function w0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var T0=`#ifdef USE_ALPHAHASH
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
}`,rt={alphahash_fragment:T0,alphahash_pars_fragment:A0,alphamap_fragment:E0,alphamap_pars_fragment:R0,alphatest_fragment:C0,alphatest_pars_fragment:I0,aomap_fragment:P0,aomap_pars_fragment:L0,batching_pars_vertex:D0,batching_vertex:U0,begin_vertex:N0,beginnormal_vertex:F0,bsdfs:O0,iridescence_fragment:B0,bumpmap_pars_fragment:z0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:G0,color_fragment:W0,color_pars_fragment:X0,color_pars_vertex:q0,color_vertex:Y0,common:$0,cube_uv_reflection_fragment:Z0,defaultnormal_vertex:K0,displacementmap_pars_vertex:j0,displacementmap_vertex:J0,emissivemap_fragment:Q0,emissivemap_pars_fragment:ex,colorspace_fragment:tx,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:sx,envmap_pars_fragment:rx,envmap_pars_vertex:ox,envmap_physical_pars_fragment:xx,envmap_vertex:ax,fog_vertex:lx,fog_pars_vertex:cx,fog_fragment:hx,fog_pars_fragment:ux,gradientmap_pars_fragment:fx,lightmap_pars_fragment:dx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:vx,lights_toon_pars_fragment:_x,lights_phong_fragment:yx,lights_phong_pars_fragment:Mx,lights_physical_fragment:bx,lights_physical_pars_fragment:Sx,lights_fragment_begin:wx,lights_fragment_maps:Tx,lights_fragment_end:Ax,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:Ix,map_fragment:Px,map_pars_fragment:Lx,map_particle_fragment:Dx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ox,morphcolor_vertex:Bx,morphnormal_vertex:zx,morphtarget_pars_vertex:kx,morphtarget_vertex:Vx,normal_fragment_begin:Hx,normal_fragment_maps:Gx,normal_pars_fragment:Wx,normal_pars_vertex:Xx,normal_vertex:qx,normalmap_pars_fragment:Yx,clearcoat_normal_fragment_begin:$x,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:jx,opaque_fragment:Jx,packing:Qx,premultiplied_alpha_fragment:e1,project_vertex:t1,dithering_fragment:n1,dithering_pars_fragment:i1,roughnessmap_fragment:s1,roughnessmap_pars_fragment:r1,shadowmap_pars_fragment:o1,shadowmap_pars_vertex:a1,shadowmap_vertex:l1,shadowmask_pars_fragment:c1,skinbase_vertex:h1,skinning_pars_vertex:u1,skinning_vertex:f1,skinnormal_vertex:d1,specularmap_fragment:p1,specularmap_pars_fragment:m1,tonemapping_fragment:g1,tonemapping_pars_fragment:x1,transmission_fragment:v1,transmission_pars_fragment:_1,uv_pars_fragment:y1,uv_pars_vertex:M1,uv_vertex:b1,worldpos_vertex:S1,background_vert:w1,background_frag:T1,backgroundCube_vert:A1,backgroundCube_frag:E1,cube_vert:R1,cube_frag:C1,depth_vert:I1,depth_frag:P1,distanceRGBA_vert:L1,distanceRGBA_frag:D1,equirect_vert:U1,equirect_frag:N1,linedashed_vert:F1,linedashed_frag:O1,meshbasic_vert:B1,meshbasic_frag:z1,meshlambert_vert:k1,meshlambert_frag:V1,meshmatcap_vert:H1,meshmatcap_frag:G1,meshnormal_vert:W1,meshnormal_frag:X1,meshphong_vert:q1,meshphong_frag:Y1,meshphysical_vert:$1,meshphysical_frag:Z1,meshtoon_vert:K1,meshtoon_frag:j1,points_vert:J1,points_frag:Q1,shadow_vert:ev,shadow_frag:tv,sprite_vert:nv,sprite_frag:iv},Le={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ns={basic:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new be(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Rn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Rn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new be(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Rn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Rn([Le.points,Le.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Rn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Rn([Le.common,Le.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Rn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Rn([Le.sprite,Le.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Rn([Le.common,Le.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Rn([Le.lights,Le.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ns.physical={uniforms:Rn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ih={r:0,b:0,g:0},Pr=new Bi,sv=new Ze;function rv(i,e,t,n,s,r,o){let a=new be(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function x(y){let b=!1,A=g(y);A===null?p(a,c):A&&A.isColor&&(p(A,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,b){let A=g(b);A&&(A.isCubeTexture||A.mapping===Ha)?(h===void 0&&(h=new Pt(new Ct(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:Ir(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Pr.copy(b.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Pr)),h.material.toneMapped=dt.getTransfer(A.colorSpace)!==Rt,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Pt(new fn(2,2),new Lt({name:"BackgroundMaterial",uniforms:Ir(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=dt.getTransfer(A.colorSpace)!==Rt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(ih,Wu(i)),n.buffers.color.setClear(ih.r,ih.g,ih.b,b,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:M}}function ov(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,S,E,I,L){let U=!1,F=u(I,E,S);r!==F&&(r=F,l(r.object)),U=d(_,I,E,L),U&&g(_,I,E,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(_,S,E,I),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,S,E){let I=E.wireframe===!0,L=n[_.id];L===void 0&&(L={},n[_.id]=L);let U=L[S.id];U===void 0&&(U={},L[S.id]=U);let F=U[I];return F===void 0&&(F=f(c()),U[I]=F),F}function f(_){let S=[],E=[],I=[];for(let L=0;L<t;L++)S[L]=0,E[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:E,attributeDivisors:I,object:_,attributes:{},index:null}}function d(_,S,E,I){let L=r.attributes,U=S.attributes,F=0,X=E.getAttributes();for(let B in X)if(X[B].location>=0){let se=L[B],z=U[B];if(z===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),se===void 0||se.attribute!==z||z&&se.data!==z.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function g(_,S,E,I){let L={},U=S.attributes,F=0,X=E.getAttributes();for(let B in X)if(X[B].location>=0){let se=U[B];se===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(se=_.instanceColor));let z={};z.attribute=se,se&&se.data&&(z.data=se.data),L[B]=z,F++}r.attributes=L,r.attributesNum=F,r.index=I}function x(){let _=r.newAttributes;for(let S=0,E=_.length;S<E;S++)_[S]=0}function m(_){p(_,0)}function p(_,S){let E=r.newAttributes,I=r.enabledAttributes,L=r.attributeDivisors;E[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),L[_]!==S&&(i.vertexAttribDivisor(_,S),L[_]=S)}function M(){let _=r.newAttributes,S=r.enabledAttributes;for(let E=0,I=S.length;E<I;E++)S[E]!==_[E]&&(i.disableVertexAttribArray(E),S[E]=0)}function y(_,S,E,I,L,U,F){F===!0?i.vertexAttribIPointer(_,S,E,L,U):i.vertexAttribPointer(_,S,E,I,L,U)}function b(_,S,E,I){x();let L=I.attributes,U=E.getAttributes(),F=S.defaultAttributeValues;for(let X in U){let B=U[X];if(B.location>=0){let K=L[X];if(K===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),K!==void 0){let se=K.normalized,z=K.itemSize,ne=e.get(K);if(ne===void 0)continue;let H=ne.buffer,re=ne.type,ee=ne.bytesPerElement,k=re===i.INT||re===i.UNSIGNED_INT||K.gpuType===Mc;if(K.isInterleavedBufferAttribute){let W=K.data,$=W.stride,ae=K.offset;if(W.isInstancedInterleavedBuffer){for(let fe=0;fe<B.locationSize;fe++)p(B.location+fe,W.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let fe=0;fe<B.locationSize;fe++)m(B.location+fe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let fe=0;fe<B.locationSize;fe++)y(B.location+fe,z/B.locationSize,re,se,$*ee,(ae+z/B.locationSize*fe)*ee,k)}else{if(K.isInstancedBufferAttribute){for(let W=0;W<B.locationSize;W++)p(B.location+W,K.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let W=0;W<B.locationSize;W++)m(B.location+W);i.bindBuffer(i.ARRAY_BUFFER,H);for(let W=0;W<B.locationSize;W++)y(B.location+W,z/B.locationSize,re,se,z*ee,z/B.locationSize*W*ee,k)}}else if(F!==void 0){let se=F[X];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(B.location,se);break;case 3:i.vertexAttrib3fv(B.location,se);break;case 4:i.vertexAttrib4fv(B.location,se);break;default:i.vertexAttrib1fv(B.location,se)}}}}M()}function A(){C();for(let _ in n){let S=n[_];for(let E in S){let I=S[E];for(let L in I)h(I[L].object),delete I[L];delete S[E]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let S=n[_.id];for(let E in S){let I=S[E];for(let L in I)h(I[L].object),delete I[L];delete S[E]}delete n[_.id]}function T(_){for(let S in n){let E=n[S];if(E[_.id]===void 0)continue;let I=E[_.id];for(let L in I)h(I[L].object),delete I[L];delete E[_.id]}}function C(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:v,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function av(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==oi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==_n&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==_i&&!C)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:A,maxSamples:w}}function cv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new mi,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,y=M*4,b=p.clippingState||null;c.value=b,b=h(g,f,y,d);for(let A=0;A!==y;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=d;y!==x;++y,b+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function hv(i){let e=new WeakMap;function t(o,a){return a===vc?o.mapping=Er:a===_c&&(o.mapping=Rr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vc||a===_c)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new po(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Lo=4,Kp=[.125,.215,.35,.446,.526,.582],Ur=20,Zu=new Rs,jp=new be,Ku=null,ju=0,Ju=0,Qu=!1,Dr=(1+Math.sqrt(5))/2,Po=1/Dr,Jp=[new O(-Dr,Po,0),new O(Dr,Po,0),new O(-Po,0,Dr),new O(Po,0,Dr),new O(0,Dr,-Po),new O(0,Dr,Po),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],uv=new O,Uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=uv}=r;Ku=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Ju=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ku,ju,Ju),this._renderer.xr.enabled=Qu,e.scissorTest=!1,sh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ku=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Ju=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:$n,format:oi,colorSpace:gn,depthBuffer:!1},s=Qp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fv(r)),this._blurMaterial=dv(r,e,t)}return s}_compileMaterial(e){let t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,Zu)}_sceneToCubeUV(e,t,n,s,r){let c=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(jp),u.toneMapping=Ls,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Yt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),m=new Pt(new Ct,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(jp),p=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):b===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let A=this._cubeSize;sh(s,b*A,y>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Er||e.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=em());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;sh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Zu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jp[(s-r-1)%Jp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Pt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ur-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ur;m>Ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ur}`);let p=[],M=0;for(let T=0;T<Ur;++T){let C=T/x,v=Math.exp(-C*C/2);p.push(v),T===0?M+=v:T<m&&(M+=2*v)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let b=this._sizeLods[s],A=3*b*(s>y-Lo?s-y+Lo:0),w=4*(this._cubeSize-b);sh(t,A,w,3*b,2*b),c.setRenderTarget(t),c.render(u,Zu)}};function fv(i){let e=[],t=[],n=[],s=i,r=i-Lo+1+Kp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Lo?c=Kp[o-i+Lo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),y=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,C=w>2?0:-1,v=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(v,x*g*w),y.set(f,m*g*w);let _=[w,w,w,w,w,w];b.set(_,p*g*w)}let A=new Mt;A.setAttribute("position",new Vt(M,x)),A.setAttribute("uv",new Vt(y,m)),A.setAttribute("faceIndex",new Vt(b,p)),e.push(A),s>Lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qp(i,e,t){let n=new xn(i,e,t);return n.texture.mapping=Ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function dv(i,e,t){let n=new Float32Array(Ur),s=new O(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function em(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function tm(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Is,depthTest:!1,depthWrite:!1})}function hf(){return`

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
	`}function pv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===vc||c===_c,h=c===Er||c===Rr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Uo(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Uo(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ho("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let y=0,b=M.length;y<b;y+=3){let A=M[y+0],w=M[y+1],T=M[y+2];f.push(A,w,w,T,T,A)}}else if(g!==void 0){let M=g.array;x=g.version;for(let y=0,b=M.length/3-1;y<b;y+=3){let A=y+0,w=y+1,T=y+2;f.push(A,w,w,T,T,A)}}else return;let m=new(Gu(f)?va:xa)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function xv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _v(i,e,t){let n=new WeakMap,s=new xt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let b=a.attributes.position.count*y,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*A*4*u),T=new ma(w,b,A,u);T.type=_i,T.needsUpdate=!0;let C=y*4;for(let _=0;_<u;_++){let S=m[_],E=p[_],I=M[_],L=b*A*4*_;for(let U=0;U<S.count;U++){let F=U*C;d===!0&&(s.fromBufferAttribute(S,U),w[L+F+0]=s.x,w[L+F+1]=s.y,w[L+F+2]=s.z,w[L+F+3]=0),g===!0&&(s.fromBufferAttribute(E,U),w[L+F+4]=s.x,w[L+F+5]=s.y,w[L+F+6]=s.z,w[L+F+7]=0),x===!0&&(s.fromBufferAttribute(I,U),w[L+F+8]=s.x,w[L+F+9]=s.y,w[L+F+10]=s.z,w[L+F+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Be(b,A)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function yv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ym=new rn,nm=new Ea(1,1),Mm=new ma,bm=new Wl,Sm=new ya,im=[],sm=[],rm=new Float32Array(16),om=new Float32Array(9),am=new Float32Array(4);function No(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=im[s];if(r===void 0&&(r=new Float32Array(s),im[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ah(i,e){let t=sm[e];t===void 0&&(t=new Int32Array(e),sm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;am.set(n),i.uniformMatrix2fv(this.addr,!1,am),an(t,n)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;om.set(n),i.uniformMatrix3fv(this.addr,!1,om),an(t,n)}}function Ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;rm.set(n),i.uniformMatrix4fv(this.addr,!1,rm),an(t,n)}}function Rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function Lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nm.compareFunction=zu,r=nm):r=ym,t.setTexture2D(e||r,s)}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bm,s)}function Bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Sm,s)}function zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Mm,s)}function kv(i){switch(i){case 5126:return Mv;case 35664:return bv;case 35665:return Sv;case 35666:return wv;case 35674:return Tv;case 35675:return Av;case 35676:return Ev;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Uv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}function Vv(i,e){i.uniform1fv(this.addr,e)}function Hv(i,e){let t=No(e,this.size,2);i.uniform2fv(this.addr,t)}function Gv(i,e){let t=No(e,this.size,3);i.uniform3fv(this.addr,t)}function Wv(i,e){let t=No(e,this.size,4);i.uniform4fv(this.addr,t)}function Xv(i,e){let t=No(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qv(i,e){let t=No(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yv(i,e){let t=No(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $v(i,e){i.uniform1iv(this.addr,e)}function Zv(i,e){i.uniform2iv(this.addr,e)}function Kv(i,e){i.uniform3iv(this.addr,e)}function jv(i,e){i.uniform4iv(this.addr,e)}function Jv(i,e){i.uniform1uiv(this.addr,e)}function Qv(i,e){i.uniform2uiv(this.addr,e)}function e_(i,e){i.uniform3uiv(this.addr,e)}function t_(i,e){i.uniform4uiv(this.addr,e)}function n_(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ym,r[o])}function i_(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bm,r[o])}function s_(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Sm,r[o])}function r_(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Mm,r[o])}function o_(i){switch(i){case 5126:return Vv;case 35664:return Hv;case 35665:return Gv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return $v;case 35667:case 35671:return Zv;case 35668:case 35672:return Kv;case 35669:case 35673:return jv;case 5125:return Jv;case 36294:return Qv;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var tf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}},nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ef=/(\w+)(\])?(\[|\.)?/g;function lm(i,e){i.seq.push(e),i.map[e.id]=e}function a_(i,e,t){let n=i.name,s=n.length;for(ef.lastIndex=0;;){let r=ef.exec(n),o=ef.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lm(t,l===void 0?new tf(a,i,e):new nf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new sf(a),lm(t,u)),t=u}}}var Do=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);a_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function cm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l_=37297,c_=0;function h_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var hm=new st;function u_(i){dt._getMatrix(hm,dt.workingColorSpace,i);let e=`mat3( ${hm.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case da:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function um(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(e),a)}else return r}function f_(i,e){let t=u_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function d_(i,e){let t;switch(e){case Ep:t="Linear";break;case Rp:t="Reinhard";break;case Cp:t="Cineon";break;case xc:t="ACESFilmic";break;case Pp:t="AgX";break;case Lp:t="Neutral";break;case Ip:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rh=new O;function p_(){dt.getLuminanceCoefficients(rh);let i=rh.x.toFixed(4),e=rh.y.toFixed(4),t=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function g_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $a(i){return i!==""}function fm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function rf(i){return i.replace(v_,y_)}var __=new Map;function y_(i,e){let t=rt[e];if(t===void 0){let n=__.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rf(t)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pm(i){return i.replace(M_,b_)}function b_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function S_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ts&&(e="SHADOWMAP_TYPE_VSM"),e}function w_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Er:case Rr:e="ENVMAP_TYPE_CUBE";break;case Ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rr&&(e="ENVMAP_MODE_REFRACTION"),e}function A_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ru:e="ENVMAP_BLENDING_MULTIPLY";break;case Tp:e="ENVMAP_BLENDING_MIX";break;case Ap:e="ENVMAP_BLENDING_ADD";break}return e}function E_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function R_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=S_(t),l=w_(t),h=T_(t),u=A_(t),f=E_(t),d=m_(t),g=g_(r),x=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),p.length>0&&(p+=`
`)):(m=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ls?"#define TONE_MAPPING":"",t.toneMapping!==Ls?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ls?d_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),p_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),o=rf(o),o=fm(o,t),o=dm(o,t),a=rf(a),a=fm(a,t),a=dm(a,t),o=pm(o),a=pm(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+m+o,b=M+p+a,A=cm(s,s.VERTEX_SHADER,y),w=cm(s,s.FRAGMENT_SHADER,b);s.attachShader(x,A),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(S){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(w)||"",U=E.trim(),F=I.trim(),X=L.trim(),B=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,w);else{let se=um(s,A,"vertex"),z=um(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+se+`
`+z)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||X==="")&&(K=!1);K&&(S.diagnostics={runnable:B,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(A),s.deleteShader(w),C=new Do(s,x),v=x_(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,l_)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var C_=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new af(e),t.set(e,n)),n}},af=class{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}};function I_(i,e,t,n,s,r,o){let a=new ga,c=new of,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,_,S,E,I){let L=E.fog,U=I.geometry,F=v.isMeshStandardMaterial?E.environment:null,X=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),B=X&&X.mapping===Ha?X.image.height:null,K=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let se=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,z=se!==void 0?se.length:0,ne=0;U.morphAttributes.position!==void 0&&(ne=1),U.morphAttributes.normal!==void 0&&(ne=2),U.morphAttributes.color!==void 0&&(ne=3);let H,re,ee,k;if(K){let gt=ns[K];H=gt.vertexShader,re=gt.fragmentShader}else H=v.vertexShader,re=v.fragmentShader,c.update(v),ee=c.getVertexShaderID(v),k=c.getFragmentShaderID(v);let W=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),ae=I.isInstancedMesh===!0,fe=I.isBatchedMesh===!0,Re=!!v.map,Ve=!!v.matcap,N=!!X,Qe=!!v.aoMap,ie=!!v.lightMap,he=!!v.bumpMap,xe=!!v.normalMap,Xe=!!v.displacementMap,ve=!!v.emissiveMap,He=!!v.metalnessMap,Ce=!!v.roughnessMap,We=v.anisotropy>0,D=v.clearcoat>0,R=v.dispersion>0,G=v.iridescence>0,te=v.sheen>0,oe=v.transmission>0,q=We&&!!v.anisotropyMap,Pe=D&&!!v.clearcoatMap,de=D&&!!v.clearcoatNormalMap,J=D&&!!v.clearcoatRoughnessMap,Se=G&&!!v.iridescenceMap,pe=G&&!!v.iridescenceThicknessMap,Te=te&&!!v.sheenColorMap,Oe=te&&!!v.sheenRoughnessMap,Ie=!!v.specularMap,Ee=!!v.specularColorMap,Ge=!!v.specularIntensityMap,V=oe&&!!v.transmissionMap,_e=oe&&!!v.thicknessMap,Ae=!!v.gradientMap,De=!!v.alphaMap,ye=v.alphaTest>0,ue=!!v.alphaHash,Ne=!!v.extensions,Ye=Ls;v.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let wt={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:H,fragmentShader:re,defines:v.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:fe,batchingColor:fe&&I._colorsTexture!==null,instancing:ae,instancingColor:ae&&I.instanceColor!==null,instancingMorph:ae&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:gn,alphaToCoverage:!!v.alphaToCoverage,map:Re,matcap:Ve,envMap:N,envMapMode:N&&X.mapping,envMapCubeUVHeight:B,aoMap:Qe,lightMap:ie,bumpMap:he,normalMap:xe,displacementMap:f&&Xe,emissiveMap:ve,normalMapObjectSpace:xe&&v.normalMapType===Op,normalMapTangentSpace:xe&&v.normalMapType===Bu,metalnessMap:He,roughnessMap:Ce,anisotropy:We,anisotropyMap:q,clearcoat:D,clearcoatMap:Pe,clearcoatNormalMap:de,clearcoatRoughnessMap:J,dispersion:R,iridescence:G,iridescenceMap:Se,iridescenceThicknessMap:pe,sheen:te,sheenColorMap:Te,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:Ee,specularIntensityMap:Ge,transmission:oe,transmissionMap:V,thicknessMap:_e,gradientMap:Ae,opaque:v.transparent===!1&&v.blending===mr&&v.alphaToCoverage===!1,alphaMap:De,alphaTest:ye,alphaHash:ue,combine:v.combine,mapUv:Re&&x(v.map.channel),aoMapUv:Qe&&x(v.aoMap.channel),lightMapUv:ie&&x(v.lightMap.channel),bumpMapUv:he&&x(v.bumpMap.channel),normalMapUv:xe&&x(v.normalMap.channel),displacementMapUv:Xe&&x(v.displacementMap.channel),emissiveMapUv:ve&&x(v.emissiveMap.channel),metalnessMapUv:He&&x(v.metalnessMap.channel),roughnessMapUv:Ce&&x(v.roughnessMap.channel),anisotropyMapUv:q&&x(v.anisotropyMap.channel),clearcoatMapUv:Pe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(v.sheenRoughnessMap.channel),specularMapUv:Ie&&x(v.specularMap.channel),specularColorMapUv:Ee&&x(v.specularColorMap.channel),specularIntensityMapUv:Ge&&x(v.specularIntensityMap.channel),transmissionMapUv:V&&x(v.transmissionMap.channel),thicknessMapUv:_e&&x(v.thicknessMap.channel),alphaMapUv:De&&x(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(xe||We),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Re||De),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Re&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===Rt,decodeVideoTextureEmissive:ve&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===Rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Dt,flipSided:v.side===vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ne&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&v.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function p(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let S in v.defines)_.push(S),_.push(v.defines[S]);return v.isRawShaderMaterial===!1&&(M(_,v),y(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function M(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function y(v,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){let _=g[v.type],S;if(_){let E=ns[_];S=nh.clone(E.uniforms)}else S=v.uniforms;return S}function A(v,_){let S;for(let E=0,I=h.length;E<I;E++){let L=h[E];if(L.cacheKey===_){S=L,++S.usedTimes;break}}return S===void 0&&(S=new R_(i,_,v,r),h.push(S)),S}function w(v){if(--v.usedTimes===0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function T(v){c.remove(v)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:C}}function P_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function L_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||L_),n.length>1&&n.sort(f||gm),s.length>1&&s.sort(f||gm)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function D_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new xm,i.set(n,[o])):s>=r.length?(o=new xm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function U_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new be};break;case"SpotLight":t={position:new O,direction:new O,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function N_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F_=0;function O_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function B_(i){let e=new U_,t=N_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Ze,o=new Ze;function a(l){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,y=0,b=0,A=0,w=0,T=0;l.sort(O_);for(let v=0,_=l.length;v<_;v++){let S=l[v],E=S.color,I=S.intensity,L=S.distance,U=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=E.r*I,u+=E.g*I,f+=E.b*I;else if(S.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(S.sh.coefficients[F],I);T++}else if(S.isDirectionalLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let X=S.shadow,B=t.get(S);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=S.shadow.matrix,M++}n.directional[d]=F,d++}else if(S.isSpotLight){let F=e.get(S);F.position.setFromMatrixPosition(S.matrixWorld),F.color.copy(E).multiplyScalar(I),F.distance=L,F.coneCos=Math.cos(S.angle),F.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),F.decay=S.decay,n.spot[x]=F;let X=S.shadow;if(S.map&&(n.spotLightMap[A]=S.map,A++,X.updateMatrices(S),S.castShadow&&w++),n.spotLightMatrix[x]=X.matrix,S.castShadow){let B=t.get(S);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=U,b++}x++}else if(S.isRectAreaLight){let F=e.get(S);F.color.copy(E).multiplyScalar(I),F.halfWidth.set(S.width*.5,0,0),F.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=F,m++}else if(S.isPointLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),F.distance=S.distance,F.decay=S.decay,S.castShadow){let X=S.shadow,B=t.get(S);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=S.shadow.matrix,y++}n.point[g]=F,g++}else if(S.isHemisphereLight){let F=e.get(S);F.skyColor.copy(S.color).multiplyScalar(I),F.groundColor.copy(S.groundColor).multiplyScalar(I),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==b||C.numSpotMaps!==A||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=b,C.numSpotMaps=A,C.numLightProbes=T,n.version=F_++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let y=l[p];if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function vm(i){let e=new B_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function z_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vm(i),e.set(s,[a])):r>=o.length?(a=new vm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var k_=`void main() {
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
}`;function H_(i,e,t){let n=new _o,s=new Be,r=new Be,o=new xt,a=new ec({depthPacking:Fp}),c=new tc,l={},h=t.maxTextureSize,u={[Oi]:vn,[vn]:Oi,[Dt]:Dt},f=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:k_,fragmentShader:V_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let p=this.type;this.render=function(w,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Is),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let I=p!==ts&&this.type===ts,L=p===ts&&this.type!==ts;for(let U=0,F=w.length;U<F;U++){let X=w[U],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();if(s.multiply(K),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,B.mapSize.y=r.y)),B.map===null||I===!0||L===!0){let z=this.type!==ts?{minFilter:mn,magFilter:mn}:{};B.map!==null&&B.map.dispose(),B.map=new xn(s.x,s.y,z),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let se=B.getViewportCount();for(let z=0;z<se;z++){let ne=B.getViewport(z);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),E.viewport(o),B.updateMatrices(X,z),n=B.getFrustum(),b(T,C,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===ts&&M(B,C),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,_,S)};function M(w,T){let C=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new xn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,C,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,C,d,x,null)}function y(w,T,C,v){let _=null,S=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)_=S;else if(_=C.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let E=_.uuid,I=T.uuid,L=l[E];L===void 0&&(L={},l[E]=L);let U=L[I];U===void 0&&(U=_.clone(),L[I]=U,T.addEventListener("dispose",A)),_=U}if(_.visible=T.visible,_.wireframe=T.wireframe,v===ts?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let E=i.properties.get(_);E.light=C}return _}function b(w,T,C,v,_){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===ts)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let I=e.update(w),L=w.material;if(Array.isArray(L)){let U=I.groups;for(let F=0,X=U.length;F<X;F++){let B=U[F],K=L[B.materialIndex];if(K&&K.visible){let se=y(w,K,v,_);w.onBeforeShadow(i,w,T,C,I,se,B),i.renderBufferDirect(C,null,I,se,w,B),w.onAfterShadow(i,w,T,C,I,se,B)}}}else if(L.visible){let U=y(w,L,v,_);w.onBeforeShadow(i,w,T,C,I,U,null),i.renderBufferDirect(C,null,I,U,w,null),w.onAfterShadow(i,w,T,C,I,U,null)}}let E=w.children;for(let I=0,L=E.length;I<L;I++)b(E[I],T,C,v,_)}function A(w){w.target.removeEventListener("dispose",A);for(let C in l){let v=l[C],_=w.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var G_={[hc]:uc,[fc]:mc,[dc]:gc,[gr]:pc,[uc]:hc,[mc]:fc,[gc]:dc,[pc]:gr};function W_(i,e){function t(){let V=!1,_e=new xt,Ae=null,De=new xt(0,0,0,0);return{setMask:function(ye){Ae!==ye&&!V&&(i.colorMask(ye,ye,ye,ye),Ae=ye)},setLocked:function(ye){V=ye},setClear:function(ye,ue,Ne,Ye,wt){wt===!0&&(ye*=Ye,ue*=Ye,Ne*=Ye),_e.set(ye,ue,Ne,Ye),De.equals(_e)===!1&&(i.clearColor(ye,ue,Ne,Ye),De.copy(_e))},reset:function(){V=!1,Ae=null,De.set(-1,0,0,0)}}}function n(){let V=!1,_e=!1,Ae=null,De=null,ye=null;return{setReversed:function(ue){if(_e!==ue){let Ne=e.get("EXT_clip_control");ue?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),_e=ue;let Ye=ye;ye=null,this.setClear(Ye)}},getReversed:function(){return _e},setTest:function(ue){ue?W(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(ue){Ae!==ue&&!V&&(i.depthMask(ue),Ae=ue)},setFunc:function(ue){if(_e&&(ue=G_[ue]),De!==ue){switch(ue){case hc:i.depthFunc(i.NEVER);break;case uc:i.depthFunc(i.ALWAYS);break;case fc:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case dc:i.depthFunc(i.EQUAL);break;case pc:i.depthFunc(i.GEQUAL);break;case mc:i.depthFunc(i.GREATER);break;case gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=ue}},setLocked:function(ue){V=ue},setClear:function(ue){ye!==ue&&(_e&&(ue=1-ue),i.clearDepth(ue),ye=ue)},reset:function(){V=!1,Ae=null,De=null,ye=null,_e=!1}}}function s(){let V=!1,_e=null,Ae=null,De=null,ye=null,ue=null,Ne=null,Ye=null,wt=null;return{setTest:function(gt){V||(gt?W(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(gt){_e!==gt&&!V&&(i.stencilMask(gt),_e=gt)},setFunc:function(gt,bn,Gn){(Ae!==gt||De!==bn||ye!==Gn)&&(i.stencilFunc(gt,bn,Gn),Ae=gt,De=bn,ye=Gn)},setOp:function(gt,bn,Gn){(ue!==gt||Ne!==bn||Ye!==Gn)&&(i.stencilOp(gt,bn,Gn),ue=gt,Ne=bn,Ye=Gn)},setLocked:function(gt){V=gt},setClear:function(gt){wt!==gt&&(i.clearStencil(gt),wt=gt)},reset:function(){V=!1,_e=null,Ae=null,De=null,ye=null,ue=null,Ne=null,Ye=null,wt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,b=null,A=null,w=null,T=new be(0,0,0),C=0,v=!1,_=null,S=null,E=null,I=null,L=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=X>=2);let K=null,se={},z=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),H=new xt().fromArray(z),re=new xt().fromArray(ne);function ee(V,_e,Ae,De){let ye=new Uint8Array(4),ue=i.createTexture();i.bindTexture(V,ue),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<Ae;Ne++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(_e+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return ue}let k={};k[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(gr),he(!1),xe(wu),W(i.CULL_FACE),Qe(Is);function W(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function $(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function ae(V,_e){return u[V]!==_e?(i.bindFramebuffer(V,_e),u[V]=_e,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function fe(V,_e){let Ae=d,De=!1;if(V){Ae=f.get(_e),Ae===void 0&&(Ae=[],f.set(_e,Ae));let ye=V.textures;if(Ae.length!==ye.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Ne=ye.length;ue<Ne;ue++)Ae[ue]=i.COLOR_ATTACHMENT0+ue;Ae.length=ye.length,De=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,De=!0);De&&i.drawBuffers(Ae)}function Re(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let Ve={[Zs]:i.FUNC_ADD,[lp]:i.FUNC_SUBTRACT,[cp]:i.FUNC_REVERSE_SUBTRACT};Ve[hp]=i.MIN,Ve[up]=i.MAX;let N={[fp]:i.ZERO,[dp]:i.ONE,[pp]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[yp]:i.SRC_ALPHA_SATURATE,[vp]:i.DST_COLOR,[gp]:i.DST_ALPHA,[mp]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[_p]:i.ONE_MINUS_DST_COLOR,[xp]:i.ONE_MINUS_DST_ALPHA,[Mp]:i.CONSTANT_COLOR,[bp]:i.ONE_MINUS_CONSTANT_COLOR,[Sp]:i.CONSTANT_ALPHA,[wp]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(V,_e,Ae,De,ye,ue,Ne,Ye,wt,gt){if(V===Is){x===!0&&($(i.BLEND),x=!1);return}if(x===!1&&(W(i.BLEND),x=!0),V!==ap){if(V!==m||gt!==v){if((p!==Zs||b!==Zs)&&(i.blendEquation(i.FUNC_ADD),p=Zs,b=Zs),gt)switch(V){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFunc(i.ONE,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Au:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,y=null,A=null,w=null,T.set(0,0,0),C=0,m=V,v=gt}return}ye=ye||_e,ue=ue||Ae,Ne=Ne||De,(_e!==p||ye!==b)&&(i.blendEquationSeparate(Ve[_e],Ve[ye]),p=_e,b=ye),(Ae!==M||De!==y||ue!==A||Ne!==w)&&(i.blendFuncSeparate(N[Ae],N[De],N[ue],N[Ne]),M=Ae,y=De,A=ue,w=Ne),(Ye.equals(T)===!1||wt!==C)&&(i.blendColor(Ye.r,Ye.g,Ye.b,wt),T.copy(Ye),C=wt),m=V,v=!1}function ie(V,_e){V.side===Dt?$(i.CULL_FACE):W(i.CULL_FACE);let Ae=V.side===vn;_e&&(Ae=!Ae),he(Ae),V.blending===mr&&V.transparent===!1?Qe(Is):Qe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let De=V.stencilWrite;a.setTest(De),De&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ve(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(V){_!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),_=V)}function xe(V){V!==rp?(W(i.CULL_FACE),V!==S&&(V===wu?i.cullFace(i.BACK):V===op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),S=V}function Xe(V){V!==E&&(F&&i.lineWidth(V),E=V)}function ve(V,_e,Ae){V?(W(i.POLYGON_OFFSET_FILL),(I!==_e||L!==Ae)&&(i.polygonOffset(_e,Ae),I=_e,L=Ae)):$(i.POLYGON_OFFSET_FILL)}function He(V){V?W(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function Ce(V){V===void 0&&(V=i.TEXTURE0+U-1),K!==V&&(i.activeTexture(V),K=V)}function We(V,_e,Ae){Ae===void 0&&(K===null?Ae=i.TEXTURE0+U-1:Ae=K);let De=se[Ae];De===void 0&&(De={type:void 0,texture:void 0},se[Ae]=De),(De.type!==V||De.texture!==_e)&&(K!==Ae&&(i.activeTexture(Ae),K=Ae),i.bindTexture(V,_e||k[V]),De.type=V,De.texture=_e)}function D(){let V=se[K];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Te(V){H.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),H.copy(V))}function Oe(V){re.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),re.copy(V))}function Ie(V,_e){let Ae=l.get(_e);Ae===void 0&&(Ae=new WeakMap,l.set(_e,Ae));let De=Ae.get(V);De===void 0&&(De=i.getUniformBlockIndex(_e,V.name),Ae.set(V,De))}function Ee(V,_e){let De=l.get(_e).get(V);c.get(_e)!==De&&(i.uniformBlockBinding(_e,De,V.__bindingPointIndex),c.set(_e,De))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,se={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,b=null,A=null,w=null,T=new be(0,0,0),C=0,v=!1,_=null,S=null,E=null,I=null,L=null,H.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:$,bindFramebuffer:ae,drawBuffers:fe,useProgram:Re,setBlending:Qe,setMaterial:ie,setFlipSided:he,setCullFace:xe,setLineWidth:Xe,setPolygonOffset:ve,setScissorTest:He,activeTexture:Ce,bindTexture:We,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:G,texImage2D:Se,texImage3D:pe,updateUBOMapping:Ie,uniformBlockBinding:Ee,texStorage2D:de,texStorage3D:J,texSubImage2D:te,texSubImage3D:oe,compressedTexSubImage2D:q,compressedTexSubImage3D:Pe,scissor:Te,viewport:Oe,reset:Ge}}function X_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return d?new OffscreenCanvas(D,R):co("canvas")}function x(D,R,G){let te=1,oe=We(D);if((oe.width>G||oe.height>G)&&(te=G/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let q=Math.floor(te*oe.width),Pe=Math.floor(te*oe.height);u===void 0&&(u=g(q,Pe));let de=R?g(q,Pe):u;return de.width=q,de.height=Pe,de.getContext("2d").drawImage(D,0,0,q,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+q+"x"+Pe+")."),de}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,R,G,te,oe=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let q=R;if(R===i.RED&&(G===i.FLOAT&&(q=i.R32F),G===i.HALF_FLOAT&&(q=i.R16F),G===i.UNSIGNED_BYTE&&(q=i.R8)),R===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.R8UI),G===i.UNSIGNED_SHORT&&(q=i.R16UI),G===i.UNSIGNED_INT&&(q=i.R32UI),G===i.BYTE&&(q=i.R8I),G===i.SHORT&&(q=i.R16I),G===i.INT&&(q=i.R32I)),R===i.RG&&(G===i.FLOAT&&(q=i.RG32F),G===i.HALF_FLOAT&&(q=i.RG16F),G===i.UNSIGNED_BYTE&&(q=i.RG8)),R===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RG8UI),G===i.UNSIGNED_SHORT&&(q=i.RG16UI),G===i.UNSIGNED_INT&&(q=i.RG32UI),G===i.BYTE&&(q=i.RG8I),G===i.SHORT&&(q=i.RG16I),G===i.INT&&(q=i.RG32I)),R===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(q=i.RGB16UI),G===i.UNSIGNED_INT&&(q=i.RGB32UI),G===i.BYTE&&(q=i.RGB8I),G===i.SHORT&&(q=i.RGB16I),G===i.INT&&(q=i.RGB32I)),R===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),G===i.UNSIGNED_INT&&(q=i.RGBA32UI),G===i.BYTE&&(q=i.RGBA8I),G===i.SHORT&&(q=i.RGBA16I),G===i.INT&&(q=i.RGBA32I)),R===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),R===i.RGBA){let Pe=oe?da:dt.getTransfer(te);G===i.FLOAT&&(q=i.RGBA32F),G===i.HALF_FLOAT&&(q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(q=Pe===Rt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(D,R){let G;return D?R===null||R===Js||R===Eo?G=i.DEPTH24_STENCIL8:R===_i?G=i.DEPTH32F_STENCIL8:R===Ao&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Js||R===Eo?G=i.DEPTH_COMPONENT24:R===_i?G=i.DEPTH_COMPONENT32F:R===Ao&&(G=i.DEPTH_COMPONENT16),G}function A(D,R){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==mn&&D.minFilter!==Nn?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function w(D){let R=D.target;R.removeEventListener("dispose",w),C(R),R.isVideoTexture&&h.delete(R)}function T(D){let R=D.target;R.removeEventListener("dispose",T),_(R)}function C(D){let R=n.get(D);if(R.__webglInit===void 0)return;let G=D.source,te=f.get(G);if(te){let oe=te[R.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&v(D),Object.keys(te).length===0&&f.delete(G)}n.remove(D)}function v(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let G=D.source,te=f.get(G);delete te[R.__cacheKey],o.memory.textures--}function _(D){let R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(R.__webglFramebuffer[te]))for(let oe=0;oe<R.__webglFramebuffer[te].length;oe++)i.deleteFramebuffer(R.__webglFramebuffer[te][oe]);else i.deleteFramebuffer(R.__webglFramebuffer[te]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[te])}else{if(Array.isArray(R.__webglFramebuffer))for(let te=0;te<R.__webglFramebuffer.length;te++)i.deleteFramebuffer(R.__webglFramebuffer[te]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let te=0;te<R.__webglColorRenderbuffer.length;te++)R.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[te]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let G=D.textures;for(let te=0,oe=G.length;te<oe;te++){let q=n.get(G[te]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(G[te])}n.remove(D)}let S=0;function E(){S=0}function I(){let D=S;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),S+=1,D}function L(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function U(D,R){let G=n.get(D);if(D.isVideoTexture&&He(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let te=D.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(G,D,R);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+R)}function F(D,R){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){k(G,D,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+R)}function X(D,R){let G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){k(G,D,R);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+R)}function B(D,R){let G=n.get(D);if(D.version>0&&G.__version!==D.version){W(G,D,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+R)}let K={[Ks]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},se={[mn]:i.NEAREST,[yc]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},z={[Bp]:i.NEVER,[Wp]:i.ALWAYS,[zp]:i.LESS,[zu]:i.LEQUAL,[kp]:i.EQUAL,[Gp]:i.GEQUAL,[Vp]:i.GREATER,[Hp]:i.NOTEQUAL};function ne(D,R){if(R.type===_i&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Nn||R.magFilter===To||R.magFilter===Cr||R.magFilter===ri||R.minFilter===Nn||R.minFilter===To||R.minFilter===Cr||R.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,K[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,K[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,K[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,se[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,se[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,z[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===mn||R.minFilter!==Cr&&R.minFilter!==ri||R.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function H(D,R){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",w));let te=R.source,oe=f.get(te);oe===void 0&&(oe={},f.set(te,oe));let q=L(R);if(q!==D.__cacheKey){oe[q]===void 0&&(oe[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),oe[q].usedTimes++;let Pe=oe[D.__cacheKey];Pe!==void 0&&(oe[D.__cacheKey].usedTimes--,Pe.usedTimes===0&&v(R)),D.__cacheKey=q,D.__webglTexture=oe[q].texture}return G}function re(D,R,G){return Math.floor(Math.floor(D/G)/R)}function ee(D,R,G,te){let q=D.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,G,te,R.data);else{q.sort((pe,Te)=>pe.start-Te.start);let Pe=0;for(let pe=1;pe<q.length;pe++){let Te=q[Pe],Oe=q[pe],Ie=Te.start+Te.count,Ee=re(Oe.start,R.width,4),Ge=re(Te.start,R.width,4);Oe.start<=Ie+1&&Ee===Ge&&re(Oe.start+Oe.count-1,R.width,4)===Ee?Te.count=Math.max(Te.count,Oe.start+Oe.count-Te.start):(++Pe,q[Pe]=Oe)}q.length=Pe+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),J=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let pe=0,Te=q.length;pe<Te;pe++){let Oe=q[pe],Ie=Math.floor(Oe.start/4),Ee=Math.ceil(Oe.count/4),Ge=Ie%R.width,V=Math.floor(Ie/R.width),_e=Ee,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Ge,V,_e,Ae,G,te,R.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,J),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function k(D,R,G){let te=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(te=i.TEXTURE_3D);let oe=H(D,R),q=R.source;t.bindTexture(te,D.__webglTexture,i.TEXTURE0+G);let Pe=n.get(q);if(q.version!==Pe.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);let de=dt.getPrimaries(dt.workingColorSpace),J=R.colorSpace===Ds?null:dt.getPrimaries(R.colorSpace),Se=R.colorSpace===Ds||de===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let pe=x(R.image,!1,s.maxTextureSize);pe=Ce(R,pe);let Te=r.convert(R.format,R.colorSpace),Oe=r.convert(R.type),Ie=y(R.internalFormat,Te,Oe,R.colorSpace,R.isVideoTexture);ne(te,R);let Ee,Ge=R.mipmaps,V=R.isVideoTexture!==!0,_e=Pe.__version===void 0||oe===!0,Ae=q.dataReady,De=A(R,pe);if(R.isDepthTexture)Ie=b(R.format===Ro,R.type),_e&&(V?t.texStorage2D(i.TEXTURE_2D,1,Ie,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Ie,pe.width,pe.height,0,Te,Oe,null));else if(R.isDataTexture)if(Ge.length>0){V&&_e&&t.texStorage2D(i.TEXTURE_2D,De,Ie,Ge[0].width,Ge[0].height);for(let ye=0,ue=Ge.length;ye<ue;ye++)Ee=Ge[ye],V?Ae&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ee.width,Ee.height,Te,Oe,Ee.data):t.texImage2D(i.TEXTURE_2D,ye,Ie,Ee.width,Ee.height,0,Te,Oe,Ee.data);R.generateMipmaps=!1}else V?(_e&&t.texStorage2D(i.TEXTURE_2D,De,Ie,pe.width,pe.height),Ae&&ee(R,pe,Te,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ie,pe.width,pe.height,0,Te,Oe,pe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Ie,Ge[0].width,Ge[0].height,pe.depth);for(let ye=0,ue=Ge.length;ye<ue;ye++)if(Ee=Ge[ye],R.format!==oi)if(Te!==null)if(V){if(Ae)if(R.layerUpdates.size>0){let Ne=$u(Ee.width,Ee.height,R.format,R.type);for(let Ye of R.layerUpdates){let wt=Ee.data.subarray(Ye*Ne/Ee.data.BYTES_PER_ELEMENT,(Ye+1)*Ne/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Ye,Ee.width,Ee.height,1,Te,wt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Ee.width,Ee.height,pe.depth,Te,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,Ie,Ee.width,Ee.height,pe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Ee.width,Ee.height,pe.depth,Te,Oe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,Ie,Ee.width,Ee.height,pe.depth,0,Te,Oe,Ee.data)}else{V&&_e&&t.texStorage2D(i.TEXTURE_2D,De,Ie,Ge[0].width,Ge[0].height);for(let ye=0,ue=Ge.length;ye<ue;ye++)Ee=Ge[ye],R.format!==oi?Te!==null?V?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Ee.width,Ee.height,Te,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,Ie,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ae&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ee.width,Ee.height,Te,Oe,Ee.data):t.texImage2D(i.TEXTURE_2D,ye,Ie,Ee.width,Ee.height,0,Te,Oe,Ee.data)}else if(R.isDataArrayTexture)if(V){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Ie,pe.width,pe.height,pe.depth),Ae)if(R.layerUpdates.size>0){let ye=$u(pe.width,pe.height,R.format,R.type);for(let ue of R.layerUpdates){let Ne=pe.data.subarray(ue*ye/pe.data.BYTES_PER_ELEMENT,(ue+1)*ye/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,pe.width,pe.height,1,Te,Oe,Ne)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,Oe,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,pe.width,pe.height,pe.depth,0,Te,Oe,pe.data);else if(R.isData3DTexture)V?(_e&&t.texStorage3D(i.TEXTURE_3D,De,Ie,pe.width,pe.height,pe.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,Oe,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,pe.width,pe.height,pe.depth,0,Te,Oe,pe.data);else if(R.isFramebufferTexture){if(_e)if(V)t.texStorage2D(i.TEXTURE_2D,De,Ie,pe.width,pe.height);else{let ye=pe.width,ue=pe.height;for(let Ne=0;Ne<De;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,Ie,ye,ue,0,Te,Oe,null),ye>>=1,ue>>=1}}else if(Ge.length>0){if(V&&_e){let ye=We(Ge[0]);t.texStorage2D(i.TEXTURE_2D,De,Ie,ye.width,ye.height)}for(let ye=0,ue=Ge.length;ye<ue;ye++)Ee=Ge[ye],V?Ae&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Te,Oe,Ee):t.texImage2D(i.TEXTURE_2D,ye,Ie,Te,Oe,Ee);R.generateMipmaps=!1}else if(V){if(_e){let ye=We(pe);t.texStorage2D(i.TEXTURE_2D,De,Ie,ye.width,ye.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Oe,pe)}else t.texImage2D(i.TEXTURE_2D,0,Ie,Te,Oe,pe);m(R)&&p(te),Pe.__version=q.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function W(D,R,G){if(R.image.length!==6)return;let te=H(D,R),oe=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);let q=n.get(oe);if(oe.version!==q.__version||te===!0){t.activeTexture(i.TEXTURE0+G);let Pe=dt.getPrimaries(dt.workingColorSpace),de=R.colorSpace===Ds?null:dt.getPrimaries(R.colorSpace),J=R.colorSpace===Ds||Pe===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let Se=R.isCompressedTexture||R.image[0].isCompressedTexture,pe=R.image[0]&&R.image[0].isDataTexture,Te=[];for(let ue=0;ue<6;ue++)!Se&&!pe?Te[ue]=x(R.image[ue],!0,s.maxCubemapSize):Te[ue]=pe?R.image[ue].image:R.image[ue],Te[ue]=Ce(R,Te[ue]);let Oe=Te[0],Ie=r.convert(R.format,R.colorSpace),Ee=r.convert(R.type),Ge=y(R.internalFormat,Ie,Ee,R.colorSpace),V=R.isVideoTexture!==!0,_e=q.__version===void 0||te===!0,Ae=oe.dataReady,De=A(R,Oe);ne(i.TEXTURE_CUBE_MAP,R);let ye;if(Se){V&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Ge,Oe.width,Oe.height);for(let ue=0;ue<6;ue++){ye=Te[ue].mipmaps;for(let Ne=0;Ne<ye.length;Ne++){let Ye=ye[Ne];R.format!==oi?Ie!==null?V?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,0,0,Ye.width,Ye.height,Ie,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,Ge,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,0,0,Ye.width,Ye.height,Ie,Ee,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne,Ge,Ye.width,Ye.height,0,Ie,Ee,Ye.data)}}}else{if(ye=R.mipmaps,V&&_e){ye.length>0&&De++;let ue=We(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Ge,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(pe){V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Te[ue].width,Te[ue].height,Ie,Ee,Te[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ge,Te[ue].width,Te[ue].height,0,Ie,Ee,Te[ue].data);for(let Ne=0;Ne<ye.length;Ne++){let wt=ye[Ne].image[ue].image;V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,0,0,wt.width,wt.height,Ie,Ee,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,Ge,wt.width,wt.height,0,Ie,Ee,wt.data)}}else{V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ie,Ee,Te[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ge,Ie,Ee,Te[ue]);for(let Ne=0;Ne<ye.length;Ne++){let Ye=ye[Ne];V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,0,0,Ie,Ee,Ye.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne+1,Ge,Ie,Ee,Ye.image[ue])}}}m(R)&&p(i.TEXTURE_CUBE_MAP),q.__version=oe.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function $(D,R,G,te,oe,q){let Pe=r.convert(G.format,G.colorSpace),de=r.convert(G.type),J=y(G.internalFormat,Pe,de,G.colorSpace),Se=n.get(R),pe=n.get(G);if(pe.__renderTarget=R,!Se.__hasExternalTextures){let Te=Math.max(1,R.width>>q),Oe=Math.max(1,R.height>>q);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,q,J,Te,Oe,R.depth,0,Pe,de,null):t.texImage2D(oe,q,J,Te,Oe,0,Pe,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ve(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,oe,pe.__webglTexture,0,Xe(R)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,oe,pe.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(D,R,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let te=R.depthTexture,oe=te&&te.isDepthTexture?te.type:null,q=b(R.stencilBuffer,oe),Pe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Xe(R);ve(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,q,R.width,R.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,q,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,D)}else{let te=R.textures;for(let oe=0;oe<te.length;oe++){let q=te[oe],Pe=r.convert(q.format,q.colorSpace),de=r.convert(q.type),J=y(q.internalFormat,Pe,de,q.colorSpace),Se=Xe(R);G&&ve(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,J,R.width,R.height):ve(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,J,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,J,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(R.depthTexture);te.__renderTarget=R,(!te.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let oe=te.__webglTexture,q=Xe(R);if(R.depthTexture.format===lo)ve(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(R.depthTexture.format===Ro)ve(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Re(D){let R=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let te=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),te){let oe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),R.__depthDisposeCallback=oe}R.__boundDepthTexture=te}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let te=D.texture.mipmaps;te&&te.length>0?fe(R.__webglFramebuffer[0],D):fe(R.__webglFramebuffer,D)}else if(G){R.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[te]),R.__webglDepthbuffer[te]===void 0)R.__webglDepthbuffer[te]=i.createRenderbuffer(),ae(R.__webglDepthbuffer[te],D,!1);else{let oe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=R.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,q)}}else{let te=D.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ae(R.__webglDepthbuffer,D,!1);else{let oe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(D,R,G){let te=n.get(D);R!==void 0&&$(te.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Re(D)}function N(D){let R=D.texture,G=n.get(D),te=n.get(R);D.addEventListener("dispose",T);let oe=D.textures,q=D.isWebGLCubeRenderTarget===!0,Pe=oe.length>1;if(Pe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=R.version,o.memory.textures++),q){G.__webglFramebuffer=[];for(let de=0;de<6;de++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[de]=[];for(let J=0;J<R.mipmaps.length;J++)G.__webglFramebuffer[de][J]=i.createFramebuffer()}else G.__webglFramebuffer[de]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let de=0;de<R.mipmaps.length;de++)G.__webglFramebuffer[de]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let de=0,J=oe.length;de<J;de++){let Se=n.get(oe[de]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ve(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let de=0;de<oe.length;de++){let J=oe[de];G.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[de]);let Se=r.convert(J.format,J.colorSpace),pe=r.convert(J.type),Te=y(J.internalFormat,Se,pe,J.colorSpace,D.isXRRenderTarget===!0),Oe=Xe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Te,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,G.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),ne(i.TEXTURE_CUBE_MAP,R);for(let de=0;de<6;de++)if(R.mipmaps&&R.mipmaps.length>0)for(let J=0;J<R.mipmaps.length;J++)$(G.__webglFramebuffer[de][J],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,J);else $(G.__webglFramebuffer[de],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(R)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let de=0,J=oe.length;de<J;de++){let Se=oe[de],pe=n.get(Se),Te=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Te=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,pe.__webglTexture),ne(Te,Se),$(G.__webglFramebuffer,D,Se,i.COLOR_ATTACHMENT0+de,Te,0),m(Se)&&p(Te)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(de=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),ne(de,R),R.mipmaps&&R.mipmaps.length>0)for(let J=0;J<R.mipmaps.length;J++)$(G.__webglFramebuffer[J],D,R,i.COLOR_ATTACHMENT0,de,J);else $(G.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,de,0);m(R)&&p(de),t.unbindTexture()}D.depthBuffer&&Re(D)}function Qe(D){let R=D.textures;for(let G=0,te=R.length;G<te;G++){let oe=R[G];if(m(oe)){let q=M(D),Pe=n.get(oe).__webglTexture;t.bindTexture(q,Pe),p(q),t.unbindTexture()}}}let ie=[],he=[];function xe(D){if(D.samples>0){if(ve(D)===!1){let R=D.textures,G=D.width,te=D.height,oe=i.COLOR_BUFFER_BIT,q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(D),de=R.length>1;if(de)for(let Se=0;Se<R.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let J=D.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Se=0;Se<R.length;Se++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let pe=n.get(R[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,G,te,0,0,G,te,oe,i.NEAREST),c===!0&&(ie.length=0,he.length=0,ie.push(i.COLOR_ATTACHMENT0+Se),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ie.push(q),he.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Se=0;Se<R.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);let pe=n.get(R[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Xe(D){return Math.min(s.maxSamples,D.samples)}function ve(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function He(D){let R=o.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function Ce(D,R){let G=D.colorSpace,te=D.format,oe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==gn&&G!==Ds&&(dt.getTransfer(G)===Rt?(te!==oi||oe!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function We(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=E,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=Ve,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ve}function q_(i,e){function t(n,s=Ds){let r,o=dt.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Iu)return i.BYTE;if(n===Pu)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===Mc)return i.INT;if(n===Js)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===Uu)return i.ALPHA;if(n===Nu)return i.RGB;if(n===oi)return i.RGBA;if(n===lo)return i.DEPTH_COMPONENT;if(n===Ro)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Tc)return i.RED_INTEGER;if(n===Fu)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Ec)return i.RGBA_INTEGER;if(n===Ga||n===Wa||n===Xa||n===qa)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Dc||n===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Dc)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zc||n===Kc||n===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zc)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Qc||n===eh||n===th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Y_=`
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

}`,lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:Y_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cf=class extends Ms{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new lf,p={},M=t.getContextAttributes(),y=null,b=null,A=[],w=[],T=new Be,C=null,v=new Ot;v.viewport=new xt;let _=new Ot;_.viewport=new xt;let S=[v,_],E=new lc,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let W=A[k];return W===void 0&&(W=new mo,A[k]=W),W.getTargetRaySpace()},this.getControllerGrip=function(k){let W=A[k];return W===void 0&&(W=new mo,A[k]=W),W.getGripSpace()},this.getHand=function(k){let W=A[k];return W===void 0&&(W=new mo,A[k]=W),W.getHandSpace()};function U(k){let W=w.indexOf(k.inputSource);if(W===-1)return;let $=A[W];$!==void 0&&($.update(k.inputSource,k.frame,l||o),$.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let k=0;k<A.length;k++){let W=w[k];W!==null&&(w[k]=null,A[k].disconnect(W))}I=null,L=null,m.reset();for(let k in p)delete p[k];e.setRenderTarget(y),d=null,f=null,u=null,s=null,b=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ae=null,fe=null;M.depth&&(fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=M.stencil?Ro:lo,ae=M.stencil?Eo:Js);let Re={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new xn(f.textureWidth,f.textureHeight,{format:oi,type:_n,depthTexture:new Ea(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new xn(d.framebufferWidth,d.framebufferHeight,{format:oi,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(k){for(let W=0;W<k.removed.length;W++){let $=k.removed[W],ae=w.indexOf($);ae>=0&&(w[ae]=null,A[ae].disconnect($))}for(let W=0;W<k.added.length;W++){let $=k.added[W],ae=w.indexOf($);if(ae===-1){for(let Re=0;Re<A.length;Re++)if(Re>=w.length){w.push($),ae=Re;break}else if(w[Re]===null){w[Re]=$,ae=Re;break}if(ae===-1)break}let fe=A[ae];fe&&fe.connect($)}}let B=new O,K=new O;function se(k,W,$){B.setFromMatrixPosition(W.matrixWorld),K.setFromMatrixPosition($.matrixWorld);let ae=B.distanceTo(K),fe=W.projectionMatrix.elements,Re=$.projectionMatrix.elements,Ve=fe[14]/(fe[10]-1),N=fe[14]/(fe[10]+1),Qe=(fe[9]+1)/fe[5],ie=(fe[9]-1)/fe[5],he=(fe[8]-1)/fe[0],xe=(Re[8]+1)/Re[0],Xe=Ve*he,ve=Ve*xe,He=ae/(-he+xe),Ce=He*-he;if(W.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ce),k.translateZ(He),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),fe[10]===-1)k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let We=Ve+He,D=N+He,R=Xe-Ce,G=ve+(ae-Ce),te=Qe*N/D*We,oe=ie*N/D*We;k.projectionMatrix.makePerspective(R,G,te,oe,We,D),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function z(k,W){W===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(W.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let W=k.near,$=k.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&($=m.depthFar)),E.near=_.near=v.near=W,E.far=_.far=v.far=$,(I!==E.near||L!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,L=E.far),E.layers.mask=k.layers.mask|6,v.layers.mask=E.layers.mask&3,_.layers.mask=E.layers.mask&5;let ae=k.parent,fe=E.cameras;z(E,ae);for(let Re=0;Re<fe.length;Re++)z(fe[Re],ae);fe.length===2?se(E,v,_):E.projectionMatrix.copy(v.projectionMatrix),ne(k,E,ae)};function ne(k,W,$){$===null?k.matrix.copy(W.matrixWorld):(k.matrix.copy($.matrixWorld),k.matrix.invert(),k.matrix.multiply(W.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=_r*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(k){return p[k]};let H=null;function re(k,W){if(h=W.getViewerPose(l||o),g=W,h!==null){let $=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ae=!1;$.length!==E.cameras.length&&(E.cameras.length=0,ae=!0);for(let N=0;N<$.length;N++){let Qe=$[N],ie=null;if(d!==null)ie=d.getViewport(Qe);else{let xe=u.getViewSubImage(f,Qe);ie=xe.viewport,N===0&&(e.setRenderTargetTextures(b,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(b))}let he=S[N];he===void 0&&(he=new Ot,he.layers.enable(N),he.viewport=new xt,S[N]=he),he.matrix.fromArray(Qe.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Qe.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ie.x,ie.y,ie.width,ie.height),N===0&&(E.matrix.copy(he.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ae===!0&&E.cameras.push(he)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let N=u.getDepthInformation($[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<$.length;N++){let Qe=$[N].camera;if(Qe){let ie=p[Qe];ie||(ie=new Ra,p[Qe]=ie);let he=u.getCameraImage(Qe);ie.sourceTexture=he}}}}for(let $=0;$<A.length;$++){let ae=w[$],fe=A[$];ae!==null&&fe!==void 0&&fe.update(ae,W,l||o)}H&&H(k,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let ee=new _m;ee.setAnimationLoop(re),this.setAnimationLoop=function(k){H=k},this.dispose=function(){}}},Lr=new Bi,Z_=new Ze;function K_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),y=M.envMap,b=M.envMapRotation;y&&(m.envMap.value=y,Lr.copy(b),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),m.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(Lr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let b=y.program;n.uniformBlockBinding(M,b)}function l(M,y){let b=s[M.id];b===void 0&&(g(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(M,A);let w=e.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function h(M){let y=u();M.__bindingPointIndex=y;let b=i.createBuffer(),A=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=s[M.id],b=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,T=b.length;w<T;w++){let C=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,_=C.length;v<_;v++){let S=C[v];if(d(S,w,v,A)===!0){let E=S.__offset,I=Array.isArray(S.value)?S.value:[S.value],L=0;for(let U=0;U<I.length;U++){let F=I[U],X=x(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,E+L,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,L),L+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,b,A){let w=M.value,T=y+"_"+b;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{let C=A[T];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[T]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(M){let y=M.uniforms,b=0,A=16;for(let T=0,C=y.length;T<C;T++){let v=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,S=v.length;_<S;_++){let E=v[_],I=Array.isArray(E.value)?E.value:[E.value];for(let L=0,U=I.length;L<U;L++){let F=I[L],X=x(F),B=b%A,K=B%X.boundary,se=B+K;b+=K,se!==0&&A-se<X.storage&&(b+=A-se),E.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=b,b+=X.storage}}}let w=b%A;return w>0&&(b+=A-w),M.__size=b,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var oh=class{constructor(e={}){let{canvas:t=Xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1;this._outputColorSpace=jt;let w=0,T=0,C=null,v=-1,_=null,S=new xt,E=new xt,I=null,L=new be(0),U=0,F=t.width,X=t.height,B=1,K=null,se=null,z=new xt(0,0,F,X),ne=new xt(0,0,F,X),H=!1,re=new _o,ee=!1,k=!1,W=new Ze,$=new O,ae=new xt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ve(){return C===null?B:1}let N=n;function Qe(P,Y){return t.getContext(P,Y)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ye,!1),N===null){let Y="webgl2";if(N=Qe(Y,P),N===null)throw Qe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ie,he,xe,Xe,ve,He,Ce,We,D,R,G,te,oe,q,Pe,de,J,Se,pe,Te,Oe,Ie,Ee,Ge;function V(){ie=new mv(N),ie.init(),Ie=new q_(N,ie),he=new lv(N,ie,e,Ie),xe=new W_(N,ie),he.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),Xe=new vv(N),ve=new P_,He=new X_(N,ie,xe,ve,he,Ie,Xe),Ce=new hv(b),We=new pv(b),D=new w0(N),Ee=new ov(N,D),R=new gv(N,D,Xe,Ee),G=new yv(N,R,D,Xe),pe=new _v(N,he,He),de=new cv(ve),te=new I_(b,Ce,We,ie,he,Ee,de),oe=new K_(b,ve),q=new D_,Pe=new z_(ie),Se=new rv(b,Ce,We,xe,G,d,c),J=new H_(b,G,he),Ge=new j_(N,Xe,he,xe),Te=new av(N,ie,Xe),Oe=new xv(N,ie,Xe),Xe.programs=te.programs,b.capabilities=he,b.extensions=ie,b.properties=ve,b.renderLists=q,b.shadowMap=J,b.state=xe,b.info=Xe}V();let _e=new cf(b,N);this.xr=_e,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=ie.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ie.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(F,X,!1))},this.getSize=function(P){return P.set(F,X)},this.setSize=function(P,Y,j=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,X=Y,t.width=Math.floor(P*B),t.height=Math.floor(Y*B),j===!0&&(t.style.width=P+"px",t.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(F*B,X*B).floor()},this.setDrawingBufferSize=function(P,Y,j){F=P,X=Y,B=j,t.width=Math.floor(P*j),t.height=Math.floor(Y*j),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(S)},this.getViewport=function(P){return P.copy(z)},this.setViewport=function(P,Y,j,Q){P.isVector4?z.set(P.x,P.y,P.z,P.w):z.set(P,Y,j,Q),xe.viewport(S.copy(z).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(ne)},this.setScissor=function(P,Y,j,Q){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,Y,j,Q),xe.scissor(E.copy(ne).multiplyScalar(B).round())},this.getScissorTest=function(){return H},this.setScissorTest=function(P){xe.setScissorTest(H=P)},this.setOpaqueSort=function(P){K=P},this.setTransparentSort=function(P){se=P},this.getClearColor=function(P){return P.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,j=!0){let Q=0;if(P){let Z=!1;if(C!==null){let we=C.texture.format;Z=we===Ec||we===Ac||we===Tc}if(Z){let we=C.texture.type,Ue=we===_n||we===Js||we===Ao||we===Eo||we===bc||we===Sc,ze=Se.getClearColor(),Fe=Se.getClearAlpha(),et=ze.r,it=ze.g,qe=ze.b;Ue?(g[0]=et,g[1]=it,g[2]=qe,g[3]=Fe,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=et,x[1]=it,x[2]=qe,x[3]=Fe,N.clearBufferiv(N.COLOR,0,x))}else Q|=N.COLOR_BUFFER_BIT}Y&&(Q|=N.DEPTH_BUFFER_BIT),j&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Se.dispose(),q.dispose(),Pe.dispose(),ve.dispose(),Ce.dispose(),We.dispose(),G.dispose(),Ee.dispose(),Ge.dispose(),te.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Gn),_e.removeEventListener("sessionend",Pn),Sn.stop()};function Ae(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let P=Xe.autoReset,Y=J.enabled,j=J.autoUpdate,Q=J.needsUpdate,Z=J.type;V(),Xe.autoReset=P,J.enabled=Y,J.autoUpdate=j,J.needsUpdate=Q,J.type=Z}function ye(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ue(P){let Y=P.target;Y.removeEventListener("dispose",ue),Ne(Y)}function Ne(P){Ye(P),ve.remove(P)}function Ye(P){let Y=ve.get(P).programs;Y!==void 0&&(Y.forEach(function(j){te.releaseProgram(j)}),P.isShaderMaterial&&te.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,j,Q,Z,we){Y===null&&(Y=fe);let Ue=Z.isMesh&&Z.matrixWorld.determinant()<0,ze=jn(P,Y,j,Q,Z);xe.setMaterial(Q,Ue);let Fe=j.index,et=1;if(Q.wireframe===!0){if(Fe=R.getWireframeAttribute(j),Fe===void 0)return;et=2}let it=j.drawRange,qe=j.attributes.position,ft=it.start*et,It=(it.start+it.count)*et;we!==null&&(ft=Math.max(ft,we.start*et),It=Math.min(It,(we.start+we.count)*et)),Fe!==null?(ft=Math.max(ft,0),It=Math.min(It,Fe.count)):qe!=null&&(ft=Math.max(ft,0),It=Math.min(It,qe.count));let Qt=It-ft;if(Qt<0||Qt===1/0)return;Ee.setup(Z,Q,ze,j,Fe);let kt,Ut=Te;if(Fe!==null&&(kt=D.get(Fe),Ut=Oe,Ut.setIndex(kt)),Z.isMesh)Q.wireframe===!0?(xe.setLineWidth(Q.wireframeLinewidth*Ve()),Ut.setMode(N.LINES)):Ut.setMode(N.TRIANGLES);else if(Z.isLine){let $e=Q.linewidth;$e===void 0&&($e=1),xe.setLineWidth($e*Ve()),Z.isLineSegments?Ut.setMode(N.LINES):Z.isLineLoop?Ut.setMode(N.LINE_LOOP):Ut.setMode(N.LINE_STRIP)}else Z.isPoints?Ut.setMode(N.POINTS):Z.isSprite&&Ut.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ut.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))Ut.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let $e=Z._multiDrawStarts,Zt=Z._multiDrawCounts,yt=Z._multiDrawCount,Qn=Fe?D.get(Fe).bytesPerElement:1,Xr=ve.get(Q).currentProgram.getUniforms();for(let ei=0;ei<yt;ei++)Xr.setValue(N,"_gl_DrawID",ei),Ut.render($e[ei]/Qn,Zt[ei])}else if(Z.isInstancedMesh)Ut.renderInstances(ft,Qt,Z.count);else if(j.isInstancedBufferGeometry){let $e=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Zt=Math.min(j.instanceCount,$e);Ut.renderInstances(ft,Qt,Zt)}else Ut.render(ft,Qt)};function wt(P,Y,j){P.transparent===!0&&P.side===Dt&&P.forceSinglePass===!1?(P.side=vn,P.needsUpdate=!0,Ii(P,Y,j),P.side=Oi,P.needsUpdate=!0,Ii(P,Y,j),P.side=Dt):Ii(P,Y,j)}this.compile=function(P,Y,j=null){j===null&&(j=P),p=Pe.get(j),p.init(Y),y.push(p),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),P!==j&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let Q=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let we=Z.material;if(we)if(Array.isArray(we))for(let Ue=0;Ue<we.length;Ue++){let ze=we[Ue];wt(ze,j,Z),Q.add(ze)}else wt(we,j,Z),Q.add(we)}),p=y.pop(),Q},this.compileAsync=function(P,Y,j=null){let Q=this.compile(P,Y,j);return new Promise(Z=>{function we(){if(Q.forEach(function(Ue){ve.get(Ue).currentProgram.isReady()&&Q.delete(Ue)}),Q.size===0){Z(P);return}setTimeout(we,10)}ie.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let gt=null;function bn(P){gt&&gt(P)}function Gn(){Sn.stop()}function Pn(){Sn.start()}let Sn=new _m;Sn.setAnimationLoop(bn),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(P){gt=P,_e.setAnimationLoop(P),P===null?Sn.stop():Sn.start()},_e.addEventListener("sessionstart",Gn),_e.addEventListener("sessionend",Pn),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(Y),Y=_e.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,Y,C),p=Pe.get(P,y.length),p.init(Y),y.push(p),W.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),re.setFromProjectionMatrix(W,Ni,Y.reversedDepth),k=this.localClippingEnabled,ee=de.init(this.clippingPlanes,k),m=q.get(P,M.length),m.init(),M.push(m),_e.enabled===!0&&_e.isPresenting===!0){let we=b.xr.getDepthSensingMesh();we!==null&&Wn(we,Y,-1/0,b.sortObjects)}Wn(P,Y,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(K,se),Re=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Re&&Se.addToRenderList(m,P),this.info.render.frame++,ee===!0&&de.beginShadows();let j=p.state.shadowsArray;J.render(j,P,Y),ee===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,Z=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let we=Y.cameras;if(Z.length>0)for(let Ue=0,ze=we.length;Ue<ze;Ue++){let Fe=we[Ue];_t(Q,Z,P,Fe)}Re&&Se.render(P);for(let Ue=0,ze=we.length;Ue<ze;Ue++){let Fe=we[Ue];Ci(m,P,Fe,Fe.viewport)}}else Z.length>0&&_t(Q,Z,P,Y),Re&&Se.render(P),Ci(m,P,Y);C!==null&&T===0&&(He.updateMultisampleRenderTarget(C),He.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(b,P,Y),Ee.resetDefaultState(),v=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],ee===!0&&de.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Wn(P,Y,j,Q){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||re.intersectsSprite(P)){Q&&ae.setFromMatrixPosition(P.matrixWorld).applyMatrix4(W);let Ue=G.update(P),ze=P.material;ze.visible&&m.push(P,Ue,ze,j,ae.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||re.intersectsObject(P))){let Ue=G.update(P),ze=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ae.copy(P.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ae.copy(Ue.boundingSphere.center)),ae.applyMatrix4(P.matrixWorld).applyMatrix4(W)),Array.isArray(ze)){let Fe=Ue.groups;for(let et=0,it=Fe.length;et<it;et++){let qe=Fe[et],ft=ze[qe.materialIndex];ft&&ft.visible&&m.push(P,Ue,ft,j,ae.z,qe)}}else ze.visible&&m.push(P,Ue,ze,j,ae.z,null)}}let we=P.children;for(let Ue=0,ze=we.length;Ue<ze;Ue++)Wn(we[Ue],Y,j,Q)}function Ci(P,Y,j,Q){let Z=P.opaque,we=P.transmissive,Ue=P.transparent;p.setupLightsView(j),ee===!0&&de.setGlobalState(b.clippingPlanes,j),Q&&xe.viewport(S.copy(Q)),Z.length>0&&le(Z,Y,j),we.length>0&&le(we,Y,j),Ue.length>0&&le(Ue,Y,j),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function _t(P,Y,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new xn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?$n:_n,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let we=p.state.transmissionRenderTarget[Q.id],Ue=Q.viewport||S;we.setSize(Ue.z*b.transmissionResolutionScale,Ue.w*b.transmissionResolutionScale);let ze=b.getRenderTarget(),Fe=b.getActiveCubeFace(),et=b.getActiveMipmapLevel();b.setRenderTarget(we),b.getClearColor(L),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),Re&&Se.render(j);let it=b.toneMapping;b.toneMapping=Ls;let qe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),ee===!0&&de.setGlobalState(b.clippingPlanes,Q),le(P,j,Q),He.updateMultisampleRenderTarget(we),He.updateRenderTargetMipmap(we),ie.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let It=0,Qt=Y.length;It<Qt;It++){let kt=Y[It],Ut=kt.object,$e=kt.geometry,Zt=kt.material,yt=kt.group;if(Zt.side===Dt&&Ut.layers.test(Q.layers)){let Qn=Zt.side;Zt.side=vn,Zt.needsUpdate=!0,ds(Ut,j,Q,$e,Zt,yt),Zt.side=Qn,Zt.needsUpdate=!0,ft=!0}}ft===!0&&(He.updateMultisampleRenderTarget(we),He.updateRenderTargetMipmap(we))}b.setRenderTarget(ze,Fe,et),b.setClearColor(L,U),qe!==void 0&&(Q.viewport=qe),b.toneMapping=it}function le(P,Y,j){let Q=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,we=P.length;Z<we;Z++){let Ue=P[Z],ze=Ue.object,Fe=Ue.geometry,et=Ue.group,it=Ue.material;it.allowOverride===!0&&Q!==null&&(it=Q),ze.layers.test(j.layers)&&ds(ze,Y,j,Fe,it,et)}}function ds(P,Y,j,Q,Z,we){P.onBeforeRender(b,Y,j,Q,Z,we),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(b,Y,j,Q,P,we),Z.transparent===!0&&Z.side===Dt&&Z.forceSinglePass===!1?(Z.side=vn,Z.needsUpdate=!0,b.renderBufferDirect(j,Y,Q,Z,P,we),Z.side=Oi,Z.needsUpdate=!0,b.renderBufferDirect(j,Y,Q,Z,P,we),Z.side=Dt):b.renderBufferDirect(j,Y,Q,Z,P,we),P.onAfterRender(b,Y,j,Q,Z,we)}function Ii(P,Y,j){Y.isScene!==!0&&(Y=fe);let Q=ve.get(P),Z=p.state.lights,we=p.state.shadowsArray,Ue=Z.state.version,ze=te.getParameters(P,Z.state,we,Y,j),Fe=te.getProgramCacheKey(ze),et=Q.programs;Q.environment=P.isMeshStandardMaterial?Y.environment:null,Q.fog=Y.fog,Q.envMap=(P.isMeshStandardMaterial?We:Ce).get(P.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,et===void 0&&(P.addEventListener("dispose",ue),et=new Map,Q.programs=et);let it=et.get(Fe);if(it!==void 0){if(Q.currentProgram===it&&Q.lightsStateVersion===Ue)return pn(P,ze),it}else ze.uniforms=te.getUniforms(P),P.onBeforeCompile(ze,b),it=te.acquireProgram(ze,Fe),et.set(Fe,it),Q.uniforms=ze.uniforms;let qe=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qe.clippingPlanes=de.uniform),pn(P,ze),Q.needsLights=Yi(P),Q.lightsStateVersion=Ue,Q.needsLights&&(qe.ambientLightColor.value=Z.state.ambient,qe.lightProbe.value=Z.state.probe,qe.directionalLights.value=Z.state.directional,qe.directionalLightShadows.value=Z.state.directionalShadow,qe.spotLights.value=Z.state.spot,qe.spotLightShadows.value=Z.state.spotShadow,qe.rectAreaLights.value=Z.state.rectArea,qe.ltc_1.value=Z.state.rectAreaLTC1,qe.ltc_2.value=Z.state.rectAreaLTC2,qe.pointLights.value=Z.state.point,qe.pointLightShadows.value=Z.state.pointShadow,qe.hemisphereLights.value=Z.state.hemi,qe.directionalShadowMap.value=Z.state.directionalShadowMap,qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,qe.spotShadowMap.value=Z.state.spotShadowMap,qe.spotLightMatrix.value=Z.state.spotLightMatrix,qe.spotLightMap.value=Z.state.spotLightMap,qe.pointShadowMap.value=Z.state.pointShadowMap,qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.currentProgram=it,Q.uniformsList=null,it}function en(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=Do.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function pn(P,Y){let j=ve.get(P);j.outputColorSpace=Y.outputColorSpace,j.batching=Y.batching,j.batchingColor=Y.batchingColor,j.instancing=Y.instancing,j.instancingColor=Y.instancingColor,j.instancingMorph=Y.instancingMorph,j.skinning=Y.skinning,j.morphTargets=Y.morphTargets,j.morphNormals=Y.morphNormals,j.morphColors=Y.morphColors,j.morphTargetsCount=Y.morphTargetsCount,j.numClippingPlanes=Y.numClippingPlanes,j.numIntersection=Y.numClipIntersection,j.vertexAlphas=Y.vertexAlphas,j.vertexTangents=Y.vertexTangents,j.toneMapping=Y.toneMapping}function jn(P,Y,j,Q,Z){Y.isScene!==!0&&(Y=fe),He.resetTextureUnits();let we=Y.fog,Ue=Q.isMeshStandardMaterial?Y.environment:null,ze=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:gn,Fe=(Q.isMeshStandardMaterial?We:Ce).get(Q.envMap||Ue),et=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,it=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),qe=!!j.morphAttributes.position,ft=!!j.morphAttributes.normal,It=!!j.morphAttributes.color,Qt=Ls;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Qt=b.toneMapping);let kt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ut=kt!==void 0?kt.length:0,$e=ve.get(Q),Zt=p.state.lights;if(ee===!0&&(k===!0||P!==_)){let Dn=P===_&&Q.id===v;de.setState(Q,P,Dn)}let yt=!1;Q.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Zt.state.version||$e.outputColorSpace!==ze||Z.isBatchedMesh&&$e.batching===!1||!Z.isBatchedMesh&&$e.batching===!0||Z.isBatchedMesh&&$e.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&$e.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&$e.instancing===!1||!Z.isInstancedMesh&&$e.instancing===!0||Z.isSkinnedMesh&&$e.skinning===!1||!Z.isSkinnedMesh&&$e.skinning===!0||Z.isInstancedMesh&&$e.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&$e.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&$e.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&$e.instancingMorph===!1&&Z.morphTexture!==null||$e.envMap!==Fe||Q.fog===!0&&$e.fog!==we||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==de.numPlanes||$e.numIntersection!==de.numIntersection)||$e.vertexAlphas!==et||$e.vertexTangents!==it||$e.morphTargets!==qe||$e.morphNormals!==ft||$e.morphColors!==It||$e.toneMapping!==Qt||$e.morphTargetsCount!==Ut)&&(yt=!0):(yt=!0,$e.__version=Q.version);let Qn=$e.currentProgram;yt===!0&&(Qn=Ii(Q,Y,Z));let Xr=!1,ei=!1,ea=!1,Kt=Qn.getUniforms(),fi=$e.uniforms;if(xe.useProgram(Qn.program)&&(Xr=!0,ei=!0,ea=!0),Q.id!==v&&(v=Q.id,ei=!0),Xr||_!==P){xe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Kt.setValue(N,"projectionMatrix",P.projectionMatrix),Kt.setValue(N,"viewMatrix",P.matrixWorldInverse);let Xn=Kt.map.cameraPosition;Xn!==void 0&&Xn.setValue(N,$.setFromMatrixPosition(P.matrixWorld)),he.logarithmicDepthBuffer&&Kt.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Kt.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,ei=!0,ea=!0)}if(Z.isSkinnedMesh){Kt.setOptional(N,Z,"bindMatrix"),Kt.setOptional(N,Z,"bindMatrixInverse");let Dn=Z.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Kt.setValue(N,"boneTexture",Dn.boneTexture,He))}Z.isBatchedMesh&&(Kt.setOptional(N,Z,"batchingTexture"),Kt.setValue(N,"batchingTexture",Z._matricesTexture,He),Kt.setOptional(N,Z,"batchingIdTexture"),Kt.setValue(N,"batchingIdTexture",Z._indirectTexture,He),Kt.setOptional(N,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Kt.setValue(N,"batchingColorTexture",Z._colorsTexture,He));let di=j.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&pe.update(Z,j,Qn),(ei||$e.receiveShadow!==Z.receiveShadow)&&($e.receiveShadow=Z.receiveShadow,Kt.setValue(N,"receiveShadow",Z.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(fi.envMap.value=Fe,fi.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&Y.environment!==null&&(fi.envMapIntensity.value=Y.environmentIntensity),ei&&(Kt.setValue(N,"toneMappingExposure",b.toneMappingExposure),$e.needsLights&&qi(fi,ea),we&&Q.fog===!0&&oe.refreshFogUniforms(fi,we),oe.refreshMaterialUniforms(fi,Q,B,X,p.state.transmissionRenderTarget[P.id]),Do.upload(N,en($e),fi,He)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Do.upload(N,en($e),fi,He),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Kt.setValue(N,"center",Z.center),Kt.setValue(N,"modelViewMatrix",Z.modelViewMatrix),Kt.setValue(N,"normalMatrix",Z.normalMatrix),Kt.setValue(N,"modelMatrix",Z.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Dn=Q.uniformsGroups;for(let Xn=0,Fh=Dn.length;Xn<Fh;Xn++){let cr=Dn[Xn];Ge.update(cr,Qn),Ge.bind(cr,Qn)}}return Qn}function qi(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function Yi(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,Y,j){let Q=ve.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ve.get(P.texture).__webglTexture=Y,ve.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){let j=ve.get(P);j.__webglFramebuffer=Y,j.__useDefaultFramebuffer=Y===void 0};let ui=N.createFramebuffer();this.setRenderTarget=function(P,Y=0,j=0){C=P,w=Y,T=j;let Q=!0,Z=null,we=!1,Ue=!1;if(P){let Fe=ve.get(P);if(Fe.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(Fe.__webglFramebuffer===void 0)He.setupRenderTarget(P);else if(Fe.__hasExternalTextures)He.rebindTextures(P,ve.get(P.texture).__webglTexture,ve.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let qe=P.depthTexture;if(Fe.__boundDepthTexture!==qe){if(qe!==null&&ve.has(qe)&&(P.width!==qe.image.width||P.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(P)}}let et=P.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ue=!0);let it=ve.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(it[Y])?Z=it[Y][j]:Z=it[Y],we=!0):P.samples>0&&He.useMultisampledRTT(P)===!1?Z=ve.get(P).__webglMultisampledFramebuffer:Array.isArray(it)?Z=it[j]:Z=it,S.copy(P.viewport),E.copy(P.scissor),I=P.scissorTest}else S.copy(z).multiplyScalar(B).floor(),E.copy(ne).multiplyScalar(B).floor(),I=H;if(j!==0&&(Z=ui),xe.bindFramebuffer(N.FRAMEBUFFER,Z)&&Q&&xe.drawBuffers(P,Z),xe.viewport(S),xe.scissor(E),xe.setScissorTest(I),we){let Fe=ve.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Fe.__webglTexture,j)}else if(Ue){let Fe=Y;for(let et=0;et<P.textures.length;et++){let it=ve.get(P.textures[et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+et,it.__webglTexture,j,Fe)}}else if(P!==null&&j!==0){let Fe=ve.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,j)}v=-1},this.readRenderTargetPixels=function(P,Y,j,Q,Z,we,Ue,ze=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(Fe=Fe[Ue]),Fe){xe.bindFramebuffer(N.FRAMEBUFFER,Fe);try{let et=P.textures[ze],it=et.format,qe=et.type;if(!he.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-Q&&j>=0&&j<=P.height-Z&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ze),N.readPixels(Y,j,Q,Z,Ie.convert(it),Ie.convert(qe),we))}finally{let et=C!==null?ve.get(C).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(P,Y,j,Q,Z,we,Ue,ze=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(Fe=Fe[Ue]),Fe)if(Y>=0&&Y<=P.width-Q&&j>=0&&j<=P.height-Z){xe.bindFramebuffer(N.FRAMEBUFFER,Fe);let et=P.textures[ze],it=et.format,qe=et.type;if(!he.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ft),N.bufferData(N.PIXEL_PACK_BUFFER,we.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ze),N.readPixels(Y,j,Q,Z,Ie.convert(it),Ie.convert(qe),0);let It=C!==null?ve.get(C).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,It);let Qt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await qp(N,Qt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ft),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,we),N.deleteBuffer(ft),N.deleteSync(Qt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,j=0){let Q=Math.pow(2,-j),Z=Math.floor(P.image.width*Q),we=Math.floor(P.image.height*Q),Ue=Y!==null?Y.x:0,ze=Y!==null?Y.y:0;He.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Ue,ze,Z,we),xe.unbindTexture()};let Ln=N.createFramebuffer(),Jn=N.createFramebuffer();this.copyTextureToTexture=function(P,Y,j=null,Q=null,Z=0,we=null){we===null&&(Z!==0?(ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=Z,Z=0):we=0);let Ue,ze,Fe,et,it,qe,ft,It,Qt,kt=P.isCompressedTexture?P.mipmaps[we]:P.image;if(j!==null)Ue=j.max.x-j.min.x,ze=j.max.y-j.min.y,Fe=j.isBox3?j.max.z-j.min.z:1,et=j.min.x,it=j.min.y,qe=j.isBox3?j.min.z:0;else{let di=Math.pow(2,-Z);Ue=Math.floor(kt.width*di),ze=Math.floor(kt.height*di),P.isDataArrayTexture?Fe=kt.depth:P.isData3DTexture?Fe=Math.floor(kt.depth*di):Fe=1,et=0,it=0,qe=0}Q!==null?(ft=Q.x,It=Q.y,Qt=Q.z):(ft=0,It=0,Qt=0);let Ut=Ie.convert(Y.format),$e=Ie.convert(Y.type),Zt;Y.isData3DTexture?(He.setTexture3D(Y,0),Zt=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(He.setTexture2DArray(Y,0),Zt=N.TEXTURE_2D_ARRAY):(He.setTexture2D(Y,0),Zt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);let yt=N.getParameter(N.UNPACK_ROW_LENGTH),Qn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Xr=N.getParameter(N.UNPACK_SKIP_PIXELS),ei=N.getParameter(N.UNPACK_SKIP_ROWS),ea=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,kt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,kt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,et),N.pixelStorei(N.UNPACK_SKIP_ROWS,it),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);let Kt=P.isDataArrayTexture||P.isData3DTexture,fi=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){let di=ve.get(P),Dn=ve.get(Y),Xn=ve.get(di.__renderTarget),Fh=ve.get(Dn.__renderTarget);xe.bindFramebuffer(N.READ_FRAMEBUFFER,Xn.__webglFramebuffer),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Fh.__webglFramebuffer);for(let cr=0;cr<Fe;cr++)Kt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.get(P).__webglTexture,Z,qe+cr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.get(Y).__webglTexture,we,Qt+cr)),N.blitFramebuffer(et,it,Ue,ze,ft,It,Ue,ze,N.DEPTH_BUFFER_BIT,N.NEAREST);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||ve.has(P)){let di=ve.get(P),Dn=ve.get(Y);xe.bindFramebuffer(N.READ_FRAMEBUFFER,Ln),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jn);for(let Xn=0;Xn<Fe;Xn++)Kt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,di.__webglTexture,Z,qe+Xn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,di.__webglTexture,Z),fi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Dn.__webglTexture,we,Qt+Xn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Dn.__webglTexture,we),Z!==0?N.blitFramebuffer(et,it,Ue,ze,ft,It,Ue,ze,N.COLOR_BUFFER_BIT,N.NEAREST):fi?N.copyTexSubImage3D(Zt,we,ft,It,Qt+Xn,et,it,Ue,ze):N.copyTexSubImage2D(Zt,we,ft,It,et,it,Ue,ze);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fi?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Zt,we,ft,It,Qt,Ue,ze,Fe,Ut,$e,kt.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(Zt,we,ft,It,Qt,Ue,ze,Fe,Ut,kt.data):N.texSubImage3D(Zt,we,ft,It,Qt,Ue,ze,Fe,Ut,$e,kt):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,we,ft,It,Ue,ze,Ut,$e,kt.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,we,ft,It,kt.width,kt.height,Ut,kt.data):N.texSubImage2D(N.TEXTURE_2D,we,ft,It,Ue,ze,Ut,$e,kt);N.pixelStorei(N.UNPACK_ROW_LENGTH,yt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Qn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xr),N.pixelStorei(N.UNPACK_SKIP_ROWS,ei),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ea),we===0&&Y.generateMipmaps&&N.generateMipmap(Zt),xe.unbindTexture()},this.initRenderTarget=function(P){ve.get(P).__webglFramebuffer===void 0&&He.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?He.setTextureCube(P,0):P.isData3DTexture?He.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?He.setTexture2DArray(P,0):He.setTexture2D(P,0),xe.unbindTexture()},this.resetState=function(){w=0,T=0,C=null,xe.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Za=new O;function Mi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Za.copy(e),Za[n]=0,Za.normalize();let l=.5*o/(o+a),h=1-Za.angleTo(i)/c;return Math.sign(Za[t])===1?h*l:a/(o+a)+l+l*(1-h)}var lh=class i extends Ct{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,h=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new O,m=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[M+0]=Mi(x,l,"z","y",r,n),d[M+1]=1-Mi(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[M+0]=1-Mi(x,l,"z","y",r,n),d[M+1]=1-Mi(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[M+0]=1-Mi(x,l,"x","z",r,e),d[M+1]=Mi(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[M+0]=1-Mi(x,l,"x","z",r,e),d[M+1]=1-Mi(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[M+0]=1-Mi(x,l,"x","y",r,e),d[M+1]=1-Mi(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[M+0]=Mi(x,l,"x","y",r,e),d[M+1]=1-Mi(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Tm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Mt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=wm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=wm(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function wm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Vt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function uf(i,e){if(e===Ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Co||e===Ya){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Co)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ht=(...i)=>new O(...i),je=Math.PI,On=2*je,me=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),tt=(i,e,t)=>i+(e-i)*t,Tt=(i,e)=>(i%e+e)%e;function ai(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}var ot=(i,e=0,t=.68,n={})=>new ki({color:i,roughness:t,metalness:e,...n}),ln=(i,e=1)=>new Yt({color:new be(i).multiplyScalar(e)});function $t(i,e=0,t=0,n=0){let s=new ii;return s.position.set(e,t,n),i?.add(s),s}function Gt(i,e,t,n=0,s=0,r=0){let o=new Pt(e,t);return o.position.set(n,s,r),i.add(o),o}function at(i,e,t,n,s,r,o,a,c=0){return Gt(i,c?new lh(r,o,a,2,c):new Ct(r,o,a),e,t,n,s)}function ff(i,e,t,n=.008,s=0){let r=new js(t.map(o=>Ht(...o)));return Gt(i,new Na(r,s||Math.max(1,t.length*2),n,6,!1),e)}function is(i,e,t,n,s,r=!1){let o=[],a=[],c=[];for(let h=0;h<=n;h++)for(let u=0;u<=t;u++){let f=u/t,d=h/n,g=s(f,d,u,h);if(o.push(...g),a.push(f,d),u&&h){let x=h*(t+1)+u,m=x-1,p=x-t-1,M=p-1;c.push(...r?[M,m,p,p,m,x]:[M,p,m,p,x,m])}}let l=new Mt;return l.setAttribute("position",new Ke(o,3)),l.setAttribute("uv",new Ke(a,2)),l.setIndex(c),l.computeVertexNormals(),Gt(i,l,e)}function Vi(i,e=!1,t=!1){i.updateWorldMatrix(!0,!0);let n=i.matrixWorld.clone().invert(),s=new Map,r=new Set;i.traverse(o=>{if(o.isMesh){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(new Ze().multiplyMatrices(n,o.matrixWorld)),s.has(o.material)||s.set(o.material,[]),s.get(o.material).push(a),r.add(o.geometry)}}),i.clear();for(let[o,a]of s){let c=Gt(i,Tm(a),o);c.castShadow=e,c.receiveShadow=t;for(let l of a)l.dispose()}for(let o of r)o.dispose();return i}function Nr(i){let e=new Set,t=new Set;i.traverse(n=>{n.isMesh&&(t.add(n.geometry),e.add(n.material),n.isInstancedMesh&&n.dispose())});for(let n of e)n.dispose();for(let n of t)n.userData.fleet||n.dispose();i.removeFromParent()}function ch(i,e,t,n=.8){let s=new Lt({transparent:!0,depthWrite:!1,uniforms:{op:{value:n}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;uniform float op;void main(){vec2 a=q*q;gl_FragColor=vec4(0.002,0.004,0.008,op*(1.-smoothstep(.1,1.,sqrt(length(a)))));}"}),r=Gt(i,new fn(e,t),s,0,.018,0);return r.rotation.x=-je/2,r}var bi={},li=[],ss=[],Qs=[],Bn=10.5,Wt=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Si=(i,e)=>Math.atan2(e.x-i.x,i.z-e.z),dn=i=>Tt(i+je,je*2)-je,Me=(i,e,t=0)=>({x:i.x+Math.cos(i.h)*e+Math.sin(i.h)*t,z:i.z+Math.sin(i.h)*e-Math.cos(i.h)*t,h:i.h}),pf=i=>me(i)**2*(3-2*me(i)),Ft=(i,e)=>pf((-e-685)/1090)*(104+16*Math.sin(i*.009)+13*Math.sin(e*.014)),Am=i=>pf((735-Math.max(Math.abs(i.x),Math.abs(i.z)))/445);function Fo(i,e){if(i.region!=="city")return 2;let t=Tt(e+(i.a.x===i.b.x?0:10),20);return t<7?2:t<8.6?1:0}function rs(i){let e=Me(i,0,1);return Math.atan(Ft(e.x,e.z)-Ft(i.x,i.z))}function wi(i,e,t,n){let s=bi[i]={id:i,x:e,z:t,name:n,links:[]};n&&Qs.push(s)}wi("peak",-530,-1730,"Mountain Pass");wi("forest",-1134,-1200,"Forest Road");wi("hill",252,-1200,"Hillside");wi("old",-1134,-630,"Old Town");wi("town",252,-630,"Downtown");wi("sub",-1134,0,"Suburbs");wi("works",1134,0,"Industrial");wi("sea",-1134,756,"Coast");wi("hwy",0,756,"Highway");wi("port",1134,756,"Docks");for(let i=0;i<5;i++)for(let e=0;e<5;e++)wi(""+i+e,(i-2)*126,(e-2)*126,i===2&&e===2?"Neon City":"");var hh=new Map;function J_(i,e,t){let n=e.x-i.x,s=e.z-i.z,r=Math.hypot(n,s),o={p:i,q:e,e:t,dx:n,dz:s,l:r,h:Math.atan2(n,-s)};e.s=i.s+r;for(let a=Math.floor((i.x-32)/40);a<=Math.floor((i.x+32)/40);a++)for(let c=Math.floor((i.z-32)/40);c<=Math.floor((i.z+32)/40);c++){let l=a*1e3+c;hh.has(l)||hh.set(l,[]),hh.get(l).push(o)}}function Bt(i,e=!1){let t=1/0,n;for(let s of hh.get(Math.floor(i.x/40)*1e3+Math.floor(i.z/40))||[]){let r=i.x-s.p.x,o=i.z-s.p.z,a=me((r*s.dx+o*s.dz)/(s.l*s.l)),c=r-a*s.dx,l=o-a*s.dz;if(e){if(a===0&&s.p.s===0||a===1&&s.q.s===s.e.len){let u=(c*s.dx+l*s.dz)/s.l,f=(c*s.dz-l*s.dx)/s.l,d=u-me(u,-Bn,Bn),g=f-me(f,-Bn,Bn);c=(d*s.dx+g*s.dz)/s.l,l=(d*s.dz-g*s.dx)/s.l}else{let u=Math.max(0,1-Bn/Math.max(.001,Math.hypot(c,l)));c*=u,l*=u}if(!c&&!l)return{d:0}}let h=c*c+l*l;h>=t||(t=h,n={x:i.x-c,z:i.z-l,h:s.h,edge:s.e,s:s.p.s+a*s.l,d:Math.sqrt(h)})}return n}function Xt(i,e){e=me(e,0,i.len);let t=Math.min(i.pts.length-2,Math.floor(e/i.len*(i.pts.length-1)));for(;t>0&&i.pts[t].s>e;)t--;for(;t<i.pts.length-2&&i.pts[t+1].s<e;)t++;let n=i.pts[t],s=i.pts[t+1],r=(e-n.s)/(s.s-n.s);return{x:tt(n.x,s.x,r),z:tt(n.z,s.z,r),h:n.h+dn(s.h-n.h)*r}}function vt(i,e,t,...n){let s=bi[i],r=bi[e],o=[],a=[s,...n.map(([l,h])=>({x:l,z:h})),r],c={a:s,b:r,region:t,pts:o,id:li.length};li.push(c),t==="city"&&ss.push(c),s.links.push(c),r.links.push(c);for(let l=0;l<a.length-1;l++){let h=a[l],u=a[l+1],f=a[l-1]||h,d=a[l+2]||u,g=Math.ceil(Wt(h,u)/4);for(let x=0;x<g;x++){let p=function(M){return tt(h[M],u[M],pf(m))+m*(1-m)*.5*((1-m)*(u[M]-f[M])-m*(d[M]-h[M]))},m=x/g;o.push({x:p("x"),z:p("z"),s:0})}}o.push({x:r.x,z:r.z}),o.forEach((l,h)=>{h&&J_(o[h-1],l,c),l.h=Si(o[h-1]||l,o[h+1]||l)}),c.len=o.at(-1).s}for(let i=0;i<5;i++)for(let e=0;e<5;e++)i<4&&vt(""+i+e,""+(i+1)+e,"city"),e<4&&vt(""+i+(e+1),""+i+e,"city");for(let[i,e,t]of[["wgate",-1570,-630],["mill",-1570,-1200],["falls",-1570,-1830],["summit",-530,-2010],["ridge",660,-1880],["look",1160,-1200],["quarry",1600,-1200],["east",1600,-630],["vale",-602,-1200],["orchard",-602,-906],["lodge",-925,-900],["terrace",-122,-918],["court",-602,-630],["library",-252,-630],["square",-252,-431],["opera",0,-431],["museum",0,-630],["bank",252,-431],["plaza",530,-630],["arena",530,-252],["estate",-1134,-316],["gardens",-602,-316],["west",-602,0],["parks",-602,375],["cove",-602,740],["school",-1134,375],["oaks",-1570,0],["villa",-1570,375],["cliff",-1570,735],["pier",-1134,1120],["isle",0,1120],["wharf",610,740],["south",0,458],["arc",-252,458],["slip",252,458],["plant",610,458],["pierRd",1134,458],["freight",1600,458],["depot",1600,0],["silos",1600,756],["supply",1134,-630],["factory",1134,-252],["market",610,0],["tower",610,252],["garage",-854,0],["lane",-854,214],["courtEnd",-854,-195],["bend",-1356,204],["toll",-1356,-316],["runway",878,0],["yards",878,252],["shed",878,458],["steps",0,-910],["chapel",-924,-630],["arch",-924,-466],["baths",-602,-466],["green",-1356,375]])wi(i,e,t);function mt(i,...e){for(let t=1;t<e.length;t++)vt(e[t-1],e[t],i)}vt("peak","forest","pass",[-744,-1670],[-773,-1480],[-962,-1512],[-1108,-1415]);vt("peak","hill","pass",[-280,-1660],[-206,-1494],[83,-1550],[228,-1426]);vt("forest","old","forest",[-1052,-1019],[-1162,-827]);vt("hill","town","hill",[352,-986],[240,-856]);vt("mill","falls","pass",[-1660,-1377],[-1430,-1540]);vt("falls","summit","pass",[-1280,-1926],[-1050,-1777],[-831,-1998]);vt("summit","ridge","pass",[-252,-1937],[85,-2060],[423,-1864]);vt("ridge","look","pass",[877,-1750],[834,-1516],[1052,-1444]);mt("pass","summit","peak");vt("ridge","hill","hill",[509,-1643],[545,-1405]);vt("forest","mill","forest",[-1341,-1255]);vt("forest","vale","trail",[-953,-1136],[-781,-1277]);vt("vale","hill","forest",[-394,-1300],[-89,-1167],[120,-1287]);vt("hill","look","forest",[594,-1057],[820,-1238]);vt("look","quarry","trail",[1426,-1086]);vt("mill","wgate","forest",[-1460,-911]);vt("quarry","east","hill",[1471,-922]);vt("look","supply","hill",[1189,-984],[1071,-839]);vt("vale","orchard","forest",[-556,-1048]);mt("hill","orchard","court");vt("orchard","terrace","hill",[-310,-826]);mt("old","terrace","steps","museum");mt("trail","orchard","lodge","chapel");mt("old","wgate","old","chapel","court","library");mt("old","chapel","arch","baths","court");mt("town","library","museum","town","plaza");mt("town","library","square","00");mt("town","square","opera","bank","town");mt("town","museum","opera","20");mt("town","bank","40");mt("town","42","market");mt("town","40","arena","plaza");mt("town","arena","factory");mt("works","plaza","supply","east");mt("sub","old","estate","sub");mt("sub","oaks","sub","garage","west","02");mt("sub","estate","gardens","baths");mt("sub","gardens","west","parks");mt("sub","courtEnd","garage","lane");vt("lane","parks","sub",[-714,228]);vt("sub","school","sub",[-1068,155]);vt("school","sea","sea",[-1194,555]);vt("wgate","toll","sub",[-1535,-397]);mt("sub","toll","estate");vt("toll","oaks","sub",[-1360,-118]);vt("oaks","villa","sub",[-1676,211]);mt("sub","villa","green","school","parks");vt("green","bend","sub");vt("villa","cliff","sea",[-1630,572]);mt("sea","cliff","sea","cove");vt("cove","hwy","sea",[-382,676],[-180,741]);mt("sea","parks","cove");mt("bridge","sea","pier","isle","hwy");mt("hwy","24","south","hwy");mt("hwy","04","arc","south","slip","44");vt("parks","arc","hwy",[-424,505]);mt("hwy","slip","plant","wharf");mt("hwy","market","tower","plant");mt("port","hwy","wharf","port","silos");mt("works","supply","factory","works","pierRd","port");mt("works","east","depot","freight","silos");mt("works","market","runway","works","depot");mt("works","44","tower","yards","runway");mt("works","yards","shed","pierRd","freight");mt("works","plant","shed");vt("arena","market","town",[593,-148]);vt("runway","factory","works",[895,-166]);var Cn=[{name:"Arcade Sprint",reward:2450,stops:["23","21","41","44","14","10","30"]},{name:"Harbor Run",reward:4200,stops:["32","42","40","town","works","port","hwy"]},{name:"Westbound",reward:5200,stops:["port","hwy","sea","sub","old","town"]},{name:"Summit Rush",reward:6800,stops:["old","forest","peak","hill","town","40","42","22"]},{name:"City Limits",reward:8900,stops:["24","hwy","sea","old","peak","town","works","port"]},{name:"Bay Crossing",reward:4600,stops:["04","arc","south","hwy","isle","pier","sea","cliff"]},{name:"Timberline",reward:6800,stops:["forest","vale","hill","ridge","summit","falls","mill"]},{name:"Freight Shift",reward:3800,stops:["works","depot","freight","shed","yards","runway","factory","arena"]},{name:"Old Town Dash",reward:3400,stops:["00","square","opera","museum","court","chapel","arch","baths","west","02"]}],df=new Map;function Us(i,e){let t=i.id+">"+e.id;if(df.has(t))return df.get(t);let n={[i.id]:0},s={},r=new Set([i]);for(;r.size;){let c=[...r].sort((l,h)=>n[l.id]-n[h.id])[0];if(r.delete(c),c===e)break;for(let l of c.links){let h=c===l.a?l.b:l.a,u=n[c.id]+l.len;u>=(n[h.id]??1/0)-.001||(n[h.id]=u,s[h.id]={p:c,e:l},r.add(h))}}let o=[];for(let c=e;c!==i;){let{p:l,e:h}=s[c.id];o.unshift({e:h,forward:l===h.a}),c=l}let a={length:n[e.id],steps:o};return df.set(t,a),a}function Em(i){return i.flatMap(({e,forward:t})=>t?e.pts.slice(1):e.pts.slice(0,-1).reverse())}function Oo(i,e){let t=Bt(i),n=t.edge,s=Us(n.a,e),r=Us(n.b,e),o=t.s+s.length<=n.len-t.s+r.length,a=o?n.pts.filter(c=>c.s<t.s).reverse():n.pts.filter(c=>c.s>t.s);return[i,...a,...Em((o?s:r).steps)]}function Bo(i){return Math.max(Math.abs(i.x),Math.abs(i.z))<309?bi[22]:Qs.reduce((e,t)=>Wt(i,e)<Wt(i,t)?e:t)}function mf(i){i.gates=i.stops.map(e=>bi[e]),i.path=[i.gates[0]],i.length=0,i.splits=[0];for(let e=1;e<i.gates.length;e++){let t=Us(i.gates[e-1],i.gates[e]);i.path.push(...Em(t.steps)),i.length+=t.length,i.splits.push(i.length)}return i.origin={...i.gates[0],h:Si(i.path[0],i.path[1])},i}Cn.forEach(mf);var gf=["Economy","Hot hatches","Japanese sport","Muscle","European sport","Supercars","Hypercars","Legends"];function Rm(i){[[0,"1.6 I4","FWD"],[1,"2.0 I4 turbo","FWD"],[2,"3.0 straight-six","RWD"],[3,"5.2 V8","RWD"],[5,"5.0 V10","RWD"],[6,"6.0 V12","AWD"]].forEach(([n,s,r],o)=>Object.assign(i[o],{family:n,engine:s,drive:r})),i[4].price=198e3,i[5].price=1e6;function t(n,s,r,o,a,c,l,h,u,f,d,g,x){let[m,p,M,...y]=x;i.push({family:n,name:s,type:r,grade:o,price:a,speed:c,acc:l,grip:h,armor:u,color:f,engine:d,drive:g,z:[m/2,p/2,M/2,...y]})}t(0,"Pico 12","City hatch","D",2e3,151,5.28,10.8,98,5,"1.2 I3","FWD",[1.66,3.62,2.36,.98,1.485,-1.07,-.47,1.26,1.69,.294]),t(0,"Hale LX","Family sedan","D",3800,174,5.59,10.2,122,3,"1.8 I4","FWD",[1.76,4.48,2.64,.936,1.46,-1.12,-.38,.85,1.56,.316]),t(0,"Otto 80","Classic liftback","D",5200,181,5.96,10.6,107,8,"1.8 I4","RWD",[1.69,4.02,2.48,.879,1.322,-.87,-.28,.53,1.67,.302]),t(0,"Norr 240","Estate","C",7900,188,6.12,10.41,154,9,"2.3 I5","RWD",[1.84,4.77,2.78,1.012,1.513,-1.09,-.5,1.85,2.246,.333]),t(1,"Lumo A2","Pocket rocket","C",9400,199,6.91,11.72,111,1,"1.5 I3 turbo","FWD",[1.76,3.83,2.45,.967,1.419,-1.08,-.51,1.17,1.758,.317]),t(1,"Brix R","Rally hatch","C",17600,216,7.41,12.41,138,2,"1.6 I4 turbo","AWD",[1.85,4.09,2.54,1.01,1.442,-1.16,-.47,1.17,1.86,.331]),t(1,"Sable ST","Shooting brake","B",24700,231,7.82,12.68,135,10,"2.5 I5 turbo","AWD",[1.87,4.42,2.69,.957,1.357,-1.05,-.31,1.13,1.94,.341]),t(2,"Aki ZR","Roadster","C",20800,208,7.08,13.38,106,0,"2.0 I4","RWD",[1.74,3.97,2.33,.85,1.231,-.757,-.065,.491,1.13,.313]),t(2,"Kite 86","Drift coupe","B",32300,245,8.14,12.87,122,3,"2.0 boxer","RWD",[1.79,4.32,2.56,.878,1.287,-.92,-.136,.54,1.62,.326]),t(2,"Sora TT","Rotary coupe","B",45500,261,8.81,13.37,119,1,"Twin rotor","RWD",[1.84,4.34,2.47,.857,1.224,-.872,-.11,.37,1.63,.33]),t(2,"Raiden 4","Rally sedan","A",58800,267,9.87,13.54,157,2,"2.5 boxer turbo","AWD",[1.86,4.56,2.66,1,1.427,-1.14,-.411,.91,1.621,.343]),t(2,"Kumo R","Twin-turbo GT","A",74800,289,10.57,14.02,159,8,"3.8 V6 turbo","AWD",[1.948,4.657,2.785,.965,1.326,-1.026,-.23,.58,1.64,.357]),t(3,"Duke 69","Classic fastback","B",35700,239,8.98,11.22,160,10,"6.4 V8","RWD",[1.93,4.86,2.81,.948,1.312,-.842,-.17,.67,1.86,.355]),t(3,"Marauder","Muscle sedan","A",64800,279,10.42,12.84,190,4,"6.2 V8","RWD",[2,4.99,2.958,1.038,1.455,-1.179,-.402,.95,1.826,.366]),t(3,"Bison Z","Supercharged GT","A",98900,304,11.27,13.74,176,0,"6.8 V8","RWD",[2,4.72,2.735,.93,1.288,-.705,.015,.67,1.82,.36]),t(4,"Kern M3","Sport saloon","A",61200,272,9.89,13.64,149,5,"3.0 straight-six","RWD",[1.887,4.716,2.85,.981,1.41,-1.084,-.286,.866,1.627,.348]),t(4,"Aero 6","Sport wagon","A",88900,296,10.77,13.83,181,8,"4.0 V8 turbo","AWD",[1.966,4.948,2.93,1.03,1.443,-1.237,-.465,1.624,2.241,.37]),t(4,"Lenz SL","Grand roadster","A",115e3,307,10.79,14.16,142,9,"4.2 V8","RWD",[1.942,4.615,2.72,.948,1.278,-.659,.123,.698,1.424,.355]),t(4,"Falk 9","Rear-engine GT","S",149500,323,11.53,15.15,146,10,"3.8 flat-six","RWD",[1.916,4.483,2.45,.882,1.261,-1.206,-.45,.254,1.818,.35]),t(4,"Voss GTR","Touring special","S",178e3,329,11.99,15.48,161,3,"4.4 V8 turbo","AWD",[2,4.824,2.83,.892,1.257,-.725,.077,.67,1.736,.363]),t(5,"Orsa V","Mid-engine V8","S",21e4,331,12.1,15.29,151,0,"3.9 V8 turbo","RWD",[1.984,4.502,2.66,.877,1.194,-1.314,-.316,.27,1.59,.352]),t(5,"Talon S","Speedster","S",295e3,319,12.42,16.23,132,5,"4.6 V8","RWD",[1.981,4.303,2.53,.834,1.127,-1.186,-.46,.236,1.401,.338]),t(5,"Dardo 12","V12 wedge","S",421e3,350,12.83,15.93,158,1,"6.5 V12","AWD",[2.056,4.772,2.792,.875,1.154,-1.531,-.389,.284,1.344,.36]),t(5,"Fiero LM","Endurance GT","X",629e3,362,13.1,16.74,154,2,"4.0 V6 turbo","RWD",[2.043,4.68,2.73,.855,1.135,-1.368,-.372,.29,1.42,.356]),t(5,"Veloce","Front-engine V12","X",879e3,377,13.67,16.25,169,9,"6.8 V12","RWD",[2.014,4.89,2.9,.904,1.207,-.71,.125,.61,1.79,.366]),t(6,"Prism E","Electric GT","X",114e4,365,15.71,16.94,189,7,"Quad electric","AWD",[2.016,4.713,2.85,.922,1.25,-1.24,-.419,.51,1.89,.364]),t(6,"Aster V16","Grand hypercar","X",245e4,415,15.02,17.03,200,8,"8.0 V16","AWD",[2.067,4.8,2.756,.891,1.187,-1.294,-.37,.4,1.611,.37]),t(6,"Nova XR","Active aero","X",475e4,441,16.83,18.03,178,6,"5.0 V8 hybrid","AWD",[2.086,4.787,2.847,.848,1.123,-1.417,-.455,.312,1.57,.354]),t(7,"Ghost 73","Street legend","S",0,322,11.7,16.07,166,3,"3.2 straight-six","RWD",[1.89,4.29,2.548,.894,1.286,-.819,-.198,.67,1.482,.33]),t(7,"Helix P1","Prototype","X",0,426,16.27,19.33,167,10,"V10 hybrid","AWD",[2.06,4.92,2.916,.842,1.142,-1.373,-.48,.234,1.443,.357])}var nt=[{name:"Kora S1",type:"Street Coupe",grade:"D",price:0,speed:162,acc:5.45,grip:10.1,armor:100,color:0,z:[.895,2.135,1.29,.91,1.342,-.98,-.23,.57,1.48,.322]},{name:"Mori XR",type:"Hot Hatch",grade:"C",price:5600,speed:189,acc:6.35,grip:11.3,armor:112,color:3,z:[.9,2.02,1.31,.98,1.455,-1.13,-.34,1.34,1.86,.336]},{name:"Vanta GT",type:"Grand Tourer",grade:"B",price:14500,speed:222,acc:7.6,grip:12.2,armor:126,color:2,z:[.961,2.305,1.39,.904,1.292,-.84,-.015,.69,1.78,.35]},{name:"Rook V8",type:"Muscle",grade:"A",price:28500,speed:260,acc:9.6,grip:13,armor:148,color:4,z:[.99,2.41,1.435,.994,1.376,-.89,-.1,.72,1.82,.36]},{name:"Arden RS",type:"Track Special",grade:"S",price:49e3,speed:301,acc:11,grip:14.4,armor:152,color:1,z:[1,2.28,1.36,.867,1.218,-1.26,-.27,.47,1.71,.35]},{name:"Ion X",type:"Hypercar",grade:"X",price:84500,speed:345,acc:13,grip:16,armor:175,color:6,z:[1.008,2.19,1.295,.872,1.249,-1.195,-.29,.421,1.55,.36]}];Rm(nt);var zo=[15804171,16757010,1070574,15330801,2369845,37750,8861934,11729936,9872563,7409440,46806,15257233],Ns=nt.map((i,e)=>e).sort((i,e)=>nt[i].family-nt[e].family||nt[i].price-nt[e].price),ko=[0,6,7,1,9,10,3,8,21,12,16,22],er=i=>({D:1,C:1.25,B:1.75,A:3,S:6,X:14})[i.grade],tr=i=>i.engine==="Quad electric";function uh(i){return Ns.filter(e=>nt[e].name!==i.name&&nt[e].family!==7).sort((e,t)=>Math.abs(nt[e].speed-i.speed)-Math.abs(nt[t].speed-i.speed))}var Vo=class i extends Pt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ot;let n=this,s=t.color!==void 0?new be(t.color):new be(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new mi,u=new O,f=new O,d=new O,g=new Ze,x=new O(0,0,-1),m=new xt,p=new O,M=new O,y=new xt,b=new Ze,A=this.camera,w=new xn(r,o,{samples:l,type:$n}),T=new Lt({name:c.name!==void 0?c.name:"unspecified",uniforms:nh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=b,this.material=T,this.onBeforeRender=function(C,v,_){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(f,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(f),g.extractRotation(_.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),M.subVectors(f,x),M.reflect(u).negate(),M.add(f),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(u),A.lookAt(M),A.far=_.far,A.updateMatrixWorld(),A.projectionMatrix.copy(_.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(A.projectionMatrix),b.multiply(A.matrixWorldInverse),b.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=A.projectionMatrix;y.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],y.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],y.z=-1,y.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(y)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let I=C.getRenderTarget(),L=C.xr.enabled,U=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(w),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(v,A),C.xr.enabled=L,C.shadowMap.autoUpdate=U,C.setRenderTarget(I);let F=_.viewport;F!==void 0&&C.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};Vo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var fh=class extends Qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Of(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Cs.extractUrlBase(e);o=Cs.resolveURL(l,this.path)}else o=Cs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new wo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Dm){try{o[ut.KHR_BINARY_GLTF]=new Bf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Xf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:o[u]=new Mf;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[u]=new zf(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[u]=new kf;break;case ut.KHR_MESH_QUANTIZATION:o[u]=new Vf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Q_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yf=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new be(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],gn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new es(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ka(h),l.distance=u;break;case"spot":l=new Ar(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),os(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Mf=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,n){let s=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,jt))}return Promise.all(s)}},bf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Sf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Tf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Af=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],gn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,jt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ef=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Rf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(a[0],a[1],a[2],gn),Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(a[0],a[1],a[2],gn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,jt)),Promise.all(r)}},Pf=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Uf=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Nf=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Ff=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Of=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ti.TRIANGLES&&l.mode!==Ti.TRIANGLE_STRIP&&l.mode!==Ti.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new Ze,m=new O,p=new gi,M=new O(1,1,1),y=new sn(g.geometry,g.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&M.fromBufferAttribute(c.SCALE,b),y.setMatrixAt(b,x.compose(m,p,M));for(let b in c)if(b==="_COLOR_0"){let A=c[b];y.instanceColor=new zi(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);pt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Dm="glTF",Ka=12,Cm={JSON:1313821514,BIN:5130562},Bf=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ka,r=new DataView(e,Ka),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Cm.JSON){let l=new Uint8Array(e,Ka+o,a);this.content=n.decode(l)}else if(c===Cm.BIN){let l=Ka+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Gf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Gf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ho[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,gn,f)})})}},kf=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Vf=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},dh=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,M=1-m,y=p-f+u;for(let b=0;b!==a;b++){let A=o[x+b+a],w=o[x+b+c]*h,T=o[g+b+a],C=o[g+b]*h;r[b]=M*A+y*w+m*T+p*C}return r}},ey=new gi,Hf=class extends dh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ey.fromArray(r).normalize().toArray(r),r}},Ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ho={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Im={9728:mn,9729:Nn,9984:yc,9985:To,9986:Cr,9987:ri},Pm={33071:$i,33648:ao,10497:Ks},xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},nr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ty={CUBICSPLINE:void 0,LINEAR:vr,STEP:xr},vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ny(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ki({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Oi})),i.DefaultMaterial}function Fr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function os(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function iy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function sy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ry(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_f(t.attributes):e=i.indices+":"+_f(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_f(i.targets[n]);return e}function _f(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ay=new Ze,Xf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Q_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Ba(this.options.manager):this.textureLoader=new Va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Fr(r,a,s),os(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Cs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=xf[s.type],a=Ho[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Vt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=xf[s.type],l=Ho[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(M);y||(x=new l(a,p*d,s.count*d/h),y=new go(x,d/h),t.cache.add(M,y)),m=new xo(y,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new Vt(x,c,g);if(s.sparse!==void 0){let p=xf.SCALAR,M=Ho[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new M(o[1],y,s.sparse.count*p),w=new l(o[2],b,s.sparse.count*c);a!==null&&(m=new Vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,C=A.length;T<C;T++){let v=A[T];if(m.setX(v,w[T*c]),c>=2&&m.setY(v,w[T*c+1]),c>=3&&m.setZ(v,w[T*c+2]),c>=4&&m.setW(v,w[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Im[f.magFilter]||Nn,h.minFilter=Im[f.minFilter]||ri,h.wrapS=Pm[f.wrapS]||Ks,h.wrapT=Pm[f.wrapT]||Ks,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==mn&&h.minFilter!==Nn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new rn(x);m.needsUpdate=!0,f(m)}),t.load(Cs.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),os(u,o),u.userData.mimeType=o.mimeType||oy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Mo,qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new yo,qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ki}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ut.KHR_MATERIALS_UNLIT]){let u=s[ut.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new be(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,jt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Dt);let h=r.alphaMode||vf.OPAQUE;if(h===vf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===vf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Yt){let u=r.emissiveFactor;a.emissive=new be().setRGB(u[0],u[1],u[2],gn)}return r.emissiveTexture!==void 0&&o!==Yt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,jt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),os(u,r),t.associations.set(u,{materials:e}),r.extensions&&Fr(s,u,r),u})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Lm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=ry(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Lm(new Mt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?ny(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,M=l[d];if(m.mode===Ti.TRIANGLES||m.mode===Ti.TRIANGLE_STRIP||m.mode===Ti.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ba(x,M):new Pt(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ti.TRIANGLE_STRIP?p.geometry=uf(p.geometry,Ya):m.mode===Ti.TRIANGLE_FAN&&(p.geometry=uf(p.geometry,Co));else if(m.mode===Ti.LINES)p=new Ta(x,M);else if(m.mode===Ti.LINE_STRIP)p=new Mr(x,M);else if(m.mode===Ti.LINE_LOOP)p=new Aa(x,M);else if(m.mode===Ti.POINTS)p=new br(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&sy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),os(p,r),m.extensions&&Fr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Fr(s,u[0],r),u[0];let f=new ii;r.extensions&&Fr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(Io.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Rs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),os(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ze;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new wa(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,b=f.length;y<b;y++){let A=f[y],w=d[y],T=g[y],C=x[y],v=m[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let _=n._createAnimationTracks(A,w,T,C,v);if(_)for(let S=0;S<_.length;S++)p.push(_[S])}let M=new Oa(r,void 0,p);return os(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ay)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new vo:l.length>1?h=new ii:l.length===1?h=l[0]:h=new pt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),os(h,r),r.extensions&&Fr(n,h,r),r.matrix!==void 0){let u=new Ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ii;n.name&&(r.name=s.createUniqueName(n.name)),os(r,n),n.extensions&&Fr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof qn||f instanceof rn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];nr[r.path]===nr.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(nr[r.path]){case nr.weights:l=Ki;break;case nr.rotation:l=ji;break;case nr.translation:case nr.scale:l=Ji;break;default:n.itemSize===1?l=Ki:l=Ji;break}let h=s.interpolation!==void 0?ty[s.interpolation]:vr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+nr[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ji?Hf:dh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ly(i,e,t){let n=e.attributes,s=new si;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let h=Wf(Ho[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,c=new O;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Wf(Ho[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new An;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Lm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Gf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return dt.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),os(i,e),ly(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?iy(i,e.targets,t):i})}var cy=["cars/0-cbf54c7ed0d4ca.bin","cars/1-7cbaf660a601f6.bin","cars/2-0c48bc8c3c627b.bin","cars/3-4ea81eab30633a.bin","cars/4-7153dd04a4b7d0.bin","cars/5-7594544c5b56e0.bin","cars/6-6e7f3ef3611016.bin","cars/7-0489731e81d685.bin","cars/8-7f4062ff32eb1f.bin","cars/9-252ae4e610bb93.bin","cars/10-8f51edbf5e7a97.bin","cars/11-59170a5fc4b0f8.bin","cars/12-c2f166105afb7d.bin","cars/13-746fe4b9ffac41.bin","cars/14-c254b7e14ae1bc.bin","cars/15-2359c65f734a51.bin","cars/16-178770589ff5bd.bin","cars/17-26d6dc094ca913.bin","cars/18-1afa6a9bd57622.bin","cars/19-481369f3056f80.bin","cars/20-81f6797e1c1525.bin","cars/21-fa620a0151884a.bin","cars/22-fcdbe4b136cada.bin","cars/23-3632c85960759c.bin","cars/24-5795eaead6044c.bin","cars/25-d7f717e6796eaa.bin","cars/26-b31a585f83951b.bin","cars/27-e070fc1322ab1f.bin","cars/28-7700c7cfd016dd.bin","cars/29-0a385270804464.bin","cars/30-7d31ad3acb54ff.bin","cars/31-f06b2d4cf12131.bin","cars/32-597fc6ec2fa889.bin","cars/33-5a63ae785810fc.bin","cars/34-fabf87b54e0165.bin","cars/35-10b93c7d1985c0.bin","cars/36-428e21a3dda7e5.bin","cars/37-62e80627b6c72d.bin","cars/38-4c6146c5edea4f.bin","cars/39-50486424c092e8.bin","cars/40-a542d5009cd4ad.bin","cars/41-8d5bebb880e095.bin","cars/42-92567f46bdd8de.bin","cars/43-caec7c990f39cb.bin","cars/44-829daed81c6fe3.bin","cars/45-13a65068f4c103.bin","cars/46-dbe7fe335da480.bin","cars/47-d548646dc232e0.bin","cars/48-e59c748a68635d.bin","cars/49-17fa19eac4357c.bin","cars/50-323bb948ca4e12.bin","cars/51-214ca6b8254fc3.bin","cars/52-939204558af286.bin","cars/53-17003acf3d5268.bin","cars/54-2580371dbb73e8.bin","cars/55-2847f208c897e3.bin","cars/56-68efbb4f46e1d1.bin","cars/57-7ede3a00c7f0b5.bin","cars/58-f10817760871a5.bin","cars/59-d07ece7d626004.bin","cars/60-b2406dd9c9b2eb.bin","cars/61-2578322fa69bbd.bin","cars/62-2544531baf6c1d.bin","cars/63-818b4b657c9376.bin","cars/64-d51501fa732282.bin","cars/65-635099215d6a5e.bin","cars/66-8cccab56b4a1a6.bin","cars/67-55d476047886a2.bin","cars/68-5df73bce52452c.bin","cars/69-ebbc0f138c87d7.bin","cars/70-f6462a9852b5ae.bin","cars/71-04ca72527af6d1.bin"];var Go=[],hy=new fh,ph=new Map,ja=new Set;async function uy(i){let e=await fetch(cy[i]);if(!e.ok)throw Error("Car unavailable. Reconnect and try again.");let t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=(await hy.parseAsync(t,"")).scene.children[0];n.traverse(s=>{s.geometry&&(s.geometry.userData.fleet=!0)}),Go[i]=n}function Ja(i,e=!1){let t=i+(e?nt.length:0);return Go[t]?Promise.resolve():(ph.has(t)||ph.set(t,uy(t).finally(()=>ph.delete(t))),ph.get(t))}function mh(i){return!!Go[i]}function Um(i){if(ja.delete(i),ja.add(i),ja.size<=4)return;let e=ja.values().next().value;ja.delete(e),Go[e]?.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.dispose())}),Go[e]=null}function fy(i,e){let[t,,,n,s,r,,o]=nt[e].z,a=$t(i,-t*.389,0,o-.164),c=ot(1647406,.12,.62),l=ot(1120294,.66,.105),h=ot(15593200,.41,.2),u=(d,g,x,m,p,M,y)=>{Gt(a,new Sr(1,20,13),d,g,x,m).scale.set(p,M,y)},f=s-.113;u(c,0,f-.341,-.241,.196,.314,.141),u(h,0,f,-.195,.151,.169,.166),u(l,0,f+.008,-.245,.155,.084,.144),u(h,0,f-.086,-.247,.136,.057,.148);for(let d of[-1,1]){let g=[d*.136,n+.036,r+(e===27?.71:.629)-o+.164],x=[[d*.143,f-.207,-.218],[d*.212,n-.144,-.311],g];ff(a,c,x,.061,16),u(h,...g,.054,.048,.057),ff(a,h,[[d*.072,f-.173,-.31],[d*.084,f-.305,-.38],[d*.047,f-.49,-.328]],.019)}Vi(a,!0)}function Or(i,e,t=!1,n=!1){let s=Go[i+(t?nt.length:0)].clone(),r=s.getObjectByName("Coachwork"),o=s.children.filter(d=>d.name.startsWith("Wheel_")),a=new Map;s.traverse(d=>{if(!d.isMesh)return;let g=d.material.name;if(!a.has(g)){let x=d.material.clone();g==="Paint"&&(t&&(x=new ki({metalness:.44,roughness:.248,side:Dt})),t||(x=new En({metalness:.56,roughness:.19,clearcoat:1,clearcoatRoughness:.079,envMapIntensity:1.24,side:Dt}),x.name="Paint"),x.color.setHex(zo[e])),g==="Stop"&&(x.emissiveIntensity=1,x.emissive.setRGB(2.5,.014,.02)),g==="Smoke"&&!t&&(x.depthWrite=!1,x.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
 float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
 diffuseColor.a += (gl_FrontFacing ? 0.62 : 0.16)*edge*edge*edge;
 #include <opaque_fragment>`)}),a.set(g,x)}d.material=a.get(g),d.castShadow=g!=="Smoke"&&(d.parent===r||g==="Rubber"),d.receiveShadow=!t&&["Paint","Trim","Rubber","Graphite"].includes(g)});let[c,l,h]=nt[i].z;if(n&&[13,23,27].includes(i)&&fy(r,i),ch(s,2.64,2*l+1,.96),!t){ch(s,3.83,2*l+2.6,.58);for(let d of o)ch(s,.63,.86,.87).position.set(Math.sign(d.position.x)*(c-.11),.022,d.position.z)}let u=0;function f(d){if(u===d.count||(u=d.count,d.smack<.39))return;let g=d.hitX,x=d.hitZ,m=Math.abs(x)>l-.27,p=m?-.022*g/c:-.088*Math.sign(g),M=m?-.175*Math.sign(x):0,y=d.smack**2;for(let b of r.children){if(!b.isMesh)continue;b.userData.original||(b.userData.original=b.geometry,b.geometry=b.geometry.clone(),b.geometry.userData={fleet:!1});let A=b.userData.original.attributes.position,w=b.geometry.attributes.position;for(let T=0;T<w.count;T++){let C=A.getX(T),v=A.getY(T),_=A.getZ(T),S=(C-g)**2+1.65*(v-.53)**2+(_-x)**2;if(S>1.05)continue;let E=1+.16*Math.sin(28*v+6*C+5*_),I=y*(1-S/1.05)**2*E;w.setXYZ(T,C+Io.clamp(w.getX(T)-C+p*I,-.11,.11),v+Math.min(.048,w.getY(T)-v+.035*I),_+Io.clamp(w.getZ(T)-_+M*I,-.21,.21))}w.needsUpdate=!0}}return{root:s,body:r,wheels:o,damage:f,rotor:a.get("Brakes"),shell:a.get("Paint"),tail:a.get("Stop")}}function qf(i,e,t,n=128){let s=new po(n,{type:i.extensions.has("EXT_color_buffer_float")?$n:_n,generateMipmaps:!0,minFilter:ri}),r=new fo(.1,2400,s);return r.position.copy(t),r.update(i,e),e.environment=s.texture,s}function Nm(i,e){let t=new bs,n=new Ot(26,1,.08,100);t.background=new be(2371904);let s=$t(t),r=ot(3159104,.64,.4),o=ot(4278094,.17,.68),a=ot(592912,.25,.56),c=ln(15726079,6),l=ln(16774891,4),h=ln(13565728,1.3),u=ln(12640255,3),f=$t(s);f.rotation.y=.29,at(f,a,0,6.2,0,40,.3,36);for(let _=-5;_<=5;_++)at(f,r,_*3.2,5.85,0,.19,.6,36),_%2===0&&at(f,c,_*3.2,5.508,0,.17,.035,36);for(let _ of[-1,1]){at(f,a,_*12,3,0,.3,6,36),at(f,a,0,3,_*13,28,6,.3);for(let S=-6;S<=6;S++)at(f,o,S*2.31,2.4,_*12.78,2.29,4.78,.11),at(f,r,_*11.8,2.56,S*2.22,.11,5.1,2.19);for(let S=0;S<3;S++)at(f,l,0,2.4+S*.78,-12.65,21,.55,.06);at(f,u,-11.6,3,0,.12,2.91,21)}for(let _=-8;_<=8;_++){let S=_*1.5;at(f,a,S,2.82,9,.058,5.64,.17),at(f,r,S,5.6,8.86,1.48,.44,.45)}at(f,u,0,3.17,10.5,24,4.67,.06);for(let _=0;_<14;_++)at(f,a,0,1+_*.329,9.68,24,.148,.31).rotation.x=.26;at(f,r,0,.395,9,24,.79,.41),at(f,c,0,.713,8.767,24,.043,.07);for(let _=-1;_<4;_++){let S=_*3.6;at(f,a,8,2.7,S,.55,5.42,.56),at(f,r,7.675,2.7,S,.14,5.4,.61),at(f,c,7.59,2.7,S,.045,5.2,.087),at(f,o,8.282,2.7,S+1.8,.17,5.4,3.58)}for(let _=0;_<3;_++)at(f,h,7.95,2.2,1.02+_*.688,.1,1.68,.426).rotation.x=-.43;at(f,c,7.51,.21,0,.049,.052,19),at(f,r,0,4.66,0,20,.19,3.9);for(let _ of[-1,1])at(f,c,0,4.544,_*1.56,18,.06,.413),at(f,l,_*3.65,4.53,0,.37,.09,3.18);Vi(s),s.scale.set(1,1.12,1);let d=(_,S,E,I,L)=>{let U=new es(_,S);U.position.set(E,I,L),t.add(U)};t.add(new Tr(14674431,4806254,.62)),d(16774628,2.25,-4,7,-3),d(13098495,3,2,4,5),d(14543871,.68,2,1,-4);let g=at(t,ot(3159356),0,-.11,0,30,.2,30);qf(i,t,Ht(0,1,0),e?128:512),t.environmentIntensity=1.014,g.visible=!1;let x=Vo.ReflectorShader,m={...x,vertexShader:`varying vec2 f;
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
 #include <tonemapping_fragment>`)},p=new Vo(new fn(36,36),{textureWidth:e?384:1024,textureHeight:e?256:512,shader:m,multisample:0});p.rotation.x=-je/2,t.add(p);let M,y=.807,b=.16,A,w=y,T=b;function C(_,S){A!==_&&(M&&Nr(M.root),M=Or(_,S),t.add(M.root),A=_)}function v(_,S,E){let I=1-Math.exp(-26*_);y+=(w-y)*I,b+=(T-b)*I;let L=Math.abs(w-y)+Math.abs(T-b)>15e-5;L||(y=w,b=T);let U=6.75,F=S<=1.1,X=S<=1.5,B=F?Math.max(6.88/S,7.6+4.5*Math.sin(b)):Math.max((X?10.42:9.88)/S,3.92+4.46*Math.sin(b));return n.fov=2*Math.atan(B/(2*U))*180/je,n.position.set(-Math.sin(y)*U*Math.cos(b),.64+U*Math.sin(b),-Math.cos(y)*U*Math.cos(b)),n.lookAt(0,.64,0),n.setViewOffset(S*1e3,1e3,-S*(F?0:X?174:155),F?141:E==="drive"?-13:14,S*1e3,1e3),i.render(t,n),L}return{scene:t,setCar:C,render:v,spin(_,S){w+=_,T=me(T+S,.045,.67)},paint(_){M.shell.color.setHex(_)}}}function dy(){let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d");e.fillStyle="black",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";function t(c,l,h,u,f,d=!1){e.font=(d?"bold ":"900 ")+u+"px Arial, sans-serif",d?(e.lineWidth=2.8,e.strokeText(c,l,h,f)):e.fillText(c,l,h,f)}function n(c,l){e.lineWidth=l,e.beginPath();for(let h=0;h<c.length;h+=2)e.lineTo(c[h],c[h+1]);e.stroke()}function s(c,l,h,u){e.save(),e.translate(c%4*512+8,Math.floor(c/4)*512+8),e.scale(496/l,496/h),e.fillStyle=e.strokeStyle="white",e.lineJoin="round",e.lineCap="round",u(),e.restore()}let r=["VECTOR","RAMEN BAR","SKYLINE","HYPER MART","NIGHT OWL","NOVA CLUB","ARCADE","MOTO LAB"];for(let c=0;c<8;c++)s(c,600,124,()=>{if(e.lineWidth=3,e.strokeRect(5,5,590,114),c%2===0)for(let l=0;l<3;l++){let h=22+l*23;n([h,91,h+34,33],12)}else{e.lineWidth=5,e.beginPath(),e.arc(65,62,40,0,On),e.stroke();for(let l=-1;l<=1;l++)n([45,62+12*l,85,62+12*l],5)}t(r[c],350,67,80,441,c===2||c===6)});let o={N:[[24,22,76,22,47,52,20,64],[49,10,50,22],[50,50,50,90],[61,53,82,70]],E:[[19,34,80,34],[59,11,59,84,42,81],[55,35,36,60,14,71]],n:[[20,21,40,32],[19,81,49,71,68,54,82,29]],A:[[15,20,85,20,64,46],[50,37,46,64,24,85]],R:[[16,34,81,34,74,74,65,85,51,82],[51,12,47,47,39,65,19,82]],D:[[37,10,37,89],[37,37,72,56],[61,11,68,21],[77,8,84,17]],X:[[15,50,85,50]],L:[[24,15,76,15],[13,40,82,40,69,67,41,86]],M:[[72,13,56,46,39,69,15,86],[27,30,56,48,80,72]]};["NEn","ARXD","LXMn","HOTEL","CLUB","","","OPEN"].forEach((c,l)=>s(8+l,120,430,()=>{if(c)if(e.lineWidth=3,e.strokeRect(4,4,112,422),l<3)for(let h=0;h<c.length;h++){e.save(),e.translate(10,(430-c.length*100)/2+h*100);for(let u of o[c[h]])n(u,8);e.restore()}else for(let h=0;h<c.length;h++)t(c[h],60,218+(h-(c.length-1)/2)*78,72,90)}));for(let c=0;c<2;c++)s(13+c,300,480,()=>{e.fillStyle="black",e.fillRect(0,0,300,480),e.fillStyle="white",e.lineWidth=3,e.strokeRect(5,5,290,470),t(c?"ORBIT":"SYNTH",150,54,61,260,!0);for(let l=0;l<12;l++)e.lineWidth=2+l*.27,e.beginPath(),e.ellipse(150,219,112-l*3,126-l*8,l*.26,0,Math.PI*2),e.stroke();t(c?"LUNAR  /  07":"LIVE  +  03",150,394,33,244),t(c?"S P A C E   T R A V E L":"E L E C T R O   F M",150,437,17,242)});let a=new Ss(i);return a.anisotropy=4,a}var py=`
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
 }`;function Yf(i,e,t,n,s){let{at:r,len:o,width:a,endless:c}=i,l=ai(30667),h=dy(),u={value:0},f={value:new be(5073022)},d=new Lt({vertexShader:py,fragmentShader:gy,uniforms:{clockTime:u,letters:{value:h},mist:f,openWorld:{value:!!i.open}}}),g=1582382,x=3754325,m=2307649,p=13300991,M=[2290927,16724892,4769535,16017919,6422486,16731527,9534207,2613503,16755527],y=H=>Math.floor(H*l()),b=H=>H[y(H.length)],A=(H,re)=>new be(H).multiplyScalar(re),w=new Map,T,C,v,_=new pt;function S(H,re,ee,k,W,$,ae,fe,Re,Ve=0,N=0,Qe=0){_.position.set(re,ee,k),_.scale.set(W,$,ae),_.rotation.set(Qe,fe,N,"YXZ"),_.updateMatrix(),H.push([_.matrix.clone(),Re,Ve,l()])}function E(H){let re=Math.floor(H/90);w.has(re)||w.set(re,[[],[],[]]),[v,T,C]=w.get(re)}let I=[];function L(H,re,ee,k,W=0){I.push([H.x,H.y,H.z,re,ee,k,W,l()])}function U(H,re){let ee=r(H,re*a),k=Math.cos(ee.h),W=Math.sin(ee.h);function $(fe,Re,Ve=0){return{x:ee.x+k*fe*re-W*Ve,y:ee.y+Re,z:ee.z+W*fe*re+k*Ve}}function ae(fe,Re,Ve,N,Qe,ie,he,xe,Xe=0,ve=0,He=0,Ce=0){let We=$(Re,Ve,N);S(fe,We.x,We.y,We.z,Qe,ie,he,-ee.h+He,xe,Xe,ve*re,Ce)}return{B:(...fe)=>ae(T,...fe),D:(...fe)=>ae(C,...fe),H:(...fe)=>ae(v,...fe),pt:$}}let F=i.open?i.streets.length:Math.round(o/110),X=o/F,B=X/6;if(!i.open)for(let H of[-1,1]){let re=new Lt({side:Dt,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;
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
     }`});is(e,re,3,Math.ceil(o/2),(ee,k,W)=>{let $=[.24,.24,.52,7.24][W],ae=r(k*o,H*(a+$));return[ae.x,ae.y+(W?.174:-.2),ae.z]})}for(let H=0;H<F*6;H++){let re=i.open?Math.floor(H/6)*126+26.6+H%6*18.2:(H+.5)*B;E(re);for(let ee of[-1,1]){let{H:k,B:W,D:$,pt:ae}=U(re,ee),fe=ie=>{if(i.open)return 18.2;let he=r(re-B*.5,ee*(a+ie)),xe=r(re+B*.5,ee*(a+ie));return Math.hypot(he.x-xe.x,he.z-xe.z)},Re=i.open?H%6===5:H%6===3,Ve=ee>0?1:0;if(i.open&&Re)continue;let N=b(M),Qe=b([2438983,1584186,3029315,2434617,1520968]);if(H%2===Ve&&(!i.open||H%6===2||H%6===3)){let ie=32+l()**1.7*118,he=29+l()*12,xe=me(fe(he)*1.68,10,39);k(he,ie*.5-4,0,19,ie,xe,Qe,1),k(he,ie-1.4,0,14,6,xe*.8,x,1),k(he,ie+6,0,.32,11,.32,x),k(he,ie+11.6,0,.49,.49,.49,A(16727098,3),3)}if(Re){W(1,3.38,6,.14,6.68,.14,x),W(-.48,6.52,6,3,.12,.14,x),W(-1.47,6,6,.51,1.48,.39,g);for(let ie=0;ie<3;ie++)W(-1.47,6.48-.48*ie,6.21,.29,.29,.06,ie===2?A(2555859,3):2693924,3);W(1,4.39,6.11,2.06,.67,.12,3596781,4);for(let ie=0;ie<6;ie++)$(8.7+1.4*ie,.12,0,.66,.14,4.3,x)}else{let ie=4.7+l()*.82,he=me(fe(ie)-.76,11.6,20),xe=he*.5,Xe=14+l()**1.9*52;k(ie+5.5,(Xe+5.1)*.5,0,11,Xe-5.1,he,Qe,1),k(ie+6,Xe+1.01,0,8,2.2,he*.74,m),k(ie+5.42,Xe,0,11.44,.45,he+.24,x),k(ie+5.5,2.16,0,10.91,6.54,he,g);for(let q of[-xe+.18,xe-.18])W(ie-.1,Xe*.5,q,.45,Xe,.53,m);if(H%3===Ve)for(let q=0;q<4;q++){let Pe=6+q*3.35;W(ie-.52,Pe,0,1.31,.26,he-.54,x),$(ie-1.11,Pe+.52,0,.077,.82,he-.52,g),$(ie-1.13,Pe+.98,0,.082,.08,he-.47,x)}else{for(let q of[-.29,0,.29])W(ie-.13,Xe*.5+2.7,he*q,.35,Xe-5.4,.21,x);l()<.5&&W(ie-.27,12,xe-.51,.15,12,.16,A(N,1.74),3)}let ve=(H*5+Ve*4+Math.floor(H/6)*3)%8,He=Math.min(7.5+ve*.47,he*.69),Ce=ve===1||ve===4,We=ve===7||ve===0,D=(ve%3-1)*he*.24,R=Ce?16756331:ve===3?p:N;if(W(ie-.1,1.65,0,.25,2.88,he-1.04,A(R,Ce?.56:.42),2),W(ie-.29,1.43,D,.17,2.58,2.14,g),W(ie-.4,1.5,D,.13,2.26,1.81,A(p,.32),2),$(ie-.48,1.46,D,.08,2.46,.08,x),$(ie-.51,1.3,D+.14,.07,.48,.048,p),We)for(let q of[-1,1])Math.abs(q*he*.275-D)>3&&W(ie-.51,1.65,q*he*.275,.35,2.95,he*.39,x,3.5);else if(Ce){W(ie-.58,.62,0,.32,.91,he-1.3,g);for(let q=-4;q<=4;q++)$(ie-1.23,2.87,q*1.25,.17,.53,1.22,q%2?9911362:9919306),$(ie-1.35,2.33,q*1.25,.19,.38,.19,A(16748869,2.3),3);$(ie-1.11,1.13,-3,1.32,.11,3.6,m);for(let q=0;q<3;q++)$(ie-1.84,.5,-4+q,.33,.81,.39,x)}else if(ve===5||ve===6)for(let q of[-1,1])W(ie-.47,1.6,q*he*.364,.46,2.84,1.63,g),W(ie-.73,1.63,q*he*.364,.12,2.45,1.47,N,17+q*.5+.5);W(ie-.5,4.34,0,1.25,2.24,he-.18,m),W(ie-1.18,4.32,(ve%3-1)*.92,.17,Ce?1.53:2.01,He,N,4+ve),W(ie-.93,3.18,0,2.17,.23,he,x),W(ie-1.99,3.15,0,.066,.069,he-.12,A(N,2.24),3);for(let q of[-.4,-.18,.04,.33,.44])$(ie-.27,1.68,he*q,.35,3.2,.17,x),$(ie-1.56,3.04,he*q,.28,.064,.53,A(p,2.7),3);let G=xe-1.93,te=b(M.slice(0,8)),oe=5+l()*3.4;if(l()>.1){let q=ve===1?10:ve===6?9:b([8,9,11,12,15]);W(ie-1.62,5.82+oe*.5,G,oe*.288+.16,oe+.26,.4,g),W(ie-1.62,5.82+oe*.5,G+.22,oe*.288,oe,.11,te,q+4);for(let Pe of[6.1,5.54+oe])$(ie-.36,Pe,G,.99,.14,.15,x);L(ae(ie-1.62,5.82+oe*.5,G+.35),oe*1.5,te,.072)}if((H+Ve*3)%4===1&&(W(ie-1.3,12.32,0,.39,11.6,7.43,g),W(ie-1.54,12.32,0,.16,11.38,7.16,b([16725144,2424790,13583871]),17+y(2))),(H%3===1||H%5===Ve)&&D>=0&&($(ie-1,1.29,-xe+1.73,1.15,2.25,1.46,m),$(ie-1.6,1.65,-xe+1.73,.12,1.18,1.22,A(p,2.2),2),$(ie-1.61,.61,-xe+1.73,.12,.29,.95,528152),$(ie-1.61,.9,-xe+2,.12,.1,.25,A(te,2),3)),!n){for(let q=0;q<3;q++){$(ie-.41,6.6+1.49*q,-xe+1.2,.97,.83,1.65,x);for(let Pe=0;Pe<3;Pe++)$(ie-.92,6.4+1.49*q+Pe*.18,-xe+1.2,.073,.096,1.41,g)}for(let q=0;q<2;q++)$(ie-.32,6.7,-xe+.28+q*.22,.13,13.2,.12,x)}L(ae(ie-1.76,3.65,.02),8.8,N,.104)}for(let ie of[-6,0,6])$(.67,.62,ie,.115,1.02,.115,x),$(.67,.97,ie,.12,.13,.12,A(p,.82),3);if(H%2===Ve&&(W(1.25,3.45,0,.146,6.89,.146,x),$(1.25,.71,0,.31,1.2,.31,g),W(.06,6.97,0,2.58,.118,.156,x,0,-.16),W(-1.79,7.14,0,1.55,.164,.49,x),W(-1.81,7.02,0,1.45,.089,.39,A(p,6),3),L(ae(-1.76,6.96),6.2,p,.4),L(ae(-1.81,4.16),6.1,p,.104,2)),(H+Ve)%4===1){$(.96,.192,3.2,.95,.06,1.72,g);for(let ie=0;ie<9;ie++)$(.96,.232,2.51+ie*.17,.84,.035,.061,x);L(ae(.96,1.72,3.22),4.1,p,.57,1)}}if(H%6===2&&!n)for(let ee=0;ee<3;ee++)for(let k=0;k<8;k++){let{D:W}=U(re,1),$=-a+(k-3.5)*(a+5)/4,ae=(k-3.5)*.23;W($,10+(k-3.5)**2*.117+ee*.18,1+ee*.83,(a+5)/4+.18,.037,.037,g,0,Math.atan2(ae,(a+5)/4))}if(H%24===9){let{B:ee}=U(re,1);ee(-a,10.56,0,64,1.44,10,m);for(let k of[-5,5])ee(-a,11.42,k,65,.92,.24,x),ee(-a,11.74,k+.14,65,.08,.07,A(5500159,2.1),3),ee(-a,9.79,k*.75,26,.085,.26,A(p,2.7),3);for(let k of[-1,1])ee(k*(a+2)-a,5.12,0,1.52,10.1,2.29,x);for(let k=-4;k<=4;k++)ee(-a+k*2,9.73,0,.41,.43,9.79,g)}}function K(H,re,ee){if(!H.length)return;let k=new Ct,W=[],$=new sn(k,d,H.length);H.forEach(([ae,fe,Re,Ve],N)=>{$.setMatrixAt(N,ae),$.setColorAt(N,new be(fe)),W.push(Re,Ve)}),k.setAttribute("kind",new zi(new Float32Array(W),2)),$.layers.enable(1),ee&&($.userData.distance=ee),re.add($)}for(let[H,re]of w)re.forEach((ee,k)=>{let W=e.children.length;K(ee,e,i.open?[0,n?235:350,n?85:135][k]:[410,n?140:226,n?56:99][k]),e.children.length>W&&(e.children[W].userData.s=H*90+45)});let se=[];if(i.open)for(let H=-8;H<8;H++)for(let re=-9;re<9;re++){let ee=H*63+31.5,k=re*63+31.5,W=Math.hypot(ee,k);if(W>562||l()<.24)continue;let $=Math.max(Math.abs(ee),Math.abs(k))<252;if($){if(H%2===0||re%2===0)continue;ee-=31.5,k-=31.5}else if(Bt({x:ee,z:k}))continue;let ae=46+(1-W/810)*(65+l()**2*252),fe=$?21:22+l()*17,Re=b([1714489,2374994,3359571,2109509]);S(se,ee,ae*.5-1,k,fe,ae+2,fe*.9,0,Re,1),S(se,ee,ae+5,k,fe*.72,10,fe*.63,0,x,1),l()<.44&&(S(se,ee,ae+21,k,.72,22,.72,0,x),S(se,ee,ae+32,k,.96,1.53,.96,0,A(16728385,4),3))}else for(let H=0;H<234;H++){let re=H*2.39996,ee=213+l()*407,k=Math.cos(re)*ee,W=Math.sin(re)*ee,$=45+l()**1.92*267,ae=16+l()*33;S(se,k,$*.5-18,W,ae,$,ae*.9,re,1714489,1),H%3===0&&(S(se,k,$-11,W,ae*.68,22,ae*.62,re,x,1),S(se,k,$+12,W,.72,26,.72,re,x),S(se,k,$+25,W,.96,1.53,.96,re,A(16728385,4),3))}K(se,t);let z=my(e,s,I,u,n),ne=[];for(let H=0;H<7;H++){let re=$t(s),ee=[],k=(W,$,ae,fe,Re,Ve,N,Qe=0)=>S(ee,W,$,ae,fe,Re,Ve,0,N,Qe);k(0,0,0,2.22,.67,4.61,x),k(0,.49,.22,1.87,.59,2.85,g);for(let W of[-1,1])k(W*.84,.04,2.34,.53,.21,.11,A(16722503,4),3),k(W*.84,.04,-2.34,.53,.21,.11,A(p,5),3),k(W*1.21,-.16,.31,.44,.49,2.86,m),k(W*1.21,-.43,.31,.26,.04,2.67,A(4190207,3),3);if(K(ee,re),H%2&&!n){let W=new Lt({transparent:!0,depthWrite:!1,blending:Ps,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
       void main(){
         float intensity=pow(st.y,2.)*.098;
         gl_FragColor=vec4(.31,.72,1.,intensity);
       }`}),$=new Pt(new Fn(.31,3.4,18,18,1,!0),W);$.position.set(0,-5.4,-9.47),$.rotation.x=1.012,re.add($)}ne.push(re)}return{period:X,update(H,re,ee,k,W){u.value=ee,z(H,k,ee);for(let $ of W)if($.visible)for(let ae of $.children){let fe=ae.userData.distance;if(!fe)continue;if(i.open){ae.boundingSphere||ae.computeBoundingSphere();let Ve=ae.boundingSphere.center;ae.visible=Math.hypot(Ve.x-H.position.x,Ve.z-H.position.z)<fe+78;continue}let Re=ae.userData.s-$.position.z-re;c||(Re=Tt(Re+o*.5,o)-o*.5),ae.visible=Re>=-68&&Re<fe+50}ne.forEach(($,ae)=>{let fe=ae%2?1:-1,Re=Tt(ae*57+ee*fe*(11+ae)-re,o/Math.round(o/350))-60,Ve=r(re+Re,Math.sin(ae*37+ee*.42)*7);i.open&&(Ve={x:(ae%5-2)*126,z:Tt(ae*89-ee*fe*15,620)-310,h:0},Re=120),$.position.set(Ve.x,15+3.6*ae+Math.sin(ee+ae),Ve.z),$.rotation.y=-Ve.h+(fe===-1?je:0),$.visible=Re>0&&Re<277&&k>.5,$.scale.setScalar(Math.min(1,Math.max(0,277-Re)*.04))})},dispose(){h.dispose()}}}function my(i,e,t,n,s){let r=new fn,o=new Lt({uniforms:{t:n},transparent:!0,blending:Ps,depthWrite:!1,vertexShader:`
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
     }`}),a=new sn(r,o,t.length),c=[];t.forEach(([f,d,g,x,m,p,M,y],b)=>{a.setMatrixAt(b,new Ze().makeScale(x,x,x).setPosition(f,d,g)),a.setColorAt(b,new be(m)),c.push(p,M,y)}),r.setAttribute("data",new zi(new Float32Array(c),3)),a.renderOrder=3,i.add(a);let l=s?600:1900,h=ai(4432),u=new sn(new fn,new Lt({transparent:!0,depthWrite:!1,blending:Ps,uniforms:{t:n,alpha:{value:0},height:{value:0}},vertexShader:`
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
     }`}),l);for(let f=0;f<l;f++)u.setMatrixAt(f,new Ze().makeTranslation(h()*36,h()*14,h()*36));return u.frustumCulled=!1,u.renderOrder=6,e.add(u),(f,d)=>{u.visible=d>.001,u.material.uniforms.alpha.value=d,u.material.uniforms.height.value=f.position.y-2.4}}function Fm(i,e){let t=new xn(e?336:672,e?192:384,{type:!e&&i.extensions.has("EXT_color_buffer_float")?$n:_n}),n=new Ot,s=new Ze,r=Ht(),o=Ht(),a=Ht();return n.layers.set(1),{projection:s,texture:t.texture,draw(c,l,h){r.set(-Math.sin(h.h)*Math.sin(h.g),Math.cos(h.g),Math.cos(h.h)*Math.sin(h.g)),o.set(h.x,h.y,h.z),n.position.copy(l.position).sub(o).reflect(r).add(o),l.getWorldDirection(a).reflect(r),n.up.set(0,1,0).applyQuaternion(l.quaternion).reflect(r).negate(),n.lookAt(a.add(n.position)),n.aspect=l.aspect,n.fov=l.fov+8,n.far=510,n.updateProjectionMatrix(),n.updateMatrixWorld(),s.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let u=i.getRenderTarget(),f=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,i.setRenderTarget(t),i.render(c,n),i.setRenderTarget(u),i.shadowMap.autoUpdate=f},dispose(){t.dispose()}}}var gy=`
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
 }`;function xy(i){let e=["ROAST   &   CO.","PROVISIONS","MERCATO","PIZZERIA","THE   RECORD   ROOM","BAKERY","BAY   SURF","MARINA   CLUB","EASTPORT","EXPRESS   FREIGHT","RIDGELINE","SUMMIT   LODGE","OCTANE   98","APEX   MOTORSPORT","BAY   GRAND   PRIX","NORTHSTAR"],t=["#763621","#22594f","#cb3929","#9a2d22","#192132","#185e80","#e05d21","#145473","#bf4222","#154667","#163c37","#54392f","#e84a1e","#15213a","#136179","#3d285b"],n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d"),r=[],o=[],a=[];return e.forEach((c,l)=>{s.save(),s.translate(l%2*512,Math.floor(l/2)*128),s.fillStyle=t[l],s.fillRect(0,0,512,128),s.fillStyle=l>11?"#ffdf66":"#fff1ce",s.fillRect(15,10,482,3),s.fillRect(15,115,482,3),s.textAlign="center",s.textBaseline="middle",s.font=l<6?"bold 64px Georgia":"italic 900 72px Arial",s.fillText(c,256,67,456),s.restore()}),{add(c,l,h,u,f){let d=r.length/3;for(let g of[0,1])for(let x of[0,1]){let m=Me(c,(x-.5)*h);r.push(m.x,Ft(c.x,c.z)+l+(g-.5)*u,m.z),o.push((f%2+.005+.99*x)/2,1-(Math.floor(f/2)+.015+.97*(1-g))/8)}a.push(d,d+1,d+2,d+2,d+1,d+3)},finish(){let c=new Ss(n);c.colorSpace=jt,c.anisotropy=4;let l=new Yt({map:c});l.addEventListener("dispose",()=>c.dispose());let h=new Mt;h.setAttribute("position",new Ke(r,3)),h.setAttribute("uv",new Ke(o,2)),h.setIndex(a),Gt(i,h,l)}}}function vy(i,e){let a=ot(15788760,.16),c=ln(16764545,2.6),l=ot(14830385,.32),h=$t(i,-790,0,787);h.rotation.y=-1.11;let u=$t(h,0,34,0),f=$t(h);at(f,a,0,-.19,0,65,1.5,19);for(let A of[-1,1]){for(let w of[-1,1])at(f,l,7.6*A,17,4*w,1.32,37.3,1.46).rotation.z=A*.425;Gt(u,new So(28,.43,6,72),a,0,0,A*1.63),Gt(u,new So(26,.17,5,72),c,0,0,A*1.63);for(let w=0;w<12;w++)at(u,a,0,0,A*1.63,.15,56,.18).rotation.z=w*je/12}let d=Gt(f,new Fn(2.6,2.6,11,20),l,0,34,0);d.rotation.x=je/2;let g=new sn(new Ct,ot(16777215,.15),72),x=new pt;for(let A=0;A<24;A++)g.setColorAt(A*3,new be([14830385,2465724,15905590][A%3])),g.setColorAt(A*3+1,new be(2308688)),g.setColorAt(A*3+2,new be(15788760));h.add(g),g.boundingSphere=new An(new O(0,34,0),33),Vi(f,!0,!0),Vi(u);let m={x:-1335,z:796,h:0};e(m,-1,19,9,16,6511956,"rock");for(let A=0;A<7;A++)e(m,3.6+A*4,5-A*.28,4.08,5-A*.28,A%2?14830385:15788760,"round");e(m,30,5,1.28,5,2308688,"round"),e(m,32.4,2.68,3.7,2.68,16768143,"round","lit"),e(m,35.5,4.16,3.49,4.16,14830385,"canopy");for(let A=0;A<13;A++){let w={x:-1930+A*132,z:864+A*79%153,h:A*2.4};Bt(w)||(e(w,-1,3.5,1.55,12,A%2?2308688:15788760),e(w,6.5,.13,15,.13,2308688),e(w,6.84,.18,13,5.88,A%4?15788760:15905590,"canopy"))}let p={x:-1050,z:-555,h:0};e(p,17,13,36,13,11762769);for(let A of[8,21,34,44])e(p,A,14.5,1.24,14.5,15788760);for(let A=0;A<4;A++){let w={...p,h:A*je/2};for(let T of[-5,5])e(Me(w,5,T),39,2.1,10,2.1,13806720);e(Me(w,6.55),27.5,.18,8.8,8.8,15788760),e(Me(w,6.69),29,.16,3.45,.38,2308688),e(Me(w,6.69,1.15),27.5,.18,.38,2.5,2308688)}e(p,53,10.3,18,10.3,3695703,"spire");let M={x:422,z:-520,h:0};for(let A=0;A<4;A++){let w=42-7*A;e(M,24+A*49,w,51,w,9483716,"box","window"),e(M,49+A*49,w+1,2,w+1,15788760);for(let T of[-1,1])for(let C of[-1,1])e(Me(M,T*w*.49,C*w*.49),24+A*49,1.24,51,1.24,15788760)}e(M,216,1.2,40,1.2,2308688),e(M,236,1.7,2,1.7,14830385,"box","lit");let y=[];for(let[A,w]of[[720,-950],[840,-1040],[960,-986],[1300,-1070],[1400,-1360],[-298,-1470],[-85,-1380],[105,-1460]]){let T={x:A,z:w,h:0};if((Bt(T)?.d??100)<45)continue;e(T,35,1.87,81,1.87,15788760,"round"),e(T,75,5,5,9,15788760);let C=$t(i,A,Ft(A,w)+75,w+5);for(let v=0;v<3;v++){let _=v*On/3;at(C,a,-Math.sin(_)*16,Math.cos(_)*16,0,2,32,.77).rotation.z=_,at(C,l,-Math.sin(_)*32,Math.cos(_)*32,0,1.86,3,.79).rotation.z=_}Vi(C),y.push(C)}function b(A,w){if(y.forEach((T,C)=>T.rotation.z=C*1.53+A*(.56+.031*C)),!(w&&h.position.distanceToSquared(w.position)>2600**2)){u.rotation.z=A*.081;for(let T=0;T<24;T++){let C=T*On/24+u.rotation.z,v=Math.cos(C)*28,_=Math.sin(C)*28+34;for(let S=0;S<3;S++)x.position.set(v,_+S*.94-1.81,0),x.scale.set(3.2,S===2?.23:1,3.45),x.updateMatrix(),g.setMatrixAt(T*3+S,x.matrix)}g.instanceMatrix.needsUpdate=!0}}return b(0),b}function Om(i,e,t){let n=ai(894392),s=w=>w[Math.floor(n()*w.length)],r=xy(i),o=16050639,a=5529706,c=2372420,l=13126193,h=16164398,u=1603215,f=[4809015,3757879,5729332,6518843,3757382],d=(w,T)=>(Bt(w)?.d??100)>T;function g(w,T){e(w,T*.28,.34,T*.78,.34,5587508);let C=s(f);for(let v=0;v<4;v++){let _=Me(w,(n()-.5)*T*.42,(n()-.5)*T*.42),S=T*(.21+n()*.14),E=T*(.6+n()*.24),I=n();(!t||v<2)&&d(_,10.6+S)&&e(_,E,S,S*1.12,S,C,"crown","solid",I)}}function x(w){let T=6+n()*5;e(w,T*.48,.32,T+.6,.32,7950390,"round");for(let C=0;C<9;C++){let v={...w,h:C*2.4},_=Me(v,1.69);e(_,T+.19-n()*.64,2.1,.18,.47,s(f),"crown","solid",-.18-n()*.33)}}function m(w,T){let C=11.5;e(w,3.7,.65,8,.65,a),e(w,8.1,C,3.63,.55,c),e(w,6.21,C+.33,.21,1.5,a);for(let v of[0,je]){let _={...w,h:w.h+v};r.add(Me(_,0,-.3),8.1,C-.3,3.26,T);for(let S of[-4,0,4])e(Me(_,S,-.54),10,.78,.13,.64,o,"box","lit")}}function p(w,T,C,v){let _=s(v==="sea"?[6,7]:v==="old"?[0,2,3,5]:[0,1,4,5]),S=Me(w,-T*6.8),E=[8470066,2185025,12077865,9516322,1646898,u,l,u][_];e(S,1.68,.6,3.4,C+.1,c);for(let I=-2;I<=2;I++)e(Me(S,-T*.31,I*C*.19),1.65,.09,2.51,C*.17,I===0?2176580:6124412,"box","window");e(Me(S,-T*.18),4.14,.49,1.5,C,E),r.add({...Me(S,-T*.51),h:S.h+T*je/2},4.14,Math.min(9,C-.8),1.43,_);for(let I=-4;I<=4;I++)e(Me(S,-T*1.18,I*C/9),3.02,2.13,.16,C/9+.01,I%2?o:E,"box","solid",T*.21);for(let I of[-1,1]){let L=Me(S,-T*2.66,I*(C*.5-.7));e(L,.41,.94,.86,1,9983547),e(L,1.13,.69,.86,.68,s(f),"crown")}}function M(w,T,C,v){let _=w.region,S=Xt(w,T),E=(I,L=0)=>Me(S,I*C,L);if(v){let{q:I,d:L}=v;if((_==="town"||_==="old"||_==="sea")&&n()<.61&&p(I,C,L,_),(_==="sub"||_==="old")&&(n()<.68&&e(Me(I,C*3.1,3.2),v.h+1.58,1.15,3.62,1.08,8410694),n()<.57))for(let U of[-1,1]){let F=E(17.22,U*5.5);d(F,14)&&e(F,.44,1.13,1.14,6.3,s(f))}}if(_==="sea"&&S.z>635){d(E(14),12.7)&&x(E(14));let I=E(28);if(I.z>S.z&&I.z<802&&d(I,18)&&n()<.68){e(I,1.12,.09,2.5,.09,o),e(I,2.5,2.28,.91,2.28,s([l,u,h,o]),"canopy");for(let L of[-1,1])e(Me(I,L*1.3),.21,.91,.34,2.55,o)}}else if(["sub","town","old"].includes(_)){let I=E(15.45,7);d(I,14)&&n()<.6&&(e(I,.23,1.48,.39,2.12,a),g(I,5+n()*4.5))}else if(_==="hwy")d(E(17),14)&&(n()<.75&&g(E(18),6+n()*8),d(E(14),13)&&e(E(14),.39,1.91,1.55,8+n()*6,s(f)));else if(_==="works"||_==="port"){if(d(E(16),15)){e(E(16),.41,.42,1.32,15.9,a);for(let I of[-7,7])e(E(16,I),1.22,.29,2.8,.32,h);e(E(16),2.33,.14,.14,14.2,h)}}else if(_==="forest"||_==="hill"||_==="pass"||_==="trail")for(let I=0;I<3;I++){let L=E(14+n()*9,n()*17-8);d(L,13.5)&&e(L,.45,1+n()*1.48,.64+n()*1.5,1+n()*1.38,s(f),"crown")}}let y=new Map;for(let w of li){let T=w.a.id+"-"+w.b.id,C={"slip-plant":1,"peak-forest":-1,"forest-mill":1,"hill-look":-1}[T];if(!C)continue;let v=w.len*.52,_=Xt(w,v),S=(E,I=0)=>Me(_,C*E,I);if(y.set(w,{mid:v,side:C}),w.region==="hwy"){e(S(33),-.34,44,.6,52,a),e(S(43),2.74,13,6,35,o),e(S(43),5.95,14,.62,36,l);for(let E=-3;E<=3;E++)e(S(36.4,E*4.43),2.09,.22,3.7,4.1,u,"box","window");e(S(23),6.22,16,.76,36,l),e(S(23),5.77,15.9,.22,35.9,o,"box","lit"),r.add({...S(14.94),h:_.h+je/2},6.22,6,.72,12);for(let E of[-12,0,12]){e(S(23,E),2.85,.53,6,.57,o),e(S(23,E),.15,2.2,.31,7,o);for(let I of[-2,2])e(S(23,E+I),1.33,1.23,2.41,1.13,l),e(S(23,E+I),1.82,1.29,.86,1.18,c)}m(S(19,-23),12)}else{let E=T==="peak-forest",I=S(32),L=Ft(I.x,I.z),U=(X,B,K,se,z,ne,H,re=0)=>{let ee=S(X,B);e(ee,L-Ft(ee.x,ee.z)+K,se,z,ne,H,"box","solid",re)};U(32,0,1,14,15,22,6701358);for(let X of[-1,1])U(32+X*4,0,10,9.54,.56,24,3293503,-C*X*.48);U(27,6,10.21,1.4,6.7,1.4,8735288);for(let X=-2;X<=2;X++)U(24.94,X*4,5,.23,2.75,2.43,16566914),U(24.75,X*4,5,.26,3,.19,5516834);U(24.48,0,8,.82,1.98,12,c);let F=S(24.04);r.add({...F,h:_.h+C*je/2},8+L-Ft(F.x,F.z),11.8,1.86,E?11:10)}}function b(w,T,C){let v=y.get(w);return v&&v.side===C&&Math.abs(T-v.mid)<(w.region==="hwy"?39:32)}function A(){for(let w of li){let T=w.region;if(T==="pass"||T==="forest"){let v=w.id%2?1:-1;for(let _=58;_<w.len-40;_+=193){let S=Xt(w,_);if(!(S.z>-1e3||b(w,_,v)))for(let E=-3;E<=3;E++){let I=Me(S,v*(48+10*Math.cos(E)),E*15);if(!d(I,31))continue;let L=(T==="pass"?48:22)*(1-.18*Math.abs(E));e(I,-4,15,L,17,[7433829,6446678,5526618][(w.id+E+3)%3],"rock")}}}if(["city","bridge","trail","pass","forest","hill"].includes(T))continue;let C=T==="works"||T==="port";for(let v of[-1,1])for(let _=44;_<w.len-34;_+=C?75:47){let S=Xt(w,_),E=Me(S,v*(C?81:65));if(!(E.z>771||Math.max(Math.abs(E.x),Math.abs(E.z))<355||!d(E,31)))if(C){if([-20,0,20].some(U=>[-28,0,28].some(F=>!d(Me(E,U,F),14))))continue;let I=9+n()*11,L=s([8754336,4284800,12237748,9724234]);e(E,I*.5-1,38,I+2,54,L),e(E,I,39,.81,55,a),e(E,I-1.3,38.6,1.34,54.4,s([h,l,u]));for(let U=-2;U<=2;U++){let F=Me(E,-19.1*v,U*9.5);e(F,3.22,.41,6.46,7.5,c),e(F,3.01,.5,5.97,6.85,a),e(F,7.1,.69,.24,4,o,"box","lit")}r.add({...Me(E,-v*19.42),h:E.h+v*je/2},I-3.35,12,2.33,s([8,9]))}else if(n()<.34||T==="sub"&&n()<.54)for(let I=0;I<5;I++)g(Me(E,n()*31-15,n()*32-16),7+n()*10);else{let I=T==="town"?28+n()*67:T==="hwy"?11+n()*32:7+n()*11,L=s([10467269,11904919,13283985,8757176]);e(E,I/2-1,20,I+2,29,L,"box","window"),e(E,I,21,.76,30,o),e(Me(E,3),I+1.33,8,2.22,13,a);for(let U of[-1,1])e(Me(E,-10*v,U*13.8),I/2,1.4,I,2.6,o)}}if(w.len>265&&["works","hwy","port","sea","town"].includes(T))for(let v=107;v<w.len-50;v+=268){let _=Me(Xt(w,v),s([-1,1])*23);d(_,18)&&_.z<794&&m(_,s(C?[8,9]:[12,13,14,15]))}}}return{street:M,reserved:b,finish(){A();let w=vy(i,e);return r.finish(),w}}}var Bm={open:!0,width:Bn,streets:ss,id:3,endless:!1,len:ss.length*126,at(i,e=0){let t=ss[Tt(Math.floor(i/126),ss.length)];return{...Me(Xt(t,Tt(i,126)),e),y:0,g:0}}};function zm(i,e){let t=[],n=[],s=[],r=[],o=[];for(let c of li){let l=t.length/3,h=[{...Me(c.pts[0],0,-Bn),s:-Bn},...c.pts,{...Me(c.pts.at(-1),0,Bn),s:c.len+Bn}];for(let[u,f]of h.entries())for(let d=-1;d<=1;d++){let g=Me(f,Bn*d);t.push(g.x,Ft(g.x,g.z)+c.id*16e-5,g.z),n.push(d*Bn,f.s),s.push(Math.min(f.s,c.len-f.s)),r.push(c.region==="trail"?2:["town","city","sub","old","works"].includes(c.region)?0:1);let x=t.length/3-1;x>=l+3&&d>-1&&o.push(x-4,x-3,x-1,x-3,x,x-1)}}let a=new Mt;a.setAttribute("position",new Ke(t,3)),a.setAttribute("uv",new Ke(n,2)),a.setAttribute("crossing",new Ke(s,1)),a.setAttribute("paving",new Ke(r,1)),a.setIndex(o),a.computeVertexNormals(),Gt(i,a,e).receiveShadow=!0}function km(i,e){let t=ai(98274),n=ot(16777215,.02,.93,{vertexColors:!0}),s=[];is(i,n,262,196,(v,_)=>{let S=(v-.5)*4740,E=936-_*3670,I=Math.max(Math.abs(S),Math.abs(E))<350,L=new be(I?1648433:E>653?12099969:S>700?5922912:E<-930?4479554:7635274);return s.push(...L.multiplyScalar(.78+t()*.31).toArray()),[S,Ft(S,E)-(E>813?5:I?.08:.54),E]}).geometry.setAttribute("color",new Ke(s,3)),n.onBeforeCompile=v=>{v.vertexShader=`varying vec2 ground;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ground=position.xz;`),v.fragmentShader=`varying vec2 ground;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 tile=floor(ground*8.);
   float fleck=fract(dot(fract(tile*.1031),fract(tile.yx*.1079+22.))*75.);
   diffuseColor.rgb*=.66+.28*fleck+.11*sin(ground.x*.41+sin(ground.y*.56)*2.);
   `)};let r=ot(554891,.38,.24);r.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
   vec2 wave=vViewPosition.xy;
   diffuseColor.rgb+=vec3(.15,.24,.25)*pow(abs(sin(wave.y*15.+sin(wave.x*4.))*sin(wave.x*.6+wave.y*19.)),8.);`)},Gt(i,new fn(5500,3200),r,0,-1.25,2395).rotation.x=-je*.5;let o=5529449,a=14926484,c=11683633,l=15131861,h=2503236,u=2260393,f=16755751,d=new Map,g=new pt,x={box:new Ct,pine:new xi(1,1,e?8:12,3),round:new Fn(1,1,1,10),rock:new ws(1,0)};x.crown=new La(1,0),x.canopy=new xi(1,1,10),x.spire=new xi(1,1,4).rotateY(je/4);let m=x.pine.attributes.position;for(let v=0;v<m.count;v++){let _=m.getX(v),S=m.getZ(v),E=m.getY(v),I=Math.atan2(_,S),L=.94+.18*Math.sin(17*I+13*E)+.13*Math.cos(8*I);m.setXYZ(v,_*L,E+.083*Math.cos(19*I)*(E-.5),S*L)}x.pine.computeVertexNormals();let p={solid:ot(16777215,.07,.71),lit:new Yt({color:16777215}),window:ot(9746383,.26,.49),pine:ot(16777215,.01,.92,{flatShading:!0}),cargo:ot(16777215,.28,.51)};p.cargo.onBeforeCompile=v=>{v.vertexShader=`varying vec2 boxUv;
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
   totalEmissiveRadiance+=vec3(.19,.14,.065)*step(.82,lit)*panel;`)};function M(v,_,S,E,I,L,U="box",F="solid",X=0,B=0){let K=F==="window"||Math.max(S,E,I)>=12||_>12,se=K?780:260,z=U+F+se+":"+Math.floor(v.x/se)+","+Math.floor(v.z/se);d.has(z)||d.set(z,{shape:U,material:F,landmark:K,items:[]}),g.position.set(v.x,Ft(v.x,v.z)+_,v.z),g.rotation.set(B,-(v.h||0),X,"YXZ"),g.scale.set(S,E,I),g.updateMatrix(),d.get(z).items.push([g.matrix.clone(),L])}function y(v,_,S=!0){if(!S){t(),t(),t();return}M(v,_*.23,.19,_*.62,.19,4799536,"round");for(let E=0;E<3;E++)M(v,_*(.41+.205*E),_*(.23-.046*E),_*.55,_*(.23-.046*E),[2178354,3165750,3757364,4875572][Math.floor(t()*4)],"pine","pine")}let b=Om(i,M,e),A=ai(12553);function w(v,_,S,E){let I=S==="town"?20+t()*66:S==="old"?8+t()*12:5+t()*3,L=S==="town"?[8828624,11057083,14992038,8951199][Math.floor(A()*4)]:[a,l,14064762,8756653][Math.floor(t()*4)];if(!((Bt(v)?.d??40)<22)){if(M(v,I/2-1.5,13,I+3.5,_,L,"box",S==="town"?"window":"solid"),S==="town"){let U=A();if(U<.33)for(let F=6;F<I;F+=6.67)M(v,F,14.7,.44,_+1.65,l);else if(U<.7)for(let F of[-.46,-.22,.22,.46])M(Me(v,-6.6*E,_*F),I*.5,.97,I,.58,U<.5?o:a);else M(v,I+4,10,9,_*.71,L,"box","window");M(v,I+1,10,2.4,_*.8,o),M(v,I+4,.11,8,.11,o),M(v,1.93,14.2,6.44,_+.6,h);for(let F of[-4,-2,0,2,4])M(Me(v,-7.15*E,F),2.05,.16,3.7,1.67,u,"box","window");M(Me(v,-7.7*E),4.45,2.1,.24,_+1,o)}else{let U=A()<.29,F=S==="old"?c:[h,8737603,4677995][Math.floor(A()*3)];U&&(M(v,I+.37,14,.55,_+1.2,F),M(v,I+1.1,3,1.58,3,o));for(let B of[-1,1]){U||M(Me(v,B*3.42),I+1.17,7.65,.43,_+1.15,F,"box","solid",-B*.31);for(let K of[-1,1])for(let se=2.32;se<I-.5;se+=3.42)M(Me(v,3*K,_*.505*B),se,2.36,2.15,.22,h)}let X=Me(v,-E*6.58);M(X,1.49,.19,3.19,1.91,5518641);for(let B=-1;B<=1;B++)for(let K=1.94;K<I-1;K+=3.38){if(!B&&K<3)continue;let se=Me(X,0,B*3.66);M(se,K,.24,1.9,2.16,h),M(se,K,.28,1.95,.075,l),M(se,K,.29,.08,2.21,l),M(se,K-1,.64,.17,2.47,l)}M(Me(v,-E*7.35),3.27,2.32,.2,S==="old"?_:3.65,S==="old"?c:h),M(Me(v,-E*9.67),-.14,6.75,.38,_+4.2,8814199),S==="old"&&M(Me(v,-E*8.04),3.04,.24,.36,_-.29,16768135,"box","lit")}return{q:v,d:_,h:I}}}for(let v of li){if(v.region==="bridge"){let S=Xt(v,v.len/2);M(S,-.56,22.2,1.1,v.len+21,o);for(let E of[-1,1]){for(let L=20;L<v.len-14;L+=12){let U=Me(Xt(v,L),E*10.75);M(U,.48,.44,1.08,12.04,h),M(U,.95,.49,.105,11.96,14861195,"box","lit"),M(U,3.19,.15,6.4,.15,o),M(U,6.41,.34,.29,.36,16762501,"box","lit")}if(v.len<600)continue;for(let L of[.24,.76]){let U=Me(Xt(v,v.len*L),E*12.25);if(M(U,22.1,2.9,62,4.28,c),M(U,1.5,5.8,10,9.2,o),M(U,53.5,.72,.89,.82,16725815,"box","lit"),E>0)for(let F of[14,32,49])M(Xt(v,v.len*L),F,26,2.33,3.45,c)}let I=L=>6+45*Math.min(1,(Math.abs(L-.5)>.26?(.5-Math.abs(L-.5))/.24:(L-.5)/.26)**2);for(let L=0;L<100;L++){let U=I(L/100),F=I((L+1)/100),X=v.len/100;M(Me(Xt(v,X*(L+.5)),E*12.25),(U+F)*.5,.51,.51,Math.hypot(X,F-U)+.12,c,"box","solid",0,Math.atan2(F-U,X)),L>0&&M(Me(Xt(v,X*L),E*12.25),U*.5,.12,U,.12,o)}}continue}if(v.region==="city"){let S=Xt(v,63);for(let E of[-1,1])M(Me(S,14*E),.035,7,.24,105,3424588),M(Me(S,10.69*E),.084,.31,.21,105,9084319);continue}let _=v.region;for(let S=26;S<v.len-23;S+=_==="town"?23:20){if(v.a.id==="east"&&v.b.id==="depot"&&S>166&&S<460)continue;let E=Xt(v,S);for(let I of[-1,1]){let L=(X,B=0)=>Me(E,I*X,B);if(b.reserved(v,S,I))continue;["forest","pass","hill","trail","coast","hwy"].includes(_)&&(M(L(11.15),.56,.15,1.12,.16,3225927),M(L(11.15),1.04,.17,.22,.18,I>0?16760130:16449517));let U=L(27);if((Bt(U)?.d??40)<19)continue;let F;if(["forest","pass","hill","trail"].includes(_)){for(let X=0;X<4;X++){let B=L(14+t()*49,t()*17-8),K=Bt(B)?.d??40;K>13&&y(B,6+t()*14,K>16&&(!e||X<2))}if(_==="pass"&&t()<.6&&M(L(24),2,6,5+t()*13,8,6907488,"rock"),_==="hill"&&t()<.27&&w(L(33),12,"sub",I),_==="trail")for(let X=0;X<3;X++)M(L(11.9+t()*5,t()*18-9),.2,.9+t(),.42+t(),1.5,5398585,"rock")}else if(_==="sea"&&(v.a.id==="sea"&&I===1||U.x<-1215))t()<.42&&M(L(20),-.3,6,3.1,4,9208940,"rock");else if(["works","port"].includes(_))if(_==="works"&&M(L(13.84),-.37,6.66,.79,20.2,6185578),t()>.42)for(let X=0;X<2+t()*3;X++)M(L(21),1.45+2.95*X,7.2,2.92,13,[u,c,o,f][Math.floor(t()*4)],"box","cargo");else{M(L(27),6,6.4,14,6.4,12371398,"round");for(let X of[3,11.5])M(L(27),X,6.51,.42,6.51,c,"round");if(t()<.28&&(Bt(L(43))?.d??40)>14)for(let X=0;X<6;X++)M(L(43),3+6*X,1.79,6,1.79,X%2?c:l,"round")}else if(_==="hwy")S%72<18&&M(L(32),8,11,18,22,9616331,"box","window");else if(t()<(_==="sub"?.64:.77)?F=w(L(24+t()*4),11+t()*5,_==="old"&&E.x>-230?"town":_,I):y(L(19),10),(_==="old"||_==="town"||_==="sub")&&(M(L(13.9),-.34,6.65,.9,20.22,6909555),M(L(10.81),.08,.42,.25,20.22,l),t()<.25&&Math.abs(Tt(S-58+44,88)-44)>7)){M(L(11.75),.62,.57,.94,.67,2573636),M(L(11.75),1.14,.62,.15,.73,o),M(L(12.28,2.7),.63,.66,.16,2.89,7619889),M(L(12.55,2.7),.93,.12,.67,2.89,10185026);for(let X of[-1,1])M(L(12.28,2.7+X),.4,.5,.62,.12,h)}b.street(v,S,I,F),S%40<20&&!["pass","forest","trail"].includes(_)&&(M(L(11.65),3.71,.16,8,.16,o),M(L(10),7.62,3.52,.16,.23,o),M(L(8.79),7.48,1.74,.14,.44,16771511,"box","lit"))}}if(["sea","forest","pass","hill","hwy","port"].includes(_))for(let S=16;S<v.len-13;S+=5)for(let E of[-1,1]){let I=Me(Xt(v,S-2.5),E*10.75),L=Me(Xt(v,S+2.5),E*10.75),U={x:(I.x+L.x)*.5,z:(I.z+L.z)*.5,h:Math.atan2(L.x-I.x,I.z-L.z)},F=Math.hypot(L.x-I.x,L.z-I.z);Bt(U).d<10.19||(M(U,.62,.19,.36,F+.16,11450302,"box","solid",0,Math.atan2(Ft(L.x,L.z)-Ft(I.x,I.z),F)),M(U,.09,.16,1.4,.14,o))}}let T=b.finish();for(let v=0;v<(e?800:1450);v++){let _={x:t()*3800-1900,z:t()*2730-1960};if(!(Math.max(Math.abs(_.x),Math.abs(_.z))<550||_.x>820&&_.z>-500||Bt(_))){_.z<-780&&M(_,1.8,9+t()*7,4+t()*15,10+t()*5,5793357,"rock");for(let S=0;S<3;S++){let E={x:_.x+t()*38-19,z:_.z+t()*38-19};if((Bt(E)?.d??45)<19)continue;let I=5+t()*9;M(E,I*.28,.35,I*.79,.35,4602153),M(E,I*.72,I*.38,I*.46,I*.4,[3429682,4281906,6517052][v%3],"rock")}}}let C=li.find(v=>v.a.id==="east"&&v.b.id==="depot");for(let v=192;v<=432;v+=8){let _=Xt(C,v);M(_,8.45,26,1.6,8.05,o);for(let S of[-1,1])M(Me(_,11.06*S),3.6,.98,8.5,8.04,h),M(Me(_,10.53*S),1.36,.08,.155,8.04,3075327,"box","lit"),M(Me(_,4.8*S),7.56,.28,.12,5.88,16185855,"box","lit"),M(Me(_,24*S),.1,13,14+t()*4,17,5460046,"rock")}for(let v of Object.values(bi))for(let _ of[0,je*.5,je,je*1.5]){if(v.links.some(E=>Math.cos((E.a===v?E.pts[0].h:E.pts.at(-1).h+je)-_)>.68))continue;let S=Me({...v,h:_},0,11.18);if(!(Math.min(...[-9,-5,0,5,9].map(E=>Bt(Me(S,E)).d))<10.2)){M(S,.4,20,1.24,.48,h);for(let E=-4;E<=4;E++)M(Me(S,E*2.2,-.26),.6,1.18,.44,.1,f,"box","lit",-.53)}}for(let v=0;v<106;v++){let _={x:t()*4200-2100,z:-2340-t()*380};M(_,-16,101+t()*144,68+t()*231,94+t()*128,6713980,"rock")}for(let v=0;v<7;v++){let _={x:433+v*115,z:801,h:0};for(let S of[-1,1])M(Me(_,S*7),14,2.3,31,2.4,f);M(_,29,2,3.1,68,f),M(_,30,19,3,6,f),M(Me(_,0,-24),21,.28,16,.28,o),M(Me(_,0,-26),12,8,3.5,4,c)}for(let v=0;v<4;v++){let _={x:125+v*319,z:919+t()*100,h:0};M(_,1,131,8,22,h),M(Me(_,43),9,21,11,18,l);for(let S=0;S<6;S++)M(Me(_,-52+S*14),7,13,5.4,18,S%2?u:c)}for(let{shape:v,material:_,landmark:S,items:E}of d.values()){let I=new sn(x[v],p[_],E.length);E.forEach(([L,U],F)=>{I.setMatrixAt(F,L),I.setColorAt(F,new be(U))}),I.castShadow=!e&&_!=="lit",I.receiveShadow=_!=="lit",I.computeBoundingSphere(),I.userData.scenery=!S,i.add(I)}return T}var tn=[{name:"Azure Coast",circuit:"Harbor Bend",sky:3177160,haze:13427694,sun:16772565,fog:.00169,dir:[-.54,.63,-.69],land:8360012,peak:5400918,time:"Afternoon",pts:[[0,0],[0,-214],[65,-331],[270,-397],[454,-280],[490,-150],[359,-57],[354,54],[467,198],[397,312],[159,283],[18,173]]},{name:"Red Canyon",circuit:"Mesa Ridge",sky:3761827,haze:16764312,sun:16764816,fog:.00195,dir:[.4,.29,-.81],land:12219720,peak:10442560,time:"Sunset",pts:[[0,0],[1,-240],[114,-412],[232,-409],[355,-201],[541,-292],[678,-109],[631,7],[377,81],[324,248],[478,329],[361,428],[172,371],[9,174]]},{name:"Alpine Pass",circuit:"Pine Summit",sky:2380434,haze:14150655,sun:16773855,fog:.00265,dir:[-.59,.58,-.44],land:6648897,peak:5662840,time:"Morning",pts:[[0,0],[0,-270],[-96,-421],[54,-549],[185,-491],[193,-319],[347,-257],[478,-455],[647,-304],[582,-92],[694,59],[467,163],[348,15],[214,87],[283,317],[113,366],[-15,197]]},{name:"Neon City",circuit:"Midnight Loop",sky:1322048,haze:7706284,sun:11395839,fog:.0052,dir:[.5,.58,-.7],land:2635329,peak:658722,time:"Midnight",pts:[[0,0],[0,-320],[95,-442],[509,-460],[657,-318],[534,-195],[304,-197],[251,-41],[446,61],[758,48],[817,251],[657,453],[126,414],[-82,306],[-12,163]]}],Wo=1800;function Fs(i,e,t=!1){let n=tn[i],s=e?null:new js(n.pts.map(([f,d],g)=>Ht(f,0,d)),!0,"catmullrom",.53);s&&(s.arcLengthDivisions=1800);let r=e?Wo:Math.round(s.getLength()),o=Math.ceil(r/1.95),a=r/o,c=[4,10,16,3][i];function l(f){let d=f*On;t&&!e&&(f=-f,d=-d);let g=e?Ht(43*(1-Math.cos(d*2))+12*(1-Math.cos(d*5)),0,-r*f):s.getPointAt(Tt(f,1));return g.y=e?3*(1-Math.cos(3*d)):c*(Math.sin(2*d-.5)+.35*Math.sin(5*d+.4)),g}let h=[];for(let f=0;f<=o;f++){let d=f/o,g=l(d),x=l(d+2e-4).sub(l(d-2e-4)),m=Math.atan2(x.x,-x.z);h.push({x:g.x,y:g.y,z:g.z,h:m,g:Math.atan2(x.y,Math.hypot(x.x,x.z))})}function u(f,d=0){let g=Tt(f,r)/a,x=Math.min(o-1,Math.floor(g)),m=g-x,p=h[x],M=h[x+1],y=p.h+gh(M.h-p.h)*m;return{x:tt(p.x,M.x,m)+d*Math.cos(y),y:tt(p.y,M.y,m),z:tt(p.z,M.z,m)+d*Math.sin(y)-(e?Math.floor(f/r)*r:0),h:y,g:tt(p.g,M.g,m)}}return{at:u,len:r,table:h,endless:e,id:i,width:e?8.4:7.5}}function gh(i){return Tt(i+je,On)-je}function Qa(i,e,t=0,n=0){i.position.set(e.x,e.y+t,e.z),i.rotation.set(e.g,-e.h-n,0,"YXZ")}var ir=`
float hash(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
 a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){return .55*noise2(p)+.27*noise2(p*2.15)+.13*noise2(p*4.5)+.05*noise2(p*9.2);}
`;function _y(i,e,t){let n=Gt(i,new Sr(1920,36,20),new Lt({side:vn,depthWrite:!1,uniforms:{dusk:{value:0},zen:{value:new be(e.sky)},haze:{value:new be(e.haze)},dir:{value:Ht(...e.dir).normalize()},sun:{value:new be(e.sun)}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;uniform vec3 zen,haze,dir,sun;uniform float dusk;
 ${ir}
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
 }`}));return n.renderOrder=-2,n}function $f(i,e,t,n,s){let{width:r,at:o,len:a,endless:c}=e,l=ot(16777215,.035,t?.32:.77);if(l.customProgramCacheKey=()=>`pavement-${a}-${t}-${c}`,l.onBeforeCompile=f=>{f.uniforms.twilight=n,t&&(f.uniforms.roadView={value:s.texture},f.uniforms.roadProj={value:s.projection},f.uniforms.rainTime=s.time,f.uniforms.wet=s.amount,f.uniforms.tailPos=s.tail,f.vertexShader=`uniform mat4 roadProj;varying vec4 mirrored;
`+f.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
mirrored=roadProj*modelMatrix*vec4(position,1.);`),f.fragmentShader=`uniform sampler2D roadView;uniform float rainTime,wet;uniform vec3 tailPos;varying vec4 mirrored;
`+f.fragmentShader),f.vertexShader=`varying vec2 track;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
track=uv;`),e.open&&(f.vertexShader=`attribute float crossing,paving;varying float junction,pave;varying vec2 cityPos;
`+f.vertexShader.replace("track=uv;","track=uv;junction=crossing;pave=paving;cityPos=position.xz;"),f.fragmentShader=`varying float junction,pave;varying vec2 cityPos;uniform vec3 driver;
`+f.fragmentShader,f.uniforms.driver=s.driver),f.fragmentShader=`uniform float twilight; varying vec2 track;
`+ir+f.fragmentShader.replace("#include <color_fragment>",`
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
 #include <opaque_fragment>`))},e.open)return zm(i,l),l;let h=Math.ceil(a/2.6),u=is(i,l,2,h,(f,d)=>{let g=o(d*a,(f*2-1)*(r+1));return[g.x,g.y,g.z]});return u.receiveShadow=!0,l}function yy(i,e,t,n){let{width:s,at:r,len:o,endless:a}=e,c=ot(tn[t].land,0,.98,{side:Dt,flatShading:!0});c.onBeforeCompile=h=>{h.vertexShader=`varying vec3 loc;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
loc=position;`),h.fragmentShader=`varying vec3 loc;
`+ir+h.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb*=.47+.85*fbm(loc.xz*.37)+.29*noise2(loc.xz*8.);")};let l=Math.ceil(o/5);for(let h of[-1,1]){let u=t===0&&h===-1,f=is(i,c,15,l,(d,g,x,m)=>{let p=d*d*25+d*16,M=r(g*o,h*(s+.8+p)),y=u?-p*.64:t===3?-.15:Math.sin(g*On*6+h)*p*.32+p*.27;return[M.x,M.y-.105+me((p-2)/19)*(y+n()*p*(t===3?.005:.14)),M.z]});f.receiveShadow=!0}}function My(i,e,t){let n=ai(332+e);function s(l,h){let u=Math.floor(l),f=Math.floor(h),d=l-u,g=h-f,x=(m,p)=>Tt(Math.sin(m*136.7+p*183.1)*43872.4,1);return tt(tt(x(u,f),x(u+1,f),d),tt(x(u,f+1),x(u+1,f+1),d),g)}let r=ot(16777215,.025,.91,{side:Dt,vertexColors:!0});r.onBeforeCompile=l=>{l.vertexShader=`varying vec3 mountain;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 mountain=position;`),l.fragmentShader=`varying vec3 mountain;
`+ir+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.52+.76*fbm(mountain.xz*.18+mountain.y*.064)+.18*noise2(mountain.xy*1.4);`)};let o=is(i,r,t?288:612,t?23:47,(l,h)=>{let u=l*On,f=323+h*813,d=Math.sin(u)*f,g=Math.cos(u)*f,x=d*.0034,m=g*.0034,p=.64*s(x,m)+.36*s(x*2.3,m*2.3)+.145*s(x*6,m*6)+.087*s(x*12,m*12)+.044*s(x*28,m*28),M=me((p-.27)*1.5),b=[208,211,398][e]*(e===1?Math.floor(M*5)*.144+M*.15:M**1.52)*Math.sin(je*h)**.9-37+4*n();return e===0&&d<0&&(b*=.63),[d,b,g]}),a=[],c=o.geometry.attributes.position;for(let l=0;l<c.count;l++){let h=c.getY(l),u=new be(tn[e].peak);e===2&&u.lerp(new be(15661055),me((h-120+37*n())/41)),e===1&&u.multiplyScalar(.71+.39*Math.sin(h*.46)),u.multiplyScalar(.69+.43*n()),a.push(...u.toArray())}o.geometry.setAttribute("color",new Ke(a,3));for(let l of[0,1]){let h=ot([5335418,10048568,7901094][e],0,.95,{side:Dt,flatShading:!0});is(i,h,t?288:612,8,(u,f)=>{let d=u*On,g=Math.sin(d),x=Math.cos(d),m=l?891:248,p=s(g*9+l*41,x*9)*.56+s(g*19,x*19)*.28+s(g*44,x*44)*.12+s(g*98,x*98)*.04,M=e===1?.11*Math.floor(p*7)+.22*p:p,y=(l?[252,209,430]:[48,67,97])[e]*(.22+M);e===0&&g<.25&&(y*=l?.65:.17);let b=m+(l?225:105)*f,A=y*(1-(1-f)**(e===1?.44:1.16))-23;return[g*b,A,x*b]})}}function Vm(){let i=ot(16777215,.045,.95,{flatShading:!0});return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 stonePos;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
stonePos=(instanceMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 stonePos;
`+ir+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float a=stonePos.y+.51*noise2(stonePos.xz*.29);
 float fine=noise2(stonePos.xz*6.+vec2(stonePos.y*6.,-11.*stonePos.y));
 float layers=fbm(vec2(a*2.11,stonePos.x*.09+stonePos.z*.19));
 diffuseColor.rgb*=.21+layers*.88+fine*.41+.158*noise2(stonePos.xz);
 diffuseColor.rgb+=vec3(.091,.055,.026)*smoothstep(.35,.91,layers);`)},i}function Hm(){let i=ot(16777215,.01,.92);return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 leaf;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
leaf=(instanceMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 leaf;
`+ir+e.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 pp=leaf.xy+leaf.zy*vec2(.81,.44);
 float q=noise2(pp*9.)*.54+noise2(pp*19.)*.46;
 if(q<.196)discard;
 diffuseColor.rgb*=.45*q+.59*noise2(pp*3.)+.53*q*q;
 `)},i}function by(){let i=new xi(1,1,24,5),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t),o=Math.atan2(n,r),a=Math.sin(17*o)*.19+Math.cos(11*o+2)*.12+Math.sin(84*s+o*6)*.09,c=.86+a+.12*Math.sin(s*27+o*3);e.setXYZ(t,n*c,s-Math.abs(a)*.57*(.5-s),r*c)}return i.computeVertexNormals(),i}function Sy(i){let e=ot(i?1250089:7112860,.39,.38);return e.customProgramCacheKey=()=>`facades-${i}`,e.onBeforeCompile=t=>{t.vertexShader=`varying vec3 localP;varying vec2 size;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
 size=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));`),t.fragmentShader=`varying vec3 localP;varying vec2 size;
`+ir+t.fragmentShader.replace("#include <color_fragment>",`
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
`+t.fragmentShader},e}function wy(i,e,t,n,s,r){let o=e===3,a=e===0,c=e===1,{at:l,len:h,width:u,endless:f}=i,d=ai(e*7543+451),g=$t();if(i.open){let S=$t(),E=$f(g,i,!0,n,s),I=km(g,t);return{g,far:S,road:E,animate:I,city:Yf(i,g,S,t,r)}}let x=$f(g,i,o,n,s);yy(g,i,e,d);let m=new Map,p={rail:[new Ct,ot(11912139,.56,.36)],post:[new Ct,ot(4541521,.57,.52)],wall:[new Ct,ot(6711671,.1,.71)],lamp:[new Ct,ln(o?4651775:16777192,3)],amber:[new Ct,ln(o?16716956:16759314,3)],banner:[new Ct,ot(1185308,.17,.44)],flag:[new Ct,ln(13565718,1.12)],crown:[by(),Hm()],leaf:[new ws(1,0),Hm()],bark:[new Fn(.67,1,1,6),ot(5255972)],rock:[new ws(1,0),Vm()],cliff:[new Fn(.72,1,1,12),Vm()],tower:[new Ct,Sy(o)],ice:[new xi(1,1,11),ot(15003128,0,.89,{flatShading:!0})]},M=new pt;function y(S,E,I,L,U,F=0,X=null,B=0,K=0){let se=E.s===void 0?"far":Math.floor(E.s/220),z=S+se;m.has(z)||m.set(z,{name:S,arr:[]}),M.position.set(E.x,E.y,E.z),M.rotation.set(K,F,B,"YXZ"),M.scale.set(I,L,U),M.updateMatrix(),m.get(z).arr.push({matrix:M.matrix.clone(),color:X})}function b(S,E,I,L,U,F,X,B=0,K=null,se=0,z=!1){let ne=l(E,I);ne.y+=L,ne.s=E,y(S,ne,U,F,X,-ne.h+B,K,se,z?ne.g:0)}function A(S,E,I){let L=new be().setHSL(.19+d()*.117,.32+d()*.27,.13+.145*d());if(b("bark",S,E,I*.29-1,.027*I,.95*I+2,I*.027),a&&d()>.14)for(let U=0;U<11;U++)b("leaf",S+(d()-.5)*I*.36,E+(d()-.5)*I*.34,I*(.58+.37*d()),I*.199,I*.18,I*.204,d(),L.clone().multiplyScalar(.57+.68*d()),d()*2.4);else for(let U=0;U<4;U++)b("crown",S,E,I*(.36+U*.153),I*(.23-.032*U),I*(.48-.03*U),I*(.22-.03*U),d()*2,L.clone().multiplyScalar(.68+U*.18))}let w=Math.ceil(h/4),T=h/w;for(let S=0;S<w;S++){let E=S*T;for(let I of[-1,1]){let L=(u+.68)*I,U=gh(l(E+T).h-l(E).h),F=Math.hypot(l(E+T,L).x-l(E,L).x,l(E+T,L).z-l(E,L).z)+.07;if(!o){b("post",E,L,.371,.127,.85,.15);for(let X of[.37,.67])b("rail",E+T/2,L,X,.132,.204,F,0,null,0,!0);S%4===0&&(b("post",E,L,.64,.14,1.28,.14),b("lamp",E,L,1.16,.16,.21,.17),b("amber",E,L,.94,.16,.12,.17))}if(!(f&&(e<3&&E>h-124||e>i.id&&E<124)&&!o)){if(I*U<-.015&&S%3===0){b("post",E,L+I*.73,.825,.122,1.85,.12),b("banner",E,L+I*.73,1.65,1.39,1.129,.132,-.52*I);for(let X of[-1,1])b("flag",E-.091,L+I*.74,1.65+X*.192,.67,.187,.162,-.52*I,null,X*I*.67)}if(!o&&(S%17===0&&(b("post",E,L+I*.622,3.86,.146,7.88,.146),b("rail",E,L-I*1.09,7.645,3.73,.1,.131,0,null,-I*.123),b(o&&I>0?"amber":"lamp",E,L-I*2.53,7.77,1.16,.11,.46)),!(a&&I<0))){let X=d(),B=I*(u+3+d()*13);if(c){let K=new be(11101250).multiplyScalar(.59+.59*d());if(X>.74){let se=7+d()*23;b("cliff",E,B+I*10,se*.31,8+d()*5,se,9+d()*7,d(),K),b("cliff",E,B+I*10,se*.767,8,se*.15,8,d(),K.clone().multiplyScalar(.68));for(let z=0;z<3;z++)b("cliff",E+z*3,B+I*(8+z*.78),se*(.12+z*.18),12-z*1.65,se*(.45-z*.048),11-z*1.6,z*.7,K.clone().multiplyScalar(.78+z*.11))}X<.25&&b("leaf",E,B,.44,1.15,.79,.92,d(),7497783)}else X>.25&&(A(E,B,4+d()*13),t||A(E+2,B+I*11,6+d()*17));if(X<.42&&b("rock",E,B,.25,1+d()*2,1+d()*3,1+d()*3,d(),c?10771764:6775635),!t)for(let K=0;K<3;K++)b("leaf",E+K*1.37,I*(u+1.5+d()*3),.065,.55+d(),.16+d()*.62,.97,d(),c?9728824:7570233)}}}}function C(S,E){for(let I of[-1,1])b("post",S,I*(u+.21),3.47,.43,7.14,.52),b("flag",S,I*(u+.21),3.31,.45,2.82,.535);if(b("banner",S,0,6.419,u*2+1,1.8,.533),b("flag",S,0,5.53,u*2+1,.091,.56),E)for(let I=-13;I<=13;I++)for(let L=-1;L<=1;L++)(I+L)%2===0&&b("lamp",S-.288,I*.52,6.434+L*.513,.519,.515,.034);else for(let I=-3;I<=3;I+=2)for(let L of[-1,1])b("lamp",S-.31,I*2+L*.28,6.4,.86,.17,.066,0,null,L*.682)}if(f){if(!o)for(let S=290;S<h;S+=535)C(S,!1)}else C(0,!0);let v=$t();o||My(v,e,t);let _=o?Yf(i,g,v,t,r):null;for(let S=0;!o&&S<117;S++){let E=S*2.39997,I=(f?507:633)+d()*389,L=o?50+d()*253:c?74+d()*211:26+Math.pow(d(),1.8)*(e===2?492:87),U=Math.sin(E)*I,F=Math.cos(E)*I,X=96+235*d();if(a&&U<0&&(L*=.45),o||a&&S%3===0){if(a&&U<106)continue;let B=24+45*d(),K=U*.69,se=F*.69;if(y("tower",{x:K,y:L*.5-12,z:se},B,L,B,E),a)for(let z of[-1,1]){let ne=L*(z===1?.53:.72);y("tower",{x:K+z*B*.82,y:ne*.5-12,z:se+B*.14},B*.59,ne,B*.52,E)}o&&S%3===0&&(y("tower",{x:K,y:L-13,z:se},B*.63,32,B*.63,E),y(S%2?"amber":"lamp",{x:K,y:L+13,z:se},1.1,23,1.1))}}if(a){let S=$t(v),E=ot(11423288,.31,.58),I=ot(5521467,.29,.53);S.position.set(-388,0,-372),S.rotation.y=-.22;for(let U of[-1,1])Gt(S,new ws(1,1),ot(4740155),U*278,-14,0).scale.set(62,39,52),at(S,I,U*222,2,0,5,31,16),at(S,E,U*234,22,0,17,12,18);for(let U of[-117,117]){for(let F of[-1,1])at(S,E,U,30,F*7,4.1,97,3.5);for(let F of[13,49,69])at(S,E,U,F,0,4,4,14)}at(S,I,0,17,0,537,3,15);for(let U of[-1,1]){let F;for(let X=-37;X<=37;X++){let B=X*7.31,K=Math.abs(B)/117,se=K<1?26+51*K*K:77-55*(K-1)*.81,z=Math.max(17,se);if(F){let[ne,H]=F;at(S,E,(B+ne)/2,(z+H)/2,U*7,Math.hypot(B-ne,z-H)+.15,.82,.82).rotation.z=Math.atan2(z-H,B-ne)}at(S,I,B,(17+z)/2,U*7,.24,Math.max(.1,z-17),.24),F=[B,z]}}Vi(S);let L=ot(490646,.37,.265);L.onBeforeCompile=U=>{U.vertexShader=`varying vec2 sea;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sea=position.xy;`),U.fragmentShader=`varying vec2 sea;
`+ir+U.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb+=vec3(.1,.17,.18)*pow(noise2(sea*vec2(.55,5.)),4.);")},Gt(v,new fn(2960,2960),L,0,-9,0).rotation.x=-je/2;for(let U=0;U<9;U++){let F=-94-d()*245,X=-221+U*76;y("bark",{x:F,y:2,z:X},.081,21,.081),y("rail",{x:F,y:-7.56,z:X},3.59,1.32,13,1.32);let B=ot(16777215);is(v,B,1,5,(K,se)=>[F+K*8*(1-se),-5+se*17,X+Math.sin(K*je)*2*(1-se)]),B.side=Dt}}for(let[S,{name:E,arr:I}]of m){let[L,U]=p[E],F=new sn(L,U,I.length);I.forEach(({matrix:X,color:B},K)=>{F.setMatrixAt(K,X),B&&F.setColorAt(K,new be(B))}),F.castShadow=!t&&!S.endsWith("far")&&!["lamp","amber","flag"].includes(E),F.receiveShadow=!S.endsWith("far")&&E!=="tower",S.endsWith("far")?v.add(F):g.add(F)}return{g,far:v,road:x,city:_}}function Ty(i,e,t){let n=$t(i),s=ot(3160132,.25,.58),r=ot(6646131,.17,.75,{side:Dt}),o=ln([0,16754780,8446975,15415790][t],2.4),a=ln(13823487,3.5),c=112;function l(h,u,f,d,g,x,m,p=0){let M=e.at(u,f);at(n,h,M.x,M.y+d,M.z,g,x,m).rotation.set(M.g,-M.h,p,"YXZ")}for(let h of[-1,1]){for(let u=0;u<56;u++){let f=-c+u*4+2;l(r,f,h*9.92,2.9,.68,6.6,4.44),l(s,f,h*9.47,1.46,.28,.66,4.42),l(o,f,h*9.31,1.6,.045,.09,4.42),l(s,f,h*8.65,5.93,3.26,.63,4.4,h*-.694),l(s,f,h*3.74,6.78,7.71,.38,4.4),l(a,f,h*4.93,6.52,.19,.1,3.89),u%2===0&&(l(s,f,h*9.52,3.06,.24,5.8,.18),l(a,f,h*9.35,3.49,.09,1.52,.169))}for(let u of[-1,1]){l(s,u*c,h*11.32,3.62,3.75,8.06,1.53),l(s,u*c,h*4.82,7.34,9.68,1.59,1.54),l(o,u*(c+.79),h*9.82,3.3,.181,6.36,.1),l(o,u*(c+.79),h*4.96,6.52,9.92,.131,.1);for(let f=0;f<4;f++)l(a,u*(c+.83),h*10.9,2.34+f*.694,.97,.21,.07,h*.43)}}Vi(n,!0,!0);for(let h of n.children)h.material.isMeshBasicMaterial&&(h.castShadow=!1);return n}function Gm(i,e,t,n){let{at:s,len:r,endless:o}=e,a=new bs,c=tn[t],l=_y(a,c,e.open),h=l.material.uniforms;a.background=new be(c.haze),a.fog=new Ma(c.haze,c.fog);let u=new es,f=new Tr,d=new es(12444159,.52);a.add(f,u,u.target,d,d.target),u.castShadow=!n;let g=54;Object.assign(u.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:.35,far:275}),u.shadow.mapSize.set(2048,2048),u.shadow.normalBias=.027,u.shadow.bias=-105e-6;let x=[-1,1].map(()=>{let z=new Ar(14085631,0,71,.375,.59,1.49);return a.add(z,z.target),z}),m=tn.map((z,ne)=>({zen:new be(z.sky),haze:new be(z.haze),sun:new be(z.sun),dir:Ht(...z.dir).normalize(),air:new be([7836582,8814203,8558503,4611698][ne]),up:new be([12705791,11255790,13493759,9816044][ne]),ground:new be([11111800,12415301,9734006,7237782][ne]),fog:[92e-5,98e-5,.00108,.00335][ne],strength:[3.12,3.42,3.37,.73][ne],skyPower:[1.23,1.29,1.26,.93][ne],night:ne===3?1:0})),p=Ht(),M=Ht(),y=Ht(),b=Ht(),A=z=>me(z)**2*(3-2*me(z));function w(z,ne,H,re,ee){let k=m[z],W=m[ne],$=fe=>tt(k[fe],W[fe],H),ae=$("night");p.lerpVectors(k.dir,W.dir,H).normalize();for(let fe of["zen","sun","haze"])h[fe].value.lerpColors(k[fe],W[fe],H);h.dir.value.copy(p),h.dusk.value=ae,a.fog.color.lerpColors(k.air,W.air,H).lerp(new be(4673892),re*.87),a.fog.density=$("fog")+re*(.004+.014*4*H*(1-H)),u.color.copy(h.sun.value),u.intensity=$("strength")*(1-.93*re),f.color.lerpColors(k.up,W.up,H),f.groundColor.lerpColors(k.ground,W.ground,H),f.intensity=$("skyPower")*(1-.45*re),d.intensity=.38+ae*.32+re*.21,d.position.set(ee.x-p.x*40,ee.y+27,ee.z-p.z*40),d.target.position.set(ee.x,ee.y,ee.z),b.set(ee.x+Math.sin(ee.h)*19,ee.y,ee.z-Math.cos(ee.h)*19),M.set(p.z,0,-p.x).normalize(),y.crossVectors(p,M);for(let fe of[M,y]){let Re=g*2/2048,Ve=fe.dot(b);b.addScaledVector(fe,Math.round(Ve/Re)*Re-Ve)}return u.target.position.copy(b),u.position.copy(b).addScaledVector(p,147),u.shadow.intensity=.93,a.environmentIntensity=(.56+.59*ae)*(1-.65*re),i.toneMappingExposure=1.024+.178*ae+.106*re,ae}let T=[],C=[],v=o?3:t,_={value:0},S=v===3?{...Fm(i,n),amount:{value:0},time:{value:0},tail:{value:Ht()},driver:{value:Ht()}}:null,E=$t(a);E.visible=!1;let I=new Uo(i);for(let z=t;z<=v;z++){_.value=z===3?1:0;let ne=wy(e,z,n,_,S,E);a.add(ne.g,ne.far),w(z,z,0,0,s(0)),a.environment=null,e.open&&ne.city.update({position:Ht()},0,0,1,[ne.g]);let H=qf(i,a,Ht(0,s(0).y+1.75,0),n?64:128);a.environment=null,ne.reflection=I.fromCubemap(H.texture),H.dispose(),ne.g.visible=ne.far.visible=!1,T.push(ne)}if(I.dispose(),o)for(let z=t+1;z<=v;z++)C.push(Ty(a,e,z));let L=T.length-1,U=o&&L>0?$t(a):null;U&&($f(U,e,!1,_),U.position.z=r);let F=o?T[L].g.clone():null,X=o?T[L].g.clone():null;if(o&&a.add(F,X),!n){let z=new Set;a.traverse(ne=>{let H=ne.material;if(!ne.receiveShadow||!H?.isMeshStandardMaterial||z.has(H))return;z.add(H);let re=H.onBeforeCompile,ee=H.customProgramCacheKey();H.customProgramCacheKey=()=>ee+"-soft-edge",H.onBeforeCompile=(k,W)=>{re.call(H,k,W),k.fragmentShader=k.fragmentShader.replace("#include <shadowmap_pars_fragment>",rt.shadowmap_pars_fragment.replace("shadowCoord.z += shadowBias;",`
 vec2 border = abs(shadowCoord.xy - 0.5);
 shadowIntensity *= 1.0-smoothstep(0.335,0.498,max(border.x,border.y));
 shadowCoord.z += shadowBias;`))},H.needsUpdate=!0})}function B(z,ne,H){z.position.z=-ne,z.visible=ne-H<1300&&ne+r-H>-45}let K=T[L].city,se=[F,T[L].g,X].filter(Boolean);return{scene:a,get rain(){return S?.amount.value||0},update(z,ne,H,re,ee,k,W,$=0){let ae=o?Math.floor(ee/r):0,fe=Math.min(ae,L),Re=fe,Ve=fe,N=0,Qe=0;o&&(U&&(U.visible=ae===0&&H<45),B(F,-r,H),F.visible=F.visible&&(ae>L||ae===0&&L===0),B(X,r,H),X.visible=X.visible&&ae>=L,C.forEach((he,xe)=>{let Xe=(xe+1-ae)*r;he.position.z=-Xe,he.visible=Xe-H<1280&&Xe-H>-162;let ve=H-Xe;Math.abs(ve)<137&&(Re=xe,Ve=xe+1,N=A((ve+78)/156),Qe=A((132-Math.abs(ve))/39))})),T.forEach(({g:he,far:xe},Xe)=>{if(o){let ve=(Xe-ae)*r;Xe===L&&ae>L&&(ve=0),B(he,ve,H),Xe===L&&ve-H>338&&(he.visible=!1)}else he.visible=!0;xe.visible=Xe===fe,xe.visible&&!e.open&&xe.position.set(z.position.x*.9,0,z.position.z+(o?Math.sin(H*On/r)*48:-z.position.z*.091))}),l.position.copy(z.position),e.open&&Math.abs(ne.x-1600)<13&&(Qe=A((141-Math.abs(ne.z+318))/28));let ie=e.open?w(1,3,Am(ne),Qe,ne):w(t+Re,t+Ve,N,Qe,ne);if(e.open){T[0].animate(k,z),a.fog.density*=.8,h.haze.value.lerp(a.fog.color,.57);for(let he of T[0].g.children)if(he.userData.scenery){let xe=he.boundingSphere;he.visible=xe.center.distanceTo(z.position)<xe.radius+(n?850:1320)}}_.value=ie;for(let he of T)he.road.roughness=tt(.76,.56,ie);if(a.environment=T[fe].reflection.texture,a.environmentIntensity*=1-4*N*(1-N),x.forEach((he,xe)=>{if(he.intensity=245*Math.max(Qe,ie),!he.intensity)return;let Xe={...ne,h:ne.h+$},ve=Me(Xe,xe*1.18-.59,2.22),He=Me(Xe,(xe-.5)*4.5,25);ve.y=ne.y+2.22*ne.g,He.y=ne.y+25*ne.g,e.open&&(ve.y=Ft(ve.x,ve.z),He.y=Ft(He.x,He.z)),he.position.set(ve.x,ve.y+.77,ve.z),he.target.position.set(He.x,He.y-.36,He.z)}),K){let he=ie*(1-Qe);E.visible=he>.001,S.amount.value=he,S.time.value=k,S.tail.value.set(re,H,W?1.26:.47),e.open&&S.driver.value.set(ne.x,ne.z,ne.h);let xe=(e.open?ne.x+ne.z:H)*On/K.period;d.color.setHex(12444159).lerp(new be(16730015),he*(.42+.41*Math.sin(xe*2))),d.intensity+=he*(.46+.39*Math.cos(xe*3)),(ie>0||T[L].g.visible)&&(K.update(z,H,k,he,se),E.visible&&S.draw(a,z,ne))}return ie},destroy(){K?.dispose(),S?.dispose();for(let z of T)z.reflection.dispose();a.traverse(z=>{z.isInstancedMesh&&z.dispose()}),u.shadow.dispose(),Nr(a)}}}function xh(i){let e=i.tank||0,t=i.diff||0,n={nitro:e,boost:0,drift:0,side:0,meters:0,hitX:0,hitZ:0},s=0,r=0,o=0,a=!1;return n.reset=()=>{s=r=n.drift=n.side=n.meters=n.boost=0},n.step=(c,l,h,u,f=0)=>{let d=me(Math.abs(u)*1.33+Math.abs(f)*28),g=Math.sign(u+f*12);l.hand&&h>7&&d>.2&&(!r||n.drift<.16||u*n.side>0)&&(r=.55+.09*t,n.side=g);let x=n.side*u<-.17;x||h<6||l.brake>.55?r=0:r=Math.max(0,r-c*(l.gas>.35&&d>.36?.42:1));let m=r?me((.44+.56*d)*(i.slip??1)+.045*t)*me((h-4)/6):0;n.drift=tt(n.drift,m,1-Math.exp(-c*(m?10:x?9:5.3))),s=me(s+c*(n.drift>.24?n.drift:-.66),0,2),n.fade=me((s-.38)/1.12),n.scrub=n.drift*(1.05+me(h/46)*1.5+6*n.fade),n.drift>.24?n.meters+=c*Math.max(0,h):n.drift<.07&&(n.meters=0),o-=c,n.nitro>=Math.min(1,e*.36)&&(a=!1);let p=e&&l.nitro&&!a&&l.gas>.1&&l.brake<.1&&h>2&&n.nitro>0;return p?(n.nitro=Math.max(0,n.nitro-c),o=1.65,n.nitro||(a=!0)):e&&o<0&&h>6&&(n.nitro=Math.min(e,n.nitro+c*(i.refill+.32*n.drift*d*(1-n.fade)))),n.boost=tt(n.boost,p?1:0,1-Math.exp(-c*(p?11:15))),p?i.thrust*n.boost:0},n}function Wm(i,e){let[t,n]=i.z,s=Math.cos(e),r=Math.sin(e),o=i.mass??Zf(i);return{w:t,l:n,c:s,s:r,m:o,I:o*(t*t+n*n)/3,extent:(a,c)=>t*Math.abs(a*s-c*r)+n*Math.abs(a*r+c*s)}}function Zf(i){let[e,t,,,n]=i.z;return me(1370*e*t*n/2.6+(i.drive==="AWD"?95:0)+(i.engine?.includes("electric")?290:0),910,2300)}function vh(i,e,t,n,s,r,o,a){let c=Wm(i,t),l=Wm(e,n),h=1/0,u,f;for(let I of[c,l])for(let[L,U]of[[I.c,-I.s],[I.s,I.c]]){let F=s*L+r*U,X=c.extent(L,U)+l.extent(L,U)-Math.abs(F);if(X<=0)return null;X<h&&(h=X,u=F<0?-L:L,f=F<0?-U:U)}let d=f,g=-u,x=d*s+g*r,m=c.extent(d,g),p=l.extent(d,g),M=(Math.max(x-m,-p)+Math.min(x+m,p))*.5,y=M-x,b=M,A=Math.max(0,-o*u-a*f),w=A*(1.17-.1*me(A/26))/(1/c.m+1/l.m+y**2/c.I+b**2/l.I),T=me(-(o*d+a*g)/(1/c.m+1/l.m),-.32*w,.32*w),C=u*w+d*T,v=f*w+g*T,_=c.extent(u,f)-h*.5,S=y*d-_*u,E=y*g-_*f;return{closing:A,nx:u,ny:f,depth:h,share:l.m/(c.m+l.m),ax:C/c.m,ay:v/c.m,bx:-C/l.m,by:-v/l.m,spin:me((E*C-S*v)/c.I,-3,3),otherSpin:me(((S+s)*v-(E+r)*C)/l.I,-3,3),hitX:me(S*c.c-E*c.s,-c.w,c.w),hitZ:me(-S*c.s-E*c.c,-c.l,c.l)}}function _h(i,e){i.spin=(i.spin||0)*Math.exp(-e*4.7),i.yaw=me(((i.yaw||0)+i.spin*e)*Math.exp(-e*2.7),-.85,.85)}var Xo=[["Engine","+8 km/h and more power",900],["Transmission","Shorter shifts \xB7 +2 km/h",720],["Sport tires","More grip and braking",630],["Reinforcement","+24 HP in Endless",500],["Nitro","Boost on demand",1150],["Turbo","Extra pull above 60 km/h",980],["Racing brakes","+9% stopping force",680],["Suspension","Quicker turn-in and recovery",740],["Limited slip","Hold longer, tighter drifts",820],["Weight reduction","Lighter body \xB7 faster launch",1080],["Aero kit","More grip at high speed",930],["Nitro recovery","Faster boost refill",690]];function qo(i,e=[]){let t=nt[i],[n,s,r,o,a,c,l,h,u,f,d,g]=Xo.map((x,m)=>e[m]||0);return{...t,speed:t.speed+8*n+2*s,acc:t.acc*(1+n*.053+s*.091)*(1+.031*f),grip:t.grip*(1+.078*r),armor:t.armor+o*24,traction:t.drive==="AWD"?1.065:t.drive==="FWD"?.955:1,slip:t.drive==="AWD"?.86:t.drive==="FWD"?.75:1.08,mass:Zf(t)*(1-.034*f),tank:a?1.6+.85*a:0,thrust:a?4.7+1.15*a:0,refill:.116+.042*g,brakes:1+.09*l,response:1+.105*h,diff:u,aero:d*.043,turbo:.069*c}}function Kf(i,e,t){return Math.round(Xo[e][2]*(1+Math.sqrt(nt[i].price/15500))*[1,1.7,2.9][t]/10)*10}var el=[0,1800,3600,5400],jf=[4200,6600,10500,16200];function yh(i,e,t,n=0,s=null){let r=Fs(i,e,s?.reverse),{at:o,len:a}=r,c=ai(517+i+(s?s.id*71:0)),l=[],h=s?.laps??2,u=s?.rivals??5,f=1,d=!1,g=e?-2:2.13,x=e?0:-48,m=0,p=0,M=0,y=0,b=0,A=-3,w=0,T=1,C=!1,v=0,_=0,S=!1,E=0,I=0,L=6,U=0,F=0,X=0,B=0,K=[],se=0,z=0,ne=0,H=0,re=0,ee=0,k=0,W=0;s&&!e&&(x=-8*(u+1),L=u+1);let $=xh(t),ae=0,fe=0,Re=0,Ve=2*t.z[2],N=s?Math.max(32,Math.min(66,t.speed/3.6)-20)*(1.38-.26*s.difficulty):0,Qe=()=>N*(s.format==="distance"?1.14:1)*(.75+c()*.65),ie=()=>e?Math.min(3,n+Math.floor(x/Wo)):i;function he(Ce,We){let D=Math.floor(c()*4),R=oe=>l.some(q=>q!==Ce&&q.lane===oe&&Math.abs(q.s-We)<22);for(let oe=0;oe<4&&R(D);oe++)D=(D+1)%4;R(D)&&(We+=28);let G=c()*6.28,te=s?16+D*.64+c()*2+ie()*.7:12+D*1.38+c()*9+ie()*1.35;Object.assign(Ce,{lane:D,x:D*4-6,phase:G,s:We,v:te,cruise:te,lat:0,shift:0,spin:0,yaw:0,hit:!1,passed:!1})}if(e){let Ce=49;for(let We=0;We<(s?9:17);We++){let D={id:ko[We%ko.length],color:We%8};he(D,Ce),l.push(D),Ce+=s?Qe():21+28*c()}}else{let Ce=Math.ceil(a/3),We=a/Ce,D=Array.from({length:Ce},(G,te)=>xe(te*We,14)),R=uh(t);for(let G=0;G<u;G++){let te=[1,.98,.963,.945,.921][G],oe=Math.max([42,49,59,72][i],t.speed/3.6*.981)*te,q=Math.max([9.35,10.3,11.6,13.1][i],t.grip*(.981+i*.008))*te,Pe=Math.max(5.25+i*1.15,t.acc*.98)*te;if(s){let Se=nt.find(Ie=>Ie.name===t.name),pe=s.difficulty,Te=1-(.028-.011*pe)*G;oe=tt(Se.speed,t.speed,.93)/3.6*(.974+.025*pe)*Te;let Oe=[0,.023,.021,.008][i];q=tt(Se.grip,t.grip,.93)*(.97+.071*pe+.038*me((t.speed-205)/120)+Oe)*Te,Pe=tt(Se.acc,t.acc,.935)*(.943+.065*pe)*Te,s.finale&&(R[0]=s.driver)}let de=D.map(Se=>Math.min(oe,Math.sqrt(q/(Math.abs(Se)+6e-5))));for(let Se=Ce*2-1;Se>=0;Se--){let pe=Se%Ce;de[pe]=Math.min(de[pe],Math.sqrt(de[(pe+1)%Ce]**2+2*q*1.31*We))}let J=D.map((Se,pe)=>{let Te=me(Se*136,-1,1),Oe=me(D[(pe+16+G)%Ce]*135,-1,1);return(3.85*Te-1.62*Oe)*(.97-.047*G)+(G%2?-.56:.56)});l.push({id:R[G],color:s?.finale?nt[s.driver].color:[1,3,2,5,6][G],x:(G%2?1:-1)*2.13,s:-8*(G+1),v:0,finish:0,vmax:oe,power:Pe,grip:q,speeds:de,line:J,step:We,lat:0})}}function xe(Ce,We=8){return gh(o(Ce+We*.5).h-o(Ce-We*.5).h)/We}function Xe(Ce,We){return Math.sqrt(We/(Math.abs(xe(Ce,13))+85e-6))}function ve(Ce){return e?Ce.s-x:Tt(Ce.s-x+a/2,a)-a/2}function He(Ce,We){if(C||(A+=Ce,A<0))return;v=Math.max(0,v-Ce),_*=Math.exp(-Ce*4.8);let D=me(We.turn,-1,1),R=We.brake,G=We.gas,te=D*M<=0||Math.abs(D)<Math.abs(M);M=tt(M,D,1-Math.exp(-Ce*(te?21:14.5-3*me(m/67))*(t.response??1)));let oe=xe(x),q=t.grip,Pe=t.speed/3.6,de=e?me(1-b/t.armor):1,J=$.step(Ce,We,m,M,oe);F=$.drift;let Se=Pe*(.79+.21*de),pe=m,Te=Se*(1+.146*$.boost),Oe=m/Te;q*=1+(t.aero||0)*me(m/51)**2,S=R>.08||We.hand;let Ie=q*(1+(.085+.016*(t.diff||0)-.29*$.fade)*F+.035*R),Ee=Math.abs(oe)*m*m,Ge=Math.max(Ee-Ie,0),V=-Math.sign(oe)*Math.min(24,Ge*.91),_e=.31+.22*Oe*Oe+Math.abs(M)*.41+Math.min(7,Ge*.36),Ae=G*(1-R)*t.acc*tt(t.traction??1,1,me(m/24))*(1-.87*Oe**2.4)*(1+(t.turbo||0)*me((m-16)/19))+J-R*q*1.49*(t.brakes??1)-_e-(We.hand?4.6-2.3*F:0)-$.scrub-o(x).g*7.5;m=me(m+Ce*Ae,0,Math.max(Te,m-Ce*3.6)),E=tt(E,(m-pe)/Ce,1-Math.exp(-Ce*6));let De=oe*m*m,ye=e?0:me(De*.24,-5,5)*(1-.32*F),ue=Math.min(.48,Math.atan2(7.1+q*.14,m)),Ne=M*ue*(1+.22*F)-Math.atan2(ye-V*.39,m+3),Ye=H*(Ne-H)<0,gt=Ie*(1-.17*R-.09*G*me(E/q))*(Ye?1.49:1.32)/Math.max(1,m),bn=me((Ne-H)*(Ye?5.6:4.8),-gt,gt);k=tt(k,Math.atan(Ve*bn/Math.max(1,m)),1-Math.exp(-Ce*26)),ee=me(Math.atan(Math.tan(k)+Ve*oe),-.54,.54);let Gn=m*(Math.tan(ee)/Ve-oe);re=tt(re,Gn,1-Math.exp(-Ce*(24-7*F)*(t.response??1))),H=me(H+re*Ce,-.64,.64),p=m*Math.sin(H);let Pn=me((De+m*re)/q,-1,1);W=tt(W,F*$.side*(.45+.17*Math.abs(Pn)),1-Math.exp(-Ce*10)),ee=me(ee-W*.59,-.58,.58),ae*=Math.exp(-Ce*4.7),fe=me((fe+ae*Ce)*Math.exp(-Ce*2.7),-.75,.75),I=tt(I,Pn,1-Math.exp(-Ce*8)),y=H+W+fe+I*.043*me(m/12),z*=Math.exp(-Ce*3.6),g+=Ce*(p+z);let Sn=Ce*m*Math.cos(H)/me(1-g*oe,.88,1.12);x+=Sn,w+=Sn;function Wn(_t,le,ds,Ii){if(_t<1.45)return;let en=me(.16+le/13);(v<=0||en>_+.45)&&(v=.41,ne++,_=en,b+=Math.min(78,2.1+le*1.65+.025*le*le),$.hitX=ds,$.hitZ=Ii,_t>7&&$.reset())}let Ci=r.width-t.z[0]*Math.abs(Math.cos(y))-t.z[1]*Math.abs(Math.sin(y));if(Re=Math.max(0,Re-Ce),Math.abs(g)>Ci){let _t=Math.sign(g),le=Math.max(0,_t*(p+z));g=_t*Ci,(Re===0||le>5)&&Wn(le,le,_t*t.z[0],-Math.sign(y*_t)*t.z[1]),Re=.21,m=Math.max(0,m*Math.cos(H)-.59*le),z=-_t*le*.19,ae-=_t*Math.min(1.6,le*.12),p=H=re=ee=k=0}if(Re>0){let _t=me(1-(Ci-Math.abs(g))/.63);m=Math.max(0,m-Ce*_t*me((m-9)/10)*(3.7+Math.min(77,Ge*1.48)+Math.min(21,m*.3)))}for(let[_t,le]of l.entries()){if(le.out)continue;if(_h(le,Ce),e){if(le.s<x-41||le.s>x+740){let pn=Math.max(...l.filter(jn=>jn!==le&&jn.s<x+612).map(jn=>jn.s),x+295);he(le,pn+(s?Qe():14+c()*Math.max(17,46-ie()*8)))}le.lat+=Ce*(-5*le.lat-3.7*le.shift),le.shift=me(le.shift+Ce*le.lat,-7-le.lane*4+6,7-le.lane*4+6),le.v+=me(le.cruise-le.v,-4*Ce,2*Ce),le.x=le.shift+le.lane*4-6+.335*Math.sin(le.phase+le.s*.029)+.16*Math.sin(le.s*.051+le.phase);let en=l.find(pn=>pn!==le&&pn.lane===le.lane&&pn.s>le.s&&pn.s<le.s+11);en&&(le.v=Math.min(le.v,en.v))}else{let en=(ui,Ln)=>{let Jn=Tt(le.s+Ln,a)/le.step,P=Math.floor(Jn);return tt(ui[P],ui[(P+1)%ui.length],Jn-P)},pn=en(le.speeds,.07*le.v),jn=en(le.line,.32*le.v),qi=1/0;for(let ui=-1;ui<l.length;ui++){let Ln=l[ui];if(Ln===le||Ln?.out)continue;let Jn=Ln?Tt(Ln.s-le.s+a/2,a)-a/2:-ve(le),P=Ln?Ln.x:g,Y=Ln?Ln.v:m;if(Jn<-4||Jn>Math.max(16,(le.v-Y)*1.45+10)||Jn>=qi||Math.abs(jn-P)>2.54&&Math.abs(le.x-P)>2.44)continue;qi=Jn;let j=Math.abs(le.x-P)>.42?Math.sign(le.x-P):P>0?-1:1;Math.abs(P+j*2.86)>6.07&&(j=-j),jn=P+j*2.86,Jn>0&&Jn<7+Math.max(0,le.v-Y)*.39&&Math.abs(le.x-P)<2.04&&(pn=Math.min(pn,Y*.97))}le.lat+=me((me((jn-le.x)*2.27,-5.7,5.7)-le.lat)*6,-le.grip*1.4,le.grip*1.4)*Ce,le.x=me(le.x+le.lat*Ce,-6.18,6.18);let Yi=me((pn-le.v)*9,-le.grip*1.34,le.power*(1-.82*(le.v/le.vmax)**2.4)-.33-o(le.s).g*7.5);le.braking=Yi<-2.4,le.v=Math.max(0,le.v+Yi*Ce)}le.s+=e?le.v*Ce:Math.sqrt(Math.max(0,le.v*le.v-le.lat*le.lat))*Ce/me(1-le.x*xe(le.s),.91,1.09),!e&&le.s>=h*a&&!le.finish&&(le.finish=A);let ds=ve(le),Ii=g-le.x;if(Math.abs(ds)<6&&Math.abs(Ii)<6){let en=vh(t,nt[le.id],y,le.yaw+Math.atan2(le.lat,le.v+5),Ii,-ds,p+z-le.lat,m*Math.cos(H)-le.v);if(en){let{nx:pn,ny:jn,depth:qi,share:Yi,ax:ui,ay:Ln,bx:Jn,by:P}=en;if((!e||!le.hit||en.closing>4)&&Wn(en.closing,Math.hypot(ui,Ln),en.hitX,en.hitZ),e){if(!le.hit&&ds>0&&en.closing>1.45){let Y=Ii>0?-1:1;for(let j of[le.lane+Y,le.lane-Y])if(!(j<0||j>3||l.some(Q=>Q!==le&&Q.lane===j&&Math.abs(Q.s-le.s)<14))){le.shift+=4*(le.lane-j),le.lane=j;break}}le.hit=!0}g+=pn*qi*Yi,x+=jn*qi*Yi,le.x-=pn*qi*(1-Yi),le.s-=jn*qi*(1-Yi),e&&(le.shift-=pn*qi*(1-Yi)),z+=ui,le.lat+=Jn,m=Math.max(0,m+Ln),le.v=Math.max(0,le.v+P),ae+=en.spin,le.spin+=en.otherSpin}}e&&ds<-4.2&&!le.passed&&(le.passed=!0,!le.hit&&Math.abs(Ii)<3.21&&(U+=120,X=A+1.14))}if(se=0,e)b>=t.armor&&(C=!0);else{if(s?.knock&&f<h){let _t=l.filter(le=>!le.out&&le.s<f*a);_t.length+ +(x<f*a)<=1&&(x<f*a?C=d=!0:_t.length&&(_t[0].out=!0),f++)}L=1+l.filter(_t=>!_t.out&&(_t.s>x||_t.finish)).length,x>=T*a&&(K.push(A-B),B=A,T===h?C=!0:T++);for(let _t=0;_t<=7;_t++){let le=Xe(x+_t*12,t.grip);if(m*m>le*le*1.06+_t*12*15*(t.brakes??1)){se=Math.sign(xe(x+_t*12));break}}}}return{step:He,path:r,opponents:l,gap:ve,car:t,endless:e,zone:ie,laps:h,get eliminated(){return d},get state(){return{nitro:$.nitro,boost:$.boost,meters:$.meters,hitX:$.hitX,hitZ:$.hitZ,s:x,x:g,v:m,lat:p,steer:M,wheelAngle:ee,yaw:y,damage:b,clock:A,distance:w,lap:T,done:C,smack:_,braking:S,accel:E,turn:I,place:L,drift:F,bonus:U,close:X>A&&A>0,condition:me(1-b/t.armor),lapTimes:K,warn:se,count:ne,money:e?Math.floor(w*.93)+U:C?Math.round(er(t)*jf[i]*[1,.79,.64,.49,.36,.25][L-1]):0}}}}function Ay(i,e){let t=i.path,n=[0];for(let a=1;a<t.length;a++)n.push(n.at(-1)+Wt(t[a-1],t[a]));function s(a){if(a<=0)return Me(i.origin,0,a);if(a>=i.length)return Me({...t.at(-1),h:Si(t.at(-2),t.at(-1))},0,a-i.length);let c=0,l=n.length-1;for(;l-c>1;){let u=c+l>>1;n[u]<a?c=u:l=u}let h=(a-n[c])/(n[l]-n[c]);return{x:tt(t[c].x,t[l].x,h),z:tt(t[c].z,t[l].z,h)}}let r=[];for(let a=0;a<i.length+55;a+=2){let c=0,l=0;for(let h=-8;h<=8;h++){let u=s(a+h*2);c+=u.x/17,l+=u.z/17}r.push({x:c,z:l})}r.forEach((a,c)=>a.h=Si(r[Math.max(0,c-1)],r[Math.min(c+1,r.length-1)]));let o=110;for(let a=r.length-1;a>=0;a--){let c=r[a],l=r[Math.max(0,a-2)],h=r[Math.min(r.length-1,a+2)],u=dn(h.h-l.h)/Wt(l,h);c.limit=o=Math.min(Math.sqrt(e/(Math.abs(u)+3e-5)),Math.sqrt(o*o+4*e*1.16)),c.curve=u}return(a,c)=>{let l=me(a/2,0,r.length-1.01),h=Math.floor(l),u=r[h],f=r[h+1];return l-=h,{...Me({x:tt(u.x,f.x,l),z:tt(u.z,f.z,l),h:u.h+dn(f.h-u.h)*l},c),limit:u.limit,curve:u.curve}}}function zn(i,e,t){let n=[],s=0;for(let r=0;r<i.length;r++)for(let{e:o,forward:a}of Us(bi[i[r]],bi[i[(r+1)%i.length]]).steps)n.push({e:o,forward:a,start:s}),s+=o.len;return Array.from({length:e},(r,o)=>{let a=9.8+t*.34;function c(h,u,f=0,d=[]){let g=n.find(w=>w.start+w.e.len>h.s),x=g.start+g.e.len-h.s-20.2,m=a;x>-.12&&Fo(g.e,f)!==2&&(m=Math.min(a,Math.sqrt(Math.max(0,9*x))));for(let w of d){if(w===h||Math.abs(w.x-h.x)>24||Math.abs(w.z-h.z)>24||Math.abs(dn(w.h-h.h))>.25)continue;let T=w.x-h.x,C=w.z-h.z,v=T*Math.sin(h.h)-C*Math.cos(h.h);v>0&&v<22&&Math.abs(T*Math.cos(h.h)+C*Math.sin(h.h))<2&&(m=Math.min(m,Math.max(0,(v-5)*.97)))}h.braking=m<h.v-.25||m<.9,h.v+=me(m-h.v,-u*9,u*3.6),h.s=Tt(h.s+h.v*u,s);function p(w){let T=Tt(w,s),C=n.find(v=>v.start+v.e.len>T);return Xt(C.e,C.forward?T-C.start:C.e.len-T+C.start)}let M=p(h.s-7),y=p(h.s+7),b=p(h.s),A=Si(M,y);Object.assign(h,Me({x:(M.x+2*b.x+y.x)*.25,z:(M.z+2*b.z+y.z)*.25,h:A},3.35))}let l={s:(o+.24)*s/e,v:a,update:c,color:(o+t)%8,id:ko[(o+t)%ko.length]};return c(l,0),l})}function Mh(i,e,t,n=null){let s=n?.street??Cn[i],r=!!s,o=nt.find(z=>z.name===e.name)||e,a=n?.91:.8,c={speed:tt(o.speed,e.speed,a),grip:tt(o.grip,e.grip,a),acc:tt(o.acc,e.acc,a)},l=n?.difficulty||0,h=r?Ay(s,c.grip*(n?1.04+.21*l:.85)):null,u={5:-.014,6:-.014,12:-.016,15:.06,17:.036,20:-.027,22:-.018,29:-.03,31:-.026,35:-.067},f=(n?.headStart?.885:.918)+.062*l+(u[n?.id]||0),d=n?Math.min(1,(s.gates.length-1)*265/s.length):0;function g(z,ne,H){let re=Math.min(c.speed/3.6*H,ne.limit*H),ee=z*3.6/c.speed,k=n?c.acc*H*(1-.9*ee**2.4)-.34-.27*ee*ee:c.acc*H*(1-.85*ee**2.4);return{limit:re,push:me((re-z)*8,-c.grip*1.4,k)}}let x=[];if(n?.format==="rush"){let z=0,ne=0,H=3;for(let re of s.splits.slice(1)){for(;H<re-11.3&&z<1800;)ne+=g(ne,h(H,0),.92+.062*l+(n.id===16?.032:0)).push/30,H+=ne/30,z+=1/30;x.push(z*(1.012-.022*l+.035*d)+3+(n.id===18?.67:.19)*x.length)}}let m=uh(e),p=r?Array.from({length:n?.rivals??3},(z,ne)=>{let H=ne%2?-2.46:2.46,re=n?.headStart?n.headStart+3:ne===2?3:10,ee=n?.finale?n.driver:m[ne];return{id:ee,color:n?.finale?nt[ee].color:[3,1,5][ne],lane:H,v:0,s:re,finish:0,pace:n?f-ne*(.045-.018*l):[.904,.831,.752][ne],...h(re,H)}}):[...zn(["00","40","44","04"],6,0),...zn(["13","33","31","11"],4,1),...zn(["02","42","44","24","22"],3,2),...zn(["old","forest","peak","hill","town"],12,3),...zn(["town","works","port","hwy","24","40"],12,4),...zn(["sea","sub","old","town","40","24","hwy"],12,5),...zn(["sea","pier","isle","hwy"],6,6),...zn(["villa","wgate","mill","falls","summit","ridge","hill","vale","court","west","sub","school"],9,7),...zn(["plaza","east","depot","freight","pierRd","works","market","arena"],7,8),...zn(["port","pierRd","plant","slip","south","hwy","wharf"],10,9),...zn(["old","estate","sub","west","gardens","baths","arch","chapel"],8,10),...zn(["sea","cove","parks","school","villa","cliff"],9,11),...zn(["town","museum","library","square","opera","bank"],6,12),...zn(["works","pierRd","freight","depot"],7,13),...zn(["hill","ridge","look","supply","plaza","town"],7,14)],M=r?h(3,-2.46):t||{x:2.6,z:181,h:0},y={...M,s:0,v:0,yaw:0,body:M.h,clock:r?-3:0,lap:1,place:4,done:!1,braking:!1,turn:0,wheelAngle:0,accel:0,smack:0,drift:0,count:0,distance:0,money:0,gate:1,reverse:!1,reset:0},b=0,A=0,w=0,T=0,C=0,v=0,_=null,S=xh(e),E=0,I=0,L=0,U=0,F=0;y.nitro=S.nitro,y.boost=0,y.pitch=0,y.place=p.length+1;function X(){return r?s.gates[y.gate]:_}function B(){let z=Bt(y),ne=X(),H=z.h,re=ne?Si(y,Oo(y,ne).find(ee=>Wt(ee,y)>10)||ne):y.h;Math.cos(H-re)<0&&(H+=je),Object.assign(y,{x:z.x,z:z.z,h:H,body:H,v:0,reverse:!1,drift:0,turn:0,smack:0,wheelAngle:0}),S.reset(),L=U=F=0,b=A=w=T=v=E=I=y.pitch=0,y.reset++}function K(z,ne,H,re){let ee=me(.16+ne/13);z<1.45||C>0&&ee<y.smack+.45||(C=.41,y.smack=ee,y.count++,y.hitX=H,y.hitZ=re,z>7&&S.reset())}function se(z,ne){if(y.done||(y.clock+=z,y.clock<0))return;y.smack*=Math.exp(-z*5),C-=z;let{gas:H,brake:re,turn:ee,hand:k}=ne,W=b,$=Math.abs(b),ae=ee*w<=0||Math.abs(ee)<Math.abs(w);w=tt(w,ee,1-Math.exp(-z*(ae?22:16-4*me($/53))*(e.response??1)));let fe=S.step(z,ne,b,w),Re=e.speed/3.6*(1+.146*S.boost);y.boost=S.boost,y.nitro=S.nitro,y.drift=S.drift,y.meters=S.meters,re>.2&&$<.35&&!H?v+=z:(!re||H)&&(v=0),y.braking=re>.09||k;let Ve=(.38+.32*($/Re)**2+(k?4.8-2.35*y.drift:0)+S.scrub+(H||re?0:.69))*z;b=Math.sign(b)*Math.max(0,$-Ve);let N=e.acc*tt(e.traction??1,1,me($/24))*(1-.89*($/Re)**2.4)*(1+(e.turbo||0)*me(($-16)/19));H&&(b=Math.min(Math.max(Re,$-3.6*z),b+z*(H*(b<0?14:N)+fe))),re&&(b=b>0?Math.max(0,b-z*re*e.grip*1.46*(e.brakes??1)):v>.28?Math.max(-8,b-z*re*5.4):0),Math.abs(b)>.8&&(b-=rs(y)*z*6),y.accel=tt(y.accel,(b-W)/z,1-Math.exp(-8*z));let Qe=2*e.z[2],ie=Bt(y),he=Math.abs(w),Xe=e.grip*(ie.edge.region==="trail"?.84:1)*(1+(e.aero||0)*me($/51)**2)*(1.21+.045*Math.min(29,$)+(.47+.055*(e.diff||0)-.81*S.fade)*y.drift+.09*re),ve=1/Math.hypot(Qe/Math.tan(.61),$*$/Xe),He=w*(.8+.2*he),Ce=He*ve*b;if($>11&&(b-=Math.sign(b)*z*he**3*Math.min(9,($-11)*.25)*(1-.08*y.drift)),!ee&&!k&&$>2&&Math.min(ie.s,ie.edge.len-ie.s)>13){let de=dn(ie.h-y.h);Math.abs(de)>je*.5&&(de=dn(de+je)),Ce+=de*3.45*Math.exp(-((de/.135)**2))}y.wheelAngle=me(Math.atan(Qe*He*ve)-T*.63,-.61,.61),A=tt(A,Ce,1-Math.exp(-z*(17-5*y.drift)*(e.response??1))),y.h=dn(y.h+A*z);let We=me(A*b/Xe,-1,1);T=tt(T,y.drift*S.side*(.47+.14*he)+We*.062,1-Math.exp(-z*10)),L*=Math.exp(-z*3.1),U*=Math.exp(-z*4.7),F=me((F+U*z)*Math.exp(-z*2.7),-.85,.85),E+=z*(147*(We-y.turn)-17*E),y.turn+=z*E,I+=z*(168*(me(y.accel*.004,-.053,.043)-y.pitch)-19*I),y.pitch+=z*I;let D=y.x,R=y.z,G=Me(y,L*z,b*z);function te(de){if(Bt(de).d<Bn-Math.hypot(e.z[0],e.z[2]))return de;let J={...de,h:y.h+T+F},Se=null,pe;for(let V of[-1,1])for(let _e of[-1,1]){let Ae=Me(J,V*(e.z[0]-.12),_e*e.z[2]),De=Bt(Ae,!0);De.d>(Se?.d??.12)&&(Se=De,pe=Ae)}if(!Se)return de;let Te=(pe.x-Se.x)/Se.d,Oe=(pe.z-Se.z)/Se.d,Ie=Te*Math.sin(y.h)-Oe*Math.cos(y.h),Ee=Te*Math.cos(y.h)+Oe*Math.sin(y.h),Ge=Ie*b+Ee*L;if(Ge>0){K(Ge,Ge,Ee*e.z[0],-Math.sign(Ie)*e.z[1]);let V=Math.min(Math.abs(b),.21*Ge+z*3);if(b-=Math.sign(b)*V*(1-Ie*Ie)+1.09*Ge*Ie,L-=1.09*Ge*Ee,U-=Ee*Math.sign(Ie)*Math.min(2.3,Ge*.14),Math.abs(Ie)<.89){let _e=Se.h+(Math.cos(Se.h-y.h)<0?je:0);y.h=dn(y.h+dn(_e-y.h)*Math.min(1,z*14))}}return{x:de.x-Te*(Se.d-.1),z:de.z-Oe*(Se.d-.1)}}G=te(G);let oe=0;for(let[de,J]of p.entries()){if(!r)J.update(J,z,y.clock,p);else if(J.finish)J.s<s.length+6?(J.s+=z*J.v,Object.assign(J,h(J.s,J.lane))):J.v=0;else{if(n){let Pn=de%2?-2.46:2.46,Sn=Pn;if(Wt(J,y)<15&&Math.abs(dn(y.h-J.h))<.83){let Wn=(y.x-J.x)*Math.cos(J.h)+(y.z-J.z)*Math.sin(J.h),Ci=J.lane+Wn;if(Math.abs(Pn-Ci)<2.55){let _t=Math.abs(Wn)>.33?-Math.sign(Wn):Math.sign(Pn);Sn=me(Ci+2.73*_t,-4.35,4.35),Math.abs(Sn-Ci)<2.15&&(Sn=Ci-2.73*_t)}}p.some(Wn=>Wn!==J&&Math.abs(Wn.s-J.s)<9&&Math.abs(Wn.lane-Sn)<2.26)||(J.lane+=me(Sn-J.lane,-3.6*z,3.6*z))}let wt=h(J.s,J.lane),gt=n?J.pace:J.pace*(1+Math.min(i,3)*.009),{limit:bn,push:Gn}=g(J.v,wt,gt);for(let Pn of p)Pn!==J&&Pn.s>J.s&&Pn.s-J.s<6&&Math.abs(Pn.lane-J.lane)<2.2&&(bn=Math.min(bn,Pn.v*.92));J.braking=J.v>bn+1,J.v+=z*Math.min(Gn,Math.max(-c.grip*1.4,(bn-J.v)*8)),J.s+=z*J.v/me(1-J.lane*wt.curve,.8,1.23),Object.assign(J,h(J.s,J.lane)),J.s>=s.length-11.3&&(J.finish=y.clock)}if(r&&J.s>y.s&&oe++,J.bump&&(_h(J,z),J.kx*=Math.exp(-z*3),J.kz*=Math.exp(-z*3),J.ox=(J.ox+J.kx*z)*Math.exp(-z*1.22),J.oz=(J.oz+J.kz*z)*Math.exp(-z*1.22),J.x+=J.ox,J.z+=J.oz),Wt(G,J)>6)continue;let Se=Math.cos(y.h),pe=Math.sin(y.h),Te=Math.cos(J.h),Oe=Math.sin(J.h),Ie=vh(e,nt[J.id],y.h+T+F,J.h+(J.yaw||0),G.x-J.x,J.z-G.z,b*pe+L*Se-J.v*Oe-(J.kx||0),b*Se-L*pe-J.v*Te+(J.kz||0));if(!Ie)continue;let{nx:Ee,ny:Ge,depth:V,share:_e,ax:Ae,ay:De,bx:ye,by:ue}=Ie;K(Ie.closing,Math.hypot(Ae,De),Ie.hitX,Ie.hitZ),b+=Ae*pe+De*Se,L+=Ae*Se-De*pe,U+=Ie.spin,G=te({x:G.x+Ee*V*_e,z:G.z-Ge*V*_e}),J.bump||Object.assign(J,{bump:!0,spin:0,kx:0,kz:0,ox:0,oz:0}),J.spin+=Ie.otherSpin;let Ne=Math.max(-J.v,ye*Oe+ue*Te);J.v+=Ne,J.kx+=ye-Ne*Oe,J.kz-=ue-Ne*Te;let Ye=V*(1-_e);J.x-=Ee*Ye,J.ox-=Ee*Ye,J.z+=Ge*Ye,J.oz+=Ge*Ye}if(y.x=G.x,y.z=G.z,y.v=Math.abs(b),y.reverse=b<0,y.body=y.h+T+F,y.distance+=Math.min(y.v*z,Math.hypot(y.x-D,y.z-R)),!r){y.s=y.distance;return}let q=X(),Pe=y.gate;if(Wt(y,q)<11.3)y.gate++,y.s=s.splits[Pe],y.gate===s.gates.length&&(y.done=!0,y.place=1+p.filter(de=>de.finish).length,n||(y.money=Math.round(s.reward*er(e)*[1,.74,.5,.32][y.place-1])));else{let de=Bt(y),J=de.edge,Se=Math.min(de.s+Us(J.a,q).length,J.len-de.s+Us(J.b,q).length);y.s=Math.max(s.splits[Pe-1],s.splits[Pe]-Se)}y.done||(y.place=1+oe)}return{state:y,opponents:p,car:e,event:s,eventId:i,step:se,reset:B,target:X,splits:x,setGoal:z=>_=z,zone:()=>3}}var Br=[["Breakwater","Mara",10,4500,"#45e4ce"],["Iron District","Knox",18,11e3,"#ff955a"],["High Country","Yuna",16,25e3,"#bbdf70"],["After Hours","Silas",25,58e3,"#c695ff"],["Redline","Vega",29,136e3,"#ff687a"],["Last Light","Rei",33,32e4,"#4fe2ff"]],bh={sprint:"Street sprint",rush:"Checkpoint rush",chase:"Pursuit",circuit:"Circuit",knockout:"Eliminator",traffic:"Close passes",distance:"Survival",duel:"Boss duel"},cn=(i,e,t,n)=>({name:i,format:e,street:mf({name:i,stops:t.split(" ")}),loan:n}),Hi=(i,e,t,n=!1,s,r="circuit")=>({name:i,format:r,zone:e,laps:t,reverse:n,loan:s}),Yo=(i,e,t,n,s,r)=>({name:i,zone:e,meters:t,passes:n,impacts:s,loan:r,format:n?"traffic":"distance"}),Os=[[Hi("Harbor Lights",0,1),cn("Shore Leave","sprint","cliff sea pier isle hwy south 24"),Yo("Thread the Needle",0,2150,4,2),cn("Rush Delivery","rush","villa green school parks arc south hwy wharf port",1),cn("Catch the Tide","chase","oaks sub west parks cove hwy isle pier"),cn("Mara\u2019s Mile","duel","pier sea school parks arc 04 44 tower market works")],[cn("Container Run","sprint","silos port pierRd shed yards runway factory supply east"),Hi("Dust Settles",1,3,!1,18,"knockout"),cn("Shift Change","rush","town plaza supply east depot freight pierRd works runway market 42"),Yo("Heat Shield",1,3200,0,1),Hi("Against the Flow",0,2,!0),Hi("Knox Unleashed",1,2,!0,void 0,"duel")],[cn("Gravel Line","sprint","chapel lodge orchard vale forest mill falls summit"),Yo("Pine Gap",2,3150,7,2,11),Hi("Thin Air",2,2),cn("Switchback","chase","town hill peak forest old chapel court library"),cn("Cold Front","rush","quarry look ridge hill vale orchard terrace steps museum opera 20"),cn("Summit Rival","duel","wgate mill falls summit ridge look supply east depot")],[cn("Night Market","rush","04 01 31 33 13 10 40 bank opera museum town"),Hi("Last Train",3,3,!0,15,"knockout"),cn("Blackout","sprint","44 41 11 14 04 arc parks lane garage sub estate old"),Yo("Rain Check",3,3650,9,1),cn("Head Start","chase","port wharf hwy south 24 20 opera bank town plaza arena 40 42"),Hi("Silas at Midnight",3,2,!1,void 0,"duel")],[cn("Cross Country","chase","villa oaks toll wgate mill forest peak hill look supply factory works port"),Hi("Ridge Runner",2,3,!0,void 0,"knockout"),Yo("Salt Flats",0,5200,0,2,27),cn("Green Wave","rush","cliff sea cove hwy wharf plant tower market arena plaza town museum library court old forest peak"),Hi("Long Burn",1,4),cn("Vega\u2019s Circuit","duel","sea pier isle hwy port works supply plaza town library old sub school sea")],[Yo("Razor\u2019s Edge",1,5650,14,2),cn("Over the Top","sprint","cliff villa oaks toll wgate mill falls summit ridge hill look supply east depot freight silos port wharf hwy 24 22"),Hi("No Second Chances",3,3,!1,31,"knockout"),cn("Citywide","rush","port pierRd works factory supply look hill peak forest old estate sub school sea pier isle hwy south arc 04 02 42"),Hi("Final Ascent",2,4,!0),cn("The Crown","duel","22 20 opera square library court old forest peak summit ridge look supply east depot freight silos port wharf hwy isle pier sea sub west 02 00 40 44 24 22")]],as=Os.flat();as.forEach((i,e)=>{let t=Math.floor(e/6),n=e%6,[s,r,o,a,c]=Br[t],l=n===5,h=i.format==="knockout",u=i.meters||i.format==="rush"?0:l||i.format==="chase"?1:i.street||h?3:5,f=i.meters||i.street?.length||Fs(i.zone,!1).len*i.laps;Object.assign(i,{id:e,chapter:t,slot:n,title:s,boss:r,driver:o,tint:c,finale:l,rivals:u,length:f,knock:h,reward:Math.round(a*[1,1.2,1.1,1.35,1.5,2.5][n]/50)*50,difficulty:t/5+(l?.085:0),headStart:i.format==="chase"?42+t*8:0})});var $o=(i,e)=>Os[e].slice(0,5).filter(t=>i[t.id]?.win).length,Sh=(i,e)=>e===0||!!i[e*6-1]?.win,Zo=(i,e)=>Sh(i,e.chapter)&&(!e.finale||$o(i,e.chapter)>=3),zr=i=>as.find(e=>Zo(i,e)&&!i[e.id]?.win&&(e.finale||$o(i,e.chapter)<3))||as.find(e=>!i[e.id]?.win)||as.at(-1);function wh(i,e){let t=i.loan??e.id;return qo(t,i.loan==null?e.levels[t]:void 0)}var Qf=(i,e)=>Os[e].every(t=>i[t.id]?.win),ed=i=>Math.round(nt[i].price*.5);function td(i,e){return e[i.id]?.win?Math.round(i.reward*.5):i.reward}function Xm(i,e,t,n,s){var f;let r=e[f=i.id]??(e[f]={}),o=n&&!r.win,a=n&&!t.count&&!t.reset&&!r.clean,c=n?td(i,e):0,l=a?Math.round(i.reward*.25):0;n&&(r.win=!0,r.clean||(r.clean=a),r.best=Math.min(r.best||1/0,t.clock));let h="",u=0;return o&&Qf(e,i.chapter)&&(s[i.driver]?u=ed(i.driver):(s[i.driver]=[0,0,0,0],h=nt[i.driver].name)),{first:o,ace:a,prize:c,bonus:l,gift:h,credit:u,total:c+l+u}}function Jf(i,e){let t=e.speed/3.6,n=0,s=0,r=0;for(;r<i.meters;)n=Math.min(t,n+.05*(e.acc*(1-.87*(n/t)**2.4)-.31-.22*(n/t)**2)),s+=.05,r+=n*.05;return Math.ceil(Math.max(s*(1.19-.087*i.difficulty),i.meters/(53+6*i.difficulty)+5)+i.passes*.38)}function qm(i,e){let t=i.street?Mh(-1,e,null,i):yh(i.zone,!!i.meters,e,i.zone,i),n=i.meters?Jf(i,e):0,s=t.step,r=i.format==="rush",o=!1,a="",c="",l=0,h=1,u=i.rivals;function f(d,g){c=d,l=g+1.55}return t.step=(d,g)=>{if(o)return;s(d,g);let x=t.state;x.clock<0||(r?(x.clock>t.splits[h-1]&&(a="Out of time"),x.gate!==h&&!x.done&&(f("Gate  +"+(t.splits[h]-t.splits[h-1]).toFixed(1)+" s",x.clock),h=x.gate)):i.meters?x.count>i.impacts||x.done?a="Impact limit exceeded":x.clock>n?a="Out of time":x.distance>=i.meters&&(o=!0,x.bonus/120<i.passes&&(a="Too few close passes")):t.eliminated?a="Eliminated":x.done&&x.place!==1&&(a=i.finale?i.boss+" won":"Finished P"+x.place),i.knock&&x.lap>1&&u!==i.rivals-x.lap+1&&(u=i.rivals-x.lap+1,f("Lap "+x.lap+"  \xB7  "+(u===1?"Final duel":"Knockout"),x.clock)),o=o||x.done||!!a)},t.result=()=>({done:o,reason:a,won:o&&!a}),t.status=d=>({left:(r?t.splits[h-1]:n)-Math.max(0,d.clock),notice:d.clock<l?c:"",field:i.knock?1+t.opponents.filter(g=>!g.out).length:i.rivals+1}),t}function tl(i,e){switch(i.format){case"traffic":return"Make "+i.passes+" close passes and finish in "+Jf(i,e)+"s. Max "+i.impacts+" impact"+(i.impacts===1?"":"s")+".";case"distance":return"Reach the finish in "+Jf(i,e)+"s. Max "+i.impacts+" impact"+(i.impacts===1?"":"s")+".";case"knockout":return"Last place drops out every lap. Be the last driver standing.";case"rush":return"Race the clock. Every blue gate adds time. Bank seconds for the tight turns.";case"chase":return"Catch a rival with a "+i.headStart+" m lead and finish first.";case"duel":return"Beat "+i.boss+" in the "+nt[i.driver].name+" to "+(i.id===35?"take the crown.":"unlock "+Br[i.chapter+1][0]+".");default:return"Finish first against "+i.rivals+" rivals. "+(i.street?"Hit every blue gate in order.":"Brake early and cut inside on the bends.")}}var Ym=i=>String(i).padStart(2,"0");function Ey(i){let e=i.street?.path||Fs(i.zone,!!i.meters,i.reverse).table,t=e.map(h=>h.x),n=e.map(h=>h.z),s=(Math.max(...t)+Math.min(...t))/2,r=(Math.max(...n)+Math.min(...n))/2,o=Math.min(380/(Math.max(...t)-Math.min(...t)),118/(Math.max(...n)-Math.min(...n))),a=h=>i.meters?[216-(h.z-r)*.207,74+(h.x-s)*.77]:[216+(h.x-s)*o,74+(h.z-r)*o],c=e.filter((h,u)=>u%3===0).concat(e.at(-1)).map(h=>a(h).map(Math.round).join(",")).join(" "),l=(h,u,f)=>{let[d,g]=a(h);return`<circle cx="${d}" cy="${g}" r="${u}" fill="${f}" stroke="#0c1421" stroke-width="2"/>`};return`<svg viewBox="0 0 432 148" aria-label="Course outline"><polyline points="${c}" stroke="currentColor" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${(i.street?.gates||[]).map(h=>l(h,3.6,"white")).join("")}${l(e.at(-1),6,"white")}${l(e[0],7,"#d2ff29")}</svg>`}function $m(i,e,{btn:t,nf:n,km:s,time:r}){let o=i.career,a=e.chapter,c=o[e.id],l=wh(e,i),h=zr(o),u=Sh(o,a),f=Zo(o,e),d=$o(o,a),g=as.filter(y=>o[y.id]?.win).length,x=u?o[a*6+5]?.win?"Chapter complete":d>=3?"Boss duel open":"Win "+(3-d)+" more event"+(d===2?"":"s")+" to face "+e.boss:"Beat "+Br[a-1][1]+" in chapter "+a,m=Qf(o,a)?"Sweep reward earned":"Win all 6 for "+(i.levels[e.driver]?n(ed(e.driver))+" CR":nt[e.driver].name),p=e.street?Bo(e.street.origin).name+" / "+(e.street.gates.length-1)+" gates":e.meters?tn[e.zone].name+" / Highway":tn[e.zone].circuit+(e.reverse?" \xB7 Reverse":"")+" / "+e.laps+" lap"+(e.laps>1?"s":""),M=y=>o[y.id]?.clean?"Clean win":o[y.id]?.win?"Won":Zo(o,y)?n(y.reward)+" CR":"Locked";return`<div class="season" style="--tint:${e.tint}">
 <div class="chapters">${Br.map(([y,b],A)=>t("chapter"+A,`<div class="small">${Ym(A+1)} &nbsp; ${o[A*6+5]?.win?"\u2713":Sh(o,A)?Os[A].filter(w=>o[w.id]?.win).length+" / 6":"Locked"}</div><div class="heading">${y}</div>`,A===a?"active":"")).join("")}</div>
 <div class="split mission"><span>${x}</span><span class="small">${m} &nbsp; \xB7 &nbsp; ${g} / ${as.length} wins</span></div>
 <div class="schedule"><div class="rounds">
 ${Os[a].map(y=>t("entry"+y.id,`<span class="roundno">${o[y.id]?.win?"\u2713":Ym(y.slot+1)}</span><div class="info"><div class="small">${bh[y.format]}</div><div class="heading">${y.name}</div></div><span class="small">${M(y)}</span>`,"card "+(e===y?"selected ":"")+(y.finale?"boss ":"")+(y===h?"suggested":""))).join("")}
 </div><section class="brief">
 <div class="course">${Ey(e)}</div>
 <div class="split"><span class="small">${p}</span><b>${s(e.length)}</b></div>
 <div class="heading">${e.name}</div>
 <p>${tl(e,l)}</p>
 <div class="split detail"><span>${e.loan!=null?"Loan car":"Equipped"} \xB7 ${l.name}</span><strong>${n(td(e,o))} CR</strong></div>
 <div class="sub">${c?.best?"Best "+r(c.best)+" \xB7 ":""}${c?.clean?"Clean bonus earned":"First win without hits or resets +"+n(Math.round(e.reward*.25))+" CR"}</div>
 ${t("careerStart",f?(c?.win?"Race again":"Start event")+" <span>\u2192</span>":x,"action",f?"":"disabled")}
 </section></div></div>`}function Ry(i){let e=new Mt,t=new Vt(new Float32Array(512*36),3);e.setAttribute("position",t.setUsage(ku));let n=new Pt(e,new Yt({color:394505,transparent:!0,opacity:.54,depthWrite:!1,side:Dt,polygonOffset:!0,polygonOffsetFactor:-1}));n.frustumCulled=!1,n.renderOrder=1,i.add(n);let s=null,r=0;return(o,a,c,l,h)=>{if(h&&(s=null,r=0,e.setDrawRange(0,0)),!l){s=null;return}let u=d=>Ht(d,.018,c).applyQuaternion(o.quaternion).add(o.position),f=[u(-a-.103),u(-a+.103),u(a-.103),u(a+.103)];if(s){let d=s[0].distanceTo(f[0]);if(d<.28)return;if(d<10){let g=r++%512*12;for(let x of[0,2])for(let m of[s[x],s[x+1],f[x],f[x],s[x+1],f[x+1]])t.setXYZ(g++,m.x,m.y,m.z);t.needsUpdate=!0,e.setDrawRange(0,Math.min(r,512)*12)}}s=f}}function Zm(i,e,t,n){let s=Ry(i),[r,o,a]=t.z,c=0,l=0,h=0,u=0,f=[];if(!t.engine.includes("electric")){let T=[15,27,29,33,35].includes(n),C=new Yt({color:new be(3.8,.86,.13),transparent:!0,depthWrite:!1,blending:Ps}),v=new xi(.06,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,.5);for(let _ of n>=6&&n<=9?[-1]:[-1,1]){let S=new Pt(v,C);S.position.set(_*r*(T?.088:.745),T?.25:n<6?.223:.201,o+(T?.08:-.035)),S.visible=!1,e.body.add(S),f.push(S)}}let d=124,g=new Mt,x=new Vt(new Float32Array(d*3),3),m=new Vt(new Float32Array(d*3),3);g.setAttribute("position",x),g.setAttribute("particle",m);let p=new Lt({transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 particle;varying vec3 data;void main(){
 vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;
 data=particle;gl_PointSize=clamp(particle.x/(-mv.z),1.,214.);
 }`,fragmentShader:`varying vec3 data;
 void main(){
 vec2 uv=gl_PointCoord*2.-1.;
 float shape=1.-smoothstep(.0,1.,dot(uv,uv));
 vec3 col=data.z>1.5?vec3(.39,.53,.68):data.z>.5?vec3(4.,1.65,.21):data.z<-.5?vec3(.054,.068,.082):vec3(.65,.68,.7);
 gl_FragColor=vec4(col,data.y*shape);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),M=new br(g,p);M.frustumCulled=!1,M.renderOrder=3,i.add(M);let y=Array.from({length:d},()=>({age:1,life:0})),b=0,A=0,w=0;return(T,C,v,_,S,E,I)=>{let L=_&&T.s<w-20;s(v,r-.12,a,T.drift>.27&&T.v>7,L);let U=T.braking&&T.v>6?me(-T.accel/13):0;c=me(c+C*(U*me(T.v/30)*.68-.16)),e.rotor?.emissive.setRGB(3.1*c**2,.23*c**3,.012*c),(I>h&&T.v>14||T.boost<.5&&u>=.5)&&(l=.13),h=I,u=T.boost,l-=C;for(let B of f)B.visible=l>0,B.visible&&(B.scale.z=(.32+Math.random()*.32)*Math.sqrt(l/.13));if(E>.17&&T.v>8&&Math.random()<E*me(T.v/24))for(let B of[-1,1])F(2,B*(r-.1),.09,a);if(_&&T.s<w-20)for(let B of y)B.p&&(B.p.z+=S);w=T.s;function F(B,K,se,z){let ne=y[b++%d],H=Math.random,re=B===1?12:2.7;ne.p=Ht(K,se,z).applyQuaternion(v.quaternion).add(v.position),ne.vel=Ht((H()-.5)*re,H()*(B===1?4:1.22)+.43,(H()-.5)*re),B===2&&ne.vel.add(Ht(Math.sign(K)*2,.5,3).applyQuaternion(v.quaternion)),ne.age=0,ne.kind=B,ne.life=(B===1?.17:.29)+H()*.34}if(A!==T.count&&T.smack>.1)for(let B=0;B<46*T.smack;B++)F(1,T.hitX,.33+Math.random()*.3,T.hitZ+(Math.random()-.5)*.36);if(A=T.count,T.drift>.22&&T.v>7)for(let B of[-1,1])F(0,B*(r-.12),.11,a);_&&T.condition<.32&&T.clock>0&&F(-1,Math.random()*.53,.9,-1.71);let X=!1;for(let B=0;B<d;B++){let K=y[B];if(K.age>=K.life){m.setXYZ(B,0,0,0);continue}X=!0,K.age+=C;let se=me(K.age/K.life);K.kind===1&&(K.vel.y-=C*12.6),K.p.addScaledVector(K.vel,C),x.setXYZ(B,K.p.x,K.p.y,K.p.z),m.setXYZ(B,K.kind===1?54:152+677*se,(1-se)*(K.kind===1?.97:K.kind===2?.16:.43),K.kind)}M.visible=X,x.needsUpdate=m.needsUpdate=!0}}function Km(i){let e=new bs,t=new Rs(-1,1,1,-1,0,1),n=i.extensions.has("EXT_color_buffer_float")&&i.extensions.has("OES_texture_float_linear"),s=new xn(1,1,{type:n?$n:_n,samples:2}),r=[0,1].map(()=>new xn(1,1,{depthBuffer:!1})),o="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",a=new Lt({vertexShader:o,uniforms:{source:{value:null},direction:{value:new Be},k:{value:1}},fragmentShader:`varying vec2 v;uniform sampler2D source;uniform vec2 direction;uniform float k;
 vec3 readColor(vec2 p){return max(vec3(0.),texture2D(source,p).rgb-vec3(k));}
 void main(){
 vec3 c=readColor(v)*.227;
 for(int i=1;i<=4;i++){
 float r=float(i);
 c+=(readColor(v+direction*r)+readColor(v-direction*r))*.227*exp(-r*r*.152);
 }
 gl_FragColor=vec4(c,1.);
 }`}),c=new Lt({vertexShader:o,uniforms:{source:{value:s.texture},bloom:{value:r[1].texture},strength:{value:.21},rush:{value:0},rain:{value:0},clock:{value:0}},fragmentShader:`varying vec2 v;uniform sampler2D source,bloom;uniform float strength,rush,rain,clock;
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
 }`}),l=new Pt(new fn(2,2),a);return l.frustumCulled=!1,e.add(l),(h,u,f,d,g,x=0,m=0)=>{if(c.uniforms.rain.value=x,c.uniforms.clock.value=m,!g){i.render(h,u);return}let p=i.domElement.width,M=i.domElement.height;s.samples=g===2?4:2,s.setSize(p,M),i.setRenderTarget(s),i.render(h,u),l.material=a;for(let y=0;y<2;y++)r[y].setSize(Math.ceil(p/4),Math.ceil(M/4)),a.uniforms.source.value=y?r[0].texture:s.texture,a.uniforms.direction.value.set(y?0:5.75/p,y?5.75/M:0),a.uniforms.k.value=y?0:.89-f*.4,i.setRenderTarget(r[y]),i.render(e,t);l.material=c,c.uniforms.strength.value=.143+f*.207,c.uniforms.rush.value=Math.max(0,Math.min(1,(d-15)/45)),i.setRenderTarget(null),i.render(e,t)}}var Jt,Vr,id=[],Hr,il,sd,rd,od,ad,nd=-1;function sl(i){if(!(!i&&!Jt))try{if(!Jt){Jt=new(window.AudioContext||window.webkitAudioContext),Vr=Jt.createGain(),Vr.connect(Jt.destination),Vr.gain.value=.48,Hr=Jt.createGain(),il=Jt.createBiquadFilter(),il.frequency.value=480,Hr.gain.value=0,Hr.connect(il),il.connect(Vr);for(let t of[1,.502,1.503,2.01]){let n=Jt.createOscillator();n.type=t===1?"sawtooth":"triangle",n.connect(Hr),n.start(),id.push([n,t])}ad=Jt.createBuffer(1,Jt.sampleRate*2,Jt.sampleRate);let e=ad.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;sd=Th(540,.47),rd=Th(1820,2.5),od=Th(1140,.72)}Vr.gain.setTargetAtTime(i?.47:0,Jt.currentTime,.025),Jt.state==="suspended"&&Jt.resume().catch(()=>{})}catch{}}function Th(i,e){let t=Jt.createBufferSource(),n=Jt.createBiquadFilter(),s=Jt.createGain();return t.buffer=ad,t.loop=!0,n.type="bandpass",n.frequency.value=i,n.Q.value=e,t.connect(n),n.connect(s),s.connect(Vr),s.gain.value=0,t.start(),i===124&&(t.stop(Jt.currentTime+.4),t.onended=()=>{t.disconnect(),n.disconnect(),s.disconnect()}),s.gain}function Bs(i=540,e=.072){if(!Jt)return;let t=Jt.createOscillator(),n=Jt.createGain(),s=Jt.currentTime;t.frequency.value=i,t.connect(n),n.connect(Vr),n.gain.value=.128,n.gain.exponentialRampToValueAtTime(1e-4,s+e),t.start(),t.stop(s+e)}var kr="",jm=1,Jm=1,nl=!1;function sr(i,e=0,t=0,n){if(!Hr)return;let s=Jt.currentTime;if(!i){Hr.gain.setTargetAtTime(0,s,.04),sd.setTargetAtTime(0,s,.06),rd.setTargetAtTime(0,s,.04),od.setTargetAtTime(0,s,.04),nd=-1;return}if(kr!==n.engine){kr=n.engine,nl=kr.includes("electric");let a=kr.includes("V8")||kr.includes("V16"),c=/rotor|V10|V12/.test(kr);jm=(a?.79:c?1.41:kr.includes("boxer")?.87:1.06)*(.89+n.speed/1920),Jm=a?.77:c?1.54:1;let l=nl?[1,1.01,1.502,2]:a?[1,.501,.744,1.49]:c?[1,1.5,2.003,2.501]:[1,.502,1.503,2.01];id.forEach((h,u)=>{h[0].type=nl?"sine":u===0?"sawtooth":"triangle",h[1]=l[u]})}let r=me(Math.floor(e*5.65),0,5),o=nl?81+e*825:((e*5.65-r)*(r===0?108:57)+(r===0?39:106))*jm;if(id.forEach(([a,c])=>a.frequency.setTargetAtTime(c*(o+t*21),s,.069)),il.frequency.setTargetAtTime((310+t*392+e*455)*Jm,s,.08),Hr.gain.setTargetAtTime(nl?.009+.029*t:.056+.086*t,s,.074),od.setTargetAtTime(.38*i.boost,s,.046),sd.setTargetAtTime(.245*e,s,.04),rd.setTargetAtTime(i.v>6?.29*i.drift+.056*Math.abs(i.turn):0,s,.06),nd!==i.count&&i.count){let a=Th(124,.39);a.value=.18+1.74*i.smack,a.exponentialRampToValueAtTime(1e-4,s+.38),Bs(68,.179)}nd=i.count}function Cy(i){let e=document.createElement("canvas");e.width=1024,e.height=2048;let t=e.getContext("2d");t.textAlign="left",t.textBaseline="middle",i.forEach((s,r)=>{t.save(),t.translate(512*(r%2),128*Math.floor(r/2)),t.fillStyle=r%3===0?"#103758":"#085049",t.fillRect(0,0,512,128),t.strokeStyle="#e2f7f5",t.lineWidth=4,t.strokeRect(6,6,500,116),t.fillStyle="white",t.font="bold 52px Arial",t.fillText(s,31,65,355),t.lineWidth=10,t.beginPath(),t.moveTo(443,101),t.lineTo(443,29),t.moveTo(416,57),t.lineTo(443,30),t.lineTo(470,57),t.stroke(),t.restore()});let n=new Ss(e);return n.colorSpace=jt,n.anisotropy=4,n}function Qm(i,e){let t=$t(i),n=[],s=[],r=[],o=new pt,a=[];function c(w,T,C,v,_,S){o.position.set(w.x,Ft(w.x,w.z)+T,w.z),o.rotation.set(0,-w.h,0),o.scale.set(C,v,_),o.updateMatrix(),a.push([o.matrix.clone(),S])}for(let w of ss)for(let T of[!1,!0]){let C=Xt(w,T?18:w.len-18);T&&(C.h+=je),c(Me(C,11.51),3.34,.18,6.63,.18,3821658),c(Me(C,8.18),6.53,6.82,.19,.19,4348520),c(Me(C,5.1),5.81,.69,1.93,.48,1317667),n.push({p:Me(C,5.1,-.265),e:w})}let l=[];function h(w,T,C){let v=bi[w].links.find(E=>E.a.id===T||E.b.id===T);if(!v)return;let _=Xt(v,v.a.id===w?38:v.len-38);v.a.id!==w&&(_.h+=je),l.includes(C)||l.push(C);let S=Me(_,5.28);c(Me(_,11.35),3.76,.3,8.54,.34,5924466),c(Me(_,6.34,.3),7.21,10.1,.38,.31,7043464),c(S,7.22,8.47,2.18,.33,2437700),r.push([Me(S,0,-.223),l.indexOf(C)])}for(let w of[["40","bank","Downtown"],["bank","40","Neon City"],["00","square","Old Town"],["20","opera","Downtown"],["42","market","Industrial"],["02","west","Suburbs"],["24","south","Highway"],["south","24","Neon City"],["old","forest","Forest Road"],["forest","peak","Mountain Pass"],["hill","peak","Mountain Pass"],["town","hill","Hillside"],["works","pierRd","Docks"],["hwy","wharf","Docks"],["port","wharf","Highway"],["hwy","cove","Coast"],["sea","pier","Bay Bridge"],["hwy","isle","Bay Bridge"],["sea","school","Suburbs"],["market","42","Neon City"],["west","02","Neon City"],["library","court","Old Town"],["museum","town","Downtown"],["forest","vale","Valley Trail"],["mill","falls","Ridge Road"]])h(...w);let u=Cy(l),f=new Yt({map:u,color:new be(1.48,1.48,1.48)});f.addEventListener("dispose",()=>u.dispose());let d=[],g=[],x=[];for(let[w,T]of r){let C=d.length/3;for(let v of[0,1])for(let _ of[0,1]){let S=Me(w,(_-.5)*8.38);d.push(S.x,Ft(w.x,w.z)+7.22+(v-.5)*2.1,S.z),g.push((T%2+.003+_*.994)/2,1-(Math.floor(T/2)+.008+(1-v)*.984)/16)}x.push(C,C+1,C+2,C+2,C+1,C+3)}let m=new Mt;m.setAttribute("position",new Ke(d,3)),m.setAttribute("uv",new Ke(g,2)),m.setIndex(x),Gt(t,m,f);let p=new sn(new Ct,ln(16777215),a.length);a.forEach(([w,T],C)=>{p.setMatrixAt(C,w),p.setColorAt(C,new be(T))}),t.add(p);let M=new sn(new Ca(.239,12),ln(16777215,3.1),n.length*3);for(let[w,{p:T}]of n.entries())for(let C=0;C<3;C++)o.position.set(T.x,6.39-C*.58,T.z),o.rotation.set(0,-T.h,0),o.scale.setScalar(1),o.updateMatrix(),M.setMatrixAt(w*3+C,o.matrix);M.layers.enable(1),t.add(M);let y=[16722969,16755480,2686895,857113].map(w=>new be(w)),b=-1;for(let w of li)if(["sub","old","town","works"].includes(w.region)){if(w.a.id==="east"&&w.b.id==="depot")continue;for(let T=58;T<w.len-40;T+=88){let C=(Math.floor(T/88)+w.id)%2?1:-1,v=Me(Xt(w,T),12.85*C);Bt(v).d<12.32||Math.abs(rs(v))>.04||(C<0&&(v.h+=je),s.push({...v,y:w.region==="works"?.04:.137,index:s.length}))}}let A=[1,0,3,2,0,1].map((w,T)=>{let C=Or(w,[4,2,5,3,0,1][T],!0);return C.tail.emissive.setRGB(.07,.001,0),t.add(C.root),C.root});return w=>{let T=e?2:Fo(ss[0],w.clock)*3+Fo(ss[1],w.clock);if(T!==b){b=T;for(let[v,{e:_}]of n.entries()){let S=e?2:Fo(_,w.clock);for(let E=0;E<3;E++)M.setColorAt(v*3+E,y[E===S?E:3])}M.instanceColor.needsUpdate=!0}A.forEach(v=>v.visible=!1);let C=s.filter(v=>Wt(v,w)<115).sort((v,_)=>Wt(v,w)-Wt(_,w));for(let v of C){let _=A[v.index%A.length];_.visible||(_.visible=!0,_.position.set(v.x,Ft(v.x,v.z)+v.y,v.z),_.rotation.set(rs(v),-v.h,0,"YXZ"))}}}var rl="#d2ff29",eg="#59ebff";function ld(i,e,t=null,n=!1){let s=i.getContext("2d"),r=i.width,o=i.height,a=e?.state,c=n?Math.min(r/3750,o/3570):r/(360+a.v*3),l=n?{x:0,z:-445}:a,h=n?0:a.body,u=Math.cos(h),f=Math.sin(h),d=p=>{let M=p.x-l.x,y=p.z-l.z;return[r*.5+c*(M*u+y*f),o*(n?.5:.59)+c*(y*u-M*f)]};s.clearRect(0,0,r,o),s.save(),s.fillStyle="#0b131eeb",s.fillRect(0,0,r,o),s.lineJoin="round",s.lineCap="round";function g(p,M,y,b=1){s.beginPath();for(let A=0;A<p.length;A+=b)s.lineTo(...d(p[A]));s.lineTo(...d(p.at(-1))),s.strokeStyle=M,s.lineWidth=y,s.stroke()}function x(p,M,y){s.beginPath(),s.arc(...d(p),M,0,On),s.fillStyle=y,s.fill(),s.strokeStyle="#101822",s.lineWidth=2,s.stroke()}n&&(s.fillStyle="#112c3e",s.fillRect(0,d({x:0,z:819})[1],r,o),s.fillStyle="#172831",s.beginPath(),s.moveTo(0,0),s.lineTo(r*.72,0),s.lineTo(r*.65,o*.35),s.lineTo(0,o*.29),s.fill());for(let p of li)!n&&Math.min(Wt(a,p.a),Wt(a,p.b))>p.len*.65+r/c||g(p.pts,p.region==="trail"?"#be875b":p.region==="bridge"?"#a5c9e8":n?"#61758a":"#778698",n?Math.max(3,r*.006):20,4);let m=e?.target();if(t&&g(t.path,"#b6ef31",n?r*.012:5,2),m&&a&&g(Oo(a,m),eg,n?6:8,2),n){if(s.font="bold "+Math.round(r*.031)+"px Arial",s.textAlign="center",!t)for(let p of Cn)x(p.origin,11,rl);for(let p of Qs){x(p,8,p===m?rl:"#f5fbff");let[M,y]=d(p),b=me(M,s.measureText(p.name).width*.5+9,r-s.measureText(p.name).width*.5-9);s.lineWidth=9,s.strokeStyle="#0c161f",s.strokeText(p.name,b,y-15),s.fillStyle=p===m?rl:"white",s.fillText(p.name,b,y-15)}}else{if(!t)for(let p of Cn)x(p.origin,10,rl);for(let p of e.opponents)x(p,t?7:4,t?"#ff608d":"#f1f4ff")}return m&&x(m,11,eg),a&&(s.translate(...d(a)),s.rotate(a.body-h),s.fillStyle=rl,s.strokeStyle="#10141e",s.lineWidth=3,s.beginPath(),s.moveTo(0,-18),s.lineTo(12,12),s.lineTo(0,7),s.lineTo(-12,12),s.closePath(),s.fill(),s.stroke()),s.restore(),d}function tg(i,e){let t=$t(i),n=ln(e,2.6),s=Gt(t,new Ua(8.35,8.61,56),n,0,.076,0);s.rotation.x=-je/2,n.side=Dt;let r=Gt(t,new Da(1.25),n,0,5.2,0),o=new Yt({color:e,transparent:!0,opacity:.071,depthWrite:!1,side:Dt});return Gt(t,new Fn(8.61,8.61,.85,48,1,!0),o,0,.43,0),(a,c)=>{t.visible=!!a,a&&(t.position.set(a.x,Ft(a.x,a.z)+.12,a.z),t.rotation.set(rs({...a,h:0}),0,rs({...a,h:je/2})),r.rotation.y=c*1.56,r.position.y=5.5+.34*Math.sin(c*2.7))}}function ng(i,e){let t=Qm(i,!!e.event),n=e.state.body,s=0,r=tg(i,3336959);e.event||Cn.forEach(c=>tg(i,13303574)(c.origin,0));let o=new sn(new Ct(1.06,.034,.39),ln(2746879,1.84),64);i.add(o),o.frustumCulled=!1;let a=new pt;return(c,l,h,u,f,d,g)=>{let x=e.state,m=x.v*3.6/e.car.speed;t(x);function p(L,U){let F={x:L.x,z:L.z,h:U};return{...F,y:Ft(L.x,L.z)+.031,g:rs(F)}}let M=p(x,x.body);function y(L,U,F,X,B){Qa(L.root,U,.012),L.root.rotation.z=rs({...U,h:U.h+je/2}),L.tail.emissive.setRGB(B?9:1.88,B?.106:.012,.01);for(let K of L.wheels)K.rotation.order="YXZ",K.rotation.x-=F*f/X,L===l&&K.position.z<0&&(K.rotation.y=-x.wheelAngle)}y(l,M,x.reverse?-x.v:x.v,e.car.z[9],x.braking),e.opponents.forEach((L,U)=>{let F=h[U];F.root.visible=Wt(x,L)<(e.event?256:215),F.root.visible&&y(F,p(L,L.h+(L.yaw||0)),L.v,nt[L.id].z[9],L.braking)});let b=u===2,A=u===1;s!==x.reset&&(s=x.reset,n=M.h),n+=dn(x.h-n)*(1-Math.exp(-f*9.3));let w=(A?8.5:6.65)+g.lag,T=b?0:-.38*g.sway,C={...M,h:b?M.h:n},v=Me(C,T,b?1:-w);for(;!b&&w>3.6&&Bt(v).d>10.76;)w-=.42,v=Me(C,T,-w);let _=Me(C,0,b?19:8.7);c.position.set(v.x,Ft(v.x,v.z)+(b?e.car.z[4]-.09:A?3.84:2.76)+.091*x.smack*Math.sin(d*173),v.z),c.lookAt(_.x,Ft(_.x,_.z)+(b?.55:.69),_.z),c.rotateZ(-.032*g.sway),c.fov=(b?69:A?68:63)+g.fov+me(1.27-c.aspect)*21,c.updateProjectionMatrix();let S=e.target(),E="",I=0;if(r(S,d),S){let L=Oo(x,S),U=0,F=6,X=null,B=L.find(H=>Wt(x,H)>7)||S,K=Si(x,B),se=dn(K-x.h);for(let H=1;H<L.length;H++){let re=L[H-1],ee=L[H],k=Wt(re,ee);if(k<.01)continue;let W=Si(re,ee);if(!X&&U>5&&Math.abs(dn(W-K))>.84&&(X={d:U,side:dn(W-K)>0?"Right":"Left"}),U>=F&&I<64){for(let $ of[-1,1]){let ae=Me({...re,h:W},.41*$);a.position.set(ae.x,Ft(ae.x,ae.z)+.128,ae.z),a.rotation.set(0,-W-.58*$,0),a.updateMatrix(),o.setMatrixAt(I++,a.matrix)}F+=9}U+=k}let z=Math.abs(se)>2.44?"Turn around":Math.abs(se)>1.14?se>0?"Right":"Left":X&&X.d<130?X.side+" in "+Math.round(X.d)+" m":"Straight",ne=Wt(x,S);if(e.event&&ne<98&&e.event.gates[x.gate+1]){let H=e.event.gates[x.gate+1],re=Oo(S,H).find(k=>Wt(S,k)>9)||H,ee=dn(Si(S,re)-K);Math.abs(ee)>.85&&(z=(ee>0?"Right":"Left")+" at gate")}if(z.includes("at gate")&&x.v>13&&ne<x.v*x.v/(2*e.car.grip*e.car.brakes)+23&&(z="Brake \xB7 "+z),e.event&&x.v>18&&Math.abs(se)<.9){let H=x.v**2/(2.46*e.car.grip*e.car.brakes)+x.v*.23+10,re=X,ee=U,k=S,W=L.at(-2)||x,$=Si(W,S);for(let ae=x.gate+1;!re&&ae<e.event.gates.length&&ee<H;ae++){let fe=e.event.gates[ae];for(let{e:Re,forward:Ve}of Us(k,fe).steps){let N=Ve?Re.pts[0].h:Re.pts.at(-1).h+je,Qe=dn(N-$);if(Math.abs(Qe)>.82){re={d:ee,side:Qe>0?"Right":"Left"};break}ee+=Re.len,$=Ve?Re.pts.at(-1).h:Re.pts[0].h+je}k=fe}re&&re.d>9&&re.d<H&&(z="Brake \xB7 "+re.side+" in "+Math.round(re.d)+" m")}z.includes(" in ")?E=z:E=z+"  \xB7  "+Math.round(U)+" m"}return o.count=I,o.instanceMatrix.needsUpdate=!0,{p:M,nav:E}}}var St=i=>document.getElementById(i),Ih=St("app"),cl=St("modal"),Vn=St("hud"),us=St("pad"),or=St("loader"),gd=navigator.maxTouchPoints>0,Iy=gd||navigator.hardwareConcurrency<=4,ce={money:1200,id:0,levels:{0:[0,0,0,0]},paint:nt.map(i=>i.color),total:0,best:0,times:[0,0,0,0],sound:!0,quality:Iy?0:1,cam:0,touch:gd},xd=!0;try{Object.assign(ce,JSON.parse(localStorage.getItem("overdrive-1")||"{}"))}catch{xd=!1}var cd=0,Py=[[0,1,5,4],[2,6,7,8],[3,9,10,11]];ce.paint=nt.map((i,e)=>zo[ce.paint?.[e]]!=null?ce.paint[e]:i.color);ce.victories??(ce.victories={street:[],circuit:[]});function Ph(i){if(ce.levels[i]||nt[i].family!==7)return"";let{street:e,circuit:t}=ce.victories;return i===34?e.length<4?"Street wins \xB7 "+e.length+" / 4":"":t.length<tn.length?"Circuit wins \xB7 "+t.length+" / "+tn.length:e.length<Cn.length?"Street wins \xB7 "+e.length+" / "+Cn.length:""}function Ly(i,e){let t=ce.victories[i];t.includes(e)||(t.push(e),i==="street"&&t.length===4&&Zn("Ghost 73 unlocked \xB7 Claim in Garage"),ce.victories.circuit.length===tn.length&&ce.victories.street.length===Cn.length&&Zn("Helix P1 unlocked \xB7 Claim in Garage"))}function ls(){try{localStorage.setItem("overdrive-1",JSON.stringify(ce))}catch{xd=!1}}var ci=new oh({antialias:!gd,powerPreference:"high-performance"});document.body.prepend(ci.domElement);var og=Km(ci),jo=ci.domElement;ci.toneMapping=xc;ci.toneMappingExposure=1.04;ci.shadowMap.type=cc;var Ai="drive",lt=!1,ht=ce.id,Ei=0,ar=0,Ri=!1,ge=null,yn=null,Mn,Wr=[],qt="",Gi=-1;var rr=0,Wi=null,hd,Jo=!0;var Lh=!1,Hn=new Ot(63,1,.06,2250),hl=Nm(ci,ce.quality===0),zt=!1,Kn=-1,vd,ud=null,fd=1;ce.streetTimes??(ce.streetTimes=[]);ce.career??(ce.career={});var zs=zr(ce.career),Je=null,dd=null,ks=ce.career;function ll(i=zs){zs=i,hi(ks[35]?.win?"Career  /  Champion":"Career  /  Chapter "+(i.chapter+1),$m(ce,i,{btn:ke,nf:fs,km:In,time:Xi}),"career")}function Dy(){!Zo(ks,zs)||ge||(dd={open:zt,eventId:Kn,endless:lt,circuit:Ei,region:ar},Je=zs,zt=!!Je.street,Kn=-1,lt=!!Je.meters,Ei=ar=Je.zone??0,pd())}function Uy(){let i=ge.state,{won:e,reason:t}=ge.result(),{first:n,prize:s,bonus:r,total:o,gift:a,credit:c}=Xm(Je,ks,i,e,ce.levels);ce.total+=i.distance,ce.money+=o,ls();let l=zr(ks),h=n&&Je.finale?Je.id===35?"Champion \xB7 All six bosses defeated":Br[Je.chapter+1][0]+" unlocked":n&&$o(ks,Je.chapter)===3&&!ks[Je.chapter*6+5]?.win?"Boss duel unlocked \xB7 "+Je.boss:e?"Next \xB7 "+l.name:tl(Je,ge.car),u=e?n&&Je.id===35?"Career champion":r?"Clean victory":"Victory":t,f=Je.meters?At("Distance",In(i.distance))+At("Close passes",i.bonus/120):Je.format==="rush"?At("Gates cleared",i.gate-1+" / "+(Je.street.gates.length-1)):At("Position","P"+i.place+" / "+(Je.rivals+1));hi(u,"<p>"+Je.name+" \xB7 "+ge.car.name+"</p>"+f+At("Time",Xi(i.clock))+At("Impacts / Resets",i.count+" / "+(i.reset||0))+At(n?"Win reward":e?"Replay reward":"Credits earned",hs(s))+(r?At("Clean bonus",hs(r)):"")+(a?At("Won all 6 \xB7 New car",a):c?At("Won all 6 \xB7 Car owned",hs(c)):"")+At("Balance",hs(ce.money))+'<p class="good">'+h+"</p>"+(e?ke("continueCareer",Qo("Continue"),"action")+ke("retry","Race again","secondary"):ke("retry",Qo("Retry"),"action")+ke("exit","Chapter events","secondary")),"results"),Bs(e?870:290,.28)}var fs=i=>Math.round(i).toLocaleString("en-US"),In=i=>(i/1e3).toFixed(2)+" km",Xi=i=>Math.floor(i/60)+":"+(i%60).toFixed(2).padStart(5,"0"),hs=i=>'<div class="money"><span class="coin">CR</span>'+fs(i)+"</div>",ke=(i,e,t="",n="")=>`<button class="${t}" data-do="${i}" ${n}>${e}</button>`,Qo=i=>i+" <span>\u2192</span>";function Zn(i){clearTimeout(hd),St("toast").innerHTML=i,St("toast").hidden=!1,hd=setTimeout(()=>St("toast").hidden=!0,2350)}function _d(){let i=innerWidth/innerHeight,e=Math.min(devicePixelRatio,[1,1.25,2][ce.quality],Math.sqrt([93e4,219e4,415e4][ce.quality]/(innerWidth*innerHeight)));ci.setPixelRatio(e),ci.setSize(innerWidth,innerHeight),ci.shadowMap.enabled=ce.quality>0,Hn.aspect=i,Hn.updateProjectionMatrix(),Jo=!0}window.addEventListener("resize",_d);_d();var Ny='<div class="brand"><img alt="" width="44" height="44" src="icon-180.png" style="height:1.38em;width:1.38em;border-radius:22%;margin-right:.26em">Overdrive</div>',Ko=-1;function Fy(){hi("Car collection",'<div class="find"><input id="query" placeholder="Search car, engine or drivetrain" aria-label="Search cars" autocomplete="off"><select id="family" aria-label="Filter collection">'+["All "+nt.length+" cars","Owned ("+Ns.filter(e=>ce.levels[e]).length+")",...gf].map((e,t)=>'<option value="'+(t-2)+'">'+e+"</option>").join("")+'</select></div><div id="inventory"></div>',"catalog"),St("family").value=Ko;function i(){Ko=+St("family").value;let e=St("query").value.trim().toLowerCase();St("inventory").innerHTML=Ns.map(t=>{let n=nt[t],s=!!ce.levels[t];return Ko===-1&&!s||Ko>=0&&Ko!==n.family||![n.name,n.type,n.engine,n.drive,n.grade].join(" ").toLowerCase().includes(e)?"":ke("show"+t,'<span class="class">'+n.grade+'</span><div class="info"><div class="heading">'+n.name+'</div><div class="sub">'+n.type+" \xB7 "+n.drive+" \xB7 "+qo(t,ce.levels[t]).speed+' km/h</div></div><b class="small">'+(s?t===ce.id?"Equipped":"Owned":Ph(t)||(n.price?fs(n.price)+" CR":"Claim"))+"</b>","card "+(ht===t?"selected":""))}).join("")||"<p>No matching cars</p>",Gi=-1}St("query").oninput=St("family").onchange=i,i()}var Ah=!1;function kn(){ht=Ai==="garage"?ht:ce.id;let i=ce.levels[ht],e=qo(ht,i),t=e.grade;if(!mh(ht)){Ah||(Ah=!0,Ja(ht).then(()=>{Ah=!1,!ge&&or.hidden&&kn()}).catch(()=>{Ah=!1,Zn("Could not load model")}));return}hl.setCar(ht,ce.paint[ht]),Um(ht),hl.paint(zo[ce.paint[ht]]),Jo=!0;let n="",s="",r=(c,l)=>ke(c,l,Ai===c?"on":""),o=`<header>${Ny}<nav>${r("drive","Play")}${r("career","Career")}${r("garage","Garage")}${r("parts","Upgrades")}</nav><div class="row">${hs(ce.money)}${ke("options","\u2699","icon",'aria-label="Settings"')}</div></header>`,a=`<div class="vehicle"><span class="class">${t}</span>${e.name}</div>`;if(Ai==="drive"){let c=(h,u,f,d)=>ke(h==="city"?"city":h?"endless":"race",`<div class="symbol">${u}</div><div><div class="title">${f}</div><div class="sub">${d}</div></div><i class="radio"></i>`,"mode "+((zt?h==="city":lt===h)?"chosen":"")),l=tn[lt?ar:Ei];n='<div class="caption">Select mode</div>'+c(!1,'<i class="flag"></i>',"Circuit Race","2 laps \xB7 5 rivals")+c(!0,'<i class="infinity">\u221E</i>',"Endless Run","Dodge traffic \xB7 Earn credits")+c("city","\u25C7","Open World","Free roam \xB7 Street races")+(zt?ke("events",'<div><div class="small">11 districts &nbsp; / &nbsp; '+Cn.length+' races</div><div class="title">'+(Cn[Kn]?.name||"Free roam")+'</div></div><span class="chev">\u203A</span>',"picker"):ke("tracks",`<div><div class="small">${lt?"Starting region":"Circuit"} &nbsp; / &nbsp; ${l.name}</div><div class="title">${lt?"Open highway":l.circuit}</div></div><span class="chev">\u203A</span>`,"picker"))+ke("start",Qo(zt&&Kn<0?"Enter city":lt?"Start run":"Start race"),"action"),s=`<div class="vehiclebox">${a}<div class="foot">${e.type} &nbsp; / &nbsp; ${e.speed} km/h &nbsp; / &nbsp; ${e.armor} HP</div></div>`}else if(Ai==="garage"){let c=(l,h,u,f)=>`<div><div class="stat"><div class="small">${l}</div><strong>${u}</strong></div><div class="bar"><div style="width:${me(h/f)*100}%"></div></div></div>`;n=`<div class="caption">${gf[e.family]} &nbsp; ${Ns.indexOf(ht)+1} / ${nt.length}</div>
 <div class="row model"><h1>${e.name}</h1><span class="class">${t}</span></div>
 <div class="sub specs">${e.type} \xB7 ${e.engine} \xB7 ${e.drive}<br>${e.family===7&&!i?ht===34?"Win 4 different street races":"Win all 4 circuits and 9 street races":(i?"Owned":"Available")+" \xB7 "+er(e)+"\xD7 race rewards"}</div>
 ${c("Top speed",e.speed,e.speed+" km/h",475)}
 ${c("Acceleration",e.acc,e.acc.toFixed(1)+" m/s\xB2",19)}
 ${c("Lateral grip",e.grip,(e.grip/9.81).toFixed(2)+" G",24)}
 ${c("Durability",e.armor,e.armor+" HP",280)}
 <div class="swatches">${zo.map((l,h)=>ke("paint"+h,"",h===ce.paint[ht]?"on":"",'aria-label="Paint '+(h+1)+'" style="background:#'+l.toString(16).padStart(6,"0")+'"')).join("")}</div>
 ${ke("buy",i?ce.id===ht?"Equipped \u2713":Qo("Equip car"):Ph(ht)||(e.family===7?"Claim legend":"Buy &nbsp; \xB7 &nbsp; "+fs(e.price)+" CR"),"action",ce.id===ht||Ph(ht)?"disabled":"")}`,s=`<div class="carousel">${ke("prev","\u2039","icon",'aria-label="Previous car"')}${ke("catalog","Browse cars &nbsp; \xB7 &nbsp; "+(Ns.indexOf(ht)+1)+" / "+Ns.length,"browse small")}${ke("next","\u203A","icon",'aria-label="Next car"')}</div>`}else n=`<div class="caption">Performance shop</div><h1>${e.name}</h1><div class="sub">${e.speed} km/h &nbsp; \xB7 &nbsp; ${(e.grip/9.81).toFixed(2)} G &nbsp; \xB7 &nbsp; ${e.armor} HP</div><div class="shopTabs">`+["Power","Handling","Race tech"].map((c,l)=>ke("group"+l,c,"small "+(l===cd?"active":""))).join("")+"</div>"+Py[cd].map(c=>{let[l,h]=Xo[c],u=i[c]||0,f=Kf(ht,c,u);return c===4&&(h=(u===3?e.tank:2.45+.85*u).toFixed(2)+"s \xB7 "+(ce.touch?"Hold N\u2082O":"Shift / RB")),c===5&&tr(e)&&(l="Power module"),c===11&&!e.tank&&(h="Install Nitro in Power first"),tr(e)&&c<2&&([l,h]=c?["Inverter","Quicker acceleration"]:["Motors","More power and top speed"]),ke("part"+c,`<div><div class="heading">${l}</div><div class="sub">${h}</div><div class="tiers">${[1,2,3].map(d=>'<i class="'+(u>=d?"on":"")+'"></i>').join("")}</div></div>${u===3?'<b class="small good">Max</b>':hs(f)}`,"part",u===3?"disabled":"")}).join(""),s='<div class="vehiclebox">'+a+'<div class="foot">Installed upgrades &nbsp; '+i.reduce((c,l)=>c+l,0)+" / "+Xo.length*3+"</div></div>";Ih.innerHTML=o+'<main class="panel">'+n+"</main>"+s+`<footer><div class="row">${ce.touch?"Swipe to rotate":'<span class="key">Drag</span> Rotate car &nbsp; <span class="key">C</span> Controls'}</div><span>${xd?"":"Session only"}</span></footer>`,Ih.hidden=!1,Gi=-1}function hi(i,e,t){qt=t,cl.hidden=!1,Gi=-1,cl.innerHTML=`<div class="dialog"><div class="split"><h2>${i}</h2>${t==="results"?"":ke("close","\xD7","icon",'aria-label="Close"')}</div>${e}</div>`}function Gr(){qt="",cl.hidden=!0,cl.innerHTML="",Gi=-1}function ag(i,e,t=null){let n=i.getContext("2d"),s=i.width,r=i.height,o=t?ge.path:Fs(e,!1);n.clearRect(0,0,s,r);let a=o.table.map(d=>d.x),c=o.table.map(d=>d.z),l=(Math.max(...a)+Math.min(...a))/2,h=(Math.max(...c)+Math.min(...c))/2,u=Math.min(s/(Math.max(...a)-Math.min(...a)),r/(Math.max(...c)-Math.min(...c)))*.864,f=d=>[s*.5+(d.x-l)*u,r*.5+(d.z-h)*u];if(n.lineJoin="round",n.beginPath(),o.table.forEach((d,g)=>{g%4===0&&n.lineTo(...f(d))}),n.closePath(),n.strokeStyle="#080a10bc",n.lineWidth=s*.055,n.stroke(),n.strokeStyle=t?"#f3f5fbdf":"#d2ff29",n.lineWidth=s*.027,n.stroke(),t){let d=(g,x,m)=>{n.beginPath(),n.arc(...f(o.at(g)),s*x,0,je*2),n.fillStyle=m,n.fill(),n.strokeStyle="#111",n.lineWidth=s*.007,n.stroke()};ge.opponents.forEach(g=>{g.out||d(g.s,.019,"#eee")}),d(0,.02,"#10141b"),d(t.s,.037,"#d2ff29")}}function Oy(){hi(lt?"Start region":"Select circuit",`<p>${lt?"Drive until your car breaks down. Earn 930 CR per km and 120 CR for each close pass. Regions change every 1.8 km.":"Unlock regions with distance driven in either mode. Win races for the biggest payout."}</p>
 <div class="split small"><span>Career distance</span><span class="good">${In(ce.total)}</span></div>`+tn.map((i,e)=>{let t=ce.total<el[e];return ke("track"+e,`<canvas id="c${e}" width=164 height=140></canvas><div class="info"><div class="heading">${lt?i.name:i.circuit}</div><div class="sub">${lt?i.time:i.name+" \xB7 "+In(Fs(e,!1).len)}</div></div><div class="small">${t?"At "+In(el[e]):lt?"Open":fs(jf[e]*er(nt[ce.id]))+" CR"}</div>`,"card "+((lt?ar:Ei)===e?"selected":""),t?"disabled":"")}).join(""),"tracks"),tn.forEach((i,e)=>ag(St("c"+e),e))}var At=(i,e)=>`<div class="split setting"><span>${i}</span><strong>${e}</strong></div>`;function ol(){let i=(e,t)=>ke(e,t,"switch");hi("Settings",At("Sound",i("sound",ce.sound?"On":"Off"))+At("Graphics",i("quality",["Performance","High","Ultra"][ce.quality]))+At("Camera",i("camera",["Chase","Wide chase","Hood"][ce.cam]))+At("Touch controls",i("touch",ce.touch?"On":"Off"))+At("Career distance",In(ce.total))+At("Longest run",In(ce.best))+"<p>Graphics changes take effect fully on the next event. Progress saves in this browser.</p>"+ke("controls","Driving controls","secondary")+ke("full","Toggle fullscreen","secondary"),"options")}function By(){hi("Controls","<p>Use gentle steering on bends. Brake before a corner. Tap the handbrake while turning above 30 km/h. Hold gas to sustain the drift and countersteer to catch it. Install Nitro under Power, then hold boost with gas. Drifting refills it faster.</p><p><b>Open World</b> \xB7 Hold brake after stopping to reverse. Use M for the map, E for street races and R to reset. On a controller use D-pad up, A and D-pad down.</p>"+[["Accelerate","W / \u2191","RT"],["Brake","S / \u2193","LT"],["Steer","A D / \u2190 \u2192","Left stick"],["Handbrake","Space","X"],["Nitro","Shift","RB"],["Camera","V","Y"],["Pause","Esc / P","Menu"],["Select","Enter","A"],["Back","Esc","B"]].map(([i,e,t])=>At(i,e+" &nbsp; / &nbsp; "+t)).join("")+"<p>On touchscreens, hold GAS and tap the steering buttons. Use landscape orientation for the widest view.</p>","controls")}function ig(){ge&&(Ri=!0,sr(null),lr()),hi("Street races","<p>Race three rivals through the blue gates. Pick an event to "+(ge?"start from its grid.":"see it on the Play screen.")+"</p>"+ke("event-1",'<div class="info"><div class="heading">Free roam</div><div class="sub">Explore 11 districts \xB7 Two-way traffic</div></div><b>\u25C7</b>',"card "+(Kn<0?"selected":""))+Cn.map((i,e)=>ke("event"+e,'<div class="info"><div class="heading">'+i.name+'</div><div class="sub">'+In(i.length)+" \xB7 "+Bo(i.gates[0]).name+" \u2192 "+Bo(i.gates.at(-1)).name+(ce.streetTimes[e]?" \xB7 Best "+Xi(ce.streetTimes[e]):"")+'</div></div><b class="good">'+fs(i.reward*er(nt[ce.id]))+" CR</b>","card "+(e===Kn?"selected":""))).join(""),"events")}function zy(){Ri=!0,sr(null),lr(),hi("World map",'<canvas id="fullmap" width="848" height="842"></canvas><p>'+(ge.event?ge.event.name+" \xB7 Follow the blue line to the next gate.":"Choose a district for directions. Green markers show race starts. Brown roads are dirt trails.")+"</p>"+(ge.event?"":'<div class="targets">'+Qs.map(t=>ke("gps-"+t.id,t.name,"switch")).join("")+"</div>"+(ge.target()?ke("gps-clear","Clear route","secondary"):""))+ke("resume","Resume","action"),"map");let i=St("fullmap"),e=ld(i,ge,ge.event,!0);ge.event||(i.onclick=t=>{let n=i.getBoundingClientRect(),s=(t.clientX-n.left)*i.width/n.width,r=(t.clientY-n.top)*i.height/n.height,o=c=>Math.hypot(s-e(c)[0],r-e(c)[1]),a=Qs.reduce((c,l)=>o(c)<o(l)?c:l);o(a)<111&&hn("gps-"+a.id)})}function lg(){return Cn.findIndex(i=>Wt(ge.state,i.origin)<19)}function hn(i){var e;if(!(!i||!or.hidden)){if(sl(ce.sound),ce.sound&&Bs(590,.043),["drive","garage","parts"].includes(i)&&(Ai=i,ht=ce.id,kn()),["endless","race","city"].includes(i)&&(zt=i==="city",lt=i==="endless",kn()),i==="career"&&ll(),/^chapter\d+$/.test(i)){let t=+i.slice(7),n=zr(ks);ll(n.chapter===t?n:Os[t].find(s=>!ks[s.id]?.win)||Os[t][0])}if(/^entry\d+$/.test(i)&&ll(as[+i.slice(5)]),i==="careerStart"&&Dy(),i==="continueCareer"&&(zs=zr(ks),Ch()),i==="events"&&ig(),i==="map"&&zy(),i==="reset"&&(ge.reset(),Ri&&al(),Zn("Back on the road")),i.startsWith("gps-")){let t=Qs.find(n=>n.id===i.slice(4));ge.setGoal(t),al(),Zn(t?"Route set \xB7 "+t.name:"Route cleared")}if(i==="street"){let t=lg();t<0?ig():hn("event"+t)}if(/^event-?\d+$/.test(i)){let t=Number(i.slice(5));if(ge&&Kn===-1&&t===-1)return al();ge&&t===-1&&(ud={x:ge.state.x,z:ge.state.z,h:ge.state.h}),Kn=t,ge?pd():(Gr(),kn())}if(i==="options"&&ol(),i==="controls"&&By(),i==="tracks"&&Oy(),i.startsWith("track")&&i!=="tracks"&&(lt?ar=+i.at(-1):Ei=+i.at(-1),Gr(),kn()),i==="catalog"&&(Ko=-2,Fy()),/^show\d+$/.test(i)&&(Gr(),ht=+i.slice(4),kn()),(i==="prev"||i==="next")&&(ht=Ns[Tt(Ns.indexOf(ht)+(i==="prev"?-1:1),nt.length)],kn()),i.startsWith("paint")&&mh(ht)&&(ce.paint[ht]=+i.slice(5),ls(),kn()),i==="buy"){if(!mh(ht)||Ph(ht))return;let t=ce.levels[ht]?0:nt[ht].price;if(t>ce.money)return Zn("Earn "+fs(t-ce.money)+" more CR to buy this car");ce.money-=t,ce.id=ht,(e=ce.levels)[ht]??(e[ht]=[0,0,0,0]),ls(),kn(),Zn(nt[ht].name+" equipped")}if(/^group[0-2]$/.test(i)&&(cd=+i.at(-1),kn()),/^part\d/.test(i)){let t=+i.slice(4),n=ce.levels[ht][t]||0,s=Kf(ht,t,n);if(t===11&&!ce.levels[ht][4])return Zn("Install Nitro in Power first");if(n>=3)return;if(ce.money<s)return Zn("You need "+fs(s-ce.money)+" more CR");ce.money-=s,ce.levels[ht][t]=n+1,ls(),kn(),Zn(Xo[t][0]+" \xB7 Stage "+(n+1)+" installed")}i==="sound"&&(ce.sound=!ce.sound,sl(ce.sound),ls(),ol()),i==="quality"&&(ce.quality=(ce.quality+1)%3,ls(),_d(),ol()),i==="camera"&&(ce.cam=(ce.cam+1)%3,ls(),qt==="options"?ol():Zn(["Chase","Wide chase","Hood"][ce.cam])),i==="touch"&&(ce.touch=!ce.touch,ls(),ge?fg():kn(),ol()),i==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>Zn("Fullscreen unavailable"))),(i==="start"||i==="retry")&&pd(),i==="pause"&&Uh(),i==="resume"&&al(),i==="bank"&&ug(!0),i==="exit"&&Ch(),i==="close"&&(qt==="pause"||(qt==="map"||qt==="events")&&ge?al():qt==="results"?Ch():Ri?Uh():Gr())}}document.addEventListener("pointerdown",()=>sl(ce.sound),{once:!0});document.addEventListener("click",i=>{let e=i.target.closest("button[data-do]");e&&!e.disabled&&(e.blur(),hn(e.dataset.do))});var yd,Vs,Md=0,Dh=0,ul=-1,Eh=0,Rh=0;function cg(){yn&&(Mn.root.removeFromParent(),Wr.forEach(i=>i.root.removeFromParent()),yn.destroy(),yn=null,vd=null)}function hg(){cg(),Mn&&(Nr(Mn.root),Mn=null);for(let i of Wr)Nr(i.root);Wr=[],ge=null}function ky(){cg(),Vs=ge.zone(),Hn.far=zt?3600:2250,Hn.updateProjectionMatrix(),yn=Gm(ci,zt?Bm:ge.path,Vs,ce.quality===0),zt&&(vd=ng(yn.scene,ge),fd=1),yn.scene.add(Mn.root),yd=Zm(yn.scene,Mn,ge.car,Je?.loan??ce.id),Wr.forEach(i=>yn.scene.add(i.root)),ci.toneMappingExposure=Vs===3?1.29:1.007,Md=ge.state.clock+2.4}function pd(){clearTimeout(hd),St("toast").hidden=!0,Gr(),sr(null),hg(),Ri=!1,Lh=!1,lr(),or.hidden=!1,Ih.hidden=Vn.hidden=us.hidden=!0;let i=zt?3:lt?ar:Ei;St("loading").textContent="Loading "+(Je?.name||tn[i].name),requestAnimationFrame(()=>requestAnimationFrame(async()=>{let e=Je?.loan??ce.id,t=Je?wh(Je,ce):qo(e,ce.levels[e]),n=Je?qm(Je,t):zt?Mh(Kn,t,ud):yh(i,lt,t,ar),s=new Set(n.opponents.map(r=>r.id));if(zt)for(let r of[0,1,2,3])s.add(r);try{await Ja(e),await Promise.all(Array.from(s,r=>Ja(r,!0)))}catch{or.hidden=!0,Ch(),Zn("Could not load the grid");return}ge=n,ud=null,Mn=Or(e,ce.paint[e],!1,!0),Wr=ge.opponents.map(r=>Or(r.id,r.color,!0)),ky(),fg(),ul=-1,Rh=ge.state.x,Eh=0,cs={roll:0,rollV:0,pitch:0,pitchV:0,speed:0,load:0,sway:0,gear:1,kick:0},pg(0),or.hidden=!0,Dh=performance.now()}))}function Ch(){if(Gr(),sr(null),lr(),Ri=!1,hg(),ci.toneMappingExposure=1.04,Je){({open:zt,eventId:Kn,endless:lt,circuit:Ei,region:ar}=dd),Je=null,dd=null,Vn.hidden=us.hidden=!0,Ai="drive",kn(),ll();return}Vn.hidden=us.hidden=!0,Ai="drive",kn()}function Uh(){if(!(!ge||Lh)){if(Ri=!0,sr(null),lr(),Je)return hi(Je.name,"<p>"+tl(Je,ge.car)+"</p>"+ke("resume","Resume","action")+(zt?ke("map","World map","secondary")+ke("reset","Reset car","secondary"):"")+ke("retry","Restart event","secondary")+ke("options","Settings","secondary")+ke("exit","Chapter events","secondary"),"pause");if(zt)return hi("Paused","<p>"+(ge.event?.name||"Free roam")+" \xB7 "+In(ge.state.distance)+"</p>"+ke("resume","Resume","action")+ke("map","World map","secondary")+ke("reset","Reset car","secondary")+(ge.event?ke("retry","Restart race","secondary")+ke("event-1","Leave race & free roam","secondary"):ke("events","Street races","secondary"))+ke("options","Settings","secondary")+ke("exit","Back to menu","secondary"),"pause");hi("Paused","<p>"+tn[Vs].name+" &nbsp; / &nbsp; "+In(ge.state.distance)+"</p>"+ke("resume","Resume","action")+ke("options","Settings","secondary")+ke("controls","Controls","secondary")+(lt?ke("bank","End run & collect "+fs(ge.state.money)+" CR","secondary"):ke("retry","Restart race","secondary")+ke("exit","Quit race","secondary")),"pause")}}function al(){lr(),Gr(),Ri=!1,Dh=performance.now()}function ug(i=!1){if(Lh)return;if(Lh=!0,Ri=!0,lr(),sr(null),Je)return Uy();let e=ge.state,t=ce.total;if(ce.total+=e.distance,ce.money+=e.money,!lt&&e.place===1&&Ly(zt?"street":"circuit",zt?Kn:Ei),zt){ce.streetTimes[Kn]=Math.min(e.clock,ce.streetTimes[Kn]||1/0),ls(),hi(["","Victory","2nd place","3rd place","4th place"][e.place],"<p>"+ge.event.name+" \xB7 "+nt[ce.id].name+"</p>"+At("Race time",Xi(e.clock))+At("Best time",Xi(ce.streetTimes[Kn]))+At("Credits earned",hs(e.money))+At("Balance",hs(ce.money))+ke("event-1",Qo("Keep exploring"),"action")+ke("retry","Race again","secondary")+ke("exit","Back to menu","secondary"),"results"),Bs(820,.32);return}lt?ce.best=Math.max(e.distance,ce.best):ce.times[Ei]=Math.min(e.clock,ce.times[Ei]||1/0),ls();let n=tn.filter((s,r)=>el[r]>t&&el[r]<=ce.total).map(s=>'<p class="good">Unlocked \xB7 '+s.name+"</p>").join("");hi(lt?i?"Run complete":"Breakdown":["","Victory","2nd place","3rd place","4th place","5th place","6th place"][e.place],"<p>"+tn[Vs].name+" \xB7 "+nt[ce.id].name+"</p>"+At("Distance",In(e.distance))+(lt?At("Close passes",e.bonus/120)+At("Best run",In(ce.best)):At("Race time",Xi(e.clock))+At("Fastest lap",Xi(Math.min(...e.lapTimes)))+At("Best time",Xi(ce.times[Ei])))+At("Credits earned",hs(e.money))+At("Balance",hs(ce.money))+n+ke("retry",Qo(lt?"Drive again":"Race again"),"action")+ke("exit","Back to menu","secondary"),"results"),Bs(820,.32)}function fg(){if(Vn.hidden=!1,Vn.style.boxShadow="none",Vn.className=ce.touch?"touch":"",Vn.innerHTML=`
 <div class="topleft"><div class="label">${lt?"Distance":"Position"}</div><div id="rank" class="num"></div><div class="metric accent" id="lap"></div></div>
 <div class="topright"><div class="label">${lt?"Run earnings":"Race time"}</div><div class="num" id="clock"></div><div class="metric" id="region"></div></div>
 <div class="viewtools row">${ke("pause","\u2161","icon",'aria-label="Pause"')}${ke("camera","\u25C9","icon",'aria-label="Camera"')}</div>
 <div class="center"><div id="cue"></div><div id="message"></div></div>
 <div class="bottomleft">${lt?"":'<canvas id="map" width=320 height=320></canvas>'}</div>
 <div class="bottomright"><div id="slideReadout"></div>${ge.car.tank?'<div id="charge"><span>N\u2082O</span><i><b></b></i><strong></strong></div>':""}<div class="cluster"><div class="dial"><span id="gear"></span><div class="big" id="speed"></div><span>KM/H</span></div><div class="rev"><div id="rpm"></div></div><div class="revLabel"><span>${tr(ge.car)?"MOTOR":"RPM \xD7 1000"}</span><b id="revNum"></b></div></div><div class="label" id="condition" style="margin-top:.75em"></div></div>`,us.hidden=!ce.touch,zt&&(Vn.classList.add("open"),Vn.querySelector(".topleft .label").textContent=ge.event?"Position":"Free roam",Vn.querySelector(".topright .label").textContent=ge.event?"Race time":"Distance",Vn.querySelector(".viewtools").insertAdjacentHTML("beforeend",ke("map","Map","streetBtn")+(ge.event?"":ke("street","Races","streetBtn"))+ke("reset","\u21BB","icon",'aria-label="Reset car"')),St("map").width=St("map").height=360),Je){let i=Je.format==="rush";Vn.querySelector(".topleft .label").textContent=i?"Gates":lt?"To finish":"Position",Vn.querySelector(".topright .label").textContent=i||lt?"Time left":"Race time"}us.innerHTML='<div class="row"><button data-key="left">\u25C0</button><button data-key="right">\u25B6</button></div><div class="row">'+(ge.car.tank?'<button data-key="nitro">N\u2082O</button>':"")+'<button data-key="hand">DRIFT</button><button data-key="brake">BRAKE</button><button data-key="gas">GAS</button></div>'}function bt(i,e){let t=St(i);t.textContent!==e&&(t.textContent=e)}function dg(i){let{left:e,notice:t,field:n}=ge.status(i),s=Je.format==="rush",r=Je.rivals===1?ge.opponents[0].s-i.s:null,o=r!=null?(r>0?"Behind ":"Ahead ")+Math.round(Math.abs(r))+" m":Je.knock?"Last out each lap":bh[Je.format];s||lt?(bt("clock",Xi(Math.max(0,e))),St("clock").style.color=e<6?"#ff754c":"",bt("region",Je.name),bt("rank",s?Math.min(i.gate-1,Je.street.gates.length-1)+" / "+(Je.street.gates.length-1):In(Math.max(0,Je.meters-i.distance))),bt("lap",s?"Checkpoint rush":Je.passes?"Passes "+i.bonus/120+" / "+Je.passes:"Car "+Math.ceil(i.condition*100)+"%")):(bt("rank",i.place+" / "+n),zt||bt("lap","Lap "+i.lap+" / "+Je.laps),bt("region",o)),bt("condition",lt?"Hits "+i.count+" / "+Je.impacts:i.count||i.reset?"Impacts "+i.count+" \xB7 Resets "+(i.reset||0):"Clean run"),i.clock<0?bt("message",lt?Je.passes?"Make "+Je.passes+" close passes":"Survive the traffic":s?"Gates add time":o):t&&!i.warn&&!St("message").textContent.startsWith("Brake")?bt("message",t):lt&&i.close&&i.smack<.27&&bt("message","Close pass")}function Vy(i){let e=i.v*3.6/ge.car.speed,t=tr(ge.car),n=t?me(e):.12+.88*me(e*5.65/cs.gear);St("rpm").style.clipPath="inset(0 "+(1-n)*100+"% 0 0)",bt("revNum",t?Math.round(100*n)+"%":(8*n).toFixed(1)),Mn.damage(i),Vn.style.boxShadow=i.smack>.04?"inset 0 0 9vw rgba(255,49,13,"+i.smack*.78+")":"none",bt("slideReadout",i.meters>2?"DRIFT  "+Math.floor(i.meters)+" M":"");let s=St("charge");s&&(s.querySelector("b").style.transform="scaleX("+i.nitro/ge.car.tank+")",s.querySelector("strong").textContent=i.nitro.toFixed(1)+"s",s.classList.toggle("burn",i.boost>.2))}function Hy(i,e){let t=i.clock,n=tr(ge.car)?"D":Math.min(6,1+Math.floor(5.65*e));bt("gear",String(n)),bt("speed",String(Math.round(i.v*3.6))),bt("rank",lt?In(i.distance):i.place+" / 6"),bt("lap",lt?"Car  "+Math.ceil(i.condition*100)+"%":"Lap "+i.lap+" / 2"),St("lap").style.color=lt&&i.condition<.35?"#ff6440":"",bt("region",tn[Vs].name),bt("clock",lt?fs(i.money)+" CR":Xi(Math.max(0,t))),bt("condition",lt?i.count+" impacts":In(i.distance));let s=t<0?Math.ceil(-t):t<.78?"GO":"";s!==ul&&(s&&Bs(s==="GO"?960:540,.23),ul=s,bt("cue",String(s)));let r=t<-.1?ce.touch?"Hold gas to launch":"Accelerate  \xB7  W / \u2191 / RT":t<Md?tn[Vs].name:i.smack>.27?"Impact":i.close?"Close pass   +120 CR":i.warn?i.warn>0?"Brake   \u21B1":"\u21B0   Brake":"";bt("message",r),St("message").style.color=i.warn||i.smack>.27?"#ff6544":"",lt||ag(St("map"),Ei,i),Je&&dg(i)}function Gy(i){let e=ge.state,t=ge.event,n=e.v*3.6/ge.car.speed,{p:s,nav:r}=vd(Hn,Mn,Wr,ce.cam,i,rr,cs),o=yn.update(Hn,s,e.s,e.x,e.s,rr,e.braking);yd(e,i,Mn.root,!1,0,yn.rain,cs.kick),og(yn.scene,Hn,o,e.v,ce.quality,yn.rain,rr),bt("gear",e.reverse?"R":tr(ge.car)?"D":String(Math.min(6,1+Math.floor(5.65*n)))),bt("speed",String(Math.round(e.v*3.6))),bt("rank",t?e.place+" / 4":Bo(e).name),bt("lap",t?"Gate "+Math.min(e.gate,t.gates.length-1)+" / "+(t.gates.length-1):ge.target()?"To "+ge.target().name:["North","NE","East","SE","South","SW","West","NW"][Tt(Math.round(e.h*4/je),8)]),bt("clock",t?Xi(Math.max(0,e.clock)):In(e.distance)),bt("region",t?t.name:"Open world"),bt("condition",ce.touch?"Hold brake to reverse":"M Map \xB7 R Reset");let a=t?e.clock<0?Math.ceil(-e.clock):e.clock<.69?"GO":"":"";a!==ul&&(a&&Bs(810,.12),bt("cue",String(a)),ul=a),e.gate!==fd&&(Bs(980,.09),fd=e.gate);let c=t?-1:lg();t||(Vn.querySelector("[data-do=street]").textContent=c<0?"Races":"Start race");let l=t?e.clock<0?"Follow the blue gates":r:c>=0?(ce.touch?"Start race":"E to race")+" \xB7 "+Cn[c].name:r||(e.clock<6?ce.touch?"Map for routes \xB7 Races for events":"M  Map   \xB7   E  Street races   \xB7   Hold S to reverse":"");!t&&ge.target()&&Wt(e,ge.target())<14&&(Zn("Arrived \xB7 "+ge.target().name),ge.setGoal(null)),bt("message",l),St("message").style.color=l.startsWith("Brake")?"#ff845a":"",ld(St("map"),ge,t),Je&&dg(e)}var cs;function Wy(i,e){let t=cs,n=Math.min(6,1+Math.floor(i.v*3.6/ge.car.speed*5.65));n>t.gear&&!tr(ge.car)&&i.accel>0&&(t.kick=1);let s=ge.car.response||1;for(let r=e;r>0;r-=.01){let o=Math.min(r,.01);t.rollV+=o*(184*s*(i.turn*.061/s-t.roll)-19*t.rollV),t.pitchV+=o*(196*s*(me(i.accel*.005,-.061,.047)/s-t.pitch)-18*t.pitchV),t.roll+=o*t.rollV,t.pitch+=o*t.pitchV}Mn.body.rotation.z=t.roll,Mn.body.rotation.x=t.pitch,Mn.body.position.y=.005*Math.sin(i.distance*1.75)*me(i.v/18)-.016*t.kick,t.gear=n,t.kick*=Math.exp(-e*12),t.load=tt(t.load,me(i.accel/10,-1,1),1-Math.exp(-e*6)),t.sway=tt(t.sway,i.turn*me(i.v/22),1-Math.exp(-e*5)),t.speed=tt(t.speed,me(i.v/69),1-Math.exp(-e*5)),t.lag=.55*t.load-.16*t.kick,t.fov=13*t.speed+4.5*i.boost-.76*t.kick}function pg(i){if(!yn)return;if(Wy(ge.state,i),Vy(ge.state),zt)return Gy(i);let e=ge.state,t=e.v*3.6/ge.car.speed,n=ge.path,s=lt?Tt(e.s,Wo):e.s,r=n.at(s,e.x);Qa(Mn.root,r,.012,e.yaw),Mn.tail.emissive.setRGB(e.braking?9:2.5,e.braking?.106:.012,.01);for(let m of Mn.wheels)m.rotation.order="YXZ",m.rotation.x-=e.v*i/ge.car.z[9],m.position.z<0&&(m.rotation.y=-e.wheelAngle);for(let[m,p]of ge.opponents.entries()){let M=Wr[m],y=ge.gap(p);if(M.root.visible=!p.out&&y>-11&&y<(ce.quality?355:205),!M.root.visible)continue;let b=n.at(s+y,p.x);Qa(M.root,b,.011,(p.yaw||0)+Math.atan2(p.lat,p.v+5)),M.tail.emissive.setRGB(p.braking?7:1.62,p.braking?.09:.009,.015);for(let A of M.wheels)A.rotation.x-=i*p.v/nt[p.id].z[9]}let o=ce.cam,a=o===2,c=o===1,l=e.smack*.102,h=a?-1.03:(c?8.35:6.47)+cs.lag;Eh=tt(Eh,e.yaw,1-Math.exp(-i*6.4)),Rh=tt(Rh,e.x,1-Math.exp(-i*13));let u=me(Eh*.56,-.28,.28),f=n.at(s-h*Math.cos(u),me(Rh-.39*cs.sway-h*Math.sin(u),-n.width+.35,n.width-.35)),d=12+t*4,g=n.at(s+d,e.x+d*Math.sin(u)*.68);if(a){let m=r.h+e.yaw;f={x:r.x+Math.sin(m),y:r.y+r.g,z:r.z-Math.cos(m)},g={x:f.x+18*Math.sin(m),y:f.y+18*r.g,z:f.z-18*Math.cos(m)}}Hn.position.set(f.x+l*Math.sin(rr*119),f.y+(a?ge.car.z[4]-.129:c?3.48:2.49)+l*Math.cos(rr*121),f.z),Hn.lookAt(g.x,g.y+(a?.49:.31),g.z),Hn.rotateZ(-cs.sway*.031),Hn.fov=(a?68:c?65:59)+cs.fov+me(1.27-Hn.aspect)*21,Hn.updateProjectionMatrix();let x=yn.update(Hn,r,s,e.x,e.s,rr,e.braking,e.yaw);yd({...e,s},i,Mn.root,lt,Wo,yn.rain,cs.kick),og(yn.scene,Hn,x,e.v,ce.quality,yn.rain,rr),Hy(e,t)}var Nh=new Set,fl=new Map;function lr(){Wi=null,Nh.clear(),fl.clear(),us.querySelectorAll(".held").forEach(i=>i.classList.remove("held"))}jo.addEventListener("pointerdown",i=>{ge||qt||Wi||!i.isPrimary||i.button!==0||(Wi={id:i.pointerId,x:i.clientX,y:i.clientY},jo.setPointerCapture(i.pointerId))});jo.addEventListener("pointermove",i=>{if(Wi?.id!==i.pointerId||qt||ge)return;let e=me(6.6/innerWidth,.003,.009);hl.spin((Wi.x-i.clientX)*e,(i.clientY-Wi.y)*e*.54),Wi.x=i.clientX,Wi.y=i.clientY,Jo=!0});jo.onpointerup=jo.onpointercancel=jo.onlostpointercapture=i=>{Wi?.id===i.pointerId&&(Wi=null)};us.addEventListener("pointerdown",i=>{let e=i.target.closest("[data-key]");e&&(sl(ce.sound),e.setPointerCapture(i.pointerId),fl.set(i.pointerId,e),e.classList.add("held"),i.preventDefault())});function Xy(i){let e=fl.get(i.pointerId);e&&e.classList.remove("held"),fl.delete(i.pointerId)}us.onlostpointercapture=us.onpointerup=us.onpointercancel=Xy;window.oncontextmenu=i=>i.preventDefault();function sg(i=1){let e=Array.from((qt?cl:Ih).querySelectorAll("button:enabled"));if(e.length){if(Gi<0&&i===0){let t=e.findIndex(n=>n.dataset.do==="start"||n.classList.contains("action"));Gi=Math.max(0,t)}else Gi=Tt(Gi+i,e.length);e.forEach((t,n)=>t.classList.toggle("focused",n===Gi)),e[Gi].scrollIntoView({block:"nearest"}),i===0&&e[Gi].click()}}function md(i){if(or.hidden){if(i==="Escape"||i==="KeyP"){qt?hn("close"):ge?hn("pause"):Ai!=="drive"&&hn("drive");return}if(!qt&&ge){i==="KeyV"&&hn("camera"),zt&&i==="KeyM"&&hn("map"),zt&&i==="KeyR"&&hn("reset"),zt&&!ge.event&&(i==="KeyE"||i==="Enter")&&hn("street");return}if(qt==="career"&&["ArrowLeft","ArrowRight","ArrowDown","ArrowUp"].includes(i)){let e={ArrowLeft:-6,ArrowRight:6,ArrowDown:1,ArrowUp:-1}[i],t=Math.abs(e)===6?me(zs.chapter+Math.sign(e),0,5)*6+zs.slot:zs.chapter*6+Tt(zs.slot+e,6);ll(as[t]);return}if(i==="Enter"){qt==="career"?hn("careerStart"):sg(0);return}!qt&&i==="KeyK"&&hn("career"),!qt&&i==="KeyC"&&hn("controls"),["ArrowRight","ArrowLeft"].includes(i)&&Ai==="garage"&&!qt?hn(i==="ArrowRight"?"next":"prev"):["ArrowDown","ArrowUp","ArrowRight","ArrowLeft"].includes(i)&&sg(i==="ArrowDown"||i==="ArrowRight"?1:-1)}}window.addEventListener("keydown",i=>{if(i.target.matches?.("input,select")&&i.code!=="Escape"){i.code==="Enter"&&i.target.id==="query"&&St("inventory").querySelector("button")?.click();return}i.metaKey||i.ctrlKey||i.altKey||(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter"].includes(i.code)&&i.preventDefault(),i.repeat||(Nh.add(i.code),md(i.code)))});window.addEventListener("keyup",i=>Nh.delete(i.code));window.addEventListener("blur",()=>{lr(),ge&&!Ri&&Uh()});document.addEventListener("visibilitychange",()=>{document.hidden&&ge&&!Ri&&Uh()});var rg=[];function qy(i){let e=Array.from(navigator.getGamepads?.()||[]).find(o=>o?.connected),t=e?.axes[0]||0,n=o=>e?.buttons[o]?.value||0,s=[n(9),n(1),n(3),n(0),n(12),n(13),n(14),n(15),n(4),n(5)];s.forEach((o,a)=>{if(!(!o||rg[a])){if(a>=8&&qt==="career"){md(a===8?"ArrowLeft":"ArrowRight");return}if(a>=8&&!qt&&!ge){hn(["drive","garage","parts","career"][Tt(["drive","garage","parts","career"].indexOf(Ai)+(a===9?1:-1),4)]);return}if(zt&&ge&&!qt&&a===4)hn("map");else if(zt&&ge&&!qt&&a===5)hn("reset");else if(a===0&&ge&&qt==="pause")hn("resume");else if(a===0&&!ge&&!qt)hn("start");else{if(a===1&&ge&&!qt)return;md(["KeyP","Escape","KeyV","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"][a])}}}),rg=s,e&&!Wi&&!ge&&!qt&&Math.abs(e.axes[2])>.23&&(hl.spin(-e.axes[2]*2.16*i,0),Jo=!0);let r=(...o)=>o.some(a=>Nh.has(a)||Array.from(fl.values()).some(c=>c.dataset.key===a));return{nitro:r("ShiftLeft","ShiftRight","nitro")||n(5)>.3,gas:r("KeyW","ArrowUp","gas")?1:n(7),brake:r("KeyS","ArrowDown","brake")?1:n(6),hand:r("Space","hand")||n(2)>.3,turn:r("KeyA","ArrowLeft","left")?-1:r("KeyD","ArrowRight","right")?1:Math.sign(t)*me((Math.abs(t)-.076)/.924)**1.12}}function mg(i){let e=me((i-Dh)/1e3,0,.1);Dh=i,rr+=e;let t=qy(e);if(ge&&!Ri){for(let s=e;s>0;s-=1/120)ge.step(Math.min(1/120,s),t);Vs!==ge.zone()&&(Vs=ge.zone(),Md=ge.state.clock+2.4),pg(e);let n=ge.state;sr(n,n.v*3.6/ge.car.speed,t.gas,ge.car),(Je?ge.result().done:n.done)&&ug()}else!ge&&or.hidden&&Jo&&(Jo=hl.render(e,innerWidth/innerHeight,Ai));requestAnimationFrame(mg)}Ja(ce.id).then(()=>{kn(),or.hidden=!0,requestAnimationFrame(mg)}).catch(i=>{loading.textContent="Model loading failed. Open in a recent Chrome, Edge or Safari. "+i.message,console.error(i)});})();
