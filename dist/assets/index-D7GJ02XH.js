(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $a="174",dd=0,Ml=1,ud=2,uh=1,fh=2,kn=3,tn=0,qe=1,Oe=2,ni=0,$i=1,Br=2,vl=3,yl=4,fd=5,Si=100,pd=101,md=102,gd=103,xd=104,_d=200,Md=201,vd=202,yd=203,Qo=204,ta=205,Sd=206,bd=207,Td=208,wd=209,Ed=210,Ad=211,Rd=212,Cd=213,Pd=214,ea=0,na=1,ia=2,ts=3,sa=4,ra=5,oa=6,aa=7,ja=0,Id=1,Dd=2,ii=0,Ld=1,Nd=2,Ud=3,Fd=4,Od=5,Bd=6,zd=7,Sl="attached",kd="detached",ph=300,es=301,ns=302,la=303,ca=304,Kr=306,Ye=1e3,hn=1001,zr=1002,He=1003,mh=1004,Ps=1005,Ge=1006,wr=1007,Vn=1008,An=1009,gh=1010,xh=1011,Fs=1012,Za=1013,Ti=1014,Mn=1015,Hs=1016,Ja=1017,Qa=1018,is=1020,_h=35902,Mh=1021,vh=1022,en=1023,yh=1024,Sh=1025,ji=1026,ss=1027,tl=1028,el=1029,bh=1030,nl=1031,il=1033,Er=33776,Ar=33777,Rr=33778,Cr=33779,ha=35840,da=35841,ua=35842,fa=35843,pa=36196,ma=37492,ga=37496,xa=37808,_a=37809,Ma=37810,va=37811,ya=37812,Sa=37813,ba=37814,Ta=37815,wa=37816,Ea=37817,Aa=37818,Ra=37819,Ca=37820,Pa=37821,Pr=36492,Ia=36494,Da=36495,Th=36283,La=36284,Na=36285,Ua=36286,Os=2300,Bs=2301,oo=2302,bl=2400,Tl=2401,wl=2402,Gd=2500,Hd=0,wh=1,Fa=2,Vd=3200,Wd=3201,sl=0,Xd=1,Hn="",se="srgb",Ve="srgb-linear",kr="linear",pe="srgb",Ei=7680,El=519,qd=512,Yd=513,Kd=514,Eh=515,$d=516,jd=517,Zd=518,Jd=519,Oa=35044,Al="300 es",Wn=2e3,Gr=2001;class hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rl=1234567;const Ds=Math.PI/180,rs=180/Math.PI;function vn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[r&255]+Ne[r>>8&255]+Ne[r>>16&255]+Ne[r>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Jt(r,t,e){return Math.max(t,Math.min(e,r))}function rl(r,t){return(r%t+t)%t}function Qd(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function tu(r,t,e){return r!==t?(e-r)/(t-r):0}function Ls(r,t,e){return(1-e)*r+e*t}function eu(r,t,e,n){return Ls(r,t,1-Math.exp(-e*n))}function nu(r,t=1){return t-Math.abs(rl(r,t*2)-t)}function iu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function su(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function ru(r,t){return r+Math.floor(Math.random()*(t-r+1))}function ou(r,t){return r+Math.random()*(t-r)}function au(r){return r*(.5-Math.random())}function lu(r){r!==void 0&&(Rl=r);let t=Rl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cu(r){return r*Ds}function hu(r){return r*rs}function du(r){return(r&r-1)===0&&r!==0}function uu(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function fu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function pu(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),d=s((t-n)/2),u=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*d,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _n(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function de(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const mu={DEG2RAD:Ds,RAD2DEG:rs,generateUUID:vn,clamp:Jt,euclideanModulo:rl,mapLinear:Qd,inverseLerp:tu,lerp:Ls,damp:eu,pingpong:nu,smoothstep:iu,smootherstep:su,randInt:ru,randFloat:ou,randFloatSpread:au,seededRandom:lu,degToRad:cu,radToDeg:hu,isPowerOfTwo:du,ceilPowerOfTwo:uu,floorPowerOfTwo:fu,setQuaternionFromProperEuler:pu,normalize:de,denormalize:_n};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,i,s,o,a,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],M=i[1],v=i[4],x=i[7],T=i[2],R=i[5],b=i[8];return s[0]=o*_+a*M+l*T,s[3]=o*m+a*v+l*R,s[6]=o*p+a*x+l*b,s[1]=c*_+h*M+d*T,s[4]=c*m+h*v+d*R,s[7]=c*p+h*x+d*b,s[2]=u*_+f*M+g*T,s[5]=u*m+f*v+g*R,s[8]=u*p+f*x+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ao.makeScale(t,e)),this}rotate(t){return this.premultiply(ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ao=new Kt;function Ah(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function zs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function gu(){const r=zs("canvas");return r.style.display="block",r}const Cl={};function Mi(r){r in Cl||(Cl[r]=!0,console.warn(r))}function xu(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function _u(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mu(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Pl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vu(){const r={enabled:!0,workingColorSpace:Ve,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pe&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?kr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ve]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:Pl,fromXYZ:Il,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:se},outputColorSpaceConfig:{drawingBufferColorSpace:se}},[se]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Pl,fromXYZ:Il,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:se}}}),r}const ee=vu();function Xn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Zi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ai;class yu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=zs("canvas")),Ai.width=t.width,Ai.height=t.height;const n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Xn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Su=0;class ol{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(lo(i[o].image)):s.push(lo(i[o]))}else s=lo(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function lo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?yu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bu=0;class Ee extends hs{constructor(t=Ee.DEFAULT_IMAGE,e=Ee.DEFAULT_MAPPING,n=hn,i=hn,s=Ge,o=Vn,a=en,l=An,c=Ee.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=vn(),this.name="",this.source=new ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ye:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ye:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ee.DEFAULT_IMAGE=null;Ee.DEFAULT_MAPPING=ph;Ee.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,i=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,x=(f+1)/2,T=(p+1)/2,R=(h+u)/4,b=(d+_)/4,w=(g+m)/4;return v>x&&v>T?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=R/n,s=b/n):x>T?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=R/i,s=w/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=b/s,i=w/s),this.set(n,i,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tu extends hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ee(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ol(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends Tu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rh extends Ee{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wu extends Ee{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const T=Math.sqrt(v),R=Math.atan2(T,p*M);m=Math.sin(m*R)/T,a=Math.sin(a*R)/T}const x=a*M;if(l=l*m+u*x,c=c*m+f*x,h=h*m+g*x,d=d*m+_*x,m===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return co.copy(this).projectOnVector(t),this.sub(co)}reflect(t){return this.sub(co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const co=new U,Dl=new oi;class yn{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mn):mn.fromBufferAttribute(s,o),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),Xs.subVectors(this.max,xs),Ri.subVectors(t.a,xs),Ci.subVectors(t.b,xs),Pi.subVectors(t.c,xs),qn.subVectors(Ci,Ri),Yn.subVectors(Pi,Ci),ui.subVectors(Ri,Pi);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-ui.z,ui.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,ui.z,0,-ui.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-ui.y,ui.x,0];return!ho(e,Ri,Ci,Pi,Xs)||(e=[1,0,0,0,1,0,0,0,1],!ho(e,Ri,Ci,Pi,Xs))?!1:(qs.crossVectors(qn,Yn),e=[qs.x,qs.y,qs.z],ho(e,Ri,Ci,Pi,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Nn=[new U,new U,new U,new U,new U,new U,new U,new U],mn=new U,Ws=new yn,Ri=new U,Ci=new U,Pi=new U,qn=new U,Yn=new U,ui=new U,xs=new U,Xs=new U,qs=new U,fi=new U;function ho(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){fi.fromArray(r,s);const a=i.x*Math.abs(fi.x)+i.y*Math.abs(fi.y)+i.z*Math.abs(fi.z),l=t.dot(fi),c=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Eu=new yn,_s=new U,uo=new U;class Rn{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Eu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);const e=_s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(_s,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(uo)),this.expandByPoint(_s.copy(t.center).sub(uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new U,fo=new U,Ys=new U,Kn=new U,po=new U,Ks=new U,mo=new U;class $r{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){fo.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(fo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ys),a=Kn.dot(this.direction),l=-Kn.dot(Ys),c=Kn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(fo).addScaledVector(Ys,u),f}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),i=Un.dot(Un)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,i,s){po.subVectors(e,t),Ks.subVectors(n,t),mo.crossVectors(po,Ks);let o=this.direction.dot(mo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,t);const l=a*this.direction.dot(Ks.crossVectors(Kn,Ks));if(l<0)return null;const c=a*this.direction.dot(po.cross(Kn));if(c<0||l+c>o)return null;const h=-a*Kn.dot(mo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(t,e,n,i,s,o,a,l,c,h,d,u,f,g,_,m){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,d,u,f,g,_,m)}set(t,e,n,i,s,o,a,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ii.setFromMatrixColumn(t,0).length(),s=1/Ii.setFromMatrixColumn(t,1).length(),o=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Au,t,Ru)}lookAt(t,e,n){const i=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),$n.crossVectors(n,Ze),$n.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),$n.crossVectors(n,Ze)),$n.normalize(),$s.crossVectors(Ze,$n),i[0]=$n.x,i[4]=$s.x,i[8]=Ze.x,i[1]=$n.y,i[5]=$s.y,i[9]=Ze.y,i[2]=$n.z,i[6]=$s.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],v=n[7],x=n[11],T=n[15],R=i[0],b=i[4],w=i[8],S=i[12],y=i[1],C=i[5],D=i[9],I=i[13],F=i[2],G=i[6],k=i[10],W=i[14],z=i[3],$=i[7],et=i[11],lt=i[15];return s[0]=o*R+a*y+l*F+c*z,s[4]=o*b+a*C+l*G+c*$,s[8]=o*w+a*D+l*k+c*et,s[12]=o*S+a*I+l*W+c*lt,s[1]=h*R+d*y+u*F+f*z,s[5]=h*b+d*C+u*G+f*$,s[9]=h*w+d*D+u*k+f*et,s[13]=h*S+d*I+u*W+f*lt,s[2]=g*R+_*y+m*F+p*z,s[6]=g*b+_*C+m*G+p*$,s[10]=g*w+_*D+m*k+p*et,s[14]=g*S+_*I+m*W+p*lt,s[3]=M*R+v*y+x*F+T*z,s[7]=M*b+v*C+x*G+T*$,s[11]=M*w+v*D+x*k+T*et,s[15]=M*S+v*I+x*W+T*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*f-n*l*f)+_*(+e*l*f-e*c*u+s*o*u-i*o*f+i*c*h-s*l*h)+m*(+e*c*d-e*a*f-s*o*d+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*d+e*a*u+i*o*d-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=d*m*c-_*u*c+_*l*f-a*m*f-d*l*p+a*u*p,v=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,x=h*_*c-g*d*c+g*a*f-o*_*f-h*a*p+o*d*p,T=g*d*l-h*_*l-g*a*u+o*_*u+h*a*m-o*d*m,R=e*M+n*v+i*x+s*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/R;return t[0]=M*b,t[1]=(_*u*s-d*m*s-_*i*f+n*m*f+d*i*p-n*u*p)*b,t[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*b,t[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*f-n*l*f)*b,t[4]=v*b,t[5]=(h*m*s-g*u*s+g*i*f-e*m*f-h*i*p+e*u*p)*b,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*b,t[7]=(o*u*s-h*l*s+h*i*c-e*u*c-o*i*f+e*l*f)*b,t[8]=x*b,t[9]=(g*d*s-h*_*s-g*n*f+e*_*f+h*n*p-e*d*p)*b,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*p+e*a*p)*b,t[11]=(h*a*s-o*d*s-h*n*c+e*d*c+o*n*f-e*a*f)*b,t[12]=T*b,t[13]=(h*_*i-g*d*i+g*n*u-e*_*u-h*n*m+e*d*m)*b,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*b,t[15]=(o*d*i-h*a*i+h*n*l-e*d*l-o*n*u+e*a*u)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,g=s*d,_=o*h,m=o*d,p=a*d,M=l*c,v=l*h,x=l*d,T=n.x,R=n.y,b=n.z;return i[0]=(1-(_+p))*T,i[1]=(f+x)*T,i[2]=(g-v)*T,i[3]=0,i[4]=(f-x)*R,i[5]=(1-(u+p))*R,i[6]=(m+M)*R,i[7]=0,i[8]=(g+v)*b,i[9]=(m-M)*b,i[10]=(1-(u+_))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ii.set(i[0],i[1],i[2]).length();const o=Ii.set(i[4],i[5],i[6]).length(),a=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],gn.copy(this);const c=1/s,h=1/o,d=1/a;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,e.setFromRotationMatrix(gn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Wn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(a===Wn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Gr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Wn){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(o-s),u=(e+t)*c,f=(n+i)*h;let g,_;if(a===Wn)g=(o+s)*d,_=-2*d;else if(a===Gr)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ii=new U,gn=new Yt,Au=new U(0,0,0),Ru=new U(1,1,1),$n=new U,$s=new U,Ze=new U,Ll=new Yt,Nl=new oi;class Sn{constructor(t=0,e=0,n=0,i=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class Ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cu=0;const Ul=new U,Di=new oi,Fn=new Yt,js=new U,Ms=new U,Pu=new U,Iu=new oi,Fl=new U(1,0,0),Ol=new U(0,1,0),Bl=new U(0,0,1),zl={type:"added"},Du={type:"removed"},Li={type:"childadded",child:null},go={type:"childremoved",child:null};class ge extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new U,e=new Sn,n=new oi,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Kt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(Fl,t)}rotateY(t){return this.rotateOnAxis(Ol,t)}rotateZ(t){return this.rotateOnAxis(Bl,t)}translateOnAxis(t,e){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fl,t)}translateY(t){return this.translateOnAxis(Ol,t)}translateZ(t){return this.translateOnAxis(Bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?js.copy(t):js.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ms,js,this.up):Fn.lookAt(js,Ms,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(Fn),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zl),Li.child=t,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Du),go.child=t,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zl),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ge.DEFAULT_UP=new U(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new U,On=new U,xo=new U,Bn=new U,Ni=new U,Ui=new U,kl=new U,_o=new U,Mo=new U,vo=new U,yo=new le,So=new le,bo=new le;class cn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xn.subVectors(t,e),i.cross(xn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){xn.subVectors(i,e),On.subVectors(n,e),xo.subVectors(t,e);const o=xn.dot(xn),a=xn.dot(On),l=xn.dot(xo),c=On.dot(On),h=On.dot(xo),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return yo.setScalar(0),So.setScalar(0),bo.setScalar(0),yo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,n),bo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(yo,s.x),o.addScaledVector(So,s.y),o.addScaledVector(bo,s.z),o}static isFrontFacing(t,e,n,i){return xn.subVectors(n,e),On.subVectors(t,e),xn.cross(On).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),xn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Ni.subVectors(i,n),Ui.subVectors(s,n),_o.subVectors(t,n);const l=Ni.dot(_o),c=Ui.dot(_o);if(l<=0&&c<=0)return e.copy(n);Mo.subVectors(t,i);const h=Ni.dot(Mo),d=Ui.dot(Mo);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ni,o);vo.subVectors(t,s);const f=Ni.dot(vo),g=Ui.dot(vo);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ui,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return kl.subVectors(s,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(kl,a);const p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(Ni,o).addScaledVector(Ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function To(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=rl(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=To(o,s,t+1/3),this.g=To(o,s,t),this.b=To(o,s,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=se){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=se){const n=Ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=se){return ee.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Jt(Ue.r*255,0,255))*65536+Math.round(Jt(Ue.g*255,0,255))*256+Math.round(Jt(Ue.b*255,0,255))}getHexString(t=se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,i=Ue.g,s=Ue.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=se){ee.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,i=Ue.b;return t!==se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Zs);const n=Ls(jn.h,Zs.h,e),i=Ls(jn.s,Zs.s,e),s=Ls(jn.l,Zs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Ot;Ot.NAMES=Ph;let Lu=0;class dn extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=$i,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=ta,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class me extends dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new U,Js=new kt;let Nu=0;class be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oa,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Js.fromBufferAttribute(this,e),Js.applyMatrix3(t),this.setXY(e,Js.x,Js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oa&&(t.usage=this.usage),t}}class Ih extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Dh extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Wt extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Uu=0;const on=new Yt,wo=new ge,Fi=new U,Je=new yn,vs=new yn,Ce=new U;class fe extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ah(t)?Dh:Ih)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return wo.lookAt(t),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Je.setFromBufferAttribute(s),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(Je.min,vs.min),Je.expandByPoint(Ce),Ce.addVectors(Je.max,vs.max),Je.expandByPoint(Ce)):(Je.expandByPoint(vs.min),Je.expandByPoint(vs.max))}Je.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ce.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ce));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(Fi.fromBufferAttribute(t,c),Ce.add(Fi)),i=Math.max(i,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new U,l[w]=new U;const c=new U,h=new U,d=new U,u=new kt,f=new kt,g=new kt,_=new U,m=new U;function p(w,S,y){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),u.fromBufferAttribute(s,w),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[w].add(_),a[S].add(_),a[y].add(_),l[w].add(m),l[S].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,S=M.length;w<S;++w){const y=M[w],C=y.start,D=y.count;for(let I=C,F=C+D;I<F;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const v=new U,x=new U,T=new U,R=new U;function b(w){T.fromBufferAttribute(i,w),R.copy(T);const S=a[w];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(R,S);const C=x.dot(l[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,C)}for(let w=0,S=M.length;w<S;++w){const y=M[w],C=y.start,D=y.count;for(let I=C,F=C+D;I<F;I+=3)b(t.getX(I+0)),b(t.getX(I+1)),b(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new U,s=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new be(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gl=new Yt,pi=new $r,Qs=new Rn,Hl=new U,tr=new U,er=new U,nr=new U,Eo=new U,ir=new U,Vl=new U,sr=new U;class rt extends ge{constructor(t=new fe,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){ir.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(Eo.fromBufferAttribute(d,t),o?ir.addScaledVector(Eo,h):ir.addScaledVector(Eo.sub(e),h))}e.add(ir)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(s),pi.copy(t.ray).recast(t.near),!(Qs.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Qs,Hl)===null||pi.origin.distanceToSquared(Hl)>(t.far-t.near)**2))&&(Gl.copy(s).invert(),pi.copy(t.ray).applyMatrix4(Gl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,T=v;x<T;x+=3){const R=a.getX(x),b=a.getX(x+1),w=a.getX(x+2);i=rr(this,p,t,n,c,h,d,R,b,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);i=rr(this,o,t,n,c,h,d,M,v,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,T=v;x<T;x+=3){const R=x,b=x+1,w=x+2;i=rr(this,p,t,n,c,h,d,R,b,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,v=m+1,x=m+2;i=rr(this,o,t,n,c,h,d,M,v,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Fu(r,t,e,n,i,s,o,a){let l;if(t.side===qe?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===tn,a),l===null)return null;sr.copy(a),sr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(sr);return c<e.near||c>e.far?null:{distance:c,point:sr.clone(),object:r}}function rr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,tr),r.getVertexPosition(l,er),r.getVertexPosition(c,nr);const h=Fu(r,t,e,n,tr,er,nr,Vl);if(h){const d=new U;cn.getBarycoord(Vl,tr,er,nr,d),i&&(h.uv=cn.getInterpolatedAttribute(i,a,l,c,d,new kt)),s&&(h.uv1=cn.getInterpolatedAttribute(s,a,l,c,d,new kt)),o&&(h.normal=cn.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new U,materialIndex:0};cn.getNormal(tr,er,nr,u.normal),h.face=u,h.barycoord=d}return h}class qt extends fe{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2));function g(_,m,p,M,v,x,T,R,b,w,S){const y=x/b,C=T/w,D=x/2,I=T/2,F=R/2,G=b+1,k=w+1;let W=0,z=0;const $=new U;for(let et=0;et<k;et++){const lt=et*C-I;for(let ht=0;ht<G;ht++){const Rt=ht*y-D;$[_]=Rt*M,$[m]=lt*v,$[p]=F,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[p]=R>0?1:-1,h.push($.x,$.y,$.z),d.push(ht/b),d.push(1-et/w),W+=1}}for(let et=0;et<w;et++)for(let lt=0;lt<b;lt++){const ht=u+lt+G*et,Rt=u+lt+G*(et+1),Y=u+(lt+1)+G*(et+1),nt=u+(lt+1)+G*et;l.push(ht,Rt,nt),l.push(Rt,Y,nt),z+=6}a.addGroup(f,z,S),f+=z,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function os(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ke(r){const t={};for(let e=0;e<r.length;e++){const n=os(r[e]);for(const i in n)t[i]=n[i]}return t}function Ou(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Lh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Bu={clone:os,merge:ke};var zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Ou(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Nh extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new U,Wl=new kt,Xl=new kt;class Fe extends Nh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Wl,Xl),e.subVectors(Xl,Wl)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oi=-90,Bi=1;class Gu extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Fe(Oi,Bi,t,e);i.layers=this.layers,this.add(i);const s=new Fe(Oi,Bi,t,e);s.layers=this.layers,this.add(s);const o=new Fe(Oi,Bi,t,e);o.layers=this.layers,this.add(o);const a=new Fe(Oi,Bi,t,e);a.layers=this.layers,this.add(a);const l=new Fe(Oi,Bi,t,e);l.layers=this.layers,this.add(l);const c=new Fe(Oi,Bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Uh extends Ee{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hu extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Uh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ge}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qt(5,5,5),s=new ri({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ni});s.uniforms.tEquirect.value=e;const o=new rt(i,s),a=e.minFilter;return e.minFilter===Vn&&(e.minFilter=Ge),new Gu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class ae extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vu={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class al{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new al(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wu extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Fh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oa,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new U;class ks{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ks(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Oh extends dn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zi;const ys=new U,ki=new U,Gi=new U,Hi=new kt,Ss=new kt,Bh=new Yt,or=new U,bs=new U,ar=new U,ql=new kt,Ro=new kt,Yl=new kt;class Xu extends ge{constructor(t=new Oh){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fh(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new ks(n,3,0,!1)),zi.setAttribute("uv",new ks(n,2,3,!1))}this.geometry=zi,this.material=t,this.center=new kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ki.setFromMatrixScale(this.matrixWorld),Bh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ki.multiplyScalar(-Gi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;lr(or.set(-.5,-.5,0),Gi,o,ki,i,s),lr(bs.set(.5,-.5,0),Gi,o,ki,i,s),lr(ar.set(.5,.5,0),Gi,o,ki,i,s),ql.set(0,0),Ro.set(1,0),Yl.set(1,1);let a=t.ray.intersectTriangle(or,bs,ar,!1,ys);if(a===null&&(lr(bs.set(-.5,.5,0),Gi,o,ki,i,s),Ro.set(0,1),a=t.ray.intersectTriangle(or,ar,bs,!1,ys),a===null))return;const l=t.ray.origin.distanceTo(ys);l<t.near||l>t.far||e.push({distance:l,point:ys.clone(),uv:cn.getInterpolation(ys,or,bs,ar,ql,Ro,Yl,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function lr(r,t,e,n,i,s){Hi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Ss.x=s*Hi.x-i*Hi.y,Ss.y=i*Hi.x+s*Hi.y):Ss.copy(Hi),r.copy(t),r.x+=Ss.x,r.y+=Ss.y,r.applyMatrix4(Bh)}const Kl=new U,$l=new le,jl=new le,qu=new U,Zl=new Yt,cr=new U,Co=new Rn,Jl=new Yt,Po=new $r;class Yu extends rt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sl,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new yn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cr),this.boundingBox.expandByPoint(cr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cr),this.boundingSphere.expandByPoint(cr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),t.ray.intersectsSphere(Co)!==!1&&(Jl.copy(i).invert(),Po.copy(t.ray).applyMatrix4(Jl),!(this.boundingBox!==null&&Po.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Po)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Sl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;$l.fromBufferAttribute(i.attributes.skinIndex,t),jl.fromBufferAttribute(i.attributes.skinWeight,t),Kl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=jl.getComponent(s);if(o!==0){const a=$l.getComponent(s);Zl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(qu.copy(Kl).applyMatrix4(Zl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class zh extends ge{constructor(){super(),this.isBone=!0,this.type="Bone"}}class kh extends Ee{constructor(t=null,e=1,n=1,i,s,o,a,l,c=He,h=He,d,u){super(null,o,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ql=new Yt,Ku=new Yt;class ll{constructor(t=[],e=[]){this.uuid=vn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:Ku;Ql.multiplyMatrices(a,e[s]),Ql.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ll(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new kh(e,t,t,en,Mn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new zh),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Ba extends be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vi=new Yt,tc=new Yt,hr=[],ec=new yn,$u=new Yt,Ts=new rt,ws=new Rn;class Ir extends rt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$u)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),ec.copy(t.boundingBox).applyMatrix4(Vi),this.boundingBox.union(ec)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),ws.copy(t.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Vi),tc.multiplyMatrices(n,Vi),Ts.matrixWorld=tc,Ts.raycast(t,hr);for(let o=0,a=hr.length;o<a;o++){const l=hr[o];l.instanceId=s,l.object=this,e.push(l)}hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kh(new Float32Array(i*this.count),i,this.count,tl,Mn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Io=new U,ju=new U,Zu=new Kt;class vi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Io.subVectors(n,e).cross(ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Io),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zu.getNormalMatrix(t),i=this.coplanarPoint(Io).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new Rn,dr=new U;class cl{constructor(t=new vi,e=new vi,n=new vi,i=new vi,s=new vi,o=new vi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],M=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,u-c,m-f,x-p).normalize(),n[1].setComponents(l+s,u+c,m+f,x+p).normalize(),n[2].setComponents(l+o,u+h,m+g,x+M).normalize(),n[3].setComponents(l-o,u-h,m-g,x-M).normalize(),n[4].setComponents(l-a,u-d,m-_,x-v).normalize(),e===Wn)n[5].setComponents(l+a,u+d,m+_,x+v).normalize();else if(e===Gr)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(dr.x=i.normal.x>0?t.max.x:t.min.x,dr.y=i.normal.y>0?t.max.y:t.min.y,dr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class jr extends dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Hr=new U,Vr=new U,nc=new Yt,Es=new $r,ur=new Rn,Do=new U,ic=new U;class Zr extends ge{constructor(t=new fe,e=new jr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Hr.fromBufferAttribute(e,i-1),Vr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Hr.distanceTo(Vr);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(i),ur.radius+=s,t.ray.intersectsSphere(ur)===!1)return;nc.copy(i).invert(),Es.copy(t.ray).applyMatrix4(nc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),M=h.getX(_+1),v=fr(this,t,Es,l,p,M,_);v&&e.push(v)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=fr(this,t,Es,l,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=fr(this,t,Es,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=fr(this,t,Es,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function fr(r,t,e,n,i,s,o){const a=r.geometry.attributes.position;if(Hr.fromBufferAttribute(a,i),Vr.fromBufferAttribute(a,s),e.distanceSqToSegment(Hr,Vr,Do,ic)>n)return;Do.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Do);if(!(c<t.near||c>t.far))return{distance:c,point:ic.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const sc=new U,rc=new U;class Gh extends Zr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)sc.fromBufferAttribute(e,i),rc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sc.distanceTo(rc);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ju extends Zr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Hh extends dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const oc=new Yt,za=new $r,pr=new Rn,mr=new U;class Qu extends ge{constructor(t=new fe,e=new Hh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(i),pr.radius+=s,t.ray.intersectsSphere(pr)===!1)return;oc.copy(i).invert(),za.copy(t.ray).applyMatrix4(oc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,_=f;g<_;g++){const m=c.getX(g);mr.fromBufferAttribute(d,m),ac(mr,m,l,i,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,_=f;g<_;g++)mr.fromBufferAttribute(d,g),ac(mr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ac(r,t,e,n,i,s,o){const a=za.distanceSqToPoint(r);if(a<e){const l=new U;za.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ke extends Ee{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vh extends Ee{constructor(t,e,n,i,s,o,a,l,c,h=ji){if(h!==ji&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ji&&(n=Ti),n===void 0&&h===ss&&(n=is),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ol(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hl extends fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new U,h=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wn extends fe{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function M(){const x=new U,T=new U;let R=0;const b=(e-t)/n;for(let w=0;w<=s;w++){const S=[],y=w/s,C=y*(e-t)+t;for(let D=0;D<=i;D++){const I=D/i,F=I*l+a,G=Math.sin(F),k=Math.cos(F);T.x=C*G,T.y=-y*n+m,T.z=C*k,d.push(T.x,T.y,T.z),x.set(G,b,k).normalize(),u.push(x.x,x.y,x.z),f.push(I,1-y),S.push(g++)}_.push(S)}for(let w=0;w<i;w++)for(let S=0;S<s;S++){const y=_[S][w],C=_[S+1][w],D=_[S+1][w+1],I=_[S][w+1];(t>0||S!==0)&&(h.push(y,C,I),R+=3),(e>0||S!==s-1)&&(h.push(C,D,I),R+=3)}c.addGroup(p,R,0),p+=R}function v(x){const T=g,R=new kt,b=new U;let w=0;const S=x===!0?t:e,y=x===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;const C=g;for(let D=0;D<=i;D++){const F=D/i*l+a,G=Math.cos(F),k=Math.sin(F);b.x=S*k,b.y=m*y,b.z=S*G,d.push(b.x,b.y,b.z),u.push(0,y,0),R.x=G*.5+.5,R.y=k*.5*y+.5,f.push(R.x,R.y),g++}for(let D=0;D<i;D++){const I=T+D,F=C+D;x===!0?h.push(F,F+1,I):h.push(F+1,F,I),w+=3}c.addGroup(p,w,x===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dl extends fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(s.slice(),3)),this.setAttribute("uv",new Wt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new U,x=new U,T=new U;for(let R=0;R<e.length;R+=3)f(e[R+0],v),f(e[R+1],x),f(e[R+2],T),l(v,x,T,M)}function l(M,v,x,T){const R=T+1,b=[];for(let w=0;w<=R;w++){b[w]=[];const S=M.clone().lerp(x,w/R),y=v.clone().lerp(x,w/R),C=R-w;for(let D=0;D<=C;D++)D===0&&w===R?b[w][D]=S:b[w][D]=S.clone().lerp(y,D/C)}for(let w=0;w<R;w++)for(let S=0;S<2*(R-w)-1;S++){const y=Math.floor(S/2);S%2===0?(u(b[w][y+1]),u(b[w+1][y]),u(b[w][y])):(u(b[w][y+1]),u(b[w+1][y+1]),u(b[w+1][y]))}}function c(M){const v=new U;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(M),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function h(){const M=new U;for(let v=0;v<s.length;v+=3){M.x=s[v+0],M.y=s[v+1],M.z=s[v+2];const x=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(x,1-T)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){const v=o[M+0],x=o[M+2],T=o[M+4],R=Math.max(v,x,T),b=Math.min(v,x,T);R>.9&&b<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function f(M,v){const x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const M=new U,v=new U,x=new U,T=new U,R=new kt,b=new kt,w=new kt;for(let S=0,y=0;S<s.length;S+=9,y+=6){M.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),R.set(o[y+0],o[y+1]),b.set(o[y+2],o[y+3]),w.set(o[y+4],o[y+5]),T.copy(M).add(v).add(x).divideScalar(3);const C=m(T);_(R,y+0,M,C),_(b,y+2,v,C),_(w,y+4,x,C)}}function _(M,v,x,T){T<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dl(t.vertices,t.indices,t.radius,t.details)}}class Jr extends dl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jr(t.radius,t.detail)}}class Pe extends fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const M=p*u-o;for(let v=0;v<c;v++){const x=v*d-s;g.push(x,-M,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const v=M+c*p,x=M+c*(p+1),T=M+1+c*(p+1),R=M+1+c*p;f.push(v,x,R),f.push(x,T,R)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.width,t.height,t.widthSegments,t.heightSegments)}}class ul extends fe{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new U,g=new kt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const M=p+m,v=M,x=M+n+1,T=M+n+2,R=M+1;a.push(v,x,R),a.push(x,T,R)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Gs extends fe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new U,u=new U,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const R=T/e;d.x=-t*Math.cos(i+R*s)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(i+R*s)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(R+x,1-v),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=h[p][M+1],x=h[p][M],T=h[p+1][M],R=h[p+1][M+1];(p!==0||o>0)&&f.push(v,x,R),(p!==n-1||l<Math.PI)&&f.push(x,T,R)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fl extends fe{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new U,d=new U,u=new U;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,M=(i+1)*f+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qr extends dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cn extends Qr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ut extends dn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tf extends dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ef extends dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function gr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function nf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function sf(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function lc(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function Wh(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class Vs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class rf extends Vs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tl:s=t,a=2*e-n;break;case wl:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:o=t,l=2*n-e;break;case wl:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,v=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let T=0;T!==a;++T)s[T]=p*o[h+T]+M*o[c+T]+v*o[l+T]+x*o[d+T];return s}}class of extends Vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}}class af extends Vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Pn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new af(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new of(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Os:e=this.InterpolantFactoryMethodDiscrete;break;case Bs:e=this.InterpolantFactoryMethodLinear;break;case oo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return Bs;case this.InterpolantFactoryMethodSmooth:return oo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&nf(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oo,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){const _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Bs;class ds extends Pn{constructor(t,e,n){super(t,e,n)}}ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Os;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;class Xh extends Pn{}Xh.prototype.ValueTypeName="color";class as extends Pn{}as.prototype.ValueTypeName="number";class lf extends Vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)oi.slerpFlat(s,0,o,c-a,o,c,l);return s}}class ls extends Pn{InterpolantFactoryMethodLinear(t){return new lf(this.times,this.values,this.getValueSize(),t)}}ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;class us extends Pn{constructor(t,e,n){super(t,e,n)}}us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Os;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;class cs extends Pn{}cs.prototype.ValueTypeName="vector";class cf{constructor(t="",e=-1,n=[],i=Gd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=vn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(df(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(Pn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=sf(l);l=lc(l,1,h),c=lc(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new as(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,g,_){if(f.length!==0){const m=[],p=[];Wh(f,m,p,g),m.length!==0&&_.push(new d(u,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let d=0;d<c.length;d++){const u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let _=0;_<u[g].morphTargets.length;_++)f[u[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let M=0;M!==u[g].morphTargets.length;++M){const v=u[g];m.push(v.time),p.push(v.morphTarget===_?1:0)}i.push(new as(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{const f=".bones["+e[d].name+"]";n(cs,f+".position",u,"pos",i),n(ls,f+".quaternion",u,"rot",i),n(cs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function hf(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return as;case"vector":case"vector2":case"vector3":case"vector4":return cs;case"color":return Xh;case"quaternion":return ls;case"bool":case"boolean":return ds;case"string":return us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function df(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=hf(r.type);if(r.times===void 0){const e=[],n=[];Wh(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const ei={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class uf{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const ff=new uf;class fs{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}fs.DEFAULT_MATERIAL_NAME="__DEFAULT";const zn={};class pf extends Error{constructor(t,e){super(t),this.response=e}}class qh extends fs{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=ei.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(zn[t]!==void 0){zn[t].push({onLoad:e,onProgress:n,onError:i});return}zn[t]=[],zn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=zn[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){M();function M(){d.read().then(({done:v,value:x})=>{if(v)p.close();else{_+=x.byteLength;const T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let R=0,b=h.length;R<b;R++){const w=h[R];w.onProgress&&w.onProgress(T)}p.enqueue(x),M()}},v=>{p.error(v)})}}});return new Response(m)}else throw new pf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ei.add(t,c);const h=zn[t];delete zn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=zn[t];if(h===void 0)throw this.manager.itemError(t),c;delete zn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class mf extends fs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=ei.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=zs("img");function l(){h(),ei.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(d){h(),i&&i(d),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Yh extends fs{constructor(t){super(t)}load(t,e,n,i){const s=new Ee,o=new mf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class to extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class gf extends to{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Lo=new Yt,cc=new U,hc=new U;class pl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(cc),hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hc),e.updateMatrixWorld(),Lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class xf extends pl{constructor(){super(new Fe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=rs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Kh extends to{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new xf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const dc=new Yt,As=new U,No=new U;class _f extends pl{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),As.setFromMatrixPosition(t.matrixWorld),n.position.copy(As),No.copy(n.position),No.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(No),n.updateMatrixWorld(),i.makeTranslation(-As.x,-As.y,-As.z),dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc)}}class Mf extends to{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _f}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class eo extends Nh{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class vf extends pl{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $h extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new vf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ns{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class yf extends fs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=ei.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ei.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),ei.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});ei.add(t,l),s.manager.itemStart(t)}}class Sf extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const ml="\\[\\]\\.:\\/",bf=new RegExp("["+ml+"]","g"),gl="[^"+ml+"]",Tf="[^"+ml.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",gl),Ef=/(WCOD+)?/.source.replace("WCOD",Tf),Af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gl),Rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gl),Cf=new RegExp("^"+wf+Ef+Af+Rf+"$"),Pf=["material","materials","bones","map"];class If{constructor(t,e,n){const i=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ue{constructor(t,e,n){this.path=e,this.parsedPath=n||ue.parseTrackName(e),this.node=ue.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ue.Composite(t,e,n):new ue(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bf,"")}static parseTrackName(t){const e=Cf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Pf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=ue.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ue.Composite=If;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function uc(r,t,e,n){const i=Df(n);switch(e){case Mh:return r*t;case yh:return r*t;case Sh:return r*t*2;case tl:return r*t/i.components*i.byteLength;case el:return r*t/i.components*i.byteLength;case bh:return r*t*2/i.components*i.byteLength;case nl:return r*t*2/i.components*i.byteLength;case vh:return r*t*3/i.components*i.byteLength;case en:return r*t*4/i.components*i.byteLength;case il:return r*t*4/i.components*i.byteLength;case Er:case Ar:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Cr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case da:case fa:return Math.max(r,16)*Math.max(t,8)/4;case ha:case ua:return Math.max(r,8)*Math.max(t,8)/2;case pa:case ma:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ga:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case va:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ba:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case wa:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ra:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Pr:case Ia:case Da:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Th:case La:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Na:case Ua:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Df(r){switch(r){case An:case gh:return{byteLength:1,components:1};case Fs:case xh:case Hs:return{byteLength:2,components:1};case Ja:case Qa:return{byteLength:2,components:4};case Ti:case Za:case Mn:return{byteLength:4,components:1};case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$a}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$a);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Lf(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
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
#endif`,Ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rp=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yp=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Ap=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cp=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ip=`PhysicalMaterial material;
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
#endif`,Dp=`struct PhysicalMaterial {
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
}`,Lp=`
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kp=`#ifdef USE_MAP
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kp=`#ifdef USE_MORPHNORMALS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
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
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rm=`#ifdef USE_CLEARCOATMAP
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
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,km=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,Jm=`#define MATCAP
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
}`,Qm=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,ng=`#define PHONG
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
}`,ig=`#define STANDARD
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
}`,sg=`#define STANDARD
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
}`,rg=`#define TOON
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
}`,ag=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,ug=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Nf,alphahash_pars_fragment:Uf,alphamap_fragment:Ff,alphamap_pars_fragment:Of,alphatest_fragment:Bf,alphatest_pars_fragment:zf,aomap_fragment:kf,aomap_pars_fragment:Gf,batching_pars_vertex:Hf,batching_vertex:Vf,begin_vertex:Wf,beginnormal_vertex:Xf,bsdfs:qf,iridescence_fragment:Yf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:Jf,color_fragment:Qf,color_pars_fragment:tp,color_pars_vertex:ep,color_vertex:np,common:ip,cube_uv_reflection_fragment:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:op,displacementmap_vertex:ap,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:dp,envmap_fragment:up,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Ep,envmap_vertex:gp,fog_vertex:xp,fog_pars_vertex:_p,fog_fragment:Mp,fog_pars_fragment:vp,gradientmap_pars_fragment:yp,lightmap_pars_fragment:Sp,lights_lambert_fragment:bp,lights_lambert_pars_fragment:Tp,lights_pars_begin:wp,lights_toon_fragment:Ap,lights_toon_pars_fragment:Rp,lights_phong_fragment:Cp,lights_phong_pars_fragment:Pp,lights_physical_fragment:Ip,lights_physical_pars_fragment:Dp,lights_fragment_begin:Lp,lights_fragment_maps:Np,lights_fragment_end:Up,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:zp,map_fragment:kp,map_pars_fragment:Gp,map_particle_fragment:Hp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Wp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:qp,morphcolor_vertex:Yp,morphnormal_vertex:Kp,morphtarget_pars_vertex:$p,morphtarget_vertex:jp,normal_fragment_begin:Zp,normal_fragment_maps:Jp,normal_pars_fragment:Qp,normal_pars_vertex:tm,normal_vertex:em,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:sm,clearcoat_pars_fragment:rm,iridescence_pars_fragment:om,opaque_fragment:am,packing:lm,premultiplied_alpha_fragment:cm,project_vertex:hm,dithering_fragment:dm,dithering_pars_fragment:um,roughnessmap_fragment:fm,roughnessmap_pars_fragment:pm,shadowmap_pars_fragment:mm,shadowmap_pars_vertex:gm,shadowmap_vertex:xm,shadowmask_pars_fragment:_m,skinbase_vertex:Mm,skinning_pars_vertex:vm,skinning_vertex:ym,skinnormal_vertex:Sm,specularmap_fragment:bm,specularmap_pars_fragment:Tm,tonemapping_fragment:wm,tonemapping_pars_fragment:Em,transmission_fragment:Am,transmission_pars_fragment:Rm,uv_pars_fragment:Cm,uv_pars_vertex:Pm,uv_vertex:Im,worldpos_vertex:Dm,background_vert:Lm,background_frag:Nm,backgroundCube_vert:Um,backgroundCube_frag:Fm,cube_vert:Om,cube_frag:Bm,depth_vert:zm,depth_frag:km,distanceRGBA_vert:Gm,distanceRGBA_frag:Hm,equirect_vert:Vm,equirect_frag:Wm,linedashed_vert:Xm,linedashed_frag:qm,meshbasic_vert:Ym,meshbasic_frag:Km,meshlambert_vert:$m,meshlambert_frag:jm,meshmatcap_vert:Zm,meshmatcap_frag:Jm,meshnormal_vert:Qm,meshnormal_frag:tg,meshphong_vert:eg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:og,points_vert:ag,points_frag:lg,shadow_vert:cg,shadow_frag:hg,sprite_vert:dg,sprite_frag:ug},xt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Tn={basic:{uniforms:ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ke([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ke([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ke([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ke([xt.points,xt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ke([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ke([xt.common,xt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ke([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ke([xt.sprite,xt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:ke([xt.common,xt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:ke([xt.lights,xt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Tn.physical={uniforms:ke([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const xr={r:0,b:0,g:0},gi=new Sn,fg=new Yt;function pg(r,t,e,n,i,s,o){const a=new Ot(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const T=g(v);T===null?p(a,l):T&&T.isColor&&(p(T,1),x=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Kr)?(h===void 0&&(h=new rt(new qt(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:os(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),gi.copy(x.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(gi)),h.material.toneMapped=ee.getTransfer(T.colorSpace)!==pe,(d!==T||u!==T.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=T,u=T.version,f=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new rt(new Pe(2,2),new ri({name:"BackgroundMaterial",uniforms:os(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ee.getTransfer(T.colorSpace)!==pe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||u!==T.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=T,u=T.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(xr,Lh(r)),n.buffers.color.setClear(xr.r,xr.g,xr.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:_,addToRenderList:m,dispose:M}}function mg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,o=!1;function a(y,C,D,I,F){let G=!1;const k=d(I,D,C);s!==k&&(s=k,c(s.object)),G=f(y,I,D,F),G&&g(y,I,D,F),F!==null&&t.update(F,r.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(y,C,D,I),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function d(y,C,D){const I=D.wireframe===!0;let F=n[y.id];F===void 0&&(F={},n[y.id]=F);let G=F[C.id];G===void 0&&(G={},F[C.id]=G);let k=G[I];return k===void 0&&(k=u(l()),G[I]=k),k}function u(y){const C=[],D=[],I=[];for(let F=0;F<e;F++)C[F]=0,D[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:I,object:y,attributes:{},index:null}}function f(y,C,D,I){const F=s.attributes,G=C.attributes;let k=0;const W=D.getAttributes();for(const z in W)if(W[z].location>=0){const et=F[z];let lt=G[z];if(lt===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;k++}return s.attributesNum!==k||s.index!==I}function g(y,C,D,I){const F={},G=C.attributes;let k=0;const W=D.getAttributes();for(const z in W)if(W[z].location>=0){let et=G[z];et===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(et=y.instanceColor));const lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),F[z]=lt,k++}s.attributes=F,s.attributesNum=k,s.index=I}function _(){const y=s.newAttributes;for(let C=0,D=y.length;C<D;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){const D=s.newAttributes,I=s.enabledAttributes,F=s.attributeDivisors;D[y]=1,I[y]===0&&(r.enableVertexAttribArray(y),I[y]=1),F[y]!==C&&(r.vertexAttribDivisor(y,C),F[y]=C)}function M(){const y=s.newAttributes,C=s.enabledAttributes;for(let D=0,I=C.length;D<I;D++)C[D]!==y[D]&&(r.disableVertexAttribArray(D),C[D]=0)}function v(y,C,D,I,F,G,k){k===!0?r.vertexAttribIPointer(y,C,D,F,G):r.vertexAttribPointer(y,C,D,I,F,G)}function x(y,C,D,I){_();const F=I.attributes,G=D.getAttributes(),k=C.defaultAttributeValues;for(const W in G){const z=G[W];if(z.location>=0){let $=F[W];if($===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),$!==void 0){const et=$.normalized,lt=$.itemSize,ht=t.get($);if(ht===void 0)continue;const Rt=ht.buffer,Y=ht.type,nt=ht.bytesPerElement,ut=Y===r.INT||Y===r.UNSIGNED_INT||$.gpuType===Za;if($.isInterleavedBufferAttribute){const st=$.data,J=st.stride,At=$.offset;if(st.isInstancedInterleavedBuffer){for(let St=0;St<z.locationSize;St++)p(z.location+St,st.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let St=0;St<z.locationSize;St++)m(z.location+St);r.bindBuffer(r.ARRAY_BUFFER,Rt);for(let St=0;St<z.locationSize;St++)v(z.location+St,lt/z.locationSize,Y,et,J*nt,(At+lt/z.locationSize*St)*nt,ut)}else{if($.isInstancedBufferAttribute){for(let st=0;st<z.locationSize;st++)p(z.location+st,$.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let st=0;st<z.locationSize;st++)m(z.location+st);r.bindBuffer(r.ARRAY_BUFFER,Rt);for(let st=0;st<z.locationSize;st++)v(z.location+st,lt/z.locationSize,Y,et,lt*nt,lt/z.locationSize*st*nt,ut)}}else if(k!==void 0){const et=k[W];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(z.location,et);break;case 3:r.vertexAttrib3fv(z.location,et);break;case 4:r.vertexAttrib4fv(z.location,et);break;default:r.vertexAttrib1fv(z.location,et)}}}}M()}function T(){w();for(const y in n){const C=n[y];for(const D in C){const I=C[D];for(const F in I)h(I[F].object),delete I[F];delete C[D]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const D in C){const I=C[D];for(const F in I)h(I[F].object),delete I[F];delete C[D]}delete n[y.id]}function b(y){for(const C in n){const D=n[C];if(D[y.id]===void 0)continue;const I=D[y.id];for(const F in I)h(I[F].object),delete I[F];delete D[y.id]}}function w(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function gg(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function xg(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==en&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const w=b===Hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==An&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Mn&&!w)}function l(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,R=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:T,maxSamples:R}}function _g(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new vi,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const M=s?0:n,v=M*4;let x=p.clippingState||null;l.value=x,x=h(g,u,v,f);for(let T=0;T!==v;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Mg(r){let t=new WeakMap;function e(o,a){return a===la?o.mapping=es:a===ca&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===la||a===ca)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Hu(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Ki=4,fc=[.125,.215,.35,.446,.526,.582],bi=20,Uo=new eo,pc=new Ot;let Fo=null,Oo=0,Bo=0,zo=!1;const yi=(1+Math.sqrt(5))/2,Wi=1/yi,mc=[new U(-yi,Wi,0),new U(yi,Wi,0),new U(-Wi,0,yi),new U(Wi,0,yi),new U(0,yi,-Wi),new U(0,yi,Wi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],vg=new U;class gc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:o=256,position:a=vg}=s;Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fo,Oo,Bo),this._renderer.xr.enabled=zo,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Hs,format:en,colorSpace:Ve,depthBuffer:!1},i=xc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yg(s)),this._blurMaterial=Sg(s,t,e)}return i}_compileMaterial(t){const e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,Uo)}_sceneToCubeUV(t,e,n,i,s){const l=new Fe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(pc),d.toneMapping=ii,d.autoClear=!1;const g=new me({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),_=new rt(new qt,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(pc),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const x=this._cubeSize;_r(i,v*x,M>2?x:0,x,x),d.setRenderTarget(i),m&&d.render(_,l),d.render(t,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===es||t.mapping===ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_c());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;_r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Uo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=mc[(i-s-1)%mc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new rt(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*bi-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):bi;m>bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const p=[];let M=0;for(let b=0;b<bi;++b){const w=b/_,S=Math.exp(-w*w/2);p.push(S),b===0?M+=S:b<m&&(M+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;const x=this._sizeLods[i],T=3*x*(i>v-Ki?i-v+Ki:0),R=4*(this._cubeSize-x);_r(e,T,R,3*x,2*x),l.setRenderTarget(e),l.render(d,Uo)}}function yg(r){const t=[],e=[],n=[];let i=r;const s=r-Ki+1+fc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Ki?l=fc[o-r+Ki-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let R=0;R<f;R++){const b=R%3*2/3-1,w=R>2?0:-1,S=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];M.set(S,_*g*R),v.set(u,m*g*R);const y=[R,R,R,R,R,R];x.set(y,p*g*R)}const T=new fe;T.setAttribute("position",new be(M,_)),T.setAttribute("uv",new be(v,m)),T.setAttribute("faceIndex",new be(x,p)),t.push(T),i>Ki&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xc(r,t,e){const n=new si(r,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Sg(r,t,e){const n=new Float32Array(bi),i=new U(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function _c(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Mc(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function xl(){return`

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
	`}function bg(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===la||l===ca,h=l===es||l===ns;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new gc(r)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new gc(r)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Tg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Mi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wg(r,t,e,n){const i={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)t.update(u[f],r.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let v=0,x=M.length;v<x;v+=3){const T=M[v+0],R=M[v+1],b=M[v+2];u.push(T,R,R,b,b,T)}}else if(g!==void 0){const M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const T=v+0,R=v+1,b=v+2;u.push(T,R,R,b,b,T)}}else return;const m=new(Ah(u)?Dh:Ih)(u,1);m.version=_;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Eg(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*o),e.update(f,n,1)}function c(u,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Ag(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rg(r,t,e){const n=new WeakMap,i=new le;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const b=new Float32Array(T*R*4*d),w=new Rh(b,T,R,d);w.type=Mn,w.needsUpdate=!0;const S=x*4;for(let C=0;C<d;C++){const D=p[C],I=M[C],F=v[C],G=T*R*4*C;for(let k=0;k<D.count;k++){const W=k*S;g===!0&&(i.fromBufferAttribute(D,k),b[G+W+0]=i.x,b[G+W+1]=i.y,b[G+W+2]=i.z,b[G+W+3]=0),_===!0&&(i.fromBufferAttribute(I,k),b[G+W+4]=i.x,b[G+W+5]=i.y,b[G+W+6]=i.z,b[G+W+7]=0),m===!0&&(i.fromBufferAttribute(F,k),b[G+W+8]=i.x,b[G+W+9]=i.y,b[G+W+10]=i.z,b[G+W+11]=F.itemSize===4?i.w:1)}}u={count:d,texture:w,size:new kt(T,R)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Cg(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Zh=new Ee,vc=new Vh(1,1),Jh=new Rh,Qh=new wu,td=new Uh,yc=[],Sc=[],bc=new Float32Array(16),Tc=new Float32Array(9),wc=new Float32Array(4);function ps(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=yc[i];if(s===void 0&&(s=new Float32Array(i),yc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ae(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Re(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function no(r,t){let e=Sc[t];e===void 0&&(e=new Int32Array(t),Sc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Pg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Ig(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;r.uniform2fv(this.addr,t),Re(e,t)}}function Dg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;r.uniform3fv(this.addr,t),Re(e,t)}}function Lg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;r.uniform4fv(this.addr,t),Re(e,t)}}function Ng(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;wc.set(n),r.uniformMatrix2fv(this.addr,!1,wc),Re(e,n)}}function Ug(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Tc.set(n),r.uniformMatrix3fv(this.addr,!1,Tc),Re(e,n)}}function Fg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;bc.set(n),r.uniformMatrix4fv(this.addr,!1,bc),Re(e,n)}}function Og(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Bg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;r.uniform2iv(this.addr,t),Re(e,t)}}function zg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;r.uniform3iv(this.addr,t),Re(e,t)}}function kg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;r.uniform4iv(this.addr,t),Re(e,t)}}function Gg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Hg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;r.uniform2uiv(this.addr,t),Re(e,t)}}function Vg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;r.uniform3uiv(this.addr,t),Re(e,t)}}function Wg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;r.uniform4uiv(this.addr,t),Re(e,t)}}function Xg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(vc.compareFunction=Eh,s=vc):s=Zh,e.setTexture2D(t||s,i)}function qg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Qh,i)}function Yg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||td,i)}function Kg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Jh,i)}function $g(r){switch(r){case 5126:return Pg;case 35664:return Ig;case 35665:return Dg;case 35666:return Lg;case 35674:return Ng;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return kg;case 5125:return Gg;case 36294:return Hg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Kg}}function jg(r,t){r.uniform1fv(this.addr,t)}function Zg(r,t){const e=ps(t,this.size,2);r.uniform2fv(this.addr,e)}function Jg(r,t){const e=ps(t,this.size,3);r.uniform3fv(this.addr,e)}function Qg(r,t){const e=ps(t,this.size,4);r.uniform4fv(this.addr,e)}function t0(r,t){const e=ps(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function e0(r,t){const e=ps(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function n0(r,t){const e=ps(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function i0(r,t){r.uniform1iv(this.addr,t)}function s0(r,t){r.uniform2iv(this.addr,t)}function r0(r,t){r.uniform3iv(this.addr,t)}function o0(r,t){r.uniform4iv(this.addr,t)}function a0(r,t){r.uniform1uiv(this.addr,t)}function l0(r,t){r.uniform2uiv(this.addr,t)}function c0(r,t){r.uniform3uiv(this.addr,t)}function h0(r,t){r.uniform4uiv(this.addr,t)}function d0(r,t,e){const n=this.cache,i=t.length,s=no(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Zh,s[o])}function u0(r,t,e){const n=this.cache,i=t.length,s=no(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Qh,s[o])}function f0(r,t,e){const n=this.cache,i=t.length,s=no(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||td,s[o])}function p0(r,t,e){const n=this.cache,i=t.length,s=no(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Jh,s[o])}function m0(r){switch(r){case 5126:return jg;case 35664:return Zg;case 35665:return Jg;case 35666:return Qg;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return o0;case 5125:return a0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}class g0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$g(e.type)}}class x0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m0(e.type)}}class _0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const ko=/(\w+)(\])?(\[|\.)?/g;function Ec(r,t){r.seq.push(t),r.map[t.id]=t}function M0(r,t,e){const n=r.name,i=n.length;for(ko.lastIndex=0;;){const s=ko.exec(n),o=ko.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ec(e,c===void 0?new g0(a,r,t):new x0(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new _0(a),Ec(e,d)),e=d}}}class Dr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);M0(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Ac(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const v0=37297;let y0=0;function S0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Rc=new Kt;function b0(r){ee._getMatrix(Rc,ee.workingColorSpace,r);const t=`mat3( ${Rc.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(r)){case kr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Cc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+S0(r.getShaderSource(t),o)}else return i}function T0(r,t){const e=b0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function w0(r,t){let e;switch(t){case Ld:e="Linear";break;case Nd:e="Reinhard";break;case Ud:e="Cineon";break;case Fd:e="ACESFilmic";break;case Bd:e="AgX";break;case zd:e="Neutral";break;case Od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mr=new U;function E0(){ee.getLuminanceCoefficients(Mr);const r=Mr.x.toFixed(4),t=Mr.y.toFixed(4),e=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function R0(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C0(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Is(r){return r!==""}function Pc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ic(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(r){return r.replace(P0,D0)}const I0=new Map;function D0(r,t){let e=$t[t];if(e===void 0){const n=I0.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ka(e)}const L0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(r){return r.replace(L0,N0)}function N0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Lc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function U0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===fh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function F0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case Kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function B0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ja:t="ENVMAP_BLENDING_MULTIPLY";break;case Id:t="ENVMAP_BLENDING_MIX";break;case Dd:t="ENVMAP_BLENDING_ADD";break}return t}function z0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function k0(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=U0(e),c=F0(e),h=O0(e),d=B0(e),u=z0(e),f=A0(e),g=R0(s),_=i.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(m=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[Lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?$t.tonemapping_pars_fragment:"",e.toneMapping!==ii?w0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,T0("linearToOutputTexel",e.outputColorSpace),E0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),o=ka(o),o=Pc(o,e),o=Ic(o,e),a=ka(a),a=Pc(a,e),a=Ic(a,e),o=Dc(o),a=Dc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+m+o,x=M+p+a,T=Ac(i,i.VERTEX_SHADER,v),R=Ac(i,i.FRAGMENT_SHADER,x);i.attachShader(_,T),i.attachShader(_,R),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function b(C){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(_).trim(),I=i.getShaderInfoLog(T).trim(),F=i.getShaderInfoLog(R).trim();let G=!0,k=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,T,R);else{const W=Cc(i,T,"vertex"),z=Cc(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+W+`
`+z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||F==="")&&(k=!1);k&&(C.diagnostics={runnable:G,programLog:D,vertexShader:{log:I,prefix:m},fragmentShader:{log:F,prefix:p}})}i.deleteShader(T),i.deleteShader(R),w=new Dr(i,_),S=C0(i,_)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,v0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=R,this}let G0=0;class H0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new V0(t),e.set(t,n)),n}}class V0{constructor(t){this.id=G0++,this.code=t,this.usedTimes=0}}function W0(r,t,e,n,i,s,o){const a=new Ch,l=new H0,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,D,I){const F=D.fog,G=I.geometry,k=S.isMeshStandardMaterial?D.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),z=W&&W.mapping===Kr?W.image.height:null,$=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,lt=et!==void 0?et.length:0;let ht=0;G.morphAttributes.position!==void 0&&(ht=1),G.morphAttributes.normal!==void 0&&(ht=2),G.morphAttributes.color!==void 0&&(ht=3);let Rt,Y,nt,ut;if($){const te=Tn[$];Rt=te.vertexShader,Y=te.fragmentShader}else Rt=S.vertexShader,Y=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),ut=l.getFragmentShaderID(S);const st=r.getRenderTarget(),J=r.state.buffers.depth.getReversed(),At=I.isInstancedMesh===!0,St=I.isBatchedMesh===!0,Gt=!!S.map,It=!!S.matcap,Bt=!!W,L=!!S.aoMap,xe=!!S.lightMap,Vt=!!S.bumpMap,at=!!S.normalMap,ot=!!S.displacementMap,Et=!!S.emissiveMap,_t=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,H=S.clearcoat>0,q=S.dispersion>0,Q=S.iridescence>0,j=S.sheen>0,Tt=S.transmission>0,ft=E&&!!S.anisotropyMap,Mt=H&&!!S.clearcoatMap,jt=H&&!!S.clearcoatNormalMap,it=H&&!!S.clearcoatRoughnessMap,vt=Q&&!!S.iridescenceMap,Ct=Q&&!!S.iridescenceThicknessMap,Dt=j&&!!S.sheenColorMap,yt=j&&!!S.sheenRoughnessMap,Xt=!!S.specularMap,Ft=!!S.specularColorMap,ne=!!S.specularIntensityMap,O=Tt&&!!S.transmissionMap,pt=Tt&&!!S.thicknessMap,K=!!S.gradientMap,Z=!!S.alphaMap,mt=S.alphaTest>0,dt=!!S.alphaHash,Pt=!!S.extensions;let oe=ii;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(oe=r.toneMapping);const Me={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:Rt,fragmentShader:Y,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:ut,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:St,batchingColor:St&&I._colorsTexture!==null,instancing:At,instancingColor:At&&I.instanceColor!==null,instancingMorph:At&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:st===null?r.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ve,alphaToCoverage:!!S.alphaToCoverage,map:Gt,matcap:It,envMap:Bt,envMapMode:Bt&&W.mapping,envMapCubeUVHeight:z,aoMap:L,lightMap:xe,bumpMap:Vt,normalMap:at,displacementMap:u&&ot,emissiveMap:Et,normalMapObjectSpace:at&&S.normalMapType===Xd,normalMapTangentSpace:at&&S.normalMapType===sl,metalnessMap:_t,roughnessMap:P,anisotropy:E,anisotropyMap:ft,clearcoat:H,clearcoatMap:Mt,clearcoatNormalMap:jt,clearcoatRoughnessMap:it,dispersion:q,iridescence:Q,iridescenceMap:vt,iridescenceThicknessMap:Ct,sheen:j,sheenColorMap:Dt,sheenRoughnessMap:yt,specularMap:Xt,specularColorMap:Ft,specularIntensityMap:ne,transmission:Tt,transmissionMap:O,thicknessMap:pt,gradientMap:K,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:mt,alphaHash:dt,combine:S.combine,mapUv:Gt&&_(S.map.channel),aoMapUv:L&&_(S.aoMap.channel),lightMapUv:xe&&_(S.lightMap.channel),bumpMapUv:Vt&&_(S.bumpMap.channel),normalMapUv:at&&_(S.normalMap.channel),displacementMapUv:ot&&_(S.displacementMap.channel),emissiveMapUv:Et&&_(S.emissiveMap.channel),metalnessMapUv:_t&&_(S.metalnessMap.channel),roughnessMapUv:P&&_(S.roughnessMap.channel),anisotropyMapUv:ft&&_(S.anisotropyMap.channel),clearcoatMapUv:Mt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:yt&&_(S.sheenRoughnessMap.channel),specularMapUv:Xt&&_(S.specularMap.channel),specularColorMapUv:Ft&&_(S.specularColorMap.channel),specularIntensityMapUv:ne&&_(S.specularIntensityMap.channel),transmissionMapUv:O&&_(S.transmissionMap.channel),thicknessMapUv:pt&&_(S.thicknessMap.channel),alphaMapUv:Z&&_(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(at||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(Gt||Z),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:J,skinning:I.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ht,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:oe,decodeVideoTexture:Gt&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:Et&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oe,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Pt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&S.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(y,S),v(y,S),y.push(r.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const y=g[S.type];let C;if(y){const D=Tn[y];C=Bu.clone(D.uniforms)}else C=S.uniforms;return C}function T(S,y){let C;for(let D=0,I=h.length;D<I;D++){const F=h[D];if(F.cacheKey===y){C=F,++C.usedTimes;break}}return C===void 0&&(C=new k0(r,y,S,s),h.push(C)),C}function R(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function b(S){l.remove(S)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:R,releaseShaderCache:b,programs:h,dispose:w}}function X0(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function q0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Nc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Uc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,g,_,m){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||q0),n.length>1&&n.sort(u||Nc),i.length>1&&i.sort(u||Nc)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Y0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Uc,r.set(n,[o])):i>=s.length?(o=new Uc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function K0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ot};break;case"SpotLight":e={position:new U,direction:new U,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function $0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let j0=0;function Z0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function J0(r){const t=new K0,e=$0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,s=new Yt,o=new Yt;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,v=0,x=0,T=0,R=0,b=0;c.sort(Z0);for(let S=0,y=c.length;S<y;S++){const C=c[S],D=C.color,I=C.intensity,F=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*I,d+=D.g*I,u+=D.b*I;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],I);b++}else if(C.isDirectionalLight){const k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,z=e.get(C);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=k,f++}else if(C.isSpotLight){const k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(D).multiplyScalar(I),k.distance=F,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[_]=k;const W=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,W.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[_]=W.matrix,C.castShadow){const z=e.get(C);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=G,x++}_++}else if(C.isRectAreaLight){const k=t.get(C);k.color.copy(D).multiplyScalar(I),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){const k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const W=C.shadow,z=e.get(C);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=k,g++}else if(C.isHemisphereLight){const k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(I),k.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[p]=k,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const w=n.hash;(w.directionalLength!==f||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==M||w.numPointShadows!==v||w.numSpotShadows!==x||w.numSpotMaps!==T||w.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=b,w.directionalLength=f,w.pointLength=g,w.spotLength=_,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=M,w.numPointShadows=v,w.numSpotShadows=x,w.numSpotMaps=T,w.numLightProbes=b,n.version=j0++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const v=c[p];if(v.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(v.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Fc(r){const t=new J0(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Q0(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Fc(r),t.set(i,[a])):s>=o.length?(a=new Fc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`;function nx(r,t,e){let n=new cl;const i=new kt,s=new kt,o=new le,a=new tf({depthPacking:Wd}),l=new ef,c={},h=e.maxTextureSize,d={[tn]:qe,[qe]:tn,[Oe]:Oe},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new fe;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new rt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let p=this.type;this.render=function(R,b,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=r.getRenderTarget(),y=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),D=r.state;D.setBlending(ni),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=p!==kn&&this.type===kn,F=p===kn&&this.type!==kn;for(let G=0,k=R.length;G<k;G++){const W=R[G],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const $=z.getFrameExtents();if(i.multiply($),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/$.x),i.x=s.x*$.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/$.y),i.y=s.y*$.y,z.mapSize.y=s.y)),z.map===null||I===!0||F===!0){const lt=this.type!==kn?{minFilter:He,magFilter:He}:{};z.map!==null&&z.map.dispose(),z.map=new si(i.x,i.y,lt),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();const et=z.getViewportCount();for(let lt=0;lt<et;lt++){const ht=z.getViewport(lt);o.set(s.x*ht.x,s.y*ht.y,s.x*ht.z,s.y*ht.w),D.viewport(o),z.updateMatrices(W,lt),n=z.getFrustum(),x(b,w,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===kn&&M(z,w),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,y,C)};function M(R,b){const w=t.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new si(i.x,i.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,r.setRenderTarget(R.mapPass),r.clear(),r.renderBufferDirect(b,null,w,u,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,r.setRenderTarget(R.map),r.clear(),r.renderBufferDirect(b,null,w,f,_,null)}function v(R,b,w,S){let y=null;const C=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)y=C;else if(y=w.isPointLight===!0?l:a,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const D=y.uuid,I=b.uuid;let F=c[D];F===void 0&&(F={},c[D]=F);let G=F[I];G===void 0&&(G=y.clone(),F[I]=G,b.addEventListener("dispose",T)),y=G}if(y.visible=b.visible,y.wireframe=b.wireframe,S===kn?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:d[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=r.properties.get(y);D.light=w}return y}function x(R,b,w,S,y){if(R.visible===!1)return;if(R.layers.test(b.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===kn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);const I=t.update(R),F=R.material;if(Array.isArray(F)){const G=I.groups;for(let k=0,W=G.length;k<W;k++){const z=G[k],$=F[z.materialIndex];if($&&$.visible){const et=v(R,$,S,y);R.onBeforeShadow(r,R,b,w,I,et,z),r.renderBufferDirect(w,null,I,et,R,z),R.onAfterShadow(r,R,b,w,I,et,z)}}}else if(F.visible){const G=v(R,F,S,y);R.onBeforeShadow(r,R,b,w,I,G,null),r.renderBufferDirect(w,null,I,G,R,null),R.onAfterShadow(r,R,b,w,I,G,null)}}const D=R.children;for(let I=0,F=D.length;I<F;I++)x(D[I],b,w,S,y)}function T(R){R.target.removeEventListener("dispose",T);for(const w in c){const S=c[w],y=R.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const ix={[ea]:na,[ia]:oa,[sa]:aa,[ts]:ra,[na]:ea,[oa]:ia,[aa]:sa,[ra]:ts};function sx(r,t){function e(){let O=!1;const pt=new le;let K=null;const Z=new le(0,0,0,0);return{setMask:function(mt){K!==mt&&!O&&(r.colorMask(mt,mt,mt,mt),K=mt)},setLocked:function(mt){O=mt},setClear:function(mt,dt,Pt,oe,Me){Me===!0&&(mt*=oe,dt*=oe,Pt*=oe),pt.set(mt,dt,Pt,oe),Z.equals(pt)===!1&&(r.clearColor(mt,dt,Pt,oe),Z.copy(pt))},reset:function(){O=!1,K=null,Z.set(-1,0,0,0)}}}function n(){let O=!1,pt=!1,K=null,Z=null,mt=null;return{setReversed:function(dt){if(pt!==dt){const Pt=t.get("EXT_clip_control");pt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);const oe=mt;mt=null,this.setClear(oe)}pt=dt},getReversed:function(){return pt},setTest:function(dt){dt?st(r.DEPTH_TEST):J(r.DEPTH_TEST)},setMask:function(dt){K!==dt&&!O&&(r.depthMask(dt),K=dt)},setFunc:function(dt){if(pt&&(dt=ix[dt]),Z!==dt){switch(dt){case ea:r.depthFunc(r.NEVER);break;case na:r.depthFunc(r.ALWAYS);break;case ia:r.depthFunc(r.LESS);break;case ts:r.depthFunc(r.LEQUAL);break;case sa:r.depthFunc(r.EQUAL);break;case ra:r.depthFunc(r.GEQUAL);break;case oa:r.depthFunc(r.GREATER);break;case aa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Z=dt}},setLocked:function(dt){O=dt},setClear:function(dt){mt!==dt&&(pt&&(dt=1-dt),r.clearDepth(dt),mt=dt)},reset:function(){O=!1,K=null,Z=null,mt=null,pt=!1}}}function i(){let O=!1,pt=null,K=null,Z=null,mt=null,dt=null,Pt=null,oe=null,Me=null;return{setTest:function(te){O||(te?st(r.STENCIL_TEST):J(r.STENCIL_TEST))},setMask:function(te){pt!==te&&!O&&(r.stencilMask(te),pt=te)},setFunc:function(te,De,Le){(K!==te||Z!==De||mt!==Le)&&(r.stencilFunc(te,De,Le),K=te,Z=De,mt=Le)},setOp:function(te,De,Le){(dt!==te||Pt!==De||oe!==Le)&&(r.stencilOp(te,De,Le),dt=te,Pt=De,oe=Le)},setLocked:function(te){O=te},setClear:function(te){Me!==te&&(r.clearStencil(te),Me=te)},reset:function(){O=!1,pt=null,K=null,Z=null,mt=null,dt=null,Pt=null,oe=null,Me=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,v=null,x=null,T=null,R=null,b=new Ot(0,0,0),w=0,S=!1,y=null,C=null,D=null,I=null,F=null;const G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,W=0;const z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=W>=2);let $=null,et={};const lt=r.getParameter(r.SCISSOR_BOX),ht=r.getParameter(r.VIEWPORT),Rt=new le().fromArray(lt),Y=new le().fromArray(ht);function nt(O,pt,K,Z){const mt=new Uint8Array(4),dt=r.createTexture();r.bindTexture(O,dt),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Pt=0;Pt<K;Pt++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(pt,0,r.RGBA,1,1,Z,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(pt+Pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return dt}const ut={};ut[r.TEXTURE_2D]=nt(r.TEXTURE_2D,r.TEXTURE_2D,1),ut[r.TEXTURE_CUBE_MAP]=nt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[r.TEXTURE_2D_ARRAY]=nt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ut[r.TEXTURE_3D]=nt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(r.DEPTH_TEST),o.setFunc(ts),Vt(!1),at(Ml),st(r.CULL_FACE),L(ni);function st(O){h[O]!==!0&&(r.enable(O),h[O]=!0)}function J(O){h[O]!==!1&&(r.disable(O),h[O]=!1)}function At(O,pt){return d[O]!==pt?(r.bindFramebuffer(O,pt),d[O]=pt,O===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=pt),O===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=pt),!0):!1}function St(O,pt){let K=f,Z=!1;if(O){K=u.get(pt),K===void 0&&(K=[],u.set(pt,K));const mt=O.textures;if(K.length!==mt.length||K[0]!==r.COLOR_ATTACHMENT0){for(let dt=0,Pt=mt.length;dt<Pt;dt++)K[dt]=r.COLOR_ATTACHMENT0+dt;K.length=mt.length,Z=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,Z=!0);Z&&r.drawBuffers(K)}function Gt(O){return g!==O?(r.useProgram(O),g=O,!0):!1}const It={[Si]:r.FUNC_ADD,[pd]:r.FUNC_SUBTRACT,[md]:r.FUNC_REVERSE_SUBTRACT};It[gd]=r.MIN,It[xd]=r.MAX;const Bt={[_d]:r.ZERO,[Md]:r.ONE,[vd]:r.SRC_COLOR,[Qo]:r.SRC_ALPHA,[Ed]:r.SRC_ALPHA_SATURATE,[Td]:r.DST_COLOR,[Sd]:r.DST_ALPHA,[yd]:r.ONE_MINUS_SRC_COLOR,[ta]:r.ONE_MINUS_SRC_ALPHA,[wd]:r.ONE_MINUS_DST_COLOR,[bd]:r.ONE_MINUS_DST_ALPHA,[Ad]:r.CONSTANT_COLOR,[Rd]:r.ONE_MINUS_CONSTANT_COLOR,[Cd]:r.CONSTANT_ALPHA,[Pd]:r.ONE_MINUS_CONSTANT_ALPHA};function L(O,pt,K,Z,mt,dt,Pt,oe,Me,te){if(O===ni){_===!0&&(J(r.BLEND),_=!1);return}if(_===!1&&(st(r.BLEND),_=!0),O!==fd){if(O!==m||te!==S){if((p!==Si||x!==Si)&&(r.blendEquation(r.FUNC_ADD),p=Si,x=Si),te)switch(O){case $i:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Br:r.blendFunc(r.ONE,r.ONE);break;case vl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case yl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case $i:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Br:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case vl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case yl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,v=null,T=null,R=null,b.set(0,0,0),w=0,m=O,S=te}return}mt=mt||pt,dt=dt||K,Pt=Pt||Z,(pt!==p||mt!==x)&&(r.blendEquationSeparate(It[pt],It[mt]),p=pt,x=mt),(K!==M||Z!==v||dt!==T||Pt!==R)&&(r.blendFuncSeparate(Bt[K],Bt[Z],Bt[dt],Bt[Pt]),M=K,v=Z,T=dt,R=Pt),(oe.equals(b)===!1||Me!==w)&&(r.blendColor(oe.r,oe.g,oe.b,Me),b.copy(oe),w=Me),m=O,S=!1}function xe(O,pt){O.side===Oe?J(r.CULL_FACE):st(r.CULL_FACE);let K=O.side===qe;pt&&(K=!K),Vt(K),O.blending===$i&&O.transparent===!1?L(ni):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Z=O.stencilWrite;a.setTest(Z),Z&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Et(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(r.SAMPLE_ALPHA_TO_COVERAGE):J(r.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(O){y!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),y=O)}function at(O){O!==dd?(st(r.CULL_FACE),O!==C&&(O===Ml?r.cullFace(r.BACK):O===ud?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):J(r.CULL_FACE),C=O}function ot(O){O!==D&&(k&&r.lineWidth(O),D=O)}function Et(O,pt,K){O?(st(r.POLYGON_OFFSET_FILL),(I!==pt||F!==K)&&(r.polygonOffset(pt,K),I=pt,F=K)):J(r.POLYGON_OFFSET_FILL)}function _t(O){O?st(r.SCISSOR_TEST):J(r.SCISSOR_TEST)}function P(O){O===void 0&&(O=r.TEXTURE0+G-1),$!==O&&(r.activeTexture(O),$=O)}function E(O,pt,K){K===void 0&&($===null?K=r.TEXTURE0+G-1:K=$);let Z=et[K];Z===void 0&&(Z={type:void 0,texture:void 0},et[K]=Z),(Z.type!==O||Z.texture!==pt)&&($!==K&&(r.activeTexture(K),$=K),r.bindTexture(O,pt||ut[O]),Z.type=O,Z.texture=pt)}function H(){const O=et[$];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function q(){try{r.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{r.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{r.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{r.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{r.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{r.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function jt(){try{r.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{r.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{r.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{r.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(O){Rt.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),Rt.copy(O))}function yt(O){Y.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function Xt(O,pt){let K=c.get(pt);K===void 0&&(K=new WeakMap,c.set(pt,K));let Z=K.get(O);Z===void 0&&(Z=r.getUniformBlockIndex(pt,O.name),K.set(O,Z))}function Ft(O,pt){const Z=c.get(pt).get(O);l.get(pt)!==Z&&(r.uniformBlockBinding(pt,Z,O.__bindingPointIndex),l.set(pt,Z))}function ne(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},$=null,et={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,v=null,x=null,T=null,R=null,b=new Ot(0,0,0),w=0,S=!1,y=null,C=null,D=null,I=null,F=null,Rt.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:st,disable:J,bindFramebuffer:At,drawBuffers:St,useProgram:Gt,setBlending:L,setMaterial:xe,setFlipSided:Vt,setCullFace:at,setLineWidth:ot,setPolygonOffset:Et,setScissorTest:_t,activeTexture:P,bindTexture:E,unbindTexture:H,compressedTexImage2D:q,compressedTexImage3D:Q,texImage2D:vt,texImage3D:Ct,updateUBOMapping:Xt,uniformBlockBinding:Ft,texStorage2D:jt,texStorage3D:it,texSubImage2D:j,texSubImage3D:Tt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Mt,scissor:Dt,viewport:yt,reset:ne}}function rx(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):zs("canvas")}function _(P,E,H){let q=1;const Q=_t(P);if((Q.width>H||Q.height>H)&&(q=H/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(q*Q.width),Tt=Math.floor(q*Q.height);d===void 0&&(d=g(j,Tt));const ft=E?g(j,Tt):d;return ft.width=j,ft.height=Tt,ft.getContext("2d").drawImage(P,0,0,j,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+Tt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(P,E,H,q,Q=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=E;if(E===r.RED&&(H===r.FLOAT&&(j=r.R32F),H===r.HALF_FLOAT&&(j=r.R16F),H===r.UNSIGNED_BYTE&&(j=r.R8)),E===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.R8UI),H===r.UNSIGNED_SHORT&&(j=r.R16UI),H===r.UNSIGNED_INT&&(j=r.R32UI),H===r.BYTE&&(j=r.R8I),H===r.SHORT&&(j=r.R16I),H===r.INT&&(j=r.R32I)),E===r.RG&&(H===r.FLOAT&&(j=r.RG32F),H===r.HALF_FLOAT&&(j=r.RG16F),H===r.UNSIGNED_BYTE&&(j=r.RG8)),E===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RG8UI),H===r.UNSIGNED_SHORT&&(j=r.RG16UI),H===r.UNSIGNED_INT&&(j=r.RG32UI),H===r.BYTE&&(j=r.RG8I),H===r.SHORT&&(j=r.RG16I),H===r.INT&&(j=r.RG32I)),E===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGB8UI),H===r.UNSIGNED_SHORT&&(j=r.RGB16UI),H===r.UNSIGNED_INT&&(j=r.RGB32UI),H===r.BYTE&&(j=r.RGB8I),H===r.SHORT&&(j=r.RGB16I),H===r.INT&&(j=r.RGB32I)),E===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),H===r.UNSIGNED_INT&&(j=r.RGBA32UI),H===r.BYTE&&(j=r.RGBA8I),H===r.SHORT&&(j=r.RGBA16I),H===r.INT&&(j=r.RGBA32I)),E===r.RGB&&H===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),E===r.RGBA){const Tt=Q?kr:ee.getTransfer(q);H===r.FLOAT&&(j=r.RGBA32F),H===r.HALF_FLOAT&&(j=r.RGBA16F),H===r.UNSIGNED_BYTE&&(j=Tt===pe?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(P,E){let H;return P?E===null||E===Ti||E===is?H=r.DEPTH24_STENCIL8:E===Mn?H=r.DEPTH32F_STENCIL8:E===Fs&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ti||E===is?H=r.DEPTH_COMPONENT24:E===Mn?H=r.DEPTH_COMPONENT32F:E===Fs&&(H=r.DEPTH_COMPONENT16),H}function T(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==He&&P.minFilter!==Ge?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){const E=P.target;E.removeEventListener("dispose",R),w(E),E.isVideoTexture&&h.delete(E)}function b(P){const E=P.target;E.removeEventListener("dispose",b),y(E)}function w(P){const E=n.get(P);if(E.__webglInit===void 0)return;const H=P.source,q=u.get(H);if(q){const Q=q[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(P),Object.keys(q).length===0&&u.delete(H)}n.remove(P)}function S(P){const E=n.get(P);r.deleteTexture(E.__webglTexture);const H=P.source,q=u.get(H);delete q[E.__cacheKey],o.memory.textures--}function y(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let Q=0;Q<E.__webglFramebuffer[q].length;Q++)r.deleteFramebuffer(E.__webglFramebuffer[q][Q]);else r.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)r.deleteFramebuffer(E.__webglFramebuffer[q]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const H=P.textures;for(let q=0,Q=H.length;q<Q;q++){const j=n.get(H[q]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(H[q])}n.remove(P)}let C=0;function D(){C=0}function I(){const P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function F(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function G(P,E){const H=n.get(P);if(P.isVideoTexture&&ot(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){const q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,P,E);return}}e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+E)}function k(P,E){const H=n.get(P);if(P.version>0&&H.__version!==P.version){Y(H,P,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+E)}function W(P,E){const H=n.get(P);if(P.version>0&&H.__version!==P.version){Y(H,P,E);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+E)}function z(P,E){const H=n.get(P);if(P.version>0&&H.__version!==P.version){nt(H,P,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+E)}const $={[Ye]:r.REPEAT,[hn]:r.CLAMP_TO_EDGE,[zr]:r.MIRRORED_REPEAT},et={[He]:r.NEAREST,[mh]:r.NEAREST_MIPMAP_NEAREST,[Ps]:r.NEAREST_MIPMAP_LINEAR,[Ge]:r.LINEAR,[wr]:r.LINEAR_MIPMAP_NEAREST,[Vn]:r.LINEAR_MIPMAP_LINEAR},lt={[qd]:r.NEVER,[Jd]:r.ALWAYS,[Yd]:r.LESS,[Eh]:r.LEQUAL,[Kd]:r.EQUAL,[Zd]:r.GEQUAL,[$d]:r.GREATER,[jd]:r.NOTEQUAL};function ht(P,E){if(E.type===Mn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ge||E.magFilter===wr||E.magFilter===Ps||E.magFilter===Vn||E.minFilter===Ge||E.minFilter===wr||E.minFilter===Ps||E.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,$[E.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,$[E.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,$[E.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,et[E.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,et[E.minFilter]),E.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===He||E.minFilter!==Ps&&E.minFilter!==Vn||E.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Rt(P,E){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",R));const q=E.source;let Q=u.get(q);Q===void 0&&(Q={},u.set(q,Q));const j=F(E);if(j!==P.__cacheKey){Q[j]===void 0&&(Q[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[j].usedTimes++;const Tt=Q[P.__cacheKey];Tt!==void 0&&(Q[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(E)),P.__cacheKey=j,P.__webglTexture=Q[j].texture}return H}function Y(P,E,H){let q=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=r.TEXTURE_3D);const Q=Rt(P,E),j=E.source;e.bindTexture(q,P.__webglTexture,r.TEXTURE0+H);const Tt=n.get(j);if(j.version!==Tt.__version||Q===!0){e.activeTexture(r.TEXTURE0+H);const ft=ee.getPrimaries(ee.workingColorSpace),Mt=E.colorSpace===Hn?null:ee.getPrimaries(E.colorSpace),jt=E.colorSpace===Hn||ft===Mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let it=_(E.image,!1,i.maxTextureSize);it=Et(E,it);const vt=s.convert(E.format,E.colorSpace),Ct=s.convert(E.type);let Dt=v(E.internalFormat,vt,Ct,E.colorSpace,E.isVideoTexture);ht(q,E);let yt;const Xt=E.mipmaps,Ft=E.isVideoTexture!==!0,ne=Tt.__version===void 0||Q===!0,O=j.dataReady,pt=T(E,it);if(E.isDepthTexture)Dt=x(E.format===ss,E.type),ne&&(Ft?e.texStorage2D(r.TEXTURE_2D,1,Dt,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,Dt,it.width,it.height,0,vt,Ct,null));else if(E.isDataTexture)if(Xt.length>0){Ft&&ne&&e.texStorage2D(r.TEXTURE_2D,pt,Dt,Xt[0].width,Xt[0].height);for(let K=0,Z=Xt.length;K<Z;K++)yt=Xt[K],Ft?O&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,yt.width,yt.height,vt,Ct,yt.data):e.texImage2D(r.TEXTURE_2D,K,Dt,yt.width,yt.height,0,vt,Ct,yt.data);E.generateMipmaps=!1}else Ft?(ne&&e.texStorage2D(r.TEXTURE_2D,pt,Dt,it.width,it.height),O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,it.width,it.height,vt,Ct,it.data)):e.texImage2D(r.TEXTURE_2D,0,Dt,it.width,it.height,0,vt,Ct,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ft&&ne&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,Dt,Xt[0].width,Xt[0].height,it.depth);for(let K=0,Z=Xt.length;K<Z;K++)if(yt=Xt[K],E.format!==en)if(vt!==null)if(Ft){if(O)if(E.layerUpdates.size>0){const mt=uc(yt.width,yt.height,E.format,E.type);for(const dt of E.layerUpdates){const Pt=yt.data.subarray(dt*mt/yt.data.BYTES_PER_ELEMENT,(dt+1)*mt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,dt,yt.width,yt.height,1,vt,Pt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,yt.width,yt.height,it.depth,vt,yt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,K,Dt,yt.width,yt.height,it.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?O&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,yt.width,yt.height,it.depth,vt,Ct,yt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,K,Dt,yt.width,yt.height,it.depth,0,vt,Ct,yt.data)}else{Ft&&ne&&e.texStorage2D(r.TEXTURE_2D,pt,Dt,Xt[0].width,Xt[0].height);for(let K=0,Z=Xt.length;K<Z;K++)yt=Xt[K],E.format!==en?vt!==null?Ft?O&&e.compressedTexSubImage2D(r.TEXTURE_2D,K,0,0,yt.width,yt.height,vt,yt.data):e.compressedTexImage2D(r.TEXTURE_2D,K,Dt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?O&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,yt.width,yt.height,vt,Ct,yt.data):e.texImage2D(r.TEXTURE_2D,K,Dt,yt.width,yt.height,0,vt,Ct,yt.data)}else if(E.isDataArrayTexture)if(Ft){if(ne&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,Dt,it.width,it.height,it.depth),O)if(E.layerUpdates.size>0){const K=uc(it.width,it.height,E.format,E.type);for(const Z of E.layerUpdates){const mt=it.data.subarray(Z*K/it.data.BYTES_PER_ELEMENT,(Z+1)*K/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Z,it.width,it.height,1,vt,Ct,mt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,Ct,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Dt,it.width,it.height,it.depth,0,vt,Ct,it.data);else if(E.isData3DTexture)Ft?(ne&&e.texStorage3D(r.TEXTURE_3D,pt,Dt,it.width,it.height,it.depth),O&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,Ct,it.data)):e.texImage3D(r.TEXTURE_3D,0,Dt,it.width,it.height,it.depth,0,vt,Ct,it.data);else if(E.isFramebufferTexture){if(ne)if(Ft)e.texStorage2D(r.TEXTURE_2D,pt,Dt,it.width,it.height);else{let K=it.width,Z=it.height;for(let mt=0;mt<pt;mt++)e.texImage2D(r.TEXTURE_2D,mt,Dt,K,Z,0,vt,Ct,null),K>>=1,Z>>=1}}else if(Xt.length>0){if(Ft&&ne){const K=_t(Xt[0]);e.texStorage2D(r.TEXTURE_2D,pt,Dt,K.width,K.height)}for(let K=0,Z=Xt.length;K<Z;K++)yt=Xt[K],Ft?O&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,vt,Ct,yt):e.texImage2D(r.TEXTURE_2D,K,Dt,vt,Ct,yt);E.generateMipmaps=!1}else if(Ft){if(ne){const K=_t(it);e.texStorage2D(r.TEXTURE_2D,pt,Dt,K.width,K.height)}O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,Ct,it)}else e.texImage2D(r.TEXTURE_2D,0,Dt,vt,Ct,it);m(E)&&p(q),Tt.__version=j.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function nt(P,E,H){if(E.image.length!==6)return;const q=Rt(P,E),Q=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+H);const j=n.get(Q);if(Q.version!==j.__version||q===!0){e.activeTexture(r.TEXTURE0+H);const Tt=ee.getPrimaries(ee.workingColorSpace),ft=E.colorSpace===Hn?null:ee.getPrimaries(E.colorSpace),Mt=E.colorSpace===Hn||Tt===ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const jt=E.isCompressedTexture||E.image[0].isCompressedTexture,it=E.image[0]&&E.image[0].isDataTexture,vt=[];for(let Z=0;Z<6;Z++)!jt&&!it?vt[Z]=_(E.image[Z],!0,i.maxCubemapSize):vt[Z]=it?E.image[Z].image:E.image[Z],vt[Z]=Et(E,vt[Z]);const Ct=vt[0],Dt=s.convert(E.format,E.colorSpace),yt=s.convert(E.type),Xt=v(E.internalFormat,Dt,yt,E.colorSpace),Ft=E.isVideoTexture!==!0,ne=j.__version===void 0||q===!0,O=Q.dataReady;let pt=T(E,Ct);ht(r.TEXTURE_CUBE_MAP,E);let K;if(jt){Ft&&ne&&e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Xt,Ct.width,Ct.height);for(let Z=0;Z<6;Z++){K=vt[Z].mipmaps;for(let mt=0;mt<K.length;mt++){const dt=K[mt];E.format!==en?Dt!==null?Ft?O&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,0,0,dt.width,dt.height,Dt,dt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,Xt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,0,0,dt.width,dt.height,Dt,yt,dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,Xt,dt.width,dt.height,0,Dt,yt,dt.data)}}}else{if(K=E.mipmaps,Ft&&ne){K.length>0&&pt++;const Z=_t(vt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Xt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(it){Ft?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,vt[Z].width,vt[Z].height,Dt,yt,vt[Z].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xt,vt[Z].width,vt[Z].height,0,Dt,yt,vt[Z].data);for(let mt=0;mt<K.length;mt++){const Pt=K[mt].image[Z].image;Ft?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,0,0,Pt.width,Pt.height,Dt,yt,Pt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,Xt,Pt.width,Pt.height,0,Dt,yt,Pt.data)}}else{Ft?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Dt,yt,vt[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xt,Dt,yt,vt[Z]);for(let mt=0;mt<K.length;mt++){const dt=K[mt];Ft?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,0,0,Dt,yt,dt.image[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,Xt,Dt,yt,dt.image[Z])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),j.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ut(P,E,H,q,Q,j){const Tt=s.convert(H.format,H.colorSpace),ft=s.convert(H.type),Mt=v(H.internalFormat,Tt,ft,H.colorSpace),jt=n.get(E),it=n.get(H);if(it.__renderTarget=E,!jt.__hasExternalTextures){const vt=Math.max(1,E.width>>j),Ct=Math.max(1,E.height>>j);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,j,Mt,vt,Ct,E.depth,0,Tt,ft,null):e.texImage2D(Q,j,Mt,vt,Ct,0,Tt,ft,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),at(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,q,Q,it.__webglTexture,0,Vt(E)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,q,Q,it.__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function st(P,E,H){if(r.bindRenderbuffer(r.RENDERBUFFER,P),E.depthBuffer){const q=E.depthTexture,Q=q&&q.isDepthTexture?q.type:null,j=x(E.stencilBuffer,Q),Tt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=Vt(E);at(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft,j,E.width,E.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft,j,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,j,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,P)}else{const q=E.textures;for(let Q=0;Q<q.length;Q++){const j=q[Q],Tt=s.convert(j.format,j.colorSpace),ft=s.convert(j.type),Mt=v(j.internalFormat,Tt,ft,j.colorSpace),jt=Vt(E);H&&at(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,jt,Mt,E.width,E.height):at(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,jt,Mt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function J(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);const Q=q.__webglTexture,j=Vt(E);if(E.depthTexture.format===ji)at(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(E.depthTexture.format===ss)at(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function At(P){const E=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const q=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=q}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");J(E.__webglFramebuffer,P)}else if(H){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=r.createRenderbuffer(),st(E.__webglDepthbuffer[q],P,!1);else{const Q=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[q];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,j)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),st(E.__webglDepthbuffer,P,!1);else{const q=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,q,r.RENDERBUFFER,Q)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function St(P,E,H){const q=n.get(P);E!==void 0&&ut(q.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&At(P)}function Gt(P){const E=P.texture,H=n.get(P),q=n.get(E);P.addEventListener("dispose",b);const Q=P.textures,j=P.isWebGLCubeRenderTarget===!0,Tt=Q.length>1;if(Tt||(q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture()),q.__version=E.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[ft]=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)H.__webglFramebuffer[ft][Mt]=r.createFramebuffer()}else H.__webglFramebuffer[ft]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)H.__webglFramebuffer[ft]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let ft=0,Mt=Q.length;ft<Mt;ft++){const jt=n.get(Q[ft]);jt.__webglTexture===void 0&&(jt.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&at(P)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ft=0;ft<Q.length;ft++){const Mt=Q[ft];H.__webglColorRenderbuffer[ft]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[ft]);const jt=s.convert(Mt.format,Mt.colorSpace),it=s.convert(Mt.type),vt=v(Mt.internalFormat,jt,it,Mt.colorSpace,P.isXRRenderTarget===!0),Ct=Vt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,vt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,H.__webglColorRenderbuffer[ft])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),st(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture),ht(r.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)ut(H.__webglFramebuffer[ft][Mt],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Mt);else ut(H.__webglFramebuffer[ft],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(E)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ft=0,Mt=Q.length;ft<Mt;ft++){const jt=Q[ft],it=n.get(jt);e.bindTexture(r.TEXTURE_2D,it.__webglTexture),ht(r.TEXTURE_2D,jt),ut(H.__webglFramebuffer,P,jt,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,0),m(jt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ft=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,q.__webglTexture),ht(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)ut(H.__webglFramebuffer[Mt],P,E,r.COLOR_ATTACHMENT0,ft,Mt);else ut(H.__webglFramebuffer,P,E,r.COLOR_ATTACHMENT0,ft,0);m(E)&&p(ft),e.unbindTexture()}P.depthBuffer&&At(P)}function It(P){const E=P.textures;for(let H=0,q=E.length;H<q;H++){const Q=E[H];if(m(Q)){const j=M(P),Tt=n.get(Q).__webglTexture;e.bindTexture(j,Tt),p(j),e.unbindTexture()}}}const Bt=[],L=[];function xe(P){if(P.samples>0){if(at(P)===!1){const E=P.textures,H=P.width,q=P.height;let Q=r.COLOR_BUFFER_BIT;const j=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=n.get(P),ft=E.length>1;if(ft)for(let Mt=0;Mt<E.length;Mt++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Mt=0;Mt<E.length;Mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),ft){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);const jt=n.get(E[Mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,jt,0)}r.blitFramebuffer(0,0,H,q,0,0,H,q,Q,r.NEAREST),l===!0&&(Bt.length=0,L.length=0,Bt.push(r.COLOR_ATTACHMENT0+Mt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Bt.push(j),L.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,L)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ft)for(let Mt=0;Mt<E.length;Mt++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);const jt=n.get(E[Mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,jt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Vt(P){return Math.min(i.maxSamples,P.samples)}function at(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ot(P){const E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Et(P,E){const H=P.colorSpace,q=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Ve&&H!==Hn&&(ee.getTransfer(H)===pe?(q!==en||Q!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function _t(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=St,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=at}function ox(r,t){function e(n,i=Hn){let s;const o=ee.getTransfer(i);if(n===An)return r.UNSIGNED_BYTE;if(n===Ja)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return r.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return r.BYTE;if(n===xh)return r.SHORT;if(n===Fs)return r.UNSIGNED_SHORT;if(n===Za)return r.INT;if(n===Ti)return r.UNSIGNED_INT;if(n===Mn)return r.FLOAT;if(n===Hs)return r.HALF_FLOAT;if(n===Mh)return r.ALPHA;if(n===vh)return r.RGB;if(n===en)return r.RGBA;if(n===yh)return r.LUMINANCE;if(n===Sh)return r.LUMINANCE_ALPHA;if(n===ji)return r.DEPTH_COMPONENT;if(n===ss)return r.DEPTH_STENCIL;if(n===tl)return r.RED;if(n===el)return r.RED_INTEGER;if(n===bh)return r.RG;if(n===nl)return r.RG_INTEGER;if(n===il)return r.RGBA_INTEGER;if(n===Er||n===Ar||n===Rr||n===Cr)if(o===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Er)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Er)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ha||n===da||n===ua||n===fa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ha)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pa||n===ma||n===ga)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===pa||n===ma)return o===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ga)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xa||n===_a||n===Ma||n===va||n===ya||n===Sa||n===ba||n===Ta||n===wa||n===Ea||n===Aa||n===Ra||n===Ca||n===Pa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_a)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ma)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ba)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ta)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ra)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pr||n===Ia||n===Da)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Pr)return o===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ia)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Th||n===La||n===Na||n===Ua)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Pr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===La)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`;class cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ee,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ri({vertexShader:ax,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rt(new Pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends hs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=new cx,m=e.getContextAttributes();let p=null,M=null;const v=[],x=[],T=new kt;let R=null;const b=new Fe;b.viewport=new le;const w=new Fe;w.viewport=new le;const S=[b,w],y=new Sf;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=v[Y];return nt===void 0&&(nt=new Ao,v[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=v[Y];return nt===void 0&&(nt=new Ao,v[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=v[Y];return nt===void 0&&(nt=new Ao,v[Y]=nt),nt.getHandSpace()};function I(Y){const nt=x.indexOf(Y.inputSource);if(nt===-1)return;const ut=v[nt];ut!==void 0&&(ut.update(Y.inputSource,Y.frame,c||o),ut.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",G);for(let Y=0;Y<v.length;Y++){const nt=x[Y];nt!==null&&(x[Y]=null,v[Y].disconnect(nt))}C=null,D=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,M=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",F),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,st=null,J=null;m.depth&&(J=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?ss:ji,st=m.stencil?is:Ti);const At={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(At),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new si(u.textureWidth,u.textureHeight,{format:en,type:An,depthTexture:new Vh(u.textureWidth,u.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,ut),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new si(f.framebufferWidth,f.framebufferHeight,{format:en,type:An,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Rt.setContext(i),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(Y){for(let nt=0;nt<Y.removed.length;nt++){const ut=Y.removed[nt],st=x.indexOf(ut);st>=0&&(x[st]=null,v[st].disconnect(ut))}for(let nt=0;nt<Y.added.length;nt++){const ut=Y.added[nt];let st=x.indexOf(ut);if(st===-1){for(let At=0;At<v.length;At++)if(At>=x.length){x.push(ut),st=At;break}else if(x[At]===null){x[At]=ut,st=At;break}if(st===-1)break}const J=v[st];J&&J.connect(ut)}}const k=new U,W=new U;function z(Y,nt,ut){k.setFromMatrixPosition(nt.matrixWorld),W.setFromMatrixPosition(ut.matrixWorld);const st=k.distanceTo(W),J=nt.projectionMatrix.elements,At=ut.projectionMatrix.elements,St=J[14]/(J[10]-1),Gt=J[14]/(J[10]+1),It=(J[9]+1)/J[5],Bt=(J[9]-1)/J[5],L=(J[8]-1)/J[0],xe=(At[8]+1)/At[0],Vt=St*L,at=St*xe,ot=st/(-L+xe),Et=ot*-L;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Et),Y.translateZ(ot),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),J[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const _t=St+ot,P=Gt+ot,E=Vt-Et,H=at+(st-Et),q=It*Gt/P*_t,Q=Bt*Gt/P*_t;Y.projectionMatrix.makePerspective(E,H,q,Q,_t,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function $(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let nt=Y.near,ut=Y.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),y.near=w.near=b.near=nt,y.far=w.far=b.far=ut,(C!==y.near||D!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,D=y.far),b.layers.mask=Y.layers.mask|2,w.layers.mask=Y.layers.mask|4,y.layers.mask=b.layers.mask|w.layers.mask;const st=Y.parent,J=y.cameras;$(y,st);for(let At=0;At<J.length;At++)$(J[At],st);J.length===2?z(y,b,w):y.projectionMatrix.copy(b.projectionMatrix),et(Y,y,st)};function et(Y,nt,ut){ut===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(ut.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=rs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let lt=null;function ht(Y,nt){if(h=nt.getViewerPose(c||o),g=nt,h!==null){const ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let st=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let St=0;St<ut.length;St++){const Gt=ut[St];let It=null;if(f!==null)It=f.getViewport(Gt);else{const L=d.getViewSubImage(u,Gt);It=L.viewport,St===0&&(t.setRenderTargetTextures(M,L.colorTexture,u.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(M))}let Bt=S[St];Bt===void 0&&(Bt=new Fe,Bt.layers.enable(St),Bt.viewport=new le,S[St]=Bt),Bt.matrix.fromArray(Gt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Gt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(It.x,It.y,It.width,It.height),St===0&&(y.matrix.copy(Bt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Bt)}const J=i.enabledFeatures;if(J&&J.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const St=d.getDepthInformation(ut[0]);St&&St.isValid&&St.texture&&_.init(t,St,i.renderState)}}for(let ut=0;ut<v.length;ut++){const st=x[ut],J=v[ut];st!==null&&J!==void 0&&J.update(st,nt,c||o)}lt&&lt(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Rt=new jh;Rt.setAnimationLoop(ht),this.setAnimationLoop=function(Y){lt=Y},this.dispose=function(){}}}const xi=new Sn,dx=new Yt;function ux(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,xi.copy(x),xi.x*=-1,xi.y*=-1,xi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(xi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fx(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const x=v.program;n.uniformBlockBinding(M,x)}function c(M,v){let x=i[M.id];x===void 0&&(g(M),x=h(M),i[M.id]=x,M.addEventListener("dispose",m));const T=v.program;n.updateUBOMapping(M,T);const R=t.render.frame;s[M.id]!==R&&(u(M),s[M.id]=R)}function h(M){const v=d();M.__bindingPointIndex=v;const x=r.createBuffer(),T=M.__size,R=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,T,R),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const v=i[M.id],x=M.uniforms,T=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let R=0,b=x.length;R<b;R++){const w=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,y=w.length;S<y;S++){const C=w[S];if(f(C,R,S,T)===!0){const D=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let G=0;G<I.length;G++){const k=I[G],W=_(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,D+F,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,F),F+=W.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,v,x,T){const R=M.value,b=v+"_"+x;if(T[b]===void 0)return typeof R=="number"||typeof R=="boolean"?T[b]=R:T[b]=R.clone(),!0;{const w=T[b];if(typeof R=="number"||typeof R=="boolean"){if(w!==R)return T[b]=R,!0}else if(w.equals(R)===!1)return w.copy(R),!0}return!1}function g(M){const v=M.uniforms;let x=0;const T=16;for(let b=0,w=v.length;b<w;b++){const S=Array.isArray(v[b])?v[b]:[v[b]];for(let y=0,C=S.length;y<C;y++){const D=S[y],I=Array.isArray(D.value)?D.value:[D.value];for(let F=0,G=I.length;F<G;F++){const k=I[F],W=_(k),z=x%T,$=z%W.boundary,et=z+$;x+=$,et!==0&&T-et<W.storage&&(x+=T-et),D.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=W.storage}}}const R=x%T;return R>0&&(x+=T-R),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(const M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class px{constructor(t={}){const{canvas:e=gu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=se,this.toneMapping=ii,this.toneMappingExposure=1;const x=this;let T=!1,R=0,b=0,w=null,S=-1,y=null;const C=new le,D=new le;let I=null;const F=new Ot(0);let G=0,k=e.width,W=e.height,z=1,$=null,et=null;const lt=new le(0,0,k,W),ht=new le(0,0,k,W);let Rt=!1;const Y=new cl;let nt=!1,ut=!1;this.transmissionResolutionScale=1;const st=new Yt,J=new Yt,At=new U,St=new le,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function Bt(){return w===null?z:1}let L=n;function xe(A,N){return e.getContext(A,N)}try{const A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$a}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),L===null){const N="webgl2";if(L=xe(N,A),L===null)throw xe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Vt,at,ot,Et,_t,P,E,H,q,Q,j,Tt,ft,Mt,jt,it,vt,Ct,Dt,yt,Xt,Ft,ne,O;function pt(){Vt=new Tg(L),Vt.init(),Ft=new ox(L,Vt),at=new xg(L,Vt,t,Ft),ot=new sx(L,Vt),at.reverseDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),Et=new Ag(L),_t=new X0,P=new rx(L,Vt,ot,_t,at,Ft,Et),E=new Mg(x),H=new bg(x),q=new Lf(L),ne=new mg(L,q),Q=new wg(L,q,Et,ne),j=new Cg(L,Q,q,Et),Dt=new Rg(L,at,P),it=new _g(_t),Tt=new W0(x,E,H,Vt,at,ne,it),ft=new ux(x,_t),Mt=new Y0,jt=new Q0(Vt),Ct=new pg(x,E,H,ot,j,f,l),vt=new nx(x,j,at),O=new fx(L,Et,at,ot),yt=new gg(L,Vt,Et),Xt=new Eg(L,Vt,Et),Et.programs=Tt.programs,x.capabilities=at,x.extensions=Vt,x.properties=_t,x.renderLists=Mt,x.shadowMap=vt,x.state=ot,x.info=Et}pt();const K=new hx(x,L);this.xr=K,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=Vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(k,W,!1))},this.getSize=function(A){return A.set(k,W)},this.setSize=function(A,N,V=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,W=N,e.width=Math.floor(A*z),e.height=Math.floor(N*z),V===!0&&(e.style.width=A+"px",e.style.height=N+"px"),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(k*z,W*z).floor()},this.setDrawingBufferSize=function(A,N,V){k=A,W=N,z=V,e.width=Math.floor(A*V),e.height=Math.floor(N*V),this.setViewport(0,0,A,N)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(lt)},this.setViewport=function(A,N,V,X){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,N,V,X),ot.viewport(C.copy(lt).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(ht)},this.setScissor=function(A,N,V,X){A.isVector4?ht.set(A.x,A.y,A.z,A.w):ht.set(A,N,V,X),ot.scissor(D.copy(ht).multiplyScalar(z).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(A){ot.setScissorTest(Rt=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){et=A},this.getClearColor=function(A){return A.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,V=!0){let X=0;if(A){let B=!1;if(w!==null){const tt=w.texture.format;B=tt===il||tt===nl||tt===el}if(B){const tt=w.texture.type,ct=tt===An||tt===Ti||tt===Fs||tt===is||tt===Ja||tt===Qa,gt=Ct.getClearColor(),bt=Ct.getClearAlpha(),zt=gt.r,Ht=gt.g,Lt=gt.b;ct?(g[0]=zt,g[1]=Ht,g[2]=Lt,g[3]=bt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=zt,_[1]=Ht,_[2]=Lt,_[3]=bt,L.clearBufferiv(L.COLOR,0,_))}else X|=L.COLOR_BUFFER_BIT}N&&(X|=L.DEPTH_BUFFER_BIT),V&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Ct.dispose(),Mt.dispose(),jt.dispose(),_t.dispose(),E.dispose(),H.dispose(),j.dispose(),ne.dispose(),O.dispose(),Tt.dispose(),K.dispose(),K.removeEventListener("sessionstart",ai),K.removeEventListener("sessionend",In),nn.stop()};function Z(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Et.autoReset,N=vt.enabled,V=vt.autoUpdate,X=vt.needsUpdate,B=vt.type;pt(),Et.autoReset=A,vt.enabled=N,vt.autoUpdate=V,vt.needsUpdate=X,vt.type=B}function dt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pt(A){const N=A.target;N.removeEventListener("dispose",Pt),oe(N)}function oe(A){Me(A),_t.remove(A)}function Me(A){const N=_t.get(A).programs;N!==void 0&&(N.forEach(function(V){Tt.releaseProgram(V)}),A.isShaderMaterial&&Tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,V,X,B,tt){N===null&&(N=Gt);const ct=B.isMesh&&B.matrixWorld.determinant()<0,gt=fn(A,N,V,X,B);ot.setMaterial(X,ct);let bt=V.index,zt=1;if(X.wireframe===!0){if(bt=Q.getWireframeAttribute(V),bt===void 0)return;zt=2}const Ht=V.drawRange,Lt=V.attributes.position;let ie=Ht.start*zt,ce=(Ht.start+Ht.count)*zt;tt!==null&&(ie=Math.max(ie,tt.start*zt),ce=Math.min(ce,(tt.start+tt.count)*zt)),bt!==null?(ie=Math.max(ie,0),ce=Math.min(ce,bt.count)):Lt!=null&&(ie=Math.max(ie,0),ce=Math.min(ce,Lt.count));const Te=ce-ie;if(Te<0||Te===1/0)return;ne.setup(B,X,gt,V,bt);let Se,re=yt;if(bt!==null&&(Se=q.get(bt),re=Xt,re.setIndex(Se)),B.isMesh)X.wireframe===!0?(ot.setLineWidth(X.wireframeLinewidth*Bt()),re.setMode(L.LINES)):re.setMode(L.TRIANGLES);else if(B.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),ot.setLineWidth(Nt*Bt()),B.isLineSegments?re.setMode(L.LINES):B.isLineLoop?re.setMode(L.LINE_LOOP):re.setMode(L.LINE_STRIP)}else B.isPoints?re.setMode(L.POINTS):B.isSprite&&re.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Mi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))re.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Nt=B._multiDrawStarts,Ie=B._multiDrawCounts,he=B._multiDrawCount,pn=bt?q.get(bt).bytesPerElement:1,wi=_t.get(X).currentProgram.getUniforms();for(let je=0;je<he;je++)wi.setValue(L,"_gl_DrawID",je),re.render(Nt[je]/pn,Ie[je])}else if(B.isInstancedMesh)re.renderInstances(ie,Te,B.count);else if(V.isInstancedBufferGeometry){const Nt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ie=Math.min(V.instanceCount,Nt);re.renderInstances(ie,Te,Ie)}else re.render(ie,Te)};function te(A,N,V){A.transparent===!0&&A.side===Oe&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,un(A,N,V),A.side=tn,A.needsUpdate=!0,un(A,N,V),A.side=Oe):un(A,N,V)}this.compile=function(A,N,V=null){V===null&&(V=A),p=jt.get(V),p.init(N),v.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==V&&A.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const X=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const tt=B.material;if(tt)if(Array.isArray(tt))for(let ct=0;ct<tt.length;ct++){const gt=tt[ct];te(gt,V,B),X.add(gt)}else te(tt,V,B),X.add(tt)}),p=v.pop(),X},this.compileAsync=function(A,N,V=null){const X=this.compile(A,N,V);return new Promise(B=>{function tt(){if(X.forEach(function(ct){_t.get(ct).currentProgram.isReady()&&X.delete(ct)}),X.size===0){B(A);return}setTimeout(tt,10)}Vt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let De=null;function Le(A){De&&De(A)}function ai(){nn.stop()}function In(){nn.start()}const nn=new jh;nn.setAnimationLoop(Le),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(A){De=A,K.setAnimationLoop(A),A===null?nn.stop():nn.start()},K.addEventListener("sessionstart",ai),K.addEventListener("sessionend",In),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(N),N=K.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,N,w),p=jt.get(A,v.length),p.init(N),v.push(p),J.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(J),ut=this.localClippingEnabled,nt=it.init(this.clippingPlanes,ut),m=Mt.get(A,M.length),m.init(),M.push(m),K.enabled===!0&&K.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&Dn(tt,N,-1/0,x.sortObjects)}Dn(A,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort($,et),It=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,It&&Ct.addToRenderList(m,A),this.info.render.frame++,nt===!0&&it.beginShadows();const V=p.state.shadowsArray;vt.render(V,A,N),nt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,B=m.transmissive;if(p.setupLights(),N.isArrayCamera){const tt=N.cameras;if(B.length>0)for(let ct=0,gt=tt.length;ct<gt;ct++){const bt=tt[ct];ci(X,B,A,bt)}It&&Ct.render(A);for(let ct=0,gt=tt.length;ct<gt;ct++){const bt=tt[ct];li(m,A,bt,bt.viewport)}}else B.length>0&&ci(X,B,A,N),It&&Ct.render(A),li(m,A,N);w!==null&&b===0&&(P.updateMultisampleRenderTarget(w),P.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(x,A,N),ne.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],nt===!0&&it.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Dn(A,N,V,X){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){X&&St.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);const ct=j.update(A),gt=A.material;gt.visible&&m.push(A,ct,gt,V,St.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){const ct=j.update(A),gt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),St.copy(A.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),St.copy(ct.boundingSphere.center)),St.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(gt)){const bt=ct.groups;for(let zt=0,Ht=bt.length;zt<Ht;zt++){const Lt=bt[zt],ie=gt[Lt.materialIndex];ie&&ie.visible&&m.push(A,ct,ie,V,St.z,Lt)}}else gt.visible&&m.push(A,ct,gt,V,St.z,null)}}const tt=A.children;for(let ct=0,gt=tt.length;ct<gt;ct++)Dn(tt[ct],N,V,X)}function li(A,N,V,X){const B=A.opaque,tt=A.transmissive,ct=A.transparent;p.setupLightsView(V),nt===!0&&it.setGlobalState(x.clippingPlanes,V),X&&ot.viewport(C.copy(X)),B.length>0&&Ln(B,N,V),tt.length>0&&Ln(tt,N,V),ct.length>0&&Ln(ct,N,V),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function ci(A,N,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new si(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Hs:An,minFilter:Vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const tt=p.state.transmissionRenderTarget[X.id],ct=X.viewport||C;tt.setSize(ct.z*x.transmissionResolutionScale,ct.w*x.transmissionResolutionScale);const gt=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(F),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),It&&Ct.render(V);const bt=x.toneMapping;x.toneMapping=ii;const zt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),nt===!0&&it.setGlobalState(x.clippingPlanes,X),Ln(A,V,X),P.updateMultisampleRenderTarget(tt),P.updateRenderTargetMipmap(tt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Lt=0,ie=N.length;Lt<ie;Lt++){const ce=N[Lt],Te=ce.object,Se=ce.geometry,re=ce.material,Nt=ce.group;if(re.side===Oe&&Te.layers.test(X.layers)){const Ie=re.side;re.side=qe,re.needsUpdate=!0,hi(Te,V,X,Se,re,Nt),re.side=Ie,re.needsUpdate=!0,Ht=!0}}Ht===!0&&(P.updateMultisampleRenderTarget(tt),P.updateRenderTargetMipmap(tt))}x.setRenderTarget(gt),x.setClearColor(F,G),zt!==void 0&&(X.viewport=zt),x.toneMapping=bt}function Ln(A,N,V){const X=N.isScene===!0?N.overrideMaterial:null;for(let B=0,tt=A.length;B<tt;B++){const ct=A[B],gt=ct.object,bt=ct.geometry,zt=X===null?ct.material:X,Ht=ct.group;gt.layers.test(V.layers)&&hi(gt,N,V,bt,zt,Ht)}}function hi(A,N,V,X,B,tt){A.onBeforeRender(x,N,V,X,B,tt),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(x,N,V,X,A,tt),B.transparent===!0&&B.side===Oe&&B.forceSinglePass===!1?(B.side=qe,B.needsUpdate=!0,x.renderBufferDirect(V,N,X,B,A,tt),B.side=tn,B.needsUpdate=!0,x.renderBufferDirect(V,N,X,B,A,tt),B.side=Oe):x.renderBufferDirect(V,N,X,B,A,tt),A.onAfterRender(x,N,V,X,B,tt)}function un(A,N,V){N.isScene!==!0&&(N=Gt);const X=_t.get(A),B=p.state.lights,tt=p.state.shadowsArray,ct=B.state.version,gt=Tt.getParameters(A,B.state,tt,N,V),bt=Tt.getProgramCacheKey(gt);let zt=X.programs;X.environment=A.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(A.isMeshStandardMaterial?H:E).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",Pt),zt=new Map,X.programs=zt);let Ht=zt.get(bt);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===ct)return $e(A,gt),Ht}else gt.uniforms=Tt.getUniforms(A),A.onBeforeCompile(gt,x),Ht=Tt.acquireProgram(gt,bt),zt.set(bt,Ht),X.uniforms=gt.uniforms;const Lt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=it.uniform),$e(A,gt),X.needsLights=Zt(A),X.lightsStateVersion=ct,X.needsLights&&(Lt.ambientLightColor.value=B.state.ambient,Lt.lightProbe.value=B.state.probe,Lt.directionalLights.value=B.state.directional,Lt.directionalLightShadows.value=B.state.directionalShadow,Lt.spotLights.value=B.state.spot,Lt.spotLightShadows.value=B.state.spotShadow,Lt.rectAreaLights.value=B.state.rectArea,Lt.ltc_1.value=B.state.rectAreaLTC1,Lt.ltc_2.value=B.state.rectAreaLTC2,Lt.pointLights.value=B.state.point,Lt.pointLightShadows.value=B.state.pointShadow,Lt.hemisphereLights.value=B.state.hemi,Lt.directionalShadowMap.value=B.state.directionalShadowMap,Lt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Lt.spotShadowMap.value=B.state.spotShadowMap,Lt.spotLightMatrix.value=B.state.spotLightMatrix,Lt.spotLightMap.value=B.state.spotLightMap,Lt.pointShadowMap.value=B.state.pointShadowMap,Lt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function bn(A){if(A.uniformsList===null){const N=A.currentProgram.getUniforms();A.uniformsList=Dr.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function $e(A,N){const V=_t.get(A);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function fn(A,N,V,X,B){N.isScene!==!0&&(N=Gt),P.resetTextureUnits();const tt=N.fog,ct=X.isMeshStandardMaterial?N.environment:null,gt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ve,bt=(X.isMeshStandardMaterial?H:E).get(X.envMap||ct),zt=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ht=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Lt=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,ce=!!V.morphAttributes.color;let Te=ii;X.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Te=x.toneMapping);const Se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,re=Se!==void 0?Se.length:0,Nt=_t.get(X),Ie=p.state.lights;if(nt===!0&&(ut===!0||A!==y)){const Be=A===y&&X.id===S;it.setState(X,A,Be)}let he=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ie.state.version||Nt.outputColorSpace!==gt||B.isBatchedMesh&&Nt.batching===!1||!B.isBatchedMesh&&Nt.batching===!0||B.isBatchedMesh&&Nt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Nt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Nt.instancing===!1||!B.isInstancedMesh&&Nt.instancing===!0||B.isSkinnedMesh&&Nt.skinning===!1||!B.isSkinnedMesh&&Nt.skinning===!0||B.isInstancedMesh&&Nt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Nt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Nt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Nt.instancingMorph===!1&&B.morphTexture!==null||Nt.envMap!==bt||X.fog===!0&&Nt.fog!==tt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==it.numPlanes||Nt.numIntersection!==it.numIntersection)||Nt.vertexAlphas!==zt||Nt.vertexTangents!==Ht||Nt.morphTargets!==Lt||Nt.morphNormals!==ie||Nt.morphColors!==ce||Nt.toneMapping!==Te||Nt.morphTargetsCount!==re)&&(he=!0):(he=!0,Nt.__version=X.version);let pn=Nt.currentProgram;he===!0&&(pn=un(X,N,B));let wi=!1,je=!1,gs=!1;const _e=pn.getUniforms(),sn=Nt.uniforms;if(ot.useProgram(pn.program)&&(wi=!0,je=!0,gs=!0),X.id!==S&&(S=X.id,je=!0),wi||y!==A){ot.buffers.depth.getReversed()?(st.copy(A.projectionMatrix),_u(st),Mu(st),_e.setValue(L,"projectionMatrix",st)):_e.setValue(L,"projectionMatrix",A.projectionMatrix),_e.setValue(L,"viewMatrix",A.matrixWorldInverse);const Xe=_e.map.cameraPosition;Xe!==void 0&&Xe.setValue(L,At.setFromMatrixPosition(A.matrixWorld)),at.logarithmicDepthBuffer&&_e.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_e.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,je=!0,gs=!0)}if(B.isSkinnedMesh){_e.setOptional(L,B,"bindMatrix"),_e.setOptional(L,B,"bindMatrixInverse");const Be=B.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),_e.setValue(L,"boneTexture",Be.boneTexture,P))}B.isBatchedMesh&&(_e.setOptional(L,B,"batchingTexture"),_e.setValue(L,"batchingTexture",B._matricesTexture,P),_e.setOptional(L,B,"batchingIdTexture"),_e.setValue(L,"batchingIdTexture",B._indirectTexture,P),_e.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&_e.setValue(L,"batchingColorTexture",B._colorsTexture,P));const rn=V.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Dt.update(B,V,pn),(je||Nt.receiveShadow!==B.receiveShadow)&&(Nt.receiveShadow=B.receiveShadow,_e.setValue(L,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(sn.envMap.value=bt,sn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(sn.envMapIntensity.value=N.environmentIntensity),je&&(_e.setValue(L,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&wt(sn,gs),tt&&X.fog===!0&&ft.refreshFogUniforms(sn,tt),ft.refreshMaterialUniforms(sn,X,z,W,p.state.transmissionRenderTarget[A.id]),Dr.upload(L,bn(Nt),sn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Dr.upload(L,bn(Nt),sn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_e.setValue(L,"center",B.center),_e.setValue(L,"modelViewMatrix",B.modelViewMatrix),_e.setValue(L,"normalMatrix",B.normalMatrix),_e.setValue(L,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Be=X.uniformsGroups;for(let Xe=0,ro=Be.length;Xe<ro;Xe++){const di=Be[Xe];O.update(di,pn),O.bind(di,pn)}}return pn}function wt(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function Zt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,N,V){_t.get(A.texture).__webglTexture=N,_t.get(A.depthTexture).__webglTexture=V;const X=_t.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,N){const V=_t.get(A);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const ve=L.createFramebuffer();this.setRenderTarget=function(A,N=0,V=0){w=A,R=N,b=V;let X=!0,B=null,tt=!1,ct=!1;if(A){const bt=_t.get(A);if(bt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(bt.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(bt.__hasExternalTextures)P.rebindTextures(A,_t.get(A.texture).__webglTexture,_t.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Lt=A.depthTexture;if(bt.__boundDepthTexture!==Lt){if(Lt!==null&&_t.has(Lt)&&(A.width!==Lt.image.width||A.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(ct=!0);const Ht=_t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ht[N])?B=Ht[N][V]:B=Ht[N],tt=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?B=_t.get(A).__webglMultisampledFramebuffer:Array.isArray(Ht)?B=Ht[V]:B=Ht,C.copy(A.viewport),D.copy(A.scissor),I=A.scissorTest}else C.copy(lt).multiplyScalar(z).floor(),D.copy(ht).multiplyScalar(z).floor(),I=Rt;if(V!==0&&(B=ve),ot.bindFramebuffer(L.FRAMEBUFFER,B)&&X&&ot.drawBuffers(A,B),ot.viewport(C),ot.scissor(D),ot.setScissorTest(I),tt){const bt=_t.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,bt.__webglTexture,V)}else if(ct){const bt=_t.get(A.texture),zt=N;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.__webglTexture,V,zt)}else if(A!==null&&V!==0){const bt=_t.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bt.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(A,N,V,X,B,tt,ct){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){ot.bindFramebuffer(L.FRAMEBUFFER,gt);try{const bt=A.texture,zt=bt.format,Ht=bt.type;if(!at.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-X&&V>=0&&V<=A.height-B&&L.readPixels(N,V,X,B,Ft.convert(zt),Ft.convert(Ht),tt)}finally{const bt=w!==null?_t.get(w).__webglFramebuffer:null;ot.bindFramebuffer(L.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(A,N,V,X,B,tt,ct){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){const bt=A.texture,zt=bt.format,Ht=bt.type;if(!at.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=A.width-X&&V>=0&&V<=A.height-B){ot.bindFramebuffer(L.FRAMEBUFFER,gt);const Lt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Lt),L.bufferData(L.PIXEL_PACK_BUFFER,tt.byteLength,L.STREAM_READ),L.readPixels(N,V,X,B,Ft.convert(zt),Ft.convert(Ht),0);const ie=w!==null?_t.get(w).__webglFramebuffer:null;ot.bindFramebuffer(L.FRAMEBUFFER,ie);const ce=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await xu(L,ce,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Lt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,tt),L.deleteBuffer(Lt),L.deleteSync(ce),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,N=null,V=0){A.isTexture!==!0&&(Mi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,A=arguments[1]);const X=Math.pow(2,-V),B=Math.floor(A.image.width*X),tt=Math.floor(A.image.height*X),ct=N!==null?N.x:0,gt=N!==null?N.y:0;P.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,ct,gt,B,tt),ot.unbindTexture()};const ye=L.createFramebuffer(),We=L.createFramebuffer();this.copyTextureToTexture=function(A,N,V=null,X=null,B=0,tt=null){A.isTexture!==!0&&(Mi("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],N=arguments[2],tt=arguments[3]||0,V=null),tt===null&&(B!==0?(Mi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=B,B=0):tt=0);let ct,gt,bt,zt,Ht,Lt,ie,ce,Te;const Se=A.isCompressedTexture?A.mipmaps[tt]:A.image;if(V!==null)ct=V.max.x-V.min.x,gt=V.max.y-V.min.y,bt=V.isBox3?V.max.z-V.min.z:1,zt=V.min.x,Ht=V.min.y,Lt=V.isBox3?V.min.z:0;else{const rn=Math.pow(2,-B);ct=Math.floor(Se.width*rn),gt=Math.floor(Se.height*rn),A.isDataArrayTexture?bt=Se.depth:A.isData3DTexture?bt=Math.floor(Se.depth*rn):bt=1,zt=0,Ht=0,Lt=0}X!==null?(ie=X.x,ce=X.y,Te=X.z):(ie=0,ce=0,Te=0);const re=Ft.convert(N.format),Nt=Ft.convert(N.type);let Ie;N.isData3DTexture?(P.setTexture3D(N,0),Ie=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),Ie=L.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),Ie=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const he=L.getParameter(L.UNPACK_ROW_LENGTH),pn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),wi=L.getParameter(L.UNPACK_SKIP_PIXELS),je=L.getParameter(L.UNPACK_SKIP_ROWS),gs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,zt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ht),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Lt);const _e=A.isDataArrayTexture||A.isData3DTexture,sn=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){const rn=_t.get(A),Be=_t.get(N),Xe=_t.get(rn.__renderTarget),ro=_t.get(Be.__renderTarget);ot.bindFramebuffer(L.READ_FRAMEBUFFER,Xe.__webglFramebuffer),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,ro.__webglFramebuffer);for(let di=0;di<bt;di++)_e&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(A).__webglTexture,B,Lt+di),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(N).__webglTexture,tt,Te+di)),L.blitFramebuffer(zt,Ht,ct,gt,ie,ce,ct,gt,L.DEPTH_BUFFER_BIT,L.NEAREST);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||_t.has(A)){const rn=_t.get(A),Be=_t.get(N);ot.bindFramebuffer(L.READ_FRAMEBUFFER,ye),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,We);for(let Xe=0;Xe<bt;Xe++)_e?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rn.__webglTexture,B,Lt+Xe):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rn.__webglTexture,B),sn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,tt,Te+Xe):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,tt),B!==0?L.blitFramebuffer(zt,Ht,ct,gt,ie,ce,ct,gt,L.COLOR_BUFFER_BIT,L.NEAREST):sn?L.copyTexSubImage3D(Ie,tt,ie,ce,Te+Xe,zt,Ht,ct,gt):L.copyTexSubImage2D(Ie,tt,ie,ce,zt,Ht,ct,gt);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else sn?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ie,tt,ie,ce,Te,ct,gt,bt,re,Nt,Se.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Ie,tt,ie,ce,Te,ct,gt,bt,re,Se.data):L.texSubImage3D(Ie,tt,ie,ce,Te,ct,gt,bt,re,Nt,Se):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,tt,ie,ce,ct,gt,re,Nt,Se.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,tt,ie,ce,Se.width,Se.height,re,Se.data):L.texSubImage2D(L.TEXTURE_2D,tt,ie,ce,ct,gt,re,Nt,Se);L.pixelStorei(L.UNPACK_ROW_LENGTH,he),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,wi),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,gs),tt===0&&N.generateMipmaps&&L.generateMipmap(Ie),ot.unbindTexture()},this.copyTextureToTexture3D=function(A,N,V=null,X=null,B=0){return A.isTexture!==!0&&(Mi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,X=arguments[1]||null,A=arguments[2],N=arguments[3],B=arguments[4]||0),Mi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,N,V,X,B)},this.initRenderTarget=function(A){_t.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),ot.unbindTexture()},this.resetState=function(){R=0,b=0,w=null,ot.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const Wr={erga:{id:"erga",name:"いすゞ エルガ",modelCode:"QDG-LV290N1",fleetNo:"2609",plate:"横浜 230 あ 26-09",subtitle:"ノンステップ大型路線バス・直4ターボ高トルク型",description:"シャープな角型ヘッドライトとフラットなフロントマスクが特徴。低回転から力強いトルクを発生し、前輪オーバーハングの振り出しと内輪差が明快な都市型路線バス。",dimensions:{length:10.43,width:2.48,height:3.04,wheelbase:5.3,frontOverhang:2.13,rearOverhang:3,wheelRadius:.49,wheelWidth:.28,trackWidth:2.04,floorHeight:.34},driverSeat:{x:-.68,y:2.14,z:6.18},doors:{frontZ:6.26,midZ:2.65},physics:{mass:11200,maxSteerAngle:.803,steerSpeed:2.1,steerReturnSpeed:2.8,idleRpm:620,redlineRpm:2550,maxTorqueNm:1080,lowEndBoost:1.24,throttleResponse:6.5,shiftDelaySec:.16,shiftShockAmount:.22,gearRatios:[5.45,3.32,2.18,1.5,1.08,.82],finalDrive:4.62,maxBrakeDecel:6.4,exhaustBrakeDecel:.72,dragCoeff:.68,frontalArea:6.8,rollingResistance:.011,kneelingDrop:.075,kneelingRoll:.028,suspensionFreq:1.55},audio:{engineType:"erga_i4",baseFreq:26.5,harmonicGain:.48,clatterFreq:145,turboWhistleGain:.14},colors:{bodyWhite:"#F4F2EA",sotetsuGreen:"#132238",accentMint:"#E85D1A",darkTrim:"#1c2622",dashBase:"#1b2226"}},aerostar:{id:"aerostar",name:"三菱ふそう エアロスター",modelCode:"QKG-MP38FK",fleetNo:"2564",plate:"横浜 230 あ 25-64",subtitle:"現行フェイス大型路線バス・直6重厚シフトフィーリング",description:"精悍な縦型異形ヘッドライトと左前セーフティウィンドウを持つ現行エアロスター。マイルドなアクセル応答と変速時の明確なシフトショック、重厚な直6サウンドが魅力。",dimensions:{length:10.75,width:2.49,height:3.11,wheelbase:5.3,frontOverhang:2.25,rearOverhang:3.2,wheelRadius:.5,wheelWidth:.28,trackWidth:2.05,floorHeight:.36},driverSeat:{x:-.68,y:2.2,z:6.22},doors:{frontZ:6.32,midZ:2.55},physics:{mass:11650,maxSteerAngle:.803,steerSpeed:1.95,steerReturnSpeed:2.65,idleRpm:580,redlineRpm:2450,maxTorqueNm:1140,lowEndBoost:1.04,throttleResponse:3.9,shiftDelaySec:.28,shiftShockAmount:.55,gearRatios:[5.28,3.18,2.08,1.44,1.04,.79],finalDrive:4.55,maxBrakeDecel:6.2,exhaustBrakeDecel:.85,dragCoeff:.66,frontalArea:7,rollingResistance:.0115,kneelingDrop:.075,kneelingRoll:.026,suspensionFreq:1.42},audio:{engineType:"aerostar_i6",baseFreq:23,harmonicGain:.62,clatterFreq:118,turboWhistleGain:.09},colors:{bodyWhite:"#F4F2EA",sotetsuGreen:"#132238",accentMint:"#E85D1A",darkTrim:"#19201e",dashBase:"#202624"}}},ed=.08,nd=7;function Oc(r,t,e){const n=r.length;if(n<2)return;const i=Math.max(1e-4,e-1e-5),s=Math.min(2e3,Math.max(400,n));for(let a=0;a<s;a++){let l=0;for(let c=0;c<n-1;c++){const h=t[c];if(h<=1e-5)continue;const d=i*h,u=r[c+1]-r[c];if(Math.abs(u)>d){const f=u-Math.sign(u)*d;r[c]+=f*.5,r[c+1]-=f*.5,l=Math.max(l,Math.abs(f)*.5)}}for(let c=n-2;c>=0;c--){const h=t[c];if(h<=1e-5)continue;const d=i*h,u=r[c+1]-r[c];if(Math.abs(u)>d){const f=u-Math.sign(u)*d;r[c]+=f*.5,r[c+1]-=f*.5,l=Math.max(l,Math.abs(f)*.5)}}if(l<1e-6)break}const o=Math.max(1e-4,e-4e-4);for(let a=0;a<n-1;a++){const l=t[a];if(l<=1e-5){r[a+1]=r[a];continue}const c=o*l,h=r[a+1]-r[a];h>c?r[a+1]=r[a]+c:h<-c&&(r[a+1]=r[a]-c)}}function Go(r,t){const e=r.length,n=Math.max(1,Math.floor(t/2)),i=new Array(e);for(let s=0;s<e;s++){let o=0;for(let a=-n;a<=n;a++){const l=Math.max(0,Math.min(e-1,s+a));o+=r[l]}i[s]=o/(n*2+1)}return i}function mx(r,t={}){if(!Array.isArray(r)||r.length===0)return[];const e=t.maxGrade??ed,n=t.windowSize??nd,i=!!t.clampOnly,s=r.length,o=new Array(Math.max(0,s-1));for(let l=0;l<s-1;l++)o[l]=Math.hypot((r[l+1].x??0)-(r[l].x??0),(r[l+1].z??0)-(r[l].z??0));let a=r.map(l=>Number.isFinite(l.y)?l.y:0);return!i&&s>=3&&(a=Go(a,n),a=Go(a,n),Oc(a,o,e),a=Go(a,Math.max(5,n-2))),Oc(a,o,e),a}function io(r,t,e,n,i,s){const o=i-e,a=s-n,l=o*o+a*a,c=l>1e-8?Math.max(0,Math.min(1,((r-e)*o+(t-n)*a)/l)):0,h=e+o*c,d=n+a*c,u=r-h,f=t-d,g=u*u+f*f;return{cx:h,cz:d,distSq:g,dist:Math.sqrt(g)}}function gx(r){if(!Array.isArray(r)||r.length<3)return r?[...r]:[];const t=[...r].sort((o,a)=>o.x!==a.x?o.x-a.x:o.z-a.z),e=[];for(const o of t)if(e.length===0)e.push(o);else{const a=e[e.length-1];Math.hypot(o.x-a.x,o.z-a.z)>.001&&e.push(o)}if(e.length<3)return e;const n=(o,a,l)=>(a.x-o.x)*(l.z-o.z)-(a.z-o.z)*(l.x-o.x),i=[];for(const o of e){for(;i.length>=2&&n(i[i.length-2],i[i.length-1],o)<=0;)i.pop();i.push(o)}const s=[];for(let o=e.length-1;o>=0;o--){const a=e[o];for(;s.length>=2&&n(s[s.length-2],s[s.length-1],a)<=0;)s.pop();s.push(a)}return i.pop(),s.pop(),i.concat(s)}function id(r,t,e,n=0){const i=e?.length||0;if(i<3)return!1;for(let s=0;s<i;s++){const o=e[s],a=e[(s+1)%i],l=a.x-o.x,c=a.z-o.z,h=Math.hypot(l,c);if(h<1e-6)continue;if(l*(t-o.z)-c*(r-o.x)<n*h)return!1}return!0}function xx(r,t,e){const n=e?.length||0;if(n<3)return{inside:!1,dist:1/0,cx:r,cz:t};if(id(r,t,e,0))return{inside:!0,dist:0,cx:r,cz:t};let i={distSq:1/0,dist:1/0,cx:r,cz:t};for(let s=0;s<n;s++){const o=e[s],a=e[(s+1)%n],l=io(r,t,o.x,o.z,a.x,a.z);l.distSq<i.distSq&&(i=l)}return{inside:!1,dist:i.dist,cx:i.cx,cz:i.cz}}class Bc{constructor(t,e="outbound",n={}){this.raw=t,this.direction=e,this.options=n,this.waypoints=[],this.stops=[],this.totalLength=0,this.grid=new Map,this.cellSize=40,this.drivableSegments=[],this.drivableGrid=new Map,this.drivableCellSize=25,this.drivablePolygons=[],this._buildDirectionData()}_buildDirectionData(){const t=(this.raw.waypoints||[]).map(h=>({...h}));if(!this.options?.skipElevationFilter&&t.length>=2){const h=!!this.raw.meta?.elevationFiltered,d=mx(t,{maxGrade:ed,windowSize:nd,clampOnly:h});for(let u=0;u<t.length;u++)t[u].y=Number(d[u].toFixed(3))}let e=0;this.waypoints=t.map((h,d)=>(d>0&&(e+=Math.hypot(h.x-t[d-1].x,h.z-t[d-1].z)),{x:h.x,y:h.y,z:h.z,s:e,grade:0,width:h.width||10,leftSidewalkWidth:h.leftSidewalkWidth??2.6,rightSidewalkWidth:h.rightSidewalkWidth??2.6,curbHeight:h.curbHeight??.16,curvature:h.curvature??0,sectionTag:h.sectionTag||"",lanes:h.lanes||2,roadName:h.roadName||"浜7系統ルート",highway:h.highway||"secondary",tx:0,tz:1,rx:-1,rz:0,heading:0}));const n=this.waypoints.length;this.totalLength=n>0?this.waypoints[n-1].s:0;for(let h=0;h<n;h++){const d=Math.max(0,h-1),u=Math.min(n-1,h+1),f=this.waypoints[u].x-this.waypoints[d].x,g=this.waypoints[u].z-this.waypoints[d].z,_=Math.max(1e-5,Math.hypot(f,g)),m=f/_,p=g/_,M=-p,v=m,x=Math.max(.5,this.waypoints[u].s-this.waypoints[d].s),T=(this.waypoints[u].y-this.waypoints[d].y)/x;this.waypoints[h].tx=m,this.waypoints[h].tz=p,this.waypoints[h].rx=M,this.waypoints[h].rz=v,this.waypoints[h].grade=T,this.waypoints[h].heading=Math.atan2(m,p);const R=Math.floor(this.waypoints[h].x/this.cellSize),b=Math.floor(this.waypoints[h].z/this.cellSize),w=`${R},${b}`;this.grid.has(w)||this.grid.set(w,[]),this.grid.get(w).push(h)}for(let h=1;h<n-1;h++){let d=(this.waypoints[h+1].heading-this.waypoints[h-1].heading+Math.PI)%(Math.PI*2);d<0&&(d+=Math.PI*2),d-=Math.PI;const u=Math.max(.5,this.waypoints[h+1].s-this.waypoints[h-1].s);this.waypoints[h].curvature=d/u}const i=this.raw.stops||[],s=this.totalLength||(this.waypoints[this.waypoints.length-1]?.s??0),o=Math.min(6.5,s*.5),a=Math.max(o,s-6.5),l=h=>{const d=this.sampleRoadAtS(h-8),u=this.sampleRoadAtS(h+8),f=Math.max(-1,Math.min(1,d.tx*u.tx+d.tz*u.tz));return Math.acos(f)*(180/Math.PI)};let c=-1/0;this.stops=i.map((h,d)=>{const u=Number.isInteger(h.waypointIndex)?h.waypointIndex:-1,f=this.projectClosestPointOnCurve(h.x,h.z,u,45),g=d>0&&Number.isFinite(c)?Math.min(a,Math.max(o,c+4)):o;let _=Math.max(g,Math.min(a,f.s)),m=l(_);if(m>12){const R=_;for(let b=-14;b<=14;b+=1){const w=Math.max(g,Math.min(a,R+b)),S=l(w);(S<m-.5||Math.abs(S-m)<=.5&&Math.abs(w-R)<Math.abs(_-R))&&(m=S,_=w)}}const p=this.sampleRoadAtS(_);c=p.s;const M=p.roadHalfWidth,v=Math.max(.6,M-1.45),x=p.x+p.lx*v,T=p.z+p.lz*v;return{index:d,id:h.id,name:h.name,reading:h.reading,centerX:p.x,centerZ:p.z,x,y:p.y,z:T,s:p.s,waypointIndex:p.index,heading:p.heading,tx:p.tx,tz:p.tz,rx:p.rx,rz:p.rz,lx:p.lx,lz:p.lz,curbOffset:-M,roadHalfWidth:M,isOrigin:d===0,isTerminal:d===i.length-1}}),this._buildDrivableUnionIndex()}_buildDrivableUnionIndex(){this.drivableSegments=[],this.drivableGrid=new Map;const t=this.drivableCellSize,e=(n,i,s,o,a)=>{if(Math.hypot(s-n,o-i)<1e-4)return;const l=this.drivableSegments.length;this.drivableSegments.push({ax:n,az:i,bx:s,bz:o,halfW:a});const c=a+3,h=Math.floor((Math.min(n,s)-c)/t),d=Math.floor((Math.max(n,s)+c)/t),u=Math.floor((Math.min(i,o)-c)/t),f=Math.floor((Math.max(i,o)+c)/t);for(let g=h;g<=d;g++)for(let _=u;_<=f;_++){const m=`${g},${_}`;this.drivableGrid.has(m)||this.drivableGrid.set(m,[]),this.drivableGrid.get(m).push(l)}};for(let n=0;n<this.waypoints.length-1;n++){const i=this.waypoints[n],s=this.waypoints[n+1],o=((i.width||10)+(s.width||10))*.25;e(i.x,i.z,s.x,s.z,o)}for(const n of this.raw.sideRoads||[]){const i=n.points;if(!i||i.length<2)continue;const s=(n.width||7)*.5;for(let o=0;o<i.length-1;o++)e(i[o].x,i[o].z,i[o+1].x,i[o+1].z,s)}}setDrivablePolygons(t){this.drivablePolygons=Array.isArray(t)?t:[]}queryDrivableUnion(t,e){let n=1/0,i=0,s=0;const o=this.drivableCellSize,a=Math.floor(t/o),l=Math.floor(e/o),c=new Set;for(let f=-1;f<=1;f++)for(let g=-1;g<=1;g++){const _=this.drivableGrid.get(`${a+f},${l+g}`);if(_)for(const m of _){if(c.has(m))continue;c.add(m);const p=this.drivableSegments[m],M=io(t,e,p.ax,p.az,p.bx,p.bz),v=M.dist-p.halfW;v<n&&(n=v,i=M.cx-t,s=M.cz-e)}}for(const f of this.drivablePolygons){if(!f||!f.hull||f.hull.length<3)continue;const g=(f.radius||20)+15;if(Math.hypot(t-f.centerX,e-f.centerZ)>g)continue;const _=xx(t,e,f.hull),m=_.inside?-.5:_.dist;m<n&&(n=m,i=_.cx-t,s=_.cz-e)}const h=Math.hypot(i,s),d=h>1e-6?i/h:0,u=h>1e-6?s/h:0;return{inside:n<=0,signedDist:n,pushX:d,pushZ:u}}isPointOnDrivableRoad(t,e,n=0){return this.queryDrivableUnion(t,e).signedDist<=n}sampleRoadAtS(t){const e=this.waypoints;if(!e||e.length===0)return{s:0,x:0,y:0,z:0,width:10,roadHalfWidth:5,grade:0,tx:0,tz:1,rx:-1,rz:0,lx:1,lz:0,heading:0,index:0};if(e.length===1){const y=e[0],C=y.width||10,D=-y.rx,I=-y.rz;return{s:y.s,x:y.x,y:y.y,z:y.z,width:C,roadHalfWidth:C*.5,grade:y.grade||0,tx:y.tx,tz:y.tz,rx:y.rx,rz:y.rz,lx:D,lz:I,heading:y.heading,index:0}}const n=this.totalLength>0?this.totalLength:e[e.length-1].s,i=Math.max(0,Math.min(n,t));let s=0,o=e.length-2;for(;s<o;){const y=s+o+1>>1;e[y].s<=i?s=y:o=y-1}const a=e[s],l=e[s+1],c=Math.max(1e-6,l.s-a.s),h=Math.max(0,Math.min(1,(i-a.s)/c)),d=a.x+(l.x-a.x)*h,u=a.y+(l.y-a.y)*h,f=a.z+(l.z-a.z)*h,g=(a.width||10)+((l.width||10)-(a.width||10))*h,_=(a.grade||0)+((l.grade||0)-(a.grade||0))*h,m=(a.curbHeight??.16)+((l.curbHeight??.16)-(a.curbHeight??.16))*h,p=(a.curvature||0)+((l.curvature||0)-(a.curvature||0))*h;let M=a.tx+(l.tx-a.tx)*h,v=a.tz+(l.tz-a.tz)*h,x=Math.hypot(M,v);x<1e-5&&(M=l.x-a.x,v=l.z-a.z,x=Math.hypot(M,v)),x>1e-6?(M/=x,v/=x):(M=a.tx,v=a.tz);const T=-v,R=M,b=-T,w=-R,S=Math.atan2(M,v);return{s:i,x:d,y:u,z:f,width:g,roadHalfWidth:g*.5,curbHeight:m,curvature:p,grade:_,tx:M,tz:v,rx:T,rz:R,lx:b,lz:w,heading:S,index:h<.5?s:s+1}}projectClosestPointOnCurve(t,e,n=-1,i=60){const s=this.waypoints;if(!s||s.length===0)return{...this.sampleRoadAtS(0),dist:0};if(s.length===1){const u=this.sampleRoadAtS(s[0].s);return{...u,dist:Math.hypot(t-u.x,e-u.z)}}let o=1/0,a=0;const l=n>=0&&n<s.length,c=l?Math.max(0,n-i):0,h=l?Math.min(s.length-2,n+i):s.length-2;for(let u=c;u<=h;u++){const f=s[u],g=s[u+1],_=g.x-f.x,m=g.z-f.z,p=_*_+m*m;let M=0;p>1e-8&&(M=((t-f.x)*_+(e-f.z)*m)/p,M<0?M=0:M>1&&(M=1));const v=f.x+_*M,x=f.z+m*M,T=(t-v)*(t-v)+(e-x)*(e-x);T<o&&(o=T,a=f.s+(g.s-f.s)*M)}return{...this.sampleRoadAtS(a),dist:Math.sqrt(o)}}getSpawnTransform(){const t=this.stops[0],e=this.waypoints[t?.waypointIndex||0]||{x:0,y:0,z:0,rx:-1,rz:0,heading:0,width:10},i=-((e.width||10)*.5-1.75);return{x:e.x+e.rx*i,y:e.y,z:e.z+e.rz*i,heading:e.heading,s:e.s,waypointIndex:t?.waypointIndex||0}}sampleRoad(t,e,n=-1,i=null){const s=this.waypoints.length;if(s===0)return{index:0,s:0,y:0,grade:0,lateralOffset:0,curbDistanceLeft:3,roadHalfWidth:5,heading:0,tx:0,tz:1,rx:-1,rz:0,roadName:"",distToCenter:0};const o=Number.isFinite(i),a=o?Math.sin(i):0,l=o?Math.cos(i):1,c=(C,D)=>{const I=this.waypoints[C],F=t-I.x,G=e-I.z,k=F*F+G*G;let W=0;if(o){const z=a*I.tx+l*I.tz;z<-.25?W+=400:z<.25&&(W+=36*(.25-z))}return D&&n>=0&&(W+=Math.abs(C-n)*.12),{d2:k,score:k+W}};let h=0,d=1/0,u=1/0;if(n>=0&&n<s){const C=Math.max(0,n-12),D=Math.min(s-1,n+24);for(let I=C;I<=D;I++){const{d2:F,score:G}=c(I,!0);G<u&&(u=G,d=F,h=I)}}if(d>900||u>300){d=1/0,u=1/0;const C=Math.floor(t/this.cellSize),D=Math.floor(e/this.cellSize);let I=!1;for(let F=-2;F<=2;F++)for(let G=-2;G<=2;G++){const k=this.grid.get(`${C+F},${D+G}`);if(k){I=!0;for(const W of k){const{d2:z,score:$}=c(W,!1);$<u&&(u=$,d=z,h=W)}}}if(!I||d>1600)for(let F=0;F<s;F++){const{d2:G,score:k}=c(F,!1);k<u&&(u=k,d=G,h=F)}}const f=this.waypoints[h],g=Math.min(s-1,h+1),_=Math.max(0,h-1),m=t-f.x,p=e-f.z,M=m*f.tx+p*f.tz,v=m*f.rx+p*f.rz;let x=f.y,T=f.grade,R=f.width||10,b=f.curbHeight??.16,w=f.curvature||0;if(M>0&&g!==h){const C=Math.max(.5,this.waypoints[g].s-f.s),D=Math.min(1,M/C);x=f.y+(this.waypoints[g].y-f.y)*D,T=f.grade+(this.waypoints[g].grade-f.grade)*D,R=(f.width||10)+((this.waypoints[g].width||10)-(f.width||10))*D,b=(f.curbHeight??.16)+((this.waypoints[g].curbHeight??.16)-(f.curbHeight??.16))*D,w=(f.curvature||0)+((this.waypoints[g].curvature||0)-(f.curvature||0))*D}else if(M<0&&_!==h){const C=Math.max(.5,f.s-this.waypoints[_].s),D=Math.min(1,-M/C);x=f.y+(this.waypoints[_].y-f.y)*D,T=f.grade+(this.waypoints[_].grade-f.grade)*D,R=(f.width||10)+((this.waypoints[_].width||10)-(f.width||10))*D,b=(f.curbHeight??.16)+((this.waypoints[_].curbHeight??.16)-(f.curbHeight??.16))*D,w=(f.curvature||0)+((this.waypoints[_].curvature||0)-(f.curvature||0))*D}const S=R*.5,y=v- -S;return{index:h,s:f.s+M,y:x,grade:T,lateralOffset:v,curbDistanceLeft:y,roadHalfWidth:S,curbHeight:b,curvature:w,heading:f.heading,tx:f.tx,tz:f.tz,rx:f.rx,rz:f.rz,roadName:f.roadName,distToCenter:Math.sqrt(d)}}}const Ga=[{id:"hama7",routeNo:"浜7",title:"浜7系統（横浜駅西口 ⇔ 横浜車庫）",via:"岡野町・浅間下・北軽井沢・三ツ沢公園経由",outbound:{file:"./data/route-hama7.json",destText:"横浜車庫",sub:"三ツ沢公園経由",dirTitle:"往路：横浜駅西口 → 横浜車庫",dirSub:"岡野町・浅間下・北軽井沢・三ツ沢公園 経由（上り坂基調）"},inbound:{file:"./data/route_inbound.json",destText:"横浜駅西口",sub:"浅間下・岡野町経由",dirTitle:"復路：横浜車庫 → 横浜駅西口",dirSub:"片倉町入口・三ツ沢公園・北軽井沢・浅間下 経由（下り坂基調）"}},{id:"hama1",routeNo:"浜1",title:"浜1系統（横浜駅西口 ⇔ 西菅田団地）",via:"岡野町・三ツ沢公園・片倉町入口・三枚町・羽沢団地前経由",outbound:{file:"./routes/hama1_outbound.json",destText:"西菅田団地",sub:"片倉町入口・羽沢団地経由",dirTitle:"往路：横浜駅西口 → 西菅田団地（14停）",dirSub:"岡野町・北軽井沢・三ツ沢公園・片倉町入口・三枚町・羽沢団地前 経由"},inbound:{file:"./routes/hama1_inbound.json",destText:"横浜駅西口",sub:"羽沢団地・三ツ沢公園経由",dirTitle:"復路：西菅田団地 → 横浜駅西口（14停）",dirSub:"菅田の丘小学校下・羽沢団地前・片倉町入口・三ツ沢公園・岡野町 経由"}},{id:"hama1_kozukue",routeNo:"浜1",title:"浜1系統（横浜駅西口 ⇔ 小机駅）",via:"岡野町・片倉町入口・西菅田団地・菅田ハイツ入口・泉谷寺前経由",outbound:{file:"./routes/hama1_kozukue_outbound.json",destText:"小机駅",viaBadge:"",sub:"西菅田団地・小川橋経由",dirTitle:"往路：横浜駅西口 → 西菅田団地 → 小机駅（22停）",dirSub:"片倉町入口・羽沢団地前・西菅田団地・小川橋・城郷中学校・小机辻 経由"},inbound:{file:"./routes/hama1_kozukue_inbound.json",destText:"横浜駅西口",viaBadge:"",sub:"小机辻・西菅田団地経由",dirTitle:"復路：小机駅 → 西菅田団地 → 横浜駅西口（22停）",dirSub:"小机辻・泉谷寺前・菅田ハイツ入口・西菅田団地・羽沢団地前・片倉町入口 経由"}},{id:"hama1_shinyokohama",routeNo:"浜1",title:"浜1系統（横浜駅西口 ⇔ 新横浜駅）",via:"岡野町・西菅田団地・小机駅・鳥山・又口橋経由",outbound:{file:"./routes/hama1_shinyokohama_outbound.json",destText:"新横浜駅",viaBadge:"",sub:"西菅田団地・小机駅経由",dirTitle:"往路：横浜駅西口 → 小机駅 → 新横浜駅（25停）",dirSub:"片倉町入口・西菅田団地・小机駅・鳥山・又口橋 経由"},inbound:{file:"./routes/hama1_shinyokohama_inbound.json",destText:"横浜駅西口",viaBadge:"",sub:"小机駅・西菅田団地経由",dirTitle:"復路：新横浜駅 → 小机駅 → 横浜駅西口（25停）",dirSub:"又口橋・鳥山・小机駅・西菅田団地・片倉町入口・岡野町 経由"}},{id:"hama10",routeNo:"浜10",hidden:!0,title:"浜10系統（横浜駅西口 ⇔ 横浜国立大学・国大循環）",via:"岡野町・三ツ沢公園・三ツ沢西町・岡沢町・国大構内循環",outbound:{file:"./routes/hama10_outbound.json",destText:"横浜国大（循環）",viaBadge:"",sub:"三ツ沢公園・国大構内循環",dirTitle:"通し循環：横浜駅西口 → 国大循環 → 横浜駅西口（28停）",dirSub:"三ツ沢公園・岡沢町・正門前・国大西・大学会館・常盤台住宅・横浜駅西口"},inbound:{file:"./routes/hama10_inbound.json",destText:"横浜駅西口",viaBadge:"",sub:"大学会館・三ツ沢公園経由",dirTitle:"復路：国大西 → 横浜駅西口（16停）",dirSub:"国大北・国大中央・大学会館前・国大南門・常盤台住宅・三ツ沢公園 経由"}},{id:"hama11",routeNo:"浜11",title:"浜11系統（横浜駅西口 ⇔ 上星川駅・釜台経由）",via:"岡野町・三ツ沢公園・三ツ沢西町・釜台住宅第3経由",outbound:{file:"./routes/hama11_outbound.json",destText:"上星川",viaBadge:"釜台",sub:"釜台・三ツ沢公園経由",dirTitle:"往路：横浜駅西口 → 上星川駅（17停）",dirSub:"三ツ沢公園・三ツ沢西町・峰沢町・ひじりが丘・釜台住宅第1〜3 経由"},inbound:{file:"./routes/hama11_inbound.json",destText:"横浜駅西口",viaBadge:"",sub:"保土ケ谷中央病院・釜台経由",dirTitle:"復路：上星川駅 → 横浜駅西口（19停・中央病院経由）",dirSub:"釜台住宅第3・横浜保土ケ谷中央病院・釜台住宅第2〜1・三ツ沢公園 経由"}},{id:"hama11_kamadai3",routeNo:"浜11",title:"浜11系統 区間便（横浜駅西口 ⇔ 釜台住宅第3）",via:"岡野町・三ツ沢公園・三ツ沢西町・ひじりが丘・釜台住宅経由",outbound:{file:"./routes/hama11_kamadai3_outbound.json",destText:"釜台住宅第3",viaBadge:"",sub:"ひじりが丘・釜台住宅経由",dirTitle:"往路：横浜駅西口 → 釜台住宅第3（14停）",dirSub:"三ツ沢公園・三ツ沢西町・峰沢町・ひじりが丘・釜台住宅第1〜3 経由"},inbound:{file:"./routes/hama11_kamadai3_inbound.json",destText:"横浜駅西口",viaBadge:"",sub:"保土ケ谷中央病院・釜台経由",dirTitle:"復路：釜台住宅第3 → 横浜駅西口（16停・中央病院経由）",dirSub:"釜台住宅第3・釜台住宅第2・横浜保土ケ谷中央病院・三ツ沢公園 経由"}},{id:"hama13",routeNo:"浜13",title:"浜13系統（横浜駅西口 ⇔ 上星川駅・羽沢経由）",via:"岡野町・三ツ沢公園・片倉町入口・三枚町・羽沢経由",outbound:{file:"./routes/hama13_outbound.json",destText:"上星川",viaBadge:"羽沢",sub:"羽沢・三枚町経由",dirTitle:"往路：横浜駅西口 → 上星川駅（17停）",dirSub:"岡野町・三ツ沢公園・片倉町入口・三枚町・羽沢・川島住宅 経由"},inbound:{file:"./routes/hama13_inbound.json",destText:"横浜駅西口",viaBadge:"",sub:"羽沢・三ツ沢公園経由",dirTitle:"復路：上星川駅 → 横浜駅西口（17停）",dirSub:"杉山神社前・川島住宅・羽沢・三枚町・片倉町入口・三ツ沢公園 経由"}},{id:"hama83",routeNo:"浜83",title:"浜83系統（横浜駅西口 ⇔ 上菅田東部公園）",via:"岡野町・三ツ沢公園・片倉町入口・羽沢団地前・東泉寺前経由",outbound:{file:"./routes/hama83_outbound.json",destText:"上菅田東部公園",viaBadge:"",sub:"羽沢団地・神保境経由",dirTitle:"往路：横浜駅西口 → 上菅田東部公園（16停）",dirSub:"岡野町・三ツ沢公園・片倉町入口・羽沢団地前・東泉寺前・神保境 経由"},inbound:{file:"./routes/hama83_inbound.json",destText:"横浜駅西口",viaBadge:"",sub:"東泉寺前・三ツ沢公園経由",dirTitle:"復路：上菅田東部公園 → 横浜駅西口（16停）",dirSub:"神保境・羽沢幼稚園入口・東泉寺前・羽沢団地前・片倉町入口 経由"}}];function zc(r){return Ga.find(t=>t.id===r)||Ga[0]}function _x(r){return!r||r.id==="kaisou"?"回送":r.id==="sotetsu"?"相鉄バス":r.viaBadge?`${r.routeNo} ${r.viaBadge} ${r.text}`:`${r.routeNo} ${r.text}`}function Mx(r){const t=r||Ga[0];return[{id:`${t.id}_outbound`,emissiveKey:"outbound",routeNo:t.routeNo,viaBadge:t.outbound.viaBadge||"",text:t.outbound.destText,sub:t.outbound.sub,isNonService:!1},{id:`${t.id}_inbound`,emissiveKey:"inbound",routeNo:t.routeNo,viaBadge:t.inbound.viaBadge||"",text:t.inbound.destText,sub:t.inbound.sub,isNonService:!1},{id:"kaisou",emissiveKey:"kaisou",routeNo:"回送",viaBadge:"",text:"回　送",sub:"Out of Service",isNonService:!0},{id:"sotetsu",emissiveKey:"sotetsu",routeNo:"相鉄",viaBadge:"",text:"相鉄バス",sub:"SOTETSU BUS",isNonService:!0}]}function Xi(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new fe;let c=0;for(let h=0;h<r.length;++h){const d=r[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const d=[];for(let u=0;u<r.length;++u){const f=r[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=r[u].attributes.position.count}l.setIndex(d)}for(const h in s){const d=kc(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);const g=kc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function kc(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new be(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){const _=h.getComponent(u,g);a.setComponent(u+d,g,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Gc(r,t){if(t===Hd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Fa||t===wh){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Fa)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function vx(){const r=document.createElement("canvas");r.width=256,r.height=256;const t=r.getContext("2d");t.fillStyle="#333840",t.fillRect(0,0,256,256);for(let n=0;n<4500;n++){const i=Math.random()*256,s=Math.random()*256,o=38+Math.floor(Math.random()*32);t.fillStyle=`rgb(${o},${o+2},${o+5})`,t.fillRect(i,s,2,2)}const e=new Ke(r);return e.wrapS=Ye,e.wrapT=Ye,e.repeat.set(2,16),e.colorSpace=se,e}function yx(){const r=document.createElement("canvas");r.width=256,r.height=256;const t=r.getContext("2d");t.fillStyle="#9aa1a8",t.fillRect(0,0,256,256),t.strokeStyle="#7e868e",t.lineWidth=2;for(let n=0;n<256;n+=32)for(let i=0;i<256;i+=32){const s=144+(i*7+n*13)%16;t.fillStyle=`rgb(${s},${s+2},${s+5})`,t.fillRect(i+1,n+1,30,30)}const e=new Ke(r);return e.wrapS=Ye,e.wrapT=Ye,e.repeat.set(1,20),e.colorSpace=se,e}function Sx(r){const t=document.createElement("canvas");t.width=128,t.height=256;const e=t.getContext("2d"),n=[{wall:"#94a3b8",win:"#1e3a5f",trim:"#64748b"},{wall:"#cbd5e1",win:"#233b53",trim:"#94a3b8"},{wall:"#e2e8f0",win:"#2c3e50",trim:"#cbd5e1"},{wall:"#f1ede4",win:"#334155",trim:"#d6d0c4"},{wall:"#e6dccb",win:"#374151",trim:"#c9bca8"},{wall:"#9ca3af",win:"#1f2937",trim:"#4b5563"}],i=n[r%n.length];e.fillStyle=i.wall,e.fillRect(0,0,128,256);const s=r<=2?8:4,o=256/s;for(let l=0;l<s;l++){const c=l*o;e.fillStyle=i.trim,e.fillRect(0,c,128,3);for(let h=0;h<4;h++)e.fillStyle=i.win,e.fillRect(10+h*30,c+7,18,o*.54)}const a=new Ke(t);return a.wrapS=Ye,a.wrapT=Ye,a.colorSpace=se,a}function qi(r,t,e,n=0,i=1,s=.1,o=null){const a=r.length,l=[],c=[],h=[],d=[];for(let f=0;f<a;f++){const g=r[f],_=t(g,f),m=e(g,f),p=typeof n=="function"?n(g,f):n,M=g.y+p,v=g.x+g.rx*_,x=g.z+g.rz*_,T=g.x+g.rx*m,R=g.z+g.rz*m;l.push(v,M,x,T,M,R),c.push(0,1,0,0,1,0);const b=g.s*s;if(h.push(0,b,i,b),f<a-1&&(!o||o[f])){const w=f*2;d.push(w,w+1,w+2,w+1,w+3,w+2)}}const u=new fe;return u.setAttribute("position",new Wt(l,3)),u.setAttribute("normal",new Wt(c,3)),u.setAttribute("uv",new Wt(h,2)),u.setIndex(d),u.computeVertexNormals(),u}function Lr(r,t,e,n,i,s){const o=i-e,a=s-n,l=o*o+a*a,c=l>1e-8?Math.max(0,Math.min(1,((r-e)*o+(t-n)*a)/l)):0,h=r-(e+o*c),d=t-(n+a*c);return h*h+d*d}function Xr(r,t={}){const e=t.overlapDistM??8,n=t.parallelDotMin??.72,i=t.minRouteGapM??45,s=t.cellSize??24,o=r?.length||0,a=Math.max(0,o-1),l=new Uint8Array(a),c=new Uint8Array(o),h=new Uint8Array(a),d=new Uint8Array(a);if(a===0)return{keepSegment:l,keepVertex:c,leftSidewalkMask:h,rightSidewalkMask:d,skippedCount:0,totalSegments:0,isPointOnOtherRoad:()=>!1};const u=new Array(a),f=new Map,g=new Map;let _=0;for(let b=0;b<a;b++){const w=r[b],S=r[b+1],y=S.x-w.x,C=S.z-w.z,D=Math.hypot(y,C)||1,I=y/D,F=C/D,G=(w.x+S.x)*.5,k=(w.z+S.z)*.5,W=(w.width||10)*.5,z=((w.s||0)+(S.s||0))*.5,$={ax:w.x,az:w.z,bx:S.x,bz:S.z,mx:G,mz:k,tx:I,tz:F,halfW:W,sMid:z};u[b]=$;const et=Math.floor(G/s),lt=Math.floor(k/s),ht=`${et},${lt}`;g.has(ht)||g.set(ht,[]),g.get(ht).push(b);let Rt=!1;for(let Y=-1;Y<=1&&!Rt;Y++)for(let nt=-1;nt<=1&&!Rt;nt++){const ut=f.get(`${et+Y},${lt+nt}`);if(ut)for(const st of ut){const J=u[st],At=I*J.tx+F*J.tz,St=At<=-.75,Gt=St?Math.min(i,26):i;if(Math.abs(z-J.sMid)<Gt||Math.abs(At)<n)continue;const Bt=St?Math.max(e,11.5):e;if(Lr(G,k,J.ax,J.az,J.bx,J.bz)<=Bt*Bt){Rt=!0;break}}}Rt?(l[b]=0,_++):(l[b]=1,c[b]=1,c[b+1]=1,f.has(ht)||f.set(ht,[]),f.get(ht).push(b))}const m=t.junctionKeepRadiusM??15,p=[];for(let b=0;b<a-1;b++)if(l[b]!==l[b+1]){const w=r[b+1];p.push({x:w.x,z:w.z,s:w.s||0,segIdx:b+1})}if(p.length>0&&m>0){const b=m*m;for(let w=0;w<a;w++){if(l[w])continue;const S=u[w];p.some(C=>{if(Math.abs(S.sMid-C.s)>m+8)return!1;const D=S.mx-C.x,I=S.mz-C.z;return D*D+I*I<=b})&&(l[w]=1,c[w]=1,c[w+1]=1,_=Math.max(0,_-1))}}const M=(b,w,S,y=.8)=>{const C=Math.floor(b/s),D=Math.floor(w/s);for(let I=-1;I<=1;I++)for(let F=-1;F<=1;F++){const G=g.get(`${C+I},${D+F}`);if(G)for(const k of G){if(!l[k])continue;const W=u[k];if(Math.abs(S-W.sMid)<18)continue;const z=W.halfW+y;if(Lr(b,w,W.ax,W.az,W.bx,W.bz)<z*z)return!0}}return!1},v=(b,w,S=.65)=>{const y=Math.floor(b/s),C=Math.floor(w/s);for(let D=-1;D<=1;D++)for(let I=-1;I<=1;I++){const F=g.get(`${y+D},${C+I}`);if(F)for(const G of F){const k=u[G],W=k.halfW+S;if(Lr(b,w,k.ax,k.az,k.bx,k.bz)<W*W)return!0}}return!1},x=new Uint8Array(a),T=[];for(const b of p){if(T.some(z=>Math.hypot(b.x-z.centerX,b.z-z.centerZ)<14))continue;const w=Math.max(0,Math.min(a-1,l[b.segIdx]?b.segIdx:b.segIdx-1)),S=u[w];let y=null,C=16;for(let z=0;z<a;z++){if(!l[z])continue;const $=u[z];if(Math.abs($.sMid-b.s)<18)continue;const et=Math.hypot($.mx-b.x,$.mz-b.z);et<C&&(C=et,y=$)}if(!y||Math.abs(S.tx*y.tx+S.tz*y.tz)>=.88)continue;const D=(b.x+y.mx)*.5,I=(b.z+y.mz)*.5,F=[];let G=0,k=0;for(let z=0;z<a;z++){if(!l[z])continue;const $=u[z];if(Math.hypot($.mx-D,$.mz-I)>12.5)continue;const et=r[z],lt=r[z+1];for(const ht of[et,lt]){const Rt=(ht.width||10)*.5,Y=ht.y??0;F.push({x:ht.x-ht.rx*Rt,z:ht.z-ht.rz*Rt,y:Y}),F.push({x:ht.x+ht.rx*Rt,z:ht.z+ht.rz*Rt,y:Y}),G+=Y,k++}}const W=gx(F);if(W.length>=3){let z=0;for(const $ of W){const et=Math.hypot($.x-D,$.z-I);et>z&&(z=et)}T.push({hull:W,centerX:D,centerZ:I,avgY:k>0?G/k:0,radius:z})}}const R=(b,w)=>T.some(S=>id(b,w,S.hull,.35));for(let b=0;b<a;b++){if(!l[b])continue;const w=r[b],S=r[b+1];let y=!1,C=!1,D=!1;for(const I of[0,.5,1]){const F=w.x+(S.x-w.x)*I,G=w.z+(S.z-w.z)*I,k=Math.hypot(w.rx+(S.rx-w.rx)*I,w.rz+(S.rz-w.rz)*I)||1,W=(w.rx+(S.rx-w.rx)*I)/k,z=(w.rz+(S.rz-w.rz)*I)/k,$=((w.width||10)+((S.width||10)-(w.width||10))*I)*.5,et=(w.s||0)+((S.s||0)-(w.s||0))*I,lt=F-W*($+1.3),ht=G-z*($+1.3),Rt=F-W*($+.25),Y=G-z*($+.25),nt=F-W*$,ut=G-z*$,st=F+W*($+1.3),J=G+z*($+1.3),At=F+W*($+.25),St=G+z*($+.25),Gt=F+W*$,It=G+z*$;(M(lt,ht,et,.9)||M(Rt,Y,et,.45)||R(nt,ut))&&(y=!0),(M(st,J,et,.9)||M(At,St,et,.45)||R(Gt,It))&&(C=!0),(M(F,G,et,.8)||I===.5&&R(F,G))&&(D=!0)}h[b]=y?0:1,d[b]=C?0:1,x[b]=D?0:1}return{keepSegment:l,keepVertex:c,leftSidewalkMask:h,rightSidewalkMask:d,centerLineMask:x,junctionPoints:p,junctionPads:T,skippedCount:_,totalSegments:a,isPointOnOtherRoad:M,isPointOnAnyRoad:v}}function _l(r,t,e={}){if(!Array.isArray(r)||r.length===0)return[];if(!Array.isArray(t)||t.length<2)return r;const n=e.maxDistM??12,i=e.parallelDotMin??.5,s=e.wideParallelDistM??14.5,o=e.wideParallelDotMin??.72,a=40,l=[],c=new Map;for(let u=0;u<t.length-1;u++){const f=t[u],g=t[u+1],_=g.x-f.x,m=g.z-f.z,p=Math.hypot(_,m)||1,M={ax:f.x,az:f.z,bx:g.x,bz:g.z,tx:_/p,tz:m/p},v=l.length;l.push(M);const x=Math.floor((Math.min(f.x,g.x)-20)/a),T=Math.floor((Math.max(f.x,g.x)+20)/a),R=Math.floor((Math.min(f.z,g.z)-20)/a),b=Math.floor((Math.max(f.z,g.z)+20)/a);for(let w=x;w<=T;w++)for(let S=R;S<=b;S++){const y=`${w},${S}`;c.has(y)||c.set(y,[]),c.get(y).push(v)}}const h=(u,f,g,_)=>{const m=Math.floor(u/a),p=Math.floor(f/a);let M=1/0,v=0,x=0;const T=new Set;for(let R=-1;R<=1;R++)for(let b=-1;b<=1;b++){const w=c.get(`${m+R},${p+b}`);if(w)for(const S of w){if(T.has(S))continue;T.add(S);const y=l[S],C=Math.sqrt(Lr(u,f,y.ax,y.az,y.bx,y.bz));if(C<M&&(M=C),g!==null){const D=Math.abs(g*y.tx+_*y.tz);C<=n&&D>v&&(v=D),C<=s&&D>x&&(x=D)}}}return{minD:M,maxDotWithin12:v,maxDotWithinWide:x}},d=[];for(const u of r){const f=u?.points;if(!f||f.length<2)continue;let g=[];const _=()=>{if(g.length>=2){let m=0;for(let v=1;v<g.length;v++)m+=Math.hypot(g[v].x-g[v-1].x,g[v].z-g[v-1].z);const p=h(g[0].x,g[0].z,null,null).minD,M=h(g[g.length-1].x,g[g.length-1].z,null,null).minD;m<6&&Math.max(p,M)<=n||d.push({...u,points:g})}g=[]};for(let m=0;m<f.length-1;m++){const p=f[m],M=f[m+1],v=M.x-p.x,x=M.z-p.z,T=Math.hypot(v,x)||1,R=v/T,b=x/T,w=(p.x+M.x)*.5,S=(p.z+M.z)*.5,y=h(w,S,R,b),C=h(p.x,p.z,R,b),D=h(M.x,M.z,R,b),I=y.maxDotWithin12>=i||y.maxDotWithinWide>=o||(C.maxDotWithin12>=i||C.maxDotWithinWide>=o)&&y.minD<=s||(D.maxDotWithin12>=i||D.maxDotWithinWide>=o)&&y.minD<=s,F=C.minD<=n&&D.minD<=n&&y.minD<=n;I||F?_():(g.length===0&&g.push(p),g.push(M))}_()}return d}function Ha(r,t,e){const n=e.bx-e.ax,i=e.bz-e.az,s=n*n+i*i,o=s>1e-8?Math.max(0,Math.min(1,((r-e.ax)*n+(t-e.az)*i)/s)):0,a=e.ax+n*o,l=e.az+i*o,c=Math.hypot(r-a,t-l),h=e.ay+(e.by-e.ay)*o;return{dist:c,roadY:h}}function bx(r,t=[],e=6,n=105){const i=[];for(const M of r)for(let v=0;v<M.length-1;v++){const x=M[v],T=M[v+1];i.push({ax:x.x,az:x.z,ay:x.y??0,bx:T.x,bz:T.z,by:T.y??0,halfW:(x.width||10)*.5})}for(const M of t){const v=M.points||[];for(let x=0;x<v.length-1;x++){const T=v[x],R=v[x+1];i.push({ax:T.x,az:T.z,ay:T.y??0,bx:R.x,bz:R.z,by:R.y??0,halfW:(M.width||7.5)*.5})}}if(i.length===0)return{positions:[],normals:[],uvs:[],indices:[],segments:i};let s=1/0,o=-1/0,a=1/0,l=-1/0;for(const M of i)s=Math.min(s,M.ax,M.bx),o=Math.max(o,M.ax,M.bx),a=Math.min(a,M.az,M.bz),l=Math.max(l,M.az,M.bz);s=Math.floor((s-n)/e)*e,a=Math.floor((a-n)/e)*e,o=Math.ceil((o+n)/e)*e,l=Math.ceil((l+n)/e)*e;const c=Math.ceil((o-s)/e)+1,h=Math.ceil((l-a)/e)+1,d=40,u=new Map;i.forEach((M,v)=>{const x=Math.floor((Math.min(M.ax,M.bx)-n)/d),T=Math.floor((Math.max(M.ax,M.bx)+n)/d),R=Math.floor((Math.min(M.az,M.bz)-n)/d),b=Math.floor((Math.max(M.az,M.bz)+n)/d);for(let w=x;w<=T;w++)for(let S=R;S<=b;S++){const y=`${w},${S}`;u.has(y)||u.set(y,[]),u.get(y).push(v)}});const f=new Int32Array(c*h).fill(-1),g=[],_=[],m=[],p=(M,v)=>{const x=v*c+M,T=f[x];if(T>=0)return T;const R=s+M*e,b=a+v*e,w=Math.floor(R/d),S=Math.floor(b/d),y=u.get(`${w},${S}`);if(!y||y.length===0)return-1;let C=1/0,D=0,I=0,F=1/0;for(const W of y){const z=i[W],{dist:$,roadY:et}=Ha(R,b,z);if($<C&&(C=$),$<=n+10){const ht=1/($*$+6);D+=ht,I+=ht*(et-.35)}const lt=z.halfW+2.6+2;$<=lt?F=Math.min(F,et-.35):$<=lt+e*1.25&&(F=Math.min(F,et-.35+($-lt)*.04))}if(C>n||D<=0)return-1;let G=I/D;F<1/0&&(G=Math.min(G,F));const k=g.length/3;return g.push(R,G,b),_.push(R*.02,b*.02),f[x]=k,k};for(let M=0;M<h-1;M++)for(let v=0;v<c-1;v++){const x=s+(v+.5)*e,T=a+(M+.5)*e,R=u.get(`${Math.floor(x/d)},${Math.floor(T/d)}`);if(!R||R.length===0)continue;let b=!1;for(const D of R)if(Ha(x,T,i[D]).dist<=n-e){b=!0;break}if(!b)continue;const w=p(v,M),S=p(v+1,M),y=p(v,M+1),C=p(v+1,M+1);w>=0&&S>=0&&y>=0&&C>=0&&m.push(w,y,S,S,y,C)}return{positions:g,uvs:_,indices:m,segments:i}}const Nr=500;function Tx(r,t=[],e=40,n=Nr){const i=[];for(const b of r)if(!(!b||b.length<2))for(let w=0;w<b.length-1;w++){const S=b[w],y=b[w+1];i.push({ax:S.x,az:S.z,ay:S.y??0,bx:y.x,bz:y.z,by:y.y??0,halfW:(S.width||10)*.5})}for(const b of t){const w=b.points||[];for(let S=0;S<w.length-1;S++){const y=w[S],C=w[S+1];i.push({ax:y.x,az:y.z,ay:y.y??0,bx:C.x,bz:C.z,by:C.y??0,halfW:(b.width||7.5)*.5})}}if(i.length===0)return{positions:[],uvs:[],indices:[],bounds:null};let s=1/0,o=-1/0,a=1/0,l=-1/0;for(const b of i)s=Math.min(s,b.ax,b.bx),o=Math.max(o,b.ax,b.bx),a=Math.min(a,b.az,b.bz),l=Math.max(l,b.az,b.bz);const c=Math.floor((s-n)/e)*e,h=Math.floor((a-n)/e)*e,d=Math.ceil((o+n)/e)*e,u=Math.ceil((l+n)/e)*e,f=Math.ceil((d-c)/e)+1,g=Math.ceil((u-h)/e)+1,_=Math.max(1,Math.floor(i.length/450)),m=[];for(let b=0;b<i.length;b+=_)m.push(i[b]);const p=80,M=new Map,v=e+40;i.forEach((b,w)=>{const S=Math.floor((Math.min(b.ax,b.bx)-v)/p),y=Math.floor((Math.max(b.ax,b.bx)+v)/p),C=Math.floor((Math.min(b.az,b.bz)-v)/p),D=Math.floor((Math.max(b.az,b.bz)+v)/p);for(let I=S;I<=y;I++)for(let F=C;F<=D;F++){const G=`${I},${F}`;M.has(G)||M.set(G,[]),M.get(G).push(w)}});const x=new Array(f*g*3),T=new Array(f*g*2);for(let b=0;b<g;b++){const w=h+b*e,S=Math.floor(w/p);for(let y=0;y<f;y++){const C=c+y*e,D=Math.floor(C/p);let I=0,F=0,G=1/0;const k=M.get(`${D},${S}`);if(k)for(const $ of k){const et=i[$],{dist:lt,roadY:ht}=Ha(C,w,et),Rt=1/(lt*lt+220);I+=Rt,F+=Rt*(ht-.85),lt<=et.halfW+e*1.4+4&&(G=Math.min(G,ht-.85))}if(I<=0)for(let $=0;$<m.length;$++){const et=m[$],lt=(et.ax+et.bx)*.5,ht=(et.az+et.bz)*.5,Y=1/((C-lt)*(C-lt)+(w-ht)*(w-ht)+1200);I+=Y,F+=Y*((et.ay+et.by)*.5-1.2)}let W=I>0?F/I:-1.2;G<1/0&&(W=Math.min(W,G));const z=b*f+y;x[z*3]=C,x[z*3+1]=W,x[z*3+2]=w,T[z*2]=C*.01,T[z*2+1]=w*.01}}const R=[];for(let b=0;b<g-1;b++)for(let w=0;w<f-1;w++){const S=b*f+w,y=S+1,C=(b+1)*f+w,D=C+1;R.push(S,C,y,y,C,D)}return{positions:x,uvs:T,indices:R,bounds:{minX:c,maxX:d,minZ:h,maxZ:u}}}const Va={green:20,yellow:3,red:18,total:41},wx=3.5;function Ex(r,t=0,e=Va){const n=r+t,i=Math.floor(n/e.total),s=(n%e.total+e.total)%e.total;return{state:s<e.green?"green":s<e.green+e.yellow?"yellow":"red",cycleIndex:i,t:s}}function Ax(r,t,e=.45){const n=r.sampleRoadAtS(t-e*.5),i=r.sampleRoadAtS(t+e*.5),s=n.roadHalfWidth-.3,o=.14,a=i.roadHalfWidth-.3,l=.14,c=n.y+.024,h=i.y+.024,d=new Float32Array([n.x+n.lx*s,c,n.z+n.lz*s,n.x+n.lx*o,c,n.z+n.lz*o,i.x+i.lx*a,h,i.z+i.lz*a,i.x+i.lx*l,h,i.z+i.lz*l]),u=new Float32Array([0,0,1,0,0,1,1,1]),f=new fe;return f.setAttribute("position",new be(d,3)),f.setAttribute("uv",new be(u,2)),f.setIndex([0,1,2,1,3,2]),f.computeVertexNormals(),f}function Rx(r){const t=r.raw.intersections||[],e=[];let n=0;for(let i=0;i<t.length;i++){const s=t[i];if(!s.hasSignal)continue;const o=Number.isInteger(s.waypointIndex)?s.waypointIndex:-1,a=r.projectClosestPointOnCurve(s.x,s.z,o,40),l=a.s,c=Math.max(.5,l-wx),h=r.sampleRoadAtS(c),d=n*13%Va.total;e.push({id:`signal_${n}`,index:n,intersectionIndex:i,crossRoadName:s.crossRoadName||"交差点",signalS:l,stopLineS:c,signalSample:a,stopLinePos:{x:h.x,y:h.y,z:h.z},tx:h.tx,tz:h.tz,lx:h.lx,lz:h.lz,roadHalfWidth:h.roadHalfWidth,phaseOffset:d,cycleDuration:Va.total,state:"green",cycleIndex:0,triggeredCycleIndex:-1}),n++}return e}function Cx(r,t,e,n=12){return t===-1&&e.some(i=>Math.abs(r-i.signalS)<n)}function Px(){const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,64);e.addColorStop(0,"rgba(255, 255, 255, 1.0)"),e.addColorStop(.35,"rgba(255, 255, 255, 0.55)"),e.addColorStop(1,"rgba(255, 255, 255, 0.0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new Ke(r);return n.colorSpace=se,n}const Qe={mapSize:2048,frustumHalfSize:60,bias:-5e-4,normalBias:.04,near:20,far:500,offset:{x:110,y:200,z:85}};class Ix{constructor(t,e,n="standard",i=[]){this.scene=t,this.route=e,this.quality=n,this.allRoutePolylines=i,this.trafficLights=[],this.rootGroup=new ae,this.scene.add(this.rootGroup)}build(){this._buildSkyAndLighting(),this._buildTerrainBase(),this._buildMainRoad(),this._buildSideRoads(),this._buildIntersections(),this._buildBuildings(),this._buildYokohamaDepot(),this._buildTreesAndPoles()}_buildSkyAndLighting(){this.scene.background=new Ot("#9ec5e8"),this.scene.fog=new al("#b8d4ec",this.quality==="low"?.0024:.0016);const t=new gf("#dff0ff","#4b5548",.92);this.scene.add(t);const e=new $h("#fff7e8",1.45);if(e.position.set(Qe.offset.x,Qe.offset.y,Qe.offset.z),this.quality!=="low"){e.castShadow=!0,e.shadow.mapSize.set(Qe.mapSize,Qe.mapSize),e.shadow.bias=Qe.bias,e.shadow.normalBias=Qe.normalBias,e.shadow.camera.near=Qe.near,e.shadow.camera.far=Qe.far;const n=Qe.frustumHalfSize;e.shadow.camera.left=-n,e.shadow.camera.right=n,e.shadow.camera.top=n,e.shadow.camera.bottom=-n}this.scene.add(e),this.scene.add(e.target),this.sunLight=e}_buildTerrainBase(){const t=this.route.waypoints;if(t.length===0)return;const e=this.allRoutePolylines.length>0?this.allRoutePolylines:[t];let n=1/0,i=-1/0,s=1/0,o=-1/0,a=1/0;for(const v of e)for(const x of v)x.x<n&&(n=x.x),x.x>i&&(i=x.x),x.z<s&&(s=x.z),x.z>o&&(o=x.z),(x.y??0)<a&&(a=x.y??0);const l=(n+i)*.5,c=(s+o)*.5,h=Math.max(12e3,i-n+Nr*4),d=Math.max(12e3,o-s+Nr*4),u=new Pe(h,d),f=new Ut({color:"#6b7b63"}),g=new rt(u,f);g.rotation.x=-Math.PI/2,g.position.set(l,a-10,c),this.rootGroup.add(g);const _=this.quality==="low"?50:40,m=Tx(e,this.route.raw.sideRoads||[],_,Nr);if(m.indices.length>0){const v=new fe;v.setAttribute("position",new Wt(m.positions,3)),v.setAttribute("uv",new Wt(m.uvs,2)),v.setIndex(m.indices),v.computeVertexNormals();const x=new Ut({color:"#6b7b63"}),T=new rt(v,x);T.receiveShadow=!0,this.rootGroup.add(T)}const p=this.quality==="low"?8:6,M=bx(e,this.route.raw.sideRoads||[],p,120);if(M.indices.length>0){const v=new fe;v.setAttribute("position",new Wt(M.positions,3)),v.setAttribute("uv",new Wt(M.uvs,2)),v.setIndex(M.indices),v.computeVertexNormals();const x=new Ut({color:"#64745c"}),T=new rt(v,x);T.receiveShadow=!0,this.rootGroup.add(T)}}_buildMainRoad(){const t=this.route.waypoints;if(t.length<2)return;const e=Xr(t);this.roadMask=e,this.route.setDrivablePolygons(e.junctionPads);const n=vx(),i=new Ut({map:n,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),s=qi(t,x=>-x.width*.5,x=>x.width*.5,0,1,.12,e.keepSegment),o=new rt(s,i);if(o.receiveShadow=!0,this.rootGroup.add(o),e.junctionPads.length>0){const x=[];for(const T of e.junctionPads){const R=T.hull;if(!R||R.length<3)continue;const b=[T.centerX,T.avgY-.006,T.centerZ],w=[0,1,0],S=[T.centerX*.12,T.centerZ*.12],y=[];for(const I of R)b.push(I.x,(I.y??T.avgY)-.006,I.z),w.push(0,1,0),S.push(I.x*.12,I.z*.12);const C=R.length;for(let I=0;I<C;I++){const F=1+I,G=1+(I+1)%C;y.push(0,G,F)}const D=new fe;D.setAttribute("position",new Wt(b,3)),D.setAttribute("normal",new Wt(w,3)),D.setAttribute("uv",new Wt(S,2)),D.setIndex(y),x.push(D)}if(x.length>0){const T=new rt(Xi(x),i);T.receiveShadow=!0,this.rootGroup.add(T)}}const a=yx(),l=new Ut({map:a}),c=qi(t,x=>-(x.width*.5+(x.leftSidewalkWidth??2.6)),x=>-x.width*.5-.04,x=>x.curbHeight??.16,1,.2,e.leftSidewalkMask),h=qi(t,x=>x.width*.5+.04,x=>x.width*.5+(x.rightSidewalkWidth??2.6),x=>x.curbHeight??.16,1,.2,e.rightSidewalkMask),d=[c,h].filter(x=>x.getIndex()?.count>0);if(d.length>0){const x=Xi(d),T=new rt(x,l);T.receiveShadow=!0,this.rootGroup.add(T)}const u=new Ut({color:"#cbd5e1",side:Oe}),f=[];for(const x of[-1,1]){const T=x<0?e.leftSidewalkMask:e.rightSidewalkMask,R=[],b=[],w=[],S=[];for(let y=0;y<t.length;y++){const C=t[y],D=C.curbHeight??.16,I=x*(C.width*.5+.02),F=C.x+C.rx*I,G=C.z+C.rz*I;if(R.push(F,C.y,G,F,C.y+D,G),b.push(-C.rx*x,0,-C.rz*x,-C.rx*x,0,-C.rz*x),w.push(0,C.s*.2,1,C.s*.2),y<t.length-1&&T[y]){const k=y*2;x<0?S.push(k,k+1,k+2,k+1,k+3,k+2):S.push(k,k+2,k+1,k+1,k+2,k+3)}}if(S.length>0){const y=new fe;y.setAttribute("position",new Wt(R,3)),y.setAttribute("normal",new Wt(b,3)),y.setAttribute("uv",new Wt(w,2)),y.setIndex(S),f.push(y)}}f.length>0&&this.rootGroup.add(new rt(Xi(f),u));const g=new me({color:"#eef2f6",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),_=new me({color:"#eab308",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),m=qi(t,x=>-(x.width*.5-.24),x=>-(x.width*.5-.39),.015,1,.1,e.leftSidewalkMask),p=qi(t,x=>x.width*.5-.39,x=>x.width*.5-.24,.015,1,.1,e.rightSidewalkMask),M=[m,p].filter(x=>x.getIndex()?.count>0);M.length>0&&this.rootGroup.add(new rt(Xi(M),g));const v=qi(t,()=>-.09,()=>.09,.016,1,.1,e.centerLineMask);this.rootGroup.add(new rt(v,_))}_buildSideRoads(){const t=this.route.raw.sideRoads||[],e=_l(t,this.route.waypoints);if(this.filteredSideRoads=e,e.length===0)return;const n=[];for(const i of e){const s=i.points;if(!s||s.length<2)continue;const o=(i.width||7)*.5,a=[],l=[],c=[],h=[];for(let u=0;u<s.length;u++){const f=Math.max(0,u-1),g=Math.min(s.length-1,u+1),_=s[g].x-s[f].x,m=s[g].z-s[f].z,p=Math.max(1e-4,Math.hypot(_,m)),M=-m/p,v=_/p,x=s[u];if(a.push(x.x-M*o,x.y-.025,x.z-v*o,x.x+M*o,x.y-.025,x.z+v*o),l.push(0,1,0,0,1,0),c.push(0,u,1,u),u<s.length-1){const T=u*2;h.push(T,T+1,T+2,T+1,T+3,T+2)}}const d=new fe;d.setAttribute("position",new Wt(a,3)),d.setAttribute("normal",new Wt(l,3)),d.setAttribute("uv",new Wt(c,2)),d.setIndex(h),n.push(d)}if(n.length>0){const i=Xi(n),s=new Ut({color:"#3b414a",polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});this.rootGroup.add(new rt(i,s))}}_buildIntersections(){const t=this.route.raw.intersections||[];if(t.length===0)return;const e=new Ut({color:"#475569"}),n=new Ut({color:"#0f172a"}),i=new me({color:"#f8fafc",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=new me({color:"#ffffff",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),o=new wn(.11,.14,6.2,8),a=new qt(3.4,.14,.14),l=new qt(1.32,.46,.3),c=new hl(.135,16),h=Px(),d=[];for(let f=0;f<t.length;f++){const g=t[f],_=Number.isInteger(g.waypointIndex)?g.waypointIndex:-1,m=this.route.projectClosestPointOnCurve(g.x,g.z,_,40);if(d.some(x=>Math.hypot(x.x-m.x,x.z-m.z)<10))continue;d.push({x:m.x,z:m.z});const p=new ae;p.position.set(m.x,m.y+.02,m.z),p.rotation.y=m.heading;const M=Math.max(4,Math.floor(m.width/1.1)),v=new Pe(.48,3.2);v.rotateX(-Math.PI/2);for(let x=0;x<M;x++){const T=-m.width*.42+x/Math.max(1,M-1)*(m.width*.84),R=new rt(v,i);R.position.set(T,0,0),p.add(R)}this.rootGroup.add(p)}const u=Rx(this.route);for(const f of u){const g=f.signalSample,_=Ax(this.route,f.stopLineS,.45),m=new rt(_,s);this.rootGroup.add(m);const p=-(g.roadHalfWidth+.8),M=new ae;M.position.set(g.x+g.rx*p,g.y+.16,g.z+g.rz*p),M.rotation.y=g.heading;const v=new rt(o,e);v.position.y=3.1,M.add(v);const x=new rt(a,e);x.position.set(-1.6,5.6,0),M.add(x);const T=new rt(l,n);T.position.set(-2.5,5.55,0),M.add(T);const R=()=>new Qr({color:1976635,emissive:0,emissiveIntensity:0,roughness:.25,metalness:.05,fog:!1,toneMapped:!1}),b=R(),w=R(),S=R();for(const F of[-1,1]){const G=new rt(c,b);G.position.set(-2.12,5.55,F*.16),F<0&&(G.rotation.y=Math.PI);const k=new rt(c,w);k.position.set(-2.5,5.55,F*.16),F<0&&(k.rotation.y=Math.PI);const W=new rt(c,S);W.position.set(-2.88,5.55,F*.16),F<0&&(W.rotation.y=Math.PI),M.add(G,k,W)}const y=(F,G)=>{const k=new Oh({map:h,color:F,transparent:!0,blending:Br,depthWrite:!1,fog:!1,opacity:.88}),W=new Xu(k);return W.position.set(G,5.55,-.22),W.scale.set(1.05,1.05,1),W.visible=!1,W},C=y(65433,-2.12),D=y(16763432,-2.5),I=y(16722474,-2.88);M.add(C,D,I),this.trafficLights.push({...f,greenMat:b,yellowMat:w,redMat:S,greenGlow:C,yellowGlow:D,redGlow:I}),this.rootGroup.add(M)}this.update(0)}_isBuildingClearOfRoads(t){const e=(t.w||6)*.5,n=(t.d||6)*.5,i=t.rot||0,s=Math.cos(i),o=Math.sin(i),a=[[0,0],[-e,-n],[e,-n],[e,n],[-e,n],[0,-n],[0,n],[-e,0],[e,0]];for(const[l,c]of a){const h=t.x+l*s+c*o,d=t.z-l*o+c*s,u=this.route.sampleRoad(h,d),f=u.roadHalfWidth+2.6+3;if(u.distToCenter<f)return!1}return!0}_buildBuildings(){const t=this.route.raw.buildings||[];if(t.length===0)return;const e=[[],[],[],[],[],[]],n=this.quality==="low"?2:1;for(let i=0;i<t.length;i+=n){const s=t[i];if(!this._isBuildingClearOfRoads(s))continue;const o=new qt(s.w,s.h,s.d);o.translate(0,s.h*.5,0),o.rotateY(s.rot||0),o.translate(s.x,s.y-.1,s.z);const a=Math.max(0,Math.min(5,s.style??3));e[a].push(o)}for(let i=0;i<6;i++){if(e[i].length===0)continue;const s=Xi(e[i]),o=Sx(i),a=new Ut({map:o}),l=new rt(s,a);this.quality==="high"&&(l.castShadow=!0),l.receiveShadow=!0,this.rootGroup.add(l)}}_buildYokohamaDepot(){const t=this.route.stops.find(h=>h.id==="yokohama_shako");if(!t)return;const e=new ae,n=-(t.roadHalfWidth+12);e.position.set(t.centerX+t.rx*n,t.y,t.centerZ+t.rz*n),e.rotation.y=t.heading;const i=new rt(new Pe(24,34),new Ut({color:"#424952"}));i.rotation.x=-Math.PI/2,i.position.y=.04,e.add(i);const s=new rt(new qt(11,7.5,18),new Ut({color:"#e2e8f0"}));s.position.set(-4,3.75,0),e.add(s);const o=document.createElement("canvas");o.width=512,o.height=128;const a=o.getContext("2d");a.fillStyle="#0b6b46",a.fillRect(0,0,512,128),a.fillStyle="#ffffff",a.font='bold 40px "Noto Sans JP", sans-serif',a.textAlign="center",a.fillText("相鉄バス 横浜営業所",256,56),a.fillStyle="#a7f3d0",a.font="bold 26px sans-serif",a.fillText("横浜車庫（浜7系統 起終点）",256,102);const l=new Ke(o);l.colorSpace=se;const c=new rt(new qt(.3,2.2,11),new me({map:l}));c.position.set(1.7,5.4,0),e.add(c),this.rootGroup.add(e)}_buildTreesAndPoles(){const t=this.route.waypoints;if(t.length<4)return;const e=this.roadMask||Xr(t),n=[],i=[],s=this.quality==="low"?12:8,o=this.quality==="low"?10:6;for(let l=3;l<t.length-3;l++){if(!e.keepVertex[l])continue;const c=t[l];if(l%s===0){const d=l/s%2===0?-1:1;if(!Cx(c.s,d,this.trafficLights,12)){const u=d*(c.width*.5+1.1),f=c.x+c.rx*u,g=c.z+c.rz*u;!e.isPointOnAnyRoad(f,g,.65)&&!n.some(_=>(_.x-f)*(_.x-f)+(_.z-g)*(_.z-g)<49)&&n.push({x:f,y:c.y+.16,z:g,rot:c.heading+(d>0?Math.PI:0)})}}const h=c.s>1100&&c.s<2800;if(l%(h?Math.max(3,o-2):o)===0){const u=(l%2===0?-1:1)*(c.width*.5+2.1),f=c.x+c.rx*u,g=c.z+c.rz*u;!e.isPointOnAnyRoad(f,g,.65)&&!i.some(_=>(_.x-f)*(_.x-f)+(_.z-g)*(_.z-g)<25)&&i.push({x:f,y:c.y+.16,z:g,scale:.8+l*37%10*.05})}}this._placedLightPositions=n,this._placedTreePositions=i;const a=new ge;if(n.length>0){const l=new wn(.08,.11,5.4,6);l.translate(0,2.7,0);const c=new Ut({color:"#64748b"}),h=new Ir(l,c,n.length);n.forEach((d,u)=>{a.position.set(d.x,d.y,d.z),a.rotation.set(0,d.rot,0),a.scale.set(1,1,1),a.updateMatrix(),h.setMatrixAt(u,a.matrix)}),this.rootGroup.add(h)}if(i.length>0){const l=new wn(.14,.2,2.2,6);l.translate(0,1.1,0);const c=new Jr(1.45,0);c.translate(0,3.2,0);const h=new Ir(l,new Ut({color:"#6b4f3a"}),i.length),d=new Ir(c,new Ut({color:"#2f6f44"}),i.length);i.forEach((u,f)=>{a.position.set(u.x,u.y,u.z),a.rotation.set(0,f*1.1,0),a.scale.setScalar(u.scale),a.updateMatrix(),h.setMatrixAt(f,a.matrix),d.setMatrixAt(f,a.matrix)}),this.rootGroup.add(h,d)}}update(t,e=null){e&&this.sunLight&&(this.sunLight.target.position.set(e.x,e.y,e.z),this.sunLight.position.set(e.x+Qe.offset.x,e.y+Qe.offset.y,e.z+Qe.offset.z),this.sunLight.target.updateMatrixWorld());for(const n of this.trafficLights){const{state:i,cycleIndex:s}=Ex(t,n.phaseOffset);n.state=i,n.cycleIndex=s,i==="green"?(n.greenMat.color.setHex(1114012),n.greenMat.emissive.setHex(65416),n.greenMat.emissiveIntensity=3.2,n.yellowMat.color.setHex(1976635),n.yellowMat.emissive.setHex(0),n.yellowMat.emissiveIntensity=0,n.redMat.color.setHex(1976635),n.redMat.emissive.setHex(0),n.redMat.emissiveIntensity=0):i==="yellow"?(n.greenMat.color.setHex(1976635),n.greenMat.emissive.setHex(0),n.greenMat.emissiveIntensity=0,n.yellowMat.color.setHex(16765952),n.yellowMat.emissive.setHex(16758784),n.yellowMat.emissiveIntensity=3.4,n.redMat.color.setHex(1976635),n.redMat.emissive.setHex(0),n.redMat.emissiveIntensity=0):(n.greenMat.color.setHex(1976635),n.greenMat.emissive.setHex(0),n.greenMat.emissiveIntensity=0,n.yellowMat.color.setHex(1976635),n.yellowMat.emissive.setHex(0),n.yellowMat.emissiveIntensity=0,n.redMat.color.setHex(16723245),n.redMat.emissive.setHex(16718362),n.redMat.emissiveIntensity=3.6),n.greenGlow&&(n.greenGlow.visible=i==="green"),n.yellowGlow&&(n.yellowGlow.visible=i==="yellow"),n.redGlow&&(n.redGlow.visible=i==="red")}}}function Dx(r,t,e,n,i,s){const o=i-e,a=s-n,l=o*o+a*a,c=l>1e-8?Math.max(0,Math.min(1,((r-e)*o+(t-n)*a)/l)):0;return Math.hypot(r-(e+o*c),t-(n+a*c))}function sd(r,t=null,e=null){const n=r?.waypoints||[],i=t||Xr(n),s=e??_l(r?.raw?.sideRoads||[],n),o=[];for(let a=0;a<n.length-1;a++){if(i.keepSegment&&!i.keepSegment[a])continue;const l=n[a],c=n[a+1];o.push({ax:l.x,az:l.z,bx:c.x,bz:c.z,halfW:(l.width||10)*.5,isMain:!0})}for(const a of s){const l=a?.points;if(!l||l.length<2)continue;const c=(a.width||7)*.5;for(let h=0;h<l.length-1;h++)o.push({ax:l[h].x,az:l[h].z,bx:l[h+1].x,bz:l[h+1].z,halfW:c,isMain:!1})}return o}function Ur(r,t,e){let n=1/0;for(let i=0;i<e.length;i++){const s=e[i];if(Math.abs(r-(s.ax+s.bx)*.5)>95||Math.abs(t-(s.az+s.bz)*.5)>95)continue;const o=Dx(r,t,s.ax,s.az,s.bx,s.bz)-s.halfW;o<n&&(n=o)}return n}function Lx(r,t,e=null,n=null,i=null){const s=i||sd(r,e,n),o=r?.waypoints||[],a=r.totalLength>0?r.totalLength:o[o.length-1]?.s??0,l=[4.6,3.2,1.8,0,-1.8,-3.6,-5.4,6.2],c=[.7,1.05,1.45,1.95,2.5],h=(m,p)=>{const M=Math.max(0,Math.min(a,(t.s??0)+m)),v=r.sampleRoadAtS(M),x=v.roadHalfWidth+p,T=v.x+v.lx*x,R=v.z+v.lz*x,b=T+v.lx*1.4,w=R+v.lz*1.4,S=s.length>0?Ur(T,R,s):p,y=s.length>0?Ur(b,w,s):p+1.4,C=Math.abs(m-4.6)*.25+(p-.7)*2;return{x:T,y:v.y+.16,z:R,heading:v.heading,tx:v.tx,tz:v.tz,lx:v.lx,lz:v.lz,s:M,extraOut:p,minClearance:S,backClearance:y,penalty:C}};let d=null,u=null,f=null;for(const m of c)for(const p of l){const M=h(p,m);M.minClearance>=.45&&M.backClearance>=.35&&(!d||M.penalty<d.penalty)&&(d=M),M.minClearance>=.42&&(!u||M.penalty<u.penalty)&&(u=M);const v=M.minClearance+Math.min(M.backClearance,1.5)*.35;(!f||v>f.score)&&(f={...M,score:v})}const g=d||u||f||h(4.6,.7);let _=null;for(const m of[-5.1,-3.2,-6.8,3.5]){const p=Math.max(0,Math.min(a,g.s+m)),M=r.sampleRoadAtS(p),v=M.roadHalfWidth+Math.max(g.extraOut,.75)+.62,x=M.x+M.lx*v,T=M.z+M.lz*v,R=[[x,T],[x-M.lx*.65-M.tx*2,T-M.lz*.65-M.tz*2],[x+M.lx*.65-M.tx*2,T+M.lz*.65-M.tz*2],[x-M.lx*.65+M.tx*2,T-M.lz*.65+M.tz*2],[x+M.lx*.65+M.tx*2,T+M.lz*.65+M.tz*2]];if(s.length===0||R.every(([w,S])=>Ur(w,S,s)>=.35)){_={x,y:M.y+.16,z:T,heading:M.heading};break}}return{pole:g,shelter:_}}function so(r,{repeat:t=!1}={}){const e=new Ke(r);return e.colorSpace=se,e.flipY=!0,e.rotation=0,e.anisotropy=4,t?(e.wrapS=Ye,e.wrapT=Ye):(e.wrapS=hn,e.wrapT=hn),e}function Nx(r,t="相鉄",e=0,n=1){const i=document.createElement("canvas");i.width=512,i.height=640;const s=i.getContext("2d");s.fillStyle="#ffffff",s.fillRect(0,0,512,640),s.strokeStyle="#cbd5e1",s.lineWidth=8,s.strokeRect(4,4,504,632),s.fillStyle="#0f2a5c",s.fillRect(16,16,480,120),s.fillStyle="#e85d1a",s.fillRect(16,120,168,22),s.fillStyle="#1d4ed8",s.fillRect(184,120,312,22),s.fillStyle="#ffffff",s.beginPath(),s.arc(72,70,26,0,Math.PI*2),s.fill(),s.fillStyle="#0f2a5c",s.font="bold 34px sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("S",72,72),s.fillStyle="#ffffff",s.font='bold 56px "Noto Sans JP", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText("相鉄バス",284,70),s.fillStyle="#0f172a";const o=String(r||""),a=o.length;let l=72;if(a>=10?l=40:a>=8?l=48:a>=6&&(l=58),a>=9){const h=Math.ceil(a/2);s.font=`bold ${l}px "Noto Sans JP", sans-serif`,s.fillText(o.slice(0,h),256,286,456),s.fillText(o.slice(h),256,356,456)}else s.font=`bold ${l}px "Noto Sans JP", sans-serif`,s.fillText(o,256,316,456);s.fillStyle="#1d4ed8",s.fillRect(28,458,456,8),s.fillStyle="#dc2626",s.fillRect(28,470,148,6);const c=t&&t!=="相鉄"?`${t}系統`:"SOTETSU BUS";return s.fillStyle="#0f2a5c",s.font='bold 38px "Noto Sans JP", sans-serif',s.fillText(c,256,526,440),s.fillStyle="#64748b",s.font="bold 22px sans-serif",s.fillText(`SOTETSU BUS  (${e+1}/${Math.max(1,n)})`,256,582,440),so(i)}function rd(r="相鉄"){const t=document.createElement("canvas");t.width=384,t.height=768;const e=t.getContext("2d");e.fillStyle="#f8fafc",e.fillRect(0,0,384,768),e.strokeStyle="#cbd5e1",e.lineWidth=6,e.strokeRect(3,3,378,762),e.fillStyle="#1d4ed8",e.fillRect(14,16,356,36),e.fillStyle="#ffffff",e.font='bold 22px "Noto Sans JP", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("運行時刻表",192,34),e.fillStyle="#e0f2fe",e.fillRect(14,56,356,24),e.fillStyle="#0f172a",e.font='bold 14px "Noto Sans JP", sans-serif',e.fillText("時",34,68),e.fillStyle="#1e3a8a",e.fillText("平 日",112,68),e.fillStyle="#0369a1",e.fillText("土 曜",224,68),e.fillStyle="#dc2626",e.fillText("休 日",324,68),e.textAlign="left";for(let i=0;i<11;i++){const s=82+i*24;e.fillStyle=i%2===0?"#ffffff":"#f1f5f9",e.fillRect(14,s,356,24),e.fillStyle="#334155",e.font="bold 14px monospace";const o=String(6+i*1+(i>4?1:0)).padStart(2," ");e.fillText(o,22,s+12),e.fillStyle="#1e293b",e.font="13px monospace",e.fillText("05 22 40 55",62,s+12),e.fillStyle="#0369a1",e.fillText("12 35 52",180,s+12),e.fillStyle="#dc2626",e.fillText("15 45",292,s+12),e.strokeStyle="#cbd5e1",e.lineWidth=1,e.strokeRect(14,s,356,24)}return e.fillStyle="#1d4ed8",e.fillRect(14,362,356,34),e.fillStyle="#ffffff",e.font='bold 22px "Noto Sans JP", sans-serif',e.textAlign="center",e.fillText("路 線 図",192,379),e.fillStyle="#ffffff",e.fillRect(14,398,356,174),e.strokeStyle="#93c5fd",e.lineWidth=2,e.strokeRect(14,398,356,174),e.fillStyle="#1d4ed8",e.fillRect(46,472,292,10),e.fillStyle="#e85d1a",e.fillRect(140,488,176,6),[56,114,174,234,292,332].forEach((i,s)=>{e.fillStyle=s===1?"#dc2626":"#ffffff",e.beginPath(),e.arc(i,477,s===1?11:8,0,Math.PI*2),e.fill(),e.strokeStyle="#0f2a5c",e.lineWidth=3,e.stroke()}),e.fillStyle="#0f2a5c",e.font='bold 18px "Noto Sans JP", sans-serif',e.fillText(`${r&&r!=="相鉄"?r+"系統 ":""}横浜駅西口方面`,192,434),e.fillStyle="#dc2626",e.font='bold 16px "Noto Sans JP", sans-serif',e.fillText("▲ 現在地",114,514),e.fillStyle="#475569",e.font='14px "Noto Sans JP", sans-serif',e.fillText("主要幹線・各停留所停車",192,548),e.fillStyle="#1d4ed8",e.fillRect(14,588,356,34),e.fillStyle="#ffffff",e.font='bold 22px "Noto Sans JP", sans-serif',e.fillText("お知らせ",192,605),e.fillStyle="#ffffff",e.fillRect(14,624,356,126),e.strokeStyle="#cbd5e1",e.lineWidth=2,e.strokeRect(14,624,356,126),e.fillStyle="#0f172a",e.font='bold 18px "Noto Sans JP", sans-serif',e.fillText("前乗り・中降り方式のご案内",192,656),e.fillStyle="#334155",e.font='15px "Noto Sans JP", sans-serif',e.fillText("ご乗車は前のドアから ICカード等を",192,690),e.fillText("タッチしてご乗車ください。",192,718),so(t)}function od(){const r=document.createElement("canvas");r.width=384,r.height=256;const t=r.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,384,256),t.strokeStyle="#1d4ed8",t.lineWidth=6,t.strokeRect(6,6,372,244);const e=86,n=114;return t.fillStyle="#334155",t.fillRect(e-28,n-5,42,10),t.fillStyle="#e85d1a",t.fillRect(e+16,n-5,12,10),t.strokeStyle="#dc2626",t.lineWidth=12,t.beginPath(),t.arc(e,n,46,0,Math.PI*2),t.stroke(),t.beginPath(),t.moveTo(e-32,n-32),t.lineTo(e+32,n+32),t.stroke(),t.fillStyle="#dc2626",t.font='bold 28px "Noto Sans JP", sans-serif',t.textAlign="left",t.textBaseline="middle",t.fillText("バス停付近禁煙",150,74),t.fillStyle="#0f172a",t.font='bold 24px "Noto Sans JP", sans-serif',t.fillText("ポイ捨て禁止",150,122),t.fillStyle="#334155",t.font='bold 17px "Noto Sans JP", sans-serif',t.fillText("きれいな街づくりにご協力を",150,166),t.fillStyle="#1d4ed8",t.fillRect(18,200,348,36),t.fillStyle="#ffffff",t.textAlign="center",t.font='bold 19px "Noto Sans JP", sans-serif',t.fillText("神奈川県乗合バス協会・相鉄バス",192,218),so(r)}function ad(){const r=document.createElement("canvas");r.width=64,r.height=512;const t=r.getContext("2d");t.fillStyle="#facc15",t.fillRect(0,0,64,512),t.fillStyle="#111827";const e=48;for(let n=-64;n<576;n+=e)t.beginPath(),t.moveTo(0,n),t.lineTo(64,n+36),t.lineTo(64,n+58),t.lineTo(0,n+22),t.closePath(),t.fill();return so(r,{repeat:!0})}function Ux({stopName:r,routeNo:t="相鉄",index:e=0,total:n=1,sharedAssets:i=null}){const s=i||{},o=s.frameMat||new Ut({color:"#d8e0e8"}),a=s.whiteBoardMat||new Ut({color:"#f8fafc"}),l=s.baseConcreteMat||new Ut({color:"#64748b"}),c=s.basePlateMat||new Ut({color:"#94a3b8"}),h=s.cautionTex||ad(),d=s.noticeTex||od(),u=s.timetableTex||rd(t),f=Nx(r,t,e,n),g=s.potMat||new Ut({color:"#b45309"}),_=s.soilMat||new Ut({color:"#451a03"}),m=s.leafMat||new Ut({color:"#15803d"}),p=s.flowerMat||new Ut({color:"#facc15"}),M=s.flowerCenterMat||new Ut({color:"#ea580c"}),v=new ae;v.name="aluminumBusStopPole";const x=new ae;x.name="poleBase";const T=new rt(new qt(.46,.16,.34),l);T.position.set(0,.08,0);const R=new rt(new qt(.45,.03,.12),c);R.position.set(0,.175,0),x.add(T,R),v.add(x);const b=new ae;b.name="aluminumFrame";const w=new qt(.045,2.4,.075),S=new rt(w,o);S.position.set(-.205,1.36,0);const y=new rt(w,o);y.position.set(.205,1.36,0);const C=new rt(new qt(.47,.045,.085),o);C.position.set(0,2.57,0);const D=new qt(.38,.035,.07);for(const _t of[2.02,.9,.34]){const P=new rt(D,o);P.position.set(0,_t,0),b.add(P)}b.add(S,y,C),v.add(b);const I=new rt(new qt(.37,.48,.044),a);I.position.set(0,2.29,0),v.add(I);const F=new me({map:f,side:tn}),G=new Pe(.365,.47),k=new rt(G,F);k.name="topSignFront",k.position.set(0,2.29,-.024),k.rotation.set(0,Math.PI,0);const W=new rt(G,F);W.name="topSignBack",W.position.set(0,2.29,.024),W.rotation.set(0,0,0),v.add(k,W);const z=new rt(new qt(.37,1.06,.052),a);z.position.set(0,1.46,0),v.add(z);const $=new me({map:u,side:tn}),et=new Pe(.35,1.02),lt=new rt(et,$);lt.name="timetableFront",lt.position.set(0,1.46,-.028),lt.rotation.set(0,Math.PI,0);const ht=new rt(et,$);ht.name="timetableBack",ht.position.set(0,1.46,.028),ht.rotation.set(0,0,0),v.add(lt,ht);const Rt=new rt(new qt(.37,.5,.04),a);Rt.position.set(0,.62,0),v.add(Rt);const Y=new me({map:d,side:tn}),nt=new Pe(.35,.48),ut=new rt(nt,Y);ut.name="noticeFront",ut.position.set(0,.62,-.022),ut.rotation.set(0,Math.PI,0);const st=new rt(nt,Y);st.name="noticeBack",st.position.set(0,.62,.022),st.rotation.set(0,0,0),v.add(ut,st);const J=new me({map:h,side:tn}),At=new rt(new Pe(.068,1.72),J);At.name="cautionStripe",At.position.set(-.23,1.08,0),At.rotation.set(0,-Math.PI/2,0);const St=new rt(new Pe(.042,1.72),J);St.name="cautionStripeFrontTrim",St.position.set(-.205,1.08,-.04),St.rotation.set(0,Math.PI,0),v.add(At,St);const Gt=new ae;Gt.name="flowerPlanter",Gt.position.set(.36,0,.06);const It=new rt(new qt(.24,.15,.24),g);It.position.set(0,.075,0);const Bt=new rt(new qt(.27,.03,.27),g);Bt.position.set(0,.165,0);const L=new rt(new qt(.22,.02,.22),_);L.position.set(0,.172,0),Gt.add(It,Bt,L);const xe=[[-.06,.22,-.05],[.06,.22,-.04],[-.05,.23,.05],[.05,.22,.06],[0,.24,0]],Vt=new Jr(.055,0);for(const[_t,P,E]of xe){const H=new rt(Vt,m);H.position.set(_t,P,E),H.scale.set(1.2,.85,1.2),Gt.add(H)}const at=[[-.07,.28,-.05],[.06,.29,-.05],[0,.3,-.02],[-.05,.28,.06],[.07,.28,.05],[.01,.29,.07],[-.01,.32,.02]],ot=new Gs(.03,7,5),Et=new Gs(.013,5,4);for(const[_t,P,E]of at){const H=new rt(ot,p);H.name="yellowFlower",H.position.set(_t,P,E),H.scale.set(1.15,.72,1.15);const q=new rt(Et,M);q.position.set(_t,P+.014,E),Gt.add(H,q)}return v.add(Gt),{poleGroup:v,frontSignMesh:k,backSignMesh:W,timetableFrontMesh:lt,timetableBackMesh:ht,noticeFrontMesh:ut,noticeBackMesh:st,cautionMesh:At,planterGroup:Gt}}const Fx=2.6,Ox=.15,Bx=12.2;function zx(r,t,e=Bx,n=Fx,i=Ox,s=12){const o=r.totalLength>0?r.totalLength:r.waypoints[r.waypoints.length-1]?.s??0,a=e*.5,l=new Float32Array((s+1)*2*3),c=new Float32Array((s+1)*2*2),h=[];for(let u=0;u<=s;u++){const f=u/s,g=t.s-a+f*e,_=Math.max(0,Math.min(o,g)),m=r.sampleRoadAtS(_),p=m.roadHalfWidth,M=Math.min(n,Math.max(1.2,p-i-.1)),v=p-i,x=p-i-M,T=m.y+.025,R=u*2,b=R*3;l[b]=m.x+m.lx*v,l[b+1]=T,l[b+2]=m.z+m.lz*v,l[b+3]=m.x+m.lx*x,l[b+4]=T,l[b+5]=m.z+m.lz*x;const w=R*2;if(c[w]=0,c[w+1]=f,c[w+2]=1,c[w+3]=f,u<s){const S=u*2;h.push(S,S+1,S+2,S+1,S+3,S+2)}}const d=new fe;return d.setAttribute("position",new be(l,3)),d.setAttribute("uv",new be(c,2)),d.setIndex(h),d.computeVertexNormals(),d}function kx(r=""){const t=document.createElement("canvas");t.width=256,t.height=512;const e=t.getContext("2d");e.clearRect(0,0,256,512),e.fillStyle="rgba(248, 250, 252, 0.94)",e.fillRect(8,8,240,14),e.fillRect(8,8,14,504),e.fillRect(234,8,14,504),e.fillStyle="rgba(250, 204, 21, 0.94)",e.fillRect(24,30,208,18),e.fillRect(24,246,208,14),e.fillStyle="rgba(255, 255, 255, 0.90)",e.textAlign="center",e.textBaseline="middle",e.font='bold 52px "Noto Sans JP", sans-serif',e.fillText("バ",128,118),e.fillText("ス",128,192),e.fillText("停",128,332),r&&(e.fillStyle="rgba(248, 250, 252, 0.88)",e.font='bold 24px "Noto Sans JP", sans-serif',e.fillText(r,128,434,196));const n=new Ke(t);return n.colorSpace=se,n.anisotropy=4,n}const vr=["#2563eb","#dc2626","#059669","#d97706","#7c3aed"];function Hc(r,t,e,n=0,i=0){const s=Math.sin(e),o=Math.cos(e),a=Math.cos(e),l=-Math.sin(e);if(r==="board"){const u=t.frontDoorWorld,f=2.35+(i%3-1)*.15,g=.85+i%3*.25;return{type:"board",start:{x:u.x+a*f+s*g,y:n+.16,z:u.z+l*f+o*g},end:{x:u.x-a*.18,y:n+.3,z:u.z-l*.18},duration:.72}}const c=t.midDoorWorld,h=2.5+i%5*.25,d=(i%5-2)*.28;return{type:"alight",start:{x:c.x-a*.35,y:n+.34,z:c.z-l*.35},end:{x:c.x+a*h+s*d,y:n+.16,z:c.z+l*h+o*d},duration:.85}}function Wa(r){const t=new ae,e=new Ut({color:r,transparent:!0,opacity:1}),n=new rt(new wn(.18,.21,1.1,8),e);n.position.y=.72;const i=new Ut({color:"#f1c2a0",transparent:!0,opacity:1}),s=new rt(new Gs(.15,8,8),i);return s.position.y=1.44,t.add(n,s),t.userData.materials=[e,i],t}class Gx{constructor(t,e=Wa){this.scene=t,this.createMeshFn=e,this.activeTransfers=[],this._seq=0}spawnBoardingPassenger(t,e,n=0,i=null,s=null){const o=this._seq++,a=Hc("board",t,e,n,o);s?.();const l=vr[o%vr.length],c=this.createMeshFn(l);c.position.set(a.start.x,a.start.y,a.start.z),c.rotation.y=Math.atan2(a.end.x-a.start.x,a.end.z-a.start.z),this.scene.add(c),this.activeTransfers.push({type:"board",mesh:c,start:a.start,end:a.end,duration:a.duration,timer:0,onComplete:i})}spawnAlightingPassenger(t,e,n=0,i=null){const s=this._seq++,o=Hc("alight",t,e,n,s),a=vr[s%vr.length],l=this.createMeshFn(a);l.position.set(o.start.x,o.start.y,o.start.z),l.rotation.y=Math.atan2(o.end.x-o.start.x,o.end.z-o.start.z),this.scene.add(l),this.activeTransfers.push({type:"alight",mesh:l,start:o.start,end:o.end,duration:o.duration,timer:0,onComplete:i})}update(t){if(this.activeTransfers.length===0)return;const e=[];for(const n of this.activeTransfers){n.timer+=t;const i=Math.min(1,n.timer/n.duration);if(i>=1){n.mesh.visible=!1,this.scene.remove(n.mesh),n.onComplete?.();continue}const s=n.start.x+(n.end.x-n.start.x)*i,o=n.start.z+(n.end.z-n.start.z)*i;let a;if(n.type==="alight"){const c=Math.min(1,i/.3);if(a=n.start.y+(n.end.y-n.start.y)*c,i>.8&&n.mesh.userData?.materials){const h=Math.max(0,1-(i-.8)/.2);for(const d of n.mesh.userData.materials)d.opacity=h}}else a=n.start.y+(n.end.y-n.start.y)*i;const l=Math.abs(Math.sin(i*Math.PI*4))*.05;n.mesh.position.set(s,a+l,o),e.push(n)}this.activeTransfers=e}}class Hx{constructor(t,e,n=null,i=null){this.scene=t,this.route=e,this.roadMask=n||Xr(e?.waypoints||[]),this.filteredSideRoads=i??_l(e?.raw?.sideRoads||[],e?.waypoints||[]),this.stopGroups=[],this.transferAnimator=new Gx(t,Wa),this._build()}_build(){const t=new Ut({color:"#0b6b46"}),e=new Ut({color:"#bae6fd",transparent:!0,opacity:.42}),n=this.route.raw?.meta?.routeNo||"相鉄",i={frameMat:new Ut({color:"#d8e0e8"}),whiteBoardMat:new Ut({color:"#f8fafc"}),baseConcreteMat:new Ut({color:"#64748b"}),basePlateMat:new Ut({color:"#94a3b8"}),cautionTex:ad(),noticeTex:od(),timetableTex:rd(n),potMat:new Ut({color:"#b45309"}),soilMat:new Ut({color:"#451a03"}),leafMat:new Ut({color:"#15803d"}),flowerMat:new Ut({color:"#facc15"}),flowerCenterMat:new Ut({color:"#ea580c"})},s=["#2563eb","#dc2626","#059669","#d97706","#7c3aed"],o=sd(this.route,this.roadMask,this.filteredSideRoads);this.route.stops.forEach((a,l)=>{const c=kx(a.name),h=new me({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),d=zx(this.route,a),u=new rt(d,h);this.scene.add(u);const f=Lx(this.route,a,this.roadMask,this.filteredSideRoads,o),g=new ae,{poleGroup:_,frontSignMesh:m,backSignMesh:p}=Ux({stopName:a.name,routeNo:n,index:l,total:this.route.stops.length,sharedAssets:i});if(_.position.set(f.pole.x,f.pole.y,f.pole.z),_.rotation.y=f.pole.heading,g.add(_),f.shelter){const x=new ae;x.position.set(f.shelter.x,f.shelter.y,f.shelter.z),x.rotation.y=f.shelter.heading;const T=new rt(new qt(1.4,.1,4.2),t);T.position.y=2.45;const R=new rt(new qt(.06,2.2,4),e);R.position.set(.6,1.25,0);const b=new rt(new qt(.45,.45,2.2),new Ut({color:"#475569"}));b.position.set(.2,.25,0),x.add(T,R,b),g.add(x)}const M=[],v=a.isTerminal?0:2+l%3;for(let x=0;x<v;x++){const T=Wa(s[(l+x)%s.length]),R=.55+x*.65;let b=f.pole.x+f.pole.lx*.2-f.pole.tx*R,w=f.pole.z+f.pole.lz*.2-f.pole.tz*R;o.length>0&&Ur(b,w,o)<.35&&(b+=f.pole.lx*.65,w+=f.pole.lz*.65),T.position.set(b,f.pole.y,w),T.rotation.y=f.pole.heading,T.userData={...T.userData,initX:b,initZ:w,boarded:!1},g.add(T),M.push(T)}this.scene.add(g),this.stopGroups.push({stop:a,group:g,passengers:M,poleGroup:_,placement:f,signDisk:m,frontSignMesh:m,backSignMesh:p})})}spawnBoardingPassenger(t,e,n,i){const s=this.stopGroups[t],o=()=>{if(!s)return;const a=s.passengers.find(l=>!l.userData.boarded);a&&(a.visible=!1,a.userData.boarded=!0)};this.transferAnimator.spawnBoardingPassenger(e,n.heading,n.y,i,o)}spawnAlightingPassenger(t,e,n,i){this.transferAnimator.spawnAlightingPassenger(e,n.heading,n.y,i)}startBoardingAnimation(){}update(t){this.transferAnimator.update(t)}}class Vx extends fs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Kx(e)}),this.register(function(e){return new $x(e)}),this.register(function(e){return new s_(e)}),this.register(function(e){return new r_(e)}),this.register(function(e){return new o_(e)}),this.register(function(e){return new Zx(e)}),this.register(function(e){return new Jx(e)}),this.register(function(e){return new Qx(e)}),this.register(function(e){return new t_(e)}),this.register(function(e){return new Yx(e)}),this.register(function(e){return new e_(e)}),this.register(function(e){return new jx(e)}),this.register(function(e){return new i_(e)}),this.register(function(e){return new n_(e)}),this.register(function(e){return new Xx(e)}),this.register(function(e){return new a_(e)}),this.register(function(e){return new l_(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Ns.extractUrlBase(t);o=Ns.resolveURL(c,this.path)}else o=Ns.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new qh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===ld){try{o[Qt.KHR_BINARY_GLTF]=new c_(t)}catch(d){i&&i(d);return}s=JSON.parse(o[Qt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new S_(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case Qt.KHR_MATERIALS_UNLIT:o[d]=new qx;break;case Qt.KHR_DRACO_MESH_COMPRESSION:o[d]=new h_(s,this.dracoLoader);break;case Qt.KHR_TEXTURE_TRANSFORM:o[d]=new d_;break;case Qt.KHR_MESH_QUANTIZATION:o[d]=new u_;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function Wx(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const Qt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Xx{constructor(t){this.parser=t,this.name=Qt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new Ot(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ve);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $h(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Mf(h),c.distance=d;break;case"spot":c=new Kh(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Gn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class qx{constructor(){this.name=Qt.KHR_MATERIALS_UNLIT}getMaterialType(){return me}extendParams(t,e,n){const i=[];t.color=new Ot(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ve),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,se))}return Promise.all(i)}}class Yx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class Kx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new kt(a,a)}return Promise.all(s)}}class $x{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class jx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class Zx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new Ot(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ve)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,se)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Jx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class Qx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Ot().setRGB(a[0],a[1],a[2],Ve),Promise.all(s)}}class t_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class e_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Ot().setRGB(a[0],a[1],a[2],Ve),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,se)),Promise.all(s)}}class n_{constructor(t){this.parser=t,this.name=Qt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class i_{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class s_{constructor(t){this.parser=t,this.name=Qt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class r_{constructor(t){this.parser=t,this.name=Qt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class o_{constructor(t){this.parser=t,this.name=Qt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class a_{constructor(t){this.name=Qt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class l_{constructor(t){this.name=Qt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==ln.TRIANGLES&&c.mode!==ln.TRIANGLE_STRIP&&c.mode!==ln.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(const g of d){const _=new Yt,m=new U,p=new oi,M=new U(1,1,1),v=new Ir(g.geometry,g.material,u);for(let x=0;x<u;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&M.fromBufferAttribute(l.SCALE,x),v.setMatrixAt(x,_.compose(m,p,M));for(const x in l)if(x==="_COLOR_0"){const T=l[x];v.instanceColor=new Ba(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);ge.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const ld="glTF",Rs=12,Vc={JSON:1313821514,BIN:5130562};class c_{constructor(t){this.name=Qt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Rs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ld)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Rs,s=new DataView(t,Rs);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===Vc.JSON){const c=new Uint8Array(t,Rs+o,a);this.content=n.decode(c)}else if(l===Vc.BIN){const c=Rs+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class h_{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const d=Xa[h]||h.toLowerCase();a[d]=o[h]}for(const h in t.attributes){const d=Xa[h]||h.toLowerCase();if(o[h]!==void 0){const u=n.accessors[t.attributes[h]],f=Ji[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}d(f)},a,c,Ve,u)})})}}class d_{constructor(){this.name=Qt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class u_{constructor(){this.name=Qt.KHR_MESH_QUANTIZATION}}class cd extends Vs{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,d=(n-e)/h,u=d*d,f=u*d,g=t*c,_=g-c,m=-2*f+3*u,p=f-u,M=1-m,v=p-u+d;for(let x=0;x!==a;x++){const T=o[_+x+a],R=o[_+x+l]*h,b=o[g+x+a],w=o[g+x]*h;s[x]=M*T+v*R+m*b+p*w}return s}}const f_=new oi;class p_ extends cd{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return f_.fromArray(s).normalize().toArray(s),s}}const ln={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ji={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wc={9728:He,9729:Ge,9984:mh,9985:wr,9986:Ps,9987:Vn},Xc={33071:hn,33648:zr,10497:Ye},Ho={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Jn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m_={CUBICSPLINE:void 0,LINEAR:Bs,STEP:Os},Vo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Qr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:tn})),r.DefaultMaterial}function _i(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Gn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function x_(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const d=t[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const d=t[c];if(n){const u=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):r.attributes.position;o.push(u)}if(i){const u=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):r.attributes.normal;a.push(u)}if(s){const u=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):r.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function __(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function M_(r){let t;const e=r.extensions&&r.extensions[Qt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Wo(e.attributes):t=r.indices+":"+Wo(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Wo(r.targets[n]);return t}function Wo(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function qa(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function v_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const y_=new Yt;class S_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Wx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Yh(this.options.manager):this.textureLoader=new yf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return _i(s,a,i),Gn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Qt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Ns.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ho[i.type],a=Ji[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new be(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Ho[i.type],c=Ji[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==d){const p=Math.floor(u/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=e.cache.get(M);v||(_=new c(a,p*f,i.count*f/h),v=new Fh(_,f/h),e.cache.add(M,v)),m=new ks(v,l,u%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,u,i.count*l),m=new be(_,l,g);if(i.sparse!==void 0){const p=Ho.SCALAR,M=Ji[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,T=new M(o[1],v,i.sparse.count*p),R=new c(o[2],x,i.sparse.count*l);a!==null&&(m=new be(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,w=T.length;b<w;b++){const S=T[b];if(m.setX(S,R[b*l]),l>=2&&m.setY(S,R[b*l+1]),l>=3&&m.setZ(S,R[b*l+2]),l>=4&&m.setW(S,R[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(s.samplers||{})[o.sampler]||{};return h.magFilter=Wc[u.magFilter]||Ge,h.minFilter=Wc[u.minFilter]||Vn,h.wrapS=Xc[u.wrapS]||Ye,h.wrapT=Xc[u.wrapT]||Ye,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==He&&h.minFilter!==Ge,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const u=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(u,f){let g=u;e.isImageBitmapLoader===!0&&(g=function(_){const m=new Ee(_);m.needsUpdate=!0,u(m)}),e.load(Ns.resolveURL(d,s.path),g,void 0,f)})}).then(function(d){return c===!0&&a.revokeObjectURL(l),Gn(d,o),d.userData.mimeType=o.mimeType||v_(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Qt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Qt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[Qt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Hh,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new jr,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Qr}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[Qt.KHR_MATERIALS_UNLIT]){const d=i[Qt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,s,e))}else{const d=s.pbrMetallicRoughness||{};if(a.color=new Ot(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Ve),a.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",d.baseColorTexture,se)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Oe);const h=s.alphaMode||Vo.OPAQUE;if(h===Vo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Vo.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==me&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new kt(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==me&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==me){const d=s.emissiveFactor;a.emissive=new Ot().setRGB(d[0],d[1],d[2],Ve)}return s.emissiveTexture!==void 0&&o!==me&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,se)),Promise.all(c).then(function(){const d=new o(a);return s.name&&(d.name=s.name),Gn(d,s),e.associations.set(d,{materials:t}),s.extensions&&_i(i,d,s),d})}createUniqueName(t){const e=ue.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Qt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return qc(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=M_(c),d=i[h];if(d)o.push(d.promise);else{let u;c.extensions&&c.extensions[Qt.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=qc(new fe,c,e),i[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?g_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],m=o[f];let p;const M=c[f];if(m.mode===ln.TRIANGLES||m.mode===ln.TRIANGLE_STRIP||m.mode===ln.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Yu(_,M):new rt(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ln.TRIANGLE_STRIP?p.geometry=Gc(p.geometry,wh):m.mode===ln.TRIANGLE_FAN&&(p.geometry=Gc(p.geometry,Fa));else if(m.mode===ln.LINES)p=new Gh(_,M);else if(m.mode===ln.LINE_STRIP)p=new Zr(_,M);else if(m.mode===ln.LINE_LOOP)p=new Ju(_,M);else if(m.mode===ln.POINTS)p=new Qu(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&__(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Gn(p,s),m.extensions&&_i(i,p,m),e.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)e.associations.set(d[f],{meshes:t,primitives:f});if(d.length===1)return s.extensions&&_i(i,d[0],s),d[0];const u=new ae;s.extensions&&_i(i,u,s),e.associations.set(u,{meshes:t});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Fe(mu.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new eo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Gn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const d=o[c];if(d){a.push(d);const u=new Yt;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ll(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],g=d[2],_=d[3],m=d[4],p=[];for(let M=0,v=u.length;M<v;M++){const x=u[M],T=f[M],R=g[M],b=_[M],w=m[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const S=n._createAnimationTracks(x,T,R,b,w);if(S)for(let y=0;y<S.length;y++)p.push(S[y])}return new cf(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,y_)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new zh:c.length>1?h=new ae:c.length===1?h=c[0]:h=new ge,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=o),Gn(h,s),s.extensions&&_i(n,h,s),s.matrix!==void 0){const d=new Yt;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new ae;n.name&&(s.name=i.createUniqueName(n.name)),Gn(s,n),n.extensions&&_i(e,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++)s.add(l[h]);const c=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof dn||u instanceof Ee)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,l=[];Jn[s.path]===Jn.weights?t.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(Jn[s.path]){case Jn.weights:c=as;break;case Jn.rotation:c=ls;break;case Jn.position:case Jn.scale:c=cs;break;default:switch(n.itemSize){case 1:c=as;break;case 2:case 3:default:c=cs;break}break}const h=i.interpolation!==void 0?m_[i.interpolation]:Bs,d=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){const g=new c(l[u]+"."+Jn[s.path],e.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=qa(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof ls?p_:cd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function b_(r,t,e){const n=t.attributes,i=new yn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){const h=qa(Ji[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new U,l=new U;for(let c=0,h=s.length;c<h;c++){const d=s[c];if(d.POSITION!==void 0){const u=e.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const _=qa(Ji[u.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new Rn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function qc(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=Xa[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return ee.workingColorSpace!==Ve&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ee.workingColorSpace}" not supported.`),Gn(r,t),b_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?x_(r,t.targets,e):r})}function ms(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function T_(r){const{canvas:t,ctx:e}=ms(1024,384),{bodyWhite:n,sotetsuGreen:i,accentMint:s,darkTrim:o}=r.colors;e.fillStyle=n,e.fillRect(0,0,1024,384),e.fillStyle=i,e.fillRect(0,238,1024,58),e.fillStyle=s,e.fillRect(0,296,1024,20),e.fillStyle=o,e.fillRect(0,316,1024,68),e.fillStyle=i,e.beginPath(),e.moveTo(0,212),e.lineTo(130,238),e.lineTo(0,238),e.closePath(),e.fill(),e.beginPath(),e.moveTo(1024,198),e.lineTo(860,238),e.lineTo(1024,238),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.font='bold 34px "Noto Sans JP", sans-serif',e.fillText("相鉄バス",410,278),e.fillStyle="#d1fae5",e.font='bold 20px "Inter", sans-serif',e.fillText("SOTETSU BUS",572,277),e.fillStyle="#182420",e.font="bold 24px monospace",e.fillText(r.fleetNo,44,224),e.fillText(r.fleetNo,920,224),e.fillStyle="#0b6b46",e.font="bold 16px sans-serif",e.fillText("Non-Step Bus",420,226),e.fillStyle="#0e7490",e.fillRect(190,246,86,26),e.fillStyle="#ffffff",e.font="bold 15px sans-serif",e.fillText("出口 前扉",198,265),e.fillStyle="#047857",e.fillRect(685,246,98,26),e.fillStyle="#ffffff",e.fillText("入口 中扉",694,265);const a=new Ke(t);return a.colorSpace=se,a.anisotropy=4,a}function Yc(r,t=!1){const{canvas:e,ctx:n}=ms(512,512),{bodyWhite:i,sotetsuGreen:s,accentMint:o,darkTrim:a}=r.colors;n.fillStyle=i,n.fillRect(0,0,512,512),n.fillStyle=s,n.fillRect(0,325,512,68),n.fillStyle=o,n.fillRect(0,393,512,24),n.fillStyle=a,n.fillRect(0,417,512,95),n.fillStyle="#166534",n.fillRect(192,434,128,52),n.strokeStyle="#ffffff",n.lineWidth=2,n.strokeRect(195,437,122,46),n.fillStyle="#f8fafc",n.font="bold 13px sans-serif",n.textAlign="center",n.fillText("横浜 200 か",256,454),n.font="bold 21px monospace",n.fillText(r.plate.split(" ").slice(-1)[0],256,478),t?(n.fillStyle="#ffffff",n.font="bold 26px sans-serif",n.fillText("相鉄バス",256,368),n.fillStyle="#111827",n.fillRect(160,272,192,34),n.fillStyle="#f59e0b",n.font="bold 18px sans-serif",n.fillText("乗降中・追越注意",256,295)):(n.fillStyle="#ffffff",n.font="bold 24px sans-serif",n.fillText("SOTETSU",256,368),n.fillStyle="#1f2937",n.font="bold 20px monospace",n.textAlign="left",n.fillText(r.fleetNo,28,310),n.fillStyle="#059669",n.textAlign="right",n.font="bold 15px sans-serif",n.fillText("ノンステップバス",484,310));const l=new Ke(e);return l.colorSpace=se,l}class w_{constructor(){const{canvas:t,ctx:e}=ms(512,128);this.canvas=t,this.ctx=e,this.texture=new Ke(t),this.texture.colorSpace=se,this.update({routeNo:"浜7",text:"横浜車庫",sub:"三ツ沢公園経由"})}update(t){const{ctx:e,canvas:n}=this;e.fillStyle="#090b0c",e.fillRect(0,0,n.width,n.height),e.fillStyle="#14181b";for(let o=4;o<n.height;o+=6)for(let a=4;a<n.width;a+=6)e.fillRect(a,o,3,3);e.fillStyle="#ff9818",e.fillRect(14,14,112,100),e.fillStyle="#0a0a0a",e.font='bold 48px "Noto Sans JP", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(t.routeNo,70,66);const i=t?.viaBadge||"";if(i){const o=Array.from(i);e.fillStyle="#fde68a",e.font='bold 26px "Noto Sans JP", sans-serif',o.length>=2?(e.fillText(o[0],150,42),e.fillText(o[1],150,84)):o.length===1&&e.fillText(o[0],150,64)}const s=i?340:320;e.fillStyle="#f8fafc",e.font='bold 52px "Noto Sans JP", sans-serif',e.textAlign="center",e.fillText(t.text,s,54),e.fillStyle="#fbbf24",e.font='bold 20px "Noto Sans JP", sans-serif',e.fillText(t.sub||"",s,98),this.texture.needsUpdate=!0}}class E_{constructor(){const{canvas:t,ctx:e}=ms(1024,1024);this.canvas=t,this.ctx=e,this.texture=new Ke(t),this.texture.flipY=!1,this.texture.colorSpace=se,this.texture.anisotropy=4,this.update({routeNo:"浜7",text:"横浜車庫",sub:"三ツ沢公園経由"})}_drawFlippedText(t,e,n,i,s,o=void 0){const{ctx:a}=this;a.save(),a.translate(e,n),a.scale(1,-1),a.fillStyle=s,a.font=i,a.textAlign="center",a.textBaseline="middle",o?a.fillText(t,0,0,o):a.fillText(t,0,0),a.restore()}_drawHorizontalLed(t,e,n,i,s,o,a=""){const{ctx:l}=this;l.fillStyle="#050709",l.fillRect(t,e,n,i);const c=!!a,h=Math.round(n*(c?.25:.27)),d=Math.max(2,Math.round(i*.08));l.fillStyle="#f59e0b",l.fillRect(t+2,e+d,h,i-d*2);const u=Math.round(i*(s.length>=3?.35:.44));this._drawFlippedText(s,t+2+h*.5,e+i*.5,`bold ${u}px "Noto Sans JP", sans-serif`,"#09090b",h-4);let f=0;if(c){f=Math.round(n*.14);const m=t+3+h+f*.5,p=Array.from(a),M=Math.max(7,Math.round(i*(p.length>=2?.26:.34)));p.length>=2?(this._drawFlippedText(p[0],m,e+i*.68,`bold ${M}px "Noto Sans JP", sans-serif`,"#fde68a",f-2),this._drawFlippedText(p[1],m,e+i*.32,`bold ${M}px "Noto Sans JP", sans-serif`,"#fde68a",f-2)):p.length===1&&this._drawFlippedText(p[0],m,e+i*.5,`bold ${M}px "Noto Sans JP", sans-serif`,"#fde68a",f-2)}const g=n-h-f-6,_=Math.round(i*(o.length>=7?.3:o.length>=5?.36:.46));this._drawFlippedText(o,t+4+h+f+g*.5,e+i*.5,`bold ${_}px "Noto Sans JP", sans-serif`,"#ffffff",g-4)}update(t){const{ctx:e,canvas:n}=this,i=t?.routeNo||"浜7",s=t?.text||"横浜車庫",o=t?.sub||"",a=t?.viaBadge||"";e.fillStyle="#000000",e.fillRect(0,0,n.width,n.height),e.fillStyle="#7f1d1d",e.fillRect(388,635,12,20),e.fillRect(548,635,12,20),this._drawHorizontalLed(103,764,167,48,i,s,a);const l=342,c=452,h=64,d=46;e.fillStyle="#050709",e.fillRect(l,c,h,d),e.fillStyle="#f59e0b",e.fillRect(l+3,c+d-15,h-6,12),this._drawFlippedText(i,l+h*.5,c+d-9,'bold 9px "Noto Sans JP", sans-serif',"#09090b",h-8),this._drawFlippedText(s,l+h*.5,c+18,'bold 11px "Noto Sans JP", sans-serif',"#ffffff",h-6);const u=a?`${a}経由`:o;u&&this._drawFlippedText(u,l+h*.5,c+7,'bold 7px "Noto Sans JP", sans-serif',"#fbbf24",h-6),this._drawHorizontalLed(409,758,135,28,i,s,a),this.texture.needsUpdate=!0}}class A_{constructor(t="erga"){this.specId=t;const{canvas:e,ctx:n}=ms(512,224);this.canvas=e,this.ctx=n,this.texture=new Ke(e),this.texture.colorSpace=se,this._lastDrawTime=0}_drawDial(t,e,n,i,s,o,a,l){const{ctx:c}=this;c.save(),c.beginPath(),c.arc(t,e,n,0,Math.PI*2),c.fillStyle="#0d1117",c.fill(),c.lineWidth=3,c.strokeStyle="#334155",c.stroke();const h=Math.PI*.75,u=Math.PI*2.25-h;for(let _=0;_<=10;_++){const m=h+_/10*u,p=_%2===0?n*.74:n*.82;c.beginPath(),c.moveTo(t+Math.cos(m)*p,e+Math.sin(m)*p),c.lineTo(t+Math.cos(m)*(n*.92),e+Math.sin(m)*(n*.92)),c.strokeStyle=_>=8?"#ef4444":"#cbd5e1",c.lineWidth=_%2===0?2.5:1.5,c.stroke()}c.fillStyle="#94a3b8",c.font="bold 11px sans-serif",c.textAlign="center",c.fillText(a,t,e-n*.34),c.fillText(o,t,e+n*.54),c.fillStyle="#e2e8f0",c.font="bold 12px monospace",c.fillText(s,t+n*.48,e+n*.32);const f=Math.max(0,Math.min(1,i)),g=h+f*u;c.beginPath(),c.moveTo(t,e),c.lineTo(t+Math.cos(g)*(n*.82),e+Math.sin(g)*(n*.82)),c.strokeStyle=l,c.lineWidth=3.2,c.stroke(),c.beginPath(),c.arc(t,e,5,0,Math.PI*2),c.fillStyle="#e2e8f0",c.fill(),c.restore()}update(t,e=!1){const n=performance.now();if(!e&&n-this._lastDrawTime<33)return;this._lastDrawTime=n;const{ctx:i,canvas:s}=this;i.fillStyle="#070a0d",i.fillRect(0,0,s.width,s.height);const o=Math.abs(t.speedKmh||0),a=t.rpm||600,l=t.airPressureKpa||800;this.specId==="erga"?(this._drawDial(98,108,76,a/3e3,"30","x100rpm","TACHO","#38bdf8"),this._drawDial(414,108,76,o/100,"100","km/h","SPEED","#fb923c"),i.fillStyle="#0b2239",i.fillRect(190,32,132,134),i.strokeStyle="#38bdf8",i.lineWidth=2,i.strokeRect(190,32,132,134),i.fillStyle="#e0f2fe",i.font="bold 14px monospace",i.textAlign="center",i.fillText(`GEAR: D${t.gear||1}`,256,56),i.fillStyle="#7dd3fc",i.font="bold 28px monospace",i.fillText(`${Math.round(o)} km/h`,256,92),i.fillStyle=l<550?"#f87171":"#34d399",i.font="bold 14px monospace",i.fillText(`AIR ${Math.round(l)}kPa`,256,124),i.fillStyle=t.doorOpen?"#ef4444":"#22c55e",i.fillRect(198,138,56,20),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.fillText(t.doorOpen?"扉開":"閉鎖",226,152),i.fillStyle=t.kneeling?"#f59e0b":"#334155",i.fillRect(260,138,54,20),i.fillStyle="#ffffff",i.fillText("KNL",287,152)):(i.fillStyle="#0b1914",i.fillRect(8,8,496,208),this._drawDial(104,102,74,a/3e3,"30","rpm","FUSO TACHO","#4ade80"),this._drawDial(408,102,74,o/100,"100","km/h","SPEED","#facc15"),this._drawDial(256,146,52,(l-300)/700,"1000","kPa","AIR","#f87171"),i.fillStyle="#bbf7d0",i.font="bold 16px monospace",i.textAlign="center",i.fillText(`AT-${t.gear||1}  ${Math.round(o)}km/h`,256,46),i.fillStyle=t.doorOpen?"#ef4444":"#10b981",i.fillRect(206,58,100,22),i.fillStyle="#fff",i.font="bold 12px sans-serif",i.fillText(t.doorOpen?"DOOR OPEN":"INTERLOCK OK",256,73)),(t.winkerLeft||t.hazard)&&(i.fillStyle=t.winkerBlink?"#22c55e":"#14532d",i.fillRect(22,12,34,14)),(t.winkerRight||t.hazard)&&(i.fillStyle=t.winkerBlink?"#22c55e":"#14532d",i.fillRect(456,12,34,14)),this.texture.needsUpdate=!0}}class R_{constructor(){const{canvas:t,ctx:e}=ms(512,192);this.canvas=t,this.ctx=e,this.texture=new Ke(t),this.texture.colorSpace=se,this.update({stopName:"横浜駅西口",nextStopName:"岡野町",stopRequest:!1})}update({stopName:t,nextStopName:e,stopRequest:n,fare:i=220}){const{ctx:s,canvas:o}=this;s.fillStyle="#0f172a",s.fillRect(0,0,o.width,o.height),s.fillStyle="#0b6b46",s.fillRect(0,0,512,46),s.fillStyle="#ffffff",s.font='bold 22px "Noto Sans JP", sans-serif',s.textAlign="left",s.fillText("相鉄バス  浜7系統",18,31),s.textAlign="right",s.font="bold 20px monospace",s.fillText(`運賃 ¥${i}`,492,31),s.textAlign="left",s.fillStyle="#94a3b8",s.font="bold 16px sans-serif",s.fillText("つぎは / NEXT",20,78),s.fillStyle="#f8fafc",s.font='bold 34px "Noto Sans JP", sans-serif',s.fillText(e||t||"終点",20,120),n?(s.fillStyle="#dc2626",s.fillRect(16,138,480,42),s.fillStyle="#ffffff",s.font='bold 24px "Noto Sans JP", sans-serif',s.textAlign="center",s.fillText("● つぎ とまります ●",256,167)):(s.fillStyle="#1e293b",s.fillRect(16,138,480,42),s.fillStyle="#64748b",s.font="bold 18px sans-serif",s.textAlign="center",s.fillText("降車の際はブザーをお押しください",256,165)),this.texture.needsUpdate=!0}}function hd(r){const t=new ae;t.rotation.order="YXZ";const e=new ae;t.add(e);const n=new ae,i=new ae,s=new ae;e.add(n,i,s);const o=r.dimensions,a=o.width*.5,l=-o.rearOverhang,c=o.wheelbase+o.frontOverhang,h=(l+c)*.5,d=o.floorHeight,u=o.height,f=T_(r),g=Yc(r,!1),_=Yc(r,!0),m=new w_,p=new E_,M=new A_(r.id),v=new R_,x=new Ut({color:r.colors.bodyWhite}),T=new Ut({color:r.colors.darkTrim}),R=new Ut({color:r.colors.dashBase}),b=new Ut({color:"#93c5fd",transparent:!0,opacity:.14,depthWrite:!1,side:Oe});new Ut({color:"#1e293b",transparent:!0,opacity:.52,depthWrite:!1,side:Oe});let w=!1,S=null,y="cockpit";const C=new Yh,D=wt=>{wt&&p.update(wt),S&&(S.emissiveMap=p.texture,S.emissive=new Ot("#ffffff"),S.emissiveIntensity=1.1,S.needsUpdate=!0)},I=m.update.bind(m);m.update=wt=>{I(wt),D(wt)};const F=()=>{const wt=y==="cockpit";s.visible=wt,n.visible=!wt&&w,i.visible=!wt&&!w,Dn.visible=!wt&&!w};new Vx().load("./models/sotetsu_bus.glb",wt=>{const Zt=wt.scene;Zt.rotation.y=Math.PI/2,Zt.updateMatrixWorld(!0);const ve=new yn().setFromObject(Zt),ye=new U,We=new U;ve.getSize(ye),ve.getCenter(We);const A=o.length,N=ye.z>.1?A/ye.z:1;Zt.scale.setScalar(N),Zt.updateMatrixWorld(!0);const V=new yn().setFromObject(Zt),X=new U;V.getCenter(X),Zt.position.x-=X.x,Zt.position.y-=V.min.y,Zt.position.z+=h-X.z,Zt.traverse(B=>{if(!B.isMesh)return;B.castShadow=!0,B.receiveShadow=!1;const tt=B.material;if(tt&&(tt.name==="ToeiBus"||!S)){S=tt;const ct=C.load("./textures/sotetsu_baseColor.png",()=>{tt.needsUpdate=!0});ct.flipY=!1,ct.colorSpace=se,ct.anisotropy=4,tt.map=ct,tt.metalness=.12,tt.roughness=.58,D(null)}}),n.add(Zt),w=!0,F()},void 0,()=>{w=!1,F()});const k=new rt(new qt(o.width-.04,.14,o.length-.1),T);k.position.set(0,d,h),i.add(k);const W=new rt(new qt(o.width-.06,.16,o.length-.2),x);W.position.set(0,u-.08,h),i.add(W);const z=new rt(new Pe(o.length,1.32),new Ut({map:f,side:Oe}));z.rotation.y=-Math.PI/2,z.position.set(-a,d+.66,h),i.add(z);const $=r.doors.frontZ,et=r.doors.midZ,lt=new Ut({map:f});[{z0:l,z1:et-.72},{z0:et+.72,z1:$-.58},{z0:$+.58,z1:c}].forEach(wt=>{const Zt=Math.max(.2,wt.z1-wt.z0),ve=(wt.z0+wt.z1)*.5,ye=new rt(new qt(.06,1.24,Zt),lt);ye.position.set(a-.03,d+.62,ve),i.add(ye)});const ht=new rt(new qt(o.width,1.18,.14),new Ut({map:g}));ht.position.set(0,d+.59,c-.05),i.add(ht);const Rt=new rt(new qt(o.width,o.height-d,.12),new Ut({map:_}));Rt.position.set(0,d+(o.height-d)*.5,l+.06),i.add(Rt);const Y=new Ut({color:"#e2e8f0"}),nt=new ae;nt.position.set(a-.02,d,$),nt.add(new rt(new qt(.05,2.05,1.08),Y));const ut=new ae;ut.position.set(a-.02,d,et),ut.add(new rt(new qt(.06,2.05,1.38),Y)),i.add(nt,ut);const st=(wt,Zt,ve,ye=0,We=null)=>{const A=new me({color:ve,map:We,transparent:!0,opacity:0,blending:Br,depthWrite:!1}),N=new rt(new Pe(wt,Zt),A);return N.rotation.y=ye,N.visible=!1,n.add(N),{mesh:N,mat:A}},J=o.length/10.43,At=-2.914*J-.015,St=-3.014*J,Gt=7.36*J+.015,It=st(.115*J,.185*J,"#ff9c1a",Math.PI);It.mesh.position.set(.954*J,1.185*J,At);const Bt=st(.115*J,.185*J,"#ff2626",Math.PI);Bt.mesh.position.set(.83*J,1.185*J,At);const L=st(.115*J,.185*J,"#ff2626",Math.PI);L.mesh.position.set(-.7*J,1.185*J,At);const xe=st(.115*J,.185*J,"#ff9c1a",Math.PI);xe.mesh.position.set(-.824*J,1.185*J,At);const Vt=st(.21*J,.11*J,"#ffffff",Math.PI);Vt.mesh.position.set(.911*J,.504*J,St);const at=st(.21*J,.11*J,"#ffffff",Math.PI);at.mesh.position.set(-.802*J,.504*J,St);const ot=document.createElement("canvas");ot.width=64,ot.height=160;const Et=ot.getContext("2d");Et.fillStyle="#059669",Et.fillRect(0,0,64,160),Et.fillStyle="#ecfdf5",Et.font='bold 36px "Noto Sans JP", sans-serif',Et.textAlign="center",Et.textBaseline="middle",Et.fillText("乗",32,34),Et.fillText("降",32,80),Et.fillText("中",32,126);const _t=new Ke(ot);_t.colorSpace=se;const P=st(.16*J,.39*J,"#ffffff",Math.PI,_t);P.mesh.position.set(1.096*J,.806*J,At);const E=st(.16*J,.12*J,"#ff9c1a",0);E.mesh.position.set(.96*J,.62*J,Gt);const H=st(.16*J,.12*J,"#ff9c1a",0);H.mesh.position.set(-.96*J,.62*J,Gt);const q=new me({color:"#fef9c3"}),Q=new me({color:"#451a03"}),j=new me({color:"#451a03"}),Tt=new me({color:"#7f1d1d"}),ft=new rt(new Pe(o.width-.22,1.44),b);ft.position.set(0,d+1.92,c-.04),r.id==="aerostar"&&(ft.rotation.x=-.09),s.add(ft);const Mt=new qt(.11,1.62,.14),jt=new rt(Mt,T);jt.position.set(a-.06,d+1.94,c-.08);const it=new rt(Mt,T);it.position.set(-a+.06,d+1.94,c-.08);const vt=new rt(new qt(o.width,.28,.18),T);vt.position.set(0,u-.16,c-.08),s.add(jt,it,vt);const Ct=r.driverSeat.z,Dt=r.driverSeat.x,yt=new rt(new qt(1.38,.55,.62),R);yt.position.set(Dt+.15,d+.82,Ct+.55),s.add(yt);const Xt=new rt(new Pe(.62,.27),new me({map:M.texture}));Xt.position.set(Dt,d+1.13,Ct+.44),Xt.rotation.y=Math.PI,Xt.rotation.x=-.25,s.add(Xt);const Ft=new ae;Ft.position.set(Dt,d+1.02,Ct+.26),Ft.rotation.x=-.68;const ne=new rt(new wn(.04,.05,.46,10),T);ne.rotation.x=Math.PI/2,ne.position.z=.22;const O=new rt(new fl(.24,.024,8,24),T),pt=new rt(new qt(.46,.036,.025),T),K=new rt(new qt(.04,.24,.025),T);K.position.y=-.11;const Z=new rt(new wn(.065,.065,.04,12),T);Z.rotation.x=Math.PI/2,Ft.add(ne,O,pt,K,Z),s.add(Ft);const mt=new rt(new qt(.18,.02,.02),T);mt.position.set(Dt-.14,d+1,Ct+.34),s.add(mt);const dt=new rt(new qt(.84,.34,.1),T);dt.position.set(.18,u-.56,c-.48);const Pt=new rt(new Pe(.76,.28),new me({map:v.texture}));Pt.rotation.y=Math.PI,Pt.position.set(.18,u-.56,c-.535),s.add(dt,Pt);const oe=new Ut({color:"#1e293b"}),Me=(wt,Zt,ve,ye,We,A)=>{const N=new rt(new qt(ye+.04,We+.04,.06),oe);N.position.set(wt,Zt,ve);const V=new me({color:"#64748b"}),X=new Pe(ye,We),B=X.getAttribute("uv");for(let ct=0;ct<B.count;ct++)B.setX(ct,1-B.getX(ct));B.needsUpdate=!0;const tt=new rt(X,V);return tt.rotation.y=Math.PI,tt.position.set(wt,Zt,ve-.035),tt.name=A,s.add(N,tt),{housing:N,surface:tt,surfaceMat:V,aspect:ye/We}},te=new rt(new qt(.28,.04,.04),oe);te.position.set(-a-.14,d+1.96,c+.08),s.add(te);const De=Me(-a-.24,d+1.82,c+.14,.22,.36,"mirrorRight"),Le=new rt(new qt(.26,.04,.42),oe);Le.position.set(a+.12,d+2.08,c+.22),s.add(Le);const ai=Me(a+.22,d+1.88,c+.42,.22,.38,"mirrorLeft"),In=new rt(new qt(.18,.03,.22),oe);In.position.set(a+.14,d+2.18,c+.44),s.add(In);const nn=Me(a+.18,d+2.1,c+.52,.22,.22,"mirrorUnder"),Dn=new ae;t.add(Dn);const li=new Ut({color:"#18181b"}),ci=new Ut({color:"#cbd5e1"}),Ln=new wn(o.wheelRadius,o.wheelRadius,o.wheelWidth,18);Ln.rotateZ(Math.PI/2);const hi=new wn(o.wheelRadius*.56,o.wheelRadius*.56,o.wheelWidth+.02,12);hi.rotateZ(Math.PI/2);const un=(wt,Zt)=>{const ve=new ae;ve.position.set(wt,o.wheelRadius,Zt);const ye=new ae;return ye.add(new rt(Ln,li),new rt(hi,ci)),ve.add(ye),Dn.add(ve),{pivot:ve,spinGroup:ye}},bn=o.trackWidth*.5,$e={fl:un(bn,o.wheelbase),fr:un(-bn,o.wheelbase),rl:un(bn,0),rr:un(-bn,0)},fn=new Kh("#fffbeb",0,55,Math.PI/4,.5);return fn.position.set(0,d+.6,c+.1),fn.target.position.set(0,0,c+22),e.add(fn,fn.target),F(),{root:t,bodyGroup:e,exteriorGroup:n,cockpitGroup:s,destSign:m,dashPanel:M,fareDisplay:v,wheels:$e,steeringGroup:Ft,winkerLever:mt,frontDoorGroup:nt,midDoorGroup:ut,mirrors:{rightMirror:De,leftMirror:ai,underMirror:nn},lights:{headlightMat:q,winkerLeftMat:Q,winkerRightMat:j,brakeLightMat:Tt,headSpot:fn},setViewMode(wt){y!==wt&&(y=wt,F())},updateVisuals(wt,Zt,ve){const ye=Number.isFinite(wt.roadSurfaceY)?wt.roadSurfaceY:wt.roadSample?.y??wt.y,We=Math.max(wt.y,ye);t.position.set(wt.x,We,wt.z),t.rotation.set(wt.roadPitch||0,wt.heading,0);const A=wt.kneelingAmount*r.physics.kneelingDrop;e.position.y=-A,e.rotation.x=wt.pitch,e.rotation.z=-wt.roll;const N=wt.wheelSpin;$e.fl.pivot.rotation.y=-wt.steerAngle,$e.fr.pivot.rotation.y=-wt.steerAngle,$e.fl.spinGroup.rotation.x=N,$e.fr.spinGroup.rotation.x=N,$e.rl.spinGroup.rotation.x=N,$e.rr.spinGroup.rotation.x=N,Ft.rotation.z=wt.steerWheelAngle,mt.rotation.z=Zt.right?.25:Zt.left?-.25:0,nt.position.x=a-.02+wt.frontDoorOpen*.16,nt.position.z=$+wt.frontDoorOpen*.72,ut.position.x=a-.02+wt.midDoorOpen*.08,ut.position.z=et-wt.midDoorOpen*1.24;const V=(Zt.left||Zt.hazard)&&ve,X=(Zt.right||Zt.hazard)&&ve,B=!!Zt.braking,tt=!!wt.reverseMode,ct=wt.frontDoorOpen>.05||wt.midDoorOpen>.05,gt=(bt,zt,Ht=.88)=>{bt.mesh.visible=zt,bt.mat.opacity=zt?Ht:0};gt(Bt,B,.86),gt(L,B,.86),gt(It,V,.92),gt(E,V,.9),gt(xe,X,.92),gt(H,X,.9),gt(Vt,tt,.92),gt(at,tt,.92),gt(P,ct,.95),Q.color.setHex(V?16096779:4528643),j.color.setHex(X?16096779:4528643),Tt.color.setHex(B?15680580:8330525),fn.intensity=Zt.headlights?2.2:0,M.update({speedKmh:wt.speedKmh,rpm:wt.rpm,gear:wt.reverseMode?"R":wt.gear,airPressureKpa:wt.airPressureKpa,doorOpen:wt.isDoorInterlocked(),kneeling:wt.kneelingTarget,winkerLeft:Zt.left,winkerRight:Zt.right,hazard:Zt.hazard,winkerBlink:ve},!1)}}}const Fr=46,Xo=18,qo=8,C_=60,Yo=C_/3.6,P_=50,I_=[2.25,2.2,1.65,1.18,.92,.78],D_=2,Kc=2.2,yr=3*Math.PI/180,Yi=3.4*Math.PI/180,Ya=1/60,qr=.05,L_=.002,$c=35e-5;class N_{constructor(t=Ya,e=qr,n=4){this.fixedDt=t,this.maxFrameDt=e,this.maxSubsteps=n,this.accumulator=0}reset(){this.accumulator=0}advance(t,e){const n=Math.min(this.maxFrameDt,Math.max(0,Number(t)||0));this.accumulator+=n;let i=0;for(;this.accumulator>=this.fixedDt-1e-9&&i<this.maxSubsteps;)e(this.fixedDt),this.accumulator=Math.max(0,this.accumulator-this.fixedDt),i++;this.accumulator>=this.fixedDt*this.maxSubsteps&&(this.accumulator=0);const s=Math.max(0,Math.min(1,this.accumulator/this.fixedDt));return{steps:i,alpha:s,frameDt:n}}}function U_(r,t,e){let n=(t-r+Math.PI)%(Math.PI*2);return n<0&&(n+=Math.PI*2),n-=Math.PI,r+n*e}function Ko(r){const t=Math.max(0,Math.min(1,r));return t*t*(3-2*t)}function F_(r){return r<=25?Fr:r<=40?Fr-(Fr-Xo)*Ko((r-25)/15):r<=60?Xo-(Xo-qo)*Ko((r-40)/20):qo-(qo-6)*Ko((r-60)/20)}function Ka(r){return F_(r)*Math.PI/180}class O_{constructor(t,e){this.spec=t,this.route=e,this.x=0,this.y=0,this.z=0,this.heading=0,this.speed=0,this.speedKmh=0,this.steerAngle=0,this.steerWheelAngle=0,this.wheelSpin=0,this.gear=1,this.reverseMode=!1,this.rpm=t.physics.idleRpm,this.smoothedThrottle=0,this.shiftTimer=0,this.shiftShock=0,this.airPressureKpa=820,this.wasBraking=!1,this.frontDoorTarget=!1,this.midDoorTarget=!1,this.frontDoorOpen=0,this.midDoorOpen=0,this.parkingBrake=!1,this.kneelingTarget=!1,this.kneelingAmount=0,this.pitch=0,this.roll=0,this.roadPitch=0,this.roadSurfaceY=0,this.pitchVel=0,this.rollVel=0,this.yVel=0,this.roadGrade=0,this.roadSample=null,this.hintWaypointIdx=0,this.curbScraping=!1,this.tireCurbStatus={fl:!1,fr:!1,rl:!1,rr:!1,anyContact:!1,anyMounted:!1,leftMinClearanceM:1},this.hardBraking=!1,this.hillHoldActive=!1,this.speedLimiterActive=!1,this.speedWarningActive=!1,this._prevPose=null,this.onAirBrakeRelease=null,this.onShiftShock=null,this.resetToStop(0)}capturePrevState(){this._prevPose={x:this.x,y:this.y,z:this.z,heading:this.heading,pitch:this.pitch,roll:this.roll,roadPitch:this.roadPitch,roadSurfaceY:this.roadSurfaceY,kneelingAmount:this.kneelingAmount,steerAngle:this.steerAngle,steerWheelAngle:this.steerWheelAngle,wheelSpin:this.wheelSpin,frontDoorOpen:this.frontDoorOpen,midDoorOpen:this.midDoorOpen}}getInterpolatedState(t=1){const e=Math.max(0,Math.min(1,t)),n=this._prevPose;if(!n||e>=.9999)return this;const i=Object.create(this);return i.x=n.x+(this.x-n.x)*e,i.y=n.y+(this.y-n.y)*e,i.z=n.z+(this.z-n.z)*e,i.heading=U_(n.heading,this.heading,e),i.pitch=n.pitch+(this.pitch-n.pitch)*e,i.roll=n.roll+(this.roll-n.roll)*e,i.roadPitch=n.roadPitch+(this.roadPitch-n.roadPitch)*e,i.roadSurfaceY=n.roadSurfaceY+(this.roadSurfaceY-n.roadSurfaceY)*e,i.y<i.roadSurfaceY&&(i.y=i.roadSurfaceY),i.kneelingAmount=n.kneelingAmount+(this.kneelingAmount-n.kneelingAmount)*e,i.steerAngle=n.steerAngle+(this.steerAngle-n.steerAngle)*e,i.steerWheelAngle=n.steerWheelAngle+(this.steerWheelAngle-n.steerWheelAngle)*e,i.wheelSpin=n.wheelSpin+(this.wheelSpin-n.wheelSpin)*e,i.frontDoorOpen=n.frontDoorOpen+(this.frontDoorOpen-n.frontDoorOpen)*e,i.midDoorOpen=n.midDoorOpen+(this.midDoorOpen-n.midDoorOpen)*e,i}_computeRoadGroundState(t,e,n,i){const s=Math.max(1,this.spec.dimensions.wheelbase),o=Math.sin(n),a=Math.cos(n),l=this.route.sampleRoad(t,e,i,n),c=this.route.sampleRoad(t+o*(s*.5),e+a*(s*.5),l.index,n),h=this.route.sampleRoad(t+o*s,e+a*s,l.index,n),d=.5*(l.y+h.y),u=Math.max(0,c.y-d),f=l.y+u,g=Math.max(-.15,Math.min(.15,-Math.atan2(h.y-l.y,s)));return{rearSample:l,minGroundY:f,targetRoadPitch:g}}resetToStop(t=0){const e=this.route.stops[t]||this.route.stops[0],n=e?{x:e.x,y:e.y,z:e.z,heading:e.heading,waypointIndex:e.waypointIndex}:this.route.getSpawnTransform(),i=this.spec.dimensions.wheelbase;this.heading=n.heading,this.x=n.x-Math.sin(this.heading)*(i*.5),this.z=n.z-Math.cos(this.heading)*(i*.5),this.y=n.y,this.hintWaypointIdx=n.waypointIndex||0,this.speed=0,this.speedKmh=0,this.steerAngle=0,this.steerWheelAngle=0,this.gear=1,this.reverseMode=!1,this.rpm=this.spec.physics.idleRpm,this.smoothedThrottle=0,this.shiftTimer=0,this.shiftShock=0,this.pitch=0,this.roll=0,this.pitchVel=0,this.rollVel=0,this.yVel=0,this.hillHoldActive=!1,this.speedLimiterActive=!1,this.speedWarningActive=!1;const s=this._computeRoadGroundState(this.x,this.z,this.heading,this.hintWaypointIdx);this.roadSample=s.rearSample,this.roadSurfaceY=s.minGroundY,this.y=Math.max(this.roadSample.y,s.minGroundY),this.roadPitch=s.targetRoadPitch,this.roadGrade=Math.max(-.18,Math.min(.18,this.roadSample.grade)),this.capturePrevState()}resetToNearestRoad(){const t=this.route.sampleRoad(this.x,this.z,this.hintWaypointIdx,this.heading),e=this.route.waypoints[t.index];if(!e)return;const i=-((e.width||10)*.5-1.75);this.x=e.x+e.rx*i,this.z=e.z+e.rz*i,this.heading=e.heading,this.speed=0,this.speedKmh=0,this.steerAngle=0,this.steerWheelAngle=0,this.pitch=0,this.roll=0,this.pitchVel=0,this.rollVel=0,this.yVel=0,this.curbScraping=!1,this.hintWaypointIdx=t.index;const s=this._computeRoadGroundState(this.x,this.z,this.heading,this.hintWaypointIdx);this.roadSample=s.rearSample,this.roadSurfaceY=s.minGroundY,this.y=Math.max(e.y,s.minGroundY),this.roadPitch=s.targetRoadPitch,this.roadGrade=Math.max(-.18,Math.min(.18,this.roadSample.grade)),this.capturePrevState()}toggleFrontDoor(){return Math.abs(this.speedKmh)>1.5?!1:(this.frontDoorTarget=!this.frontDoorTarget,!0)}toggleMidDoor(){return Math.abs(this.speedKmh)>1.5?!1:(this.midDoorTarget=!this.midDoorTarget,!0)}setDoors(t,e){return Math.abs(this.speedKmh)>1.5?!1:(this.frontDoorTarget=t,this.midDoorTarget=e,!0)}toggleKneeling(){return Math.abs(this.speedKmh)>2?!1:(this.kneelingTarget=!this.kneelingTarget,!0)}toggleReverse(){return Math.abs(this.speedKmh)>2.5?!1:(this.reverseMode=!this.reverseMode,!0)}isDoorInterlocked(){return this.frontDoorOpen>.03||this.midDoorOpen>.03||this.frontDoorTarget||this.midDoorTarget}getBodyGeometryPoints(){const t=Math.sin(this.heading),e=Math.cos(this.heading),n=(d,u)=>({x:this.x+d*e+u*t,z:this.z-d*t+u*e}),{wheelbase:i,frontOverhang:s,rearOverhang:o,width:a}=this.spec.dimensions,l=a*.5,c=i+s,h=-o;return{rearAxle:n(0,0),frontAxle:n(0,i),leftRearWheel:n(l-.14,0),leftFrontWheel:n(l-.14,i),leftFrontCorner:n(l,c),rightFrontCorner:n(-l,c),leftRearCorner:n(l,h),rightRearCorner:n(-l,h),frontDoorWorld:n(l,this.spec.doors.frontZ),midDoorWorld:n(l,this.spec.doors.midZ),frontStopPoint:n(l,c),frontBumperCenter:n(0,c),centerMidWorld:n(0,i*.5)}}step(t,e){this.capturePrevState();const n=this.spec.physics,i=Math.min(qr,Math.max(.001,t)),s=1.15,o=this.frontDoorTarget?1:0,a=this.midDoorTarget?1:0;this.frontDoorOpen+=Math.sign(o-this.frontDoorOpen)*Math.min(Math.abs(o-this.frontDoorOpen),s*i),this.midDoorOpen+=Math.sign(a-this.midDoorOpen)*Math.min(Math.abs(a-this.midDoorOpen),s*i),Math.abs(this.speedKmh)>3.5&&this.kneelingTarget&&(this.kneelingTarget=!1);const l=this.kneelingTarget?1:0;this.kneelingAmount+=Math.sign(l-this.kneelingAmount)*Math.min(Math.abs(l-this.kneelingAmount),.75*i);const c=Math.abs(this.speedKmh),h=Math.max(-1,Math.min(1,e.steer||0)),d=Math.sign(h)*(.65*Math.abs(h)+.35*h*h),u=Ka(c),f=d*u,g=c<=25?1:1/(1+(c-25)/22),_=(Math.abs(f)>Math.abs(this.steerAngle)?n.steerSpeed*.92:n.steerReturnSpeed*.95)*g,p=(f-this.steerAngle)*Math.min(1,7.5*g*i),M=_*i;this.steerAngle+=Math.max(-M,Math.min(M,p)),this.steerWheelAngle=this.steerAngle/(Fr*Math.PI/180)*(Math.PI*2.5),this.roadSample=this.route.sampleRoad(this.x,this.z,this.hintWaypointIdx,this.heading),this.hintWaypointIdx=this.roadSample.index,this.roadGrade=Math.max(-.18,Math.min(.18,this.roadSample.grade));const v=this.isDoorInterlocked(),x=v?0:Math.max(0,Math.min(1,e.throttle||0)),T=Math.max(0,Math.min(1,e.brake||0)),R=!!e.handbrake||this.parkingBrake||v;this.smoothedThrottle+=(x-this.smoothedThrottle)*Math.min(1,n.throttleResponse*i);const b=T>.18;this.wasBraking&&!b&&this.airPressureKpa>420&&(this.airPressureKpa=Math.max(380,this.airPressureKpa-14),this.onAirBrakeRelease?.(this.speedKmh)),this.wasBraking=b,this.airPressureKpa<830&&(this.airPressureKpa=Math.min(830,this.airPressureKpa+(12+this.rpm/2400*18)*i));const w=Math.abs(this.speed),S=this.spec.dimensions.wheelRadius;if(this.shiftTimer>0&&(this.shiftTimer=Math.max(0,this.shiftTimer-i)),this.shiftShock=Math.max(0,this.shiftShock-i*2.8),!this.reverseMode){const A=this._selectAutoGear(w,x,this.roadGrade);A!==this.gear&&this.shiftTimer<=0&&(this.gear=A,this.shiftTimer=n.shiftDelaySec,this.shiftShock=n.shiftShockAmount,this.onShiftShock?.(this.gear))}const y=this.reverseMode?5.1:n.gearRatios[Math.max(0,this.gear-1)],C=this.reverseMode?D_:I_[Math.max(0,this.gear-1)]??1,I=w/(2*Math.PI*S)*60*y*n.finalDrive,F=Math.max(n.idleRpm+this.smoothedThrottle*980,Math.min(n.redlineRpm,I+this.smoothedThrottle*220));this.rpm+=(F-this.rpm)*Math.min(1,9*i);const G=Math.max(0,Math.min(1,(this.rpm-n.idleRpm)/(n.redlineRpm-n.idleRpm))),k=.68+Math.sin(G*Math.PI*.85)*.32+(1-G)*(n.lowEndBoost-1),W=this.shiftTimer>0?.55:1,z=!this.reverseMode&&this.roadGrade<.03&&this.speedKmh>=28?Math.pow(this.smoothedThrottle,1.25):this.smoothedThrottle;let $=1;!this.reverseMode&&this.speed>16&&($=Math.max(0,Math.min(1,(Yo-this.speed)/(Yo-16))));const lt=n.maxTorqueNm*k*z*W*$*y*n.finalDrive*.86/S*C,ht=(this.reverseMode?-lt:lt)/n.mass,Rt=-9.81*this.roadGrade,Y=.5*1.225*n.dragCoeff*n.frontalArea*this.speed*w/n.mass,nt=Math.sign(this.speed)*(w>.05?n.rollingResistance*9.81:0),ut=!this.reverseMode&&x<.05&&this.speed>2.5?n.exhaustBrakeDecel:0,st=Math.max(.45,Math.min(1,this.airPressureKpa/680)),St=T*n.maxBrakeDecel*st+(R?7.5:0)+ut;this.hardBraking=T>.72&&this.speedKmh>18;let Gt=ht+Rt-Y-nt;!this.reverseMode&&ht>0&&Gt>Kc?Gt=Kc:this.reverseMode&&ht<0&&Gt<-2&&(Gt=-2);let It=this.speed+Gt*i;if(St>0){const A=Math.abs(It)>.02?Math.sign(It):0,N=St*i;Math.abs(It)<=N?It=0:It-=A*N}this.hillHoldActive=!1,!this.reverseMode&&this.roadGrade>.015&&this.speed<=.6?(It<0||Math.abs(this.speed)<.35&&x<.05&&It<=.02)&&(It=0,this.hillHoldActive=!0):this.reverseMode&&this.roadGrade<-.015&&this.speed>=-.6&&(It>0||Math.abs(this.speed)<.35&&x<.05&&It>=-.02)&&(It=0,this.hillHoldActive=!0),Math.abs(It)<.04&&x<.04&&(T>.06||R||Math.abs(this.roadGrade)<.025)&&(It=0),It=Math.max(-5,Math.min(Yo,It));const Bt=this.speed;this.speed=It,this.speedKmh=this.speed*3.6,this.speedLimiterActive=!this.reverseMode&&this.speedKmh>=59.5,this.speedWarningActive=!this.reverseMode&&this.speedKmh>P_;const L=Math.abs(this.speed)<.002&&Math.abs(Bt)<.002,xe=L?0:Math.max(-9,Math.min(6,(this.speed-Bt)/i)),Vt=this.spec.dimensions.wheelbase;if(Math.abs(this.speed)>.002){const A=-(this.speed/Vt)*Math.tan(this.steerAngle)*i,N=this.heading+A*.5;this.x+=Math.sin(N)*this.speed*i,this.z+=Math.cos(N)*this.speed*i,this.heading+=A,this.wheelSpin+=this.speed/S*i}const at=this._computeRoadGroundState(this.x,this.z,this.heading,this.hintWaypointIdx);this.roadSample=at.rearSample,this.hintWaypointIdx=this.roadSample.index;const ot=Math.max(this.roadSample.y,at.minGroundY);this.roadSurfaceY=ot;const Et=ot,_t=Et-this.y;if(Math.abs(_t)>1.5)this.y=Et,this.yVel=0;else if(Math.abs(_t)<L_&&(L||Math.abs(this.yVel)<.015))this.yVel=0;else{const N=2*Math.sqrt(220);this.yVel+=(_t*220-this.yVel*N)*i,this.y+=this.yVel*i}this.y<ot&&(this.y=ot,this.yVel<0&&(this.yVel=0));const P=at.targetRoadPitch-this.roadPitch;Math.abs(P)<2e-4?this.roadPitch=at.targetRoadPitch:this.roadPitch+=P*Math.min(1,14*i);const E=this.spec.dimensions,H=Math.sin(this.heading),q=Math.cos(this.heading),Q=-q,j=H,Tt=E.width*.5,ft=E.wheelbase+E.frontOverhang,Mt=-E.rearOverhang,jt=E.wheelbase*.5,it=(A,N)=>({x:this.x+H*A+Q*(Tt*N),z:this.z+q*A+j*(Tt*N)}),vt=it(ft,-1),Ct=it(ft,1),Dt=it(Mt,-1),yt=it(Mt,1),Xt=it(jt,-1),Ft=it(0,-1),ne=it(jt,0),O=[vt,Ct,Dt,yt].every(A=>this.route.isPointOnDrivableRoad(A.x,A.z,.03)),pt=this.route.isPointOnDrivableRoad(Ft.x,Ft.z,.03)&&this.route.isPointOnDrivableRoad(Xt.x,Xt.z,.03);this.curbScraping=!(O||pt);const K=this.route.queryDrivableUnion(this.x,this.z),Z=this.route.queryDrivableUnion(ne.x,ne.z),mt=[vt,Ct,Dt,yt].some(A=>this.route.isPointOnDrivableRoad(A.x,A.z,0)),dt=E.trackWidth*.5+E.wheelWidth*.5,Pt=(A,N)=>({x:this.x+H*A+Q*N,z:this.z+q*A+j*N}),oe=this.route.queryDrivableUnion(Pt(E.wheelbase,-dt).x,Pt(E.wheelbase,-dt).z),Me=this.route.queryDrivableUnion(Pt(E.wheelbase,dt).x,Pt(E.wheelbase,dt).z),te=this.route.queryDrivableUnion(Pt(0,-dt).x,Pt(0,-dt).z),De=this.route.queryDrivableUnion(Pt(0,dt).x,Pt(0,dt).z),Le=oe.signedDist>.04,ai=Me.signedDist>.04,In=te.signedDist>.04,nn=De.signedDist>.04,Dn=[oe,Me,te,De].some(A=>A.signedDist>-.02),li=Le||ai||In||nn;this.tireCurbStatus={fl:Le,fr:ai,rl:In,rr:nn,anyContact:Dn,anyMounted:li,leftMinClearanceM:Number(Math.min(-oe.signedDist,-te.signedDist).toFixed(3))},(Le||In)&&(this.curbScraping=!0),li&&(this.roadSample.curbHeight??.16)<=.155&&(this.speed*=.985);const ci=Math.min(K.signedDist,Z.signedDist);if(!mt&&ci>1.2){const A=ci-1.2,N=K.signedDist<=Z.signedDist?K:Z;this.x+=N.pushX*A*.65,this.z+=N.pushZ*A*.65,this.speed*=.94,this.curbScraping=!0;const V=this._computeRoadGroundState(this.x,this.z,this.heading,this.hintWaypointIdx);this.roadSample=V.rearSample,this.hintWaypointIdx=this.roadSample.index;const X=Math.max(this.roadSample.y,V.minGroundY);this.roadSurfaceY=X,this.y<X&&(this.y=X,this.yVel<0&&(this.yVel=0)),this.roadPitch=V.targetRoadPitch}const Ln=this.speed*this.speed/Vt*Math.tan(this.steerAngle),hi=Math.max(-5.5,Math.min(5.5,Ln)),un=Math.max(-yr,Math.min(yr,hi*.0085)),bn=Math.max(-Yi,Math.min(Yi,un+this.kneelingAmount*n.kneelingRoll)),$e=Math.max(-yr,Math.min(yr,-xe*.0045-this.shiftShock*.006)),fn=n.suspensionFreq*20,wt=2*Math.sqrt(fn),Zt=$e-this.pitch;Math.abs(Zt)<$c&&Math.abs(this.pitchVel)<.002?(this.pitch=$e,this.pitchVel=0):(this.pitchVel+=(Zt*fn-this.pitchVel*wt)*i,this.pitch+=this.pitchVel*i);const ve=n.suspensionFreq*30,ye=2*Math.sqrt(ve),We=bn-this.roll;Math.abs(We)<$c&&Math.abs(this.rollVel)<.002?(this.roll=bn,this.rollVel=0):(this.rollVel+=(We*ve-this.rollVel*ye)*i,this.roll+=this.rollVel*i),this.roll>Yi?(this.roll=Yi,this.rollVel>0&&(this.rollVel=0)):this.roll<-Yi&&(this.roll=-Yi,this.rollVel<0&&(this.rollVel=0))}_selectAutoGear(t,e,n=0){const i=t*3.6,s=e>.7?5:0,o=n>.03?Math.min(12,(n-.03)*110):0;return i<11+s*.4+o*.25?1:i<22+s*.7+o*.55?2:i<35+s+o?3:i<48+s+o*.6?4:i<60+s?5:6}}const Sr=["cockpit","chase","curb","bumper"],B_={cockpit:"運転席",chase:"後方追跡",curb:"左側面(正着)",bumper:"フロント",ortho:"真上俯瞰(平行)"},z_=4.5,k_=70,an={width:256,height:512,type:An,format:en,minFilter:Ge,magFilter:Ge,generateMipmaps:!1,samples:0,depthBuffer:!0,stencilBuffer:!1};class G_{constructor(t,e,n,i,s="standard",o={}){this.renderer=t,this.scene=e,this.busModel=n,this.spec=i,this.quality=s,this.modeIndex=0,this.mode=Sr[0];const a=typeof window<"u"?window.innerWidth/Math.max(1,window.innerHeight):16/9;this.mainCamera=new Fe(62,a,.12,1600),this.orthoZoom=16,this.orthoAspect=a,this.orthoCamera=new eo(-this.orthoZoom*a,this.orthoZoom*a,this.orthoZoom,-this.orthoZoom,.5,400),this.orthoCamera.up.set(0,0,-1),this.topDownActive=!1,this.orthoFollow=!0,this.orthoTargetX=0,this.orthoTargetY=0,this.orthoTargetZ=0,this.mirrorsEnabled=!0,this.mirrorFar=o.mirrorFar??(s==="low"?125:150),this.mirrorFrameSkip=Math.max(1,o.mirrorFrameSkip??(s==="low"?2:1)),this._mirrorFrameCount=0,this._mirrorsInitialized=!1,this.mirrorRigs=[this._createMirrorRig("right",42,n.mirrors.rightMirror),this._createMirrorRig("left",44,n.mirrors.leftMirror),this._createMirrorRig("under",62,n.mirrors.underMirror)],this._mirrorCycleIdx=0}_createMirrorRig(t,e,n){const i=new si(an.width,an.height,{type:an.type,format:an.format,minFilter:an.minFilter,magFilter:an.magFilter,generateMipmaps:an.generateMipmaps,samples:an.samples,depthBuffer:an.depthBuffer,stencilBuffer:an.stencilBuffer});i.texture.wrapS=hn,i.texture.wrapT=hn,i.texture.generateMipmaps=!1,i.texture.colorSpace=Hn,n.surfaceMat.map=i.texture,n.surfaceMat.color.setHex(16777215),n.surfaceMat.needsUpdate=!0;const s=n.aspect||an.width/an.height,o=new Fe(e,s,.15,this.mirrorFar);return{id:t,rt:i,cam:o,mirrorObj:n}}toggleMode(){return this.topDownActive?(this.topDownActive=!1,this.mode):(this.modeIndex=(this.modeIndex+1)%Sr.length,this.mode=Sr[this.modeIndex],this.mode)}setMode(t){if(t==="ortho"){this.setTopDown(!0);return}const e=Sr.indexOf(t);e>=0&&(this.topDownActive=!1,this.modeIndex=e,this.mode=t)}setTopDown(t){return this.topDownActive=!!t,this.topDownActive}toggleTopDown(){return this.topDownActive=!this.topDownActive,this.topDownActive}setOrthoFollow(t){return this.orthoFollow=!!t,this.orthoFollow}toggleOrthoFollow(){return this.orthoFollow=!this.orthoFollow,this.orthoFollow}setOrthoZoom(t){return this.orthoZoom=Math.max(z_,Math.min(k_,Number(t)||16)),this._syncOrthoFrustum(),this.orthoZoom}adjustOrthoZoom(t){return this.setOrthoZoom(this.orthoZoom*t)}panOrtho(t,e,n=720){this.orthoFollow&&(this.orthoFollow=!1);const i=this.orthoZoom*2/Math.max(1,n);this.orthoTargetX-=t*i,this.orthoTargetZ-=e*i}_syncOrthoFrustum(){const t=this.orthoZoom*this.orthoAspect,e=this.orthoZoom;this.orthoCamera.left=-t,this.orthoCamera.right=t,this.orthoCamera.top=e,this.orthoCamera.bottom=-e,this.orthoCamera.updateProjectionMatrix()}getActiveCamera(){return this.topDownActive?this.orthoCamera:this.mainCamera}getActiveModeKey(){return this.topDownActive?"ortho":this.mode}onResize(t,e){const n=t/Math.max(1,e);this.mainCamera.aspect=n,this.mainCamera.updateProjectionMatrix(),this.orthoAspect=n,this._syncOrthoFrustum()}update(t,e=1/60){const n=this.topDownActive?"ortho":this.mode;this.busModel.setViewMode?.(n);const i=this.spec.dimensions,s=Math.sin(t.heading),o=Math.cos(t.heading),a=t.roadPitch||0,l=Math.sin(a),c=Math.cos(a),h=Math.max(t.y,Number.isFinite(t.roadSurfaceY)?t.roadSurfaceY:t.roadSample?.y??t.y),d=-t.kneelingAmount*this.spec.physics.kneelingDrop,u=(f,g,_)=>{const m=g*c-_*l,p=g*l+_*c;return new U(t.x+f*o+p*s,h+m+d,t.z-f*s+p*o)};if(this.topDownActive){if(this.orthoFollow){const f=u(0,0,i.wheelbase*.5);this.orthoTargetX=f.x,this.orthoTargetY=t.y,this.orthoTargetZ=f.z}this.orthoCamera.position.set(this.orthoTargetX,this.orthoTargetY+120,this.orthoTargetZ),this.orthoCamera.up.set(0,0,-1),this.orthoCamera.lookAt(this.orthoTargetX,this.orthoTargetY,this.orthoTargetZ),this._syncOrthoFrustum();return}if(this.mode==="cockpit"){const f=this.spec.driverSeat,g=u(f.x,f.y,f.z),_=u(f.x+.08,f.y-.72,f.z+18);this.mainCamera.position.copy(g),this.mainCamera.lookAt(_),this.mainCamera.fov=66,this.mainCamera.updateProjectionMatrix()}else if(this.mode==="chase"){const f=u(0,i.height+2.15,-i.rearOverhang-7.8),g=u(0,1.75,i.wheelbase+4.5),_=Math.min(.05,Math.max(.001,e)),m=1-Math.exp(-17.26*_);this.mainCamera.position.lerp(f,m),this.mainCamera.lookAt(g),this.mainCamera.fov=58,this.mainCamera.updateProjectionMatrix()}else if(this.mode==="curb"){const f=u(i.width*.5+1.65,2.35,i.wheelbase+2.6),g=u(i.width*.5-.15,.35,1.2);this.mainCamera.position.copy(f),this.mainCamera.lookAt(g),this.mainCamera.fov=56,this.mainCamera.updateProjectionMatrix()}else{const f=i.wheelbase+i.frontOverhang,g=u(0,1.35,f+.25),_=u(0,1.15,f+20);this.mainCamera.position.copy(g),this.mainCamera.lookAt(_),this.mainCamera.fov=64,this.mainCamera.updateProjectionMatrix()}if(this.mirrorsEnabled&&this.mode==="cockpit")if(this._mirrorsInitialized){if(this._mirrorFrameCount%this.mirrorFrameSkip===0){const f=this.mirrorRigs[this._mirrorCycleIdx];this._mirrorCycleIdx=(this._mirrorCycleIdx+1)%this.mirrorRigs.length,this._renderMirror(f,u)}this._mirrorFrameCount++}else{for(const f of this.mirrorRigs)this._renderMirror(f,u);this._mirrorsInitialized=!0,this._mirrorFrameCount=1}}_renderMirror(t,e){const n=this.spec.dimensions,i=n.width*.5,s=n.wheelbase+n.frontOverhang;if(t.id==="right"){const h=e(-i-.28,n.floorHeight+1.85,s+.15),d=e(-i-.9,1.25,-4);t.cam.position.copy(h),t.cam.lookAt(d)}else if(t.id==="left"){const h=e(i+.24,n.floorHeight+1.9,s+.45),d=e(i+.85,1.15,-4.2);t.cam.position.copy(h),t.cam.lookAt(d)}else{const h=e(i+.18,n.floorHeight+2.08,s+.54),d=e(i+.35,0,s-.85);t.cam.position.copy(h),t.cam.lookAt(d)}const o=this.mirrorRigs.map(h=>({surface:h.mirrorObj.surface.visible,housing:h.mirrorObj.housing.visible})),a=this.renderer.getRenderTarget(),l=!!this.renderer.shadowMap,c=l?this.renderer.shadowMap.autoUpdate:!1;try{for(const h of this.mirrorRigs)h.mirrorObj.surface.visible=!1,h.mirrorObj.housing.visible=!1;l&&(this.renderer.shadowMap.autoUpdate=!1),this.renderer.setRenderTarget(t.rt),this.renderer.clear(),this.renderer.render(this.scene,t.cam)}finally{this.renderer.setRenderTarget(a),l&&(this.renderer.shadowMap.autoUpdate=c),this.mirrorRigs.forEach((h,d)=>{h.mirrorObj.surface.visible=o[d].surface,h.mirrorObj.housing.visible=o[d].housing})}}dispose(){for(const t of this.mirrorRigs)t.rt.dispose()}}class H_{constructor(){this.ctx=null,this.masterGain=null,this.engineGroup=null,this.isMuted=!1,this.initialized=!1,this.specId="erga",this._winkerTimer=0,this._winkerTickHigh=!0,this._wasWinkerOn=!1}init(t){if(t?.id&&(this.specId=t.id),this.initialized){this._reconfigureEngineNodes(t);return}const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.isMuted?0:.42,this.masterGain.connect(this.ctx.destination),this._buildEngineNodes(t),this.initialized=!0)}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMuted(t){this.isMuted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?0:.42,this.ctx.currentTime,.04)}toggleMute(){return this.setMuted(!this.isMuted),this.isMuted}_buildEngineNodes(t){const e=this.ctx,n=e.createGain();n.gain.value=.34,n.connect(this.masterGain);const i=e.createOscillator();i.type="sawtooth",i.frequency.value=28;const s=e.createOscillator();s.type="triangle",s.frequency.value=56;const o=e.createOscillator();o.type="sine",o.frequency.value=14;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=190,a.Q.value=2.6;const l=e.createGain();l.gain.value=.45;const c=e.createGain();c.gain.value=.35;const h=e.createGain();h.gain.value=.55;const d=e.createOscillator();d.type="sine",d.frequency.value=1650;const u=e.createGain();u.gain.value=0;const f=e.sampleRate*2,g=e.createBuffer(1,f,e.sampleRate),_=g.getChannelData(0);for(let v=0;v<f;v++)_[v]=Math.random()*2-1;this.noiseBuffer=g;const m=e.createBufferSource();m.buffer=g,m.loop=!0;const p=e.createBiquadFilter();p.type="bandpass",p.frequency.value=320,p.Q.value=.8;const M=e.createGain();M.gain.value=0,i.connect(l).connect(a),s.connect(c).connect(a),o.connect(h).connect(a),a.connect(n),d.connect(u).connect(this.masterGain),m.connect(p).connect(M).connect(this.masterGain),i.start(),s.start(),o.start(),d.start(),m.start(),this.engineGroup={osc1:i,osc2:s,subOsc:o,engineFilter:a,engineBus:n,g1:l,g2:c,gSub:h,turboOsc:d,turboGain:u,roadGain:M},t&&this._reconfigureEngineNodes(t)}_reconfigureEngineNodes(t){if(!t||!this.engineGroup)return;this.specId=t.id;const e=this.engineGroup;t.id==="erga"?(e.osc1.type="sawtooth",e.osc2.type="square",e.g2.gain.value=.18,e.engineFilter.Q.value=3.2):(e.osc1.type="sawtooth",e.osc2.type="triangle",e.g2.gain.value=.48,e.engineFilter.Q.value=1.9)}update(t,e){if(!this.initialized||!this.ctx||this.ctx.state!=="running")return;const n=this.ctx.currentTime,i=this.engineGroup,s=Math.max(520,e.rpm||600),o=(s-550)/2e3,a=e.throttle||0,l=this.specId==="erga"?s/60*2:s/60*1.5;i.osc1.frequency.setTargetAtTime(l,n,.04),i.osc2.frequency.setTargetAtTime(l*(this.specId==="erga"?2:1.5),n,.04),i.subOsc.frequency.setTargetAtTime(l*.5,n,.04);const c=(this.specId==="erga"?170:145)+o*420+a*210;i.engineFilter.frequency.setTargetAtTime(c,n,.05);const h=.24+a*.14+o*.08;i.engineBus.gain.setTargetAtTime(h,n,.05);const d=Math.max(0,(o-.25)*a)*(this.specId==="erga"?.032:.018);i.turboOsc.frequency.setTargetAtTime(1400+o*1850,n,.06),i.turboGain.gain.setTargetAtTime(d,n,.08);const u=Math.min(1,Math.abs(e.speedKmh||0)/65);i.roadGain.gain.setTargetAtTime(u*.09,n,.08);const f=!!(e.winkerLeft||e.winkerRight||e.hazard);f&&(this._wasWinkerOn||(this._winkerTimer=0,this._winkerTickHigh=!0,this._playWinkerClick(!0)),this._winkerTimer+=t,this._winkerTimer>=.375&&(this._winkerTimer-=.375,this._winkerTickHigh=!this._winkerTickHigh,this._playWinkerClick(this._winkerTickHigh))),this._wasWinkerOn=f}_playWinkerClick(t){if(!this.initialized||this.isMuted)return;const e=this.ctx,n=e.currentTime,i=e.createOscillator(),s=e.createGain();i.type="triangle",i.frequency.setValueAtTime(t?1320:980,n),s.gain.setValueAtTime(.08,n),s.gain.exponentialRampToValueAtTime(.001,n+.025),i.connect(s).connect(this.masterGain),i.start(n),i.stop(n+.03)}playAirBrakeRelease(){if(!this.initialized||!this.noiseBuffer||this.isMuted)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuffer;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(3100,e),i.frequency.exponentialRampToValueAtTime(1250,e+.24),i.Q.value=1.4;const s=t.createGain();s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(.32,e+.015),s.gain.exponentialRampToValueAtTime(.001,e+.26),n.connect(i).connect(s).connect(this.masterGain),n.start(e),n.stop(e+.28)}playKneelingSound(t=!0){if(!this.initialized||!this.noiseBuffer||this.isMuted)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuffer;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(t?1800:900,n),s.Q.value=2;const o=e.createGain();o.gain.setValueAtTime(.001,n),o.gain.linearRampToValueAtTime(.18,n+.08),o.gain.exponentialRampToValueAtTime(.001,n+.75),i.connect(s).connect(o).connect(this.masterGain),i.start(n),i.stop(n+.8)}playDoorOperation(t=!0){if(!this.initialized||this.isMuted)return;const e=this.ctx,n=e.currentTime;if([0,.14].forEach(i=>{const s=e.createOscillator(),o=e.createGain();s.type="sine",s.frequency.setValueAtTime(t?988:784,n+i),o.gain.setValueAtTime(.08,n+i),o.gain.exponentialRampToValueAtTime(.001,n+i+.09),s.connect(o).connect(this.masterGain),s.start(n+i),s.stop(n+i+.1)}),this.noiseBuffer){const i=e.createBufferSource();i.buffer=this.noiseBuffer;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(2200,n+.12),s.Q.value=1.6;const o=e.createGain();o.gain.setValueAtTime(.001,n+.12),o.gain.linearRampToValueAtTime(.22,n+.16),o.gain.exponentialRampToValueAtTime(.001,n+.58),i.connect(s).connect(o).connect(this.masterGain),i.start(n+.12),i.stop(n+.62)}}playAnnouncementChime(){if(!this.initialized||this.isMuted)return;const t=this.ctx,e=t.currentTime;[523.25,659.25,783.99,1046.5].forEach((i,s)=>{const o=e+s*.16,a=t.createOscillator(),l=t.createGain();a.type="triangle",a.frequency.setValueAtTime(i,o),l.gain.setValueAtTime(.001,o),l.gain.linearRampToValueAtTime(.14,o+.015),l.gain.exponentialRampToValueAtTime(.001,o+.36),a.connect(l).connect(this.masterGain),a.start(o),a.stop(o+.38)})}playStopRequestBell(){if(!this.initialized||this.isMuted)return;const t=this.ctx,e=t.currentTime;[{f:1174.66,t:0,dur:.22},{f:880,t:.18,dur:.55}].forEach(i=>{const s=t.createOscillator(),o=t.createGain();s.type="sine",s.frequency.setValueAtTime(i.f,e+i.t),o.gain.setValueAtTime(.001,e+i.t),o.gain.linearRampToValueAtTime(.18,e+i.t+.01),o.gain.exponentialRampToValueAtTime(.001,e+i.t+i.dur),s.connect(o).connect(this.masterGain),s.start(e+i.t),s.stop(e+i.t+i.dur+.02)})}playShiftShock(){if(!this.initialized||this.isMuted||this.specId!=="aerostar")return;const t=this.ctx,e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(75,e),n.frequency.exponentialRampToValueAtTime(36,e+.14),i.gain.setValueAtTime(.16,e),i.gain.exponentialRampToValueAtTime(.001,e+.16),n.connect(i).connect(this.masterGain),n.start(e),n.stop(e+.18)}playRedLightViolationBuzzer(){if(!this.initialized||this.isMuted)return;const t=this.ctx,e=t.currentTime;[0,.3].forEach(n=>{const i=e+n,s=.24,o=t.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(220,i);const a=t.createOscillator();a.type="square",a.frequency.setValueAtTime(226,i);const l=t.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(1400,i);const c=t.createGain();c.gain.setValueAtTime(.001,i),c.gain.linearRampToValueAtTime(.22,i+.015),c.gain.setValueAtTime(.22,i+s-.03),c.gain.exponentialRampToValueAtTime(.001,i+s),o.connect(l),a.connect(l),l.connect(c).connect(this.masterGain),o.start(i),a.start(i),o.stop(i+s+.01),a.stop(i+s+.01)})}playFareBoxChime(){if(!this.initialized||this.isMuted)return;const t=this.ctx,e=t.currentTime;[{freq:1760,offset:0,dur:.055},{freq:2349.32,offset:.055,dur:.085}].forEach(n=>{const i=e+n.offset,s=t.createOscillator(),o=t.createGain();s.type="sine",s.frequency.setValueAtTime(n.freq,i),o.gain.setValueAtTime(.001,i),o.gain.linearRampToValueAtTime(.11,i+.008),o.gain.exponentialRampToValueAtTime(.001,i+n.dur),s.connect(o).connect(this.masterGain),s.start(i),s.stop(i+n.dur+.01)})}playAlightChime(){if(!this.initialized||this.isMuted)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(660,e),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.06,e+.006),i.gain.exponentialRampToValueAtTime(.001,e+.045),n.connect(i).connect(this.masterGain),n.start(e),n.stop(e+.055)}}const jc="sotetsu_bus_sim_controller_v1",$o={standard:{label:"標準パッド / Retroid Pocket 4 Pro",steering:{axis:0,invert:!1,mode:"full",deadzone:.08,gamma:1.6,sensitivity:1},throttle:{inputType:"button",button:7,axis:1,invert:!0,mode:"full",deadzone:.05,sensitivity:1},brake:{inputType:"button",button:6,axis:2,invert:!0,mode:"full",deadzone:.05,sensitivity:1},buttons:{frontDoor:0,midDoor:2,kneeling:1,camera:3,winkerLeft:4,winkerRight:5,hazard:8,destination:9,parkingBrake:10,reverseGear:11}},gt_force_combined:{label:"Logicool GT Force（統合Y軸）",steering:{axis:0,invert:!1,mode:"full",deadzone:.02,gamma:1,sensitivity:1},throttle:{inputType:"axis",button:7,axis:1,invert:!0,mode:"half",deadzone:.05,sensitivity:1},brake:{inputType:"axis",button:6,axis:1,invert:!1,mode:"half",deadzone:.05,sensitivity:1},buttons:{frontDoor:0,midDoor:1,kneeling:2,camera:3,winkerLeft:4,winkerRight:5,hazard:6,destination:7,parkingBrake:8,reverseGear:9}},gt_force_separate:{label:"Logicool GT Force / ハンコン（分離ペダル）",steering:{axis:0,invert:!1,mode:"full",deadzone:.02,gamma:1,sensitivity:1},throttle:{inputType:"axis",button:7,axis:1,invert:!0,mode:"full",deadzone:.04,sensitivity:1},brake:{inputType:"axis",button:6,axis:2,invert:!0,mode:"full",deadzone:.04,sensitivity:1},buttons:{frontDoor:0,midDoor:1,kneeling:2,camera:3,winkerLeft:4,winkerRight:5,hazard:6,destination:7,parkingBrake:8,reverseGear:9}}},Zc={winkerLeft:"左ウィンカー (Z / ←)",winkerRight:"右ウィンカー (X / →)",hazard:"ハザード (H)",frontDoor:"前扉開閉 (1)",midDoor:"中扉開閉 (2)",kneeling:"ニーリング (K)",camera:"視点切替 (C)",destination:"方向幕切替 (M)",parkingBrake:"パーキングブレーキ (P)",reverseGear:"後退ギヤ切替 (V)",resetRoad:"路面復帰 (R)",topDownCamera:"真上俯瞰カメラ (T)"};function jo(r){const t=$o[r]||$o.standard;return{preset:r in $o?r:"standard",deviceIndex:null,steering:{...t.steering},throttle:{...t.throttle},brake:{...t.brake},buttons:{...t.buttons}}}class V_{constructor(){this.keys=new Set,this.isModalOpen=!1,this.config=this._loadConfig(),this._prevGpButtons=new Map,this._gestureNotified=!1,this._historyLocked=!1,this.learningAction=null,this.onButtonLearned=null,this.gamepadConnected=!1,this.gamepadName="",this.lastSnapshot={devices:[],selectedIndex:-1,id:"",axes:[],pressedButtons:[],output:{steer:0,throttle:0,brake:0}},this.actions={},this.onFirstUserGesture=null,this._bindKeyboard(),this._setupBackButtonGuard()}_loadConfig(){try{const t=globalThis.localStorage?.getItem(jc);if(t){const e=JSON.parse(t),n=jo(e.preset||"standard");return{preset:e.preset||n.preset,deviceIndex:typeof e.deviceIndex=="number"?e.deviceIndex:null,steering:{...n.steering,...e.steering||{}},throttle:{...n.throttle,...e.throttle||{}},brake:{...n.brake,...e.brake||{}},buttons:{...n.buttons,...e.buttons||{}}}}}catch{}return jo("standard")}saveConfig(){try{globalThis.localStorage?.setItem(jc,JSON.stringify(this.config))}catch{}}applyPreset(t){const e=this.config.deviceIndex;return this.config=jo(t),this.config.deviceIndex=e,this.saveConfig(),this.config}updateConfig(t){t(this.config),this.saveConfig()}_notifyGesture(){this._gestureNotified||(this._gestureNotified=!0,this.onFirstUserGesture?.())}_setupBackButtonGuard(){const t=()=>{try{window.history.pushState({busSimGuard:!0},"",window.location.href)}catch{}};t(),window.addEventListener("popstate",t);const e=()=>{this._notifyGesture(),this._historyLocked||(this._historyLocked=!0,t())};window.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("keydown",e,{passive:!0})}_bindKeyboard(){const t=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","BrowserBack","GoBack"]),e={KeyZ:"winkerLeft",KeyX:"winkerRight",KeyH:"hazard",Digit1:"frontDoor",Digit2:"midDoor",KeyK:"kneeling",KeyC:"camera",KeyT:"topDownCamera",KeyM:"destination",KeyP:"parkingBrake",KeyV:"reverseGear",KeyR:"resetRoad",KeyL:"headlights",KeyN:"mute"};window.addEventListener("keydown",n=>{this._notifyGesture();const i=document.activeElement?.tagName,s=i==="INPUT"||i==="SELECT"||i==="TEXTAREA";if(!s&&(t.has(n.code)||t.has(n.key))&&(n.preventDefault(),n.stopPropagation()),this.isModalOpen||s){n.code==="Escape"&&this.isModalOpen&&this.actions.closeModal?.();return}!n.repeat&&e[n.code]&&this.actions[e[n.code]]?.(),this.keys.add(n.code)},{capture:!0,passive:!1}),window.addEventListener("keyup",n=>{this.keys.delete(n.code)},{capture:!0}),window.addEventListener("blur",()=>this.keys.clear()),window.addEventListener("gamepadconnected",n=>{this.gamepadConnected=!0,this.gamepadName=n.gamepad.id||"Gamepad"})}_getSelectedGamepad(){const t=navigator.getGamepads?navigator.getGamepads():[],e=[];for(let s=0;s<t.length;s++){const o=t[s];o&&o.connected&&e.push({index:s,id:o.id||`Gamepad ${s}`,gp:o})}if(e.length===0)return this.gamepadConnected=!1,this.gamepadName="",{selected:null,selectedIndex:-1,devices:[]};const n=this.config.deviceIndex,i=(n!==null?e.find(s=>s.index===n):null)||e[0];return this.gamepadConnected=!0,this.gamepadName=i.id,{selected:i.gp,selectedIndex:i.index,devices:e.map(s=>({index:s.index,id:s.id}))}}_evalAxis(t,e){if(!t||e.axis<0||e.axis>=t.length)return 0;const n=t[e.axis];if(!Number.isFinite(n))return 0;let i=e.mode==="half"?n*2-1:n;e.invert&&(i=-i);const s=Math.max(0,Math.min(.45,Number(e.deadzone)||0)),o=Math.max(.5,Math.min(3,Number(e.gamma)||1)),a=Math.max(.4,Math.min(2,Number(e.sensitivity)||1));if(Math.abs(i)<=s)return 0;const l=Math.min(1,(Math.abs(i)-s)/Math.max(1e-4,1-s));return Math.max(-1,Math.min(1,Math.sign(i)*Math.pow(l,o)*a))}_evalPedal(t,e){let n=0;if(e.inputType==="button"){const o=t.buttons?.[e.button];n=o?o.value??(o.pressed?1:0):0}else{const o=t.axes?.[e.axis];if(Number.isFinite(o)){const a=e.invert?-o:o;n=e.mode==="half"?Math.max(0,a):(a+1)*.5}}const i=Math.max(0,Math.min(.45,Number(e.deadzone)||0)),s=Math.max(.4,Math.min(2,Number(e.sensitivity)||1));return n<=i?0:Math.min(1,(n-i)/Math.max(1e-4,1-i)*s)}poll(){let t=0;this.isModalOpen||((this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1));const e=!this.isModalOpen&&(this.keys.has("KeyW")||this.keys.has("ArrowUp"))?1:0,n=!this.isModalOpen&&(this.keys.has("KeyS")||this.keys.has("ArrowDown"))?1:0,i=!this.isModalOpen&&this.keys.has("Space");let s=0,o=0,a=0;const{selected:l,selectedIndex:c,devices:h}=this._getSelectedGamepad(),d=[];if(l&&(s=this._evalAxis(l.axes,this.config.steering),o=this._evalPedal(l,this.config.throttle),a=this._evalPedal(l,this.config.brake),l.buttons))for(let _=0;_<l.buttons.length;_++){const m=!!l.buttons[_]?.pressed,p=!!this._prevGpButtons.get(_);if(m&&d.push(_),m&&!p){if(this._notifyGesture(),this.learningAction){this.config.buttons[this.learningAction]=_,this.saveConfig();const M=this.learningAction;this.learningAction=null,this.onButtonLearned?.(M,_)}else if(!this.isModalOpen)for(const[M,v]of Object.entries(this.config.buttons))v===_&&this.actions[M]?.()}this._prevGpButtons.set(_,m)}const u=Math.abs(s)>.01?s:t,f=Math.max(e,o),g=Math.max(n,a);return this.lastSnapshot={devices:h,selectedIndex:c,id:l?.id||"",axes:l?.axes?Array.from(l.axes,_=>Number(_.toFixed(3))):[],pressedButtons:d,output:{steer:u,throttle:f,brake:g}},{steer:u,throttle:f,brake:g,handbrake:i}}}const Cs=300,Jc=10;class W_{constructor(t,e,n,i={}){this.route=t,this.audio=e,this.stopObjects=n,this._rng=i.rng||Math.random,this.transferInterval=i.transferInterval??.6,this.nextStopIdx=1,this.announcedIdx=-1,this.stopRequestActive=!1,this.boardingState="origin_ready",this.boardingTimer=0,this.alightingTimer=0,this.passengersOnBoard=0,this.totalPassengersCarried=0,this.boardingPlanned=this._randInt(4,12),this.boardingToSpawn=this.boardingPlanned,this.boardingInFlight=0,this.boardingRemaining=this.boardingPlanned,this.alightingPlanned=0,this.alightingToSpawn=0,this.alightingInFlight=0,this.alightingRemaining=0,this.doorWarning=null,this._demandStopIdx=0,this._evaluatedStopIdx=-1,this.totalScore=0,this.safeDrivingScore=1e3,this.redLightViolations=0,this.yellowLightCautions=0,this.missedStops=0,this.violationPenaltyTotal=0,this.stopRecords=[],this.hadHardBrakeInSegment=!1,this.usedLeftWinkerBeforeStop=!1,this.lastEvaluation=null,this.nonServiceMode=!1,this.onStateChange=null,this.onEvaluation=null,this.onStopPassed=null,this.onRouteComplete=null}setNonServiceMode(t){const e=!!t;this.nonServiceMode!==e&&(this.nonServiceMode=e,e&&(this.stopRequestActive=!1,this.doorWarning=null,this.boardingPlanned=0,this.boardingToSpawn=0,(this.boardingState==="origin_ready"||this.boardingState==="origin_completed")&&(this.boardingState="driving")),this.onStateChange?.())}_randInt(t,e){return e<=t?t:t+Math.floor(this._rng()*(e-t+1))}recordRedLightViolation(t=500){this.redLightViolations+=1,this.violationPenaltyTotal+=t,this.safeDrivingScore-=t,this.totalScore-=t}recordYellowLightCaution(){this.yellowLightCautions+=1}getCurrentTargetStop(){return this.route.stops[this.nextStopIdx]||null}_syncRemaining(){this.boardingRemaining=this.boardingToSpawn+this.boardingInFlight,this.alightingRemaining=this.alightingToSpawn+this.alightingInFlight}_triggerBoardingOne(t,e,n){if(this.boardingToSpawn<=0)return;this.boardingToSpawn-=1,this.boardingInFlight+=1,this._syncRemaining();const i=()=>{this.boardingInFlight=Math.max(0,this.boardingInFlight-1),this._syncRemaining(),this.passengersOnBoard+=1,this.totalPassengersCarried+=1,this.audio?.playFareBoxChime?.(),this.onStateChange?.()};typeof this.stopObjects?.spawnBoardingPassenger=="function"?this.stopObjects.spawnBoardingPassenger(t,e,n,i):i()}_triggerAlightingOne(t,e,n){if(this.alightingToSpawn<=0)return;this.alightingToSpawn-=1,this.alightingInFlight+=1,this._syncRemaining();const i=()=>{this.alightingInFlight=Math.max(0,this.alightingInFlight-1),this._syncRemaining(),this.passengersOnBoard=Math.max(0,this.passengersOnBoard-1),this.audio?.playAlightChime?.(),this.alightingRemaining===0&&this.stopRequestActive&&(this.stopRequestActive=!1),this.onStateChange?.()};typeof this.stopObjects?.spawnAlightingPassenger=="function"?this.stopObjects.spawnAlightingPassenger(t,e,n,i):i()}_buildSummary(){return{totalScore:this.totalScore,safeDrivingScore:this.safeDrivingScore,redLightViolations:this.redLightViolations,yellowLightCautions:this.yellowLightCautions,missedStops:this.missedStops,violationPenaltyTotal:this.violationPenaltyTotal,totalPassengersCarried:this.totalPassengersCarried,records:this.stopRecords}}_buildStatus(t,e,n,i=0){const s=this.route.stops||[],o=t?t.index:Math.max(0,s.length-1),a=o>0?s[o-1]:s[0]||null,l=o+1<s.length?s[o+1]:null,c=this.boardingState==="origin_ready"||this.boardingState==="origin_boarding"||this.boardingState==="origin_completed";return{targetStop:t,prevStop:a,nextAfterTarget:l,distToNextAfterTarget:i,originStop:s[0]||null,atOrigin:c,distToStop:e,alongError:n,stopRequestActive:this.stopRequestActive,boardingState:this.boardingState,passengersOnBoard:this.passengersOnBoard,totalPassengersCarried:this.totalPassengersCarried,alightingPlanned:this.alightingPlanned,alightingRemaining:this.alightingRemaining,boardingPlanned:this.boardingPlanned,boardingRemaining:this.boardingRemaining,doorWarning:this.doorWarning,safeDrivingScore:this.safeDrivingScore,redLightViolations:this.redLightViolations,yellowLightCautions:this.yellowLightCautions,missedStops:this.missedStops,nonServiceMode:this.nonServiceMode}}update(t,e,n){if(this.boardingState==="route_finished")return this._buildStatus(this.getCurrentTargetStop(),0,0);const i=this.getCurrentTargetStop();if(!i)return this.boardingState="route_finished",this.onRouteComplete?.(this._buildSummary()),this._buildStatus(null,0,0);e.hardBraking&&(this.hadHardBrakeInSegment=!0);const s=e.getBodyGeometryPoints(),o=i.x-s.centerMidWorld.x,a=i.z-s.centerMidWorld.z,l=Math.hypot(o,a),c=o*i.tx+a*i.tz;if(this.boardingState==="origin_ready"||this.boardingState==="origin_boarding"||this.boardingState==="origin_completed"){const M=this.route.stops[0];if((M?Math.hypot(M.x-s.centerMidWorld.x,M.z-s.centerMidWorld.z):1/0)>8)this.boardingState="driving",this.doorWarning=null,this.boardingPlanned=0,this.boardingToSpawn=0,this.boardingInFlight=0,this.alightingPlanned=0,this.alightingToSpawn=0,this.alightingInFlight=0,this._syncRemaining();else{const x=!!e.midDoorTarget||e.midDoorOpen>.15;if(this.doorWarning=x?"始発バス停です。前扉を開けて乗車させてください":null,this.boardingState==="origin_ready"&&e.frontDoorOpen>.7&&(this.boardingState="origin_boarding",this.boardingTimer=this.transferInterval,this.onStateChange?.()),this.boardingState==="origin_boarding"){if(e.frontDoorOpen>.7&&this.boardingToSpawn>0)for(this.boardingTimer+=t;this.boardingTimer>=this.transferInterval&&this.boardingToSpawn>0;)this.boardingTimer-=this.transferInterval,this._triggerBoardingOne(0,s,e);this._syncRemaining(),this.boardingToSpawn===0&&this.boardingInFlight===0&&(this.boardingState="origin_completed",this.onStateChange?.())}else this.boardingState==="origin_completed"&&(e.isDoorInterlocked()||(this.boardingState="driving",this.doorWarning=null,this.boardingPlanned=0,this.boardingToSpawn=0,this.boardingInFlight=0,this.alightingPlanned=0,this.alightingToSpawn=0,this.alightingInFlight=0,this._syncRemaining(),this.onStateChange?.()));return this._buildStatus(i,l,c)}}if(l<130&&this.announcedIdx!==this.nextStopIdx){if(this.announcedIdx=this.nextStopIdx,this.nonServiceMode)this.stopRequestActive=!1;else{this.audio?.playAnnouncementChime?.();const M=this.passengersOnBoard>0&&(i.isTerminal||this._rng()<.78);this.stopRequestActive=M,M&&typeof this.audio?.playStopRequestBell=="function"&&setTimeout(()=>this.audio?.playStopRequestBell?.(),780)}this.onStateChange?.()}l<65&&(n.left||n.hazard)&&(this.usedLeftWinkerBeforeStop=!0);const d=Math.abs(e.speedKmh)<.55,u=Math.abs(c)<=5.2&&l<=7,g=(e.roadSample?.s??0)-i.s,_=g>Jc||-c>Jc&&l<55&&g>-30;if((this.boardingState==="driving"||this.boardingState==="stopped_ready")&&this._evaluatedStopIdx!==i.index&&_){if(this.nonServiceMode){if(this.stopRequestActive=!1,this.hadHardBrakeInSegment=!1,this.usedLeftWinkerBeforeStop=!1,this.doorWarning=null,this.nextStopIdx<this.route.stops.length-1){this.nextStopIdx+=1,this.boardingState="driving",this.onStateChange?.();const S=this.getCurrentTargetStop(),y=S.x-s.centerMidWorld.x,C=S.z-s.centerMidWorld.z,D=Math.hypot(y,C),I=y*S.tx+C*S.tz,F=this.route.stops[S.index+1],G=F?Math.hypot(F.x-s.centerMidWorld.x,F.z-s.centerMidWorld.z):0;return this._buildStatus(S,D,I,G)}return this._buildStatus(i,l,c,0)}if(this.missedStops+=1,this.violationPenaltyTotal+=Cs,this.safeDrivingScore-=Cs,this.totalScore-=Cs,this.stopRecords.push({stopName:i.name,curbGapCm:0,longitudinalErrCm:0,kneelBonus:0,winkerBonus:0,brakePenalty:0,score:-Cs,rank:"MISS",missed:!0}),this.audio?.playRedLightViolationBuzzer?.(),this.onStopPassed?.({stop:i,penalty:Cs,missedStops:this.missedStops,safeDrivingScore:this.safeDrivingScore}),this.stopRequestActive=!1,this.hadHardBrakeInSegment=!1,this.usedLeftWinkerBeforeStop=!1,this.doorWarning=null,this.nextStopIdx>=this.route.stops.length-1)return this.boardingState="route_finished",this.onRouteComplete?.(this._buildSummary()),this.onStateChange?.(),this._buildStatus(i,l,c,0);this.nextStopIdx+=1,this.boardingState="driving",this.onStateChange?.();const M=this.getCurrentTargetStop(),v=M.x-s.centerMidWorld.x,x=M.z-s.centerMidWorld.z,T=Math.hypot(v,x),R=v*M.tx+x*M.tz,b=this.route.stops[M.index+1],w=b?Math.hypot(b.x-s.centerMidWorld.x,b.z-s.centerMidWorld.z):0;return this._buildStatus(M,T,R,w)}if(this.boardingState==="driving")this.doorWarning=null,d&&u&&(this.boardingState="stopped_ready",this._demandStopIdx!==i.index&&(this._demandStopIdx=i.index,this.boardingTimer=this.transferInterval,this.alightingTimer=this.transferInterval,this.nonServiceMode?(this.alightingPlanned=0,this.boardingPlanned=0):i.isTerminal?(this.alightingPlanned=this.passengersOnBoard,this.boardingPlanned=0):(this.alightingPlanned=this.passengersOnBoard>0&&this.stopRequestActive?this._randInt(1,this.passengersOnBoard):0,this.boardingPlanned=this._randInt(0,6)),this.alightingToSpawn=this.alightingPlanned,this.alightingInFlight=0,this.boardingToSpawn=this.boardingPlanned,this.boardingInFlight=0,this._syncRemaining()),this.onStateChange?.());else if(this.boardingState==="stopped_ready")if(!d||!u)this.boardingState="driving",this.doorWarning=null,this.onStateChange?.();else{const M=!!e.frontDoorTarget||e.frontDoorOpen>.15,v=!!e.midDoorTarget||e.midDoorOpen>.15;i.isTerminal&&this.alightingRemaining>0&&M&&!v?this.doorWarning="終点です。中扉[2]を開けて全員降車させてください":this.doorWarning=null,(i.isTerminal&&this.alightingRemaining>0?e.midDoorOpen>.7:e.frontDoorOpen>.7||e.midDoorOpen>.7)&&(this.boardingState="boarding",this._evaluatedStopIdx!==i.index&&(this._evaluatedStopIdx=i.index,this._evaluatePrecision(i,s,c,e)),this.onStateChange?.())}if(this.boardingState==="boarding"){const M=!!e.frontDoorTarget||e.frontDoorOpen>.15,v=!!e.midDoorTarget||e.midDoorOpen>.15;if(i.isTerminal&&this.alightingRemaining>0&&M&&!v?this.doorWarning="終点です。中扉[2]を開けて全員降車させてください":this.doorWarning=null,e.midDoorOpen>.7&&this.alightingToSpawn>0)for(this.alightingTimer+=t;this.alightingTimer>=this.transferInterval&&this.alightingToSpawn>0;)this.alightingTimer-=this.transferInterval,this._triggerAlightingOne(i.index,s,e);if(e.frontDoorOpen>.7&&this.boardingToSpawn>0)for(this.boardingTimer+=t;this.boardingTimer>=this.transferInterval&&this.boardingToSpawn>0;)this.boardingTimer-=this.transferInterval,this._triggerBoardingOne(i.index,s,e);this._syncRemaining(),this.alightingToSpawn===0&&this.alightingInFlight===0&&this.boardingToSpawn===0&&this.boardingInFlight===0&&(this.stopRequestActive&&(this.stopRequestActive=!1),this.boardingState="completed_stop",this.doorWarning=null,this.onStateChange?.())}else this.boardingState==="completed_stop"&&(e.isDoorInterlocked()||(this.stopRequestActive=!1,this.hadHardBrakeInSegment=!1,this.usedLeftWinkerBeforeStop=!1,this.doorWarning=null,this.nextStopIdx>=this.route.stops.length-1?(this.boardingState="route_finished",this.onRouteComplete?.(this._buildSummary())):(this.nextStopIdx++,this.boardingState="driving"),this.onStateChange?.()));const m=this.route.stops[i.index+1]||null,p=m?Math.hypot(m.x-s.centerMidWorld.x,m.z-s.centerMidWorld.z):0;return this._buildStatus(i,l,c,p)}_evaluatePrecision(t,e,n,i){const s=(e.frontDoorWorld.x+e.midDoorWorld.x)*.5,o=(e.frontDoorWorld.z+e.midDoorWorld.z)*.5,l=this.route.sampleRoad(s,o,t.waypointIndex,t.heading).curbDistanceLeft,c=Math.round(l*100),h=Math.round(n*100),d=c<0?Math.abs(c)*2.5:Math.max(0,Math.abs(c-18)-8),u=Math.max(0,(Math.abs(h)-35)*.14),f=d*.45,g=this.hadHardBrakeInSegment?12:0;let _=100-f-u-g;const m=i.kneelingTarget||i.kneelingAmount>.5?10:0,p=this.usedLeftWinkerBeforeStop?5:0;_=Math.max(10,Math.min(115,Math.round(_+m+p)));let M="C";_>=98?M="S":_>=82?M="A":_>=65&&(M="B");const v={stopName:t.name,curbGapCm:c,longitudinalErrCm:h,kneelBonus:m,winkerBonus:p,brakePenalty:g,score:_,rank:M};this.totalScore+=_,this.stopRecords.push(v),this.lastEvaluation=v,this.onEvaluation?.(v)}}const Zo=500;class X_{constructor(t=[],e=null){this.trafficLights=t,this.audio=e,this.redLightViolations=0,this.yellowLightCautions=0,this.violationPenaltyTotal=0,this.violationLog=[],this._prevAlongBySignal=new Map,this._prevBumper=null,this.onRedViolation=null,this.onYellowCaution=null,this.onGreenPass=null}resetTracking(){this._prevAlongBySignal.clear(),this._prevBumper=null}update(t,e=0){const n=t.getBodyGeometryPoints().frontBumperCenter,i=Math.sin(t.heading),s=Math.cos(t.heading);if(!this._prevBumper||Math.hypot(n.x-this._prevBumper.x,n.z-this._prevBumper.z)>10){for(const a of this.trafficLights){const l=n.x-a.stopLinePos.x,c=n.z-a.stopLinePos.z,h=l*a.tx+c*a.tz;this._prevAlongBySignal.set(a.id,h)}return this._prevBumper={x:n.x,z:n.z},{redLightViolations:this.redLightViolations,yellowLightCautions:this.yellowLightCautions,violationPenaltyTotal:this.violationPenaltyTotal}}for(const a of this.trafficLights){const l=n.x-a.stopLinePos.x,c=n.z-a.stopLinePos.z,h=l*a.tx+c*a.tz,d=l*a.lx+c*a.lz,u=this._prevAlongBySignal.get(a.id);this._prevAlongBySignal.set(a.id,h);const f=i*a.tx+s*a.tz;u!==void 0&&u<0&&h>=0&&u>-15&&h<15&&Math.abs(d)<=a.roadHalfWidth+2.5&&f>.3&&a.triggeredCycleIndex!==a.cycleIndex&&(a.triggeredCycleIndex=a.cycleIndex,a.state==="red"?(this.redLightViolations+=1,this.violationPenaltyTotal+=Zo,this.violationLog.push({signalId:a.id,crossRoadName:a.crossRoadName,state:"red",penalty:Zo,elapsedSec:e}),this.audio?.playRedLightViolationBuzzer(),this.onRedViolation?.({signal:a,penalty:Zo,totalViolations:this.redLightViolations,violationPenaltyTotal:this.violationPenaltyTotal})):a.state==="yellow"?(this.yellowLightCautions+=1,this.violationLog.push({signalId:a.id,crossRoadName:a.crossRoadName,state:"yellow",penalty:0,elapsedSec:e}),this.onYellowCaution?.({signal:a,totalCautions:this.yellowLightCautions})):this.onGreenPass?.({signal:a}))}return this._prevBumper={x:n.x,z:n.z},{redLightViolations:this.redLightViolations,yellowLightCautions:this.yellowLightCautions,violationPenaltyTotal:this.violationPenaltyTotal}}}function q_(r,t){if(!r?.targetStop)return{text:"",distLabel:""};const e=r.targetStop,n=Math.max(0,Math.round(r.distToStop||0));if(e.isTerminal&&r.boardingState!=="driving")return{text:`${t}/${t} ${e.name}`,distLabel:"到着"};if(r.atOrigin){const o=r.originStop?.name||"横浜駅西口";return{text:`1/${t} ${o} ▶ ${e.index+1}/${t} ${e.name} (${n}m)`,distLabel:"始発"}}if(!e.isTerminal&&r.boardingState!=="driving"){const o=r.nextAfterTarget;if(!o)return{text:`${e.index+1}/${t} ${e.name}`,distLabel:"停車中"};const a=Math.max(0,Math.round(r.distToNextAfterTarget||0));return{text:`${e.index+1}/${t} ${e.name} ▶ ${o.index+1}/${t} ${o.name} (${a}m)`,distLabel:"停車中"}}const i=r.prevStop;return{text:`${i?`${i.index+1}/${t} ${i.name}`:`1/${t}`} ▶ ${e.index+1}/${t} ${e.name} (${n}m)`,distLabel:""}}class Y_{constructor(){this.elRouteBadge=document.getElementById("hud-route-badge"),this.elNextStop=document.getElementById("hud-next-stop"),this.elStopDist=document.getElementById("hud-stop-dist"),this.elPassengers=document.getElementById("hud-passengers"),this.elBoardingInfo=document.getElementById("hud-boarding-info"),this.elStopReq=document.getElementById("hud-stop-request"),this.elProgressFill=document.getElementById("hud-progress-fill"),this.elSpeed=document.getElementById("hud-speed"),this.elGear=document.getElementById("hud-gear"),this.elAir=document.getElementById("hud-air"),this.elGrade=document.getElementById("hud-grade"),this.elRoadName=document.getElementById("hud-road-name"),this.elGuidance=document.getElementById("hud-guidance"),this.elSignalBanner=document.getElementById("hud-signal-banner"),this.elSafeScore=document.getElementById("hud-safe-score"),this.elSpeedWarn=document.getElementById("hud-speed-warn"),this.elEvalPopup=document.getElementById("hud-eval-popup"),this.elMinimap=document.getElementById("hud-minimap"),this.minimapCtx=this.elMinimap?.getContext("2d")||null,this._evalHideTimer=null,this._signalBannerTimer=null}showSignalBanner(t,e,n=3e3){this.elSignalBanner&&(this.elSignalBanner.textContent=e,this.elSignalBanner.className=`hud-signal-banner ${t}`,clearTimeout(this._signalBannerTimer),this._signalBannerTimer=setTimeout(()=>{this.elSignalBanner?.classList.add("hidden")},n))}hideSignalBanner(){clearTimeout(this._signalBannerTimer),this.elSignalBanner?.classList.add("hidden")}bindSwitchHandlers(t){if(this._handlers=t,this._switchesBound)return;this._switchesBound=!0;const e={"btn-sw-winker-l":"winkerLeft","btn-sw-hazard":"hazard","btn-sw-winker-r":"winkerRight","btn-sw-front-door":"frontDoor","btn-sw-mid-door":"midDoor","btn-sw-kneeling":"kneeling","btn-sw-dest":"destination","btn-sw-camera":"camera","btn-sw-parking":"parkingBrake","btn-sw-reverse":"reverseGear","btn-hud-mute":"mute","btn-hud-reset":"resetRoad","btn-sw-reset-road":"resetRoad","btn-hud-menu":"backToMenu","btn-hud-cal":"openCalibration"};for(const[n,i]of Object.entries(e))document.getElementById(n)?.addEventListener("click",()=>this._handlers?.[i]?.())}update(t,e,n,i,s,o){if(this.elSpeed&&(this.elSpeed.textContent=String(Math.round(Math.abs(t.speedKmh)))),this.elGear&&(this.elGear.textContent=t.reverseMode?"R":`D${t.gear}`),this.elAir&&(this.elAir.textContent=`${Math.round(t.airPressureKpa)} kPa`),this.elGrade){const l=(t.roadGrade*100).toFixed(1);this.elGrade.textContent=`勾配 ${Number(l)>0?"+":""}${l}%`}if(this.elRouteBadge&&s?.routeNo&&(this.elRouteBadge.textContent=s.routeNo),this.elRoadName&&(this.elRoadName.textContent=`${t.roadSample?.roadName||"相鉄バス"} | ${o} | 幕:${_x(s)}`),this.elSpeedWarn){const l=Math.abs(t.speedKmh||0);l>=59.5?(this.elSpeedWarn.textContent="速度注意 (60km/h制限)",this.elSpeedWarn.classList.remove("hidden"),this.elSpeedWarn.classList.add("at-limit")):l>50?(this.elSpeedWarn.textContent="速度注意",this.elSpeedWarn.classList.remove("hidden","at-limit")):(this.elSpeedWarn.classList.add("hidden"),this.elSpeedWarn.classList.remove("at-limit"))}if(this.elSafeScore&&e?.safeDrivingScore!==void 0&&(this.elSafeScore.textContent=`安全 ${e.safeDrivingScore}pt`,this.elSafeScore.classList.toggle("danger",(e.redLightViolations||0)>0)),e?.targetStop){const l=e.targetStop,c=i.stops.length,h=q_(e,c);if(this.elNextStop&&(this.elNextStop.textContent=h.text),this.elStopDist&&(this.elStopDist.textContent=h.distLabel,this.elStopDist.style.display=h.distLabel?"":"none"),this.elPassengers&&(this.elPassengers.textContent=`乗客: ${e.passengersOnBoard??0}名`),this.elBoardingInfo){const u=e.boardingState;e.nonServiceMode?this.elBoardingInfo.classList.add("hidden"):u==="origin_ready"||u==="origin_boarding"?(this.elBoardingInfo.textContent=`始発乗車待ち: ${e.boardingRemaining??0}名（前扉[1]で乗車）`,this.elBoardingInfo.classList.remove("hidden")):u==="origin_completed"?(this.elBoardingInfo.textContent="始発乗車完了（扉を閉めて発進してください）",this.elBoardingInfo.classList.remove("hidden")):u==="stopped_ready"||u==="boarding"?(l.isTerminal?this.elBoardingInfo.textContent=`終点降車予定: ${e.alightingRemaining??0}名（中扉[2]で全員降車）`:this.elBoardingInfo.textContent=`降車予定: ${e.alightingRemaining??0}名 / 乗車待ち: ${e.boardingRemaining??0}名`,this.elBoardingInfo.classList.remove("hidden")):u==="completed_stop"?(this.elBoardingInfo.textContent=l.isTerminal?"全員降車完了（扉を閉めて運行終了）":"乗降完了（扉を閉めて発進）",this.elBoardingInfo.classList.remove("hidden")):this.elBoardingInfo.classList.add("hidden")}this.elStopReq&&this.elStopReq.classList.toggle("active",!!e.stopRequestActive);const d=i.totalLength>0?Math.max(0,Math.min(1,(t.roadSample?.s||0)/i.totalLength)):0;if(this.elProgressFill&&(this.elProgressFill.style.width=`${(d*100).toFixed(1)}%`),this.elGuidance){const u=e.boardingState,f=e.alightingRemaining??0,g=e.boardingRemaining??0;if(t.curbScraping)this.elGuidance.textContent="⚠ 左縁石接触注意！",this.elGuidance.className="hud-guidance warn";else if(e.doorWarning)this.elGuidance.textContent=`⚠ ${e.doorWarning}`,this.elGuidance.className="hud-guidance warn";else if(u==="origin_ready")this.elGuidance.textContent=`始発バス停：前扉[1]を開けて乗客（${g}名）を乗車させてください`,this.elGuidance.className="hud-guidance ready";else if(u==="origin_boarding")this.elGuidance.textContent=`始発乗車中...（残り ${g}名 / 前扉乗車中）`,this.elGuidance.className="hud-guidance boarding";else if(u==="origin_completed")this.elGuidance.textContent="始発乗車完了！ 前扉[1]を閉めて発進してください",this.elGuidance.className="hud-guidance ready";else if(u==="stopped_ready"||u==="boarding")if(l.isTerminal)this.elGuidance.textContent=`終点到着！ 中扉[2]を開けて全員（残り ${f}名）を降車させてください`,this.elGuidance.className=u==="boarding"?"hud-guidance boarding":"hud-guidance ready";else{const _=f>0&&!t.midDoorTarget,m=g>0&&!t.frontDoorTarget;_&&m?(this.elGuidance.textContent="停車枠OK！ 前扉[1]（乗車）と中扉[2]（降車）を開けてください",this.elGuidance.className="hud-guidance ready"):_?(this.elGuidance.textContent=`降車予定 ${f}名：中扉[2]を開けて降車させてください`,this.elGuidance.className="hud-guidance info"):m?(this.elGuidance.textContent=`乗車待ち ${g}名：前扉[1]を開けて乗車させてください`,this.elGuidance.className="hud-guidance info"):(this.elGuidance.textContent=`乗降中...（残 降車:${f}名 / 乗車:${g}名）`,this.elGuidance.className="hud-guidance boarding")}else u==="completed_stop"?(this.elGuidance.textContent=l.isTerminal?"全員降車完了！ 扉を閉めて運行を終了してください":"乗降完了！ 扉を閉めて右ウィンカーで発進してください",this.elGuidance.className="hud-guidance ready"):t.isDoorInterlocked()?(this.elGuidance.textContent="扉開インターロック中（発進不可）",this.elGuidance.className="hud-guidance warn"):e.nonServiceMode?(this.elGuidance.textContent="非営業運行中（回送・通過アラート無効）",this.elGuidance.className="hud-guidance"):e.distToStop<70?(this.elGuidance.textContent=`まもなく ${l.name}：左ウィンカーを出して白線枠へ正着してください`,this.elGuidance.className="hud-guidance info"):(this.elGuidance.textContent="安全運転で走行中",this.elGuidance.className="hud-guidance")}}const a=(l,c)=>document.getElementById(l)?.classList.toggle("active",!!c);a("btn-sw-winker-l",n.left),a("btn-sw-winker-r",n.right),a("btn-sw-hazard",n.hazard),a("btn-sw-front-door",t.frontDoorTarget),a("btn-sw-mid-door",t.midDoorTarget),a("btn-sw-kneeling",t.kneelingTarget),a("btn-sw-parking",t.parkingBrake),a("btn-sw-reverse",t.reverseMode),this._drawMinimap(i,t,e?.targetStop)}_drawMinimap(t,e,n){const i=this.minimapCtx;if(!i||!this.elMinimap)return;const s=this.elMinimap.width,o=this.elMinimap.height;i.clearRect(0,0,s,o),i.fillStyle="rgba(10, 20, 18, 0.82)",i.fillRect(0,0,s,o);const a=t.waypoints;if(a.length<2)return;let l=1/0,c=-1/0,h=1/0,d=-1/0;for(let v=0;v<a.length;v+=4)l=Math.min(l,a[v].x),c=Math.max(c,a[v].x),h=Math.min(h,a[v].z),d=Math.max(d,a[v].z);const u=Math.max(200,c-l,d-h),g=(Math.min(s,o)-14*2)/u,_=(s-(c-l)*g)*.5-l*g,m=(o-(d-h)*g)*.5-h*g;i.strokeStyle="#64748b",i.lineWidth=3,i.beginPath();for(let v=0;v<a.length;v+=3){const x=a[v].x*g+_,T=a[v].z*g+m;v===0?i.moveTo(x,T):i.lineTo(x,T)}i.stroke();for(const v of t.stops){const x=v.x*g+_,T=v.z*g+m;i.beginPath(),i.arc(x,T,n&&v.index===n.index?4.5:2.5,0,Math.PI*2),i.fillStyle=n&&v.index===n.index?"#fbbf24":"#34d399",i.fill()}const p=e.x*g+_,M=e.z*g+m;i.save(),i.translate(p,M),i.rotate(-e.heading),i.fillStyle="#38bdf8",i.beginPath(),i.moveTo(0,6),i.lineTo(-4.5,-5),i.lineTo(4.5,-5),i.closePath(),i.fill(),i.restore()}showEvaluation(t){if(!this.elEvalPopup)return;const e=t.curbGapCm<0?`縁石乗り上げ (${t.curbGapCm}cm)`:`縁石距離 ${t.curbGapCm} cm`;this.elEvalPopup.innerHTML=`
      <div class="eval-rank rank-${t.rank}">正着判定 ${t.rank}</div>
      <div class="eval-title">${t.stopName} 停車評価：<strong>${t.score}点</strong></div>
      <div class="eval-metrics">
        <span>${e}</span>
        <span>停止目標ズレ ${t.longitudinalErrCm>=0?"+":""}${t.longitudinalErrCm} cm</span>
        ${t.kneelBonus?'<span class="eval-bonus">ニーリング +10</span>':""}
        ${t.winkerBonus?'<span class="eval-bonus">合図 +5</span>':""}
      </div>
    `,this.elEvalPopup.classList.remove("hidden"),clearTimeout(this._evalHideTimer),this._evalHideTimer=setTimeout(()=>{this.elEvalPopup.classList.add("hidden")},5200)}showRouteResult(t){const e=document.getElementById("result-modal"),n=document.getElementById("result-body"),i=document.getElementById("result-modal-title");if(!e||!n)return;i&&t.routeTitle&&(i.textContent=`${t.routeTitle} 運行完了リザルト`);const s=t.records.length?Math.round(t.totalScore/t.records.length):0,o=t.redLightViolations||0,a=t.yellowLightCautions||0,l=t.missedStops||0,c=t.safeDrivingScore??1e3,h=t.violationPenaltyTotal||0,d=t.totalPassengersCarried??0;n.innerHTML=`
      <div class="result-summary">
        <div>総合スコア: <strong>${t.totalScore} 点</strong>（平均 ${s} 点） / 総輸送人数: <strong>${d} 名</strong></div>
        <div class="result-violations">
          <span>安全運転スコア: <strong>${c} pt</strong></span>
          <span class="${o>0?"has-violation":""}">信号無視違反: <strong>${o} 回</strong></span>
          <span class="${l>0?"has-violation":""}">バス停通過: <strong>${l} 回</strong>（合計減点 -${h} pt）</span>
          <span>黄色信号進入（注意）: <strong>${a} 回</strong></span>
        </div>
      </div>
      <div class="result-list">
        ${t.records.map(u=>`
          <div class="result-row">
            <span>${u.stopName}</span>
            <span>${u.missed?"停車せず通過 (-300pt)":`縁石 ${u.curbGapCm}cm / ズレ ${u.longitudinalErrCm}cm`}</span>
            <strong class="rank-${u.rank}">${u.rank} (${u.score}点)</strong>
          </div>
        `).join("")}
      </div>
    `,e.classList.remove("hidden")}}class K_{constructor(t){this.input=t,this.modalEl=document.getElementById("calibration-modal"),this.isOpen=!1,this._rafId=null,this._bindUI(),this.input.onButtonLearned=(e,n)=>{this._renderButtonBindings();const i=document.getElementById("cal-learn-status");i&&(i.textContent=`「${Zc[e]}」を Button ${n} に割り当てました`)}}_bindUI(){document.getElementById("btn-cal-close")?.addEventListener("click",()=>this.close()),document.getElementById("cal-preset")?.addEventListener("change",e=>{this.input.applyPreset(e.target.value),this._syncControlsFromConfig(),this._renderButtonBindings()}),document.getElementById("cal-device")?.addEventListener("change",e=>{const n=e.target.value==="auto"?null:Number(e.target.value);this.input.updateConfig(i=>{i.deviceIndex=n})});const t=(e,n,i,s=Number)=>{const o=document.getElementById(`cal-${e}-${n}`);if(!o)return;const a=e==="steer"?"steering":e,l=()=>{const c=o.type==="checkbox"?o.checked:s(o.value);this.input.updateConfig(d=>{d[a][i]=c});const h=document.getElementById(`cal-${e}-${n}-val`);h&&(h.textContent=String(c))};o.addEventListener("input",l),(o.tagName==="SELECT"||o.type==="checkbox")&&o.addEventListener("change",l)};t("steer","axis","axis"),t("steer","invert","invert",Boolean),t("steer","mode","mode",String),t("steer","deadzone","deadzone"),t("steer","gamma","gamma"),t("steer","sensitivity","sensitivity"),t("throttle","inputType","inputType",String),t("throttle","axis","axis"),t("throttle","button","button"),t("throttle","invert","invert",Boolean),t("throttle","mode","mode",String),t("throttle","deadzone","deadzone"),t("throttle","sensitivity","sensitivity"),t("brake","inputType","inputType",String),t("brake","axis","axis"),t("brake","button","button"),t("brake","invert","invert",Boolean),t("brake","mode","mode",String),t("brake","deadzone","deadzone"),t("brake","sensitivity","sensitivity")}_syncControlsFromConfig(){const t=this.input.config,e=document.getElementById("cal-preset");e&&(e.value=t.preset);const n=(i,s)=>{const o=document.getElementById(i);if(!o)return;o.type==="checkbox"?o.checked=!!s:o.value=String(s);const a=document.getElementById(`${i}-val`);a&&(a.textContent=String(s))};n("cal-steer-axis",t.steering.axis),n("cal-steer-invert",t.steering.invert),n("cal-steer-mode",t.steering.mode),n("cal-steer-deadzone",t.steering.deadzone),n("cal-steer-gamma",t.steering.gamma),n("cal-steer-sensitivity",t.steering.sensitivity),n("cal-throttle-inputType",t.throttle.inputType),n("cal-throttle-axis",t.throttle.axis),n("cal-throttle-button",t.throttle.button),n("cal-throttle-invert",t.throttle.invert),n("cal-throttle-mode",t.throttle.mode),n("cal-throttle-deadzone",t.throttle.deadzone),n("cal-throttle-sensitivity",t.throttle.sensitivity),n("cal-brake-inputType",t.brake.inputType),n("cal-brake-axis",t.brake.axis),n("cal-brake-button",t.brake.button),n("cal-brake-invert",t.brake.invert),n("cal-brake-mode",t.brake.mode),n("cal-brake-deadzone",t.brake.deadzone),n("cal-brake-sensitivity",t.brake.sensitivity)}_renderButtonBindings(){const t=document.getElementById("cal-button-grid");if(t){t.innerHTML="";for(const[e,n]of Object.entries(Zc)){const i=this.input.config.buttons[e]??"-",s=document.createElement("div");s.className="cal-bind-item",s.innerHTML=`
        <span class="cal-bind-label">${n}</span>
        <button type="button" class="cal-learn-btn" data-action="${e}">
          Btn ${i}（変更）
        </button>
      `,s.querySelector("button").addEventListener("click",()=>{this.input.learningAction=e;const o=document.getElementById("cal-learn-status");o&&(o.textContent=`「${n}」に割り当てるゲームパッドボタンを押してください...`)}),t.appendChild(s)}}}open(){this.modalEl&&(this.isOpen=!0,this.input.isModalOpen=!0,this.input.learningAction=null,this._syncControlsFromConfig(),this._renderButtonBindings(),this.modalEl.classList.remove("hidden"),this._startMonitorLoop())}close(){this.modalEl&&(this.isOpen=!1,this.input.isModalOpen=!1,this.input.learningAction=null,this.modalEl.classList.add("hidden"),this._rafId&&cancelAnimationFrame(this._rafId))}_startMonitorLoop(){const t=()=>{if(!this.isOpen)return;this.input.poll();const e=this.input.lastSnapshot,n=document.getElementById("cal-device");if(n){const l=Array.from(n.options).map(h=>h.value).join(","),c=["auto",...e.devices.map(h=>String(h.index))].join(",");l!==c&&(n.innerHTML='<option value="auto">自動選択</option>'+e.devices.map(h=>`<option value="${h.index}">[${h.index}] ${h.id.slice(0,32)}</option>`).join(""),n.value=this.input.config.deviceIndex===null?"auto":String(this.input.config.deviceIndex))}const i=document.getElementById("cal-bar-steer"),s=document.getElementById("cal-bar-throttle"),o=document.getElementById("cal-bar-brake");i&&(i.style.left=`${(e.output.steer*.5+.5)*100}%`),s&&(s.style.width=`${e.output.throttle*100}%`),o&&(o.style.width=`${e.output.brake*100}%`);const a=document.getElementById("cal-raw-debug");a&&(a.textContent=e.id?`接続中: ${e.id.slice(0,42)} | Axes: [${e.axes.join(", ")}] | Btn: [${e.pressedButtons.join(", ")}]`:"コントローラー未接続（PCキーボード操作は常に有効）"),this._rafId=requestAnimationFrame(t)};this._rafId=requestAnimationFrame(t)}}async function $_(r){if(!("serviceWorker"in navigator))return r?.({supported:!1,state:"unsupported",text:"SW非対応ブラウザ"}),null;try{const t=await navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"});t.waiting&&t.waiting.postMessage({type:"SKIP_WAITING"}),t.update().catch(()=>{});const e=i=>{if(!i||typeof MessageChannel>"u")return;const s=new MessageChannel;s.port1.onmessage=o=>{const a=o.data;a?.cachedCount&&r?.({supported:!0,state:"ready",text:`オフライン動作OK（${a.cachedCount}ファイル）`})},i.postMessage({type:"GET_STATUS"},[s.port2])},n=()=>{t.active?(r?.({supported:!0,state:"ready",text:"オフライン動作OK（キャッシュ済）"}),e(t.active)):t.installing&&r?.({supported:!0,state:"installing",text:"オフラインキャッシュ準備中..."})};return n(),t.addEventListener("updatefound",()=>{t.installing?.addEventListener("statechange",n)}),navigator.serviceWorker.addEventListener("message",i=>{i.data?.type==="SW_ACTIVATED"&&r?.({supported:!0,state:"ready",text:`オフライン動作OK（${i.data.count}ファイル）`})}),t}catch{return r?.({supported:!0,state:"dev",text:"開発モード（ビルド後SW有効）"}),null}}const Yr=6378137,Qi={lat:35.46585,lon:139.621};function Us(r,t){const e=Math.cos(Qi.lat*Math.PI/180),n=(t-Qi.lon)*(Math.PI/180)*Yr*e,i=-(r-Qi.lat)*(Math.PI/180)*Yr;return{x:n,z:i}}function j_(r,t){const e=Math.cos(Qi.lat*Math.PI/180),n=Qi.lat-t/Yr*(180/Math.PI),i=Qi.lon+r/(Yr*e)*(180/Math.PI);return{lat:n,lon:i}}const Z_=[{lat:35.463886,lon:139.560233},{lat:35.463632,lon:139.560171},{lat:35.46348,lon:139.560148},{lat:35.463259,lon:139.560173},{lat:35.463045,lon:139.56028},{lat:35.462865,lon:139.56043},{lat:35.462798,lon:139.560545},{lat:35.462855,lon:139.560665},{lat:35.46293,lon:139.560805},{lat:35.463045,lon:139.56103},{lat:35.463229,lon:139.561327},{lat:35.463349,lon:139.561523},{lat:35.463449,lon:139.561726},{lat:35.463526,lon:139.561936},{lat:35.463573,lon:139.562075},{lat:35.463612,lon:139.562245},{lat:35.463638,lon:139.56242},{lat:35.463647,lon:139.56268},{lat:35.463647,lon:139.562974},{lat:35.46361,lon:139.563268},{lat:35.463577,lon:139.563529},{lat:35.46356,lon:139.563773},{lat:35.463545,lon:139.563953}],J_=[{s:0,carriagewayWidth:6.8,leftSidewalkWidth:1.9,rightSidewalkWidth:1.9,curbHeight:.15,elevation:46.5,roadName:"市沢町線（市沢町バス停付近）",sectionTag:"approach_start"},{s:95,carriagewayWidth:7,leftSidewalkWidth:2,rightSidewalkWidth:2,curbHeight:.15,elevation:45.8,roadName:"市沢町線（市沢小学校入口手前）",sectionTag:"school_approach"},{s:135,carriagewayWidth:7.5,leftSidewalkWidth:2.2,rightSidewalkWidth:2.2,curbHeight:.15,elevation:45.4,roadName:"市沢小学校入口交差点",sectionTag:"school_junction"},{s:175,carriagewayWidth:6.45,leftSidewalkWidth:1.65,rightSidewalkWidth:1.65,curbHeight:.15,elevation:44.9,roadName:"市沢小学校前・狭隘区間入口",sectionTag:"narrow_entry"},{s:225,carriagewayWidth:6.1,leftSidewalkWidth:1.35,rightSidewalkWidth:1.35,curbHeight:.15,elevation:44.1,roadName:"市沢小学校前・最狭部カーブ",sectionTag:"pinch_zone"},{s:315,carriagewayWidth:6.1,leftSidewalkWidth:1.35,rightSidewalkWidth:1.35,curbHeight:.15,elevation:42.2,roadName:"市沢小学校前・最狭部",sectionTag:"pinch_zone"},{s:365,carriagewayWidth:6.85,leftSidewalkWidth:1.75,rightSidewalkWidth:1.75,curbHeight:.15,elevation:41,roadName:"環2市沢下町接近区間",sectionTag:"kan2_approach"},{s:425,carriagewayWidth:7.9,leftSidewalkWidth:2.2,rightSidewalkWidth:2.2,curbHeight:.15,elevation:39.7,roadName:"環2市沢下町交差点",sectionTag:"kan2_junction"},{s:480,carriagewayWidth:8.4,leftSidewalkWidth:2.4,rightSidewalkWidth:2.4,curbHeight:.15,elevation:39.1,roadName:"環2市沢下町交差点",sectionTag:"kan2_junction"}];function Qc(r,t,e,n,i){const s=i*i,o=s*i;return .5*(2*t+(-r+e)*i+(2*r-5*t+4*e-n)*s+(-r+3*t-3*e+n)*o)}function Q_(r,t=2){const e=[];for(let c=0;c<r.length-1;c++){const h=r[Math.max(0,c-1)],d=r[c],u=r[c+1],f=r[Math.min(r.length-1,c+2)];for(let g=0;g<10;g++){const _=g/10;e.push({x:Qc(h.x,d.x,u.x,f.x,_),z:Qc(h.z,d.z,u.z,f.z,_)})}}e.push({...r[r.length-1]});const i=[0];for(let c=1;c<e.length;c++)i.push(i[c-1]+Math.hypot(e[c].x-e[c-1].x,e[c].z-e[c-1].z));const s=i[i.length-1],o=Math.max(8,Math.round(s/t)),a=[];let l=0;for(let c=0;c<=o;c++){const h=c/o*s;for(;l<i.length-2&&i[l+1]<h;)l++;const d=Math.max(1e-6,i[l+1]-i[l]),u=Math.max(0,Math.min(1,(h-i[l])/d)),f=e[l].x+(e[l+1].x-e[l].x)*u,g=e[l].z+(e[l+1].z-e[l].z)*u;a.push({x:f,z:g,s:h})}return a}function tM(r,t){if(!Array.isArray(r)||r.length===0)return{carriagewayWidth:6.5,leftSidewalkWidth:1.6,rightSidewalkWidth:1.6,curbHeight:.15,elevation:44,roadName:"市沢町狭隘区間",sectionTag:""};if(t<=r[0].s)return{...r[0]};const e=r[r.length-1];if(t>=e.s)return{...e};for(let n=0;n<r.length-1;n++){const i=r[n],s=r[n+1];if(t>=i.s&&t<=s.s){const o=Math.max(1e-5,s.s-i.s),a=(t-i.s)/o,l=a*a*(3-2*a),c=(h,d)=>h+(d-h)*l;return{carriagewayWidth:c(i.carriagewayWidth,s.carriagewayWidth),leftSidewalkWidth:c(i.leftSidewalkWidth??1.8,s.leftSidewalkWidth??1.8),rightSidewalkWidth:c(i.rightSidewalkWidth??1.8,s.rightSidewalkWidth??1.8),curbHeight:c(i.curbHeight??.15,s.curbHeight??.15),elevation:c(i.elevation??44,s.elevation??44),roadName:a<.5?i.roadName:s.roadName,sectionTag:a<.5?i.sectionTag||"":s.sectionTag||""}}}return{...e}}function th(r,t,e){let n=1/0,i={x:r,z:t};for(let s=0;s<e.length-1;s++){const o=e[s],a=e[s+1],l=a.x-o.x,c=a.z-o.z,h=l*l+c*c,d=h>1e-8?Math.max(0,Math.min(1,((r-o.x)*l+(t-o.z)*c)/h)):0,u=o.x+l*d,f=o.z+c*d,g=Math.hypot(r-u,t-f);g<n&&(n=g,i={x:u,z:f})}return{dist:n,pt:i}}function eM(r,t){if(!Array.isArray(r)||r.length===0||!t)return r;const e=s=>(s||[]).map(o=>Number.isFinite(o.x)&&Number.isFinite(o.z)?{x:o.x,z:o.z}:Us(o.lat,o.lon)),n=e(t.leftEdge),i=e(t.rightEdge);return n.length<2||i.length<2?r:r.map(s=>{const o=th(s.x,s.z,n),a=th(s.x,s.z,i),l=Math.max(2.2,o.dist),c=Math.max(2.2,a.dist),h=Number(Math.max(4.8,Math.min(16,l+c)).toFixed(3));return{...s,width:h,leftCarriageWidth:Number(l.toFixed(3)),rightCarriageWidth:Number(c.toFixed(3))}})}function eh(r,t){const e=r.length;let n=0;const i=r.map((s,o)=>{o>0&&(n+=Math.hypot(s.x-r[o-1].x,s.z-r[o-1].z));const{lat:a,lon:l}=j_(s.x,s.z),c=Number.isFinite(s.elevation)?s.elevation:t+(s.y||0),h=Number((c-t).toFixed(3));return{x:Number(s.x.toFixed(2)),y:h,z:Number(s.z.toFixed(2)),s:Number(n.toFixed(2)),elevation:Number(c.toFixed(2)),lat:Number(a.toFixed(6)),lon:Number(l.toFixed(6)),width:Number((s.width||6.5).toFixed(3)),leftSidewalkWidth:Number((s.leftSidewalkWidth??1.8).toFixed(2)),rightSidewalkWidth:Number((s.rightSidewalkWidth??1.8).toFixed(2)),curbHeight:Number((s.curbHeight??.15).toFixed(3)),lanes:2,roadName:s.roadName||"市沢町狭隘区間",highway:s.sectionTag==="kan2_junction"?"primary":"tertiary",sectionTag:s.sectionTag||"",grade:0,curvature:0}});for(let s=0;s<e;s++){const o=Math.max(0,s-1),a=Math.min(e-1,s+1),l=Math.max(.5,i[a].s-i[o].s);i[s].grade=Number(((i[a].y-i[o].y)/l).toFixed(4));const c=i[s].x-i[Math.max(0,s-1)].x,h=i[s].z-i[Math.max(0,s-1)].z,d=i[Math.min(e-1,s+1)].x-i[s].x,u=i[Math.min(e-1,s+1)].z-i[s].z;if(s>0&&s<e-1){const f=Math.atan2(c,h);let _=(Math.atan2(d,u)-f+Math.PI)%(Math.PI*2);_<0&&(_+=Math.PI*2),_-=Math.PI;const m=Math.max(.5,(i[s+1].s-i[s-1].s)*.5);i[s].curvature=Number((_/m).toFixed(5))}}return i}function nh(r,t){const e=r.length,n=Us(35.463545,139.563953),i=Us(35.46466,139.56433),o=[{name:"環状2号線",width:14,points:[Us(35.4623,139.56325),n,i].map(c=>({x:Number(c.x.toFixed(2)),y:Number((39.1-t).toFixed(3)),z:Number(c.z.toFixed(2))}))}],a=[],l=[];for(let c=6;c<e-6;c+=11){const h=r[c],d=r[c+1],u=d.x-h.x,f=d.z-h.z,g=Math.max(1e-4,Math.hypot(u,f)),_=u/g,m=f/g,p=-m,M=_,v=Math.atan2(_,m);for(const x of[-1,1]){const T=x<0?h.leftSidewalkWidth:h.rightSidewalkWidth,R=9+(c+(x>0?3:0))%4*1.4,b=10.5+c%3*2.2,w=h.width*.5+T+R*.5+3.4,S=h.x+p*x*w,y=h.z+M*x*w;let C=!1;for(let I=0;I<e;I+=2){const F=r[I];if(Math.hypot(S-F.x,y-F.z)<F.width*.5+T+R*.45){C=!0;break}}if(!C&&Math.hypot(S-n.x,y-n.z)<22&&(C=!0),!C&&l.some(I=>Math.hypot(I.x-S,I.z-y)<13.5)&&(C=!0),C)continue;l.push({x:S,z:y});const D=["#e2e8f0","#cbd5e1","#d6d3d1","#e7e5e4","#dbeafe"];a.push({x:Number(S.toFixed(2)),y:h.y,z:Number(y.toFixed(2)),width:Number(b.toFixed(2)),depth:Number(R.toFixed(2)),height:6.8+(c*7+(x>0?5:2))%9*1.2,rotationY:v,color:D[(c+(x>0?1:0))%D.length],isSchool:h.sectionTag==="pinch_zone"&&x>0})}}return{sideRoads:o,buildings:a}}function ih(r,t){const e=t?[{id:"ichizawa_kan2_in",name:"環2市沢下町",reading:"かんにしざわしもちょう",sRatio:.06},{id:"ichizawa_sho_in",name:"市沢小学校入口",reading:"いちざわしょうがっこういりぐち",sRatio:.7},{id:"ichizawacho_in",name:"市沢町",reading:"いちざわちょう",sRatio:.94}]:[{id:"ichizawacho_out",name:"市沢町",reading:"いちざわちょう",sRatio:.06},{id:"ichizawa_sho_out",name:"市沢小学校入口",reading:"いちざわしょうがっこういりぐち",sRatio:.3},{id:"ichizawa_kan2_out",name:"環2市沢下町",reading:"かんにしざわしもちょう",sRatio:.94}],n=r[r.length-1].s;return e.map(i=>{const s=i.sRatio*n;let o=0,a=1/0;for(let u=0;u<r.length;u++){const f=Math.abs(r[u].s-s);f<a&&(a=f,o=u)}const l=r[o],c=r[Math.min(r.length-1,o+1)],h=r[Math.max(0,o-1)],d=Math.atan2(c.x-h.x,c.z-h.z);return{id:i.id,name:i.name,reading:i.reading,lat:l.lat,lon:l.lon,x:l.x,y:l.y,z:l.z,s:l.s,waypointIndex:o,heading:Number(d.toFixed(4)),roadWidth:l.width,matchedOsm:!0}})}function sh(r){const t=[{name:"市沢小学校入口交差点",tag:"school_junction",sRatio:.31},{name:"環2市沢下町交差点",tag:"kan2_junction",sRatio:.9}],e=r[r.length-1].s;return t.map((n,i)=>{const s=n.sRatio*e;let o=0,a=1/0;for(let c=0;c<r.length;c++){const h=Math.abs(r[c].s-s);h<a&&(a=h,o=c)}const l=r[o];return{name:n.name,s:l.s,x:l.x,y:l.y,z:l.z,waypointIndex:o,hasSignal:!0,phaseGroup:i%2}})}function nM(r={}){const t=r.widthProfile||J_,e=r.gsiEdges||null,n=r.spacingM??2,i=Z_.map(m=>Us(m.lat,m.lon)),s=Q_(i,n),o=s[s.length-1].s,a=t[t.length-1]?.s||o,l=t[t.length-1]?.elevation??39.1;let c=s.map(m=>{const p=m.s/Math.max(1,o)*a,M=tM(t,p);return{x:m.x,z:m.z,width:M.carriagewayWidth,leftSidewalkWidth:M.leftSidewalkWidth,rightSidewalkWidth:M.rightSidewalkWidth,curbHeight:M.curbHeight,elevation:M.elevation,roadName:M.roadName,sectionTag:M.sectionTag}});e&&(c=eM(c,e));const h=eh(c,l),d=[...c].reverse().map(m=>({...m,leftSidewalkWidth:m.rightSidewalkWidth,rightSidewalkWidth:m.leftSidewalkWidth})),u=eh(d,l),f=nh(h,l),g=nh(u,l),_=(m,p,M)=>{let v=1/0,x=0,T=1/0,R=-1/0;for(const b of m)b.width<v&&(v=b.width,x=b.s),b.sectionTag==="pinch_zone"&&(T=Math.min(T,b.s),R=Math.max(R,b.s));return{routeId:"ichizawa_passing_test",routeNo:"検証",direction:p,baseElevation:l,totalLength:m[m.length-1].s,buildingCount:M,minCarriagewayWidth:Number(v.toFixed(2)),minWidthS:Number(x.toFixed(2)),pinchRange:{startS:Number((Number.isFinite(T)?T:x-35).toFixed(2)),endS:Number((Number.isFinite(R)?R:x+35).toFixed(2)),minWidth:Number(v.toFixed(2)),minWidthS:Number(x.toFixed(2))},curbHeight:.15}};return{entry:{id:"ichizawa_passing_test",routeNo:"検証",title:"狭隘区間 離合テスト（市沢町〜環2市沢下町）",outbound:{destText:"環2市沢下町",viaBadge:"離合検証",sub:"市沢小学校入口経由",dirTitle:"下り：市沢町 → 環2市沢下町",dirSub:"市沢町〜市沢小学校入口交差点〜最狭部カーブ(幅員6.1m)〜環2市沢下町"},inbound:{destText:"市沢町",viaBadge:"離合検証",sub:"市沢小学校入口経由",dirTitle:"上り：環2市沢下町 → 市沢町",dirSub:"環2市沢下町〜最狭部カーブ(幅員6.1m)〜市沢小学校入口交差点〜市沢町"}},outbound:{meta:_(h,"outbound",f.buildings.length),waypoints:h,stops:ih(h,!1),intersections:sh(h),sideRoads:f.sideRoads,buildings:f.buildings},inbound:{meta:_(u,"inbound",g.buildings.length),waypoints:u,stops:ih(u,!0),intersections:sh(u),sideRoads:g.sideRoads,buildings:g.buildings}}}function iM(r){const t=r.dimensions,e=t.width*.5,n=t.wheelbase+t.frontOverhang;return{left:{minX:e+.11,maxX:e+.33,minZ:n+.32,maxZ:n+.5,tipX:e+.33,tipZ:n+.42},right:{minX:-(e+.35),maxX:-(e+.13),minZ:n+.04,maxZ:n+.22,tipX:-(e+.35),tipZ:n+.14}}}function En(r,t,e){const n=Math.cos(r.heading),i=Math.sin(r.heading);return{x:r.x+t*n+e*i,z:r.z-t*i+e*n}}function Jo(r,t,e,n,i){return[En(r,t,i),En(r,e,i),En(r,e,n),En(r,t,n)]}function br(r,t,e,n,i,s=0){const o=n*.5,a=Math.max(.24,i*.62),l=Math.cos(-s),c=Math.sin(-s);return[[-o,a],[o,a],[o,-a],[-o,-a]].map(([d,u])=>{const f=d*l+u*c,g=-d*c+u*l;return En(r,t+f,e+g)})}function rh(r,t){const e=t.dimensions,n=e.width*.5,i=-e.rearOverhang,s=e.wheelbase+e.frontOverhang,o=Jo(r,-n,n,i,s),a=iM(t),l=Jo(r,a.left.minX,a.left.maxX,a.left.minZ,a.left.maxZ),c=Jo(r,a.right.minX,a.right.maxX,a.right.minZ,a.right.maxZ),h=En(r,a.left.tipX,a.left.tipZ),d=En(r,a.right.tipX,a.right.tipZ),u=e.trackWidth*.5,f=r.steerAngle||0,g={fl:br(r,u,e.wheelbase,e.wheelWidth,e.wheelRadius,f),fr:br(r,-u,e.wheelbase,e.wheelWidth,e.wheelRadius,f),rl:br(r,u,0,e.wheelWidth,e.wheelRadius,0),rr:br(r,-u,0,e.wheelWidth,e.wheelRadius,0)};return{bodyCorners:o,leftMirrorPoly:l,rightMirrorPoly:c,leftMirrorTip:h,rightMirrorTip:d,tires:g,halfW:n,rearZ:i,frontZ:s}}function oh(r,t,e){if(!Number.isFinite(r)||!Number.isFinite(t))return!1;const n=e.length;let i=0,s=0;for(let o=0;o<n;o++){const a=e[o],l=e[(o+1)%n],c=(l.x-a.x)*(t-a.z)-(l.z-a.z)*(r-a.x);if(c>1e-8?i++:c<-1e-8&&s++,i>0&&s>0)return!1}return!0}function ah(r,t){for(const o of r)if(oh(o.x,o.z,t))return{dist:0,ptA:o,ptB:o};for(const o of t)if(oh(o.x,o.z,r))return{dist:0,ptA:o,ptB:o};let e=1/0,n=r[0],i=t[0];const s=(o,a,l)=>{for(const c of o)for(let h=0;h<a.length;h++){const d=a[h],u=a[(h+1)%a.length],f=io(c.x,c.z,d.x,d.z,u.x,u.z);f.dist<e&&(e=f.dist,l?(n={x:f.cx,z:f.cz},i=c):(n=c,i={x:f.cx,z:f.cz}))}};return s(r,t,!1),s(t,r,!0),{dist:e,ptA:n,ptB:i}}function Or(r,t,e,n=-1){const i=e.sampleRoad(r.x,r.z,n>=0?n:r.hintWaypointIdx??-1,r.heading),s=e.waypoints,o=s.length;if(o<2)return{distanceM:1,distanceCm:100,isContact:!1,isMounted:!1,fromPt:{x:r.x,z:r.z},toPt:{x:r.x,z:r.z}};const a=Math.max(0,i.index-10),l=Math.min(o-2,i.index+10),c=[];for(let x=a;x<=l;x++){const T=s[x],R=s[x+1],b=T.x-T.rx*(T.width*.5),w=T.z-T.rz*(T.width*.5),S=R.x-R.rx*(R.width*.5),y=R.z-R.rz*(R.width*.5);c.push({ax:b,az:w,bx:S,bz:y,rx:(T.rx+R.rx)*.5,rz:(T.rz+R.rz)*.5})}const h=t.dimensions,d=h.width*.5,u=-h.rearOverhang,f=h.wheelbase+h.frontOverhang,g=[];for(let x=0;x<=8;x++){const T=u+(f-u)*x/8;g.push({pt:En(r,d,T),kind:"body"})}const _=h.trackWidth*.5+h.wheelWidth*.5;g.push({pt:En(r,_,h.wheelbase),kind:"tire"}),g.push({pt:En(r,_,0),kind:"tire"});let m=1/0,p=g[0].pt,M=g[0].pt,v="body";for(const x of g){let T=null,R=1/0,b=null;for(const w of c){const S=io(x.pt.x,x.pt.z,w.ax,w.az,w.bx,w.bz);S.dist<R&&(R=S.dist,T=S,b=w)}if(T&&b){const S=((x.pt.x-T.cx)*b.rx+(x.pt.z-T.cz)*b.rz>=0?1:-1)*T.dist;S<m&&(m=S,p=x.pt,M={x:T.cx,z:T.cz},v=x.kind)}}return{distanceM:Number(m.toFixed(3)),distanceCm:Math.round(m*100),isContact:m<=.03,isMounted:m<0,closestKind:v,fromPt:p,toPt:M}}function lh(r,t,e,n,i){const s=Or(r,t,i),o=rh(r,t),a=rh(e,n),l=ah(o.bodyCorners,a.bodyCorners);let c={dist:1/0,ptA:o.rightMirrorTip,ptB:a.rightMirrorTip};const h=[[o.rightMirrorPoly,a.bodyCorners],[o.rightMirrorPoly,a.rightMirrorPoly],[o.rightMirrorPoly,a.leftMirrorPoly],[o.leftMirrorPoly,a.bodyCorners],[o.leftMirrorPoly,a.rightMirrorPoly],[o.bodyCorners,a.rightMirrorPoly],[o.bodyCorners,a.leftMirrorPoly]];for(const[g,_]of h){const m=ah(g,_);m.dist<c.dist&&(c=m)}const d=c.dist<=l.dist,u=d?c:l,f=u.dist;return{leftCurb:s,oncoming:{distanceM:Number(f.toFixed(3)),distanceCm:Math.round(f*100),bodyDistanceCm:Math.round(l.dist*100),mirrorDistanceCm:Math.round(c.dist*100),closestKind:d?"mirror":"body",isDanger:f<=.25,isCollision:f<=.015,fromPt:u.ptA,toPt:u.ptB},egoFootprint:o,oncomingFootprint:a}}class sM{constructor(t,e,n=Wr.aerostar){this.route=t,this.egoRoute=e,this.spec=n,this.mode="limit",this.staticProgressPct=58,this.x=0,this.y=0,this.z=0,this.heading=0,this.steerAngle=0,this.wheelSpin=0,this.speed=0,this.speedKmh=0,this.pitch=0,this.roll=0,this.kneelingAmount=0,this.frontDoorOpen=0,this.midDoorOpen=0,this.reverseMode=!1,this.hintWaypointIdx=0,this.currentS=0,this.aiWaiting=!1,this.leftCurbClearanceM=.15,this._latIntegral=0,this.reset()}setMode(t){["limit","ai","static"].includes(t)&&(this.mode=t,this.reset())}setStaticProgress(t){this.staticProgressPct=Math.max(0,Math.min(100,Number(t)||0)),this.mode==="static"&&this._placeAtS(this.staticProgressPct/100*this.route.totalLength,.18)}_placeAtS(t,e=.15){const n=this.spec.dimensions,i=this.route.sampleRoadAtS(t),s=n.width*.5,o=-(i.roadHalfWidth-s-e);this.x=i.x+i.rx*o,this.z=i.z+i.rz*o,this.y=i.y,this.heading=i.heading;const a=i.curvature||0,l=Ka(0);this.steerAngle=Math.max(-l,Math.min(l,Math.atan(n.wheelbase*a))),this.speed=0,this.speedKmh=0,this.hintWaypointIdx=i.index,this.currentS=i.s,this.aiWaiting=!1,this._latIntegral=0;const c=Or(this,this.spec,this.route,this.hintWaypointIdx);this.leftCurbClearanceM=c.distanceM}reset(){this.mode==="static"?this._placeAtS(this.staticProgressPct/100*this.route.totalLength,.18):this.mode==="limit"?this._placeAtS(28,.15):this._placeAtS(28,.4)}_stepAckermannAlongRoute(t,e,n){const i=this.spec.dimensions,s=i.wheelbase,o=this.route.sampleRoad(this.x,this.z,this.hintWaypointIdx,this.heading);this.hintWaypointIdx=o.index,this.currentS=o.s,this.y=o.y;const a=2;this.speed<n?this.speed=Math.min(n,this.speed+a*t):this.speed>n&&(this.speed=Math.max(n,this.speed-3.6*t)),this.speedKmh=this.speed*3.6;const l=Or(this,this.spec,this.route,this.hintWaypointIdx);this.leftCurbClearanceM=l.distanceM;const c=l.distanceM-e;this.speed>.2&&(this._latIntegral=Math.max(-.35,Math.min(.35,this._latIntegral+c*t*.45)));const h=this.mode==="limit"?5.6:7.5,d=this.route.sampleRoadAtS(o.s+h),u=i.width*.5,f=d.curvature||0,g=i.wheelbase+i.frontOverhang,_=Math.max(0,f)*(s*s*.32)+Math.max(0,-f)*(g*g*.16),m=Math.max(-.4,Math.min(.55,-(c*.65+this._latIntegral*.45)))+Math.min(.45,_),p=-(d.roadHalfWidth-u-e)+m,M=d.x+d.rx*p,v=d.z+d.rz*p;let T=(Math.atan2(M-this.x,v-this.z)-this.heading+Math.PI)%(Math.PI*2);T<0&&(T+=Math.PI*2),T-=Math.PI;const R=Math.max(2,Math.hypot(M-this.x,v-this.z)),b=-Math.atan(2*s*Math.sin(T)/R),w=Ka(Math.abs(this.speedKmh)),S=Math.max(-w,Math.min(w,b)),y=2.6*t;if(this.steerAngle+=Math.max(-y,Math.min(y,S-this.steerAngle)),Math.abs(this.speed)>.002){const C=-(this.speed/s)*Math.tan(this.steerAngle)*t,D=this.heading+C*.5;this.x+=Math.sin(D)*this.speed*t,this.z+=Math.cos(D)*this.speed*t,this.heading+=C,this.wheelSpin+=this.speed/i.wheelRadius*t}}update(t,e){if(this.mode==="static"){const u=Or(this,this.spec,this.route,this.hintWaypointIdx);this.leftCurbClearanceM=u.distanceM,this.aiWaiting=!1;return}if(this.currentS>=this.route.totalLength-18&&this._placeAtS(22,this.mode==="limit"?.15:.4),this.mode==="limit"){this._stepAckermannAlongRoute(t,.15,16/3.6),this.aiWaiting=!1;return}const n=this.route.raw?.meta?.pinchRange||{startS:140,endS:260},i=Math.hypot(e.x-this.x,e.z-this.z),s=Math.sin(this.heading),o=Math.cos(this.heading),l=(e.x-this.x)*s+(e.z-this.z)*o>-6&&i<95,c=this.currentS<n.endS-15;let h=22/3.6,d=.4;this.aiWaiting=!1,l&&c&&(d=.2,this.currentS>=n.startS-32||i<55?(h=0,this.aiWaiting=!0):h=11/3.6),this._stepAckermannAlongRoute(t,d,h)}getPose(){return{x:this.x,y:this.y,z:this.z,heading:this.heading,steerAngle:this.steerAngle,steerWheelAngle:this.steerAngle*3,wheelSpin:this.wheelSpin,speedKmh:this.speedKmh,rpm:700+Math.abs(this.speedKmh)*35,gear:this.speedKmh>12?2:1,reverseMode:!1,airPressureKpa:820,kneelingAmount:0,frontDoorOpen:0,midDoorOpen:0,pitch:0,roll:0,isDoorInterlocked:()=>!1}}}function ch(r,t,e,n,i,s,o=.045){const a=n-t,l=i-e,c=Math.hypot(a,l),h=r.geometry.getAttribute("position");if(c<1e-4){r.visible=!1;return}r.visible=!0;const d=-l/c*o,u=a/c*o;h.setXYZ(0,t-d,s,e-u),h.setXYZ(1,t+d,s,e+u),h.setXYZ(2,n+d,s,i+u),h.setXYZ(3,n-d,s,i-u),h.needsUpdate=!0,r.geometry.computeBoundingSphere()}function hh(r){const t=new fe,e=new Float32Array(12);t.setAttribute("position",new be(e,3)),t.setIndex([0,1,2,0,2,3]);const n=new me({color:r,side:Oe,depthTest:!1,transparent:!0,opacity:.95}),i=new rt(t,n);return i.renderOrder=999,i.frustumCulled=!1,i}function Tr(r){const t=new ul(.08,.22,18);t.rotateX(-Math.PI/2);const e=new me({color:r,side:Oe,depthTest:!1,transparent:!0,opacity:.95}),n=new rt(t,e);return n.renderOrder=1e3,n}function Qn(r,t){const e=new fe,n=new Float32Array(r*2*3);e.setAttribute("position",new be(n,3));const i=new jr({color:t,depthTest:!1,transparent:!0,opacity:.95}),s=new Gh(e,i);return s.renderOrder=998,s.frustumCulled=!1,s}function ti(r,t,e){const n=r.geometry.getAttribute("position"),i=t.length;for(let s=0;s<i;s++){const o=t[s],a=t[(s+1)%i];n.setXYZ(s*2,o.x,e,o.z),n.setXYZ(s*2+1,a.x,e,a.z)}n.needsUpdate=!0}function dh(r){const t=new ae,e=Qn(4,r),n=Qn(4,r),i=Qn(4,"#fbbf24"),s=Qn(4,"#fbbf24"),o=16007006,a={fl:Qn(4,o),fr:Qn(4,o),rl:Qn(4,o),rr:Qn(4,o)};return t.add(e,n,i,s,a.fl,a.fr,a.rl,a.rr),{group:t,update(l,c,h){ti(e,l.bodyCorners,c+.08),ti(n,l.bodyCorners,c+h+.06),ti(i,l.leftMirrorPoly,c+h*.72),ti(s,l.rightMirrorPoly,c+h*.72),ti(a.fl,l.tires.fl,c+.05),ti(a.fr,l.tires.fr,c+.05),ti(a.rl,l.tires.rl,c+.05),ti(a.rr,l.tires.rr,c+.05)}}}class rM{constructor(t,e,n,i,s){this.scene=t,this.egoSpec=e,this.egoRoute=n,this.opposingRoute=i,this.oncomingSpec=Wr.aerostar,this.controller=new sM(i,n,this.oncomingSpec),this.oncomingModel=hd(this.oncomingSpec),this.oncomingModel.setViewMode("chase");const a=n.direction!=="inbound"?s?.inbound?.destText||"市沢町":s?.outbound?.destText||"環2市沢下町",l={routeNo:s?.routeNo||"検証",text:a,sub:"離合検証対向車"};this.oncomingModel.destSign.update(l),this.scene.add(this.oncomingModel.root),this.overlayGroup=new ae,this.overlayVisible=!0,this.scene.add(this.overlayGroup),this.egoGuide=dh("#38bdf8"),this.oncGuide=dh("#fb923c"),this.overlayGroup.add(this.egoGuide.group,this.oncGuide.group),this.curbLaserMesh=hh("#ef4444"),this.curbPinA=Tr("#ef4444"),this.curbPinB=Tr("#ef4444"),this.oncomingLaserMesh=hh("#ff2a55"),this.oncomingPinA=Tr("#ff2a55"),this.oncomingPinB=Tr("#ff2a55"),this.overlayGroup.add(this.curbLaserMesh,this.curbPinA,this.curbPinB,this.oncomingLaserMesh,this.oncomingPinA,this.oncomingPinB),this._addLimitGuideRibbons(),this.lastMeasurement=null}_addLimitGuideRibbons(){const t=(e,n,i)=>{const s=[];for(const c of e){const h=n(c);s.push(new U(c.x+c.rx*h,c.y+.04,c.z+c.rz*h))}const o=new fe().setFromPoints(s),a=new jr({color:i,transparent:!0,opacity:.72}),l=new Zr(o,a);return l.renderOrder=500,l};this.overlayGroup.add(t(this.egoRoute.waypoints,e=>-(e.width*.5-.15),"#22d3ee")),this.overlayGroup.add(t(this.egoRoute.waypoints,e=>e.width*.5-.15,"#f59e0b"))}setOverlayVisible(t){this.overlayVisible=!!t,this.overlayGroup.visible=this.overlayVisible}setMode(t){this.controller.setMode(t)}setStaticProgress(t){this.controller.setStaticProgress(t)}reset(t){t&&t.resetToStop(0),this.controller.reset()}update(t,e){return this.controller.update(t,e),this.lastMeasurement=lh(e,this.egoSpec,this.controller,this.oncomingSpec,this.egoRoute),this.lastMeasurement}updateVisuals(t,e){const n=this.controller.getPose(),i={left:!1,right:!1,hazard:this.controller.aiWaiting,headlights:!0,braking:this.controller.speedKmh<.5};if(this.oncomingModel.updateVisuals(n,i,e),!this.overlayVisible)return;const s=this.lastMeasurement||lh(t,this.egoSpec,this.controller,this.oncomingSpec,this.egoRoute);this.egoGuide.update(s.egoFootprint,t.y,this.egoSpec.dimensions.height),this.oncGuide.update(s.oncomingFootprint,n.y,this.oncomingSpec.dimensions.height);const o=Math.max(t.y,n.y)+.14;ch(this.curbLaserMesh,s.leftCurb.fromPt.x,s.leftCurb.fromPt.z,s.leftCurb.toPt.x,s.leftCurb.toPt.z,t.y+.12,.045),this.curbPinA.position.set(s.leftCurb.fromPt.x,t.y+.13,s.leftCurb.fromPt.z),this.curbPinB.position.set(s.leftCurb.toPt.x,t.y+.13,s.leftCurb.toPt.z),ch(this.oncomingLaserMesh,s.oncoming.fromPt.x,s.oncoming.fromPt.z,s.oncoming.toPt.x,s.oncoming.toPt.z,o,.055),this.oncomingPinA.position.set(s.oncoming.fromPt.x,o+.01,s.oncoming.fromPt.z),this.oncomingPinB.position.set(s.oncoming.toPt.x,o+.01,s.oncoming.toPt.z)}dispose(){this.scene.remove(this.oncomingModel.root),this.scene.remove(this.overlayGroup)}}class oM{constructor(){this.routeCache=new Map,this.selectedRouteId="hama7",this.outboundRouteData=null,this.inboundRouteData=null,this.selectedDirection="outbound",this.selectedPassingDirection="outbound",this.selectedBusId="erga",this.selectedQuality="auto",this.mirrorHalfRate=/Android|Retroid|Mobile/i.test(navigator.userAgent),this.input=new V_,this.audio=new H_,this.hud=new Y_,this.calibrationModal=new K_(this.input),this.session=null,this.rafId=null,this._initStartMenu(),this._bindGlobalControls(),this._loadRouteData(),this._initVersionBadge(),this._initPWA()}_initVersionBadge(){const t=document.getElementById("app-version-badge");if(t){t.textContent="v2026.12.03-2152";return}}_initPWA(){const t=document.getElementById("sw-status-badge");$_(e=>{t&&(t.textContent=e.text,t.dataset.state=e.state)})}async _loadRouteData(t=this.selectedRouteId){const e=document.getElementById("route-load-status"),n=document.getElementById("btn-start-sim"),i=zc(t);this._syncRouteLabels(i),n&&(n.disabled=!0);try{let s=this.routeCache.get(i.id);if(!s){e&&(e.textContent=`${i.routeNo}系統 路線データ読込中...`);const[l,c]=await Promise.all([fetch(i.outbound.file),fetch(i.inbound.file)]);if(!l.ok)throw new Error(`Outbound HTTP ${l.status}`);if(!c.ok)throw new Error(`Inbound HTTP ${c.status}`);const[h,d]=await Promise.all([l.json(),c.json()]);s={outboundData:h,inboundData:d},this.routeCache.set(i.id,s)}if(this.selectedRouteId!==i.id)return;this.outboundRouteData=s.outboundData,this.inboundRouteData=s.inboundData;const o=this.outboundRouteData.meta,a=this.inboundRouteData.meta;e&&(e.textContent=`${i.routeNo}データ読込完了: 往路${(o.totalLength/1e3).toFixed(2)}km (${this.outboundRouteData.stops.length}停) / 復路${(a.totalLength/1e3).toFixed(2)}km (${this.inboundRouteData.stops.length}停) / 建物${o.buildingCount}棟`),n&&(n.disabled=!1)}catch(s){e&&(e.textContent=`路線データ読込エラー: ${s.message}`)}}_syncRouteLabels(t){const e=document.getElementById("dir-out-title"),n=document.getElementById("dir-out-sub"),i=document.getElementById("dir-in-title"),s=document.getElementById("dir-in-sub");e&&(e.textContent=t.outbound.dirTitle),n&&(n.textContent=t.outbound.dirSub),i&&(i.textContent=t.inbound.dirTitle),s&&(s.textContent=t.inbound.dirSub)}_initStartMenu(){const t=document.getElementById("route-select");t&&(t.value=this.selectedRouteId,t.addEventListener("change",i=>{this.selectedRouteId=i.target.value,this._loadRouteData(this.selectedRouteId)})),document.querySelectorAll("[data-dir]").forEach(i=>{i.addEventListener("click",()=>{this.selectedDirection=i.dataset.dir,document.querySelectorAll("[data-dir]").forEach(s=>s.classList.toggle("selected",s===i))})}),document.querySelectorAll("[data-bus]").forEach(i=>{i.addEventListener("click",()=>{this.selectedBusId=i.dataset.bus,document.querySelectorAll("[data-bus]").forEach(s=>s.classList.toggle("selected",s===i))})});const e=document.getElementById("quality-select");e&&e.addEventListener("change",i=>{this.selectedQuality=i.target.value});const n=document.getElementById("mirror-half-rate");n&&(n.checked=this.mirrorHalfRate,n.addEventListener("change",i=>{this.mirrorHalfRate=!!i.target.checked})),document.getElementById("btn-start-sim")?.addEventListener("click",()=>this.startSimulation()),document.querySelectorAll("[data-pass-dir]").forEach(i=>{i.addEventListener("click",()=>{this.selectedPassingDirection=i.dataset.passDir,document.querySelectorAll("[data-pass-dir]").forEach(s=>s.classList.toggle("selected",s===i))})}),document.getElementById("btn-start-passing-mode")?.addEventListener("click",()=>this.startSimulation({mode:"passing",direction:this.selectedPassingDirection})),document.getElementById("btn-menu-cal")?.addEventListener("click",()=>this.calibrationModal.open()),document.getElementById("btn-result-menu")?.addEventListener("click",()=>{document.getElementById("result-modal")?.classList.add("hidden"),this.stopSimulation()})}_bindGlobalControls(){const t=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};document.getElementById("btn-menu-fullscreen")?.addEventListener("click",t),document.getElementById("btn-hud-fullscreen")?.addEventListener("click",t),this.input.onFirstUserGesture=()=>{this.audio.resume()}}_resolveQuality(){return this.selectedQuality!=="auto"?this.selectedQuality:/Android|Retroid|Mobile/i.test(navigator.userAgent)?"low":"standard"}startSimulation(t={}){const e=t.mode==="passing",n=e?t.direction||this.selectedPassingDirection||"outbound":this.selectedDirection;let i,s,o=null,a=[];if(e){const at=nM();i=at.entry,s=at[n],o=at[n==="outbound"?"inbound":"outbound"],a=[at.outbound.waypoints,at.inbound.waypoints]}else{if(s=n==="inbound"?this.inboundRouteData:this.outboundRouteData,!s)return;i=zc(this.selectedRouteId),a=[this.outboundRouteData?.waypoints||[],this.inboundRouteData?.waypoints||[]].filter(at=>at.length>=2)}this.stopSimulation();const l=this._resolveQuality(),c=Wr[this.selectedBusId]||Wr.erga,h=new Bc(s,n),d=o?new Bc(o,n==="outbound"?"inbound":"outbound"):null;document.getElementById("start-screen")?.classList.add("hidden"),document.getElementById("hud-root")?.classList.remove("hidden"),document.getElementById("passing-measure-hud")?.classList.toggle("hidden",!e),document.getElementById("passing-panel")?.classList.toggle("hidden",!e);const u=document.getElementById("sim-canvas"),f=new px({canvas:u,antialias:l!=="low",powerPreference:"high-performance"}),g=l==="low"?1:l==="standard"?1.35:2;f.setPixelRatio(Math.min(window.devicePixelRatio||1,g)),f.setSize(window.innerWidth,window.innerHeight),f.outputColorSpace=se,f.shadowMap.enabled=l!=="low",f.shadowMap.type=fh;const _=new Wu,m=new Ix(_,h,l,a);m.build();const p=new Hx(_,h,m.roadMask,m.filteredSideRoads),M=hd(c);_.add(M.root);const v=new O_(c,h);m.update(0,v);const x=this.mirrorHalfRate||l==="low"?2:1,T=new G_(f,_,M,c,l,{mirrorFrameSkip:x}),R=e&&d?new rM(_,c,h,d,i):null;this.audio.init(c),this.audio.resume(),v.onAirBrakeRelease=()=>this.audio.playAirBrakeRelease(),v.onShiftShock=()=>this.audio.playShiftShock();const b=Mx(i),w=new W_(h,this.audio,p);w.onEvaluation=at=>this.hud.showEvaluation(at),w.onStopPassed=({stop:at,penalty:ot})=>{this.hud.showSignalBanner("red",`🚨 バス停通過！（${at.name}バス停を通過しました -${ot}pt）`,3e3)},w.onRouteComplete=at=>this.hud.showRouteResult({...at,routeTitle:i.title}),this.hud.hideSignalBanner();const S=new X_(m.trafficLights,this.audio);S.onRedViolation=({penalty:at})=>{w.recordRedLightViolation(at),this.hud.showSignalBanner("red","🚨 信号無視！運行評価大幅減点（-500pt）",3e3)},S.onYellowCaution=()=>{w.recordYellowLightCaution(),this.hud.showSignalBanner("yellow","⚠ 黄色信号進入（注意）",2500)};let y=n==="outbound"?0:1;M.destSign.update(b[y]),w.setNonServiceMode(!!b[y]?.isNonService);const C={left:!1,right:!1,hazard:!1,headlights:!0,braking:!1},D=at=>{const ot=w.getCurrentTargetStop(),Et=w.boardingState,_t=Et==="origin_ready"||Et==="origin_boarding"||Et==="origin_completed",P=Et==="stopped_ready"||Et==="boarding"||Et==="completed_stop",E=h.stops||[];let H=E[0]?.name||"横浜駅西口",q=ot?.name||"終点";_t?(H=E[0]?.name||H,q=ot?.name||"次停留所"):P&&ot?(H=ot.name,q=ot.isTerminal?"終点":E[ot.index+1]?.name||"終点"):ot&&(H=E[Math.max(0,ot.index-1)]?.name||H,q=ot.name),M.fareDisplay.update({stopName:H,nextStopName:q,stopRequest:!!at?.stopRequestActive})};w.onStateChange=()=>D({stopRequestActive:w.stopRequestActive}),D({stopRequestActive:!1});const I=new N_(Ya,qr);let F=w.update(0,v,C);const G={winkerLeft:()=>{C.left=!C.left,C.left&&(C.right=!1)},winkerRight:()=>{C.right=!C.right,C.right&&(C.left=!1)},hazard:()=>{C.hazard=!C.hazard},frontDoor:()=>{v.toggleFrontDoor()&&this.audio.playDoorOperation(v.frontDoorTarget)},midDoor:()=>{v.toggleMidDoor()&&this.audio.playDoorOperation(v.midDoorTarget)},kneeling:()=>{v.toggleKneeling()&&this.audio.playKneelingSound(v.kneelingTarget)},camera:()=>{T.toggleMode(),J()},topDownCamera:()=>{T.toggleTopDown(),J()},destination:()=>{y=(y+1)%b.length,M.destSign.update(b[y]),w.setNonServiceMode(!!b[y]?.isNonService)},parkingBrake:()=>{v.parkingBrake=!v.parkingBrake},reverseGear:()=>{v.toggleReverse()},headlights:()=>{C.headlights=!C.headlights},mute:()=>{const at=this.audio.toggleMute(),ot=document.getElementById("btn-hud-mute");ot&&(ot.textContent=at?"🔇":"🔊")},resetRoad:()=>{I.reset(),v.resetToNearestRoad(),S.resetTracking(),this.hud.showSignalBanner("info","↺ 現在位置の路面上に復帰しました",1800)},openCalibration:()=>{this.calibrationModal.open()},closeModal:()=>{this.calibrationModal.close()},backToMenu:()=>{this.stopSimulation()}},k=document.getElementById("pass-curb-cm"),W=document.getElementById("pass-tire-status"),z=document.getElementById("pass-oncoming-cm"),$=document.getElementById("pass-oncoming-kind"),et=document.getElementById("pass-road-width"),lt=document.getElementById("pass-ai-status"),ht=document.getElementById("btn-pass-topdown"),Rt=document.getElementById("btn-pass-follow"),Y=document.getElementById("btn-pass-overlay"),nt=document.getElementById("pass-static-row"),ut=document.getElementById("pass-static-slider"),st=document.getElementById("pass-static-val"),J=()=>{if(ht?.classList.toggle("active",T.topDownActive),Rt?.classList.toggle("active",T.orthoFollow),Rt&&(Rt.textContent=T.orthoFollow?"追従":"固定"),R){Y?.classList.toggle("active",R.overlayVisible);const at=R.controller.mode;document.querySelectorAll("[data-pass-mode]").forEach(ot=>{ot.classList.toggle("active",ot.dataset.passMode===at)}),nt?.classList.toggle("dimmed",at!=="static")}},At=new AbortController;if(e&&R){const at={signal:At.signal};document.getElementById("btn-pass-reset")?.addEventListener("click",()=>{I.reset(),R.reset(v),S.resetTracking(),J()},at),ht?.addEventListener("click",()=>G.topDownCamera(),at),document.getElementById("btn-pass-zoom-in")?.addEventListener("click",()=>T.adjustOrthoZoom(.8),at),document.getElementById("btn-pass-zoom-out")?.addEventListener("click",()=>T.adjustOrthoZoom(1.25),at),Rt?.addEventListener("click",()=>{T.toggleOrthoFollow(),J()},at),Y?.addEventListener("click",()=>{R.setOverlayVisible(!R.overlayVisible),J()},at),document.querySelectorAll("[data-pass-mode]").forEach(ot=>{ot.addEventListener("click",()=>{R.setMode(ot.dataset.passMode),J()},at)}),ut?.addEventListener("input",ot=>{const Et=Number(ot.target.value);st&&(st.textContent=`${Et}%`),R.controller.mode!=="static"&&R.setMode("static"),R.setStaticProgress(Et),J()},at)}document.getElementById("btn-sw-topdown")?.addEventListener("click",()=>G.topDownCamera(),{signal:At.signal});let St=!1,Gt=0,It=0;u.addEventListener("wheel",at=>{T.topDownActive&&(at.preventDefault(),T.adjustOrthoZoom(at.deltaY>0?1.12:.89))},{passive:!1,signal:At.signal}),u.addEventListener("pointerdown",at=>{T.topDownActive&&(St=!0,Gt=at.clientX,It=at.clientY)},{signal:At.signal}),window.addEventListener("pointermove",at=>{if(!St||!T.topDownActive)return;const ot=at.clientX-Gt,Et=at.clientY-It;Gt=at.clientX,It=at.clientY,T.panOrtho(ot,Et,window.innerHeight),J()},{signal:At.signal}),window.addEventListener("pointerup",()=>{St=!1},{signal:At.signal}),J(),this.input.actions=G,this.hud.bindSwitchHandlers(G);const Bt=()=>{f.setSize(window.innerWidth,window.innerHeight),T.onResize(window.innerWidth,window.innerHeight)};window.addEventListener("resize",Bt);let L=performance.now(),xe=0;const Vt=at=>{if(!this.session)return;const ot=(at-L)/1e3;L=at;const Et=Math.min(qr,Math.max(0,ot)),_t=this.input.poll();C.braking=_t.brake>.08||Math.abs(v.speedKmh)<.3;const{alpha:P}=I.advance(Et,q=>{xe+=q,v.step(q,_t),R&&R.update(q,v),S.update(v,xe),F=w.update(q,v,C),p.update(q)}),E=v.getInterpolatedState(P);m.update(xe,E);const H=Math.floor(xe/.375)%2===0;if(M.updateVisuals(E,C,H),R){R.updateVisuals(E,H);const q=R.lastMeasurement;if(q&&(k&&(k.textContent=`${q.leftCurb.distanceCm} cm`,k.className=`pm-value ${q.leftCurb.isMounted?"danger":q.leftCurb.isContact?"warn":""}`),W&&(W.textContent=v.tireCurbStatus?.anyMounted?"⚠ 縁石乗り上げ！":v.tireCurbStatus?.anyContact?"縁石接触注意":"タイヤ正常",W.className=`pm-sub ${v.tireCurbStatus?.anyMounted?"danger":""}`),z&&(z.textContent=`${q.oncoming.distanceCm} cm`,z.className=`pm-value ${q.oncoming.isCollision?"danger":q.oncoming.isDanger?"warn":""}`),$&&($.textContent=q.oncoming.isCollision?"⚠ 対向接触！":q.oncoming.closestKind==="mirror"?"最短: ミラー先端":"最短: 車体側面",$.className=`pm-sub ${q.oncoming.isCollision?"danger":""}`),et&&(et.textContent=`${(v.roadSample.roadHalfWidth*2).toFixed(2)} m`),lt)){const Q=R.controller;lt.textContent=Q.mode==="limit"?`理論限界(左${Math.round(Q.leftCurbClearanceM*100)}cm)`:Q.mode==="ai"?Q.aiWaiting?"通常AI: 左寄せ待機中":"通常AI: 40cm走行":`固定停止(${Math.round(Q.staticProgressPct)}%)`}}T.update(E,Et>0?Et:Ya),Et>0&&this.audio.update(Et,{rpm:v.rpm,throttle:v.smoothedThrottle,speedKmh:v.speedKmh,winkerLeft:C.left,winkerRight:C.right,hazard:C.hazard}),this.hud.update(v,F,C,h,b[y],B_[T.getActiveModeKey()]||T.mode),f.render(_,T.getActiveCamera()),this.rafId=requestAnimationFrame(Vt)};this.session={renderer:f,cameraCtrl:T,passingManager:R,passingAbort:At,onResize:Bt},this.rafId=requestAnimationFrame(Vt)}stopSimulation(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.session&&(window.removeEventListener("resize",this.session.onResize),this.session.passingAbort?.abort(),this.session.passingManager?.dispose(),this.session.cameraCtrl.dispose(),this.session.renderer.dispose(),this.session=null),document.getElementById("passing-measure-hud")?.classList.add("hidden"),document.getElementById("passing-panel")?.classList.add("hidden"),this.hud.hideSignalBanner(),document.getElementById("hud-root")?.classList.add("hidden"),document.getElementById("start-screen")?.classList.remove("hidden")}}window.addEventListener("DOMContentLoaded",()=>{new oM});
