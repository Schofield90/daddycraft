var gd=Object.defineProperty;var Ed=(i,e,t)=>e in i?gd(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var I=(i,e,t)=>Ed(i,typeof e!="symbol"?e+"":e,t);var El="170";var xd=0,tc=1,yd=2;var ch=1,_d=2,bn=3,Vn=0,Gt=1,nn=2,Gn=0,Gi=1,nc=2,ic=3,sc=4,bd=5,ci=100,vd=101,Sd=102,Md=103,Td=104,Rd=200,Ad=201,wd=202,Id=203,ea=204,ta=205,Ld=206,Cd=207,Od=208,Pd=209,Dd=210,Bd=211,Nd=212,kd=213,Hd=214,na=0,ia=1,sa=2,Ki=3,ra=4,oa=5,aa=6,la=7,xl=0,Fd=1,Ud=2,zn=0,Gd=1,zd=2,Vd=3,Wd=4,qd=5,Kd=6,Yd=7;var hh=300,Yi=301,Xi=302,ca=303,ha=304,Hr=306,Zi=1e3,di=1001,da=1002,mt=1003,Xd=1004;var Ns=1005;var dn=1006,vo=1007;var ui=1008;var wn=1009,dh=1010,uh=1011,vs=1012,yl=1013,fi=1014,Mn=1015,ws=1016,_l=1017,bl=1018,$i=1020,fh=35902,ph=1021,mh=1022,rn=1023,gh=1024,Eh=1025,zi=1026,Ji=1027,xh=1028,vl=1029,yh=1030,Sl=1031;var Ml=1033,ur=33776,fr=33777,pr=33778,mr=33779,ua=35840,fa=35841,pa=35842,ma=35843,ga=36196,Ea=37492,xa=37496,ya=37808,_a=37809,ba=37810,va=37811,Sa=37812,Ma=37813,Ta=37814,Ra=37815,Aa=37816,wa=37817,Ia=37818,La=37819,Ca=37820,Oa=37821,gr=36492,Pa=36494,Da=36495,_h=36283,Ba=36284,Na=36285,ka=36286;var Er=2300,Ha=2301,So=2302,rc=2400,oc=2401,ac=2402;var Zd=3200,$d=3201;var bh=0,Jd=1,Un="",nt="srgb",is="srgb-linear",Fr="linear",lt="srgb";var vi=7680;var lc=519,jd=512,Qd=513,eu=514,vh=515,tu=516,nu=517,iu=518,su=519,Fa=35044;var cc="300 es",Tn=2e3,xr=2001,Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hc=1234567,Vi=Math.PI/180,Ss=180/Math.PI;function Rn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function Tl(i,e){return(i%e+e)%e}function ru(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ou(i,e,t){return i!==e?(t-i)/(e-i):0}function _s(i,e,t){return(1-t)*i+t*e}function au(i,e,t,n){return _s(i,e,1-Math.exp(-t*n))}function lu(i,e=1){return e-Math.abs(Tl(i,e*2)-e)}function cu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function du(i,e){return i+Math.floor(Math.random()*(e-i+1))}function uu(i,e){return i+Math.random()*(e-i)}function fu(i){return i*(.5-Math.random())}function pu(i){i!==void 0&&(hc=i);let e=hc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mu(i){return i*Vi}function gu(i){return i*Ss}function Eu(i){return(i&i-1)===0&&i!==0}function xu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _u(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sh={DEG2RAD:Vi,RAD2DEG:Ss,generateUUID:Rn,clamp:Nt,euclideanModulo:Tl,mapLinear:ru,inverseLerp:ou,lerp:_s,damp:au,pingpong:lu,smoothstep:cu,smootherstep:hu,randInt:du,randFloat:uu,randFloatSpread:fu,seededRandom:pu,degToRad:mu,radToDeg:gu,isPowerOfTwo:Eu,ceilPowerOfTwo:xu,floorPowerOfTwo:yu,setQuaternionFromProperEuler:_u,normalize:rt,denormalize:sn},qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],g=n[8],E=s[0],p=s[3],u=s[6],x=s[1],_=s[4],b=s[7],C=s[2],R=s[5],A=s[8];return r[0]=o*E+a*x+l*C,r[3]=o*p+a*_+l*R,r[6]=o*u+a*b+l*A,r[1]=c*E+h*x+d*C,r[4]=c*p+h*_+d*R,r[7]=c*u+h*b+d*A,r[2]=f*E+m*x+g*C,r[5]=f*p+m*_+g*R,r[8]=f*u+m*b+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,m=c*r-o*l,g=t*d+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/g;return e[0]=d*E,e[1]=(s*c-h*n)*E,e[2]=(a*n-s*o)*E,e[3]=f*E,e[4]=(h*t-s*l)*E,e[5]=(s*r-a*t)*E,e[6]=m*E,e[7]=(n*l-c*t)*E,e[8]=(o*t-n*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Mo.makeScale(e,t)),this}rotate(e){return this.premultiply(Mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mo=new We;function Mh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bu(){let i=yr("canvas");return i.style.display="block",i}var dc={};function xs(i){i in dc||(dc[i]=!0,console.warn(i))}function vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Su(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Mu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Je={enabled:!0,workingColorSpace:is,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===lt&&(i.r=An(i.r),i.g=An(i.g),i.b=An(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Un?Fr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function An(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var uc=[.64,.33,.3,.6,.15,.06],fc=[.2126,.7152,.0722],pc=[.3127,.329],mc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je.define({[is]:{primaries:uc,whitePoint:pc,transfer:Fr,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:fc,workingColorSpaceConfig:{unpackColorSpace:nt},outputColorSpaceConfig:{drawingBufferColorSpace:nt}},[nt]:{primaries:uc,whitePoint:pc,transfer:lt,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:fc,outputColorSpaceConfig:{drawingBufferColorSpace:nt}}});var Si,Ua=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Si===void 0&&(Si=yr("canvas")),Si.width=e.width,Si.height=e.height;let n=Si.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Si}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=An(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(An(t[n]/255)*255):t[n]=An(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tu=0,_r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(To(s[o].image)):r.push(To(s[o]))}else r=To(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ru=0,kt=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=di,s=di,r=dn,o=ui,a=rn,l=wn,c=i.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Rn(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=hh;kt.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],g=l[9],E=l[2],p=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-E)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+E)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(m+1)/2,C=(u+1)/2,R=(h+f)/4,A=(d+E)/4,L=(g+p)/4;return _>b&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=R/n,r=A/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=L/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=L/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-E)*(d-E)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-E)/x,this.z=(f-h)/x,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Wn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _r(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mt,this.minFilter=mt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],g=r[o+2],E=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=E;return}if(d!==E||l!==f||c!==m||h!==g){let p=1-a,u=l*f+c*m+h*g+d*E,x=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let C=Math.sqrt(_),R=Math.atan2(C,u*x);p=Math.sin(p*R)/C,a=Math.sin(a*R)/C}let b=a*x;if(l=l*p+f*b,c=c*p+m*b,h=h*p+g*b,d=d*p+E*b,p===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*m-c*f,e[t+1]=l*g+h*f+c*d-a*m,e[t+2]=c*g+h*m+a*f-l*d,e[t+3]=h*g-a*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"YZX":this._x=f*h*d+c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d-f*m*g;break;case"XZY":this._x=f*h*d-c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ec.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new P,Ec=new qn,pi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qt):Qt.fromBufferAttribute(r,o),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(e.matrixWorld),this.union(ks)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),Hs.subVectors(this.max,hs),Mi.subVectors(e.a,hs),Ti.subVectors(e.b,hs),Ri.subVectors(e.c,hs),Dn.subVectors(Ti,Mi),Bn.subVectors(Ri,Ti),ni.subVectors(Mi,Ri);let t=[0,-Dn.z,Dn.y,0,-Bn.z,Bn.y,0,-ni.z,ni.y,Dn.z,0,-Dn.x,Bn.z,0,-Bn.x,ni.z,0,-ni.x,-Dn.y,Dn.x,0,-Bn.y,Bn.x,0,-ni.y,ni.x,0];return!Ao(t,Mi,Ti,Ri,Hs)||(t=[1,0,0,0,1,0,0,0,1],!Ao(t,Mi,Ti,Ri,Hs))?!1:(Fs.crossVectors(Dn,Bn),t=[Fs.x,Fs.y,Fs.z],Ao(t,Mi,Ti,Ri,Hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gn=[new P,new P,new P,new P,new P,new P,new P,new P],Qt=new P,ks=new pi,Mi=new P,Ti=new P,Ri=new P,Dn=new P,Bn=new P,ni=new P,hs=new P,Hs=new P,Fs=new P,ii=new P;function Ao(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ii.fromArray(i,r);let a=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),l=e.dot(ii),c=t.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Au=new pi,ds=new P,wo=new P,ji=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Au.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(wo)),this.expandByPoint(ds.copy(e.center).sub(wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},En=new P,Io=new P,Us=new P,Nn=new P,Lo=new P,Gs=new P,Co=new P,vr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Io.copy(e).add(t).multiplyScalar(.5),Us.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(Io);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Us),a=Nn.dot(this.direction),l=-Nn.dot(Us),c=Nn.lengthSq(),h=Math.abs(1-o*o),d,f,m,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let E=1/h;d*=E,f*=E,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Io).addScaledVector(Us,f),m}intersectSphere(e,t){En.subVectors(e.center,this.origin);let n=En.dot(this.direction),s=En.dot(En)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,n,s,r){Lo.subVectors(t,e),Gs.subVectors(n,e),Co.crossVectors(Lo,Gs);let o=this.direction.dot(Co),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nn.subVectors(this.origin,e);let l=a*this.direction.dot(Gs.crossVectors(Nn,Gs));if(l<0)return null;let c=a*this.direction.dot(Lo.cross(Nn));if(c<0||l+c>o)return null;let h=-a*Nn.dot(Co);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,f,m,g,E,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,f,m,g,E,p)}set(e,t,n,s,r,o,a,l,c,h,d,f,m,g,E,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=E,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ai.setFromMatrixColumn(e,0).length(),r=1/Ai.setFromMatrixColumn(e,1).length(),o=1/Ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,m=o*d,g=a*h,E=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=f-E*c,t[9]=-a*l,t[2]=E-f*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,m=l*d,g=c*h,E=c*d;t[0]=f+E*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=E+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,m=l*d,g=c*h,E=c*d;t[0]=f-E*a,t[4]=-o*d,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=E-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,m=o*d,g=a*h,E=a*d;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+E,t[1]=l*d,t[5]=E*c+f,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,m=o*c,g=a*l,E=a*c;t[0]=l*h,t[4]=E-f*d,t[8]=g*d+m,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*d+g,t[10]=f-E*d}else if(e.order==="XZY"){let f=o*l,m=o*c,g=a*l,E=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+E,t[5]=o*h,t[9]=m*d-g,t[2]=g*d-m,t[6]=a*h,t[10]=E*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wu,e,Iu)}lookAt(e,t,n){let s=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),kn.crossVectors(n,Vt),kn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),kn.crossVectors(n,Vt)),kn.normalize(),zs.crossVectors(Vt,kn),s[0]=kn.x,s[4]=zs.x,s[8]=Vt.x,s[1]=kn.y,s[5]=zs.y,s[9]=Vt.y,s[2]=kn.z,s[6]=zs.z,s[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],g=n[2],E=n[6],p=n[10],u=n[14],x=n[3],_=n[7],b=n[11],C=n[15],R=s[0],A=s[4],L=s[8],M=s[12],v=s[1],O=s[5],q=s[9],G=s[13],W=s[2],j=s[6],Z=s[10],re=s[14],X=s[3],ce=s[7],de=s[11],ve=s[15];return r[0]=o*R+a*v+l*W+c*X,r[4]=o*A+a*O+l*j+c*ce,r[8]=o*L+a*q+l*Z+c*de,r[12]=o*M+a*G+l*re+c*ve,r[1]=h*R+d*v+f*W+m*X,r[5]=h*A+d*O+f*j+m*ce,r[9]=h*L+d*q+f*Z+m*de,r[13]=h*M+d*G+f*re+m*ve,r[2]=g*R+E*v+p*W+u*X,r[6]=g*A+E*O+p*j+u*ce,r[10]=g*L+E*q+p*Z+u*de,r[14]=g*M+E*G+p*re+u*ve,r[3]=x*R+_*v+b*W+C*X,r[7]=x*A+_*O+b*j+C*ce,r[11]=x*L+_*q+b*Z+C*de,r[15]=x*M+_*G+b*re+C*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],m=e[14],g=e[3],E=e[7],p=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*m-n*l*m)+E*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+p*(+t*c*d-t*a*m-r*o*d+n*o*m+r*a*h-n*c*h)+u*(-s*a*h-t*l*d+t*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],m=e[11],g=e[12],E=e[13],p=e[14],u=e[15],x=d*p*c-E*f*c+E*l*m-a*p*m-d*l*u+a*f*u,_=g*f*c-h*p*c-g*l*m+o*p*m+h*l*u-o*f*u,b=h*E*c-g*d*c+g*a*m-o*E*m-h*a*u+o*d*u,C=g*d*l-h*E*l-g*a*f+o*E*f+h*a*p-o*d*p,R=t*x+n*_+s*b+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return e[0]=x*A,e[1]=(E*f*r-d*p*r-E*s*m+n*p*m+d*s*u-n*f*u)*A,e[2]=(a*p*r-E*l*r+E*s*c-n*p*c-a*s*u+n*l*u)*A,e[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*m-n*l*m)*A,e[4]=_*A,e[5]=(h*p*r-g*f*r+g*s*m-t*p*m-h*s*u+t*f*u)*A,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*u-t*l*u)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*m+t*l*m)*A,e[8]=b*A,e[9]=(g*d*r-h*E*r-g*n*m+t*E*m+h*n*u-t*d*u)*A,e[10]=(o*E*r-g*a*r+g*n*c-t*E*c-o*n*u+t*a*u)*A,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*m-t*a*m)*A,e[12]=C*A,e[13]=(h*E*s-g*d*s+g*n*f-t*E*f-h*n*p+t*d*p)*A,e[14]=(g*a*s-o*E*s-g*n*l+t*E*l+o*n*p-t*a*p)*A,e[15]=(o*d*s-h*a*s+h*n*l-t*d*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,m=r*h,g=r*d,E=o*h,p=o*d,u=a*d,x=l*c,_=l*h,b=l*d,C=n.x,R=n.y,A=n.z;return s[0]=(1-(E+u))*C,s[1]=(m+b)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(m-b)*R,s[5]=(1-(f+u))*R,s[6]=(p+x)*R,s[7]=0,s[8]=(g+_)*A,s[9]=(p-x)*A,s[10]=(1-(f+E))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ai.set(s[0],s[1],s[2]).length(),o=Ai.set(s[4],s[5],s[6]).length(),a=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],en.copy(this);let c=1/r,h=1/o,d=1/a;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,t.setFromRotationMatrix(en),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Tn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(a===Tn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===xr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Tn){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(o-r),f=(t+e)*c,m=(n+s)*h,g,E;if(a===Tn)g=(o+r)*d,E=-2*d;else if(a===xr)g=r*d,E=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=E,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ai=new P,en=new gt,wu=new P(0,0,0),Iu=new P(1,1,1),kn=new P,zs=new P,Vt=new P,xc=new gt,yc=new qn,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yc.setFromEuler(this),this.setFromQuaternion(yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lu=0,_c=new P,wi=new qn,xn=new gt,Vs=new P,us=new P,Cu=new P,Ou=new qn,bc=new P(1,0,0),vc=new P(0,1,0),Sc=new P(0,0,1),Mc={type:"added"},Pu={type:"removed"},Ii={type:"childadded",child:null},Oo={type:"childremoved",child:null},Pt=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new un,n=new qn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new We}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(bc,e)}rotateY(e){return this.rotateOnAxis(vc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return _c.copy(e).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bc,e)}translateY(e){return this.translateOnAxis(vc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vs.copy(e):Vs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(us,Vs,this.up):xn.lookAt(Vs,us,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(xn),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mc),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pu),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mc),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Cu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Ou,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Pt.DEFAULT_UP=new P(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new P,yn=new P,Po=new P,_n=new P,Li=new P,Ci=new P,Tc=new P,Do=new P,Bo=new P,No=new P,ko=new xt,Ho=new xt,Fo=new xt,Sn=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),tn.subVectors(e,t),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){tn.subVectors(s,t),yn.subVectors(n,t),Po.subVectors(e,t);let o=tn.dot(tn),a=tn.dot(yn),l=tn.dot(Po),c=yn.dot(yn),h=yn.dot(Po),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(o,_n.y),l.addScaledVector(a,_n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ko.setScalar(0),Ho.setScalar(0),Fo.setScalar(0),ko.fromBufferAttribute(e,t),Ho.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ko,r.x),o.addScaledVector(Ho,r.y),o.addScaledVector(Fo,r.z),o}static isFrontFacing(e,t,n,s){return tn.subVectors(n,t),yn.subVectors(e,t),tn.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),tn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Li.subVectors(s,n),Ci.subVectors(r,n),Do.subVectors(e,n);let l=Li.dot(Do),c=Ci.dot(Do);if(l<=0&&c<=0)return t.copy(n);Bo.subVectors(e,s);let h=Li.dot(Bo),d=Ci.dot(Bo);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Li,o);No.subVectors(e,r);let m=Li.dot(No),g=Ci.dot(No);if(g>=0&&m<=g)return t.copy(r);let E=m*c-l*g;if(E<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ci,a);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return Tc.subVectors(r,s),a=(d-h)/(d-h+(m-g)),t.copy(s).addScaledVector(Tc,a);let u=1/(p+E+f);return o=E*u,a=f*u,t.copy(n).addScaledVector(Li,o).addScaledVector(Ci,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Uo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=Tl(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Uo(o,r,e+1/3),this.g=Uo(o,r,e),this.b=Uo(o,r,e-1/3)}return Je.toWorkingColorSpace(this,s),this}setStyle(e,t=nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nt){let n=Th[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=An(e.r),this.g=An(e.g),this.b=An(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nt){return Je.fromWorkingColorSpace(Ct.copy(this),e),Math.round(Nt(Ct.r*255,0,255))*65536+Math.round(Nt(Ct.g*255,0,255))*256+Math.round(Nt(Ct.b*255,0,255))}getHexString(e=nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Ct.copy(this),t);let n=Ct.r,s=Ct.g,r=Ct.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=nt){Je.fromWorkingColorSpace(Ct.copy(this),e);let t=Ct.r,n=Ct.g,s=Ct.b;return e!==nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(Ws);let n=_s(Hn.h,Ws.h,t),s=_s(Hn.s,Ws.s,t),r=_s(Hn.l,Ws.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new Fe;Fe.NAMES=Th;var Du=0,Ln=class extends Wn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Rn(),this.name="",this.blending=Gi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=ta,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},He=class extends Ln{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new P,qs=new qe,qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fa,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qs.fromBufferAttribute(this,t),qs.applyMatrix3(e),this.setXY(t,qs.x,qs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fa&&(e.usage=this.usage),e}};var Mr=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bu=0,Xt=new gt,Go=new Pt,Oi=new P,Wt=new pi,fs=new pi,St=new P,Mt=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mh(e)?Tr:Mr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,n){return Xt.makeTranslation(e,t,n),this.applyMatrix4(Xt),this}scale(e,t,n){return Xt.makeScale(e,t,n),this.applyMatrix4(Xt),this}lookAt(e){return Go.lookAt(e),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(Wt.min,fs.min),Wt.expandByPoint(St),St.addVectors(Wt.max,fs.max),Wt.expandByPoint(St)):(Wt.expandByPoint(fs.min),Wt.expandByPoint(fs.max))}Wt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)St.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(St));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)St.fromBufferAttribute(a,c),l&&(Oi.fromBufferAttribute(e,c),St.add(Oi)),s=Math.max(s,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new P,l[L]=new P;let c=new P,h=new P,d=new P,f=new qe,m=new qe,g=new qe,E=new P,p=new P;function u(L,M,v){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,L),m.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),m.sub(f),g.sub(f);let O=1/(m.x*g.y-g.x*m.y);isFinite(O)&&(E.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(O),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(O),a[L].add(E),a[M].add(E),a[v].add(E),l[L].add(p),l[M].add(p),l[v].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,M=x.length;L<M;++L){let v=x[L],O=v.start,q=v.count;for(let G=O,W=O+q;G<W;G+=3)u(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let _=new P,b=new P,C=new P,R=new P;function A(L){C.fromBufferAttribute(s,L),R.copy(C);let M=a[L];_.copy(M),_.sub(C.multiplyScalar(C.dot(M))).normalize(),b.crossVectors(R,M);let O=b.dot(l[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,O)}for(let L=0,M=x.length;L<M;++L){let v=x[L],O=v.start,q=v.count;for(let G=O,W=O+q;G<W;G+=3)A(e.getX(G+0)),A(e.getX(G+1)),A(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),E=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,E),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,E),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let E=0,p=l.length;E<p;E++){a.isInterleavedBufferAttribute?m=l[E]*a.data.stride+a.offset:m=l[E]*h;for(let u=0;u<h;u++)f[g++]=c[m++]}return new qt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=new gt,si=new vr,Ks=new ji,Ac=new P,Ys=new P,Xs=new P,Zs=new P,zo=new P,$s=new P,wc=new P,Js=new P,N=class extends Pt{constructor(e=new Mt,t=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){$s.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(zo.fromBufferAttribute(d,e),o?$s.addScaledVector(zo,h):$s.addScaledVector(zo.sub(t),h))}t.add($s)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),si.copy(e.ray).recast(e.near),!(Ks.containsPoint(si.origin)===!1&&(si.intersectSphere(Ks,Ac)===null||si.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(Rc.copy(r).invert(),si.copy(e.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,E=f.length;g<E;g++){let p=f[g],u=o[p.materialIndex],x=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let b=x,C=_;b<C;b+=3){let R=a.getX(b),A=a.getX(b+1),L=a.getX(b+2);s=js(this,u,e,n,c,h,d,R,A,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),E=Math.min(a.count,m.start+m.count);for(let p=g,u=E;p<u;p+=3){let x=a.getX(p),_=a.getX(p+1),b=a.getX(p+2);s=js(this,o,e,n,c,h,d,x,_,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,E=f.length;g<E;g++){let p=f[g],u=o[p.materialIndex],x=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=x,C=_;b<C;b+=3){let R=b,A=b+1,L=b+2;s=js(this,u,e,n,c,h,d,R,A,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),E=Math.min(l.count,m.start+m.count);for(let p=g,u=E;p<u;p+=3){let x=p,_=p+1,b=p+2;s=js(this,o,e,n,c,h,d,x,_,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Nu(i,e,t,n,s,r,o,a){let l;if(e.side===Gt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Vn,a),l===null)return null;Js.copy(a),Js.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Js);return c<t.near||c>t.far?null:{distance:c,point:Js.clone(),object:i}}function js(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ys),i.getVertexPosition(l,Xs),i.getVertexPosition(c,Zs);let h=Nu(i,e,t,n,Ys,Xs,Zs,wc);if(h){let d=new P;Sn.getBarycoord(wc,Ys,Xs,Zs,d),s&&(h.uv=Sn.getInterpolatedAttribute(s,a,l,c,d,new qe)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,a,l,c,d,new qe)),o&&(h.normal=Sn.getInterpolatedAttribute(o,a,l,c,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Sn.getNormal(Ys,Xs,Zs,f.normal),h.face=f,h.barycoord=d}return h}var U=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2));function g(E,p,u,x,_,b,C,R,A,L,M){let v=b/A,O=C/L,q=b/2,G=C/2,W=R/2,j=A+1,Z=L+1,re=0,X=0,ce=new P;for(let de=0;de<Z;de++){let ve=de*O-G;for(let Be=0;Be<j;Be++){let je=Be*v-q;ce[E]=je*x,ce[p]=ve*_,ce[u]=W,c.push(ce.x,ce.y,ce.z),ce[E]=0,ce[p]=0,ce[u]=R>0?1:-1,h.push(ce.x,ce.y,ce.z),d.push(Be/A),d.push(1-de/L),re+=1}}for(let de=0;de<L;de++)for(let ve=0;ve<A;ve++){let Be=f+ve+j*de,je=f+ve+j*(de+1),J=f+(ve+1)+j*(de+1),se=f+(ve+1)+j*de;l.push(Be,je,se),l.push(je,J,se),X+=6}a.addGroup(m,X,M),m+=X,f+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bt(i){let e={};for(let t=0;t<i.length;t++){let n=Qi(i[t]);for(let s in n)e[s]=n[s]}return e}function ku(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Hu={clone:Qi,merge:Bt},Fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Ln{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fu,this.fragmentShader=Uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=ku(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Rr=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Tn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fn=new P,Ic=new qe,Lc=new qe,Ot=class extends Rr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(Vi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Lc),t.subVectors(Lc,Ic)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vi*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pi=-90,Di=1,Va=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(Pi,Di,e,t);s.layers=this.layers,this.add(s);let r=new Ot(Pi,Di,e,t);r.layers=this.layers,this.add(r);let o=new Ot(Pi,Di,e,t);o.layers=this.layers,this.add(o);let a=new Ot(Pi,Di,e,t);a.layers=this.layers,this.add(a);let l=new Ot(Pi,Di,e,t);l.layers=this.layers,this.add(l);let c=new Ot(Pi,Di,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=E,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ar=class extends kt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Yi,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wa=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new U(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Gn});r.uniforms.tEquirect.value=t;let o=new N(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=dn),new Va(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Vo=new P,Gu=new P,zu=new We,vn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vo.subVectors(n,t).cross(Gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zu.getNormalMatrix(e),s=this.coplanarPoint(Vo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ri=new ji,Qs=new P,Ms=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],g=s[9],E=s[10],p=s[11],u=s[12],x=s[13],_=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,p-m,b-u).normalize(),n[1].setComponents(l+r,f+c,p+m,b+u).normalize(),n[2].setComponents(l+o,f+h,p+g,b+x).normalize(),n[3].setComponents(l-o,f-h,p-g,b-x).normalize(),n[4].setComponents(l-a,f-d,p-E,b-_).normalize(),t===Tn)n[5].setComponents(l+a,f+d,p+E,b+_).normalize();else if(t===xr)n[5].setComponents(a,d,E,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qs.x=s.normal.x>0?e.max.x:e.min.x,Qs.y=s.normal.y>0?e.max.y:e.min.y,Qs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ah(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vu(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){let g=d[f],E=d[m];E.start<=g.start+g.count+1?g.count=Math.max(g.count,E.start+E.count-g.start):(++f,d[f]=E)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){let E=d[m];i.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var es=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,f=t/l,m=[],g=[],E=[],p=[];for(let u=0;u<h;u++){let x=u*f-o;for(let _=0;_<c;_++){let b=_*d-r;g.push(b,-x,0),E.push(0,0,1),p.push(_/a),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let x=0;x<a;x++){let _=x+c*u,b=x+c*(u+1),C=x+1+c*(u+1),R=x+1+c*u;m.push(_,b,R),m.push(b,C,R)}this.setIndex(m),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(E,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qu=`#ifdef USE_ALPHAHASH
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
#endif`,Ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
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
#endif`,Ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ju=`#ifdef USE_BATCHING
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
#endif`,Qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sf=`#ifdef USE_IRIDESCENCE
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
#endif`,rf=`#ifdef USE_BUMPMAP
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pf=`#define PI 3.141592653589793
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
} // validated`,mf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,If=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Of=`#ifdef USE_GRADIENTMAP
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
}`,Pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nf=`uniform bool receiveShadow;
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
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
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
#endif`,Vf=`struct PhysicalMaterial {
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
}`,Wf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ep=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`#ifdef USE_MORPHTARGETS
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
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`,am=`#define LAMBERT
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
}`,lm=`#define MATCAP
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
}`,cm=`#define MATCAP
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
}`,hm=`#define NORMAL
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
}`,dm=`#define NORMAL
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
}`,um=`#define PHONG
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
}`,fm=`#define PHONG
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
}`,pm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
}`,gm=`#define TOON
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
}`,Em=`#define TOON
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
}`,xm=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,vm=`uniform float rotation;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Wu,alphahash_pars_fragment:qu,alphamap_fragment:Ku,alphamap_pars_fragment:Yu,alphatest_fragment:Xu,alphatest_pars_fragment:Zu,aomap_fragment:$u,aomap_pars_fragment:Ju,batching_pars_vertex:ju,batching_vertex:Qu,begin_vertex:ef,beginnormal_vertex:tf,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:of,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:lf,clipping_planes_vertex:cf,color_fragment:hf,color_pars_fragment:df,color_pars_vertex:uf,color_vertex:ff,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:Ef,displacementmap_vertex:xf,emissivemap_fragment:yf,emissivemap_pars_fragment:_f,colorspace_fragment:bf,colorspace_pars_fragment:vf,envmap_fragment:Sf,envmap_common_pars_fragment:Mf,envmap_pars_fragment:Tf,envmap_pars_vertex:Rf,envmap_physical_pars_fragment:kf,envmap_vertex:Af,fog_vertex:wf,fog_pars_vertex:If,fog_fragment:Lf,fog_pars_fragment:Cf,gradientmap_pars_fragment:Of,lightmap_pars_fragment:Pf,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Bf,lights_pars_begin:Nf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Ff,lights_phong_fragment:Uf,lights_phong_pars_fragment:Gf,lights_physical_fragment:zf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Wf,lights_fragment_maps:qf,lights_fragment_end:Kf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:$f,map_fragment:Jf,map_pars_fragment:jf,map_particle_fragment:Qf,map_particle_pars_fragment:ep,metalnessmap_fragment:tp,metalnessmap_pars_fragment:np,morphinstance_vertex:ip,morphcolor_vertex:sp,morphnormal_vertex:rp,morphtarget_pars_vertex:op,morphtarget_vertex:ap,normal_fragment_begin:lp,normal_fragment_maps:cp,normal_pars_fragment:hp,normal_pars_vertex:dp,normal_vertex:up,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:gp,iridescence_pars_fragment:Ep,opaque_fragment:xp,packing:yp,premultiplied_alpha_fragment:_p,project_vertex:bp,dithering_fragment:vp,dithering_pars_fragment:Sp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Ap,shadowmap_vertex:wp,shadowmask_pars_fragment:Ip,skinbase_vertex:Lp,skinning_pars_vertex:Cp,skinning_vertex:Op,skinnormal_vertex:Pp,specularmap_fragment:Dp,specularmap_pars_fragment:Bp,tonemapping_fragment:Np,tonemapping_pars_fragment:kp,transmission_fragment:Hp,transmission_pars_fragment:Fp,uv_pars_fragment:Up,uv_pars_vertex:Gp,uv_vertex:zp,worldpos_vertex:Vp,background_vert:Wp,background_frag:qp,backgroundCube_vert:Kp,backgroundCube_frag:Yp,cube_vert:Xp,cube_frag:Zp,depth_vert:$p,depth_frag:Jp,distanceRGBA_vert:jp,distanceRGBA_frag:Qp,equirect_vert:em,equirect_frag:tm,linedashed_vert:nm,linedashed_frag:im,meshbasic_vert:sm,meshbasic_frag:rm,meshlambert_vert:om,meshlambert_frag:am,meshmatcap_vert:lm,meshmatcap_frag:cm,meshnormal_vert:hm,meshnormal_frag:dm,meshphong_vert:um,meshphong_frag:fm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:Em,points_vert:xm,points_frag:ym,shadow_vert:_m,shadow_frag:bm,sprite_vert:vm,sprite_frag:Sm},he={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},hn={basic:{uniforms:Bt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Bt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Bt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Bt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Bt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Bt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Bt([he.points,he.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Bt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Bt([he.common,he.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Bt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Bt([he.sprite,he.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Bt([he.common,he.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Bt([he.lights,he.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};hn.physical={uniforms:Bt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var er={r:0,b:0,g:0},oi=new un,Mm=new gt;function Tm(i,e,t,n,s,r,o){let a=new Fe(0),l=r===!0?0:1,c,h,d=null,f=0,m=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function E(x){let _=!1,b=g(x);b===null?u(a,l):b&&b.isColor&&(u(b,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===Hr)?(h===void 0&&(h=new N(new U(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Qi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oi.copy(_.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(oi)),h.material.toneMapped=Je.getTransfer(b.colorSpace)!==lt,(d!==b||f!==b.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=b,f=b.version,m=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new N(new es(2,2),new fn({name:"BackgroundMaterial",uniforms:Qi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Je.getTransfer(b.colorSpace)!==lt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=b,f=b.version,m=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function u(x,_){x.getRGB(er,Rh(i)),n.buffers.color.setClear(er.r,er.g,er.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(a,l)},render:E,addToRenderList:p}}function Rm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,O,q,G,W){let j=!1,Z=d(G,q,O);r!==Z&&(r=Z,c(r.object)),j=m(v,G,q,W),j&&g(v,G,q,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,b(v,O,q,G),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,O,q){let G=q.wireframe===!0,W=n[v.id];W===void 0&&(W={},n[v.id]=W);let j=W[O.id];j===void 0&&(j={},W[O.id]=j);let Z=j[G];return Z===void 0&&(Z=f(l()),j[G]=Z),Z}function f(v){let O=[],q=[],G=[];for(let W=0;W<t;W++)O[W]=0,q[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:G,object:v,attributes:{},index:null}}function m(v,O,q,G){let W=r.attributes,j=O.attributes,Z=0,re=q.getAttributes();for(let X in re)if(re[X].location>=0){let de=W[X],ve=j[X];if(ve===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(ve=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(ve=v.instanceColor)),de===void 0||de.attribute!==ve||ve&&de.data!==ve.data)return!0;Z++}return r.attributesNum!==Z||r.index!==G}function g(v,O,q,G){let W={},j=O.attributes,Z=0,re=q.getAttributes();for(let X in re)if(re[X].location>=0){let de=j[X];de===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(de=v.instanceColor));let ve={};ve.attribute=de,de&&de.data&&(ve.data=de.data),W[X]=ve,Z++}r.attributes=W,r.attributesNum=Z,r.index=G}function E(){let v=r.newAttributes;for(let O=0,q=v.length;O<q;O++)v[O]=0}function p(v){u(v,0)}function u(v,O){let q=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;q[v]=1,G[v]===0&&(i.enableVertexAttribArray(v),G[v]=1),W[v]!==O&&(i.vertexAttribDivisor(v,O),W[v]=O)}function x(){let v=r.newAttributes,O=r.enabledAttributes;for(let q=0,G=O.length;q<G;q++)O[q]!==v[q]&&(i.disableVertexAttribArray(q),O[q]=0)}function _(v,O,q,G,W,j,Z){Z===!0?i.vertexAttribIPointer(v,O,q,W,j):i.vertexAttribPointer(v,O,q,G,W,j)}function b(v,O,q,G){E();let W=G.attributes,j=q.getAttributes(),Z=O.defaultAttributeValues;for(let re in j){let X=j[re];if(X.location>=0){let ce=W[re];if(ce===void 0&&(re==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),re==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor)),ce!==void 0){let de=ce.normalized,ve=ce.itemSize,Be=e.get(ce);if(Be===void 0)continue;let je=Be.buffer,J=Be.type,se=Be.bytesPerElement,xe=J===i.INT||J===i.UNSIGNED_INT||ce.gpuType===yl;if(ce.isInterleavedBufferAttribute){let ie=ce.data,Re=ie.stride,Pe=ce.offset;if(ie.isInstancedInterleavedBuffer){for(let Ie=0;Ie<X.locationSize;Ie++)u(X.location+Ie,ie.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ie=0;Ie<X.locationSize;Ie++)p(X.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,je);for(let Ie=0;Ie<X.locationSize;Ie++)_(X.location+Ie,ve/X.locationSize,J,de,Re*se,(Pe+ve/X.locationSize*Ie)*se,xe)}else{if(ce.isInstancedBufferAttribute){for(let ie=0;ie<X.locationSize;ie++)u(X.location+ie,ce.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ie=0;ie<X.locationSize;ie++)p(X.location+ie);i.bindBuffer(i.ARRAY_BUFFER,je);for(let ie=0;ie<X.locationSize;ie++)_(X.location+ie,ve/X.locationSize,J,de,ve*se,ve/X.locationSize*ie*se,xe)}}else if(Z!==void 0){let de=Z[re];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(X.location,de);break;case 3:i.vertexAttrib3fv(X.location,de);break;case 4:i.vertexAttrib4fv(X.location,de);break;default:i.vertexAttrib1fv(X.location,de)}}}}x()}function C(){L();for(let v in n){let O=n[v];for(let q in O){let G=O[q];for(let W in G)h(G[W].object),delete G[W];delete O[q]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;let O=n[v.id];for(let q in O){let G=O[q];for(let W in G)h(G[W].object),delete G[W];delete O[q]}delete n[v.id]}function A(v){for(let O in n){let q=n[O];if(q[v.id]===void 0)continue;let G=q[v.id];for(let W in G)h(G[W].object),delete G[W];delete q[v.id]}}function L(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:E,enableAttribute:p,disableUnusedAttributes:x}}function Am(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];t.update(m,n,1)}function l(c,h,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let E=0;E<d;E++)g+=h[E]*f[E];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let L=A===ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Mn&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:E,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:C,maxSamples:R}}function Im(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vn,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,E=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,_=x*4,b=u.clippingState||null;l.value=b,b=h(g,f,_,m);for(let C=0;C!==_;++C)b[C]=t[C];u.clippingState=b,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,m,g){let E=d!==null?d.length:0,p=null;if(E!==0){if(p=l.value,g!==!0||p===null){let u=m+E*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<u)&&(p=new Float32Array(u));for(let _=0,b=m;_!==E;++_,b+=4)o.copy(d[_]).applyMatrix4(x,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,p}}function Lm(i){let e=new WeakMap;function t(o,a){return a===ca?o.mapping=Yi:a===ha&&(o.mapping=Xi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ca||a===ha)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var wr=class extends Rr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ui=4,Cc=[.125,.215,.35,.446,.526,.582],hi=20,Wo=new wr,Oc=new Fe,qo=null,Ko=0,Yo=0,Xo=!1,li=(1+Math.sqrt(5))/2,Bi=1/li,Pc=[new P(-li,Bi,0),new P(li,Bi,0),new P(-Bi,0,li),new P(Bi,0,li),new P(0,li,-Bi),new P(0,li,Bi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){qo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qo,Ko,Yo),this._renderer.xr.enabled=Xo,e.scissorTest=!1,tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:ws,format:rn,colorSpace:is,depthBuffer:!1},s=Dc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cm(r)),this._blurMaterial=Om(r,e,t)}return s}_compileMaterial(e){let t=new N(this._lodPlanes[0],e);this._renderer.compile(t,Wo)}_sceneToCubeUV(e,t,n,s){let a=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Oc),h.toneMapping=zn,h.autoClear=!1;let m=new He({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new N(new U,m),E=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,E=!0):(m.color.copy(Oc),E=!0);for(let u=0;u<6;u++){let x=u%3;x===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):x===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let _=this._cubeSize;tr(s,x*_,u>2?_:0,_,_),h.setRenderTarget(s),E&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Yi||e.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new N(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;tr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Wo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pc[(s-r-1)%Pc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new N(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*hi-1),E=r/g,p=isFinite(r)?1+Math.floor(h*E):hi;p>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hi}`);let u=[],x=0;for(let A=0;A<hi;++A){let L=A/E,M=Math.exp(-L*L/2);u.push(M),A===0?x+=M:A<p&&(x+=2*M)}for(let A=0;A<u.length;A++)u[A]=u[A]/x;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let b=this._sizeLods[s],C=3*b*(s>_-Ui?s-_+Ui:0),R=4*(this._cubeSize-b);tr(t,C,R,3*b,2*b),l.setRenderTarget(t),l.render(d,Wo)}};function Cm(i){let e=[],t=[],n=[],s=i,r=i-Ui+1+Cc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ui?l=Cc[o-i+Ui-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,E=3,p=2,u=1,x=new Float32Array(E*g*m),_=new Float32Array(p*g*m),b=new Float32Array(u*g*m);for(let R=0;R<m;R++){let A=R%3*2/3-1,L=R>2?0:-1,M=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];x.set(M,E*g*R),_.set(f,p*g*R);let v=[R,R,R,R,R,R];b.set(v,u*g*R)}let C=new Mt;C.setAttribute("position",new qt(x,E)),C.setAttribute("uv",new qt(_,p)),C.setAttribute("faceIndex",new qt(b,u)),e.push(C),s>Ui&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Dc(i,e,t){let n=new In(i,e,t);return n.texture.mapping=Hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Om(i,e,t){let n=new Float32Array(hi),s=new P(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Bc(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Nc(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function Pm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ca||l===ha,h=l===Yi||l===Xi;if(c||h){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ir(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Ir(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Dm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let E=f.morphAttributes[g];for(let p=0,u=E.length;p<u;p++)e.remove(E[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let E=m[g];for(let p=0,u=E.length;p<u;p++)e.update(E[p],i.ARRAY_BUFFER)}}function c(d){let f=[],m=d.index,g=d.attributes.position,E=0;if(m!==null){let x=m.array;E=m.version;for(let _=0,b=x.length;_<b;_+=3){let C=x[_+0],R=x[_+1],A=x[_+2];f.push(C,R,R,A,A,C)}}else if(g!==void 0){let x=g.array;E=g.version;for(let _=0,b=x.length/3-1;_<b;_+=3){let C=_+0,R=_+1,A=_+2;f.push(C,R,R,A,A,C)}}else return;let p=new(Mh(f)?Tr:Mr)(f,1);p.version=E;let u=r.get(d);u&&e.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Nm(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*o,g),t.update(m,n,g))}function h(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let u=0;u<g;u++)p+=m[u];t.update(p,n,1)}function d(f,m,g,E){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)c(f[u]/o,m[u],E[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,E,0,g);let u=0;for(let x=0;x<g;x++)u+=m[x]*E[x];t.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function km(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hm(i,e,t){let n=new WeakMap,s=new xt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),E===!0&&(_=3);let b=a.attributes.position.count*_,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let R=new Float32Array(b*C*4*d),A=new br(R,b,C,d);A.type=Mn,A.needsUpdate=!0;let L=_*4;for(let v=0;v<d;v++){let O=p[v],q=u[v],G=x[v],W=b*C*4*v;for(let j=0;j<O.count;j++){let Z=j*L;m===!0&&(s.fromBufferAttribute(O,j),R[W+Z+0]=s.x,R[W+Z+1]=s.y,R[W+Z+2]=s.z,R[W+Z+3]=0),g===!0&&(s.fromBufferAttribute(q,j),R[W+Z+4]=s.x,R[W+Z+5]=s.y,R[W+Z+6]=s.z,R[W+Z+7]=0),E===!0&&(s.fromBufferAttribute(G,j),R[W+Z+8]=s.x,R[W+Z+9]=s.y,R[W+Z+10]=s.z,R[W+Z+11]=G.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new qe(b,C)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let E=0;E<c.length;E++)m+=c[E];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Lr=class extends kt{constructor(e,t,n,s,r,o,a,l,c,h=zi){if(h!==zi&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zi&&(n=fi),n===void 0&&h===Ji&&(n=$i),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:mt,this.minFilter=l!==void 0?l:mt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wh=new kt,kc=new Lr(1,1),Ih=new br,Lh=new za,Ch=new Ar,Hc=[],Fc=[],Uc=new Float32Array(16),Gc=new Float32Array(9),zc=new Float32Array(4);function ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hc[s];if(r===void 0&&(r=new Float32Array(s),Hc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ur(i,e){let t=Fc[e];t===void 0&&(t=new Int32Array(e),Fc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function Wm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(bt(t,n))return;zc.set(n),i.uniformMatrix2fv(this.addr,!1,zc),vt(t,n)}}function qm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(bt(t,n))return;Gc.set(n),i.uniformMatrix3fv(this.addr,!1,Gc),vt(t,n)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(bt(t,n))return;Uc.set(n),i.uniformMatrix4fv(this.addr,!1,Uc),vt(t,n)}}function Ym(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),vt(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),vt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),vt(t,e)}}function Jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),vt(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),vt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),vt(t,e)}}function t0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kc.compareFunction=vh,r=kc):r=wh,t.setTexture2D(e||r,s)}function n0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lh,s)}function i0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ch,s)}function s0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ih,s)}function r0(i){switch(i){case 5126:return Um;case 35664:return Gm;case 35665:return zm;case 35666:return Vm;case 35674:return Wm;case 35675:return qm;case 35676:return Km;case 5124:case 35670:return Ym;case 35667:case 35671:return Xm;case 35668:case 35672:return Zm;case 35669:case 35673:return $m;case 5125:return Jm;case 36294:return jm;case 36295:return Qm;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}function o0(i,e){i.uniform1fv(this.addr,e)}function a0(i,e){let t=ss(e,this.size,2);i.uniform2fv(this.addr,t)}function l0(i,e){let t=ss(e,this.size,3);i.uniform3fv(this.addr,t)}function c0(i,e){let t=ss(e,this.size,4);i.uniform4fv(this.addr,t)}function h0(i,e){let t=ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function d0(i,e){let t=ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function u0(i,e){let t=ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f0(i,e){i.uniform1iv(this.addr,e)}function p0(i,e){i.uniform2iv(this.addr,e)}function m0(i,e){i.uniform3iv(this.addr,e)}function g0(i,e){i.uniform4iv(this.addr,e)}function E0(i,e){i.uniform1uiv(this.addr,e)}function x0(i,e){i.uniform2uiv(this.addr,e)}function y0(i,e){i.uniform3uiv(this.addr,e)}function _0(i,e){i.uniform4uiv(this.addr,e)}function b0(i,e,t){let n=this.cache,s=e.length,r=Ur(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||wh,r[o])}function v0(i,e,t){let n=this.cache,s=e.length,r=Ur(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Lh,r[o])}function S0(i,e,t){let n=this.cache,s=e.length,r=Ur(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ch,r[o])}function M0(i,e,t){let n=this.cache,s=e.length,r=Ur(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ih,r[o])}function T0(i){switch(i){case 5126:return o0;case 35664:return a0;case 35665:return l0;case 35666:return c0;case 35674:return h0;case 35675:return d0;case 35676:return u0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return E0;case 36294:return x0;case 36295:return y0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return M0}}var qa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r0(t.type)}},Ka=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T0(t.type)}},Ya=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Zo=/(\w+)(\])?(\[|\.)?/g;function Vc(i,e){i.seq.push(e),i.map[e.id]=e}function R0(i,e,t){let n=i.name,s=n.length;for(Zo.lastIndex=0;;){let r=Zo.exec(n),o=Zo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vc(t,c===void 0?new qa(a,i,e):new Ka(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Ya(a),Vc(t,d)),t=d}}}var qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);R0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Wc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A0=37297,w0=0;function I0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var qc=new We;function L0(i){Je._getMatrix(qc,Je.workingColorSpace,i);let e=`mat3( ${qc.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Fr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+I0(i.getShaderSource(e),o)}else return s}function C0(i,e){let t=L0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O0(i,e){let t;switch(e){case Gd:t="Linear";break;case zd:t="Reinhard";break;case Vd:t="Cineon";break;case Wd:t="ACESFilmic";break;case Kd:t="AgX";break;case Yd:t="Neutral";break;case qd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nr=new P;function P0(){Je.getLuminanceCoefficients(nr);let i=nr.x.toFixed(4),e=nr.y.toFixed(4),t=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function B0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function N0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ys(i){return i!==""}function Yc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xa(i){return i.replace(k0,F0)}var H0=new Map;function F0(i,e){let t=Xe[e];if(t===void 0){let n=H0.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xa(t)}var U0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(U0,G0)}function G0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $c(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function z0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_d?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function V0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case Xi:e="ENVMAP_TYPE_CUBE";break;case Hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xi:e="ENVMAP_MODE_REFRACTION";break}return e}function q0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xl:e="ENVMAP_BLENDING_MULTIPLY";break;case Fd:e="ENVMAP_BLENDING_MIX";break;case Ud:e="ENVMAP_BLENDING_ADD";break}return e}function K0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Y0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=z0(t),c=V0(t),h=W0(t),d=q0(t),f=K0(t),m=D0(t),g=B0(r),E=s.createProgram(),p,u,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ys).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ys).join(`
`),u.length>0&&(u+=`
`)):(p=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),u=[$c(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==zn?O0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,C0("linearToOutputTexel",t.outputColorSpace),P0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ys).join(`
`)),o=Xa(o),o=Yc(o,t),o=Xc(o,t),a=Xa(a),a=Yc(a,t),a=Xc(a,t),o=Zc(o),a=Zc(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=x+p+o,b=x+u+a,C=Wc(s,s.VERTEX_SHADER,_),R=Wc(s,s.FRAGMENT_SHADER,b);s.attachShader(E,C),s.attachShader(E,R),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function A(O){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(E).trim(),G=s.getShaderInfoLog(C).trim(),W=s.getShaderInfoLog(R).trim(),j=!0,Z=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,E,C,R);else{let re=Kc(s,C,"vertex"),X=Kc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+q+`
`+re+`
`+X)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||W==="")&&(Z=!1);Z&&(O.diagnostics={runnable:j,programLog:q,vertexShader:{log:G,prefix:p},fragmentShader:{log:W,prefix:u}})}s.deleteShader(C),s.deleteShader(R),L=new qi(s,E),M=N0(s,E)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(E,A0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w0++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=C,this.fragmentShader=R,this}var X0=0,Za=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $a(e),t.set(e,n)),n}},$a=class{constructor(e){this.id=X0++,this.code=e,this.usedTimes=0}};function Z0(i,e,t,n,s,r,o){let a=new Sr,l=new Za,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,v,O,q,G){let W=q.fog,j=G.geometry,Z=M.isMeshStandardMaterial?q.environment:null,re=(M.isMeshStandardMaterial?t:e).get(M.envMap||Z),X=re&&re.mapping===Hr?re.image.height:null,ce=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let de=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ve=de!==void 0?de.length:0,Be=0;j.morphAttributes.position!==void 0&&(Be=1),j.morphAttributes.normal!==void 0&&(Be=2),j.morphAttributes.color!==void 0&&(Be=3);let je,J,se,xe;if(ce){let st=hn[ce];je=st.vertexShader,J=st.fragmentShader}else je=M.vertexShader,J=M.fragmentShader,l.update(M),se=l.getVertexShaderID(M),xe=l.getFragmentShaderID(M);let ie=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Pe=G.isInstancedMesh===!0,Ie=G.isBatchedMesh===!0,ot=!!M.map,Oe=!!M.matcap,Ue=!!re,B=!!M.aoMap,yt=!!M.lightMap,Ge=!!M.bumpMap,Ke=!!M.normalMap,Le=!!M.displacementMap,at=!!M.emissiveMap,Ce=!!M.metalnessMap,w=!!M.roughnessMap,S=M.anisotropy>0,V=M.clearcoat>0,ee=M.dispersion>0,ne=M.iridescence>0,Q=M.sheen>0,Ae=M.transmission>0,pe=S&&!!M.anisotropyMap,ye=V&&!!M.clearcoatMap,$e=V&&!!M.clearcoatNormalMap,oe=V&&!!M.clearcoatRoughnessMap,_e=ne&&!!M.iridescenceMap,De=ne&&!!M.iridescenceThicknessMap,Ne=Q&&!!M.sheenColorMap,be=Q&&!!M.sheenRoughnessMap,Ze=!!M.specularMap,Ye=!!M.specularColorMap,ht=!!M.specularIntensityMap,k=Ae&&!!M.transmissionMap,ue=Ae&&!!M.thicknessMap,$=!!M.gradientMap,te=!!M.alphaMap,Ee=M.alphaTest>0,me=!!M.alphaHash,ze=!!M.extensions,Et=zn;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Et=i.toneMapping);let It={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:je,fragmentShader:J,defines:M.defines,customVertexShaderID:se,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Ie,batchingColor:Ie&&G._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&G.instanceColor!==null,instancingMorph:Pe&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:is,alphaToCoverage:!!M.alphaToCoverage,map:ot,matcap:Oe,envMap:Ue,envMapMode:Ue&&re.mapping,envMapCubeUVHeight:X,aoMap:B,lightMap:yt,bumpMap:Ge,normalMap:Ke,displacementMap:f&&Le,emissiveMap:at,normalMapObjectSpace:Ke&&M.normalMapType===Jd,normalMapTangentSpace:Ke&&M.normalMapType===bh,metalnessMap:Ce,roughnessMap:w,anisotropy:S,anisotropyMap:pe,clearcoat:V,clearcoatMap:ye,clearcoatNormalMap:$e,clearcoatRoughnessMap:oe,dispersion:ee,iridescence:ne,iridescenceMap:_e,iridescenceThicknessMap:De,sheen:Q,sheenColorMap:Ne,sheenRoughnessMap:be,specularMap:Ze,specularColorMap:Ye,specularIntensityMap:ht,transmission:Ae,transmissionMap:k,thicknessMap:ue,gradientMap:$,opaque:M.transparent===!1&&M.blending===Gi&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:Ee,alphaHash:me,combine:M.combine,mapUv:ot&&E(M.map.channel),aoMapUv:B&&E(M.aoMap.channel),lightMapUv:yt&&E(M.lightMap.channel),bumpMapUv:Ge&&E(M.bumpMap.channel),normalMapUv:Ke&&E(M.normalMap.channel),displacementMapUv:Le&&E(M.displacementMap.channel),emissiveMapUv:at&&E(M.emissiveMap.channel),metalnessMapUv:Ce&&E(M.metalnessMap.channel),roughnessMapUv:w&&E(M.roughnessMap.channel),anisotropyMapUv:pe&&E(M.anisotropyMap.channel),clearcoatMapUv:ye&&E(M.clearcoatMap.channel),clearcoatNormalMapUv:$e&&E(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&E(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&E(M.iridescenceMap.channel),iridescenceThicknessMapUv:De&&E(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&E(M.sheenColorMap.channel),sheenRoughnessMapUv:be&&E(M.sheenRoughnessMap.channel),specularMapUv:Ze&&E(M.specularMap.channel),specularColorMapUv:Ye&&E(M.specularColorMap.channel),specularIntensityMapUv:ht&&E(M.specularIntensityMap.channel),transmissionMapUv:k&&E(M.transmissionMap.channel),thicknessMapUv:ue&&E(M.thicknessMap.channel),alphaMapUv:te&&E(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ke||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!j.attributes.uv&&(ot||te),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Re,skinning:G.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Be,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:ot&&M.map.isVideoTexture===!0&&Je.getTransfer(M.map.colorSpace)===lt,decodeVideoTextureEmissive:at&&M.emissiveMap.isVideoTexture===!0&&Je.getTransfer(M.emissiveMap.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===nn,flipSided:M.side===Gt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ze&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&M.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function u(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)v.push(O),v.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(x(v,M),_(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function x(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function _(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function b(M){let v=g[M.type],O;if(v){let q=hn[v];O=Hu.clone(q.uniforms)}else O=M.uniforms;return O}function C(M,v){let O;for(let q=0,G=h.length;q<G;q++){let W=h[q];if(W.cacheKey===v){O=W,++O.usedTimes;break}}return O===void 0&&(O=new Y0(i,v,M,r),h.push(O)),O}function R(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:b,acquireProgram:C,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:L}}function $0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function J0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,m,g,E,p){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:E,group:p},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=E,u.group=p),e++,u}function a(d,f,m,g,E,p){let u=o(d,f,m,g,E,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(d,f,m,g,E,p){let u=o(d,f,m,g,E,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||J0),n.length>1&&n.sort(f||Jc),s.length>1&&s.sort(f||Jc)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function j0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new jc,i.set(n,[o])):s>=r.length?(o=new jc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Fe};break;case"SpotLight":t={position:new P,direction:new P,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function eg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tg=0;function ng(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ig(i){let e=new Q0,t=eg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new gt,o=new gt;function a(c){let h=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,g=0,E=0,p=0,u=0,x=0,_=0,b=0,C=0,R=0,A=0;c.sort(ng);for(let M=0,v=c.length;M<v;M++){let O=c[M],q=O.color,G=O.intensity,W=O.distance,j=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=q.r*G,d+=q.g*G,f+=q.b*G;else if(O.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(O.sh.coefficients[Z],G);A++}else if(O.isDirectionalLight){let Z=e.get(O);if(Z.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let re=O.shadow,X=t.get(O);X.shadowIntensity=re.intensity,X.shadowBias=re.bias,X.shadowNormalBias=re.normalBias,X.shadowRadius=re.radius,X.shadowMapSize=re.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=O.shadow.matrix,x++}n.directional[m]=Z,m++}else if(O.isSpotLight){let Z=e.get(O);Z.position.setFromMatrixPosition(O.matrixWorld),Z.color.copy(q).multiplyScalar(G),Z.distance=W,Z.coneCos=Math.cos(O.angle),Z.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Z.decay=O.decay,n.spot[E]=Z;let re=O.shadow;if(O.map&&(n.spotLightMap[C]=O.map,C++,re.updateMatrices(O),O.castShadow&&R++),n.spotLightMatrix[E]=re.matrix,O.castShadow){let X=t.get(O);X.shadowIntensity=re.intensity,X.shadowBias=re.bias,X.shadowNormalBias=re.normalBias,X.shadowRadius=re.radius,X.shadowMapSize=re.mapSize,n.spotShadow[E]=X,n.spotShadowMap[E]=j,b++}E++}else if(O.isRectAreaLight){let Z=e.get(O);Z.color.copy(q).multiplyScalar(G),Z.halfWidth.set(O.width*.5,0,0),Z.halfHeight.set(0,O.height*.5,0),n.rectArea[p]=Z,p++}else if(O.isPointLight){let Z=e.get(O);if(Z.color.copy(O.color).multiplyScalar(O.intensity),Z.distance=O.distance,Z.decay=O.decay,O.castShadow){let re=O.shadow,X=t.get(O);X.shadowIntensity=re.intensity,X.shadowBias=re.bias,X.shadowNormalBias=re.normalBias,X.shadowRadius=re.radius,X.shadowMapSize=re.mapSize,X.shadowCameraNear=re.camera.near,X.shadowCameraFar=re.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=O.shadow.matrix,_++}n.point[g]=Z,g++}else if(O.isHemisphereLight){let Z=e.get(O);Z.skyColor.copy(O.color).multiplyScalar(G),Z.groundColor.copy(O.groundColor).multiplyScalar(G),n.hemi[u]=Z,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==m||L.pointLength!==g||L.spotLength!==E||L.rectAreaLength!==p||L.hemiLength!==u||L.numDirectionalShadows!==x||L.numPointShadows!==_||L.numSpotShadows!==b||L.numSpotMaps!==C||L.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=E,n.rectArea.length=p,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=b+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,L.directionalLength=m,L.pointLength=g,L.spotLength=E,L.rectAreaLength=p,L.hemiLength=u,L.numDirectionalShadows=x,L.numPointShadows=_,L.numSpotShadows=b,L.numSpotMaps=C,L.numLightProbes=A,n.version=tg++)}function l(c,h){let d=0,f=0,m=0,g=0,E=0,p=h.matrixWorldInverse;for(let u=0,x=c.length;u<x;u++){let _=c[u];if(_.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(_.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let b=n.hemi[E];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),E++}}}return{setup:a,setupView:l,state:n}}function Qc(i){let e=new ig(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function sg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qc(i),e.set(s,[a])):r>=o.length?(a=new Qc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ja=class extends Ln{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends Ln{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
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
}`;function ag(i,e,t){let n=new Ms,s=new qe,r=new qe,o=new xt,a=new Ja({depthPacking:$d}),l=new ja,c={},h=t.maxTextureSize,d={[Vn]:Gt,[Gt]:Vn,[nn]:nn},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:rg,fragmentShader:og}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new N(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let u=this.type;this.render=function(R,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Gn),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let G=u!==bn&&this.type===bn,W=u===bn&&this.type!==bn;for(let j=0,Z=R.length;j<Z;j++){let re=R[j],X=re.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ce=X.getFrameExtents();if(s.multiply(ce),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,X.mapSize.y=r.y)),X.map===null||G===!0||W===!0){let ve=this.type!==bn?{minFilter:mt,magFilter:mt}:{};X.map!==null&&X.map.dispose(),X.map=new In(s.x,s.y,ve),X.map.texture.name=re.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let de=X.getViewportCount();for(let ve=0;ve<de;ve++){let Be=X.getViewport(ve);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),q.viewport(o),X.updateMatrices(re,ve),n=X.getFrustum(),b(A,L,X.camera,re,this.type)}X.isPointLightShadow!==!0&&this.type===bn&&x(X,L),X.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(M,v,O)};function x(R,A){let L=e.update(E);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new In(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,E,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(A,null,L,m,E,null)}function _(R,A,L,M){let v=null,O=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)v=O;else if(v=L.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let q=v.uuid,G=A.uuid,W=c[q];W===void 0&&(W={},c[q]=W);let j=W[G];j===void 0&&(j=v.clone(),W[G]=j,A.addEventListener("dispose",C)),v=j}if(v.visible=A.visible,v.wireframe=A.wireframe,M===bn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:d[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let q=i.properties.get(v);q.light=L}return v}function b(R,A,L,M,v){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===bn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);let G=e.update(R),W=R.material;if(Array.isArray(W)){let j=G.groups;for(let Z=0,re=j.length;Z<re;Z++){let X=j[Z],ce=W[X.materialIndex];if(ce&&ce.visible){let de=_(R,ce,M,v);R.onBeforeShadow(i,R,A,L,G,de,X),i.renderBufferDirect(L,null,G,de,R,X),R.onAfterShadow(i,R,A,L,G,de,X)}}}else if(W.visible){let j=_(R,W,M,v);R.onBeforeShadow(i,R,A,L,G,j,null),i.renderBufferDirect(L,null,G,j,R,null),R.onAfterShadow(i,R,A,L,G,j,null)}}let q=R.children;for(let G=0,W=q.length;G<W;G++)b(q[G],A,L,M,v)}function C(R){R.target.removeEventListener("dispose",C);for(let L in c){let M=c[L],v=R.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var lg={[na]:ia,[sa]:aa,[ra]:la,[Ki]:oa,[ia]:na,[aa]:sa,[la]:ra,[oa]:Ki};function cg(i,e){function t(){let k=!1,ue=new xt,$=null,te=new xt(0,0,0,0);return{setMask:function(Ee){$!==Ee&&!k&&(i.colorMask(Ee,Ee,Ee,Ee),$=Ee)},setLocked:function(Ee){k=Ee},setClear:function(Ee,me,ze,Et,It){It===!0&&(Ee*=Et,me*=Et,ze*=Et),ue.set(Ee,me,ze,Et),te.equals(ue)===!1&&(i.clearColor(Ee,me,ze,Et),te.copy(ue))},reset:function(){k=!1,$=null,te.set(-1,0,0,0)}}}function n(){let k=!1,ue=!1,$=null,te=null,Ee=null;return{setReversed:function(me){if(ue!==me){let ze=e.get("EXT_clip_control");ue?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let Et=Ee;Ee=null,this.setClear(Et)}ue=me},getReversed:function(){return ue},setTest:function(me){me?ie(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(me){$!==me&&!k&&(i.depthMask(me),$=me)},setFunc:function(me){if(ue&&(me=lg[me]),te!==me){switch(me){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case oa:i.depthFunc(i.GEQUAL);break;case aa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=me}},setLocked:function(me){k=me},setClear:function(me){Ee!==me&&(ue&&(me=1-me),i.clearDepth(me),Ee=me)},reset:function(){k=!1,$=null,te=null,Ee=null,ue=!1}}}function s(){let k=!1,ue=null,$=null,te=null,Ee=null,me=null,ze=null,Et=null,It=null;return{setTest:function(st){k||(st?ie(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(st){ue!==st&&!k&&(i.stencilMask(st),ue=st)},setFunc:function(st,Jt,pn){($!==st||te!==Jt||Ee!==pn)&&(i.stencilFunc(st,Jt,pn),$=st,te=Jt,Ee=pn)},setOp:function(st,Jt,pn){(me!==st||ze!==Jt||Et!==pn)&&(i.stencilOp(st,Jt,pn),me=st,ze=Jt,Et=pn)},setLocked:function(st){k=st},setClear:function(st){It!==st&&(i.clearStencil(st),It=st)},reset:function(){k=!1,ue=null,$=null,te=null,Ee=null,me=null,ze=null,Et=null,It=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,m=[],g=null,E=!1,p=null,u=null,x=null,_=null,b=null,C=null,R=null,A=new Fe(0,0,0),L=0,M=!1,v=null,O=null,q=null,G=null,W=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,re=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=re>=1):X.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=re>=2);let ce=null,de={},ve=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),je=new xt().fromArray(ve),J=new xt().fromArray(Be);function se(k,ue,$,te){let Ee=new Uint8Array(4),me=i.createTexture();i.bindTexture(k,me),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<$;ze++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ue+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return me}let xe={};xe[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(Ki),Ge(!1),Ke(tc),ie(i.CULL_FACE),B(Gn);function ie(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Re(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Pe(k,ue){return d[k]!==ue?(i.bindFramebuffer(k,ue),d[k]=ue,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ue),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ie(k,ue){let $=m,te=!1;if(k){$=f.get(ue),$===void 0&&($=[],f.set(ue,$));let Ee=k.textures;if($.length!==Ee.length||$[0]!==i.COLOR_ATTACHMENT0){for(let me=0,ze=Ee.length;me<ze;me++)$[me]=i.COLOR_ATTACHMENT0+me;$.length=Ee.length,te=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,te=!0);te&&i.drawBuffers($)}function ot(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let Oe={[ci]:i.FUNC_ADD,[vd]:i.FUNC_SUBTRACT,[Sd]:i.FUNC_REVERSE_SUBTRACT};Oe[Md]=i.MIN,Oe[Td]=i.MAX;let Ue={[Rd]:i.ZERO,[Ad]:i.ONE,[wd]:i.SRC_COLOR,[ea]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Ld]:i.DST_ALPHA,[Id]:i.ONE_MINUS_SRC_COLOR,[ta]:i.ONE_MINUS_SRC_ALPHA,[Pd]:i.ONE_MINUS_DST_COLOR,[Cd]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[Nd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Hd]:i.ONE_MINUS_CONSTANT_ALPHA};function B(k,ue,$,te,Ee,me,ze,Et,It,st){if(k===Gn){E===!0&&(Re(i.BLEND),E=!1);return}if(E===!1&&(ie(i.BLEND),E=!0),k!==bd){if(k!==p||st!==M){if((u!==ci||b!==ci)&&(i.blendEquation(i.FUNC_ADD),u=ci,b=ci),st)switch(k){case Gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}x=null,_=null,C=null,R=null,A.set(0,0,0),L=0,p=k,M=st}return}Ee=Ee||ue,me=me||$,ze=ze||te,(ue!==u||Ee!==b)&&(i.blendEquationSeparate(Oe[ue],Oe[Ee]),u=ue,b=Ee),($!==x||te!==_||me!==C||ze!==R)&&(i.blendFuncSeparate(Ue[$],Ue[te],Ue[me],Ue[ze]),x=$,_=te,C=me,R=ze),(Et.equals(A)===!1||It!==L)&&(i.blendColor(Et.r,Et.g,Et.b,It),A.copy(Et),L=It),p=k,M=!1}function yt(k,ue){k.side===nn?Re(i.CULL_FACE):ie(i.CULL_FACE);let $=k.side===Gt;ue&&($=!$),Ge($),k.blending===Gi&&k.transparent===!1?B(Gn):B(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let te=k.stencilWrite;a.setTest(te),te&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),at(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(k){v!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),v=k)}function Ke(k){k!==xd?(ie(i.CULL_FACE),k!==O&&(k===tc?i.cullFace(i.BACK):k===yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),O=k}function Le(k){k!==q&&(Z&&i.lineWidth(k),q=k)}function at(k,ue,$){k?(ie(i.POLYGON_OFFSET_FILL),(G!==ue||W!==$)&&(i.polygonOffset(ue,$),G=ue,W=$)):Re(i.POLYGON_OFFSET_FILL)}function Ce(k){k?ie(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function w(k){k===void 0&&(k=i.TEXTURE0+j-1),ce!==k&&(i.activeTexture(k),ce=k)}function S(k,ue,$){$===void 0&&(ce===null?$=i.TEXTURE0+j-1:$=ce);let te=de[$];te===void 0&&(te={type:void 0,texture:void 0},de[$]=te),(te.type!==k||te.texture!==ue)&&(ce!==$&&(i.activeTexture($),ce=$),i.bindTexture(k,ue||xe[k]),te.type=k,te.texture=ue)}function V(){let k=de[ce];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $e(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(k){je.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),je.copy(k))}function be(k){J.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),J.copy(k))}function Ze(k,ue){let $=c.get(ue);$===void 0&&($=new WeakMap,c.set(ue,$));let te=$.get(k);te===void 0&&(te=i.getUniformBlockIndex(ue,k.name),$.set(k,te))}function Ye(k,ue){let te=c.get(ue).get(k);l.get(ue)!==te&&(i.uniformBlockBinding(ue,te,k.__bindingPointIndex),l.set(ue,te))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ce=null,de={},d={},f=new WeakMap,m=[],g=null,E=!1,p=null,u=null,x=null,_=null,b=null,C=null,R=null,A=new Fe(0,0,0),L=0,M=!1,v=null,O=null,q=null,G=null,W=null,je.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Re,bindFramebuffer:Pe,drawBuffers:Ie,useProgram:ot,setBlending:B,setMaterial:yt,setFlipSided:Ge,setCullFace:Ke,setLineWidth:Le,setPolygonOffset:at,setScissorTest:Ce,activeTexture:w,bindTexture:S,unbindTexture:V,compressedTexImage2D:ee,compressedTexImage3D:ne,texImage2D:_e,texImage3D:De,updateUBOMapping:Ze,uniformBlockBinding:Ye,texStorage2D:$e,texStorage3D:oe,texSubImage2D:Q,texSubImage3D:Ae,compressedTexSubImage2D:pe,compressedTexSubImage3D:ye,scissor:Ne,viewport:be,reset:ht}}function eh(i,e,t,n){let s=hg(n);switch(t){case ph:return i*e;case gh:return i*e;case Eh:return i*e*2;case xh:return i*e/s.components*s.byteLength;case vl:return i*e/s.components*s.byteLength;case yh:return i*e*2/s.components*s.byteLength;case Sl:return i*e*2/s.components*s.byteLength;case mh:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case Ml:return i*e*4/s.components*s.byteLength;case ur:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:case ma:return Math.max(i,16)*Math.max(e,8)/4;case ua:case pa:return Math.max(i,8)*Math.max(e,8)/2;case ga:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gr:case Pa:case Da:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _h:case Ba:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Na:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hg(i){switch(i){case wn:case dh:return{byteLength:1,components:1};case vs:case uh:case ws:return{byteLength:2,components:1};case _l:case bl:return{byteLength:2,components:4};case fi:case yl:case Mn:return{byteLength:4,components:1};case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return m?new OffscreenCanvas(w,S):yr("canvas")}function E(w,S,V){let ee=1,ne=Ce(w);if((ne.width>V||ne.height>V)&&(ee=V/Math.max(ne.width,ne.height)),ee<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Q=Math.floor(ee*ne.width),Ae=Math.floor(ee*ne.height);d===void 0&&(d=g(Q,Ae));let pe=S?g(Q,Ae):d;return pe.width=Q,pe.height=Ae,pe.getContext("2d").drawImage(w,0,0,Q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Q+"x"+Ae+")."),pe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),w;return w}function p(w){return w.generateMipmaps}function u(w){i.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(w,S,V,ee,ne=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=S;if(S===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),S===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),S===i.RGBA){let Ae=ne?Fr:Je.getTransfer(ee);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Ae===lt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(w,S){let V;return w?S===null||S===fi||S===$i?V=i.DEPTH24_STENCIL8:S===Mn?V=i.DEPTH32F_STENCIL8:S===vs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fi||S===$i?V=i.DEPTH_COMPONENT24:S===Mn?V=i.DEPTH_COMPONENT32F:S===vs&&(V=i.DEPTH_COMPONENT16),V}function C(w,S){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==mt&&w.minFilter!==dn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function R(w){let S=w.target;S.removeEventListener("dispose",R),L(S),S.isVideoTexture&&h.delete(S)}function A(w){let S=w.target;S.removeEventListener("dispose",A),v(S)}function L(w){let S=n.get(w);if(S.__webglInit===void 0)return;let V=w.source,ee=f.get(V);if(ee){let ne=ee[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(w),Object.keys(ee).length===0&&f.delete(V)}n.remove(w)}function M(w){let S=n.get(w);i.deleteTexture(S.__webglTexture);let V=w.source,ee=f.get(V);delete ee[S.__cacheKey],o.memory.textures--}function v(w){let S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let ne=0;ne<S.__webglFramebuffer[ee].length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[ee][ne]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=w.textures;for(let ee=0,ne=V.length;ee<ne;ee++){let Q=n.get(V[ee]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[ee])}n.remove(w)}let O=0;function q(){O=0}function G(){let w=O;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),O+=1,w}function W(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function j(w,S){let V=n.get(w);if(w.isVideoTexture&&Le(w),w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){let ee=w.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,w,S);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function Z(w,S){let V=n.get(w);if(w.version>0&&V.__version!==w.version){J(V,w,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function re(w,S){let V=n.get(w);if(w.version>0&&V.__version!==w.version){J(V,w,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function X(w,S){let V=n.get(w);if(w.version>0&&V.__version!==w.version){se(V,w,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let ce={[Zi]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},de={[mt]:i.NEAREST,[Xd]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},ve={[jd]:i.NEVER,[su]:i.ALWAYS,[Qd]:i.LESS,[vh]:i.LEQUAL,[eu]:i.EQUAL,[iu]:i.GEQUAL,[tu]:i.GREATER,[nu]:i.NOTEQUAL};function Be(w,S){if(S.type===Mn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===dn||S.magFilter===vo||S.magFilter===Ns||S.magFilter===ui||S.minFilter===dn||S.minFilter===vo||S.minFilter===Ns||S.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ce[S.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ce[S.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ce[S.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,de[S.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,de[S.minFilter]),S.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ve[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mt||S.minFilter!==Ns&&S.minFilter!==ui||S.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function je(w,S){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",R));let ee=S.source,ne=f.get(ee);ne===void 0&&(ne={},f.set(ee,ne));let Q=W(S);if(Q!==w.__cacheKey){ne[Q]===void 0&&(ne[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ne[Q].usedTimes++;let Ae=ne[w.__cacheKey];Ae!==void 0&&(ne[w.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(S)),w.__cacheKey=Q,w.__webglTexture=ne[Q].texture}return V}function J(w,S,V){let ee=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=i.TEXTURE_3D);let ne=je(w,S),Q=S.source;t.bindTexture(ee,w.__webglTexture,i.TEXTURE0+V);let Ae=n.get(Q);if(Q.version!==Ae.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let pe=Je.getPrimaries(Je.workingColorSpace),ye=S.colorSpace===Un?null:Je.getPrimaries(S.colorSpace),$e=S.colorSpace===Un||pe===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let oe=E(S.image,!1,s.maxTextureSize);oe=at(S,oe);let _e=r.convert(S.format,S.colorSpace),De=r.convert(S.type),Ne=_(S.internalFormat,_e,De,S.colorSpace,S.isVideoTexture);Be(ee,S);let be,Ze=S.mipmaps,Ye=S.isVideoTexture!==!0,ht=Ae.__version===void 0||ne===!0,k=Q.dataReady,ue=C(S,oe);if(S.isDepthTexture)Ne=b(S.format===Ji,S.type),ht&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,Ne,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ne,oe.width,oe.height,0,_e,De,null));else if(S.isDataTexture)if(Ze.length>0){Ye&&ht&&t.texStorage2D(i.TEXTURE_2D,ue,Ne,Ze[0].width,Ze[0].height);for(let $=0,te=Ze.length;$<te;$++)be=Ze[$],Ye?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,be.width,be.height,_e,De,be.data):t.texImage2D(i.TEXTURE_2D,$,Ne,be.width,be.height,0,_e,De,be.data);S.generateMipmaps=!1}else Ye?(ht&&t.texStorage2D(i.TEXTURE_2D,ue,Ne,oe.width,oe.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,_e,De,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Ne,oe.width,oe.height,0,_e,De,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ye&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ne,Ze[0].width,Ze[0].height,oe.depth);for(let $=0,te=Ze.length;$<te;$++)if(be=Ze[$],S.format!==rn)if(_e!==null)if(Ye){if(k)if(S.layerUpdates.size>0){let Ee=eh(be.width,be.height,S.format,S.type);for(let me of S.layerUpdates){let ze=be.data.subarray(me*Ee/be.data.BYTES_PER_ELEMENT,(me+1)*Ee/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,me,be.width,be.height,1,_e,ze)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,be.width,be.height,oe.depth,_e,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ne,be.width,be.height,oe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,be.width,be.height,oe.depth,_e,De,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,Ne,be.width,be.height,oe.depth,0,_e,De,be.data)}else{Ye&&ht&&t.texStorage2D(i.TEXTURE_2D,ue,Ne,Ze[0].width,Ze[0].height);for(let $=0,te=Ze.length;$<te;$++)be=Ze[$],S.format!==rn?_e!==null?Ye?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,be.width,be.height,_e,be.data):t.compressedTexImage2D(i.TEXTURE_2D,$,Ne,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,be.width,be.height,_e,De,be.data):t.texImage2D(i.TEXTURE_2D,$,Ne,be.width,be.height,0,_e,De,be.data)}else if(S.isDataArrayTexture)if(Ye){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ne,oe.width,oe.height,oe.depth),k)if(S.layerUpdates.size>0){let $=eh(oe.width,oe.height,S.format,S.type);for(let te of S.layerUpdates){let Ee=oe.data.subarray(te*$/oe.data.BYTES_PER_ELEMENT,(te+1)*$/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,oe.width,oe.height,1,_e,De,Ee)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,De,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,oe.width,oe.height,oe.depth,0,_e,De,oe.data);else if(S.isData3DTexture)Ye?(ht&&t.texStorage3D(i.TEXTURE_3D,ue,Ne,oe.width,oe.height,oe.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,De,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,oe.width,oe.height,oe.depth,0,_e,De,oe.data);else if(S.isFramebufferTexture){if(ht)if(Ye)t.texStorage2D(i.TEXTURE_2D,ue,Ne,oe.width,oe.height);else{let $=oe.width,te=oe.height;for(let Ee=0;Ee<ue;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Ne,$,te,0,_e,De,null),$>>=1,te>>=1}}else if(Ze.length>0){if(Ye&&ht){let $=Ce(Ze[0]);t.texStorage2D(i.TEXTURE_2D,ue,Ne,$.width,$.height)}for(let $=0,te=Ze.length;$<te;$++)be=Ze[$],Ye?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,_e,De,be):t.texImage2D(i.TEXTURE_2D,$,Ne,_e,De,be);S.generateMipmaps=!1}else if(Ye){if(ht){let $=Ce(oe);t.texStorage2D(i.TEXTURE_2D,ue,Ne,$.width,$.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,De,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ne,_e,De,oe);p(S)&&u(ee),Ae.__version=Q.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function se(w,S,V){if(S.image.length!==6)return;let ee=je(w,S),ne=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+V);let Q=n.get(ne);if(ne.version!==Q.__version||ee===!0){t.activeTexture(i.TEXTURE0+V);let Ae=Je.getPrimaries(Je.workingColorSpace),pe=S.colorSpace===Un?null:Je.getPrimaries(S.colorSpace),ye=S.colorSpace===Un||Ae===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let $e=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let te=0;te<6;te++)!$e&&!oe?_e[te]=E(S.image[te],!0,s.maxCubemapSize):_e[te]=oe?S.image[te].image:S.image[te],_e[te]=at(S,_e[te]);let De=_e[0],Ne=r.convert(S.format,S.colorSpace),be=r.convert(S.type),Ze=_(S.internalFormat,Ne,be,S.colorSpace),Ye=S.isVideoTexture!==!0,ht=Q.__version===void 0||ee===!0,k=ne.dataReady,ue=C(S,De);Be(i.TEXTURE_CUBE_MAP,S);let $;if($e){Ye&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ze,De.width,De.height);for(let te=0;te<6;te++){$=_e[te].mipmaps;for(let Ee=0;Ee<$.length;Ee++){let me=$[Ee];S.format!==rn?Ne!==null?Ye?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee,0,0,me.width,me.height,Ne,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee,Ze,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee,0,0,me.width,me.height,Ne,be,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee,Ze,me.width,me.height,0,Ne,be,me.data)}}}else{if($=S.mipmaps,Ye&&ht){$.length>0&&ue++;let te=Ce(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ze,te.width,te.height)}for(let te=0;te<6;te++)if(oe){Ye?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,_e[te].width,_e[te].height,Ne,be,_e[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ze,_e[te].width,_e[te].height,0,Ne,be,_e[te].data);for(let Ee=0;Ee<$.length;Ee++){let ze=$[Ee].image[te].image;Ye?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee+1,0,0,ze.width,ze.height,Ne,be,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee+1,Ze,ze.width,ze.height,0,Ne,be,ze.data)}}else{Ye?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ne,be,_e[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ze,Ne,be,_e[te]);for(let Ee=0;Ee<$.length;Ee++){let me=$[Ee];Ye?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee+1,0,0,Ne,be,me.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ee+1,Ze,Ne,be,me.image[te])}}}p(S)&&u(i.TEXTURE_CUBE_MAP),Q.__version=ne.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function xe(w,S,V,ee,ne,Q){let Ae=r.convert(V.format,V.colorSpace),pe=r.convert(V.type),ye=_(V.internalFormat,Ae,pe,V.colorSpace),$e=n.get(S),oe=n.get(V);if(oe.__renderTarget=S,!$e.__hasExternalTextures){let _e=Math.max(1,S.width>>Q),De=Math.max(1,S.height>>Q);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Q,ye,_e,De,S.depth,0,Ae,pe,null):t.texImage2D(ne,Q,ye,_e,De,0,Ae,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Ke(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,ne,oe.__webglTexture,0,Ge(S)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,ne,oe.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(w,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,w),S.depthBuffer){let ee=S.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,Q=b(S.stencilBuffer,ne),Ae=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=Ge(S);Ke(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Q,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,w)}else{let ee=S.textures;for(let ne=0;ne<ee.length;ne++){let Q=ee[ne],Ae=r.convert(Q.format,Q.colorSpace),pe=r.convert(Q.type),ye=_(Q.internalFormat,Ae,pe,Q.colorSpace),$e=Ge(S);V&&Ke(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,ye,S.width,S.height):Ke(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,ye,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ye,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);let ne=ee.__webglTexture,Q=Ge(S);if(S.depthTexture.format===zi)Ke(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(S.depthTexture.format===Ji)Ke(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Pe(w){let S=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let ee=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=ee}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Re(S.__webglFramebuffer,w)}else if(V){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=i.createRenderbuffer(),ie(S.__webglDepthbuffer[ee],w,!1);else{let ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ie(S.__webglDepthbuffer,w,!1);else{let ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(w,S,V){let ee=n.get(w);S!==void 0&&xe(ee.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Pe(w)}function ot(w){let S=w.texture,V=n.get(w),ee=n.get(S);w.addEventListener("dispose",A);let ne=w.textures,Q=w.isWebGLCubeRenderTarget===!0,Ae=ne.length>1;if(Ae||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=S.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[pe]=[];for(let ye=0;ye<S.mipmaps.length;ye++)V.__webglFramebuffer[pe][ye]=i.createFramebuffer()}else V.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)V.__webglFramebuffer[pe]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let pe=0,ye=ne.length;pe<ye;pe++){let $e=n.get(ne[pe]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Ke(w)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pe=0;pe<ne.length;pe++){let ye=ne[pe];V.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[pe]);let $e=r.convert(ye.format,ye.colorSpace),oe=r.convert(ye.type),_e=_(ye.internalFormat,$e,oe,ye.colorSpace,w.isXRRenderTarget===!0),De=Ge(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,_e,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,V.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Be(i.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)xe(V.__webglFramebuffer[pe][ye],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ye);else xe(V.__webglFramebuffer[pe],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);p(S)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let pe=0,ye=ne.length;pe<ye;pe++){let $e=ne[pe],oe=n.get($e);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),Be(i.TEXTURE_2D,$e),xe(V.__webglFramebuffer,w,$e,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),p($e)&&u(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ee.__webglTexture),Be(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)xe(V.__webglFramebuffer[ye],w,S,i.COLOR_ATTACHMENT0,pe,ye);else xe(V.__webglFramebuffer,w,S,i.COLOR_ATTACHMENT0,pe,0);p(S)&&u(pe),t.unbindTexture()}w.depthBuffer&&Pe(w)}function Oe(w){let S=w.textures;for(let V=0,ee=S.length;V<ee;V++){let ne=S[V];if(p(ne)){let Q=x(w),Ae=n.get(ne).__webglTexture;t.bindTexture(Q,Ae),u(Q),t.unbindTexture()}}}let Ue=[],B=[];function yt(w){if(w.samples>0){if(Ke(w)===!1){let S=w.textures,V=w.width,ee=w.height,ne=i.COLOR_BUFFER_BIT,Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(w),pe=S.length>1;if(pe)for(let ye=0;ye<S.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ye=0;ye<S.length;ye++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);let $e=n.get(S[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,V,ee,0,0,V,ee,ne,i.NEAREST),l===!0&&(Ue.length=0,B.length=0,Ue.push(i.COLOR_ATTACHMENT0+ye),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ue.push(Q),B.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let ye=0;ye<S.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);let $e=n.get(S[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ge(w){return Math.min(s.maxSamples,w.samples)}function Ke(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Le(w){let S=o.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function at(w,S){let V=w.colorSpace,ee=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==is&&V!==Un&&(Je.getTransfer(V)===lt?(ee!==rn||ne!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Ce(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=q,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=re,this.setTextureCube=X,this.rebindTextures=Ie,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ke}function ug(i,e){function t(n,s=Un){let r,o=Je.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.BYTE;if(n===uh)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===ws)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===rn)return i.RGBA;if(n===gh)return i.LUMINANCE;if(n===Eh)return i.LUMINANCE_ALPHA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===xh)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===yh)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===ur||n===fr||n===pr||n===mr)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===fa||n===pa||n===ma)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ga||n===Ea||n===xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ga||n===Ea)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ya||n===_a||n===ba||n===va||n===Sa||n===Ma||n===Ta||n===Ra||n===Aa||n===wa||n===Ia||n===La||n===Ca||n===Oa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ya)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_a)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gr||n===Pa||n===Da)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gr)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===Ba||n===Na||n===ka)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qa=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},fe=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fg={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let E of e.hand.values()){let p=t.getJointPose(E,n),u=this._getHandJoint(c,E);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`,el=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new N(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tl=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,g=null,E=new el,p=t.getContextAttributes(),u=null,x=null,_=[],b=[],C=new qe,R=null,A=new Ot;A.viewport=new xt;let L=new Ot;L.viewport=new xt;let M=[A,L],v=new Qa,O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let se=_[J];return se===void 0&&(se=new bs,_[J]=se),se.getTargetRaySpace()},this.getControllerGrip=function(J){let se=_[J];return se===void 0&&(se=new bs,_[J]=se),se.getGripSpace()},this.getHand=function(J){let se=_[J];return se===void 0&&(se=new bs,_[J]=se),se.getHandSpace()};function G(J){let se=b.indexOf(J.inputSource);if(se===-1)return;let xe=_[se];xe!==void 0&&(xe.update(J.inputSource,J.frame,c||o),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let J=0;J<_.length;J++){let se=b[J];se!==null&&(b[J]=null,_[J].disconnect(se))}O=null,q=null,E.reset(),e.setRenderTarget(u),m=null,f=null,d=null,s=null,x=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new In(m.framebufferWidth,m.framebufferHeight,{format:rn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let se=null,xe=null,ie=null;p.depth&&(ie=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=p.stencil?Ji:zi,xe=p.stencil?$i:fi);let Re={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new In(f.textureWidth,f.textureHeight,{format:rn,type:wn,depthTexture:new Lr(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function j(J){for(let se=0;se<J.removed.length;se++){let xe=J.removed[se],ie=b.indexOf(xe);ie>=0&&(b[ie]=null,_[ie].disconnect(xe))}for(let se=0;se<J.added.length;se++){let xe=J.added[se],ie=b.indexOf(xe);if(ie===-1){for(let Pe=0;Pe<_.length;Pe++)if(Pe>=b.length){b.push(xe),ie=Pe;break}else if(b[Pe]===null){b[Pe]=xe,ie=Pe;break}if(ie===-1)break}let Re=_[ie];Re&&Re.connect(xe)}}let Z=new P,re=new P;function X(J,se,xe){Z.setFromMatrixPosition(se.matrixWorld),re.setFromMatrixPosition(xe.matrixWorld);let ie=Z.distanceTo(re),Re=se.projectionMatrix.elements,Pe=xe.projectionMatrix.elements,Ie=Re[14]/(Re[10]-1),ot=Re[14]/(Re[10]+1),Oe=(Re[9]+1)/Re[5],Ue=(Re[9]-1)/Re[5],B=(Re[8]-1)/Re[0],yt=(Pe[8]+1)/Pe[0],Ge=Ie*B,Ke=Ie*yt,Le=ie/(-B+yt),at=Le*-B;if(se.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(at),J.translateZ(Le),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Re[10]===-1)J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let Ce=Ie+Le,w=ot+Le,S=Ge-at,V=Ke+(ie-at),ee=Oe*ot/w*Ce,ne=Ue*ot/w*Ce;J.projectionMatrix.makePerspective(S,V,ee,ne,Ce,w),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ce(J,se){se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let se=J.near,xe=J.far;E.texture!==null&&(E.depthNear>0&&(se=E.depthNear),E.depthFar>0&&(xe=E.depthFar)),v.near=L.near=A.near=se,v.far=L.far=A.far=xe,(O!==v.near||q!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),O=v.near,q=v.far),A.layers.mask=J.layers.mask|2,L.layers.mask=J.layers.mask|4,v.layers.mask=A.layers.mask|L.layers.mask;let ie=J.parent,Re=v.cameras;ce(v,ie);for(let Pe=0;Pe<Re.length;Pe++)ce(Re[Pe],ie);Re.length===2?X(v,A,L):v.projectionMatrix.copy(A.projectionMatrix),de(J,v,ie)};function de(J,se,xe){xe===null?J.matrix.copy(se.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(se.projectionMatrix),J.projectionMatrixInverse.copy(se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ss*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(v)};let ve=null;function Be(J,se){if(h=se.getViewerPose(c||o),g=se,h!==null){let xe=h.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let ie=!1;xe.length!==v.cameras.length&&(v.cameras.length=0,ie=!0);for(let Pe=0;Pe<xe.length;Pe++){let Ie=xe[Pe],ot=null;if(m!==null)ot=m.getViewport(Ie);else{let Ue=d.getViewSubImage(f,Ie);ot=Ue.viewport,Pe===0&&(e.setRenderTargetTextures(x,Ue.colorTexture,f.ignoreDepthValues?void 0:Ue.depthStencilTexture),e.setRenderTarget(x))}let Oe=M[Pe];Oe===void 0&&(Oe=new Ot,Oe.layers.enable(Pe),Oe.viewport=new xt,M[Pe]=Oe),Oe.matrix.fromArray(Ie.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ie.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(ot.x,ot.y,ot.width,ot.height),Pe===0&&(v.matrix.copy(Oe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ie===!0&&v.cameras.push(Oe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let Pe=d.getDepthInformation(xe[0]);Pe&&Pe.isValid&&Pe.texture&&E.init(e,Pe,s.renderState)}}for(let xe=0;xe<_.length;xe++){let ie=b[xe],Re=_[xe];ie!==null&&Re!==void 0&&Re.update(ie,se,c||o)}ve&&ve(J,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let je=new Ah;je.setAnimationLoop(Be),this.setAnimationLoop=function(J){ve=J},this.dispose=function(){}}},ai=new un,gg=new gt;function Eg(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Rh(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,x,_,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,b)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),E(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?l(p,u,x,_):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Gt&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Gt&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let x=e.get(u),_=x.envMap,b=x.envMapRotation;_&&(p.envMap.value=_,ai.copy(b),ai.x*=-1,ai.y*=-1,ai.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),p.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(ai)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,x,_){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*x,p.scale.value=_*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,x){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Gt&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function E(p,u){let x=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let b=_.program;n.uniformBlockBinding(x,b)}function c(x,_){let b=s[x.id];b===void 0&&(g(x),b=h(x),s[x.id]=b,x.addEventListener("dispose",p));let C=_.program;n.updateUBOMapping(x,C);let R=e.render.frame;r[x.id]!==R&&(f(x),r[x.id]=R)}function h(x){let _=d();x.__bindingPointIndex=_;let b=i.createBuffer(),C=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=s[x.id],b=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let R=0,A=b.length;R<A;R++){let L=Array.isArray(b[R])?b[R]:[b[R]];for(let M=0,v=L.length;M<v;M++){let O=L[M];if(m(O,R,M,C)===!0){let q=O.__offset,G=Array.isArray(O.value)?O.value:[O.value],W=0;for(let j=0;j<G.length;j++){let Z=G[j],re=E(Z);typeof Z=="number"||typeof Z=="boolean"?(O.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,q+W,O.__data)):Z.isMatrix3?(O.__data[0]=Z.elements[0],O.__data[1]=Z.elements[1],O.__data[2]=Z.elements[2],O.__data[3]=0,O.__data[4]=Z.elements[3],O.__data[5]=Z.elements[4],O.__data[6]=Z.elements[5],O.__data[7]=0,O.__data[8]=Z.elements[6],O.__data[9]=Z.elements[7],O.__data[10]=Z.elements[8],O.__data[11]=0):(Z.toArray(O.__data,W),W+=re.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(x,_,b,C){let R=x.value,A=_+"_"+b;if(C[A]===void 0)return typeof R=="number"||typeof R=="boolean"?C[A]=R:C[A]=R.clone(),!0;{let L=C[A];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return C[A]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function g(x){let _=x.uniforms,b=0,C=16;for(let A=0,L=_.length;A<L;A++){let M=Array.isArray(_[A])?_[A]:[_[A]];for(let v=0,O=M.length;v<O;v++){let q=M[v],G=Array.isArray(q.value)?q.value:[q.value];for(let W=0,j=G.length;W<j;W++){let Z=G[W],re=E(Z),X=b%C,ce=X%re.boundary,de=X+ce;b+=ce,de!==0&&C-de<re.storage&&(b+=C-de),q.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=b,b+=re.storage}}}let R=b%C;return R>0&&(b+=C-R),x.__size=b,x.__cache={},this}function E(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){let _=x.target;_.removeEventListener("dispose",p);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Cr=class{constructor(e={}){let{canvas:t=bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),E=new Int32Array(4),p=null,u=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nt,this.toneMapping=zn,this.toneMappingExposure=1;let b=this,C=!1,R=0,A=0,L=null,M=-1,v=null,O=new xt,q=new xt,G=null,W=new Fe(0),j=0,Z=t.width,re=t.height,X=1,ce=null,de=null,ve=new xt(0,0,Z,re),Be=new xt(0,0,Z,re),je=!1,J=new Ms,se=!1,xe=!1,ie=new gt,Re=new gt,Pe=new P,Ie=new xt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Ue(){return L===null?X:1}let B=n;function yt(T,H){return t.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${El}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",me,!1),B===null){let H="webgl2";if(B=yt(H,T),B===null)throw yt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ge,Ke,Le,at,Ce,w,S,V,ee,ne,Q,Ae,pe,ye,$e,oe,_e,De,Ne,be,Ze,Ye,ht,k;function ue(){Ge=new Dm(B),Ge.init(),Ye=new ug(B,Ge),Ke=new wm(B,Ge,e,Ye),Le=new cg(B,Ge),Ke.reverseDepthBuffer&&f&&Le.buffers.depth.setReversed(!0),at=new km(B),Ce=new $0,w=new dg(B,Ge,Le,Ce,Ke,Ye,at),S=new Lm(b),V=new Pm(b),ee=new Vu(B),ht=new Rm(B,ee),ne=new Bm(B,ee,at,ht),Q=new Fm(B,ne,ee,at),Ne=new Hm(B,Ke,w),oe=new Im(Ce),Ae=new Z0(b,S,V,Ge,Ke,ht,oe),pe=new Eg(b,Ce),ye=new j0,$e=new sg(Ge),De=new Tm(b,S,V,Le,Q,m,l),_e=new ag(b,Q,Ke),k=new xg(B,at,Ke,Le),be=new Am(B,Ge,at),Ze=new Nm(B,Ge,at),at.programs=Ae.programs,b.capabilities=Ke,b.extensions=Ge,b.properties=Ce,b.renderLists=ye,b.shadowMap=_e,b.state=Le,b.info=at}ue();let $=new tl(b,B);this.xr=$,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=Ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(Z,re,!1))},this.getSize=function(T){return T.set(Z,re)},this.setSize=function(T,H,K=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=T,re=H,t.width=Math.floor(T*X),t.height=Math.floor(H*X),K===!0&&(t.style.width=T+"px",t.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Z*X,re*X).floor()},this.setDrawingBufferSize=function(T,H,K){Z=T,re=H,X=K,t.width=Math.floor(T*K),t.height=Math.floor(H*K),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(O)},this.getViewport=function(T){return T.copy(ve)},this.setViewport=function(T,H,K,Y){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,H,K,Y),Le.viewport(O.copy(ve).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(Be)},this.setScissor=function(T,H,K,Y){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,H,K,Y),Le.scissor(q.copy(Be).multiplyScalar(X).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(T){Le.setScissorTest(je=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){de=T},this.getClearColor=function(T){return T.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(T=!0,H=!0,K=!0){let Y=0;if(T){let F=!1;if(L!==null){let ae=L.texture.format;F=ae===Ml||ae===Sl||ae===vl}if(F){let ae=L.texture.type,ge=ae===wn||ae===fi||ae===vs||ae===$i||ae===_l||ae===bl,Se=De.getClearColor(),Me=De.getClearAlpha(),ke=Se.r,Ve=Se.g,Te=Se.b;ge?(g[0]=ke,g[1]=Ve,g[2]=Te,g[3]=Me,B.clearBufferuiv(B.COLOR,0,g)):(E[0]=ke,E[1]=Ve,E[2]=Te,E[3]=Me,B.clearBufferiv(B.COLOR,0,E))}else Y|=B.COLOR_BUFFER_BIT}H&&(Y|=B.DEPTH_BUFFER_BIT),K&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",me,!1),ye.dispose(),$e.dispose(),Ce.dispose(),S.dispose(),V.dispose(),Q.dispose(),ht.dispose(),k.dispose(),Ae.dispose(),$.dispose(),$.removeEventListener("sessionstart",Yl),$.removeEventListener("sessionend",Xl),ti.stop()};function te(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=at.autoReset,H=_e.enabled,K=_e.autoUpdate,Y=_e.needsUpdate,F=_e.type;ue(),at.autoReset=T,_e.enabled=H,_e.autoUpdate=K,_e.needsUpdate=Y,_e.type=F}function me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ze(T){let H=T.target;H.removeEventListener("dispose",ze),Et(H)}function Et(T){It(T),Ce.remove(T)}function It(T){let H=Ce.get(T).programs;H!==void 0&&(H.forEach(function(K){Ae.releaseProgram(K)}),T.isShaderMaterial&&Ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,K,Y,F,ae){H===null&&(H=ot);let ge=F.isMesh&&F.matrixWorld.determinant()<0,Se=fd(T,H,K,Y,F);Le.setMaterial(Y,ge);let Me=K.index,ke=1;if(Y.wireframe===!0){if(Me=ne.getWireframeAttribute(K),Me===void 0)return;ke=2}let Ve=K.drawRange,Te=K.attributes.position,Qe=Ve.start*ke,dt=(Ve.start+Ve.count)*ke;ae!==null&&(Qe=Math.max(Qe,ae.start*ke),dt=Math.min(dt,(ae.start+ae.count)*ke)),Me!==null?(Qe=Math.max(Qe,0),dt=Math.min(dt,Me.count)):Te!=null&&(Qe=Math.max(Qe,0),dt=Math.min(dt,Te.count));let ut=dt-Qe;if(ut<0||ut===1/0)return;ht.setup(F,Y,Se,K,Me);let Ut,et=be;if(Me!==null&&(Ut=ee.get(Me),et=Ze,et.setIndex(Ut)),F.isMesh)Y.wireframe===!0?(Le.setLineWidth(Y.wireframeLinewidth*Ue()),et.setMode(B.LINES)):et.setMode(B.TRIANGLES);else if(F.isLine){let we=Y.linewidth;we===void 0&&(we=1),Le.setLineWidth(we*Ue()),F.isLineSegments?et.setMode(B.LINES):F.isLineLoop?et.setMode(B.LINE_LOOP):et.setMode(B.LINE_STRIP)}else F.isPoints?et.setMode(B.POINTS):F.isSprite&&et.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let we=F._multiDrawStarts,mn=F._multiDrawCounts,tt=F._multiDrawCount,jt=Me?ee.get(Me).bytesPerElement:1,bi=Ce.get(Y).currentProgram.getUniforms();for(let zt=0;zt<tt;zt++)bi.setValue(B,"_gl_DrawID",zt),et.render(we[zt]/jt,mn[zt])}else if(F.isInstancedMesh)et.renderInstances(Qe,ut,F.count);else if(K.isInstancedBufferGeometry){let we=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,mn=Math.min(K.instanceCount,we);et.renderInstances(Qe,ut,mn)}else et.render(Qe,ut)};function st(T,H,K){T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=Gt,T.needsUpdate=!0,Bs(T,H,K),T.side=Vn,T.needsUpdate=!0,Bs(T,H,K),T.side=nn):Bs(T,H,K)}this.compile=function(T,H,K=null){K===null&&(K=T),u=$e.get(K),u.init(H),_.push(u),K.traverseVisible(function(F){F.isLight&&F.layers.test(H.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),T!==K&&T.traverseVisible(function(F){F.isLight&&F.layers.test(H.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();let Y=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ae=F.material;if(ae)if(Array.isArray(ae))for(let ge=0;ge<ae.length;ge++){let Se=ae[ge];st(Se,K,F),Y.add(Se)}else st(ae,K,F),Y.add(ae)}),_.pop(),u=null,Y},this.compileAsync=function(T,H,K=null){let Y=this.compile(T,H,K);return new Promise(F=>{function ae(){if(Y.forEach(function(ge){Ce.get(ge).currentProgram.isReady()&&Y.delete(ge)}),Y.size===0){F(T);return}setTimeout(ae,10)}Ge.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Jt=null;function pn(T){Jt&&Jt(T)}function Yl(){ti.stop()}function Xl(){ti.start()}let ti=new Ah;ti.setAnimationLoop(pn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(T){Jt=T,$.setAnimationLoop(T),T===null?ti.stop():ti.start()},$.addEventListener("sessionstart",Yl),$.addEventListener("sessionend",Xl),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(H),H=$.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,H,L),u=$e.get(T,_.length),u.init(H),_.push(u),Re.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),J.setFromProjectionMatrix(Re),xe=this.localClippingEnabled,se=oe.init(this.clippingPlanes,xe),p=ye.get(T,x.length),p.init(),x.push(p),$.enabled===!0&&$.isPresenting===!0){let ae=b.xr.getDepthSensingMesh();ae!==null&&bo(ae,H,-1/0,b.sortObjects)}bo(T,H,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(ce,de),Oe=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Oe&&De.addToRenderList(p,T),this.info.render.frame++,se===!0&&oe.beginShadows();let K=u.state.shadowsArray;_e.render(K,T,H),se===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,F=p.transmissive;if(u.setupLights(),H.isArrayCamera){let ae=H.cameras;if(F.length>0)for(let ge=0,Se=ae.length;ge<Se;ge++){let Me=ae[ge];$l(Y,F,T,Me)}Oe&&De.render(T);for(let ge=0,Se=ae.length;ge<Se;ge++){let Me=ae[ge];Zl(p,T,Me,Me.viewport)}}else F.length>0&&$l(Y,F,T,H),Oe&&De.render(T),Zl(p,T,H);L!==null&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(b,T,H),ht.resetDefaultState(),M=-1,v=null,_.pop(),_.length>0?(u=_[_.length-1],se===!0&&oe.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function bo(T,H,K,Y){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){Y&&Ie.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Re);let ge=Q.update(T),Se=T.material;Se.visible&&p.push(T,ge,Se,K,Ie.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){let ge=Q.update(T),Se=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ie.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ie.copy(ge.boundingSphere.center)),Ie.applyMatrix4(T.matrixWorld).applyMatrix4(Re)),Array.isArray(Se)){let Me=ge.groups;for(let ke=0,Ve=Me.length;ke<Ve;ke++){let Te=Me[ke],Qe=Se[Te.materialIndex];Qe&&Qe.visible&&p.push(T,ge,Qe,K,Ie.z,Te)}}else Se.visible&&p.push(T,ge,Se,K,Ie.z,null)}}let ae=T.children;for(let ge=0,Se=ae.length;ge<Se;ge++)bo(ae[ge],H,K,Y)}function Zl(T,H,K,Y){let F=T.opaque,ae=T.transmissive,ge=T.transparent;u.setupLightsView(K),se===!0&&oe.setGlobalState(b.clippingPlanes,K),Y&&Le.viewport(O.copy(Y)),F.length>0&&Ds(F,H,K),ae.length>0&&Ds(ae,H,K),ge.length>0&&Ds(ge,H,K),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function $l(T,H,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Y.id]===void 0&&(u.state.transmissionRenderTarget[Y.id]=new In(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?ws:wn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ae=u.state.transmissionRenderTarget[Y.id],ge=Y.viewport||O;ae.setSize(ge.z,ge.w);let Se=b.getRenderTarget();b.setRenderTarget(ae),b.getClearColor(W),j=b.getClearAlpha(),j<1&&b.setClearColor(16777215,.5),b.clear(),Oe&&De.render(K);let Me=b.toneMapping;b.toneMapping=zn;let ke=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),u.setupLightsView(Y),se===!0&&oe.setGlobalState(b.clippingPlanes,Y),Ds(T,K,Y),w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Te=0,Qe=H.length;Te<Qe;Te++){let dt=H[Te],ut=dt.object,Ut=dt.geometry,et=dt.material,we=dt.group;if(et.side===nn&&ut.layers.test(Y.layers)){let mn=et.side;et.side=Gt,et.needsUpdate=!0,Jl(ut,K,Y,Ut,et,we),et.side=mn,et.needsUpdate=!0,Ve=!0}}Ve===!0&&(w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae))}b.setRenderTarget(Se),b.setClearColor(W,j),ke!==void 0&&(Y.viewport=ke),b.toneMapping=Me}function Ds(T,H,K){let Y=H.isScene===!0?H.overrideMaterial:null;for(let F=0,ae=T.length;F<ae;F++){let ge=T[F],Se=ge.object,Me=ge.geometry,ke=Y===null?ge.material:Y,Ve=ge.group;Se.layers.test(K.layers)&&Jl(Se,H,K,Me,ke,Ve)}}function Jl(T,H,K,Y,F,ae){T.onBeforeRender(b,H,K,Y,F,ae),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(b,H,K,Y,T,ae),F.transparent===!0&&F.side===nn&&F.forceSinglePass===!1?(F.side=Gt,F.needsUpdate=!0,b.renderBufferDirect(K,H,Y,F,T,ae),F.side=Vn,F.needsUpdate=!0,b.renderBufferDirect(K,H,Y,F,T,ae),F.side=nn):b.renderBufferDirect(K,H,Y,F,T,ae),T.onAfterRender(b,H,K,Y,F,ae)}function Bs(T,H,K){H.isScene!==!0&&(H=ot);let Y=Ce.get(T),F=u.state.lights,ae=u.state.shadowsArray,ge=F.state.version,Se=Ae.getParameters(T,F.state,ae,H,K),Me=Ae.getProgramCacheKey(Se),ke=Y.programs;Y.environment=T.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(T.isMeshStandardMaterial?V:S).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",ze),ke=new Map,Y.programs=ke);let Ve=ke.get(Me);if(Ve!==void 0){if(Y.currentProgram===Ve&&Y.lightsStateVersion===ge)return Ql(T,Se),Ve}else Se.uniforms=Ae.getUniforms(T),T.onBeforeCompile(Se,b),Ve=Ae.acquireProgram(Se,Me),ke.set(Me,Ve),Y.uniforms=Se.uniforms;let Te=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Te.clippingPlanes=oe.uniform),Ql(T,Se),Y.needsLights=md(T),Y.lightsStateVersion=ge,Y.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),Y.currentProgram=Ve,Y.uniformsList=null,Ve}function jl(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=qi.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Ql(T,H){let K=Ce.get(T);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function fd(T,H,K,Y,F){H.isScene!==!0&&(H=ot),w.resetTextureUnits();let ae=H.fog,ge=Y.isMeshStandardMaterial?H.environment:null,Se=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:is,Me=(Y.isMeshStandardMaterial?V:S).get(Y.envMap||ge),ke=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ve=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Te=!!K.morphAttributes.position,Qe=!!K.morphAttributes.normal,dt=!!K.morphAttributes.color,ut=zn;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ut=b.toneMapping);let Ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,et=Ut!==void 0?Ut.length:0,we=Ce.get(Y),mn=u.state.lights;if(se===!0&&(xe===!0||T!==v)){let Yt=T===v&&Y.id===M;oe.setState(Y,T,Yt)}let tt=!1;Y.version===we.__version?(we.needsLights&&we.lightsStateVersion!==mn.state.version||we.outputColorSpace!==Se||F.isBatchedMesh&&we.batching===!1||!F.isBatchedMesh&&we.batching===!0||F.isBatchedMesh&&we.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&we.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&we.instancing===!1||!F.isInstancedMesh&&we.instancing===!0||F.isSkinnedMesh&&we.skinning===!1||!F.isSkinnedMesh&&we.skinning===!0||F.isInstancedMesh&&we.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&we.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&we.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&we.instancingMorph===!1&&F.morphTexture!==null||we.envMap!==Me||Y.fog===!0&&we.fog!==ae||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==oe.numPlanes||we.numIntersection!==oe.numIntersection)||we.vertexAlphas!==ke||we.vertexTangents!==Ve||we.morphTargets!==Te||we.morphNormals!==Qe||we.morphColors!==dt||we.toneMapping!==ut||we.morphTargetsCount!==et)&&(tt=!0):(tt=!0,we.__version=Y.version);let jt=we.currentProgram;tt===!0&&(jt=Bs(Y,H,F));let bi=!1,zt=!1,ls=!1,ft=jt.getUniforms(),cn=we.uniforms;if(Le.useProgram(jt.program)&&(bi=!0,zt=!0,ls=!0),Y.id!==M&&(M=Y.id,zt=!0),bi||v!==T){Le.buffers.depth.getReversed()?(ie.copy(T.projectionMatrix),Su(ie),Mu(ie),ft.setValue(B,"projectionMatrix",ie)):ft.setValue(B,"projectionMatrix",T.projectionMatrix),ft.setValue(B,"viewMatrix",T.matrixWorldInverse);let On=ft.map.cameraPosition;On!==void 0&&On.setValue(B,Pe.setFromMatrixPosition(T.matrixWorld)),Ke.logarithmicDepthBuffer&&ft.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ft.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,zt=!0,ls=!0)}if(F.isSkinnedMesh){ft.setOptional(B,F,"bindMatrix"),ft.setOptional(B,F,"bindMatrixInverse");let Yt=F.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),ft.setValue(B,"boneTexture",Yt.boneTexture,w))}F.isBatchedMesh&&(ft.setOptional(B,F,"batchingTexture"),ft.setValue(B,"batchingTexture",F._matricesTexture,w),ft.setOptional(B,F,"batchingIdTexture"),ft.setValue(B,"batchingIdTexture",F._indirectTexture,w),ft.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&ft.setValue(B,"batchingColorTexture",F._colorsTexture,w));let cs=K.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0)&&Ne.update(F,K,jt),(zt||we.receiveShadow!==F.receiveShadow)&&(we.receiveShadow=F.receiveShadow,ft.setValue(B,"receiveShadow",F.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(cn.envMap.value=Me,cn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(cn.envMapIntensity.value=H.environmentIntensity),zt&&(ft.setValue(B,"toneMappingExposure",b.toneMappingExposure),we.needsLights&&pd(cn,ls),ae&&Y.fog===!0&&pe.refreshFogUniforms(cn,ae),pe.refreshMaterialUniforms(cn,Y,X,re,u.state.transmissionRenderTarget[T.id]),qi.upload(B,jl(we),cn,w)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(qi.upload(B,jl(we),cn,w),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ft.setValue(B,"center",F.center),ft.setValue(B,"modelViewMatrix",F.modelViewMatrix),ft.setValue(B,"normalMatrix",F.normalMatrix),ft.setValue(B,"modelMatrix",F.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Yt=Y.uniformsGroups;for(let On=0,Pn=Yt.length;On<Pn;On++){let ec=Yt[On];k.update(ec,jt),k.bind(ec,jt)}}return jt}function pd(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function md(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,H,K){Ce.get(T.texture).__webglTexture=H,Ce.get(T.depthTexture).__webglTexture=K;let Y=Ce.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=K===void 0,Y.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){let K=Ce.get(T);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,K=0){L=T,R=H,A=K;let Y=!0,F=null,ae=!1,ge=!1;if(T){let Me=Ce.get(T);if(Me.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(B.FRAMEBUFFER,null),Y=!1;else if(Me.__webglFramebuffer===void 0)w.setupRenderTarget(T);else if(Me.__hasExternalTextures)w.rebindTextures(T,Ce.get(T.texture).__webglTexture,Ce.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Te=T.depthTexture;if(Me.__boundDepthTexture!==Te){if(Te!==null&&Ce.has(Te)&&(T.width!==Te.image.width||T.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(T)}}let ke=T.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ge=!0);let Ve=Ce.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[H])?F=Ve[H][K]:F=Ve[H],ae=!0):T.samples>0&&w.useMultisampledRTT(T)===!1?F=Ce.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?F=Ve[K]:F=Ve,O.copy(T.viewport),q.copy(T.scissor),G=T.scissorTest}else O.copy(ve).multiplyScalar(X).floor(),q.copy(Be).multiplyScalar(X).floor(),G=je;if(Le.bindFramebuffer(B.FRAMEBUFFER,F)&&Y&&Le.drawBuffers(T,F),Le.viewport(O),Le.scissor(q),Le.setScissorTest(G),ae){let Me=Ce.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Me.__webglTexture,K)}else if(ge){let Me=Ce.get(T.texture),ke=H||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.__webglTexture,K||0,ke)}M=-1},this.readRenderTargetPixels=function(T,H,K,Y,F,ae,ge){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge]),Se){Le.bindFramebuffer(B.FRAMEBUFFER,Se);try{let Me=T.texture,ke=Me.format,Ve=Me.type;if(!Ke.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Y&&K>=0&&K<=T.height-F&&B.readPixels(H,K,Y,F,Ye.convert(ke),Ye.convert(Ve),ae)}finally{let Me=L!==null?Ce.get(L).__webglFramebuffer:null;Le.bindFramebuffer(B.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(T,H,K,Y,F,ae,ge){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge]),Se){let Me=T.texture,ke=Me.format,Ve=Me.type;if(!Ke.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-Y&&K>=0&&K<=T.height-F){Le.bindFramebuffer(B.FRAMEBUFFER,Se);let Te=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Te),B.bufferData(B.PIXEL_PACK_BUFFER,ae.byteLength,B.STREAM_READ),B.readPixels(H,K,Y,F,Ye.convert(ke),Ye.convert(Ve),0);let Qe=L!==null?Ce.get(L).__webglFramebuffer:null;Le.bindFramebuffer(B.FRAMEBUFFER,Qe);let dt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await vu(B,dt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Te),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ae),B.deleteBuffer(Te),B.deleteSync(dt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,K=0){T.isTexture!==!0&&(xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);let Y=Math.pow(2,-K),F=Math.floor(T.image.width*Y),ae=Math.floor(T.image.height*Y),ge=H!==null?H.x:0,Se=H!==null?H.y:0;w.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,ge,Se,F,ae),Le.unbindTexture()},this.copyTextureToTexture=function(T,H,K=null,Y=null,F=0){T.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],H=arguments[2],F=arguments[3]||0,K=null);let ae,ge,Se,Me,ke,Ve,Te,Qe,dt,ut=T.isCompressedTexture?T.mipmaps[F]:T.image;K!==null?(ae=K.max.x-K.min.x,ge=K.max.y-K.min.y,Se=K.isBox3?K.max.z-K.min.z:1,Me=K.min.x,ke=K.min.y,Ve=K.isBox3?K.min.z:0):(ae=ut.width,ge=ut.height,Se=ut.depth||1,Me=0,ke=0,Ve=0),Y!==null?(Te=Y.x,Qe=Y.y,dt=Y.z):(Te=0,Qe=0,dt=0);let Ut=Ye.convert(H.format),et=Ye.convert(H.type),we;H.isData3DTexture?(w.setTexture3D(H,0),we=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(w.setTexture2DArray(H,0),we=B.TEXTURE_2D_ARRAY):(w.setTexture2D(H,0),we=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let mn=B.getParameter(B.UNPACK_ROW_LENGTH),tt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),jt=B.getParameter(B.UNPACK_SKIP_PIXELS),bi=B.getParameter(B.UNPACK_SKIP_ROWS),zt=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ut.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ut.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Me),B.pixelStorei(B.UNPACK_SKIP_ROWS,ke),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ve);let ls=T.isDataArrayTexture||T.isData3DTexture,ft=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let cn=Ce.get(T),cs=Ce.get(H),Yt=Ce.get(cn.__renderTarget),On=Ce.get(cs.__renderTarget);Le.bindFramebuffer(B.READ_FRAMEBUFFER,Yt.__webglFramebuffer),Le.bindFramebuffer(B.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Pn=0;Pn<Se;Pn++)ls&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.get(T).__webglTexture,F,Ve+Pn),T.isDepthTexture?(ft&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.get(H).__webglTexture,F,dt+Pn),B.blitFramebuffer(Me,ke,ae,ge,Te,Qe,ae,ge,B.DEPTH_BUFFER_BIT,B.NEAREST)):ft?B.copyTexSubImage3D(we,F,Te,Qe,dt+Pn,Me,ke,ae,ge):B.copyTexSubImage2D(we,F,Te,Qe,dt+Pn,Me,ke,ae,ge);Le.bindFramebuffer(B.READ_FRAMEBUFFER,null),Le.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ft?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(we,F,Te,Qe,dt,ae,ge,Se,Ut,et,ut.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(we,F,Te,Qe,dt,ae,ge,Se,Ut,ut.data):B.texSubImage3D(we,F,Te,Qe,dt,ae,ge,Se,Ut,et,ut):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,F,Te,Qe,ae,ge,Ut,et,ut.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,F,Te,Qe,ut.width,ut.height,Ut,ut.data):B.texSubImage2D(B.TEXTURE_2D,F,Te,Qe,ae,ge,Ut,et,ut);B.pixelStorei(B.UNPACK_ROW_LENGTH,mn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,tt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,jt),B.pixelStorei(B.UNPACK_SKIP_ROWS,bi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,zt),F===0&&H.generateMipmaps&&B.generateMipmap(we),Le.unbindTexture()},this.copyTextureToTexture3D=function(T,H,K=null,Y=null,F=0){return T.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],H=arguments[3],F=arguments[4]||0),xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,K,Y,F)},this.initRenderTarget=function(T){Ce.get(T).__webglFramebuffer===void 0&&w.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?w.setTextureCube(T,0):T.isData3DTexture?w.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?w.setTexture2DArray(T,0):w.setTexture2D(T,0),Le.unbindTexture()},this.resetState=function(){R=0,A=0,L=null,Le.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var Kn=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},nl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fa,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dt=new P,Or=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},on=class extends Ln{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ni,ps=new P,ki=new P,Hi=new P,Fi=new qe,ms=new qe,Oh=new gt,ir=new P,gs=new P,sr=new P,th=new qe,$o=new qe,nh=new qe,an=class extends Pt{constructor(e=new on){if(super(),this.isSprite=!0,this.type="Sprite",Ni===void 0){Ni=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nl(t,5);Ni.setIndex([0,1,2,0,2,3]),Ni.setAttribute("position",new Or(n,3,0,!1)),Ni.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=Ni,this.material=e,this.center=new qe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ki.setFromMatrixScale(this.matrixWorld),Oh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ki.multiplyScalar(-Hi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;rr(ir.set(-.5,-.5,0),Hi,o,ki,s,r),rr(gs.set(.5,-.5,0),Hi,o,ki,s,r),rr(sr.set(.5,.5,0),Hi,o,ki,s,r),th.set(0,0),$o.set(1,0),nh.set(1,1);let a=e.ray.intersectTriangle(ir,gs,sr,!1,ps);if(a===null&&(rr(gs.set(-.5,.5,0),Hi,o,ki,s,r),$o.set(0,1),a=e.ray.intersectTriangle(ir,sr,gs,!1,ps),a===null))return;let l=e.ray.origin.distanceTo(ps);l<e.near||l>e.far||t.push({distance:l,point:ps.clone(),uv:Sn.getInterpolation(ps,ir,gs,sr,th,$o,nh,new qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function rr(i,e,t,n,s,r){Fi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ms.x=r*Fi.x-s*Fi.y,ms.y=s*Fi.x+r*Fi.y):ms.copy(Fi),i.copy(e),i.x+=ms.x,i.y+=ms.y,i.applyMatrix4(Oh)}var Cn=class extends Ln{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pr=new P,Dr=new P,ih=new gt,Es=new vr,or=new ji,Jo=new P,sh=new P,il=class extends Pt{constructor(e=new Mt,t=new Cn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pr.fromBufferAttribute(t,s-1),Dr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pr.distanceTo(Dr);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(s),or.radius+=r,e.ray.intersectsSphere(or)===!1)return;ih.copy(s).invert(),Es.copy(e.ray).applyMatrix4(ih);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let E=m,p=g-1;E<p;E+=c){let u=h.getX(E),x=h.getX(E+1),_=ar(this,e,Es,l,u,x);_&&t.push(_)}if(this.isLineLoop){let E=h.getX(g-1),p=h.getX(m),u=ar(this,e,Es,l,E,p);u&&t.push(u)}}else{let m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let E=m,p=g-1;E<p;E+=c){let u=ar(this,e,Es,l,E,E+1);u&&t.push(u)}if(this.isLineLoop){let E=ar(this,e,Es,l,g-1,m);E&&t.push(E)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ar(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Pr.fromBufferAttribute(o,s),Dr.fromBufferAttribute(o,r),t.distanceSqToSegment(Pr,Dr,Jo,sh)>n)return;Jo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Jo);if(!(l<e.near||l>e.far))return{distance:l,point:sh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var rh=new P,oh=new P,Yn=class extends il{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rh.fromBufferAttribute(t,s),oh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rh.distanceTo(oh);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Tt=class extends kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Br=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new qe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let m=n+d/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var sl=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new P,b=new P,C=new P;for(let R=0;R<t.length;R+=3)m(t[R+0],_),m(t[R+1],b),m(t[R+2],C),l(_,b,C,x)}function l(x,_,b,C){let R=C+1,A=[];for(let L=0;L<=R;L++){A[L]=[];let M=x.clone().lerp(b,L/R),v=_.clone().lerp(b,L/R),O=R-L;for(let q=0;q<=O;q++)q===0&&L===R?A[L][q]=M:A[L][q]=M.clone().lerp(v,q/O)}for(let L=0;L<R;L++)for(let M=0;M<2*(R-L)-1;M++){let v=Math.floor(M/2);M%2===0?(f(A[L][v+1]),f(A[L+1][v]),f(A[L][v])):(f(A[L][v+1]),f(A[L+1][v+1]),f(A[L+1][v]))}}function c(x){let _=new P;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(x),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let x=new P;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let b=p(x)/2/Math.PI+.5,C=u(x)/Math.PI+.5;o.push(b,1-C)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let _=o[x+0],b=o[x+2],C=o[x+4],R=Math.max(_,b,C),A=Math.min(_,b,C);R>.9&&A<.1&&(_<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),C<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function m(x,_){let b=x*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function g(){let x=new P,_=new P,b=new P,C=new P,R=new qe,A=new qe,L=new qe;for(let M=0,v=0;M<r.length;M+=9,v+=6){x.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),R.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),L.set(o[v+4],o[v+5]),C.copy(x).add(_).add(b).divideScalar(3);let O=p(C);E(R,v+0,x,O),E(A,v+2,_,O),E(L,v+4,b,O)}}function E(x,_,b,C){C<0&&x.x===1&&(o[_]=x.x-1),b.x===0&&b.z===0&&(o[_]=C/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function u(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var lr=new P,cr=new P,jo=new P,hr=new Sn,Xn=class extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Vi*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},m=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:E,b:p,c:u}=hr;if(E.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),u.fromBufferAttribute(a,c[2]),hr.getNormal(jo),d[0]=`${Math.round(E.x*s)},${Math.round(E.y*s)},${Math.round(E.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){let _=(x+1)%3,b=d[x],C=d[_],R=hr[h[x]],A=hr[h[_]],L=`${b}_${C}`,M=`${C}_${b}`;M in f&&f[M]?(jo.dot(f[M].normal)<=r&&(m.push(R.x,R.y,R.z),m.push(A.x,A.y,A.z)),f[M]=null):L in f||(f[L]={index0:c[x],index1:c[_],normal:jo.clone()})}}for(let g in f)if(f[g]){let{index0:E,index1:p}=f[g];lr.fromBufferAttribute(a,E),cr.fromBufferAttribute(a,p),m.push(lr.x,lr.y,lr.z),m.push(cr.x,cr.y,cr.z)}this.setAttribute("position",new it(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var mi=class i extends sl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ts=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,d=new P,f=new P;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let E=g/s*r,p=m/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(E),d.y=(e+t*Math.cos(p))*Math.sin(E),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let E=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,u=(s+1)*(m-1)+g,x=(s+1)*m+g;o.push(E,p,x),o.push(p,u,x)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var le=class extends Ln{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function dr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oc:r=e,a=2*t-n;break;case ac:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oc:o=e,l=2*n-t;break;case ac:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),E=g*g,p=E*g,u=-f*p+2*f*E-f*g,x=(1+f)*p+(-1.5-2*f)*E+(-.5+f)*g+1,_=(-1-m)*p+(1.5+m)*E+.5*g,b=m*p-m*E;for(let C=0;C!==a;++C)r[C]=u*o[h+C]+x*o[c+C]+_*o[l+C]+b*o[d+C];return r}},ol=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},al=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return So}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&yg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,m=d+n;for(let g=0;g!==n;++g){let E=t[d+g];if(E!==t[f+g]||E!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Ha;var gi=class extends ln{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Er;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends ln{};ll.prototype.ValueTypeName="color";var cl=class extends ln{};cl.prototype.ValueTypeName="number";var hl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)qn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Nr=class extends ln{InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends ln{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Er;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends ln{};dl.prototype.ValueTypeName="vector";var ul=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},_g=new ul,fl=class{constructor(e){this.manager=e!==void 0?e:_g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Qo=new gt,ah=new P,lh=new P,pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(ah),lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lh),t.updateMatrixWorld(),Qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ml=class extends pl{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new ml}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},As=class extends kr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Al="\\[\\]\\.:\\/",bg=new RegExp("["+Al+"]","g"),wl="[^"+Al+"]",vg="[^"+Al.replace("\\.","")+"]",Sg=/((?:WC+[\/:])*)/.source.replace("WC",wl),Mg=/(WCOD+)?/.source.replace("WCOD",vg),Tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),Ag=new RegExp("^"+Sg+Mg+Tg+Rg+"$"),wg=["material","materials","bones","map"],gl=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(e){let t=Ag.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=gl;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nE=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);var D={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,COBBLESTONE:4,STONE_BRICK:5,OAK_LOG_SIDE:6,OAK_LOG_TOP:7,OAK_PLANKS:8,LEAVES:9,SAND:10,WATER:11,GLASS:12,BRICK:13,GOLD:14,DIAMOND:15,EMERALD_SAFE:16,LAVA:17,SLIME:18,GLOWSTONE:19,BOOKSHELF:20,TNT_SIDE:21,TNT_TOP:22,PITCH_LIGHT:23,PITCH_DARK:24,PITCH_LINE:25,GOAL_NET:26,LEEDS_WHITE:27,LEEDS_BLUE:28,LEEDS_YELLOW:29,LEEDS_CREST:30,HARVEY_9:31,LEGO_RED_TOP:32,LEGO_RED_SIDE:33,LEGO_BLUE_TOP:34,LEGO_BLUE_SIDE:35,LEGO_YELLOW_TOP:36,LEGO_YELLOW_SIDE:37,LEGO_GREEN_TOP:38,LEGO_GREEN_SIDE:39,LEGO_ORANGE_TOP:40,LEGO_ORANGE_SIDE:41,LEGO_WHITE_TOP:42,LEGO_WHITE_SIDE:43,LEGO_PURPLE_TOP:44,LEGO_PURPLE_SIDE:45,BEDROCK:46,FLOWER_GRASS_TOP:47,PEARL_MARBLE:48,CASTLE_PINK_BRICK:49,ROSE_QUARTZ:50,LAVENDER_BLOCK:51,MAGENTA_SPIRE:52,ROYAL_CARPET:53,ROSIE_CROWN:54,PINK_GLASS:55,SNOW_GRASS_SIDE:56,PURE_SNOW:57,PACKED_ICE:58,FROZEN_CRYSTAL_ICE:59,AURORA_GLOW:60,FROST_BRICK:61,SNOWMAN_FACE:62,BIRCH_SIDE:63,BIRCH_TOP:64,CHERRY_BLOSSOM:65,CLOUD_BOUNCE:66,RAINBOW_PRISM:67,BRICK_PINK_TOP:68,BRICK_PINK_SIDE:69,BRICK_SKY_TOP:70,BRICK_SKY_SIDE:71,BRICK_MINT_TOP:72,BRICK_MINT_SIDE:73,PORTAL_ROSIE:74,PORTAL_HARVEY:75,DEEPSLATE:76,OBSIDIAN:77,COAL_ORE:78,DEEP_GOLD_ORE:79,EMERALD_ORE:80,DEEP_DIAMOND_ORE:81,DINO_FOSSIL:82,IRON_ORE:83,CANDY_CANE:84,PINE_NEEDLES:85,XMAS_PRESENT:86,PORTAL_XMAS:87,FIRE:88},Gr={0:{id:0,name:"Air",category:"nature",sound:"grass",solid:!1,opaque:!1,breakable:!1,inInventory:!1,tiles:[0,0,0]},1:{id:1,name:"Grass Block",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.GRASS_TOP,D.GRASS_SIDE,D.DIRT]},2:{id:2,name:"Dirt",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.DIRT,D.DIRT,D.DIRT]},3:{id:3,name:"Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.STONE,D.STONE,D.STONE]},4:{id:4,name:"Cobblestone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.COBBLESTONE,D.COBBLESTONE,D.COBBLESTONE]},5:{id:5,name:"Castle Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.STONE_BRICK,D.STONE_BRICK,D.STONE_BRICK]},6:{id:6,name:"Oak Wood",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.OAK_LOG_TOP,D.OAK_LOG_SIDE,D.OAK_LOG_TOP]},7:{id:7,name:"Wood Planks",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.OAK_PLANKS,D.OAK_PLANKS,D.OAK_PLANKS]},8:{id:8,name:"Tree Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.LEAVES,D.LEAVES,D.LEAVES]},9:{id:9,name:"Sand",category:"nature",sound:"sand",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.SAND,D.SAND,D.SAND]},10:{id:10,name:"Water",category:"nature",sound:"slime",solid:!1,opaque:!1,translucent:!0,breakable:!0,inInventory:!0,tiles:[D.WATER,D.WATER,D.WATER]},11:{id:11,name:"Glass Window",category:"nature",sound:"glass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[D.GLASS,D.GLASS,D.GLASS]},12:{id:12,name:"Red Brick",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.BRICK,D.BRICK,D.BRICK]},13:{id:13,name:"Gold Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.GOLD,D.GOLD,D.GOLD]},14:{id:14,name:"Diamond Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.DIAMOND,D.DIAMOND,D.DIAMOND]},15:{id:15,name:"Safe Pad",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[D.EMERALD_SAFE,D.EMERALD_SAFE,D.EMERALD_SAFE]},16:{id:16,name:"Flowing Lava",category:"action",sound:"slime",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[D.LAVA,D.LAVA,D.LAVA]},17:{id:17,name:"Super Bounce Slime",category:"action",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[D.SLIME,D.SLIME,D.SLIME]},18:{id:18,name:"Floodlight Glow",category:"action",sound:"glass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[D.GLOWSTONE,D.GLOWSTONE,D.GLOWSTONE]},19:{id:19,name:"Bookshelf",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.OAK_PLANKS,D.BOOKSHELF,D.OAK_PLANKS]},20:{id:20,name:"Firework Popper TNT",category:"action",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.TNT_TOP,D.TNT_SIDE,D.TNT_TOP]},21:{id:21,name:"Elland Road Turf",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.PITCH_LIGHT,D.GRASS_SIDE,D.DIRT]},22:{id:22,name:"Dark Pitch Stripe",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.PITCH_DARK,D.GRASS_SIDE,D.DIRT]},23:{id:23,name:"Pitch White Line",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.PITCH_LINE,D.GRASS_SIDE,D.DIRT]},24:{id:24,name:"Goal Net",category:"football",sound:"grass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[D.GOAL_NET,D.GOAL_NET,D.GOAL_NET]},25:{id:25,name:"Leeds White",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.LEEDS_WHITE,D.LEEDS_WHITE,D.LEEDS_WHITE]},26:{id:26,name:"Leeds Royal Blue",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.LEEDS_BLUE,D.LEEDS_BLUE,D.LEEDS_BLUE]},27:{id:27,name:"Leeds Gold Yellow",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.LEEDS_YELLOW,D.LEEDS_YELLOW,D.LEEDS_YELLOW]},28:{id:28,name:"Leeds Crest Block",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.LEEDS_YELLOW,D.LEEDS_CREST,D.LEEDS_BLUE]},29:{id:29,name:"Harvey #9 Block",category:"football",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[D.GOLD,D.HARVEY_9,D.GOLD]},30:{id:30,name:"Red LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:14886425,breakable:!0,inInventory:!0,tiles:[D.LEGO_RED_TOP,D.LEGO_RED_SIDE,D.LEGO_RED_SIDE]},31:{id:31,name:"Blue LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:22440,breakable:!0,inInventory:!0,tiles:[D.LEGO_BLUE_TOP,D.LEGO_BLUE_SIDE,D.LEGO_BLUE_SIDE]},32:{id:32,name:"Yellow LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16240919,breakable:!0,inInventory:!0,tiles:[D.LEGO_YELLOW_TOP,D.LEGO_YELLOW_SIDE,D.LEGO_YELLOW_SIDE]},33:{id:33,name:"Green LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:2664261,breakable:!0,inInventory:!0,tiles:[D.LEGO_GREEN_TOP,D.LEGO_GREEN_SIDE,D.LEGO_GREEN_SIDE]},34:{id:34,name:"Orange LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16743168,breakable:!0,inInventory:!0,tiles:[D.LEGO_ORANGE_TOP,D.LEGO_ORANGE_SIDE,D.LEGO_ORANGE_SIDE]},35:{id:35,name:"White LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16054009,breakable:!0,inInventory:!0,tiles:[D.LEGO_WHITE_TOP,D.LEGO_WHITE_SIDE,D.LEGO_WHITE_SIDE]},36:{id:36,name:"Purple LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:9125375,breakable:!0,inInventory:!0,tiles:[D.LEGO_PURPLE_TOP,D.LEGO_PURPLE_SIDE,D.LEGO_PURPLE_SIDE]},37:{id:37,name:"Bedrock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!1,inInventory:!1,tiles:[D.BEDROCK,D.BEDROCK,D.BEDROCK]},38:{id:38,name:"Flower Meadow",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.FLOWER_GRASS_TOP,D.GRASS_SIDE,D.DIRT]},39:{id:39,name:"Palace White Pearl",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.PEARL_MARBLE,D.PEARL_MARBLE,D.PEARL_MARBLE]},40:{id:40,name:"Pink Castle Bricks",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.CASTLE_PINK_BRICK,D.CASTLE_PINK_BRICK,D.CASTLE_PINK_BRICK]},41:{id:41,name:"Rose Pink Crystal",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.ROSE_QUARTZ,D.ROSE_QUARTZ,D.ROSE_QUARTZ]},42:{id:42,name:"Royal Lavender",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.LAVENDER_BLOCK,D.LAVENDER_BLOCK,D.LAVENDER_BLOCK]},43:{id:43,name:"Princess Roof Tile",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.MAGENTA_SPIRE,D.MAGENTA_SPIRE,D.MAGENTA_SPIRE]},44:{id:44,name:"Royal Velvet Carpet",category:"castle",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.ROYAL_CARPET,D.ROYAL_CARPET,D.ROYAL_CARPET]},45:{id:45,name:"Princess Rosie Block",category:"castle",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[D.GOLD,D.ROSIE_CROWN,D.GOLD]},46:{id:46,name:"Crystal Pink Window",category:"castle",sound:"crystal",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[D.PINK_GLASS,D.PINK_GLASS,D.PINK_GLASS]},47:{id:47,name:"Snowy Meadow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.PURE_SNOW,D.SNOW_GRASS_SIDE,D.DIRT]},48:{id:48,name:"Sparkling Snow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.PURE_SNOW,D.PURE_SNOW,D.PURE_SNOW]},49:{id:49,name:"Glacier Blue Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.PACKED_ICE,D.PACKED_ICE,D.PACKED_ICE]},50:{id:50,name:"Frozen Palace Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[D.FROZEN_CRYSTAL_ICE,D.FROZEN_CRYSTAL_ICE,D.FROZEN_CRYSTAL_ICE]},51:{id:51,name:"Aurora Starlight",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[D.AURORA_GLOW,D.AURORA_GLOW,D.AURORA_GLOW]},52:{id:52,name:"Ice Castle Bricks",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.FROST_BRICK,D.FROST_BRICK,D.FROST_BRICK]},53:{id:53,name:"Snowman Buddy Head",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.PURE_SNOW,D.SNOWMAN_FACE,D.PURE_SNOW]},54:{id:54,name:"White Fairy Tree",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.BIRCH_TOP,D.BIRCH_SIDE,D.BIRCH_TOP]},55:{id:55,name:"Pink Blossom Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.CHERRY_BLOSSOM,D.CHERRY_BLOSSOM,D.CHERRY_BLOSSOM]},56:{id:56,name:"Pink Bounce Cloud!",category:"rainbow",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[D.CLOUD_BOUNCE,D.CLOUD_BOUNCE,D.CLOUD_BOUNCE]},57:{id:57,name:"Magic Rainbow Block",category:"rainbow",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[D.RAINBOW_PRISM,D.RAINBOW_PRISM,D.RAINBOW_PRISM]},58:{id:58,name:"Pink Princess Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16737971,breakable:!0,inInventory:!0,tiles:[D.BRICK_PINK_TOP,D.BRICK_PINK_SIDE,D.BRICK_PINK_SIDE]},59:{id:59,name:"Sky Unicorn Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:6080767,breakable:!0,inInventory:!0,tiles:[D.BRICK_SKY_TOP,D.BRICK_SKY_SIDE,D.BRICK_SKY_SIDE]},60:{id:60,name:"Mint Fairy Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:5170845,breakable:!0,inInventory:!0,tiles:[D.BRICK_MINT_TOP,D.BRICK_MINT_SIDE,D.BRICK_MINT_SIDE]},61:{id:61,name:"Rosie's Kingdom Portal",category:"castle",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[D.PORTAL_ROSIE,D.PORTAL_ROSIE,D.PORTAL_ROSIE]},62:{id:62,name:"Harvey's World Portal",category:"football",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[D.PORTAL_HARVEY,D.PORTAL_HARVEY,D.PORTAL_HARVEY]},63:{id:63,name:"Deep Slate Rock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[D.DEEPSLATE,D.DEEPSLATE,D.DEEPSLATE]},64:{id:64,name:"Volcanic Obsidian",category:"action",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[D.OBSIDIAN,D.OBSIDIAN,D.OBSIDIAN]},65:{id:65,name:"Coal Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"coal",inInventory:!0,tiles:[D.COAL_ORE,D.COAL_ORE,D.COAL_ORE]},66:{id:66,name:"Raw Gold Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"goldOre",inInventory:!0,tiles:[D.DEEP_GOLD_ORE,D.DEEP_GOLD_ORE,D.DEEP_GOLD_ORE]},67:{id:67,name:"Emerald Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"emeraldGem",inInventory:!0,tiles:[D.EMERALD_ORE,D.EMERALD_ORE,D.EMERALD_ORE]},68:{id:68,name:"Diamond Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:3,oreDrop:"diamondGem",inInventory:!0,tiles:[D.DEEP_DIAMOND_ORE,D.DEEP_DIAMOND_ORE,D.DEEP_DIAMOND_ORE]},69:{id:69,name:"Ancient Dino Fossil",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:4,oreDrop:"dinoFossil",inInventory:!0,tiles:[D.DINO_FOSSIL,D.DINO_FOSSIL,D.DINO_FOSSIL]},70:{id:70,name:"Raw Iron Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"ironOre",inInventory:!0,tiles:[D.IRON_ORE,D.IRON_ORE,D.IRON_ORE]},71:{id:71,name:"Candy Cane Stripe",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[D.CANDY_CANE,D.CANDY_CANE,D.CANDY_CANE]},72:{id:72,name:"Christmas Tree Lights",category:"frozen",sound:"grass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[D.PINE_NEEDLES,D.PINE_NEEDLES,D.PINE_NEEDLES]},73:{id:73,name:"Christmas Present!",category:"action",sound:"wood",solid:!0,opaque:!0,emissive:!0,breakable:!0,oreStars:3,oreDrop:"xmasPresent",inInventory:!0,tiles:[D.XMAS_PRESENT,D.XMAS_PRESENT,D.XMAS_PRESENT]},75:{id:75,name:"Tree Flame",category:"nature",sound:"grass",solid:!1,opaque:!1,cutout:!0,emissive:!0,breakable:!0,inInventory:!1,tiles:[D.FIRE,D.FIRE,D.FIRE]},74:{id:74,name:"Secret Christmas Portal",category:"frozen",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[D.PORTAL_XMAS,D.PORTAL_XMAS,D.PORTAL_XMAS]}};var Vr=[{key:"ironOre",bar:"ironBar",name:"Iron",id:70},{key:"goldOre",bar:"goldBar",name:"Gold",id:13},{key:"diamondGem",bar:"diamondBar",name:"Diamond",id:14},{key:"emeraldGem",bar:"emeraldBar",name:"Emerald",id:67},{key:"coal",bar:null,name:"Coal",id:65},{key:"dinoFossil",bar:null,name:"Fossil",id:69}];function Ll(i,e,t){let n=Vr.find(r=>r.id===e||r.id===14&&e===68||r.id===13&&e===66);if(!n)return;let s=document.createElement("b");s.className="item-count",s.dataset.resource=n.key,s.textContent=String(t[n.key]),s.title="Collected "+n.name.toLowerCase(),i.append(s)}function Dh(i){document.querySelectorAll(".item-count").forEach(e=>{e.textContent=String(i[e.dataset.resource])})}function Il(i,e){return i&&i.x===e.x&&i.y===e.y&&i.z===e.z}var zr=class{constructor(e,t,n,s){this.player=e;this.world=t;I(this,"resource");I(this,"goal");I(this,"generation",0);I(this,"last",0);I(this,"allowed",new Set);I(this,"panel",document.createElement("div"));I(this,"text",document.createElement("span"));I(this,"aim",document.createElement("button"));I(this,"outline",new Yn(new Xn(new U(1.055,1.055,1.055)),new Cn({color:16771894,depthTest:!1,transparent:!0})));this.outline.visible=!1,this.outline.renderOrder=50,n.add(this.outline),this.panel.id="find-ore",this.panel.hidden=!0,this.aim.textContent="Aim",this.aim.onclick=()=>this.look();let r=document.createElement("button");r.textContent="Forge",r.onclick=s;let o=document.createElement("button");o.textContent="\xD7",o.ariaLabel="Stop finding",o.onclick=()=>this.cancel(),this.panel.append(this.text,this.aim,r,o),document.getElementById("hud").append(this.panel)}cancel(){this.generation++,this.goal=void 0,this.resource=void 0,this.panel.hidden=!0,this.outline.visible=!1}eye(){let e=this.player,t=e.position.clone();return t.y+=e.eyeHeight*(e.avatarScale??1)+(e.isRidingUnicorn?.45:0),t}delta(e){return new P(e.x+.5,e.y+.5,e.z+.5).sub(this.eye())}look(){if(!this.goal)return;let e=this.delta(this.goal);this.player.yaw=Math.atan2(-e.x,-e.z),this.player.pitch=Sh.clamp(Math.atan2(e.y,Math.hypot(e.x,e.z)),-1.47,1.47)}find(e,t){if(this.cancel(),this.resource=e,this.panel.hidden=!1,this.aim.hidden=!0,this.allowed=new Set([e.id]),(e.key==="diamondGem"||e.key==="goldOre")&&(this.allowed.add(73),t&&this.allowed.add(e.key==="diamondGem"?68:66)),!t&&(e.key==="emeraldGem"||e.key==="dinoFossil")){this.text.textContent="Make a diamond pickaxe first";return}this.search(!0)}search(e){let t=this.resource,n=++this.generation;this.goal=void 0,this.outline.visible=!1,this.aim.hidden=!0,this.text.textContent="Looking for "+t.name+"\u2026";let s=this.world.data,r=this.eye(),o=[],a=0,l=()=>{if(n!==this.generation)return;let c=Math.min(s.length,a+131072);for(;a<c;a++){if(!this.allowed.has(s[a]))continue;let f=a%128,m=(a>>7)%128,g=(a>>14)-20,E=(f+.5-r.x)**2+(g+.5-r.y)**2+(m+.5-r.z)**2;if(o.length===24&&E>=o[23].cost)continue;let p=s[a+16384]===0||s[a-16384]===0||s[a+1]===0||s[a-1]===0||s[a+128]===0||s[a-128]===0,u=E+(p?0:100);o.length===24&&u>=o[23].cost||(o.push({x:f,y:g,z:m,cost:u}),o.sort((x,_)=>x.cost-_.cost),o.length>24&&o.pop())}if(a<s.length){requestAnimationFrame(l);return}let h=o.filter(f=>this.allowed.has(this.world.getBlock(f.x,f.y,f.z))),d=h.find(f=>{let m=this.delta(f),g=m.length();return Il(this.world.raycast(this.eye(),m.normalize(),g+.01),f)})??h[0];if(!d){this.text.textContent=t.key==="ironOre"?"Break stone for iron":"No "+t.name+" here. Try another world.";return}this.goal=d,this.aim.hidden=!1,this.outline.position.set(d.x+.5,d.y+.5,d.z+.5),this.outline.visible=!0,e&&this.look()};l()}update(e){let t=this.goal;if(!t||!this.resource||performance.now()-this.last<120)return;this.last=performance.now();let n=this.world.getBlock(t.x,t.y,t.z);if(!this.allowed.has(n)){this.search(!1);return}let s=this.delta(t),r=n===73?"Present":this.resource.name,o=Math.round(s.y),a=Math.ceil(s.length()),l=Il(e,t)?"Tap Break":a<7?"Aim or clear the way":a+" blocks";this.text.textContent=r+" \xB7 "+l+(!Il(e,t)&&Math.abs(o)>1?" \xB7 "+Math.abs(o)+(o>0?" up":" down"):"")}};function Cl(){return{coal:0,ironOre:0,goldOre:0,emeraldGem:0,diamondGem:0,dinoFossil:0,ironBar:0,goldBar:0,emeraldBar:0,diamondBar:0}}function Wr(i){return{...Cl(),...i||{}}}function Bh(i){return(i.ironBar||0)+(i.goldBar||0)+(i.emeraldBar||0)+(i.diamondBar||0)}function Nh(i){return(i.coal||0)+(i.ironOre||0)+(i.goldOre||0)+(i.emeraldGem||0)+(i.diamondGem||0)+(i.dinoFossil||0)}function Ol(i,e,t=0){let n=Gr[e];if(!n)return null;switch(n.oreDrop){case"coal":return i.coal++,{banner:`\u26CF\uFE0F +1 \u26AB COAL (Pouch: ${i.coal})`,stars:1};case"ironOre":return i.ironOre++,{banner:`\u26CF\uFE0F +1 \u{1FAA8} RAW IRON ORE (Pouch: ${i.ironOre})`,stars:1};case"goldOre":return i.goldOre++,{banner:`\u26CF\uFE0F +1 \u{1F315} RAW GOLD ORE (Pouch: ${i.goldOre})`,stars:2};case"emeraldGem":return i.emeraldGem++,{banner:`\u26CF\uFE0F +1 \u{1F49A} EMERALD GEM (Pouch: ${i.emeraldGem})`,stars:2};case"diamondGem":return i.diamondGem++,{banner:`\u26CF\uFE0F +1 \u{1F4A0} DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:3};case"dinoFossil":return i.dinoFossil++,{banner:`\u{1F9B4} +1 DINO FOSSIL BONE (Pouch: ${i.dinoFossil})`,stars:4};case"xmasPresent":return i.goldBar++,i.diamondGem++,i.coal++,{banner:"\u{1F381} XMAS PRESENT! +1 \u{1F947} GOLD BAR & +1 \u{1F4A0} DIAMOND!",stars:3}}return e===13?(i.goldOre++,{banner:`\u26CF\uFE0F +1 \u{1F315} GOLD NUGGET (Pouch: ${i.goldOre})`,stars:0}):e===14?(i.diamondGem++,{banner:`\u26CF\uFE0F +1 \u{1F4A0} DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:0}):(e===3||e===4||e===63)&&t>0&&t%4===0?(i.ironOre++,{banner:`\u26CF\uFE0F FOUND +1 \u{1FAA8} IRON ORE IN ROCK! (Pouch: ${i.ironOre})`,stars:0}):null}var kh=[{id:"smelt-iron-blast",title:"\u{1F525} Blast-Smelt 2x Iron Bars",costLabel:"1x \u{1FAA8} Iron Ore + 1x \u26AB Coal",resultLabel:"\u{1F948} +2 Iron Bars!",canSmelt:i=>i.ironOre>=1&&i.coal>=1,smelt:i=>(i.ironOre--,i.coal--,i.ironBar+=2,`\u{1F525} BLAST FURNACE! +2 \u{1F948} IRON BARS (Now: ${i.ironBar})!`)},{id:"smelt-iron",title:"\u{1F948} Smelt Iron Bar",costLabel:"1x \u{1FAA8} Raw Iron Ore",resultLabel:"\u{1F948} +1 Iron Bar",canSmelt:i=>i.ironOre>=1,smelt:i=>(i.ironOre--,i.ironBar++,`\u{1F525} SMELTED +1 \u{1F948} IRON BAR (Now: ${i.ironBar})!`)},{id:"smelt-gold",title:"\u{1F947} Smelt Gold Bar",costLabel:"1x \u{1F315} Raw Gold Ore",resultLabel:"\u{1F947} +1 Gold Bar",canSmelt:i=>i.goldOre>=1,smelt:i=>(i.goldOre--,i.goldBar++,`\u{1F525} SMELTED +1 \u{1F947} GOLD BAR (Now: ${i.goldBar})!`)},{id:"smelt-emerald",title:"\u2747\uFE0F Polish Emerald Bar",costLabel:"1x \u{1F49A} Emerald Gem",resultLabel:"\u2747\uFE0F +1 Emerald Bar",canSmelt:i=>i.emeraldGem>=1,smelt:i=>(i.emeraldGem--,i.emeraldBar++,`\u2728 FORGED +1 \u2747\uFE0F EMERALD BAR (Now: ${i.emeraldBar})!`)},{id:"smelt-diamond",title:"\u{1F48E} Forge Diamond Bar",costLabel:"1x \u{1F4A0} Diamond Gem",resultLabel:"\u{1F48E} +1 Diamond Bar",canSmelt:i=>i.diamondGem>=1,smelt:i=>(i.diamondGem--,i.diamondBar++,`\u{1F48E} FORGED +1 \u{1F48E} DIAMOND BAR (Now: ${i.diamondBar})!`)}];function Hh(i){let e=0;for(;i.ironOre>0&&i.coal>0;)i.ironOre--,i.coal--,i.ironBar+=2,e+=2;return i.ironOre>0&&(e+=i.ironOre,i.ironBar+=i.ironOre,i.ironOre=0),i.goldOre>0&&(e+=i.goldOre,i.goldBar+=i.goldOre,i.goldOre=0),i.emeraldGem>0&&(e+=i.emeraldGem,i.emeraldBar+=i.emeraldGem,i.emeraldGem=0),i.diamondGem>0&&(e+=i.diamondGem,i.diamondBar+=i.diamondGem,i.diamondGem=0),e}var Fh=[{id:"tnt_pack",emoji:"\u{1F9E8}",title:"Explosive TNT & Mining Pack",costLabel:"1x \u{1F948} Iron Bar + 1x \u26AB Coal",desc:"Equips real Explosive TNT that blows 3D craters through rock & ores!",canCraft:i=>i.ironBar>=1&&i.coal>=1,spend:i=>{i.ironBar-=1,i.coal-=1}},{id:"fluid_pack",emoji:"\u{1F30A}",title:"Flowing Water & Lava Buckets",costLabel:"1x \u{1F948} Iron Bar",desc:"Equips Flowing Water & Lava blocks to pour waterfalls & fill craters!",canCraft:i=>i.ironBar>=1,spend:i=>{i.ironBar-=1}},{id:"gold_blocks",emoji:"\u{1F9F1}",title:"Golden & Candy Castle Blocks",costLabel:"2x \u{1F947} Gold Bars",desc:"Forges shiny Gold Blocks & Candy Cane blocks into your hotbar!",canCraft:i=>i.goldBar>=2,spend:i=>{i.goldBar-=2}},{id:"armour",emoji:"\u{1F6E1}\uFE0F",title:"Forge Diamond Knight Armour",costLabel:"2x \u{1F948} Iron Bars + 1x \u{1F48E} Diamond Bar",desc:"Hammers your bars into full 3D Diamond Knight Armour & Shield!",canCraft:i=>i.ironBar>=2&&i.diamondBar>=1,spend:i=>{i.ironBar-=2,i.diamondBar-=1}},{id:"car",emoji:"\u{1F3CE}\uFE0F",title:"Build Turbo Race Car",costLabel:"3x \u{1F948} Iron Bars + 1x \u{1F947} Gold Bar",desc:"Builds & spawns your drivable 3D Leeds #9 Turbo Sports Car!",canCraft:i=>i.ironBar>=3&&i.goldBar>=1,spend:i=>{i.ironBar-=3,i.goldBar-=1}},{id:"trex",emoji:"\u{1F996}",title:"Revive Rideable T-Rex!",costLabel:"2x \u{1F9B4} Dino Fossils + 1x \u2747\uFE0F Emerald Bar",desc:"Brings ancient Dinosaur Fossils to life as a giant Rideable T-Rex!",canCraft:i=>i.dinoFossil>=2&&i.emeraldBar>=1,spend:i=>{i.dinoFossil-=2,i.emeraldBar-=1}},{id:"pickaxe",emoji:"\u{1F48E}",title:"Forge Diamond Pickaxe",costLabel:"2x \u{1F48E} Diamond Bars + 1x \u{1F947} Gold Bar",desc:"Forges the Legendary 3D Diamond Pickaxe to dig into deep caves!",canCraft:i=>i.diamondBar>=2&&i.goldBar>=1,spend:i=>{i.diamondBar-=2,i.goldBar-=1}}];var Uh={x:"#172239",w:"#f8ffff",i:"#acd0dc",s:"#5685a3",a:"#22dccc",t:"#168992",g:"#ffc340",y:"#fff29b",b:"#b75c25",h:"#6d311a",p:"#6afdf8",v:"#4362b0"},Gh={axe:["    xxx      ","   xgygx     ","  xwwigxxx   "," xwiisbgwwx  "," xwissbhiiix ","xwiisxbhsisx ","xissx xbhxx  ","xsxx  xbhx   ","xx    xbhx   ","      xbhx   ","      xbhx   ","      xggx   ","      xhhx   ","       xx    "],pickaxe:["     xxx     ","   xxgygxx   ","  xwpppppax  "," xpatgggtatx ","xptxxgbgxxatx","xtx  xbhx xtx","xx   xbhx  xx","     xbhx    ","     xbhx    ","     xbhx    ","     xbhx    ","     xggx    ","     xttx    ","      xx     "],armour:["  xxx   xxx  "," xwpaxtxapwx ","xwppaaaatapwx","xpagggggggapx","xtaagyyygattx","xxxatgygtaxxx","  xaatgtaax  ","  xapaaaatx  ","  xapaaaatx  ","  xtaaataax  ","  xttataatx  ","  xgggygggx  ","  xatttttax  ","   xxxxxxx   "],shield:["     xxx     ","  xxxgygxxx  ","xxgyywwwyygxx","xggpattttaggx","xgwpaaaatatgx","xgaaatwtattgx","xgaatwywtatgx","xgattgygtttgx","xgattgygtttgx"," xgtttgtttgx "," xggtttttggx ","  xxggtggxx  ","    xgggx    ","     xxx     "]};function Pl(i){let e=document.createElement("canvas");e.width=14,e.height=14,e.className="gear-icon",e.setAttribute("aria-hidden","true");let t=e.getContext("2d");return Gh[i].forEach((n,s)=>[...n].forEach((r,o)=>{r!==" "&&(t.fillStyle=Uh[r],t.fillRect(o,s,1,1))})),e}function qr(i,e,t){let n=[],s=[],r=[],o=new U(e,e,e*1.8).toNonIndexed(),{position:a,normal:l}=o.attributes;Gh[i].forEach((d,f)=>[...d].forEach((m,g)=>{if(m===" ")return;let E=new Fe(Uh[m]);for(let p=0;p<a.count;p++)n.push(a.getX(p)+(g-6)*e,a.getY(p)+(t-f)*e,a.getZ(p)),s.push(l.getX(p),l.getY(p),l.getZ(p)),r.push(E.r,E.g,E.b)})),o.dispose();let c=new Mt;for(let[d,f]of[["position",n],["normal",s],["color",r]])c.setAttribute(d,new it(f,3));let h=new N(c,new le({vertexColors:!0}));return h.name="family-"+i,h}function zh(i){let e=new fe;return e.add(qr("axe",i,10),qr("pickaxe",i,10)),e.visible=!1,e}function Kr(i,e){i.visible=e==="pickaxe"||e==="axe",i.children[0].visible=e==="axe",i.children[1].visible=e==="pickaxe"}function Ig(){let i=new fe,e=2349522,t=16763462;function n(r,o,a,l,c,h,d){let f=new N(new U(r,o,a),new le({color:d}));f.position.set(l,c,h),i.add(f)}n(.54,.19,.56,0,1.7,0,e),n(.55,.04,.57,0,1.62,0,t),n(.09,.12,.57,0,1.83,0,t),n(.51,.47,.34,0,1,0,e),n(.52,.065,.355,0,.78,0,t),n(.15,.15,.36,0,1.08,0,t);for(let r of[-1,1])n(.24,.21,.29,r*.365,1.2,0,4780533);let s=qr("shield",.035,6.5);return s.position.set(-.46,.91,-.19),s.rotation.y=.72,i.add(s),i.name="family-armour",i.visible=!1,i}function Dl(i,e){let t=zh(.042);t.position.set(0,-.47,-.21),t.rotation.set(-.62,-.36,-.26);let n=Ig();return i.add(n),e.add(t),{tools:t,suit:n}}var Yr=class{constructor(e,t,n){I(this,"held",zh(.033));I(this,"shield",qr("shield",.021,6.5));I(this,"gear");this.gear=Dl(t,n),this.shield.visible=!1,e.add(this.held,this.shield)}update(e,t,n,s,r){this.gear.suit.visible=t,Kr(this.gear.tools,e),Kr(this.held,e),this.shield.visible=t;let o=Math.min(1,Math.max(.61,n*.86)),a=Math.min(.53,n*.265);this.held.scale.setScalar(o),this.held.position.set(a-.09*s,-.231+r-.035*s,-.68),this.held.rotation.set(-.12-s*.92,-.27,.35+s*.38),this.shield.scale.setScalar(o),this.shield.position.set(-a,-.21+r,-.66),this.shield.rotation.set(-.04,.35,.09)}};var Lg={pickaxe:"Diamond pickaxe",armour:"Diamond armour",car:"Race car",trex:"T-Rex",gold_blocks:"Castle blocks",tnt_pack:"TNT pack",fluid_pack:"Water & lava"};function Vh(i,e){let t=Cl();e.spend(t);let n={...i},s=[];for(let o of Vr){let a=-t[o.bar??o.key];if(a){if(o.bar){let l=a-n[o.bar];if(o.bar==="ironBar")for(;l>=2&&n.ironOre>0&&n.coal>-t.coal;)n.ironOre--,n.coal--,n.ironBar+=2,l-=2;let c=Math.max(0,Math.min(n[o.key],l));n[o.key]-=c,n[o.bar]+=c}s.push({r:o,need:a,have:n[o.bar??o.key]})}}let r=e.canCraft(n);return r&&e.spend(n),{ready:r,next:n,parts:s}}function Zn(i,e,t=""){let n=document.createElement("button");return n.type="button",n.className="work-btn "+t,n.textContent=i,n.onclick=e,n}function Wh(i,e){let t=document.createElement("img");return t.alt="",t.src=e.icon(i.id),t}function qh(i,e,t){i.replaceChildren();let n=document.createElement("nav"),s=document.createElement("div");s.className="work-body",i.append(n,s);let r=o=>{if(i.dataset.tab=o,s.replaceChildren(),s.scrollTop=0,n.querySelectorAll("button").forEach(h=>h.setAttribute("aria-pressed",String(h.dataset.tab===o))),o==="smelt"){let h=Zn("Smelt all ores",()=>{let d=Hh(e);d>0&&t.onSmelt("Made "+d+" bars")},"make");h.disabled=!(e.ironOre+e.goldOre+e.emeraldGem+e.diamondGem),s.append(h);for(let d of kh){let f=Zn(d.costLabel+" \u2192 "+d.resultLabel,()=>{d.canSmelt(e)&&t.onSmelt(d.smelt(e))});f.disabled=!d.canSmelt(e),s.append(f)}return}if(o==="bag"){for(let h of Vr){let d=Zn("",()=>t.find(h),"bag-row"),f=document.createElement("span");f.innerHTML="<strong>"+h.name+" \xD7 "+e[h.key]+"</strong>"+(h.bar?"<small>"+e[h.bar]+" bars</small>":""),d.append(Wh(h,t),f,"Find \u203A"),d.dataset.find=h.key,s.append(d)}return}let a=document.createElement("div");a.className="work-tip",a.textContent="Tap Find for missing materials. Crafting turns ore into bars for you.",s.append(a);let l=document.createElement("article");l.dataset.item="axe";let c=document.createElement("div");c.innerHTML="<h3>Wood axe</h3><small>Chop logs for charcoal</small>",l.append(Pl("axe"),c,Zn(t.tool==="axe"?"Put away":"Equip",()=>t.equip("axe"),"make")),s.append(l);for(let h of["pickaxe","armour","fluid_pack","tnt_pack","gold_blocks","car","trex"]){if(t.allowedCrafts&&!t.allowedCrafts.includes(h))continue;let d=Fh.find(x=>x.id===h),{ready:f,parts:m}=Vh(e,d),g=t.owned(h),E=document.createElement("article");E.dataset.item=h;let p=document.createElement("div"),u=document.createElement("h3");if(u.textContent=Lg[h],p.append(u),h==="pickaxe"||h==="armour")E.append(Pl(h));else{let x=document.createElement("span");x.className="work-symbol",x.textContent=d.emoji,E.append(x)}if(E.append(p),g){let x=h==="armour"?t.armoured:t.tool===h,_=document.createElement("small");_.textContent=x?"Equipped":"Already yours",p.append(_),E.append(Zn(x?"Put away":"Equip",()=>{h==="pickaxe"||h==="armour"?t.equip(h):t.onCraft(h,d)},"make"))}else{let x=document.createElement("div");x.className="work-needs";for(let{r:b,need:C,have:R}of m){let A=document.createElement("span");A.className=R>=C?"enough":"short",A.append(Wh(b,t),b.name+" "+Math.min(C,R)+"/"+C),x.append(A)}p.append(x);let _=m.find(b=>b.need>b.have);if(_){let b=Zn("Find "+_.r.name,()=>t.find(_.r),"find");b.dataset.find=_.r.key,E.append(b)}else if(f){let b=Zn("Craft",()=>{if(b.disabled||!E.isConnected||t.owned(h))return;let C=Vh(e,d);C.ready&&(b.disabled=!0,Object.assign(e,C.next),t.onCraft(h,d))},"make");E.append(b)}}s.append(E)}};for(let[o,a]of[["make","Make & equip"],["bag","My materials"],["smelt","Smelt"]]){let l=Zn(a,()=>r(o));l.dataset.tab=o,n.append(l)}r(i.dataset.tab||"make")}var Xr=class{constructor(){I(this,"ctx",null);I(this,"soundEnabled",!0);I(this,"musicEnabled",!0);I(this,"voiceEnabled",!0);I(this,"musicTimer",null);I(this,"noteIdx",0);I(this,"melody",[261.63,329.63,392,523.25,440,392,329.63,293.66,349.23,440,523.25,659.25,587.33,523.25,392,329.63])}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.syncMusicLoop()}syncMusicLoop(){this.musicEnabled&&this.ctx?this.musicTimer===null&&(this.musicTimer=window.setInterval(()=>{if(!this.musicEnabled||!this.ctx||this.ctx.state!=="running")return;let e=this.melody[this.noteIdx%this.melody.length];this.noteIdx++,this.playSoftPianoNote(e,.045,2.2),this.noteIdx%4===1&&this.playSoftPianoNote(e*.5,.032,3)},1650)):this.musicTimer!==null&&(clearInterval(this.musicTimer),this.musicTimer=null)}playSoftPianoNote(e,t,n){if(!this.ctx)return;let s=this.ctx.currentTime,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(e,s),o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(t,s+.08),o.gain.exponentialRampToValueAtTime(1e-4,s+n),r.connect(o),o.connect(this.ctx.destination),r.start(s),r.stop(s+n+.05)}playBlockSound(e,t){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let n=this.ctx.currentTime,s=t==="step"?.06:.18;if(e==="lego"){for(let[c,h]of[[0,t==="break"?1750:2350],[.032,t==="break"?1300:3200]]){let d=this.ctx.createOscillator(),f=this.ctx.createGain();d.type="triangle",d.frequency.setValueAtTime(h,n+c),d.frequency.exponentialRampToValueAtTime(h*.65,n+c+.035),f.gain.setValueAtTime(s*1.1,n+c),f.gain.exponentialRampToValueAtTime(.001,n+c+.04),d.connect(f),f.connect(this.ctx.destination),d.start(n+c),d.stop(n+c+.045)}return}if(e==="slime"){this.playBoing(s);return}if(e==="crystal"){let c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="sine";let d=t==="place"?1174:880;c.frequency.setValueAtTime(d,n),c.frequency.exponentialRampToValueAtTime(d*1.22,n+.1),h.gain.setValueAtTime(s*.85,n),h.gain.exponentialRampToValueAtTime(.001,n+.13),c.connect(h),h.connect(this.ctx.destination),c.start(n),c.stop(n+.14);return}let r=e==="stone"?150:e==="wood"?220:e==="glass"?980:e==="sand"||e==="snow"?330:190,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=e==="glass"?"sine":"square";let l=t==="place"?1.25:t==="break"?.85:1;o.frequency.setValueAtTime(r*l,n),o.frequency.exponentialRampToValueAtTime(r*.5,n+.075),a.gain.setValueAtTime(s*.7,n),a.gain.exponentialRampToValueAtTime(.001,n+.08),o.connect(a),a.connect(this.ctx.destination),o.start(n),o.stop(n+.09)}playBoing(e=.24){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(170,t),n.frequency.exponentialRampToValueAtTime(590,t+.22),s.gain.setValueAtTime(e,t),s.gain.exponentialRampToValueAtTime(.001,t+.26),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.28)}playKick(e=1){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(155*(.8+e*.4),t),n.frequency.exponentialRampToValueAtTime(42,t+.13),s.gain.setValueAtTime(.32*e,t),s.gain.exponentialRampToValueAtTime(.001,t+.14),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.15)}playGoalCelebration(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(2750,e),t.frequency.setValueAtTime(2920,e+.06),t.frequency.setValueAtTime(2750,e+.12),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.35),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.36),[261.63,329.63,392,523.25,659.25].forEach((d,f)=>{if(!this.ctx)return;let m=this.ctx.createOscillator(),g=this.ctx.createGain();m.type="triangle";let E=e+.12+f*.09;m.frequency.setValueAtTime(d,E),g.gain.setValueAtTime(.18,E),g.gain.exponentialRampToValueAtTime(.001,E+.55),m.connect(g),g.connect(this.ctx.destination),m.start(E),m.stop(E+.58)});let r=this.ctx.sampleRate*1.4,o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let d=0;d<r;d++)a[d]=Math.random()*2-1;let l=this.ctx.createBufferSource();l.buffer=o;let c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=900;let h=this.ctx.createGain();h.gain.setValueAtTime(.01,e),h.gain.linearRampToValueAtTime(.16,e+.2),h.gain.exponentialRampToValueAtTime(.001,e+1.35),l.connect(c),c.connect(h),h.connect(this.ctx.destination),l.start(e)}playFanfare(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[392,523.25,659.25,783.99].forEach((n,s)=>{if(!this.ctx)return;let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle";let a=e+s*.08;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.18,a),o.gain.exponentialRampToValueAtTime(.001,a+.36),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.38)})}playCountdownBeep(e=!1){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="square",n.frequency.setValueAtTime(e?880:440,t),s.gain.setValueAtTime(.12,t),s.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.18)}playLaserBlaster(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(920,e),t.frequency.exponentialRampToValueAtTime(190,e+.14),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.15),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.16)}playThunderSmash(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(38,e+.42),n.gain.setValueAtTime(.28,e),n.gain.exponentialRampToValueAtTime(.001,e+.45),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.46)}playPortalWhoosh(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[330,440,554.37,659.25,880].forEach((t,n)=>{if(!this.ctx)return;let s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine";let o=e+n*.06;s.frequency.setValueAtTime(t,o),s.frequency.exponentialRampToValueAtTime(t*1.35,o+.35),r.gain.setValueAtTime(.13,o),r.gain.exponentialRampToValueAtTime(.001,o+.38),s.connect(r),r.connect(this.ctx.destination),s.start(o),s.stop(o+.4)})}playDinoRoar(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(145,e),t.frequency.linearRampToValueAtTime(72,e+.55),n.gain.setValueAtTime(.28,e),n.gain.exponentialRampToValueAtTime(.001,e+.6),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.62)}playLionRoar(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;for(let[t,n,s,r]of[[175,118,58,"sawtooth"],[112,82,44,"triangle"]]){let o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=r,o.frequency.setValueAtTime(t,e),o.frequency.linearRampToValueAtTime(n,e+.22),o.frequency.exponentialRampToValueAtTime(s,e+.68),a.gain.setValueAtTime(.02,e),a.gain.linearRampToValueAtTime(.24,e+.1),a.gain.exponentialRampToValueAtTime(.001,e+.72),o.connect(a),a.connect(this.ctx.destination),o.start(e),o.stop(e+.74)}}playCarHorn(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;for(let[t,n]of[[0,.12],[.16,.18]]){let s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(415,e+t),r.gain.setValueAtTime(.14,e+t),r.gain.exponentialRampToValueAtTime(.001,e+t+n),s.connect(r),r.connect(this.ctx.destination),s.start(e+t),s.stop(e+t+n+.02)}}playShieldClang(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(1280,e),t.frequency.exponentialRampToValueAtTime(520,e+.22),n.gain.setValueAtTime(.22,e),n.gain.exponentialRampToValueAtTime(.001,e+.25),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.26)}speak(e){if(!(!this.voiceEnabled||!this.soundEnabled)&&!(typeof window>"u"||!("speechSynthesis"in window)))try{window.speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang="en-GB",t.rate=1.04,t.pitch=1.08,t.volume=.9,window.speechSynthesis.speak(t)}catch{}}};var y={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,COBBLESTONE:4,STONE_BRICK:5,OAK_LOG_SIDE:6,OAK_LOG_TOP:7,OAK_PLANKS:8,LEAVES:9,SAND:10,WATER:11,GLASS:12,BRICK:13,GOLD:14,DIAMOND:15,EMERALD_SAFE:16,LAVA:17,SLIME:18,GLOWSTONE:19,BOOKSHELF:20,TNT_SIDE:21,TNT_TOP:22,PITCH_LIGHT:23,PITCH_DARK:24,PITCH_LINE:25,GOAL_NET:26,LEEDS_WHITE:27,LEEDS_BLUE:28,LEEDS_YELLOW:29,LEEDS_CREST:30,HARVEY_9:31,LEGO_RED_TOP:32,LEGO_RED_SIDE:33,LEGO_BLUE_TOP:34,LEGO_BLUE_SIDE:35,LEGO_YELLOW_TOP:36,LEGO_YELLOW_SIDE:37,LEGO_GREEN_TOP:38,LEGO_GREEN_SIDE:39,LEGO_ORANGE_TOP:40,LEGO_ORANGE_SIDE:41,LEGO_WHITE_TOP:42,LEGO_WHITE_SIDE:43,LEGO_PURPLE_TOP:44,LEGO_PURPLE_SIDE:45,BEDROCK:46,FLOWER_GRASS_TOP:47,PEARL_MARBLE:48,CASTLE_PINK_BRICK:49,ROSE_QUARTZ:50,LAVENDER_BLOCK:51,MAGENTA_SPIRE:52,ROYAL_CARPET:53,ROSIE_CROWN:54,PINK_GLASS:55,SNOW_GRASS_SIDE:56,PURE_SNOW:57,PACKED_ICE:58,FROZEN_CRYSTAL_ICE:59,AURORA_GLOW:60,FROST_BRICK:61,SNOWMAN_FACE:62,BIRCH_SIDE:63,BIRCH_TOP:64,CHERRY_BLOSSOM:65,CLOUD_BOUNCE:66,RAINBOW_PRISM:67,BRICK_PINK_TOP:68,BRICK_PINK_SIDE:69,BRICK_SKY_TOP:70,BRICK_SKY_SIDE:71,BRICK_MINT_TOP:72,BRICK_MINT_SIDE:73,PORTAL_ROSIE:74,PORTAL_HARVEY:75,DEEPSLATE:76,OBSIDIAN:77,COAL_ORE:78,DEEP_GOLD_ORE:79,EMERALD_ORE:80,DEEP_DIAMOND_ORE:81,DINO_FOSSIL:82,IRON_ORE:83,CANDY_CANE:84,PINE_NEEDLES:85,XMAS_PRESENT:86,PORTAL_XMAS:87,FIRE:88},ct={0:{id:0,name:"Air",category:"nature",sound:"grass",solid:!1,opaque:!1,breakable:!1,inInventory:!1,tiles:[0,0,0]},1:{id:1,name:"Grass Block",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.GRASS_TOP,y.GRASS_SIDE,y.DIRT]},2:{id:2,name:"Dirt",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.DIRT,y.DIRT,y.DIRT]},3:{id:3,name:"Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.STONE,y.STONE,y.STONE]},4:{id:4,name:"Cobblestone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.COBBLESTONE,y.COBBLESTONE,y.COBBLESTONE]},5:{id:5,name:"Castle Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.STONE_BRICK,y.STONE_BRICK,y.STONE_BRICK]},6:{id:6,name:"Oak Wood",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.OAK_LOG_TOP,y.OAK_LOG_SIDE,y.OAK_LOG_TOP]},7:{id:7,name:"Wood Planks",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.OAK_PLANKS,y.OAK_PLANKS,y.OAK_PLANKS]},8:{id:8,name:"Tree Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LEAVES,y.LEAVES,y.LEAVES]},9:{id:9,name:"Sand",category:"nature",sound:"sand",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.SAND,y.SAND,y.SAND]},10:{id:10,name:"Water",category:"nature",sound:"slime",solid:!1,opaque:!1,translucent:!0,breakable:!0,inInventory:!0,tiles:[y.WATER,y.WATER,y.WATER]},11:{id:11,name:"Glass Window",category:"nature",sound:"glass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[y.GLASS,y.GLASS,y.GLASS]},12:{id:12,name:"Red Brick",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.BRICK,y.BRICK,y.BRICK]},13:{id:13,name:"Gold Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.GOLD,y.GOLD,y.GOLD]},14:{id:14,name:"Diamond Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.DIAMOND,y.DIAMOND,y.DIAMOND]},15:{id:15,name:"Safe Pad",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.EMERALD_SAFE,y.EMERALD_SAFE,y.EMERALD_SAFE]},16:{id:16,name:"Flowing Lava",category:"action",sound:"slime",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.LAVA,y.LAVA,y.LAVA]},17:{id:17,name:"Super Bounce Slime",category:"action",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[y.SLIME,y.SLIME,y.SLIME]},18:{id:18,name:"Floodlight Glow",category:"action",sound:"glass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.GLOWSTONE,y.GLOWSTONE,y.GLOWSTONE]},19:{id:19,name:"Bookshelf",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.OAK_PLANKS,y.BOOKSHELF,y.OAK_PLANKS]},20:{id:20,name:"Firework Popper TNT",category:"action",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.TNT_TOP,y.TNT_SIDE,y.TNT_TOP]},21:{id:21,name:"Elland Road Turf",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PITCH_LIGHT,y.GRASS_SIDE,y.DIRT]},22:{id:22,name:"Dark Pitch Stripe",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PITCH_DARK,y.GRASS_SIDE,y.DIRT]},23:{id:23,name:"Pitch White Line",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PITCH_LINE,y.GRASS_SIDE,y.DIRT]},24:{id:24,name:"Goal Net",category:"football",sound:"grass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[y.GOAL_NET,y.GOAL_NET,y.GOAL_NET]},25:{id:25,name:"Leeds White",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LEEDS_WHITE,y.LEEDS_WHITE,y.LEEDS_WHITE]},26:{id:26,name:"Leeds Royal Blue",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LEEDS_BLUE,y.LEEDS_BLUE,y.LEEDS_BLUE]},27:{id:27,name:"Leeds Gold Yellow",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LEEDS_YELLOW,y.LEEDS_YELLOW,y.LEEDS_YELLOW]},28:{id:28,name:"Leeds Crest Block",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LEEDS_YELLOW,y.LEEDS_CREST,y.LEEDS_BLUE]},29:{id:29,name:"Harvey #9 Block",category:"football",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.GOLD,y.HARVEY_9,y.GOLD]},30:{id:30,name:"Red LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:14886425,breakable:!0,inInventory:!0,tiles:[y.LEGO_RED_TOP,y.LEGO_RED_SIDE,y.LEGO_RED_SIDE]},31:{id:31,name:"Blue LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:22440,breakable:!0,inInventory:!0,tiles:[y.LEGO_BLUE_TOP,y.LEGO_BLUE_SIDE,y.LEGO_BLUE_SIDE]},32:{id:32,name:"Yellow LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16240919,breakable:!0,inInventory:!0,tiles:[y.LEGO_YELLOW_TOP,y.LEGO_YELLOW_SIDE,y.LEGO_YELLOW_SIDE]},33:{id:33,name:"Green LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:2664261,breakable:!0,inInventory:!0,tiles:[y.LEGO_GREEN_TOP,y.LEGO_GREEN_SIDE,y.LEGO_GREEN_SIDE]},34:{id:34,name:"Orange LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16743168,breakable:!0,inInventory:!0,tiles:[y.LEGO_ORANGE_TOP,y.LEGO_ORANGE_SIDE,y.LEGO_ORANGE_SIDE]},35:{id:35,name:"White LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16054009,breakable:!0,inInventory:!0,tiles:[y.LEGO_WHITE_TOP,y.LEGO_WHITE_SIDE,y.LEGO_WHITE_SIDE]},36:{id:36,name:"Purple LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:9125375,breakable:!0,inInventory:!0,tiles:[y.LEGO_PURPLE_TOP,y.LEGO_PURPLE_SIDE,y.LEGO_PURPLE_SIDE]},37:{id:37,name:"Bedrock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!1,inInventory:!1,tiles:[y.BEDROCK,y.BEDROCK,y.BEDROCK]},38:{id:38,name:"Flower Meadow",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.FLOWER_GRASS_TOP,y.GRASS_SIDE,y.DIRT]},39:{id:39,name:"Palace White Pearl",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PEARL_MARBLE,y.PEARL_MARBLE,y.PEARL_MARBLE]},40:{id:40,name:"Pink Castle Bricks",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.CASTLE_PINK_BRICK,y.CASTLE_PINK_BRICK,y.CASTLE_PINK_BRICK]},41:{id:41,name:"Rose Pink Crystal",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.ROSE_QUARTZ,y.ROSE_QUARTZ,y.ROSE_QUARTZ]},42:{id:42,name:"Royal Lavender",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LAVENDER_BLOCK,y.LAVENDER_BLOCK,y.LAVENDER_BLOCK]},43:{id:43,name:"Princess Roof Tile",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.MAGENTA_SPIRE,y.MAGENTA_SPIRE,y.MAGENTA_SPIRE]},44:{id:44,name:"Royal Velvet Carpet",category:"castle",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.ROYAL_CARPET,y.ROYAL_CARPET,y.ROYAL_CARPET]},45:{id:45,name:"Princess Rosie Block",category:"castle",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.GOLD,y.ROSIE_CROWN,y.GOLD]},46:{id:46,name:"Crystal Pink Window",category:"castle",sound:"crystal",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[y.PINK_GLASS,y.PINK_GLASS,y.PINK_GLASS]},47:{id:47,name:"Snowy Meadow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PURE_SNOW,y.SNOW_GRASS_SIDE,y.DIRT]},48:{id:48,name:"Sparkling Snow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PURE_SNOW,y.PURE_SNOW,y.PURE_SNOW]},49:{id:49,name:"Glacier Blue Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PACKED_ICE,y.PACKED_ICE,y.PACKED_ICE]},50:{id:50,name:"Frozen Palace Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.FROZEN_CRYSTAL_ICE,y.FROZEN_CRYSTAL_ICE,y.FROZEN_CRYSTAL_ICE]},51:{id:51,name:"Aurora Starlight",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.AURORA_GLOW,y.AURORA_GLOW,y.AURORA_GLOW]},52:{id:52,name:"Ice Castle Bricks",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.FROST_BRICK,y.FROST_BRICK,y.FROST_BRICK]},53:{id:53,name:"Snowman Buddy Head",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PURE_SNOW,y.SNOWMAN_FACE,y.PURE_SNOW]},54:{id:54,name:"White Fairy Tree",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.BIRCH_TOP,y.BIRCH_SIDE,y.BIRCH_TOP]},55:{id:55,name:"Pink Blossom Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.CHERRY_BLOSSOM,y.CHERRY_BLOSSOM,y.CHERRY_BLOSSOM]},56:{id:56,name:"Pink Bounce Cloud!",category:"rainbow",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[y.CLOUD_BOUNCE,y.CLOUD_BOUNCE,y.CLOUD_BOUNCE]},57:{id:57,name:"Magic Rainbow Block",category:"rainbow",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.RAINBOW_PRISM,y.RAINBOW_PRISM,y.RAINBOW_PRISM]},58:{id:58,name:"Pink Princess Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16737971,breakable:!0,inInventory:!0,tiles:[y.BRICK_PINK_TOP,y.BRICK_PINK_SIDE,y.BRICK_PINK_SIDE]},59:{id:59,name:"Sky Unicorn Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:6080767,breakable:!0,inInventory:!0,tiles:[y.BRICK_SKY_TOP,y.BRICK_SKY_SIDE,y.BRICK_SKY_SIDE]},60:{id:60,name:"Mint Fairy Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:5170845,breakable:!0,inInventory:!0,tiles:[y.BRICK_MINT_TOP,y.BRICK_MINT_SIDE,y.BRICK_MINT_SIDE]},61:{id:61,name:"Rosie's Kingdom Portal",category:"castle",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[y.PORTAL_ROSIE,y.PORTAL_ROSIE,y.PORTAL_ROSIE]},62:{id:62,name:"Harvey's World Portal",category:"football",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[y.PORTAL_HARVEY,y.PORTAL_HARVEY,y.PORTAL_HARVEY]},63:{id:63,name:"Deep Slate Rock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[y.DEEPSLATE,y.DEEPSLATE,y.DEEPSLATE]},64:{id:64,name:"Volcanic Obsidian",category:"action",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[y.OBSIDIAN,y.OBSIDIAN,y.OBSIDIAN]},65:{id:65,name:"Coal Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"coal",inInventory:!0,tiles:[y.COAL_ORE,y.COAL_ORE,y.COAL_ORE]},66:{id:66,name:"Raw Gold Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"goldOre",inInventory:!0,tiles:[y.DEEP_GOLD_ORE,y.DEEP_GOLD_ORE,y.DEEP_GOLD_ORE]},67:{id:67,name:"Emerald Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"emeraldGem",inInventory:!0,tiles:[y.EMERALD_ORE,y.EMERALD_ORE,y.EMERALD_ORE]},68:{id:68,name:"Diamond Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:3,oreDrop:"diamondGem",inInventory:!0,tiles:[y.DEEP_DIAMOND_ORE,y.DEEP_DIAMOND_ORE,y.DEEP_DIAMOND_ORE]},69:{id:69,name:"Ancient Dino Fossil",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:4,oreDrop:"dinoFossil",inInventory:!0,tiles:[y.DINO_FOSSIL,y.DINO_FOSSIL,y.DINO_FOSSIL]},70:{id:70,name:"Raw Iron Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"ironOre",inInventory:!0,tiles:[y.IRON_ORE,y.IRON_ORE,y.IRON_ORE]},71:{id:71,name:"Candy Cane Stripe",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.CANDY_CANE,y.CANDY_CANE,y.CANDY_CANE]},72:{id:72,name:"Christmas Tree Lights",category:"frozen",sound:"grass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.PINE_NEEDLES,y.PINE_NEEDLES,y.PINE_NEEDLES]},73:{id:73,name:"Christmas Present!",category:"action",sound:"wood",solid:!0,opaque:!0,emissive:!0,breakable:!0,oreStars:3,oreDrop:"xmasPresent",inInventory:!0,tiles:[y.XMAS_PRESENT,y.XMAS_PRESENT,y.XMAS_PRESENT]},75:{id:75,name:"Tree Flame",category:"nature",sound:"grass",solid:!1,opaque:!1,cutout:!0,emissive:!0,breakable:!0,inInventory:!1,tiles:[y.FIRE,y.FIRE,y.FIRE]},74:{id:74,name:"Secret Christmas Portal",category:"frozen",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[y.PORTAL_XMAS,y.PORTAL_XMAS,y.PORTAL_XMAS]}},Kh=[20,10,16,71,73,26,14,17,7];function Zr(i){return Object.values(ct).filter(e=>e.inInventory&&e.category===i)}var Ht=8,Is=12,$n=16;function Cg(i){return function(){let e=i+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $r(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,Math.round((t>>16&255)*e))),s=Math.min(255,Math.max(0,Math.round((t>>8&255)*e))),r=Math.min(255,Math.max(0,Math.round((t&255)*e)));return`rgb(${n},${s},${r})`}function Yh(){let i=document.createElement("canvas");i.width=Ht*$n,i.height=Is*$n;let e=i.getContext("2d");e.imageSmoothingEnabled=!1;let t=Cg(20261225),n=u=>{let x=u%Ht,_=Math.floor(u/Ht);return[x*$n,_*$n]},s=(u,x)=>{let[_,b]=n(u);for(let C=0;C<$n;C++)for(let R=0;R<$n;R++)e.fillStyle=x[Math.floor(t()*x.length)],e.fillRect(_+R,b+C,1,1)},r=(u,x,_,b,C=1,R=1)=>{let[A,L]=n(u);e.fillStyle=b,e.fillRect(A+x,L+_,C,R)},o=(u,x,_,b)=>{s(u,[x,$r(x,1.06),$r(x,.94)]),r(u,0,0,_,16,1),r(u,0,0,_,1,16),r(u,0,15,b,16,1),r(u,15,0,b,1,16),r(u,2,2,_,4,2),r(u,2,4,_,2,2)};s(y.GRASS_TOP,["#59a83c","#63b543","#4f9934","#6ec24c","#55a138"]),s(y.DIRT,["#866043","#79553a","#946b4b","#6d4c33","#8c6547"]),s(y.GRASS_SIDE,["#866043","#79553a","#946b4b","#6d4c33"]);let a=[3,4,3,5,4,2,3,4,5,3,2,4,3,5,3,3];for(let u=0;u<16;u++){let x=a[u];for(let _=0;_<x;_++)r(y.GRASS_SIDE,u,_,_===x-1?"#45872d":"#63b844")}s(y.STONE,["#7d7d7d","#868686","#737373","#8f8f8f","#6d6d6d"]),s(y.COBBLESTONE,["#6a6a6a","#7c7c7c","#585858","#8a8a8a"]);for(let[u,x,_,b]of[[1,1,5,4],[7,1,4,3],[12,1,3,5],[1,6,4,4],[6,5,5,5],[12,7,3,4],[1,11,6,4],[8,11,7,4]])r(y.COBBLESTONE,u,x,"#929292",_,1),r(y.COBBLESTONE,u,x+b-1,"#4b4b4b",_,1),r(y.COBBLESTONE,u-1,x,"#454545",1,b);s(y.STONE_BRICK,["#7b7b7b","#848484","#757575"]),r(y.STONE_BRICK,0,0,"#969696",16,1),r(y.STONE_BRICK,0,7,"#525252",16,1),r(y.STONE_BRICK,0,8,"#969696",16,1),r(y.STONE_BRICK,0,15,"#525252",16,1),r(y.STONE_BRICK,7,0,"#525252",1,8),r(y.STONE_BRICK,15,8,"#525252",1,8),s(y.OAK_LOG_SIDE,["#665033","#57432a","#735b3b","#4d3b24"]);for(let u=1;u<16;u+=3)r(y.OAK_LOG_SIDE,u,0,"#473620",1,16);s(y.OAK_LOG_TOP,["#b5945f","#a68653","#c2a069"]),r(y.OAK_LOG_TOP,0,0,"#614c30",16,2),r(y.OAK_LOG_TOP,0,14,"#614c30",16,2),r(y.OAK_LOG_TOP,0,0,"#614c30",2,16),r(y.OAK_LOG_TOP,14,0,"#614c30",2,16),s(y.OAK_PLANKS,["#b8945f","#ad8a55","#c49f68","#a3814e"]);for(let u of[3,7,11,15])r(y.OAK_PLANKS,0,u,"#7d623b",16,1);s(y.LEAVES,["#3c8527","#499c30","#2f6e1d","#54ad39","#347821"]),s(y.SAND,["#dfd39c","#e8dca6","#d4c78e","#eee3b0"]),s(y.WATER,["#2f89e8","#3e9bfa","#2678d4","#56adff"]);for(let u=2;u<16;u+=4)r(y.WATER,u*3%10,u,"#99ceff",5,1);{let[u,x]=n(y.GLASS);e.clearRect(u,x,16,16),r(y.GLASS,0,0,"#d8f3ff",16,1),r(y.GLASS,0,15,"#9ad1ea",16,1),r(y.GLASS,0,0,"#d8f3ff",1,16),r(y.GLASS,15,0,"#9ad1ea",1,16),r(y.GLASS,3,3,"#ffffff",2,1)}s(y.BRICK,["#9e493b","#ad5344","#8f4033"]);for(let u of[3,7,11,15])r(y.BRICK,0,u,"#cbbfb3",16,1);o(y.GOLD,"#f7c622","#fff08a","#c28f08"),o(y.DIAMOND,"#4eedd9","#b8fff6","#22a898"),o(y.EMERALD_SAFE,"#23d160","#9effbe","#128a3c"),r(y.EMERALD_SAFE,6,4,"#ffffff",4,8),r(y.EMERALD_SAFE,4,6,"#ffffff",8,4),s(y.LAVA,["#ff5500","#ff7700","#e63900","#ffaa00","#ffcc22"]),r(y.LAVA,2,3,"#ffee55",5,2),r(y.LAVA,9,10,"#ffee55",4,3),s(y.SLIME,["#68d84b","#77e858","#5cc740"]),r(y.SLIME,0,0,"#9dff85",16,2),r(y.SLIME,3,3,"#48b02e",10,10),r(y.SLIME,5,5,"#8eff73",6,6),s(y.GLOWSTONE,["#ffe57f","#ffd54f","#fff8c9","#f0ad28"]),r(y.GLOWSTONE,4,4,"#ffffff",8,8),s(y.BOOKSHELF,["#b8945f","#ad8a55"]),r(y.BOOKSHELF,1,2,"#3d2c19",14,5),r(y.BOOKSHELF,1,9,"#3d2c19",14,5);let l=["#d93829","#266dd3","#f2c12e","#2ea84e","#9b4dca","#e87a24"];for(let u=2;u<14;u+=2)r(y.BOOKSHELF,u,3,l[u*3%l.length],2,4),r(y.BOOKSHELF,u,10,l[(u*5+1)%l.length],2,4);s(y.TNT_SIDE,["#d93426","#c72a1c"]),r(y.TNT_SIDE,0,5,"#f2f2f2",16,6),r(y.TNT_SIDE,3,6,"#111111",10,4),s(y.TNT_TOP,["#a8281d","#8c2017","#c73224"]),r(y.TNT_TOP,6,6,"#f0f0f0",4,4),s(y.PITCH_LIGHT,["#47b839","#50c441","#42ad34"]),s(y.PITCH_DARK,["#37992b","#3ea632","#318c26"]),s(y.PITCH_LINE,["#f4f7f5","#ffffff","#e8ede9"]);{let[u,x]=n(y.GOAL_NET);e.clearRect(u,x,16,16);for(let _=0;_<16;_+=4)r(y.GOAL_NET,_,0,"#f4f6f9",1,16),r(y.GOAL_NET,0,_,"#f4f6f9",16,1)}o(y.LEEDS_WHITE,"#f5f7fa","#ffffff","#cfd8e3"),o(y.LEEDS_BLUE,"#1D428A","#3965bd","#112959"),o(y.LEEDS_YELLOW,"#FFCD00","#ffe566","#cc9f00"),s(y.LEEDS_CREST,["#1D428A","#183978"]),r(y.LEEDS_CREST,0,0,"#FFCD00",16,2),r(y.LEEDS_CREST,0,14,"#FFCD00",16,2),r(y.LEEDS_CREST,0,0,"#FFCD00",2,16),r(y.LEEDS_CREST,14,0,"#FFCD00",2,16),r(y.LEEDS_CREST,5,4,"#ffffff",6,8),r(y.LEEDS_CREST,6,6,"#FFCD00",4,4),s(y.HARVEY_9,["#ffffff","#f3f6fb"]),r(y.HARVEY_9,0,0,"#1D428A",16,2),r(y.HARVEY_9,0,2,"#FFCD00",16,1),r(y.HARVEY_9,0,14,"#1D428A",16,2),r(y.HARVEY_9,5,4,"#1D428A",6,2),r(y.HARVEY_9,5,4,"#1D428A",2,5),r(y.HARVEY_9,9,4,"#1D428A",2,9),r(y.HARVEY_9,5,8,"#1D428A",6,2),r(y.HARVEY_9,5,11,"#1D428A",6,2),s(y.BEDROCK,["#333333","#4a4a4a","#222222","#5c5c5c"]),s(y.FLOWER_GRASS_TOP,["#5ec449","#67cf51","#54b840","#73db5c"]),r(y.FLOWER_GRASS_TOP,3,4,"#ff7eb9",2,2),r(y.FLOWER_GRASS_TOP,11,10,"#fff066",2,2),r(y.FLOWER_GRASS_TOP,9,3,"#ffffff",1,1),o(y.PEARL_MARBLE,"#f7f4fa","#ffffff","#dcd3e6"),s(y.CASTLE_PINK_BRICK,["#f788be","#ff99ca","#eb78b0"]);for(let u of[3,7,11,15])r(y.CASTLE_PINK_BRICK,0,u,"#ffe6f2",16,1);r(y.CASTLE_PINK_BRICK,7,0,"#ffe6f2",1,4),r(y.CASTLE_PINK_BRICK,3,4,"#ffe6f2",1,4),r(y.CASTLE_PINK_BRICK,11,4,"#ffe6f2",1,4),r(y.CASTLE_PINK_BRICK,7,8,"#ffe6f2",1,4),o(y.ROSE_QUARTZ,"#ffb3d9","#ffe6f3","#d97aa8"),o(y.LAVENDER_BLOCK,"#c490ff","#e5ccff","#8f59cc"),s(y.MAGENTA_SPIRE,["#d63384","#e34493","#c22574"]);for(let u=3;u<16;u+=4)r(y.MAGENTA_SPIRE,0,u,"#ff85c0",16,1);s(y.ROYAL_CARPET,["#d62865","#e0316e","#c4215a"]),r(y.ROYAL_CARPET,0,0,"#ffd43b",16,2),r(y.ROYAL_CARPET,0,14,"#ffd43b",16,2),s(y.ROSIE_CROWN,["#fff0f7","#ffe3f1"]),r(y.ROSIE_CROWN,0,0,"#ffd43b",16,2),r(y.ROSIE_CROWN,0,14,"#ffd43b",16,2),r(y.ROSIE_CROWN,0,0,"#ffd43b",2,16),r(y.ROSIE_CROWN,14,0,"#ffd43b",2,16),r(y.ROSIE_CROWN,4,4,"#ffb700",8,2),r(y.ROSIE_CROWN,7,2,"#ffb700",2,2),r(y.ROSIE_CROWN,5,7,"#d62872",2,6),r(y.ROSIE_CROWN,7,7,"#d62872",3,1),r(y.ROSIE_CROWN,10,8,"#d62872",1,2),r(y.ROSIE_CROWN,7,10,"#d62872",3,1),r(y.ROSIE_CROWN,9,11,"#d62872",2,2);{let[u,x]=n(y.PINK_GLASS);e.clearRect(u,x,16,16),r(y.PINK_GLASS,0,0,"#ffc2e2",16,2),r(y.PINK_GLASS,0,14,"#e68ab8",16,2),r(y.PINK_GLASS,0,0,"#ffc2e2",2,16),r(y.PINK_GLASS,14,0,"#e68ab8",2,16)}s(y.PURE_SNOW,["#f7fbff","#ffffff","#eaf4fc"]),s(y.SNOW_GRASS_SIDE,["#8c6547","#7d593e"]);for(let u=0;u<16;u++)for(let x=0;x<a[u];x++)r(y.SNOW_GRASS_SIDE,u,x,"#ffffff");o(y.PACKED_ICE,"#7cc6fe","#c9e9ff","#4da3e8"),o(y.FROZEN_CRYSTAL_ICE,"#9be8ff","#ffffff","#4cc3f7"),r(y.FROZEN_CRYSTAL_ICE,7,3,"#ffffff",2,10),r(y.FROZEN_CRYSTAL_ICE,3,7,"#ffffff",10,2);for(let u=0;u<16;u++){let x=u<4?"#69f0ae":u<8?"#40c4ff":u<12?"#b388ff":"#ff80ab";r(y.AURORA_GLOW,0,u,x,16,1)}s(y.FROST_BRICK,["#8bd3f7","#9ddcf9","#77c2eb"]);for(let u of[3,7,11,15])r(y.FROST_BRICK,0,u,"#e1f6ff",16,1);s(y.SNOWMAN_FACE,["#ffffff","#f2f9ff"]),r(y.SNOWMAN_FACE,4,4,"#222831",2,2),r(y.SNOWMAN_FACE,10,4,"#222831",2,2),r(y.SNOWMAN_FACE,7,7,"#ff7b00",4,2),r(y.SNOWMAN_FACE,4,11,"#222831",8,1),s(y.BIRCH_SIDE,["#f4f4f0","#eaeae4","#ffffff"]),r(y.BIRCH_SIDE,2,3,"#4a4a48",3,1),r(y.BIRCH_SIDE,10,8,"#4a4a48",4,1),s(y.BIRCH_TOP,["#d9c69e","#cfb98e"]),s(y.CHERRY_BLOSSOM,["#ff85c1","#ff9ece","#f26ca7","#ffb8dc"]),s(y.CLOUD_BOUNCE,["#ffbde6","#ffc9ec","#ffaadf"]),r(y.CLOUD_BOUNCE,4,5,"#ffffff",8,6);let c=["#ff4f79","#ff4f79","#ff9233","#ff9233","#ffe047","#ffe047","#4ee69d","#4ee69d","#4dc4ff","#4dc4ff","#8c66ff","#8c66ff","#e066ff","#e066ff","#ff85c1","#ff85c1"];for(let u=0;u<16;u++)r(y.RAINBOW_PRISM,0,u,c[u],16,1);s(y.PORTAL_ROSIE,["#d633ff","#ff66cc","#9933ff","#ffb3ff"]),r(y.PORTAL_ROSIE,4,4,"#ffffff",8,2),r(y.PORTAL_ROSIE,5,10,"#ffe066",6,2),s(y.PORTAL_HARVEY,["#1d62d9","#38b6ff","#ffcd00","#70d6ff"]),r(y.PORTAL_HARVEY,4,4,"#ffffff",8,2),r(y.PORTAL_HARVEY,5,10,"#ffcd00",6,2);let h=[[y.LEGO_RED_TOP,y.LEGO_RED_SIDE,"#e32619"],[y.LEGO_BLUE_TOP,y.LEGO_BLUE_SIDE,"#0057a8"],[y.LEGO_YELLOW_TOP,y.LEGO_YELLOW_SIDE,"#f7d117"],[y.LEGO_GREEN_TOP,y.LEGO_GREEN_SIDE,"#28a745"],[y.LEGO_ORANGE_TOP,y.LEGO_ORANGE_SIDE,"#ff7b00"],[y.LEGO_WHITE_TOP,y.LEGO_WHITE_SIDE,"#f0f3f7"],[y.LEGO_PURPLE_TOP,y.LEGO_PURPLE_SIDE,"#8b3dff"],[y.BRICK_PINK_TOP,y.BRICK_PINK_SIDE,"#ff66b3"],[y.BRICK_SKY_TOP,y.BRICK_SKY_SIDE,"#5cc8ff"],[y.BRICK_MINT_TOP,y.BRICK_MINT_SIDE,"#4ee69d"]];for(let[u,x,_]of h){let b=$r(_,1.22),C=$r(_,.76);r(x,0,0,_,16,16),r(x,0,0,b,16,1),r(x,0,0,b,1,16),r(x,0,15,C,16,1),r(x,15,0,C,1,16),r(x,2,2,b,1,11),r(u,0,0,_,16,16),r(u,0,0,b,16,1),r(u,0,15,C,16,1);for(let R of[2,10])for(let A of[2,10])r(u,R,A,b,4,1),r(u,R,A+1,_,4,2),r(u,R,A+3,C,4,1)}let d=u=>{s(u,["#323741","#292d36","#3c424f","#23262e"]);for(let x of[3,7,11,15])r(u,0,x,"#1d2027",16,1),r(u,x*3%11,x-1,"#484f5e",5,1)};d(y.DEEPSLATE),s(y.OBSIDIAN,["#161024","#211636","#100b1c","#2c1d47"]);for(let[u,x]of[[2,3],[9,2],[5,8],[12,10],[3,13],[10,14]])r(y.OBSIDIAN,u,x,"#4e3180",3,1),r(y.OBSIDIAN,u+1,x+1,"#6c46ab",1,1);let f=(u,x,_,b)=>{d(u);for(let[C,R]of[[2,2],[10,3],[6,7],[2,11],[10,11]])r(u,C,R,x,3,3),r(u,C,R,_,2,1),r(u,C+2,R+2,b,1,1)};f(y.COAL_ORE,"#15171c","#2c3038","#090a0c"),f(y.DEEP_GOLD_ORE,"#f5b800","#fff28c","#b57b00"),f(y.EMERALD_ORE,"#17dd62","#82ffad","#0b8f3c"),f(y.DEEP_DIAMOND_ORE,"#4eedd9","#bdfff6","#199e8d"),d(y.DINO_FOSSIL),r(y.DINO_FOSSIL,7,1,"#f4eedc",2,14);for(let u of[3,7,11])r(y.DINO_FOSSIL,2,u,"#f4eedc",12,2),r(y.DINO_FOSSIL,3,u,"#ffffff",10,1),r(y.DINO_FOSSIL,2,u+2,"#cfc4a9",2,1),r(y.DINO_FOSSIL,12,u+2,"#cfc4a9",2,1);s(y.IRON_ORE,["#7d7d7d","#868686","#737373","#8f8f8f"]);for(let[u,x]of[[2,2],[10,3],[6,7],[2,11],[10,11]])r(y.IRON_ORE,u,x,"#d8af93",3,3),r(y.IRON_ORE,u,x,"#f7decb",2,1),r(y.IRON_ORE,u+2,x+2,"#996d51",1,1);for(let u=0;u<16;u++)for(let x=0;x<16;x++){let _=(x+u)%8,b=_<4?_===0?"#f0f5fa":"#ffffff":_===4?"#ff3b47":"#d91925";r(y.CANDY_CANE,x,u,b)}s(y.PINE_NEEDLES,["#144d29","#1c6336","#0f3b1f","#227540"]);for(let[u,x,_]of[[3,3,"#ff2a38"],[11,4,"#ffe600"],[7,8,"#4eedd9"],[3,12,"#ffe600"],[12,11,"#ff5cb8"]])r(y.PINE_NEEDLES,u,x,_,2,2),r(y.PINE_NEEDLES,u,x,"#ffffff",1,1);s(y.XMAS_PRESENT,["#d91e2a","#c41622","#e82c38"]),r(y.XMAS_PRESENT,6,0,"#ffd700",4,16),r(y.XMAS_PRESENT,0,6,"#ffd700",16,4),r(y.XMAS_PRESENT,7,0,"#fff49c",2,16),r(y.XMAS_PRESENT,0,7,"#fff49c",16,2),r(y.XMAS_PRESENT,5,5,"#ffae00",6,6),r(y.XMAS_PRESENT,6,6,"#fff8bf",4,4),s(y.PORTAL_XMAS,["#16823e","#d91e2a","#1fa650","#ff3b47","#ffd700"]);for(let[u,x]of[[3,3],[11,4],[7,8],[4,12],[11,12]])r(y.PORTAL_XMAS,u,x,"#fff8bf",2,2);let[m,g]=n(y.FIRE);e.clearRect(m,g,$n,$n);for(let u=1;u<15;u++){let x=5+u*7%10;for(let _=16-x;_<16;_++)r(y.FIRE,u,_,_>11?"#fff29c":_>7?"#ffc328":"#ff651f")}let E=new Tt(i);E.magFilter=mt,E.minFilter=mt,E.colorSpace=nt,E.generateMipmaps=!1,E.needsUpdate=!0;let p=new Map;for(let u of Object.values(ct))u.inInventory&&p.set(u.id,Og(i,u.tiles,!!u.isLego));return{atlasCanvas:i,texture:E,iconDataUrls:p}}function Og(i,e,t){let s=document.createElement("canvas");s.width=64,s.height=64;let r=s.getContext("2d");r.imageSmoothingEnabled=!1;let o=(h,d)=>{let f=document.createElement("canvas");f.width=16,f.height=16;let m=f.getContext("2d");m.imageSmoothingEnabled=!1;let g=h%Ht*16,E=Math.floor(h/Ht)*16;return m.drawImage(i,g,E,16,16,0,0,16,16),d<1&&(m.fillStyle=`rgba(0,0,0,${1-d})`,m.globalCompositeOperation="source-atop",m.fillRect(0,0,16,16)),f},a=o(e[0],1),l=o(e[1],.82),c=o(e[1],.65);if(r.save(),r.translate(32,10),r.transform(1.4,.7,-1.4,.7,0,0),r.drawImage(a,0,0),r.restore(),r.save(),r.translate(9.6,21.2),r.transform(1.4,.7,0,1.55,0,0),r.drawImage(l,0,0),r.restore(),r.save(),r.translate(32,32.4),r.transform(1.4,-.7,0,1.55,0,0),r.drawImage(c,0,0),r.restore(),t)for(let[h,d]of[[32,15],[22,20],[42,20],[32,25]])r.fillStyle="rgba(0,0,0,0.28)",r.fillRect(h-4,d-1,8,5),r.drawImage(a,1,1,4,4,h-4,d-4,8,5),r.fillStyle="rgba(255,255,255,0.35)",r.fillRect(h-3,d-4,6,2);return s.toDataURL()}var Jn=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],Jr=i=>i===6||i===8||i===54||i===55||i===72,Ls=i=>i===10||i===16,Cs=class{constructor(e,t,n,s){this.world=e;this.width=t;this.depth=n;this.minY=s;I(this,"active",new Set);I(this,"levels",new Map)}hasActive(){return this.active.size>0}snapshot(){return{active:[...this.active],levels:[...this.levels]}}restore(e){let t=n=>Number.isInteger(n)&&n>=0&&n<this.world.data.length;this.active=new Set(e.active.filter(t)),this.levels=new Map(e.levels.filter(n=>Array.isArray(n)&&t(n[0])&&Number.isInteger(n[1])&&n[1]>=1&&n[1]<=6))}clear(){this.active.clear(),this.levels.clear()}coords(e){let t=this.width*this.depth,n=Math.floor(e/t),s=Math.floor(e%t/this.width);return[e%this.width,n+this.minY,s]}wake(e,t,n){if(!this.world.inBounds(e,t,n))return;let s=this.world.getBlock(e,t,n);(Ls(s)||s===9||s===75||Jr(s))&&this.active.add(this.world.index(e,t,n))}changed(e,t,n,s){let r=this.world.index(e,t,n);Ls(s)?this.levels.has(r)||this.levels.set(r,s===10?6:4):this.levels.delete(r),this.active.delete(r),this.wake(e,t,n);for(let[o,a,l]of Jn)this.wake(e+o,t+a,n+l);for(let[o,a,l]of Jn){let c=e+o,h=t+a,d=n+l;if(Jr(this.world.getBlock(c,h,d)))for(let[f,m,g]of Jn)this.wake(c+f,h+m,d+g)}}step(e){let t=this.world,n=0,s=(l,c,h,d)=>{t.setBlock(l,c,h,d,!0)&&(n++,e?.(l,c,h,d))},r=(l,c,h,d)=>Jn.some(([f,m,g])=>d(t.getBlock(l+f,c+m,h+g))),o=(l,c,h)=>Jr(t.getBlock(l,c,h))&&r(l,c,h,d=>d===16),a=[];for(let l of this.active)if(a.push(l),a.length===96)break;for(let l of a)this.active.delete(l);for(let l of a){let[c,h,d]=this.coords(l),f=t.getBlock(c,h,d);if(f===9){if(h<=this.minY)continue;let u=t.getBlock(c,h-1,d);(u===0||u===10||u===75)&&(s(c,h,d,u===10?10:0),s(c,h-1,d,9));continue}if(f===75){(!Jn.some(([x,_,b])=>o(c+x,h+_,d+b))||r(c,h,d,x=>x===10))&&s(c,h,d,0);continue}if(Jr(f)){if(o(c,h,d))for(let[u,x,_]of Jn){let b=c+u,C=h+x,R=d+_;t.getBlock(b,C,R)===0&&t.inBounds(b,C,R)&&!r(b,C,R,A=>A===10)&&s(b,C,R,75)}continue}if(!Ls(f))continue;let m=!1;for(let[u,x,_]of Jn){let b=c+u,C=h+x,R=d+_,A=t.getBlock(b,C,R);if(!(!Ls(A)||A===f))if(f===16)if(x===-1)s(b,C,R,3);else{s(c,h,d,x===1?64:4),m=!0;break}else if(x===1){s(c,h,d,3),m=!0;break}else s(b,C,R,x===-1?64:4)}if(m)continue;let g=f===10?6:4,E=this.levels.get(l)??g,p=t.getBlock(c,h-1,d);if(h>this.minY&&(p===0||p===75)){this.levels.set(t.index(c,h-1,d),g-1),s(c,h-1,d,f),this.active.add(l);continue}if(!(E<=1||!(t.isSolid(c,h-1,d)||Ls(p)&&t.isSolid(c,h-2,d))))for(let[u,x,_]of Jn){if(x!==0)continue;let b=c+u,C=d+_;if(!t.inBounds(b,h,C))continue;let R=t.getBlock(b,h,C);if(R!==0&&R!==75)continue;let A=h>this.minY&&t.getBlock(b,h-1,C)===0;this.levels.set(t.index(b,h,C),A?Math.max(E-1,3):E-1),s(b,h,C,f)}}return n}};var $t=16,Ft=-20,jr=48,Pg=jr-Ft,Qr=8,eo=8,Rt=Qr*$t,wt=eo*$t,Dg=[{dir:[0,1,0],shade:1,tileSlot:0,corners:[{pos:[0,1,1],uv:[0,1],aoOffsets:[[-1,1,0],[0,1,1],[-1,1,1]]},{pos:[1,1,1],uv:[1,1],aoOffsets:[[1,1,0],[0,1,1],[1,1,1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,1,0],[0,1,-1],[1,1,-1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,1,0],[0,1,-1],[-1,1,-1]]}]},{dir:[0,-1,0],shade:.52,tileSlot:2,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,-1,0],[0,-1,-1],[-1,-1,-1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,-1,0],[0,-1,-1],[1,-1,-1]]},{pos:[1,0,1],uv:[1,0],aoOffsets:[[1,-1,0],[0,-1,1],[1,-1,1]]},{pos:[0,0,1],uv:[0,0],aoOffsets:[[-1,-1,0],[0,-1,1],[-1,-1,1]]}]},{dir:[0,0,1],shade:.84,tileSlot:1,corners:[{pos:[0,0,1],uv:[0,1],aoOffsets:[[-1,0,1],[0,-1,1],[-1,-1,1]]},{pos:[1,0,1],uv:[1,1],aoOffsets:[[1,0,1],[0,-1,1],[1,-1,1]]},{pos:[1,1,1],uv:[1,0],aoOffsets:[[1,0,1],[0,1,1],[1,1,1]]},{pos:[0,1,1],uv:[0,0],aoOffsets:[[-1,0,1],[0,1,1],[-1,1,1]]}]},{dir:[0,0,-1],shade:.8,tileSlot:1,corners:[{pos:[1,0,0],uv:[0,1],aoOffsets:[[1,0,-1],[0,-1,-1],[1,-1,-1]]},{pos:[0,0,0],uv:[1,1],aoOffsets:[[-1,0,-1],[0,-1,-1],[-1,-1,-1]]},{pos:[0,1,0],uv:[1,0],aoOffsets:[[-1,0,-1],[0,1,-1],[-1,1,-1]]},{pos:[1,1,0],uv:[0,0],aoOffsets:[[1,0,-1],[0,1,-1],[1,1,-1]]}]},{dir:[1,0,0],shade:.7,tileSlot:1,corners:[{pos:[1,0,1],uv:[0,1],aoOffsets:[[1,0,1],[1,-1,0],[1,-1,1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,0,-1],[1,-1,0],[1,-1,-1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,0,-1],[1,1,0],[1,1,-1]]},{pos:[1,1,1],uv:[0,0],aoOffsets:[[1,0,1],[1,1,0],[1,1,1]]}]},{dir:[-1,0,0],shade:.68,tileSlot:1,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,0,-1],[-1,-1,0],[-1,-1,-1]]},{pos:[0,0,1],uv:[1,1],aoOffsets:[[-1,0,1],[-1,-1,0],[-1,-1,1]]},{pos:[0,1,1],uv:[1,0],aoOffsets:[[-1,0,1],[-1,1,0],[-1,1,1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,0,-1],[-1,1,0],[-1,1,-1]]}]}],Bg=[.46,.66,.83,1],to=class{constructor(e){I(this,"data",new Uint8Array(Rt*Pg*wt));I(this,"userDeltas",new Map);I(this,"group",new fe);I(this,"opaqueMat");I(this,"waterMat");I(this,"chunkMeshes",new Map);I(this,"dirtyChunks",new Set);I(this,"physics",new Cs(this,Rt,wt,Ft));I(this,"onRecordedCell");I(this,"simulateFluids",!0);this.opaqueMat=new He({map:e,vertexColors:!0,alphaTest:.4}),this.waterMat=new He({map:e,vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1})}hasActiveFluids(){return this.physics.hasActive()}snapshotFluidState(){return this.physics.snapshot()}restoreFluidState(e){this.physics.restore(e)}clearFluidState(){this.physics.clear()}index(e,t,n){return(t-Ft)*(Rt*wt)+n*Rt+e}inBounds(e,t,n){return e>=0&&e<Rt&&t>=Ft&&t<jr&&n>=0&&n<wt}getBlock(e,t,n){return this.inBounds(e,t,n)?this.data[this.index(e,t,n)]:0}setBlock(e,t,n,s,r=!1){if(!this.inBounds(e,t,n))return!1;let o=this.index(e,t,n);if(this.data[o]===s)return!1;this.data[o]=s,r&&(this.userDeltas.set(o,s),this.onRecordedCell?.(o,s)),this.simulateFluids&&this.physics.changed(e,t,n,s);let l=Math.floor(e/$t),c=Math.floor(n/$t);this.markChunkDirty(l,c);let h=e%$t,d=n%$t;return h===0&&l>0&&this.markChunkDirty(l-1,c),h===$t-1&&l<Qr-1&&this.markChunkDirty(l+1,c),d===0&&c>0&&this.markChunkDirty(l,c-1),d===$t-1&&c<eo-1&&this.markChunkDirty(l,c+1),!0}isSolid(e,t,n){if(t<Ft)return!0;if(!this.inBounds(e,t,n))return e<0||e>=Rt||n<0||n>=wt;let s=this.data[this.index(e,t,n)];return ct[s]?.solid??!1}isOpaqueForAO(e,t,n){if(!this.inBounds(e,t,n))return!1;let s=this.data[this.index(e,t,n)];return ct[s]?.opaque??!1}markAllChunksDirty(){for(let e=0;e<eo;e++)for(let t=0;t<Qr;t++)this.markChunkDirty(t,e)}markChunkDirty(e,t){e<0||e>=Qr||t<0||t>=eo||this.dirtyChunks.add(`${e},${t}`)}rebuildDirtyChunks(e=64){let t=0;for(let n of Array.from(this.dirtyChunks)){this.dirtyChunks.delete(n);let[s,r]=n.split(",").map(Number);if(this.rebuildChunk(s,r),t++,t>=e)break}}rebuildChunk(e,t){let n=`${e},${t}`,s=this.chunkMeshes.get(n);s?.opaque&&(this.group.remove(s.opaque),s.opaque.geometry.dispose()),s?.water&&(this.group.remove(s.water),s.water.geometry.dispose());let r=[],o=[],a=[],l=[],c=[],h=[],d=[],f=[],m=e*$t,g=t*$t,E=1/Ht,p=1/Is,u=8e-4;for(let _=Ft;_<jr;_++)for(let b=g;b<g+$t;b++)for(let C=m;C<m+$t;C++){let R=this.getBlock(C,_,b);if(R===0)continue;let A=ct[R];if(!A)continue;let L=!!A.translucent,M=L?c:r,v=L?h:o,O=L?d:a,q=L?f:l;for(let G=0;G<6;G++){let W=Dg[G],j=C+W.dir[0],Z=_+W.dir[1],re=b+W.dir[2],X=this.getBlock(j,Z,re),ce=ct[X];if(L){if(X===R||ce?.opaque)continue}else if(A.cutout){if(ce?.opaque)continue}else if(ce?.opaque)continue;let de=A.tiles[W.tileSlot],ve=de%Ht,Be=Math.floor(de/Ht),je=ve*E+u,J=(ve+1)*E-u,se=1-Be*p-u,xe=1-(Be+1)*p+u,ie=M.length/3,Re=[];for(let Pe=0;Pe<4;Pe++){let Ie=W.corners[Pe];M.push(C+Ie.pos[0],_+Ie.pos[1]-((R===10||R===16)&&W.dir[1]===1?.12:0),b+Ie.pos[2]);let ot=Ie.uv[0]===0?je:J,Oe=Ie.uv[1]===0?se:xe;v.push(ot,Oe);let Ue=W.shade;if(A.emissive)Re.push(3),Ue=1;else{let B=this.isOpaqueForAO(C+Ie.aoOffsets[0][0],_+Ie.aoOffsets[0][1],b+Ie.aoOffsets[0][2])?1:0,yt=this.isOpaqueForAO(C+Ie.aoOffsets[1][0],_+Ie.aoOffsets[1][1],b+Ie.aoOffsets[1][2])?1:0,Ge=this.isOpaqueForAO(C+Ie.aoOffsets[2][0],_+Ie.aoOffsets[2][1],b+Ie.aoOffsets[2][2])?1:0,Ke=B&&yt?0:3-(B+yt+Ge);Re.push(Ke),Ue*=Bg[Ke]}O.push(Ue,Ue,Ue)}Re[0]+Re[2]>Re[1]+Re[3]?q.push(ie,ie+1,ie+2,ie,ie+2,ie+3):q.push(ie+1,ie+2,ie+3,ie+1,ie+3,ie),A.isLego&&G===0&&X===0&&this.appendLegoStuds(C,_+1,b,A.tiles[0],E,p,u,r,o,a,l)}}let x={};if(l.length>0){let _=new Mt;_.setAttribute("position",new it(r,3)),_.setAttribute("uv",new it(o,2)),_.setAttribute("color",new it(a,3)),_.setIndex(l),_.computeBoundingSphere();let b=new N(_,this.opaqueMat);this.group.add(b),x.opaque=b}if(f.length>0){let _=new Mt;_.setAttribute("position",new it(c,3)),_.setAttribute("uv",new it(h,2)),_.setAttribute("color",new it(d,3)),_.setIndex(f),_.computeBoundingSphere();let b=new N(_,this.waterMat);b.renderOrder=2,this.group.add(b),x.water=b}this.chunkMeshes.set(n,x)}appendLegoStuds(e,t,n,s,r,o,a,l,c,h,d){let f=s%Ht,m=Math.floor(s/Ht),g=(f+.5)*r,E=1-(m+.5)*o,p=.14,u=.13,x=[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],_=(b,C,R,A,L)=>{let M=l.length/3;l.push(...b,...C,...R,...A),c.push(g,E,g+a,E,g+a,E+a,g,E+a);for(let v=0;v<4;v++)h.push(L,L,L);d.push(M,M+1,M+2,M,M+2,M+3)};for(let[b,C]of x){let R=e+b-u,A=e+b+u,L=n+C-u,M=n+C+u,v=t,O=t+p;_([R,O,M],[A,O,M],[A,O,L],[R,O,L],1.05),_([R,v,M],[A,v,M],[A,O,M],[R,O,M],.88),_([A,v,L],[R,v,L],[R,O,L],[A,O,L],.78),_([A,v,M],[A,v,L],[A,O,L],[A,O,M],.72),_([R,v,L],[R,v,M],[R,O,M],[R,O,L],.72)}}raycast(e,t,n=7.5,s=!1){let r=t.x,o=t.y,a=t.z,l=Math.hypot(r,o,a);if(l<1e-6)return null;let c=r/l,h=o/l,d=a/l,f=Math.floor(e.x),m=Math.floor(e.y),g=Math.floor(e.z),E=c>0?1:-1,p=h>0?1:-1,u=d>0?1:-1,x=c===0?1/0:Math.abs(1/c),_=h===0?1/0:Math.abs(1/h),b=d===0?1/0:Math.abs(1/d),C=c===0?1/0:(c>0?f+1-e.x:e.x-f)*x,R=h===0?1/0:(h>0?m+1-e.y:e.y-m)*_,A=d===0?1/0:(d>0?g+1-e.z:e.z-g)*b,L=0,M=0,v=0,O=0;for(;L<=n;){if(this.inBounds(f,m,g)){let q=this.getBlock(f,m,g);if(!(q===0||q===75||q===61||q===62||q===74||!s&&(q===10||q===16)))return{x:f,y:m,z:g,nx:M,ny:v,nz:O,placeX:f+M,placeY:m+v,placeZ:g+O,blockId:q,distance:L}}C<R?C<A?(f+=E,L=C,C+=x,M=-E,v=0,O=0):(g+=u,L=A,A+=b,M=0,v=0,O=-u):R<A?(m+=p,L=R,R+=_,M=0,v=-p,O=0):(g+=u,L=A,A+=b,M=0,v=0,O=-u)}return null}getHighestSolidY(e,t){let n=Math.max(0,Math.min(Rt-1,Math.floor(e))),s=Math.max(0,Math.min(wt-1,Math.floor(t)));for(let r=jr-1;r>=Ft;r--)if(this.isSolid(n,r,s))return r+1;return Ft+1}serializeDeltas(){return Array.from(this.userDeltas.entries())}applyDeltas(e){this.userDeltas.clear();for(let[t,n]of e)t>=0&&t<this.data.length&&(this.data[t]=n,this.userDeltas.set(t,n));this.markAllChunksDirty()}detonateTNT(e,t,n,s=2.6,r,o){let a=[];this.inBounds(e,t,n)&&(this.setBlock(e,t,n,0,!0),a.push([e,t,n]));let l=Math.ceil(s),c=s*s;for(let h=-l;h<=l;h++)for(let d=-l;d<=l;d++)for(let f=-l;f<=l;f++){if(f===0&&h===0&&d===0||f*f+h*h*1.15+d*d>c)continue;let m=e+f,g=t+h,E=n+d;if(!this.inBounds(m,g,E)||g<=Ft)continue;let p=this.getBlock(m,g,E);if(p===0||p===64)continue;if(p===20){this.setBlock(m,g,E,0,!0),a.push([m,g,E]),o?.(m,g,E);continue}let u=ct[p];!u||!u.breakable||this.setBlock(m,g,E,0,!0)&&(a.push([m,g,E]),r?.(p,m,g,E))}return a}stepFluids(e){return this.simulateFluids?this.physics.step(e):0}};var yi={targetWorld:"rosie",label:"\u{1F451} ROSIE'S CASTLE PORTAL",x:76.5,y:9.5,z:51.5,arrivalX:33.5,arrivalY:9.5,arrivalZ:61.5,arrivalYaw:0},_i={targetWorld:"harvey",label:"\u26BD HARVEY'S STADIUM PORTAL",x:45.5,y:9.5,z:58.5,arrivalX:68.5,arrivalY:10.5,arrivalZ:58.5,arrivalYaw:0},Zh=[{name:"North Stand Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:23.2,maxZ:26.2},{name:"South Kop Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:61.8,maxZ:64.8}],so=[{id:"home",label:"Home",emoji:"\u{1F3E0}",x:68.5,y:10.5,z:58.5,yaw:0,pitch:.09},{id:"stadium",label:"Pitch",emoji:"\u26BD",x:33.5,y:9.5,z:46.8,yaw:0,pitch:-.05},{id:"lego",label:"LEGO",emoji:"\u{1F9F1}",x:92.5,y:9.5,z:56.5,yaw:0,pitch:.05},{id:"mine",label:"Mine",emoji:"\u26CF\uFE0F",x:96.5,y:9.2,z:76.2,yaw:Math.PI,pitch:-.05},{id:"lava",label:"Arena",emoji:"\u{1F30B}",x:64.5,y:9.5,z:79.5,yaw:Math.PI,pitch:.1},{id:"obby",label:"Obby",emoji:"\u2601\uFE0F",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}],jn={x:96.5,y:3.5,z:89.5},os={x:96.5,y:8.5,z:79.5},as={targetWorld:"christmas",label:"\u{1F384}\u2728 SECRET CHRISTMAS PORTAL!",x:80.5,y:-14.5,z:77.5,arrivalX:64.5,arrivalY:9.5,arrivalZ:62.5,arrivalYaw:0},ro=[{id:"tree",label:"Xmas Tree",emoji:"\u{1F384}",x:64.5,y:9.5,z:61.5,yaw:0,pitch:.14},{id:"santa",label:"Workshop",emoji:"\u{1F385}",x:34.5,y:9.5,z:55.5,yaw:0,pitch:.08},{id:"rink",label:"Ice Rink",emoji:"\u26F8\uFE0F",x:96.5,y:9.5,z:65.5,yaw:0,pitch:.05},{id:"gifts",label:"Presents",emoji:"\u{1F381}",x:64.5,y:9.5,z:53.5,yaw:0,pitch:.1}],oo=[{id:"castle",label:"Castle",emoji:"\u{1F3F0}",x:33.5,y:9.5,z:61.5,yaw:0,pitch:.1},{id:"frozen",label:"Frozen",emoji:"\u2744\uFE0F",x:94.5,y:9.5,z:59.5,yaw:0,pitch:.12},{id:"meadow",label:"Unicorns",emoji:"\u{1F984}",x:64.5,y:9.5,z:78.5,yaw:Math.PI,pitch:.1},{id:"pool",label:"Lagoon",emoji:"\u{1F3CA}\u200D\u2640\uFE0F",x:64.5,y:9.5,z:58.5,yaw:0,pitch:.1},{id:"obby",label:"Sky Obby",emoji:"\u2601\uFE0F",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}];var Ng={H:["10001","10001","10001","11111","10001","10001","10001"],A:["01110","10001","10001","11111","10001","10001","10001"],R:["11110","10001","10001","11110","10100","10010","10001"],V:["10001","10001","10001","10001","10001","01010","00100"],E:["11111","10000","10000","11110","10000","10000","11111"],Y:["10001","10001","01010","00100","00100","00100","00100"],O:["01110","10001","10001","10001","10001","10001","01110"],S:["01111","10000","10000","01110","00001","00001","11110"],I:["11111","00100","00100","00100","00100","00100","11111"],X:["10001","10001","01010","00100","01010","10001","10001"],M:["10001","11011","10101","10101","10001","10001","10001"],D:["11110","10001","10001","10001","10001","10001","11110"]};function z(i,e,t,n,s,r,o,a){let l=Math.max(0,Math.min(e,s)),c=Math.min(Rt-1,Math.max(e,s)),h=Math.max(Ft,Math.min(t,r)),d=Math.min(47,Math.max(t,r)),f=Math.max(0,Math.min(n,o)),m=Math.min(wt-1,Math.max(n,o));for(let g=h;g<=d;g++)for(let E=f;E<=m;E++)for(let p=l;p<=c;p++)i.data[i.index(p,g,E)]=a}function rs(i,e,t,n,s=7){let r=n==="to-christmas"?71:n==="to-rosie"?40:26,o=n==="to-christmas"?13:n==="to-rosie"?13:27,a=n==="to-christmas"?48:n==="to-rosie"?44:25,l=n==="to-christmas"?73:n==="to-rosie"?45:29,c=n==="to-christmas"?74:n==="to-rosie"?61:62;z(i,e-4,s,t-3,e+4,s,t+4,o),z(i,e-2,s,t-3,e+2,s,t+4,a),z(i,e-4,s+1,t-3,e+4,s+8,t+4,0),z(i,e-3,s+1,t,e-3,s+6,t+1,r),z(i,e+3,s+1,t,e+3,s+6,t+1,r),z(i,e-3,s+6,t,e+3,s+6,t+1,r),z(i,e-2,s+1,t,e+2,s+5,t+1,c);for(let h of[t,t+1])i.data[i.index(e-3,s+6,h)]=18,i.data[i.index(e+3,s+6,h)]=18;z(i,e-2,s+7,t,e+2,s+7,t+1,o),i.data[i.index(e,s+8,t)]=l,i.data[i.index(e,s+8,t+1)]=l}function $h(i,e){let t=[[45,9,77,17],[41,12,81,e?58:30],[37,14,84,e?59:31],[34,16,88,e?56:17],[34,20,93,e?57:32],[38,22,97,e?60:33],[42,24,99,e?56:17]];for(let[n,s,r,o]of t)z(i,n-1,s,r-1,n+1,s,r+1,o);z(i,38,27,101,46,27,109,e?56:39),z(i,39,28,102,45,28,108,13),i.data[i.index(42,29,105)]=e?45:29,i.data[i.index(39,29,102)]=14,i.data[i.index(45,29,102)]=14,i.data[i.index(39,29,108)]=18,i.data[i.index(45,29,108)]=18}function Bl(i,e="harvey"){if(i.userDeltas.clear(),i.clearFluidState(),i.data.fill(0),e==="christmas"){qg(i),i.markAllChunksDirty();return}if(e==="rosie"||e==="frozen"||e==="rainbow"){Gg(i,e),i.markAllChunksDirty();return}if(e==="lego"){io(i);for(let t=0;t<wt;t++)for(let n=0;n<Rt;n++){for(let r=2;r<=6;r++)i.data[i.index(n,r,t)]=2;let s=(Math.floor(n/16)+Math.floor(t/16))%2===0;i.data[i.index(n,7,t)]=s?33:1}no(i,"HARVEY",52,!1),Xh(i),rs(i,76,51,"to-rosie"),i.markAllChunksDirty();return}io(i);for(let t=0;t<wt;t++)for(let n=0;n<Rt;n++){let s=Math.sin(n*.075)*2.1+Math.cos(t*.07)*2.1+Math.sin((n+t)*.045)*1.6,r=Math.round(7.5+s);t<18&&(r=Math.max(r,11+Math.round((18-t)*.35)));let o=n>=11&&n<=55&&t>=18&&t<=70,a=n>=55&&n<=80&&t>=46&&t<=76,l=n>=78&&n<=112&&t>=26&&t<=64,c=n>=46&&n<=84&&t>=75&&t<=112,h=n>=84&&n<=105&&t>=74&&t<=97;(o||a||l||c||h)&&(r=7);let d=!o&&!a&&!l&&!c&&!h&&t>66&&t<74&&n>84&&n<118;d&&(r=5);for(let f=2;f<=r;f++){let m=3;if(f===r)m=r<=5?9:1;else if(f>=r-2)m=2;else{let E=((n*26544357^f*19349663^t*83492791)>>>0)%100;E<9?m=70:E>=9&&E<16&&(m=65)}i.data[i.index(n,f,t)]=m}d&&(i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10)}no(i,e==="daddy"?"DADDY":"HARVEY",52,!1),kg(i),Hg(i),Xh(i),Fg(i),$h(i,!1),Ug(i),rs(i,76,51,"to-rosie");for(let[t,n]of[[8,18],[6,40],[8,66],[18,82],[108,80],[114,48],[116,26],[92,18],[38,14]])Jh(i,t,i.getHighestSolidY(t,n),n,6,8);i.markAllChunksDirty()}function Jh(i,e,t,n,s,r){z(i,e,t,n,e,t+4,n,s),z(i,e-2,t+3,n-2,e+2,t+4,n+2,r),z(i,e-1,t+5,n-1,e+1,t+6,n+1,r),z(i,e,t,n,e,t+4,n,s)}function no(i,e,t,n){let o=n?42:26,a=n?13:27;z(i,t-2,12,14,t+e.length*6+1,14,16,o),z(i,t-2,14,16,t+e.length*6+1,14,16,a);for(let l=0;l<e.length;l++){let c=Ng[e[l]];if(!c)continue;let h=t+l*6,d=n?l%2===0?41:50:25,f=n?43:26;for(let m=0;m<7;m++)for(let g=0;g<5;g++)if(c[m][g]==="1"){let E=15+(6-m);i.data[i.index(h+g,E,16)]=m===0?13:d,i.data[i.index(h+g,E,15)]=f}}for(let l=t;l<=t+e.length*6-2;l+=6)i.data[i.index(l,14,17)]=18}function kg(i){for(let l=24;l<=64;l++){let c=Math.floor((l-26)/3)%2===0;for(let h=17;h<=49;h++){i.data[i.index(h,7,l)]=c?21:22;for(let d=8;d<=24;d++)i.data[i.index(h,d,l)]=0}}for(let l=19;l<=47;l++)i.data[i.index(l,7,26)]=23,i.data[i.index(l,7,62)]=23,i.data[i.index(l,7,44)]=23;for(let l=26;l<=62;l++)i.data[i.index(19,7,l)]=23,i.data[i.index(47,7,l)]=23;for(let l=-4;l<=4;l++)for(let c=-4;c<=4;c++)Math.round(Math.hypot(c,l))===4&&(i.data[i.index(33+c,7,44+l)]=23);i.data[i.index(33,7,44)]=23;for(let l=26;l<=40;l++)i.data[i.index(l,7,32)]=23,i.data[i.index(l,7,56)]=23;for(let l=0;l<=6;l++)i.data[i.index(26,7,26+l)]=23,i.data[i.index(40,7,26+l)]=23,i.data[i.index(26,7,62-l)]=23,i.data[i.index(40,7,62-l)]=23;let a=(l,c)=>{let h=l+c*3,d=Math.min(l,h),f=Math.max(l,h);z(i,29,8,h,37,12,h,24),z(i,29,12,d,37,12,f,24),z(i,29,8,d,29,12,f,24),z(i,37,8,d,37,12,f,24),z(i,29,8,l,29,12,l,25),z(i,37,8,l,37,12,l,25),z(i,29,12,l,37,12,l,25),z(i,30,8,Math.min(l,l+c*2),36,11,Math.max(l,l+c*2),0)};a(26,-1),a(62,1);for(let l=0;l<5;l++){let c=8+l,h=l%3===0?26:l%3===1?25:27;z(i,16-l,8,24,16-l,c,64,h),z(i,50+l,8,24,50+l,c,41,h),z(i,50+l,8,47,50+l,c,64,h)}z(i,11,14,24,12,15,64,26),z(i,12,15,24,12,15,64,27);for(let l=28;l<=60;l+=8)i.data[i.index(12,14,l)]=28,i.data[i.index(54,14,l)]=29;z(i,54,14,24,55,15,41,26),z(i,54,14,47,55,15,64,26),z(i,50,12,41,55,13,47,26),i.data[i.index(55,13,44)]=29,i.data[i.index(55,13,43)]=28,i.data[i.index(55,13,45)]=28;for(let[l,c]of[[15,21],[51,21],[15,67],[51,67]])z(i,l,8,c,l,21,c,5),z(i,l-1,22,c-1,l+1,24,c+1,18),z(i,l-1,25,c-1,l+1,25,c+1,26)}function Hg(i){z(i,50,7,43,66,7,45,5),z(i,63,7,43,65,7,79,5),z(i,65,7,54,86,7,56,5);let e=67,t=73,n=60,s=66;z(i,e,7,n,t,11,s,7),z(i,e+1,8,n+1,t-1,11,s-1,0);for(let r of[e,t])for(let o of[n,s])z(i,r,8,o,r,11,o,6);z(i,e,8,n+2,e,10,n+4,0),z(i,e+2,9,n,e+4,10,n,11),z(i,t,9,n+2,t,10,n+4,11),z(i,t-1,8,s-1,t-1,9,s-1,19),i.data[i.index(e+3,11,n+3)]=18,i.data[i.index(e,11,n+3)]=29,z(i,e-1,12,n-1,t+1,12,s+1,30),z(i,e,13,n,t,13,s,32),z(i,60,8,52,61,8,53,17)}function Xh(i){z(i,84,7,38,100,7,54,33);let e=[30,32,31,34,36];for(let t=0;t<=16;t++){let n=e[t%e.length];i.data[i.index(84+t,7,38)]=n,i.data[i.index(84+t,7,54)]=n,i.data[i.index(84,7,38+t)]=n,i.data[i.index(100,7,38+t)]=n}z(i,88,8,32,89,13,34,30),z(i,95,8,32,96,13,34,31),z(i,88,14,32,96,15,34,32),z(i,90,16,32,94,16,34,34),z(i,103,8,42,106,9,47,31),z(i,103,10,43,106,11,48,30),z(i,103,12,42,106,13,46,32),z(i,80,8,45,82,8,47,17)}function Fg(i){let e=[[64,8,83,15],[64,9,86,30],[61,10,89,32],[58,11,91,17],[58,14,95,15],[62,15,97,31],[66,16,97,34],[70,17,95,7],[68,8,84,31],[71,9,86,33],[73,10,89,32],[74,11,92,17]];for(let[t,n,s,r]of e)z(i,t-1,8,s-1,t+1,n-1,s+1,5),z(i,t-1,n,s-1,t+1,n,s+1,r);z(i,63,8,100,65,17,102,5),z(i,61,18,98,67,18,104,13),z(i,62,18,99,66,18,103,15),i.data[i.index(64,19,101)]=29,i.data[i.index(61,19,98)]=18,i.data[i.index(67,19,98)]=18,i.data[i.index(61,19,104)]=18,i.data[i.index(67,19,104)]=18}function io(i){for(let n=0;n<wt;n++)for(let s=0;s<Rt;s++){i.data[i.index(s,Ft,n)]=37;let r=s===0||s===Rt-1||n===0||n===wt-1;for(let o=Ft+1;o<=1;o++){if(r){i.data[i.index(s,o,n)]=37;continue}let a=o<=-18&&(s*7+n*11)%5===0?64:63,c=((s*73856093^o*19349663^n*83492791)>>>0)%100;o<=-10&&c<4?a=68:o<=-9&&c>=4&&c<7?a=69:o<=-5&&c>=7&&c<12?a=66:o<=-4&&c>=12&&c<17?a=67:c>=17&&c<23?a=70:c>=23&&c<29&&(a=65),i.data[i.index(s,o,n)]=a}}let e=(n,s,r,o,a,l)=>{for(let c=a;c<=l;c++){let h=(c-a)/Math.max(1,l-a),d=h>.55?1-(h-.55)*.95:1,f=r*d,m=o*d;for(let g=Math.max(2,Math.floor(s-m));g<=Math.min(wt-3,Math.ceil(s+m));g++)for(let E=Math.max(2,Math.floor(n-f));E<=Math.min(Rt-3,Math.ceil(n+f));E++){let p=(E-n)/Math.max(1,f),u=(g-s)/Math.max(1,m);p*p+u*u<=1&&(i.data[i.index(E,c,g)]=0)}}for(let c=0;c<16;c++){let h=c/16*Math.PI*2,d=Math.round(n+Math.cos(h)*(r-1.5)),f=Math.round(s+Math.sin(h)*(o-1.5));if(i.inBounds(d,a-1,f)){let E=c%4===0?68:c%4===1?66:c%4===2?67:18;i.data[i.index(d,a,f)]=E}let m=Math.round(n+Math.cos(h)*(r*.55)),g=Math.round(s+Math.sin(h)*(o*.55));c%2===0&&i.inBounds(m,l,g)&&(i.data[i.index(m,l,g)]=c%4===0?51:18)}};e(94,90,13,12,-15,-3),e(66,64,13,12,-15,-4),e(34,44,13,12,-15,-4);let t=(n,s,r,o)=>{let a=Math.max(Math.abs(r-n),Math.abs(o-s));for(let l=0;l<=a;l++){let c=a===0?0:l/a,h=Math.round(n+(r-n)*c),d=Math.round(s+(o-s)*c);z(i,h-2,-15,d-2,h+2,-11,d+2,0),z(i,h-2,-16,d-2,h+2,-16,d+2,63),l%5===0&&(i.data[i.index(h,-11,d)]=18,i.data[i.index(h-2,-14,d)]=66,i.data[i.index(h+2,-14,d)]=68)}};t(86,84,73,69),t(59,59,41,49),z(i,95,-4,91,97,0,93,0),z(i,94,-16,90,98,-16,94,15),z(i,95,-15,91,97,-15,93,17),z(i,91,-9,89,93,-9,91,17),z(i,91,-10,89,93,-10,91,13),z(i,86,-15,86,88,-12,88,68),i.data[i.index(87,-11,87)]=14,i.data[i.index(87,-10,87)]=51,z(i,61,-12,64,71,-12,64,69);for(let n of[62,65,68])z(i,n,-15,61,n,-12,61,69),z(i,n,-15,67,n,-12,67,69),z(i,n,-12,61,n,-12,67,69);z(i,72,-13,62,74,-10,66,69),i.data[i.index(74,-11,63)]=18,i.data[i.index(74,-11,65)]=18,z(i,65,-15,58,67,-15,60,17),z(i,31,-15,41,37,-15,47,66),z(i,32,-14,42,36,-14,46,68),z(i,33,-13,43,35,-13,45,14),i.data[i.index(34,-12,44)]=29,i.data[i.index(34,-11,44)]=18,z(i,39,-15,43,41,-15,45,17),e(80,77,9,9,-15,-4),z(i,73,-16,70,87,-16,84,47),rs(i,80,77,"to-christmas",-16);for(let[n,s]of[[75,73],[85,73],[75,82],[85,82]])z(i,n,-15,s,n,-12,s,71),i.data[i.index(n,-11,s)]=18;i.data[i.index(76,-15,75)]=73,i.data[i.index(84,-15,75)]=73}function Ug(i){z(i,65,7,75,98,7,77,5),z(i,92,7,75,100,7,81,5),z(i,91,8,75,101,16,80,0),z(i,91,8,82,101,11,96,3),z(i,91,12,82,101,12,96,1),z(i,92,13,83,100,13,95,1),z(i,92,1,81,100,11,95,37),z(i,93,2,82,99,10,94,5),z(i,94,3,87,98,9,93,0);for(let e=0;e<5;e++){let t=82+e,n=7-e;z(i,94,2,t,98,n,t,5),z(i,94,n+1,t,98,Math.min(10,n+4),t,0),e%2===0&&(i.data[i.index(94,Math.min(10,n+3),t)]=18,i.data[i.index(98,Math.min(10,n+3),t)]=18)}for(let[e,t]of[[94,87],[98,87],[94,93],[98,93]])z(i,e,3,t,e,6,t,26),i.data[i.index(e,7,t)]=18;z(i,95,2,88,97,2,90,13),i.data[i.index(96,3,89)]=14,z(i,95,1,91,97,2,93,63),z(i,92,8,80,93,13,81,6),z(i,99,8,80,100,13,81,6),z(i,92,12,80,100,13,81,7),z(i,94,8,80,98,11,80,0),i.data[i.index(93,11,79)]=18,i.data[i.index(99,11,79)]=18,z(i,94,14,80,98,14,81,13),z(i,95,15,80,97,15,80,14),i.data[i.index(96,16,80)]=29,z(i,94,8,81,98,11,81,64),i.data[i.index(96,9,81)]=13,i.data[i.index(96,10,81)]=14}function Nl(i,e=!1){for(let t=8;t<=11;t++)for(let n=94;n<=98;n++)i.setBlock(n,t,81,0,e),t>=8&&i.setBlock(n,t,80,0,e)}function Gg(i,e){io(i);for(let t=0;t<wt;t++)for(let n=0;n<Rt;n++){let s=e==="frozen"||e==="rosie"&&n>=76&&t<=68,r=e==="rainbow"?0:Math.sin(n*.07)*1.8+Math.cos(t*.07)*1.8+Math.sin((n+t)*.04)*1.3,o=Math.round(7.4+r);t<18&&(o=Math.max(o,11+Math.round((18-t)*.35)));let a=n>=14&&n<=53&&t>=22&&t<=65,l=n>=53&&n<=77&&t>=38&&t<=74,c=n>=77&&n<=112&&t>=22&&t<=64,h=n>=44&&n<=86&&t>=74&&t<=112;(a||l||c||h||e==="rainbow")&&(o=7);let d=e==="rosie"&&n>=17&&n<=49&&t>=25&&t<=55&&(n<=19||n>=47||t<=27||t>=53)&&!(n>=31&&n<=35&&t>=52),f=e==="rosie"&&n>=57&&n<=71&&t>=42&&t<=51;(d||f)&&(o=5);for(let m=2;m<=o;m++){let g=m<=o-2?3:2;if(m<=o-2){let p=((n*26544357^m*19349663^t*83492791)>>>0)%100;p<9?g=70:p>=9&&p<16&&(g=65)}m===o&&(o<=5?g=s?49:39:s?g=47:g=38),i.data[i.index(n,m,t)]=g}(d||f)&&(i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10)}if(no(i,"ROSIE",50,!0),e!=="frozen"&&zg(i),e!=="rainbow"&&Vg(i,e==="frozen"?48:94),Wg(i),$h(i,!0),e==="rosie"){z(i,35,7,57,94,7,59,39),z(i,63,7,52,65,7,81,39),z(i,63,7,41,72,7,52,41);for(let t=42;t<=51;t++)for(let n=57;n<=71;n++)i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10;z(i,64,8,51,64,8,52,13),i.data[i.index(64,8,50)]=56}rs(i,45,58,"to-harvey");for(let[t,n,s]of[[10,32,!1],[10,56,!1],[24,74,!1],[88,82,!1],[104,74,!1],[82,20,!0],[114,34,!0],[114,54,!0],[42,16,!1]]){let r=s||e==="frozen";Jh(i,t,i.getHighestSolidY(t,n),n,r?49:54,r?50:55)}}function Os(i,e,t,n){for(let s=8;s<=n;s++){let r=s%4===0?39:40;z(i,e-2,s,t-2,e+2,s,t+2,r),i.data[i.index(e-2,s,t-2)]=0,i.data[i.index(e+2,s,t-2)]=0,i.data[i.index(e-2,s,t+2)]=0,i.data[i.index(e+2,s,t+2)]=0}z(i,e-3,n+1,t-3,e+3,n+1,t+3,43),z(i,e-2,n+2,t-2,e+2,n+3,t+2,43),z(i,e-1,n+4,t-1,e+1,n+5,t+1,42),z(i,e,n+6,t,e,n+8,t,13),i.data[i.index(e,n+9,t)]=18}function zg(i){z(i,20,7,28,46,7,52,39),z(i,22,8,30,44,13,50,40),z(i,23,8,31,43,13,49,0);for(let e=22;e<=44;e+=2)i.data[i.index(e,14,30)]=13,i.data[i.index(e,14,50)]=13;for(let e=30;e<=50;e+=2)i.data[i.index(22,14,e)]=13,i.data[i.index(44,14,e)]=13;for(let e of[26,39])z(i,e,10,50,e+1,12,50,46),z(i,e,10,30,e+1,12,30,46);z(i,28,14,31,38,18,41,41),z(i,29,14,32,37,17,40,0),z(i,31,15,41,35,17,41,46),i.data[i.index(33,16,41)]=45,Os(i,22,30,16),Os(i,44,30,16),Os(i,22,50,16),Os(i,44,50,16),Os(i,33,35,22),z(i,31,8,50,35,12,50,0),z(i,30,12,50,36,13,50,13),i.data[i.index(33,13,50)]=45,z(i,31,7,33,35,7,60,39),z(i,32,7,33,34,7,60,44),z(i,31,8,32,35,8,34,13),z(i,32,9,32,34,11,32,13),i.data[i.index(33,9,33)]=44,i.data[i.index(32,9,33)]=13,i.data[i.index(34,9,33)]=13,i.data[i.index(33,10,32)]=45,i.data[i.index(33,12,32)]=14,z(i,26,8,57,27,8,58,56)}function Vg(i,e){z(i,e-12,7,28,e+12,7,56,48),z(i,e-9,7,31,e+9,7,49,49),z(i,e-8,8,32,e+8,14,48,52),z(i,e-7,8,33,e+7,14,47,0);for(let n=0;n<5;n++){let s=8+n,r=54-n;z(i,e-2,8,r,e+2,s,r,50),i.data[i.index(e-3,s+1,r)]=14,i.data[i.index(e+3,s+1,r)]=14}z(i,e-2,8,48,e+2,11,48,0),z(i,e-4,12,47,e+4,12,50,50),z(i,e-2,13,48,e+2,15,48,0);for(let[n,s,r]of[[e-8,32,20],[e+8,32,20],[e-8,48,20],[e+8,48,20],[e,40,27]])z(i,n-2,8,s-2,n+2,r-5,s+2,49),z(i,n-1,r-4,s-1,n+1,r-2,s+1,50),z(i,n,r-1,s,n,r,s,14),i.data[i.index(n,r+1,s)]=51;z(i,e-6,8,34,e+6,15,46,0),z(i,e-1,8,38,e+1,9,40,14),i.data[i.index(e,10,39)]=51;for(let[n,s]of[[e-6,53],[e+6,53],[e+9,51]])i.data[i.index(n,8,s)]=48,i.data[i.index(n,9,s)]=48,i.data[i.index(n,10,s)]=53}function Wg(i){let e=[58,32,60,59,36];for(let n=82;n<=90;n++)for(let s=58;s<=70;s++){let r=s===58||s===70||n===82||n===90;i.data[i.index(s,7,n)]=r?e[(s+n)%e.length]:35}let t=[30,58,32,60,59,36,57];for(let n=0;n<t.length;n++){let s=14-n*.85;for(let r=0;r<=180;r+=4){let o=r*Math.PI/180,a=Math.round(64+Math.cos(o)*s),l=Math.round(8+Math.sin(o)*s*.95);i.inBounds(a,l,98)&&(i.data[i.index(a,l,98)]=t[n],i.data[i.index(a,l,99)]=t[n])}}z(i,49,8,97,52,9,100,56),z(i,76,8,97,79,9,100,56)}function qg(i){io(i);for(let t=0;t<wt;t++)for(let n=0;n<Rt;n++){let s=Math.sin(n*.065)*1.6+Math.cos(t*.065)*1.6+Math.sin((n+t)*.04)*1.2,r=Math.round(7.4+s);t<18&&(r=Math.max(r,11+Math.round((18-t)*.35))),n>=20&&n<=112&&t>=26&&t<=78&&(r=7);for(let o=2;o<=r;o++){let a=3;o===r?a=47:o>=r-1&&(a=48),i.data[i.index(n,o,t)]=a}}no(i,"XMAS",53,!0),z(i,34,7,56,98,7,60,39),z(i,62,7,38,66,7,70,39),z(i,62,8,45,66,13,49,6);let e=[[11,13,8],[14,17,7],[18,21,5],[22,25,4],[26,28,3],[29,30,1]];for(let[t,n,s]of e)for(let r=t;r<=n;r++)for(let o=-s;o<=s;o++)for(let a=-s;a<=s;a++)if(a*a+o*o<=s*s+1){let l=a*a+o*o>=(s-1)*(s-1),c=72;if(l&&(Math.abs(a)+Math.abs(o)+r)%5===0){let h=a*3+o*7+r&3;c=h===0?30:h===1?13:h===2?14:18}i.data[i.index(64+a,r,47+o)]=c}z(i,64,31,47,64,34,47,13),z(i,62,32,47,66,32,47,13),i.data[i.index(64,32,47)]=18;for(let[t,n,s]of[[59,51,2],[61,52,1],[67,52,2],[69,51,1],[58,46,2],[70,46,2],[60,42,1],[68,42,1]])z(i,t,8,n,t+1,7+s,n+1,73);z(i,26,7,36,42,7,50,7),z(i,27,8,37,41,13,49,6),z(i,28,8,38,40,12,48,0),z(i,32,8,49,36,11,49,0);for(let t of[27,31,37,41])z(i,t,8,50,t,13,50,71);for(let t=0;t<4;t++)z(i,26+t,14+t,36+t,42-t,14+t,50-t,t%2===0?30:48);z(i,29,8,38,31,19,40,12),i.data[i.index(30,9,40)]=18,z(i,33,8,41,38,9,43,73),z(i,84,7,34,108,7,60,49);for(let t=84;t<=108;t++)i.data[i.index(t,8,34)]=71,i.data[i.index(t,8,60)]=71;for(let t=34;t<=60;t++)i.data[i.index(84,8,t)]=71,i.data[i.index(108,8,t)]=71;for(let t of[36,58])z(i,93,8,t,93,11,t,71),z(i,99,8,t,99,11,t,71),z(i,93,11,t,99,11,t,71);for(let[t,n]of[[48,54],[80,54],[60,62],[68,62]])i.data[i.index(t,8,n)]=48,i.data[i.index(t,9,n)]=48,i.data[i.index(t,10,n)]=53;rs(i,50,65,"to-harvey",7),rs(i,78,65,"to-rosie",7)}var ao=class{constructor(){I(this,"group",new fe);I(this,"position",new P(33.5,8.5,44.5));I(this,"velocity",new P(0,0,0));I(this,"radius",.42);I(this,"goldenMode",!1);I(this,"ballMesh");I(this,"shadowMesh");I(this,"goalCooldown",0);I(this,"onGoalScored");I(this,"onBallKick");this.ballMesh=this.createVoxelBallMesh(!1),this.group.add(this.ballMesh);let e=new Br(.42,12);e.rotateX(-Math.PI/2),this.shadowMesh=new N(e,new He({color:0,transparent:!0,opacity:.28})),this.group.add(this.shadowMesh)}setGoldenMode(e){this.goldenMode!==e&&(this.goldenMode=e,this.group.remove(this.ballMesh),this.ballMesh.geometry.dispose(),this.ballMesh=this.createVoxelBallMesh(e),this.group.add(this.ballMesh))}createVoxelBallMesh(e){let t=o=>{let a=document.createElement("canvas");a.width=16,a.height=16;let l=a.getContext("2d");l.fillStyle=e?"#ffd633":"#f7f9fc",l.fillRect(0,0,16,16),l.fillStyle=e?"#1D428A":"#1b1f26",o?(l.fillRect(6,0,4,4),l.fillRect(6,12,4,4),l.fillRect(0,6,4,4),l.fillRect(12,6,4,4)):(l.fillRect(5,4,6,7),l.fillRect(4,5,8,5),l.fillRect(0,0,3,3),l.fillRect(13,0,3,3),l.fillRect(0,13,3,3),l.fillRect(13,13,3,3)),l.fillStyle=e?"rgba(255,255,255,0.35)":"rgba(0,0,0,0.12)",l.fillRect(0,0,16,1),l.fillRect(0,0,1,16);let c=new Tt(a);return c.magFilter=mt,c.minFilter=mt,c.colorSpace=nt,new le({map:c})},n=t(!1),s=t(!0),r=new U(.72,.72,.72);return new N(r,[n,n,s,s,n,n])}resetToCentreSpot(){this.position.set(33.5,8.6,44.5),this.velocity.set(0,2.5,0)}summonInFrontOfPlayer(e,t,n){let s=e.x-Math.sin(t)*1.65,r=e.z-Math.cos(t)*1.65,o=n.getHighestSolidY(s,r);this.position.set(s,Math.max(e.y+.55,o+.55),r),this.velocity.set(0,2.4,0)}superKick(e,t=18.5){let n=new P(e.x,0,e.z);n.lengthSq()<.001&&n.set(0,0,-1),n.normalize(),this.velocity.x=n.x*t,this.velocity.z=n.z*t,this.velocity.y=Math.max(5.8,e.y*11.5+6.4),this.onBallKick?.(1)}update(e,t,n,s,r){let o=Math.min(e,.05);this.goalCooldown>0&&(this.goalCooldown-=o),this.velocity.y-=21*o;let a=this.position.x-n.x,l=this.position.z-n.z,c=this.position.y-(n.y+.55),h=Math.hypot(a,l);if(h<.88&&Math.abs(c)<1.15){let p=h>.01?a/h:0,u=h>.01?l/h:-1,x=Math.max(5.5,Math.hypot(s.x,s.z)*1.45);this.velocity.x=p*x,this.velocity.z=u*x,this.velocity.y<2.2&&(this.velocity.y=2.6),this.position.x=n.x+p*.9,this.position.z=n.z+u*.9,this.onBallKick?.(.45)}r&&Math.hypot(this.position.x-r.x,this.position.z-r.z)<.85&&this.position.y<r.y+1.85&&(this.velocity.z=Math.abs(this.velocity.z)*.75+4.5,this.velocity.x+=(this.position.x-r.x)*6,this.velocity.y=4.2,this.onBallKick?.(.6)),this.position.y+=this.velocity.y*o,t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y-this.radius),Math.floor(this.position.z))?(this.position.y=Math.floor(this.position.y-this.radius)+1+this.radius,Math.abs(this.velocity.y)>1.6?this.velocity.y=-this.velocity.y*.64:this.velocity.y=0,this.velocity.x*=Math.pow(.22,o),this.velocity.z*=Math.pow(.22,o)):(this.velocity.x*=Math.pow(.75,o),this.velocity.z*=Math.pow(.75,o)),this.velocity.y>0&&t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y+this.radius),Math.floor(this.position.z))&&(this.velocity.y=-this.velocity.y*.6);let d=this.position.x+this.velocity.x*o;t.isSolid(Math.floor(d+Math.sign(this.velocity.x)*this.radius),Math.floor(this.position.y),Math.floor(this.position.z))?this.velocity.x=-this.velocity.x*.68:this.position.x=d;let f=this.position.z+this.velocity.z*o;if(t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(f+Math.sign(this.velocity.z)*this.radius))){let u=t.getBlock(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(f+Math.sign(this.velocity.z)*this.radius))===24?.2:.68;this.velocity.z=-this.velocity.z*u}else this.position.z=f;this.ballMesh.position.copy(this.position),this.ballMesh.rotation.x+=this.velocity.z*o*1.9,this.ballMesh.rotation.z-=this.velocity.x*o*1.9;let m=t.getHighestSolidY(this.position.x,this.position.z);this.shadowMesh.position.set(this.position.x,m+.02,this.position.z);let g=Math.max(0,this.position.y-m),E=Math.max(.35,1-g*.08);if(this.shadowMesh.scale.set(E,E,E),this.goalCooldown<=0){for(let u of Zh)if(this.position.x>=u.minX&&this.position.x<=u.maxX&&this.position.y>=u.minY&&this.position.y<=u.maxY&&this.position.z>=u.minZ&&this.position.z<=u.maxZ){this.goalCooldown=2.6,this.onGoalScored?.(u.name,this.position.clone());return}if(this.velocity.length()>3){let u=Math.floor(this.position.x),x=Math.floor(this.position.y),_=Math.floor(this.position.z);for(let[b,C]of[[1,0],[-1,0],[0,1],[0,-1]])if(t.getBlock(u+b,x,_+C)===24&&(_<22||_>66||u<27||u>39)){this.goalCooldown=2.6,this.onGoalScored?.("Harvey's Custom Goal",this.position.clone());return}}}}},lo=class{constructor(){I(this,"group",new fe);I(this,"keeperPos",new P(33.5,8,26.8));I(this,"keeperEnabled",!0);I(this,"keeperGroup",new fe);I(this,"keeperTime",0);I(this,"sheepList",[]);I(this,"cloudsGroup",new fe);I(this,"particles",[]);this.buildGoalkeeper(),this.buildSheepFlock(),this.buildVoxelClouds()}buildGoalkeeper(){let e=new le({color:2080603}),t=new le({color:16764160}),n=new le({color:1124697}),s=new le({color:15777943}),r=new N(new U(.42,.62,.22),n);r.position.y=.31;let o=new N(new U(.48,.62,.25),e);o.position.y=.92;let a=new N(new U(.44,.44,.44),s);a.position.y=1.46;let l=new N(new U(.46,.12,.52),t);l.position.set(0,1.66,-.03);let c=new N(new U(.18,.52,.18),t);c.position.set(-.38,1.05,0),c.rotation.z=.35;let h=c.clone();h.position.x=.38,h.rotation.z=-.35,this.keeperGroup.add(r,o,a,l,c,h),this.keeperGroup.position.copy(this.keeperPos),this.group.add(this.keeperGroup)}buildSheepFlock(){let e=[[56,32,16119802],[60,35,1917578],[74,48,16764160],[85,68,16119802],[42,76,16764160],[22,75,1917578]],t=new le({color:14271405}),n=new le({color:7034951});for(let[s,r,o]of e){let a=new fe,l=new le({color:o}),c=new N(new U(.68,.56,.96),l);c.position.y=.58;let h=new N(new U(.42,.42,.44),t);h.position.set(0,.78,-.56);for(let[d,f]of[[-.2,-.32],[.2,-.32],[-.2,.32],[.2,.32]]){let m=new N(new U(.16,.36,.16),n);m.position.set(d,.18,f),a.add(m)}a.add(c,h),this.group.add(a),this.sheepList.push({mesh:a,x:s,z:r,dir:Math.random()*Math.PI*2,timer:2})}}buildVoxelClouds(){let e=new He({color:16777215,transparent:!0,opacity:.86});for(let t=0;t<14;t++){let n=6+t%4*3,s=4+t*3%4*2,r=new N(new U(n,1.4,s),e);r.position.set(t*23%128,34+t%3*2,t*31%128),this.cloudsGroup.add(r)}this.group.add(this.cloudsGroup)}spawnParticles(e,t,n=18,s=5.5){let r=new U(.16,.16,.16);for(let o=0;o<n;o++){let a=new He({color:t[o%t.length]}),l=new N(r,a);l.position.copy(e);let c=Math.random()*Math.PI*2,h=(.35+Math.random()*.75)*s;this.group.add(l),this.particles.push({mesh:l,vx:Math.cos(c)*h,vy:2.5+Math.random()*s,vz:Math.sin(c)*h,life:.65+Math.random()*.55})}}spawnGoalFireworks(e){let t=[1917578,16764160,16777215,3761597,16770406];this.spawnParticles(e.clone().add(new P(0,1.6,0)),t,42,8.5)}update(e,t){let n=Math.min(e,.05);this.keeperGroup.visible=this.keeperEnabled,this.keeperEnabled&&(this.keeperTime+=n*1.45,this.keeperPos.x=33.5+Math.sin(this.keeperTime)*2.35,this.keeperPos.y=8+Math.abs(Math.sin(this.keeperTime*2))*.18,this.keeperGroup.position.copy(this.keeperPos));for(let s of this.sheepList){s.timer-=n,s.timer<=0&&(s.dir+=(Math.random()-.5)*2.2,s.timer=2.5+Math.random()*3);let r=s.x-Math.sin(s.dir)*n*.85,o=s.z-Math.cos(s.dir)*n*.85,a=t.getHighestSolidY(s.x,s.z),l=t.getHighestSolidY(r,o);Math.abs(l-a)<=1&&r>6&&r<120&&o>18&&o<120?(s.x=r,s.z=o):s.dir+=Math.PI*.75,s.mesh.position.set(s.x,t.getHighestSolidY(s.x,s.z)+Math.abs(Math.sin(s.timer*4))*.06,s.z),s.mesh.rotation.y=s.dir}for(let s of this.cloudsGroup.children)s.position.x+=n*.9,s.position.x>136&&(s.position.x=-8);for(let s=this.particles.length-1;s>=0;s--){let r=this.particles[s];if(r.life-=n,r.life<=0){this.group.remove(r.mesh),r.mesh.material.dispose(),this.particles.splice(s,1);continue}r.vy-=16*n,r.mesh.position.x+=r.vx*n,r.mesh.position.y+=r.vy*n,r.mesh.position.z+=r.vz*n,r.mesh.rotation.x+=n*5,r.mesh.rotation.y+=n*4}}};var Qn=[{stage:0,npcId:"miner-mack",npcName:"Miner Mack",npcEmoji:"\u26CF\uFE0F",badge:"\u{1F48E} DIAMOND PICKAXE QUEST (STEP 1 OF 4)",nextHint:"\u26BD STEP 2/4: Follow the Golden Beam to Coach Billy by the Pitch!",question:{prompt:'\u26CF\uFE0F MINER MACK: "Deep caves lie under tough rock! I dug 5 carts of stone on Monday and 5 more on Tuesday. How many carts altogether?"',spokenPrompt:"Ey up Harvey! Deep diamond caves lie under tough rock, and only the Legendary Diamond Pickaxe can break through! Solve Clue 1: I dug 5 carts of stone on Monday and 5 more on Tuesday. How many carts altogether?",choices:["8","10","12"],correctIndex:1,praise:"Spot on! 5 plus 5 makes 10! Now follow the Golden Sky Beam to Coach Billy by the pitch for Clue 2!"}},{stage:1,npcId:"coach-billy",npcName:"Coach Billy #9",npcEmoji:"\u26BD",badge:"\u{1F48E} DIAMOND PICKAXE QUEST (STEP 2 OF 4)",nextHint:"\u{1F996} STEP 3/4: Follow the Golden Beam to Professor Rex by LEGO Park!",question:{prompt:'\u26BD COACH BILLY: "Cheeky goblins hid the Pickaxe map! Pick the missing letter to spell what a pickaxe does:  D - I - _ !"',spokenPrompt:"Great job Harvey! Here is Clue 2 for the Diamond Pickaxe! Pick the missing letter to spell Dig: D, I, blank!",choices:["B","G","T"],correctIndex:1,praise:"Top bins spelling! D, I, G spells DIG! Next, visit Professor Rex by LEGO Park for Clue 3!"}},{stage:2,npcId:"prof-rex",npcName:"Professor Rex",npcEmoji:"\u{1F996}",badge:"\u{1F48E} DIAMOND PICKAXE QUEST (STEP 3 OF 4)",nextHint:"\u{1F6E1}\uFE0F STEP 4/4: Visit Knight Barnaby by Home for the Final Vault Key!",question:{prompt:'\u{1F996} PROFESSOR REX: "My scanner found dino fossils deep below! Count in tens to measure the cave depth: 10, 20, 30... what comes next?"',spokenPrompt:"Roar-some! My scanner found dinosaur fossils deep underground! Count in tens to measure how deep: ten, twenty, thirty... what comes next?",choices:["31","40","50"],correctIndex:1,praise:"Dino genius! 40 comes after 30! Now visit Knight Barnaby by your Clubhouse for the final Vault Key!"}},{stage:3,npcId:"armourer-barnaby",npcName:"Knight Barnaby",npcEmoji:"\u{1F6E1}\uFE0F",badge:"\u{1F5DD}\uFE0F DIAMOND PICKAXE QUEST (FINAL STEP 4 OF 4!)",nextHint:"\u{1F48E} VAULT OPEN! Walk down into Miner Mack\u2019s Mine to find the Pickaxe!",question:{prompt:'\u{1F6E1}\uFE0F KNIGHT BARNABY: "To unseal the Secret Mine Vault Door, make 10! I hold Key 6... which number adds to 6 to make 10?"',spokenPrompt:"Brave Sir Harvey! This final riddle unseals the Secret Mine Vault! Make 10 with me: 6 plus which number makes 10?",choices:["3","4","5"],correctIndex:1,praise:"6 plus 4 makes 10! Rumbling rocks! The Secret Mine Vault Door behind Miner Mack is OPEN! Walk down the mine stairs to find your Diamond Pickaxe!"}}];function Kg(i=1){let e=new fe,t=.048*i,n=.072*i,s=new le({color:9396791}),r=new le({color:6044702}),o=new le({color:5172697,emissive:1063734}),a=new le({color:11927542,emissive:1923410}),l=new le({color:1678476}),c=[[0,0,r],[1,1,s],[2,2,s],[3,3,s],[4,4,s],[5,5,s],[6,6,s],[7,7,r],[9,9,r],[8,8,o],[7,8,l],[8,7,l],[6,9,o],[7,9,a],[5,10,o],[6,10,a],[4,10,o],[3,9,o],[4,9,l],[2,8,a],[3,8,l],[9,6,o],[9,7,a],[10,5,o],[10,6,a],[10,4,o],[9,3,o],[9,4,l],[8,2,a],[8,3,l]],h=new U(t*1.03,t*1.03,n);for(let[d,f,m]of c){let g=new N(h,m);g.position.set((d-4.5)*t,(f-4.5)*t,0),e.add(g)}return e}function kl(i=!1){let e=new fe,t=new le({color:14916644}),n=new le({color:16244904}),s=new le({color:8206856}),r=new le({color:12081937}),o=new le({color:2758672}),a=new He({color:16766720}),l=new He({color:1314828}),c=new N(new U(.78,.68,1.48),t);c.position.set(0,.78,.06);let h=new N(new U(.68,.16,1.32),n);if(h.position.set(0,.46,.06),e.add(c,h),i){let q=new le({color:1917578}),G=new le({color:16764160}),W=new N(new U(.84,.14,.72),q);W.position.set(0,1.13,.08);let j=new N(new U(.86,.08,.76),G);j.position.set(0,1.07,.08),e.add(W,j)}let d=new N(new U(1.06,1.04,.72),s);d.position.set(0,1.14,-.64);let f=new N(new U(.92,.9,.78),r);f.position.set(0,1.14,-.68);let m=new N(new U(.86,.56,.46),s);m.position.set(0,.78,-.62);let g=new N(new U(.62,.56,.62),t);g.position.set(0,1.16,-.96);for(let q of[-.3,.3]){let G=new N(new U(.18,.18,.12),t);G.position.set(q,1.56,-.82);let W=new N(new U(.1,.1,.06),s);W.position.set(q,1.56,-.86),e.add(G,W)}let E=new N(new U(.4,.22,.34),t);E.position.set(0,1.1,-1.34);let p=new N(new U(.44,.18,.28),n);p.position.set(0,1.02,-1.36);let u=new N(new U(.16,.1,.1),o);u.position.set(0,1.16,-1.5);for(let q of[-.18,.18]){let G=new N(new U(.11,.1,.05),a);G.position.set(q,1.25,-1.27);let W=new N(new U(.06,.08,.06),l);W.position.set(q,1.25,-1.28),e.add(G,W)}let x=new fe,_=new N(new U(.34,.13,.32),n);_.position.set(0,-.05,-.16),x.add(_),x.position.set(0,.96,-1.2);let b=new fe,C=new N(new U(.12,.12,.72),t);C.position.set(0,-.1,.34),C.rotation.x=-.35;let R=new N(new U(.22,.22,.26),s);R.position.set(0,-.22,.72),b.add(C,R),b.position.set(0,.96,.78);let A=(q,G)=>{let W=new fe,j=new N(new U(.22,.56,.24),t);j.position.y=-.26;let Z=new N(new U(.24,.14,.28),n);return Z.position.set(0,-.52,-.03),W.add(j,Z),W.position.set(q,.58,G),W},L=A(-.25,-.46),M=A(.25,-.46),v=A(-.25,.54),O=A(.25,.54);return e.add(d,f,m,g,E,p,u,x,b,L,M,v,O),{root:e,jawPivot:x,tailPivot:b,legs:[L,M,v,O]}}var ho=[{id:"miner-mack",name:"Miner Mack",emoji:"\u26CF\uFE0F",homeX:92.8,homeZ:77.6,bodyColor:2644392,legColor:3878175,skinColor:15909531,hatColor:16764928,hatStyle:"miner",questions:[{prompt:"\u{1F48E} Deep underground, Harvey found 8 diamonds and 4 emeralds! How many gems altogether?",spokenPrompt:"Deep underground, you found 8 diamonds and 4 emeralds! How many gems altogether?",choices:["11","12","14"],correctIndex:1,praise:"Master Miner Harvey! 8 plus 4 makes 12 sparkling gems!"},{prompt:"\u{1FAA8} Which rock is the HARDEST to mine through?",spokenPrompt:"Which of these is super hard underground rock? Deep Slate, Soft Mud, or Fluffy Cloud?",choices:["SOFT MUD","DEEP SLATE","CLOUD"],correctIndex:1,praise:"Spot on! Only your Diamond Pickaxe smashes Deep Slate!"},{prompt:"\u{1F9B4} We dug up ancient dinosaur bones turned to stone! What are they called?",spokenPrompt:"Ancient dinosaur bones turned into stone underground! Are they called Fossils, Bananas, or Pillows?",choices:["BANANAS","FOSSILS","PILLOWS"],correctIndex:1,praise:"Brilliant science! Ancient dino bones in rock are fossils!"}]},{id:"coach-billy",name:"Coach Billy #9",emoji:"\u26BD",homeX:50.5,homeZ:47.5,bodyColor:1917578,legColor:16119802,skinColor:15909531,hatColor:16764160,hatStyle:"cap",rewardId:"car",rewardName:"Leeds #9 Turbo Race Car",rewardEmoji:"\u{1F3CE}\uFE0F",questions:[{prompt:"\u26BD Leeds scored 4 goals, then Harvey scored 3 more! How many goals altogether?",spokenPrompt:"Hi Harvey! Leeds scored 4 goals, then you scored 3 more! How many goals altogether?",choices:["5","7","9"],correctIndex:1,praise:"Goal-scoring maths genius! 4 plus 3 makes 7!"},{prompt:"\u{1F455} Harvey wears number 9! Which number comes right AFTER 9?",spokenPrompt:"You wear shirt number 9! Which number comes right after 9?",choices:["8","10","12"],correctIndex:1,praise:"Spot on! 10 comes right after 9!"},{prompt:"\u{1F45F} Count in twos with Coach Billy! 2, 4, 6... what comes next?",spokenPrompt:"Count in twos with me! Two, four, six... what comes next?",choices:["7","8","10"],correctIndex:1,praise:"Brilliant counting in twos! 8 comes next!"},{prompt:"\u26BD Double 6! Two teams have 6 players each. How many players altogether?",spokenPrompt:"Double 6! Each team has 6 players. How many players altogether?",choices:["10","12","14"],correctIndex:1,praise:"Super striker! Double 6 is 12!"},{prompt:"\u{1F945} Half-time maths! What is HALF of 10 footballs?",spokenPrompt:"Half time maths! What is half of 10 footballs?",choices:["4","5","6"],correctIndex:1,praise:"Top bins! Half of 10 is 5!"}]},{id:"prof-rex",name:"Professor Rex",emoji:"\u{1F996}",homeX:81.5,homeZ:56.5,bodyColor:13148517,legColor:7032620,skinColor:16041116,hatColor:14268792,hatStyle:"safari",rewardId:"trex",rewardName:"Rideable Roaring T-Rex Dinosaur",rewardEmoji:"\u{1F996}",questions:[{prompt:"\u{1F996} ROAR! Which letter does D-D-DINOSAUR start with?",spokenPrompt:"Roar! Which letter sound does dinosaur start with?",choices:["B","D","P"],correctIndex:1,praise:"Roar-some phonics! Dinosaur starts with D!"},{prompt:"\u{1F9B4} Pick the missing vowel to spell:  T - R - _ - X !",spokenPrompt:"Pick the missing letter to spell T Rex! T, R, blank, X!",choices:["A","E","O"],correctIndex:1,praise:"Amazing spelling! T, R, E, X spells T-Rex!"},{prompt:"\u{1F3B5} Which word RHYMES with REX?",spokenPrompt:"Which of these words rhymes with Rex? Cat, Hex, or Dog?",choices:["CAT","HEX","DOG"],correctIndex:1,praise:"Great rhyming! Rex and Hex rhyme!"},{prompt:"\u{1F969} T-Rex had big sharp teeth for eating meat! What is a meat-eater called?",spokenPrompt:"T-Rex had big sharp teeth for eating meat! What is a meat eater called? Carnivore, Sleepy, or Fish?",choices:["CARNIVORE","SLEEPY","FISH"],correctIndex:0,praise:"Dino scientist Harvey! Meat eaters are called carnivores!"},{prompt:"\u{1F44F} Clap the beats in DI - NO - SAUR! How many claps is that?",spokenPrompt:"Clap the beats in Di, no, saur! How many claps is that?",choices:["2","3","5"],correctIndex:1,praise:"Brilliant! Di-no-saur has 3 syllables!"}]},{id:"armourer-barnaby",name:"Knight Barnaby",emoji:"\u{1F6E1}\uFE0F",homeX:65.5,homeZ:54.5,bodyColor:6055539,legColor:3554373,skinColor:15644818,hatColor:5172697,hatStyle:"helmet",rewardId:"armour",rewardName:"Diamond Knight Armour & Shield",rewardEmoji:"\u{1F6E1}\uFE0F",questions:[{prompt:"\u{1F6E1}\uFE0F I forged 10 shields and gave 4 away. How many shields are left?",spokenPrompt:"Brave Harvey! I forged 10 shields and gave 4 away. How many shields are left?",choices:["5","6","7"],correctIndex:1,praise:"Mighty maths! 10 take away 4 leaves 6!"},{prompt:"\u{1F48E} Which number of diamonds is the BIGGEST?",spokenPrompt:"Which number of diamonds is the biggest? 14, 19, or 12?",choices:["14","19","12"],correctIndex:1,praise:"Spot on! 19 is the biggest number!"},{prompt:"\u{1F53A} Look at a shield crest! How many sides does a TRIANGLE have?",spokenPrompt:"How many sides does a triangle have?",choices:["3","4","6"],correctIndex:0,praise:"Sharp eyes! A triangle has 3 sides!"},{prompt:"\u{1F9CA} Every Minecraft block is a 3D square! What is that 3D shape called?",spokenPrompt:"Every Minecraft block is a 3D square! Is it called a Circle, a Cube, or a Star?",choices:["CIRCLE","CUBE","STAR"],correctIndex:1,praise:"Master of shapes! A 3D square block is a cube!"},{prompt:"\u{1F590}\uFE0F Count in fives! 5, 10, 15... what comes next?",spokenPrompt:"Count in fives! Five, ten, fifteen... what comes next?",choices:["16","20","25"],correctIndex:1,praise:"Champion! 20 comes after 15!"}]},{id:"builder-leo",name:"Builder Leo",emoji:"\u{1F9F1}",homeX:62.5,homeZ:74.5,bodyColor:16240919,legColor:22440,skinColor:16107682,hatColor:14886425,hatStyle:"hardhat",rewardId:"pet_dino",rewardName:"Pet Baby Dino Squad",rewardEmoji:"\u{1F995}",questions:[{prompt:"\u{1F525} Read the danger sign! Which word says L - A - V - A ?",spokenPrompt:"Read the warning sign! Which word spells Lava?",choices:["LAKE","LAVA","LEAF"],correctIndex:1,praise:"Super reading Harvey! L, A, V, A spells Lava!"},{prompt:"\u{1F3A8} Mix Leeds BLUE and Leeds YELLOW paint together! What colour do you make?",spokenPrompt:"If you mix Leeds blue and Leeds yellow together, what colour do you make? Green, Purple, or Pink?",choices:["GREEN","PURPLE","PINK"],correctIndex:0,praise:"Brilliant! Blue and yellow make green!"},{prompt:"\u{1F9F1} Number bonds to 10!  7 LEGO bricks + ___ = 10 bricks!",spokenPrompt:"Number bonds to 10! 7 Lego bricks plus how many more makes 10?",choices:["2","3","4"],correctIndex:1,praise:"Master LEGO builder! 7 plus 3 makes 10!"},{prompt:"\u{1F552} Big hand on 12, little hand pointing at 3. What time is it?",spokenPrompt:"The big hand is on 12 and the little hand points to 3. What time is it?",choices:["3 O'CLOCK","9 O'CLOCK","12 O'CLOCK"],correctIndex:0,praise:"Time wizard! That is 3 o'clock!"},{prompt:"\u{1F4CF} Which word means the OPPOSITE of TALL?",spokenPrompt:"Which word is the opposite of tall? Fast, Short, or Loud?",choices:["FAST","SHORT","LOUD"],correctIndex:1,praise:"Spot on! Short is the opposite of tall!"}]},{id:"trickster-terry",name:"Trickster Terry",emoji:"\u{1F9D9}\u200D\u2642\uFE0F",homeX:52.5,homeZ:71.5,bodyColor:8072383,legColor:3934572,skinColor:15778976,hatColor:10309341,hatStyle:"wizard",questions:[{prompt:"\u{1F9D9}\u200D\u2642\uFE0F TRICKSTER RIDDLE: Which has MORE legs: 1 Spider (8 legs) or 1 T-Rex (2 legs)?",spokenPrompt:"Hehehe! You will never guess my riddle! Which has more legs, a spider or a T-Rex?",choices:["SPIDER","T-REX","A SNAKE"],correctIndex:0,praise:"Drat! You outsmarted Trickster Terry! A spider has 8 legs!"},{prompt:"\u{1F9D9}\u200D\u2642\uFE0F TRICKSTER RIDDLE: What is 10 + 10? (Definitely do NOT tap 20, hehehe!)",spokenPrompt:"Bwahaha! What is 10 plus 10? Definitely do not tap 20!",choices:["15","20","99"],correctIndex:1,praise:"Oh no, my backwards trick failed! 10 plus 10 IS 20!"},{prompt:"\u{1F9D9}\u200D\u2642\uFE0F TRICKSTER RIDDLE: Which word spells a magical fire-breathing beast?",spokenPrompt:"Which word spells a fire breathing beast? Dragon, Spoon, or Sock?",choices:["SPOON","DRAGON","SOCK"],correctIndex:1,praise:"Shazam! You beat my riddle again, Harvey!"}]}],co=class{constructor(){I(this,"group",new fe);I(this,"companionGroup",new fe);I(this,"npcs",[]);I(this,"nearestHelpfulNpc",null);I(this,"petDinoActive",!1);I(this,"lionCompanionActive",!0);I(this,"pickaxeQuestStage",0);I(this,"pickaxeFound",!1);I(this,"nearShrinePickaxe",!1);I(this,"petDinoGroup",new fe);I(this,"kingLeoRig");I(this,"kingLeoWalkPhase",0);I(this,"shrinePickaxeGroup",new fe);I(this,"shrinePickaxeSpin",new fe);I(this,"questBeaconGroup",new fe);I(this,"questBeaconColumn");I(this,"questBeaconGem");I(this,"onPickaxeDiscoveredInShrine");for(let e of ho){let t=this.createNpcMesh(e);this.npcs.push(t),this.group.add(t.root)}this.buildPetBabyTriceratops(),this.buildKingLeoCompanion(),this.buildShrinePedestalPickaxe(),this.buildQuestBeacon()}setWorldVisibility(e){this.group.visible=e}buildPetBabyTriceratops(){let e=new le({color:3781962}),t=new le({color:16240919}),n=new le({color:16777215}),s=new He({color:1118481}),r=new N(new U(.55,.45,.85),e);r.position.y=.42;let o=new N(new U(.68,.56,.14),t);o.position.set(0,.62,-.38);let a=new N(new U(.44,.36,.46),e);a.position.set(0,.48,-.58);let l=new N(new U(.07,.2,.07),n);l.position.set(-.14,.68,-.64);let c=l.clone();c.position.x=.14;let h=new N(new U(.07,.14,.07),n);h.position.set(0,.58,-.78);let d=new N(new U(.06,.06,.04),s);d.position.set(-.22,.52,-.6);let f=d.clone();f.position.x=.22;let m=new N(new U(.24,.22,.52),e);m.position.set(0,.42,.6);for(let[g,E]of[[-.18,-.25],[.18,-.25],[-.18,.25],[.18,.25]]){let p=new N(new U(.15,.26,.15),e);p.position.set(g,.13,E),this.petDinoGroup.add(p)}this.petDinoGroup.add(r,o,a,l,c,h,d,f,m),this.petDinoGroup.visible=!1,this.group.add(this.petDinoGroup)}buildKingLeoCompanion(){this.kingLeoRig=kl(!1);let e=document.createElement("canvas");e.width=380,e.height=96;let t=e.getContext("2d");t.fillStyle="rgba(140, 62, 10, 0.93)",t.strokeStyle="#FFD700",t.lineWidth=8,t.beginPath(),t.roundRect(8,8,364,80,20),t.fill(),t.stroke(),t.fillStyle="#FFFFFF",t.font='900 28px "Trebuchet MS", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("\u{1F981} KING LEO",190,36),t.fillStyle="#FFEA00",t.font='900 20px "Trebuchet MS", Arial, sans-serif',t.fillText("TAP \u{1F981} LION TO RIDE!",190,68);let n=new Tt(e);n.colorSpace=nt;let s=new an(new on({map:n,transparent:!0}));s.name="pet-label",s.scale.set(2.35,.6,1),s.position.set(0,2.05,-.2),this.kingLeoRig.root.add(s),this.kingLeoRig.root.position.set(66.5,9,58.5),this.companionGroup.add(this.kingLeoRig.root)}buildShrinePedestalPickaxe(){let e=Kg(1.45);this.shrinePickaxeSpin.add(e),this.shrinePickaxeSpin.position.y=1.05;let t=new N(new ts(.55,.05,8,20),new He({color:5172697}));t.rotation.x=Math.PI/2,t.position.y=.62;let n=document.createElement("canvas");n.width=480,n.height=104;let s=n.getContext("2d");s.fillStyle="rgba(12, 68, 84, 0.94)",s.strokeStyle="#4EEDD9",s.lineWidth=8,s.beginPath(),s.roundRect(8,8,464,88,22),s.fill(),s.stroke(),s.fillStyle="#FFFFFF",s.font='900 27px "Trebuchet MS", Arial, sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText("\u{1F48E} LEGENDARY DIAMOND PICKAXE",240,38),s.fillStyle="#FFEA00",s.font='900 21px "Trebuchet MS", Arial, sans-serif',s.fillText("WALK HERE TO PICK IT UP!",240,72);let r=new Tt(n);r.colorSpace=nt;let o=new an(new on({map:r,transparent:!0}));o.scale.set(2.9,.65,1),o.position.set(0,1.95,0),this.shrinePickaxeGroup.add(this.shrinePickaxeSpin,t,o),this.shrinePickaxeGroup.position.set(jn.x,jn.y,jn.z),this.group.add(this.shrinePickaxeGroup)}buildQuestBeacon(){this.questBeaconColumn=new N(new U(.42,26,.42),new He({color:16771584,transparent:!0,opacity:.42})),this.questBeaconColumn.position.y=14.5,this.questBeaconGem=new N(new mi(.58,0),new He({color:5172697})),this.questBeaconGem.position.y=3.6,this.questBeaconGroup.add(this.questBeaconColumn,this.questBeaconGem),this.group.add(this.questBeaconGroup)}createNpcMesh(e){let t=new fe,n=new le({color:e.skinColor}),s=new le({color:e.bodyColor}),r=new le({color:e.legColor}),o=new le({color:e.hatColor}),a=new N(new U(.48,.48,.48),n);a.position.y=1.48;let l=new He({color:1710618}),c=new N(new U(.08,.08,.04),l);c.position.set(-.11,1.5,-.24);let h=c.clone();if(h.position.x=.11,t.add(a,c,h),e.hatStyle==="wizard"){let A=new N(new U(.72,.08,.72),o);A.position.y=1.74;let L=new N(new U(.42,.32,.42),o);L.position.y=1.92;let M=new N(new U(.22,.3,.22),new le({color:16766720}));M.position.y=2.2,t.add(A,L,M)}else if(e.hatStyle==="safari"){let A=new N(new U(.68,.08,.68),o);A.position.y=1.72;let L=new N(new U(.46,.18,.46),o);L.position.y=1.84,t.add(A,L)}else if(e.hatStyle==="miner"){let A=new N(new U(.58,.08,.62),o);A.position.set(0,1.71,-.03);let L=new N(new U(.5,.18,.52),o);L.position.set(0,1.81,0);let M=new N(new U(.16,.14,.08),new He({color:16775344}));M.position.set(0,1.82,-.28),t.add(A,L,M)}else{let A=new N(new U(.52,.18,.54),o);A.position.set(0,1.74,-.02),t.add(A)}let d=new N(new U(.48,.62,.26),s);d.position.y=.94,t.add(d);let f=A=>{let L=new fe,M=new N(new U(.2,.58,.2),A);return M.position.y=-.29,L.add(M),L},m=f(s);m.position.set(-.35,1.22,0);let g=f(s);g.position.set(.35,1.22,0);let E=f(r);E.position.set(-.12,.62,0);let p=f(r);p.position.set(.12,.62,0),t.add(m,g,E,p);let u=document.createElement("canvas");u.width=420,u.height=104;let x=u.getContext("2d");x.fillStyle="rgba(22, 82, 160, 0.93)",x.strokeStyle="#FFEA00",x.lineWidth=8,x.beginPath(),x.roundRect(8,8,404,88,22),x.fill(),x.stroke(),x.fillStyle="#FFFFFF",x.font='900 30px "Trebuchet MS", Arial, sans-serif',x.textAlign="center",x.textBaseline="middle";let _="\u2753 QUEST!";x.fillText(`${e.emoji} ${e.name.toUpperCase()}`,210,38),x.fillStyle="#FFEA00",x.font='900 22px "Trebuchet MS", Arial, sans-serif',x.fillText(_,210,72);let b=new Tt(u);b.colorSpace=nt;let C=new an(new on({map:b,transparent:!0}));C.scale.set(2.8,.7,1),C.position.set(0,2.45,0),t.add(C);let R=new P(e.homeX,8,e.homeZ);return t.position.copy(R),{def:e,root:t,leftLeg:E,rightLeg:p,leftArm:m,rightArm:g,pos:R,vel:new P,dir:0,walkPhase:0,aiTimer:1.5,stunTimer:0,questionIndex:0}}getActiveQuestion(e){let t=this.npcs.find(s=>s.def.id===e);if(!t||!t.def.questions||t.def.questions.length===0)return null;let n=t.def.questions[t.questionIndex%t.def.questions.length];return{npc:t,question:n}}advanceQuestion(e){let t=this.npcs.find(n=>n.def.id===e);t&&(t.questionIndex++,t.def.id==="trickster-terry"&&(t.stunTimer=12))}update(e,t,n,s,r){let o=Math.min(e,.05);if(this.updateKingLeoCompanion(o,t,n,s,r),!this.group.visible)return;let a=null,l=5.6;for(let c of this.npcs){c.vel.y-=22*o;let h=t.getHighestSolidY(c.pos.x,c.pos.z);if(c.stunTimer>0)c.stunTimer-=o,c.root.rotation.y+=o*10,c.def.id==="trickster-terry"&&c.root.scale.setScalar(.55);else{c.root.scale.setScalar(1);let p=c.pos.distanceTo(n);if(p<l&&(l=p,a=c),p<7.5)c.dir=Math.atan2(c.pos.x-n.x,c.pos.z-n.z),c.rightArm.rotation.x=-2.3+Math.sin(performance.now()*.01)*.35,c.vel.x=0,c.vel.z=0;else{if(c.aiTimer-=o,c.aiTimer<=0){c.aiTimer=2.5+Math.random()*2;let u=new P(c.def.homeX-c.pos.x,0,c.def.homeZ-c.pos.z);u.length()>3.5?c.dir=Math.atan2(-u.x,-u.z):c.dir=Math.random()*Math.PI*2}c.vel.x=-Math.sin(c.dir)*.9,c.vel.z=-Math.cos(c.dir)*.9,c.rightArm.rotation.x=0}c.root.rotation.y=c.dir}let d=Math.max(8,Math.min(120,c.pos.x+c.vel.x*o)),f=Math.max(18,Math.min(114,c.pos.z+c.vel.z*o)),m=t.getHighestSolidY(d,f);Math.abs(m-h)<=1.2&&t.getBlock(Math.floor(d),m-1,Math.floor(f))!==10&&(c.pos.x=d,c.pos.z=f),c.pos.y+=c.vel.y*o;let g=t.getHighestSolidY(c.pos.x,c.pos.z);c.pos.y<g&&(c.pos.y=g,c.vel.y=0);let E=Math.hypot(c.vel.x,c.vel.z);if(E>.2){c.walkPhase+=o*E*3.2;let p=Math.sin(c.walkPhase)*.65;c.leftLeg.rotation.x=p,c.rightLeg.rotation.x=-p,c.leftArm.rotation.x=-p*.7}else c.leftLeg.rotation.x*=.8,c.rightLeg.rotation.x*=.8,c.leftArm.rotation.x*=.8;c.root.position.copy(c.pos)}if(this.nearestHelpfulNpc=a,this.petDinoGroup.visible=this.petDinoActive,this.petDinoActive){let c=n.x+Math.sin(s)*2.1+Math.cos(s)*.8,h=n.z+Math.cos(s)*2.1-Math.sin(s)*.8;this.petDinoGroup.position.x+=(c-this.petDinoGroup.position.x)*Math.min(1,o*5),this.petDinoGroup.position.z+=(h-this.petDinoGroup.position.z)*Math.min(1,o*5);let d=t.getHighestSolidY(this.petDinoGroup.position.x,this.petDinoGroup.position.z);this.petDinoGroup.position.y=d+Math.abs(Math.sin(performance.now()*.008))*.14,this.petDinoGroup.rotation.y=s}if(this.shrinePickaxeGroup.visible=!this.pickaxeFound,this.nearShrinePickaxe=!1,!this.pickaxeFound&&(this.shrinePickaxeSpin.rotation.y+=o*2.2,this.shrinePickaxeSpin.position.y=1.05+Math.sin(performance.now()*.004)*.16,this.pickaxeQuestStage>=4)){let c=n.distanceTo(new P(jn.x,3,jn.z));c<4.2&&(this.nearShrinePickaxe=!0),c<2.35&&(this.pickaxeFound=!0,this.shrinePickaxeGroup.visible=!1,this.onPickaxeDiscoveredInShrine?.(new P(jn.x,4.3,jn.z)))}if(this.questBeaconGroup.visible=!this.pickaxeFound,!this.pickaxeFound){this.questBeaconGem.rotation.y+=o*2.8,this.questBeaconGem.position.y=3.5+Math.sin(performance.now()*.005)*.25;let c=this.questBeaconColumn.material;if(this.pickaxeQuestStage<4){let h=Qn[this.pickaxeQuestStage],d=this.npcs.find(f=>f.def.id===h?.npcId);d&&this.questBeaconGroup.position.set(d.pos.x,d.pos.y,d.pos.z),c.color.setHex(16771584)}else this.questBeaconGroup.position.set(os.x,os.y,os.z),c.color.setHex(5172697)}}updateKingLeoCompanion(e,t,n,s,r){if(!this.kingLeoRig)return;let o=this.kingLeoRig.root;if(r==="lion"||!this.lionCompanionActive){o.visible=!1,o.position.set(n.x-Math.cos(s)*1.65,n.y,n.z+Math.sin(s)*1.65);return}o.visible=!0;let a=o.getObjectByName("pet-label");a&&(a.visible=o.position.distanceTo(n)>3);let l=n.x-Math.cos(s)*1.85-Math.sin(s)*1.15,c=n.z+Math.sin(s)*1.85-Math.cos(s)*1.15,h=l-o.position.x,d=c-o.position.z,f=Math.hypot(h,d);if(f>26)o.position.set(l,n.y,c);else if(f>.25){let p=Math.min(1,e*6.2);o.position.x+=h*p,o.position.z+=d*p,o.rotation.y=Math.atan2(-h,-d),this.kingLeoWalkPhase+=e*Math.min(12,f*5.5)}else o.rotation.y=s,this.kingLeoWalkPhase*=.85;let m=t.getHighestSolidY(o.position.x,o.position.z),g=n.y>m+2.5?n.y:m;o.position.y+=(g-o.position.y)*Math.min(1,e*10);let E=f>.28?Math.sin(this.kingLeoWalkPhase)*.58:0;this.kingLeoRig.legs[0].rotation.x=E,this.kingLeoRig.legs[3].rotation.x=E,this.kingLeoRig.legs[1].rotation.x=-E,this.kingLeoRig.legs[2].rotation.x=-E,this.kingLeoRig.tailPivot.rotation.y=Math.sin(performance.now()*.005)*.35,this.kingLeoRig.jawPivot.rotation.x=.08+Math.abs(Math.sin(performance.now()*.003))*.08}};var uo=class{constructor(e){I(this,"position",new P(68.5,10.5,58.5));I(this,"velocity",new P(0,0,0));I(this,"yaw",0);I(this,"pitch",.05);I(this,"isGrounded",!1);I(this,"isFlying",!1);I(this,"thirdPerson",!1);I(this,"speedMultiplier",1);I(this,"armourEquipped",!1);I(this,"activeMount","none");I(this,"selectedBlock",1);I(this,"halfWidth",.3);I(this,"height",1.74);I(this,"eyeHeight",1.54);I(this,"tool","block");I(this,"equipment");I(this,"fpGroup",new fe);I(this,"fpHeldMesh");I(this,"fpArmMesh");I(this,"fpCarHoodGroup",new fe);I(this,"fpTrexHeadGroup",new fe);I(this,"fpLionHeadGroup",new fe);I(this,"atlasTexture");I(this,"avatarGroup",new fe);I(this,"humanBodyGroup",new fe);I(this,"car3dGroup",new fe);I(this,"carWheels",[]);I(this,"trex3dGroup",new fe);I(this,"trexJawPivot",new fe);I(this,"trexTailPivot",new fe);I(this,"trexLeftLeg",new fe);I(this,"trexRightLeg",new fe);I(this,"lionRig");I(this,"leftArmPivot",new fe);I(this,"rightArmPivot",new fe);I(this,"leftLegPivot",new fe);I(this,"rightLegPivot",new fe);I(this,"headGroup",new fe);I(this,"walkPhase",0);I(this,"swingTimer",0);I(this,"roarJawTimer",0);I(this,"stepSoundAccum",0);I(this,"onFootstep");I(this,"onSlimeBounce");this.atlasTexture=e;let t=new U(.16,.45,.16),n=new le({color:16054010});this.fpArmMesh=new N(t,n),this.fpArmMesh.position.set(.46,-.44,-.56),this.fpArmMesh.rotation.set(.45,-.3,-.25);let s=new N(new U(.17,.07,.17),new le({color:1917578}));s.position.y=.18,this.fpArmMesh.add(s);let r=new N(new U(.15,.12,.15),new le({color:15909531}));r.position.y=.25,this.fpArmMesh.add(r),this.fpHeldMesh=this.buildHeldBlockMesh(this.selectedBlock),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.buildFpOverlays(),this.fpGroup.add(this.fpArmMesh,this.fpHeldMesh,this.fpCarHoodGroup,this.fpTrexHeadGroup,this.fpLionHeadGroup),this.buildHarveyAvatar(),this.build3dCarAndTrex(),this.equipment=new Yr(this.fpGroup,this.humanBodyGroup,this.rightArmPivot),this.avatarGroup.visible=!1}get pickaxeEquipped(){return this.tool==="pickaxe"}set pickaxeEquipped(e){this.tool=e?"pickaxe":"block"}buildFpOverlays(){let e=new N(new U(.95,.14,.55),new le({color:1917578}));e.position.set(0,-.48,-.85);let t=new N(new U(.22,.15,.56),new le({color:16764160}));t.position.set(0,-.48,-.85);let n=new N(new ts(.13,.025,6,12),new le({color:1710618}));n.position.set(0,-.36,-.58),this.fpCarHoodGroup.add(e,t,n),this.fpCarHoodGroup.visible=!1;let s=new N(new U(.42,.26,.52),new le({color:2926655}));s.position.set(0,-.38,-.88);let r=new N(new U(.1,.08,.44),new le({color:16764160}));r.position.set(0,-.23,-.86),this.fpTrexHeadGroup.add(s,r),this.fpTrexHeadGroup.visible=!1;let o=new N(new U(.66,.24,.36),new le({color:9060104}));o.position.set(0,-.4,-.82);let a=new N(new U(.42,.2,.38),new le({color:14916644}));a.position.set(0,-.34,-.98);for(let l of[-.22,.22]){let c=new N(new U(.12,.12,.08),new le({color:14916644}));c.position.set(l,-.21,-.92),this.fpLionHeadGroup.add(c)}this.fpLionHeadGroup.add(o,a),this.fpLionHeadGroup.visible=!1}triggerDinoRoarAnim(){this.roarJawTimer=.55}setSelectedBlock(e){this.selectedBlock!==e&&(this.selectedBlock=e,this.fpGroup.remove(this.fpHeldMesh),this.fpHeldMesh.geometry.dispose(),this.fpHeldMesh=this.buildHeldBlockMesh(e),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.fpGroup.add(this.fpHeldMesh),this.triggerSwing())}triggerSwing(){this.swingTimer=.24}buildHeldBlockMesh(e){let t=ct[e]??ct[1],n=new U(.28,.28,.28),s=n.getAttribute("uv"),r=1/Ht,o=1/Is,a=.001,l=[t.tiles[1],t.tiles[1],t.tiles[0],t.tiles[2],t.tiles[1],t.tiles[1]];for(let d=0;d<6;d++){let f=l[d],m=f%Ht,g=Math.floor(f/Ht),E=m*r+a,p=(m+1)*r-a,u=1-g*o-a,x=1-(g+1)*o+a,_=d*4;s.setXY(_+0,E,u),s.setXY(_+1,p,u),s.setXY(_+2,E,x),s.setXY(_+3,p,x)}s.needsUpdate=!0;let c=new le({map:this.atlasTexture,alphaTest:.3}),h=new N(n,c);if(t.isLego){let d=new le({color:t.studColor??14886425});for(let f of[-.065,.065])for(let m of[-.065,.065]){let g=new N(new U(.065,.045,.065),d);g.position.set(f,.16,m),h.add(g)}}return h}buildHarveyAvatar(){let e=new le({color:15777429}),t=new le({color:3876372}),n=new le({color:993110}),s=new le({color:1782616}),r=new le({color:16766720}),o=new le({color:16766720}),a=new N(new U(.46,.46,.46),e);a.position.y=.23;let l=new N(new U(.48,.14,.48),t);l.position.y=.42;let c=new N(new U(.48,.32,.12),t);c.position.set(0,.28,.2);let h=new N(new U(.48,.15,.26),t);h.position.set(0,.08,-.13);let d=new N(new U(.24,.05,.05),t);d.position.set(0,.16,-.235);let f=new N(new U(.5,.08,.5),o);f.position.set(0,.51,0);let m=new He({color:1917578}),g=new N(new U(.07,.07,.02),m);g.position.set(-.1,.25,-.235);let E=g.clone();E.position.x=.1;let p=new N(new U(.14,.035,.02),new He({color:14256748}));p.position.set(0,.12,-.245),this.headGroup.add(a,l,c,h,d,f,g,E,p),this.headGroup.position.set(0,1.26,0);let u=this.createHarveyJerseyTexture(),x=[n,n,s,n,new le({map:u}),n],_=new N(new U(.46,.62,.24),x);_.position.set(0,.95,0);let b=()=>{let R=new fe,A=new N(new U(.2,.26,.2),n);A.position.y=-.13;let L=new N(new U(.21,.05,.21),r);L.position.y=-.24;let M=new N(new U(.19,.32,.19),e);return M.position.y=-.42,R.add(A,L,M),R};this.leftArmPivot=b(),this.leftArmPivot.position.set(-.34,1.24,0),this.rightArmPivot=b(),this.rightArmPivot.position.set(.34,1.24,0);let C=()=>{let R=new fe,A=new N(new U(.21,.26,.21),s);A.position.y=-.13;let L=new N(new U(.19,.26,.19),n);L.position.y=-.38;let M=new N(new U(.21,.12,.25),r);return M.position.set(0,-.58,-.02),R.add(A,L,M),R};this.leftLegPivot=C(),this.leftLegPivot.position.set(-.12,.64,0),this.rightLegPivot=C(),this.rightLegPivot.position.set(.12,.64,0),this.humanBodyGroup.add(this.headGroup,_,this.leftArmPivot,this.rightArmPivot,this.leftLegPivot,this.rightLegPivot),this.avatarGroup.add(this.humanBodyGroup)}build3dCarAndTrex(){let e=new le({color:1917578}),t=new le({color:16764160}),n=new le({color:16185596}),s=new le({color:1842204}),r=new le({color:10217727,transparent:!0,opacity:.72}),o=new N(new U(1.36,.44,2.24),e);o.position.y=.44;let a=new N(new U(.32,.46,2.26),t);a.position.y=.44;let l=new N(new U(1.16,.38,.14),r);l.position.set(0,.82,-.45),l.rotation.x=-.25;let c=new N(new U(1.42,.1,.34),t);c.position.set(0,.92,1);let h=new N(new U(.1,.28,.14),n);h.position.set(-.48,.76,.98);let d=h.clone();d.position.x=.48;let f=new N(new U(.24,.16,.08),new He({color:16774557}));f.position.set(-.44,.48,-1.13);let m=f.clone();m.position.x=.44,this.car3dGroup.add(o,a,l,c,h,d,f,m);for(let[G,W]of[[-.74,-.68],[.74,-.68],[-.74,.72],[.74,.72]]){let j=new N(new U(.26,.48,.48),s);j.position.set(G,.25,W),this.carWheels.push(j),this.car3dGroup.add(j)}this.car3dGroup.visible=!1,this.avatarGroup.add(this.car3dGroup);let g=new le({color:2926655}),E=new le({color:1997356}),p=new le({color:16764160}),u=new He({color:16777215}),x=new He({color:16771584}),_=new N(new U(1.05,.96,1.72),g);_.position.set(0,1.25,.05),_.rotation.x=-.15;for(let G=0;G<5;G++){let W=new N(new U(.16,.22,.22),p);W.position.set(0,1.82-G*.08,-.45+G*.36),this.trex3dGroup.add(W)}let b=new N(new U(.68,.78,.68),g);b.position.set(0,1.88,-.78),b.rotation.x=.25;let C=new N(new U(.76,.48,1.04),g);C.position.set(0,2.34,-1.24);let R=new N(new U(.08,.12,.12),x);R.position.set(-.39,2.42,-1.05);let A=R.clone();A.position.x=.39;let L=new N(new U(.68,.12,.88),u);L.position.set(0,2.06,-1.28);let M=new N(new U(.66,.22,.92),E);M.position.set(0,-.1,-.44),this.trexJawPivot.add(M),this.trexJawPivot.position.set(0,2.05,-.84);for(let G of[-.56,.56]){let W=new N(new U(.16,.18,.36),E);W.position.set(G,1.38,-.68),this.trex3dGroup.add(W)}let v=new N(new U(.62,.54,1.15),g);v.position.set(0,0,.55);let O=new N(new U(.38,.34,.95),E);O.position.set(0,.05,1.45),this.trexTailPivot.add(v,O),this.trexTailPivot.position.set(0,1.15,.82);let q=()=>{let G=new fe,W=new N(new U(.38,.68,.48),E);W.position.y=-.32;let j=new N(new U(.28,.56,.32),g);j.position.set(0,-.82,.06);let Z=new N(new U(.42,.18,.58),E);return Z.position.set(0,-1.08,-.06),G.add(W,j,Z),G};this.trexLeftLeg=q(),this.trexLeftLeg.position.set(-.48,1.16,.15),this.trexRightLeg=q(),this.trexRightLeg.position.set(.48,1.16,.15),this.trex3dGroup.add(_,b,C,R,A,L,this.trexJawPivot,this.trexTailPivot,this.trexLeftLeg,this.trexRightLeg),this.trex3dGroup.visible=!1,this.avatarGroup.add(this.trex3dGroup),this.lionRig=kl(!0),this.lionRig.root.visible=!1,this.avatarGroup.add(this.lionRig.root)}createHarveyJerseyTexture(){let e=document.createElement("canvas");e.width=16,e.height=20;let t=e.getContext("2d");t.fillStyle="#0F2756",t.fillRect(0,0,16,20),t.fillStyle="#FFD700",t.fillRect(0,0,16,2),t.fillRect(0,18,16,2),t.fillRect(7,5,2,10),t.fillRect(5,7,2,2),t.fillRect(5,14,6,2);let n=new Tt(e);return n.magFilter=mt,n.minFilter=mt,n.colorSpace=nt,n}update(e,t,n,s){let r=Math.min(e,.05),o=-Math.sin(this.yaw),a=-Math.cos(this.yaw),l=Math.cos(this.yaw),c=-Math.sin(this.yaw),h=l*t.moveX+o*t.moveZ,d=c*t.moveX+a*t.moveZ,f=Math.hypot(h,d);f>1&&(h/=f,d/=f);let g=(this.isFlying?11.5:this.activeMount==="car"?13.4:this.activeMount==="lion"?11.4:this.activeMount==="trex"?8.8:6.4)*this.speedMultiplier;this.velocity.x=h*g,this.velocity.z=d*g;let E=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.5),Math.floor(this.position.z))===10,p=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.28),Math.floor(this.position.z))===16;if(this.isFlying){let _=0;t.jump&&(_+=8.2),t.descend&&(_-=8.2),this.velocity.y=_}else p?(this.velocity.y=11.8,this.isGrounded=!1):E?(this.velocity.y-=9.5*r,this.velocity.y=Math.max(this.velocity.y,-3.5),t.jump&&(this.velocity.y=5.6)):(this.velocity.y-=25*r,t.jump&&this.isGrounded&&(this.velocity.y=this.activeMount==="lion"?12.6:this.activeMount==="trex"?11.4:8.9,this.isGrounded=!1));this.moveWithCollision(n,r,!this.isFlying&&f>.15),this.position.x=Math.max(1.4,Math.min(Rt-1.4,this.position.x)),this.position.z=Math.max(1.4,Math.min(wt-1.4,this.position.z)),this.position.y>128&&(this.position.y=128,this.velocity.y=Math.min(0,this.velocity.y)),this.position.y<Ft+1.1&&(this.position.y=n.getHighestSolidY(this.position.x,this.position.z)+.1,this.velocity.y=0);let u=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y-.08),Math.floor(this.position.z));(u===17||u===56)&&this.isGrounded&&!this.isFlying&&(this.velocity.y=ct[u].bounce??15.5,this.isGrounded=!1,this.onSlimeBounce?.());let x=Math.hypot(this.velocity.x,this.velocity.z);x>.4&&(this.isGrounded||this.isFlying)?(this.walkPhase+=r*x*1.65,this.isGrounded&&(this.stepSoundAccum+=r*x,this.stepSoundAccum>2.15&&(this.stepSoundAccum=0,this.onFootstep?.(this.activeMount==="trex"?3:u||1)))):this.walkPhase*=.85,this.swingTimer>0&&(this.swingTimer=Math.max(0,this.swingTimer-r)),this.roarJawTimer>0&&(this.roarJawTimer=Math.max(0,this.roarJawTimer-r)),this.syncCameraAndModels(s,n,x)}moveWithCollision(e,t,n){let s=this.velocity.y*t;this.position.y+=s,this.collides(e,this.position.x,this.position.y,this.position.z)?(this.position.y-=s,s<0&&(this.isGrounded=!0),this.velocity.y=0):s!==0&&(this.isGrounded=!1);let r=this.velocity.x*t;this.position.x+=r,this.collides(e,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(e,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.x-=r,this.velocity.x=0));let o=this.velocity.z*t;this.position.z+=o,this.collides(e,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(e,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.z-=o,this.velocity.z=0))}collides(e,t,n,s){let r=Math.floor(t-this.halfWidth),o=Math.floor(t+this.halfWidth),a=Math.floor(n),l=Math.floor(n+this.height),c=Math.floor(s-this.halfWidth),h=Math.floor(s+this.halfWidth);for(let d=a;d<=l;d++)for(let f=c;f<=h;f++)for(let m=r;m<=o;m++)if(e.isSolid(m,d,f))return!0;return!1}overlapsBlock(e,t,n){return this.position.x+this.halfWidth>e&&this.position.x-this.halfWidth<e+1&&this.position.y+this.height>t&&this.position.y<t+1&&this.position.z+this.halfWidth>n&&this.position.z-this.halfWidth<n+1}syncCameraAndModels(e,t,n){let s=this.activeMount==="trex"?1.15:this.activeMount==="lion"?.48:this.activeMount==="car"?-.15:0,r=new P(this.position.x,this.position.y+this.eyeHeight+s,this.position.z),o=this.swingTimer>0?Math.sin(this.swingTimer/.24*Math.PI):0,a=n>.3&&this.isGrounded?Math.sin(this.walkPhase)*.025:0;if(this.avatarGroup.visible=this.thirdPerson,this.avatarGroup.position.copy(this.position),this.avatarGroup.rotation.y=this.yaw,this.headGroup.rotation.x=this.pitch*.65,this.car3dGroup.visible=this.activeMount==="car",this.trex3dGroup.visible=this.activeMount==="trex",this.lionRig.root.visible=this.activeMount==="lion",this.activeMount==="car"){this.humanBodyGroup.position.set(0,-.1,.15);for(let c of this.carWheels)c.rotation.x=-this.walkPhase*1.2}else if(this.activeMount==="lion"){let c=n>.3?Math.abs(Math.sin(this.walkPhase*.9))*.09:0;this.humanBodyGroup.position.set(0,.62+c,.08),this.lionRig.root.position.y=c;let h=n>.3?Math.sin(this.walkPhase*.9)*.68:0;this.lionRig.legs[0].rotation.x=h,this.lionRig.legs[3].rotation.x=h,this.lionRig.legs[1].rotation.x=-h,this.lionRig.legs[2].rotation.x=-h,this.lionRig.tailPivot.rotation.y=Math.sin(performance.now()*.006)*.36,this.lionRig.jawPivot.rotation.x=this.roarJawTimer>0?.52:.08+Math.abs(Math.sin(this.walkPhase*.5))*.1}else if(this.activeMount==="trex"){this.humanBodyGroup.position.set(0,1.32,.12);let c=n>.3?Math.sin(this.walkPhase*.7)*.6:0;this.trexLeftLeg.rotation.x=c,this.trexRightLeg.rotation.x=-c,this.trexTailPivot.rotation.y=Math.sin(performance.now()*.005)*.28,this.trexJawPivot.rotation.x=this.roarJawTimer>0?.55:.08+Math.abs(Math.sin(this.walkPhase*.5))*.12}else this.humanBodyGroup.position.set(0,0,0);let l=this.activeMount==="none"&&n>.3?Math.sin(this.walkPhase)*.72:0;if(this.leftLegPivot.rotation.x=l,this.rightLegPivot.rotation.x=-l,this.leftArmPivot.rotation.x=-l*.8,this.rightArmPivot.rotation.x=l*.8-o*1.4,this.fpGroup.visible=!this.thirdPerson,this.equipment.update(this.tool,this.armourEquipped,e.aspect,o,a),this.fpHeldMesh.visible=this.tool==="block",this.fpCarHoodGroup.visible=this.activeMount==="car",this.fpTrexHeadGroup.visible=this.activeMount==="trex",this.fpTrexHeadGroup.position.y=Math.sin(this.walkPhase*.6)*.03,this.fpLionHeadGroup.visible=this.activeMount==="lion",this.fpLionHeadGroup.position.y=Math.abs(Math.sin(this.walkPhase*.85))*.04,this.fpHeldMesh.position.set(.44-o*.14,-.34+a-o*.1,-.62-o*.15),this.fpHeldMesh.rotation.set(.22-o*.8,-.65+o*.3,.05),this.fpArmMesh.position.set(.46,-.44+a-o*.08,-.56-o*.1),e.rotation.set(this.pitch,this.yaw,0,"YXZ"),!this.thirdPerson)e.position.set(r.x,r.y+a*1.2,r.z);else{let h=new P(0,0,-1).applyEuler(e.rotation).clone().negate(),d=this.activeMount==="trex"?5.6:this.activeMount==="car"||this.activeMount==="lion"?4.7:3.8,f=t.raycast(r,h,d);f&&f.distance>.6&&(d=Math.max(1.1,f.distance-.35)),e.position.copy(r).addScaledVector(h,d),e.position.y+=.4}}};var jh=16,Yg=-20,Xg=48,hx=Xg-Yg,Zg=8,$g=8,Hl=Zg*jh,Fl=$g*jh;var fo=60;function Qh(i){return Math.hypot(i.x-64.5,i.z-101.5)<28?new P(64.5,20.2,101.5):new P(Math.max(14,Math.min(114,Math.round(i.x+6)))+.5,13.2,Math.max(20,Math.min(110,Math.round(i.z-6)))+.5)}var po=class{constructor(e){this.identity=e;I(this,"counter",0);I(this,"sessionId");I(this,"worlds",new Map);let t=globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;this.sessionId=`${e}:${t}`}start(e,t){let n=Qh(t);this.worlds.set(e,{packet:{id:[++this.counter,this.sessionId],t:[n.x,n.y,n.z],a:0},receivedAt:performance.now()})}stop(e){let t=this.snapshot(e);!t||t.end||(t.end={at:t.a,why:"stop",by:this.identity},this.worlds.set(e,{packet:t,receivedAt:performance.now()}))}receive(e,t){let n=this.parse(t);if(!n)return;this.counter=Math.max(this.counter,n.id[0]);let s=this.snapshot(e),r=s?this.compareId(n.id,s.id):1;r<0||(r===0&&s&&(n.a=Math.max(n.a,s.a),n.t=s.t,s.end&&(!n.end||this.compareEnd(s.end,n.end)<=0)&&(n.end=s.end)),this.worlds.set(e,{packet:n,receivedAt:performance.now()}))}snapshot(e){let t=this.worlds.get(e);if(!t)return;let n=t.packet,s=Math.min(fo,n.a+Math.max(0,performance.now()-t.receivedAt)/1e3);return s>=fo&&!n.end&&(n.end={at:fo,why:"stop",by:""}),{id:[...n.id],t:[...n.t],a:s,...n.end?{end:{...n.end}}:{}}}view(e){let t=this.snapshot(e);if(!t)return;let n=o=>o<5?5.8:Math.min(10.85,8.22+(o-5)*.42),s=t.a<5?"countdown":"rising",r=n(t.a);return t.end&&(r=Math.max(5.2,n(t.end.at)-Math.max(0,t.a-t.end.at)*3.5),s=t.end.why==="stop"||r<=5.2?"idle":"victory"),{key:JSON.stringify(t.id),age:t.a,phase:s,countdown:Math.max(0,5-t.a),timeRemaining:Math.max(0,29-t.a),lavaHeight:r,trophyPos:new P(...t.t)}}update(e,t,n,s,r,o){let a=this.view(t),l=e.updateShared(a,n,s,r,o);if(a?.phase==="rising"&&l.phase==="victory"){let c=this.snapshot(t);c.end={at:a.age,why:"win",by:this.identity},this.worlds.set(t,{packet:c,receivedAt:performance.now()})}return l}compareId(e,t){return e[0]-t[0]||(e[1]<t[1]?-1:e[1]>t[1]?1:0)}compareEnd(e,t){return e.at-t.at||(e.why<t.why?-1:e.why>t.why?1:0)||(e.by<t.by?-1:e.by>t.by?1:0)}parse(e){if(!e||typeof e!="object")return;let t=e;if(!(!Array.isArray(t.id)||t.id.length!==2||!Number.isSafeInteger(t.id[0])||t.id[0]<1||typeof t.id[1]!="string"||t.id[1].length<1||t.id[1].length>200||!Array.isArray(t.t)||t.t.length!==3||!t.t.every(n=>typeof n=="number"&&Number.isFinite(n)&&Math.abs(n)<=1024)||typeof t.a!="number"||!Number.isFinite(t.a)||t.a<0||t.a>fo)&&!(t.end&&(typeof t.end!="object"||!Number.isFinite(t.end.at)||t.end.at<0||t.end.at>t.a||t.end.why!=="win"&&t.end.why!=="stop"||typeof t.end.by!="string"||t.end.by.length>200)))return{id:[...t.id],t:[...t.t],a:t.a,...t.end?{end:{...t.end}}:{}}}},mo=class{constructor(){I(this,"group",new fe);I(this,"phase","idle");I(this,"countdown",0);I(this,"timeRemaining",0);I(this,"lavaHeight",6.5);I(this,"targetLavaHeight",10.85);I(this,"lavaMesh");I(this,"lavaTex");I(this,"trophyBeacon",new fe);I(this,"trophySpinMesh");I(this,"bounceGrace",0);I(this,"lastSpokenSecond",-1);I(this,"sharedRoundKey");I(this,"onCountdownTick");I(this,"onLavaStart");I(this,"onHotToesBounce");I(this,"onVictory");this.lavaTex=this.createAnimatedLavaTexture();let e=new es(Hl,Fl,1,1);e.rotateX(-Math.PI/2);let t=new He({map:this.lavaTex,transparent:!0,opacity:.93,side:nn});this.lavaMesh=new N(e,t),this.lavaMesh.position.set(Hl/2,this.lavaHeight,Fl/2),this.lavaMesh.visible=!1,this.group.add(this.lavaMesh),this.trophySpinMesh=new N(new U(.95,.95,.95),new le({color:16766720,emissive:6702080}));let n=new N(new U(1.25,.25,1.25),new He({color:2347360}));n.position.y=-.55;let s=new N(new U(.28,18,.28),new He({color:16772693,transparent:!0,opacity:.42}));s.position.y=8,this.trophyBeacon.add(this.trophySpinMesh,n,s),this.trophyBeacon.visible=!1,this.group.add(this.trophyBeacon)}createAnimatedLavaTexture(){let e=document.createElement("canvas");e.width=32,e.height=32;let t=e.getContext("2d"),n=["#ff4800","#ff6d00","#e02f00","#ff9e00","#ffd000"];for(let r=0;r<32;r++)for(let o=0;o<32;o++)t.fillStyle=n[(o*7+r*13)%n.length],t.fillRect(o,r,1,1);t.fillStyle="#ffee66",t.fillRect(4,6,6,3),t.fillRect(18,20,7,3),t.fillRect(22,7,4,4);let s=new Tt(e);return s.wrapS=Zi,s.wrapT=Zi,s.repeat.set(36,36),s.magFilter=mt,s.minFilter=mt,s.colorSpace=nt,s}startRound(e){this.phase="countdown",this.countdown=5,this.timeRemaining=24,this.lavaHeight=5.8,this.bounceGrace=0,this.lastSpokenSecond=6,this.lavaMesh.visible=!0,this.lavaMesh.position.y=this.lavaHeight,this.trophyBeacon.position.copy(Qh(e)),this.trophyBeacon.visible=!0}stopRound(){this.phase="idle",this.lavaMesh.visible=!1,this.trophyBeacon.visible=!1}updateShared(e,t,n,s,r){let o=Math.max(0,Math.min(t,.05)),a=this.phase;if(e?.key!==this.sharedRoundKey&&(this.sharedRoundKey=e?.key,this.bounceGrace=0,this.lastSpokenSecond=6),this.phase=e?.phase??"idle",this.countdown=e?.countdown??0,this.timeRemaining=e?.timeRemaining??0,this.lavaHeight=e?.lavaHeight??5.8,e&&this.trophyBeacon.position.copy(e.trophyPos),this.lavaMesh.visible=this.phase!=="idle",this.trophyBeacon.visible=this.phase==="countdown"||this.phase==="rising",this.lavaMesh.position.y=this.lavaHeight,this.bounceGrace=Math.max(0,this.bounceGrace-o),this.phase!=="idle"&&(this.lavaTex.offset.x=(this.lavaTex.offset.x+o*.18)%1,this.lavaTex.offset.y=(this.lavaTex.offset.y+o*.12)%1,this.trophySpinMesh.rotation.y+=o*2.4,this.trophySpinMesh.position.y=Math.sin(performance.now()*.004)*.22),this.phase==="countdown"){r();let l=Math.ceil(this.countdown);l<this.lastSpokenSecond&&l>=1&&(this.lastSpokenSecond=l,this.onCountdownTick?.(l))}else this.phase==="rising"&&(r(),a!=="rising"&&this.onLavaStart?.(),this.lavaMesh.position.y+=Math.sin((e?.age??0)*5)*.06,n.distanceTo(this.trophyBeacon.position)<2.2?this.triggerWin():n.y<this.lavaHeight-.05&&this.bounceGrace<=0?(this.bounceGrace=1.6,s.y=15.6,n.y=this.lavaHeight+.45,this.onHotToesBounce?.()):this.timeRemaining<=0&&n.y>=this.lavaHeight-.1&&this.triggerWin());return{phase:this.phase,countdown:Math.max(0,Math.ceil(this.countdown)),timeRemaining:Math.max(0,Math.ceil(this.timeRemaining)),lavaHeight:this.lavaHeight,playerSafe:n.y>=this.lavaHeight,trophyPos:this.trophyBeacon.position}}update(e,t,n,s){let r=Math.min(e,.05);if(this.phase!=="idle"&&(this.lavaTex.offset.x=(this.lavaTex.offset.x+r*.18)%1,this.lavaTex.offset.y=(this.lavaTex.offset.y+r*.12)%1,this.trophySpinMesh.rotation.y+=r*2.4,this.trophySpinMesh.position.y=Math.sin(performance.now()*.004)*.22),this.bounceGrace>0&&(this.bounceGrace-=r),this.phase==="countdown"){s(),this.countdown-=r;let o=Math.ceil(this.countdown);o<this.lastSpokenSecond&&o>=1&&(this.lastSpokenSecond=o,this.onCountdownTick?.(o)),this.countdown<=0&&(this.phase="rising",this.lavaHeight=8.22,this.lavaMesh.position.y=this.lavaHeight,this.onLavaStart?.())}else this.phase==="rising"?(s(),this.timeRemaining-=r,this.lavaHeight=Math.min(this.targetLavaHeight,this.lavaHeight+r*.42),this.lavaMesh.position.y=this.lavaHeight+Math.sin(performance.now()*.005)*.06,t.distanceTo(this.trophyBeacon.position)<2.2?this.triggerWin():t.y<this.lavaHeight-.05&&this.bounceGrace<=0?(this.bounceGrace=1.6,n.y=15.6,t.y=this.lavaHeight+.45,this.onHotToesBounce?.()):this.timeRemaining<=0&&(t.y>=this.lavaHeight-.1?this.triggerWin():this.timeRemaining=4)):this.phase==="victory"&&(this.lavaHeight-=r*3.5,this.lavaMesh.position.y=this.lavaHeight,this.lavaHeight<=5.2&&this.stopRound());return{phase:this.phase,countdown:Math.max(0,Math.ceil(this.countdown)),timeRemaining:Math.max(0,Math.ceil(this.timeRemaining)),lavaHeight:this.lavaHeight,playerSafe:t.y>=this.lavaHeight,trophyPos:this.trophyBeacon.position}}triggerWin(){this.phase="victory",this.trophyBeacon.visible=!1,this.onVictory?.()}};var ed=[{id:"leeds-cup",name:"Leeds Trophy Cup",emoji:"\u{1F3C6}",description:"Build Harvey #9 a golden Leeds United cup!",steps:[{dx:0,dy:0,dz:0,block:31},{dx:-1,dy:0,dz:0,block:31},{dx:1,dy:0,dz:0,block:31},{dx:0,dy:1,dz:0,block:32},{dx:0,dy:2,dz:0,block:32},{dx:-1,dy:2,dz:0,block:32},{dx:1,dy:2,dz:0,block:32},{dx:-2,dy:3,dz:0,block:35},{dx:-1,dy:3,dz:0,block:13},{dx:0,dy:3,dz:0,block:29},{dx:1,dy:3,dz:0,block:13},{dx:2,dy:3,dz:0,block:35}]},{id:"lava-tower",name:"Lava Escape Tower",emoji:"\u{1F5FC}",description:"Climb above the lava and bounce at the top!",steps:[{dx:0,dy:0,dz:0,block:30},{dx:1,dy:0,dz:0,block:30},{dx:1,dy:1,dz:0,block:32},{dx:1,dy:1,dz:1,block:32},{dx:1,dy:2,dz:1,block:31},{dx:0,dy:2,dz:1,block:31},{dx:0,dy:3,dz:1,block:34},{dx:0,dy:3,dz:0,block:34},{dx:0,dy:4,dz:0,block:33},{dx:1,dy:4,dz:0,block:17}]},{id:"mini-goal",name:"Backyard Football Goal",emoji:"\u{1F945}",description:"Build a real working goal anywhere!",steps:[{dx:-2,dy:0,dz:0,block:35},{dx:-2,dy:1,dz:0,block:35},{dx:-2,dy:2,dz:0,block:35},{dx:2,dy:0,dz:0,block:35},{dx:2,dy:1,dz:0,block:35},{dx:2,dy:2,dz:0,block:35},{dx:-1,dy:2,dz:0,block:35},{dx:0,dy:2,dz:0,block:35},{dx:1,dy:2,dz:0,block:35},{dx:-1,dy:0,dz:-1,block:24},{dx:0,dy:0,dz:-1,block:24},{dx:1,dy:0,dz:-1,block:24},{dx:-1,dy:1,dz:-1,block:24},{dx:0,dy:1,dz:-1,block:24},{dx:1,dy:1,dz:-1,block:24}]},{id:"lego-rocket",name:"LEGO Space Rocket",emoji:"\u{1F680}",description:"Red, White and Orange LEGO Moon Rocket!",steps:[{dx:-1,dy:0,dz:0,block:30},{dx:1,dy:0,dz:0,block:30},{dx:0,dy:0,dz:-1,block:30},{dx:0,dy:0,dz:1,block:30},{dx:0,dy:0,dz:0,block:34},{dx:0,dy:1,dz:0,block:35},{dx:0,dy:2,dz:0,block:35},{dx:0,dy:3,dz:0,block:31},{dx:0,dy:4,dz:0,block:30},{dx:0,dy:5,dz:0,block:18}]},{id:"king-crown",name:"Harvey's King Crown",emoji:"\u{1F451}",description:"Giant Yellow LEGO & Diamond Crown!",steps:[{dx:-2,dy:0,dz:0,block:32},{dx:-1,dy:0,dz:0,block:32},{dx:0,dy:0,dz:0,block:32},{dx:1,dy:0,dz:0,block:32},{dx:2,dy:0,dz:0,block:32},{dx:-2,dy:1,dz:0,block:14},{dx:-1,dy:1,dz:0,block:32},{dx:0,dy:1,dz:0,block:14},{dx:1,dy:1,dz:0,block:32},{dx:2,dy:1,dz:0,block:14},{dx:-2,dy:2,dz:0,block:32},{dx:0,dy:2,dz:0,block:13},{dx:2,dy:2,dz:0,block:32}]}],go=class{constructor(){I(this,"group",new fe);I(this,"activeBlueprint",null);I(this,"stepIndex",0);I(this,"origin",new P);I(this,"ghostMesh");I(this,"wireMesh");I(this,"onStepPlaced");I(this,"onBlueprintCompleted");let e=new U(1.03,1.03,1.03);this.ghostMesh=new N(e,new He({color:5177233,transparent:!0,opacity:.45,depthWrite:!1})),this.wireMesh=new Yn(new Xn(e),new Cn({color:16777215})),this.ghostMesh.add(this.wireMesh),this.ghostMesh.visible=!1,this.group.add(this.ghostMesh)}startBlueprint(e,t,n,s){this.activeBlueprint=e,this.stepIndex=0;let r=Math.round(t.x-Math.sin(n)*3.4),o=Math.round(t.z-Math.cos(n)*3.4),a=s.getHighestSolidY(r,o);return this.origin.set(r,a,o),this.syncGhost(),e.steps[0].block}cancel(){this.activeBlueprint=null,this.ghostMesh.visible=!1}getCurrentTarget(){if(!this.activeBlueprint||this.stepIndex>=this.activeBlueprint.steps.length)return null;let e=this.activeBlueprint.steps[this.stepIndex];return{x:this.origin.x+e.dx,y:this.origin.y+e.dy,z:this.origin.z+e.dz,block:e.block}}snapNextStep(e){let t=this.getCurrentTarget();if(!t||!this.activeBlueprint)return null;e.setBlock(t.x,t.y,t.z,t.block,!0);let n=new P(t.x+.5,t.y+.5,t.z+.5);if(this.stepIndex++,this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,t.block,n),this.stepIndex>=this.activeBlueprint.steps.length){let s=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(s,this.origin.clone().add(new P(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}checkManualPlacement(e,t,n){let s=this.getCurrentTarget();if(!s||!this.activeBlueprint)return null;if(s.x===e&&s.y===t&&s.z===n){this.stepIndex++;let r=new P(e+.5,t+.5,n+.5);if(this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,s.block,r),this.stepIndex>=this.activeBlueprint.steps.length){let o=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(o,this.origin.clone().add(new P(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}return s.block}syncGhost(){let e=this.getCurrentTarget();if(!e){this.ghostMesh.visible=!1;return}this.ghostMesh.visible=!0,this.ghostMesh.position.set(e.x+.5,e.y+.5,e.z+.5)}update(){if(this.ghostMesh.visible){let e=this.ghostMesh.material;e.opacity=.34+Math.sin(performance.now()*.007)*.16}}};var xo=[{id:"blaster",emoji:"\u{1F52B}",label:"LEGO BLASTER",color:"#e32619"},{id:"lightning",emoji:"\u26A1",label:"THOR HAMMER",color:"#f5b700"},{id:"jetpack",emoji:"\u{1F680}",label:"TURBO JETPACK",color:"#1d428a"},{id:"grapple",emoji:"\u{1F578}\uFE0F",label:"SLIME GRAPPLE",color:"#23d160"}];var Eo=class{constructor(){I(this,"group",new fe);I(this,"jetpackActive",!1);I(this,"iceBridgeActive",!1);I(this,"potionStage","normal");I(this,"petsActive",!1);I(this,"slimeWaveActive",!1);I(this,"slimes",[]);I(this,"slimesRemaining",0);I(this,"projectiles",[]);I(this,"beams",[]);I(this,"petMeshes",[]);I(this,"portalSignSprites",[]);I(this,"portalCooldown",.45);I(this,"nextSlimeId",1);I(this,"wandShotCounter",0);I(this,"onSpawnParticles");I(this,"onSlimePopped");I(this,"onSlimeWaveCleared");I(this,"onSlimeBoingPlayer");I(this,"onEnterPortal");I(this,"onBlockChanged");I(this,"onHitTntBlock");this.buildPetSquad()}syncPortalSignForWorld(e){for(let n of this.portalSignSprites)this.group.remove(n),n.material.map?.dispose(),n.material.dispose();this.portalSignSprites=[];let t=(n,s,r,o,a)=>{let l=document.createElement("canvas");l.width=512,l.height=128;let c=l.getContext("2d");c.fillStyle=s,c.strokeStyle="#FFD700",c.lineWidth=10,c.beginPath(),c.roundRect(12,12,488,104,24),c.fill(),c.stroke(),c.fillStyle="#FFFFFF",c.font='900 34px "Trebuchet MS", Arial, sans-serif',c.textAlign="center",c.textBaseline="middle",c.fillText(n,256,64);let h=new Tt(l);h.colorSpace=nt;let d=new an(new on({map:h,transparent:!0}));d.scale.set(5.6,1.4,1),d.position.set(r,o,a),this.group.add(d),this.portalSignSprites.push(d)};if(e==="christmas")t("\u26BD HARVEY'S STADIUM PORTAL","rgba(29, 66, 138, 0.94)",50.5,17.2,65.5),t("\u{1F451} ROSIE'S CASTLE PORTAL","rgba(186, 38, 128, 0.94)",78.5,17.2,65.5);else{let n=e==="rosie"||e==="frozen"||e==="rainbow",s=n?_i:yi;t(s.label,n?"rgba(29, 66, 138, 0.92)":"rgba(186, 38, 128, 0.92)",s.x,17.2,s.z+.5),t(as.label,"rgba(180, 22, 36, 0.95)",as.x,-6.6,as.z+.5)}this.portalCooldown=Math.max(this.portalCooldown,.45)}buildPetSquad(){let e=[{body:16761570,accent:16766720,ears:"unicorn"},{body:15247432,accent:7028249,ears:"puppy"},{body:16777215,accent:16752334,ears:"bunny"}];for(let t of e){let n=new fe,s=new le({color:t.body}),r=new le({color:t.accent}),o=new He({color:1973028}),a=new N(new U(.38,.32,.56),s);a.position.y=.32;let l=new N(new U(.32,.28,.32),s);l.position.set(0,.52,-.26);let c=new N(new U(.05,.05,.03),o);c.position.set(-.09,.54,-.43);let h=c.clone();if(h.position.x=.09,t.ears==="unicorn"){let f=new N(new U(.06,.2,.06),r);f.position.set(0,.72,-.32),n.add(f)}else if(t.ears==="bunny"){let f=new N(new U(.08,.24,.06),r);f.position.set(-.08,.74,-.24);let m=f.clone();m.position.x=.08,n.add(f,m)}else{let f=new N(new U(.08,.14,.1),r);f.position.set(-.16,.54,-.24);let m=f.clone();m.position.x=.16,n.add(f,m)}for(let[f,m]of[[-.12,-.18],[.12,-.18],[-.12,.18],[.12,.18]]){let g=new N(new U(.1,.2,.1),s);g.position.set(f,.1,m),n.add(g)}let d=new N(new U(.1,.14,.14),r);d.position.set(0,.42,.32),n.add(a,l,c,h,d),n.visible=!1,this.group.add(n),this.petMeshes.push(n)}}startSlimeWave(e,t){this.stopSlimeWave(),this.slimeWaveActive=!0;let n=[6871115,16735416,3716863,16764928,10639871,3073691,16743209,6087142];for(let s=0;s<8;s++){let r=s/8*Math.PI*2,o=6.5+s%2*3,a=Math.max(8,Math.min(120,e.x+Math.cos(r)*o)),l=Math.max(18,Math.min(116,e.z+Math.sin(r)*o)),c=t.getHighestSolidY(a,l)+.6,h=new fe,d=n[s%n.length],f=new N(new U(1.05,1.05,1.05),new le({color:d,transparent:!0,opacity:.82}));f.position.y=.52;let m=new N(new U(.62,.62,.62),new le({color:d}));m.position.y=.52;let g=new He({color:16777215}),E=new He({color:1118481});for(let x of[-.22,.22]){let _=new N(new U(.22,.22,.06),g);_.position.set(x,.66,-.52);let b=new N(new U(.11,.11,.08),E);b.position.set(x,.65,-.53),h.add(_,b)}let p=new N(new U(.24,.09,.06),E);p.position.set(0,.36,-.52),h.add(f,m,p);let u=new N(new U(1.32,1.32,1.32),new le({color:10217727,transparent:!0,opacity:.62,emissive:2254472}));u.position.y=.64,u.visible=!1,h.add(u),h.position.set(a,c,l),this.group.add(h),this.slimes.push({id:this.nextSlimeId++,group:h,iceShell:u,pos:new P(a,c,l),vel:new P,color:d,frozen:!1,hopTimer:.3+s%4*.25})}this.slimesRemaining=this.slimes.length}clearProjectiles(){for(let e of this.projectiles)this.group.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.projectiles.length=0;for(let e of this.beams)this.group.remove(e.mesh);this.beams.length=0}stopSlimeWave(){this.slimeWaveActive=!1;for(let e of this.slimes)this.group.remove(e.group);this.slimes=[],this.slimesRemaining=0}usePower(e,t,n,s,r,o){switch(e){case"blaster":{let a=[[30,14886425],[32,16240919],[31,22440],[33,2664261],[34,16743168]],[l,c]=a[Math.floor(Math.random()*a.length)],h=new N(new U(.36,.36,.36),new le({color:c})),d=t.clone().addScaledVector(n,.8);return h.position.copy(d),this.group.add(h),this.projectiles.push({kind:"lego",mesh:h,pos:d,vel:n.clone().normalize().multiplyScalar(29),life:1.6,blockId:l}),"\u{1F52B} LEGO BRICK BLASTER!"}case"lightning":{let a=o.raycast(t,n,22,!0),l=a?new P(a.x+.5,a.y+1,a.z+.5):t.clone().addScaledVector(n,8);this.spawnLightningBolt(l);for(let c=this.slimes.length-1;c>=0;c--)this.slimes[c].pos.distanceTo(l)<6.2&&this.popSlimeAtIndex(c,!1);if(a)for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let d=a.x+h,f=a.y,m=a.z+c,g=o.getBlock(d,f,m);f>1&&ct[g]?.breakable&&!ct[g]?.requiresDiamondPickaxe&&o.setBlock(d,f,m,0,!0)&&this.onBlockChanged?.(d,f,m,0)}return this.onSpawnParticles?.(l,[16771584,6551023,16777215,1917578],38,9.5),"\u26A1 THOR LIGHTNING SMASH!"}case"jetpack":return this.jetpackActive=!this.jetpackActive,this.jetpackActive&&(r.y=11.5),this.jetpackActive?"\u{1F680} TURBO JETPACK ON! HOLD JUMP TO ROCKET!":"\u{1F680} JETPACK OFF";case"grapple":{let a=o.raycast(t,n,32,!1);if(!a)return r.x=n.x*16,r.z=n.z*16,r.y=Math.max(10,n.y*16+7),"\u{1F578}\uFE0F SUPER LEAP!";let l=new P(a.x+.5,a.y+1.25,a.z+.5);return this.spawnBeamLine(t,l,3800938,.35),s.set(l.x,Math.max(l.y,o.getHighestSolidY(l.x,l.z)+.2),l.z),r.set(0,5.5,0),o.inBounds(a.x,a.y+1,a.z)&&o.getBlock(a.x,a.y+1,a.z)===0&&(o.setBlock(a.x,a.y+1,a.z,17,!0),this.onBlockChanged?.(a.x,a.y+1,a.z,17),s.y=a.y+2.2),this.onSpawnParticles?.(l,[6871115,16777215,16771584],22,6),"\u{1F578}\uFE0F SLIME GRAPPLE ZIP!"}case"starwand":{let a=new N(new mi(.32,0),new He({color:16737996})),l=t.clone().addScaledVector(n,.8);return a.position.copy(l),this.group.add(a),this.projectiles.push({kind:"star",mesh:a,pos:l,vel:n.clone().normalize().multiplyScalar(27),life:1.7,blockId:41}),"\u{1FA84} RAINBOW STAR WAND! \u2728"}case"freezeray":{this.iceBridgeActive=!0;let a=new N(new mi(.3,0),new He({color:7399679})),l=t.clone().addScaledVector(n,.8);return a.position.copy(l),this.group.add(a),this.projectiles.push({kind:"freeze",mesh:a,pos:l,vel:n.clone().normalize().multiplyScalar(28),life:1.6,blockId:50}),"\u2744\uFE0F ELSA FREEZE-RAY & ICE BRIDGE!"}case"potion":return this.potionStage=this.potionStage==="normal"?"giant":this.potionStage==="giant"?"fairy":"normal",this.onSpawnParticles?.(s,[16737971,12021503,16766720,6551023],28,6.5),this.potionStage==="giant"?"\u{1F9EA} GIANT PRINCESS POTION!":this.potionStage==="fairy"?"\u{1F9EA} SUPER FAIRY SPEED POTION!":"\u{1F9EA} NORMAL SIZE!";case"pets":{this.petsActive=!this.petsActive;for(let a of this.petMeshes)a.visible=this.petsActive,a.position.copy(s);return this.petsActive&&this.onSpawnParticles?.(s,[16745921,16766720,16777215],24,5.5),this.petsActive?"\u{1F43E} ROYAL PET PARADE HERE!":"\u{1F43E} PETS RESTING!"}}}spawnRemoteEffect(e,t,n){e==="lightning"?(this.spawnLightningBolt(n),this.onSpawnParticles?.(n,[16771584,6551023,16777215],24,7.5)):e==="grapple"?this.spawnBeamLine(t,n,3800938,.35):e==="freezeray"?(this.spawnBeamLine(t,n,7399679,.32),this.onSpawnParticles?.(n,[10217727,16777215],18,5)):(this.spawnBeamLine(t,n,16737996,.28),this.onSpawnParticles?.(n,[16737971,16766720,6551023],18,5))}spawnLightningBolt(e){let t=new fe,n=new He({color:16773197}),s=new He({color:8451583});for(let r=0;r<7;r++){let o=new N(new U(.38,3.6,.38),r%2===0?n:s);o.position.set(e.x+(r%2===0?.25:-.25),e.y+r*3.2+1.5,e.z),o.rotation.z=r%2===0?.16:-.16,t.add(o)}this.group.add(t),this.beams.push({mesh:t,life:.32})}spawnBeamLine(e,t,n,s){let r=e.distanceTo(t),o=e.clone().add(t).multiplyScalar(.5),a=new N(new U(.14,.14,r),new He({color:n}));a.position.copy(o),a.lookAt(t),this.group.add(a),this.beams.push({mesh:a,life:s})}popSlimeAtIndex(e,t){let n=this.slimes[e];if(!n)return;let s=n.pos.clone();this.group.remove(n.group),this.slimes.splice(e,1),this.slimesRemaining=this.slimes.length;let r=t?[10217727,16777215,5172697,16766720]:[n.color,16766720,16777215,16737971];this.onSpawnParticles?.(s.add(new P(0,.6,0)),r,34,8.2),this.onSlimePopped?.(this.slimesRemaining,8,s,t),this.slimeWaveActive&&this.slimes.length===0&&(this.slimeWaveActive=!1,this.onSlimeWaveCleared?.(s))}update(e,t,n,s,r,o){let a=Math.min(e,.05);if(this.portalCooldown>0)this.portalCooldown-=a;else{let l=null;for(let c of[.25,.9,1.5]){for(let h of[-.42,0,.42]){for(let d of[-.42,0,.42]){let f=t.getBlock(Math.floor(n.x+h),Math.floor(n.y+c),Math.floor(n.z+d));if(f===61){l="rosie";break}if(f===62){l="harvey";break}if(f===74){l="christmas";break}}if(l)break}if(l)break}if(l){this.portalCooldown=2.6,this.onEnterPortal?.(l);return}}if(this.jetpackActive&&o&&(s.y=Math.min(11.5,s.y+38*a),Math.random()<.65&&this.onSpawnParticles?.(n.clone().add(new P(0,.2,0)),[16737792,16764160,1917578],2,2.8)),this.iceBridgeActive){let l=Math.floor(n.x-Math.sin(r)*.85),c=Math.floor(n.z-Math.cos(r)*.85),h=Math.floor(n.y-.15);for(let[d,f]of[[Math.floor(n.x),Math.floor(n.z)],[l,c]])t.getBlock(d,h,f)===10&&(t.setBlock(d,h,f,50,!0),this.onBlockChanged?.(d,h,f,50))}for(let l=this.projectiles.length-1;l>=0;l--){let c=this.projectiles[l];if(c.life-=a,c.pos.addScaledVector(c.vel,a),c.mesh.position.copy(c.pos),c.mesh.rotation.x+=a*10,c.mesh.rotation.y+=a*12,Math.random()<.55){let p=c.kind==="freeze"?[10217727,16777215]:c.kind==="star"?[16737971,16766720,6551023]:[16766720,16777215];this.onSpawnParticles?.(c.pos,p,1,1.5)}let h=!1;for(let p=this.slimes.length-1;p>=0;p--){let u=this.slimes[p];if(c.pos.distanceTo(u.pos.clone().add(new P(0,.55,0)))<1.65){h=!0,c.kind==="freeze"&&!u.frozen?(u.frozen=!0,u.iceShell.visible=!0,u.vel.set(0,0,0),this.onSpawnParticles?.(u.pos,[10217727,16777215],20,5)):this.popSlimeAtIndex(p,u.frozen);break}}let d=Math.floor(c.pos.x),f=Math.floor(c.pos.y),m=Math.floor(c.pos.z),g=t.getBlock(d,f,m),E=!h&&t.inBounds(d,f,m)&&(ct[g]?.solid||c.kind==="freeze"&&g===10);if(h||E||c.life<=0){if(E&&g===20)this.onHitTntBlock?.(d,f,m);else if(E){if(c.kind==="lego"){let p=c.pos.clone().addScaledVector(c.vel,-a*1.2),u=Math.floor(p.x),x=Math.floor(p.y),_=Math.floor(p.z);t.inBounds(u,x,_)&&t.getBlock(u,x,_)===0&&(t.setBlock(u,x,_,c.blockId,!0),this.onBlockChanged?.(u,x,_,c.blockId)),this.onSpawnParticles?.(c.pos,[14886425,16240919,22440],12,4.5)}else if(c.kind==="star"){if(this.wandShotCounter++,this.wandShotCounter%3===0&&(g===1||g===38)&&t.inBounds(d,f+5,m)){for(let p=1;p<=3;p++)t.setBlock(d,f+p,m,54,!0),this.onBlockChanged?.(d,f+p,m,54);for(let p=-1;p<=1;p++)for(let u=-1;u<=1;u++)t.setBlock(d+p,f+4,m+u,55,!0),this.onBlockChanged?.(d+p,f+4,m+u,55)}else if(ct[g]?.breakable&&f>1){let p=this.wandShotCounter%2===0?13:41;t.setBlock(d,f,m,p,!0),this.onBlockChanged?.(d,f,m,p)}this.onSpawnParticles?.(c.pos,[16737971,16766720,6551023,16777215],18,5.5)}else if(c.kind==="freeze"){for(let p=-1;p<=1;p++)for(let u=-1;u<=1;u++){let x=t.getBlock(d+u,f,m+p);if(x===10||x===1||x===38){let _=x===10?50:47;t.setBlock(d+u,f,m+p,_,!0),this.onBlockChanged?.(d+u,f,m+p,_)}}this.onSpawnParticles?.(c.pos,[10217727,16777215,5172697],18,5.5)}}this.group.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),this.projectiles.splice(l,1)}}for(let l=this.beams.length-1;l>=0;l--)this.beams[l].life-=a,this.beams[l].life<=0&&(this.group.remove(this.beams[l].mesh),this.beams.splice(l,1));for(let l of this.slimes){if(l.frozen){l.group.position.copy(l.pos);continue}l.vel.y-=20*a,l.hopTimer-=a;let c=t.getHighestSolidY(l.pos.x,l.pos.z);if(l.pos.y<=c+.02&&(l.pos.y=c,l.vel.y=0,l.vel.x*=.8,l.vel.z*=.8,l.hopTimer<=0)){l.hopTimer=.85+Math.random()*.7;let d=new P(n.x-l.pos.x,0,n.z-l.pos.z);d.lengthSq()>.1&&d.normalize(),l.vel.x=d.x*3.4,l.vel.z=d.z*3.4,l.vel.y=7.6,l.group.rotation.y=Math.atan2(-d.x,-d.z)}l.pos.x=Math.max(6,Math.min(122,l.pos.x+l.vel.x*a)),l.pos.z=Math.max(18,Math.min(118,l.pos.z+l.vel.z*a)),l.pos.y+=l.vel.y*a,l.pos.y<c&&(l.pos.y=c);let h=l.vel.y>1?1.18:l.pos.y<=c+.05?.86:1;if(l.group.scale.set(1/Math.sqrt(h),h,1/Math.sqrt(h)),l.group.position.copy(l.pos),l.pos.distanceTo(n)<1.25){let d=n.clone().sub(l.pos).setY(0).normalize();s.y=Math.max(s.y,9.5),l.vel.x=-d.x*5,l.vel.z=-d.z*5,l.vel.y=5,this.onSlimeBoingPlayer?.()}}if(this.petsActive){let l=performance.now()*.008;this.petMeshes.forEach((c,h)=>{c.visible=!0;let d=1.6+h*1.15,f=(h-1)*.75,m=n.x+Math.sin(r)*d+Math.cos(r)*f,g=n.z+Math.cos(r)*d-Math.sin(r)*f;c.position.x+=(m-c.position.x)*Math.min(1,a*5.5),c.position.z+=(g-c.position.z)*Math.min(1,a*5.5);let E=t.getHighestSolidY(c.position.x,c.position.z);c.position.y=E+Math.abs(Math.sin(l+h*1.5))*.16,c.rotation.y=r})}}};var ei=typeof location<"u"&&location.origin==="https://schofield90.github.io"&&/^\/(harvey|rosie|daddy)craft\/(index\.html)?$/.test(location.pathname),Kt=ei&&history.state?.familyPlay===!0,Jg=Kt&&history.state?.manual===!0;Kt&&history.replaceState(null,"");function Ps(i=!1){history.replaceState({familyPlay:!0,manual:i},""),location.reload()}var Ul=ei?"family-pair-v2:"+location.pathname.split("/")[1]:"",jg=ei?location.pathname.split("/")[1].replace(/craft$/,""):"";function Gl(){try{localStorage.removeItem(Ul)}catch{}}function td(i){if(!i||!Number.isSafeInteger(i.until)||i.until<=Date.now()||typeof i.token!="string"||!/^[a-f0-9]{64}$/.test(i.token)||typeof i.host!="string"||!/^([0-9]{1,3}\.){3}[0-9]{1,3}:4177$/.test(i.host))return!1;let e=i.host.split(":")[0].split(".").map(t=>t.padStart(3,"0")).join("");return id(e+"000000")?.host===i.host}function Qg(){try{let i=JSON.parse(localStorage.getItem(Ul)||"null");if(td(i))return{host:i.host,token:i.token,until:i.until}}catch{}}function nd(i,e,t){let n={host:i,token:e,until:t};if(!(!ei||!td(n))){try{localStorage.setItem(Ul,JSON.stringify(n))}catch{}return n}}function eE(i,e){if(!confirm("Forget this game on this browser? Your solo world will stay saved."))return;Gl(),e.disabled=!0,e.textContent="Forgetting\u2026";let t,n=()=>{t&&(t.onclose=null),t?.close(),location.reload()},s=window.setTimeout(n,3e3);try{t=new WebSocket("ws://"+i.host+"/pages-v1/"+jg),t.onopen=()=>t.send(JSON.stringify({token:i.token,forget:!0})),t.onclose=()=>{clearTimeout(s),location.reload()}}catch{clearTimeout(s),location.reload()}}function id(i){let e=i.replace(/[\s-]/g,"");if(!/^\d{8,9}$/.test(e)&&!/^\d{18}$/.test(e))return;let t=e.slice(0,-6),n=t.length===12?t.match(/.{3}/g).map(Number):[192,168,1,Number(t)];if(n.some(o=>o>255)||n[3]===0||n[3]===255)return;let[s,r]=n;if(!(s!==10&&!(s===192&&r===168)&&!(s===172&&r>=16&&r<=31)))return{host:n.join(".")+":4177",pin:e.slice(-6)}}function sd(i){if(!ei)return;let e=Qg();if(!Kt){let s=document.getElementById("btn-play-main"),r=document.createElement("div");r.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:10px;";let o=document.createElement("button");if(o.id="play-together",o.className="mc-btn mc-btn-green mc-btn-hero",o.textContent="\u{1F44B} PLAY TOGETHER",o.onclick=()=>Ps(),s.textContent="\u25B6 PLAY SOLO",s.before(r),r.append(s,o),e){let a=document.createElement("button");a.id="forget-pairing",a.className="mc-btn",a.style.cssText="grid-column:1/-1;font-size:13px;padding:6px",a.textContent="Forget this device",a.onclick=()=>eE(e,a),r.append(a)}return}if(e&&!Jg){window.setTimeout(()=>i(e),0);return}let t=document.createElement("div");t.id="family-code",t.style.cssText="position:fixed;inset:0;z-index:99998;display:grid;place-items:center;background:#10253be8;overflow:auto;touch-action:pan-y;color:white;text-align:center;font:700 16px system-ui;padding:10px",t.innerHTML=`<form style="width:min(94vw,430px);display:grid;gap:12px;padding:16px">
    <label for="join-digits" style="font-size:24px;color:#ffda62;font-weight:900">Play together</label>
    <div id="join-message" role="status">Enter the full Family Play code from the Mac. Allow local network access if asked.</div>
    <input id="join-digits" inputmode="numeric" autocomplete="off" type="text" aria-label="Family Play code" maxlength="21" required placeholder="Family Play code"
      style="width:100%;min-width:0;font:800 24px system-ui;text-align:center;padding:10px;border-radius:8px;border:3px solid #ffd700;color:#15294a;background:white;user-select:text;-webkit-user-select:text">
    <button class="mc-btn mc-btn-green" type="submit">JOIN GAME</button>
    <button class="mc-btn" id="cancel-join" type="button">Back to solo</button>
  </form>`,document.body.append(t);let n=t.querySelector("input");t.querySelector("#cancel-join").onclick=()=>location.reload(),t.querySelector("form").onsubmit=s=>{s.preventDefault();let r=id(n.value);if(!r){document.getElementById("join-message").textContent="Use the longer Family Play code from the Mac. Include the digits before the six-digit PIN.";return}n.value="",n.blur(),t.remove(),i(r)}}var yo=[{id:"first-goal",title:"First Goal!",emoji:"\u26BD",desc:"Score your first goal for Leeds!",check:i=>i.goalsScored>=1},{id:"hat-trick",title:"Hat-Trick Hero!",emoji:"\u{1F3A9}",desc:"Score 3 goals!",check:i=>i.goalsScored>=3},{id:"leeds-9",title:"Leeds #9 Legend!",emoji:"\u{1F3C6}",desc:"Score 10 goals!",check:i=>i.goalsScored>=10},{id:"lava-1",title:"Lava Survivor!",emoji:"\u{1F525}",desc:"Win a game of The Floor Is Lava!",check:i=>i.lavaWins>=1},{id:"lava-3",title:"Lava King!",emoji:"\u{1F30B}",desc:"Win 3 rounds of The Floor Is Lava!",check:i=>i.lavaWins>=3},{id:"lego-15",title:"LEGO Builder!",emoji:"\u{1F9F1}",desc:"Snap 15 LEGO bricks!",check:i=>i.legoPlaced>=15},{id:"lego-set",title:"Master LEGO Set!",emoji:"\u{1F680}",desc:"Finish a Guided LEGO Set!",check:i=>i.setsCompleted>=1},{id:"miner-20",title:"Master Miner!",emoji:"\u26CF\uFE0F",desc:"Smash 20 blocks!",check:i=>i.blocksBroken>=20},{id:"architect-50",title:"Architect Harvey!",emoji:"\u{1F3F0}",desc:"Build 50 blocks!",check:i=>i.blocksPlaced>=50},{id:"bouncer",title:"Super Slime Bouncer!",emoji:"\u{1F7E2}",desc:"Bounce 8 times on Slime Pads!",check:i=>i.slimeBounces>=8},{id:"sky-flyer",title:"Cloud Explorer!",emoji:"\u{1FABD}",desc:"Fly high up into the clouds!",check:i=>i.flewHigh},{id:"diamond-pickaxe",title:"Diamond Pickaxe Finder!",emoji:"\u{1F48E}",desc:"Finish the 4-Quest Chain and find the Diamond Pickaxe!",check:i=>i.pickaxeFound},{id:"deep-miner",title:"Deep Cave Explorer!",emoji:"\u{1F9B4}",desc:"Mine 5 Deep Ores or Dinosaur Fossils underground!",check:i=>i.oresMined>=5},{id:"king-harvey",title:"King of HarveyCraft!",emoji:"\u{1F451}",desc:"Win 6 Trophies to unlock the Golden Football!",check:i=>i.unlockedTrophies.length>=6}],rd=(Kt?"family:":"")+"daddycraft_stats_v1",zl=(Kt?"family:":"")+"daddycraft_world_v1_";function od(){let i={goalsScored:0,lavaWins:0,legoPlaced:0,setsCompleted:0,blocksPlaced:0,blocksBroken:0,oresMined:0,slimeBounces:0,flewHigh:!1,questStars:10,pickaxeQuestStage:4,pickaxeFound:!0,pickaxeEquipped:!0,discoveredXmas:!0,forge:{coal:6,ironOre:4,goldOre:4,emeraldGem:2,diamondGem:2,dinoFossil:2,ironBar:6,goldBar:4,emeraldBar:2,diamondBar:2},unlockedRewards:["lion","pickaxe","car","trex","armour","pet_dino"],armourEquipped:!1,unlockedTrophies:[],goldenBallEnabled:!1,soundEnabled:!0,musicEnabled:!0,voiceEnabled:!0,sunsetMode:!1};try{let e=localStorage.getItem(rd);return e?{...i,...JSON.parse(e)}:i}catch{return i}}function At(i){try{localStorage.setItem(rd,JSON.stringify(i))}catch{}}function ad(i){let e=[];for(let t of yo)!i.unlockedTrophies.includes(t.id)&&t.check(i)&&(i.unlockedTrophies.push(t.id),e.push(t),t.id==="king-harvey"&&(i.goldenBallEnabled=!0));return e.length>0&&At(i),e}function ld(i,e){try{let t=localStorage.getItem(zl+i);return t?JSON.parse(t):{preset:e,deltas:[]}}catch{return{preset:e,deltas:[]}}}function cd(i,e){try{localStorage.setItem(zl+i,JSON.stringify(e))}catch{}}function hd(i){try{localStorage.removeItem(zl+i)}catch{}}function Vl(i){return i==="daddy"?"\u{1F451} Daddy's World":i==="lego"?"Brick Park":i==="stadium"?"Stadium":i==="frozen"?"Ice Palace":i==="rainbow"?"Rainbow World":i==="christmas"?"\u{1F384} Secret Xmas World":i==="rosie"?"\u{1F451} Rosie's Castle":"\u26BD Harvey's World"}function Wl(i){return i==="daddy"?{emoji:"\u{1F9D4}\u200D\u2642\uFE0F",name:"Daddy"}:i==="rosie"?{emoji:"\u{1F451}",name:"Rosie"}:{emoji:"\u26BD",name:"Harvey"}}var _o=class{constructor(e){I(this,"group",new fe);I(this,"uid",`${Math.random().toString(36).slice(2,9)}`);I(this,"myIdentity");I(this,"rounds");I(this,"tool","block");I(this,"armour",!1);I(this,"connection");I(this,"connectedOnce",!1);I(this,"localFamily",Kt||!!document.querySelector('meta[name="family-host"]'));I(this,"socket");I(this,"ready",!1);I(this,"playing",!1);I(this,"stopped",!1);I(this,"retry");I(this,"lastReply",0);I(this,"pending",0);I(this,"interrupted",!1);I(this,"terrain",new Map);I(this,"changes",new Map);I(this,"onSnapshot");I(this,"onCells");I(this,"remotes",new Map);I(this,"seenEventKeys",new Set);I(this,"seenEventQueue",[]);I(this,"outSeq",0);I(this,"stateSendAccum",0);I(this,"lastPresenceKey","");I(this,"onRemoteTnt");I(this,"onRemoteBall");I(this,"onRemotePower");I(this,"onRemoteWave");I(this,"onPresenceChanged");this.myIdentity=e,this.rounds=new po(e),sd(t=>{this.connection=t,document.getElementById("btn-play-main").click()}),this.localFamily&&(window.addEventListener("pagehide",()=>this.disconnect()),window.addEventListener("pageshow",()=>this.connect()),document.addEventListener("visibilitychange",()=>{document.hidden?this.disconnect():this.connect()}),window.setInterval(()=>{this.socket&&performance.now()-this.lastReply>13e3&&(this.disconnect(),Kt&&!this.connectedOnce?(this.stopped=!0,this.showStatus("The Mac did not respond. Check Wi-Fi and local network access.")):this.connect())},3e3))}savingLabel(){let e=document.getElementById("family-saving")??document.createElement("div");e.id="family-saving",e.style.cssText="position:fixed;left:50%;top:16%;transform:translateX(-50%);pointer-events:none;z-index:9998;background:#10253b;color:white;border-radius:6px;padding:5px;font:bold 13px system-ui;",this.pending?(e.textContent="Saving\u2026",document.body.append(e)):e.remove()}setPlaying(e){this.playing=e,this.localFamily&&(e?this.connect():(this.disconnect(),Kt&&location.reload()))}showStatus(e){if(document.getElementById("family-status")?.remove(),!e)return;let t=document.createElement("div");t.id="family-status",t.style.cssText="position:fixed;inset:0;z-index:99999;background:#10253bef;color:white;display:grid;align-content:center;justify-items:center;text-align:center;padding:24px;font:bold 20px system-ui;",t.textContent=e;let n=document.createElement("a");if(n.href="/",n.style.cssText="margin-top:24px;padding:14px;background:white;color:#10253b;border-radius:8px;",n.textContent="Choose a player",Kt){if(n.href=location.pathname,n.textContent="Back to title",this.stopped){let s=document.createElement("button");s.className="mc-btn mc-btn-green",s.style.marginTop="18px",s.textContent="Enter code again",s.onclick=()=>Ps(!0),t.append(s)}if(this.stopped&&this.connection){let s=document.createElement("a");s.href="http://"+this.connection.host+"/",s.style.cssText="margin-top:20px;color:#ffdf6c;",s.textContent="Open the Mac on home Wi-Fi instead",s.referrerPolicy="no-referrer",t.append(s)}}t.append(n),document.body.append(t)}removePeer(e){let t=this.remotes.get(e);t&&(this.group.remove(t.root),this.remotes.delete(e),t.root.traverse(n=>{if(n instanceof N&&n.geometry.dispose(),n instanceof N||n instanceof an)for(let s of[n.material].flat())"map"in s&&s.map instanceof kt&&s.map.dispose(),s.dispose()}))}disconnect(){clearTimeout(this.retry),this.flush();let e=this.socket;this.socket=void 0,e?.close(),this.interrupted||(this.interrupted=this.pending>0),this.pending=0,this.savingLabel(),this.ready=!1;for(let t of this.remotes.keys())this.removePeer(t);this.stopped||this.showStatus()}connect(){if(this.socket||!this.playing||this.stopped||document.hidden)return;clearTimeout(this.retry),this.showStatus("Connecting to the family Mac\u2026 Keep it awake on the same Wi-Fi."),this.lastReply=performance.now();let e=this.connection;if(Kt&&!e){this.stopped=!0,this.showStatus("Enter a family code to connect.");return}let t;try{t=new WebSocket("ws://"+(e?.host??location.host)+(e?"/pages-v1/":"/family-v1/")+this.myIdentity)}catch{this.stopped=!0,this.showStatus("This browser cannot connect directly to the Mac. Check local network permissions with a parent.");return}e&&(t.onopen=()=>{t===this.socket&&t.send(JSON.stringify("token"in e?{token:e.token}:{pin:e.pin}))}),this.socket=t,t.onmessage=n=>{if(t!==this.socket)return;this.lastReply=performance.now();let s=JSON.parse(n.data);if(s.type==="paired"&&e&&"pin"in e){let r=nd(e.host,s.token,s.until);r&&(this.connection=r);return}if(s.type==="snapshot"){e&&"pin"in e&&t.send(JSON.stringify({type:"remember"})),this.terrain.clear();for(let[r,o]of Object.entries(s.worlds))this.terrain.set(r,new Map(o));if(this.onSnapshot?.(),this.ready=!0,this.connectedOnce=!0,this.showStatus(),this.interrupted){this.interrupted=!1;let r=document.createElement("div");r.style.cssText="position:fixed;left:10%;top:20%;width:80%;padding:14px;z-index:9999;pointer-events:none;background:#10253b;color:white;text-align:center;font:bold 16px system-ui;",r.textContent="Back online. Check your last blocks. They may not have saved.",document.body.append(r),window.setTimeout(()=>r.remove(),5e3)}}else if(s.type==="saved")this.pending=Math.max(0,this.pending-1),this.savingLabel();else if(s.type==="cells"){let r=this.terrain.get(s.worldId)??new Map;for(let[o,a]of s.cells)r.set(o,a);this.terrain.set(s.worldId,r),this.onCells?.(s.worldId,s.cells)}else s.type==="left"?this.removePeer(s.uid):s.type!=="pulse"&&this.handlePacket(s)},t.onclose=n=>{if(t===this.socket){if(this.disconnect(),Kt&&(n.code===4003||n.code===4008||!this.connectedOnce)){if(this.stopped=!0,n.code===4003&&e&&"token"in e){Gl(),this.showStatus("Pair this browser again with the Family Play code from your Mac.");return}this.showStatus(n.code===4003?"Check the Family Play code on the Mac.":n.code===4008?"Too many tries. Wait a minute before entering the code again.":"Cannot reach the Mac. Check the code, Wi-Fi and local network permission. Some browsers block this connection.");return}if(n.code===4009||n.code===4010){this.stopped=!0,this.showStatus(n.code===4009?"This player is on another screen.":"The Mac could not save. Check the Mac before playing again.");return}this.showStatus("Play paused. Reconnecting to the family Mac\u2026"),this.retry=window.setTimeout(()=>this.connect(),1500)}}}get paused(){return this.localFamily&&this.playing&&!this.ready}getDiagnostics(){return{anyConnected:this.ready,localFamily:this.localFamily}}savedCells(e){return Array.from(this.terrain.get(e)?.entries()??[])}recordCell(e,t,n){if(!this.ready)return;this.changes.size||queueMicrotask(()=>this.flush());let s=this.changes.get(e)??new Map;s.set(t,n),this.changes.set(e,s)}flush(){for(let[e,t]of this.changes){let n=Array.from(t);for(let s=0;s<n.length;s+=2048)this.pending++,this.savingLabel(),this.send({type:"cells",worldId:e,cells:n.slice(s,s+2048)})}this.changes.clear()}send(e){this.ready&&this.socket?.readyState===WebSocket.OPEN&&this.socket.send(JSON.stringify(e))}broadcast(e){e.seq=++this.outSeq,this.send(e)}sendTntExplosion(e,t,n,s,r=2.6){this.broadcast({type:"tnt",uid:this.uid,worldId:e,x:t,y:n,z:s,radius:r})}sendBallSync(e,t,n){this.broadcast({type:"ball",uid:this.uid,worldId:e,x:t.x,y:t.y,z:t.z,vx:n.x,vy:n.y,vz:n.z})}sendPowerEffect(e,t,n,s){this.broadcast({type:"power",uid:this.uid,worldId:e,power:t,ox:n.x,oy:n.y,oz:n.z,tx:s.x,ty:s.y,tz:s.z})}sendWave(e,t){this.broadcast({type:"wave",uid:this.uid,identity:this.myIdentity,worldId:e,x:t.x,y:t.y,z:t.z})}handlePacket(e){if(!(!e||e.uid===this.uid)){if(e.type==="state"){let t=this.remotes.get(e.uid);if(t||(t=this.createRemoteSiblingAvatar(e.uid,e.identity),this.remotes.set(e.uid,t),this.group.add(t.root)),e.seq&&e.seq<t.lastStateSeq)return;e.seq&&(t.lastStateSeq=e.seq),e.lava&&this.rounds.receive(e.worldId,e.lava),t.gear.suit.visible=e.armour===!0,Kr(t.gear.tools,e.tool==="axe"||e.tool==="pickaxe"?e.tool:"block"),t.worldId=e.worldId,t.targetPos.set(e.x,e.y,e.z),t.root.position.lengthSq()<.01&&t.root.position.copy(t.targetPos),t.targetYaw=e.yaw,t.moving=e.moving,t.ridingUnicorn=e.ridingUnicorn,t.ridingLion=!!e.ridingLion,t.hasLionCompanion=!!e.hasLionCompanion,t.hasBunnyCompanion=!!e.hasBunnyCompanion,t.scale=e.scale||(e.identity==="daddy"?1.12:1),t.lastSeen=performance.now();return}if(e.seq){let t=`${e.uid}:${e.type}:${e.seq}`;if(this.seenEventKeys.has(t))return;if(this.seenEventKeys.add(t),this.seenEventQueue.push(t),this.seenEventQueue.length>220){let n=this.seenEventQueue.shift();n&&this.seenEventKeys.delete(n)}}e.type==="tnt"?this.onRemoteTnt?.(e.worldId,e.x,e.y,e.z,e.radius):e.type==="ball"?this.onRemoteBall?.(e.worldId,new P(e.x,e.y,e.z),new P(e.vx,e.vy,e.vz)):e.type==="power"?this.onRemotePower?.(e.worldId,e.power,new P(e.ox,e.oy,e.oz),new P(e.tx,e.ty,e.tz)):e.type==="wave"&&this.onRemoteWave?.(e.worldId,e.identity,new P(e.x,e.y,e.z))}}getAllOnlineFamily(){let e=new Map;for(let t of this.remotes.values()){let n=t.identity!==this.myIdentity?t.identity:t.uid,s=e.get(n);(!s||t.lastSeen>s.lastSeen)&&e.set(n,t)}return Array.from(e.values()).map(t=>{let n=Wl(t.identity);return{uid:t.uid,identity:t.identity,displayName:n.name,emoji:n.emoji,worldId:t.worldId,worldLabel:Vl(t.worldId),pos:t.targetPos.clone(),yaw:t.targetYaw}})}getPrimarySibling(){let e=this.getAllOnlineFamily();return e.length===0?null:e.find(t=>t.identity!==this.myIdentity)??e[0]}getMemberByIdentity(e){return this.getAllOnlineFamily().find(t=>t.identity===e)??null}update(e,t,n,s,r,o,a,l=1,c=!1,h=!1,d=!1){let f=Math.min(e,.05);this.stateSendAccum+=f,this.stateSendAccum>=.09&&(this.stateSendAccum=0,this.broadcast({type:"state",tool:this.tool,armour:this.armour,lava:this.rounds.snapshot(t),uid:this.uid,identity:this.myIdentity,worldId:t,x:Number(n.x.toFixed(2)),y:Number(n.y.toFixed(2)),z:Number(n.z.toFixed(2)),yaw:Number(s.toFixed(3)),pitch:Number(r.toFixed(3)),moving:o,ridingUnicorn:a,ridingLion:c,hasLionCompanion:h,hasBunnyCompanion:d,scale:l}));let m=performance.now(),g=new Map;for(let u of this.remotes.values()){if(u.identity===this.myIdentity)continue;let x=g.get(u.identity);(!x||u.lastSeen>x.lastSeen)&&g.set(u.identity,u)}for(let[u,x]of Array.from(this.remotes.entries())){if(m-x.lastSeen>7e3){this.removePeer(u);continue}let b=(x.identity===this.myIdentity||g.get(x.identity)===x)&&x.worldId===t;if(x.root.visible=b,!b)continue;x.root.position.distanceTo(x.targetPos)>30?x.root.position.copy(x.targetPos):x.root.position.lerp(x.targetPos,Math.min(1,f*14)),x.root.rotation.y=x.targetYaw,x.root.scale.setScalar(x.scale);let C=x.root.position.distanceTo(n),R=Math.min(5.4,Math.max(1.25,1.1+C*.15));x.tagSprite.scale.set(R,R*.25,1);let A=x.beaconBeam.material;if(A.opacity=C<5.5?.1:Math.min(.46,.15+(C-5.5)*.015),x.unicornMount.visible=x.ridingUnicorn,x.lionMount.visible=!x.ridingUnicorn&&x.ridingLion,x.companionLion.visible=!x.ridingLion&&x.hasLionCompanion&&C>3,x.companionBunny.visible=x.hasBunnyCompanion,x.companionBunny.position.y=x.hasBunnyCompanion?Math.abs(Math.sin(m*.009))*.32:0,x.bodyGroup.position.y=x.ridingUnicorn?.58:x.ridingLion?.62:0,x.ridingUnicorn){let L=Math.sin(m*.012)*.45;x.leftWing.rotation.z=L,x.rightWing.rotation.z=-L}if(x.moving&&!x.ridingUnicorn&&!x.ridingLion){x.walkPhase+=f*10;let L=Math.sin(x.walkPhase)*.7;x.leftLeg.rotation.x=L,x.rightLeg.rotation.x=-L,x.leftArm.rotation.x=-L*.8,x.rightArm.rotation.x=L*.8}else x.leftLeg.rotation.x*=.8,x.rightLeg.rotation.x*=.8,x.leftArm.rotation.x*=.8,x.rightArm.rotation.x*=.8}let E=this.getAllOnlineFamily(),p=E.length===0?`offline:${this.getDiagnostics().anyConnected?"ready":"wait"}`:E.map(u=>`${u.identity}:${u.worldId}`).sort().join("|");p!==this.lastPresenceKey&&(this.lastPresenceKey=p,this.onPresenceChanged?.(E))}createRemoteSiblingAvatar(e,t){let n=new fe,s=new fe,r=new fe,o=t==="rosie",a=t==="daddy",l=new le({color:16107168}),c=new le({color:o?13208139:a?3876372:6044704}),h=new le({color:o?16744121:a?1256540:16185596}),d=new le({color:o?8378623:a?2242639:1917578}),f=new le({color:16766720}),m=new N(new U(.46,.46,.46),l);m.position.set(0,1.48,0);let g=new N(new U(.48,.16,.48),c);g.position.set(0,1.66,0);let E=new He({color:1917578}),p=new N(new U(.07,.07,.03),E);p.position.set(-.1,1.5,-.23);let u=p.clone();if(u.position.x=.1,s.add(m,g,p,u),o){let Oe=new N(new U(.48,.52,.14),c);Oe.position.set(0,1.4,.2);let Ue=new N(new U(.36,.12,.36),f);Ue.position.set(0,1.76,0);let B=new N(new U(.56,.38,.38),h);B.position.set(0,.56,0),s.add(Oe,Ue,B)}else if(a){let Oe=new N(new U(.47,.17,.47),c);Oe.position.set(0,1.33,-.01);let Ue=new N(new U(.38,.11,.38),f);Ue.position.set(0,1.78,0);let B=new N(new U(.47,.1,.25),f);B.position.set(0,1.1,0),s.add(Oe,Ue,B)}let x=new N(new U(.46,.6,.24),h);x.position.set(0,.96,0),s.add(x);let _=(Oe,Ue)=>{let B=new fe,yt=new N(new U(.2,.28,.2),Oe);yt.position.y=-.14;let Ge=new N(new U(.19,.28,.19),Ue);return Ge.position.y=-.42,B.add(yt,Ge),B},b=_(o?d:h,l);b.position.set(-.33,1.24,0);let C=_(o?d:h,l);C.position.set(.33,1.24,0);let R=_(d,f);R.position.set(-.12,.62,0);let A=_(d,f);A.position.set(.12,.62,0),s.add(b,C,R,A);let L=o?16737996:a?5172697:16764160,M=new N(new U(.32,24,.32),new He({color:L,transparent:!0,opacity:.32,depthWrite:!1}));M.position.set(0,14.5,0),n.add(M);let v=document.createElement("canvas");v.width=420,v.height=104;let O=v.getContext("2d");O.fillStyle=o?"rgba(196, 36, 130, 0.95)":a?"rgba(15, 92, 110, 0.95)":"rgba(29, 66, 138, 0.95)",O.strokeStyle="#FFD700",O.lineWidth=9,O.beginPath(),O.roundRect(8,8,404,88,22),O.fill(),O.stroke(),O.fillStyle="#FFFFFF",O.font='900 34px "Trebuchet MS", Arial, sans-serif',O.textAlign="center",O.textBaseline="middle";let q=o?"\u{1F451} PRINCESS ROSIE":a?"\u{1F9D4}\u200D\u2642\uFE0F DADDY #1":"\u26BD HARVEY #9";O.fillText(q,210,52);let G=new Tt(v);G.colorSpace=nt;let W=new on({map:G,transparent:!0,depthTest:!1,depthWrite:!1}),j=new an(W);j.renderOrder=12,j.scale.set(2.6,.65,1),j.position.set(0,2.38,0),s.add(j);let Z=new le({color:16777215}),re=new N(new U(.6,.54,1.18),Z);re.position.set(0,.7,0);let X=new N(new U(.36,.32,.46),Z);X.position.set(0,1.28,-.68);let ce=new N(new U(.08,.34,.08),f);ce.position.set(0,1.54,-.78);let de=new fe,ve=new N(new U(.62,.09,.4),Z);ve.position.x=-.31,de.add(ve),de.position.set(-.28,.94,0);let Be=new fe,je=new N(new U(.62,.09,.4),Z);je.position.x=.31,Be.add(je),Be.position.set(.28,.94,0),r.add(re,X,ce,de,Be),r.visible=!1;let J=()=>{let Oe=new fe,Ue=new le({color:14916644}),B=new le({color:8206856}),yt=new le({color:16244904}),Ge=new N(new U(.76,.66,1.44),Ue);Ge.position.set(0,.76,.05);let Ke=new N(new U(1.04,1.02,.72),B);Ke.position.set(0,1.12,-.64);let Le=new N(new U(.6,.54,.6),Ue);Le.position.set(0,1.14,-.96);let at=new N(new U(.4,.22,.3),yt);at.position.set(0,1.04,-1.32);for(let[Ce,w]of[[-.24,-.45],[.24,-.45],[-.24,.52],[.24,.52]]){let S=new N(new U(.22,.56,.22),Ue);S.position.set(Ce,.28,w),Oe.add(S)}return Oe.add(Ge,Ke,Le,at),Oe},se=J();se.visible=!1;let xe=J();xe.position.set(-1.55,0,1.65),xe.visible=!1;let ie=new fe,Re=new le({color:16754377}),Pe=new N(new U(.46,.4,.66),Z);Pe.position.set(0,.34,0);let Ie=new N(new U(.42,.36,.4),Z);Ie.position.set(0,.62,-.32);for(let Oe of[-.12,.12]){let Ue=new N(new U(.12,.4,.08),Z);Ue.position.set(Oe,1,-.3);let B=new N(new U(.06,.3,.04),Re);B.position.set(Oe,1,-.34),ie.add(Ue,B)}let ot=new N(new U(.16,.09,.12),f);return ot.position.set(0,.86,-.32),ie.add(Pe,Ie,ot),ie.position.set(1.4,0,1.25),ie.visible=!1,n.add(r,se,xe,ie,s),{uid:e,identity:t,worldId:"harvey",targetPos:new P,targetYaw:0,moving:!1,ridingUnicorn:!1,ridingLion:!1,hasLionCompanion:!1,hasBunnyCompanion:!1,scale:a?1.12:1,lastSeen:performance.now(),lastStateSeq:0,root:n,unicornMount:r,lionMount:se,companionLion:xe,companionBunny:ie,beaconBeam:M,tagSprite:j,bodyGroup:s,leftLeg:R,rightLeg:A,leftArm:b,rightArm:C,gear:Dl(s,C),leftWing:de,rightWing:Be,walkPhase:0}}};function dd(i,e,t,n,s){i.innerHTML="";let r=e.getDiagnostics(),o=e.getAllOnlineFamily(),a=document.createElement("div"),l=r.anyConnected?"#165b33":r.localFamily?"#2c3e59":"#8a2520";if(a.style.cssText=`background:${l};color:#fff;border:2px solid #ffd700;padding:10px 14px;border-radius:8px;font-weight:900;font-size:14px;`,r.anyConnected)a.textContent=`\u{1F7E2} FAMILY CO-OP CONNECTED! (${o.length+1} Family Device${o.length===0?"":"s"} Active)`;else if(r.localFamily)a.textContent="\u23F3 Connecting to Family Co-Op over Wi-Fi...";else if(a.textContent=ei?"You are playing solo. Save and join the family?":"Solo game. Open the family link shown on the Mac to play together.",ei){let E=document.createElement("button");E.className="mc-btn mc-btn-green",E.textContent="Play together",E.onclick=()=>Ps(),a.append(E)}i.appendChild(a);let c=document.createElement("div");c.className="cards-grid",c.style.marginTop="10px";let h=["daddy","harvey","rosie"];for(let E of h){let p=Wl(E),u=document.createElement("div");if(u.className="lego-card",E===e.myIdentity){u.innerHTML=`
        <div class="lego-card-title">${p.emoji} ${p.name} (YOU!)</div>
        <div class="lego-card-desc">\u{1F7E2} Playing in <strong>${Vl(t)}</strong></div>
      `,c.appendChild(u);continue}let x=o.find(_=>_.identity===E);if(x){u.innerHTML=`
        <div class="lego-card-title">${p.emoji} ${p.name} &bull; <span style="color:#1b8a3d;">\u{1F7E2} ONLINE!</span></div>
        <div class="lego-card-desc">Currently in <strong>${x.worldLabel}</strong></div>
      `;let _=document.createElement("button");_.className="mc-btn mc-btn-green",_.textContent=`\u{1F300} WARP RIGHT TO ${p.name.toUpperCase()}! \u{1F44B}`,_.addEventListener("click",()=>{let b=e.getMemberByIdentity(E);b&&s.onJoinMember(b)}),u.appendChild(_)}else u.innerHTML=`
        <div class="lego-card-title">${p.emoji} ${p.name}</div>
        <div class="lego-card-desc">\u26AA Offline (tap Play on the family link)</div>
      `;c.appendChild(u)}i.appendChild(c);let d=t==="christmas"||o.some(E=>E.worldId==="christmas"),f=n||d,m=document.createElement("div");m.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;";let g=(E,p,u)=>{let x=document.createElement("button");x.className=`mc-btn ${u}`,x.style.flex="1",x.textContent=p,x.addEventListener("click",()=>s.onTravelWorld(E)),m.appendChild(x)};if(g("harvey","\u26BD Harvey's World","mc-btn-leeds"),g("rosie","\u{1F451} Rosie's Castle","mc-btn-portal"),g("daddy","\u{1F451} Daddy's World","mc-btn-leeds"),f)g("christmas","\u{1F384} Secret Christmas World!","mc-btn-green");else{let E=document.createElement("div");E.style.cssText="flex:1 1 100%;background:#1e293b;color:#ffd700;padding:8px 12px;border-radius:6px;font-weight:900;font-size:13px;text-align:center;",E.textContent="\u{1F384} SECRET MYSTERY: Dig deep down into the Underground Caves to discover a hidden Christmas Portal!",m.appendChild(E)}i.appendChild(m)}var ud=["Daddy #1 Ready!","Play Live with Harvey & Rosie!","Dig Deep to the Secret Xmas Cave!","Smelt Ores into Bars!","Watch Out: Real Explosive TNT!","Marching On Together!"],ql=class{constructor(){I(this,"renderer");I(this,"scene",new Ts);I(this,"camera");I(this,"materialGuide");I(this,"fpScene",new Ts);I(this,"fpCamera",new Ot(65,1,.05,10));I(this,"world");I(this,"player");I(this,"football",new ao);I(this,"mobs",new lo);I(this,"lavaMode",new mo);I(this,"legoBuilder",new go);I(this,"powers",new Eo);I(this,"npcs",new co);I(this,"multiplayer",new _o("daddy"));I(this,"sound",new Xr);I(this,"stats",od());I(this,"hotbar",[...Kh]);I(this,"selectedSlot",0);I(this,"activePower","blaster");I(this,"activeSlotId","harvey");I(this,"isPlaying",!1);I(this,"worldGeneration",0);I(this,"pickaxeQuestBarActive",!1);I(this,"currentHit",null);I(this,"fps",60);I(this,"iconUrls");I(this,"highlightBox");I(this,"skyDay",new Fe(7322367));I(this,"skyRosie",new Fe(8966911));I(this,"skySunset",new Fe(1780050));I(this,"ambientLight");I(this,"dirLight");I(this,"input",{moveX:0,moveZ:0,jump:!1,descend:!1});I(this,"keyState",new Set);I(this,"activeDpadDirs",new Map);I(this,"bannerTimeout",null);I(this,"autoSaveAccum",0);I(this,"fluidAccum",0);I(this,"panoramaAngle",0);I(this,"frameCounter",0);I(this,"fpsTimer",0);let e=document.getElementById("voxel-canvas");this.renderer=new Cr({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.autoClear=!1,this.renderer.outputColorSpace=nt,this.camera=new Ot(72,window.innerWidth/window.innerHeight,.1,190),this.fpCamera.aspect=window.innerWidth/window.innerHeight,this.fpCamera.updateProjectionMatrix(),this.scene.background=this.skyDay.clone(),this.scene.fog=new Kn(9160959,58,128),this.ambientLight=new As(16777215,.88),this.dirLight=new Rs(16774622,.85),this.dirLight.position.set(45,80,35),this.scene.add(this.ambientLight,this.dirLight),this.fpScene.add(new As(16777215,.9));let t=new Rs(16774880,.75);t.position.set(2,4,3),this.fpScene.add(t);let n=Yh();this.iconUrls=n.iconDataUrls,this.world=new to(n.texture),this.player=new uo(n.texture),this.fpScene.add(this.player.fpGroup),this.stats.forge=Wr(this.stats.forge),this.materialGuide=new zr(this.player,this.world,this.scene,()=>this.openForgeModal()),this.scene.add(this.world.group,this.player.avatarGroup,this.football.group,this.mobs.group,this.lavaMode.group,this.legoBuilder.group,this.powers.group,this.npcs.group,this.npcs.companionGroup,this.multiplayer.group);let s=new Xn(new U(1.015,1.015,1.015));this.highlightBox=new Yn(s,new Cn({color:1118481})),this.highlightBox.visible=!1,this.scene.add(this.highlightBox),this.applySavedAudioAndTheme(),this.loadSlot("daddy"),this.wireCallbacks(),this.setupUI(),this.setupControls(),this.multiplayer.localFamily&&(document.getElementById("btn-reset-world")?.remove(),this.world.simulateFluids=!1,this.world.onRecordedCell=(r,o)=>this.multiplayer.recordCell(this.activeSlotId,r,o),this.multiplayer.onSnapshot=()=>{this.beginWorldChange(),Bl(this.world,this.activeSlotId),this.world.applyDeltas(this.multiplayer.savedCells(this.activeSlotId)),this.world.rebuildDirtyChunks(64);let r=this.player.position;this.player.collides(this.world,r.x,r.y,r.z)&&(r.y=this.world.getHighestSolidY(r.x,r.z)+.15,this.player.velocity.set(0,0,0))},this.multiplayer.onCells=(r,o)=>{if(r===this.activeSlotId)for(let[a,l]of o)this.world.setBlock(a%128,Math.floor(a/16384)-20,Math.floor(a/128)%128,l,!1),this.world.userDeltas.set(a,l)}),window.addEventListener("pagehide",()=>{this.isPlaying&&this.saveCurrentWorld()}),window.addEventListener("resize",()=>this.onResize())}applySavedAudioAndTheme(){this.sound.soundEnabled=this.stats.soundEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,this.football.setGoldenMode(this.stats.goldenBallEnabled),this.player.armourEquipped=!!this.stats.armourEquipped,this.player.pickaxeEquipped=!!(this.stats.pickaxeFound&&this.stats.pickaxeEquipped),!this.player.pickaxeEquipped&&this.stats.axeEquipped&&(this.player.tool="axe"),this.npcs.petDinoActive=(this.stats.unlockedRewards||[]).includes("pet_dino"),this.npcs.pickaxeQuestStage=this.stats.pickaxeQuestStage||0,this.npcs.pickaxeFound=!!this.stats.pickaxeFound,this.pickaxeQuestBarActive=(this.stats.pickaxeQuestStage||0)>0&&!this.stats.pickaxeFound,this.applySkyTheme()}getForge(){return this.stats.forge?typeof this.stats.forge.ironBar!="number"&&Object.assign(this.stats.forge,Wr(this.stats.forge)):this.stats.forge=Wr(),this.stats.forge}applySkyTheme(){this.activeSlotId==="christmas"?(this.scene.background=new Fe(2308974),this.scene.fog=new Kn(3824540,55,130),this.ambientLight.intensity=.92):this.stats.sunsetMode?(this.scene.background=this.skySunset.clone(),this.scene.fog=new Kn(1780050,52,122),this.ambientLight.intensity=.7):this.activeSlotId==="rosie"?(this.scene.background=this.skyRosie.clone(),this.scene.fog=new Kn(10936831,58,128),this.ambientLight.intensity=.94):(this.scene.background=this.skyDay.clone(),this.scene.fog=new Kn(9160959,58,128),this.ambientLight.intensity=.92)}beginWorldChange(){this.materialGuide.cancel(),this.worldGeneration++,this.powers.clearProjectiles(),this.currentHit=null,this.highlightBox.visible=!1}loadSlot(e,t){this.beginWorldChange(),this.player.velocity.set(0,0,0),this.activeSlotId=e,this.lavaMode.stopRound(),this.powers.stopSlimeWave(),document.getElementById("lava-hud")?.classList.add("hidden"),document.getElementById("slime-hud")?.classList.add("hidden"),this.legoBuilder.cancel(),Bl(this.world,e);let n=ld(e,e);this.world.applyDeltas(this.multiplayer.localFamily?this.multiplayer.savedCells(e):n.deltas),!this.multiplayer.localFamily&&n.fluids&&Array.isArray(n.fluids.active)&&Array.isArray(n.fluids.levels)&&this.world.restoreFluidState(n.fluids),!this.multiplayer.localFamily&&e==="harvey"&&(this.stats.pickaxeQuestStage||0)>=4&&Nl(this.world,!1),this.world.rebuildDirtyChunks(64),this.powers.syncPortalSignForWorld(e),this.applySkyTheme(),this.renderWarpBar(),this.syncPickaxeQuestBar(),this.syncPickaxeActionButton();let s=document.getElementById("btn-portal-switch");if(s&&(s.textContent=e==="rosie"||e==="christmas"?"\u{1F300} Harvey's World":"\u{1F300} Rosie's Castle"),this.mobs.keeperEnabled=e==="harvey"||e==="daddy"||e==="stadium",this.npcs.setWorldVisibility(e==="harvey"),t){let o=!this.player.collides(this.world,t.x,t.y+.12,t.z)?t.y+.12:Math.max(t.y,this.world.getHighestSolidY(t.x,t.z)+.15);this.player.position.set(t.x,o,t.z),this.player.yaw=t.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0)}else if(n.player)this.player.position.set(n.player.x,n.player.y,n.player.z),this.player.yaw=n.player.yaw,this.player.pitch=n.player.pitch;else{let r=e==="christmas"?ro:e==="rosie"?oo:so;this.warpTo(r[0].id,!1)}e==="rosie"||e==="christmas"?this.football.summonInFrontOfPlayer(this.player.position,this.player.yaw,this.world):this.football.resetToCentreSpot(),this.syncCoopPillLabel()}computeFaceToFaceSpot(e){let n=["harvey","rosie","daddy"].filter(o=>o!==e.identity)[0]===this.multiplayer.myIdentity?-1:1,s=e.yaw+n*.29,r=[[-Math.sin(s)*4.1,-Math.cos(s)*4.1],[-Math.sin(e.yaw)*2.6,-Math.cos(e.yaw)*2.6],[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]];for(let[o,a]of r){let l=Math.max(3,Math.min(124,e.pos.x+o)),c=Math.max(3,Math.min(124,e.pos.z+a));if(!this.player.collides(this.world,l,e.pos.y+.15,c))return{x:l,y:e.pos.y,z:c,yaw:Math.atan2(l-e.pos.x,c-e.pos.z)}}return{x:e.pos.x+2,y:e.pos.y,z:e.pos.z+2,yaw:Math.atan2(2,2)}}syncCoopPillLabel(e=!1){let t=document.getElementById("btn-coop-pill"),n=document.getElementById("coop-label");if(!t||!n)return;let s=this.multiplayer.getAllOnlineFamily();if(s.length===0){t.classList.remove("online"),n.textContent=this.multiplayer.getDiagnostics().anyConnected?"Family Co-Op":this.multiplayer.localFamily?"Connecting\u2026":"Solo play";return}if(t.classList.add("online"),s.length>=2)n.textContent=`Family (${s.length+1} Online!) \u{1F44B}`;else{let r=s[0];n.textContent=r.worldId===this.activeSlotId?`With ${r.displayName}! \u{1F44B}`:`Join ${r.displayName}! \u{1F300}`}if(e&&this.isPlaying){let r=s.map(o=>o.displayName.toUpperCase()).join(" & ");this.sound.playFanfare(),this.showBanner(`\u{1F46B} ${r} ONLINE! TAP FAMILY CO-OP TOP-LEFT!`,2800)}}warpFaceToFaceWithMember(e){e.worldId!==this.activeSlotId&&(e.worldId==="christmas"&&(this.stats.discoveredXmas=!0),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),this.loadSlot(e.worldId));let t=this.computeFaceToFaceSpot(e),s=!this.player.collides(this.world,t.x,t.y+.12,t.z)?t.y+.12:Math.max(t.y,this.world.getHighestSolidY(t.x,t.z)+.15);this.player.position.set(t.x,s,t.z),this.player.yaw=t.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0),this.syncCoopPillLabel(),this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.mobs.spawnGoalFireworks(this.player.position),this.showBanner(`\u{1F46B} RIGHT IN FRONT OF ${e.displayName.toUpperCase()}! \u{1F44B}`,2400)}openFamilyCoopModal(){let e=document.getElementById("coop-modal-body");e&&(dd(e,this.multiplayer,this.activeSlotId,!!this.stats.discoveredXmas,{onJoinMember:t=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.warpFaceToFaceWithMember(t)},onTravelWorld:t=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.travelThroughPortal(t)}}),document.getElementById("modal-coop")?.classList.remove("hidden"))}travelThroughPortal(e){if(e==="daddy"){let s=this.multiplayer.getAllOnlineFamily().find(r=>r.worldId==="daddy");s?this.warpFaceToFaceWithMember(s):(this.saveCurrentWorld(),this.sound.playPortalWhoosh(),this.loadSlot("daddy"),this.showBanner("\u{1F451} WELCOME TO DADDY'S WORLD!",2200));return}this.activeSlotId==="daddy"?this.player.position.set(68.5,10.5,58.5):this.activeSlotId==="christmas"?this.player.position.set(64.5,9.2,61.5):this.player.position.y<0?this.player.position.set(80.5,-14.8,81.8):this.activeSlotId==="rosie"?this.player.position.set(_i.arrivalX,_i.arrivalY,_i.arrivalZ):this.player.position.set(yi.arrivalX,yi.arrivalY,yi.arrivalZ),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),e==="christmas"&&(this.stats.discoveredXmas=!0,At(this.stats));let t=this.multiplayer.getAllOnlineFamily().find(s=>s.worldId===e),n=e==="christmas"?as:e==="rosie"?yi:_i;if(this.loadSlot(e,{x:n.arrivalX,y:n.arrivalY,z:n.arrivalZ,yaw:n.arrivalYaw}),t){let s=this.computeFaceToFaceSpot(t),r=!this.player.collides(this.world,s.x,s.y+.12,s.z);this.player.position.set(s.x,r?s.y+.12:this.world.getHighestSolidY(s.x,s.z)+.15,s.z),this.player.yaw=s.yaw,this.player.pitch=-.04,this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.mobs.spawnGoalFireworks(this.player.position),this.sound.speak(`Whoosh! Look right ahead, there is ${t.displayName}!`),this.showBanner(`\u{1F46B} TELEPORTED RIGHT IN FRONT OF ${t.displayName.toUpperCase()}! \u{1F44B}`,2800);return}this.mobs.spawnGoalFireworks(this.player.position),e==="christmas"?(this.sound.playGoalCelebration(),this.sound.speak("Ho ho ho! Amazing discovery! Welcome to the Secret North Pole Christmas World!"),this.showBanner("\u{1F384}\u2728 SECRET NORTH POLE CHRISTMAS WORLD DISCOVERED! \u{1F381}",3600)):e==="rosie"?(this.sound.speak("Whoosh! Welcome to Princess Rosie's Castle, Harvey!"),this.showBanner("\u{1F451} WELCOME TO ROSIE'S KINGDOM!",2600)):(this.sound.speak("Whoosh! Back to Harvey's Elland Road World!"),this.showBanner("\u26BD WELCOME TO HARVEY'S WORLD!",2600))}renderWarpBar(){let e=document.getElementById("warp-bar");if(!e)return;e.innerHTML="";let t=this.activeSlotId==="christmas"?ro:this.activeSlotId==="rosie"?oo:so;for(let n of t){let s=document.createElement("button");s.className="mc-chip",s.textContent=`${n.emoji} ${n.label}`,s.addEventListener("click",()=>this.warpTo(n.id,!0)),e.appendChild(s)}if(this.stats.discoveredXmas&&this.activeSlotId!=="christmas"){let n=document.createElement("button");n.className="mc-chip",n.textContent="\u{1F384} Xmas",n.addEventListener("click",()=>this.travelThroughPortal("christmas")),e.appendChild(n)}}saveCurrentWorld(){cd(this.activeSlotId,{preset:this.activeSlotId,fluids:this.multiplayer.localFamily?void 0:this.world.snapshotFluidState(),deltas:this.multiplayer.localFamily?[]:this.world.serializeDeltas(),player:{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z,yaw:this.player.yaw,pitch:this.player.pitch}}),At(this.stats)}warpTo(e,t=!0){let n=this.activeSlotId==="christmas"?ro:this.activeSlotId==="rosie"?oo:so,s=n.find(o=>o.id===e)??n[0],r=Math.max(s.y,this.world.getHighestSolidY(s.x,s.z)+.15);this.player.position.set(s.x,r,s.z),this.player.velocity.set(0,0,0),this.player.yaw=s.yaw,this.player.pitch=s.pitch,e==="stadium"&&this.football.resetToCentreSpot(),t&&this.showBanner(`${s.emoji} ${s.label.toUpperCase()}!`,1600)}wireCallbacks(){this.player.onFootstep=e=>{let t=ct[e]??ct[1];this.sound.playBlockSound(t.sound,"step")},this.player.onSlimeBounce=()=>{this.sound.playBoing(.28),this.stats.slimeBounces++,this.checkTrophies()},this.football.onBallKick=e=>{this.sound.playKick(e),this.multiplayer.sendBallSync(this.activeSlotId,this.football.position,this.football.velocity)},this.football.onGoalScored=(e,t)=>{this.stats.goalsScored++,this.updateTopCounters(),this.mobs.spawnGoalFireworks(t),this.sound.playGoalCelebration(),this.sound.speak("Goal for Harvey! Marching on together!"),this.showBanner(`\u26BD GOALLLLL! HARVEY #9! (${this.stats.goalsScored})`,3e3),this.checkTrophies(),this.saveCurrentWorld();let n=this.worldGeneration;window.setTimeout(()=>{n===this.worldGeneration&&this.football.resetToCentreSpot()},1900)},this.npcs.onPickaxeDiscoveredInShrine=e=>{this.claimDiamondPickaxeFromShrine(e)},this.powers.onSpawnParticles=(e,t,n,s)=>{this.mobs.spawnParticles(e,t,n,s)},this.powers.onEnterPortal=e=>{this.travelThroughPortal(e)},this.powers.onHitTntBlock=(e,t,n)=>{this.triggerTntFuse(e,t,n,250)},this.powers.onSlimeBoingPlayer=()=>{this.sound.playBoing(.2)},this.powers.onSlimePopped=(e,t,n,s)=>{s?this.sound.playBlockSound("crystal","break"):this.sound.playBoing(.32);let r=document.getElementById("slime-hud-text");r&&(r.textContent=`\u{1F47E} BLAST THE SLIMES: ${e} LEFT!`)},this.powers.onSlimeWaveCleared=e=>{this.sound.playFanfare(),this.sound.speak("Awesome shooting Harvey! You blasted all the cheeky slimes!"),this.mobs.spawnGoalFireworks(e),document.getElementById("slime-hud")?.classList.add("hidden"),this.showBanner("\u{1F3C6} SLIME BUSTER CHAMPION!",3e3)},this.multiplayer.onRemoteTnt=(e,t,n,s,r)=>{e===this.activeSlotId&&(this.sound.playThunderSmash(),this.mobs.spawnGoalFireworks(new P(t+.5,n+.5,s+.5)))},this.multiplayer.onRemoteBall=(e,t,n)=>{e===this.activeSlotId&&(this.football.position.copy(t),this.football.velocity.copy(n))},this.multiplayer.onRemotePower=(e,t,n,s)=>{e===this.activeSlotId&&this.powers.spawnRemoteEffect(t,n,s)},this.multiplayer.onRemoteWave=(e,t,n)=>{if(e!==this.activeSlotId)return;this.sound.playFanfare(),this.mobs.spawnGoalFireworks(n);let s=t==="rosie"?"PRINCESS ROSIE":t==="daddy"?"DADDY #1":"HARVEY #9";this.showBanner(`\u{1F44B} ${s} SAYS HI!`,2200)},this.multiplayer.onPresenceChanged=e=>{this.syncCoopPillLabel(e.length>0),document.getElementById("modal-coop")?.classList.contains("hidden")===!1&&this.openFamilyCoopModal()},this.lavaMode.onCountdownTick=e=>{this.sound.playCountdownBeep(e===1),e===5&&this.sound.speak("Five, four, three, two, one! The floor is lava!"),this.showBanner(`\u{1F525} LAVA IN ${e}... CLIMB OR GRAPPLE!`,950)},this.lavaMode.onLavaStart=()=>{this.sound.playCountdownBeep(!0),this.showBanner("\u{1F30B} THE FLOOR IS LAVA! GO HIGH!",2e3),document.getElementById("lava-hud")?.classList.remove("hidden")},this.lavaMode.onHotToesBounce=()=>{this.sound.playBoing(.32),this.mobs.spawnParticles(this.player.position,[16737792,16768256,16777215],22,6.5),this.showBanner("\u{1F525} WHOOSH! HOT TOES BOUNCE!",1400)},this.lavaMode.onVictory=()=>{this.stats.lavaWins++,this.sound.playFanfare(),this.sound.speak("Amazing! You survived the lava!"),this.mobs.spawnGoalFireworks(this.player.position),this.showBanner("\u{1F3C6} YOU BEAT THE LAVA!",3e3),document.getElementById("lava-hud")?.classList.add("hidden"),this.checkTrophies(),this.saveCurrentWorld()},this.legoBuilder.onStepPlaced=(e,t,n,s)=>{this.sound.playBlockSound("lego","place"),this.mobs.spawnParticles(s,[5177233,16771584,16777215],10,3.5),this.stats.blocksPlaced++,ct[n]?.isLego&&this.stats.legoPlaced++,this.updateLegoGuideBar(e,t),this.checkTrophies()},this.legoBuilder.onBlueprintCompleted=(e,t)=>{this.stats.setsCompleted++,this.sound.playFanfare(),this.sound.speak(`Awesome! Harvey built the ${e.name}!`),this.mobs.spawnGoalFireworks(t),document.getElementById("lego-guide-bar")?.classList.add("hidden"),this.showBanner(`${e.emoji} ${e.name.toUpperCase()} COMPLETE!`,3e3),this.checkTrophies(),this.saveCurrentWorld()}}fireEquippedPower(){if(!this.isPlaying||this.multiplayer.paused)return;this.player.triggerSwing();let e=new P(this.player.position.x,this.player.position.y+this.player.eyeHeight,this.player.position.z),t=new P;if(this.camera.getWorldDirection(t),this.player.activeMount==="trex"||this.player.activeMount==="lion"){this.player.triggerDinoRoarAnim(),this.player.activeMount==="lion"?this.sound.playLionRoar():this.sound.playDinoRoar();for(let r=this.powers.slimes.length-1;r>=0;r--)if(this.powers.slimes[r].pos.distanceTo(this.player.position)<7.5){this.powers.usePower("lightning",e,this.powers.slimes[r].pos.clone().sub(e).normalize(),this.player.position,this.player.velocity,this.world);break}}else this.player.activeMount==="car"&&this.sound.playCarHorn();let n=this.powers.usePower(this.activePower,e,t,this.player.position,this.player.velocity,this.world),s=this.currentHit?new P(this.currentHit.x+.5,this.currentHit.y+1,this.currentHit.z+.5):e.clone().addScaledVector(t,7);this.player.speedMultiplier=this.powers.jetpackActive?1.85:1,this.activePower==="lightning"?this.sound.playThunderSmash():this.activePower==="blaster"?this.sound.playLaserBlaster():this.sound.playBoing(.25),this.multiplayer.sendPowerEffect(this.activeSlotId,this.activePower,e,s),this.renderPowerBelt(),this.showBanner(n,1300)}renderPowerBelt(){let e=document.getElementById("power-belt");if(e){e.innerHTML="";for(let t of xo){let n=document.createElement("button"),s=t.id==="jetpack"&&this.powers.jetpackActive;n.className=`power-chip${this.activePower===t.id?" active":""}`,(this.activePower===t.id||s)&&(n.style.background=t.color),n.innerHTML=`<span>${t.emoji}</span><span>${t.label}${s?" ON":""}</span>`,n.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),this.activePower=t.id,this.syncPowerActionButton(),this.fireEquippedPower()}),e.appendChild(n)}this.syncPowerActionButton()}}syncPowerActionButton(){let e=xo.find(s=>s.id===this.activePower)??xo[0],t=document.getElementById("power-fire-icon"),n=document.getElementById("power-fire-lbl");t&&(t.textContent=e.emoji),n&&(n.textContent=e.id==="blaster"?"BLAST!":e.id==="lightning"?"THOR!":e.id==="jetpack"?"BOOST!":"ZIP!")}checkTrophies(){let e=ad(this.stats);if(this.updateTopCounters(),e.length>0){let t=e[0];this.sound.playFanfare(),this.football.setGoldenMode(this.stats.goldenBallEnabled),window.setTimeout(()=>{this.showBanner(`\u{1F3C6} TROPHY UNLOCKED: ${t.emoji} ${t.title}`,2800)},900)}}placeBlockAction(){if(!this.isPlaying||this.multiplayer.paused)return!1;if(this.player.triggerSwing(),this.legoBuilder.activeBlueprint){let r=this.legoBuilder.getCurrentTarget();if(r&&this.player.position.distanceTo(new P(r.x+.5,r.y+.5,r.z+.5))<7.5&&(!this.currentHit||this.currentHit.placeX===r.x&&this.currentHit.placeY===r.y&&this.currentHit.placeZ===r.z)){let a=this.legoBuilder.snapNextStep(this.world);return a&&this.equipBlockInHotbar(a),!0}}if(!this.currentHit)return!1;let{placeX:e,placeY:t,placeZ:n}=this.currentHit;if(!this.world.inBounds(e,t,n))return!1;let s=this.hotbar[this.selectedSlot];if(this.player.overlapsBlock(e,t,n))if(t<=Math.floor(this.player.position.y+.35))this.player.position.y=t+1.02,this.player.velocity.y=Math.max(0,this.player.velocity.y);else return!1;if(this.world.setBlock(e,t,n,s,!0)){let r=ct[s];this.sound.playBlockSound(r.sound,"place"),this.stats.blocksPlaced++,r.isLego&&this.stats.legoPlaced++,s===20&&(this.showBanner("\u{1F9E8} TNT FUSE LIT! STAND BACK! \u{1F4A5}",1150),this.sound.playCountdownBeep(!0),this.triggerTntFuse(e,t,n,1150));let o=this.legoBuilder.checkManualPlacement(e,t,n);return o&&this.equipBlockInHotbar(o),this.checkTrophies(),!0}return!1}triggerTntFuse(e,t,n,s=1150){let r=this.worldGeneration;window.setTimeout(()=>{if(r!==this.worldGeneration||!this.isPlaying||this.multiplayer.paused||this.world.getBlock(e,t,n)!==20&&s>300)return;let o=this.getForge(),a=0;this.world.detonateTNT(e,t,n,2.6,h=>{this.stats.blocksBroken++;let d=Ol(o,h,this.stats.blocksBroken);d&&(a++,d.stars>0&&(this.stats.oresMined=(this.stats.oresMined||0)+1,this.stats.questStars=(this.stats.questStars||0)+d.stars))},(h,d,f)=>{this.triggerTntFuse(h,d,f,220)}),this.multiplayer.sendTntExplosion(this.activeSlotId,e,t,n,2.6);let l=new P(e+.5,t+.5,n+.5);if(this.sound.playThunderSmash(),this.mobs.spawnGoalFireworks(l),this.mobs.spawnParticles(l,[16733440,16764928,5592405,16777215],42,9.5),this.player.position.distanceTo(l)<5&&!this.player.isFlying){let h=this.player.position.clone().sub(l).setY(.4).normalize();this.player.velocity.x+=h.x*9,this.player.velocity.z+=h.z*9,this.player.velocity.y=Math.max(this.player.velocity.y,10.5)}this.updateTopCounters(),At(this.stats),a>0?this.showBanner(`\u{1F4A5} KABOOM! BLASTED +${a} ORES INTO FORGE!`,2400):this.showBanner("\u{1F4A5} KABOOM! CRATER BLASTED!",1600),this.checkTrophies()},s)}claimDiamondPickaxeFromShrine(e){this.stats.pickaxeFound||(this.stats.pickaxeFound=!0,this.stats.pickaxeEquipped=!0,this.stats.pickaxeQuestStage=Math.max(4,this.stats.pickaxeQuestStage||0),this.stats.questStars=(this.stats.questStars||0)+5,this.stats.unlockedRewards||(this.stats.unlockedRewards=[]),this.stats.unlockedRewards.includes("pickaxe")||this.stats.unlockedRewards.push("pickaxe"),this.npcs.pickaxeFound=!0,this.player.pickaxeEquipped=!0,this.player.triggerSwing(),this.pickaxeQuestBarActive=!1,this.syncPickaxeQuestBar(),this.syncPickaxeActionButton(),this.updateTopCounters(),this.sound.playGoalCelebration(),this.mobs.spawnGoalFireworks(e),this.mobs.spawnParticles(e,[5172697,16766720,16777215],46,9.2),this.sound.speak("Woohoo! Harvey found the Legendary Diamond Pickaxe! Smash through the dark Deep Slate floor right here to enter the Giant Diamond and Dinosaur Caves!"),this.showBanner("\u{1F48E} FOUND LEGENDARY DIAMOND PICKAXE! DIG DEEP! \u26CF\uFE0F",4e3),this.checkTrophies(),this.saveCurrentWorld())}syncPickaxeActionButton(){let e=document.getElementById("btn-break"),t=document.getElementById("break-btn-icon"),n=document.getElementById("break-btn-lbl");this.stats.axeEquipped=this.player.tool==="axe",this.stats.pickaxeEquipped=this.player.pickaxeEquipped;let s=!!(this.stats.pickaxeFound&&this.player.pickaxeEquipped);e?.classList.toggle("diamond-pickaxe",s),t&&(t.textContent=s?"\u{1F48E}":this.stats.axeEquipped?"\u{1FA93}":"\u26CF\uFE0F"),n&&(n.textContent="BREAK")}syncPickaxeQuestBar(){let e=document.getElementById("pickaxe-quest-bar"),t=document.getElementById("pickaxe-quest-label"),n=document.getElementById("btn-pickaxe-guide");if(!e||!t)return;if(!(this.isPlaying&&this.activeSlotId==="harvey"&&!this.stats.pickaxeFound&&(this.pickaxeQuestBarActive||(this.stats.pickaxeQuestStage||0)>0)&&this.lavaMode.phase==="idle"&&!this.legoBuilder.activeBlueprint)){e.classList.add("hidden");return}let r=this.stats.pickaxeQuestStage||0;if(r<4){let o=Qn[r];t.textContent=`\u{1F48E} PICKAXE QUEST ${r+1}/4: Talk to ${o.npcEmoji} ${o.npcName}!`,n&&(n.textContent="\u{1F9ED} GO!")}else t.textContent="\u{1F48E} MINE VAULT OPEN! Walk down into Miner Mack\u2019s Mine to find it!",n&&(n.textContent="\u{1F9ED} MINE!");e.classList.remove("hidden")}guideToCurrentPickaxeQuestStep(){this.activeSlotId!=="harvey"&&this.loadSlot("harvey");let e=this.stats.pickaxeQuestStage||0;if(e<4){let t=Qn[e],n=ho.find(s=>s.id===t.npcId);n&&(this.player.position.set(n.homeX,9.2,n.homeZ+2.6),this.player.yaw=0,this.player.pitch=-.05,this.player.velocity.set(0,0,0)),this.openNpcQuestModal(t.npcId)}else this.player.position.set(os.x,8.5,77.2),this.player.yaw=Math.PI,this.player.pitch=-.14,this.player.velocity.set(0,0,0),this.sound.speak("Look ahead Harvey! Walk straight through the open Mine doorway and down the stairs to find your Diamond Pickaxe!"),this.showBanner("\u{1F48E} WALK DOWN THE MINE STAIRS TO FIND THE PICKAXE!",3200)}breakBlockAction(){if(!this.isPlaying||this.multiplayer.paused||(this.player.triggerSwing(),!this.currentHit))return!1;let{x:e,y:t,z:n,blockId:s}=this.currentHit,r=ct[s];if(!r||!r.breakable)return!1;if(r.requiresDiamondPickaxe){if(!this.stats.pickaxeFound){this.sound.playShieldClang(),this.mobs.spawnParticles(new P(e+.5,t+.5,n+.5),[16755200,14212841,16777215],15,4.8),this.pickaxeQuestBarActive=!0,this.syncPickaxeQuestBar();let o=this.stats.pickaxeQuestStage||0;if(o<4){let a=Qn[o];this.sound.speak(`Clink! Too tough! Talk to ${a.npcName} for Quest ${o+1} of 4 to find the Diamond Pickaxe!`),this.showBanner(`\u26CF\uFE0F TOO HARD! QUEST ${o+1}/4: TALK TO ${a.npcName.toUpperCase()}!`,2800)}else this.sound.speak("The Mine Vault is open! Walk down into Miner Mack's Mine to grab the Diamond Pickaxe!"),this.showBanner("\u{1F48E} VAULT OPEN! WALK INTO THE MINE TO GRAB YOUR PICKAXE!",2800);return!1}this.player.pickaxeEquipped||(this.player.pickaxeEquipped=!0,this.stats.pickaxeEquipped=!0,this.syncPickaxeActionButton())}if(this.world.setBlock(e,t,n,0,!0)){this.sound.playBlockSound(r.sound,"break");let o=r.requiresDiamondPickaxe?[5172697,16766720,16777215]:[r.studColor??(r.category==="football"?1917578:7951674),16777215,5875772];this.mobs.spawnParticles(new P(e+.5,t+.5,n+.5),o,r.requiresDiamondPickaxe?22:14,r.requiresDiamondPickaxe?6:4.5),this.stats.blocksBroken++;let l=(s===6||s===54)&&this.player.tool==="axe"?{stars:0,banner:"Charcoal +1 \xB7 Coal \xD7 "+ ++this.getForge().coal}:Ol(this.getForge(),s,this.stats.blocksBroken);return l&&(l.stars>0&&(this.stats.oresMined=(this.stats.oresMined||0)+1,this.stats.questStars=(this.stats.questStars||0)+l.stars,this.sound.playFanfare()),this.updateTopCounters(),this.showBanner(l.banner,2200),At(this.stats)),this.checkTrophies(),!0}return!1}kickOrSummonFootball(){this.player.triggerSwing();let e=this.player.position.distanceTo(this.football.position),t=new P(0,0,-1).applyEuler(this.camera.rotation);e<=4.3?(this.football.superKick(t,19.5),this.football.goldenMode&&this.mobs.spawnParticles(this.football.position,[16764160,1917578,16777215],14,4)):(this.football.summonInFrontOfPlayer(this.player.position,this.player.yaw,this.world),this.sound.playBoing(.18),this.showBanner("\u26BD BALL AT YOUR FEET! TAP KICK!",1400)),this.multiplayer.sendBallSync(this.activeSlotId,this.football.position,this.football.velocity)}toggleLionRide(){this.player.activeMount==="lion"?(this.player.activeMount="none",this.npcs.lionCompanionActive=!0,this.sound.playBoing(.24),this.showBanner("\u{1F981} KING LEO IS TROTTING BESIDE YOU!",1800)):(this.npcs.lionCompanionActive=!0,this.player.activeMount="lion",this.player.thirdPerson=!0,this.player.triggerDinoRoarAnim(),this.sound.playLionRoar(),this.mobs.spawnParticles(this.player.position.clone().add(new P(0,1,0)),[16766720,14916644,1917578],30,7),this.sound.speak("Roar! Riding King Leo your mighty lion!"),this.showBanner("\u{1F981} RIDING KING LEO! TAP JUMP FOR LION POUNCE!",2600)),document.getElementById("btn-lion")?.classList.toggle("active",this.player.activeMount==="lion")}updateLava(e){let t=()=>{this.player.isFlying=!1,document.getElementById("btn-fly")?.classList.remove("active"),document.getElementById("btn-down")?.classList.add("hidden")},{position:n,velocity:s}=this.player,r=this.multiplayer.localFamily?this.multiplayer.rounds.update(this.lavaMode,this.activeSlotId,e,n,s,t):this.lavaMode.update(e,n,s,t),o=document.getElementById("lava-hud"),a=r.phase==="rising"||r.phase==="countdown";if(o.classList.toggle("hidden",!a),a){let l=r.phase==="countdown"?"\u{1F525} Lava in "+r.countdown+"s":"\u{1F525} "+r.timeRemaining+"s \xB7 "+(r.playerSafe?"Safe":"Jump!"),c=document.getElementById("lava-hud-text");c.textContent!==l&&(c.textContent=l)}}toggleFloorIsLava(){if(this.multiplayer.localFamily){let e=this.multiplayer.rounds,t=e.view(this.activeSlotId)?.phase;!t||t==="idle"?e.start(this.activeSlotId,this.player.position):e.stop(this.activeSlotId);return}this.lavaMode.phase==="idle"?this.lavaMode.startRound(this.player.position):(this.lavaMode.stopRound(),document.getElementById("lava-hud")?.classList.add("hidden"),this.showBanner("Lava Drained! Safe to build!",1500))}toggleSlimeWave(){if(this.powers.slimeWaveActive)this.powers.stopSlimeWave(),document.getElementById("slime-hud")?.classList.add("hidden");else{this.powers.startSlimeWave(this.player.position,this.world),document.getElementById("slime-hud")?.classList.remove("hidden");let e=document.getElementById("slime-hud-text");e&&(e.textContent="\u{1F47E} BLAST THE SLIMES: 8 LEFT!"),this.sound.playBoing(.3),this.sound.speak("Cheeky slime attack! Blast them with your LEGO blaster or Thor hammer!"),this.showBanner("\u{1F47E} 8 CHEEKY SLIMES! TAP BLAST! \u{1F52B}",2400)}}equipBlockInHotbar(e){let t=this.hotbar.indexOf(e);t!==-1?this.selectHotbarSlot(t):(this.hotbar[this.selectedSlot]=e,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot))}selectHotbarSlot(e){this.selectedSlot=Math.max(0,Math.min(8,e));let t=this.hotbar[this.selectedSlot];this.player.setSelectedBlock(t);let n=document.getElementById("block-toast");n&&(n.textContent=ct[t]?.name??"Block"),document.querySelectorAll(".hotbar-slot").forEach((s,r)=>{s.classList.toggle("selected",r===this.selectedSlot)})}setupUI(){let e=document.getElementById("splash-text"),t=0;window.setInterval(()=>{!this.isPlaying&&e&&(t=(t+1)%ud.length,e.textContent=ud[t])},3200);let n=()=>{try{let r=document.documentElement;document.fullscreenElement||(r.requestFullscreen?r.requestFullscreen().catch(()=>{}):r.webkitRequestFullscreen&&r.webkitRequestFullscreen())}catch{}},s=r=>{n(),this.sound.unlock(),this.isPlaying=!0,this.multiplayer.setPlaying(!0),document.getElementById("title-screen")?.classList.add("hidden"),document.getElementById("hud")?.classList.remove("hidden"),document.getElementById("crosshair")?.classList.remove("hidden"),r==="rosie"?this.travelThroughPortal("rosie"):r==="stadium"?(this.loadSlot("harvey"),this.warpTo("stadium",!1),this.sound.speak("Kick off at Elland Road with Harvey!"),this.showBanner("\u26BD KICK OFF AT ELLAND ROAD!",2400)):r==="xmas"?(this.loadSlot("harvey"),this.player.position.set(80.5,-14.8,82.8),this.player.yaw=0,this.player.pitch=-.04,this.player.velocity.set(0,0,0),this.sound.speak("Deep underground! Walk straight ahead into the glowing Secret Christmas Portal!"),this.showBanner("\u{1F384} DEEP CAVE GROTTO (Y=-15)! WALK INTO THE PORTAL AHEAD!",3400)):(this.activeSlotId!=="daddy"&&this.loadSlot("daddy"),this.sound.speak("Welcome to DaddyCraft! Ready to play with Harvey and Rosie!"),this.showBanner("\u{1F451}\u{1F9D4}\u200D\u2642\uFE0F DADDY #1 READY FOR CO-OP!",2400)),this.syncPickaxeQuestBar(),this.syncPickaxeActionButton()};document.getElementById("btn-play-main")?.addEventListener("click",()=>s("main")),document.getElementById("btn-play-stadium")?.addEventListener("click",()=>s("stadium")),document.getElementById("btn-play-xmas")?.addEventListener("click",()=>s("xmas")),document.getElementById("btn-play-rosie")?.addEventListener("click",()=>s("rosie")),document.getElementById("btn-portal-switch")?.addEventListener("click",()=>{this.travelThroughPortal(this.activeSlotId==="rosie"?"harvey":"rosie")}),document.getElementById("btn-coop-pill")?.addEventListener("click",()=>{this.openFamilyCoopModal()}),document.getElementById("btn-lava-toggle")?.addEventListener("click",()=>this.toggleFloorIsLava()),document.getElementById("btn-lava-stop")?.addEventListener("click",()=>this.toggleFloorIsLava()),document.getElementById("btn-slimes-toggle")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-slime-stop")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-camera")?.addEventListener("click",()=>{this.player.thirdPerson=!this.player.thirdPerson,this.showBanner(this.player.thirdPerson?"\u{1F9D4}\u200D\u2642\uFE0F DADDY #1 VIEW!":"\u{1F441}\uFE0F FIRST-PERSON VIEW!",1400)}),document.getElementById("btn-fullscreen")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):n()}),document.getElementById("btn-inventory")?.addEventListener("click",()=>{this.renderInventoryGrid("lego"),document.getElementById("modal-inventory")?.classList.remove("hidden")}),document.querySelectorAll(".mc-tab").forEach(r=>{r.addEventListener("click",()=>{document.querySelectorAll(".mc-tab").forEach(o=>o.classList.remove("active")),r.classList.add("active"),this.renderInventoryGrid(r.dataset.cat||"lego")})}),document.getElementById("btn-lego-sets")?.addEventListener("click",()=>{this.renderLegoSetsModal(),document.getElementById("modal-lego")?.classList.remove("hidden")}),document.getElementById("btn-lego-snap")?.addEventListener("click",()=>{let r=this.legoBuilder.snapNextStep(this.world);r&&this.equipBlockInHotbar(r)}),document.getElementById("btn-lego-cancel")?.addEventListener("click",()=>{this.legoBuilder.cancel(),document.getElementById("lego-guide-bar")?.classList.add("hidden")}),document.getElementById("btn-trophies")?.addEventListener("click",()=>{this.renderTrophiesModal(),document.getElementById("modal-trophies")?.classList.remove("hidden")}),document.getElementById("btn-lion")?.addEventListener("click",()=>{this.toggleLionRide()}),document.getElementById("btn-forge")?.addEventListener("click",()=>{this.openForgeModal()}),document.getElementById("btn-gear")?.addEventListener("click",()=>{this.renderGearModal(),document.getElementById("modal-gear")?.classList.remove("hidden")}),document.getElementById("btn-pickaxe-guide")?.addEventListener("click",()=>{this.guideToCurrentPickaxeQuestStep()}),document.getElementById("btn-talk-npc")?.addEventListener("click",()=>{if(this.npcs.nearShrinePickaxe&&!this.stats.pickaxeFound&&(this.stats.pickaxeQuestStage||0)>=4){this.claimDiamondPickaxeFromShrine(this.player.position.clone());return}this.npcs.nearestHelpfulNpc&&this.openNpcQuestModal(this.npcs.nearestHelpfulNpc.def.id)}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.syncSettingsLabels(),document.getElementById("modal-settings")?.classList.remove("hidden")}),document.querySelectorAll("[data-close]").forEach(r=>{r.addEventListener("click",()=>{document.getElementById(r.dataset.close)?.classList.add("hidden")})}),this.setupSettingsButtons(),this.renderPowerBelt(),this.renderHotbar(),this.selectHotbarSlot(0),this.updateTopCounters()}setupSettingsButtons(){document.getElementById("tog-sound")?.addEventListener("click",()=>{this.stats.soundEnabled=!this.stats.soundEnabled,this.sound.soundEnabled=this.stats.soundEnabled,At(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-music")?.addEventListener("click",()=>{this.stats.musicEnabled=!this.stats.musicEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.syncMusicLoop(),At(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-voice")?.addEventListener("click",()=>{this.stats.voiceEnabled=!this.stats.voiceEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,At(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-keeper")?.addEventListener("click",()=>{this.mobs.keeperEnabled=!this.mobs.keeperEnabled,this.syncSettingsLabels()}),document.getElementById("tog-sunset")?.addEventListener("click",()=>{this.stats.sunsetMode=!this.stats.sunsetMode,this.applySkyTheme(),At(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-goldball")?.addEventListener("click",()=>{this.stats.goldenBallEnabled=!this.stats.goldenBallEnabled,this.football.setGoldenMode(this.stats.goldenBallEnabled),At(this.stats),this.syncSettingsLabels()}),document.querySelectorAll("[data-slot]").forEach(s=>{s.addEventListener("click",()=>{this.saveCurrentWorld();let r=s.dataset.slot;this.loadSlot(r),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner(`\u{1F30D} LOADED ${r.toUpperCase()} WORLD!`,1800)})}),document.getElementById("btn-home-title")?.addEventListener("click",()=>{this.saveCurrentWorld(),this.isPlaying=!1,this.multiplayer.setPlaying(!1),document.getElementById("modal-settings")?.classList.add("hidden"),document.getElementById("hud")?.classList.add("hidden"),document.getElementById("crosshair")?.classList.add("hidden"),document.getElementById("title-screen")?.classList.remove("hidden")});let e=null,t=document.getElementById("btn-reset-world"),n=()=>{e!==null&&(clearTimeout(e),e=null),t&&(t.textContent="\u{1F504} Hold 2s to Reset World")};t?.addEventListener("pointerdown",()=>{t.textContent="\u23F3 Keep Holding...",e=window.setTimeout(()=>{hd(this.activeSlotId),this.loadSlot(this.activeSlotId),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner("\u2728 FRESH NEW WORLD READY!",2e3),n()},1800)}),t?.addEventListener("pointerup",n),t?.addEventListener("pointercancel",n),t?.addEventListener("pointerleave",n)}syncSettingsLabels(){let e=(t,n)=>{let s=document.getElementById(t);s&&(s.textContent=n)};e("tog-sound",`\u{1F50A} Sound: ${this.stats.soundEnabled?"ON":"OFF"}`),e("tog-music",`\u{1F3B5} Music: ${this.stats.musicEnabled?"ON":"OFF"}`),e("tog-voice",`\u{1F5E3}\uFE0F Voice: ${this.stats.voiceEnabled?"ON":"OFF"}`),e("tog-keeper",`\u{1F9E4} Goalie: ${this.mobs.keeperEnabled?"ON":"OFF"}`),e("tog-sunset",`\u{1F305} Stadium Sky: ${this.stats.sunsetMode?"FLOODLIGHTS":"SUNNY"}`),e("tog-goldball",`\u26BD Golden Ball: ${this.stats.goldenBallEnabled?"ON":"OFF"}`)}renderHotbar(){let e=document.getElementById("hotbar-slots");e&&(e.innerHTML="",this.hotbar.forEach((t,n)=>{let s=document.createElement("button");s.className=`hotbar-slot${n===this.selectedSlot?" selected":""}`,s.title=ct[t]?.name??"";let r=document.createElement("img");r.src=this.iconUrls.get(t)??"",r.alt=ct[t]?.name??"",s.appendChild(r),Ll(s,t,this.getForge()),s.addEventListener("pointerdown",o=>{o.stopPropagation(),this.selectHotbarSlot(n)}),e.appendChild(s)}))}renderInventoryGrid(e){let t=document.getElementById("inventory-grid");if(!t)return;t.innerHTML="";let n=e==="castle"?[...Zr("castle"),...Zr("rainbow")]:Zr(e);for(let s of n){let r=document.createElement("button");r.className="inv-item";let o=document.createElement("img");o.src=this.iconUrls.get(s.id)??"",o.alt=s.name;let a=document.createElement("span");a.textContent=s.name,r.append(o,a),Ll(r,s.id,this.getForge()),r.addEventListener("click",()=>{this.hotbar[this.selectedSlot]=s.id,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot),this.sound.playBlockSound(s.sound,"place"),document.getElementById("modal-inventory")?.classList.add("hidden")}),t.appendChild(r)}}renderLegoSetsModal(){let e=document.getElementById("lego-sets-grid");if(e){e.innerHTML="";for(let t of ed){let n=document.createElement("div");n.className="lego-card",n.innerHTML=`
        <div class="lego-card-title">${t.emoji} ${t.name}</div>
        <div class="lego-card-desc">${t.description} (${t.steps.length} bricks)</div>
      `;let s=document.createElement("button");s.className="mc-btn mc-btn-green",s.textContent="\u25B6 START LEGO BUILD",s.addEventListener("click",()=>{let r=this.legoBuilder.startBlueprint(t,this.player.position,this.player.yaw,this.world);this.equipBlockInHotbar(r),this.updateLegoGuideBar(0,t.steps.length),document.getElementById("lego-guide-bar")?.classList.remove("hidden"),document.getElementById("modal-lego")?.classList.add("hidden"),this.showBanner(`${t.emoji} FOLLOW THE GREEN LEGO GUIDE!`,2200)}),n.appendChild(s),e.appendChild(n)}}}updateLegoGuideBar(e,t){let n=document.getElementById("lego-guide-label");n&&this.legoBuilder.activeBlueprint&&(n.textContent=`${this.legoBuilder.activeBlueprint.emoji} ${this.legoBuilder.activeBlueprint.name}: ${e}/${t}`)}renderTrophiesModal(){let e=document.getElementById("trophies-grid");if(e){e.innerHTML="";for(let t of yo){let n=this.stats.unlockedTrophies.includes(t.id),s=document.createElement("div");s.className=`trophy-card${n?" unlocked":""}`,s.innerHTML=`
        <div class="trophy-emoji">${n?t.emoji:"\u{1F512}"}</div>
        <div class="trophy-title">${t.title}</div>
        <div class="trophy-desc">${t.desc}</div>
      `,e.appendChild(s)}}}updateTopCounters(){let e=document.getElementById("goal-count");e&&(e.textContent=String(this.stats.goalsScored));let t=document.getElementById("trophy-count");t&&(t.textContent=`${this.stats.unlockedTrophies.length}/${yo.length}`);let n=document.getElementById("star-count");n&&(n.textContent=String(this.stats.questStars||0)),Dh(this.getForge());let s=document.getElementById("bar-count");s&&(s.textContent=String(Bh(this.getForge())+Nh(this.getForge())))}openForgeModal(){let e=document.getElementById("forge-body");if(!e)return;let t=this.getForge();this.materialGuide.cancel(),e.dataset.tab="make",document.getElementById("modal-forge").classList.remove("hidden");let n=()=>{this.updateTopCounters(),At(this.stats),qh(e,t,{owned:s=>s==="pickaxe"?!!this.stats.pickaxeFound:["armour","car","trex"].includes(s)&&this.stats.unlockedRewards.includes(s),tool:this.player.tool,armoured:this.player.armourEquipped,icon:s=>this.iconUrls.get(s)??"",equip:s=>{s==="armour"?this.stats.armourEquipped=this.player.armourEquipped=!this.player.armourEquipped:this.player.tool=this.player.tool===s?"block":s,this.syncPickaxeActionButton(),At(this.stats),document.getElementById("modal-forge").classList.add("hidden"),this.showBanner(s==="armour"?this.player.armourEquipped?"Armour on":"Armour off":this.player.tool==="block"?"Tool put away":s==="axe"?"Axe ready \xB7 Break a log for charcoal":"Pickaxe ready \xB7 Break deep rock",1900)},find:s=>{document.getElementById("modal-forge").classList.add("hidden"),this.materialGuide.find(s,!!this.stats.pickaxeFound)},onSmelt:s=>{this.sound.playShieldClang(),this.showBanner(s,2200),n()},onCraft:(s,r)=>{this.handleForgeCraft(s,r.title),n()}})};n(),document.getElementById("modal-forge")?.classList.remove("hidden")}handleForgeCraft(e,t){this.stats.unlockedRewards||(this.stats.unlockedRewards=[]);let n=s=>{this.stats.unlockedRewards.includes(s)||this.stats.unlockedRewards.push(s)};e==="tnt_pack"?this.equipBlockInHotbar(20):e==="fluid_pack"?(this.hotbar[7]=10,this.hotbar[8]=16,this.renderHotbar(),this.equipBlockInHotbar(10)):e==="gold_blocks"?(this.hotbar[5]=13,this.hotbar[6]=71,this.renderHotbar(),this.equipBlockInHotbar(13)):e==="armour"?(n("armour"),this.equipRewardImmediately("armour")):e==="car"?(n("car"),this.equipRewardImmediately("car")):e==="trex"?(n("trex"),this.equipRewardImmediately("trex")):e==="pickaxe"&&(n("pickaxe"),this.stats.pickaxeFound=!0,this.npcs.pickaxeFound=!0,this.equipRewardImmediately("pickaxe"),this.syncPickaxeQuestBar()),At(this.stats),this.updateTopCounters(),this.sound.playGoalCelebration(),this.mobs.spawnGoalFireworks(this.player.position),document.getElementById("modal-forge")?.classList.add("hidden"),this.showBanner(e==="armour"?"Diamond armour equipped":e==="pickaxe"?"Diamond pickaxe equipped":`\u2692\uFE0F ${t.toUpperCase()}!`,2800)}openNpcQuestModal(e){let t=document.getElementById("quest-npc-title"),n=document.getElementById("quest-reward-badge"),s=document.getElementById("quest-prompt"),r=document.getElementById("quest-choices"),o=document.getElementById("quest-feedback"),a=document.getElementById("btn-quest-speak"),l=this.stats.pickaxeQuestStage||0,c=!this.stats.pickaxeFound&&l<4?Qn[l]:null;if(c&&c.npcId===e){t&&(t.textContent=`${c.npcEmoji} ${c.npcName.toUpperCase()}`),n&&(n.textContent=c.badge),s&&(s.textContent=c.question.prompt),o&&(o.textContent=""),a&&(a.onclick=()=>this.sound.speak(c.question.spokenPrompt)),this.sound.speak(c.question.spokenPrompt),r&&(r.innerHTML="",c.question.choices.forEach((g,E)=>{let p=document.createElement("button");p.className="mc-btn mc-btn-green quest-choice-btn",p.textContent=g,p.addEventListener("click",()=>{if(E===c.question.correctIndex){let u=c.stage+1;this.stats.pickaxeQuestStage=u,this.npcs.pickaxeQuestStage=u,this.stats.questStars=(this.stats.questStars||0)+2,this.pickaxeQuestBarActive=!0,this.updateTopCounters(),this.syncPickaxeQuestBar(),u>=4?(Nl(this.world,!0),this.world.rebuildDirtyChunks(16),this.sound.playGoalCelebration(),this.mobs.spawnGoalFireworks(this.player.position),this.sound.speak(c.question.praise),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner("\u{1F5DD}\uFE0F MINE VAULT UNSEALED! WALK INTO MINER MACK\u2019S MINE TO FIND YOUR PICKAXE! \u{1F48E}",4200)):(this.sound.playFanfare(),this.mobs.spawnGoalFireworks(this.player.position),this.sound.speak(c.question.praise),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner(`\u{1F5FA}\uFE0F ${c.nextHint.toUpperCase()}`,3400)),this.saveCurrentWorld()}else this.sound.playBoing(.18),this.sound.speak("Nearly! Have another go, Harvey!"),o&&(o.textContent="\u{1F914} Nearly! Tap another answer!")}),r.appendChild(p)})),document.getElementById("modal-quest")?.classList.remove("hidden");return}if(e==="miner-mack"&&!this.stats.pickaxeFound){if(t&&(t.textContent="\u26CF\uFE0F MINER MACK"),o&&(o.textContent=""),r&&(r.innerHTML=""),c){n&&(n.textContent=`\u{1F5FA}\uFE0F PICKAXE QUEST IN PROGRESS (${l}/4 DONE)`);let g=`Clue ${l+1} of 4 is waiting with ${c.npcEmoji} ${c.npcName}! Follow the Golden Sky Beam!`;if(s&&(s.textContent=g),a&&(a.onclick=()=>this.sound.speak(g)),this.sound.speak(g),r){let E=document.createElement("button");E.className="mc-btn mc-btn-green quest-choice-btn",E.style.gridColumn="1 / -1",E.textContent=`\u{1F9ED} GO TO ${c.npcName.toUpperCase()}!`,E.addEventListener("click",()=>{document.getElementById("modal-quest")?.classList.add("hidden"),this.guideToCurrentPickaxeQuestStep()}),r.appendChild(E)}}else{n&&(n.textContent="\u{1F48E} SECRET MINE VAULT IS OPEN!");let g="The Obsidian Vault Door right behind me is OPEN! Walk down the torch-lit stairs inside the Mine to grab the Legendary Diamond Pickaxe!";if(s&&(s.textContent=g),a&&(a.onclick=()=>this.sound.speak(g)),this.sound.speak(g),r){let E=document.createElement("button");E.className="mc-btn mc-btn-green quest-choice-btn",E.style.gridColumn="1 / -1",E.textContent="\u{1F48E} LET\u2019S GO FIND IT!",E.addEventListener("click",()=>{document.getElementById("modal-quest")?.classList.add("hidden"),this.guideToCurrentPickaxeQuestStep()}),r.appendChild(E)}}document.getElementById("modal-quest")?.classList.remove("hidden");return}let h=this.npcs.getActiveQuestion(e);if(!h)return;let{npc:d,question:f}=h;t&&(t.textContent=`${d.def.emoji} ${d.def.name.toUpperCase()}`);let m=d.def.rewardId&&(this.stats.unlockedRewards||[]).includes(d.def.rewardId);n&&(n.textContent=d.def.rewardName?m?`\u2B50 BONUS QUEST FOR GOLD STARS! (${d.def.rewardEmoji} ${d.def.rewardName} Unlocked!)`:`\u{1F381} ANSWER TO UNLOCK: ${d.def.rewardEmoji} ${d.def.rewardName}!`:d.def.id==="trickster-terry"?"\u2B50 SOLVE TRICKSTER RIDDLE FOR +3 GOLD STARS!":"\u2B50 MINER BONUS QUEST FOR GOLD STARS!"),s&&(s.textContent=f.prompt),o&&(o.textContent=""),a&&(a.onclick=()=>this.sound.speak(f.spokenPrompt)),this.sound.speak(f.spokenPrompt),r&&(r.innerHTML="",f.choices.forEach((g,E)=>{let p=document.createElement("button");p.className="mc-btn mc-btn-green quest-choice-btn",p.textContent=g,p.addEventListener("click",()=>{if(E===f.correctIndex){this.npcs.advanceQuestion(e),this.stats.questStars=(this.stats.questStars||0)+(d.def.id==="trickster-terry"?3:1);let u=null;d.def.rewardId&&(this.stats.unlockedRewards||(this.stats.unlockedRewards=[]),this.stats.unlockedRewards.includes(d.def.rewardId)||(this.stats.unlockedRewards.push(d.def.rewardId),u=d.def.rewardId)),At(this.stats),this.updateTopCounters(),this.sound.playFanfare(),this.mobs.spawnGoalFireworks(this.player.position),u?(this.equipRewardImmediately(u),this.sound.speak(`${f.praise} You unlocked the ${d.def.rewardName}!`),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner(`\u{1F381} UNLOCKED: ${d.def.rewardEmoji} ${d.def.rewardName?.toUpperCase()}!`,3400)):(this.sound.speak(`${f.praise} Plus gold stars!`),document.getElementById("modal-quest")?.classList.add("hidden"),this.showBanner(`\u2B50 ${f.praise.toUpperCase()}`,2800))}else this.sound.playBoing(.18),this.sound.speak("Nearly! Have another go, Harvey!"),o&&(o.textContent="\u{1F914} Nearly! Tap another answer!")}),r.appendChild(p)})),document.getElementById("modal-quest")?.classList.remove("hidden")}equipRewardImmediately(e){e==="pickaxe"?(this.player.pickaxeEquipped=!0,this.stats.pickaxeEquipped=!0,this.syncPickaxeActionButton()):e==="armour"?(this.player.armourEquipped=!0,this.stats.armourEquipped=!0,this.sound.playShieldClang()):e==="car"?(this.player.activeMount="car",this.player.thirdPerson=!0,this.sound.playCarHorn()):e==="trex"?(this.player.activeMount="trex",this.player.thirdPerson=!0,this.player.triggerDinoRoarAnim(),this.sound.playDinoRoar()):e==="pet_dino"&&(this.npcs.petDinoActive=!0,this.sound.playDinoRoar()),At(this.stats)}renderGearModal(){this.updateTopCounters();let e=document.getElementById("gear-grid");if(!e)return;e.innerHTML="";let t=document.createElement("div");t.className="lego-card",t.innerHTML=`
      <div class="lego-card-title">\u{1F981} King Leo (Rideable Lion Companion)</div>
      <div class="lego-card-desc">Trots beside Harvey as his loyal protector, or hop on his back to gallop, pounce &amp; ROAR!</div>
    `;let n=document.createElement("button"),s=this.player.activeMount==="lion";n.className=`mc-btn ${s?"mc-btn-lava":"mc-btn-green"}`,n.textContent=s?"\u2713 RIDING KING LEO (TAP TO WALK BESIDE HIM)":"\u25B6 RIDE \u{1F981} KING LEO NOW!",n.addEventListener("click",()=>{this.toggleLionRide(),document.getElementById("modal-gear")?.classList.add("hidden")}),t.appendChild(n),e.appendChild(t);let r=this.stats.pickaxeQuestStage||0,o=r<4?Qn[r]:null,a=document.createElement("div");a.className="lego-card",a.innerHTML=`
      <div class="lego-card-title">\u{1F48E} Legendary Diamond Pickaxe</div>
      <div class="lego-card-desc">Dig deep through tough Deep Slate into the Giant Diamond &amp; Dinosaur Fossil Caverns!</div>
    `;let l=document.createElement("button");if(this.stats.pickaxeFound){let d=this.player.pickaxeEquipped;l.className=`mc-btn ${d?"mc-btn-lava":"mc-btn-green"}`,l.textContent=d?"\u2713 EQUIPPED IN HAND (TAP TO PUT AWAY)":"\u25B6 EQUIP \u{1F48E} PICKAXE!",l.addEventListener("click",()=>{this.player.pickaxeEquipped=!this.player.pickaxeEquipped,this.stats.pickaxeEquipped=this.player.pickaxeEquipped,this.syncPickaxeActionButton(),At(this.stats),document.getElementById("modal-gear")?.classList.add("hidden")})}else l.className="mc-btn mc-btn-leeds",l.textContent=o?`\u{1F5FA}\uFE0F QUEST ${r+1}/4: TALK TO ${o.npcName.toUpperCase()}!`:"\u{1F48E} VAULT OPEN! WALK INTO THE MINE TO FIND IT!",l.addEventListener("click",()=>{document.getElementById("modal-gear")?.classList.add("hidden"),this.pickaxeQuestBarActive=!0,this.syncPickaxeQuestBar(),this.guideToCurrentPickaxeQuestStep()});a.appendChild(l),e.appendChild(a);let c=[{id:"car",emoji:"\u{1F3CE}\uFE0F",title:"Leeds #9 Turbo Race Car",desc:"Super-fast car! Play Car Football!",npcId:"coach-billy",npcName:"Coach Billy (by Pitch)",isActive:()=>this.player.activeMount==="car",toggle:()=>{this.player.activeMount=this.player.activeMount==="car"?"none":"car",this.player.activeMount==="car"&&(this.player.thirdPerson=!0,this.sound.playCarHorn())}},{id:"trex",emoji:"\u{1F996}",title:"Roaring T-Rex Dinosaur",desc:"Ride a giant T-Rex! Tap Power to ROAR and scare bandits!",npcId:"prof-rex",npcName:"Professor Rex (by LEGO)",isActive:()=>this.player.activeMount==="trex",toggle:()=>{this.player.activeMount=this.player.activeMount==="trex"?"none":"trex",this.player.activeMount==="trex"&&(this.player.thirdPerson=!0,this.player.triggerDinoRoarAnim(),this.sound.playDinoRoar())}},{id:"armour",emoji:"\u{1F6E1}\uFE0F",title:"Diamond Knight Armour",desc:"Full Diamond Helmet, Chestplate & Golden Shield!",npcId:"armourer-barnaby",npcName:"Knight Barnaby (by Home)",isActive:()=>this.player.armourEquipped,toggle:()=>{this.player.armourEquipped=!this.player.armourEquipped,this.stats.armourEquipped=this.player.armourEquipped,At(this.stats),this.sound.playShieldClang()}},{id:"pet_dino",emoji:"\u{1F995}",title:"Pet Baby Triceratops",desc:"Friendly baby dinosaur that follows Harvey everywhere!",npcId:"builder-leo",npcName:"Builder Leo (by Lava Arena)",isActive:()=>this.npcs.petDinoActive,toggle:()=>{this.npcs.petDinoActive=!this.npcs.petDinoActive,this.sound.playBoing(.25)}}],h=this.stats.unlockedRewards||[];for(let d of c){let f=h.includes(d.id),m=document.createElement("div");m.className="lego-card",m.innerHTML=`
        <div class="lego-card-title">${d.emoji} ${d.title}</div>
        <div class="lego-card-desc">${d.desc}</div>
      `;let g=document.createElement("button");if(f){let E=d.isActive();g.className=`mc-btn ${E?"mc-btn-lava":"mc-btn-green"}`,g.textContent=E?"\u2713 EQUIPPED (TAP TO TAKE OFF)":`\u25B6 USE ${d.emoji} NOW!`,g.addEventListener("click",()=>{d.toggle(),document.getElementById("modal-gear")?.classList.add("hidden")})}else g.className="mc-btn mc-btn-leeds",g.textContent=`\u{1F9ED} VISIT ${d.npcName.toUpperCase()} TO UNLOCK!`,g.addEventListener("click",()=>{let E=ho.find(p=>p.id===d.npcId);E&&(this.activeSlotId!=="harvey"&&this.loadSlot("harvey"),this.player.position.set(E.homeX,9.5,E.homeZ+2.6),this.player.yaw=0,this.player.pitch=-.04),document.getElementById("modal-gear")?.classList.add("hidden"),this.openNpcQuestModal(d.npcId)});m.appendChild(g),e.appendChild(m)}}showBanner(e,t=2e3){let n=document.getElementById("banner-toast");n&&(n.textContent=e,n.classList.remove("hidden"),this.bannerTimeout!==null&&clearTimeout(this.bannerTimeout),this.bannerTimeout=window.setTimeout(()=>{n.classList.add("hidden")},t))}setupControls(){let e=document.getElementById("left-dpad"),t=(p,u,x)=>{let _=e.getBoundingClientRect(),b=_.left+_.width/2,C=_.top+_.height/2,R=(u-b)/(_.width/2),A=(x-C)/(_.height/2),L="";(Math.abs(R)>.2||Math.abs(A)>.2)&&(Math.abs(A)>=Math.abs(R)*.7&&(L+=A<0?"up":"down"),Math.abs(R)>=Math.abs(A)*.7&&(L+=R<0?"left":"right")),this.activeDpadDirs.set(p,L),this.recomputeMoveInput()};e.addEventListener("pointerdown",p=>{p.preventDefault(),e.setPointerCapture(p.pointerId),t(p.pointerId,p.clientX,p.clientY)}),e.addEventListener("pointermove",p=>{this.activeDpadDirs.has(p.pointerId)&&t(p.pointerId,p.clientX,p.clientY)});let n=p=>{this.activeDpadDirs.delete(p.pointerId)&&this.recomputeMoveInput()};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n);let s=document.getElementById("look-zone"),r=null,o=0,a=0,l=0,c=0;s.addEventListener("pointerdown",p=>{r===null&&(r=p.pointerId,o=p.clientX,a=p.clientY,l=0,c=performance.now(),s.setPointerCapture(p.pointerId))}),s.addEventListener("pointermove",p=>{if(p.pointerId!==r)return;let u=p.clientX-o,x=p.clientY-a;o=p.clientX,a=p.clientY,l+=Math.hypot(u,x),this.player.yaw-=u*.0052,this.player.pitch=Math.max(-Math.PI*.47,Math.min(Math.PI*.47,this.player.pitch-x*.0046))});let h=p=>{if(p.pointerId!==r)return;let u=performance.now()-c;r=null,p.type==="pointerup"&&l<10&&u<230&&this.placeBlockAction()};s.addEventListener("pointerup",h),s.addEventListener("pointercancel",h),document.getElementById("btn-power-fire")?.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.fireEquippedPower()}),document.getElementById("btn-build")?.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.placeBlockAction()}),document.getElementById("btn-break")?.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.breakBlockAction()}),document.getElementById("btn-kick")?.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.kickOrSummonFootball()});let d=document.getElementById("btn-fly"),f=document.getElementById("btn-down");d.addEventListener("pointerdown",p=>{if(p.preventDefault(),p.stopPropagation(),this.lavaMode.phase==="countdown"||this.lavaMode.phase==="rising"){this.showBanner("\u{1F525} USE SLIME GRAPPLE OR CLIMB DURING LAVA!",1400);return}this.player.isFlying=!this.player.isFlying,d.classList.toggle("active",this.player.isFlying),f.classList.toggle("hidden",!this.player.isFlying),this.player.isFlying&&(this.player.position.y+=.4,this.showBanner("\u{1FABD} FLYING ON! HOLD JUMP TO GO UP!",1500))});let m=document.getElementById("btn-jump");m.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),m.setPointerCapture(p.pointerId),this.input.jump=!0});let g=()=>{this.input.jump=!1};m.addEventListener("pointerup",g),m.addEventListener("pointercancel",g),f.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),f.setPointerCapture(p.pointerId),this.input.descend=!0});let E=()=>{this.input.descend=!1};f.addEventListener("pointerup",E),f.addEventListener("pointercancel",E),window.addEventListener("keydown",p=>{if(!(!this.isPlaying||this.multiplayer.paused)&&(this.keyState.add(p.code),this.recomputeMoveInput(),p.code==="Space"&&(this.input.jump=!0),p.code==="ShiftLeft"&&(this.input.descend=!0),p.code==="KeyK"&&this.kickOrSummonFootball(),p.code==="KeyR"&&this.fireEquippedPower(),p.code==="KeyE"&&this.placeBlockAction(),p.code==="KeyQ"&&this.breakBlockAction(),p.code==="KeyF"&&d.dispatchEvent(new PointerEvent("pointerdown")),p.code.startsWith("Digit"))){let u=Number(p.code.replace("Digit",""));u>=1&&u<=9&&this.selectHotbarSlot(u-1)}}),window.addEventListener("keyup",p=>{this.keyState.delete(p.code),this.recomputeMoveInput(),p.code==="Space"&&(this.input.jump=!1),p.code==="ShiftLeft"&&(this.input.descend=!1)})}recomputeMoveInput(){let e=0,t=0;for(let n of this.activeDpadDirs.values())n.includes("up")&&(t+=1),n.includes("down")&&(t-=1),n.includes("left")&&(e-=1),n.includes("right")&&(e+=1);(this.keyState.has("KeyW")||this.keyState.has("ArrowUp"))&&(t+=1),(this.keyState.has("KeyS")||this.keyState.has("ArrowDown"))&&(t-=1),(this.keyState.has("KeyA")||this.keyState.has("ArrowLeft"))&&(e-=1),(this.keyState.has("KeyD")||this.keyState.has("ArrowRight"))&&(e+=1),this.input.moveX=Math.max(-1,Math.min(1,e)),this.input.moveZ=Math.max(-1,Math.min(1,t)),document.querySelector(".dpad-up")?.classList.toggle("active",this.input.moveZ>0),document.querySelector(".dpad-down")?.classList.toggle("active",this.input.moveZ<0),document.querySelector(".dpad-left")?.classList.toggle("active",this.input.moveX<0),document.querySelector(".dpad-right")?.classList.toggle("active",this.input.moveX>0)}onResize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fpCamera.aspect=e/t,this.fpCamera.updateProjectionMatrix()}start(){let e=performance.now(),t=n=>{let s=(n-e)/1e3;e=n,this.update(s),this.render(),requestAnimationFrame(t)};requestAnimationFrame(t)}update(e){if(this.multiplayer.paused)return;this.frameCounter++,this.fpsTimer+=e,this.fpsTimer>=.5&&(this.fps=Math.round(this.frameCounter/this.fpsTimer),this.frameCounter=0,this.fpsTimer=0),this.world.rebuildDirtyChunks(8),this.fluidAccum+=e,!this.multiplayer.localFamily&&this.fluidAccum>=.2&&(this.fluidAccum=0,this.world.stepFluids()),this.mobs.update(e,this.world);let t=Math.hypot(this.player.velocity.x,this.player.velocity.z)>.35;if(this.multiplayer.tool=this.player.tool,this.multiplayer.armour=this.player.armourEquipped,this.multiplayer.update(e,this.activeSlotId,this.player.position,this.player.yaw,this.player.pitch,t,!1,1,this.player.activeMount==="lion",this.npcs.lionCompanionActive,!1),!this.isPlaying){this.panoramaAngle+=e*.14;let o=48+Math.cos(this.panoramaAngle)*18,a=46+Math.sin(this.panoramaAngle)*16;this.camera.position.set(o,20.5,a),this.camera.lookAt(52,12,26),this.highlightBox.visible=!1;return}this.player.update(e,this.input,this.world,this.camera),this.powers.update(e,this.world,this.player.position,this.player.velocity,this.player.yaw,this.input.jump),this.npcs.update(e,this.world,this.player.position,this.player.yaw,this.player.activeMount);let n=document.getElementById("btn-talk-npc");if(n){let o=this.npcs.nearestHelpfulNpc,a=this.stats.pickaxeQuestStage||0,l=!this.stats.pickaxeFound&&a<4?Qn[a].npcId:null;this.activeSlotId==="harvey"&&this.npcs.nearShrinePickaxe&&!this.stats.pickaxeFound&&a>=4?(n.textContent="\u{1F48E} GRAB LEGENDARY DIAMOND PICKAXE! \u26CF\uFE0F",n.classList.remove("hidden")):o&&this.activeSlotId==="harvey"?(o.def.id===l?n.textContent=`\u{1F4AC} \u{1F48E} PICKAXE QUEST ${a+1}/4: TALK TO ${o.def.name.toUpperCase()}!`:n.textContent=`\u{1F4AC} ${o.def.emoji} TALK TO ${o.def.name.toUpperCase()}! \u2753`,n.classList.remove("hidden")):n.classList.add("hidden")}(this.player.isFlying||this.powers.jetpackActive)&&this.player.position.y>27&&!this.stats.flewHigh&&(this.stats.flewHigh=!0,this.checkTrophies()),this.football.update(e,this.world,this.player.position,this.player.velocity,this.mobs.keeperEnabled?this.mobs.keeperPos:void 0),this.updateLava(e),this.legoBuilder.update();let s=new P(this.player.position.x,this.player.position.y+this.player.eyeHeight,this.player.position.z),r=new P;this.camera.getWorldDirection(r),this.currentHit=this.world.raycast(s,r,7.2),this.materialGuide.update(this.currentHit),this.currentHit?(this.highlightBox.visible=!0,this.highlightBox.position.set(this.currentHit.x+.5,this.currentHit.y+.5,this.currentHit.z+.5)):this.highlightBox.visible=!1,this.autoSaveAccum+=e,this.autoSaveAccum>5&&(this.autoSaveAccum=0,this.saveCurrentWorld())}render(){this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.isPlaying&&!this.player.thirdPerson&&(this.renderer.clearDepth(),this.renderer.render(this.fpScene,this.fpCamera))}},Kl=new ql;Kl.start();window.__HARVEYCRAFT__=Kl;!Kl.multiplayer.localFamily&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(i=>i.update()).catch(()=>{})});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
