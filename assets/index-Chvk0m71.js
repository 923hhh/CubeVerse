(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qa="170",Hh=0,_l=1,kh=2,Ya=1,Gh=2,ri=3,Ei=0,mn=1,kn=2,li=0,ms=1,ta=2,vl=3,Ml=4,Vh=5,Oi=100,Wh=101,Xh=102,qh=103,Yh=104,Zh=200,$h=201,Jh=202,Kh=203,ea=204,na=205,jh=206,Qh=207,tu=208,eu=209,nu=210,iu=211,su=212,ru=213,ou=214,ia=0,sa=1,ra=2,vs=3,oa=4,aa=5,la=6,ca=7,Za=0,au=1,lu=2,bi=0,kc=1,Gc=2,Vc=3,$a=4,cu=5,Wc=6,Xc=7,qc=300,Ms=301,Ss=302,ha=303,ua=304,ro=306,tr=1e3,zi=1001,fa=1002,Ke=1003,hu=1004,fr=1005,Zn=1006,xo=1007,Hi=1008,jn=1009,Yc=1010,Zc=1011,er=1012,Ja=1013,Gi=1014,$n=1015,Jn=1016,Ka=1017,ja=1018,ys=1020,$c=35902,Jc=1021,Kc=1022,Nn=1023,jc=1024,Qc=1025,gs=1026,ws=1027,Qa=1028,tl=1029,th=1030,el=1031,nl=1033,Gr=33776,Vr=33777,Wr=33778,Xr=33779,da=35840,pa=35841,ma=35842,ga=35843,xa=36196,_a=37492,va=37496,Ma=37808,Sa=37809,ya=37810,wa=37811,ba=37812,Ea=37813,Ta=37814,Aa=37815,Ca=37816,Ra=37817,Pa=37818,La=37819,Da=37820,Ia=37821,qr=36492,Ua=36494,Na=36495,eh=36283,Fa=36284,Oa=36285,Ba=36286,uu=3200,fu=3201,il=0,du=1,yi="",wn="srgb",Cs="srgb-linear",oo="linear",Oe="srgb",Yi=7680,Sl=519,pu=512,mu=513,gu=514,nh=515,xu=516,_u=517,vu=518,Mu=519,yl=35044,wl="300 es",ai=2e3,Kr=2001;class Rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bl=1234567;const $s=Math.PI/180,nr=180/Math.PI;function Wi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function un(i,t,e){return Math.max(t,Math.min(e,i))}function sl(i,t){return(i%t+t)%t}function Su(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function yu(i,t,e){return i!==t?(e-i)/(t-i):0}function Js(i,t,e){return(1-e)*i+e*t}function wu(i,t,e,n){return Js(i,t,1-Math.exp(-e*n))}function bu(i,t=1){return t-Math.abs(sl(i,t*2)-t)}function Eu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Tu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Au(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cu(i,t){return i+Math.random()*(t-i)}function Ru(i){return i*(.5-Math.random())}function Pu(i){i!==void 0&&(bl=i);let t=bl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lu(i){return i*$s}function Du(i){return i*nr}function Iu(i){return(i&i-1)===0&&i!==0}function Uu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ue={DEG2RAD:$s,RAD2DEG:nr,generateUUID:Wi,clamp:un,euclideanModulo:sl,mapLinear:Su,inverseLerp:yu,lerp:Js,damp:wu,pingpong:bu,smoothstep:Eu,smootherstep:Tu,randInt:Au,randFloat:Cu,randFloatSpread:Ru,seededRandom:Pu,degToRad:Lu,radToDeg:Du,isPowerOfTwo:Iu,ceilPowerOfTwo:Uu,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:Fu,normalize:vn,denormalize:cs};class Et{constructor(t=0,e=0){Et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(t,e,n,s,r,o,a,l,c){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],u=s[6],w=s[1],y=s[4],M=s[7],U=s[2],T=s[5],A=s[8];return r[0]=o*x+a*w+l*U,r[3]=o*m+a*y+l*T,r[6]=o*u+a*M+l*A,r[1]=c*x+h*w+f*U,r[4]=c*m+h*y+f*T,r[7]=c*u+h*M+f*A,r[2]=d*x+p*w+g*U,r[5]=d*m+p*y+g*T,r[8]=d*u+p*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_o.makeScale(t,e)),this}rotate(t){return this.premultiply(_o.makeRotation(-t)),this}translate(t,e){return this.premultiply(_o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _o=new ve;function ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ou(){const i=jr("canvas");return i.style.display="block",i}const El={};function qs(i){i in El||(El[i]=!0,console.warn(i))}function Bu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function zu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Pe={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Oe&&(i.r=ci(i.r),i.g=ci(i.g),i.b=ci(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Oe&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?oo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Tl=[.64,.33,.3,.6,.15,.06],Al=[.2126,.7152,.0722],Cl=[.3127,.329],Rl=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pl=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pe.define({[Cs]:{primaries:Tl,whitePoint:Cl,transfer:oo,toXYZ:Rl,fromXYZ:Pl,luminanceCoefficients:Al,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:Tl,whitePoint:Cl,transfer:Oe,toXYZ:Rl,fromXYZ:Pl,luminanceCoefficients:Al,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}});let Zi;class ku{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=jr("canvas")),Zi.width=t.width,Zi.height=t.height;const n=Zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gu=0;class sh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vo(s[o].image)):r.push(vo(s[o]))}else r=vo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ku.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vu=0;class gn extends Rs{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,n=zi,s=zi,r=Zn,o=Hi,a=Nn,l=jn,c=gn.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Wi(),this.name="",this.source=new sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=qc;gn.DEFAULT_ANISOTROPY=1;class He{constructor(t=0,e=0,n=0,s=1){He.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(p+1)/2,U=(u+1)/2,T=(h+d)/4,A=(f+x)/4,L=(g+m)/4;return y>M&&y>U?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=A/n):M>U?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=L/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=A/r,s=L/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wu extends Rs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new sh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Wu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class rh extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xu extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ps{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==d||c!==p||h!==g){let m=1-a;const u=l*d+c*p+h*g+f*x,w=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){const U=Math.sqrt(y),T=Math.atan2(U,u*w);m=Math.sin(m*T)/U,a=Math.sin(a*T)/U}const M=a*w;if(l=l*m+d*M,c=c*m+p*M,h=h*m+g*M,f=f*m+x*M,m===1-a){const U=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=U,c*=U,h*=U,f*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*p-c*d,t[e+1]=l*g+h*d+c*f-a*p,t[e+2]=c*g+h*p+a*d-l*f,t[e+3]=h*g-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ll.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mo=new D,Ll=new Ps;class Xi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),pr.subVectors(this.max,Bs),$i.subVectors(t.a,Bs),Ji.subVectors(t.b,Bs),Ki.subVectors(t.c,Bs),mi.subVectors(Ji,$i),gi.subVectors(Ki,Ji),Ci.subVectors($i,Ki);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Ci.z,Ci.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Ci.z,0,-Ci.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Ci.y,Ci.x,0];return!So(e,$i,Ji,Ki,pr)||(e=[1,0,0,0,1,0,0,0,1],!So(e,$i,Ji,Ki,pr))?!1:(mr.crossVectors(mi,gi),e=[mr.x,mr.y,mr.z],So(e,$i,Ji,Ki,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ti=[new D,new D,new D,new D,new D,new D,new D,new D],On=new D,dr=new Xi,$i=new D,Ji=new D,Ki=new D,mi=new D,gi=new D,Ci=new D,Bs=new D,pr=new D,mr=new D,Ri=new D;function So(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ri.fromArray(i,r);const a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const qu=new Xi,zs=new D,yo=new D;class Ls{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):qu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(yo)),this.expandByPoint(zs.copy(t.center).sub(yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ei=new D,wo=new D,gr=new D,xi=new D,bo=new D,xr=new D,Eo=new D;class oh{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wo.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(wo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(gr),a=xi.dot(this.direction),l=-xi.dot(gr),c=xi.lengthSq(),h=Math.abs(1-o*o);let f,d,p,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){const x=1/h;f*=x,d*=x,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wo).addScaledVector(gr,d),p}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,s,r){bo.subVectors(e,t),xr.subVectors(n,t),Eo.crossVectors(bo,xr);let o=this.direction.dot(Eo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,t);const l=a*this.direction.dot(xr.crossVectors(xi,xr));if(l<0)return null;const c=a*this.direction.dot(bo.cross(xi));if(c<0||l+c>o)return null;const h=-a*xi.dot(Eo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class De{constructor(t,e,n,s,r,o,a,l,c,h,f,d,p,g,x,m){De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,p,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,f,d,p,g,x,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,p=l*f,g=c*h,x=c*f;e[0]=d+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,p=l*f,g=c*h,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,p=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=d-x*f}else if(t.order==="XZY"){const d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yu,t,Zu)}lookAt(t,e,n){const s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),_i.crossVectors(n,Cn),_i.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),_i.crossVectors(n,Cn)),_i.normalize(),_r.crossVectors(Cn,_i),s[0]=_i.x,s[4]=_r.x,s[8]=Cn.x,s[1]=_i.y,s[5]=_r.y,s[9]=Cn.y,s[2]=_i.z,s[6]=_r.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],w=n[3],y=n[7],M=n[11],U=n[15],T=s[0],A=s[4],L=s[8],b=s[12],_=s[1],R=s[5],V=s[9],H=s[13],k=s[2],W=s[6],B=s[10],tt=s[14],X=s[3],ut=s[7],it=s[11],gt=s[15];return r[0]=o*T+a*_+l*k+c*X,r[4]=o*A+a*R+l*W+c*ut,r[8]=o*L+a*V+l*B+c*it,r[12]=o*b+a*H+l*tt+c*gt,r[1]=h*T+f*_+d*k+p*X,r[5]=h*A+f*R+d*W+p*ut,r[9]=h*L+f*V+d*B+p*it,r[13]=h*b+f*H+d*tt+p*gt,r[2]=g*T+x*_+m*k+u*X,r[6]=g*A+x*R+m*W+u*ut,r[10]=g*L+x*V+m*B+u*it,r[14]=g*b+x*H+m*tt+u*gt,r[3]=w*T+y*_+M*k+U*X,r[7]=w*A+y*R+M*W+U*ut,r[11]=w*L+y*V+M*B+U*it,r[15]=w*b+y*H+M*tt+U*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],u=t[15];return g*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+e*c*f-e*a*p-r*o*f+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-e*l*f+e*a*d+s*o*f-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],u=t[15],w=f*m*c-x*d*c+x*l*p-a*m*p-f*l*u+a*d*u,y=g*d*c-h*m*c-g*l*p+o*m*p+h*l*u-o*d*u,M=h*x*c-g*f*c+g*a*p-o*x*p-h*a*u+o*f*u,U=g*f*l-h*x*l-g*a*d+o*x*d+h*a*m-o*f*m,T=e*w+n*y+s*M+r*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=w*A,t[1]=(x*d*r-f*m*r-x*s*p+n*m*p+f*s*u-n*d*u)*A,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*u+n*l*u)*A,t[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*p-n*l*p)*A,t[4]=y*A,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*u+e*d*u)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*u-e*l*u)*A,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*A,t[8]=M*A,t[9]=(g*f*r-h*x*r-g*n*p+e*x*p+h*n*u-e*f*u)*A,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*u+e*a*u)*A,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*p-e*a*p)*A,t[12]=U*A,t[13]=(h*x*s-g*f*s+g*n*d-e*x*d-h*n*m+e*f*m)*A,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*A,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,p=r*h,g=r*f,x=o*h,m=o*f,u=a*f,w=l*c,y=l*h,M=l*f,U=n.x,T=n.y,A=n.z;return s[0]=(1-(x+u))*U,s[1]=(p+M)*U,s[2]=(g-y)*U,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(d+u))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(g+y)*A,s[9]=(m-w)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ji.set(s[0],s[1],s[2]).length();const o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);const c=1/r,h=1/o,f=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,e.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ai){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(a===ai)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Kr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ai){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),d=(e+t)*c,p=(n+s)*h;let g,x;if(a===ai)g=(o+r)*f,x=-2*f;else if(a===Kr)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ji=new D,Bn=new De,Yu=new D(0,0,0),Zu=new D(1,1,1),_i=new D,_r=new D,Cn=new D,Dl=new De,Il=new Ps;class Xn{constructor(t=0,e=0,n=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-un(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $u=0;const Ul=new D,Qi=new Ps,ni=new De,vr=new D,Hs=new D,Ju=new D,Ku=new Ps,Nl=new D(1,0,0),Fl=new D(0,1,0),Ol=new D(0,0,1),Bl={type:"added"},ju={type:"removed"},ts={type:"childadded",child:null},To={type:"childremoved",child:null};class We extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=We.DEFAULT_UP.clone();const t=new D,e=new Xn,n=new Ps,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ve}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=We.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Nl,t)}rotateY(t){return this.rotateOnAxis(Fl,t)}rotateZ(t){return this.rotateOnAxis(Ol,t)}translateOnAxis(t,e){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nl,t)}translateY(t){return this.translateOnAxis(Fl,t)}translateZ(t){return this.translateOnAxis(Ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vr.copy(t):vr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Hs,vr,this.up):ni.lookAt(vr,Hs,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(ni),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bl),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ju),To.child=t,this.dispatchEvent(To),To.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bl),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Ju),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}We.DEFAULT_UP=new D(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new D,ii=new D,Ao=new D,si=new D,es=new D,ns=new D,zl=new D,Co=new D,Ro=new D,Po=new D,Lo=new He,Do=new He,Io=new He;class Gn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),ii.subVectors(n,e),Ao.subVectors(t,e);const o=zn.dot(zn),a=zn.dot(ii),l=zn.dot(Ao),c=ii.dot(ii),h=ii.dot(Ao),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(o,si.y),l.addScaledVector(a,si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Lo.setScalar(0),Do.setScalar(0),Io.setScalar(0),Lo.fromBufferAttribute(t,e),Do.fromBufferAttribute(t,n),Io.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lo,r.x),o.addScaledVector(Do,r.y),o.addScaledVector(Io,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),ii.subVectors(t,e),zn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),zn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Gn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;es.subVectors(s,n),ns.subVectors(r,n),Co.subVectors(t,n);const l=es.dot(Co),c=ns.dot(Co);if(l<=0&&c<=0)return e.copy(n);Ro.subVectors(t,s);const h=es.dot(Ro),f=ns.dot(Ro);if(h>=0&&f<=h)return e.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(es,o);Po.subVectors(t,r);const p=es.dot(Po),g=ns.dot(Po);if(g>=0&&p<=g)return e.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ns,a);const m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return zl.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(zl,a);const u=1/(m+x+d);return o=x*u,a=d*u,e.copy(n).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Uo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=sl(t,1),e=un(e,0,1),n=un(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Uo(o,r,t+1/3),this.g=Uo(o,r,t),this.b=Uo(o,r,t-1/3)}return Pe.toWorkingColorSpace(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){const n=lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return Pe.fromWorkingColorSpace(pn.copy(this),t),Math.round(un(pn.r*255,0,255))*65536+Math.round(un(pn.g*255,0,255))*256+Math.round(un(pn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.fromWorkingColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=wn){Pe.fromWorkingColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,s=pn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Mr);const n=Js(vi.h,Mr.h,e),s=Js(vi.s,Mr.s,e),r=Js(vi.l,Mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Vt;Vt.NAMES=lh;let Qu=0;class qi extends Rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Wi(),this.name="",this.blending=ms,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=na,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ze extends qi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const $e=new D,Sr=new Et;class Wn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yl,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cs(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cs(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cs(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yl&&(t.usage=this.usage),t}}class ch extends Wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hh extends Wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xe extends Wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let tf=0;const Un=new De,No=new We,is=new D,Rn=new Xi,ks=new Xi,an=new D;class xn extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?hh:ch)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return No.lookAt(t),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ks.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Rn.min,ks.min),Rn.expandByPoint(an),an.addVectors(Rn.max,ks.max),Rn.expandByPoint(an)):(Rn.expandByPoint(ks.min),Rn.expandByPoint(ks.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(is.fromBufferAttribute(t,c),an.add(is)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new D,l[L]=new D;const c=new D,h=new D,f=new D,d=new Et,p=new Et,g=new Et,x=new D,m=new D;function u(L,b,_){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,_),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,_),h.sub(c),f.sub(c),p.sub(d),g.sub(d);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[L].add(x),a[b].add(x),a[_].add(x),l[L].add(m),l[b].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,b=w.length;L<b;++L){const _=w[L],R=_.start,V=_.count;for(let H=R,k=R+V;H<k;H+=3)u(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const y=new D,M=new D,U=new D,T=new D;function A(L){U.fromBufferAttribute(s,L),T.copy(U);const b=a[L];y.copy(b),y.sub(U.multiplyScalar(U.dot(b))).normalize(),M.crossVectors(T,b);const R=M.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,R)}for(let L=0,b=w.length;L<b;++L){const _=w[L],R=_.start,V=_.count;for(let H=R,k=R+V;H<k;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let u=0;u<h;u++)d[g++]=c[p++]}return new Wn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hl=new De,Pi=new oh,yr=new Ls,kl=new D,wr=new D,br=new D,Er=new D,Fo=new D,Tr=new D,Gl=new D,Ar=new D;class rt extends We{constructor(t=new xn,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(Fo.fromBufferAttribute(f,t),o?Tr.addScaledVector(Fo,h):Tr.addScaledVector(Fo.sub(e),h))}e.add(Tr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(yr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(yr,kl)===null||Pi.origin.distanceToSquared(kl)>(t.far-t.near)**2))&&(Hl.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(Hl),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],u=o[m.materialIndex],w=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,U=y;M<U;M+=3){const T=a.getX(M),A=a.getX(M+1),L=a.getX(M+2);s=Cr(this,u,t,n,c,h,f,T,A,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){const w=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Cr(this,o,t,n,c,h,f,w,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],u=o[m.materialIndex],w=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,U=y;M<U;M+=3){const T=M,A=M+1,L=M+2;s=Cr(this,u,t,n,c,h,f,T,A,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){const w=m,y=m+1,M=m+2;s=Cr(this,o,t,n,c,h,f,w,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ef(i,t,e,n,s,r,o,a){let l;if(t.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ei,a),l===null)return null;Ar.copy(a),Ar.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ar);return c<e.near||c>e.far?null:{distance:c,point:Ar.clone(),object:i}}function Cr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,wr),i.getVertexPosition(l,br),i.getVertexPosition(c,Er);const h=ef(i,t,e,n,wr,br,Er,Gl);if(h){const f=new D;Gn.getBarycoord(Gl,wr,br,Er,f),s&&(h.uv=Gn.getInterpolatedAttribute(s,a,l,c,f,new Et)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,a,l,c,f,new Et)),o&&(h.normal=Gn.getInterpolatedAttribute(o,a,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new D,materialIndex:0};Gn.getNormal(wr,br,Er,d.normal),h.face=d,h.barycoord=f}return h}class En extends xn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(f,2));function g(x,m,u,w,y,M,U,T,A,L,b){const _=M/A,R=U/L,V=M/2,H=U/2,k=T/2,W=A+1,B=L+1;let tt=0,X=0;const ut=new D;for(let it=0;it<B;it++){const gt=it*R-H;for(let Xt=0;Xt<W;Xt++){const te=Xt*_-V;ut[x]=te*w,ut[m]=gt*y,ut[u]=k,c.push(ut.x,ut.y,ut.z),ut[x]=0,ut[m]=0,ut[u]=T>0?1:-1,h.push(ut.x,ut.y,ut.z),f.push(Xt/A),f.push(1-it/L),tt+=1}}for(let it=0;it<L;it++)for(let gt=0;gt<A;gt++){const Xt=d+gt+W*it,te=d+gt+W*(it+1),$=d+(gt+1)+W*(it+1),_t=d+(gt+1)+W*it;l.push(Xt,te,_t),l.push(te,$,_t),X+=6}a.addGroup(p,X,b),p+=X,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Sn(i){const t={};for(let e=0;e<i.length;e++){const n=bs(i[e]);for(const s in n)t[s]=n[s]}return t}function nf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}const ir={clone:bs,merge:Sn};var sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends qi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class fh extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new D,Vl=new Et,Wl=new Et;class Pn extends fh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Vl,Wl),e.subVectors(Wl,Vl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ss=-90,rs=1;class of extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(ss,rs,t,e);s.layers=this.layers,this.add(s);const r=new Pn(ss,rs,t,e);r.layers=this.layers,this.add(r);const o=new Pn(ss,rs,t,e);o.layers=this.layers,this.add(o);const a=new Pn(ss,rs,t,e);a.layers=this.layers,this.add(a);const l=new Pn(ss,rs,t,e);l.layers=this.layers,this.add(l);const c=new Pn(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class dh extends gn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class af extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:li});r.uniforms.tEquirect.value=e;const o=new rt(s,r),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Zn),new of(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Oo=new D,lf=new D,cf=new ve;class Si{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Oo.subVectors(n,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Oo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cf.getNormalMatrix(t),s=this.coplanarPoint(Oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Ls,Rr=new D;class rl{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],u=s[12],w=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-r,d-c,m-p,M-u).normalize(),n[1].setComponents(l+r,d+c,m+p,M+u).normalize(),n[2].setComponents(l+o,d+h,m+g,M+w).normalize(),n[3].setComponents(l-o,d-h,m-g,M-w).normalize(),n[4].setComponents(l-a,d-f,m-x,M-y).normalize(),e===ai)n[5].setComponents(l+a,d+f,m+x,M+y).normalize();else if(e===Kr)n[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ph(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hf(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){const g=f[d],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){const x=f[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Ti extends xn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,p=[],g=[],x=[],m=[];for(let u=0;u<h;u++){const w=u*d-o;for(let y=0;y<c;y++){const M=y*f-r;g.push(M,-w,0),x.push(0,0,1),m.push(y/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<a;w++){const y=w+c*u,M=w+c*(u+1),U=w+1+c*(u+1),T=w+1+c*u;p.push(y,M,T),p.push(M,U,T)}this.setIndex(p),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.width,t.height,t.widthSegments,t.heightSegments)}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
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
#endif`,df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,td=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nd=`uniform bool receiveShadow;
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
#endif`,id=`#ifdef USE_ENVMAP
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
#endif`,sd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ld=`PhysicalMaterial material;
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
#endif`,cd=`struct PhysicalMaterial {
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
}`,hd=`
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
#endif`,ud=`#if defined( RE_IndirectDiffuse )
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,md=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Md=`#if defined( USE_POINTS_UV )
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
#endif`,Sd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ed=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Td=`#ifdef USE_MORPHTARGETS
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
#endif`,Ad=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Id=`#ifdef USE_NORMALMAP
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
#endif`,Ud=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Od=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$d=`float getShadowMask() {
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
}`,Jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kd=`#ifdef USE_SKINNING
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
#endif`,jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Ip=`#define PHONG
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
}`,Up=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,Fp=`#define TOON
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
}`,Op=`#define TOON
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
}`,Bp=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:uf,alphahash_pars_fragment:ff,alphamap_fragment:df,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:xf,aomap_pars_fragment:_f,batching_pars_vertex:vf,batching_vertex:Mf,begin_vertex:Sf,beginnormal_vertex:yf,bsdfs:wf,iridescence_fragment:bf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Rf,color_fragment:Pf,color_pars_fragment:Lf,color_pars_vertex:Df,color_vertex:If,common:Uf,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Of,displacementmap_vertex:Bf,emissivemap_fragment:zf,emissivemap_pars_fragment:Hf,colorspace_fragment:kf,colorspace_pars_fragment:Gf,envmap_fragment:Vf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:id,envmap_vertex:Yf,fog_vertex:Zf,fog_pars_vertex:$f,fog_fragment:Jf,fog_pars_fragment:Kf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:td,lights_lambert_pars_fragment:ed,lights_pars_begin:nd,lights_toon_fragment:sd,lights_toon_pars_fragment:rd,lights_phong_fragment:od,lights_phong_pars_fragment:ad,lights_physical_fragment:ld,lights_physical_pars_fragment:cd,lights_fragment_begin:hd,lights_fragment_maps:ud,lights_fragment_end:fd,logdepthbuf_fragment:dd,logdepthbuf_pars_fragment:pd,logdepthbuf_pars_vertex:md,logdepthbuf_vertex:gd,map_fragment:xd,map_pars_fragment:_d,map_particle_fragment:vd,map_particle_pars_fragment:Md,metalnessmap_fragment:Sd,metalnessmap_pars_fragment:yd,morphinstance_vertex:wd,morphcolor_vertex:bd,morphnormal_vertex:Ed,morphtarget_pars_vertex:Td,morphtarget_vertex:Ad,normal_fragment_begin:Cd,normal_fragment_maps:Rd,normal_pars_fragment:Pd,normal_pars_vertex:Ld,normal_vertex:Dd,normalmap_pars_fragment:Id,clearcoat_normal_fragment_begin:Ud,clearcoat_normal_fragment_maps:Nd,clearcoat_pars_fragment:Fd,iridescence_pars_fragment:Od,opaque_fragment:Bd,packing:zd,premultiplied_alpha_fragment:Hd,project_vertex:kd,dithering_fragment:Gd,dithering_pars_fragment:Vd,roughnessmap_fragment:Wd,roughnessmap_pars_fragment:Xd,shadowmap_pars_fragment:qd,shadowmap_pars_vertex:Yd,shadowmap_vertex:Zd,shadowmask_pars_fragment:$d,skinbase_vertex:Jd,skinning_pars_vertex:Kd,skinning_vertex:jd,skinnormal_vertex:Qd,specularmap_fragment:tp,specularmap_pars_fragment:ep,tonemapping_fragment:np,tonemapping_pars_fragment:ip,transmission_fragment:sp,transmission_pars_fragment:rp,uv_pars_fragment:op,uv_pars_vertex:ap,uv_vertex:lp,worldpos_vertex:cp,background_vert:hp,background_frag:up,backgroundCube_vert:fp,backgroundCube_frag:dp,cube_vert:pp,cube_frag:mp,depth_vert:gp,depth_frag:xp,distanceRGBA_vert:_p,distanceRGBA_frag:vp,equirect_vert:Mp,equirect_frag:Sp,linedashed_vert:yp,linedashed_frag:wp,meshbasic_vert:bp,meshbasic_frag:Ep,meshlambert_vert:Tp,meshlambert_frag:Ap,meshmatcap_vert:Cp,meshmatcap_frag:Rp,meshnormal_vert:Pp,meshnormal_frag:Lp,meshphong_vert:Dp,meshphong_frag:Ip,meshphysical_vert:Up,meshphysical_frag:Np,meshtoon_vert:Fp,meshtoon_frag:Op,points_vert:Bp,points_frag:zp,shadow_vert:Hp,shadow_frag:kp,sprite_vert:Gp,sprite_frag:Vp},Ft={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},qn={basic:{uniforms:Sn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Sn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Sn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Sn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Sn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Sn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Sn([Ft.points,Ft.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Sn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Sn([Ft.common,Ft.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Sn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Sn([Ft.sprite,Ft.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:Sn([Ft.common,Ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:Sn([Ft.lights,Ft.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};qn.physical={uniforms:Sn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Pr={r:0,b:0,g:0},Di=new Xn,Wp=new De;function Xp(i,t,e,n,s,r,o){const a=new Vt(0);let l=r===!0?0:1,c,h,f=null,d=0,p=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function x(w){let y=!1;const M=g(w);M===null?u(a,l):M&&M.isColor&&(u(M,1),y=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===ro)?(h===void 0&&(h=new rt(new En(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:bs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(y.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(Di)),h.material.toneMapped=Pe.getTransfer(M.colorSpace)!==Oe,(f!==M||d!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new rt(new Ti(2,2),new ln({name:"BackgroundMaterial",uniforms:bs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Pe.getTransfer(M.colorSpace)!==Oe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function u(w,y){w.getRGB(Pr,uh(i)),n.buffers.color.setClear(Pr.r,Pr.g,Pr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,u(a,l)},render:x,addToRenderList:m}}function qp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(_,R,V,H,k){let W=!1;const B=f(H,V,R);r!==B&&(r=B,c(r.object)),W=p(_,H,V,k),W&&g(_,H,V,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(_,R,V,H),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function f(_,R,V){const H=V.wireframe===!0;let k=n[_.id];k===void 0&&(k={},n[_.id]=k);let W=k[R.id];W===void 0&&(W={},k[R.id]=W);let B=W[H];return B===void 0&&(B=d(l()),W[H]=B),B}function d(_){const R=[],V=[],H=[];for(let k=0;k<e;k++)R[k]=0,V[k]=0,H[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:V,attributeDivisors:H,object:_,attributes:{},index:null}}function p(_,R,V,H){const k=r.attributes,W=R.attributes;let B=0;const tt=V.getAttributes();for(const X in tt)if(tt[X].location>=0){const it=k[X];let gt=W[X];if(gt===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(gt=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(gt=_.instanceColor)),it===void 0||it.attribute!==gt||gt&&it.data!==gt.data)return!0;B++}return r.attributesNum!==B||r.index!==H}function g(_,R,V,H){const k={},W=R.attributes;let B=0;const tt=V.getAttributes();for(const X in tt)if(tt[X].location>=0){let it=W[X];it===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(it=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(it=_.instanceColor));const gt={};gt.attribute=it,it&&it.data&&(gt.data=it.data),k[X]=gt,B++}r.attributes=k,r.attributesNum=B,r.index=H}function x(){const _=r.newAttributes;for(let R=0,V=_.length;R<V;R++)_[R]=0}function m(_){u(_,0)}function u(_,R){const V=r.newAttributes,H=r.enabledAttributes,k=r.attributeDivisors;V[_]=1,H[_]===0&&(i.enableVertexAttribArray(_),H[_]=1),k[_]!==R&&(i.vertexAttribDivisor(_,R),k[_]=R)}function w(){const _=r.newAttributes,R=r.enabledAttributes;for(let V=0,H=R.length;V<H;V++)R[V]!==_[V]&&(i.disableVertexAttribArray(V),R[V]=0)}function y(_,R,V,H,k,W,B){B===!0?i.vertexAttribIPointer(_,R,V,k,W):i.vertexAttribPointer(_,R,V,H,k,W)}function M(_,R,V,H){x();const k=H.attributes,W=V.getAttributes(),B=R.defaultAttributeValues;for(const tt in W){const X=W[tt];if(X.location>=0){let ut=k[tt];if(ut===void 0&&(tt==="instanceMatrix"&&_.instanceMatrix&&(ut=_.instanceMatrix),tt==="instanceColor"&&_.instanceColor&&(ut=_.instanceColor)),ut!==void 0){const it=ut.normalized,gt=ut.itemSize,Xt=t.get(ut);if(Xt===void 0)continue;const te=Xt.buffer,$=Xt.type,_t=Xt.bytesPerElement,Bt=$===i.INT||$===i.UNSIGNED_INT||ut.gpuType===Ja;if(ut.isInterleavedBufferAttribute){const vt=ut.data,$t=vt.stride,re=ut.offset;if(vt.isInstancedInterleavedBuffer){for(let ee=0;ee<X.locationSize;ee++)u(X.location+ee,vt.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ee=0;ee<X.locationSize;ee++)m(X.location+ee);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ee=0;ee<X.locationSize;ee++)y(X.location+ee,gt/X.locationSize,$,it,$t*_t,(re+gt/X.locationSize*ee)*_t,Bt)}else{if(ut.isInstancedBufferAttribute){for(let vt=0;vt<X.locationSize;vt++)u(X.location+vt,ut.meshPerAttribute);_.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let vt=0;vt<X.locationSize;vt++)m(X.location+vt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let vt=0;vt<X.locationSize;vt++)y(X.location+vt,gt/X.locationSize,$,it,gt*_t,gt/X.locationSize*vt*_t,Bt)}}else if(B!==void 0){const it=B[tt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(X.location,it);break;case 3:i.vertexAttrib3fv(X.location,it);break;case 4:i.vertexAttrib4fv(X.location,it);break;default:i.vertexAttrib1fv(X.location,it)}}}}w()}function U(){L();for(const _ in n){const R=n[_];for(const V in R){const H=R[V];for(const k in H)h(H[k].object),delete H[k];delete R[V]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const R=n[_.id];for(const V in R){const H=R[V];for(const k in H)h(H[k].object),delete H[k];delete R[V]}delete n[_.id]}function A(_){for(const R in n){const V=n[R];if(V[_.id]===void 0)continue;const H=V[_.id];for(const k in H)h(H[k].object),delete H[k];delete V[_.id]}}function L(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Yp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,n,1)}function l(c,h,f,d){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==jn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==$n&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:U,maxSamples:T}}function $p(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Si,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){const g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:n,y=w*4;let M=u.clippingState||null;l.value=M,M=h(g,d,y,p);for(let U=0;U!==y;++U)M[U]=e[U];u.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,g){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const u=p+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<u)&&(m=new Float32Array(u));for(let y=0,M=p;y!==x;++y,M+=4)o.copy(f[y]).applyMatrix4(w,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Jp(i){let t=new WeakMap;function e(o,a){return a===ha?o.mapping=Ms:a===ua&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ha||a===ua)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new af(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class cr extends fh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const hs=4,Xl=[.125,.215,.35,.446,.526,.582],Bi=20,Bo=new cr,ql=new Vt;let zo=null,Ho=0,ko=0,Go=!1;const Fi=(1+Math.sqrt(5))/2,os=1/Fi,Yl=[new D(-Fi,os,0),new D(Fi,os,0),new D(-os,0,Fi),new D(os,0,Fi),new D(0,Fi,-os),new D(0,Fi,os),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class za{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){zo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zo,Ho,ko),this._renderer.xr.enabled=Go,t.scissorTest=!1,Lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Jn,format:Nn,colorSpace:Cs,depthBuffer:!1},s=Zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(r)),this._blurMaterial=jp(r,t,e)}return s}_compileMaterial(t){const e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,Bo)}_sceneToCubeUV(t,e,n,s){const a=new Pn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(ql),h.toneMapping=bi,h.autoClear=!1;const p=new ze({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),g=new rt(new En,p);let x=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(ql),x=!0);for(let u=0;u<6;u++){const w=u%3;w===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):w===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));const y=this._cubeSize;Lr(s,w*y,u>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ms||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Lr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Bo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yl[(s-r-1)%Yl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new rt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);const u=[];let w=0;for(let A=0;A<Bi;++A){const L=A/x,b=Math.exp(-L*L/2);u.push(b),A===0?w+=b:A<m&&(w+=2*b)}for(let A=0;A<u.length;A++)u[A]=u[A]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const M=this._sizeLods[s],U=3*M*(s>y-hs?s-y+hs:0),T=4*(this._cubeSize-M);Lr(e,U,T,3*M,2*M),l.setRenderTarget(e),l.render(f,Bo)}}function Kp(i){const t=[],e=[],n=[];let s=i;const r=i-hs+1+Xl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-hs?l=Xl[o-i+hs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,x=3,m=2,u=1,w=new Float32Array(x*g*p),y=new Float32Array(m*g*p),M=new Float32Array(u*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,L=T>2?0:-1,b=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];w.set(b,x*g*T),y.set(d,m*g*T);const _=[T,T,T,T,T,T];M.set(_,u*g*T)}const U=new xn;U.setAttribute("position",new Wn(w,x)),U.setAttribute("uv",new Wn(y,m)),U.setAttribute("faceIndex",new Wn(M,u)),t.push(U),s>hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zl(i,t,e){const n=new Ln(i,t,e);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function jp(i,t,e){const n=new Float32Array(Bi),s=new D(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ol(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function $l(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Jl(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function ol(){return`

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
	`}function Qp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ha||l===ua,h=l===Ms||l===Ss;if(c||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new za(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new za(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function t0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function e0(i,t,e,n){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,u=x.length;m<u;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const p=f.morphAttributes;for(const g in p){const x=p[g];for(let m=0,u=x.length;m<u;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(f){const d=[],p=f.index,g=f.attributes.position;let x=0;if(p!==null){const w=p.array;x=p.version;for(let y=0,M=w.length;y<M;y+=3){const U=w[y+0],T=w[y+1],A=w[y+2];d.push(U,T,T,A,A,U)}}else if(g!==void 0){const w=g.array;x=g.version;for(let y=0,M=w.length/3-1;y<M;y+=3){const U=y+0,T=y+1,A=y+2;d.push(U,T,T,A,A,U)}}else return;const m=new(ih(d)?hh:ch)(d,1);m.version=x;const u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){const d=r.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function n0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function f(d,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/o,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let u=0;for(let w=0;w<g;w++)u+=p[w]*x[w];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function i0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s0(i,t,e){const n=new WeakMap,s=new He;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let _=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var p=_;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let U=a.attributes.position.count*M,T=1;U>t.maxTextureSize&&(T=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const A=new Float32Array(U*T*4*f),L=new rh(A,U,T,f);L.type=$n,L.needsUpdate=!0;const b=M*4;for(let R=0;R<f;R++){const V=u[R],H=w[R],k=y[R],W=U*T*4*R;for(let B=0;B<V.count;B++){const tt=B*b;g===!0&&(s.fromBufferAttribute(V,B),A[W+tt+0]=s.x,A[W+tt+1]=s.y,A[W+tt+2]=s.z,A[W+tt+3]=0),x===!0&&(s.fromBufferAttribute(H,B),A[W+tt+4]=s.x,A[W+tt+5]=s.y,A[W+tt+6]=s.z,A[W+tt+7]=0),m===!0&&(s.fromBufferAttribute(k,B),A[W+tt+8]=s.x,A[W+tt+9]=s.y,A[W+tt+10]=s.z,A[W+tt+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:L,size:new Et(U,T)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function r0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class mh extends gn{constructor(t,e,n,s,r,o,a,l,c,h=gs){if(h!==gs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gs&&(n=Gi),n===void 0&&h===ws&&(n=ys),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const gh=new gn,Kl=new mh(1,1),xh=new rh,_h=new Xu,vh=new dh,jl=[],Ql=[],tc=new Float32Array(16),ec=new Float32Array(9),nc=new Float32Array(4);function Ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=jl[s];if(r===void 0&&(r=new Float32Array(s),jl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ao(i,t){let e=Ql[t];e===void 0&&(e=new Int32Array(t),Ql[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function a0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function c0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function h0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;nc.set(n),i.uniformMatrix2fv(this.addr,!1,nc),rn(e,n)}}function u0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;ec.set(n),i.uniformMatrix3fv(this.addr,!1,ec),rn(e,n)}}function f0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;tc.set(n),i.uniformMatrix4fv(this.addr,!1,tc),rn(e,n)}}function d0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function p0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function g0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function x0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function S0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=nh,r=Kl):r=gh,e.setTexture2D(t||r,s)}function y0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_h,s)}function w0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||vh,s)}function b0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xh,s)}function E0(i){switch(i){case 5126:return o0;case 35664:return a0;case 35665:return l0;case 35666:return c0;case 35674:return h0;case 35675:return u0;case 35676:return f0;case 5124:case 35670:return d0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return x0;case 36294:return _0;case 36295:return v0;case 36296:return M0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return y0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return b0}}function T0(i,t){i.uniform1fv(this.addr,t)}function A0(i,t){const e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function C0(i,t){const e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function R0(i,t){const e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function P0(i,t){const e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L0(i,t){const e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D0(i,t){const e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I0(i,t){i.uniform1iv(this.addr,t)}function U0(i,t){i.uniform2iv(this.addr,t)}function N0(i,t){i.uniform3iv(this.addr,t)}function F0(i,t){i.uniform4iv(this.addr,t)}function O0(i,t){i.uniform1uiv(this.addr,t)}function B0(i,t){i.uniform2uiv(this.addr,t)}function z0(i,t){i.uniform3uiv(this.addr,t)}function H0(i,t){i.uniform4uiv(this.addr,t)}function k0(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gh,r[o])}function G0(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_h,r[o])}function V0(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vh,r[o])}function W0(i,t,e){const n=this.cache,s=t.length,r=ao(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xh,r[o])}function X0(i){switch(i){case 5126:return T0;case 35664:return A0;case 35665:return C0;case 35666:return R0;case 35674:return P0;case 35675:return L0;case 35676:return D0;case 5124:case 35670:return I0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return W0}}class q0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E0(e.type)}}class Y0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X0(e.type)}}class Z0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Vo=/(\w+)(\])?(\[|\.)?/g;function ic(i,t){i.seq.push(t),i.map[t.id]=t}function $0(i,t,e){const n=i.name,s=n.length;for(Vo.lastIndex=0;;){const r=Vo.exec(n),o=Vo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ic(e,c===void 0?new q0(a,i,t):new Y0(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Z0(a),ic(e,f)),e=f}}}class Yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function sc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const J0=37297;let K0=0;function j0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const rc=new ve;function Q0(i){Pe._getMatrix(rc,Pe.workingColorSpace,i);const t=`mat3( ${rc.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function oc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+j0(i.getShaderSource(t),o)}else return s}function tm(i,t){const e=Q0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function em(i,t){let e;switch(t){case kc:e="Linear";break;case Gc:e="Reinhard";break;case Vc:e="Cineon";break;case $a:e="ACESFilmic";break;case Wc:e="AgX";break;case Xc:e="Neutral";break;case cu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Dr=new D;function nm(){Pe.getLuminanceCoefficients(Dr);const i=Dr.x.toFixed(4),t=Dr.y.toFixed(4),e=Dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function im(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function sm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ys(i){return i!==""}function ac(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const om=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ha(i){return i.replace(om,lm)}const am=new Map;function lm(i,t){let e=Me[t];if(e===void 0){const n=am.get(t);if(n!==void 0)e=Me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ha(e)}const cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(i){return i.replace(cm,hm)}function hm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function um(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ya?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function fm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Ss:t="ENVMAP_TYPE_CUBE";break;case ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ss:t="ENVMAP_MODE_REFRACTION";break}return t}function pm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Za:t="ENVMAP_BLENDING_MULTIPLY";break;case au:t="ENVMAP_BLENDING_MIX";break;case lu:t="ENVMAP_BLENDING_ADD";break}return t}function mm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function gm(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=um(e),c=fm(e),h=dm(e),f=pm(e),d=mm(e),p=im(e),g=sm(r),x=s.createProgram();let m,u,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),u.length>0&&(u+=`
`)):(m=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),u=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Me.tonemapping_pars_fragment:"",e.toneMapping!==bi?em("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,tm("linearToOutputTexel",e.outputColorSpace),nm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),o=Ha(o),o=ac(o,e),o=lc(o,e),a=Ha(a),a=ac(a,e),a=lc(a,e),o=cc(o),a=cc(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const y=w+m+o,M=w+u+a,U=sc(s,s.VERTEX_SHADER,y),T=sc(s,s.FRAGMENT_SHADER,M);s.attachShader(x,U),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(x).trim(),H=s.getShaderInfoLog(U).trim(),k=s.getShaderInfoLog(T).trim();let W=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,T);else{const tt=oc(s,U,"vertex"),X=oc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+tt+`
`+X)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||k==="")&&(B=!1);B&&(R.diagnostics={runnable:W,programLog:V,vertexShader:{log:H,prefix:m},fragmentShader:{log:k,prefix:u}})}s.deleteShader(U),s.deleteShader(T),L=new Yr(s,x),b=rm(s,x)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,J0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=T,this}let xm=0;class _m{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new vm(t),e.set(t,n)),n}}class vm{constructor(t){this.id=xm++,this.code=t,this.usedTimes=0}}function Mm(i,t,e,n,s,r,o){const a=new ah,l=new _m,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,R,V,H){const k=V.fog,W=H.geometry,B=b.isMeshStandardMaterial?V.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),X=tt&&tt.mapping===ro?tt.image.height:null,ut=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const it=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gt=it!==void 0?it.length:0;let Xt=0;W.morphAttributes.position!==void 0&&(Xt=1),W.morphAttributes.normal!==void 0&&(Xt=2),W.morphAttributes.color!==void 0&&(Xt=3);let te,$,_t,Bt;if(ut){const me=qn[ut];te=me.vertexShader,$=me.fragmentShader}else te=b.vertexShader,$=b.fragmentShader,l.update(b),_t=l.getVertexShaderID(b),Bt=l.getFragmentShaderID(b);const vt=i.getRenderTarget(),$t=i.state.buffers.depth.getReversed(),re=H.isInstancedMesh===!0,ee=H.isBatchedMesh===!0,fe=!!b.map,j=!!b.matcap,ot=!!tt,C=!!b.aoMap,Ht=!!b.lightMap,ct=!!b.bumpMap,zt=!!b.normalMap,Mt=!!b.displacementMap,qt=!!b.emissiveMap,bt=!!b.metalnessMap,E=!!b.roughnessMap,v=b.anisotropy>0,z=b.clearcoat>0,K=b.dispersion>0,et=b.iridescence>0,J=b.sheen>0,Pt=b.transmission>0,St=v&&!!b.anisotropyMap,Rt=z&&!!b.clearcoatMap,ae=z&&!!b.clearcoatNormalMap,ht=z&&!!b.clearcoatRoughnessMap,Lt=et&&!!b.iridescenceMap,Ot=et&&!!b.iridescenceThicknessMap,Kt=J&&!!b.sheenColorMap,Dt=J&&!!b.sheenRoughnessMap,se=!!b.specularMap,oe=!!b.specularColorMap,Te=!!b.specularIntensityMap,N=Pt&&!!b.transmissionMap,pt=Pt&&!!b.thicknessMap,q=!!b.gradientMap,nt=!!b.alphaMap,At=b.alphaTest>0,yt=!!b.alphaHash,ne=!!b.extensions;let ye=bi;b.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(ye=i.toneMapping);const Ne={shaderID:ut,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:$,defines:b.defines,customVertexShaderID:_t,customFragmentShaderID:Bt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ee,batchingColor:ee&&H._colorsTexture!==null,instancing:re,instancingColor:re&&H.instanceColor!==null,instancingMorph:re&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Cs,alphaToCoverage:!!b.alphaToCoverage,map:fe,matcap:j,envMap:ot,envMapMode:ot&&tt.mapping,envMapCubeUVHeight:X,aoMap:C,lightMap:Ht,bumpMap:ct,normalMap:zt,displacementMap:d&&Mt,emissiveMap:qt,normalMapObjectSpace:zt&&b.normalMapType===du,normalMapTangentSpace:zt&&b.normalMapType===il,metalnessMap:bt,roughnessMap:E,anisotropy:v,anisotropyMap:St,clearcoat:z,clearcoatMap:Rt,clearcoatNormalMap:ae,clearcoatRoughnessMap:ht,dispersion:K,iridescence:et,iridescenceMap:Lt,iridescenceThicknessMap:Ot,sheen:J,sheenColorMap:Kt,sheenRoughnessMap:Dt,specularMap:se,specularColorMap:oe,specularIntensityMap:Te,transmission:Pt,transmissionMap:N,thicknessMap:pt,gradientMap:q,opaque:b.transparent===!1&&b.blending===ms&&b.alphaToCoverage===!1,alphaMap:nt,alphaTest:At,alphaHash:yt,combine:b.combine,mapUv:fe&&x(b.map.channel),aoMapUv:C&&x(b.aoMap.channel),lightMapUv:Ht&&x(b.lightMap.channel),bumpMapUv:ct&&x(b.bumpMap.channel),normalMapUv:zt&&x(b.normalMap.channel),displacementMapUv:Mt&&x(b.displacementMap.channel),emissiveMapUv:qt&&x(b.emissiveMap.channel),metalnessMapUv:bt&&x(b.metalnessMap.channel),roughnessMapUv:E&&x(b.roughnessMap.channel),anisotropyMapUv:St&&x(b.anisotropyMap.channel),clearcoatMapUv:Rt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(b.sheenRoughnessMap.channel),specularMapUv:se&&x(b.specularMap.channel),specularColorMapUv:oe&&x(b.specularColorMap.channel),specularIntensityMapUv:Te&&x(b.specularIntensityMap.channel),transmissionMapUv:N&&x(b.transmissionMap.channel),thicknessMapUv:pt&&x(b.thicknessMap.channel),alphaMapUv:nt&&x(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(zt||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!W.attributes.uv&&(fe||nt),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:$t,skinning:H.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Xt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:fe&&b.map.isVideoTexture===!0&&Pe.getTransfer(b.map.colorSpace)===Oe,decodeVideoTextureEmissive:qt&&b.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(b.emissiveMap.colorSpace)===Oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===kn,flipSided:b.side===mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ne&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&b.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function u(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)_.push(R),_.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(w(_,b),y(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function w(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function y(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const _=g[b.type];let R;if(_){const V=qn[_];R=ir.clone(V.uniforms)}else R=b.uniforms;return R}function U(b,_){let R;for(let V=0,H=h.length;V<H;V++){const k=h[V];if(k.cacheKey===_){R=k,++R.usedTimes;break}}return R===void 0&&(R=new gm(i,_,b,r),h.push(R)),R}function T(b){if(--b.usedTimes===0){const _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:U,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:L}}function Sm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ym(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,p,g,x,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=x,u.group=m),t++,u}function a(f,d,p,g,x,m){const u=o(f,d,p,g,x,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(f,d,p,g,x,m){const u=o(f,d,p,g,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,d){e.length>1&&e.sort(f||ym),n.length>1&&n.sort(d||uc),s.length>1&&s.sort(d||uc)}function h(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function wm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new fc,i.set(n,[o])):s>=r.length?(o=new fc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function bm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Em(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Tm=0;function Am(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cm(i){const t=new bm,e=Em(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new De,o=new De;function a(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,w=0,y=0,M=0,U=0,T=0,A=0;c.sort(Am);for(let b=0,_=c.length;b<_;b++){const R=c[b],V=R.color,H=R.intensity,k=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=V.r*H,f+=V.g*H,d+=V.b*H;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],H);A++}else if(R.isDirectionalLight){const B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const tt=R.shadow,X=e.get(R);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=R.shadow.matrix,w++}n.directional[p]=B,p++}else if(R.isSpotLight){const B=t.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(V).multiplyScalar(H),B.distance=k,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[x]=B;const tt=R.shadow;if(R.map&&(n.spotLightMap[U]=R.map,U++,tt.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=tt.matrix,R.castShadow){const X=e.get(R);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=W,M++}x++}else if(R.isRectAreaLight){const B=t.get(R);B.color.copy(V).multiplyScalar(H),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=B,m++}else if(R.isPointLight){const B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){const tt=R.shadow,X=e.get(R);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,X.shadowCameraNear=tt.camera.near,X.shadowCameraFar=tt.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=B,g++}else if(R.isHemisphereLight){const B=t.get(R);B.skyColor.copy(R.color).multiplyScalar(H),B.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[u]=B,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==u||L.numDirectionalShadows!==w||L.numPointShadows!==y||L.numSpotShadows!==M||L.numSpotMaps!==U||L.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+U-T,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=u,L.numDirectionalShadows=w,L.numPointShadows=y,L.numSpotShadows=M,L.numSpotMaps=U,L.numLightProbes=A,n.version=Tm++)}function l(c,h){let f=0,d=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let u=0,w=c.length;u<w;u++){const y=c[u];if(y.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function dc(i){const t=new Cm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Rm(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new dc(i),t.set(s,[a])):r>=o.length?(a=new dc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Pm extends qi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lm extends qi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Im=`uniform sampler2D shadow_pass;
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
}`;function Um(i,t,e){let n=new rl;const s=new Et,r=new Et,o=new He,a=new Pm({depthPacking:fu}),l=new Lm,c={},h=e.maxTextureSize,f={[Ei]:mn,[mn]:Ei,[kn]:kn},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Dm,fragmentShader:Im}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new xn;g.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ya;let u=this.type;this.render=function(T,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),V=i.state;V.setBlending(li),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const H=u!==ri&&this.type===ri,k=u===ri&&this.type!==ri;for(let W=0,B=T.length;W<B;W++){const tt=T[W],X=tt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const ut=X.getFrameExtents();if(s.multiply(ut),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,X.mapSize.y=r.y)),X.map===null||H===!0||k===!0){const gt=this.type!==ri?{minFilter:Ke,magFilter:Ke}:{};X.map!==null&&X.map.dispose(),X.map=new Ln(s.x,s.y,gt),X.map.texture.name=tt.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const it=X.getViewportCount();for(let gt=0;gt<it;gt++){const Xt=X.getViewport(gt);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),V.viewport(o),X.updateMatrices(tt,gt),n=X.getFrustum(),M(A,L,X.camera,tt,this.type)}X.isPointLightShadow!==!0&&this.type===ri&&w(X,L),X.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(b,_,R)};function w(T,A){const L=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ln(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,L,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,L,p,x,null)}function y(T,A,L,b){let _=null;const R=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)_=R;else if(_=L.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const V=_.uuid,H=A.uuid;let k=c[V];k===void 0&&(k={},c[V]=k);let W=k[H];W===void 0&&(W=_.clone(),k[H]=W,A.addEventListener("dispose",U)),_=W}if(_.visible=A.visible,_.wireframe=A.wireframe,b===ri?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:f[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const V=i.properties.get(_);V.light=L}return _}function M(T,A,L,b,_){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===ri)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const H=t.update(T),k=T.material;if(Array.isArray(k)){const W=H.groups;for(let B=0,tt=W.length;B<tt;B++){const X=W[B],ut=k[X.materialIndex];if(ut&&ut.visible){const it=y(T,ut,b,_);T.onBeforeShadow(i,T,A,L,H,it,X),i.renderBufferDirect(L,null,H,it,T,X),T.onAfterShadow(i,T,A,L,H,it,X)}}}else if(k.visible){const W=y(T,k,b,_);T.onBeforeShadow(i,T,A,L,H,W,null),i.renderBufferDirect(L,null,H,W,T,null),T.onAfterShadow(i,T,A,L,H,W,null)}}const V=T.children;for(let H=0,k=V.length;H<k;H++)M(V[H],A,L,b,_)}function U(T){T.target.removeEventListener("dispose",U);for(const L in c){const b=c[L],_=T.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const Nm={[ia]:sa,[ra]:la,[oa]:ca,[vs]:aa,[sa]:ia,[la]:ra,[ca]:oa,[aa]:vs};function Fm(i,t){function e(){let N=!1;const pt=new He;let q=null;const nt=new He(0,0,0,0);return{setMask:function(At){q!==At&&!N&&(i.colorMask(At,At,At,At),q=At)},setLocked:function(At){N=At},setClear:function(At,yt,ne,ye,Ne){Ne===!0&&(At*=ye,yt*=ye,ne*=ye),pt.set(At,yt,ne,ye),nt.equals(pt)===!1&&(i.clearColor(At,yt,ne,ye),nt.copy(pt))},reset:function(){N=!1,q=null,nt.set(-1,0,0,0)}}}function n(){let N=!1,pt=!1,q=null,nt=null,At=null;return{setReversed:function(yt){if(pt!==yt){const ne=t.get("EXT_clip_control");pt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);const ye=At;At=null,this.setClear(ye)}pt=yt},getReversed:function(){return pt},setTest:function(yt){yt?vt(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(yt){q!==yt&&!N&&(i.depthMask(yt),q=yt)},setFunc:function(yt){if(pt&&(yt=Nm[yt]),nt!==yt){switch(yt){case ia:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case ra:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case la:i.depthFunc(i.GREATER);break;case ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=yt}},setLocked:function(yt){N=yt},setClear:function(yt){At!==yt&&(pt&&(yt=1-yt),i.clearDepth(yt),At=yt)},reset:function(){N=!1,q=null,nt=null,At=null,pt=!1}}}function s(){let N=!1,pt=null,q=null,nt=null,At=null,yt=null,ne=null,ye=null,Ne=null;return{setTest:function(me){N||(me?vt(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(me){pt!==me&&!N&&(i.stencilMask(me),pt=me)},setFunc:function(me,ke,Ye){(q!==me||nt!==ke||At!==Ye)&&(i.stencilFunc(me,ke,Ye),q=me,nt=ke,At=Ye)},setOp:function(me,ke,Ye){(yt!==me||ne!==ke||ye!==Ye)&&(i.stencilOp(me,ke,Ye),yt=me,ne=ke,ye=Ye)},setLocked:function(me){N=me},setClear:function(me){Ne!==me&&(i.clearStencil(me),Ne=me)},reset:function(){N=!1,pt=null,q=null,nt=null,At=null,yt=null,ne=null,ye=null,Ne=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,u=null,w=null,y=null,M=null,U=null,T=null,A=new Vt(0,0,0),L=0,b=!1,_=null,R=null,V=null,H=null,k=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,tt=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=tt>=2);let ut=null,it={};const gt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),te=new He().fromArray(gt),$=new He().fromArray(Xt);function _t(N,pt,q,nt){const At=new Uint8Array(4),yt=i.createTexture();i.bindTexture(N,yt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<q;ne++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(pt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return yt}const Bt={};Bt[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(i.DEPTH_TEST),o.setFunc(vs),ct(!1),zt(_l),vt(i.CULL_FACE),C(li);function vt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function $t(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function re(N,pt){return f[N]!==pt?(i.bindFramebuffer(N,pt),f[N]=pt,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function ee(N,pt){let q=p,nt=!1;if(N){q=d.get(pt),q===void 0&&(q=[],d.set(pt,q));const At=N.textures;if(q.length!==At.length||q[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,ne=At.length;yt<ne;yt++)q[yt]=i.COLOR_ATTACHMENT0+yt;q.length=At.length,nt=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,nt=!0);nt&&i.drawBuffers(q)}function fe(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const j={[Oi]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};j[qh]=i.MIN,j[Yh]=i.MAX;const ot={[Zh]:i.ZERO,[$h]:i.ONE,[Jh]:i.SRC_COLOR,[ea]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[tu]:i.DST_COLOR,[jh]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[eu]:i.ONE_MINUS_DST_COLOR,[Qh]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[su]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[ou]:i.ONE_MINUS_CONSTANT_ALPHA};function C(N,pt,q,nt,At,yt,ne,ye,Ne,me){if(N===li){x===!0&&($t(i.BLEND),x=!1);return}if(x===!1&&(vt(i.BLEND),x=!0),N!==Vh){if(N!==m||me!==b){if((u!==Oi||M!==Oi)&&(i.blendEquation(i.FUNC_ADD),u=Oi,M=Oi),me)switch(N){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFunc(i.ONE,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,y=null,U=null,T=null,A.set(0,0,0),L=0,m=N,b=me}return}At=At||pt,yt=yt||q,ne=ne||nt,(pt!==u||At!==M)&&(i.blendEquationSeparate(j[pt],j[At]),u=pt,M=At),(q!==w||nt!==y||yt!==U||ne!==T)&&(i.blendFuncSeparate(ot[q],ot[nt],ot[yt],ot[ne]),w=q,y=nt,U=yt,T=ne),(ye.equals(A)===!1||Ne!==L)&&(i.blendColor(ye.r,ye.g,ye.b,Ne),A.copy(ye),L=Ne),m=N,b=!1}function Ht(N,pt){N.side===kn?$t(i.CULL_FACE):vt(i.CULL_FACE);let q=N.side===mn;pt&&(q=!q),ct(q),N.blending===ms&&N.transparent===!1?C(li):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const nt=N.stencilWrite;a.setTest(nt),nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),qt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(N){_!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),_=N)}function zt(N){N!==Hh?(vt(i.CULL_FACE),N!==R&&(N===_l?i.cullFace(i.BACK):N===kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),R=N}function Mt(N){N!==V&&(B&&i.lineWidth(N),V=N)}function qt(N,pt,q){N?(vt(i.POLYGON_OFFSET_FILL),(H!==pt||k!==q)&&(i.polygonOffset(pt,q),H=pt,k=q)):$t(i.POLYGON_OFFSET_FILL)}function bt(N){N?vt(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function E(N){N===void 0&&(N=i.TEXTURE0+W-1),ut!==N&&(i.activeTexture(N),ut=N)}function v(N,pt,q){q===void 0&&(ut===null?q=i.TEXTURE0+W-1:q=ut);let nt=it[q];nt===void 0&&(nt={type:void 0,texture:void 0},it[q]=nt),(nt.type!==N||nt.texture!==pt)&&(ut!==q&&(i.activeTexture(q),ut=q),i.bindTexture(N,pt||Bt[N]),nt.type=N,nt.texture=pt)}function z(){const N=it[ut];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Kt(N){te.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),te.copy(N))}function Dt(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function se(N,pt){let q=c.get(pt);q===void 0&&(q=new WeakMap,c.set(pt,q));let nt=q.get(N);nt===void 0&&(nt=i.getUniformBlockIndex(pt,N.name),q.set(N,nt))}function oe(N,pt){const nt=c.get(pt).get(N);l.get(pt)!==nt&&(i.uniformBlockBinding(pt,nt,N.__bindingPointIndex),l.set(pt,nt))}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,it={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,u=null,w=null,y=null,M=null,U=null,T=null,A=new Vt(0,0,0),L=0,b=!1,_=null,R=null,V=null,H=null,k=null,te.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:$t,bindFramebuffer:re,drawBuffers:ee,useProgram:fe,setBlending:C,setMaterial:Ht,setFlipSided:ct,setCullFace:zt,setLineWidth:Mt,setPolygonOffset:qt,setScissorTest:bt,activeTexture:E,bindTexture:v,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:et,texImage2D:Lt,texImage3D:Ot,updateUBOMapping:se,uniformBlockBinding:oe,texStorage2D:ae,texStorage3D:ht,texSubImage2D:J,texSubImage3D:Pt,compressedTexSubImage2D:St,compressedTexSubImage3D:Rt,scissor:Kt,viewport:Dt,reset:Te}}function pc(i,t,e,n){const s=Om(n);switch(e){case Jc:return i*t;case jc:return i*t;case Qc:return i*t*2;case Qa:return i*t/s.components*s.byteLength;case tl:return i*t/s.components*s.byteLength;case th:return i*t*2/s.components*s.byteLength;case el:return i*t*2/s.components*s.byteLength;case Kc:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case nl:return i*t*4/s.components*s.byteLength;case Gr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:case ga:return Math.max(i,16)*Math.max(t,8)/4;case da:case ma:return Math.max(i,8)*Math.max(t,8)/2;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qr:case Ua:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16;case eh:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Om(i){switch(i){case jn:case Yc:return{byteLength:1,components:1};case er:case Zc:case Jn:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case Gi:case Ja:case $n:return{byteLength:4,components:1};case $c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Bm(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return p?new OffscreenCanvas(E,v):jr("canvas")}function x(E,v,z){let K=1;const et=bt(E);if((et.width>z||et.height>z)&&(K=z/Math.max(et.width,et.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const J=Math.floor(K*et.width),Pt=Math.floor(K*et.height);f===void 0&&(f=g(J,Pt));const St=v?g(J,Pt):f;return St.width=J,St.height=Pt,St.getContext("2d").drawImage(E,0,0,J,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+Pt+")."),St}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function m(E){return E.generateMipmaps}function u(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,v,z,K,et=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J=v;if(v===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),v===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),v===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),v===i.RGBA){const Pt=et?oo:Pe.getTransfer(K);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=Pt===Oe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function M(E,v){let z;return E?v===null||v===Gi||v===ys?z=i.DEPTH24_STENCIL8:v===$n?z=i.DEPTH32F_STENCIL8:v===er&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Gi||v===ys?z=i.DEPTH_COMPONENT24:v===$n?z=i.DEPTH_COMPONENT32F:v===er&&(z=i.DEPTH_COMPONENT16),z}function U(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ke&&E.minFilter!==Zn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function T(E){const v=E.target;v.removeEventListener("dispose",T),L(v),v.isVideoTexture&&h.delete(v)}function A(E){const v=E.target;v.removeEventListener("dispose",A),_(v)}function L(E){const v=n.get(E);if(v.__webglInit===void 0)return;const z=E.source,K=d.get(z);if(K){const et=K[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(E),Object.keys(K).length===0&&d.delete(z)}n.remove(E)}function b(E){const v=n.get(E);i.deleteTexture(v.__webglTexture);const z=E.source,K=d.get(z);delete K[v.__cacheKey],o.memory.textures--}function _(E){const v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let et=0;et<v.__webglFramebuffer[K].length;et++)i.deleteFramebuffer(v.__webglFramebuffer[K][et]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const z=E.textures;for(let K=0,et=z.length;K<et;K++){const J=n.get(z[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(z[K])}n.remove(E)}let R=0;function V(){R=0}function H(){const E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function k(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function W(E,v){const z=n.get(E);if(E.isVideoTexture&&Mt(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){const K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,E,v);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function B(E,v){const z=n.get(E);if(E.version>0&&z.__version!==E.version){$(z,E,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function tt(E,v){const z=n.get(E);if(E.version>0&&z.__version!==E.version){$(z,E,v);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function X(E,v){const z=n.get(E);if(E.version>0&&z.__version!==E.version){_t(z,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}const ut={[tr]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},it={[Ke]:i.NEAREST,[hu]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},gt={[pu]:i.NEVER,[Mu]:i.ALWAYS,[mu]:i.LESS,[nh]:i.LEQUAL,[gu]:i.EQUAL,[vu]:i.GEQUAL,[xu]:i.GREATER,[_u]:i.NOTEQUAL};function Xt(E,v){if(v.type===$n&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Zn||v.magFilter===xo||v.magFilter===fr||v.magFilter===Hi||v.minFilter===Zn||v.minFilter===xo||v.minFilter===fr||v.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ut[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ut[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ut[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,it[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,it[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ke||v.minFilter!==fr&&v.minFilter!==Hi||v.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function te(E,v){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",T));const K=v.source;let et=d.get(K);et===void 0&&(et={},d.set(K,et));const J=k(v);if(J!==E.__cacheKey){et[J]===void 0&&(et[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[J].usedTimes++;const Pt=et[E.__cacheKey];Pt!==void 0&&(et[E.__cacheKey].usedTimes--,Pt.usedTimes===0&&b(v)),E.__cacheKey=J,E.__webglTexture=et[J].texture}return z}function $(E,v,z){let K=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=i.TEXTURE_3D);const et=te(E,v),J=v.source;e.bindTexture(K,E.__webglTexture,i.TEXTURE0+z);const Pt=n.get(J);if(J.version!==Pt.__version||et===!0){e.activeTexture(i.TEXTURE0+z);const St=Pe.getPrimaries(Pe.workingColorSpace),Rt=v.colorSpace===yi?null:Pe.getPrimaries(v.colorSpace),ae=v.colorSpace===yi||St===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ht=x(v.image,!1,s.maxTextureSize);ht=qt(v,ht);const Lt=r.convert(v.format,v.colorSpace),Ot=r.convert(v.type);let Kt=y(v.internalFormat,Lt,Ot,v.colorSpace,v.isVideoTexture);Xt(K,v);let Dt;const se=v.mipmaps,oe=v.isVideoTexture!==!0,Te=Pt.__version===void 0||et===!0,N=J.dataReady,pt=U(v,ht);if(v.isDepthTexture)Kt=M(v.format===ws,v.type),Te&&(oe?e.texStorage2D(i.TEXTURE_2D,1,Kt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Kt,ht.width,ht.height,0,Lt,Ot,null));else if(v.isDataTexture)if(se.length>0){oe&&Te&&e.texStorage2D(i.TEXTURE_2D,pt,Kt,se[0].width,se[0].height);for(let q=0,nt=se.length;q<nt;q++)Dt=se[q],oe?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Dt.width,Dt.height,Lt,Ot,Dt.data):e.texImage2D(i.TEXTURE_2D,q,Kt,Dt.width,Dt.height,0,Lt,Ot,Dt.data);v.generateMipmaps=!1}else oe?(Te&&e.texStorage2D(i.TEXTURE_2D,pt,Kt,ht.width,ht.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,Lt,Ot,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,ht.width,ht.height,0,Lt,Ot,ht.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){oe&&Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Kt,se[0].width,se[0].height,ht.depth);for(let q=0,nt=se.length;q<nt;q++)if(Dt=se[q],v.format!==Nn)if(Lt!==null)if(oe){if(N)if(v.layerUpdates.size>0){const At=pc(Dt.width,Dt.height,v.format,v.type);for(const yt of v.layerUpdates){const ne=Dt.data.subarray(yt*At/Dt.data.BYTES_PER_ELEMENT,(yt+1)*At/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,yt,Dt.width,Dt.height,1,Lt,ne)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Dt.width,Dt.height,ht.depth,Lt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Kt,Dt.width,Dt.height,ht.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Dt.width,Dt.height,ht.depth,Lt,Ot,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Kt,Dt.width,Dt.height,ht.depth,0,Lt,Ot,Dt.data)}else{oe&&Te&&e.texStorage2D(i.TEXTURE_2D,pt,Kt,se[0].width,se[0].height);for(let q=0,nt=se.length;q<nt;q++)Dt=se[q],v.format!==Nn?Lt!==null?oe?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Dt.width,Dt.height,Lt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Kt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Dt.width,Dt.height,Lt,Ot,Dt.data):e.texImage2D(i.TEXTURE_2D,q,Kt,Dt.width,Dt.height,0,Lt,Ot,Dt.data)}else if(v.isDataArrayTexture)if(oe){if(Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Kt,ht.width,ht.height,ht.depth),N)if(v.layerUpdates.size>0){const q=pc(ht.width,ht.height,v.format,v.type);for(const nt of v.layerUpdates){const At=ht.data.subarray(nt*q/ht.data.BYTES_PER_ELEMENT,(nt+1)*q/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ht.width,ht.height,1,Lt,Ot,At)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Lt,Ot,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,ht.width,ht.height,ht.depth,0,Lt,Ot,ht.data);else if(v.isData3DTexture)oe?(Te&&e.texStorage3D(i.TEXTURE_3D,pt,Kt,ht.width,ht.height,ht.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Lt,Ot,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,ht.width,ht.height,ht.depth,0,Lt,Ot,ht.data);else if(v.isFramebufferTexture){if(Te)if(oe)e.texStorage2D(i.TEXTURE_2D,pt,Kt,ht.width,ht.height);else{let q=ht.width,nt=ht.height;for(let At=0;At<pt;At++)e.texImage2D(i.TEXTURE_2D,At,Kt,q,nt,0,Lt,Ot,null),q>>=1,nt>>=1}}else if(se.length>0){if(oe&&Te){const q=bt(se[0]);e.texStorage2D(i.TEXTURE_2D,pt,Kt,q.width,q.height)}for(let q=0,nt=se.length;q<nt;q++)Dt=se[q],oe?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Lt,Ot,Dt):e.texImage2D(i.TEXTURE_2D,q,Kt,Lt,Ot,Dt);v.generateMipmaps=!1}else if(oe){if(Te){const q=bt(ht);e.texStorage2D(i.TEXTURE_2D,pt,Kt,q.width,q.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Ot,ht)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Lt,Ot,ht);m(v)&&u(K),Pt.__version=J.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function _t(E,v,z){if(v.image.length!==6)return;const K=te(E,v),et=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);const J=n.get(et);if(et.version!==J.__version||K===!0){e.activeTexture(i.TEXTURE0+z);const Pt=Pe.getPrimaries(Pe.workingColorSpace),St=v.colorSpace===yi?null:Pe.getPrimaries(v.colorSpace),Rt=v.colorSpace===yi||Pt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const ae=v.isCompressedTexture||v.image[0].isCompressedTexture,ht=v.image[0]&&v.image[0].isDataTexture,Lt=[];for(let nt=0;nt<6;nt++)!ae&&!ht?Lt[nt]=x(v.image[nt],!0,s.maxCubemapSize):Lt[nt]=ht?v.image[nt].image:v.image[nt],Lt[nt]=qt(v,Lt[nt]);const Ot=Lt[0],Kt=r.convert(v.format,v.colorSpace),Dt=r.convert(v.type),se=y(v.internalFormat,Kt,Dt,v.colorSpace),oe=v.isVideoTexture!==!0,Te=J.__version===void 0||K===!0,N=et.dataReady;let pt=U(v,Ot);Xt(i.TEXTURE_CUBE_MAP,v);let q;if(ae){oe&&Te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,se,Ot.width,Ot.height);for(let nt=0;nt<6;nt++){q=Lt[nt].mipmaps;for(let At=0;At<q.length;At++){const yt=q[At];v.format!==Nn?Kt!==null?oe?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,0,0,yt.width,yt.height,Kt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,se,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,0,0,yt.width,yt.height,Kt,Dt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,se,yt.width,yt.height,0,Kt,Dt,yt.data)}}}else{if(q=v.mipmaps,oe&&Te){q.length>0&&pt++;const nt=bt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,se,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ht){oe?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Lt[nt].width,Lt[nt].height,Kt,Dt,Lt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,se,Lt[nt].width,Lt[nt].height,0,Kt,Dt,Lt[nt].data);for(let At=0;At<q.length;At++){const ne=q[At].image[nt].image;oe?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,0,0,ne.width,ne.height,Kt,Dt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,se,ne.width,ne.height,0,Kt,Dt,ne.data)}}else{oe?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Kt,Dt,Lt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,se,Kt,Dt,Lt[nt]);for(let At=0;At<q.length;At++){const yt=q[At];oe?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,0,0,Kt,Dt,yt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,se,Kt,Dt,yt.image[nt])}}}m(v)&&u(i.TEXTURE_CUBE_MAP),J.__version=et.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Bt(E,v,z,K,et,J){const Pt=r.convert(z.format,z.colorSpace),St=r.convert(z.type),Rt=y(z.internalFormat,Pt,St,z.colorSpace),ae=n.get(v),ht=n.get(z);if(ht.__renderTarget=v,!ae.__hasExternalTextures){const Lt=Math.max(1,v.width>>J),Ot=Math.max(1,v.height>>J);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,J,Rt,Lt,Ot,v.depth,0,Pt,St,null):e.texImage2D(et,J,Rt,Lt,Ot,0,Pt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),zt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,et,ht.__webglTexture,0,ct(v)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,et,ht.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(E,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){const K=v.depthTexture,et=K&&K.isDepthTexture?K.type:null,J=M(v.stencilBuffer,et),Pt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=ct(v);zt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,J,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,E)}else{const K=v.textures;for(let et=0;et<K.length;et++){const J=K[et],Pt=r.convert(J.format,J.colorSpace),St=r.convert(J.type),Rt=y(J.internalFormat,Pt,St,J.colorSpace),ae=ct(v);z&&zt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Rt,v.width,v.height):zt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,Rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(v.depthTexture);K.__renderTarget=v,(!K.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);const et=K.__webglTexture,J=ct(v);if(v.depthTexture.format===gs)zt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(v.depthTexture.format===ws)zt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function re(E){const v=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const K=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){const et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",et)};K.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=K}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");$t(v.__webglFramebuffer,E)}else if(z){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=i.createRenderbuffer(),vt(v.__webglDepthbuffer[K],E,!1);else{const et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),vt(v.__webglDepthbuffer,E,!1);else{const K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(E,v,z){const K=n.get(E);v!==void 0&&Bt(K.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&re(E)}function fe(E){const v=E.texture,z=n.get(E),K=n.get(v);E.addEventListener("dispose",A);const et=E.textures,J=E.isWebGLCubeRenderTarget===!0,Pt=et.length>1;if(Pt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=v.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let St=0;St<6;St++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[St]=[];for(let Rt=0;Rt<v.mipmaps.length;Rt++)z.__webglFramebuffer[St][Rt]=i.createFramebuffer()}else z.__webglFramebuffer[St]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let St=0;St<v.mipmaps.length;St++)z.__webglFramebuffer[St]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let St=0,Rt=et.length;St<Rt;St++){const ae=n.get(et[St]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&zt(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let St=0;St<et.length;St++){const Rt=et[St];z.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[St]);const ae=r.convert(Rt.format,Rt.colorSpace),ht=r.convert(Rt.type),Lt=y(Rt.internalFormat,ae,ht,Rt.colorSpace,E.isXRRenderTarget===!0),Ot=ct(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,z.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,v);for(let St=0;St<6;St++)if(v.mipmaps&&v.mipmaps.length>0)for(let Rt=0;Rt<v.mipmaps.length;Rt++)Bt(z.__webglFramebuffer[St][Rt],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Rt);else Bt(z.__webglFramebuffer[St],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(v)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let St=0,Rt=et.length;St<Rt;St++){const ae=et[St],ht=n.get(ae);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),Xt(i.TEXTURE_2D,ae),Bt(z.__webglFramebuffer,E,ae,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),m(ae)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(St=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,K.__webglTexture),Xt(St,v),v.mipmaps&&v.mipmaps.length>0)for(let Rt=0;Rt<v.mipmaps.length;Rt++)Bt(z.__webglFramebuffer[Rt],E,v,i.COLOR_ATTACHMENT0,St,Rt);else Bt(z.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,St,0);m(v)&&u(St),e.unbindTexture()}E.depthBuffer&&re(E)}function j(E){const v=E.textures;for(let z=0,K=v.length;z<K;z++){const et=v[z];if(m(et)){const J=w(E),Pt=n.get(et).__webglTexture;e.bindTexture(J,Pt),u(J),e.unbindTexture()}}}const ot=[],C=[];function Ht(E){if(E.samples>0){if(zt(E)===!1){const v=E.textures,z=E.width,K=E.height;let et=i.COLOR_BUFFER_BIT;const J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(E),St=v.length>1;if(St)for(let Rt=0;Rt<v.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<v.length;Rt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const ae=n.get(v[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,et,i.NEAREST),l===!0&&(ot.length=0,C.length=0,ot.push(i.COLOR_ATTACHMENT0+Rt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ot.push(J),C.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Rt=0;Rt<v.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const ae=n.get(v[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ct(E){return Math.min(s.maxSamples,E.samples)}function zt(E){const v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Mt(E){const v=o.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function qt(E,v){const z=E.colorSpace,K=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Cs&&z!==yi&&(Pe.getTransfer(z)===Oe?(K!==Nn||et!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function bt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=V,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=tt,this.setTextureCube=X,this.rebindTextures=ee,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=zt}function zm(i,t){function e(n,s=yi){let r;const o=Pe.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===Kc)return i.RGB;if(n===Nn)return i.RGBA;if(n===jc)return i.LUMINANCE;if(n===Qc)return i.LUMINANCE_ALPHA;if(n===gs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Qa)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===th)return i.RG;if(n===el)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===Gr||n===Vr||n===Wr||n===Xr)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===_a||n===va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===_a)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ma||n===Sa||n===ya||n===wa||n===ba||n===Ea||n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===La||n===Da||n===Ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wa)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qr||n===Ua||n===Na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qr)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===Fa||n===Oa||n===Ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Hm extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Gt extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}}const km={type:"move"};class Wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(km)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Gm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vm=`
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

}`;class Wm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ln({vertexShader:Gm,fragmentShader:Vm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rt(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xm extends Rs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null;const x=new Wm,m=e.getContextAttributes();let u=null,w=null;const y=[],M=[],U=new Et;let T=null;const A=new Pn;A.viewport=new He;const L=new Pn;L.viewport=new He;const b=[A,L],_=new Hm;let R=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let _t=y[$];return _t===void 0&&(_t=new Wo,y[$]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function($){let _t=y[$];return _t===void 0&&(_t=new Wo,y[$]=_t),_t.getGripSpace()},this.getHand=function($){let _t=y[$];return _t===void 0&&(_t=new Wo,y[$]=_t),_t.getHandSpace()};function H($){const _t=M.indexOf($.inputSource);if(_t===-1)return;const Bt=y[_t];Bt!==void 0&&(Bt.update($.inputSource,$.frame,c||o),Bt.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let $=0;$<y.length;$++){const _t=M[$];_t!==null&&(M[$]=null,y[$].disconnect(_t))}R=null,V=null,x.reset(),t.setRenderTarget(u),p=null,d=null,f=null,s=null,w=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Ln(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let _t=null,Bt=null,vt=null;m.depth&&(vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=m.stencil?ws:gs,Bt=m.stencil?ys:Gi);const $t={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer($t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Ln(d.textureWidth,d.textureHeight,{format:Nn,type:jn,depthTexture:new mh(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W($){for(let _t=0;_t<$.removed.length;_t++){const Bt=$.removed[_t],vt=M.indexOf(Bt);vt>=0&&(M[vt]=null,y[vt].disconnect(Bt))}for(let _t=0;_t<$.added.length;_t++){const Bt=$.added[_t];let vt=M.indexOf(Bt);if(vt===-1){for(let re=0;re<y.length;re++)if(re>=M.length){M.push(Bt),vt=re;break}else if(M[re]===null){M[re]=Bt,vt=re;break}if(vt===-1)break}const $t=y[vt];$t&&$t.connect(Bt)}}const B=new D,tt=new D;function X($,_t,Bt){B.setFromMatrixPosition(_t.matrixWorld),tt.setFromMatrixPosition(Bt.matrixWorld);const vt=B.distanceTo(tt),$t=_t.projectionMatrix.elements,re=Bt.projectionMatrix.elements,ee=$t[14]/($t[10]-1),fe=$t[14]/($t[10]+1),j=($t[9]+1)/$t[5],ot=($t[9]-1)/$t[5],C=($t[8]-1)/$t[0],Ht=(re[8]+1)/re[0],ct=ee*C,zt=ee*Ht,Mt=vt/(-C+Ht),qt=Mt*-C;if(_t.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qt),$.translateZ(Mt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),$t[10]===-1)$.projectionMatrix.copy(_t.projectionMatrix),$.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{const bt=ee+Mt,E=fe+Mt,v=ct-qt,z=zt+(vt-qt),K=j*fe/E*bt,et=ot*fe/E*bt;$.projectionMatrix.makePerspective(v,z,K,et,bt,E),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ut($,_t){_t===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(_t.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let _t=$.near,Bt=$.far;x.texture!==null&&(x.depthNear>0&&(_t=x.depthNear),x.depthFar>0&&(Bt=x.depthFar)),_.near=L.near=A.near=_t,_.far=L.far=A.far=Bt,(R!==_.near||V!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,V=_.far),A.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,_.layers.mask=A.layers.mask|L.layers.mask;const vt=$.parent,$t=_.cameras;ut(_,vt);for(let re=0;re<$t.length;re++)ut($t[re],vt);$t.length===2?X(_,A,L):_.projectionMatrix.copy(A.projectionMatrix),it($,_,vt)};function it($,_t,Bt){Bt===null?$.matrix.copy(_t.matrixWorld):($.matrix.copy(Bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(_t.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(_t.projectionMatrix),$.projectionMatrixInverse.copy(_t.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=nr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let gt=null;function Xt($,_t){if(h=_t.getViewerPose(c||o),g=_t,h!==null){const Bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let vt=!1;Bt.length!==_.cameras.length&&(_.cameras.length=0,vt=!0);for(let re=0;re<Bt.length;re++){const ee=Bt[re];let fe=null;if(p!==null)fe=p.getViewport(ee);else{const ot=f.getViewSubImage(d,ee);fe=ot.viewport,re===0&&(t.setRenderTargetTextures(w,ot.colorTexture,d.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(w))}let j=b[re];j===void 0&&(j=new Pn,j.layers.enable(re),j.viewport=new He,b[re]=j),j.matrix.fromArray(ee.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ee.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(fe.x,fe.y,fe.width,fe.height),re===0&&(_.matrix.copy(j.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),vt===!0&&_.cameras.push(j)}const $t=s.enabledFeatures;if($t&&$t.includes("depth-sensing")){const re=f.getDepthInformation(Bt[0]);re&&re.isValid&&re.texture&&x.init(t,re,s.renderState)}}for(let Bt=0;Bt<y.length;Bt++){const vt=M[Bt],$t=y[Bt];vt!==null&&$t!==void 0&&$t.update(vt,_t,c||o)}gt&&gt($,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),g=null}const te=new ph;te.setAnimationLoop(Xt),this.setAnimationLoop=function($){gt=$},this.dispose=function(){}}}const Ii=new Xn,qm=new De;function Ym(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,uh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,w,y,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,M)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,w,y):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===mn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===mn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const w=t.get(u),y=w.envMap,M=w.envMapRotation;y&&(m.envMap.value=y,Ii.copy(M),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(qm.makeRotationFromEuler(Ii)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,w,y){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*w,m.scale.value=y*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,w){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===mn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){const w=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zm(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){const M=y.program;n.uniformBlockBinding(w,M)}function c(w,y){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));const U=y.program;n.updateUBOMapping(w,U);const T=t.render.frame;r[w.id]!==T&&(d(w),r[w.id]=T)}function h(w){const y=f();w.__bindingPointIndex=y;const M=i.createBuffer(),U=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,U,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const y=s[w.id],M=w.uniforms,U=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=M.length;T<A;T++){const L=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,_=L.length;b<_;b++){const R=L[b];if(p(R,T,b,U)===!0){const V=R.__offset,H=Array.isArray(R.value)?R.value:[R.value];let k=0;for(let W=0;W<H.length;W++){const B=H[W],tt=x(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,V+k,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,k),k+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,y,M,U){const T=w.value,A=y+"_"+M;if(U[A]===void 0)return typeof T=="number"||typeof T=="boolean"?U[A]=T:U[A]=T.clone(),!0;{const L=U[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return U[A]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(w){const y=w.uniforms;let M=0;const U=16;for(let A=0,L=y.length;A<L;A++){const b=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,R=b.length;_<R;_++){const V=b[_],H=Array.isArray(V.value)?V.value:[V.value];for(let k=0,W=H.length;k<W;k++){const B=H[k],tt=x(B),X=M%U,ut=X%tt.boundary,it=X+ut;M+=ut,it!==0&&U-it<tt.storage&&(M+=U-it),V.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=tt.storage}}}const T=M%U;return T>0&&(M+=U-T),w.__size=M,w.__cache={},this}function x(w){const y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){const y=w.target;y.removeEventListener("dispose",m);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}class $m{constructor(t={}){const{canvas:e=Ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,u=null;const w=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=bi,this.toneMappingExposure=1;const M=this;let U=!1,T=0,A=0,L=null,b=-1,_=null;const R=new He,V=new He;let H=null;const k=new Vt(0);let W=0,B=e.width,tt=e.height,X=1,ut=null,it=null;const gt=new He(0,0,B,tt),Xt=new He(0,0,B,tt);let te=!1;const $=new rl;let _t=!1,Bt=!1;const vt=new De,$t=new De,re=new D,ee=new He,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function ot(){return L===null?X:1}let C=n;function Ht(S,F){return e.getContext(S,F)}try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qa}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",yt,!1),C===null){const F="webgl2";if(C=Ht(F,S),C===null)throw Ht(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ct,zt,Mt,qt,bt,E,v,z,K,et,J,Pt,St,Rt,ae,ht,Lt,Ot,Kt,Dt,se,oe,Te,N;function pt(){ct=new t0(C),ct.init(),oe=new zm(C,ct),zt=new Zp(C,ct,t,oe),Mt=new Fm(C,ct),zt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),qt=new i0(C),bt=new Sm,E=new Bm(C,ct,Mt,bt,zt,oe,qt),v=new Jp(M),z=new Qp(M),K=new hf(C),Te=new qp(C,K),et=new e0(C,K,qt,Te),J=new r0(C,et,K,qt),Kt=new s0(C,zt,E),ht=new $p(bt),Pt=new Mm(M,v,z,ct,zt,Te,ht),St=new Ym(M,bt),Rt=new wm,ae=new Rm(ct),Ot=new Xp(M,v,z,Mt,J,p,l),Lt=new Um(M,J,zt),N=new Zm(C,qt,zt,Mt),Dt=new Yp(C,ct,qt),se=new n0(C,ct,qt),qt.programs=Pt.programs,M.capabilities=zt,M.extensions=ct,M.properties=bt,M.renderLists=Rt,M.shadowMap=Lt,M.state=Mt,M.info=qt}pt();const q=new Xm(M,C);this.xr=q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const S=ct.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ct.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize(B,tt,!1))},this.getSize=function(S){return S.set(B,tt)},this.setSize=function(S,F,P=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,tt=F,e.width=Math.floor(S*X),e.height=Math.floor(F*X),P===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(B*X,tt*X).floor()},this.setDrawingBufferSize=function(S,F,P){B=S,tt=F,X=P,e.width=Math.floor(S*P),e.height=Math.floor(F*P),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(gt)},this.setViewport=function(S,F,P,I){S.isVector4?gt.set(S.x,S.y,S.z,S.w):gt.set(S,F,P,I),Mt.viewport(R.copy(gt).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(Xt)},this.setScissor=function(S,F,P,I){S.isVector4?Xt.set(S.x,S.y,S.z,S.w):Xt.set(S,F,P,I),Mt.scissor(V.copy(Xt).multiplyScalar(X).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(S){Mt.setScissorTest(te=S)},this.setOpaqueSort=function(S){ut=S},this.setTransparentSort=function(S){it=S},this.getClearColor=function(S){return S.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(S=!0,F=!0,P=!0){let I=0;if(S){let O=!1;if(L!==null){const ft=L.texture.format;O=ft===nl||ft===el||ft===tl}if(O){const ft=L.texture.type,wt=ft===jn||ft===Gi||ft===er||ft===ys||ft===Ka||ft===ja,It=Ot.getClearColor(),Nt=Ot.getClearAlpha(),ie=It.r,le=It.g,kt=It.b;wt?(g[0]=ie,g[1]=le,g[2]=kt,g[3]=Nt,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=ie,x[1]=le,x[2]=kt,x[3]=Nt,C.clearBufferiv(C.COLOR,0,x))}else I|=C.COLOR_BUFFER_BIT}F&&(I|=C.DEPTH_BUFFER_BIT),P&&(I|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Rt.dispose(),ae.dispose(),bt.dispose(),v.dispose(),z.dispose(),J.dispose(),Te.dispose(),N.dispose(),Pt.dispose(),q.dispose(),q.removeEventListener("sessionstart",je),q.removeEventListener("sessionend",_n),Ze.stop()};function nt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const S=qt.autoReset,F=Lt.enabled,P=Lt.autoUpdate,I=Lt.needsUpdate,O=Lt.type;pt(),qt.autoReset=S,Lt.enabled=F,Lt.autoUpdate=P,Lt.needsUpdate=I,Lt.type=O}function yt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ne(S){const F=S.target;F.removeEventListener("dispose",ne),ye(F)}function ye(S){Ne(S),bt.remove(S)}function Ne(S){const F=bt.get(S).programs;F!==void 0&&(F.forEach(function(P){Pt.releaseProgram(P)}),S.isShaderMaterial&&Pt.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,P,I,O,ft){F===null&&(F=fe);const wt=O.isMesh&&O.matrixWorld.determinant()<0,It=Be(S,F,P,I,O);Mt.setMaterial(I,wt);let Nt=P.index,ie=1;if(I.wireframe===!0){if(Nt=et.getWireframeAttribute(P),Nt===void 0)return;ie=2}const le=P.drawRange,kt=P.attributes.position;let ue=le.start*ie,Le=(le.start+le.count)*ie;ft!==null&&(ue=Math.max(ue,ft.start*ie),Le=Math.min(Le,(ft.start+ft.count)*ie)),Nt!==null?(ue=Math.max(ue,0),Le=Math.min(Le,Nt.count)):kt!=null&&(ue=Math.max(ue,0),Le=Math.min(Le,kt.count));const G=Le-ue;if(G<0||G===1/0)return;Te.setup(O,I,It,P,Nt);let Zt,dt=Dt;if(Nt!==null&&(Zt=K.get(Nt),dt=se,dt.setIndex(Zt)),O.isMesh)I.wireframe===!0?(Mt.setLineWidth(I.wireframeLinewidth*ot()),dt.setMode(C.LINES)):dt.setMode(C.TRIANGLES);else if(O.isLine){let st=I.linewidth;st===void 0&&(st=1),Mt.setLineWidth(st*ot()),O.isLineSegments?dt.setMode(C.LINES):O.isLineLoop?dt.setMode(C.LINE_LOOP):dt.setMode(C.LINE_STRIP)}else O.isPoints?dt.setMode(C.POINTS):O.isSprite&&dt.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)dt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))dt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const st=O._multiDrawStarts,jt=O._multiDrawCounts,Tt=O._multiDrawCount,Wt=Nt?K.get(Nt).bytesPerElement:1,xe=bt.get(I).currentProgram.getUniforms();for(let be=0;be<Tt;be++)xe.setValue(C,"_gl_DrawID",be),dt.render(st[be]/Wt,jt[be])}else if(O.isInstancedMesh)dt.renderInstances(ue,G,O.count);else if(P.isInstancedBufferGeometry){const st=P._maxInstanceCount!==void 0?P._maxInstanceCount:1/0,jt=Math.min(P.instanceCount,st);dt.renderInstances(ue,G,jt)}else dt.render(ue,G)};function me(S,F,P){S.transparent===!0&&S.side===kn&&S.forceSinglePass===!1?(S.side=mn,S.needsUpdate=!0,ce(S,F,P),S.side=Ei,S.needsUpdate=!0,ce(S,F,P),S.side=kn):ce(S,F,P)}this.compile=function(S,F,P=null){P===null&&(P=S),u=ae.get(P),u.init(F),y.push(u),P.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),S!==P&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights();const I=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ft=O.material;if(ft)if(Array.isArray(ft))for(let wt=0;wt<ft.length;wt++){const It=ft[wt];me(It,P,O),I.add(It)}else me(ft,P,O),I.add(ft)}),y.pop(),u=null,I},this.compileAsync=function(S,F,P=null){const I=this.compile(S,F,P);return new Promise(O=>{function ft(){if(I.forEach(function(wt){bt.get(wt).currentProgram.isReady()&&I.delete(wt)}),I.size===0){O(S);return}setTimeout(ft,10)}ct.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ke=null;function Ye(S){ke&&ke(S)}function je(){Ze.stop()}function _n(){Ze.start()}const Ze=new ph;Ze.setAnimationLoop(Ye),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(S){ke=S,q.setAnimationLoop(S),S===null?Ze.stop():Ze.start()},q.addEventListener("sessionstart",je),q.addEventListener("sessionend",_n),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,F,L),u=ae.get(S,y.length),u.init(F),y.push(u),$t.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$.setFromProjectionMatrix($t),Bt=this.localClippingEnabled,_t=ht.init(this.clippingPlanes,Bt),m=Rt.get(S,w.length),m.init(),w.push(m),q.enabled===!0&&q.isPresenting===!0){const ft=M.xr.getDepthSensingMesh();ft!==null&&Qe(ft,F,-1/0,M.sortObjects)}Qe(S,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ut,it),j=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,j&&Ot.addToRenderList(m,S),this.info.render.frame++,_t===!0&&ht.beginShadows();const P=u.state.shadowsArray;Lt.render(P,S,F),_t===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const I=m.opaque,O=m.transmissive;if(u.setupLights(),F.isArrayCamera){const ft=F.cameras;if(O.length>0)for(let wt=0,It=ft.length;wt<It;wt++){const Nt=ft[wt];mt(I,O,S,Nt)}j&&Ot.render(S);for(let wt=0,It=ft.length;wt<It;wt++){const Nt=ft[wt];Y(m,S,Nt,Nt.viewport)}}else O.length>0&&mt(I,O,S,F),j&&Ot.render(S),Y(m,S,F);L!==null&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(M,S,F),Te.resetDefaultState(),b=-1,_=null,y.pop(),y.length>0?(u=y[y.length-1],_t===!0&&ht.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Qe(S,F,P,I){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)P=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){I&&ee.setFromMatrixPosition(S.matrixWorld).applyMatrix4($t);const wt=J.update(S),It=S.material;It.visible&&m.push(S,wt,It,P,ee.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){const wt=J.update(S),It=S.material;if(I&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ee.copy(S.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ee.copy(wt.boundingSphere.center)),ee.applyMatrix4(S.matrixWorld).applyMatrix4($t)),Array.isArray(It)){const Nt=wt.groups;for(let ie=0,le=Nt.length;ie<le;ie++){const kt=Nt[ie],ue=It[kt.materialIndex];ue&&ue.visible&&m.push(S,wt,ue,P,ee.z,kt)}}else It.visible&&m.push(S,wt,It,P,ee.z,null)}}const ft=S.children;for(let wt=0,It=ft.length;wt<It;wt++)Qe(ft[wt],F,P,I)}function Y(S,F,P,I){const O=S.opaque,ft=S.transmissive,wt=S.transparent;u.setupLightsView(P),_t===!0&&ht.setGlobalState(M.clippingPlanes,P),I&&Mt.viewport(R.copy(I)),O.length>0&&Jt(O,F,P),ft.length>0&&Jt(ft,F,P),wt.length>0&&Jt(wt,F,P),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function mt(S,F,P,I){if((P.isScene===!0?P.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[I.id]===void 0&&(u.state.transmissionRenderTarget[I.id]=new Ln(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Jn:jn,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const ft=u.state.transmissionRenderTarget[I.id],wt=I.viewport||R;ft.setSize(wt.z,wt.w);const It=M.getRenderTarget();M.setRenderTarget(ft),M.getClearColor(k),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),j&&Ot.render(P);const Nt=M.toneMapping;M.toneMapping=bi;const ie=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),u.setupLightsView(I),_t===!0&&ht.setGlobalState(M.clippingPlanes,I),Jt(S,P,I),E.updateMultisampleRenderTarget(ft),E.updateRenderTargetMipmap(ft),ct.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let kt=0,ue=F.length;kt<ue;kt++){const Le=F[kt],G=Le.object,Zt=Le.geometry,dt=Le.material,st=Le.group;if(dt.side===kn&&G.layers.test(I.layers)){const jt=dt.side;dt.side=mn,dt.needsUpdate=!0,Yt(G,P,I,Zt,dt,st),dt.side=jt,dt.needsUpdate=!0,le=!0}}le===!0&&(E.updateMultisampleRenderTarget(ft),E.updateRenderTargetMipmap(ft))}M.setRenderTarget(It),M.setClearColor(k,W),ie!==void 0&&(I.viewport=ie),M.toneMapping=Nt}function Jt(S,F,P){const I=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ft=S.length;O<ft;O++){const wt=S[O],It=wt.object,Nt=wt.geometry,ie=I===null?wt.material:I,le=wt.group;It.layers.test(P.layers)&&Yt(It,F,P,Nt,ie,le)}}function Yt(S,F,P,I,O,ft){S.onBeforeRender(M,F,P,I,O,ft),S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(M,F,P,I,S,ft),O.transparent===!0&&O.side===kn&&O.forceSinglePass===!1?(O.side=mn,O.needsUpdate=!0,M.renderBufferDirect(P,F,I,O,S,ft),O.side=Ei,O.needsUpdate=!0,M.renderBufferDirect(P,F,I,O,S,ft),O.side=kn):M.renderBufferDirect(P,F,I,O,S,ft),S.onAfterRender(M,F,P,I,O,ft)}function ce(S,F,P){F.isScene!==!0&&(F=fe);const I=bt.get(S),O=u.state.lights,ft=u.state.shadowsArray,wt=O.state.version,It=Pt.getParameters(S,O.state,ft,F,P),Nt=Pt.getProgramCacheKey(It);let ie=I.programs;I.environment=S.isMeshStandardMaterial?F.environment:null,I.fog=F.fog,I.envMap=(S.isMeshStandardMaterial?z:v).get(S.envMap||I.environment),I.envMapRotation=I.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,ie===void 0&&(S.addEventListener("dispose",ne),ie=new Map,I.programs=ie);let le=ie.get(Nt);if(le!==void 0){if(I.currentProgram===le&&I.lightsStateVersion===wt)return he(S,It),le}else It.uniforms=Pt.getUniforms(S),S.onBeforeCompile(It,M),le=Pt.acquireProgram(It,Nt),ie.set(Nt,le),I.uniforms=It.uniforms;const kt=I.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(kt.clippingPlanes=ht.uniform),he(S,It),I.needsLights=Ae(S),I.lightsStateVersion=wt,I.needsLights&&(kt.ambientLightColor.value=O.state.ambient,kt.lightProbe.value=O.state.probe,kt.directionalLights.value=O.state.directional,kt.directionalLightShadows.value=O.state.directionalShadow,kt.spotLights.value=O.state.spot,kt.spotLightShadows.value=O.state.spotShadow,kt.rectAreaLights.value=O.state.rectArea,kt.ltc_1.value=O.state.rectAreaLTC1,kt.ltc_2.value=O.state.rectAreaLTC2,kt.pointLights.value=O.state.point,kt.pointLightShadows.value=O.state.pointShadow,kt.hemisphereLights.value=O.state.hemi,kt.directionalShadowMap.value=O.state.directionalShadowMap,kt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,kt.spotShadowMap.value=O.state.spotShadowMap,kt.spotLightMatrix.value=O.state.spotLightMatrix,kt.spotLightMap.value=O.state.spotLightMap,kt.pointShadowMap.value=O.state.pointShadowMap,kt.pointShadowMatrix.value=O.state.pointShadowMatrix),I.currentProgram=le,I.uniformsList=null,le}function ge(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=Yr.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function he(S,F){const P=bt.get(S);P.outputColorSpace=F.outputColorSpace,P.batching=F.batching,P.batchingColor=F.batchingColor,P.instancing=F.instancing,P.instancingColor=F.instancingColor,P.instancingMorph=F.instancingMorph,P.skinning=F.skinning,P.morphTargets=F.morphTargets,P.morphNormals=F.morphNormals,P.morphColors=F.morphColors,P.morphTargetsCount=F.morphTargetsCount,P.numClippingPlanes=F.numClippingPlanes,P.numIntersection=F.numClipIntersection,P.vertexAlphas=F.vertexAlphas,P.vertexTangents=F.vertexTangents,P.toneMapping=F.toneMapping}function Be(S,F,P,I,O){F.isScene!==!0&&(F=fe),E.resetTextureUnits();const ft=F.fog,wt=I.isMeshStandardMaterial?F.environment:null,It=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Cs,Nt=(I.isMeshStandardMaterial?z:v).get(I.envMap||wt),ie=I.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,le=!!P.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),kt=!!P.morphAttributes.position,ue=!!P.morphAttributes.normal,Le=!!P.morphAttributes.color;let G=bi;I.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(G=M.toneMapping);const Zt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,dt=Zt!==void 0?Zt.length:0,st=bt.get(I),jt=u.state.lights;if(_t===!0&&(Bt===!0||S!==_)){const Re=S===_&&I.id===b;ht.setState(I,S,Re)}let Tt=!1;I.version===st.__version?(st.needsLights&&st.lightsStateVersion!==jt.state.version||st.outputColorSpace!==It||O.isBatchedMesh&&st.batching===!1||!O.isBatchedMesh&&st.batching===!0||O.isBatchedMesh&&st.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&st.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&st.instancing===!1||!O.isInstancedMesh&&st.instancing===!0||O.isSkinnedMesh&&st.skinning===!1||!O.isSkinnedMesh&&st.skinning===!0||O.isInstancedMesh&&st.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&st.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&st.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&st.instancingMorph===!1&&O.morphTexture!==null||st.envMap!==Nt||I.fog===!0&&st.fog!==ft||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==ht.numPlanes||st.numIntersection!==ht.numIntersection)||st.vertexAlphas!==ie||st.vertexTangents!==le||st.morphTargets!==kt||st.morphNormals!==ue||st.morphColors!==Le||st.toneMapping!==G||st.morphTargetsCount!==dt)&&(Tt=!0):(Tt=!0,st.__version=I.version);let Wt=st.currentProgram;Tt===!0&&(Wt=ce(I,F,O));let xe=!1,be=!1,Se=!1;const _e=Wt.getUniforms(),Ie=st.uniforms;if(Mt.useProgram(Wt.program)&&(xe=!0,be=!0,Se=!0),I.id!==b&&(b=I.id,be=!0),xe||_!==S){Mt.buffers.depth.getReversed()?(vt.copy(S.projectionMatrix),zu(vt),Hu(vt),_e.setValue(C,"projectionMatrix",vt)):_e.setValue(C,"projectionMatrix",S.projectionMatrix),_e.setValue(C,"viewMatrix",S.matrixWorldInverse);const cn=_e.map.cameraPosition;cn!==void 0&&cn.setValue(C,re.setFromMatrixPosition(S.matrixWorld)),zt.logarithmicDepthBuffer&&_e.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&_e.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),_!==S&&(_=S,be=!0,Se=!0)}if(O.isSkinnedMesh){_e.setOptional(C,O,"bindMatrix"),_e.setOptional(C,O,"bindMatrixInverse");const Re=O.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),_e.setValue(C,"boneTexture",Re.boneTexture,E))}O.isBatchedMesh&&(_e.setOptional(C,O,"batchingTexture"),_e.setValue(C,"batchingTexture",O._matricesTexture,E),_e.setOptional(C,O,"batchingIdTexture"),_e.setValue(C,"batchingIdTexture",O._indirectTexture,E),_e.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&_e.setValue(C,"batchingColorTexture",O._colorsTexture,E));const tn=P.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&Kt.update(O,P,Wt),(be||st.receiveShadow!==O.receiveShadow)&&(st.receiveShadow=O.receiveShadow,_e.setValue(C,"receiveShadow",O.receiveShadow)),I.isMeshGouraudMaterial&&I.envMap!==null&&(Ie.envMap.value=Nt,Ie.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),I.isMeshStandardMaterial&&I.envMap===null&&F.environment!==null&&(Ie.envMapIntensity.value=F.environmentIntensity),be&&(_e.setValue(C,"toneMappingExposure",M.toneMappingExposure),st.needsLights&&we(Ie,Se),ft&&I.fog===!0&&St.refreshFogUniforms(Ie,ft),St.refreshMaterialUniforms(Ie,I,X,tt,u.state.transmissionRenderTarget[S.id]),Yr.upload(C,ge(st),Ie,E)),I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Yr.upload(C,ge(st),Ie,E),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&_e.setValue(C,"center",O.center),_e.setValue(C,"modelViewMatrix",O.modelViewMatrix),_e.setValue(C,"normalMatrix",O.normalMatrix),_e.setValue(C,"modelMatrix",O.matrixWorld),I.isShaderMaterial||I.isRawShaderMaterial){const Re=I.uniformsGroups;for(let cn=0,An=Re.length;cn<An;cn++){const ui=Re[cn];N.update(ui,Wt),N.bind(ui,Wt)}}return Wt}function we(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Ae(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,F,P){bt.get(S.texture).__webglTexture=F,bt.get(S.depthTexture).__webglTexture=P;const I=bt.get(S);I.__hasExternalTextures=!0,I.__autoAllocateDepthBuffer=P===void 0,I.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),I.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){const P=bt.get(S);P.__webglFramebuffer=F,P.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,P=0){L=S,T=F,A=P;let I=!0,O=null,ft=!1,wt=!1;if(S){const Nt=bt.get(S);if(Nt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(C.FRAMEBUFFER,null),I=!1;else if(Nt.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Nt.__hasExternalTextures)E.rebindTextures(S,bt.get(S.texture).__webglTexture,bt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const kt=S.depthTexture;if(Nt.__boundDepthTexture!==kt){if(kt!==null&&bt.has(kt)&&(S.width!==kt.image.width||S.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}const ie=S.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(wt=!0);const le=bt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(le[F])?O=le[F][P]:O=le[F],ft=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?O=bt.get(S).__webglMultisampledFramebuffer:Array.isArray(le)?O=le[P]:O=le,R.copy(S.viewport),V.copy(S.scissor),H=S.scissorTest}else R.copy(gt).multiplyScalar(X).floor(),V.copy(Xt).multiplyScalar(X).floor(),H=te;if(Mt.bindFramebuffer(C.FRAMEBUFFER,O)&&I&&Mt.drawBuffers(S,O),Mt.viewport(R),Mt.scissor(V),Mt.setScissorTest(H),ft){const Nt=bt.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Nt.__webglTexture,P)}else if(wt){const Nt=bt.get(S.texture),ie=F||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Nt.__webglTexture,P||0,ie)}b=-1},this.readRenderTargetPixels=function(S,F,P,I,O,ft,wt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(It=It[wt]),It){Mt.bindFramebuffer(C.FRAMEBUFFER,It);try{const Nt=S.texture,ie=Nt.format,le=Nt.type;if(!zt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-I&&P>=0&&P<=S.height-O&&C.readPixels(F,P,I,O,oe.convert(ie),oe.convert(le),ft)}finally{const Nt=L!==null?bt.get(L).__webglFramebuffer:null;Mt.bindFramebuffer(C.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(S,F,P,I,O,ft,wt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(It=It[wt]),It){const Nt=S.texture,ie=Nt.format,le=Nt.type;if(!zt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-I&&P>=0&&P<=S.height-O){Mt.bindFramebuffer(C.FRAMEBUFFER,It);const kt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,kt),C.bufferData(C.PIXEL_PACK_BUFFER,ft.byteLength,C.STREAM_READ),C.readPixels(F,P,I,O,oe.convert(ie),oe.convert(le),0);const ue=L!==null?bt.get(L).__webglFramebuffer:null;Mt.bindFramebuffer(C.FRAMEBUFFER,ue);const Le=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Bu(C,Le,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,kt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ft),C.deleteBuffer(kt),C.deleteSync(Le),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,P=0){S.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);const I=Math.pow(2,-P),O=Math.floor(S.image.width*I),ft=Math.floor(S.image.height*I),wt=F!==null?F.x:0,It=F!==null?F.y:0;E.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,P,0,0,wt,It,O,ft),Mt.unbindTexture()},this.copyTextureToTexture=function(S,F,P=null,I=null,O=0){S.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),I=arguments[0]||null,S=arguments[1],F=arguments[2],O=arguments[3]||0,P=null);let ft,wt,It,Nt,ie,le,kt,ue,Le;const G=S.isCompressedTexture?S.mipmaps[O]:S.image;P!==null?(ft=P.max.x-P.min.x,wt=P.max.y-P.min.y,It=P.isBox3?P.max.z-P.min.z:1,Nt=P.min.x,ie=P.min.y,le=P.isBox3?P.min.z:0):(ft=G.width,wt=G.height,It=G.depth||1,Nt=0,ie=0,le=0),I!==null?(kt=I.x,ue=I.y,Le=I.z):(kt=0,ue=0,Le=0);const Zt=oe.convert(F.format),dt=oe.convert(F.type);let st;F.isData3DTexture?(E.setTexture3D(F,0),st=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(E.setTexture2DArray(F,0),st=C.TEXTURE_2D_ARRAY):(E.setTexture2D(F,0),st=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const jt=C.getParameter(C.UNPACK_ROW_LENGTH),Tt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Wt=C.getParameter(C.UNPACK_SKIP_PIXELS),xe=C.getParameter(C.UNPACK_SKIP_ROWS),be=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,G.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,G.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Nt),C.pixelStorei(C.UNPACK_SKIP_ROWS,ie),C.pixelStorei(C.UNPACK_SKIP_IMAGES,le);const Se=S.isDataArrayTexture||S.isData3DTexture,_e=F.isDataArrayTexture||F.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const Ie=bt.get(S),tn=bt.get(F),Re=bt.get(Ie.__renderTarget),cn=bt.get(tn.__renderTarget);Mt.bindFramebuffer(C.READ_FRAMEBUFFER,Re.__webglFramebuffer),Mt.bindFramebuffer(C.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let An=0;An<It;An++)Se&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.get(S).__webglTexture,O,le+An),S.isDepthTexture?(_e&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.get(F).__webglTexture,O,Le+An),C.blitFramebuffer(Nt,ie,ft,wt,kt,ue,ft,wt,C.DEPTH_BUFFER_BIT,C.NEAREST)):_e?C.copyTexSubImage3D(st,O,kt,ue,Le+An,Nt,ie,ft,wt):C.copyTexSubImage2D(st,O,kt,ue,Le+An,Nt,ie,ft,wt);Mt.bindFramebuffer(C.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else _e?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(st,O,kt,ue,Le,ft,wt,It,Zt,dt,G.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(st,O,kt,ue,Le,ft,wt,It,Zt,G.data):C.texSubImage3D(st,O,kt,ue,Le,ft,wt,It,Zt,dt,G):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,O,kt,ue,ft,wt,Zt,dt,G.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,O,kt,ue,G.width,G.height,Zt,G.data):C.texSubImage2D(C.TEXTURE_2D,O,kt,ue,ft,wt,Zt,dt,G);C.pixelStorei(C.UNPACK_ROW_LENGTH,jt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Wt),C.pixelStorei(C.UNPACK_SKIP_ROWS,xe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,be),O===0&&F.generateMipmaps&&C.generateMipmap(st),Mt.unbindTexture()},this.copyTextureToTexture3D=function(S,F,P=null,I=null,O=0){return S.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),P=arguments[0]||null,I=arguments[1]||null,S=arguments[2],F=arguments[3],O=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,P,I,O)},this.initRenderTarget=function(S){bt.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),Mt.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,Mt.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}}class al{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new al(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Mh extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Jm extends gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ke,h=Ke,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mc extends Wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const as=new De,gc=new De,Ir=[],xc=new Xi,Km=new De,Gs=new rt,Vs=new Ls;class yn extends rt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Km)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),xc.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(xc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Vs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),gc.multiplyMatrices(n,as),Gs.matrixWorld=gc,Gs.raycast(t,Ir);for(let o=0,a=Ir.length;o<a;o++){const l=Ir[o];l.instanceId=r,l.object=this,e.push(l)}Ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jm(new Float32Array(s*this.count),s,this.count,Qa,$n));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ll extends qi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qr=new D,to=new D,_c=new De,Ws=new oh,Ur=new Ls,Xo=new D,vc=new D;class Sh extends We{constructor(t=new xn,e=new ll){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Qr.fromBufferAttribute(e,s-1),to.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qr.distanceTo(to);t.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,t.ray.intersectsSphere(Ur)===!1)return;_c.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(_c);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){const u=h.getX(x),w=h.getX(x+1),y=Nr(this,t,Ws,l,u,w);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(p),u=Nr(this,t,Ws,l,x,m);u&&e.push(u)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){const u=Nr(this,t,Ws,l,x,x+1);u&&e.push(u)}if(this.isLineLoop){const x=Nr(this,t,Ws,l,g-1,p);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Nr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Qr.fromBufferAttribute(o,s),to.fromBufferAttribute(o,r),e.distanceSqToSegment(Qr,to,Xo,vc)>n)return;Xo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Xo);if(!(l<t.near||l>t.far))return{distance:l,point:vc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class yh extends gn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],o=[],a=new D,l=new De;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(un(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(un(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class cl extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class jm extends cl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,p*=h,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Fr=new D,qo=new hl,Yo=new hl,Zo=new hl;class Qm extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Fr.subVectors(s[0],s[1]).add(s[0]),c=Fr);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),qo.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,x,m),Yo.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,x,m),Zo.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(qo.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Yo.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Zo.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(qo.calc(l),Yo.calc(l),Zo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Mc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function tg(i,t){const e=1-i;return e*e*t}function eg(i,t){return 2*(1-i)*i*t}function ng(i,t){return i*i*t}function Ks(i,t,e,n){return tg(i,t)+eg(i,e)+ng(i,n)}function ig(i,t){const e=1-i;return e*e*e*t}function sg(i,t){const e=1-i;return 3*e*e*i*t}function rg(i,t){return 3*(1-i)*i*i*t}function og(i,t){return i*i*i*t}function js(i,t,e,n,s){return ig(i,t)+sg(i,e)+rg(i,n)+og(i,s)}class wh extends Qn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ag extends Qn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y),js(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bh extends Qn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lg extends Qn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eh extends Qn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,s.x,r.x,o.x),Ks(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cg extends Qn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,s.x,r.x,o.x),Ks(t,s.y,r.y,o.y),Ks(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Th extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Mc(a,l.x,c.x,h.x,f.x),Mc(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Et().fromArray(s))}return this}}var ka=Object.freeze({__proto__:null,ArcCurve:jm,CatmullRomCurve3:Qm,CubicBezierCurve:wh,CubicBezierCurve3:ag,EllipseCurve:cl,LineCurve:bh,LineCurve3:lg,QuadraticBezierCurve:Eh,QuadraticBezierCurve3:cg,SplineCurve:Th});class hg extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ka[s.type]().fromJSON(s))}return this}}class Sc extends hg{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new bh(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Eh(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new wh(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Th(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new cl(t,e,n,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class nn extends xn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],p=[];let g=0;const x=[],m=n/2;let u=0;w(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(p,2));function w(){const M=new D,U=new D;let T=0;const A=(e-t)/n;for(let L=0;L<=r;L++){const b=[],_=L/r,R=_*(e-t)+t;for(let V=0;V<=s;V++){const H=V/s,k=H*l+a,W=Math.sin(k),B=Math.cos(k);U.x=R*W,U.y=-_*n+m,U.z=R*B,f.push(U.x,U.y,U.z),M.set(W,A,B).normalize(),d.push(M.x,M.y,M.z),p.push(H,1-_),b.push(g++)}x.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){const _=x[b][L],R=x[b+1][L],V=x[b+1][L+1],H=x[b][L+1];(t>0||b!==0)&&(h.push(_,R,H),T+=3),(e>0||b!==r-1)&&(h.push(R,V,H),T+=3)}c.addGroup(u,T,0),u+=T}function y(M){const U=g,T=new Et,A=new D;let L=0;const b=M===!0?t:e,_=M===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;const R=g;for(let V=0;V<=s;V++){const k=V/s*l+a,W=Math.cos(k),B=Math.sin(k);A.x=b*B,A.y=m*_,A.z=b*W,f.push(A.x,A.y,A.z),d.push(0,_,0),T.x=W*.5+.5,T.y=B*.5*_+.5,p.push(T.x,T.y),g++}for(let V=0;V<s;V++){const H=U+V,k=R+V;M===!0?h.push(k,k+1,H):h.push(k+1,k,H),L+=3}c.addGroup(u,L,M===!0?1:2),u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class lo extends nn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new lo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sr extends Sc{constructor(t){super(t),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Sc().fromJSON(s))}return this}}const ug={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ah(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,d,p;if(n&&(r=gg(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)f=i[g],d=i[g+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return rr(r,o,e,a,l,p,0),o}};function Ah(i,t,e,n,s){let r,o;if(s===Ag(i,t,e,n)>0)for(r=t;r<e;r+=n)o=yc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=yc(r,i[r],i[r+1],o);return o&&co(o,o.next)&&(ar(o),o=o.next),o}function Vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(co(e,e.next)||qe(e.prev,e,e.next)===0)){if(ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function rr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Sg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?dg(i,n,s,r):fg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ar(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=pg(Vi(i),t,e),rr(i,t,e,n,s,r,2)):o===2&&mg(i,t,e,n,s,r):rr(Vi(i),t,e,n,s,r,1);break}}}function fg(i){const t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=p&&us(s,a,r,l,o,c,g.x,g.y)&&qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dg(i,t,e,n){const s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<f?h<d?h:d:f<d?f:d,x=a>l?a>c?a:c:l>c?l:c,m=h>f?h>d?h:d:f>d?f:d,u=Ga(p,g,t,e,n),w=Ga(x,m,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=u&&M&&M.z<=w;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&us(a,h,l,f,c,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&us(a,h,l,f,c,d,M.x,M.y)&&qe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=u;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&us(a,h,l,f,c,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=w;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&us(a,h,l,f,c,d,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function pg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!co(s,r)&&Ch(s,n,n.next,r)&&or(s,r)&&or(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ar(n),ar(n.next),n=i=r),n=n.next}while(n!==i);return Vi(n)}function mg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bg(o,a)){let l=Rh(o,a);o=Vi(o,o.next),l=Vi(l,l.next),rr(o,t,e,n,s,r,0),rr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gg(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ah(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(wg(c));for(s.sort(xg),r=0;r<s.length;r++)e=_g(s[r],e);return e}function xg(i,t){return i.x-t.x}function _g(i,t){const e=vg(i,t);if(!e)return t;const n=Rh(e,i);return Vi(n,n.next),Vi(e,e.next)}function vg(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&us(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),or(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Mg(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Mg(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function Sg(i,t,e,n){let s=i;do s.z===0&&(s.z=Ga(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yg(s)}function yg(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Ga(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function us(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function bg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Eg(i,t)&&(or(i,t)&&or(t,i)&&Tg(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||co(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function co(i,t){return i.x===t.x&&i.y===t.y}function Ch(i,t,e,n){const s=Br(qe(i,t,e)),r=Br(qe(i,t,n)),o=Br(qe(e,n,i)),a=Br(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&Or(i,e,t)||r===0&&Or(i,n,t)||o===0&&Or(e,i,n)||a===0&&Or(e,t,n))}function Or(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Br(i){return i>0?1:i<0?-1:0}function Eg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ch(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function or(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Tg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Rh(i,t){const e=new Va(i.i,i.x,i.y),n=new Va(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yc(i,t,e,n){const s=new Va(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Va(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ag(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Qs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Qs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];wc(t),bc(n,t);let o=t.length;e.forEach(wc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,bc(n,e[l]);const a=ug.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function wc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Es extends xn{constructor(t=new sr([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const u=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Cg;let y,M=!1,U,T,A,L;u&&(y=u.getSpacedPoints(h),M=!0,d=!1,U=u.computeFrenetFrames(h,!1),T=new D,A=new D,L=new D),d||(m=0,p=0,g=0,x=0);const b=a.extractPoints(c);let _=b.shape;const R=b.holes;if(!Qs.isClockWise(_)){_=_.reverse();for(let j=0,ot=R.length;j<ot;j++){const C=R[j];Qs.isClockWise(C)&&(R[j]=C.reverse())}}const H=Qs.triangulateShape(_,R),k=_;for(let j=0,ot=R.length;j<ot;j++){const C=R[j];_=_.concat(C)}function W(j,ot,C){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ot,C)}const B=_.length,tt=H.length;function X(j,ot,C){let Ht,ct,zt;const Mt=j.x-ot.x,qt=j.y-ot.y,bt=C.x-j.x,E=C.y-j.y,v=Mt*Mt+qt*qt,z=Mt*E-qt*bt;if(Math.abs(z)>Number.EPSILON){const K=Math.sqrt(v),et=Math.sqrt(bt*bt+E*E),J=ot.x-qt/K,Pt=ot.y+Mt/K,St=C.x-E/et,Rt=C.y+bt/et,ae=((St-J)*E-(Rt-Pt)*bt)/(Mt*E-qt*bt);Ht=J+Mt*ae-j.x,ct=Pt+qt*ae-j.y;const ht=Ht*Ht+ct*ct;if(ht<=2)return new Et(Ht,ct);zt=Math.sqrt(ht/2)}else{let K=!1;Mt>Number.EPSILON?bt>Number.EPSILON&&(K=!0):Mt<-Number.EPSILON?bt<-Number.EPSILON&&(K=!0):Math.sign(qt)===Math.sign(E)&&(K=!0),K?(Ht=-qt,ct=Mt,zt=Math.sqrt(v)):(Ht=Mt,ct=qt,zt=Math.sqrt(v/2))}return new Et(Ht/zt,ct/zt)}const ut=[];for(let j=0,ot=k.length,C=ot-1,Ht=j+1;j<ot;j++,C++,Ht++)C===ot&&(C=0),Ht===ot&&(Ht=0),ut[j]=X(k[j],k[C],k[Ht]);const it=[];let gt,Xt=ut.concat();for(let j=0,ot=R.length;j<ot;j++){const C=R[j];gt=[];for(let Ht=0,ct=C.length,zt=ct-1,Mt=Ht+1;Ht<ct;Ht++,zt++,Mt++)zt===ct&&(zt=0),Mt===ct&&(Mt=0),gt[Ht]=X(C[Ht],C[zt],C[Mt]);it.push(gt),Xt=Xt.concat(gt)}for(let j=0;j<m;j++){const ot=j/m,C=p*Math.cos(ot*Math.PI/2),Ht=g*Math.sin(ot*Math.PI/2)+x;for(let ct=0,zt=k.length;ct<zt;ct++){const Mt=W(k[ct],ut[ct],Ht);vt(Mt.x,Mt.y,-C)}for(let ct=0,zt=R.length;ct<zt;ct++){const Mt=R[ct];gt=it[ct];for(let qt=0,bt=Mt.length;qt<bt;qt++){const E=W(Mt[qt],gt[qt],Ht);vt(E.x,E.y,-C)}}}const te=g+x;for(let j=0;j<B;j++){const ot=d?W(_[j],Xt[j],te):_[j];M?(A.copy(U.normals[0]).multiplyScalar(ot.x),T.copy(U.binormals[0]).multiplyScalar(ot.y),L.copy(y[0]).add(A).add(T),vt(L.x,L.y,L.z)):vt(ot.x,ot.y,0)}for(let j=1;j<=h;j++)for(let ot=0;ot<B;ot++){const C=d?W(_[ot],Xt[ot],te):_[ot];M?(A.copy(U.normals[j]).multiplyScalar(C.x),T.copy(U.binormals[j]).multiplyScalar(C.y),L.copy(y[j]).add(A).add(T),vt(L.x,L.y,L.z)):vt(C.x,C.y,f/h*j)}for(let j=m-1;j>=0;j--){const ot=j/m,C=p*Math.cos(ot*Math.PI/2),Ht=g*Math.sin(ot*Math.PI/2)+x;for(let ct=0,zt=k.length;ct<zt;ct++){const Mt=W(k[ct],ut[ct],Ht);vt(Mt.x,Mt.y,f+C)}for(let ct=0,zt=R.length;ct<zt;ct++){const Mt=R[ct];gt=it[ct];for(let qt=0,bt=Mt.length;qt<bt;qt++){const E=W(Mt[qt],gt[qt],Ht);M?vt(E.x,E.y+y[h-1].y,y[h-1].x+C):vt(E.x,E.y,f+C)}}}$(),_t();function $(){const j=s.length/3;if(d){let ot=0,C=B*ot;for(let Ht=0;Ht<tt;Ht++){const ct=H[Ht];$t(ct[2]+C,ct[1]+C,ct[0]+C)}ot=h+m*2,C=B*ot;for(let Ht=0;Ht<tt;Ht++){const ct=H[Ht];$t(ct[0]+C,ct[1]+C,ct[2]+C)}}else{for(let ot=0;ot<tt;ot++){const C=H[ot];$t(C[2],C[1],C[0])}for(let ot=0;ot<tt;ot++){const C=H[ot];$t(C[0]+B*h,C[1]+B*h,C[2]+B*h)}}n.addGroup(j,s.length/3-j,0)}function _t(){const j=s.length/3;let ot=0;Bt(k,ot),ot+=k.length;for(let C=0,Ht=R.length;C<Ht;C++){const ct=R[C];Bt(ct,ot),ot+=ct.length}n.addGroup(j,s.length/3-j,1)}function Bt(j,ot){let C=j.length;for(;--C>=0;){const Ht=C;let ct=C-1;ct<0&&(ct=j.length-1);for(let zt=0,Mt=h+m*2;zt<Mt;zt++){const qt=B*zt,bt=B*(zt+1),E=ot+Ht+qt,v=ot+ct+qt,z=ot+ct+bt,K=ot+Ht+bt;re(E,v,z,K)}}}function vt(j,ot,C){l.push(j),l.push(ot),l.push(C)}function $t(j,ot,C){ee(j),ee(ot),ee(C);const Ht=s.length/3,ct=w.generateTopUV(n,s,Ht-3,Ht-2,Ht-1);fe(ct[0]),fe(ct[1]),fe(ct[2])}function re(j,ot,C,Ht){ee(j),ee(ot),ee(Ht),ee(ot),ee(C),ee(Ht);const ct=s.length/3,zt=w.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);fe(zt[0]),fe(zt[1]),fe(zt[3]),fe(zt[1]),fe(zt[2]),fe(zt[3])}function ee(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function fe(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ka[s.type]().fromJSON(s)),new Es(n,t.options)}}const Cg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],u=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-f),new Et(d,1-g),new Et(x,1-u)]:[new Et(a,1-l),new Et(h,1-f),new Et(p,1-g),new Et(m,1-u)]}};function Rg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ul extends xn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let f=t;const d=(e-t)/s,p=new D,g=new Et;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const u=r+m/n*o;p.x=f*Math.cos(u),p.y=f*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let u=0;u<n;u++){const w=u+m,y=w,M=w+n+1,U=w+n+2,T=w+1;a.push(y,M,T),a.push(M,U,T)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class bn extends xn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new D,d=new D,p=[],g=[],x=[],m=[];for(let u=0;u<=n;u++){const w=[],y=u/n;let M=0;u===0&&o===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let U=0;U<=e;U++){const T=U/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(T+M,1-y),w.push(c++)}h.push(w)}for(let u=0;u<n;u++)for(let w=0;w<e;w++){const y=h[u][w+1],M=h[u][w],U=h[u+1][w],T=h[u+1][w+1];(u!==0||o>0)&&p.push(y,M,T),(u!==n-1||l<Math.PI)&&p.push(M,U,T)}this.setIndex(p),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ho extends xn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new D,f=new D,d=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const x=g/s*r,m=p/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,w=(s+1)*p+g;o.push(x,m,w),o.push(m,u,w)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ho(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Pg extends ln{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Z extends qi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lg extends qi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uo extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Dg extends uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $o=new De,Ec=new D,Tc=new D;class Ph{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ec.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ec),Tc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tc),e.updateMatrixWorld(),$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ac=new De,Xs=new D,Jo=new D;class Ig extends Ph{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Et(4,2),this._viewportCount=6,this._viewports=[new He(2,1,1,1),new He(0,1,1,1),new He(3,1,1,1),new He(1,1,1,1),new He(3,0,1,1),new He(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xs),Jo.copy(n.position),Jo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Jo),n.updateMatrixWorld(),s.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Ac.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac)}}class lr extends uo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ig}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ug extends Ph{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cc extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new Ug}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ng extends uo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Fg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Rc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Rc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qa);const Lh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Is{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Og=new cr(-1,1,1,-1,0,1);class Bg extends xn{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}}const zg=new Bg;class fl{constructor(t){this._mesh=new rt(zg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Og)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Dh extends Is{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ln?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ir.clone(t.uniforms),this.material=new ln({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new fl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Pc extends Is{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Hg extends Is{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class kg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Et);this._width=n.width,this._height=n.height,e=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Jn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dh(Lh),this.copyPass.material.blending=li,this.clock=new Fg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Pc!==void 0&&(o instanceof Pc?n=!0:o instanceof Hg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Gg extends Is{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Vt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Vg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ts extends Is{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new Vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(r,o,{type:Jn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new Ln(r,o,{type:Jn});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new Ln(r,o,{type:Jn});p.texture.name="UnrealBloomPass.v"+f,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=Vg;this.highPassUniforms=ir.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ln({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Et(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Lh;this.copyUniforms=ir.clone(h.uniforms),this.blendMaterial=new ln({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ta,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Vt,this.oldClearAlpha=1,this.basic=new ze,this.fsQuad=new fl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ts.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ln({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ln({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ts.BlurDirectionX=new Et(1,0);Ts.BlurDirectionY=new Et(0,1);const Wg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Xg extends Is{constructor(){super();const t=Wg;this.uniforms=ir.clone(t.uniforms),this.material=new Pg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new fl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Pe.getTransfer(this._outputColorSpace)===Oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class qg extends Mh{constructor(){super();const t=new En;t.deleteAttribute("uv");const e=new Z({side:mn}),n=new Z,s=new lr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new rt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new rt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new rt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new rt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new rt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new rt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const f=new rt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const d=new rt(t,ls(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new rt(t,ls(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new rt(t,ls(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new rt(t,ls(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new rt(t,ls(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const u=new rt(t,ls(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ls(i){const t=new ze;return t.color.setScalar(i),t}function Tn(i,t,e,n=1,s=1){const r=document.createElement("canvas");r.width=i,r.height=t;const o=r.getContext("2d");o.imageSmoothingEnabled=!1,e(o,i,t);const a=new yh(r);return a.magFilter=Ke,a.minFilter=Ke,a.generateMipmaps=!1,a.colorSpace=wn,(n!==1||s!==1)&&(a.wrapS=tr,a.wrapT=tr,a.repeat.set(n,s)),a.needsUpdate=!0,a}function fs(i=6,t=4,e="gold"){const r=i*8+2,o=t*8+2;return Tn(r,o,a=>{a.fillStyle="#241c1a",a.fillRect(0,0,r,o);const l=a.createLinearGradient(0,0,0,o);e==="amber"?(l.addColorStop(0,"#ffd485"),l.addColorStop(.55,"#ffe8aa"),l.addColorStop(1,"#ffbc6b")):e==="soft"?(l.addColorStop(0,"#ffe8b8"),l.addColorStop(.5,"#fff5d4"),l.addColorStop(1,"#ffd98c")):(l.addColorStop(0,"#ffdf96"),l.addColorStop(.45,"#fff4cf"),l.addColorStop(1,"#ffd07d")),a.fillStyle=l,a.fillRect(1,1,r-2,o-2),a.fillStyle="rgba(120, 62, 22, 0.16)",a.fillRect(2,Math.floor(o*.66),Math.floor(r*.34),Math.ceil(o*.32)),a.fillStyle="rgba(130, 72, 26, 0.12)",a.fillRect(Math.floor(r*.62),Math.floor(o*.52),Math.floor(r*.24),Math.ceil(o*.46));for(let c=1;c<o-1;c++)for(let h=1;h<r-1;h++){const f=Math.sin(h*12.9898+c*78.233)*43758.5453,d=f-Math.floor(f);d>.78?(a.fillStyle="rgba(255, 255, 240, 0.14)",a.fillRect(h,c,1,1)):d<.16&&(a.fillStyle="rgba(180, 105, 40, 0.14)",a.fillRect(h,c,1,1))}a.fillStyle="#332520";for(let c=1;c<i;c++){const h=1+c*8;a.fillRect(h,1,c===Math.floor(i/2)?2:1,o-2)}for(let c=1;c<t;c++){const h=1+c*8;a.fillRect(1,h,r-2,1)}})}function Yg(i=4,t=3){const s=i*8+2,r=t*8+2;return Tn(s,r,o=>{o.fillStyle="#181d29",o.fillRect(0,0,s,r);const a=o.createLinearGradient(0,0,s,r);a.addColorStop(0,"#2a374e"),a.addColorStop(.5,"#1d2638"),a.addColorStop(1,"#141a26"),o.fillStyle=a,o.fillRect(1,1,s-2,r-2),o.fillStyle="rgba(145, 180, 225, 0.13)";for(let l=0;l<s;l++)o.fillRect(l,Math.max(1,l%r-2),2,1);o.fillStyle="#141822";for(let l=1;l<i;l++)o.fillRect(1+l*8,1,1,r-2);for(let l=1;l<t;l++)o.fillRect(1,1+l*8,s-2,1)})}function ds(i=4,t=3){return Tn(32,32,(e,n,s)=>{e.fillStyle="#283347",e.fillRect(0,0,n,s);for(let r=0;r<n;r+=4)e.fillStyle="#303d52",e.fillRect(r,0,2,s),e.fillStyle="#242e42",e.fillRect(r+2,0,1,s);for(let r=0;r<s;r+=8)e.fillStyle="rgba(12, 16, 26, 0.22)",e.fillRect(0,r,n,1),e.fillStyle="rgba(130, 160, 210, 0.12)",e.fillRect(0,r+1,n,1)},i,t)}function eo(i=3,t=2){return Tn(48,32,(e,n,s)=>{e.fillStyle="#1d222d",e.fillRect(0,0,n,s);const r=8;for(let o=0;o<s/r;o++){const a=o*r,l=o%2*6;for(let c=-l;c<n;c+=12){const h=Math.sin((c+17)*13.7+o*31.3)*43758.54,f=h-Math.floor(h),d=Math.round(46+f*22);e.fillStyle=`rgb(${d}, ${d+4}, ${d+12})`,e.fillRect(c+1,a+1,10,r-2),e.fillStyle="rgba(170, 195, 225, 0.12)",e.fillRect(c+1,a+1,10,1),f>.78&&(e.fillStyle="rgba(72, 102, 74, 0.28)",e.fillRect(c+2,a+r-3,5,2))}}},i,t)}function ps(i="#6c686d",t=2,e=2){return Tn(32,32,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);for(let o=0;o<r;o++)for(let a=0;a<s;a++){const l=Math.sin(a*19.3+o*47.1)*43758.5453,c=l-Math.floor(l);c>.94?(n.fillStyle="rgba(255, 245, 232, 0.07)",n.fillRect(a,o,1,1)):c<.06&&(n.fillStyle="rgba(15, 18, 28, 0.09)",n.fillRect(a,o,1,1))}},t,e)}function no(i=3,t=2){return Tn(32,32,(e,n,s)=>{e.fillStyle="#2d2628",e.fillRect(0,0,n,s);for(let r=0;r<n;r+=4)e.fillStyle=r%8===0?"#362d2f":"#2f272a",e.fillRect(r,0,3,s),e.fillStyle="#1b1618",e.fillRect(r+3,0,1,s)},i,t)}function Wa(i=4,t=1){return Tn(24,24,(e,n,s)=>{e.fillStyle="#555d6e",e.fillRect(0,0,n,s);for(let r=0;r<n;r+=3)e.fillStyle="#6b7485",e.fillRect(r,0,1,s),e.fillStyle="#3b4252",e.fillRect(r+2,0,1,s)},i,t)}function Zg(){return Tn(24,40,(i,t,e)=>{i.fillStyle="#dce6f2",i.fillRect(0,0,t,e),i.fillStyle="#485f7a",i.fillRect(0,26,t,14),i.fillStyle="#253245",i.fillRect(3,30,14,6),i.fillStyle="#c9413b",i.fillRect(19,27,3,4),i.fillStyle="#ebfaff",i.fillRect(2,3,t-4,21);const n=[["#ff5e5b","#ff8c42","#ffd166","#4cc9f0","#4895ef","#52b788","#e63946","#72efdd"],["#38b6ff","#f72585","#ffbe0b","#80ed99","#ff595e","#4cc9f0","#ff9f1c","#4361ee"],["#52b788","#ff6b6b","#ffd166","#4ea8de","#f15bb5","#00bbf9","#fee440","#9b5de5"]];for(let s=0;s<3;s++){const r=5+s*6;i.fillStyle="#9ec5d6",i.fillRect(3,r+4,t-6,1);for(let o=0;o<8;o++)i.fillStyle=n[s][o],i.fillRect(3+o*2+(o>3?1:0),r,2,3)}i.fillStyle="#8ef0ff",i.fillRect(3,22,t-6,1)})}function Lc(){return Tn(16,24,(i,t,e)=>{i.fillStyle="#d9a441",i.fillRect(0,0,t,e),i.fillStyle="#171920",i.fillRect(2,2,t-4,e-4),i.fillStyle="#f2c864",i.fillRect(5,5,6,2),i.fillRect(7,5,2,13),i.fillRect(4,10,8,2),i.fillRect(5,16,6,2)})}function $g(){return Tn(12,14,(i,t,e)=>{i.fillStyle="#474f5e",i.fillRect(0,0,t,e);const n=i.createLinearGradient(0,2,0,e-2);n.addColorStop(0,"#ffe49e"),n.addColorStop(.55,"#fff5cc"),n.addColorStop(1,"#ff9d3b"),i.fillStyle=n,i.fillRect(2,2,t-4,e-4),i.fillStyle="#3b2d24",i.fillRect(5,2,2,e-4),i.fillRect(2,6,t-4,1)})}function Jg(i=2,t=6){return Tn(32,32,(e,n,s)=>{e.fillStyle="#1c232e",e.fillRect(0,0,n,s);for(let r=0;r<s;r+=8){const o=r/8%2===0?0:6;for(let a=-o;a<n;a+=16){const l=Math.sin((a+5)*17.3+r*31.1)*43758.54,c=l-Math.floor(l),h=Math.round(52+c*20);e.fillStyle=`rgb(${h}, ${h+5}, ${h+12})`,e.fillRect(a+1,r+1,14,6),e.fillStyle="rgba(180, 210, 240, 0.14)",e.fillRect(a+1,r+1,14,1),c>.72&&(e.fillStyle="rgba(72, 110, 74, 0.35)",e.fillRect(a+2,r+5,4,2))}}},i,t)}function Kg(){return Tn(30,14,(i,t,e)=>{i.clearRect(0,0,t,e);const n=[[0,9],[10,10],[21,9]];for(const[s,r]of n){i.fillStyle="#24344d",i.fillRect(s,0,r,e),i.fillStyle="#2e4261",i.fillRect(s+1,1,r-2,e-3),i.fillStyle="#182438",i.fillRect(s,e-2,r,2);const o=s+Math.floor(r/2);i.fillStyle="#ebe3d3",i.fillRect(o-1,4,3,1),i.fillRect(o-2,5,1,3),i.fillRect(o+2,5,1,3),i.fillRect(o-1,8,3,1),i.fillRect(o,6,1,1)}i.fillStyle="#161f30",i.fillRect(0,0,t,2)})}function jg(){return Tn(32,14,(i,t,e)=>{i.fillStyle="#3c4552",i.fillRect(0,0,t,e),i.fillStyle="#ebe5d8",i.fillRect(1,1,t-2,e-2),i.fillStyle="#2f6b4f",i.fillRect(1,8,t-2,3),i.fillStyle="#e8c55a",i.fillRect(14,9,4,1),i.fillStyle="#dce8df",i.fillRect(4,9,3,1),i.fillRect(25,9,3,1),i.fillStyle="#1e242e";for(const n of[8,14,20])i.fillRect(n,3,4,1),i.fillRect(n+1,4,2,3),i.fillRect(n,6,4,1);i.fillStyle="#525b69",i.fillRect(10,12,12,1)})}function Qg(){return Tn(14,22,(i,t,e)=>{i.fillStyle="#2e211b",i.fillRect(0,0,t,e);const n=i.createLinearGradient(0,2,0,e-2);n.addColorStop(0,"#f2d399"),n.addColorStop(.5,"#fae3b4"),n.addColorStop(1,"#e6b873"),i.fillStyle=n,i.fillRect(2,2,t-4,e-4),i.fillStyle="#261b16",i.fillRect(6,4,2,3),i.fillRect(5,8,4,2),i.fillRect(6,11,2,4),i.fillStyle="#b83228",i.fillRect(8,16,2,2)})}const tx=new En(1,1,1);function Zr(i,t,e){const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453123;return n-Math.floor(n)}const Ih={spring:{canopy:{top:16771314,mid:16757711,low:14908837,deep:11883388},canopy_alt:{top:16773366,mid:16762075,low:15437747,deep:12542857},pine:{top:10673001,mid:6465612,low:4225593,deep:2642473},ground:{top:6458448,mid:5405252,low:4548922,deep:3757872}},summer:{canopy:{top:8045138,mid:5017915,low:3107627,deep:1985056},canopy_alt:{top:9752413,mid:6202178,low:3897392,deep:2446372},pine:{top:3045970,mid:1857855,low:1195312,deep:730657},ground:{top:4682558,mid:3825972,low:3101227,deep:2441763}},autumn:{canopy:{top:16743234,mid:14234150,low:10361634,deep:6033433},canopy_alt:{top:16770672,mid:15906354,low:13596703,deep:8535830},pine:{top:4426338,mid:2712390,low:1721651,deep:994081},ground:{top:6909250,mid:5725240,low:4672559,deep:3816999}},winter:{canopy:{top:15791868,mid:13819885,low:9478581,deep:5459026},canopy_alt:{top:15397626,mid:12965350,low:8557736,deep:4998474},pine:{top:15791868,mid:12768486,low:3428180,deep:1649459},ground:{top:14871797,mid:13951469,low:12241369,deep:10399940}}};function Dc(i,t,e,n,s){let r=typeof i=="string"?parseInt(i.replace("#",""),16):i;if(s>0){const o=(Zr(t,e,n)-.5)*2*s,a=Ue.clamp(Math.round((r>>16&255)*(1+o)),0,255),l=Ue.clamp(Math.round((r>>8&255)*(1+o)),0,255),c=Ue.clamp(Math.round((r&255)*(1+o)),0,255);r=a<<16|l<<8|c}return r}class dl{constructor(t=.28){this.s=t,this.map=new Map}set(t,e,n,s,r=.04,o=null,a="mid"){const l=Math.round(t),c=Math.round(e),h=Math.round(n),f=`${l},${c},${h}`,d=Dc(s,l,c,h,r);this.map.set(f,{x:l,y:c,z:h,hex:d,jitter:r,role:o,tier:a})}clear(t,e,n){this.map.delete(`${Math.round(t)},${Math.round(e)},${Math.round(n)}`)}has(t,e,n){return this.map.has(`${Math.round(t)},${Math.round(e)},${Math.round(n)}`)}box(t,e,n,s,r,o,a,l=.04,c=null,h="mid"){const f=Math.min(Math.round(t),Math.round(s)),d=Math.max(Math.round(t),Math.round(s)),p=Math.min(Math.round(e),Math.round(r)),g=Math.max(Math.round(e),Math.round(r)),x=Math.min(Math.round(n),Math.round(o)),m=Math.max(Math.round(n),Math.round(o));for(let u=x;u<=m;u++)for(let w=p;w<=g;w++)for(let y=f;y<=d;y++)this.set(y,w,u,a,l,c,h)}addVoxelTree(t,e,n,s="sakura",r=1,o=1){const a={sakura:{trunk:5058597,barkHi:6504240,top:16770031,mid:16754377,low:14708125,deep:12077946},maple:{trunk:3547676,barkHi:4861992,top:16740413,mid:14235689,low:10887202,deep:7214108},pine:{trunk:3876896,barkHi:5191211,top:3698252,mid:2445884,low:1719600,deep:1190692},summer:{trunk:4863016,barkHi:6177588,top:9224789,mid:6067266,low:4025909,deep:2706728},ginkgo:{trunk:5193010,barkHi:6705218,top:16769126,mid:15907896,low:13931046,deep:10906140}},l=a[s]||a.sakura;if(s==="pine"){const p=Math.round(14*r);for(let g=0;g<p;g++)this.set(t,e+g,n,g%2===0?l.trunk:l.barkHi,.03);for(let g=0;g<6;g++){const x=e+Math.round((4+g*2.1)*r),m=Math.max(1,Math.round((3.4-g*.5)*r));for(let u=-m;u<=m;u++)for(let w=-m;w<=m;w++){const y=Math.hypot(w,u);if(y<=m+.2){const M=y<m*.55?"top":y<m*.85?"mid":"low",U=l[M];this.set(t+w,x,n+u,U,.05,"pine",M),y<=m*.7&&Zr(t+w+o,x,n+u)>.35&&this.set(t+w,x+1,n+u,l.top,.04,"pine","top")}}}this.set(t,e+p,n,l.top,.03,"pine","top"),this.set(t,e+p+1,n,l.top,.03,"pine","top");return}const c=Math.round(6.5*r);this.set(t-1,e,n,l.trunk,.04),this.set(t+1,e,n,l.trunk,.04),this.set(t,e,n+1,l.trunk,.04);for(let p=0;p<c;p++){const g=p>3?Math.round((o%2===0?1:-1)*(p-3)*.35):0;this.set(t+g,e+p,n,p%2===0?l.trunk:l.barkHi,.04),p<3&&this.set(t+1,e+p,n,l.trunk,.04)}const h=[[Math.round(3.6*r),c+Math.round(2.4*r),Math.round(1.6*r)],[Math.round(-3.5*r),c+Math.round(2.1*r),Math.round(-1.2*r)],[Math.round(1.2*r),c+Math.round(2.8*r),Math.round(-3.2*r)],[Math.round(-1.5*r),c+Math.round(1.8*r),Math.round(3.3*r)],[0,c+Math.round(4*r),0]];for(const[p,g,x]of h)for(let u=1;u<=6;u++){const w=u/6;this.set(t+p*w,e+c*.72+(g-c*.72)*w,n+x*w,l.trunk,.03)}const f=[[0,c+Math.round(4.4*r),0,3*r,1.8*r],[Math.round(3.6*r),c+Math.round(2.7*r),Math.round(1.6*r),2.8*r,1.6*r],[Math.round(-3.5*r),c+Math.round(2.4*r),Math.round(-1.2*r),2.7*r,1.5*r],[Math.round(1.2*r),c+Math.round(3.1*r),Math.round(-3.2*r),2.5*r,1.5*r],[Math.round(-1.5*r),c+Math.round(2.1*r),Math.round(3.3*r),2.6*r,1.5*r]],d=s==="ginkgo"||s==="summer"&&o%2===0?"canopy_alt":"canopy";for(let p=0;p<f.length;p++){const[g,x,m,u,w]=f[p],y=Math.ceil(u),M=Math.ceil(w);for(let U=-y;U<=y;U++)for(let T=-M;T<=M;T++)for(let A=-y;A<=y;A++){const L=A*A/(u*u)+T*T/(w*w)+U*U/(u*u),b=Zr(t+g+A+o*7,e+x+T,n+m+U+p*5);if(L<=.72+b*.42){let _="mid";T>=M-1&&b>.25?_="top":T<=-M+1?_=b>.5?"low":"deep":T>0&&b>.65&&(_="top"),this.set(t+g+A,e+x+T,n+m+U,l[_],.04,d,_)}}}}addDioramaPlinth({halfW:t=28,halfD:e=28,depth:n=7,topColor:s=7251531,topColorAlt:r=6066496,earthColor:o=9393716,stoneColor:a=4936033,pondCheck:l=null,pondDepth:c=2,pondFloorColor:h=2704476}={}){for(let f=-e;f<=e;f++)for(let d=-t;d<=t;d++){const p=d===-t||d===t||f===-e||f===e,g=l?l(d,f)&&!p:!1,x=Zr(d,0,f);if(p)for(let m=-n;m<=0;m++){let u=a;m===0?u=x>.45?s:r:m===-1&&x>.52?u=r:m>=-n+2?u=o:u=a,this.set(d,m,f,u,.05)}else g?this.set(d,-c,f,h,.06):this.set(d,0,f,x>.5?s:r,.04)}}buildMesh({roughness:t=.84,metalness:e=.04,castShadow:n=!0,receiveShadow:s=!0}={}){const r=Array.from(this.map.values()),o=new Z({color:16777215,roughness:t,metalness:e}),a=new yn(tx,o,r.length);a.castShadow=n,a.receiveShadow=s;const l=new We,c=new Vt,h=this.s,f=new Float32Array(r.length);for(let p=0;p<r.length;p++){const g=r[p];let x=0;this.has(g.x,g.y+1,g.z)&&(x+=.16),this.has(g.x+1,g.y+1,g.z)&&(x+=.045),this.has(g.x-1,g.y+1,g.z)&&(x+=.045),this.has(g.x,g.y+1,g.z+1)&&(x+=.045),this.has(g.x,g.y+1,g.z-1)&&(x+=.045),(this.has(g.x+1,g.y,g.z)?1:0)+(this.has(g.x-1,g.y,g.z)?1:0)+(this.has(g.x,g.y,g.z+1)?1:0)+(this.has(g.x,g.y,g.z-1)?1:0)>=3&&(x+=.05);const u=Math.max(.72,1-x);f[p]=u,l.position.set(g.x*h,g.y*h,g.z*h),l.scale.set(h*1.005,h*1.005,h*1.005),l.updateMatrix(),a.setMatrixAt(p,l.matrix),c.setHex(g.hex).multiplyScalar(u),a.setColorAt(p,c)}a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0);let d=null;return a.userData.applySeason=p=>{if(p===d)return;d=p;const g=Ih[p];if(g){for(let x=0;x<r.length;x++){const m=r[x];if(!m.role||!g[m.role])continue;const u=g[m.role][m.tier]??g[m.role].mid,w=Dc(u,m.x,m.y,m.z,m.jitter);c.setHex(w).multiplyScalar(f[x]),a.setColorAt(x,c)}a.instanceColor&&(a.instanceColor.needsUpdate=!0)}},a}}function pl({width:i=24,height:t=10,textureSize:e=512,baseColor:n=1784412,reflectivity:s=.68,puddleScale:r=.25,mode:o="pond"}={}){const a=new Ti(i,t),l=new Ln(e,e,{minFilter:Ke,magFilter:Ke,format:Nn,type:jn,depthBuffer:!0,stencilBuffer:!1}),c=new De,h=new De().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),f=new cr,d=new Pn,p=new D,g=new D,x=new D,m=new D,u=new D,w=new D,y=new Si(new D(0,1,0),0),M=new ln({transparent:o==="pond",uniforms:{color:{value:new Vt(n)},tDiffuse:{value:l.texture},textureMatrix:{value:c},uTime:{value:0},uWetness:{value:s},uPuddleScale:{value:r},uRainRipple:{value:.4},uIsPond:{value:o==="pond"?1:0},uFogColor:{value:new Vt(13622760)},uFogDensity:{value:.013}},vertexShader:`
      uniform mat4 textureMatrix;
      varying vec4 vUv;
      varying vec3 vWorldPos;
      varying float vCamDist;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vUv = textureMatrix * wp;
        vec4 mvPos = viewMatrix * wp;
        vCamDist = length(mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 color;
      uniform sampler2D tDiffuse;
      uniform float uTime;
      uniform float uWetness;
      uniform float uPuddleScale;
      uniform float uRainRipple;
      uniform float uIsPond;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec4 vUv;
      varying vec3 vWorldPos;
      varying float vCamDist;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        // Snap world coords to fine HD-2D pixel water grid (7.5 cells/m) for crisp pixel-art water ripples & glints!
        vec2 wp = floor(vWorldPos.xz * 7.5) / 7.5;

        // Crisp subtle horizontal pixel wavelets
        float wave1 = sin(wp.x * 2.8 + wp.y * 1.4 + uTime * 2.0);
        float wave2 = cos(wp.x * 1.6 - wp.y * 3.1 - uTime * 1.65);
        float ripple = (wave1 + wave2) * 0.5;

        // Pixel-snapped expanding raindrop impact rings when raining or storming!
        float rainRings = 0.0;
        if (uRainRipple > 0.25) {
          float rate = mix(0.9, 1.45, clamp(uRainRipple - 0.5, 0.0, 1.0));
          vec2 cell1 = floor(wp * 0.68);
          vec2 loc1 = fract(wp * 0.68) - 0.5;
          float rnd1 = hash21(cell1);
          float ph1 = fract(uTime * rate * (0.75 + rnd1 * 0.45) + rnd1 * 6.28);
          float r1 = smoothstep(0.068, 0.0, abs(length(loc1) - ph1 * 0.44)) * (1.0 - ph1);

          vec2 cell2 = floor(wp * 0.98 + 11.3);
          vec2 loc2 = fract(wp * 0.98 + 11.3) - 0.5;
          float rnd2 = hash21(cell2);
          float ph2 = fract(uTime * rate * (0.85 + rnd2 * 0.4) + rnd2 * 9.1);
          float r2 = smoothstep(0.068, 0.0, abs(length(loc2) - ph2 * 0.42)) * (1.0 - ph2);

          rainRings = min(1.0, r1 + r2 * 0.85) * smoothstep(0.25, 0.9, uRainRipple);
        }

        float distAmt = mix(0.0020, 0.0048, clamp(uRainRipple, 0.0, 1.2));
        // Displace each reflected scanline sideways, leaving the shoreline still.
        float row = floor(gl_FragCoord.y);
        float drift = sin(row * 1.63 + uTime * 0.94) * sin(row * 0.58 - uTime * 0.63);
        ripple += uIsPond * floor(drift * 5.0 + 0.5) * 0.55;
        vec2 projUv = clamp(
          vUv.xy / max(0.0001, vUv.w) + vec2((ripple + rainRings * 1.1) * distAmt, (wave2 - rainRings * 0.9) * distAmt * 0.85),
          0.001,
          0.999
        );

        vec3 refl = texture2D(tDiffuse, projUv).rgb;
        float luma = dot(refl, vec3(0.299, 0.587, 0.114));

        vec3 outCol;
        float outAlpha = 1.0;

        if (uIsPond > 0.5) {
          float centerDepth = smoothstep(3.5, 18.0, length(wp));
          vec3 waterBase = color * mix(1.06, 0.86, centerDepth) * (0.92 + ripple * 0.025);
          vec3 boostedRefl = refl * (1.02 + smoothstep(0.32, 1.0, luma) * 0.26);
          outCol = mix(waterBase, boostedRefl, clamp(uWetness * 0.78, 0.40, 0.83));

          // Crisp sparkling pixel water glints!
          vec2 streak = vec2(floor((gl_FragCoord.x + drift * 4.0) / 6.0), row);
          float glint = step(0.98, hash21(streak)) * smoothstep(0.1, 0.95, wave1);
          outCol += vec3(0.52, 0.68, 0.86) * glint * 0.18;
          outCol += vec3(0.70, 0.82, 0.96) * rainRings * 0.42;
          outAlpha = 0.96;
        } else {
          float p = noise(vWorldPos.xz * uPuddleScale) * 0.7 + noise(vWorldPos.xz * uPuddleScale * 2.4) * 0.3;
          float wetMask = smoothstep(0.25, 0.62, p);
          vec3 asphalt = color * mix(1.06, 0.58, wetMask);
          vec3 boostedRefl = refl * (1.0 + smoothstep(0.3, 1.0, luma) * 0.26);
          float reflMix = mix(0.22, 0.86, wetMask) * uWetness;
          outCol = mix(asphalt, boostedRefl, clamp(reflMix, 0.0, 0.90));
          outCol += vec3(0.62, 0.74, 0.88) * rainRings * wetMask * 0.34;
        }

        // Seamless exponential distance fog dissolving water/road edge into horizon sky!
        float fogDist = max(0.0, vCamDist - 12.0);
        float fogFactor = 1.0 - exp(-pow(fogDist * uFogDensity, 2.0));
        outCol = mix(outCol, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(outCol, outAlpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),U=new rt(a,M);return U.rotation.x=-Math.PI/2,U.renderOrder=o==="pond"?1:-1,U.onBeforeRender=function(T,A,L){if(L===f||L===d)return;U.getWorldPosition(w);const b=w.y;L.getWorldPosition(p),L.getWorldDirection(g),x.copy(p).addScaledVector(g,10),m.set(p.x,2*b-p.y,p.z),u.set(x.x,2*b-x.y,x.z);let _;L.isOrthographicCamera?(_=f,_.left=L.left,_.right=L.right,_.top=L.top,_.bottom=L.bottom,_.zoom=L.zoom,_.near=L.near,_.far=L.far):(_=d,_.fov=L.fov,_.aspect=L.aspect,_.near=L.near,_.far=L.far),_.position.copy(m),_.up.set(0,1,0),_.lookAt(u),_.updateMatrixWorld(),_.updateProjectionMatrix(),c.copy(h),c.multiply(_.projectionMatrix),c.multiply(_.matrixWorldInverse);const R=T.getRenderTarget(),V=T.clippingPlanes,H=T.localClippingEnabled;y.set(new D(0,1,0),-b+.01),T.clippingPlanes=[y],T.localClippingEnabled=!0,U.visible=!1,T.setRenderTarget(l),T.clear(),T.render(A,_),U.visible=!0,T.clippingPlanes=V,T.localClippingEnabled=H,T.setRenderTarget(R)},U}function ex({pos:i,target:t}){const e={sky:{value:new Vt},mist:{value:new Vt},stars:{value:0},time:{value:0},hour:{value:0},clear:{value:0}},n=new ln({uniforms:e,vertexShader:`
      varying vec2 p;
      void main() {
        p = position.xy + vec2(0.0, 7.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 p;
      uniform vec3 sky, mist;
      uniform float stars, time, hour, clear;

      float hash(float i) {
        return fract(sin(i * 71.31) * 4375.13);
      }
      float ridge(float x) {
        return mix(hash(floor(x)), hash(floor(x) + 1.0), fract(x));
      }
      void main() {
        vec2 q = floor(p * 20.0) / 20.0;
        float x = q.x, y = q.y;
        vec3 col = mix(mist, sky, smoothstep(1.75, 5.7, y));
        if (hash(q.x * 3.0 + q.y * 117.0) > 0.996) col += stars * 0.55;

        float day = (hour - 5.5) / 13.3;
        bool moon = day < 0.0 || day > 1.0;
        vec2 orb = moon ? vec2(-7.7, 3.95) : vec2(10.1 - 20.2 * day, 1.35 + 6.35 * sin(day * 3.14159));
        float d = length(q - orb);
        col += (moon ? vec3(0.40,0.50,0.75) : vec3(2.1,1.42,0.60)) *
          (step(d, 0.44) + 0.25 * exp(-d * 1.3)) * clear;
        float wind = x - floor(time * 1.2) / 20.0;
        // Broken cloud shelves, distant peaks and a darker wooded shoreline.
        float cloud = 3.44 + 0.94 * ridge(wind * 0.28) + 0.57 * ridge(wind * 0.85) + 0.19 * ridge(wind * 3.0);
        if (y > 4.13 && y < cloud)
          col = mix(col, mist * 1.45, 0.76);
        if (y > 3.88 && y < 4.0 && ridge(wind * 0.34) > 0.65) col = mix(col, mist, 0.6);
        float farHill = 1.15 + 2.25 * ridge(x * 0.18 + 2.1) + 0.40 * ridge(x) + 0.13 * ridge(x * 4.0);
        float nearHill = 0.42 + 1.48 * ridge(x * 0.22 + 7.2) + 0.19 * ridge(x * 2.3);
        if (y < farHill) col = mix(mist, sky, 0.52) * vec3(0.62, 0.72, 0.85);
        if (y < nearHill) col = mix(mist, sky, 0.7) * vec3(0.32, 0.53, 0.65);
        float trees = 0.15 + 0.53 * ridge(x * 0.47) + 0.3 * ridge(x * 8.0);
        if (y < trees) col = sky * vec3(0.27, 0.54, 0.37);
        float flight = mod(time + 6.0, 74.0);
        if (flight < 23.0 && clear > 0.5) {
          for (int i = 0; i < 3; i++) {
            float k = float(i);
            vec2 bird = q - vec2(flight * 1.35 - 14.0 - k * 0.59, 3.66 + sin(flight * 0.54 + k) * 0.35);
            float wing = abs(bird.x) * (0.28 + 0.52 * sin(time * 6.0 + k)) - bird.x * bird.x * 1.8;
            if (abs(bird.x) < 0.21 && abs(bird.y - wing) < 0.037) col *= 0.15;
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `}),s=new rt(new Ti(100,14),n),r=new D(i[0]-t[0],0,i[2]-t[2]).normalize();return s.rotation.y=Math.atan2(r.x,r.z),s.position.set(t[0],7,t[2]).addScaledVector(r,-20),{mesh:s,update(o,a){const{mid:l,bottom:c,starVisibility:h}=o.sky;e.time.value=a,e.hour.value=o.displayHour,e.clear.value=o.weather==="clear"?1:0,e.sky.value.setHex(l),e.mist.value.setHex(c),e.stars.value=h}}}const hn=new En(1,1,1),Ic=.28;function xt(i,t,e,n,s,r,o,a,l=!0,c=!0){const h=new rt(hn,s);return h.scale.set(t,e,n),h.position.set(r,o,a),h.castShadow=l,h.receiveShadow=c,i.add(h),h}function nx(){const i=new Gt;i.name="ShrineToriiWorld";const t=new Z({color:15026217,emissive:12923671,roughness:.86}),e=new Z({color:1909292,roughness:.72}),n=new Z({color:13937230,roughness:.46,metalness:.5}),s=new Z({map:eo(4,2),roughness:.9}),r=new Z({map:eo(2,2),color:8754315,roughness:.92}),o=new Z({map:Jg(2,4),roughness:.65}),a=new Z({map:ds(2,2),roughness:.72}),l=new Z({map:no(3,2),roughness:.85}),c=new Z({map:ps("#e3dcd0",2,2),roughness:.86}),h=new Z({color:2498333,roughness:.86}),f=new Z({color:13215856,roughness:.9}),d=new Z({color:16118246,roughness:.8}),p=new Z({map:Lc(),emissive:15120476,emissiveMap:Lc(),emissiveIntensity:.3,roughness:.4}),g=$g(),x=new Z({map:g,emissive:new Vt(14589511),emissiveMap:g,emissiveIntensity:.68,roughness:.5}),m=fs(8,3,"amber"),u=new Z({map:m,emissive:new Vt(14261066),emissiveMap:m,emissiveIntensity:.58,roughness:.55}),w=new Z({color:7310410,roughness:.78}),y=new ze({color:6210232,transparent:!0,opacity:.82});xt(i,180,.4,180,new Z({color:1451059,roughness:.95}),0,-.8,0,!1,!1);const M=pl({width:170,height:170,textureSize:768,baseColor:2377830,reflectivity:.82,puddleScale:.14,mode:"pond"});M.position.set(0,0,0),i.add(M);const U={label:"鸟居神社",pos:[7.15,11.6,23.2],target:[.15,3.8,.9],zoom:.85},T=ex(U);i.add(T.mesh);const A=new dl(Ic),L=(Y,mt,Jt,Yt,ce,ge="ground",he="top",Be=5399634)=>{const we=Math.floor(Y-Jt-3),Ae=Math.ceil(Y+Jt+3),S=Math.floor(mt-Yt-3),F=Math.ceil(mt+Yt+3);for(let P=S;P<=F;P++)for(let I=we;I<=Ae;I++){const O=(I-Y)/Jt,ft=(P-mt)/Yt,wt=.11*Math.sin(I*.37+mt*.21)+.08*Math.cos(P*.43-Y*.19)+.05*Math.sin((I+P)*.61),It=Math.pow(Math.abs(O),2.5)+Math.pow(Math.abs(ft),2.5)+wt;if(It<=1){for(let Nt=0;Nt<ce;Nt++)A.set(I,Nt,P,Nt<2?4608092:5199974,.05);A.set(I,ce,P,Be,.04,ge,he)}else if(It<=1.24){const Nt=Math.max(1,Math.round(ce*.55));for(let ie=0;ie<Nt;ie++)A.set(I,ie,P,4739678,.05);A.set(I,Nt,P,5136720,.04,"ground","low")}else It<=1.44&&(A.set(I,0,P,4410713,.06),(I*7+P*13&3)===0&&A.set(I,1,P,5005901,.05,"ground","low"))}};L(-18,1,8.6,7.2,2,"ground","top",5399634),L(16.5,-1,8.2,8.2,2,"ground","top",5399634),L(24,19.5,9.6,5.4,2,"ground","top",5071693),L(-30,-18,3.6,3.4,2,"ground","top",5071693),L(30,-16,3.6,3.4,2,"ground","top",5071693),L(1,-15,21.5,9.4,6,"ground","mid",5727080);for(const Y of[-22,22])L(Y,-21,4.6,4.3,6,"ground","mid");A.box(-18,0,-23,19,5,-7,4936545,.05),A.box(-18,6,-23,19,6,-7,5727080,.04,"ground","mid"),A.box(-24,0,-4,-12,1,6,4936798,.05),A.box(-24,2,-4,-12,2,6,5399634,.04,"ground","top"),A.box(11,0,-7,22,1,6,4936798,.05),A.box(11,2,-7,22,2,6,5399634,.04,"ground","top"),A.box(16,0,16,32,1,22,4936798,.05),A.box(16,2,16,32,2,22,5071693,.04,"ground","top");for(const[Y,mt]of[[-25,11],[-21,17],[-13,22],[29,14],[25,4],[-29,-8],[28,-4],[-16,-29],[16,-29]])A.box(Y,0,mt,Y+2,1,mt+2,6450040,.06),A.set(Y+1,2,mt+1,5006922,.05,"ground","top");A.addVoxelTree(-19,7,-15,"maple",.97,1),A.addVoxelTree(19,7,-15,"maple",.97,2),A.addVoxelTree(-24,3,-4,"maple",.92,3),A.addVoxelTree(31,3,20,"maple",.76,4),A.addVoxelTree(-22,7,-21,"pine",1.2,5),A.addVoxelTree(22,7,-21,"pine",1.15,8),A.addVoxelTree(-30,3,-18,"pine",1.16,9),A.addVoxelTree(30,3,-16,"pine",1.12,10);const b=A.buildMesh({roughness:.88,metalness:.03});i.add(b);const _=new Gt;_.name="ShrineArchitecture",i.add(_);for(let Y=0;Y<8;Y++){const mt=(6+Y*3.1)*Ic;xt(_,2.2,.14,.62,o,Y%2===0?.04:-.04,.04,mt,!0,!0)}const R=8;for(let Y=0;Y<R;Y++){const mt=.22+Y*.21,Jt=1.25-Y*.4;xt(_,3.2,mt+.12,.45,s,0,mt*.5,Jt,!0,!0)}xt(_,.32,1.45,3.6,r,-1.75,.72,-.35),xt(_,.32,1.45,3.6,r,1.75,.72,-.35);const V=[];function H(Y,mt,Jt,Yt){const ce=new Gt;ce.position.set(Y,mt,Jt),ce.scale.setScalar(Yt);const ge=1.85,he=4.65;for(const we of[-1,1]){const Ae=new rt(new nn(.28,.34,.52,10),e);Ae.position.set(we*ge,.26,0),Ae.castShadow=!0,ce.add(Ae);const S=new rt(new nn(.19,.23,he,10),t);S.position.set(we*(ge-.07),he*.5+.26,0),S.rotation.z=we*.03,S.castShadow=!0,ce.add(S)}xt(ce,ge*2+1.2,.26,.24,t,0,3.92,0),xt(ce,.2,.38,.3,e,-ge+.1,3.92,0),xt(ce,.2,.38,.3,e,ge-.1,3.92,0),xt(ce,ge*2+1.55,.26,.34,t,0,4.82,0),xt(ce,ge*2+1.45,.22,.46,e,0,5.05,0);for(const we of[-1,1]){const Ae=new rt(hn,t);Ae.scale.set(.88,.24,.36),Ae.position.set(we*(ge+.94),4.94,0),Ae.rotation.z=we*.26,ce.add(Ae);const S=new rt(hn,e);S.scale.set(.98,.2,.48),S.position.set(we*(ge+.98),5.16,0),S.rotation.z=we*.28,ce.add(S)}xt(ce,.56,.8,.16,p,0,4.38,.06);for(let we=0;we<11;we++){const Ae=we/10,S=Ue.lerp(-ge+.22,ge-.22,Ae),F=Math.sin(Ae*Math.PI),P=new rt(new bn(.08+F*.09,8,8),f);P.scale.set(1.35,.85,.85),P.position.set(S,3.72-F*.3,.14),ce.add(P)}const Be=new En(.105,.155,.014);for(const we of[-1.05,-.35,.35,1.05]){const Ae=new Gt;Ae.position.set(we,3.45-(Math.abs(we)<.5?.1:0),.17);for(const[S,F,P]of[[0,0,.08],[.055,-.115,-.08],[.005,-.23,.08]]){const I=new rt(Be,d);I.position.set(S,F,0),I.rotation.z=P,Ae.add(I)}ce.add(Ae),V.push(Ae)}_.add(ce)}H(0,0,3.9,1.04);function k(Y,mt,Jt,Yt=1){const ce=new Gt;ce.position.set(Y,mt,Jt),ce.scale.setScalar(Yt);const ge=new rt(new nn(.38,.44,.22,6),r);ge.position.y=.11,ce.add(ge);const he=new rt(new nn(.14,.19,.88,8),r);he.position.y=.66,ce.add(he);const Be=new rt(new nn(.34,.2,.22,6),r);Be.position.y=1.2,ce.add(Be),xt(ce,.42,.48,.42,x,0,1.54,0,!1,!1);const we=new rt(new lo(.56,.34,6),r);we.position.y=1.94,we.rotation.y=Math.PI/6,ce.add(we);const Ae=new rt(new bn(.1,8,8),r);Ae.position.y=2.18,ce.add(Ae),_.add(ce)}xt(_,1.05,.36,1.05,r,-2.75,.04,4.35),k(-2.75,.22,4.35,.96),xt(_,1.05,.36,1.05,r,2.75,.04,4.35),k(2.75,.22,4.35,.96),k(-2.3,.65,1.15,.86),k(2.3,.65,1.15,.86);const W=new Gt;W.position.set(0,1.82,-5.2),_.add(W),xt(W,7.8,.46,4.4,l,0,.23,0);for(let Y=0;Y<3;Y++)xt(W,2.3,.15,.32,l,0,.07+Y*.15,2.65-Y*.28);xt(W,2.8,.08,.08,t,-2.4,.9,2.15),xt(W,2.8,.08,.08,t,2.4,.9,2.15);for(const Y of[-3.8,-1.2,1.2,3.8])xt(W,.1,.5,.1,t,Y,.7,2.15),xt(W,.12,.12,.12,n,Y,1,2.15);xt(W,6.8,2.85,3.6,c,0,1.88,-.25);for(const Y of[-3.4,-1.7,1.7,3.4])xt(W,.18,2.95,.18,t,Y,1.92,1.58);xt(W,3.2,1.95,.1,u,0,1.72,1.56,!1,!1),xt(W,1.35,1.5,.1,u,-2.55,1.88,1.56,!1,!1),xt(W,1.35,1.5,.1,u,2.55,1.88,1.56,!1,!1),xt(W,.1,1.5,1.9,u,3.42,1.88,-.25,!1,!1),xt(W,1.3,.48,.56,l,0,.72,1.95);const B=new rt(new bn(.2,10,10),n);B.position.set(0,2.75,1.92),W.add(B),xt(W,.14,1.45,.14,d,0,1.95,1.92);for(const Y of[-1.95,1.95])xt(W,.3,.38,.3,x,Y,2.8,2.15,!1,!1),xt(W,.38,.08,.38,e,Y,3.02,2.15);const tt=new rt(hn,a);tt.scale.set(9.2,.18,3.7),tt.position.set(0,4.15,1.1),tt.rotation.x=.5,tt.castShadow=!0,W.add(tt);const X=new rt(hn,a);X.scale.set(9.2,.18,3.7),X.position.set(0,4.15,-1.6),X.rotation.x=-.5,X.castShadow=!0,W.add(X),xt(W,6.8,.55,3.6,h,0,3.57,-.25);const ut=new sr;ut.moveTo(-1.8,0),ut.lineTo(1.8,0),ut.lineTo(0,1.02);const it=new Es(ut,{depth:6.8,bevelEnabled:!1});it.rotateY(Math.PI/2),it.translate(-3.4,3.84,-.25),W.add(new rt(it,h)),xt(W,9.4,.28,.38,e,0,5.1,-.25),xt(W,9.5,.1,.42,n,0,5.22,-.25);for(const Y of[-1,1]){const mt=new rt(hn,n);mt.scale.set(.12,1.4,.14),mt.position.set(Y*3.4,5.5,-.25),mt.rotation.x=.46,W.add(mt);const Jt=new rt(hn,n);Jt.scale.set(.12,1.4,.14),Jt.position.set(Y*3.4,5.5,-.25),Jt.rotation.x=-.46,W.add(Jt)}for(let Y=-2.1;Y<=2.1;Y+=1.05){const mt=new rt(new nn(.1,.1,.82,8),n);mt.rotation.x=Math.PI/2,mt.position.set(Y,5.34,-.25),W.add(mt)}for(const Y of[-1,1]){const mt=new Gt;mt.position.set(Y<0?-2.45:2.15,1.82,-2.1),xt(mt,.62,.36,.62,r,0,.18,0),xt(mt,.3,.56,.36,c,0,.64,0),xt(mt,.24,.24,.28,c,0,1.02,.05),xt(mt,.12,.1,.18,c,0,.99,.22),xt(mt,.07,.16,.07,c,-.08,1.2,.02),xt(mt,.07,.16,.07,c,.08,1.2,.02),xt(mt,.16,.44,.16,c,0,.68,-.22),xt(mt,.28,.2,.07,t,0,.78,.2),_.add(mt)}const gt=new Gt;gt.position.set(-5.6,.72,1.15),_.add(gt);for(const[Y,mt]of[[-.95,-.8],[.95,-.8],[-.95,.8],[.95,.8]])xt(gt,.14,2.05,.14,l,Y,1.02,mt);const Xt=new rt(hn,a);Xt.scale.set(2.7,.12,1.45),Xt.position.set(0,2.26,.5),Xt.rotation.x=.45,gt.add(Xt);const te=new rt(hn,a);te.scale.set(2.7,.12,1.45),te.position.set(0,2.26,-.5),te.rotation.x=-.45,gt.add(te),xt(gt,1.35,.62,1,r,0,.31,0),xt(gt,1.08,.08,.74,y,0,.63,0,!1,!1),xt(gt,.09,.45,.09,w,0,.72,-.42),xt(gt,.08,.08,.56,w,0,.9,-.18),xt(gt,1.18,.05,.05,w,0,.69,.22),xt(gt,.13,.11,.13,w,-.28,.74,.22),xt(gt,.38,.03,.03,w,-.05,.74,.22),xt(gt,.13,.11,.13,w,.32,.74,.22);const $=xt(i,.048,.28,.048,y,-5.6,.72+.76,1.15+.04,!1,!1),_t=new Z({color:3894852,roughness:.7}),Bt=new Z({color:15766958,roughness:.56}),vt=new Z({color:3692860,roughness:.84}),$t=new Z({color:6044200,roughness:.88}),re=[[-4.3,4.9,.54,!0],[-4.9,4.4,.4,!1],[-3.7,5.5,.46,!1],[3.8,6.2,.52,!0],[4.4,6.7,.38,!1],[2.6,5.6,.44,!1],[-6.6,3.8,.5,!0],[-7.1,4.4,.38,!1]],ee=[],fe=[];for(let Y=0;Y<re.length;Y++){const[mt,Jt,Yt,ce]=re[Y],ge=new Gt;if(ge.position.set(mt,.024,Jt),ge.rotation.y=Y*.85,xt(ge,Yt,.032,Yt*.68,_t,0,0,0,!1,!0),xt(ge,Yt*.68,.032,Yt,_t,0,0,0,!1,!0),i.add(ge),ee.push(ge),ce){const he=new Gt;he.position.set(mt,.055,Jt),xt(he,.16,.05,.1,Bt,0,.02,0,!1,!1),xt(he,.1,.05,.16,Bt,0,.02,0,!1,!1),xt(he,.09,.07,.09,Bt,0,.06,0,!1,!1),xt(he,.045,.045,.045,n,0,.09,0,!1,!1),i.add(he),fe.push(he)}}const j=[[-6.2,2.2],[-6.5,2.5],[-5.9,2.6],[-3.4,3.2],[-3.6,3.5],[3.2,2.6],[3.5,2.9],[7.2,3.4],[7.5,3.7],[7,4]];for(let Y=0;Y<j.length;Y++){const[mt,Jt]=j[Y],Yt=.68+Y%3*.22;xt(i,.045,Yt,.045,vt,mt,Yt*.5,Jt,!1,!1),Y%2===0&&xt(i,.072,.16,.072,$t,mt,Yt*.82,Jt,!1,!1)}const ot=new Gt;ot.position.set(5.4,.76,3.25),_.add(ot);for(let Y=0;Y<9;Y++){const mt=Y/8,Jt=Ue.lerp(-1.8,1.8,mt),Yt=Math.sin(mt*Math.PI)*.78,ce=Math.cos(mt*Math.PI)*.38,ge=new rt(hn,l);ge.scale.set(1.75,.12,.48),ge.position.set(0,Yt,Jt),ge.rotation.x=-ce,ot.add(ge);for(const he of[-1,1]){const Be=new rt(hn,t);Be.scale.set(.08,.09,.5),Be.position.set(he*.84,Yt+.58,Jt),Be.rotation.x=-ce,ot.add(Be),Y%2===0&&xt(ot,.08,.56,.08,t,he*.84,Yt+.28,Jt),(Y===0||Y===4||Y===8)&&xt(ot,.12,.12,.12,n,he*.84,Yt+.66,Jt)}}const C=new Gt;C.position.set(2.35,.04,6.45),C.rotation.y=-2.05;const Ht=new Z({color:16052715,roughness:.68}),ct=new Z({color:14933974,roughness:.72}),zt=new Z({color:2764086,roughness:.8}),Mt=new Z({color:14919739,roughness:.52});xt(C,.032,.44,.032,zt,-.055,.22,0,!1,!1),xt(C,.032,.44,.032,zt,.055,.22,0,!1,!1);const qt=new rt(new ul(.94,1,36),new ze({color:12447231,transparent:!0,depthWrite:!1}));qt.rotation.x=-Math.PI/2,qt.position.set(2.35,.035,6.91),qt.renderOrder=2,i.add(qt);const bt=new Gt;bt.position.set(0,.46,0),xt(bt,.17,.15,.34,Ht,0,0,0,!0,!1),xt(bt,.21,.11,.26,ct,0,.01,-.02,!1,!1),xt(bt,.13,.09,.14,Ht,0,-.01,-.22,!1,!1),xt(bt,.08,.06,.1,ct,0,-.03,-.31,!1,!1);const E=new Gt;E.position.set(0,.05,.15),xt(E,.065,.14,.065,Ht,0,.07,.01,!1,!1),xt(E,.058,.14,.058,Ht,0,.2,.03,!1,!1),xt(E,.055,.11,.055,Ht,0,.31,.05,!1,!1),xt(E,.1,.1,.14,Ht,0,.38,.08,!1,!1),xt(E,.04,.035,.08,ct,0,.41,-.02,!1,!1),xt(E,.036,.036,.19,Mt,0,.37,.23,!1,!1),bt.add(E),C.add(bt),i.add(C);const v=new Z({color:8213305,roughness:.82}),z=new Z({color:15590354,roughness:.82}),K=[];for(const[Y,mt,Jt]of[[-1.18,.35,.4],[1.22,-.45,2.7]]){const Yt=new Gt;Yt.position.set(Y,5.46,3.9),Yt.rotation.y=mt,xt(Yt,.12,.1,.16,v,0,.07,0,!1,!1),xt(Yt,.1,.065,.12,z,0,.04,.02,!1,!1),xt(Yt,.09,.09,.09,v,0,.135,.075,!1,!1),xt(Yt,.036,.03,.055,Mt,0,.125,.135,!1,!1),xt(Yt,.06,.035,.1,v,0,.08,-.11,!1,!1),i.add(Yt),K.push({mesh:Yt,baseX:Y,baseY:5.46,baseRot:mt,phase:Jt})}const et=new Gt,J=new ze({color:15905736});for(const[Y,mt,Jt]of[[-2.8,5.6,.12],[-1.9,6.4,.1],[-4.1,6.2,.13],[1.6,6.1,.11],[2.5,5.2,.1],[-.9,7.1,.12],[.8,6.9,.09],[-5.2,4.9,.11]])xt(et,Jt,.02,Jt*.85,J,Y,.025,mt,!1,!1);i.add(et);const Pt=new Gt,St=new Gt;St.position.set(-4.68,1.88,1.85),xt(St,.02,.18,.02,d,0,-.09,0,!1,!1);const Rt=new rt(new bn(.11,8,8),new Z({color:9426664,transparent:!0,opacity:.82,roughness:.2}));Rt.position.y=-.22,St.add(Rt),xt(St,.08,.34,.02,t,0,-.48,0,!1,!1),Pt.add(St),i.add(Pt);const ae=new Gt,ht=new Gt;ae.add(ht);const Lt=new Z({color:15003383,roughness:.86}),Ot=new rt(hn,Lt);Ot.scale.set(9.1,.1,3.62),Ot.position.set(0,1.82+4.28,-5.2+1.14),Ot.rotation.x=.5,Ot.receiveShadow=!0,ht.add(Ot);const Kt=new rt(hn,Lt);Kt.scale.set(9.1,.1,3.62),Kt.position.set(0,1.82+4.28,-5.2-1.64),Kt.rotation.x=-.5,Kt.receiveShadow=!0,ht.add(Kt);const Dt=new rt(hn,Lt);Dt.scale.set(2.68,.09,1.44),Dt.position.set(-5.6,.72+2.36,1.15+.52),Dt.rotation.x=.45,ht.add(Dt);const se=new rt(hn,Lt);se.scale.set(2.68,.09,1.44),se.position.set(-5.6,.72+2.36,1.15-.52),se.rotation.x=-.45,ht.add(se),xt(ht,5.2,.1,.44,Lt,0,5.41,3.9,!1,!0);for(const[Y,mt,Jt]of[[-2.75,2.22,4.35],[2.75,2.22,4.35],[-2.3,2.52,1.15],[2.3,2.52,1.15]])xt(ht,.62,.08,.62,Lt,Y,mt,Jt,!1,!0);for(const Y of[-1,1]){const mt=new Gt;mt.position.set(Y*1.85,1.82,-2.75),xt(mt,.34,.36,.34,f,0,.18,0),xt(mt,.26,.38,.38,f,0,.18,0),xt(mt,.085,.74,.085,w,0,.55,-.02),xt(mt,.078,.58,.078,w,-.085,.47,.045),xt(mt,.078,.53,.078,w,.085,.45,.045),xt(mt,.4,.18,.32,vt,0,.4,0),xt(mt,.32,.18,.4,vt,0,.4,0),ae.add(mt)}i.add(ae);const oe=[],Te=new Z({color:16770216,emissive:new Vt(15442756),emissiveIntensity:.85,roughness:.45});for(const Y of[{cx:1.9,cz:6.8,rx:1.1,rz:.6,speed:-.14,phase:2.1},{cx:-8.6,cz:8.4,rx:1.4,rz:.8,speed:-.12,phase:5.1}]){const mt=new Gt;xt(mt,.38,.04,.38,l,0,.025,0,!1,!1),xt(mt,.23,.27,.23,Te,0,.18,0,!1,!1);for(const[Jt,Yt]of[[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]])xt(mt,.022,.29,.022,l,Jt,.185,Yt,!1,!1);xt(mt,.27,.022,.27,l,0,.325,0,!1,!1),i.add(mt),oe.push({mesh:mt,...Y})}const N=[],pt=[14244155,15245880,15920612,13189676];for(let Y=0;Y<4;Y++){const mt=new Gt,Jt=new Z({color:pt[Y],emissive:pt[Y],emissiveIntensity:.24,roughness:.45});xt(mt,.11,.045,.24,Jt,0,0,.03,!1,!1),xt(mt,.085,.04,.12,Jt,0,0,-.11,!1,!1);const Yt=xt(mt,.065,.035,.12,Jt,0,0,-.21,!1,!1);i.add(mt),N.push({mesh:mt,tail:Yt,cx:Y%2===0?-3.4:1.8,cz:5.2+(Y-1.5)*.85,rx:1.3,rz:.85,speed:(Y%2===0?1:-1)*(.32+Y*.05),phase:Y*1.6})}const q=22,nt=new ze({color:13716536}),At=new yn(hn,nt,q),yt=[];for(let Y=0;Y<q;Y++)yt.push({x:-14+Math.random()*28,y:.3+Math.random()*9,z:-11+Math.random()*24,vy:.22+Math.random()*.18,phase:Math.random()*Math.PI*2});const ne=new We;i.add(At);const ye=18,Ne=new ze({color:14872708,transparent:!0,opacity:0}),me=new yn(hn,Ne,ye),ke=[];for(let Y=0;Y<ye;Y++)ke.push({bx:-6.2+Y%5*3.1+(Math.random()-.5)*1.4,by:.65+Y%4*.75+Math.random()*.6,bz:-3.2+Math.floor(Y/4)*2.8+(Math.random()-.5)*1.4,sp:.45+Math.random()*.4,ph:Math.random()*Math.PI*2});i.add(me);const Ye=[],je=(Y,mt,Jt,Yt,ce,ge,he=.04)=>{const Be=new lr(Y,mt,Jt,1.7);Be.position.set(Yt,ce,ge),i.add(Be),Ye.push({light:Be,base:mt,flicker:he})};je(15771986,5.2,12.5,0,2.5,3.8,.04),je(15774300,4.6,11.5,0,4,-2.2,.03),je(6212030,2.2,5.5,-5.6,1.6,1.15,.03),je(15771986,3.2,8,5.2,2.2,3.2,.04);const _n=new Vt(2180457),Ze=new Vt(4337741),Qe=new Vt(594468);return{root:i,reflectors:[M],cameraPresets:{hero:U},rainBounds:{xMin:-14,xMax:12,zMin:-10,zMax:14,yMin:.1,yMax:13},update(Y,mt,Jt){const Yt=Jt.nightFactor,ce=.24+Yt*1;M.material.uniforms.uTime.value=Y,M.material.uniforms.uRainRipple.value=Math.max(.14,Jt.rainIntensity),M.material.uniforms.uWetness.value=Ue.lerp(.63,.82,Yt),M.material.uniforms.uFogColor.value.setHex(Jt.fog),M.material.uniforms.uFogDensity.value=Jt.fogD*.65;const ge=M.material.uniforms.color.value;Yt<.6?ge.copy(_n).lerp(Ze,Yt/.6):ge.copy(Ze).lerp(Qe,(Yt-.6)/.4),t.emissiveIntensity=.48-Yt*.39,x.emissiveIntensity=.26+Yt*.68,u.emissiveIntensity=.21+Yt*.45,Te.emissiveIntensity=.35+Yt*.95,T.update(Jt,Y),$.scale.x=.88+Math.sin(Y*12)*.14,$.scale.z=.88+Math.cos(Y*10)*.14;for(let P=0;P<V.length;P++)V[P].rotation.z=Math.sin(Y*1.8+P*.9)*.07;const he=Jt.season||"autumn";b.userData.applySeason(he),et.visible=he==="spring",Pt.visible=he==="summer",ae.visible=he==="winter";for(const P of ee)P.visible=he!=="winter";for(const P of fe)P.visible=he==="spring"||he==="summer";he==="spring"?(nt.color.setHex(16758223),_t.color.setHex(4883022),vt.color.setHex(6000966),_n.setHex(2972807)):he==="summer"?(nt.color.setHex(7316308),_t.color.setHex(3568448),vt.color.setHex(3104313),_n.setHex(1669776)):he==="winter"?(nt.color.setHex(14937591),_t.color.setHex(5004376),vt.color.setHex(9807027),_n.setHex(4219002)):(nt.color.setHex(14042418),_t.color.setHex(4873788),vt.color.setHex(10057784),_n.setHex(2376286)),Pt.visible&&(St.rotation.z=Math.sin(Y*2.4)*.14+Math.sin(Y*5.2)*.04);const Be=Y*.16%1,we=Be>.72&&Be<.88?Math.sin((Be-.72)/.16*Math.PI):0,Ae=(Be+.2)%1*3.6;qt.visible=Ae<1,qt.scale.setScalar(.09+Ae*.74),qt.material.opacity=Math.max(0,1-Ae)*.6,bt.rotation.x=we*.55,E.rotation.x=we*.65+Math.sin(Y*1.1)*.05,E.rotation.y=Math.sin(Y*.55)*.22;for(const P of K){const I=(Y*.35+P.phase)%1,O=I<.12?Math.sin(I/.12*Math.PI):0;P.mesh.position.y=P.baseY+(ae.visible?.08:0)+O*.14,P.mesh.position.x=P.baseX+Math.sin(Y*.35+P.phase)*.08,P.mesh.rotation.y=P.baseRot+Math.sin(Y*1.4+P.phase)*.25}const S=he==="summer"?1:he==="winter"?0:.78,F=Math.max(0,(Yt-.35)/.65)*S;if(me.visible=F>.02,me.visible){Ne.opacity=F*.85;for(let P=0;P<ye;P++){const I=ke[P],ft=.065*(.45+.55*Math.sin(Y*2.6+I.ph));ne.position.set(I.bx+Math.sin(Y*I.sp+I.ph)*.75,I.by+Math.sin(Y*I.sp*1.4+I.ph)*.32,I.bz+Math.cos(Y*I.sp*.8+I.ph)*.65),ne.rotation.set(0,0,0),ne.scale.set(ft,ft,ft),ne.updateMatrix(),me.setMatrixAt(P,ne.matrix)}me.instanceMatrix.needsUpdate=!0}for(const P of oe){const I=Y*P.speed+P.phase;P.mesh.position.set(P.cx+Math.cos(I)*P.rx,.02+Math.sin(Y*1.6+P.phase)*.015,P.cz+Math.sin(I)*P.rz),P.mesh.rotation.y=I*.4}for(const P of N){P.mesh.visible=he!=="winter";const I=Y*P.speed+P.phase;P.mesh.position.set(P.cx+Math.cos(I)*P.rx,.02,P.cz+Math.sin(I*1.5)*P.rz),P.mesh.rotation.y=Math.atan2(-Math.sin(I)*P.rx*P.speed,Math.cos(I*1.5)*P.rz*P.speed*1.5),P.tail.rotation.y=Math.sin(Y*7+P.phase)*.35}At.visible=he==="spring"||he==="autumn";for(let P=0;P<q;P++){const I=yt[P];I.y-=I.vy*mt,I.x+=Math.sin(Y*.9+I.phase)*.22*mt,I.z+=.12*mt,I.y<.05&&(I.y=7.8+Math.random()*2.4,I.x=-14+Math.random()*28,I.z=-11+Math.random()*24),ne.position.set(I.x,I.y,I.z),ne.rotation.set(Y+I.phase,Y*.8,I.phase),ne.scale.set(.1,.026,.085),ne.updateMatrix(),At.setMatrixAt(P,ne.matrix)}At.instanceMatrix.needsUpdate=!0;for(let P=0;P<Ye.length;P++){const I=Ye[P],O=1+Math.sin(Y*4.5+P*2.3)*I.flicker;I.light.intensity=I.base*ce*O}}}}const Je=new En(1,1,1);function Q(i,t,e,n,s,r,o,a,l=!0,c=!0){const h=new rt(Je,s);return h.scale.set(t,e,n),h.position.set(r,o,a),h.castShadow=l,h.receiveShadow=c,i.add(h),h}function ix(){const i=new Gt;i.name="HillsideAlleyWorld";const t=new Z({map:ds(5,3),roughness:.72}),e=new Z({map:ds(4,2),color:7110041,roughness:.78}),n=new Z({map:ds(4,2),color:10055008,roughness:.8}),s=new Z({map:ds(4,2),color:6062710,roughness:.8}),r=new Z({map:ps("#b49b87",2,2),roughness:.85}),o=new Z({map:ps("#647288",2,2),roughness:.88}),a=new Z({map:ps("#b5aa96",2,2),roughness:.85}),l=new Z({map:ps("#a88f78",2,2),roughness:.85}),c=new Z({map:no(3,2),roughness:.84}),h=new Z({map:no(3,2),color:10056538,roughness:.84}),f=new Z({color:2498076,roughness:.86}),d=new Z({map:eo(4,2),roughness:.9}),p=new Z({map:eo(16,2),roughness:.9}),g=new Z({map:Wa(5,1),roughness:.48,metalness:.25}),x=new Z({map:Wa(4,1),color:7773859,roughness:.52,metalness:.2}),m=new Z({color:5661043,roughness:.45,metalness:.55}),u=new Z({color:6845319,roughness:.82}),w=new Z({color:13187118,roughness:.46}),y=new Z({map:Yg(5,3),roughness:.3,metalness:.2}),M=new Z({color:2766896,roughness:.95}),U=(Ct,Ce=14262613,Ut=.55)=>new Z({map:Ct,emissive:new Vt(Ce),emissiveMap:Ct,emissiveIntensity:Ut,roughness:.55}),T=U(fs(8,4,"amber"),14589515,.58),A=U(fs(6,3,"soft"),14265698,.5),L=U(fs(5,3,"gold"),14264151,.52),b=U(fs(4,3,"soft"),13608033,.42);Q(i,180,1,180,new Z({color:2370616,roughness:.94}),0,-3.2,0,!1,!0),Q(i,130,3.8,36,M,0,1.4,-22.5,!1,!0),Q(i,120,.3,14,p,0,.05,-2.5,!1,!0),Q(i,120,2.8,1.2,p,0,-1.25,7,!0,!0),Q(i,120,.4,36,new Z({color:2568253,roughness:.9}),0,-2.45,25,!1,!0);const _=pl({width:110,height:4.8,textureSize:512,baseColor:1778224,reflectivity:.82,puddleScale:.34,mode:"road"});_.position.set(0,.02,4.35),i.add(_);const R=6.65;Q(i,72,.06,.06,m,0,.86,R),Q(i,72,.04,.04,m,0,.52,R);const V=37,H=new yn(Je,m,V),k=new We;for(let Ct=0;Ct<V;Ct++)k.position.set(-36+Ct*2,.48,R),k.scale.set(.06,.82,.06),k.rotation.set(0,0,0),k.updateMatrix(),H.setMatrixAt(Ct,k.matrix);H.instanceMatrix.needsUpdate=!0,i.add(H);const W=new rt(new nn(.48,.48,.04,18),new Z({color:4147033,roughness:.6,metalness:.4,polygonOffset:!0,polygonOffsetFactor:-2}));W.position.set(-.4,.045,4.45),i.add(W);const B=new Gt;B.position.set(.2,0,-.5),i.add(B),Q(B,6,2.7,4.4,c,-1,1.35,-.1),Q(B,6,2.55,4.4,r,-1,3.98,-.1);for(const Ct of[-4.02,-1.9,.2,2.02])Q(B,.14,5.3,.14,f,Ct,2.65,2.13),Q(B,.14,5.3,.14,f,Ct,2.65,-2.33);Q(B,6.18,.16,4.6,f,-1,2.7,-.1),Q(B,6.18,.14,4.6,f,-1,5.26,-.1);const tt=new sr;tt.moveTo(-2.22,0),tt.lineTo(2.22,0),tt.lineTo(0,1.82),tt.closePath();const X=new Es(tt,{depth:5.96,bevelEnabled:!1});X.rotateY(Math.PI/2);const ut=new rt(X,r);ut.position.set(-3.98,5.28,-.1),ut.castShadow=!0,ut.receiveShadow=!0,B.add(ut);const it=new rt(Je,t);it.scale.set(6.7,.16,3.4),it.position.set(-1,6.08,1.22),it.rotation.x=.63,it.castShadow=!0,B.add(it);const gt=new rt(Je,t);gt.scale.set(6.7,.16,3.4),gt.position.set(-1,6.08,-1.42),gt.rotation.x=-.63,gt.castShadow=!0,B.add(gt),Q(B,6.85,.22,.28,f,-1,7.12,-.1),Q(B,.05,1.3,.05,f,.1,7.72,-.1),Q(B,.72,.04,.04,f,.1,8.15,-.1),Q(B,2.25,1.82,.08,T,-2.35,1.08,2.15,!1,!1),Q(B,2.15,1.82,.08,T,.55,1.08,2.15,!1,!1);const Xt=new rt(new nn(.14,.14,.34,10),new ze({color:15227445,toneMapped:!1}));Xt.position.set(-.92,1.84,2.38),B.add(Xt),Q(B,1.82,1.12,.08,A,-2.52,3.96,2.15,!1,!1),Q(B,1.62,1.12,.08,A,.35,3.96,2.15,!1,!1),Q(B,.08,1.22,1.72,L,2.05,4.02,-.1,!1,!1),Q(B,.08,1.12,1.6,y,2.05,1.52,-.2,!1,!1);const te=new rt(Je,g);te.scale.set(6.3,.09,1.58),te.position.set(-1,2.48,2.82),te.rotation.x=.28,te.castShadow=!0,B.add(te);const $=Kg(),_t=new Z({map:$,transparent:!0,alphaTest:.35,side:kn,roughness:.9}),Bt=new Gt;Bt.position.set(-2.32,2.22,3.12);const vt=new rt(new Ti(1.78,.72),_t);vt.position.y=-.36,Bt.add(vt),Q(Bt,1.9,.04,.04,f,0,0,0,!1,!1),B.add(Bt);const $t=Qg(),re=new Z({map:$t,emissive:new Vt(14262094),emissiveMap:$t,emissiveIntensity:.45,roughness:.55}),ee=new Gt;ee.position.set(-3.55,.2,2.62),ee.rotation.y=.22,Q(ee,.48,.88,.32,f,0,.44,0),Q(ee,.4,.72,.34,re,0,.48,0,!1,!1),B.add(ee);const fe=new Gt;fe.position.set(2.26,2.95,.75),Q(fe,.42,.64,.82,new Z({color:12371151,roughness:.62}),0,0,0);const j=new rt(new nn(.21,.21,.04,12),new Z({color:2435894,roughness:.7}));j.rotation.z=Math.PI/2,j.position.set(.21,0,.14),fe.add(j),Q(fe,.07,.95,.07,u,-.1,-.58,-.34),B.add(fe);const ot=new Z({color:8015410,roughness:.78});Q(B,.56,.44,.46,new Z({color:7553589,roughness:.7}),-2.75,.42,2.48);const C=new Gt;C.position.set(-2.74,.65,2.48),C.rotation.y=-.22,C.scale.setScalar(1.35);const Ht=new Z({color:15899459,roughness:.82}),ct=new Z({color:15785666,roughness:.85}),zt=Q(C,.3,.16,.22,Ht,0,.08,0,!1,!1);Q(C,.16,.15,.16,Ht,.14,.12,.03,!1,!1),Q(C,.1,.07,.08,ct,.18,.09,.06,!1,!1),Q(C,.04,.07,.04,Ht,.12,.21,-.02,!1,!1),Q(C,.04,.07,.04,Ht,.12,.21,.08,!1,!1);const Mt=new Gt;Mt.position.set(-.1,.06,.09),Q(Mt,.2,.05,.05,Ht,-.08,0,0,!1,!1),C.add(Mt),B.add(C);const qt=Array.from({length:7},()=>{const Ct=new rt(Je,new ze({color:16773069,transparent:!0,depthWrite:!1}));return B.add(Ct),Ct});Q(B,.58,.6,.45,ot,-1.29,.5,3.13),Q(B,.42,.12,.35,f,-1.29,.86,3.13);const bt=new Gt,E=new ze({color:6305844,transparent:!0,opacity:.51,depthWrite:!1}),v=new rt(new bn(.135,10,8),E);v.position.y=.68,bt.add(v),Q(bt,.34,.56,.03,E,0,.29,0,!1,!1),bt.position.z=2.2,B.add(bt);const z=new Gt;B.add(z),Q(B,2.1,.035,.05,f,.4,3.79,2.48);for(const[Ct,Ce]of[15984857,6985389,15913901].entries()){const Ut=new Gt;Ut.position.set(-.19+.56*Ct,3.79,2.48),Q(Ut,.44,.65,.04,new Z({color:Ce}),0,-.32,0,!1),z.add(Ut)}const K=new Z({color:8867130,roughness:.85}),et=new Z({color:3892032,roughness:.85}),J=new Z({color:8099535,roughness:.72}),Pt=[];for(const[Ct,Ce,Ut]of[[.86,2.54,!0],[-3.98,2.52,!0],[-.55,2.46,!1]])Q(B,.34,.32,.34,K,Ct,.36,Ce),Q(B,.46,.3,.44,et,Ct,.62,Ce),Ut&&(Pt.push(Q(B,.18,.16,.18,J,Ct-.1,.78,Ce+.08,!1,!1)),Pt.push(Q(B,.16,.15,.16,J,Ct+.12,.74,Ce-.06,!1,!1)));const St=new Gt,Rt=new Gt;Rt.position.set(1.78,2.28,3.35);const ae=new Z({color:15920868,roughness:.85});Q(Rt,.02,.14,.02,ae,0,-.07,0,!1,!1);const ht=new rt(new bn(.11,8,8),ae);ht.position.y=-.22,Rt.add(ht),Q(Rt,.14,.04,.14,w,0,-.32,0,!1,!1);const Lt=new rt(new lo(.14,.28,8),ae);Lt.position.y=-.46,Rt.add(Lt),St.add(Rt),B.add(St);for(const Ct of[-2,-1.5,-1.04]){const Ce=new rt(new nn(.15,.14,.34,10),ot);Ce.position.set(Ct,.37,2.55),B.add(Ce)}const Ot=new Gt;Ot.position.set(-.05,.22,2.58);const Kt=new ho(.23,.03,6,14),Dt=new Z({color:1909292,roughness:.6}),se=new Z({color:12240081,roughness:.4,metalness:.5}),oe=new rt(Kt,Dt);oe.position.set(-.4,.23,0);const Te=new rt(Kt,Dt);Te.position.set(.4,.23,0),Ot.add(oe,Te),Q(Ot,.74,.04,.04,se,0,.36,0),Q(Ot,.04,.42,.04,se,.32,.44,0),Q(Ot,.04,.04,.36,se,.32,.65,0),B.add(Ot);const N=2.86,pt=2.45,q=new rt(new nn(.11,.13,8.2,10),u);q.position.set(N,4.1,pt),q.castShadow=!0,i.add(q);const nt=new rt(new nn(.24,.24,.6,12),new Z({color:2238515,roughness:.68}));nt.position.set(N+.18,5.75,pt-.1),i.add(nt),Q(i,1.45,.07,.08,f,N,7.1,pt),Q(i,1.25,.07,.08,f,N,6.5,pt);const At=new Z({color:13161182,roughness:.4});for(const Ct of[-.58,-.24,.24,.58])Q(i,.07,.14,.07,At,N+Ct,7.2,pt,!1,!1);const yt=new Gt;yt.position.set(N+.42,7.15,pt);const ne=new Z({color:2764603,roughness:.82});Q(yt,.14,.12,.2,ne,0,.08,0,!1,!1),Q(yt,.1,.1,.1,ne,0,.16,.09,!1,!1),Q(yt,.04,.04,.08,new Z({color:14264398}),0,.15,.16,!1,!1),Q(yt,.08,.05,.14,ne,0,.06,-.14,!1,!1),i.add(yt),Q(i,.8,.05,.05,m,N-.4,4.98,pt+.16);const ye=new rt(Je,new ze({color:14926724}));ye.scale.set(.4,.12,.2),ye.position.set(N-.78,4.91,pt+.2),i.add(ye);const Ne=5,me=new ze({color:15456164,transparent:!0,opacity:0}),ke=new yn(Je,me,Ne);i.add(ke);const Ye=new ll({color:1909552}),je=(Ct,Ce,Ut=.55)=>{const at=[];for(let de=0;de<=14;de++){const Ee=de/14;at.push(new D(Ue.lerp(Ct[0],Ce[0],Ee),Ue.lerp(Ct[1],Ce[1],Ee)-Math.sin(Ee*Math.PI)*Ut,Ue.lerp(Ct[2],Ce[2],Ee)))}i.add(new Sh(new xn().setFromPoints(at),Ye))};je([N,7.1,pt],[-14,7,pt],.7),je([N,7.1,pt],[18,7,pt],.7),je([N,6.5,pt],[-14,6.4,pt-.5],.6);const _n=new rt(new nn(.042,.042,2.2,8),u);_n.position.set(N+.68,1.15,pt-.06),i.add(_n);const Ze=new rt(new nn(.32,.32,.07,16),new Z({color:13204276,roughness:.55}));Ze.rotation.x=Math.PI/2,Ze.rotation.z=-.35,Ze.position.set(N+.68,2.14,pt-.02),i.add(Ze);const Qe=new rt(new nn(.26,.26,.08,16),new Z({color:8300239,roughness:.18,metalness:.8}));Qe.rotation.x=Math.PI/2,Qe.rotation.z=-.35,Qe.position.set(N+.68,2.14,pt-.01),i.add(Qe);const Y=13;for(let Ct=0;Ct<Y;Ct++){const Ce=.22+Ct*.24,Ut=1.6-Ct*.46;Q(i,2.55,Ce+.2,.5,d,3.75,Ce*.5,Ut)}Q(i,48,3.25,4.2,p,2,1.62,-6.2),Q(i,12,2.45,6,d,11.1,1.22,-1.2),Q(i,12.2,.2,6.15,u,11.1,2.52,-1.2);const mt=new D(2.68,1.1,1.65),Jt=new D(2.68,4.05,-4.15),Yt=new rt(Je,w);Yt.scale.set(.06,.06,Jt.distanceTo(mt)),Yt.position.copy(mt).add(Jt).multiplyScalar(.5),Yt.lookAt(Jt),i.add(Yt);for(let Ct=0;Ct<=4;Ct++){const Ce=Ct/4;Q(i,.055,.9,.055,w,2.68,Ue.lerp(mt.y,Jt.y,Ce)-.45,Ue.lerp(mt.z,Jt.z,Ce))}const ce=new rt(new nn(.06,.07,2,8),u);ce.position.set(5.6,4.2,-4.6),i.add(ce),Q(i,.28,.24,.28,new ze({color:14928269}),5.6,5.25,-4.6,!1,!1);const ge=Zg(),he=new Z({color:11583439,roughness:.4}),Be=new Z({map:ge,emissive:new Vt(7256268),emissiveMap:ge,emissiveIntensity:.42,roughness:.42}),we=new rt(new En(1.16,1.92,.8),[he,he,he,he,Be,he]);we.position.set(5.85,1.12,2.25),we.castShadow=!0,i.add(we);const Ae=new Gt;Ae.position.set(6.74,.18,2.28),Q(Ae,.46,.76,.44,new Z({color:3696276,roughness:.52}),0,.38,0),Q(Ae,.5,.14,.48,new Z({color:13358302,roughness:.45}),0,.82,0),Q(Ae,.22,.04,.22,new Z({color:1712169,roughness:.7}),0,.9,.04,!1,!1),i.add(Ae);const S=new Gt;S.position.set(6.45,2.62,1.38),S.rotation.y=.06,S.scale.setScalar(1.35);const F=new Z({color:1909035,roughness:.82}),P=new Z({color:15132909,roughness:.85}),I=new ze({color:15255386});Q(S,.24,.34,.26,F,0,.17,0,!1,!1),Q(S,.14,.2,.06,P,0,.14,.12,!1,!1);const O=new Gt;O.position.set(0,.39,.05),Q(O,.2,.18,.18,F,0,0,0,!1,!1),Q(O,.05,.09,.04,F,-.06,.12,0,!1,!1),Q(O,.05,.09,.04,F,.06,.12,0,!1,!1),Q(O,.035,.03,.02,I,-.045,.02,.095,!1,!1),Q(O,.035,.03,.02,I,.045,.02,.095,!1,!1),S.add(O);const ft=new Gt;ft.position.set(0,.1,-.14),Q(ft,.06,.34,.06,F,0,.16,-.04,!1,!1),S.add(ft),i.add(S);const wt=new Gt,It=new Z({color:15003383,roughness:.86}),Nt=new rt(Je,It);Nt.scale.set(6.65,.1,3.35),Nt.position.set(.2-1,6.2,-.5+1.26),Nt.rotation.x=.63,Nt.receiveShadow=!0,wt.add(Nt);const ie=new rt(Je,It);ie.scale.set(6.65,.1,3.35),ie.position.set(.2-1,6.2,-.5-1.46),ie.rotation.x=-.63,ie.receiveShadow=!0,wt.add(ie);const le=new rt(Je,It);le.scale.set(6.25,.08,1.54),le.position.set(.2-1,2.58,-.5+2.84),le.rotation.x=.28,wt.add(le),Q(wt,12.1,.08,6.08,It,11.1,2.66,-1.2,!1,!0);for(const[Ct,Ce,Ut,at,de,Ee]of[[-7.4,0,-.7,5.4,4.8,4.4],[12.2,2.4,-.8,5.4,4.8,4.6],[.8,-3.15,11.4,6,3.8,4.4],[-6.8,-3.15,11.2,6.2,3.8,4.4],[8.2,-3.15,11.2,6,3.8,4.4]]){const on=new rt(Je,It);on.scale.set(at+.45,.09,Ee*.62),on.position.set(Ct,Ce+de+.64,Ut+Ee*.25),on.rotation.x=.5,wt.add(on)}const kt=new rt(Je,It);kt.scale.set(5.1,.07,1.05),kt.position.set(-7.4,2.44,-.7+2.62),kt.rotation.x=.28,wt.add(kt);const ue=new Gt;ue.position.set(7.55,2.7,1.55),ue.rotation.y=-.35,Q(ue,.44,.38,.44,It,0,.19,0),Q(ue,.32,.3,.32,It,0,.52,0),Q(ue,.36,.08,.36,w,0,.38,0),Q(ue,.08,.16,.06,w,.12,.28,.18),Q(ue,.06,.06,.14,new Z({color:14711604}),0,.51,.2),Q(ue,.04,.04,.04,f,-.07,.56,.16,!1,!1),Q(ue,.04,.04,.04,f,.07,.56,.16,!1,!1),wt.add(ue),Q(wt,1.18,.07,.82,It,5.85,2.1,2.25,!1,!0),Q(wt,.5,.05,.48,It,6.74,1.08,2.28,!1,!0),i.add(wt);const Le=new dl(.26);Le.addVoxelTree(15,12,-20,"ginkgo",.96,7);const G=Le.buildMesh({roughness:.85});i.add(G);const Zt=new Z({color:2500915,roughness:.85}),dt=new ze({color:14464108}),st=new Z({color:10134448,roughness:.68}),jt=new sr;jt.moveTo(-.5,0),jt.lineTo(.5,0),jt.lineTo(0,.26),jt.closePath();const Tt=new Es(jt,{depth:1,bevelEnabled:!1});Tt.translate(0,0,-.5),Tt.rotateY(Math.PI/2);const Wt=(Ct,Ce,Ut,at,de,Ee,on={})=>{const{lit:fn=!1,lit2:hr=!1,lit1F:Us=!1,awning:ur=!1,balcony:fo=!1,sideWin:di=null,sideLit:Ge=!1,antenna:Fe=!1,chimney:Dn=!1,porchLamp:Bh=!1,acSide:po=null,wallMat:gl=o,woodMat:zh=c,roofMat:xl=e,awningMat:mo=g}=typeof on=="boolean"?{lit:on}:on,pe=new Gt;pe.position.set(Ct,Ce,Ut);const In=de*.5,go=de-In;Q(pe,at,In,Ee,zh,0,In*.5,0),Q(pe,at,go,Ee,gl,0,In+go*.5,0),Q(pe,at+.14,.14,Ee+.14,f,0,In,0),Q(pe,at+.14,.12,Ee+.14,f,0,de-.04,0);for(const Ve of[-at*.5,-at*.16,at*.16,at*.5])Q(pe,.11,de,.11,f,Ve,de*.5,Ee*.5+.02);for(const Ve of[-Ee*.48,0,Ee*.48])Q(pe,.1,de,.1,f,-at*.5-.01,de*.5,Ve),Q(pe,.1,de,.1,f,at*.5+.01,de*.5,Ve);const Ns=new rt(Tt,gl);Ns.scale.set(at-.04,Ee,Ee),Ns.position.set(0,de,0),Ns.castShadow=!0,Ns.receiveShadow=!0,pe.add(Ns);const Fs=new rt(Je,xl);Fs.scale.set(at+.55,.15,Ee*.65),Fs.position.set(0,de+.54,Ee*.24),Fs.rotation.x=.5,Fs.castShadow=!0,pe.add(Fs);const Os=new rt(Je,xl);Os.scale.set(at+.55,.15,Ee*.65),Os.position.set(0,de+.54,-Ee*.24),Os.rotation.x=-.5,Os.castShadow=!0,pe.add(Os),Q(pe,at+.6,.18,.24,f,0,de+1.12,0);const en=Ee*.5+.05,Ai=In+go*.52;if(Q(pe,1.38,.98,.08,fn?b:y,-at*.24,Ai,en,!1,!1),Q(pe,1.5,.08,.14,ot,-at*.24,Ai-.52,en+.03),Q(pe,.34,1.02,.1,Zt,-at*.24-.86,Ai,en+.01),Q(pe,1.28,.98,.08,hr?b:y,at*.25,Ai,en,!1,!1),Q(pe,1.4,.08,.14,ot,at*.25,Ai-.52,en+.03),fo){const Ve=In+.16;Q(pe,2.2,.1,.54,ot,-at*.18,Ve,en+.24),Q(pe,2.2,.07,.07,ot,-at*.18,Ve+.66,en+.49);for(let pi=-.95;pi<=.95;pi+=.38)Q(pe,.055,.62,.055,ot,-at*.18+pi,Ve+.33,en+.49);Q(pe,.28,.24,.26,K,-at*.18-.65,Ve+.18,en+.25),Q(pe,.34,.22,.32,et,-at*.18-.65,Ve+.38,en+.25)}if(ur){Q(pe,1.55,1.78,.08,Us?b:y,-at*.22,1.02,en,!1,!1),Q(pe,1.45,1.52,.08,hr?b:y,at*.24,1.12,en,!1,!1);const Ve=new rt(Je,mo);Ve.scale.set(at-.25,.08,1.08),Ve.position.set(0,In-.04,Ee*.5+.42),Ve.rotation.x=.28,Ve.castShadow=!0,pe.add(Ve),Q(pe,.07,de,.07,m,-at*.5+.1,de*.5,en+.06),Q(pe,1.02,.36,.4,ot,at*.22,.34,en+.38),Q(pe,.3,.28,.3,K,-at*.42,.32,en+.35),Q(pe,.38,.26,.36,et,-at*.42,.56,en+.35)}else Us&&(Q(pe,1.6,1.2,.08,b,-at*.18,1.15,en,!1,!1),Q(pe,1.8,.08,.46,mo,-at*.18,1.84,en+.16));if(Bh&&Q(pe,.2,.26,.18,dt,-at*.02,1.92,en+.14,!1,!1),di==="left"||di==="right"){const Ve=di==="left"?-at*.5-.05:at*.5+.05;Q(pe,.08,1.05,1.52,Ge?b:y,Ve,Ai,.1,!1,!1),Q(pe,.14,.08,1.66,ot,Ve,Ai-.56,.1),Q(pe,.08,1.15,1.4,y,Ve,In*.52,.15,!1,!1);const pi=new rt(Je,mo);pi.scale.set(.46,.06,1.68),pi.position.set(Ve+(di==="left"?-.18:.18),In*.52+.66,.15),pi.rotation.z=di==="left"?.26:-.26,pe.add(pi),Q(pe,.07,de,.07,m,Ve,de*.5,Ee*.44)}if(po==="left"||po==="right"){const Ve=po==="left"?-at*.5-.22:at*.5+.22;Q(pe,.38,.56,.72,st,Ve,In+.45,-1.15),Q(pe,.06,1.2,.06,u,Ve,In-.15,-1.52)}Fe&&(Q(pe,.05,1.15,.05,f,at*.18,de+1.65,0),Q(pe,.66,.04,.04,f,at*.18,de+2.02,0),Q(pe,.04,.04,.52,f,at*.18,de+1.88,0)),Dn&&(Q(pe,.2,.75,.2,m,-at*.26,de+1.25,-.55),Q(pe,.3,.06,.3,f,-at*.26,de+1.64,-.55)),i.add(pe)};Wt(-7.4,0,-.7,5.4,4.8,4.4,{lit:!0,lit1F:!0,awning:!0,balcony:!0,porchLamp:!0,antenna:!0,wallMat:a,woodMat:h,roofMat:s,awningMat:x}),Wt(-13.8,0,-.8,5.8,4.6,4.4,{lit2:!0,awning:!0,chimney:!0,wallMat:l,woodMat:c,roofMat:n}),Wt(-20.4,0,-.6,5.6,4.5,4.4,{lit:!1,awning:!0}),Wt(12.2,2.4,-.8,5.4,4.8,4.6,{lit:!0,lit2:!0,lit1F:!0,sideWin:"left",sideLit:!0,acSide:"left",antenna:!0,porchLamp:!0,wallMat:l,woodMat:h,roofMat:n,awningMat:x}),Wt(18.6,2,-.6,5.6,4.6,4.4,{lit:!0,balcony:!0,wallMat:a}),Wt(-12.5,3.2,-9.2,5.8,5,4.4,{lit:!1,chimney:!0,roofMat:n}),Wt(-5.2,3.2,-9.5,5.8,5,4.4,{lit:!0,balcony:!0,antenna:!0,wallMat:a}),Wt(2,3.2,-9.6,5.6,5.2,4.4,{lit2:!0,chimney:!0,wallMat:l,roofMat:s}),Wt(9.4,3.2,-9.4,5.8,4.8,4.4,{lit:!0,antenna:!0,wallMat:a}),Wt(16.6,3.2,-9.2,5.6,4.8,4.4,{lit:!1}),Wt(-14,-3.15,11.4,6,3.8,4.4,{antenna:!0,roofMat:n}),Wt(-6.8,-3.15,11.2,6.2,3.8,4.4,{chimney:!0,antenna:!0,roofMat:s}),Wt(.8,-3.15,11.4,6,3.8,4.4,{antenna:!0,roofMat:n}),Wt(8.2,-3.15,11.2,6,3.8,4.4,{chimney:!0,roofMat:e}),Wt(15.6,-3.15,11.5,5.8,3.8,4.4,{roofMat:s}),Wt(-10.5,-2.6,17.5,6.4,3.6,4.4,{}),Wt(-2.5,-2.6,17.8,6.4,3.6,4.4,{}),Wt(5.5,-2.6,17.6,6.4,3.6,4.4,{});const xe=96,be=new Z({color:16777215,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3}),Se=new yn(Je,be,xe),_e=new Vt,Ie=[15921387,14933974,15592161,16447730];for(let Ct=0;Ct<xe;Ct++){const Ce=Math.sin(Ct*127.1+1.3)*43758.5453,Ut=Ce-Math.floor(Ce),at=Math.sin(Ct*311.7+4.7)*43758.5453,de=at-Math.floor(at);if(Ct<66)k.position.set(-7.5+Ut*16,.055,2.3+de*3.8);else{const Ee=Math.floor(Ut*Y);k.position.set(2.8+de*1.9,.25+Ee*.24+.04,1.6-Ee*.46)}k.rotation.set(0,Ut*Math.PI*2,0),k.scale.set(.15,.018,.13),k.updateMatrix(),Se.setMatrixAt(Ct,k.matrix),_e.setHex(Ie[Ct%Ie.length]),Se.setColorAt(Ct,_e)}Se.instanceMatrix.needsUpdate=!0,Se.instanceColor&&(Se.instanceColor.needsUpdate=!0),i.add(Se);const tn=34,Re=new ze({color:15454312}),cn=new yn(Je,Re,tn),An=[];for(let Ct=0;Ct<tn;Ct++)An.push({x:-11+Math.random()*24,y:.5+Math.random()*8.5,z:-8+Math.random()*18,vy:.2+Math.random()*.16,phase:Math.random()*Math.PI*2});i.add(cn);const ui=[],fi=(Ct,Ce,Ut,at,de,Ee,on=.02)=>{const fn=new lr(Ct,Ce,Ut,1.7);fn.position.set(at,de,Ee),i.add(fn),ui.push({light:fn,base:Ce,flicker:on})};return fi(15771217,5,11.5,-.6,2,2.7,.03),fi(15774302,3.2,8.5,3.4,4.1,-.8,.02),fi(15778163,3.2,10,N-.7,4.75,pt+.3,.02),fi(7260640,3.4,7.2,5.85,1.25,3.2,.02),fi(15446114,3.4,9,-7.2,2.6,2.5,.015),fi(15446888,3.2,9.2,10.6,4.8,2.4,.015),{root:i,reflectors:[_],cameraPresets:{hero:{label:"坂道小巷",pos:[11.45,10.1,19.2],target:[.35,2.45,1.2],zoom:1.15}},rainBounds:{xMin:-14,xMax:14,zMin:-10,zMax:12,yMin:.1,yMax:13},update(Ct,Ce,Ut){const at=Ut.nightFactor,de=.18+at*1.05;_.material.uniforms.uTime.value=Ct,_.material.uniforms.uRainRipple.value=Ut.rainIntensity,_.material.uniforms.uWetness.value=Ut.rainIntensity>.05?.96:Ue.lerp(.24,.86,at),_.material.uniforms.uFogColor.value.setHex(Ut.fog),_.material.uniforms.uFogDensity.value=Ut.fogD*.6,T.emissiveIntensity=.14+at*.56,A.emissiveIntensity=.08+at*.48,L.emissiveIntensity=.08+at*.5,b.emissiveIntensity=.08+at*.42,Be.emissiveIntensity=.12+at*.33,re.emissiveIntensity=.08+at*.46;const Ee=Ct*.41;qt.forEach((Ge,Fe)=>{const Dn=(Ee+Fe/qt.length)%1;Ge.position.set(-1.29+Dn*.31+Math.sin(6*Dn+Ct)*.065,.86+Dn*1.36,3.2),Ge.scale.setScalar(.06+Dn*.11),Ge.material.opacity=Math.sin(Math.PI*Dn)*(Ut.season==="winter"?.33:.19)});const on=(Ct+2)%48;bt.visible=on<4&&at>.33,bt.position.x=-3.24+on*.36,bt.position.y=3.38+.018*Math.cos(on*8),z.visible=at<.55&&Ut.rainIntensity<.08&&Ut.snowIntensity<.08,z.children.forEach((Ge,Fe)=>{Ge.rotation.x=-.11+Math.sin(Ct*1.4+Fe)*.1}),Bt.rotation.x=Math.sin(Ct*1.65)*.065+Math.sin(Ct*3.1)*.02;const fn=Ut.season||"autumn";G.userData.applySeason(fn),St.visible=fn==="summer",wt.visible=fn==="winter",Se.visible=fn==="autumn"||fn==="spring",fn==="spring"?(be.color.setHex(16758223),Re.color.setHex(16758992),J.color.setHex(15901380),et.color.setHex(6001734),M.color.setHex(4086846)):fn==="summer"?(Re.color.setHex(8045150),J.color.setHex(7114976),et.color.setHex(3104310),M.color.setHex(2639662)):fn==="winter"?(Re.color.setHex(14937591),et.color.setHex(12110297),M.color.setHex(13951728)):(be.color.setHex(15448125),Re.color.setHex(15454312),et.color.setHex(10707500),M.color.setHex(4014637));for(const Ge of Pt)Ge.visible=fn==="spring"||fn==="summer";S.position.y=wt.visible?2.7:2.62,St.visible&&(Rt.rotation.z=Math.sin(Ct*2.1)*.14),zt.scale.y=.16*(1+Math.sin(Ct*2)*.07);const hr=Math.sin(Ct*.7)>.85?Math.sin(Ct*9)*.25:0;Mt.rotation.y=hr,O.rotation.y=Math.sin(Ct*.65)*.35;const Us=Math.max(0,Math.sin(Ct*.22))**32;O.rotation.x=.12+Math.sin(Ct*.4)*.06+Us*.62,S.scale.y=1.35+Us*.25,ft.rotation.z=Math.sin(Ct*2.2)*.24;const ur=(Ct*.28+.6)%1,fo=ur<.1?Math.sin(ur/.1*Math.PI):0;yt.position.y=7.15+fo*.12,yt.rotation.y=Math.sin(Ct*.9)*.45;const di=Math.max(0,(at-.4)/.6);if(ke.visible=di>.02,ke.visible){me.opacity=di*.72;for(let Ge=0;Ge<Ne;Ge++){const Fe=Ct*(2.6+Ge*.45)+Ge*1.7,Dn=.26+Ge%3*.11;k.position.set(N-.78+Math.cos(Fe)*Dn,4.76+Math.sin(Fe*1.7)*.14,pt+.2+Math.sin(Fe)*Dn),k.rotation.set(0,Fe,0),k.scale.set(.045,.03,.045),k.updateMatrix(),ke.setMatrixAt(Ge,k.matrix)}ke.instanceMatrix.needsUpdate=!0}for(let Ge=0;Ge<tn;Ge++){const Fe=An[Ge];Fe.y-=Fe.vy*Ce,Fe.x-=(.14+Math.sin(Ct*.9+Fe.phase)*.15)*Ce,Fe.z+=.1*Ce,Fe.y<.1&&(Fe.y=7.6+Math.random()*2,Fe.x=-11+Math.random()*24,Fe.z=-8+Math.random()*18),k.position.set(Fe.x,Fe.y,Fe.z),k.rotation.set(Ct+Fe.phase,Ct*.7,Fe.phase),k.scale.set(.11,.025,.09),k.updateMatrix(),cn.setMatrixAt(Ge,k.matrix)}cn.instanceMatrix.needsUpdate=!0;for(let Ge=0;Ge<ui.length;Ge++){const Fe=ui[Ge],Dn=1+Math.sin(Ct*3.8+Ge*1.7)*Fe.flicker;Fe.light.intensity=Fe.base*de*Dn}}}}function sx(i,t,e,n){let s=e*9173+173;const r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,[o,a,l,c,h]=n,f=(u,w,y,M,U,T)=>{i.strokeStyle=T,i.lineWidth=U,i.beginPath(),i.moveTo(u,w),i.lineTo(y,M),i.stroke()},d=(u,w,y,M)=>{i.fillStyle=M,i.fillRect(Math.round(u),Math.round(w),Math.ceil(y*1.35),Math.ceil(y))},p=r()*12-6;if(t){const u=w=>64+p*(1-w/144)+1.2*Math.sin(w*.08);for(let w=144;w>6;w-=2)f(u(w),w,u(w-2),w-2,1+w/32,"#483034");for(let w=0;w<68;w++){const y=104-w*1.48+r()*3,M=w%2?1:-1,U=(4+y*.38)*(.52+.53*r()),T=2+U*(.22+.29*r()),A=w%5<2?a:o,L=M<0||r()>.42;for(let b=0;b<=U;b++){const _=b/U,R=u(y)+M*b,V=y+T*(1-(1-_)**1.6)-2*_**6,H=(3+r()*8)*(1-_*.9);f(R,V,R+M*H*.48,V+H,1.8,A),f(R,V+.5,R+M*2,V-1-r()*4,1.5,L?l:a),r()>.43&&d(R,V-r()*4,1+r(),L?c:l),r()>.88&&d(R-1,V-3,1,h)}}return}function g(u,w,y,M,U){const T=(u+y)/2+r()*8-4,A=(w+M)/2+r()*7-3;f(u,w,T,A,U,"#402832"),f(T,A,y,M,U*.72,"#402832"),f(u-U*.29,w,T-U*.29,A,U*.24,"#885345")}g(64,145,64+p,112,10);const x=[[-38,83,18],[31,81,21],[-22,69,27],[14,62,29],[-6,48,25],[39,72,16],[-33,58,14]];for(const[u,w]of x){const y=64+u;g(64+p,115,y,w,4.7),g((y+64+p)/2,(w+115)/2,y-9,w-4,2.4)}const m=[];for(const[u,w,y]of x){const M=w+r()*10-5,U=u+64+r()*7-3;for(let T=0;T<45;T++){const A=r()*2-1,L=U+A*y,b=M+(r()-.6)*Math.sqrt(1-A*A)*y*1.12+3*Math.sin(L*.2);m.push([L,b,3+r()*6])}}m.sort((u,w)=>w[1]-u[1]);for(const[u,w,y]of m){const M=(99-w-u*.14)/56+.25*Math.sin(u*.14+w*.21),U=Math.max(0,Math.min(3,Math.floor(M*3.2+r())));for(let T=0;T<14;T++){const A=(r()*2-1)*y,L=(r()-.5)*y;d(u+A,w+L,1+r()*3.4,n[U]),T%2===0&&d(u+A-2,w+L-2,1+r(),n[U+1])}}for(const[u,w,y]of m)r()<.3&&d(u+r()*y,w-y,1.3,r()<.4?h:c)}const Mn=new En(1,1,1),Ui=.28;function lt(i,t,e,n,s,r,o,a,l=!0,c=!0){const h=new rt(Mn,s);return h.scale.set(t,e,n),h.position.set(r,o,a),h.castShadow=l,h.receiveShadow=c,i.add(h),h}function rx(){const i=new Gt;i.name="CountrysideWorld";const t=new Z({color:3888947,roughness:.94}),e=new Z({color:5665602,roughness:.92}),n=new Z({color:5854297,roughness:.95}),s=new Z({color:3289403,roughness:.86}),r=new Z({color:12235947,roughness:.46,metalness:.52}),o=new Z({color:4535081,roughness:.9}),a=new Z({map:ds(5,3),roughness:.72}),l=new Z({map:ps("#efe4d5",2,2),roughness:.86}),c=new Z({map:no(3,2),roughness:.85}),h=new Z({color:2497818,roughness:.86}),f=new Z({color:6183782,roughness:.84}),d=new Z({color:15779398,roughness:.44}),p=new Z({color:1973284,roughness:.68}),g=new Z({color:15920096,roughness:.45}),x=new Z({color:13711406,roughness:.46}),m=new Z({map:Wa(4,1),roughness:.5}),u=fs(6,3,"amber"),w=new Z({map:u,emissive:14261066,emissiveMap:u,emissiveIntensity:.55,roughness:.56});lt(i,180,.4,180,new Z({color:2966068,roughness:.96}),0,-.5,0,!1,!1);const y=pl({width:170,height:170,textureSize:512,baseColor:4944012,reflectivity:.8,puddleScale:.12,mode:"pond"});y.position.set(0,0,0),i.add(y),lt(i,130,.65,36,t,0,.25,-19.2,!1,!0);for(const G of[-10,-15,-21])lt(i,60,.3,.42,e,0,.66,G);for(const G of[-16,-9,-3,6,15])lt(i,.45,.26,11,e,G,.64,-15.5);const M=[];for(let G=5.4;G<=32;G+=5.4)M.push([0,.09,G,96,.22,.52]);for(let G=-28;G<=32;G+=8.5)Math.abs(G-3.6)<2.5||M.push([G,.09,17,.52,.22,32]);const U=new yn(Mn,e,M.length),T=new We;M.forEach(([G,Zt,dt,st,jt,Tt],Wt)=>{T.position.set(G,Zt,dt),T.scale.set(st,jt,Tt),T.rotation.set(0,0,0),T.updateMatrix(),U.setMatrixAt(Wt,T.matrix)}),U.instanceMatrix.needsUpdate=!0,i.add(U);const A=3.6,L=[[-3.7,3.85,.8,.2],[-1,7.65,-.55,3.4]],b=[];for(let G=-18.5;G<=18.5;G+=.68){const Zt=-28+Math.round((G+28)/8.5)*8.5;if(!(Math.abs(G-A)<1.55||Math.abs(G-Zt)<.48))for(let dt=1.75;dt<=18;dt+=.68)dt<2.3&&G>-5.3&&G<2.5||Math.abs(dt-Math.round(dt/5.4)*5.4)<.45||b.push([G,dt,L.some(([st,jt])=>Math.hypot(G-st,dt-jt)<.73)])}const _=new yn(Mn,new Z({roughness:.92}),b.length*7),R={value:0};_.material.onBeforeCompile=G=>{G.uniforms.breeze=R,G.vertexShader=`uniform float breeze;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       vec3 plant = (instanceMatrix * vec4(position, 1.0)).xyz;
       float wave = sin(plant.x * 0.76 + plant.z * 0.49 - breeze);
       transformed += inverse(mat3(instanceMatrix)) * vec3(wave * plant.y * plant.y * 0.17, 0.0, 0.0);`)};const V=lt(i,120,.12,38,new Z,0,-.06,20,!1,!0);i.add(_);const H=new Vt;let k;function W(G){if(G===k)return;k=G;const Zt=G==="winter",dt=G==="autumn",st=G==="spring";V.visible=dt||Zt,V.material.color.setHex(Zt?12570329:9794369),y.visible=!V.visible;const jt=Zt?11245167:dt?13209133:st?8571740:5478706;_.count=0;function Tt(Wt,xe,be,Se,_e,Ie,tn,Re){T.position.set(Wt,xe,be),T.scale.set(Se,_e,Se),T.rotation.set(0,0,Ie),T.updateMatrix(),_.setMatrixAt(_.count,T.matrix),_.setColorAt(_.count++,H.setHex(tn).multiplyScalar(Re))}b.forEach(([Wt,xe,be],Se)=>{const _e=Math.sin(Wt*13.4+xe*6.7);if(y.visible&&be||Zt&&Math.sin(Wt*1.3+xe)+Math.cos(xe*2.6)+_e<.72)return;Wt+=_e*.065,xe+=Math.sin(Se*8.3)*.06;const Ie=(Zt?.17:st?.24:dt?.68:.54)*(1+.13*_e),tn=.93+.17*Math.sin(Wt+xe*1.8)+.09*_e;Tt(Wt,Ie/2,xe,.075,Ie,0,jt,tn);for(const Re of[-1,1])Tt(Wt+Re*Ie*.22,Ie*.38,xe,.062,Ie*.82,-Re*.48,jt,tn*1.2),!Zt&&!st&&Tt(Wt+Re*.08,Ie*.39,xe+Re*.1,.072,Ie*.79,-Re*.24,jt,tn*.75);if(dt){const Re=Se%3?1:-1;Tt(Wt+Re*.085,Ie,xe,.088,.22,-Re*1.4,16765780,tn),Tt(Wt+Re*.2,Ie-.08,xe,.095,.19,Re*.42,16169021,tn)}}),_.instanceMatrix.needsUpdate=!0,_.instanceColor.needsUpdate=!0,_.computeBoundingSphere()}const B=new dl(Ui),tt=[],X=new Ti(14.5*Ui,16.5*Ui).translate(0,8.25*Ui,0);function ut(G,Zt,dt,st,jt,Tt){const Wt=st==="ginkgo"||st==="summer"&&Tt%2===0,xe=st==="pine"?"pine":Wt?"canopy_alt":"canopy",be=document.createElement("canvas");be.width=128,be.height=144;const Se=new yh(be);Se.colorSpace=wn,Se.magFilter=Se.minFilter=Ke,Se.generateMipmaps=!1;const _e=new rt(X,new Lg({map:Se,alphaTest:.45,side:kn,emissiveMap:Se,emissive:6645093}));_e.position.set(G*Ui,(Zt-.53)*Ui,dt*Ui),_e.scale.setScalar(jt),_e.rotation.y=.42,_e.castShadow=!0,i.add(_e),tt.push({role:xe,seed:Tt,map:Se,ctx:be.getContext("2d")})}let it;function gt(G){if(it!==G){it=G;for(const{role:Zt,seed:dt,map:st,ctx:jt}of tt){const Tt=Ih[G][Zt],Wt=[Tt.deep,Tt.low,Tt.mid,Tt.top].map(xe=>"#"+H.setHex(xe).getHexString());Wt.push("#"+H.setHex(Tt.top).lerp(new Vt(16774085),.43).getHexString()),jt.clearRect(0,0,128,144),sx(jt,Zt==="pine",dt,Wt),st.needsUpdate=!0}}}ut(-36,2,-16,"pine",1.15,14),ut(-28,2,-22,"summer",1.12,13),ut(-22,2,-11,"ginkgo",.92,15),ut(-26,2,-14,"summer",1.05,11),ut(-21,2,-19,"summer",1.12,1),ut(-10,2,-24,"pine",1.22,2),ut(2,2,-28,"pine",1.18,16),ut(12,2,-33,"summer",1.1,3),ut(24,2,-16,"summer",1.12,4),ut(29,2,-12,"ginkgo",.96,5),ut(38,2,-22,"summer",1.1,12);for(let G=0;G<155;G++){const Zt=G*37%105-56,dt=-9-G*17%53;Math.abs(Zt)<24&&dt>-32||B.box(Zt,2,dt,Zt+G%4,2,dt,6588230,.02,"ground",G%3?"top":"low")}for(let G=0;G<11;G++)ut(-52+G*8,2,-47-G%3*3,G%3?"pine":"summer",.72+G%4*.08,G+25);const Xt=B.buildMesh({roughness:.88,metalness:.02});i.add(Xt),lt(i,120,.34,2.1,n,0,.24,0,!1,!0),lt(i,120,.07,.07,r,0,.45,-.46,!1,!0),lt(i,120,.07,.07,r,0,.45,.46,!1,!0);const te=96,$=new yn(Mn,o,te);for(let G=0;G<te;G++)T.position.set(-34+G*.72,.42,0),T.scale.set(.15,.05,1.4),T.rotation.set(0,0,0),T.updateMatrix(),$.setMatrixAt(G,T.matrix);$.instanceMatrix.needsUpdate=!0,i.add($),lt(i,2.3,.34,42,s,A,.24,22,!1,!0),lt(i,2.3,.06,2.1,s,A,.435,0,!1,!0);const _t=lt(i,2.3,.12,1.45,s,A,.47,-1.76,!1,!0);_t.rotation.x=.11,lt(i,4.5,.05,.84,n,2.42,.59,-2.88,!1,!0);const Bt=new Z({color:13223096,roughness:.78});lt(i,.08,.02,24,Bt,A-.98,.42,13.05,!1,!0),lt(i,.08,.02,24,Bt,A+.98,.42,13.05,!1,!0);for(let G=3.2;G<=12.2;G+=3)for(const Zt of[-1,1])lt(i,.09,.56,.09,g,A+Zt*1.18,.56,G),lt(i,.1,.1,.1,x,A+Zt*1.18,.8,G,!1,!1);const vt=new Z({color:5052440,roughness:.4}),$t=new ze({color:16726843,toneMapped:!1}),re=[],ee=[];function fe(G,Zt,dt){const st=new Gt;st.position.set(G,.41,Zt),i.add(st);for(let Se=0;Se<6;Se++)lt(st,.11,.38,.11,Se%2===0?d:p,0,.19+Se*.38,0);const jt=new rt(Mn,d);jt.scale.set(.8,.09,.05),jt.position.set(0,2.3,.09),jt.rotation.z=.6;const Tt=new rt(Mn,d);Tt.scale.set(.8,.09,.05),Tt.position.set(0,2.3,.09),Tt.rotation.z=-.6,st.add(jt,Tt);const Wt=new rt(new bn(.1,8,8),$t);Wt.position.set(-.2,1.82,.1);const xe=new rt(new bn(.1,8,8),vt);xe.position.set(.2,1.82,.1),st.add(Wt,xe),re.push({lampL:Wt,lampR:xe});const be=new Gt;be.position.set(0,.85,0);for(let Se=0;Se<6;Se++)lt(be,.36,.065,.065,Se%2===0?d:p,dt*(.22+Se*.36),0,0,!1,!1);st.add(be),ee.push({pivot:be,armDir:dt})}fe(A-1.3,1.32,1),fe(A+1.3,-1.32,-1);const j=new Gt;j.position.set(-2.4,.4,-1.95),i.add(j),lt(j,5.2,.36,1.5,n,0,.18,0),lt(j,5.2,.04,.1,d,0,.37,.62,!1,!0),lt(j,2.8,1.65,.1,c,-.4,1.18,-.58),lt(j,.1,1.65,.96,c,-1.75,1.18,-.14),lt(j,.1,1.65,.96,c,.95,1.18,-.14);const ot=new rt(Mn,m);ot.scale.set(3.2,.1,1.48),ot.position.set(-.4,2.06,-.06),ot.rotation.x=-.14,j.add(ot),lt(j,1.8,.2,.38,c,-.4,.56,-.3);const C=new rt(new bn(.11,8,8),new ze({color:14598785}));C.position.set(-.4,1.82,.12),j.add(C),lt(j,.76,.52,.04,new Z({color:3104326,roughness:.75}),-.4,1.28,-.5,!1,!1);const Ht=new Z({map:jg(),roughness:.55});lt(j,.07,1.25,.07,f,1.22,.96,-.18),lt(j,1.22,.56,.07,Ht,1.22,1.42,-.18,!1,!1);const ct=new Gt;ct.position.set(-5.15,.56,-1.78),ct.rotation.y=.26;const zt=new ho(.22,.03,6,12),Mt=new Z({color:1974827,roughness:.65}),qt=new Z({color:6062755,roughness:.45,metalness:.45}),bt=new rt(zt,Mt);bt.position.set(-.38,.22,0);const E=new rt(zt,Mt);E.position.set(.38,.22,0),ct.add(bt,E),lt(ct,.72,.04,.04,qt,0,.34,0),lt(ct,.04,.4,.04,qt,.3,.42,0),lt(ct,.04,.04,.34,qt,.3,.62,0),i.add(ct);const v=new Gt;v.position.set(-.6,.52,-5.6),i.add(v),lt(v,5.6,2.5,3.8,l,0,1.25,0);const z=new sr;z.moveTo(-1.9,0),z.lineTo(1.9,0),z.lineTo(0,1.08);const K=new Es(z,{depth:5.6,bevelEnabled:!1});K.rotateY(Math.PI/2),K.translate(-2.8,2.5,0),v.add(new rt(K,c)),lt(v,5.7,.64,3.9,c,0,.32,0),lt(v,4,1.38,.1,w,0,1.14,1.92,!1,!1),lt(v,.1,1.28,1.8,w,2.82,1.14,.15,!1,!1);const et=new rt(Mn,a);et.scale.set(6.6,.15,3.1),et.position.set(0,3.02,1.08),et.rotation.x=.5,et.castShadow=!0,v.add(et);const J=new rt(Mn,a);J.scale.set(6.6,.15,3.1),J.position.set(0,3.02,-1.08),J.rotation.x=-.5,J.castShadow=!0,v.add(J),lt(v,6.75,.2,.26,h,0,3.84,0),lt(v,.22,.92,.22,p,-1.65,3.85,-.65),lt(v,.34,.08,.34,p,-1.65,4.35,-.65);const Pt=new Gt;Pt.position.set(5.45,.52,-2.05),Pt.rotation.y=-.35;const St=new Z({color:7962762,roughness:.92});lt(Pt,.62,.26,.62,St,0,.13,0),lt(Pt,.32,.48,.28,St,0,.48,0);const Rt=new rt(new bn(.15,8,8),St);Rt.position.set(0,.84,0),Pt.add(Rt),lt(Pt,.26,.22,.06,x,0,.56,.15,!1,!1),lt(Pt,.28,.1,.28,x,0,.95,0,!1,!1),i.add(Pt);const ae=10,ht=new ze({color:14275788,transparent:!0,opacity:.22,depthWrite:!1}),Lt=new yn(Mn,ht,ae);i.add(Lt);const Ot=new Gt;Ot.position.set(.95,.615,-2.85),Ot.rotation.y=.22,Ot.scale.setScalar(1.24);const Kt=new Z({color:13732419,roughness:.82}),Dt=new Z({color:15918284,roughness:.85});lt(Ot,.3,.36,.38,Kt,0,.24,0),lt(Ot,.22,.26,.14,Dt,0,.2,.16,!1,!1),lt(Ot,.08,.22,.08,Dt,-.09,.11,.12,!1,!1),lt(Ot,.08,.22,.08,Dt,.09,.11,.12,!1,!1),lt(Ot,.32,.06,.3,x,0,.42,.04,!1,!1);const se=new Gt;se.position.set(0,.52,.08),lt(se,.28,.24,.26,Kt,0,0,0,!1,!1),lt(se,.16,.11,.14,Dt,0,-.04,.14,!1,!1),lt(se,.06,.05,.05,p,0,-.02,.21,!1,!1),lt(se,.07,.11,.05,Kt,-.09,.15,0,!1,!1),lt(se,.07,.11,.05,Kt,.09,.15,0,!1,!1),Ot.add(se);const oe=new Gt;oe.position.set(0,.28,-.2),lt(oe,.09,.22,.12,Kt,0,.1,-.04,!1,!1),lt(oe,.09,.1,.1,Dt,0,.2,.02,!1,!1),Ot.add(oe),i.add(Ot);const Te=new Z({color:15592164,roughness:.72}),N=new Z({color:14262587,roughness:.55}),pt=[];for(const[G,Zt,dt,st]of L){const jt=new Gt;jt.position.set(G,.02,Zt),jt.rotation.y=dt,lt(jt,.04,.44,.04,p,-.05,.22,0,!1,!1),lt(jt,.04,.44,.04,p,.05,.22,0,!1,!1);const Tt=new Gt;Tt.position.set(0,.48,0),lt(Tt,.19,.17,.4,Te,0,0,0,!1,!1);const Wt=new Gt;Wt.position.set(0,.06,.17),lt(Wt,.07,.32,.07,Te,0,.16,.02,!1,!1),lt(Wt,.1,.1,.15,Te,0,.34,.07,!1,!1),lt(Wt,.04,.04,.18,N,0,.33,.2,!1,!1),Tt.add(Wt),jt.add(Tt),i.add(jt),pt.push({group:jt,body:Tt,neck:Wt,phase:st})}const q=[],nt=new Z({color:2501949,roughness:.78});for(const[G,Zt]of[[.28,.5],[.48,2.1],[.68,4.2]]){const dt=Ue.lerp(-5.6,6.8,G),st=6.2-Math.sin(G*Math.PI)*.48,jt=new Gt;jt.position.set(dt,st+.04,-2.32),jt.rotation.y=Zt>3?-.35:.3,lt(jt,.12,.1,.16,nt,0,.06,0,!1,!1),lt(jt,.09,.08,.08,nt,0,.12,.08,!1,!1),lt(jt,.06,.04,.13,nt,0,.05,-.12,!1,!1),i.add(jt),q.push({mesh:jt,baseY:st+.04,baseRot:jt.rotation.y,phase:Zt})}const At=new Gt,yt=new Gt;yt.position.set(-1.35,2.28,-1.25),lt(yt,.02,.14,.02,g,0,-.07,0,!1,!1);const ne=new rt(new bn(.1,8,8),new Z({color:9229542,transparent:!0,opacity:.85,roughness:.2}));ne.position.y=-.2,yt.add(ne),lt(yt,.07,.3,.02,x,0,-.44,0,!1,!1),At.add(yt),i.add(At);const ye=new Gt,Ne=new Z({color:15003383,roughness:.86}),me=new rt(Mn,Ne);me.scale.set(6.55,.1,3.05),me.position.set(-.6,.52+3.14,-5.6+1.12),me.rotation.x=.5,me.receiveShadow=!0,ye.add(me);const ke=new rt(Mn,Ne);ke.scale.set(6.55,.1,3.05),ke.position.set(-.6,.52+3.14,-5.6-1.12),ke.rotation.x=-.5,ke.receiveShadow=!0,ye.add(ke);const Ye=new rt(Mn,Ne);Ye.scale.set(3.18,.08,1.46),Ye.position.set(-2.8,.4+2.15,-2.01),Ye.rotation.x=-.14,ye.add(Ye),lt(ye,.4,.06,.36,Ne,A-1.5,1.43,-1.95,!1,!0);const je=new Gt;je.position.set(6.35,.52,-2.25),je.rotation.y=-.4,lt(je,.42,.36,.42,Ne,0,.18,0),lt(je,.3,.28,.3,Ne,0,.5,0),lt(je,.34,.07,.34,x,0,.36,0),lt(je,.05,.05,.12,new Z({color:14711604}),0,.49,.18),ye.add(je),i.add(ye);const _n=30,Ze=new ze({color:15904198}),Qe=new yn(Mn,Ze,_n),Y=[];for(let G=0;G<_n;G++)Y.push({x:-14+Math.random()*28,y:.6+Math.random()*7.8,z:-10+Math.random()*22,vy:.2+Math.random()*.18,ph:Math.random()*Math.PI*2});i.add(Qe);const mt=16,Jt=new ze({color:14477430,transparent:!0,opacity:0}),Yt=new yn(Mn,Jt,mt),ce=[];for(let G=0;G<mt;G++)ce.push({bx:-8.5+G%5*4+(Math.random()-.5)*1.5,by:.55+G%3*.42+Math.random()*.35,bz:2.2+Math.floor(G/5)*3.4+(Math.random()-.5)*1.2,sp:.42+Math.random()*.38,ph:Math.random()*Math.PI*2});i.add(Yt);for(let G=-10.5;G<=-4.5;G+=1.2)lt(i,.09,.62,.09,c,G,.86,-3.55);lt(i,6.2,.08,.06,c,-7.5,1.02,-3.55),lt(i,6.2,.08,.06,c,-7.5,.72,-3.55),lt(i,4.4,1.9,3.2,l,14.2,1.45,-8.8),lt(i,5.2,.9,3.8,a,14.2,2.8,-8.8),lt(i,.1,.56,.1,p,A-1.5,.72,-1.95),lt(i,.38,.48,.34,x,A-1.5,1.16,-1.95);const ge=[-26,-18,-11.5,-5.6,6.8,14.5,22,30],he=new ll({color:2498860});for(let G=0;G<ge.length;G++){const Zt=ge[G];if(lt(i,.14,6.4,.14,f,Zt,3.6,-2.32),lt(i,1.05,.06,.06,h,Zt,6.2,-2.32),G<ge.length-1){const dt=[];for(let st=0;st<=10;st++){const jt=st/10;dt.push(new D(Ue.lerp(Zt,ge[G+1],jt),6.2-Math.sin(jt*Math.PI)*.48,-2.32))}i.add(new Sh(new xn().setFromPoints(dt),he))}}lt(i,5.35,.28,1.15,n,-2.4,.61,1.44),lt(i,5.35,.03,.08,d,-2.4,.76,.99);for(let G=0;G<4;G++)lt(i,.55,.25,1.12,n,.55+G*.55,.54-G*.085,1.44);for(const G of[-4.8,-2.4,0])lt(i,.18,.65,.95,h,G,.25,1.44);const Be=[],we=new Gt,Ae=new Z({color:2842951,roughness:.48}),S=new Z({color:15590606,roughness:.5}),F=new Vt(4617096),P=new Vt(16764282),I=new ze,O=new ze({color:15458232}),ft=new ze({color:14238520}),wt=new Z({color:10134189,roughness:.65});function It(G,Zt){const dt=new Gt;if(dt.position.x=G,lt(dt,4.8,.64,1.4,Ae,0,.58,0,!1,!0),lt(dt,4.8,.68,1.38,S,0,1.24,0,!1,!0),lt(dt,4.9,.14,1.44,f,0,1.65,0,!1,!0),lt(dt,4.2,.24,1.12,p,0,.18,0,!1,!1),lt(dt,1.15,.18,.86,wt,-.75,1.8,0,!1,!1),lt(dt,4.82,.06,1.42,d,0,.9,0,!1,!1),Zt){lt(dt,.08,.5,1.12,I,2.41,1.22,0,!1,!1),lt(dt,.09,.16,.54,p,2.42,1.54,0,!1,!1),lt(dt,.08,.48,.08,S,2.46,1.22,0,!1,!1);for(const st of[-.43,.43])lt(dt,.09,.16,.18,O,2.43,.73,st,!1,!1);lt(dt,.58,.05,.8,p,1,2.18,0,!1,!1),lt(dt,.05,.48,.05,p,1,1.94,-.22,!1,!1),lt(dt,.05,.48,.05,p,1,1.94,.22,!1,!1)}else lt(dt,.08,.5,1.12,I,-2.41,1.22,0,!1,!1),lt(dt,.09,.12,.14,ft,-2.43,.72,-.42,!1,!1),lt(dt,.09,.12,.14,ft,-2.43,.72,.42,!1,!1);for(const st of[-1.74,1.74]){lt(dt,.73,1.18,.05,p,st,.93,.7,!1,!1),Zt&&lt(dt,.62,.99,.01,I,st,.93,.73,!1,!1);for(const jt of[-.16,.16]){const Tt=new Gt;Tt.position.set(st+jt,0,.75),dt.add(Tt),lt(Tt,.29,1.12,.05,Ae,0,.93,0,!1,!1),lt(Tt,.22,.45,.05,I,0,1.22,.03,!1,!1),Zt&&Be.push({door:Tt,x:st,dx:jt})}lt(dt,.86,.24,1.3,p,st,.15,0,!1,!1)}for(const st of[-.85,0,.85])lt(dt,.76,.53,1.41,p,st,1.22,0,!1,!1),lt(dt,.66,.43,1.43,I,st,1.22,0,!1,!1),lt(dt,.66,.05,1.45,S,st,1.32,0,!1,!1);return dt}we.add(It(2.6,!0)),we.add(It(-2.6,!1)),lt(we,.48,1.1,1.05,p,0,.98,0,!1,!1),we.position.set(-20,.42,0),i.add(we);const Nt=[],ie=(G,Zt,dt,st,jt,Tt)=>{const Wt=new lr(G,Zt,dt,1.7);Wt.position.set(st,jt,Tt),i.add(Wt),Nt.push({light:Wt,base:Zt})};ie(15772500,4.4,11.5,-.6,2.2,-3.1),ie(15780989,3,8,-2.6,2.2,-1.6);const le=new lr(15781762,3.2,8.5,1.7);le.position.set(2.4,1.3,0),we.add(le);const kt=new Vt(2642040),ue=new Vt(5846598),Le=new Vt(726310);return{root:i,reflectors:[y],cameraPresets:{hero:{label:"田园电车",pos:[10.85,11.45,18.05],target:[.65,1.65,-1.15],zoom:1.05}},rainBounds:{xMin:-16,xMax:16,zMin:-12,zMax:16,yMin:.2,yMax:13},update(G,Zt,dt){const st=dt.nightFactor,jt=.2+st*1.05,Tt=dt.season||"summer";W(Tt),gt(Tt),R.value=G*1.35,y.material.uniforms.uTime.value=G,y.material.uniforms.uRainRipple.value=Math.max(.14,dt.rainIntensity),y.material.uniforms.uWetness.value=Ue.lerp(.69,.85,st),y.material.uniforms.uFogColor.value.setHex(dt.fog),y.material.uniforms.uFogDensity.value=dt.fogD*.6;const Wt=y.material.uniforms.color.value;st<.6?Wt.copy(kt).lerp(ue,st/.6):Wt.copy(ue).lerp(Le,(st-.6)/.4),w.emissiveIntensity=.08+st*.54;const xe=(G+5)%32,be=xe<5?-33+xe*4:xe<9?-5-.5*(9-xe)**2:xe<15?-5:xe<19?-5+.5*(xe-15)**2:3+(xe-19)*4,Se=Math.min(1,Math.max(0,9-xe,xe-15)/4),_e=Ue.smoothstep(xe,9.5,10.4)-Ue.smoothstep(xe,13.5,14.4);for(const{door:Ut,x:at,dx:de}of Be)Ut.position.x=at+de*(1+2*_e);we.position.x=be;const Ie=xe>=13.5&&be<A+6.8,tn=Ie?0:1.32;for(const Ut of ee)Ut.pivot.rotation.z+=(Ut.armDir*tn-Ut.pivot.rotation.z)*Math.min(1,Zt*3.8);const Re=Math.floor(G*2.8)%2===0;for(const Ut of re)Ut.lampL.material=Ie&&Re?$t:vt,Ut.lampR.material=Ie&&!Re?$t:vt;I.color.copy(F).lerp(P,st*st),le.intensity=.6+st*2.8;for(const Ut of Nt)Ut.light.intensity=Ut.base*jt;if(Xt.userData.applySeason(Tt),At.visible=Tt==="summer",ye.visible=Tt==="winter",Tt==="spring"?(t.color.setHex(5406788),e.color.setHex(6525262),kt.setHex(3171215),Qe.visible=!0,Ze.color.setHex(16758223)):Tt==="autumn"?(t.color.setHex(6382390),e.color.setHex(7893566),kt.setHex(2772334),Qe.visible=!0,Ze.color.setHex(14243378)):Tt==="winter"?(t.color.setHex(14083056),e.color.setHex(14543090),kt.setHex(4547968),Qe.visible=!0,Ze.color.setHex(14937591)):(t.color.setHex(5404489),e.color.setHex(4682554),kt.setHex(2256520),Qe.visible=!1),At.visible&&(yt.rotation.z=Math.sin(G*2.5)*.15+Math.sin(G*5)*.04),Qe.visible){for(let Ut=0;Ut<_n;Ut++){const at=Y[Ut];at.y-=at.vy*Zt,at.x+=(.28+Math.sin(G*.9+at.ph)*.18)*Zt,(at.y<.06||at.x>16)&&(at.y=7.2+Math.random()*2,at.x=-14+Math.random()*28,at.z=-10+Math.random()*22),T.position.set(at.x,at.y,at.z),T.rotation.set(G+at.ph,G*.7,at.ph),T.scale.set(.1,.025,.08),T.updateMatrix(),Qe.setMatrixAt(Ut,T.matrix)}Qe.instanceMatrix.needsUpdate=!0}const cn=Math.abs(be-.05)<11,An=cn?Ue.clamp(Math.atan2(be-Ot.position.x,2.85)-.22,-.75,.75):Math.sin(G*.5)*.22;se.rotation.y+=(An-se.rotation.y)*Math.min(1,Zt*4.5),se.rotation.z=cn?.08:0;const ui=cn?12:4.2;oe.rotation.z=Math.sin(G*ui)*(cn?.34:.18);for(const Ut of pt){Ut.group.visible=y.visible;const at=(G*.14+Ut.phase)%1,de=at>.74&&at<.88?Math.sin((at-.74)/.14*Math.PI):0;Ut.body.rotation.x=de*.52,Ut.neck.rotation.x=de*.62+Math.sin(G*1.1+Ut.phase)*.05,Ut.neck.rotation.y=Math.sin(G*.5+Ut.phase)*.24}for(const Ut of q){const at=(G*.25+Ut.phase)%1,de=at<.1?Math.sin(at/.1*Math.PI):0;Ut.mesh.position.y=Ut.baseY+de*.1,Ut.mesh.rotation.y=Ut.baseRot+Math.sin(G*1.2+Ut.phase)*.25}ht.opacity=Tt==="winter"?.3:.2;for(let Ut=0;Ut<ae;Ut++){const at=(G*.24+Ut/ae)%1,de=.14+at*.32,Ee=at<.15?at/.15:1-Math.max(0,(at-.65)/.35),on=de*Math.max(.01,Ee);T.position.set(-2.25+at*1.45+Math.sin(G*1.1+Ut)*.16,4.95+at*2.6,-6.25-at*.45+Math.cos(G*.9+Ut)*.12),T.rotation.set(G*.25+Ut,G*.2,0),T.scale.set(on,on*.78,on),T.updateMatrix(),Lt.setMatrixAt(Ut,T.matrix)}Lt.instanceMatrix.needsUpdate=!0;const fi=Tt==="summer"?1:Tt==="winter"?0:.78,Ct=Math.max(0,(st-.35)/.65)*fi;if(Yt.visible=Ct>.02,Yt.visible){Jt.opacity=Ct*.82;for(let Ut=0;Ut<mt;Ut++){const at=ce[Ut],Ee=.06*(.45+.55*Math.sin(G*2.5+at.ph));T.position.set(at.bx+Math.sin(G*at.sp+at.ph)*.72,at.by+Math.sin(G*at.sp*1.4+at.ph)*.28,at.bz+Math.cos(G*at.sp*.8+at.ph)*.65),T.rotation.set(0,0,0),T.scale.set(Ee,Ee,Ee),T.updateMatrix(),Yt.setMatrixAt(Ut,T.matrix)}Yt.instanceMatrix.needsUpdate=!0}return{trainPresence:Math.max(0,1-Math.abs(be-.5)/14)*Se,crossingActive:Ie}}}}function ox(){return new Dh({uniforms:{tDiffuse:{value:null},uDither:{value:.008},uVignette:{value:.12}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float uDither;
      uniform float uVignette;
      varying vec2 vUv;

      float bayer4(vec2 p) {
        vec2 m = mod(floor(p), 4.0);
        int idx = int(m.x) + int(m.y) * 4;
        if (idx == 0) return 0.0 / 16.0;
        if (idx == 1) return 8.0 / 16.0;
        if (idx == 2) return 2.0 / 16.0;
        if (idx == 3) return 10.0 / 16.0;
        if (idx == 4) return 12.0 / 16.0;
        if (idx == 5) return 4.0 / 16.0;
        if (idx == 6) return 14.0 / 16.0;
        if (idx == 7) return 6.0 / 16.0;
        if (idx == 8) return 3.0 / 16.0;
        if (idx == 9) return 11.0 / 16.0;
        if (idx == 10) return 1.0 / 16.0;
        if (idx == 11) return 9.0 / 16.0;
        if (idx == 12) return 15.0 / 16.0;
        if (idx == 13) return 7.0 / 16.0;
        if (idx == 14) return 13.0 / 16.0;
        return 5.0 / 16.0;
      }

      void main() {
        vec4 texel = texture2D(tDiffuse, vUv);
        vec3 col = texel.rgb + (bayer4(gl_FragCoord.xy) - 0.5) * uDither;

        // Indigo shadows and softly warmed highlights, shared across the three scenes.
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(vec3(luma), col, 1.06);
        col += vec3(0.085, 0.100, 0.165) * pow(1.0 - clamp(luma, 0.0, 1.0), 2.5);
        col *= vec3(1.02, 1.0, 0.975);
        col = floor(col * 31.0 + 0.5) / 31.0;

        // Warm gallery vignette drawing the eye toward the sanctuary
        vec2 dist = (vUv - vec2(0.5, 0.5)) * vec2(1.38, 1.48);
        col *= clamp(1.0 - dot(dist, dist) * uVignette, 0.62, 1.0);

        gl_FragColor = vec4(max(col, 0.0), texel.a);
      }
    `})}function ax(){const i=new bn(95,20,14),t=new ln({side:mn,depthWrite:!1,fog:!1,uniforms:{uTopColor:{value:new Vt(725280)},uMidColor:{value:new Vt(1252144)},uBottomColor:{value:new Vt(1713211)},uSunDir:{value:new D(-.6,.25,-.75).normalize()},uSunColor:{value:new Vt(16765578)},uSunGlow:{value:0},uStarVis:{value:0},uTime:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uBottomColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uSunGlow;
      uniform float uStarVis;
      uniform float uTime;
      varying vec3 vDir;

      float starHash(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y * 1.45, -0.2, 1.0);
        vec3 col = mix(uBottomColor, uMidColor, smoothstep(-0.08, 0.28, h));
        col = mix(col, uTopColor, smoothstep(0.24, 0.85, h));

        if (uSunGlow > 0.01) {
          float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunDot, 10.0) * 0.42 * uSunGlow;
          col += uSunColor * smoothstep(0.992, 0.9985, sunDot) * 1.15 * uSunGlow;
        }

        // Sparse delicate twinkling pixel stars on clear nights (zero extra draw calls!)
        if (uStarVis > 0.01 && d.y > 0.04) {
          vec2 skyUv = vec2(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0))) * 46.0;
          vec2 cell = floor(skyUv);
          float rnd = starHash(cell);
          if (rnd > 0.986) {
            vec2 f = fract(skyUv) - 0.5;
            float starDot = step(length(f), 0.22);
            float twinkle = 0.55 + 0.45 * sin(uTime * (1.8 + rnd * 3.0) + rnd * 40.0);
            col += vec3(0.76, 0.85, 0.98) * starDot * twinkle * uStarVis * smoothstep(0.04, 0.25, d.y) * 0.65;
          }
        }

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),e=new rt(i,t);return e.renderOrder=-10,{mesh:e,setColors({top:n,mid:s,bottom:r,sunDir:o,sunColor:a=16770216,sunGlow:l=0,starVisibility:c=0},h=0){t.uniforms.uTopColor.value.setHex(n),t.uniforms.uMidColor.value.setHex(s),t.uniforms.uBottomColor.value.setHex(r),o&&t.uniforms.uSunDir.value.set(...o).normalize(),t.uniforms.uSunColor.value.setHex(a),t.uniforms.uSunGlow.value=l,t.uniforms.uStarVis.value=c,t.uniforms.uTime.value=h}}}const Ni=[{h:0,top:330004,mid:725540,bottom:1187126,fog:725540,fogD:.0075,amb:2504801,ambI:.44,hemiSky:4548523,hemiGnd:856348,hemiI:.46,sunCol:8300779,sunI:1.08,rimCol:5538523,rimI:.56,sunGlow:.12,sunGlowCol:13624063,nightFactor:1,bloom:.14,bloomThr:.9},{h:5.8,top:2241116,mid:7035525,bottom:15113358,fog:8020605,fogD:.0062,amb:7891596,ambI:.56,hemiSky:15904430,hemiGnd:2499382,hemiI:.6,sunCol:16757634,sunI:1.65,rimCol:9348331,rimI:.54,sunGlow:.65,sunGlowCol:16765624,nightFactor:.56,bloom:.11,bloomThr:.92},{h:8.5,top:3177169,mid:7583472,bottom:14282492,fog:10407410,fogD:.0042,amb:10075355,ambI:.62,hemiSky:13428991,hemiGnd:4413258,hemiI:.72,sunCol:16773324,sunI:2.35,rimCol:9750783,rimI:.5,sunGlow:.35,sunGlowCol:16774614,nightFactor:.1,bloom:.08,bloomThr:.95},{h:13,top:2519244,mid:6532331,bottom:12903930,fog:9881584,fogD:.0038,amb:11061222,ambI:.64,hemiSky:13954303,hemiGnd:4809039,hemiI:.74,sunCol:16774880,sunI:2.5,rimCol:10408191,rimI:.5,sunGlow:.28,sunGlowCol:16776166,nightFactor:0,bloom:.07,bloomThr:.96},{h:17.6,top:2500697,mid:13589841,bottom:16757852,fog:12083793,fogD:.0055,amb:10378853,ambI:.56,hemiSky:16755299,hemiGnd:2825774,hemiI:.64,sunCol:16748866,sunI:2.55,rimCol:16761976,rimI:.74,sunGlow:.98,sunGlowCol:16768660,nightFactor:.72,bloom:.13,bloomThr:.91},{h:19.2,top:857387,mid:1780559,bottom:4537185,fog:1384507,fogD:.0068,amb:4019591,ambI:.5,hemiSky:6325703,hemiGnd:1448233,hemiI:.54,sunCol:9155312,sunI:1.35,rimCol:6726635,rimI:.62,sunGlow:.22,sunGlowCol:16757642,nightFactor:.92,bloom:.14,bloomThr:.9},{h:21.5,top:330004,mid:725540,bottom:1187126,fog:725540,fogD:.0075,amb:2504801,ambI:.44,hemiSky:4548523,hemiGnd:856348,hemiI:.46,sunCol:8300779,sunI:1.08,rimCol:5538523,rimI:.56,sunGlow:.12,sunGlowCol:13624063,nightFactor:1,bloom:.14,bloomThr:.9}],Uc=["auto","clear","cloudy","rain","storm","snow"],Nc=["auto","spring","summer","autumn","winter"],Ko=[{id:"auto",hour:null},{id:"dawn",hour:6},{id:"noon",hour:13},{id:"sunset",hour:17.6},{id:"bluehour",hour:19.2},{id:"night",hour:22.5}],jo=new Vt,Fc=new Vt;function Qt(i,t,e){return jo.setHex(i),Fc.setHex(t),jo.lerp(Fc,e),jo.getHex()}function lx(i){return i==null?"clear":i>=95?"storm":i>=71&&i<=77||i===85||i===86?"snow":i>=51&&i<=67||i>=80&&i<=82?"rain":i>=2&&i<=48?"cloudy":"clear"}class cx{constructor(){this.timePresetIdx=0,this.weatherModeIdx=0,this.seasonModeIdx=0,this.liveWeather="clear",this.displayHour=this.getActiveHour(),this.lightningFlash=0,this.nextLightning=6+Math.random()*8,this.nextWeatherCheck=0}_fetchLiveWeather(){const t=(e,n)=>{const s=`https://api.open-meteo.com/v1/forecast?latitude=${e.toFixed(3)}&longitude=${n.toFixed(3)}&current=weather_code`;fetch(s).then(r=>r.ok?r.json():null).then(r=>{r&&r.current&&(this.liveWeather=lx(r.current.weather_code))}).catch(()=>{})};typeof navigator<"u"&&navigator.geolocation?navigator.geolocation.getCurrentPosition(e=>t(e.coords.latitude,e.coords.longitude),()=>t(35.676,139.65),{timeout:4500,maximumAge:6e5}):t(35.676,139.65)}cycleTime(){return this.timePresetIdx=(this.timePresetIdx+1)%Ko.length,Ko[this.timePresetIdx]}cycleWeather(){this.weatherModeIdx=(this.weatherModeIdx+1)%Uc.length;const t=this.getActiveWeather();return t==="storm"&&(this.nextLightning=.55),t}cycleSeason(){return this.seasonModeIdx=(this.seasonModeIdx+1)%Nc.length,this.getActiveSeason()}getActiveSeason(){const t=Nc[this.seasonModeIdx];if(t!=="auto")return t;const e=new Date().getMonth()+1;return e>=3&&e<=5?"spring":e>=6&&e<=8?"summer":e>=9&&e<=11?"autumn":"winter"}getActiveHour(){const t=Ko[this.timePresetIdx];if(t.hour!==null)return t.hour;const e=new Date;return e.getHours()+e.getMinutes()/60+e.getSeconds()/3600}getActiveWeather(){const t=Uc[this.weatherModeIdx];return t==="auto"?this.liveWeather:t}evaluate(t){const e=this.getActiveHour();let n=e-this.displayHour;n>12&&(n-=24),n<-12&&(n+=24),Math.abs(n)<.01?this.displayHour=e:this.displayHour=(this.displayHour+n*Math.min(1,t*5.2)+24)%24;const s=this.displayHour;this.weatherModeIdx===0&&Date.now()>=this.nextWeatherCheck&&(this.nextWeatherCheck=Date.now()+900*1e3,this._fetchLiveWeather());const r=this.getActiveWeather(),o=this.getActiveSeason();let a=Ni[Ni.length-1],l=Ni[0],c=0;for(let it=0;it<Ni.length;it++){const gt=Ni[it],Xt=Ni[(it+1)%Ni.length],te=Xt.h>gt.h?Xt.h-gt.h:24-gt.h+Xt.h,$=s>=gt.h?s-gt.h:24-gt.h+s;if($<=te){a=gt,l=Xt,c=te>0?$/te:0;break}}const h=c*c*(3-2*c);let f=Qt(a.top,l.top,h),d=Qt(a.mid,l.mid,h),p=Qt(a.bottom,l.bottom,h),g=Qt(a.fog,l.fog,h),x=Ue.lerp(a.fogD,l.fogD,h),m=Qt(a.amb,l.amb,h),u=Ue.lerp(a.ambI,l.ambI,h),w=Qt(a.hemiSky,l.hemiSky,h),y=Qt(a.hemiGnd,l.hemiGnd,h),M=Ue.lerp(a.hemiI,l.hemiI,h),U=Qt(a.sunCol,l.sunCol,h),T=Ue.lerp(a.sunI,l.sunI,h),A=Qt(a.rimCol,l.rimCol,h),L=Ue.lerp(a.rimI,l.rimI,h),b=Ue.lerp(a.sunGlow,l.sunGlow,h);const _=Qt(a.sunGlowCol,l.sunGlowCol,h);let R=Ue.lerp(a.nightFactor,l.nightFactor,h),V=Ue.lerp(a.bloom,l.bloom,h);const H=Ue.lerp(a.bloomThr,l.bloomThr,h);let k,W;if(s>=5.5&&s<=18.8){const it=(s-5.5)/13.3,gt=Math.sin(it*Math.PI),Xt=Ue.lerp(22,-20,it),te=Ue.lerp(18,-20,it),$=7+gt*20;k=[Xt,$,te],W=[Xt,$*.55,te]}else k=[16,22,14],W=[-.55,.42,-.72];let B=0,tt=0,X=.35;if(r==="clear")T*=1.12,this.lightningFlash=0,this._lightningTriggered=!1;else if(r==="cloudy"){const it=Qt(8952237,1449776,R);f=Qt(f,it,.72),d=Qt(d,it,.68),p=Qt(p,Qt(11056839,1976379,R),.55),g=Qt(g,it,.62),x*=1.45,T*=.4,u*=.94,M*=.88,b=0,X=.45,this.lightningFlash=0,this._lightningTriggered=!1}else if(r==="rain"){const it=Qt(4611189,659744,R);f=Qt(f,it,.82),d=Qt(d,it,.78),p=Qt(p,Qt(6519444,1055278,R),.72),g=Qt(g,it,.74),x*=1.85,T*=.24,u*=.82,M*=.78,b=0,B=.95,X=.96,R=Math.max(R,.46),V+=.03,this.lightningFlash=0,this._lightningTriggered=!1}else if(r==="storm"){const it=Qt(2042685,330002,R);f=Qt(f,it,.92),d=Qt(d,it,.88),p=Qt(p,Qt(3227991,659744,R),.85),g=Qt(g,it,.86),x*=2.25,T*=.14,u*=.68,M*=.64,b=0,B=1.55,X=1,R=Math.max(R,.72),V+=.04,this.nextLightning-=t;let gt=!1;if(this.nextLightning<=0&&(this.lightningFlash=1,gt=!0,this.nextLightning=4.2+Math.random()*4.8),this._lightningTriggered=gt,this.lightningFlash=Math.max(0,this.lightningFlash-t*3.4),this.lightningFlash>.01){const Xt=this.lightningFlash>.62?1:this.lightningFlash>.48?.25:this.lightningFlash*1.4,te=Math.min(1,Xt);f=Qt(f,13953279,te*.78),d=Qt(d,14938623,te*.75),p=Qt(p,13427711,te*.65),g=Qt(g,11061483,te*.55),u+=te*2.1,T+=te*3.2,U=Qt(U,14741759,te*.9)}}else if(r==="snow"){const it=Qt(12110555,1318966,R);f=Qt(f,it,.74),d=Qt(d,it,.7),p=Qt(p,Qt(13951728,1846085,R),.66),g=Qt(g,it,.68),x*=1.85,T*=.44,u*=1.05,b=0,tt=1,X=.72,R=Math.max(R,.34),this.lightningFlash=0,this._lightningTriggered=!1}if(o==="spring"){const it=Qt(16573420,2498104,R);p=Qt(p,it,.22),U=Qt(U,16771296,.25),m=Qt(m,Qt(14271444,3287882,R),.16)}else if(o==="summer"){const it=Qt(2921717,727611,R);f=Qt(f,it,.24),T*=1.06,A=Qt(A,8047615,.22)}else if(o==="autumn"){const it=Qt(15244122,2825510,R);p=Qt(p,it,.26),U=Qt(U,16760435,.34),g=Qt(g,Qt(14262135,1709348,R),.18)}else if(o==="winter"){const it=Qt(13427445,1056054,R);f=Qt(f,Qt(7248839,528676,R),.26),p=Qt(p,it,.28),g=Qt(g,it,.22),U=Qt(U,14413567,.34),m=Qt(m,Qt(11783654,2373209,R),.24)}const ut=r==="clear"?Math.max(0,(R-.55)/.45):0;return{hour:e,displayHour:s,weather:r,season:o,nightFactor:R,rainIntensity:B,snowIntensity:tt,wetness:X,lightningTriggered:!!this._lightningTriggered,sky:{top:f,mid:d,bottom:p,sunDir:W,sunColor:_,sunGlow:b,starVisibility:ut},fog:g,fogD:x,amb:m,ambI:u,hemiSky:w,hemiGnd:y,hemiI:M,sunCol:U,sunI:T,sunPos:k,rimCol:A,rimI:L,bloom:V,bloomThr:H}}}class hx{constructor(){this.ctx=null,this.masterGain=null,this.rainGain=null,this.subwayGain=null,this.noiseBuffer=null,this.enabled=!1,this.rainFactor=0,this.dropTimer=0,this.bellTimer=0,this.chimeTimer=6,this.cricketTimer=4.5,this.thunderDelay=-1}_init(){if(this.ctx)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate,n=e*3,s=this.ctx.createBuffer(1,n,e),r=s.getChannelData(0);let o=0,a=0,l=0,c=0,h=0,f=0,d=0;for(let u=0;u<n;u++){const w=Math.random()*2-1;o=.99886*o+w*.0555179,a=.99332*a+w*.0750759,l=.969*l+w*.153852,c=.8665*c+w*.3104856,h=.55*h+w*.5329522,f=-.7616*f-w*.016898,r[u]=(o+a+l+c+h+f+d+w*.5362)*.035,d=w*.115926}this.noiseBuffer=s;const p=this.ctx.createBufferSource();p.buffer=s,p.loop=!0;const g=this.ctx.createBiquadFilter();g.type="bandpass",g.frequency.value=1250,g.Q.value=.45,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=.04,p.connect(g),g.connect(this.rainGain),this.rainGain.connect(this.masterGain),p.start();const x=this.ctx.createBufferSource();x.buffer=s,x.loop=!0;const m=this.ctx.createBiquadFilter();m.type="lowpass",m.frequency.value=130,this.subwayGain=this.ctx.createGain(),this.subwayGain.gain.value=0,x.connect(m),m.connect(this.subwayGain),this.subwayGain.connect(this.masterGain),x.start()}toggle(){if(this._init(),!this.ctx)return!1;this.ctx.state==="suspended"&&this.ctx.resume(),this.enabled=!this.enabled;const t=this.ctx.currentTime;return this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(this.enabled?.82:1e-4,t,.25),this.enabled}setRainFactor(t){if(this.rainFactor=t,!this.ctx||!this.rainGain)return;const e=t>.05?Math.max(.08,t*.42):.025;this.rainGain.gain.setTargetAtTime(e,this.ctx.currentTime,.35)}triggerLightningThunder(){this.enabled&&(this.thunderDelay=.55+Math.random()*.5)}update(t,{worldId:e="shrine",season:n="autumn",nightFactor:s=0,trainPresence:r=0,crossingActive:o=!1}={}){if(!this.enabled||!this.ctx||!this.subwayGain)return;const a=this.ctx.currentTime,l=r*.55;this.subwayGain.gain.setTargetAtTime(l,a,.16),e==="countryside"&&o?(this.bellTimer-=t,this.bellTimer<=0&&(this.bellTimer=.62,this._playCrossingBell())):this.bellTimer=.15,this.thunderDelay>=0&&(this.thunderDelay-=t,this.thunderDelay<0&&this._playThunder()),this.rainFactor>.15&&(this.dropTimer-=t,this.dropTimer<=0&&(this.dropTimer=(.35+Math.random()*.9)/Math.max(.3,this.rainFactor),this._playDroplet())),n==="summer"&&(e==="shrine"||e==="countryside")&&(this.chimeTimer-=t,this.chimeTimer<=0&&(this.chimeTimer=8.5+Math.random()*8,this._playFurinChime())),s>.65&&n!=="winter"&&this.rainFactor<.2&&(this.cricketTimer-=t,this.cricketTimer<=0&&(this.cricketTimer=4.2+Math.random()*5,this._playCricket()))}_playDroplet(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain(),s=900+Math.random()*1400;e.type="sine",e.frequency.setValueAtTime(s,t),e.frequency.exponentialRampToValueAtTime(s*1.42,t+.055),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.014*this.rainFactor,t+.008),n.gain.exponentialRampToValueAtTime(1e-4,t+.075),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.08)}_playCrossingBell(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;for(const e of[712,748]){const n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e,t),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.012,t+.008),s.gain.exponentialRampToValueAtTime(1e-4,t+.44),n.connect(s),s.connect(this.masterGain),n.start(t),n.stop(t+.46)}}_playThunder(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(95,t),n.frequency.exponentialRampToValueAtTime(42,t+2.4);const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.52,t+.22),s.gain.exponentialRampToValueAtTime(1e-4,t+2.6),e.connect(n),n.connect(s),s.connect(this.masterGain),e.start(t),e.stop(t+2.7)}_playFurinChime(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=2280+Math.random()*180;for(const[n,s,r]of[[1,.009,1.3],[2.02,.004,.8]]){const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(e*n,t),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(s,t+.006),a.gain.exponentialRampToValueAtTime(1e-4,t+r),o.connect(a),a.connect(this.masterGain),o.start(t),o.stop(t+r+.05)}}_playCricket(){if(!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=3850+Math.random()*240;for(let n=0;n<3;n++){const s=t+n*.095,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(e,s),o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(.0045,s+.012),o.gain.exponentialRampToValueAtTime(1e-4,s+.07),r.connect(o),o.connect(this.masterGain),r.start(s),r.stop(s+.075)}}}const $r=document.getElementById("voxel-canvas");function Uh(){const i=Math.max(1,Math.round(window.innerHeight/360));return{w:Math.round(window.innerWidth/i),h:Math.round(window.innerHeight/i)}}const wi=12.6;let ki,Fn;function ux(){const i=Uh(),t=new $m({canvas:$r,antialias:!1,powerPreference:"high-performance",stencil:!1});t.setPixelRatio(1),t.setSize(i.w,i.h,!1),t.shadowMap.enabled=!0,t.shadowMap.type=Ya,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0,t.toneMapping=$a,t.toneMappingExposure=.98;const e=new Mh;e.background=new Vt(988969),e.fog=new al(988969,.0085);const n=new za(t),s=n.fromScene(new qg,.04);e.environment=s.texture,e.environmentIntensity=.36,n.dispose();const r=ax();e.add(r.mesh),ki=window.innerWidth/window.innerHeight;const o=new cr(-wi*ki/2,wi*ki/2,wi/2,-wi/2,.1,160),a=new Ln(i.w,i.h,{type:Jn,minFilter:Ke,magFilter:Ke,samples:0}),l=new kg(t,a);l.addPass(new Gg(e,o));const c=new Ts(new Et(i.w,i.h),.16,.32,.88);l.addPass(c),l.addPass(new Xg),l.addPass(ox()),l.setSize(i.w,i.h);const h=new Ng(3492213,.72);e.add(h);const f=new Dg(5403573,1316900,.65);e.add(f);const d=new Cc(8235243,1);d.position.set(16,22,14),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),d.shadow.camera.left=-16,d.shadow.camera.right=16,d.shadow.camera.top=16,d.shadow.camera.bottom=-16,d.shadow.camera.near=2,d.shadow.camera.far=64,d.shadow.bias=-35e-5,d.shadow.normalBias=.018,d.shadow.radius=2,e.add(d);const p=new Cc(5208271,.5);p.position.set(-16,12,-16),e.add(p);const g=fx(),x=dx();return e.add(g.mesh),e.add(x.mesh),{renderer:t,scene:e,camera:o,composer:l,bloomPass:c,skyDome:r,ambientLight:h,hemiLight:f,sunLight:d,rimLight:p,rainSystem:g,snowSystem:x}}const io=new D,so=new D,Yn=new D,ml=new D,Oc=new Ps,Bc=new De;function Nh(i,t){i.updateMatrixWorld(),io.setFromMatrixColumn(i.matrixWorld,0).normalize(),so.setFromMatrixColumn(i.matrixWorld,1).normalize(),Yn.setFromMatrixColumn(i.matrixWorld,2).normalize(),ml.set(t[0],t[1],t[2]);const e=(i.right-i.left)/(2*i.zoom),n=(i.top-i.bottom)/(2*i.zoom);return{halfW:e,halfH:n}}function fx(){const t=new En(.036,.49,.036),e=new ze({color:14084346,transparent:!0,opacity:.42,depthWrite:!1}),n=new yn(t,e,350);n.frustumCulled=!1,n.renderOrder=10;const s=[];for(let o=0;o<350;o++)s.push({u:(Math.random()*2-1)*1.15,v:(Math.random()*2-1)*1.18,d:-6.5+Math.random()*15.5,speed:1.05+Math.random()*.52,len:.78+Math.random()*.52});const r=new We;return{mesh:n,update(o,a,l,c){if(n.visible=c>.02,!n.visible)return;const{halfW:h,halfH:f}=Nh(a,l),d=c>1.15,p=Math.min(350,Math.round(350*(d?1:.72)));n.count=p,e.opacity=d?.37:.23;const g=d?1.45:1,x=d?.42:.11;Bc.makeBasis(io,so,Yn),r.quaternion.setFromRotationMatrix(Bc),Oc.setFromAxisAngle(new D(0,0,1),d?-.24:-.09),r.quaternion.multiply(Oc);for(let m=0;m<p;m++){const u=s[m];u.v-=u.speed*g*o,u.u-=x*o,u.v<-1.18&&(u.v+=2.36,u.u=(Math.random()*2-1)*1.18,u.d=-6.5+Math.random()*15.5),u.u<-1.18&&(u.u+=2.36),r.position.copy(ml).addScaledVector(io,u.u*h).addScaledVector(so,u.v*f).addScaledVector(Yn,u.d),r.position.y<.25&&Yn.y>.05&&r.position.addScaledVector(Yn,(.25-r.position.y)/Yn.y),r.scale.set(1,u.len*(d?1.24:1),1),r.updateMatrix(),n.setMatrixAt(m,r.matrix)}n.instanceMatrix.needsUpdate=!0}}}function dx(){const t=new En(.095,.095,.095),e=new ze({color:16120319,transparent:!0,opacity:.92}),n=new yn(t,e,270);n.frustumCulled=!1,n.renderOrder=10;const s=[];for(let o=0;o<270;o++)s.push({u:(Math.random()*2-1)*1.15,v:(Math.random()*2-1)*1.15,d:-6.5+Math.random()*15.5,vy:.11+Math.random()*.09,sc:.72+Math.random()*.65,phase:Math.random()*Math.PI*2});const r=new We;return{mesh:n,update(o,a,l,c,h){if(n.visible=h>.02,!n.visible)return;const{halfW:f,halfH:d}=Nh(l,c);for(let p=0;p<270;p++){const g=s[p];g.v-=g.vy*a,g.u+=(-.028+Math.sin(o*1.1+g.phase)*.042)*a,g.v<-1.15&&(g.v+=2.3,g.u=(Math.random()*2-1)*1.15,g.d=-6.5+Math.random()*15.5),g.u<-1.16&&(g.u+=2.32),g.u>1.16&&(g.u-=2.32),r.position.copy(ml).addScaledVector(io,g.u*f).addScaledVector(so,g.v*d).addScaledVector(Yn,g.d),r.position.y<.25&&Yn.y>.05&&r.position.addScaledVector(Yn,(.25-r.position.y)/Yn.y),r.rotation.set(o*.7+g.phase,o*.55,0),r.scale.setScalar(g.sc),r.updateMatrix(),n.setMatrixAt(p,r.matrix)}n.instanceMatrix.needsUpdate=!0}}}const zr=new URLSearchParams(location.search),oi=new cx,Jr=new hx,Hn=["shrine","hillside","countryside"],px={shrine:"湖上神社",hillside:"坂道小巷",countryside:"田园电车"},mx={clear:"晴",cloudy:"阴",rain:"雨",storm:"雷雨",snow:"雪"},gx={spring:"春",summer:"夏",autumn:"秋",winter:"冬"},xx={shrine:nx,hillside:ix,countryside:rx},Hr={};let hi="shrine",Vn=null,Zs,Xa=0,Kn=0;const As=new D(999,999,999);function _x(i){const t=String(Math.floor(i.hour)).padStart(2,"0"),e=String(Math.floor(i.hour%1*60)).padStart(2,"0"),n=mx[i.weather]||"",s=gx[i.season]||"";document.title=`一立方 · ${px[hi]} · ${s} · ${t}:${e} ${n}`}function Fh(i){const{camera:t}=Fn;t.position.set(...i.pos),t.lookAt(...i.target),t.zoom=i.zoom*Math.min(1,ki/1.6),t.updateProjectionMatrix()}function _s(i){if(!Hn.includes(i))return;Vn&&(Vn.root.visible=!1),Zs?.remove(),hi=i,Xa=0,Fn??(Fn=ux());const{scene:t,renderer:e}=Fn;Hr[i]||(Hr[i]=xx[i](),t.add(Hr[i].root)),Vn=Hr[i],Vn.root.visible=!0,Fh(Vn.cameraPresets.hero),e.shadowMap.needsUpdate=!0,As.set(999,999,999),Kn=0,window.location.hash!==`#${i}`&&history.replaceState(null,"",`#${i}`)}const zc=window.location.hash.replace("#","");_s(Hn.includes(zc)?zc:"shrine");window.addEventListener("keydown",i=>{if(i.key>="1"&&i.key<="3"){const t=Hn[Number(i.key)-1];t&&t!==hi&&_s(t)}else if(i.key==="ArrowRight"){const t=(Hn.indexOf(hi)+1)%Hn.length;_s(Hn[t])}else if(i.key==="ArrowLeft"){const t=(Hn.indexOf(hi)-1+Hn.length)%Hn.length;_s(Hn[t])}else i.key==="t"||i.key==="T"?(oi.cycleTime(),As.set(999,999,999),Kn=0):i.key==="w"||i.key==="W"?(oi.cycleWeather(),Kn=0):i.key==="s"||i.key==="S"?(oi.cycleSeason(),Kn=0):(i.key==="m"||i.key==="M")&&Jr.toggle()});window.addEventListener("one-cubic:shadow-dirty",()=>{Fn&&(Fn.renderer.shadowMap.needsUpdate=!0),As.set(999,999,999)});window.__oneCubic={loadWorld:_s,setTimePreset(i){const t={auto:0,dawn:1,noon:2,sunset:3,bluehour:4,night:5};Object.hasOwn(t,i)&&(oi.timePresetIdx=t[i],oi.displayHour=oi.getActiveHour(),As.set(999,999,999),Fn&&(Fn.renderer.shadowMap.needsUpdate=!0),Kn=0)},setWeather(i){const t={auto:0,clear:1,cloudy:2,rain:3,storm:4,snow:5};Object.hasOwn(t,i)&&(oi.weatherModeIdx=t[i],Kn=0)},setSeason(i){const t={auto:0,spring:1,summer:2,autumn:3,winter:4};Object.hasOwn(t,i)&&(oi.seasonModeIdx=t[i],Kn=0)},isModelLoaded(){return!!Vn?.modelState?.loaded}};zr.get("preview")==="spring-sunset"?(window.__oneCubic.setSeason("spring"),window.__oneCubic.setWeather("clear"),window.__oneCubic.setTimePreset("sunset")):(window.__oneCubic.setSeason(zr.get("season")),window.__oneCubic.setWeather(zr.get("weather")),window.__oneCubic.setTimePreset(zr.get("time")));window.addEventListener("hashchange",()=>{const i=window.location.hash.replace("#","");Hn.includes(i)&&i!==hi&&_s(i)});window.addEventListener("resize",()=>{if(!Fn)return;const{camera:i,renderer:t,composer:e,bloomPass:n}=Fn,s=Uh();ki=window.innerWidth/window.innerHeight,i.left=-wi*ki/2,i.right=wi*ki/2,i.top=wi/2,i.bottom=-wi/2,Vn&&Fh(Vn.cameraPresets.hero),t.setSize(s.w,s.h,!1),e.setSize(s.w,s.h),n.setSize(s.w,s.h)});let Qo=0,kr,Hc;function vx(){Zs?.remove(),Fn.composer.render();const i=document.createElement("canvas");i.width=$r.width,i.height=$r.height,i.getContext("2d").drawImage($r,0,0),i.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated",document.body.appendChild(i),Zs=i,i.animate([{opacity:1},{opacity:0}],650).onfinish=()=>{i.remove(),Zs===i&&(Zs=null)}}function Oh(i=0){if(requestAnimationFrame(Oh),document.hidden||i-Qo<32)return;const t=Math.min((i-Qo)/1e3,.1);Qo=i,Xa+=t;const e=Xa,n=oi.evaluate(t);Hc===hi&&(n.season!==kr.season||n.weather!==kr.weather)&&vx(),Vn&&n.season!==kr?.season&&(Fn.renderer.shadowMap.needsUpdate=!0),kr=n,Hc=hi;const s=Mx(e,t,n);n.lightningTriggered&&Jr.triggerLightningThunder(),Jr.setRainFactor(n.rainIntensity),Jr.update(t,{worldId:hi,season:n.season,nightFactor:n.nightFactor,...s}),Kn-=t,Kn<=0&&(Kn=1,_x(n))}function Mx(i,t,e){const{renderer:n,scene:s,camera:r,composer:o,bloomPass:a,skyDome:l,ambientLight:c,hemiLight:h,sunLight:f,rimLight:d,rainSystem:p,snowSystem:g}=Fn;l.setColors(e.sky,i),s.background.setHex(e.fog),s.fog.color.setHex(e.fog),s.fog.density=e.fogD,c.color.setHex(e.amb),c.intensity=e.ambI,h.color.setHex(e.hemiSky),h.groundColor.setHex(e.hemiGnd),h.intensity=e.hemiI,f.color.setHex(e.sunCol),f.intensity=e.sunI,f.position.set(...e.sunPos),d.color.setHex(e.rimCol),d.intensity=e.rimI,s.environmentIntensity=Ue.lerp(.5,.2,e.nightFactor),a.strength=e.bloom*.65,a.threshold=e.bloomThr,f.position.distanceToSquared(As)>.7&&(As.copy(f.position),n.shadowMap.needsUpdate=!0);const x=Vn.update(i,t,e)||{},m=Vn.cameraPresets.hero.target;return p.update(t,r,m,e.rainIntensity),g.update(i,t,r,m,e.snowIntensity),o.render(),x}Oh();
