var os={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bm=0,au=1,wm=2;var Hd=0,Qr=1,Vc=2,Fn=3,Ai=0,an=1,on=2;var Ti=0,Xs=1,lu=2,cu=3,hu=4,Am=5,qi=100,Rm=101,Cm=102,uu=103,du=104,Im=200,Pm=201,Lm=202,Om=203,ic=204,sc=205,Nm=206,Dm=207,Um=208,Fm=209,Hm=210,Bm=211,km=212,zm=213,Gm=214,Vm=0,Wm=1,Xm=2,$o=3,Ym=4,qm=5,Zm=6,$m=7,Bd=0,Km=1,Jm=2,bi=0,jm=1,Qm=2,tg=3,Wc=4,eg=5,ng=6;var kd=300,Zs=301,$s=302,Or=303,rc=304,ba=306,ji=1e3,_n=1001,oc=1002,Qe=1003,fu=1004;var Ml=1005;var bn=1006,ig=1007;var Nr=1008;var wi=1009,sg=1010,rg=1011,Xc=1012,zd=1013,Si=1014,Mi=1015,Dr=1016,Gd=1017,Vd=1018,$i=1020,og=1021,Bn=1023,ag=1024,lg=1025,Ki=1026,Ks=1027,cg=1028,Wd=1029,hg=1030,Xd=1031,Yd=1033,Tl=33776,bl=33777,wl=33778,Al=33779,pu=35840,mu=35841,gu=35842,_u=35843,qd=36196,xu=37492,yu=37496,vu=37808,Eu=37809,Su=37810,Mu=37811,Tu=37812,bu=37813,wu=37814,Au=37815,Ru=37816,Cu=37817,Iu=37818,Pu=37819,Lu=37820,Ou=37821,Rl=36492,Nu=36494,Du=36495,ug=36283,Uu=36284,Fu=36285,Hu=36286;var Ko=2300,Jo=2301,Cl=2302,Bu=2400,ku=2401,zu=2402;var Zd=3e3,Ji=3001,dg=3200,fg=3201,$d=0,pg=1,wn="",ne="srgb",ri="srgb-linear",Yc="display-p3",wa="display-p3-linear",jo="linear",fe="srgb",Qo="rec709",ta="p3";var Ts=7680;var Gu=519,mg=512,gg=513,_g=514,Kd=515,xg=516,yg=517,vg=518,Eg=519,Vu=35044;var Wu="300 es",ac=1035,si=2e3,ea=2001,Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=1234567,wr=Math.PI/180,Ur=180/Math.PI;function as(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Pe(s,t,e){return Math.max(t,Math.min(e,s))}function qc(s,t){return(s%t+t)%t}function Sg(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Mg(s,t,e){return s!==t?(e-s)/(t-s):0}function Ar(s,t,e){return(1-e)*s+e*t}function Tg(s,t,e,n){return Ar(s,t,1-Math.exp(-e*n))}function bg(s,t=1){return t-Math.abs(qc(s,t*2)-t)}function wg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Ag(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Rg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Cg(s,t){return s+Math.random()*(t-s)}function Ig(s){return s*(.5-Math.random())}function Pg(s){s!==void 0&&(Xu=s);let t=Xu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lg(s){return s*wr}function Og(s){return s*Ur}function lc(s){return(s&s-1)===0&&s!==0}function Ng(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function na(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Dg(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),_=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*_,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*_,a*c);break;case"ZYZ":s.set(l*_,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ks(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Je(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Aa={DEG2RAD:wr,RAD2DEG:Ur,generateUUID:as,clamp:Pe,euclideanModulo:qc,mapLinear:Sg,inverseLerp:Mg,lerp:Ar,damp:Tg,pingpong:bg,smoothstep:wg,smootherstep:Ag,randInt:Rg,randFloat:Cg,randFloatSpread:Ig,seededRandom:Pg,degToRad:Lg,radToDeg:Og,isPowerOfTwo:lc,ceilPowerOfTwo:Ng,floorPowerOfTwo:na,setQuaternionFromProperEuler:Dg,normalize:Je,denormalize:ks},lt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],y=i[1],x=i[4],E=i[7],w=i[2],M=i[5],T=i[8];return r[0]=o*g+a*y+l*w,r[3]=o*m+a*x+l*M,r[6]=o*p+a*E+l*T,r[1]=c*g+h*y+u*w,r[4]=c*m+h*x+u*M,r[7]=c*p+h*E+u*T,r[2]=d*g+f*y+_*w,r[5]=d*m+f*x+_*M,r[8]=d*p+f*E+_*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,_=e*u+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Il.makeScale(t,e)),this}rotate(t){return this.premultiply(Il.makeRotation(-t)),this}translate(t,e){return this.premultiply(Il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Il=new $t;function Jd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ug(){let s=Fr("canvas");return s.style.display="block",s}var Yu={};function Rr(s){s in Yu||(Yu[s]=!0,console.warn(s))}var qu=new $t().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Zu=new $t().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Mo={[ri]:{transfer:jo,primaries:Qo,toReference:s=>s,fromReference:s=>s},[ne]:{transfer:fe,primaries:Qo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[wa]:{transfer:jo,primaries:ta,toReference:s=>s.applyMatrix3(Zu),fromReference:s=>s.applyMatrix3(qu)},[Yc]:{transfer:fe,primaries:ta,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Zu),fromReference:s=>s.applyMatrix3(qu).convertLinearToSRGB()}},Fg=new Set([ri,wa]),se={enabled:!0,_workingColorSpace:ri,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Fg.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Mo[t].toReference,i=Mo[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Mo[s].primaries},getTransfer:function(s){return s===wn?jo:Mo[s].transfer}};function Ys(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pl(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var bs,ia=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=Fr("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ys(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ys(e[n]/255)*255):e[n]=Ys(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hg=0,sa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=as(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ll(i[o].image)):r.push(Ll(i[o]))}else r=Ll(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ll(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ia.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bg=0,xn=class s extends Wn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=_n,i=_n,r=bn,o=Nr,a=Bn,l=wi,c=s.DEFAULT_ANISOTROPY,h=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=as(),this.name="",this.source=new sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ji?ne:wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ne?Ji:Zd}set encoding(t){Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ji?ne:wn}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=kd;xn.DEFAULT_ANISOTROPY=1;var ge=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,E=(f+1)/2,w=(p+1)/2,M=(h+d)/4,T=(u+g)/4,P=(_+m)/4;return x>E&&x>w?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=M/n,r=T/n):E>w?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=M/i,r=P/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=T/r,i=P/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends Wn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(Rr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ji?ne:wn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new xn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new sa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends cc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ra=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hc=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=_,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==_){let m=1-a,p=l*d+c*f+h*_+u*g,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let w=Math.sqrt(x),M=Math.atan2(w,p*y);m=Math.sin(m*M)/w,a=Math.sin(a*M)/w}let E=a*y;if(l=l*m+d*E,c=c*m+f*E,h=h*m+_*E,u=u*m+g*E,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return t[e]=a*_+h*u+l*f-c*d,t[e+1]=l*_+h*d+c*u-a*f,t[e+2]=c*_+h*f+a*d-l*u,t[e+3]=h*_-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new I,$u=new en,Qi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),bo.subVectors(this.max,Er),ws.subVectors(t.a,Er),As.subVectors(t.b,Er),Rs.subVectors(t.c,Er),_i.subVectors(As,ws),xi.subVectors(Rs,As),Gi.subVectors(ws,Rs);let e=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Gi.z,Gi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Gi.z,0,-Gi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Gi.y,Gi.x,0];return!Nl(e,ws,As,Rs,bo)||(e=[1,0,0,0,1,0,0,0,1],!Nl(e,ws,As,Rs,bo))?!1:(wo.crossVectors(_i,xi),e=[wo.x,wo.y,wo.z],Nl(e,ws,As,Rs,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qn=[new I,new I,new I,new I,new I,new I,new I,new I],Nn=new I,To=new Qi,ws=new I,As=new I,Rs=new I,_i=new I,xi=new I,Gi=new I,Er=new I,bo=new I,wo=new I,Vi=new I;function Nl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Vi.fromArray(s,r);let a=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var kg=new Qi,Sr=new I,Dl=new I,Hr=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Sr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Dl)),this.expandByPoint(Sr.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new I,Ul=new I,Ao=new I,yi=new I,Fl=new I,Ro=new I,Hl=new I,Js=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ul.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ao),a=yi.dot(this.direction),l=-yi.dot(Ao),c=yi.lengthSq(),h=Math.abs(1-o*o),u,d,f,_;if(h>0)if(u=o*l-a,d=o*a-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ul).addScaledVector(Ao,d),f}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,i,r){Fl.subVectors(e,t),Ro.subVectors(n,t),Hl.crossVectors(Fl,Ro);let o=this.direction.dot(Hl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,t);let l=a*this.direction.dot(Ro.crossVectors(yi,Ro));if(l<0)return null;let c=a*this.direction.dot(Fl.cross(yi));if(c<0||l+c>o)return null;let h=-a*yi.dot(Hl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,_,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,_,g,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,_,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+_*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=_+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d+g*a,e[4]=_*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-_,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,_=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=_+f*a,e[1]=f+_*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=_*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=_*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+_,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*l,f=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zg,t,Gg)}lookAt(t,e,n){let i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),vi.crossVectors(n,mn),vi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),vi.crossVectors(n,mn)),vi.normalize(),Co.crossVectors(mn,vi),i[0]=vi.x,i[4]=Co.x,i[8]=mn.x,i[1]=vi.y,i[5]=Co.y,i[9]=mn.y,i[2]=vi.z,i[6]=Co.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],y=n[3],x=n[7],E=n[11],w=n[15],M=i[0],T=i[4],P=i[8],v=i[12],b=i[1],F=i[5],B=i[9],H=i[13],C=i[2],N=i[6],U=i[10],W=i[14],V=i[3],X=i[7],J=i[11],Q=i[15];return r[0]=o*M+a*b+l*C+c*V,r[4]=o*T+a*F+l*N+c*X,r[8]=o*P+a*B+l*U+c*J,r[12]=o*v+a*H+l*W+c*Q,r[1]=h*M+u*b+d*C+f*V,r[5]=h*T+u*F+d*N+f*X,r[9]=h*P+u*B+d*U+f*J,r[13]=h*v+u*H+d*W+f*Q,r[2]=_*M+g*b+m*C+p*V,r[6]=_*T+g*F+m*N+p*X,r[10]=_*P+g*B+m*U+p*J,r[14]=_*v+g*H+m*W+p*Q,r[3]=y*M+x*b+E*C+w*V,r[7]=y*T+x*F+E*N+w*X,r[11]=y*P+x*B+E*U+w*J,r[15]=y*v+x*H+E*W+w*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+g*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],g=t[13],m=t[14],p=t[15],y=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,x=_*d*c-h*m*c-_*l*f+o*m*f+h*l*p-o*d*p,E=h*g*c-_*u*c+_*a*f-o*g*f-h*a*p+o*u*p,w=_*u*l-h*g*l-_*a*d+o*g*d+h*a*m-o*u*m,M=e*y+n*x+i*E+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=y*T,t[1]=(g*d*r-u*m*r-g*i*f+n*m*f+u*i*p-n*d*p)*T,t[2]=(a*m*r-g*l*r+g*i*c-n*m*c-a*i*p+n*l*p)*T,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=x*T,t[5]=(h*m*r-_*d*r+_*i*f-e*m*f-h*i*p+e*d*p)*T,t[6]=(_*l*r-o*m*r-_*i*c+e*m*c+o*i*p-e*l*p)*T,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=E*T,t[9]=(_*u*r-h*g*r-_*n*f+e*g*f+h*n*p-e*u*p)*T,t[10]=(o*g*r-_*a*r+_*n*c-e*g*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=w*T,t[13]=(h*g*i-_*u*i+_*n*d-e*g*d-h*n*m+e*u*m)*T,t[14]=(_*a*i-o*g*i-_*n*l+e*g*l+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,_=r*u,g=o*h,m=o*u,p=a*u,y=l*c,x=l*h,E=l*u,w=n.x,M=n.y,T=n.z;return i[0]=(1-(g+p))*w,i[1]=(f+E)*w,i[2]=(_-x)*w,i[3]=0,i[4]=(f-E)*M,i[5]=(1-(d+p))*M,i[6]=(m+y)*M,i[7]=0,i[8]=(_+x)*T,i[9]=(m-y)*T,i[10]=(1-(d+g))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Cs.set(i[0],i[1],i[2]).length(),o=Cs.set(i[4],i[5],i[6]).length(),a=Cs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Dn.copy(this);let c=1/r,h=1/o,u=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=si){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,_;if(a===si)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ea)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=si){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,f=(n+i)*h,_,g;if(a===si)_=(o+r)*u,g=-2*u;else if(a===ea)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cs=new I,Dn=new Ie,zg=new I(0,0,0),Gg=new I(1,1,1),vi=new I,Co=new I,mn=new I,Ku=new Ie,Ju=new en,js=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};js.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vg=0,ju=new I,Is=new en,ei=new Ie,Io=new I,Mr=new I,Wg=new I,Xg=new en,Qu=new I(1,0,0),td=new I(0,1,0),ed=new I(0,0,1),Yg={type:"added"},qg={type:"removed"},ln=class s extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new js,n=new en,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new $t}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Qu,t)}rotateY(t){return this.rotateOnAxis(td,t)}rotateZ(t){return this.rotateOnAxis(ed,t)}translateOnAxis(t,e){return ju.copy(t).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qu,t)}translateY(t){return this.translateOnAxis(td,t)}translateZ(t){return this.translateOnAxis(ed,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Io.copy(t):Io.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Mr,Io,this.up):ei.lookAt(Io,Mr,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),Is.setFromRotationMatrix(ei),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Yg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qg)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ln.DEFAULT_UP=new I(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new I,ni=new I,Bl=new I,ii=new I,Ps=new I,Ls=new I,nd=new I,kl=new I,zl=new I,Gl=new I,Po=!1,zs=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Un.subVectors(t,e),i.cross(Un);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Un.subVectors(i,e),ni.subVectors(n,e),Bl.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(ni),l=Un.dot(Bl),c=ni.dot(ni),h=ni.dot(Bl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,_=(o*h-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getUV(t,e,n,i,r,o,a,l){return Po===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Po=!0),this.getInterpolation(t,e,n,i,r,o,a,l)}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static isFrontFacing(t,e,n,i){return Un.subVectors(n,e),ni.subVectors(t,e),Un.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Un.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return Po===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Po=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ps.subVectors(i,n),Ls.subVectors(r,n),kl.subVectors(t,n);let l=Ps.dot(kl),c=Ls.dot(kl);if(l<=0&&c<=0)return e.copy(n);zl.subVectors(t,i);let h=Ps.dot(zl),u=Ls.dot(zl);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ps,o);Gl.subVectors(t,r);let f=Ps.dot(Gl),_=Ls.dot(Gl);if(_>=0&&f<=_)return e.copy(r);let g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Ls,a);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return nd.subVectors(r,i),a=(u-h)/(u-h+(f-_)),e.copy(i).addScaledVector(nd,a);let p=1/(m+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Vl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=qc(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Vl(o,r,t+1/3),this.g=Vl(o,r,t),this.b=Vl(o,r,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ne){let n=jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}copyLinearToSRGB(t){return this.r=Pl(t.r),this.g=Pl(t.g),this.b=Pl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ne){return se.fromWorkingColorSpace(We.copy(this),t),Math.round(Pe(We.r*255,0,255))*65536+Math.round(Pe(We.g*255,0,255))*256+Math.round(Pe(We.b*255,0,255))}getHexString(t=ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(We.copy(this),e);let n=We.r,i=We.g,r=We.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=ne){se.fromWorkingColorSpace(We.copy(this),t);let e=We.r,n=We.g,i=We.b;return t!==ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Lo);let n=Ar(Ei.h,Lo.h,e),i=Ar(Ei.s,Lo.s,e),r=Ar(Ei.l,Lo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new wt;wt.NAMES=jd;var Zg=0,ts=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Xs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=$o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ic&&(n.blendSrc=this.blendSrc),this.blendDst!==sc&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$o&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qs=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new I,Oo=new lt,An=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oo.fromBufferAttribute(this,e),Oo.applyMatrix3(t),this.setXY(e,Oo.x,Oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vu&&(t.usage=this.usage),t}};var oa=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var aa=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}};var $g=0,Tn=new Ie,Wl=new ln,Os=new I,gn=new Qi,Tr=new Qi,He=new I,yn=class s extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?aa:oa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new le(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(gn.min,Tr.min),gn.expandByPoint(He),He.addVectors(gn.max,Tr.max),gn.expandByPoint(He)):(gn.expandByPoint(Tr.min),gn.expandByPoint(Tr.max))}gn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(t,c),He.add(Os)),i=Math.max(i,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,o=e.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<a;b++)c[b]=new I,h[b]=new I;let u=new I,d=new I,f=new I,_=new lt,g=new lt,m=new lt,p=new I,y=new I;function x(b,F,B){u.fromArray(i,b*3),d.fromArray(i,F*3),f.fromArray(i,B*3),_.fromArray(o,b*2),g.fromArray(o,F*2),m.fromArray(o,B*2),d.sub(u),f.sub(u),g.sub(_),m.sub(_);let H=1/(g.x*m.y-m.x*g.y);isFinite(H)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-g.y).multiplyScalar(H),y.copy(f).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(H),c[b].add(p),c[F].add(p),c[B].add(p),h[b].add(y),h[F].add(y),h[B].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let b=0,F=E.length;b<F;++b){let B=E[b],H=B.start,C=B.count;for(let N=H,U=H+C;N<U;N+=3)x(n[N+0],n[N+1],n[N+2])}let w=new I,M=new I,T=new I,P=new I;function v(b){T.fromArray(r,b*3),P.copy(T);let F=c[b];w.copy(F),w.sub(T.multiplyScalar(T.dot(F))).normalize(),M.crossVectors(P,F);let H=M.dot(h[b])<0?-1:1;l[b*4]=w.x,l[b*4+1]=w.y,l[b*4+2]=w.z,l[b*4+3]=H}for(let b=0,F=E.length;b<F;++b){let B=E[b],H=B.start,C=B.count;for(let N=H,U=H+C;N<U;N+=3)v(n[N+0]),v(n[N+1]),v(n[N+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new An(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},id=new Ie,Wi=new Js,No=new Hr,sd=new I,Ns=new I,Ds=new I,Us=new I,Xl=new I,Do=new I,Uo=new lt,Fo=new lt,Ho=new lt,rd=new I,od=new I,ad=new I,Bo=new I,ko=new I,Rt=class extends ln{constructor(t=new yn,e=new Qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Do.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Xl.fromBufferAttribute(u,t),o?Do.addScaledVector(Xl,h):Do.addScaledVector(Xl.sub(e),h))}e.add(Do)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(No.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(No,sd)===null||Wi.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(id.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(id),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,w=x;E<w;E+=3){let M=a.getX(E),T=a.getX(E+1),P=a.getX(E+2);i=zo(this,p,t,n,c,h,u,M,T,P),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let y=a.getX(m),x=a.getX(m+1),E=a.getX(m+2);i=zo(this,o,t,n,c,h,u,y,x,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,w=x;E<w;E+=3){let M=E,T=E+1,P=E+2;i=zo(this,p,t,n,c,h,u,M,T,P),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let y=m,x=m+1,E=m+2;i=zo(this,o,t,n,c,h,u,y,x,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Kg(s,t,e,n,i,r,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Ai,a),l===null)return null;ko.copy(a),ko.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ko);return c<e.near||c>e.far?null:{distance:c,point:ko.clone(),object:s}}function zo(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ns),s.getVertexPosition(l,Ds),s.getVertexPosition(c,Us);let h=Kg(s,t,e,n,Ns,Ds,Us,Bo);if(h){i&&(Uo.fromBufferAttribute(i,a),Fo.fromBufferAttribute(i,l),Ho.fromBufferAttribute(i,c),h.uv=zs.getInterpolation(Bo,Ns,Ds,Us,Uo,Fo,Ho,new lt)),r&&(Uo.fromBufferAttribute(r,a),Fo.fromBufferAttribute(r,l),Ho.fromBufferAttribute(r,c),h.uv1=zs.getInterpolation(Bo,Ns,Ds,Us,Uo,Fo,Ho,new lt),h.uv2=h.uv1),o&&(rd.fromBufferAttribute(o,a),od.fromBufferAttribute(o,l),ad.fromBufferAttribute(o,c),h.normal=zs.getInterpolation(Bo,Ns,Ds,Us,rd,od,ad,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};zs.getNormal(Ns,Ds,Us,u.normal),h.face=u}return h}var pe=class s extends yn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,i,o,2),_("x","z","y",1,-1,t,n,-e,i,o,3),_("x","y","z",1,-1,t,e,n,i,r,4),_("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function _(g,m,p,y,x,E,w,M,T,P,v){let b=E/T,F=w/P,B=E/2,H=w/2,C=M/2,N=T+1,U=P+1,W=0,V=0,X=new I;for(let J=0;J<U;J++){let Q=J*F-H;for(let tt=0;tt<N;tt++){let k=tt*b-B;X[g]=k*y,X[m]=Q*x,X[p]=C,c.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[p]=M>0?1:-1,h.push(X.x,X.y,X.z),u.push(tt/T),u.push(1-J/P),W+=1}}for(let J=0;J<P;J++)for(let Q=0;Q<T;Q++){let tt=d+Q+N*J,k=d+Q+N*(J+1),j=d+(Q+1)+N*(J+1),ht=d+(Q+1)+N*J;l.push(tt,k,ht),l.push(k,j,ht),V+=6}a.addGroup(f,V,v),f+=V,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function tr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){let t={};for(let e=0;e<s.length;e++){let n=tr(s[e]);for(let i in n)t[i]=n[i]}return t}function Jg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Qd(s){return s.getRenderTarget()===null?s.outputColorSpace:se.workingColorSpace}var jg={clone:tr,merge:je},Qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qg,this.fragmentShader=t_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=Jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},la=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xe=class extends la{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fs=-90,Hs=1,uc=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(Fs,Hs,t,e);i.layers=this.layers,this.add(i);let r=new Xe(Fs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new Xe(Fs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new Xe(Fs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new Xe(Fs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Fs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ca=class extends xn{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Zs,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dc=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(Rr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ji?ne:wn),this.texture=new ca(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pe(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ti});r.uniforms.tEquirect.value=e;let o=new Rt(i,r),a=e.minFilter;return e.minFilter===Nr&&(e.minFilter=bn),new uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Yl=new I,e_=new I,n_=new $t,Hn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Yl.subVectors(n,e).cross(e_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||n_.getNormalMatrix(t),i=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Hr,Go=new I,kr=class{constructor(t=new Hn,e=new Hn,n=new Hn,i=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],_=i[9],g=i[10],m=i[11],p=i[12],y=i[13],x=i[14],E=i[15];if(n[0].setComponents(l-r,d-c,m-f,E-p).normalize(),n[1].setComponents(l+r,d+c,m+f,E+p).normalize(),n[2].setComponents(l+o,d+h,m+_,E+y).normalize(),n[3].setComponents(l-o,d-h,m-_,E-y).normalize(),n[4].setComponents(l-a,d-u,m-g,E-x).normalize(),e===si)n[5].setComponents(l+a,d+u,m+g,E+x).normalize();else if(e===ea)n[5].setComponents(a,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Go.x=i.normal.x>0?t.max.x:t.min.x,Go.y=i.normal.y>0?t.max.y:t.min.y,Go.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function i_(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,f=u.byteLength,_=s.createBuffer();s.bindBuffer(h,_),s.bufferData(h,u,d),c.onUploadCallback();let g;if(u instanceof Float32Array)g=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)g=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=s.SHORT;else if(u instanceof Uint32Array)g=s.UNSIGNED_INT;else if(u instanceof Int32Array)g=s.INT;else if(u instanceof Int8Array)g=s.BYTE;else if(u instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,_=h.updateRanges;if(s.bindBuffer(u,c),f.count===-1&&_.length===0&&s.bufferSubData(u,0,d),_.length!==0){for(let g=0,m=_.length;g<m;g++){let p=_[g];e?s.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):s.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var nn=class s extends yn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],_=[],g=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let x=0;x<c;x++){let E=x*u-r;_.push(E,-y,0),g.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let x=y+c*p,E=y+c*(p+1),w=y+1+c*(p+1),M=y+1+c*p;f.push(x,E,M),f.push(E,w,M)}this.setIndex(f),this.setAttribute("position",new le(_,3)),this.setAttribute("normal",new le(g,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},s_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r_=`#ifdef USE_ALPHAHASH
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
#endif`,o_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,c_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h_=`#ifdef USE_AOMAP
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
#endif`,u_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d_=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,f_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,p_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,__=`#ifdef USE_IRIDESCENCE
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
#endif`,x_=`#ifdef USE_BUMPMAP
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
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,w_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,A_=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,R_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C_=`vec3 transformedNormal = objectNormal;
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
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N_="gl_FragColor = linearToOutputTexel( gl_FragColor );",D_=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,U_=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,F_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X_=`#ifdef USE_GRADIENTMAP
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
}`,Y_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K_=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,J_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,j_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,s0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,h0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,y0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,j0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,ux=`#define DISTANCE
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
}`,dx=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_x=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,yx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ex=`#define MATCAP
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
}`,Sx=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Mx=`#define NORMAL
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
}`,Tx=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bx=`#define PHONG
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
}`,wx=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cx=`#define TOON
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
}`,Ix=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Px=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ox=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Nx=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Ux=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Vt={alphahash_fragment:s_,alphahash_pars_fragment:r_,alphamap_fragment:o_,alphamap_pars_fragment:a_,alphatest_fragment:l_,alphatest_pars_fragment:c_,aomap_fragment:h_,aomap_pars_fragment:u_,batching_pars_vertex:d_,batching_vertex:f_,begin_vertex:p_,beginnormal_vertex:m_,bsdfs:g_,iridescence_fragment:__,bumpmap_pars_fragment:x_,clipping_planes_fragment:y_,clipping_planes_pars_fragment:v_,clipping_planes_pars_vertex:E_,clipping_planes_vertex:S_,color_fragment:M_,color_pars_fragment:T_,color_pars_vertex:b_,color_vertex:w_,common:A_,cube_uv_reflection_fragment:R_,defaultnormal_vertex:C_,displacementmap_pars_vertex:I_,displacementmap_vertex:P_,emissivemap_fragment:L_,emissivemap_pars_fragment:O_,colorspace_fragment:N_,colorspace_pars_fragment:D_,envmap_fragment:U_,envmap_common_pars_fragment:F_,envmap_pars_fragment:H_,envmap_pars_vertex:B_,envmap_physical_pars_fragment:J_,envmap_vertex:k_,fog_vertex:z_,fog_pars_vertex:G_,fog_fragment:V_,fog_pars_fragment:W_,gradientmap_pars_fragment:X_,lightmap_fragment:Y_,lightmap_pars_fragment:q_,lights_lambert_fragment:Z_,lights_lambert_pars_fragment:$_,lights_pars_begin:K_,lights_toon_fragment:j_,lights_toon_pars_fragment:Q_,lights_phong_fragment:t0,lights_phong_pars_fragment:e0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:o0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:d0,map_particle_fragment:f0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphcolor_vertex:_0,morphnormal_vertex:x0,morphtarget_pars_vertex:y0,morphtarget_vertex:v0,normal_fragment_begin:E0,normal_fragment_maps:S0,normal_pars_fragment:M0,normal_pars_vertex:T0,normal_vertex:b0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:I0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:O0,project_vertex:N0,dithering_fragment:D0,dithering_pars_fragment:U0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:k0,shadowmap_vertex:z0,shadowmask_pars_fragment:G0,skinbase_vertex:V0,skinning_pars_vertex:W0,skinning_vertex:X0,skinnormal_vertex:Y0,specularmap_fragment:q0,specularmap_pars_fragment:Z0,tonemapping_fragment:$0,tonemapping_pars_fragment:K0,transmission_fragment:J0,transmission_pars_fragment:j0,uv_pars_fragment:Q0,uv_pars_vertex:tx,uv_vertex:ex,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:rx,backgroundCube_frag:ox,cube_vert:ax,cube_frag:lx,depth_vert:cx,depth_frag:hx,distanceRGBA_vert:ux,distanceRGBA_frag:dx,equirect_vert:fx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:_x,meshbasic_frag:xx,meshlambert_vert:yx,meshlambert_frag:vx,meshmatcap_vert:Ex,meshmatcap_frag:Sx,meshnormal_vert:Mx,meshnormal_frag:Tx,meshphong_vert:bx,meshphong_frag:wx,meshphysical_vert:Ax,meshphysical_frag:Rx,meshtoon_vert:Cx,meshtoon_frag:Ix,points_vert:Px,points_frag:Lx,shadow_vert:Ox,shadow_frag:Nx,sprite_vert:Dx,sprite_frag:Ux},_t={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Vn={basic:{uniforms:je([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:je([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new wt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:je([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:je([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:je([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new wt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:je([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:je([_t.points,_t.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:je([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:je([_t.common,_t.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:je([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:je([_t.sprite,_t.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:je([_t.common,_t.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:je([_t.lights,_t.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Vn.physical={uniforms:je([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Vo={r:0,b:0,g:0};function Fx(s,t,e,n,i,r,o){let a=new wt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function _(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?g(a,l):x&&x.isColor&&(g(x,1),y=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===ba)?(h===void 0&&(h=new Rt(new pe(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:tr(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=se.getTransfer(x.colorSpace)!==fe,(u!==x||d!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Rt(new nn(2,2),new ai({name:"BackgroundMaterial",uniforms:tr(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=se.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function g(m,p){m.getRGB(Vo,Qd(s)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(a,l)},render:_}}function Hx(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(C,N,U,W,V){let X=!1;if(o){let J=g(W,U,N);c!==J&&(c=J,f(c.object)),X=p(C,W,U,V),X&&y(C,W,U,V)}else{let J=N.wireframe===!0;(c.geometry!==W.id||c.program!==U.id||c.wireframe!==J)&&(c.geometry=W.id,c.program=U.id,c.wireframe=J,X=!0)}V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,P(C,N,U,W),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(C){return n.isWebGL2?s.bindVertexArray(C):r.bindVertexArrayOES(C)}function _(C){return n.isWebGL2?s.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function g(C,N,U){let W=U.wireframe===!0,V=a[C.id];V===void 0&&(V={},a[C.id]=V);let X=V[N.id];X===void 0&&(X={},V[N.id]=X);let J=X[W];return J===void 0&&(J=m(d()),X[W]=J),J}function m(C){let N=[],U=[],W=[];for(let V=0;V<i;V++)N[V]=0,U[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:W,object:C,attributes:{},index:null}}function p(C,N,U,W){let V=c.attributes,X=N.attributes,J=0,Q=U.getAttributes();for(let tt in Q)if(Q[tt].location>=0){let j=V[tt],ht=X[tt];if(ht===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(ht=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(ht=C.instanceColor)),j===void 0||j.attribute!==ht||ht&&j.data!==ht.data)return!0;J++}return c.attributesNum!==J||c.index!==W}function y(C,N,U,W){let V={},X=N.attributes,J=0,Q=U.getAttributes();for(let tt in Q)if(Q[tt].location>=0){let j=X[tt];j===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));let ht={};ht.attribute=j,j&&j.data&&(ht.data=j.data),V[tt]=ht,J++}c.attributes=V,c.attributesNum=J,c.index=W}function x(){let C=c.newAttributes;for(let N=0,U=C.length;N<U;N++)C[N]=0}function E(C){w(C,0)}function w(C,N){let U=c.newAttributes,W=c.enabledAttributes,V=c.attributeDivisors;U[C]=1,W[C]===0&&(s.enableVertexAttribArray(C),W[C]=1),V[C]!==N&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,N),V[C]=N)}function M(){let C=c.newAttributes,N=c.enabledAttributes;for(let U=0,W=N.length;U<W;U++)N[U]!==C[U]&&(s.disableVertexAttribArray(U),N[U]=0)}function T(C,N,U,W,V,X,J){J===!0?s.vertexAttribIPointer(C,N,U,V,X):s.vertexAttribPointer(C,N,U,W,V,X)}function P(C,N,U,W){if(n.isWebGL2===!1&&(C.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let V=W.attributes,X=U.getAttributes(),J=N.defaultAttributeValues;for(let Q in X){let tt=X[Q];if(tt.location>=0){let k=V[Q];if(k===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),k!==void 0){let j=k.normalized,ht=k.itemSize,bt=e.get(k);if(bt===void 0)continue;let ut=bt.buffer,Et=bt.type,Ct=bt.bytesPerElement,yt=n.isWebGL2===!0&&(Et===s.INT||Et===s.UNSIGNED_INT||k.gpuType===zd);if(k.isInterleavedBufferAttribute){let St=k.data,O=St.stride,nt=k.offset;if(St.isInstancedInterleavedBuffer){for(let $=0;$<tt.locationSize;$++)w(tt.location+$,St.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let $=0;$<tt.locationSize;$++)E(tt.location+$);s.bindBuffer(s.ARRAY_BUFFER,ut);for(let $=0;$<tt.locationSize;$++)T(tt.location+$,ht/tt.locationSize,Et,j,O*Ct,(nt+ht/tt.locationSize*$)*Ct,yt)}else{if(k.isInstancedBufferAttribute){for(let St=0;St<tt.locationSize;St++)w(tt.location+St,k.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let St=0;St<tt.locationSize;St++)E(tt.location+St);s.bindBuffer(s.ARRAY_BUFFER,ut);for(let St=0;St<tt.locationSize;St++)T(tt.location+St,ht/tt.locationSize,Et,j,ht*Ct,ht/tt.locationSize*St*Ct,yt)}}else if(J!==void 0){let j=J[Q];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(tt.location,j);break;case 3:s.vertexAttrib3fv(tt.location,j);break;case 4:s.vertexAttrib4fv(tt.location,j);break;default:s.vertexAttrib1fv(tt.location,j)}}}}M()}function v(){B();for(let C in a){let N=a[C];for(let U in N){let W=N[U];for(let V in W)_(W[V].object),delete W[V];delete N[U]}delete a[C]}}function b(C){if(a[C.id]===void 0)return;let N=a[C.id];for(let U in N){let W=N[U];for(let V in W)_(W[V].object),delete W[V];delete N[U]}delete a[C.id]}function F(C){for(let N in a){let U=a[N];if(U[C.id]===void 0)continue;let W=U[C.id];for(let V in W)_(W[V].object),delete W[V];delete U[C.id]}}function B(){H(),h=!0,c!==l&&(c=l,f(c.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:B,resetDefaultState:H,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:E,disableUnusedAttributes:M}}function Bx(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,_;if(i)f=s,_="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[_](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<d;_++)this.render(h[_],u[_]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];e.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function kx(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,E=o||t.has("OES_texture_float"),w=x&&E,M=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:E,floatVertexTextures:w,maxSamples:M}}function zx(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Hn,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||_===null||_.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,x=y*4,E=p.clippingState||null;l.value=E,E=h(_,d,x,f);for(let w=0;w!==x;++w)E[w]=e[w];p.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,_){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=f+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,E=f;x!==g;++x,E+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Gx(s){let t=new WeakMap;function e(o,a){return a===Or?o.mapping=Zs:a===rc&&(o.mapping=$s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Or||a===rc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new dc(l.height/2);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ha=class extends la{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gs=4,ld=[.125,.215,.35,.446,.526,.582],Zi=20,ql=new ha,cd=new wt,Zl=null,$l=0,Kl=0,Yi=(1+Math.sqrt(5))/2,Bs=1/Yi,hd=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Yi,Bs),new I(0,Yi,-Bs),new I(Bs,0,Yi),new I(-Bs,0,Yi),new I(Yi,Bs,0),new I(-Yi,Bs,0)],ua=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zl,$l,Kl),t.scissorTest=!1,Wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zs||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Dr,format:Bn,colorSpace:ri,depthBuffer:!1},i=ud(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ud(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vx(r)),this._blurMaterial=Wx(r,t,e)}return i}_compileMaterial(t){let e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,ql)}_sceneToCubeUV(t,e,n,i){let a=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(cd),h.toneMapping=bi,h.autoClear=!1;let f=new Qs({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),_=new Rt(new pe,f),g=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,g=!0):(f.color.copy(cd),g=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Wo(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Zs||t.mapping===$s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Wo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ql)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=hd[(i-1)%hd.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Rt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let p=[],y=0;for(let T=0;T<Zi;++T){let P=T/g,v=Math.exp(-P*P/2);p.push(v),T===0?y+=v:T<m&&(y+=2*v)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-n;let E=this._sizeLods[i],w=3*E*(i>x-Gs?i-x+Gs:0),M=4*(this._cubeSize-E);Wo(e,w,M,3*E,2*E),l.setRenderTarget(e),l.render(u,ql)}};function Vx(s){let t=[],e=[],n=[],i=s,r=s-Gs+1+ld.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Gs?l=ld[o-s+Gs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,g=3,m=2,p=1,y=new Float32Array(g*_*f),x=new Float32Array(m*_*f),E=new Float32Array(p*_*f);for(let M=0;M<f;M++){let T=M%3*2/3-1,P=M>2?0:-1,v=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(v,g*_*M),x.set(d,m*_*M);let b=[M,M,M,M,M,M];E.set(b,p*_*M)}let w=new yn;w.setAttribute("position",new An(y,g)),w.setAttribute("uv",new An(x,m)),w.setAttribute("faceIndex",new An(E,p)),t.push(w),i>Gs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ud(s,t,e){let n=new oi(s,t,e);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Wx(s,t,e){let n=new Float32Array(Zi),i=new I(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function dd(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function fd(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function Xx(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Or||l===rc,h=l===Zs||l===$s;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new ua(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new ua(s));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Yx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function qx(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);for(let _ in d.morphAttributes){let g=d.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let _ in d)t.update(d[_],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let _ in f){let g=f[_];for(let m=0,p=g.length;m<p;m++)t.update(g[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,_=u.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let x=0,E=y.length;x<E;x+=3){let w=y[x+0],M=y[x+1],T=y[x+2];d.push(w,M,M,T,T,w)}}else if(_!==void 0){let y=_.array;g=_.version;for(let x=0,E=y.length/3-1;x<E;x+=3){let w=x+0,M=x+1,T=x+2;d.push(w,M,M,T,T,w)}}else return;let m=new(Jd(d)?aa:oa)(d,1);m.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Zx(s,t,e,n){let i=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,_){s.drawElements(r,_,a,f*l),e.update(_,r,1)}function u(f,_,g){if(g===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,_,a,f*l,g),e.update(_,r,g)}function d(f,_,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<g;p++)this.render(f[p]/l,_[p]);else{m.multiDrawElementsWEBGL(r,_,0,a,f,0,g);let p=0;for(let y=0;y<g;y++)p+=_[y];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function $x(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Kx(s,t){return s[0]-t[0]}function Jx(s,t){return Math.abs(t[1])-Math.abs(s[1])}function jx(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new ge,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=f!==void 0?f.length:0,g=r.get(h);if(g===void 0||g.count!==_){let C=function(){B.dispose(),r.delete(h),h.removeEventListener("dispose",C)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,w=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],P=0;y===!0&&(P=1),x===!0&&(P=2),E===!0&&(P=3);let v=h.attributes.position.count*P,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let F=new Float32Array(v*b*4*_),B=new ra(F,v,b,_);B.type=Mi,B.needsUpdate=!0;let H=P*4;for(let N=0;N<_;N++){let U=w[N],W=M[N],V=T[N],X=v*b*4*N;for(let J=0;J<U.count;J++){let Q=J*H;y===!0&&(o.fromBufferAttribute(U,J),F[X+Q+0]=o.x,F[X+Q+1]=o.y,F[X+Q+2]=o.z,F[X+Q+3]=0),x===!0&&(o.fromBufferAttribute(W,J),F[X+Q+4]=o.x,F[X+Q+5]=o.y,F[X+Q+6]=o.z,F[X+Q+7]=0),E===!0&&(o.fromBufferAttribute(V,J),F[X+Q+8]=o.x,F[X+Q+9]=o.y,F[X+Q+10]=o.z,F[X+Q+11]=V.itemSize===4?o.w:1)}}g={count:_,texture:B,size:new lt(v,b)},r.set(h,g),h.addEventListener("dispose",C)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}else{let f=d===void 0?0:d.length,_=n[h.id];if(_===void 0||_.length!==f){_=[];for(let x=0;x<f;x++)_[x]=[x,0];n[h.id]=_}for(let x=0;x<f;x++){let E=_[x];E[0]=x,E[1]=d[x]}_.sort(Jx);for(let x=0;x<8;x++)x<f&&_[x][1]?(a[x][0]=_[x][0],a[x][1]=_[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Kx);let g=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let E=a[x],w=E[0],M=E[1];w!==Number.MAX_SAFE_INTEGER&&M?(g&&h.getAttribute("morphTarget"+x)!==g[w]&&h.setAttribute("morphTarget"+x,g[w]),m&&h.getAttribute("morphNormal"+x)!==m[w]&&h.setAttribute("morphNormal"+x,m[w]),i[x]=M,p+=M):(g&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Qx(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var da=class extends xn{constructor(t,e,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:Ki,h!==Ki&&h!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=Si),n===void 0&&h===Ks&&(n=$i),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=l!==void 0?l:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ef=new xn,nf=new da(1,1);nf.compareFunction=Kd;var sf=new ra,rf=new hc,of=new ca,pd=[],md=[],gd=new Float32Array(16),_d=new Float32Array(9),xd=new Float32Array(4);function sr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=pd[i];if(r===void 0&&(r=new Float32Array(i),pd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ra(s,t){let e=md[t];e===void 0&&(e=new Int32Array(t),md[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ty(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ey(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function ny(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function iy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function sy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Le(e,n))return;xd.set(n),s.uniformMatrix2fv(this.addr,!1,xd),Oe(e,n)}}function ry(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Le(e,n))return;_d.set(n),s.uniformMatrix3fv(this.addr,!1,_d),Oe(e,n)}}function oy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Le(e,n))return;gd.set(n),s.uniformMatrix4fv(this.addr,!1,gd),Oe(e,n)}}function ay(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ly(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function cy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function uy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function dy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function fy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function py(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function my(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?nf:ef;e.setTexture2D(t||r,i)}function gy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||rf,i)}function _y(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||of,i)}function xy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||sf,i)}function yy(s){switch(s){case 5126:return ty;case 35664:return ey;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return xy}}function vy(s,t){s.uniform1fv(this.addr,t)}function Ey(s,t){let e=sr(t,this.size,2);s.uniform2fv(this.addr,e)}function Sy(s,t){let e=sr(t,this.size,3);s.uniform3fv(this.addr,e)}function My(s,t){let e=sr(t,this.size,4);s.uniform4fv(this.addr,e)}function Ty(s,t){let e=sr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function by(s,t){let e=sr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function wy(s,t){let e=sr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ay(s,t){s.uniform1iv(this.addr,t)}function Ry(s,t){s.uniform2iv(this.addr,t)}function Cy(s,t){s.uniform3iv(this.addr,t)}function Iy(s,t){s.uniform4iv(this.addr,t)}function Py(s,t){s.uniform1uiv(this.addr,t)}function Ly(s,t){s.uniform2uiv(this.addr,t)}function Oy(s,t){s.uniform3uiv(this.addr,t)}function Ny(s,t){s.uniform4uiv(this.addr,t)}function Dy(s,t,e){let n=this.cache,i=t.length,r=Ra(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ef,r[o])}function Uy(s,t,e){let n=this.cache,i=t.length,r=Ra(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||rf,r[o])}function Fy(s,t,e){let n=this.cache,i=t.length,r=Ra(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||of,r[o])}function Hy(s,t,e){let n=this.cache,i=t.length,r=Ra(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||sf,r[o])}function By(s){switch(s){case 5126:return vy;case 35664:return Ey;case 35665:return Sy;case 35666:return My;case 35674:return Ty;case 35675:return by;case 35676:return wy;case 5124:case 35670:return Ay;case 35667:case 35671:return Ry;case 35668:case 35672:return Cy;case 35669:case 35673:return Iy;case 5125:return Py;case 36294:return Ly;case 36295:return Oy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Hy}}var fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yy(e.type)}},pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=By(e.type)}},mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function yd(s,t){s.seq.push(t),s.map[t.id]=t}function ky(s,t,e){let n=s.name,i=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),o=Jl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){yd(e,c===void 0?new fc(a,s,t):new pc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new mc(a),yd(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);ky(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function vd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var zy=37297,Gy=0;function Vy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Wy(s){let t=se.getPrimaries(se.workingColorSpace),e=se.getPrimaries(s),n;switch(t===e?n="":t===ta&&e===Qo?n="LinearDisplayP3ToLinearSRGB":t===Qo&&e===ta&&(n="LinearSRGBToLinearDisplayP3"),s){case ri:case wa:return[n,"LinearTransferOETF"];case ne:case Yc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Ed(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Vy(s.getShaderSource(t),o)}else return i}function Xy(s,t){let e=Wy(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Yy(s,t){let e;switch(t){case jm:e="Linear";break;case Qm:e="Reinhard";break;case tg:e="OptimizedCineon";break;case Wc:e="ACESFilmic";break;case ng:e="AgX";break;case eg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function qy(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Vs).join(`
`)}function Zy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Vs).join(`
`)}function $y(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ky(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Vs(s){return s!==""}function Sd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Md(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(s){return s.replace(Jy,Qy)}var jy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Qy(s,t){let e=Vt[t];if(e===void 0){let n=jy.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Td(s){return s.replace(tv,ev)}function ev(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bd(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function nv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qr?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Vc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function iv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Zs:case $s:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case $s:t="ENVMAP_MODE_REFRACTION";break}return t}function rv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bd:t="ENVMAP_BLENDING_MULTIPLY";break;case Km:t="ENVMAP_BLENDING_MIX";break;case Jm:t="ENVMAP_BLENDING_ADD";break}return t}function ov(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function av(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=nv(e),c=iv(e),h=sv(e),u=rv(e),d=ov(e),f=e.isWebGL2?"":qy(e),_=Zy(e),g=$y(r),m=i.createProgram(),p,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vs).join(`
`),y.length>0&&(y+=`
`)):(p=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),y=[f,bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==bi?Yy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Xy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),o=gc(o),o=Sd(o,e),o=Md(o,e),a=gc(a),a=Sd(a,e),a=Md(a,e),o=Td(o),a=Td(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let E=x+p+o,w=x+y+a,M=vd(i,i.VERTEX_SHADER,E),T=vd(i,i.FRAGMENT_SHADER,w);i.attachShader(m,M),i.attachShader(m,T),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function P(B){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(m).trim(),C=i.getShaderInfoLog(M).trim(),N=i.getShaderInfoLog(T).trim(),U=!0,W=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,T);else{let V=Ed(i,M,"vertex"),X=Ed(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+V+`
`+X)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(C===""||N==="")&&(W=!1);W&&(B.diagnostics={runnable:U,programLog:H,vertexShader:{log:C,prefix:p},fragmentShader:{log:N,prefix:y}})}i.deleteShader(M),i.deleteShader(T),v=new qs(i,m),b=Ky(i,m)}let v;this.getUniforms=function(){return v===void 0&&P(this),v};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(m,zy)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var lv=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xc(t),e.set(t,n)),n}},xc=class{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}};function cv(s,t,e,n,i,r,o){let a=new Br,l=new _c,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return v===0?"uv":`uv${v}`}function m(v,b,F,B,H){let C=B.fog,N=H.geometry,U=v.isMeshStandardMaterial?B.environment:null,W=(v.isMeshStandardMaterial?e:t).get(v.envMap||U),V=W&&W.mapping===ba?W.image.height:null,X=_[v.type];v.precision!==null&&(f=i.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Q=J!==void 0?J.length:0,tt=0;N.morphAttributes.position!==void 0&&(tt=1),N.morphAttributes.normal!==void 0&&(tt=2),N.morphAttributes.color!==void 0&&(tt=3);let k,j,ht,bt;if(X){let $e=Vn[X];k=$e.vertexShader,j=$e.fragmentShader}else k=v.vertexShader,j=v.fragmentShader,l.update(v),ht=l.getVertexShaderID(v),bt=l.getFragmentShaderID(v);let ut=s.getRenderTarget(),Et=H.isInstancedMesh===!0,Ct=H.isBatchedMesh===!0,yt=!!v.map,St=!!v.matcap,O=!!W,nt=!!v.aoMap,$=!!v.lightMap,at=!!v.bumpMap,K=!!v.normalMap,It=!!v.displacementMap,vt=!!v.emissiveMap,A=!!v.metalnessMap,S=!!v.roughnessMap,G=v.anisotropy>0,ot=v.clearcoat>0,it=v.iridescence>0,et=v.sheen>0,At=v.transmission>0,xt=G&&!!v.anisotropyMap,Mt=ot&&!!v.clearcoatMap,Nt=ot&&!!v.clearcoatNormalMap,Bt=ot&&!!v.clearcoatRoughnessMap,st=it&&!!v.iridescenceMap,Yt=it&&!!v.iridescenceThicknessMap,L=et&&!!v.sheenColorMap,rt=et&&!!v.sheenRoughnessMap,gt=!!v.specularMap,dt=!!v.specularColorMap,Pt=!!v.specularIntensityMap,qt=At&&!!v.transmissionMap,Jt=At&&!!v.thicknessMap,Wt=!!v.gradientMap,mt=!!v.alphaMap,D=v.alphaTest>0,ft=!!v.alphaHash,pt=!!v.extensions,Dt=!!N.attributes.uv1,Lt=!!N.attributes.uv2,te=!!N.attributes.uv3,ee=bi;return v.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ee=s.toneMapping),{isWebGL2:h,shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:k,fragmentShader:j,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Ct,instancing:Et,instancingColor:Et&&H.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ri,map:yt,matcap:St,envMap:O,envMapMode:O&&W.mapping,envMapCubeUVHeight:V,aoMap:nt,lightMap:$,bumpMap:at,normalMap:K,displacementMap:d&&It,emissiveMap:vt,normalMapObjectSpace:K&&v.normalMapType===pg,normalMapTangentSpace:K&&v.normalMapType===$d,metalnessMap:A,roughnessMap:S,anisotropy:G,anisotropyMap:xt,clearcoat:ot,clearcoatMap:Mt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:Bt,iridescence:it,iridescenceMap:st,iridescenceThicknessMap:Yt,sheen:et,sheenColorMap:L,sheenRoughnessMap:rt,specularMap:gt,specularColorMap:dt,specularIntensityMap:Pt,transmission:At,transmissionMap:qt,thicknessMap:Jt,gradientMap:Wt,opaque:v.transparent===!1&&v.blending===Xs,alphaMap:mt,alphaTest:D,alphaHash:ft,combine:v.combine,mapUv:yt&&g(v.map.channel),aoMapUv:nt&&g(v.aoMap.channel),lightMapUv:$&&g(v.lightMap.channel),bumpMapUv:at&&g(v.bumpMap.channel),normalMapUv:K&&g(v.normalMap.channel),displacementMapUv:It&&g(v.displacementMap.channel),emissiveMapUv:vt&&g(v.emissiveMap.channel),metalnessMapUv:A&&g(v.metalnessMap.channel),roughnessMapUv:S&&g(v.roughnessMap.channel),anisotropyMapUv:xt&&g(v.anisotropyMap.channel),clearcoatMapUv:Mt&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:L&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:rt&&g(v.sheenRoughnessMap.channel),specularMapUv:gt&&g(v.specularMap.channel),specularColorMapUv:dt&&g(v.specularColorMap.channel),specularIntensityMapUv:Pt&&g(v.specularIntensityMap.channel),transmissionMapUv:qt&&g(v.transmissionMap.channel),thicknessMapUv:Jt&&g(v.thicknessMap.channel),alphaMapUv:mt&&g(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(K||G),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Dt,vertexUv2s:Lt,vertexUv3s:te,pointsUvs:H.isPoints===!0&&!!N.attributes.uv&&(yt||mt),fog:!!C,useFog:v.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:H.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:tt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:ee,useLegacyLights:s._useLegacyLights,decodeVideoTexture:yt&&v.map.isVideoTexture===!0&&se.getTransfer(v.map.colorSpace)===fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===on,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:pt&&v.extensions.derivatives===!0,extensionFragDepth:pt&&v.extensions.fragDepth===!0,extensionDrawBuffers:pt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:pt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pt&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)b.push(F),b.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(y(b,v),x(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function y(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function E(v){let b=_[v.type],F;if(b){let B=Vn[b];F=jg.clone(B.uniforms)}else F=v.uniforms;return F}function w(v,b){let F;for(let B=0,H=c.length;B<H;B++){let C=c[B];if(C.cacheKey===b){F=C,++F.usedTimes;break}}return F===void 0&&(F=new av(s,b,v,r),c.push(F)),F}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),v.destroy()}}function T(v){l.remove(v)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:P}}function hv(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function uv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function wd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ad(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,_,g,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,_,g,m){let p=o(u,d,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,_,g,m){let p=o(u,d,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||uv),n.length>1&&n.sort(d||wd),i.length>1&&i.sort(d||wd)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function dv(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Ad,s.set(n,[o])):i>=r.length?(o=new Ad,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function fv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new wt};break;case"SpotLight":e={position:new I,direction:new I,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function pv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var mv=0;function gv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function _v(s,t){let e=new fv,n=pv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new I);let r=new I,o=new Ie,a=new Ie;function l(h,u){let d=0,f=0,_=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let g=0,m=0,p=0,y=0,x=0,E=0,w=0,M=0,T=0,P=0,v=0;h.sort(gv);let b=u===!0?Math.PI:1;for(let B=0,H=h.length;B<H;B++){let C=h[B],N=C.color,U=C.intensity,W=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=N.r*U*b,f+=N.g*U*b,_+=N.b*U*b;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],U);v++}else if(C.isDirectionalLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity*b),C.castShadow){let J=C.shadow,Q=n.get(C);Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=C.shadow.matrix,E++}i.directional[g]=X,g++}else if(C.isSpotLight){let X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(N).multiplyScalar(U*b),X.distance=W,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[p]=X;let J=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,J.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[p]=J.matrix,C.castShadow){let Q=n.get(C);Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,i.spotShadow[p]=Q,i.spotShadowMap[p]=V,M++}p++}else if(C.isRectAreaLight){let X=e.get(C);X.color.copy(N).multiplyScalar(U),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[y]=X,y++}else if(C.isPointLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity*b),X.distance=C.distance,X.decay=C.decay,C.castShadow){let J=C.shadow,Q=n.get(C);Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,Q.shadowCameraNear=J.camera.near,Q.shadowCameraFar=J.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=X,m++}else if(C.isHemisphereLight){let X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(U*b),X.groundColor.copy(C.groundColor).multiplyScalar(U*b),i.hemi[x]=X,x++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=_;let F=i.hash;(F.directionalLength!==g||F.pointLength!==m||F.spotLength!==p||F.rectAreaLength!==y||F.hemiLength!==x||F.numDirectionalShadows!==E||F.numPointShadows!==w||F.numSpotShadows!==M||F.numSpotMaps!==T||F.numLightProbes!==v)&&(i.directional.length=g,i.spot.length=p,i.rectArea.length=y,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=v,F.directionalLength=g,F.pointLength=m,F.spotLength=p,F.rectAreaLength=y,F.hemiLength=x,F.numDirectionalShadows=E,F.numPointShadows=w,F.numSpotShadows=M,F.numSpotMaps=T,F.numLightProbes=v,i.version=mv++)}function c(h,u){let d=0,f=0,_=0,g=0,m=0,p=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let E=h[y];if(E.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),d++}else if(E.isSpotLight){let w=i.spot[_];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),_++}else if(E.isRectAreaLight){let w=i.rectArea[g];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),a.identity(),o.copy(E.matrixWorld),o.premultiply(p),a.extractRotation(o),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:i}}function Rd(s,t){let e=new _v(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function xv(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Rd(s,t),e.set(r,[l])):o>=a.length?(l=new Rd(s,t),a.push(l)):l=a[o],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var yc=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vc=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`;function Ev(s,t,e){let n=new kr,i=new lt,r=new lt,o=new ge,a=new yc({depthPacking:fg}),l=new vc,c={},h=e.maxTextureSize,u={[Ai]:an,[an]:Ai,[on]:on},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:yv,fragmentShader:vv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new yn;_.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Rt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let p=this.type;this.render=function(M,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let v=s.getRenderTarget(),b=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Ti),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=p!==Fn&&this.type===Fn,C=p===Fn&&this.type!==Fn;for(let N=0,U=M.length;N<U;N++){let W=M[N],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let X=V.getFrameExtents();if(i.multiply(X),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,V.mapSize.y=r.y)),V.map===null||H===!0||C===!0){let Q=this.type!==Fn?{minFilter:Qe,magFilter:Qe}:{};V.map!==null&&V.map.dispose(),V.map=new oi(i.x,i.y,Q),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let J=V.getViewportCount();for(let Q=0;Q<J;Q++){let tt=V.getViewport(Q);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),B.viewport(o),V.updateMatrices(W,Q),n=V.getFrustum(),E(T,P,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===Fn&&y(V,P),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(v,b,F)};function y(M,T){let P=t.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new oi(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,P,d,g,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,P,f,g,null)}function x(M,T,P,v){let b=null,F=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)b=F;else if(b=P.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let B=b.uuid,H=T.uuid,C=c[B];C===void 0&&(C={},c[B]=C);let N=C[H];N===void 0&&(N=b.clone(),C[H]=N,T.addEventListener("dispose",w)),b=N}if(b.visible=T.visible,b.wireframe=T.wireframe,v===Fn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=s.properties.get(b);B.light=P}return b}function E(M,T,P,v,b){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Fn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let H=t.update(M),C=M.material;if(Array.isArray(C)){let N=H.groups;for(let U=0,W=N.length;U<W;U++){let V=N[U],X=C[V.materialIndex];if(X&&X.visible){let J=x(M,X,v,b);M.onBeforeShadow(s,M,T,P,H,J,V),s.renderBufferDirect(P,null,H,J,M,V),M.onAfterShadow(s,M,T,P,H,J,V)}}}else if(C.visible){let N=x(M,C,v,b);M.onBeforeShadow(s,M,T,P,H,N,null),s.renderBufferDirect(P,null,H,N,M,null),M.onAfterShadow(s,M,T,P,H,N,null)}}let B=M.children;for(let H=0,C=B.length;H<C;H++)E(B[H],T,P,v,b)}function w(M){M.target.removeEventListener("dispose",w);for(let P in c){let v=c[P],b=M.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}function Sv(s,t,e){let n=e.isWebGL2;function i(){let D=!1,ft=new ge,pt=null,Dt=new ge(0,0,0,0);return{setMask:function(Lt){pt!==Lt&&!D&&(s.colorMask(Lt,Lt,Lt,Lt),pt=Lt)},setLocked:function(Lt){D=Lt},setClear:function(Lt,te,ee,Ue,$e){$e===!0&&(Lt*=Ue,te*=Ue,ee*=Ue),ft.set(Lt,te,ee,Ue),Dt.equals(ft)===!1&&(s.clearColor(Lt,te,ee,Ue),Dt.copy(ft))},reset:function(){D=!1,pt=null,Dt.set(-1,0,0,0)}}}function r(){let D=!1,ft=null,pt=null,Dt=null;return{setTest:function(Lt){Lt?Ct(s.DEPTH_TEST):yt(s.DEPTH_TEST)},setMask:function(Lt){ft!==Lt&&!D&&(s.depthMask(Lt),ft=Lt)},setFunc:function(Lt){if(pt!==Lt){switch(Lt){case Vm:s.depthFunc(s.NEVER);break;case Wm:s.depthFunc(s.ALWAYS);break;case Xm:s.depthFunc(s.LESS);break;case $o:s.depthFunc(s.LEQUAL);break;case Ym:s.depthFunc(s.EQUAL);break;case qm:s.depthFunc(s.GEQUAL);break;case Zm:s.depthFunc(s.GREATER);break;case $m:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=Lt}},setLocked:function(Lt){D=Lt},setClear:function(Lt){Dt!==Lt&&(s.clearDepth(Lt),Dt=Lt)},reset:function(){D=!1,ft=null,pt=null,Dt=null}}}function o(){let D=!1,ft=null,pt=null,Dt=null,Lt=null,te=null,ee=null,Ue=null,$e=null;return{setTest:function(ae){D||(ae?Ct(s.STENCIL_TEST):yt(s.STENCIL_TEST))},setMask:function(ae){ft!==ae&&!D&&(s.stencilMask(ae),ft=ae)},setFunc:function(ae,Ke,Gn){(pt!==ae||Dt!==Ke||Lt!==Gn)&&(s.stencilFunc(ae,Ke,Gn),pt=ae,Dt=Ke,Lt=Gn)},setOp:function(ae,Ke,Gn){(te!==ae||ee!==Ke||Ue!==Gn)&&(s.stencilOp(ae,Ke,Gn),te=ae,ee=Ke,Ue=Gn)},setLocked:function(ae){D=ae},setClear:function(ae){$e!==ae&&(s.clearStencil(ae),$e=ae)},reset:function(){D=!1,ft=null,pt=null,Dt=null,Lt=null,te=null,ee=null,Ue=null,$e=null}}}let a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},_=new WeakMap,g=[],m=null,p=!1,y=null,x=null,E=null,w=null,M=null,T=null,P=null,v=new wt(0,0,0),b=0,F=!1,B=null,H=null,C=null,N=null,U=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(J)[1]),V=X>=1):J.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),V=X>=2);let Q=null,tt={},k=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),ht=new ge().fromArray(k),bt=new ge().fromArray(j);function ut(D,ft,pt,Dt){let Lt=new Uint8Array(4),te=s.createTexture();s.bindTexture(D,te),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ee=0;ee<pt;ee++)n&&(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)?s.texImage3D(ft,0,s.RGBA,1,1,Dt,0,s.RGBA,s.UNSIGNED_BYTE,Lt):s.texImage2D(ft+ee,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Lt);return te}let Et={};Et[s.TEXTURE_2D]=ut(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Et[s.TEXTURE_2D_ARRAY]=ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ct(s.DEPTH_TEST),l.setFunc($o),vt(!1),A(au),Ct(s.CULL_FACE),K(Ti);function Ct(D){d[D]!==!0&&(s.enable(D),d[D]=!0)}function yt(D){d[D]!==!1&&(s.disable(D),d[D]=!1)}function St(D,ft){return f[D]!==ft?(s.bindFramebuffer(D,ft),f[D]=ft,n&&(D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ft),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ft)),!0):!1}function O(D,ft){let pt=g,Dt=!1;if(D)if(pt=_.get(ft),pt===void 0&&(pt=[],_.set(ft,pt)),D.isWebGLMultipleRenderTargets){let Lt=D.texture;if(pt.length!==Lt.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let te=0,ee=Lt.length;te<ee;te++)pt[te]=s.COLOR_ATTACHMENT0+te;pt.length=Lt.length,Dt=!0}}else pt[0]!==s.COLOR_ATTACHMENT0&&(pt[0]=s.COLOR_ATTACHMENT0,Dt=!0);else pt[0]!==s.BACK&&(pt[0]=s.BACK,Dt=!0);Dt&&(e.isWebGL2?s.drawBuffers(pt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(pt))}function nt(D){return m!==D?(s.useProgram(D),m=D,!0):!1}let $={[qi]:s.FUNC_ADD,[Rm]:s.FUNC_SUBTRACT,[Cm]:s.FUNC_REVERSE_SUBTRACT};if(n)$[uu]=s.MIN,$[du]=s.MAX;else{let D=t.get("EXT_blend_minmax");D!==null&&($[uu]=D.MIN_EXT,$[du]=D.MAX_EXT)}let at={[Im]:s.ZERO,[Pm]:s.ONE,[Lm]:s.SRC_COLOR,[ic]:s.SRC_ALPHA,[Hm]:s.SRC_ALPHA_SATURATE,[Um]:s.DST_COLOR,[Nm]:s.DST_ALPHA,[Om]:s.ONE_MINUS_SRC_COLOR,[sc]:s.ONE_MINUS_SRC_ALPHA,[Fm]:s.ONE_MINUS_DST_COLOR,[Dm]:s.ONE_MINUS_DST_ALPHA,[Bm]:s.CONSTANT_COLOR,[km]:s.ONE_MINUS_CONSTANT_COLOR,[zm]:s.CONSTANT_ALPHA,[Gm]:s.ONE_MINUS_CONSTANT_ALPHA};function K(D,ft,pt,Dt,Lt,te,ee,Ue,$e,ae){if(D===Ti){p===!0&&(yt(s.BLEND),p=!1);return}if(p===!1&&(Ct(s.BLEND),p=!0),D!==Am){if(D!==y||ae!==F){if((x!==qi||M!==qi)&&(s.blendEquation(s.FUNC_ADD),x=qi,M=qi),ae)switch(D){case Xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lu:s.blendFunc(s.ONE,s.ONE);break;case cu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lu:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case cu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,w=null,T=null,P=null,v.set(0,0,0),b=0,y=D,F=ae}return}Lt=Lt||ft,te=te||pt,ee=ee||Dt,(ft!==x||Lt!==M)&&(s.blendEquationSeparate($[ft],$[Lt]),x=ft,M=Lt),(pt!==E||Dt!==w||te!==T||ee!==P)&&(s.blendFuncSeparate(at[pt],at[Dt],at[te],at[ee]),E=pt,w=Dt,T=te,P=ee),(Ue.equals(v)===!1||$e!==b)&&(s.blendColor(Ue.r,Ue.g,Ue.b,$e),v.copy(Ue),b=$e),y=D,F=!1}function It(D,ft){D.side===on?yt(s.CULL_FACE):Ct(s.CULL_FACE);let pt=D.side===an;ft&&(pt=!pt),vt(pt),D.blending===Xs&&D.transparent===!1?K(Ti):K(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),a.setMask(D.colorWrite);let Dt=D.stencilWrite;c.setTest(Dt),Dt&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),G(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ct(s.SAMPLE_ALPHA_TO_COVERAGE):yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(D){B!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),B=D)}function A(D){D!==bm?(Ct(s.CULL_FACE),D!==H&&(D===au?s.cullFace(s.BACK):D===wm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):yt(s.CULL_FACE),H=D}function S(D){D!==C&&(V&&s.lineWidth(D),C=D)}function G(D,ft,pt){D?(Ct(s.POLYGON_OFFSET_FILL),(N!==ft||U!==pt)&&(s.polygonOffset(ft,pt),N=ft,U=pt)):yt(s.POLYGON_OFFSET_FILL)}function ot(D){D?Ct(s.SCISSOR_TEST):yt(s.SCISSOR_TEST)}function it(D){D===void 0&&(D=s.TEXTURE0+W-1),Q!==D&&(s.activeTexture(D),Q=D)}function et(D,ft,pt){pt===void 0&&(Q===null?pt=s.TEXTURE0+W-1:pt=Q);let Dt=tt[pt];Dt===void 0&&(Dt={type:void 0,texture:void 0},tt[pt]=Dt),(Dt.type!==D||Dt.texture!==ft)&&(Q!==pt&&(s.activeTexture(pt),Q=pt),s.bindTexture(D,ft||Et[D]),Dt.type=D,Dt.texture=ft)}function At(){let D=tt[Q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function xt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function L(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(D){ht.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ht.copy(D))}function qt(D){bt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),bt.copy(D))}function Jt(D,ft){let pt=u.get(ft);pt===void 0&&(pt=new WeakMap,u.set(ft,pt));let Dt=pt.get(D);Dt===void 0&&(Dt=s.getUniformBlockIndex(ft,D.name),pt.set(D,Dt))}function Wt(D,ft){let Dt=u.get(ft).get(D);h.get(ft)!==Dt&&(s.uniformBlockBinding(ft,Dt,D.__bindingPointIndex),h.set(ft,Dt))}function mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},Q=null,tt={},f={},_=new WeakMap,g=[],m=null,p=!1,y=null,x=null,E=null,w=null,M=null,T=null,P=null,v=new wt(0,0,0),b=0,F=!1,B=null,H=null,C=null,N=null,U=null,ht.set(0,0,s.canvas.width,s.canvas.height),bt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ct,disable:yt,bindFramebuffer:St,drawBuffers:O,useProgram:nt,setBlending:K,setMaterial:It,setFlipSided:vt,setCullFace:A,setLineWidth:S,setPolygonOffset:G,setScissorTest:ot,activeTexture:it,bindTexture:et,unbindTexture:At,compressedTexImage2D:xt,compressedTexImage3D:Mt,texImage2D:gt,texImage3D:dt,updateUBOMapping:Jt,uniformBlockBinding:Wt,texStorage2D:L,texStorage3D:rt,texSubImage2D:Nt,texSubImage3D:Bt,compressedTexSubImage2D:st,compressedTexSubImage3D:Yt,scissor:Pt,viewport:qt,reset:mt}}function Mv(s,t,e,n,i,r,o){let a=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,S){return f?new OffscreenCanvas(A,S):Fr("canvas")}function g(A,S,G,ot){let it=1;if((A.width>ot||A.height>ot)&&(it=ot/Math.max(A.width,A.height)),it<1||S===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let et=S?na:Math.floor,At=et(it*A.width),xt=et(it*A.height);u===void 0&&(u=_(At,xt));let Mt=G?_(At,xt):u;return Mt.width=At,Mt.height=xt,Mt.getContext("2d").drawImage(A,0,0,At,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+At+"x"+xt+")."),Mt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return lc(A.width)&&lc(A.height)}function p(A){return a?!1:A.wrapS!==_n||A.wrapT!==_n||A.minFilter!==Qe&&A.minFilter!==bn}function y(A,S){return A.generateMipmaps&&S&&A.minFilter!==Qe&&A.minFilter!==bn}function x(A){s.generateMipmap(A)}function E(A,S,G,ot,it=!1){if(a===!1)return S;if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let et=S;if(S===s.RED&&(G===s.FLOAT&&(et=s.R32F),G===s.HALF_FLOAT&&(et=s.R16F),G===s.UNSIGNED_BYTE&&(et=s.R8)),S===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.R8UI),G===s.UNSIGNED_SHORT&&(et=s.R16UI),G===s.UNSIGNED_INT&&(et=s.R32UI),G===s.BYTE&&(et=s.R8I),G===s.SHORT&&(et=s.R16I),G===s.INT&&(et=s.R32I)),S===s.RG&&(G===s.FLOAT&&(et=s.RG32F),G===s.HALF_FLOAT&&(et=s.RG16F),G===s.UNSIGNED_BYTE&&(et=s.RG8)),S===s.RGBA){let At=it?jo:se.getTransfer(ot);G===s.FLOAT&&(et=s.RGBA32F),G===s.HALF_FLOAT&&(et=s.RGBA16F),G===s.UNSIGNED_BYTE&&(et=At===fe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function w(A,S,G){return y(A,G)===!0||A.isFramebufferTexture&&A.minFilter!==Qe&&A.minFilter!==bn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function M(A){return A===Qe||A===fu||A===Ml?s.NEAREST:s.LINEAR}function T(A){let S=A.target;S.removeEventListener("dispose",T),v(S),S.isVideoTexture&&h.delete(S)}function P(A){let S=A.target;S.removeEventListener("dispose",P),F(S)}function v(A){let S=n.get(A);if(S.__webglInit===void 0)return;let G=A.source,ot=d.get(G);if(ot){let it=ot[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(A),Object.keys(ot).length===0&&d.delete(G)}n.remove(A)}function b(A){let S=n.get(A);s.deleteTexture(S.__webglTexture);let G=A.source,ot=d.get(G);delete ot[S.__cacheKey],o.memory.textures--}function F(A){let S=A.texture,G=n.get(A),ot=n.get(S);if(ot.__webglTexture!==void 0&&(s.deleteTexture(ot.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(G.__webglFramebuffer[it]))for(let et=0;et<G.__webglFramebuffer[it].length;et++)s.deleteFramebuffer(G.__webglFramebuffer[it][et]);else s.deleteFramebuffer(G.__webglFramebuffer[it]);G.__webglDepthbuffer&&s.deleteRenderbuffer(G.__webglDepthbuffer[it])}else{if(Array.isArray(G.__webglFramebuffer))for(let it=0;it<G.__webglFramebuffer.length;it++)s.deleteFramebuffer(G.__webglFramebuffer[it]);else s.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&s.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&s.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let it=0;it<G.__webglColorRenderbuffer.length;it++)G.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(G.__webglColorRenderbuffer[it]);G.__webglDepthRenderbuffer&&s.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let it=0,et=S.length;it<et;it++){let At=n.get(S[it]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(S[it])}n.remove(S),n.remove(A)}let B=0;function H(){B=0}function C(){let A=B;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),B+=1,A}function N(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function U(A,S){let G=n.get(A);if(A.isVideoTexture&&It(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){let ot=A.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(G,A,S);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+S)}function W(A,S){let G=n.get(A);if(A.version>0&&G.__version!==A.version){ht(G,A,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+S)}function V(A,S){let G=n.get(A);if(A.version>0&&G.__version!==A.version){ht(G,A,S);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+S)}function X(A,S){let G=n.get(A);if(A.version>0&&G.__version!==A.version){bt(G,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+S)}let J={[ji]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[oc]:s.MIRRORED_REPEAT},Q={[Qe]:s.NEAREST,[fu]:s.NEAREST_MIPMAP_NEAREST,[Ml]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[ig]:s.LINEAR_MIPMAP_NEAREST,[Nr]:s.LINEAR_MIPMAP_LINEAR},tt={[mg]:s.NEVER,[Eg]:s.ALWAYS,[gg]:s.LESS,[Kd]:s.LEQUAL,[_g]:s.EQUAL,[vg]:s.GEQUAL,[xg]:s.GREATER,[yg]:s.NOTEQUAL};function k(A,S,G){if(G?(s.texParameteri(A,s.TEXTURE_WRAP_S,J[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,J[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,J[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Q[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Q[S.minFilter])):(s.texParameteri(A,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(A,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==_n||S.wrapT!==_n)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(A,s.TEXTURE_MAG_FILTER,M(S.magFilter)),s.texParameteri(A,s.TEXTURE_MIN_FILTER,M(S.minFilter)),S.minFilter!==Qe&&S.minFilter!==bn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,tt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ot=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===Qe||S.minFilter!==Ml&&S.minFilter!==Nr||S.type===Mi&&t.has("OES_texture_float_linear")===!1||a===!1&&S.type===Dr&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(A,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function j(A,S){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",T));let ot=S.source,it=d.get(ot);it===void 0&&(it={},d.set(ot,it));let et=N(S);if(et!==A.__cacheKey){it[et]===void 0&&(it[et]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[et].usedTimes++;let At=it[A.__cacheKey];At!==void 0&&(it[A.__cacheKey].usedTimes--,At.usedTimes===0&&b(S)),A.__cacheKey=et,A.__webglTexture=it[et].texture}return G}function ht(A,S,G){let ot=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=s.TEXTURE_3D);let it=j(A,S),et=S.source;e.bindTexture(ot,A.__webglTexture,s.TEXTURE0+G);let At=n.get(et);if(et.version!==At.__version||it===!0){e.activeTexture(s.TEXTURE0+G);let xt=se.getPrimaries(se.workingColorSpace),Mt=S.colorSpace===wn?null:se.getPrimaries(S.colorSpace),Nt=S.colorSpace===wn||xt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Bt=p(S)&&m(S.image)===!1,st=g(S.image,Bt,!1,i.maxTextureSize);st=vt(S,st);let Yt=m(st)||a,L=r.convert(S.format,S.colorSpace),rt=r.convert(S.type),gt=E(S.internalFormat,L,rt,S.colorSpace,S.isVideoTexture);k(ot,S,Yt);let dt,Pt=S.mipmaps,qt=a&&S.isVideoTexture!==!0&&gt!==qd,Jt=At.__version===void 0||it===!0,Wt=w(S,st,Yt);if(S.isDepthTexture)gt=s.DEPTH_COMPONENT,a?S.type===Mi?gt=s.DEPTH_COMPONENT32F:S.type===Si?gt=s.DEPTH_COMPONENT24:S.type===$i?gt=s.DEPTH24_STENCIL8:gt=s.DEPTH_COMPONENT16:S.type===Mi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Ki&&gt===s.DEPTH_COMPONENT&&S.type!==Xc&&S.type!==Si&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Si,rt=r.convert(S.type)),S.format===Ks&&gt===s.DEPTH_COMPONENT&&(gt=s.DEPTH_STENCIL,S.type!==$i&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=$i,rt=r.convert(S.type))),Jt&&(qt?e.texStorage2D(s.TEXTURE_2D,1,gt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,gt,st.width,st.height,0,L,rt,null));else if(S.isDataTexture)if(Pt.length>0&&Yt){qt&&Jt&&e.texStorage2D(s.TEXTURE_2D,Wt,gt,Pt[0].width,Pt[0].height);for(let mt=0,D=Pt.length;mt<D;mt++)dt=Pt[mt],qt?e.texSubImage2D(s.TEXTURE_2D,mt,0,0,dt.width,dt.height,L,rt,dt.data):e.texImage2D(s.TEXTURE_2D,mt,gt,dt.width,dt.height,0,L,rt,dt.data);S.generateMipmaps=!1}else qt?(Jt&&e.texStorage2D(s.TEXTURE_2D,Wt,gt,st.width,st.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,L,rt,st.data)):e.texImage2D(s.TEXTURE_2D,0,gt,st.width,st.height,0,L,rt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){qt&&Jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,gt,Pt[0].width,Pt[0].height,st.depth);for(let mt=0,D=Pt.length;mt<D;mt++)dt=Pt[mt],S.format!==Bn?L!==null?qt?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,dt.width,dt.height,st.depth,L,dt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,gt,dt.width,dt.height,st.depth,0,dt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,dt.width,dt.height,st.depth,L,rt,dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,gt,dt.width,dt.height,st.depth,0,L,rt,dt.data)}else{qt&&Jt&&e.texStorage2D(s.TEXTURE_2D,Wt,gt,Pt[0].width,Pt[0].height);for(let mt=0,D=Pt.length;mt<D;mt++)dt=Pt[mt],S.format!==Bn?L!==null?qt?e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,dt.width,dt.height,L,dt.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,gt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?e.texSubImage2D(s.TEXTURE_2D,mt,0,0,dt.width,dt.height,L,rt,dt.data):e.texImage2D(s.TEXTURE_2D,mt,gt,dt.width,dt.height,0,L,rt,dt.data)}else if(S.isDataArrayTexture)qt?(Jt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,gt,st.width,st.height,st.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,L,rt,st.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,gt,st.width,st.height,st.depth,0,L,rt,st.data);else if(S.isData3DTexture)qt?(Jt&&e.texStorage3D(s.TEXTURE_3D,Wt,gt,st.width,st.height,st.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,L,rt,st.data)):e.texImage3D(s.TEXTURE_3D,0,gt,st.width,st.height,st.depth,0,L,rt,st.data);else if(S.isFramebufferTexture){if(Jt)if(qt)e.texStorage2D(s.TEXTURE_2D,Wt,gt,st.width,st.height);else{let mt=st.width,D=st.height;for(let ft=0;ft<Wt;ft++)e.texImage2D(s.TEXTURE_2D,ft,gt,mt,D,0,L,rt,null),mt>>=1,D>>=1}}else if(Pt.length>0&&Yt){qt&&Jt&&e.texStorage2D(s.TEXTURE_2D,Wt,gt,Pt[0].width,Pt[0].height);for(let mt=0,D=Pt.length;mt<D;mt++)dt=Pt[mt],qt?e.texSubImage2D(s.TEXTURE_2D,mt,0,0,L,rt,dt):e.texImage2D(s.TEXTURE_2D,mt,gt,L,rt,dt);S.generateMipmaps=!1}else qt?(Jt&&e.texStorage2D(s.TEXTURE_2D,Wt,gt,st.width,st.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,L,rt,st)):e.texImage2D(s.TEXTURE_2D,0,gt,L,rt,st);y(S,Yt)&&x(ot),At.__version=et.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function bt(A,S,G){if(S.image.length!==6)return;let ot=j(A,S),it=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);let et=n.get(it);if(it.version!==et.__version||ot===!0){e.activeTexture(s.TEXTURE0+G);let At=se.getPrimaries(se.workingColorSpace),xt=S.colorSpace===wn?null:se.getPrimaries(S.colorSpace),Mt=S.colorSpace===wn||At===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Nt=S.isCompressedTexture||S.image[0].isCompressedTexture,Bt=S.image[0]&&S.image[0].isDataTexture,st=[];for(let mt=0;mt<6;mt++)!Nt&&!Bt?st[mt]=g(S.image[mt],!1,!0,i.maxCubemapSize):st[mt]=Bt?S.image[mt].image:S.image[mt],st[mt]=vt(S,st[mt]);let Yt=st[0],L=m(Yt)||a,rt=r.convert(S.format,S.colorSpace),gt=r.convert(S.type),dt=E(S.internalFormat,rt,gt,S.colorSpace),Pt=a&&S.isVideoTexture!==!0,qt=et.__version===void 0||ot===!0,Jt=w(S,Yt,L);k(s.TEXTURE_CUBE_MAP,S,L);let Wt;if(Nt){Pt&&qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,dt,Yt.width,Yt.height);for(let mt=0;mt<6;mt++){Wt=st[mt].mipmaps;for(let D=0;D<Wt.length;D++){let ft=Wt[D];S.format!==Bn?rt!==null?Pt?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,D,0,0,ft.width,ft.height,rt,ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,D,dt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,D,0,0,ft.width,ft.height,rt,gt,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,D,dt,ft.width,ft.height,0,rt,gt,ft.data)}}}else{Wt=S.mipmaps,Pt&&qt&&(Wt.length>0&&Jt++,e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,dt,st[0].width,st[0].height));for(let mt=0;mt<6;mt++)if(Bt){Pt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,st[mt].width,st[mt].height,rt,gt,st[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,st[mt].width,st[mt].height,0,rt,gt,st[mt].data);for(let D=0;D<Wt.length;D++){let pt=Wt[D].image[mt].image;Pt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,D+1,0,0,pt.width,pt.height,rt,gt,pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,D+1,dt,pt.width,pt.height,0,rt,gt,pt.data)}}else{Pt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,rt,gt,st[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,dt,rt,gt,st[mt]);for(let D=0;D<Wt.length;D++){let ft=Wt[D];Pt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,D+1,0,0,rt,gt,ft.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,D+1,dt,rt,gt,ft.image[mt])}}}y(S,L)&&x(s.TEXTURE_CUBE_MAP),et.__version=it.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ut(A,S,G,ot,it,et){let At=r.convert(G.format,G.colorSpace),xt=r.convert(G.type),Mt=E(G.internalFormat,At,xt,G.colorSpace);if(!n.get(S).__hasExternalTextures){let Bt=Math.max(1,S.width>>et),st=Math.max(1,S.height>>et);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,et,Mt,Bt,st,S.depth,0,At,xt,null):e.texImage2D(it,et,Mt,Bt,st,0,At,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),K(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,it,n.get(G).__webglTexture,0,at(S)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,it,n.get(G).__webglTexture,et),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(A,S,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer&&!S.stencilBuffer){let ot=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(G||K(S)){let it=S.depthTexture;it&&it.isDepthTexture&&(it.type===Mi?ot=s.DEPTH_COMPONENT32F:it.type===Si&&(ot=s.DEPTH_COMPONENT24));let et=at(S);K(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,et,ot,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,et,ot,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,ot,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,A)}else if(S.depthBuffer&&S.stencilBuffer){let ot=at(S);G&&K(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,s.DEPTH24_STENCIL8,S.width,S.height):K(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,A)}else{let ot=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let it=0;it<ot.length;it++){let et=ot[it],At=r.convert(et.format,et.colorSpace),xt=r.convert(et.type),Mt=E(et.internalFormat,At,xt,et.colorSpace),Nt=at(S);G&&K(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,Mt,S.width,S.height):K(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Nt,Mt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),U(S.depthTexture,0);let ot=n.get(S.depthTexture).__webglTexture,it=at(S);if(S.depthTexture.format===Ki)K(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0);else if(S.depthTexture.format===Ks)K(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function yt(A){let S=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ct(S.__webglFramebuffer,A)}else if(G){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]=s.createRenderbuffer(),Et(S.__webglDepthbuffer[ot],A,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),Et(S.__webglDepthbuffer,A,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(A,S,G){let ot=n.get(A);S!==void 0&&ut(ot.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&yt(A)}function O(A){let S=A.texture,G=n.get(A),ot=n.get(S);A.addEventListener("dispose",P),A.isWebGLMultipleRenderTargets!==!0&&(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=S.version,o.memory.textures++);let it=A.isWebGLCubeRenderTarget===!0,et=A.isWebGLMultipleRenderTargets===!0,At=m(A)||a;if(it){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(a&&S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)G.__webglFramebuffer[xt][Mt]=s.createFramebuffer()}else G.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<S.mipmaps.length;xt++)G.__webglFramebuffer[xt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(et)if(i.drawBuffers){let xt=A.texture;for(let Mt=0,Nt=xt.length;Mt<Nt;Mt++){let Bt=n.get(xt[Mt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&K(A)===!1){let xt=et?S:[S];G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Mt=0;Mt<xt.length;Mt++){let Nt=xt[Mt];G.__webglColorRenderbuffer[Mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Mt]);let Bt=r.convert(Nt.format,Nt.colorSpace),st=r.convert(Nt.type),Yt=E(Nt.internalFormat,Bt,st,Nt.colorSpace,A.isXRRenderTarget===!0),L=at(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,L,Yt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,G.__webglColorRenderbuffer[Mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Et(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),k(s.TEXTURE_CUBE_MAP,S,At);for(let xt=0;xt<6;xt++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)ut(G.__webglFramebuffer[xt][Mt],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt);else ut(G.__webglFramebuffer[xt],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);y(S,At)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){let xt=A.texture;for(let Mt=0,Nt=xt.length;Mt<Nt;Mt++){let Bt=xt[Mt],st=n.get(Bt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),k(s.TEXTURE_2D,Bt,At),ut(G.__webglFramebuffer,A,Bt,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,0),y(Bt,At)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?xt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(xt,ot.__webglTexture),k(xt,S,At),a&&S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)ut(G.__webglFramebuffer[Mt],A,S,s.COLOR_ATTACHMENT0,xt,Mt);else ut(G.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,xt,0);y(S,At)&&x(xt),e.unbindTexture()}A.depthBuffer&&yt(A)}function nt(A){let S=m(A)||a,G=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ot=0,it=G.length;ot<it;ot++){let et=G[ot];if(y(et,S)){let At=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,xt=n.get(et).__webglTexture;e.bindTexture(At,xt),x(At),e.unbindTexture()}}}function $(A){if(a&&A.samples>0&&K(A)===!1){let S=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],G=A.width,ot=A.height,it=s.COLOR_BUFFER_BIT,et=[],At=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(A),Mt=A.isWebGLMultipleRenderTargets===!0;if(Mt)for(let Nt=0;Nt<S.length;Nt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Nt=0;Nt<S.length;Nt++){et.push(s.COLOR_ATTACHMENT0+Nt),A.depthBuffer&&et.push(At);let Bt=xt.__ignoreDepthValues!==void 0?xt.__ignoreDepthValues:!1;if(Bt===!1&&(A.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),Mt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[Nt]),Bt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[At]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[At])),Mt){let st=n.get(S[Nt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,st,0)}s.blitFramebuffer(0,0,G,ot,0,0,G,ot,it,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Mt)for(let Nt=0;Nt<S.length;Nt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[Nt]);let Bt=n.get(S[Nt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Nt,s.TEXTURE_2D,Bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}}function at(A){return Math.min(i.maxSamples,A.samples)}function K(A){let S=n.get(A);return a&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function It(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function vt(A,S){let G=A.colorSpace,ot=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===ac||G!==ri&&G!==wn&&(se.getTransfer(G)===fe?a===!1?t.has("EXT_sRGB")===!0&&ot===Bn?(A.format=ac,A.minFilter=bn,A.generateMipmaps=!1):S=ia.sRGBToLinear(S):(ot!==Bn||it!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}this.allocateTextureUnit=C,this.resetTextureUnits=H,this.setTexture2D=U,this.setTexture2DArray=W,this.setTexture3D=V,this.setTextureCube=X,this.rebindTextures=St,this.setupRenderTarget=O,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=K}function Tv(s,t,e){let n=e.isWebGL2;function i(r,o=wn){let a,l=se.getTransfer(o);if(r===wi)return s.UNSIGNED_BYTE;if(r===Gd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Vd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===sg)return s.BYTE;if(r===rg)return s.SHORT;if(r===Xc)return s.UNSIGNED_SHORT;if(r===zd)return s.INT;if(r===Si)return s.UNSIGNED_INT;if(r===Mi)return s.FLOAT;if(r===Dr)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===og)return s.ALPHA;if(r===Bn)return s.RGBA;if(r===ag)return s.LUMINANCE;if(r===lg)return s.LUMINANCE_ALPHA;if(r===Ki)return s.DEPTH_COMPONENT;if(r===Ks)return s.DEPTH_STENCIL;if(r===ac)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===cg)return s.RED;if(r===Wd)return s.RED_INTEGER;if(r===hg)return s.RG;if(r===Xd)return s.RG_INTEGER;if(r===Yd)return s.RGBA_INTEGER;if(r===Tl||r===bl||r===wl||r===Al)if(l===fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Tl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===wl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Tl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===wl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Al)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===pu||r===mu||r===gu||r===_u)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===pu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===mu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_u)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===qd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===xu||r===yu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===xu)return l===fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===yu)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===vu||r===Eu||r===Su||r===Mu||r===Tu||r===bu||r===wu||r===Au||r===Ru||r===Cu||r===Iu||r===Pu||r===Lu||r===Ou)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===vu)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Eu)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Su)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Mu)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Tu)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bu)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wu)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Au)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ru)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Cu)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Iu)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Pu)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Lu)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ou)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rl||r===Nu||r===Du)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Rl)return l===fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Nu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Du)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ug||r===Uu||r===Fu||r===Hu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Rl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Uu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Fu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$i?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Ec=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},tn=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},bv={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sc=class extends Wn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,g=e.getContextAttributes(),m=null,p=null,y=[],x=[],E=new lt,w=null,M=new Xe;M.layers.enable(1),M.viewport=new ge;let T=new Xe;T.layers.enable(2),T.viewport=new ge;let P=[M,T],v=new Ec;v.layers.enable(1),v.layers.enable(2);let b=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=y[k];return j===void 0&&(j=new Cr,y[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=y[k];return j===void 0&&(j=new Cr,y[k]=j),j.getGripSpace()},this.getHand=function(k){let j=y[k];return j===void 0&&(j=new Cr,y[k]=j),j.getHandSpace()};function B(k){let j=x.indexOf(k.inputSource);if(j===-1)return;let ht=y[j];ht!==void 0&&(ht.update(k.inputSource,k.frame,c||o),ht.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",C);for(let k=0;k<y.length;k++){let j=x[k];j!==null&&(x[k]=null,y[k].disconnect(j))}b=null,F=null,t.setRenderTarget(m),f=null,d=null,u=null,i=null,p=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",H),i.addEventListener("inputsourceschange",C),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let j={antialias:i.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new oi(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,ht=null,bt=null;g.depth&&(bt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=g.stencil?Ks:Ki,ht=g.stencil?$i:Si);let ut={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(ut),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new oi(d.textureWidth,d.textureHeight,{format:Bn,type:wi,depthTexture:new da(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Et=t.properties.get(p);Et.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function C(k){for(let j=0;j<k.removed.length;j++){let ht=k.removed[j],bt=x.indexOf(ht);bt>=0&&(x[bt]=null,y[bt].disconnect(ht))}for(let j=0;j<k.added.length;j++){let ht=k.added[j],bt=x.indexOf(ht);if(bt===-1){for(let Et=0;Et<y.length;Et++)if(Et>=x.length){x.push(ht),bt=Et;break}else if(x[Et]===null){x[Et]=ht,bt=Et;break}if(bt===-1)break}let ut=y[bt];ut&&ut.connect(ht)}}let N=new I,U=new I;function W(k,j,ht){N.setFromMatrixPosition(j.matrixWorld),U.setFromMatrixPosition(ht.matrixWorld);let bt=N.distanceTo(U),ut=j.projectionMatrix.elements,Et=ht.projectionMatrix.elements,Ct=ut[14]/(ut[10]-1),yt=ut[14]/(ut[10]+1),St=(ut[9]+1)/ut[5],O=(ut[9]-1)/ut[5],nt=(ut[8]-1)/ut[0],$=(Et[8]+1)/Et[0],at=Ct*nt,K=Ct*$,It=bt/(-nt+$),vt=It*-nt;j.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(vt),k.translateZ(It),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let A=Ct+It,S=yt+It,G=at-vt,ot=K+(bt-vt),it=St*yt/S*A,et=O*yt/S*A;k.projectionMatrix.makePerspective(G,ot,it,et,A,S),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function V(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;v.near=T.near=M.near=k.near,v.far=T.far=M.far=k.far,(b!==v.near||F!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,F=v.far);let j=k.parent,ht=v.cameras;V(v,j);for(let bt=0;bt<ht.length;bt++)V(ht[bt],j);ht.length===2?W(v,M,T):v.projectionMatrix.copy(M.projectionMatrix),X(k,v,j)};function X(k,j,ht){ht===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(ht.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ur*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)};let J=null;function Q(k,j){if(h=j.getViewerPose(c||o),_=j,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let bt=!1;ht.length!==v.cameras.length&&(v.cameras.length=0,bt=!0);for(let ut=0;ut<ht.length;ut++){let Et=ht[ut],Ct=null;if(f!==null)Ct=f.getViewport(Et);else{let St=u.getViewSubImage(d,Et);Ct=St.viewport,ut===0&&(t.setRenderTargetTextures(p,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(p))}let yt=P[ut];yt===void 0&&(yt=new Xe,yt.layers.enable(ut),yt.viewport=new ge,P[ut]=yt),yt.matrix.fromArray(Et.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(Et.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),ut===0&&(v.matrix.copy(yt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),bt===!0&&v.cameras.push(yt)}}for(let ht=0;ht<y.length;ht++){let bt=x[ht],ut=y[ht];bt!==null&&ut!==void 0&&ut.update(bt,j,c||o)}J&&J(k,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),_=null}let tt=new tf;tt.setAnimationLoop(Q),this.setAnimationLoop=function(k){J=k},this.dispose=function(){}}};function wv(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Qd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Av(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let E=x.program;n.uniformBlockBinding(y,E)}function c(y,x){let E=i[y.id];E===void 0&&(_(y),E=h(y),i[y.id]=E,y.addEventListener("dispose",m));let w=x.program;n.updateUBOMapping(y,w);let M=t.render.frame;r[y.id]!==M&&(d(y),r[y.id]=M)}function h(y){let x=u();y.__bindingPointIndex=x;let E=s.createBuffer(),w=y.__size,M=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,w,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,E),E}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=i[y.id],E=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let M=0,T=E.length;M<T;M++){let P=Array.isArray(E[M])?E[M]:[E[M]];for(let v=0,b=P.length;v<b;v++){let F=P[v];if(f(F,M,v,w)===!0){let B=F.__offset,H=Array.isArray(F.value)?F.value:[F.value],C=0;for(let N=0;N<H.length;N++){let U=H[N],W=g(U);typeof U=="number"||typeof U=="boolean"?(F.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,B+C,F.__data)):U.isMatrix3?(F.__data[0]=U.elements[0],F.__data[1]=U.elements[1],F.__data[2]=U.elements[2],F.__data[3]=0,F.__data[4]=U.elements[3],F.__data[5]=U.elements[4],F.__data[6]=U.elements[5],F.__data[7]=0,F.__data[8]=U.elements[6],F.__data[9]=U.elements[7],F.__data[10]=U.elements[8],F.__data[11]=0):(U.toArray(F.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,E,w){let M=y.value,T=x+"_"+E;if(w[T]===void 0)return typeof M=="number"||typeof M=="boolean"?w[T]=M:w[T]=M.clone(),!0;{let P=w[T];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return w[T]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function _(y){let x=y.uniforms,E=0,w=16;for(let T=0,P=x.length;T<P;T++){let v=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,F=v.length;b<F;b++){let B=v[b],H=Array.isArray(B.value)?B.value:[B.value];for(let C=0,N=H.length;C<N;C++){let U=H[C],W=g(U),V=E%w;V!==0&&w-V<W.boundary&&(E+=w-V),B.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=E,E+=W.storage}}}let M=E%w;return M>0&&(E+=w-M),y.__size=E,y.__cache={},this}function g(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let E=o.indexOf(x.__bindingPointIndex);o.splice(E,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var zr=class{constructor(t={}){let{canvas:e=Ug(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ne,this._useLegacyLights=!1,this.toneMapping=bi,this.toneMappingExposure=1;let x=this,E=!1,w=0,M=0,T=null,P=-1,v=null,b=new ge,F=new ge,B=null,H=new wt(0),C=0,N=e.width,U=e.height,W=1,V=null,X=null,J=new ge(0,0,N,U),Q=new ge(0,0,N,U),tt=!1,k=new kr,j=!1,ht=!1,bt=null,ut=new Ie,Et=new lt,Ct=new I,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function St(){return T===null?W:1}let O=n;function nt(R,z){for(let q=0;q<R.length;q++){let Z=R[q],Y=e.getContext(Z,z);if(Y!==null)return Y}return null}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",ft,!1),O===null){let z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&z.shift(),O=nt(z,R),O===null)throw nt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&O instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let $,at,K,It,vt,A,S,G,ot,it,et,At,xt,Mt,Nt,Bt,st,Yt,L,rt,gt,dt,Pt,qt;function Jt(){$=new Yx(O),at=new kx(O,$,t),$.init(at),dt=new Tv(O,$,at),K=new Sv(O,$,at),It=new $x(O),vt=new hv,A=new Mv(O,$,K,vt,at,dt,It),S=new Gx(x),G=new Xx(x),ot=new i_(O,at),Pt=new Hx(O,$,ot,at),it=new qx(O,ot,It,Pt),et=new Qx(O,it,ot,It),L=new jx(O,at,A),Bt=new zx(vt),At=new cv(x,S,G,$,at,Pt,Bt),xt=new wv(x,vt),Mt=new dv,Nt=new xv($,at),Yt=new Fx(x,S,G,K,et,d,l),st=new Ev(x,et,at),qt=new Av(O,It,at,K),rt=new Bx(O,$,It,at),gt=new Zx(O,$,It,at),It.programs=At.programs,x.capabilities=at,x.extensions=$,x.properties=vt,x.renderLists=Mt,x.shadowMap=st,x.state=K,x.info=It}Jt();let Wt=new Sc(x,O);this.xr=Wt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=$.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=$.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(N,U,!1))},this.getSize=function(R){return R.set(N,U)},this.setSize=function(R,z,q=!0){if(Wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,U=z,e.width=Math.floor(R*W),e.height=Math.floor(z*W),q===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(N*W,U*W).floor()},this.setDrawingBufferSize=function(R,z,q){N=R,U=z,W=q,e.width=Math.floor(R*q),e.height=Math.floor(z*q),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,z,q,Z){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,z,q,Z),K.viewport(b.copy(J).multiplyScalar(W).floor())},this.getScissor=function(R){return R.copy(Q)},this.setScissor=function(R,z,q,Z){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,z,q,Z),K.scissor(F.copy(Q).multiplyScalar(W).floor())},this.getScissorTest=function(){return tt},this.setScissorTest=function(R){K.setScissorTest(tt=R)},this.setOpaqueSort=function(R){V=R},this.setTransparentSort=function(R){X=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,z=!0,q=!0){let Z=0;if(R){let Y=!1;if(T!==null){let Tt=T.texture.format;Y=Tt===Yd||Tt===Xd||Tt===Wd}if(Y){let Tt=T.texture.type,Ot=Tt===wi||Tt===Si||Tt===Xc||Tt===$i||Tt===Gd||Tt===Vd,Ut=Yt.getClearColor(),Ht=Yt.getClearAlpha(),Xt=Ut.r,zt=Ut.g,Gt=Ut.b;Ot?(f[0]=Xt,f[1]=zt,f[2]=Gt,f[3]=Ht,O.clearBufferuiv(O.COLOR,0,f)):(_[0]=Xt,_[1]=zt,_[2]=Gt,_[3]=Ht,O.clearBufferiv(O.COLOR,0,_))}else Z|=O.COLOR_BUFFER_BIT}z&&(Z|=O.DEPTH_BUFFER_BIT),q&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Mt.dispose(),Nt.dispose(),vt.dispose(),S.dispose(),G.dispose(),et.dispose(),Pt.dispose(),qt.dispose(),At.dispose(),Wt.dispose(),Wt.removeEventListener("sessionstart",$e),Wt.removeEventListener("sessionend",ae),bt&&(bt.dispose(),bt=null),Ke.stop()};function mt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=It.autoReset,z=st.enabled,q=st.autoUpdate,Z=st.needsUpdate,Y=st.type;Jt(),It.autoReset=R,st.enabled=z,st.autoUpdate=q,st.needsUpdate=Z,st.type=Y}function ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pt(R){let z=R.target;z.removeEventListener("dispose",pt),Dt(z)}function Dt(R){Lt(R),vt.remove(R)}function Lt(R){let z=vt.get(R).programs;z!==void 0&&(z.forEach(function(q){At.releaseProgram(q)}),R.isShaderMaterial&&At.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,q,Z,Y,Tt){z===null&&(z=yt);let Ot=Y.isMesh&&Y.matrixWorld.determinant()<0,Ut=Em(R,z,q,Z,Y);K.setMaterial(Z,Ot);let Ht=q.index,Xt=1;if(Z.wireframe===!0){if(Ht=it.getWireframeAttribute(q),Ht===void 0)return;Xt=2}let zt=q.drawRange,Gt=q.attributes.position,we=zt.start*Xt,pn=(zt.start+zt.count)*Xt;Tt!==null&&(we=Math.max(we,Tt.start*Xt),pn=Math.min(pn,(Tt.start+Tt.count)*Xt)),Ht!==null?(we=Math.max(we,0),pn=Math.min(pn,Ht.count)):Gt!=null&&(we=Math.max(we,0),pn=Math.min(pn,Gt.count));let Fe=pn-we;if(Fe<0||Fe===1/0)return;Pt.setup(Y,Z,Ut,q,Ht);let jn,xe=rt;if(Ht!==null&&(jn=ot.get(Ht),xe=gt,xe.setIndex(jn)),Y.isMesh)Z.wireframe===!0?(K.setLineWidth(Z.wireframeLinewidth*St()),xe.setMode(O.LINES)):xe.setMode(O.TRIANGLES);else if(Y.isLine){let Zt=Z.linewidth;Zt===void 0&&(Zt=1),K.setLineWidth(Zt*St()),Y.isLineSegments?xe.setMode(O.LINES):Y.isLineLoop?xe.setMode(O.LINE_LOOP):xe.setMode(O.LINE_STRIP)}else Y.isPoints?xe.setMode(O.POINTS):Y.isSprite&&xe.setMode(O.TRIANGLES);if(Y.isBatchedMesh)xe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)xe.renderInstances(we,Fe,Y.count);else if(q.isInstancedBufferGeometry){let Zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,yl=Math.min(q.instanceCount,Zt);xe.renderInstances(we,Fe,yl)}else xe.render(we,Fe)};function te(R,z,q){R.transparent===!0&&R.side===on&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,So(R,z,q),R.side=Ai,R.needsUpdate=!0,So(R,z,q),R.side=on):So(R,z,q)}this.compile=function(R,z,q=null){q===null&&(q=R),m=Nt.get(q),m.init(),y.push(m),q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),R!==q&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights(x._useLegacyLights);let Z=new Set;return R.traverse(function(Y){let Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let Ot=0;Ot<Tt.length;Ot++){let Ut=Tt[Ot];te(Ut,q,Y),Z.add(Ut)}else te(Tt,q,Y),Z.add(Tt)}),y.pop(),m=null,Z},this.compileAsync=function(R,z,q=null){let Z=this.compile(R,z,q);return new Promise(Y=>{function Tt(){if(Z.forEach(function(Ot){vt.get(Ot).currentProgram.isReady()&&Z.delete(Ot)}),Z.size===0){Y(R);return}setTimeout(Tt,10)}$.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ee=null;function Ue(R){ee&&ee(R)}function $e(){Ke.stop()}function ae(){Ke.start()}let Ke=new tf;Ke.setAnimationLoop(Ue),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(R){ee=R,Wt.setAnimationLoop(R),R===null?Ke.stop():Ke.start()},Wt.addEventListener("sessionstart",$e),Wt.addEventListener("sessionend",ae),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Wt.enabled===!0&&Wt.isPresenting===!0&&(Wt.cameraAutoUpdate===!0&&Wt.updateCamera(z),z=Wt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,z,T),m=Nt.get(R,y.length),m.init(),y.push(m),ut.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),k.setFromProjectionMatrix(ut),ht=this.localClippingEnabled,j=Bt.init(this.clippingPlanes,ht),g=Mt.get(R,p.length),g.init(),p.push(g),Gn(R,z,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(V,X),this.info.render.frame++,j===!0&&Bt.beginShadows();let q=m.state.shadowsArray;if(st.render(q,R,z),j===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Yt.render(g,R),m.setupLights(x._useLegacyLights),z.isArrayCamera){let Z=z.cameras;for(let Y=0,Tt=Z.length;Y<Tt;Y++){let Ot=Z[Y];eu(g,R,Ot,Ot.viewport)}}else eu(g,R,z);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(x,R,z),Pt.resetDefaultState(),P=-1,v=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function Gn(R,z,q,Z){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||k.intersectsSprite(R)){Z&&Ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ut);let Ot=et.update(R),Ut=R.material;Ut.visible&&g.push(R,Ot,Ut,q,Ct.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||k.intersectsObject(R))){let Ot=et.update(R),Ut=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ct.copy(R.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Ct.copy(Ot.boundingSphere.center)),Ct.applyMatrix4(R.matrixWorld).applyMatrix4(ut)),Array.isArray(Ut)){let Ht=Ot.groups;for(let Xt=0,zt=Ht.length;Xt<zt;Xt++){let Gt=Ht[Xt],we=Ut[Gt.materialIndex];we&&we.visible&&g.push(R,Ot,we,q,Ct.z,Gt)}}else Ut.visible&&g.push(R,Ot,Ut,q,Ct.z,null)}}let Tt=R.children;for(let Ot=0,Ut=Tt.length;Ot<Ut;Ot++)Gn(Tt[Ot],z,q,Z)}function eu(R,z,q,Z){let Y=R.opaque,Tt=R.transmissive,Ot=R.transparent;m.setupLightsView(q),j===!0&&Bt.setGlobalState(x.clippingPlanes,q),Tt.length>0&&vm(Y,Tt,z,q),Z&&K.viewport(b.copy(Z)),Y.length>0&&Eo(Y,z,q),Tt.length>0&&Eo(Tt,z,q),Ot.length>0&&Eo(Ot,z,q),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function vm(R,z,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;let Tt=at.isWebGL2;bt===null&&(bt=new oi(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")?Dr:wi,minFilter:Nr,samples:Tt?4:0})),x.getDrawingBufferSize(Et),Tt?bt.setSize(Et.x,Et.y):bt.setSize(na(Et.x),na(Et.y));let Ot=x.getRenderTarget();x.setRenderTarget(bt),x.getClearColor(H),C=x.getClearAlpha(),C<1&&x.setClearColor(16777215,.5),x.clear();let Ut=x.toneMapping;x.toneMapping=bi,Eo(R,q,Z),A.updateMultisampleRenderTarget(bt),A.updateRenderTargetMipmap(bt);let Ht=!1;for(let Xt=0,zt=z.length;Xt<zt;Xt++){let Gt=z[Xt],we=Gt.object,pn=Gt.geometry,Fe=Gt.material,jn=Gt.group;if(Fe.side===on&&we.layers.test(Z.layers)){let xe=Fe.side;Fe.side=an,Fe.needsUpdate=!0,nu(we,q,Z,pn,Fe,jn),Fe.side=xe,Fe.needsUpdate=!0,Ht=!0}}Ht===!0&&(A.updateMultisampleRenderTarget(bt),A.updateRenderTargetMipmap(bt)),x.setRenderTarget(Ot),x.setClearColor(H,C),x.toneMapping=Ut}function Eo(R,z,q){let Z=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Tt=R.length;Y<Tt;Y++){let Ot=R[Y],Ut=Ot.object,Ht=Ot.geometry,Xt=Z===null?Ot.material:Z,zt=Ot.group;Ut.layers.test(q.layers)&&nu(Ut,z,q,Ht,Xt,zt)}}function nu(R,z,q,Z,Y,Tt){R.onBeforeRender(x,z,q,Z,Y,Tt),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(x,z,q,Z,R,Tt),Y.transparent===!0&&Y.side===on&&Y.forceSinglePass===!1?(Y.side=an,Y.needsUpdate=!0,x.renderBufferDirect(q,z,Z,Y,R,Tt),Y.side=Ai,Y.needsUpdate=!0,x.renderBufferDirect(q,z,Z,Y,R,Tt),Y.side=on):x.renderBufferDirect(q,z,Z,Y,R,Tt),R.onAfterRender(x,z,q,Z,Y,Tt)}function So(R,z,q){z.isScene!==!0&&(z=yt);let Z=vt.get(R),Y=m.state.lights,Tt=m.state.shadowsArray,Ot=Y.state.version,Ut=At.getParameters(R,Y.state,Tt,z,q),Ht=At.getProgramCacheKey(Ut),Xt=Z.programs;Z.environment=R.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(R.isMeshStandardMaterial?G:S).get(R.envMap||Z.environment),Xt===void 0&&(R.addEventListener("dispose",pt),Xt=new Map,Z.programs=Xt);let zt=Xt.get(Ht);if(zt!==void 0){if(Z.currentProgram===zt&&Z.lightsStateVersion===Ot)return su(R,Ut),zt}else Ut.uniforms=At.getUniforms(R),R.onBuild(q,Ut,x),R.onBeforeCompile(Ut,x),zt=At.acquireProgram(Ut,Ht),Xt.set(Ht,zt),Z.uniforms=Ut.uniforms;let Gt=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Gt.clippingPlanes=Bt.uniform),su(R,Ut),Z.needsLights=Mm(R),Z.lightsStateVersion=Ot,Z.needsLights&&(Gt.ambientLightColor.value=Y.state.ambient,Gt.lightProbe.value=Y.state.probe,Gt.directionalLights.value=Y.state.directional,Gt.directionalLightShadows.value=Y.state.directionalShadow,Gt.spotLights.value=Y.state.spot,Gt.spotLightShadows.value=Y.state.spotShadow,Gt.rectAreaLights.value=Y.state.rectArea,Gt.ltc_1.value=Y.state.rectAreaLTC1,Gt.ltc_2.value=Y.state.rectAreaLTC2,Gt.pointLights.value=Y.state.point,Gt.pointLightShadows.value=Y.state.pointShadow,Gt.hemisphereLights.value=Y.state.hemi,Gt.directionalShadowMap.value=Y.state.directionalShadowMap,Gt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Gt.spotShadowMap.value=Y.state.spotShadowMap,Gt.spotLightMatrix.value=Y.state.spotLightMatrix,Gt.spotLightMap.value=Y.state.spotLightMap,Gt.pointShadowMap.value=Y.state.pointShadowMap,Gt.pointShadowMatrix.value=Y.state.pointShadowMatrix),Z.currentProgram=zt,Z.uniformsList=null,zt}function iu(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=qs.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function su(R,z){let q=vt.get(R);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Em(R,z,q,Z,Y){z.isScene!==!0&&(z=yt),A.resetTextureUnits();let Tt=z.fog,Ot=Z.isMeshStandardMaterial?z.environment:null,Ut=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ri,Ht=(Z.isMeshStandardMaterial?G:S).get(Z.envMap||Ot),Xt=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,zt=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Gt=!!q.morphAttributes.position,we=!!q.morphAttributes.normal,pn=!!q.morphAttributes.color,Fe=bi;Z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Fe=x.toneMapping);let jn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=jn!==void 0?jn.length:0,Zt=vt.get(Z),yl=m.state.lights;if(j===!0&&(ht===!0||R!==v)){let Mn=R===v&&Z.id===P;Bt.setState(Z,R,Mn)}let Me=!1;Z.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==yl.state.version||Zt.outputColorSpace!==Ut||Y.isBatchedMesh&&Zt.batching===!1||!Y.isBatchedMesh&&Zt.batching===!0||Y.isInstancedMesh&&Zt.instancing===!1||!Y.isInstancedMesh&&Zt.instancing===!0||Y.isSkinnedMesh&&Zt.skinning===!1||!Y.isSkinnedMesh&&Zt.skinning===!0||Y.isInstancedMesh&&Zt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Zt.instancingColor===!1&&Y.instanceColor!==null||Zt.envMap!==Ht||Z.fog===!0&&Zt.fog!==Tt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Bt.numPlanes||Zt.numIntersection!==Bt.numIntersection)||Zt.vertexAlphas!==Xt||Zt.vertexTangents!==zt||Zt.morphTargets!==Gt||Zt.morphNormals!==we||Zt.morphColors!==pn||Zt.toneMapping!==Fe||at.isWebGL2===!0&&Zt.morphTargetsCount!==xe)&&(Me=!0):(Me=!0,Zt.__version=Z.version);let ki=Zt.currentProgram;Me===!0&&(ki=So(Z,z,Y));let ru=!1,vr=!1,vl=!1,Ge=ki.getUniforms(),zi=Zt.uniforms;if(K.useProgram(ki.program)&&(ru=!0,vr=!0,vl=!0),Z.id!==P&&(P=Z.id,vr=!0),ru||v!==R){Ge.setValue(O,"projectionMatrix",R.projectionMatrix),Ge.setValue(O,"viewMatrix",R.matrixWorldInverse);let Mn=Ge.map.cameraPosition;Mn!==void 0&&Mn.setValue(O,Ct.setFromMatrixPosition(R.matrixWorld)),at.logarithmicDepthBuffer&&Ge.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ge.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,vr=!0,vl=!0)}if(Y.isSkinnedMesh){Ge.setOptional(O,Y,"bindMatrix"),Ge.setOptional(O,Y,"bindMatrixInverse");let Mn=Y.skeleton;Mn&&(at.floatVertexTextures?(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ge.setValue(O,"boneTexture",Mn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Ge.setOptional(O,Y,"batchingTexture"),Ge.setValue(O,"batchingTexture",Y._matricesTexture,A));let El=q.morphAttributes;if((El.position!==void 0||El.normal!==void 0||El.color!==void 0&&at.isWebGL2===!0)&&L.update(Y,q,ki),(vr||Zt.receiveShadow!==Y.receiveShadow)&&(Zt.receiveShadow=Y.receiveShadow,Ge.setValue(O,"receiveShadow",Y.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(zi.envMap.value=Ht,zi.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),vr&&(Ge.setValue(O,"toneMappingExposure",x.toneMappingExposure),Zt.needsLights&&Sm(zi,vl),Tt&&Z.fog===!0&&xt.refreshFogUniforms(zi,Tt),xt.refreshMaterialUniforms(zi,Z,W,U,bt),qs.upload(O,iu(Zt),zi,A)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(qs.upload(O,iu(Zt),zi,A),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ge.setValue(O,"center",Y.center),Ge.setValue(O,"modelViewMatrix",Y.modelViewMatrix),Ge.setValue(O,"normalMatrix",Y.normalMatrix),Ge.setValue(O,"modelMatrix",Y.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Mn=Z.uniformsGroups;for(let Sl=0,Tm=Mn.length;Sl<Tm;Sl++)if(at.isWebGL2){let ou=Mn[Sl];qt.update(ou,ki),qt.bind(ou,ki)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ki}function Sm(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Mm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,z,q){vt.get(R.texture).__webglTexture=z,vt.get(R.depthTexture).__webglTexture=q;let Z=vt.get(R);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=q===void 0,Z.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,z){let q=vt.get(R);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,q=0){T=R,w=z,M=q;let Z=!0,Y=null,Tt=!1,Ot=!1;if(R){let Ht=vt.get(R);Ht.__useDefaultFramebuffer!==void 0?(K.bindFramebuffer(O.FRAMEBUFFER,null),Z=!1):Ht.__webglFramebuffer===void 0?A.setupRenderTarget(R):Ht.__hasExternalTextures&&A.rebindTextures(R,vt.get(R.texture).__webglTexture,vt.get(R.depthTexture).__webglTexture);let Xt=R.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ot=!0);let zt=vt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?Y=zt[z][q]:Y=zt[z],Tt=!0):at.isWebGL2&&R.samples>0&&A.useMultisampledRTT(R)===!1?Y=vt.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?Y=zt[q]:Y=zt,b.copy(R.viewport),F.copy(R.scissor),B=R.scissorTest}else b.copy(J).multiplyScalar(W).floor(),F.copy(Q).multiplyScalar(W).floor(),B=tt;if(K.bindFramebuffer(O.FRAMEBUFFER,Y)&&at.drawBuffers&&Z&&K.drawBuffers(R,Y),K.viewport(b),K.scissor(F),K.setScissorTest(B),Tt){let Ht=vt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ht.__webglTexture,q)}else if(Ot){let Ht=vt.get(R.texture),Xt=z||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.__webglTexture,q||0,Xt)}P=-1},this.readRenderTargetPixels=function(R,z,q,Z,Y,Tt,Ot){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ut=Ut[Ot]),Ut){K.bindFramebuffer(O.FRAMEBUFFER,Ut);try{let Ht=R.texture,Xt=Ht.format,zt=Ht.type;if(Xt!==Bn&&dt.convert(Xt)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Gt=zt===Dr&&($.has("EXT_color_buffer_half_float")||at.isWebGL2&&$.has("EXT_color_buffer_float"));if(zt!==wi&&dt.convert(zt)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(zt===Mi&&(at.isWebGL2||$.has("OES_texture_float")||$.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Z&&q>=0&&q<=R.height-Y&&O.readPixels(z,q,Z,Y,dt.convert(Xt),dt.convert(zt),Tt)}finally{let Ht=T!==null?vt.get(T).__webglFramebuffer:null;K.bindFramebuffer(O.FRAMEBUFFER,Ht)}}},this.copyFramebufferToTexture=function(R,z,q=0){let Z=Math.pow(2,-q),Y=Math.floor(z.image.width*Z),Tt=Math.floor(z.image.height*Z);A.setTexture2D(z,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,R.x,R.y,Y,Tt),K.unbindTexture()},this.copyTextureToTexture=function(R,z,q,Z=0){let Y=z.image.width,Tt=z.image.height,Ot=dt.convert(q.format),Ut=dt.convert(q.type);A.setTexture2D(q,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment),z.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Z,R.x,R.y,Y,Tt,Ot,Ut,z.image.data):z.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Z,R.x,R.y,z.mipmaps[0].width,z.mipmaps[0].height,Ot,z.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,Z,R.x,R.y,Ot,Ut,z.image),Z===0&&q.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),K.unbindTexture()},this.copyTextureToTexture3D=function(R,z,q,Z,Y=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Tt=R.max.x-R.min.x+1,Ot=R.max.y-R.min.y+1,Ut=R.max.z-R.min.z+1,Ht=dt.convert(Z.format),Xt=dt.convert(Z.type),zt;if(Z.isData3DTexture)A.setTexture3D(Z,0),zt=O.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)A.setTexture2DArray(Z,0),zt=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Z.unpackAlignment);let Gt=O.getParameter(O.UNPACK_ROW_LENGTH),we=O.getParameter(O.UNPACK_IMAGE_HEIGHT),pn=O.getParameter(O.UNPACK_SKIP_PIXELS),Fe=O.getParameter(O.UNPACK_SKIP_ROWS),jn=O.getParameter(O.UNPACK_SKIP_IMAGES),xe=q.isCompressedTexture?q.mipmaps[Y]:q.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,xe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,R.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,R.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,R.min.z),q.isDataTexture||q.isData3DTexture?O.texSubImage3D(zt,Y,z.x,z.y,z.z,Tt,Ot,Ut,Ht,Xt,xe.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(zt,Y,z.x,z.y,z.z,Tt,Ot,Ut,Ht,xe.data)):O.texSubImage3D(zt,Y,z.x,z.y,z.z,Tt,Ot,Ut,Ht,Xt,xe),O.pixelStorei(O.UNPACK_ROW_LENGTH,Gt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we),O.pixelStorei(O.UNPACK_SKIP_PIXELS,pn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Fe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,jn),Y===0&&Z.generateMipmaps&&O.generateMipmap(zt),K.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?A.setTextureCube(R,0):R.isData3DTexture?A.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?A.setTexture2DArray(R,0):A.setTexture2D(R,0),K.unbindTexture()},this.resetState=function(){w=0,M=0,T=null,K.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Yc?"display-p3":"srgb",e.unpackColorSpace=se.workingColorSpace===wa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ne?Ji:Zd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ji?ne:ri}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Mc=class extends zr{};Mc.prototype.isWebGL1Renderer=!0;var fa=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Ae=class extends xn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new lt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,i=[],r=[],o=[],a=new I,l=new Ie;for(let f=0;f<=t;f++){let _=f/t;i[f]=this.getTangentAt(_,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Pe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Pe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),o[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Gr=class extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let n=e||new lt,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends Gr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Xo=new I,jl=new $c,Ql=new $c,tc=new $c,er=class extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Xo.subVectors(i[0],i[1]).add(i[0]),c=Xo);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Xo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Xo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),jl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,g,m),Ql.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,g,m),tc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ql.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),tc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(jl.calc(l),Ql.calc(l),tc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Rv(s,t){let e=1-s;return e*e*t}function Cv(s,t){return 2*(1-s)*s*t}function Iv(s,t){return s*s*t}function Ir(s,t,e,n){return Rv(s,t)+Cv(s,e)+Iv(s,n)}function Pv(s,t){let e=1-s;return e*e*e*t}function Lv(s,t){let e=1-s;return 3*e*e*s*t}function Ov(s,t){return 3*(1-s)*s*s*t}function Nv(s,t){return s*s*s*t}function Pr(s,t,e,n,i){return Pv(s,t)+Lv(s,e)+Ov(s,n)+Nv(s,i)}var pa=class extends Rn{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,i.x,r.x,o.x,a.x),Pr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bc=class extends Rn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,i.x,r.x,o.x,a.x),Pr(t,i.y,r.y,o.y,a.y),Pr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends Rn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends Rn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Rn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ir(t,i.x,r.x,o.x),Ir(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Rn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ir(t,i.x,r.x,o.x),Ir(t,i.y,r.y,o.y),Ir(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Cd(a,l.x,c.x,h.x,u.x),Cd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new lt().fromArray(i))}return this}},ya=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:er,CubicBezierCurve:pa,CubicBezierCurve3:bc,EllipseCurve:Gr,LineCurve:ma,LineCurve3:wc,QuadraticBezierCurve:ga,QuadraticBezierCurve3:_a,SplineCurve:xa}),Ac=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ya[i.type]().fromJSON(i))}return this}},va=class extends Ac{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ma(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ga(this.currentPoint.clone(),new lt(t,e),new lt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new pa(this.currentPoint.clone(),new lt(t,e),new lt(n,i),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Gr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vr=class s extends yn{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Pe(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new lt,f=new I,_=new I,g=new I,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(_)}for(let y=0;y<=e;y++){let x=n+y*h*i,E=Math.sin(x),w=Math.cos(x);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*E,u.y=t[M].y,u.z=t[M].x*w,o.push(u.x,u.y,u.z),d.x=y/e,d.y=M/(t.length-1),a.push(d.x,d.y);let T=l[3*M+0]*E,P=l[3*M+1],v=l[3*M+0]*w;c.push(T,P,v)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let E=x+y*t.length,w=E,M=E+t.length,T=E+t.length+1,P=E+1;r.push(w,M,P),r.push(T,P,M)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Ri=class s extends yn{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,g=[],m=n/2,p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function y(){let E=new I,w=new I,M=0,T=(e-t)/n;for(let P=0;P<=r;P++){let v=[],b=P/r,F=b*(e-t)+t;for(let B=0;B<=i;B++){let H=B/i,C=H*l+a,N=Math.sin(C),U=Math.cos(C);w.x=F*N,w.y=-b*n+m,w.z=F*U,u.push(w.x,w.y,w.z),E.set(N,T,U).normalize(),d.push(E.x,E.y,E.z),f.push(H,1-b),v.push(_++)}g.push(v)}for(let P=0;P<i;P++)for(let v=0;v<r;v++){let b=g[v][P],F=g[v+1][P],B=g[v+1][P+1],H=g[v][P+1];h.push(b,F,H),h.push(F,B,H),M+=6}c.addGroup(p,M,0),p+=M}function x(E){let w=_,M=new lt,T=new I,P=0,v=E===!0?t:e,b=E===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),_++;let F=_;for(let B=0;B<=i;B++){let C=B/i*l+a,N=Math.cos(C),U=Math.sin(C);T.x=v*U,T.y=m*b,T.z=v*N,u.push(T.x,T.y,T.z),d.push(0,b,0),M.x=N*.5+.5,M.y=U*.5*b+.5,f.push(M.x,M.y),_++}for(let B=0;B<i;B++){let H=w+B,C=F+B;E===!0?h.push(C,C+1,H):h.push(C+1,C,H),P+=3}c.addGroup(p,P,E===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var li=class extends va{constructor(t){super(t),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new va().fromJSON(i))}return this}},Dv={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=af(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=kv(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let _=e;_<i;_+=e)u=s[_],d=s[_+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Wr(r,o,e,a,l,f,0),o}};function af(s,t,e,n,i){let r,o;if(i===Jv(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Id(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Id(r,s[r],s[r+1],o);return o&&Ca(o,o.next)&&(Yr(o),o=o.next),o}function es(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ca(e,e.next)||ye(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Xv(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Fv(s,n,i,r):Uv(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Yr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Hv(es(s),t,e),Wr(s,t,e,n,i,r,2)):o===2&&Bv(s,t,e,n,i,r):Wr(es(s),t,e,n,i,r,1);break}}}function Uv(s){let t=s.prev,e=s,n=s.next;if(ye(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&Ws(i,a,r,l,o,c,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Fv(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ye(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,_=h<u?h<d?h:d:u<d?u:d,g=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Rc(f,_,t,e,n),y=Rc(g,m,t,e,n),x=s.prevZ,E=s.nextZ;for(;x&&x.z>=p&&E&&E.z<=y;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==i&&x!==o&&Ws(a,h,l,u,c,d,x.x,x.y)&&ye(x.prev,x,x.next)>=0||(x=x.prevZ,E.x>=f&&E.x<=g&&E.y>=_&&E.y<=m&&E!==i&&E!==o&&Ws(a,h,l,u,c,d,E.x,E.y)&&ye(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&x!==i&&x!==o&&Ws(a,h,l,u,c,d,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;E&&E.z<=y;){if(E.x>=f&&E.x<=g&&E.y>=_&&E.y<=m&&E!==i&&E!==o&&Ws(a,h,l,u,c,d,E.x,E.y)&&ye(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Hv(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Ca(i,r)&&lf(i,n,n.next,r)&&Xr(i,r)&&Xr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Yr(n),Yr(n.next),n=s=r),n=n.next}while(n!==s);return es(n)}function Bv(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zv(o,a)){let l=cf(o,a);o=es(o,o.next),l=es(l,l.next),Wr(o,t,e,n,i,r,0),Wr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function kv(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=af(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(qv(c));for(i.sort(zv),r=0;r<i.length;r++)e=Gv(i[r],e);return e}function zv(s,t){return s.x-t.x}function Gv(s,t){let e=Vv(s,t);if(!e)return t;let n=cf(e,s);return es(n,n.next),es(e,e.next)}function Vv(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Ws(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Xr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Wv(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Wv(s,t){return ye(s.prev,s,t.prev)<0&&ye(t.next,s,s.next)<0}function Xv(s,t,e,n){let i=s;do i.z===0&&(i.z=Rc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Yv(i)}function Yv(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Rc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function qv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ws(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Zv(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!$v(s,t)&&(Xr(s,t)&&Xr(t,s)&&Kv(s,t)&&(ye(s.prev,s,t.prev)||ye(s,t.prev,t))||Ca(s,t)&&ye(s.prev,s,s.next)>0&&ye(t.prev,t,t.next)>0)}function ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ca(s,t){return s.x===t.x&&s.y===t.y}function lf(s,t,e,n){let i=qo(ye(s,t,e)),r=qo(ye(s,t,n)),o=qo(ye(e,n,s)),a=qo(ye(e,n,t));return!!(i!==r&&o!==a||i===0&&Yo(s,e,t)||r===0&&Yo(s,n,t)||o===0&&Yo(e,s,n)||a===0&&Yo(e,t,n))}function Yo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function qo(s){return s>0?1:s<0?-1:0}function $v(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&lf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Xr(s,t){return ye(s.prev,s,s.next)<0?ye(s,t,s.next)>=0&&ye(s,s.prev,t)>=0:ye(s,t,s.prev)<0||ye(s,s.next,t)<0}function Kv(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function cf(s,t){let e=new Cc(s.i,s.x,s.y),n=new Cc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Id(s,t,e,n){let i=new Cc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Yr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Cc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Jv(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Lr=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Pd(t),Ld(n,t);let o=t.length;e.forEach(Pd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Ld(n,e[l]);let a=Dv.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ld(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ci=class s extends yn{constructor(t=new li([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new le(i,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:jv,x,E=!1,w,M,T,P;p&&(x=p.getSpacedPoints(h),E=!0,d=!1,w=p.computeFrenetFrames(h,!1),M=new I,T=new I,P=new I),d||(m=0,f=0,_=0,g=0);let v=a.extractPoints(c),b=v.shape,F=v.holes;if(!Lr.isClockWise(b)){b=b.reverse();for(let O=0,nt=F.length;O<nt;O++){let $=F[O];Lr.isClockWise($)&&(F[O]=$.reverse())}}let H=Lr.triangulateShape(b,F),C=b;for(let O=0,nt=F.length;O<nt;O++){let $=F[O];b=b.concat($)}function N(O,nt,$){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(nt,$)}let U=b.length,W=H.length;function V(O,nt,$){let at,K,It,vt=O.x-nt.x,A=O.y-nt.y,S=$.x-O.x,G=$.y-O.y,ot=vt*vt+A*A,it=vt*G-A*S;if(Math.abs(it)>Number.EPSILON){let et=Math.sqrt(ot),At=Math.sqrt(S*S+G*G),xt=nt.x-A/et,Mt=nt.y+vt/et,Nt=$.x-G/At,Bt=$.y+S/At,st=((Nt-xt)*G-(Bt-Mt)*S)/(vt*G-A*S);at=xt+vt*st-O.x,K=Mt+A*st-O.y;let Yt=at*at+K*K;if(Yt<=2)return new lt(at,K);It=Math.sqrt(Yt/2)}else{let et=!1;vt>Number.EPSILON?S>Number.EPSILON&&(et=!0):vt<-Number.EPSILON?S<-Number.EPSILON&&(et=!0):Math.sign(A)===Math.sign(G)&&(et=!0),et?(at=-A,K=vt,It=Math.sqrt(ot)):(at=vt,K=A,It=Math.sqrt(ot/2))}return new lt(at/It,K/It)}let X=[];for(let O=0,nt=C.length,$=nt-1,at=O+1;O<nt;O++,$++,at++)$===nt&&($=0),at===nt&&(at=0),X[O]=V(C[O],C[$],C[at]);let J=[],Q,tt=X.concat();for(let O=0,nt=F.length;O<nt;O++){let $=F[O];Q=[];for(let at=0,K=$.length,It=K-1,vt=at+1;at<K;at++,It++,vt++)It===K&&(It=0),vt===K&&(vt=0),Q[at]=V($[at],$[It],$[vt]);J.push(Q),tt=tt.concat(Q)}for(let O=0;O<m;O++){let nt=O/m,$=f*Math.cos(nt*Math.PI/2),at=_*Math.sin(nt*Math.PI/2)+g;for(let K=0,It=C.length;K<It;K++){let vt=N(C[K],X[K],at);ut(vt.x,vt.y,-$)}for(let K=0,It=F.length;K<It;K++){let vt=F[K];Q=J[K];for(let A=0,S=vt.length;A<S;A++){let G=N(vt[A],Q[A],at);ut(G.x,G.y,-$)}}}let k=_+g;for(let O=0;O<U;O++){let nt=d?N(b[O],tt[O],k):b[O];E?(T.copy(w.normals[0]).multiplyScalar(nt.x),M.copy(w.binormals[0]).multiplyScalar(nt.y),P.copy(x[0]).add(T).add(M),ut(P.x,P.y,P.z)):ut(nt.x,nt.y,0)}for(let O=1;O<=h;O++)for(let nt=0;nt<U;nt++){let $=d?N(b[nt],tt[nt],k):b[nt];E?(T.copy(w.normals[O]).multiplyScalar($.x),M.copy(w.binormals[O]).multiplyScalar($.y),P.copy(x[O]).add(T).add(M),ut(P.x,P.y,P.z)):ut($.x,$.y,u/h*O)}for(let O=m-1;O>=0;O--){let nt=O/m,$=f*Math.cos(nt*Math.PI/2),at=_*Math.sin(nt*Math.PI/2)+g;for(let K=0,It=C.length;K<It;K++){let vt=N(C[K],X[K],at);ut(vt.x,vt.y,u+$)}for(let K=0,It=F.length;K<It;K++){let vt=F[K];Q=J[K];for(let A=0,S=vt.length;A<S;A++){let G=N(vt[A],Q[A],at);E?ut(G.x,G.y+x[h-1].y,x[h-1].x+$):ut(G.x,G.y,u+$)}}}j(),ht();function j(){let O=i.length/3;if(d){let nt=0,$=U*nt;for(let at=0;at<W;at++){let K=H[at];Et(K[2]+$,K[1]+$,K[0]+$)}nt=h+m*2,$=U*nt;for(let at=0;at<W;at++){let K=H[at];Et(K[0]+$,K[1]+$,K[2]+$)}}else{for(let nt=0;nt<W;nt++){let $=H[nt];Et($[2],$[1],$[0])}for(let nt=0;nt<W;nt++){let $=H[nt];Et($[0]+U*h,$[1]+U*h,$[2]+U*h)}}n.addGroup(O,i.length/3-O,0)}function ht(){let O=i.length/3,nt=0;bt(C,nt),nt+=C.length;for(let $=0,at=F.length;$<at;$++){let K=F[$];bt(K,nt),nt+=K.length}n.addGroup(O,i.length/3-O,1)}function bt(O,nt){let $=O.length;for(;--$>=0;){let at=$,K=$-1;K<0&&(K=O.length-1);for(let It=0,vt=h+m*2;It<vt;It++){let A=U*It,S=U*(It+1),G=nt+at+A,ot=nt+K+A,it=nt+K+S,et=nt+at+S;Ct(G,ot,it,et)}}}function ut(O,nt,$){l.push(O),l.push(nt),l.push($)}function Et(O,nt,$){yt(O),yt(nt),yt($);let at=i.length/3,K=y.generateTopUV(n,i,at-3,at-2,at-1);St(K[0]),St(K[1]),St(K[2])}function Ct(O,nt,$,at){yt(O),yt(nt),yt(at),yt(nt),yt($),yt(at);let K=i.length/3,It=y.generateSideWallUV(n,i,K-6,K-3,K-2,K-1);St(It[0]),St(It[1]),St(It[3]),St(It[1]),St(It[2]),St(It[3])}function yt(O){i.push(l[O*3+0]),i.push(l[O*3+1]),i.push(l[O*3+2])}function St(O){r.push(O.x),r.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ya[i.type]().fromJSON(i)),new s(n,t.options)}},jv={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new lt(r,o),new lt(a,l),new lt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],_=t[i*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-u),new lt(d,1-_),new lt(g,1-p)]:[new lt(a,1-l),new lt(h,1-u),new lt(f,1-_),new lt(m,1-p)]}};function Qv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qr=class s extends yn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,E=0;p===0&&o===0?E=.5/e:p===n&&l===Math.PI&&(E=-.5/e);for(let w=0;w<=e;w++){let M=w/e;u.x=-t*Math.cos(i+M*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+M*r)*Math.sin(o+x*a),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(M+E,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let x=h[p][y+1],E=h[p][y],w=h[p+1][y],M=h[p+1][y+1];(p!==0||o>0)&&f.push(x,E,M),(p!==n-1||l<Math.PI)&&f.push(E,w,M)}this.setIndex(f),this.setAttribute("position",new le(_,3)),this.setAttribute("normal",new le(g,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ns=class s extends yn{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let _=0;_<=i;_++){let g=_/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=i;_++){let g=(i+1)*f+_-1,m=(i+1)*(f-1)+_-1,p=(i+1)*(f-1)+_,y=(i+1)*f+_;o.push(g,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ea=class s extends yn{constructor(t=new _a(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new lt,h=new I,u=[],d=[],f=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function g(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),y(),p()}function m(x){h=t.getPointAt(x/e,h);let E=o.normals[x],w=o.binormals[x];for(let M=0;M<=i;M++){let T=M/i*Math.PI*2,P=Math.sin(T),v=-Math.cos(T);l.x=v*E.x+P*w.x,l.y=v*E.y+P*w.y,l.z=v*E.z+P*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let E=1;E<=i;E++){let w=(i+1)*(x-1)+(E-1),M=(i+1)*x+(E-1),T=(i+1)*x+E,P=(i+1)*(x-1)+E;_.push(w,M,P),_.push(M,T,P)}}function y(){for(let x=0;x<=e;x++)for(let E=0;E<=i;E++)c.x=x/e,c.y=E/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ya[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ft=class extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$d,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Zo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function tE(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var nr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ic=class extends nr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ku:r=t,a=2*e-n;break;case zu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ku:o=t,l=2*n-e;break;case zu:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-e)/(i-e),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,x=(-1-f)*m+(1.5+f)*g+.5*_,E=f*m-f*g;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+y*o[c+w]+x*o[l+w]+E*o[u+w];return r}},Pc=class extends nr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Lc=class extends nr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},kn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zo(e,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zo(t.times,Array),values:Zo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ic(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case Cl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&tE(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let g=e[u+_];if(g!==e[d+_]||g!==e[f+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Jo;var is=class extends kn{};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ko;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends kn{};Oc.prototype.ValueTypeName="color";var Nc=class extends kn{};Nc.prototype.ValueTypeName="number";var Dc=class extends nr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)en.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zr=class extends kn{InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.DefaultInterpolation=Jo;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends kn{};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ko;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends kn{};Uc.prototype.ValueTypeName="vector";var Od={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Fc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}},eE=new Fc,$r=class{constructor(t){this.manager=t!==void 0?t:eE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$r.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hc=class extends $r{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Od.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Fr("img");function l(){h(),Od.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var ir=class extends $r{constructor(t){super(t)}load(t,e,n,i){let r=new xn,o=new Hc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Kr=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var ec=new Ie,Nd=new I,Dd=new I,Sa=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nd),Dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dd),e.updateMatrixWorld(),ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ud=new Ie,br=new I,nc=new I,Bc=class extends Sa{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),br.setFromMatrixPosition(t.matrixWorld),n.position.copy(br),nc.copy(n.position),nc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(nc),n.updateMatrixWorld(),i.makeTranslation(-br.x,-br.y,-br.z),Ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud)}},rs=class extends Kr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},kc=class extends Sa{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ma=class extends Kr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Kc="\\[\\]\\.:\\/",nE=new RegExp("["+Kc+"]","g"),Jc="[^"+Kc+"]",iE="[^"+Kc.replace("\\.","")+"]",sE=/((?:WC+[\/:])*)/.source.replace("WC",Jc),rE=/(WCOD+)?/.source.replace("WCOD",iE),oE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),aE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),lE=new RegExp("^"+sE+rE+oE+aE+"$"),cE=["material","materials","bones","map"],zc=class{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nE,"")}static parseTrackName(t){let e=lE.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);cE.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=zc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bM=new Float32Array(1);var Ta=class{constructor(t,e,n=0,i=1/0){this.ray=new Js(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Gc(t,this,n,e),n.sort(Fd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Gc(t[i],this,n,e);return n.sort(Fd),n}};function Fd(s,t){return s.distance-t.distance}function Gc(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)Gc(i[r],t,e,!0)}}var jr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var he={red:[98,55,55],tan:[140,123,109],brown:[72,56,50],yellow:[162,128,27],yellowGreen:[106,99,69],green:[77,98,89],blue:[74,104,162],purple:[80,68,111],white:[147,147,147],gray:[115,115,115],black:[64,64,64]},hf=3885670,ve={WALL_COLOR:3885670,WALL_GAP:0,PLANE_SIZE:800,SIDE_WALL_X:120,WALL_ROUGHNESS:.95,FLOOR_ROUGHNESS:1,BASEBOARD_COLOR:16118766,BASEBOARD_HEIGHT:2.5,BASEBOARD_DEPTH:.4,BASEBOARD_ROUGHNESS:.6,BASEBOARD_SINK:.4,SHADOW_BLOCKER_GAP:.5},vn={COLOR:13482127,TEXTURE_SIZE:512,REPEAT:40,ANISOTROPY:8,TUFT_CELLS:48,OCTAVES:4,PERSISTENCE:.55,GRAIN:.1,COLOR_VARIATION:.22,NORMAL_STRENGTH:8,NORMAL_SCALE:1.4,PATCH_SIZE:360,PATCH_SEGMENTS:720,DISPLACEMENT_SCALE:.45,DISP_CELLS:24,DISP_OCTAVES:3},uf={WIDTH:512,HEIGHT:256,GRADIENT:[[0,"#4a3f2a"],[.4,"#2a2418"],[.6,"#17130c"],[1,"#080603"]],BAND_CENTER_Y:40,BAND_INNER:"rgba(255, 255, 255, 0.45)",BAND_OUTER:"rgba(255, 255, 255, 0)"},Ia={AMBIENT_COLOR:16773328,AMBIENT_INTENSITY:1,KEY_COLOR:16774624,KEY_INTENSITY:1.2,KEY_POSITION:{x:-20,y:60,z:60},SHADOW_TYPE:"PCF",SHADOW_MAP_SIZE:1024,SHADOW_NEAR:20,SHADOW_FAR:220,SHADOW_LEFT:-50,SHADOW_RIGHT:50,SHADOW_TOP:30,SHADOW_BOTTOM:-30,SHADOW_BIAS:-4e-4,SHADOW_NORMAL_BIAS:.3,SHADOW_RADIUS:6,FILL_COLOR:13691135,FILL_INTENSITY:.7,FILL_POSITION:{x:-40,y:30,z:-30},SCONCE_COLOR:16752736,SCONCE_INTENSITY:1e3,SCONCE_DISTANCE:220,SCONCE_X:44,SCONCE_Y:42,SCONCE_Z:34,TONE_MAPPING_EXPOSURE:1.1},Qt={WIDTH:60,HEIGHT:36,DEPTH:7.2,SHELF_THICKNESS:1,SHELF_SPACING:12,BOOK_SPACING:.2,MOUNT_HEIGHT:32},rr=Array.from({length:Math.floor(Qt.HEIGHT/Qt.SHELF_SPACING)},(s,t)=>t*Qt.SHELF_SPACING-Qt.HEIGHT/2),ci=-(Qt.HEIGHT/2+Qt.SHELF_THICKNESS/2+Qt.MOUNT_HEIGHT),ls=-Qt.DEPTH/2-ve.WALL_GAP,Kt={COUNT:3,END_INSET:9,ARM:5.2,DROP:6.4,STOCK:1,PLATE:1.25,TIP:1.1,NOSE_R:.35,FOOT_R:.55,SEGMENTS:32,COLOR:11571306,ROUGHNESS:.7},jc={JUSTIFY:"space-around",EDGE_PADDING:1.5},ie={PIXELS_PER_UNIT:140,HEIGHT:.66,DEPTH:.1,FRONT_PROUD:.05,PAD_X:.34,FONT_IN:.42,MIN_WIDTH:1.8,MAX_WIDTH:11,CORNER_RADIUS:.4,BASE_COLOR:16777215,SIDE_COLOR:13217898,METALNESS:.45,ROUGHNESS:.3,ENV_INTENSITY:1.5,EMISSIVE_INTENSITY:.4,GRADIENT_TOP:"#b5a66b",GRADIENT_BOTTOM:"#dbc688",GLARE:"rgba(255, 255, 255, 0.7)",TEXT_COLOR:"rgb(122, 92, 18)"},Pa={COLOR:13150330,ROUGHNESS:.85,METALNESS:0},to={DRAG_THRESHOLD_PX:6},df={CORNER:"bottom-left",MARGIN_PX:16,BG:"rgba(15,15,20,0.82)",TEXT:"#e8e4dc",ACCENT:"#f0c060"},ff={BACKDROP:"rgba(0,0,0,0.35)",BG:"rgba(15,15,20,0.88)",BG_SOLID:"#0f0f14",TEXT:"#e8e4dc",ACCENT:"#f0c060"},hi={FOV:10,NEAR:1.2,FAR:12e3,FRAME_MARGIN:1.1,SHOWCASE_BASE_ASPECT:1.1,DEFAULT_YAW:-18,EYE_RISE:10},pf={MAX_PIXEL_RATIO:2},or={DAMPING_FACTOR:.05,MAX_POLAR_ANGLE_DENOM:1.5,MIN_DISTANCE:12,MAX_DISTANCE:360,FOCUS_MIN_DISTANCE:8,MAX_DISTANCE_FIT_MARGIN:1.2,BOUNDS_CLEARANCE:2,ZOOM_SPEED:3,ROTATE_SPEED:.8,PAN_SPEED:.8,TOUCH_ZOOM_SPEED:1,TOUCH_GESTURE_THRESHOLD_PX:8},kt={WIDTH:6,HEIGHT:9.6,THICKNESS:1.2,COVER:{THICKNESS:.24,LOGO_CANVAS_SIZE:512,LOGO_MAX_FRACTION:.6,LOGO_ALPHA:.82,LOGO_GRAIN_AMPLITUDE:110,LOGO_GRAIN_ALPHA:.9,LOGO_DARKEN:.2},PAGE:{INSET:.18},MATERIAL:{HOVER_EMISSIVE:3355443,DEFAULT_EMISSIVE:0,COVER_ROUGHNESS:.85,COVER_METALNESS:0,PAGE_COLOR:16117992,PAGE_ROUGHNESS:.95,PAGE_METALNESS:0,PAGE_EDGE_COLOR:15261632,PAGE_EDGE_ROUGHNESS:.9,PAGE_EDGE_METALNESS:.05},TEXTURE:{COLOR_GAIN:1.4,ANISOTROPY:8,SPINE_PIXELS_PER_UNIT:50,SPINE_DARKEN:.8,SPINE_CURVE_DEPTH:.16,SPINE_CURVE_SEGMENTS:24,SPINE_LUMINANCE_THRESHOLD:.45,SPINE_MAX_LINES:3,SPINE_TEXT_WIDTH_FRAC:.7,SPINE_LINE_GAP_RATIO:.18,SPINE_LINE_GAIN:1.08,SPINE_COMFORT_FONT_PX:42,SPINE_MAX_TEXT_WIDTH_RATIO:.74,COVER_CANVAS_SIZE:128,COVER_NOISE_AMPLITUDE:24,TITLE_PIXELS_PER_UNIT:100,TITLE_BG_COLOR:"#f8f4ec",TITLE_TEXT_COLOR:"#1a1a1a",TITLE_BORDER_COLOR_FACTOR:.6,TITLE_OUTER_MARGIN:33,TITLE_OUTER_LINE_WIDTH:10,TITLE_INNER_MARGIN_OFFSET:17,TITLE_FONT_SIZE_RATIO:.14,TITLE_LINE_HEIGHT_RATIO:1.5,TITLE_TEXT_PADDING:57,CONTENT_PIXELS_PER_UNIT:120,CONTENT_TITLE_IN:.3,CONTENT_SUBTITLE_IN:.21,CONTENT_ORG_IN:.17,CONTENT_BODY_IN:.155,CONTENT_LIST_IN:.145,CONTENT_LINE_HEIGHT:1.45,CONTENT_MARGIN_X_IN:.45,CONTENT_MARGIN_TOP_IN:.4},CONTENT_SIZING:{MEASURE_WIDTH:6,WIDTH_MIN:4.8,WIDTH_MAX:6.5,HEIGHT_MIN:7,HEIGHT_MAX:10.2,HEIGHT_JITTER:.45,RATIO_MIN:1.28,RATIO_MAX:1.62,TARGET_FILL:.9,TYPE_SCALE_MIN:.7,TYPE_SCALE_MAX:1.5,THICKNESS_BASE:.8,THICKNESS_PER_IN:.24,THICKNESS_MIN:1.1,THICKNESS_MAX:3},SCALE_BASE_WIDTH:1200},zn={WIDTH:7.5,HEIGHT:9.75,THICKNESS:.55,NUM_COILS:16,COIL_RADIUS:.34,COIL_TUBE_RADIUS:.07,HOVER_Z_OFFSET:1,HOVER_DURATION:.3,LABEL_GAP_PX:10,LABEL_BG:"rgba(15,15,20,0.82)",LABEL_TEXT:"#e8e4dc",LABEL_ACCENT:"#f0c060"},Cn={WIDTH:3.5,HEIGHT:2,THICKNESS:.02,STACK_Z_OFFSET:.16,SHOWCASE_DISTANCE:21,LEAN_ANGLE:-.38},ui={open:{duration:.8,zOut:55,showcaseY:0,coverAngle:-Math.PI*.9,bookRotation:0,ease:"power2.inOut",pageFanAngle:.08,pullOffDist:30,moveMult:1.05,rotateMult:1,coverOpenMult:1.2,pageFanMult:.8,rotateOverlap:.2,coverDelay:.1,pageFanOffset:.2},close:{duration:.7,openDelay:.4,pageSettleMult:.5,coverCloseMult:1.2,rotateMult:1,moveMult:1.05,rotateOverlap:.3},hover:{duration:.3,zOffset:5,ease:"power2.out"}},La={POSITION:{x:41,z:5},ROTATION_Y:.35,METAL_COLOR:10124101,METAL_ROUGHNESS:.32,METAL_METALNESS:.95,METAL_ENV_INTENSITY:1.3,BASE_RADIUS:6.4,BASE_HEIGHT:2.2,BASE_SEGMENTS:64,POLE_RADIUS:.34,POLE_TOP_Y:46,COLLAR_YS:[3.2,23],COLLAR_RADIUS:.62,COLLAR_HEIGHT:.9,SOCKET_RADIUS:.85,SOCKET_HEIGHT:2.4,BULB_RADIUS:1.25,BULB_Y:49.5,BULB_COLOR:16773840,BULB_EMISSIVE_INTENSITY:3,CHAIN_LENGTH:4.5,CHAIN_RADIUS:.05,CHAIN_BEAD_RADIUS:.16,CHAIN_OFFSET:1,HARP_BASE_Y:45,HARP_TOP_Y:57.4,HARP_WIDTH:4.6,HARP_WIRE_RADIUS:.14,FINIAL_Y:57.6,FINIAL_RADIUS:.8,SHADE_BOTTOM_Y:45.5,SHADE_HEIGHT:11.5,SHADE_BOTTOM_RADIUS:9.2,SHADE_TOP_RADIUS:6.6,SHADE_SEGMENTS:64,SHADE_ROUGHNESS:.9,SHADE_EMISSIVE:16758629,SHADE_EMISSIVE_INTENSITY:1.1,SHADE_OPACITY:.96,SHADE_BUMP_SCALE:.035,TRIM_TUBE_RADIUS:.11,LIGHT_COLOR:16763274,LIGHT_INTENSITY:1100,LIGHT_DISTANCE:260,LIGHT_DECAY:2,SHADE_CASTS_SHADOW:!1,LIGHT_SHADOW_MAP:1024,LIGHT_SHADOW_NEAR:1,LIGHT_SHADOW_BIAS:-.001,LIGHT_SHADOW_NORMAL_BIAS:.3,LIGHT_SHADOW_RADIUS:8,TEXTURE:{SIZE_X:1024,SIZE_Y:512,LINEN:[239,224,194],WEAVE_PERIOD:5,WEAVE_DEPTH:16,SLUB_DEPTH:10,GRAIN:7,SEAM_WIDTH:6,SEAM_DARKEN:.82,GLOW_CENTER:.58,GLOW_FALLOFF:.62,GLOW_FLOOR:.35}},eo={POSITION_X:0,GAP_FROM_WALL:6,SIZE:30,RIM_WIDTH:2.2,LID_THICKNESS:1,CURB_HEIGHT:1.8,FLOOR_LIFT:.3,HANDLE:{LENGTH:7,WIDTH:1.3,HEIGHT:.5,INSET:4},LID_COLOR:5659747,RIM_COLOR:8883863,WELL_COLOR:2830131,METALNESS:.8,ROUGHNESS:.45,HOVER_ANGLE:7,OPEN_ANGLE:108,OPEN_TIME:.9,CLOSE_TIME:.55,HOVER_TIME:.25,MESSAGE:"ARTMAN WAS HERE",TEXTURE:{SIZE:448,BLUR:1.1,SLATE:[34,39,42],SLATE_GRAIN:9,SMUDGES:26,CHALK:[238,238,232],STROKE:9,JITTER:2.4,FONT:'Impact, "Arial Black", "Franklin Gothic Medium", sans-serif',FONT_SIZE:120,LETTER_ROT:.15,LETTER_SHIFT:.07,LETTER_SIZE:.1,LETTER_GAP:.04}};function Qc(s,t){let e=0,n=0,i=!1;s.draggable=!1,s.addEventListener("dragstart",r=>r.preventDefault()),s.addEventListener("contextmenu",r=>r.preventDefault()),s.addEventListener("pointerdown",r=>{e=r.clientX,n=r.clientY,i=!1}),s.addEventListener("pointermove",r=>{if(i||r.buttons===0||Math.hypot(r.clientX-e,r.clientY-n)<=to.DRAG_THRESHOLD_PX)return;i=!0;let o=r.buttons&2?2:0;t.dispatchEvent(new PointerEvent("pointerdown",{pointerId:r.pointerId,pointerType:r.pointerType,isPrimary:r.isPrimary,clientX:r.clientX,clientY:r.clientY,button:o,buttons:r.buttons||1,bubbles:!0}))}),s.addEventListener("click",r=>{i&&r.preventDefault()}),s.addEventListener("wheel",r=>{r.preventDefault(),t.dispatchEvent(new WheelEvent("wheel",r))},{passive:!1})}var Oa=class{constructor(t){this._projectPoint=t,this._el=null,this._onResize=()=>this.update()}_ensureEl(){if(this._el)return;let t=document.createElement("div");t.style.cssText="position:fixed;top:0;left:0;width:0;height:0;pointer-events:none;z-index:10;display:none;",document.body.appendChild(t),this._el=t}show(t,{camera:e,renderer:n,onLinkClick:i}={}){if(!(!e||!n||!t?.length)){this._ensureEl(),this._hotspots=t,this._camera=e,this._renderer=n,this._el.innerHTML="";for(let r of t){let o=document.createElement("a");o.href=r.url,o.target="_blank",o.rel="noopener noreferrer",o.style.cssText="position:absolute;display:block;pointer-events:auto;cursor:pointer;",i&&o.addEventListener("click",i),Qc(o,n.domElement),this._el.appendChild(o)}this._el.style.display="block",window.addEventListener("resize",this._onResize),this.update()}}update(){if(!this._el||this._el.style.display==="none")return;let t=this._renderer.domElement.getBoundingClientRect(),e=this._el.children;this._hotspots.forEach((n,i)=>{let r=this._projectPoint(n.x0,n.y0,this._camera,t),o=this._projectPoint(n.x1,n.y1,this._camera,t),a=e[i];a&&(a.style.left=`${r.x}px`,a.style.top=`${r.y}px`,a.style.width=`${o.x-r.x}px`,a.style.height=`${o.y-r.y}px`)})}hide(){this._el&&(this._el.style.display="none",this._el.innerHTML="",window.removeEventListener("resize",this._onResize))}};var Yn=class extends tn{constructor(){super(),this.isHovered=!1,this.isOpen=!1,this.initialX=0,this.initialY=0,this.initialZ=0,this.initialRotationY=0,this._linkHotspots=null,this._linkOverlay=null}_showLinkOverlay(t){this._linkHotspots?.length&&(this._linkOverlay||(this._linkOverlay=new Oa((e,n,i,r)=>this._projectHotspot(e,n,i,r))),this._linkOverlay.show(this._linkHotspots,t))}syncOverlay(){this._linkOverlay?.update()}_projectHotspot(){return{x:0,y:0}}_worldToScreen(t,e,n){let i=t.project(e);return{x:n.left+(i.x+1)*.5*n.width,y:n.top+(1-i.y)*.5*n.height}}};function th(s,t){let e=s.trim().split(/\s+/).filter(Boolean);if(e.length<=t)return t===1?[e.join(" ")]:e.slice();if(t===1)return[e.join(" ")];let i=(e.reduce((l,c)=>l+c.length,0)+(e.length-1))/t,r=[],o="",a=e.length;for(let l of e){let c=t-r.length,h=o?`${o} ${l}`:l;o&&h.length>i&&c>1&&a>=c?(r.push(o),o=l):o=h,a--}return o&&r.push(o),r}function Ii(s,t,e){let n=t.split(" "),i=[],r="";for(let o of n){let a=r?`${r} ${o}`:o;s.measureText(a).width>e&&r?(i.push(r),r=o):r=a}return r&&i.push(r),i}function mf(s,t,e){if(e<=0)return;let n=(e*e+(t/2)**2)/(2*e),i=s.attributes.position;for(let r=0;r<i.count;r++){let o=i.getZ(r),a=Math.sqrt(Math.max(0,n*n-o*o))-(n-e);i.setX(r,i.getX(r)-a)}i.needsUpdate=!0,s.computeVertexNormals()}function gf(s,t,e,n){let i=kt.TEXTURE,r=i.SPINE_PIXELS_PER_UNIT,o=n*r*i.SPINE_MAX_TEXT_WIDTH_RATIO,a=e*r*i.SPINE_TEXT_WIDTH_FRAC;s.font="bold 100px Georgia, serif";let l=h=>s.measureText(h).width/100,c=null;for(let h=1;h<=i.SPINE_MAX_LINES;h++){let u=th(t,h);if(u.length!==h)break;let d=Math.max(...u.map(l)),f=o/d,_=a/(h+(h-1)*i.SPINE_LINE_GAP_RATIO),g=Math.max(6,Math.min(f,_));(!c||g>c.font*i.SPINE_LINE_GAIN)&&(c={lines:u,font:g})}return c}function _f(s,t,e,n){let i=kt.TEXTURE,r=kt.CONTENT_SIZING,o=i.SPINE_PIXELS_PER_UNIT,a=e*o*i.SPINE_MAX_TEXT_WIDTH_RATIO;s.font="bold 100px Georgia, serif";let l=u=>s.measureText(u).width/100,c=n,h=0;for(let u=1;u<=i.SPINE_MAX_LINES;u++){let d=th(t,u);if(d.length!==u)break;let f=Math.max(...d.map(l)),_=a/f,g=Math.min(_,i.SPINE_COMFORT_FONT_PX);g<=h*i.SPINE_LINE_GAIN||(h=g,c=g*(u+(u-1)*i.SPINE_LINE_GAP_RATIO)/(o*i.SPINE_TEXT_WIDTH_FRAC))}return Math.min(Math.max(n,c),r.THICKNESS_MAX)}function eh(s,t=""){let e=s+t,n=0;for(let i=0;i<e.length;i++)n=n*31+e.charCodeAt(i)|0;return Math.abs(n)%1e3/1e3*2-1}function no(s){let t=s??"",e=t.indexOf(":");return e===-1?{main:t.trim(),subtitle:""}:{main:t.slice(0,e).trim(),subtitle:t.slice(e+1).trim()}}function xf(s,t,e,n,i){let r=kt.TEXTURE.COVER_NOISE_AMPLITUDE,o=s.getImageData(t,e,n,i),a=o.data;for(let l=0;l<a.length;l+=4){let c=(Math.random()-.5)*r;a[l]=Math.min(255,Math.max(0,a[l]+c)),a[l+1]=Math.min(255,Math.max(0,a[l+1]+c)),a[l+2]=Math.min(255,Math.max(0,a[l+2]+c))}s.putImageData(o,t,e)}function Pi(s){let t=new Ae(s);return t.colorSpace=ne,t.anisotropy=kt.TEXTURE.ANISOTROPY,t}var nh=null;function ih(){if(!nh){let s=document.createElement("canvas");s.width=s.height=1;let t=s.getContext("2d");t.fillStyle=kt.TEXTURE.TITLE_BG_COLOR,t.fillRect(0,0,1,1),nh=Pi(s)}return nh}function yf(s){let{thickness:t,height:e}=s.dimensions,n=kt.TEXTURE,i=document.createElement("canvas");i.width=Math.max(32,Math.round(t*n.SPINE_PIXELS_PER_UNIT)),i.height=Math.max(64,Math.round(e*n.SPINE_PIXELS_PER_UNIT));let r=i.getContext("2d"),[o,a,l]=s.color,c=n.SPINE_DARKEN*n.COLOR_GAIN,h=u=>Math.min(255,Math.round(u*c));if(r.fillStyle=`rgb(${h(o)}, ${h(a)}, ${h(l)})`,r.fillRect(0,0,i.width,i.height),xf(r,0,0,i.width,i.height),s.spineText){let u=(.299*o+.587*a+.114*l)/255;r.fillStyle=u>n.SPINE_LUMINANCE_THRESHOLD?"#111111":"#f0ece4";let{lines:d,font:f}=gf(r,s.spineText,t,e);r.save(),r.translate(i.width/2,i.height/2),r.rotate(-Math.PI/2),r.textAlign="center",r.textBaseline="middle",r.font=`bold ${f}px Georgia, serif`;let _=f*(1+n.SPINE_LINE_GAP_RATIO),g=d.length;d.forEach((m,p)=>r.fillText(m,0,(p-(g-1)/2)*_)),r.restore()}return Pi(i)}function vf(s){let t=kt.TEXTURE.COVER_CANVAS_SIZE,e=document.createElement("canvas");return e.width=t,e.height=t,Ef(e.getContext("2d"),s.color,t),Pi(e)}function Ef(s,t,e){let i=kt.TEXTURE.COLOR_GAIN,[r,o,a]=t.map(l=>Math.min(255,Math.round(l*i)));s.fillStyle=`rgb(${r}, ${o}, ${a})`,s.fillRect(0,0,e,e),xf(s,0,0,e,e)}function Sf(s,t,e,n=1){let i=kt.MATERIAL,r=kt.COVER,o=r.LOGO_CANVAS_SIZE,a=document.createElement("canvas");a.width=o,a.height=o;let l=a.getContext("2d");Ef(l,s.color,o);let c=Pi(a),h=new Ft({map:c,roughness:i.COVER_ROUGHNESS,metalness:i.COVER_METALNESS}),u=new Image;return u.onload=()=>{if(!u.naturalWidth||!u.naturalHeight)return;let d=o*r.LOGO_MAX_FRACTION*n,f=u.naturalWidth/u.naturalHeight/e,_,g;f>=1?(_=d,g=d/f):(g=d,_=d*f);let m=(o-_)/2,p=(o-g)/2,y=document.createElement("canvas");y.width=o,y.height=o;let x=y.getContext("2d");x.globalAlpha=r.LOGO_ALPHA,x.drawImage(u,m,p,_,g),x.globalAlpha=1,hE(x,o),x.globalCompositeOperation="source-atop",x.fillStyle=`rgba(0, 0, 0, ${r.LOGO_DARKEN})`,x.fillRect(0,0,o,o),x.globalCompositeOperation="destination-in",x.drawImage(u,m,p,_,g),l.drawImage(y,0,0),c.needsUpdate=!0},u.src=t,h}function hE(s,t){let e=kt.COVER,n=e.LOGO_GRAIN_AMPLITUDE,i=document.createElement("canvas");i.width=t,i.height=t;let r=i.getContext("2d"),o=r.createImageData(t,t),a=o.data;for(let l=0;l<a.length;l+=4){let c=128+(Math.random()-.5)*n;a[l]=a[l+1]=a[l+2]=c,a[l+3]=255}r.putImageData(o,0,0),s.save(),s.globalCompositeOperation="overlay",s.globalAlpha=e.LOGO_GRAIN_ALPHA,s.drawImage(i,0,0),s.restore()}function Mf(s){let{width:t,height:e}=s.dimensions,n=kt.TEXTURE,i=document.createElement("canvas");i.width=Math.round(t*n.TITLE_PIXELS_PER_UNIT),i.height=Math.round(e*n.TITLE_PIXELS_PER_UNIT);let r=i.getContext("2d"),[o,a,l]=s.color,c=n.TITLE_BORDER_COLOR_FACTOR;r.fillStyle=n.TITLE_BG_COLOR,r.fillRect(0,0,i.width,i.height);let h=n.TITLE_OUTER_MARGIN;r.strokeStyle=`rgb(${Math.round(o*c)}, ${Math.round(a*c)}, ${Math.round(l*c)})`,r.lineWidth=n.TITLE_OUTER_LINE_WIDTH,r.strokeRect(h,h,i.width-h*2,i.height-h*2),r.lineWidth=1;let u=h+n.TITLE_INNER_MARGIN_OFFSET;if(r.strokeRect(u,u,i.width-u*2,i.height-u*2),s.content){r.fillStyle=n.TITLE_TEXT_COLOR,r.textAlign="center",r.textBaseline="middle";let d=i.width-(u+n.TITLE_TEXT_PADDING)*2,f=i.height-(u+n.TITLE_TEXT_PADDING)*2,_=n.TITLE_LINE_HEIGHT_RATIO,g=10,m=Math.max(16,Math.floor(i.width*n.TITLE_FONT_SIZE_RATIO));if(s.modalInfo?.kind==="review"){let{main:p,subtitle:y}=no(s.content),x=s.modalInfo.author,E=P=>{let v=[],b=(F,B,H,C,N)=>{if(!F)return;let U=P*B;r.font=`${H} ${U}px Georgia, serif`,v.push({lines:Ii(r,F,d),fs:U,style:H,color:C,gapAfter:N*P})};return b(p,1,"bold","#1a1a1a",.35),b(y,.62,"","#3a3a3a",.45),b(x?`by ${x}`:"",.5,"italic","#666",0),v},w,M;for(;;){w=E(m),M=0;let P=0;for(let v of w){for(let b of v.lines)r.font=`${v.style} ${v.fs}px Georgia, serif`,P=Math.max(P,r.measureText(b).width);M+=v.lines.length*v.fs*_+v.gapAfter}if(M<=f&&P<=d||m<=g)break;m-=1}let T=i.height/2-M/2;for(let P of w){let v=P.fs*_;r.fillStyle=P.color;for(let b of P.lines)r.font=`${P.style} ${P.fs}px Georgia, serif`,r.fillText(b,i.width/2,T+v/2),T+=v;T+=P.gapAfter}}else{let p=[];for(;r.font=`bold ${m}px Georgia, serif`,p=Ii(r,s.content,d),!(p.reduce((M,T)=>Math.max(M,r.measureText(T).width),0)<=d||m<=g);)m-=1;let y=m*_,x=p.length*y,E=i.height/2-x/2+y/2;p.forEach((w,M)=>r.fillText(w,i.width/2,E+M*y))}}return Pi(i)}function Tf(s,t,e){let n=new ir;n.setCrossOrigin("anonymous");let i=r=>{r.colorSpace=ne,s.map=r,s.needsUpdate=!0};n.load(t,i,void 0,()=>{e&&e!==t&&n.load(e,i,void 0,()=>{})})}var uE=new Set(["read","currently-reading","to-read","did-not-finish"]),dE=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function bf(s){if(!s)return"";let t=/^\s*(\d{4})-(\d{2})-(\d{2})/.exec(s);if(!t)return"";let e=parseInt(t[2],10)-1;return e<0||e>11?"":`${dE[e]} ${t[1]}`}function fE(s){return s&&s.replace(/\._S[XY]\d+(_S[XY]\d+)*_(\.jpg)$/i,"$2")}async function pE(s){let t=`https://www.goodreads.com/user/updates_rss/${s.userId}`,e=`${s.proxyBase??"https://api.rss2json.com/v1/api.json?rss_url="}${encodeURIComponent(t)}`,n=await fetch(e);if(!n.ok)throw new Error(`rss2json ${n.status}`);let i=await n.json();if(i.status!=="ok"||!Array.isArray(i.items))throw new Error(`rss2json bad payload: ${i.status}`);return i.items}function mE(s){return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function gE(s){let t=new DOMParser().parseFromString(s.content,"text/html"),e=t.querySelector("img"),n=t.querySelector(".bookTitle"),i=t.querySelector(".authorName"),r=s.content.match(/gave\s+(\d+)\s+stars?/i),o=(n?.textContent??"").replace(/\s*\([^)]*\)\s*$/,"").trim(),a=(i?.textContent??"").trim(),l=r?parseInt(r[1],10):0,c=s.link??"",h=n?.getAttribute("href")??"",u=i?.getAttribute("href")??"",d=Array.from(t.querySelectorAll("a.actionLinkLite")).map(_=>_.textContent.trim()).filter(_=>_&&!uE.has(_)),f=e?.getAttribute("src")??"";return{id:s.guid?`gr${s.guid.replace(/\D/g,"")}`:`gr${o.replace(/\W/g,"")}`,title:o,author:a,coverImgSrc:f,coverImgSrcFull:fE(f),rating:l,genres:d,dateAdded:(s.pubDate??"").trim(),review:_E(t,{title:o,author:a}),reviewUrl:c,bookUrl:h,authorUrl:u}}function _E(s,{title:t,author:e}){let n=(s.body.textContent??"").replace(/ /g," ").replace(/\s+/g," ").trim();n=n.replace(/^.*?gave\s+\d+\s+stars?\s+to\s+/i,""),t&&(n=n.replace(t,"")),n=n.replace(/^\s*\([^)]*\)\s*/,""),n=n.replace(/^\s*by\s+/i,""),e&&(n=n.replace(e,"")),n=n.replace(/bookshelves:\s*/i,"");for(let i of s.querySelectorAll("a.actionLinkLite")){let r=i.textContent.trim();r&&(n=n.replace(new RegExp(`\\b${mE(r)}\\b,?`,"i"),""))}return n=n.replace(/^[\s,]+|[\s,]+$/g,""),n=n.replace(/\s*\.{3}\s*more\s*$/i,"").trim(),n}async function wf(s){let e=(await pE(s)).filter(i=>typeof i.guid=="string"&&i.guid.startsWith("Review")).map(gE).filter(i=>i.title),n=new Set;return e.filter(i=>n.has(i.id)?!1:n.add(i.id))}function Af(s,t,{textWidthPx:e,marginXpx:n,typeScale:i}){let r=kt.TEXTURE,o=r.CONTENT_PIXELS_PER_UNIT,a=e+n*2,l=r.CONTENT_LINE_HEIGHT,c=r.CONTENT_TITLE_IN*o*i,h=r.CONTENT_SUBTITLE_IN*o*i,u=r.CONTENT_ORG_IN*o*i,d=r.CONTENT_BODY_IN*o*i,f=r.CONTENT_LIST_IN*o*i,[_,g,m]=s.color,p=`rgb(${Math.round(_*.6)}, ${Math.round(g*.6)}, ${Math.round(m*.6)})`,y=[],x=H=>y.push({advance:H}),E=(H,C,N,U)=>{t.font=C;for(let W of Ii(t,H,e))y.push({advance:N*l,draw:(V,X)=>{V.font=C,V.fillStyle=U,V.textAlign="center",V.textBaseline="top",V.fillText(W,a/2,X)}})},w=H=>y.push({advance:2,draw:(C,N)=>{C.strokeStyle=p,C.lineWidth=H,C.beginPath(),C.moveTo(n,N),C.lineTo(a-n,N),C.stroke()}}),M=(H,C,N)=>{E(N??s.content??"",`bold ${c}px Georgia, serif`,c,"#1a1a1a"),x(c*.2),H&&E(H,`italic ${h}px Georgia, serif`,h,"#444"),C&&E(C,`${u}px Georgia, serif`,u,"#666"),x(d*.5),w(1),x(d*.6)},T=H=>{for(let[C,N]of H)y.push({advance:d*1.5,draw:(U,W)=>{U.textAlign="left",U.textBaseline="top",U.font=`bold ${d}px Georgia, serif`,U.fillStyle=p,U.fillText(`${C}: `,n,W);let V=U.measureText(`${C}: `).width;U.font=`${d}px Georgia, serif`,U.fillStyle="#222",U.fillText(N,n+V,W)}});H.length&&x(d*.4)},P=(H,C)=>{if(!H||!C.length)return;y.push({advance:d*1.3,draw:(V,X)=>{V.textAlign="left",V.textBaseline="top",V.font=`bold ${d}px Georgia, serif`,V.fillStyle="#1a1a1a",V.fillText(H,n,X)}}),y.push({advance:8,draw:(V,X)=>{V.strokeStyle=p,V.lineWidth=.5,V.beginPath(),V.moveTo(n,X),V.lineTo(a-n,X),V.stroke()}});let N=n+10,U=n+22,W=a-U-n;t.font=`${f}px Georgia, serif`;for(let V of C)Ii(t,V,W).forEach((J,Q)=>{y.push({advance:f*1.55,draw:(tt,k)=>{tt.textAlign="left",tt.textBaseline="top",tt.font=`${f}px Georgia, serif`,Q===0&&(tt.fillStyle=p,tt.fillText("\u2022",N,k)),tt.fillStyle="#222",tt.fillText(J,U,k)}})})},v=(H,C,N,U)=>{let W=[];if(!C.length)return W;let V=N+U;H&&(W.push({advance:d*1.3,draw:(tt,k)=>{tt.textAlign="left",tt.textBaseline="top",tt.font=`bold ${d}px Georgia, serif`,tt.fillStyle="#1a1a1a",tt.fillText(H,N,k)}}),W.push({advance:8,draw:(tt,k)=>{tt.strokeStyle=p,tt.lineWidth=.5,tt.beginPath(),tt.moveTo(N,k),tt.lineTo(V,k),tt.stroke()}}));let X=N+10,J=N+22,Q=V-J;t.font=`${f}px Georgia, serif`;for(let tt of C)Ii(t,tt,Q).forEach((k,j)=>{W.push({advance:f*1.55,draw:(ht,bt)=>{ht.textAlign="left",ht.textBaseline="top",ht.font=`${f}px Georgia, serif`,j===0&&(ht.fillStyle=p,ht.fillText("\u2022",X,bt)),ht.fillStyle="#222",ht.fillText(k,J,bt)}})});return W},b=H=>{let C=d*1.4,N=(e-C)/2,U=d*.7,W=[{x:n,items:[],h:0},{x:n+N+C,items:[],h:0}];for(let X of H){let J=W[0].h<=W[1].h?W[0]:W[1],Q=v(X.label,X.items,J.x,N),tt=Q.reduce((k,j)=>k+j.advance,0)+U;J.items.push(...Q,{advance:U}),J.h+=tt}let V=Math.max(W[0].h,W[1].h);y.push({advance:V,draw:(X,J)=>{for(let Q of W){let tt=J;for(let k of Q.items)k.draw&&k.draw(X,tt),tt+=k.advance}}})},F=H=>{if(H=H.filter(k=>k.url),!H.length)return;let C=`bold ${d}px Georgia, serif`,N=d*1.1,U=d*1.9,W=d*.8,V=a-n*2;t.font=C;let X=H.map(k=>Math.min(t.measureText(k.label).width+N*2,V)),J=X.reduce((k,j)=>k+j,0)+W*(H.length-1),Q=J<=V,tt=Q?U:U*H.length+W*(H.length-1);x(d*.9),y.push({advance:tt,draw:(k,j)=>{k.font=C,k.textAlign="center",k.textBaseline="middle",s._linkHotspots=[];let ht=(a-J)/2;H.forEach(({label:bt,url:ut},Et)=>{let Ct=X[Et],yt=Q?ht:(a-Ct)/2,St=Q?j:j+Et*(U+W),O=yt+Ct,nt=St+U,$=U/2;k.beginPath(),k.moveTo(yt+$,St),k.arcTo(O,St,O,nt,$),k.arcTo(O,nt,yt,nt,$),k.arcTo(yt,nt,yt,St,$),k.arcTo(yt,St,O,St,$),k.closePath(),Et===0?(k.fillStyle=p,k.fill(),k.fillStyle="#f8f4ec"):(k.strokeStyle=p,k.lineWidth=d*.12,k.stroke(),k.fillStyle=p),k.fillText(bt,(yt+O)/2,St+U/2+1),s._linkHotspots.push({url:ut,x0:yt,y0:St,x1:O,y1:nt}),ht+=Ct+W})}})};if(s.modalInfo?.kind==="review"){let{author:H,rating:C=0,genres:N=[],review:U,dateAdded:W}=s.modalInfo,[V,X,J]=s.color,{main:Q,subtitle:tt}=no(s.content);E(Q,`bold ${c}px Georgia, serif`,c,"#1a1a1a"),tt&&(x(c*.12),E(tt,`${h}px Georgia, serif`,h,"#3a3a3a")),x(c*.12),H&&E(`by ${H}`,`italic ${u}px Georgia, serif`,u,"#666"),x(h*.55);let k=c*.62,j=k*2.2,ht=(ut,Et,Ct,yt)=>{ut.beginPath();for(let St=0;St<10;St++){let O=-Math.PI/2+St*Math.PI/5,nt=St%2===0?k:k*.42,$=Et+Math.cos(O)*nt,at=Ct+Math.sin(O)*nt;St===0?ut.moveTo($,at):ut.lineTo($,at)}ut.closePath(),yt?(ut.fillStyle="#d9a520",ut.fill()):(ut.fillStyle="#ece4cf",ut.fill(),ut.strokeStyle="#c9bd96",ut.lineWidth=1,ut.stroke())};y.push({advance:k*2+d*.6,draw:(ut,Et)=>{let Ct=Et+k,yt=a/2-j*2;for(let St=0;St<5;St++)ht(ut,yt+St*j,Ct,St<C)}});let bt=bf(W);if(bt&&(E(`Read ${bt}`,`italic ${f}px Georgia, serif`,f,"#8a8170"),x(d*.2)),N.length){let ut=`rgb(${Math.round(V*.5)},${Math.round(X*.5)},${Math.round(J*.5)})`,Et=f*.95,Ct="   \xB7   ",yt="1px",St=N.map($=>$.toUpperCase());t.font=`${Et}px Georgia, serif`,"letterSpacing"in t&&(t.letterSpacing=yt);let O=[],nt=[];for(let $ of St){let at=[...nt,$].join(Ct);t.measureText(at).width>e&&nt.length?(O.push(nt),nt=[$]):nt.push($)}nt.length&&O.push(nt),"letterSpacing"in t&&(t.letterSpacing="0px"),x(d*.2);for(let $ of O){let at=$.join(Ct);y.push({advance:Et*1.6,draw:(K,It)=>{K.font=`${Et}px Georgia, serif`,K.fillStyle=ut,K.textAlign="center",K.textBaseline="top","letterSpacing"in K&&(K.letterSpacing=yt),K.fillText(at,a/2,It),"letterSpacing"in K&&(K.letterSpacing="0px")}})}x(d*.2)}if(U){x(d*.6),y.push({advance:2,draw:(ut,Et)=>{ut.strokeStyle=p,ut.lineWidth=1,ut.beginPath(),ut.moveTo(n,Et),ut.lineTo(a-n,Et),ut.stroke()}}),x(d*.7),t.font=`${d}px Georgia, serif`;for(let ut of Ii(t,U,e))y.push({advance:d*l,draw:(Et,Ct)=>{Et.font=`${d}px Georgia, serif`,Et.fillStyle="#222",Et.textAlign="left",Et.textBaseline="top",Et.fillText(ut,n,Ct)}})}return y}let B=s.modalInfo;if(!B)return M("",""),y;if(B.kind==="education"){M(B.degree,B.university);let H=[];B.gpa&&H.push(["GPA",B.gpa]),B.graduationDate&&H.push(["Graduated",B.graduationDate]),T(H),P("Research Projects",B.projects??[])}else if(B.kind==="experience"){M(B.position,B.company);let H=[];B.startDate&&H.push(["Dates",`${B.startDate} \u2013 ${B.endDate??"Present"}`]),T(H),P("Accomplishments",B.accomplishments??[])}else if(B.kind==="project")M(B.tagline,B.tech),P("Highlights",B.highlights??[]),F([{label:"Open Site  \u2192",url:B.siteUrl},{label:"Go to Repo  \u2192",url:B.repoUrl}]);else if(B.kind==="skills")if(M("","",B.title),B.columns===2)b(B.groups??[]);else for(let H of B.groups??[])H.label?P(H.label,H.items):y.push(...v("",H.items,n,e));return y}function Rf(s){let{width:t,height:e}=s.dimensions,n=kt.TEXTURE,i=n.CONTENT_PIXELS_PER_UNIT,r=kt.PAGE.INSET,o=document.createElement("canvas");o.width=Math.round((t-r*2)*i),o.height=Math.round((e-r*2)*i);let a=o.getContext("2d"),l=o.width,c=o.height;if(s._contentCanvasW=l,s._contentCanvasH=c,a.fillStyle=n.TITLE_BG_COLOR,a.fillRect(0,0,l,c),!s.content&&!s.modalInfo)return Pi(o);let h=n.CONTENT_MARGIN_X_IN*i,u=n.CONTENT_MARGIN_TOP_IN*i,d=l-h*2,f=Af(s,a,{textWidthPx:d,marginXpx:h,typeScale:s._typeScale}),_=f.reduce((p,y)=>p+y.advance,0),g=c-u*2,m=u+Math.max(0,(g-_)/2);for(let p of f)p.draw&&m+p.advance<=c&&p.draw(a,m),m+=p.advance;return Pi(o)}function Cf(s){let t=kt.TEXTURE,e=kt.CONTENT_SIZING,n=t.CONTENT_PIXELS_PER_UNIT,i=kt.PAGE.INSET,r=t.CONTENT_MARGIN_TOP_IN,o=(p,y,x)=>Math.min(x,Math.max(y,p)),a=document.createElement("canvas").getContext("2d"),l=(p,y)=>{let x=(p-i*2)*n,E=t.CONTENT_MARGIN_X_IN*n,w=x-E*2;return Af(s,a,{textWidthPx:w,marginXpx:E,typeScale:y}).reduce((T,P)=>T+P.advance,0)/n},c=l(e.MEASURE_WIDTH,1),h=o(c/e.TARGET_FILL+r*2,e.HEIGHT_MIN,e.HEIGHT_MAX);h=o(h+eh(s.bookId,"h")*e.HEIGHT_JITTER,e.HEIGHT_MIN,e.HEIGHT_MAX);let u=e.RATIO_MIN+(eh(s.bookId,"r")+1)/2*(e.RATIO_MAX-e.RATIO_MIN),d=o(h/u,e.WIDTH_MIN,e.WIDTH_MAX),_=(h-r*2)*e.TARGET_FILL,g;if(l(d,e.TYPE_SCALE_MIN)>=_)g=e.TYPE_SCALE_MIN;else if(l(d,e.TYPE_SCALE_MAX)<=_)g=e.TYPE_SCALE_MAX;else{let p=e.TYPE_SCALE_MIN,y=e.TYPE_SCALE_MAX;for(let x=0;x<7;x++){let E=(p+y)/2;l(d,E)<=_?p=E:y=E}g=p}let m=o(e.THICKNESS_BASE+c*e.THICKNESS_PER_IN,e.THICKNESS_MIN,e.THICKNESS_MAX);return m=_f(a,s.spineText,h,m),{width:d,height:h,thickness:m,typeScale:g}}var If=new I;function Na(s,t){let e=Math.max(1,hi.SHOWCASE_BASE_ASPECT/s.aspect),n=t*e;return s.getWorldDirection(If),s.position.clone().addScaledVector(If,n)}function io(s,t){return Math.atan2(s.position.x-t.x,s.position.z-t.z)}function di(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Hf(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var dn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},lr={duration:.5,overwrite:!1,delay:0},Sh,Ye,_e,Pn=1e8,ue=1/Pn,uh=Math.PI*2,xE=uh/4,yE=0,Bf=Math.sqrt,vE=Math.cos,EE=Math.sin,Ne=function(t){return typeof t=="string"},Te=function(t){return typeof t=="function"},pi=function(t){return typeof t=="number"},Wa=function(t){return typeof t>"u"},$n=function(t){return typeof t=="object"},un=function(t){return t!==!1},Mh=function(){return typeof window<"u"},Da=function(t){return Te(t)||Ne(t)},kf=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},qe=Array.isArray,dh=/(?:-?\.?\d|\.)+/gi,Th=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,fs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,sh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,bh=/[+-]=-?[.\d]+/,zf=/[^,'"\[\]\s]+/gi,SE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ee,qn,fh,wh,Sn={},Ba={},Gf,Vf=function(t){return(Ba=ds(t,Sn))&&Ze},Xa=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},co=function(t,e){return!e&&console.warn(t)},Wf=function(t,e){return t&&(Sn[t]=e)&&Ba&&(Ba[t]=e)||Sn},ho=function(){return 0},ME={suppressEvents:!0,isStart:!0,kill:!1},Ua={suppressEvents:!0,kill:!1},TE={suppressEvents:!0},Ah={},Oi=[],ph={},Xf,cn={},rh={},Pf=30,Fa=[],Rh="",Ch=function(t){var e=t[0],n,i;if($n(e)||Te(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Fa.length;i--&&!Fa[i].targetTest(e););n=Fa[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Lh(t[i],n)))||t.splice(i,1);return t},Ni=function(t){return t._gsap||Ch(Ln(t))[0]._gsap},Ih=function(t,e,n){return(n=t[e])&&Te(n)?t[e]():Wa(n)&&t.getAttribute&&t.getAttribute(e)||n},sn=function(t,e){return(t=t.split(",")).forEach(e)||t},be=function(t){return Math.round(t*1e5)/1e5||0},Be=function(t){return Math.round(t*1e7)/1e7||0},ps=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},bE=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},ka=function(){var t=Oi.length,e=Oi.slice(0),n,i;for(ph={},Oi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Yf=function(t,e,n,i){Oi.length&&!Ye&&ka(),t.render(e,n,i||Ye&&e<0&&(t._initted||t._startAt)),Oi.length&&!Ye&&ka()},qf=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(zf).length<2?e:Ne(t)?t.trim():t},Zf=function(t){return t},On=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},wE=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},ds=function(t,e){for(var n in e)t[n]=e[n];return t},Lf=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=$n(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},za=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},oo=function(t){var e=t.parent||Ee,n=t.keyframes?wE(qe(t.keyframes)):On;if(un(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},AE=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},$f=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Ya=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Di=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},cs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},RE=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},mh=function(t,e,n,i){return t._startAt&&(Ye?t._startAt.revert(Ua):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},CE=function s(t){return!t||t._ts&&s(t.parent)},Of=function(t){return t._repeat?cr(t._tTime,t=t.duration()+t._rDelay)*t:0},cr=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},Ga=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},qa=function(t){return t._end=Be(t._start+(t._tDur/Math.abs(t._ts||t._rts||ue)||0))},Za=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Be(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),qa(t),n._dirty||cs(n,t)),t},Kf=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Ga(t.rawTime(),e),(!e._dur||po(0,e.totalDuration(),n)-e._tTime>ue)&&e.render(n,!0)),cs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ue}},Zn=function(t,e,n,i){return e.parent&&Di(e),e._start=Be((pi(n)?n:n||t!==Ee?In(t,n,e):t._time)+e._delay),e._end=Be(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),$f(t,e,"_first","_last",t._sort?"_start":0),gh(e)||(t._recent=e),i||Kf(t,e),t._ts<0&&Za(t,t._tTime),t},Jf=function(t,e){return(Sn.ScrollTrigger||Xa("scrollTrigger",e))&&Sn.ScrollTrigger.create(e,t)},jf=function(t,e,n,i,r){if(Dh(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!Ye&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Xf!==hn.frame)return Oi.push(t),t._lazy=[r,i],1},IE=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},gh=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},PE=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&IE(t)&&!(!t._initted&&gh(t))||(t._ts<0||t._dp._ts<0)&&!gh(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=po(0,t._tDur,e),h=cr(l,a),t._yoyo&&h&1&&(o=1-o),h!==cr(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||Ye||i||t._zTime===ue||!e&&t._zTime){if(!t._initted&&jf(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?ue:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&mh(t,e,n,!0),t._onUpdate&&!n&&En(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&En(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Di(t,1),!n&&!Ye&&(En(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},LE=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},hr=function(t,e,n,i){var r=t._repeat,o=Be(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Be(o*(r+1)+t._rDelay*r):o,a>0&&!i&&Za(t,t._tTime=t._tDur*a),t.parent&&qa(t),n||cs(t.parent,t),t},Nf=function(t){return t instanceof ke?cs(t):hr(t,t._dur)},OE={_start:0,endTime:ho,totalDuration:ho},In=function s(t,e,n){var i=t.labels,r=t._recent||OE,o=t.duration()>=Pn?r.endTime(!1):t._dur,a,l,c;return Ne(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(qe(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},ao=function(t,e,n){var i=pi(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=un(l.vars.inherit)&&l.parent;o.immediateRender=un(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new Re(e[0],o,e[r+1])},Ui=function(t,e){return t||t===0?e(t):e},po=function(t,e,n){return n<t?t:n>e?e:n},ze=function(t,e){return!Ne(t)||!(e=SE.exec(t))?"":e[1]},NE=function(t,e,n){return Ui(n,function(i){return po(t,e,i)})},_h=[].slice,Qf=function(t,e){return t&&$n(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&$n(t[0]))&&!t.nodeType&&t!==qn},DE=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return Ne(i)&&!e||Qf(i,1)?(r=n).push.apply(r,Ln(i)):n.push(i)})||n},Ln=function(t,e,n){return _e&&!e&&_e.selector?_e.selector(t):Ne(t)&&!n&&(fh||!ur())?_h.call((e||wh).querySelectorAll(t),0):qe(t)?DE(t,n):Qf(t)?_h.call(t,0):t?[t]:[]},xh=function(t){return t=Ln(t)[0]||co("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Ln(e,n.querySelectorAll?n:n===t?co("Invalid scope")||wh.createElement("div"):t)}},tp=function(t){return t.sort(function(){return .5-Math.random()})},ep=function(t){if(Te(t))return t;var e=$n(t)?t:{each:t},n=hs(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return Ne(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(d,f,_){var g=(_||e).length,m=o[g],p,y,x,E,w,M,T,P,v;if(!m){if(v=e.grid==="auto"?0:(e.grid||[1,Pn])[1],!v){for(T=-Pn;T<(T=_[v++].getBoundingClientRect().left)&&v<g;);v<g&&v--}for(m=o[g]=[],p=l?Math.min(v,g)*h-.5:i%v,y=v===Pn?0:l?g*u/v-.5:i/v|0,T=0,P=Pn,M=0;M<g;M++)x=M%v-p,E=y-(M/v|0),m[M]=w=c?Math.abs(c==="y"?E:x):Bf(x*x+E*E),w>T&&(T=w),w<P&&(P=w);i==="random"&&tp(m),m.max=T-P,m.min=P,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(v>g?g-1:c?c==="y"?g/v:v:Math.max(v,g/v))||0)*(i==="edges"?-1:1),m.b=g<0?r-g:r,m.u=ze(e.amount||e.each)||0,n=n&&g<0?hp(n):n}return g=(m[d]-m.min)/m.max||0,Be(m.b+(n?n(g):g)*m.v)+m.u}},yh=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Be(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(pi(n)?0:ze(n))}},np=function(t,e){var n=qe(t),i,r;return!n&&$n(t)&&(i=n=t.radius||Pn,t.values?(t=Ln(t.values),(r=!pi(t[0]))&&(i*=i)):t=yh(t.increment)),Ui(e,n?Te(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Pn,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!i||c<=i?t[h]:o,r||h===o||pi(o)?h:h+ze(o)}:yh(t))},ip=function(t,e,n,i){return Ui(qe(t)?!e:n===!0?!!(n=0):!i,function(){return qe(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},UE=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},FE=function(t,e){return function(n){return t(parseFloat(n))+(e||ze(n))}},HE=function(t,e,n){return rp(t,e,0,1,n)},sp=function(t,e,n){return Ui(n,function(i){return t[~~e(i)]})},BE=function s(t,e,n){var i=e-t;return qe(t)?sp(t,s(0,t.length),e):Ui(n,function(r){return(i+(r-t)%i)%i+t})},kE=function s(t,e,n){var i=e-t,r=i*2;return qe(t)?sp(t,s(0,t.length-1),e):Ui(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},dr=function(t){for(var e=0,n="",i,r,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",r=t.substr(i+7,o-i-7).match(a?zf:dh),n+=t.substr(e,i-e)+ip(a?r:+r[0],a?0:+r[1],+r[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},rp=function(t,e,n,i,r){var o=e-t,a=i-n;return Ui(r,function(l){return n+((l-t)/o*a||0)})},zE=function s(t,e,n,i){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=Ne(t),a={},l,c,h,u,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(qe(t)&&!qe(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(s(t[c-1],t[c]));u--,r=function(_){_*=u;var g=Math.min(d,~~_);return h[g](_-g)},n=e}else i||(t=ds(qe(t)?[]:{},t));if(!h){for(l in e)Oh.call(a,t,l,"get",e[l]);r=function(_){return Hh(_,a)||(o?t.p:t)}}}return Ui(n,r)},Df=function(t,e,n){var i=t.labels,r=Pn,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},En=function(t,e,n){var i=t.vars,r=i[e],o=_e,a=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Oi.length&&ka(),a&&(_e=a),h=l?r.apply(c,l):r.call(c),_e=o,h},so=function(t){return Di(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Ye),t.progress()<1&&En(t,"onInterrupt"),t},ar,op=[],ap=function(t){if(t)if(t=!t.name&&t.default||t,Mh()||t.headless){var e=t.name,n=Te(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:ho,render:Hh,add:Oh,kill:iS,modifier:nS,rawVars:0},o={targetTest:0,get:0,getSetter:$a,aliases:{},register:0};if(ur(),t!==i){if(cn[e])return;On(i,On(za(t,r),o)),ds(i.prototype,ds(r,za(t,o))),cn[i.prop=e]=i,t.targetTest&&(Fa.push(i),Ah[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Wf(e,i),t.register&&t.register(Ze,i,rn)}else op.push(t)},oe=255,ro={aqua:[0,oe,oe],lime:[0,oe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,oe],navy:[0,0,128],white:[oe,oe,oe],olive:[128,128,0],yellow:[oe,oe,0],orange:[oe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[oe,0,0],pink:[oe,192,203],cyan:[0,oe,oe],transparent:[oe,oe,oe,0]},oh=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*oe+.5|0},lp=function(t,e,n){var i=t?pi(t)?[t>>16,t>>8&oe,t&oe]:0:ro.black,r,o,a,l,c,h,u,d,f,_;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ro[t])i=ro[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&oe,i&oe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&oe,t&oe]}else if(t.substr(0,3)==="hsl"){if(i=_=t.match(dh),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=oh(l+1/3,r,o),i[1]=oh(l,r,o),i[2]=oh(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(Th),n&&i.length<4&&(i[3]=1),i}else i=t.match(dh)||ro.transparent;i=i.map(Number)}return e&&!_&&(r=i[0]/oe,o=i[1]/oe,a=i[2]/oe,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},cp=function(t){var e=[],n=[],i=-1;return t.split(fi).forEach(function(r){var o=r.match(fs)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},Uf=function(t,e,n){var i="",r=(t+i).match(fi),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=lp(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=cp(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(fi,"1").split(fs),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(fi),u=c.length-1;a<u;a++)i+=c[a]+r[a];return i+c[u]},fi=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ro)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),GE=/hsl[a]?\(/,Ph=function(t){var e=t.join(" "),n;if(fi.lastIndex=0,fi.test(e))return n=GE.test(e),t[1]=Uf(t[1],n),t[0]=Uf(t[0],n,cp(t[1])),!0},uo,hn=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,u,d,f,_=function g(m){var p=s()-i,y=m===!0,x,E,w,M;if((p>t||p<0)&&(n+=p-e),i+=p,w=i-n,x=w-o,(x>0||y)&&(M=++u.frame,d=w-u.time*1e3,u.time=w=w/1e3,o+=x+(x>=r?4:r-x),E=1),y||(l=c(g)),E)for(f=0;f<a.length;f++)a[f](w,d,M,m)};return u={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Gf&&(!fh&&Mh()&&(qn=fh=window,wh=qn.document||{},Sn.gsap=Ze,(qn.gsapVersions||(qn.gsapVersions=[])).push(Ze.version),Vf(Ba||qn.GreenSockGlobals||!qn.gsap&&qn||{}),op.forEach(ap)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},uo=1,_(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),uo=0,c=ho},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){r=1e3/(m||240),o=u.time*1e3+r},add:function(m,p,y){var x=p?function(E,w,M,T){m(E,w,M,T),u.remove(x)}:m;return u.remove(m),a[y?"unshift":"push"](x),ur(),x},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},u})(),ur=function(){return!uo&&hn.wake()},jt={},VE=/^[\d.\-M][\d.\-,\s]/,WE=/["']/g,XE=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(WE,"").trim():+c,i=l.substr(a+1).trim();return e},YE=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},qE=function(t){var e=(t+"").split("("),n=jt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[XE(e[1])]:YE(t).split(",").map(qf)):jt._CE&&VE.test(t)?jt._CE("",t):n},hp=function(t){return function(e){return 1-t(1-e)}},up=function s(t,e){for(var n=t._first,i;n;)n instanceof ke?s(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?s(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},hs=function(t,e){return t&&(Te(t)?t:jt[t]||qE(t))||e},ms=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return sn(t,function(a){jt[a]=Sn[a]=r,jt[o=a.toLowerCase()]=n;for(var l in r)jt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=jt[a+"."+l]=r[l]}),r},dp=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},ah=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/uh*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*EE((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:dp(a);return r=uh/r,l.config=function(c,h){return s(t,c,h)},l},lh=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:dp(n);return i.config=function(r){return s(t,r)},i};sn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;ms(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});jt.Linear.easeNone=jt.none=jt.Linear.easeIn;ms("Elastic",ah("in"),ah("out"),ah());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};ms("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);ms("Expo",function(s){return s?Math.pow(2,10*(s-1)):0});ms("Circ",function(s){return-(Bf(1-s*s)-1)});ms("Sine",function(s){return s===1?1:-vE(s*xE)+1});ms("Back",lh("in"),lh("out"),lh());jt.SteppedEase=jt.steps=Sn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-ue;return function(a){return((i*po(0,o,a)|0)+r)*n}}};lr.ease=jt["quad.out"];sn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Rh+=s+","+s+"Params,"});var Lh=function(t,e){this.id=yE++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Ih,this.set=e?e.getSetter:$a},fo=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,hr(this,+e.duration,1,1),this.data=e.data,_e&&(this._ctx=_e,_e.data.push(this)),uo||hn.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,hr(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ur(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Za(this,n),!r._dp||r.parent||Kf(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Zn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ue||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Yf(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Of(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Of(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?cr(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-ue?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Ga(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-ue?0:this._rts,this.totalTime(po(-Math.abs(this._delay),this._tDur,r),i!==!1),qa(this),RE(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(ur(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==ue&&(this._tTime-=ue)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Zn(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(un(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ga(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=TE);var i=Ye;return Ye=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Ye=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Nf(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Nf(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(In(this,n),un(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,un(i))},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ue:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ue,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-ue)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(r){var o=Te(n)?n:Zf,a=function(){var c=i.then;i.then=null,Te(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),r(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){so(this)},s})();On(fo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ue,_prom:0,_ps:!1,_rts:1});var ke=(function(s){Hf(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=un(n.sortChildren),Ee&&Zn(n.parent||Ee,di(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Jf(di(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return ao(0,arguments,this),this},e.from=function(i,r,o){return ao(1,arguments,this),this},e.fromTo=function(i,r,o,a){return ao(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,oo(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Re(i,r,In(this,o),1),this},e.call=function(i,r,o){return Zn(this,Re.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Re(i,o,In(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,oo(o).immediateRender=un(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},e.staggerFromTo=function(i,r,o,a,l,c,h,u){return a.startAt=o,oo(a).immediateRender=un(a.immediateRender),this.staggerTo(i,r,a,l,c,h,u)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Be(i),u=this._zTime<0!=i<0&&(this._initted||!c),d,f,_,g,m,p,y,x,E,w,M,T;if(this!==Ee&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,E=this._start,x=this._ts,p=!x,u&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(M=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(d=Be(h%m),h===l?(g=this._repeat,d=c):(g=~~(h/m),g&&g===h/m&&(d=c,g--),d>c&&(d=c)),w=cr(this._tTime,m),!a&&this._tTime&&w!==g&&this._tTime-w*m-this._dur<=0&&(w=g),M&&g&1&&(d=c-d,T=1),g!==w&&!this._lock){var P=M&&w&1,v=P===(M&&g&1);if(g<w&&(P=!P),a=P?0:h%c?c:h,this._lock=1,this.render(a||(T?0:Be(g*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&En(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,v&&(this._lock=2,a=P?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;up(this,T)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=LE(this,Be(a),Be(d)),y&&(h-=d-(d=y._start))),this._tTime=h,this._time=d,this._act=!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&d&&!r&&!g&&(En(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||d>=f._start)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!p){y=0,_&&(h+=this._zTime=-ue);break}}f=_}else{f=this._last;for(var b=i<0?i:d;f;){if(_=f._prev,(f._act||b<=f._end)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(b-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(b-f._start)*f._ts,r,o||Ye&&(f._initted||f._startAt)),d!==this._time||!this._ts&&!p){y=0,_&&(h+=this._zTime=b?-ue:ue);break}}f=_}}if(y&&!r&&(this.pause(),y.render(d>=a?0:-ue)._zTime=d>=a?1:-1,this._ts))return this._start=E,qa(this),this.render(i,r,o);this._onUpdate&&!r&&En(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(E===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Di(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(En(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(pi(r)||(r=In(this,r,i)),!(i instanceof fo)){if(qe(i))return i.forEach(function(a){return o.add(a,r)}),this;if(Ne(i))return this.addLabel(i,r);if(Te(i))i=Re.delayedCall(0,i);else return this}return this!==i?Zn(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Pn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Re?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return Ne(i)?this.removeLabel(i):Te(i)?this.killTweensOf(i):(Ya(this,i),i===this._recent&&(this._recent=this._last),cs(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Be(hn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=In(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=Re.delayedCall(0,r||ho,o);return a.data="isPause",this._hasPause=1,Zn(this,a,In(this,i))},e.removePause=function(i){var r=this._first;for(i=In(this,i);r;)r._start===i&&r.data==="isPause"&&Di(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Li!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=Ln(i),l=this._first,c=pi(r),h;l;)l instanceof Re?bE(l._targets,a)&&(c?(!Li||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=In(o,i),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,_=Re.to(o,On({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||ue,onStart:function(){if(o.pause(),!f){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==m&&hr(_,m,0,1).render(_._time,!0,!0),f=1}h&&h.apply(_,u||[])}},r));return d?_.render(0):_},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,On({startAt:{time:In(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Df(this,In(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Df(this,In(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ue)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return cs(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),cs(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=Pn,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Zn(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=h/o._ts,o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;hr(o,o===Ee&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ee._ts&&(Yf(Ee,Ga(i,Ee)),Xf=hn.frame),hn.frame>=Pf){Pf+=dn.autoSleep||120;var r=Ee._first;if((!r||!r._ts)&&dn.autoSleep&&hn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||hn.sleep()}}},t})(fo);On(ke.prototype,{_lock:0,_hasPause:0,_forcing:0});var ZE=function(t,e,n,i,r,o,a){var l=new rn(this._pt,t,e,0,1,Fh,null,r),c=0,h=0,u,d,f,_,g,m,p,y;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=dr(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),d=n.match(sh)||[];u=sh.exec(i);)_=u[0],g=i.substring(c,u.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),_!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:_.charAt(1)==="="?ps(m,_)-m:parseFloat(_)-m,m:f&&f<4?Math.round:0},c=sh.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(bh.test(i)||p)&&(l.e=0),this._pt=l,l},Oh=function(t,e,n,i,r,o,a,l,c,h){Te(i)&&(i=i(r||0,t,o));var u=t[e],d=n!=="get"?n:Te(u)?c?t[e.indexOf("set")||!Te(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Te(u)?c?QE:mp:Uh,_;if(Ne(i)&&(~i.indexOf("random(")&&(i=dr(i)),i.charAt(1)==="="&&(_=ps(d,i)+(ze(d)||0),(_||_===0)&&(i=_))),!h||d!==i||vh)return!isNaN(d*i)&&i!==""?(_=new rn(this._pt,t,e,+d||0,i-(d||0),typeof u=="boolean"?eS:gp,0,f),c&&(_.fp=c),a&&_.modifier(a,this,t),this._pt=_):(!u&&!(e in t)&&Xa(e,i),ZE.call(this,t,e,d,i,f,l||dn.stringFilter,c))},$E=function(t,e,n,i,r){if(Te(t)&&(t=lo(t,r,e,n,i)),!$n(t)||t.style&&t.nodeType||qe(t)||kf(t))return Ne(t)?lo(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=lo(t[a],r,e,n,i);return o},Nh=function(t,e,n,i,r,o){var a,l,c,h;if(cn[t]&&(a=new cn[t]).init(r,a.rawVars?e[t]:$E(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new rn(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==ar))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Li,vh,Dh=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,_=t._dur,g=t._startAt,m=t._targets,p=t.parent,y=p&&p.data==="nested"?p.vars.targets:m,x=t._overwrite==="auto"&&!Sh,E=t.timeline,w,M,T,P,v,b,F,B,H,C,N,U,W;if(E&&(!d||!r)&&(r="none"),t._ease=hs(r,lr.ease),t._yEase=u?hp(hs(u===!0?r:u,lr.ease)):0,u&&t._yoyo&&!t._repeat&&(u=t._yEase,t._yEase=t._ease,t._ease=u),t._from=!E&&!!i.runBackwards,!E||d&&!i.stagger){if(B=m[0]?Ni(m[0]).harness:0,U=B&&i[B.prop],w=za(i,Ah),g&&(g._zTime<0&&g.progress(1),e<0&&h&&a&&!f?g.render(-1,!0):g.revert(h&&_?Ua:ME),g._lazy=0),o){if(Di(t._startAt=Re.set(m,On({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&un(l),startAt:null,delay:0,onUpdate:c&&function(){return En(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ye||!a&&!f)&&t._startAt.revert(Ua),a&&_&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&_&&!g){if(e&&(a=!1),T=On({overwrite:!1,data:"isFromStart",lazy:a&&!g&&un(l),immediateRender:a,stagger:0,parent:p},w),U&&(T[B.prop]=U),Di(t._startAt=Re.set(m,T)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ye?t._startAt.revert(Ua):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,ue,ue);else if(!e)return}for(t._pt=t._ptCache=0,l=_&&un(l)||l&&!_,M=0;M<m.length;M++){if(v=m[M],F=v._gsap||Ch(m)[M]._gsap,t._ptLookup[M]=C={},ph[F.id]&&Oi.length&&ka(),N=y===m?M:y.indexOf(v),B&&(H=new B).init(v,U||w,t,N,y)!==!1&&(t._pt=P=new rn(t._pt,v,H.name,0,1,H.render,H,0,H.priority),H._props.forEach(function(V){C[V]=P}),H.priority&&(b=1)),!B||U)for(T in w)cn[T]&&(H=Nh(T,w,t,N,v,y))?H.priority&&(b=1):C[T]=P=Oh.call(t,v,T,"get",w[T],N,y,0,i.stringFilter);t._op&&t._op[M]&&t.kill(v,t._op[M]),x&&t._pt&&(Li=t,Ee.killTweensOf(v,C,t.globalTime(e)),W=!t.parent,Li=0),t._pt&&l&&(ph[F.id]=1)}b&&Bh(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!W,d&&e<=0&&E.render(Pn,!0,!0)},KE=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return vh=1,t.vars[e]="+=0",Dh(t,a),vh=0,l?co(e+" not eligible for reset"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=be(n)+ze(u.e)),u.b&&(u.b=h.s+ze(u.b))},JE=function(t,e){var n=t[0]?Ni(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=ds({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},jE=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(qe(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},lo=function(t,e,n,i,r){return Te(t)?t.call(e,n,i,r):Ne(t)&&~t.indexOf("random(")?dr(t):t},fp=Rh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",pp={};sn(fp+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return pp[s]=1});var Re=(function(s){Hf(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:oo(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=l.yoyoEase,y=i.parent||Ee,x=(qe(n)||kf(n)?pi(n[0]):"length"in i)?[n]:Ln(n),E,w,M,T,P,v,b,F;if(a._targets=x.length?Ch(x):co("GSAP target "+n+" not found. https://gsap.com",!dn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,_||d||Da(c)||Da(h)){if(i=a.vars,E=a.timeline=new ke({data:"nested",defaults:g||{},targets:y&&y.data==="nested"?y.vars.targets:x}),E.kill(),E.parent=E._dp=di(a),E._start=0,d||Da(c)||Da(h)){if(T=x.length,b=d&&ep(d),$n(d))for(P in d)~fp.indexOf(P)&&(F||(F={}),F[P]=d[P]);for(w=0;w<T;w++)M=za(i,pp),M.stagger=0,p&&(M.yoyoEase=p),F&&ds(M,F),v=x[w],M.duration=+lo(c,di(a),w,v,x),M.delay=(+lo(h,di(a),w,v,x)||0)-a._delay,!d&&T===1&&M.delay&&(a._delay=h=M.delay,a._start+=h,M.delay=0),E.to(v,M,b?b(w,v,x):0),E._ease=jt.none;E.duration()?c=h=0:a.timeline=0}else if(_){oo(On(E.vars.defaults,{ease:"none"})),E._ease=hs(_.ease||i.ease||"none");var B=0,H,C,N;if(qe(_))_.forEach(function(U){return E.to(x,U,">")}),E.duration();else{M={};for(P in _)P==="ease"||P==="easeEach"||jE(P,_[P],M,_.easeEach);for(P in M)for(H=M[P].sort(function(U,W){return U.t-W.t}),B=0,w=0;w<H.length;w++)C=H[w],N={ease:C.e,duration:(C.t-(w?H[w-1].t:0))/100*c},N[P]=C.v,E.to(x,N,B),B+=N.duration;E.duration()<c&&E.to({},{duration:c-E.duration()})}}c||a.duration(c=E.duration())}else a.timeline=0;return f===!0&&!Sh&&(Li=di(a),Ee.killTweensOf(x),Li=0),Zn(y,di(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!_&&a._start===Be(y._time)&&un(u)&&CE(di(a))&&y.data!=="nested")&&(a._tTime=-ue,a.render(Math.max(0,-h)||0)),m&&Jf(di(a),m),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-ue&&!h?l:i<ue?0:i,d,f,_,g,m,p,y,x,E;if(!c)PE(this,i,r,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h){if(d=u,x=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,r,o);if(d=Be(u%g),u===l?(_=this._repeat,d=c):(_=~~(u/g),_&&_===Be(u/g)&&(d=c,_--),d>c&&(d=c)),p=this._yoyo&&_&1,p&&(E=this._yEase,d=c-d),m=cr(this._tTime,g),d===a&&!o&&this._initted&&_===m)return this._tTime=u,this;_!==m&&(x&&this._yEase&&up(x,p),this.vars.repeatRefresh&&!p&&!this._lock&&this._time!==g&&this._initted&&(this._lock=o=1,this.render(Be(g*_),!0).invalidate()._lock=0))}if(!this._initted){if(jf(this,h?i:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=y=(E||this._ease)(d/c),this._from&&(this.ratio=y=1-y),d&&!a&&!r&&!_&&(En(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(y,f.d),f=f._next;x&&x.render(i<0?i:x._dur*x._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&mh(this,i,r,o),En(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!r&&this.parent&&En(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&mh(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Di(this,1),!r&&!(h&&!a)&&(u||a||p)&&(En(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){uo||hn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Dh(this,c),h=this._ease(c/this._dur),KE(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(Za(this,0),this.parent||$f(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?so(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Li&&Li.vars.overwrite!==!0)._first||so(this),this.parent&&o!==this.timeline.totalDuration()&&hr(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ln(i):a,c=this._ptLookup,h=this._pt,u,d,f,_,g,m,p;if((!r||r==="all")&&AE(a,l))return r==="all"&&(this._pt=0),so(this);for(u=this._op=this._op||[],r!=="all"&&(Ne(r)&&(g={},sn(r,function(y){return g[y]=1}),r=g),r=JE(a,r)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],r==="all"?(u[p]=r,_=d,f={}):(f=u[p]=u[p]||{},_=r);for(g in _)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Ya(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&h&&so(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return ao(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return ao(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return Ee.killTweensOf(i,r,o)},t})(fo);On(Re.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});sn("staggerTo,staggerFrom,staggerFromTo",function(s){Re[s]=function(){var t=new ke,e=_h.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var Uh=function(t,e,n){return t[e]=n},mp=function(t,e,n){return t[e](n)},QE=function(t,e,n,i){return t[e](i.fp,n)},tS=function(t,e,n){return t.setAttribute(e,n)},$a=function(t,e){return Te(t[e])?mp:Wa(t[e])&&t.setAttribute?tS:Uh},gp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},eS=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Fh=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Hh=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},nS=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},iS=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Ya(this,e,"_pt"):e.dep||(n=1),e=i;return!n},sS=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Bh=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},rn=(function(){function s(e,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||gp,this.d=l||this,this.set=c||Uh,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=sS,this.m=n,this.mt=r,this.tween=i},s})();sn(Rh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(s){return Ah[s]=1});Sn.TweenMax=Sn.TweenLite=Re;Sn.TimelineLite=Sn.TimelineMax=ke;Ee=new ke({sortChildren:!1,defaults:lr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});dn.stringFilter=Ph;var us=[],Ha={},rS=[],Ff=0,oS=0,ch=function(t){return(Ha[t]||rS).map(function(e){return e()})},Eh=function(){var t=Date.now(),e=[];t-Ff>2&&(ch("matchMediaInit"),us.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=qn.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),ch("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Ff=t,ch("matchMedia"))},_p=(function(){function s(e,n){this.selector=n&&xh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=oS++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Te(n)&&(r=i,i=n,n=Te);var o=this,a=function(){var c=_e,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=xh(r)),_e=o,u=i.apply(o,arguments),Te(u)&&o._r.push(u),_e=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===Te?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=_e;_e=null,n(this),_e=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Re&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof ke?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Re)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=us.length;o--;)us[o].id===this.id&&us.splice(o,1)},t.revert=function(n){this.kill(n||{})},s})(),aS=(function(){function s(e){this.contexts=[],this.scope=e,_e&&_e.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){$n(n)||(n={matches:n});var o=new _p(0,r||this.scope),a=o.conditions={},l,c,h;_e&&!o.selector&&(o.selector=_e.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=qn.matchMedia(n[c]),l&&(us.indexOf(o)<0&&us.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Eh):l.addEventListener("change",Eh)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Va={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return ap(i)})},timeline:function(t){return new ke(t)},getTweensOf:function(t,e){return Ee.getTweensOf(t,e)},getProperty:function(t,e,n,i){Ne(t)&&(t=Ln(t)[0]);var r=Ni(t||{}).get,o=n?Zf:qf;return n==="native"&&(n=""),t&&(e?o((cn[e]&&cn[e].get||r)(t,e,n,i)):function(a,l,c){return o((cn[a]&&cn[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Ln(t),t.length>1){var i=t.map(function(h){return Ze.quickSetter(h,e,n)}),r=i.length;return function(h){for(var u=r;u--;)i[u](h)}}t=t[0]||{};var o=cn[e],a=Ni(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;ar._pt=0,u.init(t,n?h+n:h,ar,0,[t]),u.render(1,u),ar._pt&&Hh(1,ar)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=Ze.to(t,ds((i={},i[e]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Ee.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=hs(t.ease,lr.ease)),Lf(lr,t||{})},config:function(t){return Lf(dn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!cn[a]&&!Sn[a]&&co(e+" effect requires "+a+" plugin.")}),rh[e]=function(a,l,c){return n(Ln(a),On(l||{},r),c)},o&&(ke.prototype[e]=function(a,l,c){return this.add(rh[e](a,$n(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){jt[t]=hs(e)},parseEase:function(t,e){return arguments.length?hs(t,e):jt},getById:function(t){return Ee.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new ke(t),i,r;for(n.smoothChildTiming=un(t.smoothChildTiming),Ee.remove(n),n._dp=0,n._time=n._tTime=Ee._time,i=Ee._first;i;)r=i._next,(e||!(!i._dur&&i instanceof Re&&i.vars.onComplete===i._targets[0]))&&Zn(n,i,i._start-i._delay),i=r;return Zn(Ee,n,0),n},context:function(t,e){return t?new _p(t,e):_e},matchMedia:function(t){return new aS(t)},matchMediaRefresh:function(){return us.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Eh()},addEventListener:function(t,e){var n=Ha[t]||(Ha[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ha[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:BE,wrapYoyo:kE,distribute:ep,random:ip,snap:np,normalize:HE,getUnit:ze,clamp:NE,splitColor:lp,toArray:Ln,selector:xh,mapRange:rp,pipe:UE,unitize:FE,interpolate:zE,shuffle:tp},install:Vf,effects:rh,ticker:hn,updateRoot:ke.updateRoot,plugins:cn,globalTimeline:Ee,core:{PropTween:rn,globals:Wf,Tween:Re,Timeline:ke,Animation:fo,getCache:Ni,_removeLinkedListItem:Ya,reverting:function(){return Ye},context:function(t){return t&&_e&&(_e.data.push(t),t._ctx=_e),_e},suppressOverwrites:function(t){return Sh=t}}};sn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Va[s]=Re[s]});hn.add(ke.updateRoot);ar=Va.to({},{duration:0});var lS=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},cS=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=lS(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},hh=function(t,e){return{name:t,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(Ne(r)&&(l={},sn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}cS(a,r)}}}},Ze=Va.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Ye?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},hh("roundProps",yh),hh("modifiers"),hh("snap",np))||Va;Re.version=ke.version=Ze.version="3.12.5";Gf=1;Mh()&&ur();var hS=jt.Power0,uS=jt.Power1,dS=jt.Power2,fS=jt.Power3,pS=jt.Power4,mS=jt.Linear,gS=jt.Quad,_S=jt.Cubic,xS=jt.Quart,yS=jt.Quint,vS=jt.Strong,ES=jt.Elastic,SS=jt.Back,MS=jt.SteppedEase,TS=jt.Bounce,bS=jt.Sine,wS=jt.Expo,AS=jt.Circ;var xp,Fi,pr,Yh,ys,RS,yp,qh,CS=function(){return typeof window<"u"},gi={},xs=180/Math.PI,mr=Math.PI/180,fr=Math.atan2,vp=1e8,Zh=/([A-Z])/g,IS=/(left|right|width|margin|padding|x)/i,PS=/[\s,\(]\S/,Kn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Gh=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},LS=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},OS=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},NS=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Ap=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Rp=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},DS=function(t,e,n){return t.style[e]=n},US=function(t,e,n){return t.style.setProperty(e,n)},FS=function(t,e,n){return t._gsap[e]=n},HS=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},BS=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},kS=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},Se="transform",fn=Se+"Origin",zS=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in gi&&r){if(this.tfm=this.tfm||{},t!=="transform")t=Kn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=mi(i,a)}):this.tfm[t]=o.x?o[t]:mi(i,t),t===fn&&(this.tfm.zOrigin=o.zOrigin);else return Kn.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(Se)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(fn,e,"")),t=Se}(r||e)&&this.props.push(t,e,r[t])},Cp=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},GS=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Zh,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=qh(),(!r||!r.isStart)&&!n[Se]&&(Cp(n),i.zOrigin&&n[fn]&&(n[fn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Ip=function(t,e){var n={target:t,props:[],revert:GS,save:zS};return t._gsap||Ze.core.getCache(t),e&&e.split(",").forEach(function(i){return n.save(i)}),n},Pp,Vh=function(t,e){var n=Fi.createElementNS?Fi.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Fi.createElement(t);return n&&n.style?n:Fi.createElement(t)},Jn=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Zh,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,gr(e)||e,1)||""},Ep="O,Moz,ms,Ms,Webkit".split(","),gr=function(t,e,n){var i=e||ys,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Ep[o]+t in r););return o<0?null:(o===3?"ms":o>=0?Ep[o]:"")+t},Wh=function(){CS()&&window.document&&(xp=window,Fi=xp.document,pr=Fi.documentElement,ys=Vh("div")||{style:{}},RS=Vh("div"),Se=gr(Se),fn=Se+"Origin",ys.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Pp=!!gr("perspective"),qh=Ze.core.reverting,Yh=1)},kh=function s(t){var e=Vh("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,r=this.style.cssText,o;if(pr.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=s}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),pr.removeChild(e),this.style.cssText=r,o},Sp=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Lp=function(t){var e;try{e=t.getBBox()}catch{e=kh.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===kh||(e=kh.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+Sp(t,["x","cx","x1"])||0,y:+Sp(t,["y","cy","y1"])||0,width:0,height:0}:e},Op=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Lp(t))},vs=function(t,e){if(e){var n=t.style,i;e in gi&&e!==fn&&(e=Se),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Zh,"-$1").toLowerCase())):n.removeAttribute(e)}},Hi=function(t,e,n,i,r,o){var a=new rn(t._pt,e,n,0,1,o?Rp:Ap);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},Mp={deg:1,rad:1,turn:1},VS={grid:1,flex:1},Bi=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=ys.style,l=IS.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=i==="px",f=i==="%",_,g,m,p;if(i===o||!r||Mp[i]||Mp[o])return r;if(o!=="px"&&!d&&(r=s(t,e,n,"px")),p=t.getCTM&&Op(t),(f||o==="%")&&(gi[e]||~e.indexOf("adius")))return _=p?t.getBBox()[l?"width":"height"]:t[h],be(f?r/_*u:r/100*_);if(a[l?"width":"height"]=u+(d?o:i),g=~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===Fi||!g.appendChild)&&(g=Fi.body),m=g._gsap,m&&f&&m.width&&l&&m.time===hn.time&&!m.uncache)return be(r/m.width*u);if(f&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=u+i,_=t[h],y?t.style[e]=y:vs(t,e)}else(f||o==="%")&&!VS[Jn(g,"display")]&&(a.position=Jn(t,"position")),g===t&&(a.position="static"),g.appendChild(ys),_=ys[h],g.removeChild(ys),a.position="absolute";return l&&f&&(m=Ni(g),m.time=hn.time,m.width=g[h]),be(d?_*r/u:_&&r?u/_*r:0)},mi=function(t,e,n,i){var r;return Yh||Wh(),e in Kn&&e!=="transform"&&(e=Kn[e],~e.indexOf(",")&&(e=e.split(",")[0])),gi[e]&&e!=="transform"?(r=_o(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Ja(Jn(t,fn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Ka[e]&&Ka[e](t,e,n)||Jn(t,e)||Ih(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Bi(t,e,r,n)+n:r},WS=function(t,e,n,i){if(!n||n==="none"){var r=gr(e,t,1),o=r&&Jn(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=Jn(t,"borderTopColor"))}var a=new rn(this._pt,t.style,e,0,1,Fh),l=0,c=0,h,u,d,f,_,g,m,p,y,x,E,w;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(g=t.style[e],t.style[e]=i,i=Jn(t,e)||i,g?t.style[e]=g:vs(t,e)),h=[n,i],Ph(h),n=h[0],i=h[1],d=n.match(fs)||[],w=i.match(fs)||[],w.length){for(;u=fs.exec(i);)m=u[0],y=i.substring(l,u.index),_?_=(_+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(_=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,E=g.substr((f+"").length),m.charAt(1)==="="&&(m=ps(f,m)+E),p=parseFloat(m),x=m.substr((p+"").length),l=fs.lastIndex-x.length,x||(x=x||dn.units[e]||E,l===i.length&&(i+=x,a.e+=x)),E!==x&&(f=Bi(t,e,g,x)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:f,c:p-f,m:_&&_<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Rp:Ap;return bh.test(i)&&(a.e=0),this._pt=a,a},Tp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},XS=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Tp[n]||n,e[1]=Tp[i]||i,e.join(" ")},YS=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],gi[a]&&(l=1,a=a==="transformOrigin"?fn:Se),vs(n,a);l&&(vs(n,Se),o&&(o.svg&&n.removeAttribute("transform"),_o(n,1),o.uncache=1,Cp(i)))}},Ka={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new rn(t._pt,e,n,0,0,YS);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},go=[1,0,0,1,0,0],Np={},Dp=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},bp=function(t){var e=Jn(t,Se);return Dp(e)?go:e.substr(7).match(Th).map(be)},$h=function(t,e){var n=t._gsap||Ni(t),i=t.style,r=bp(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?go:r):(r===go&&!t.offsetParent&&t!==pr&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,a=t.nextElementSibling,pr.appendChild(t)),r=bp(t),l?i.display=l:vs(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):pr.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Xh=function(t,e,n,i,r,o){var a=t._gsap,l=r||$h(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],_=l[1],g=l[2],m=l[3],p=l[4],y=l[5],x=e.split(" "),E=parseFloat(x[0])||0,w=parseFloat(x[1])||0,M,T,P,v;n?l!==go&&(T=f*m-_*g)&&(P=E*(m/T)+w*(-g/T)+(g*y-m*p)/T,v=E*(-_/T)+w*(f/T)-(f*y-_*p)/T,E=P,w=v):(M=Lp(t),E=M.x+(~x[0].indexOf("%")?E/100*M.width:E),w=M.y+(~(x[1]||x[0]).indexOf("%")?w/100*M.height:w)),i||i!==!1&&a.smooth?(p=E-c,y=w-h,a.xOffset=u+(p*f+y*g)-p,a.yOffset=d+(p*_+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=E,a.yOrigin=w,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[fn]="0px 0px",o&&(Hi(o,a,"xOrigin",c,E),Hi(o,a,"yOrigin",h,w),Hi(o,a,"xOffset",u,a.xOffset),Hi(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",E+" "+w)},_o=function(t,e){var n=t._gsap||new Lh(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Jn(t,fn)||"0",h,u,d,f,_,g,m,p,y,x,E,w,M,T,P,v,b,F,B,H,C,N,U,W,V,X,J,Q,tt,k,j,ht;return h=u=d=g=m=p=y=x=E=0,f=_=1,n.svg=!!(t.getCTM&&Op(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Se]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Se]!=="none"?l[Se]:"")),i.scale=i.rotate=i.translate="none"),T=$h(t,n.svg),n.svg&&(n.uncache?(V=t.getBBox(),c=n.xOrigin-V.x+"px "+(n.yOrigin-V.y)+"px",W=""):W=!e&&t.getAttribute("data-svg-origin"),Xh(t,W||c,!!W||n.originIsAbsolute,n.smooth!==!1,T)),w=n.xOrigin||0,M=n.yOrigin||0,T!==go&&(F=T[0],B=T[1],H=T[2],C=T[3],h=N=T[4],u=U=T[5],T.length===6?(f=Math.sqrt(F*F+B*B),_=Math.sqrt(C*C+H*H),g=F||B?fr(B,F)*xs:0,y=H||C?fr(H,C)*xs+g:0,y&&(_*=Math.abs(Math.cos(y*mr))),n.svg&&(h-=w-(w*F+M*H),u-=M-(w*B+M*C))):(ht=T[6],k=T[7],J=T[8],Q=T[9],tt=T[10],j=T[11],h=T[12],u=T[13],d=T[14],P=fr(ht,tt),m=P*xs,P&&(v=Math.cos(-P),b=Math.sin(-P),W=N*v+J*b,V=U*v+Q*b,X=ht*v+tt*b,J=N*-b+J*v,Q=U*-b+Q*v,tt=ht*-b+tt*v,j=k*-b+j*v,N=W,U=V,ht=X),P=fr(-H,tt),p=P*xs,P&&(v=Math.cos(-P),b=Math.sin(-P),W=F*v-J*b,V=B*v-Q*b,X=H*v-tt*b,j=C*b+j*v,F=W,B=V,H=X),P=fr(B,F),g=P*xs,P&&(v=Math.cos(P),b=Math.sin(P),W=F*v+B*b,V=N*v+U*b,B=B*v-F*b,U=U*v-N*b,F=W,N=V),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),f=be(Math.sqrt(F*F+B*B+H*H)),_=be(Math.sqrt(U*U+ht*ht)),P=fr(N,U),y=Math.abs(P)>2e-4?P*xs:0,E=j?1/(j<0?-j:j):0),n.svg&&(W=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Dp(Jn(t,Se)),W&&t.setAttribute("transform",W))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(f*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=be(f),n.scaleY=be(_),n.rotation=be(g)+a,n.rotationX=be(m)+a,n.rotationY=be(p)+a,n.skewX=y+a,n.skewY=x+a,n.transformPerspective=E+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[fn]=Ja(c)),n.xOffset=n.yOffset=0,n.force3D=dn.force3D,n.renderTransform=n.svg?ZS:Pp?Up:qS,n.uncache=0,n},Ja=function(t){return(t=t.split(" "))[0]+" "+t[1]},zh=function(t,e,n){var i=ze(e);return be(parseFloat(e)+parseFloat(Bi(t,"x",n+"px",i)))+i},qS=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Up(t,e)},gs="0deg",mo="0px",_s=") ",Up=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,y=n.target,x=n.zOrigin,E="",w=p==="auto"&&t&&t!==1||p===!0;if(x&&(u!==gs||h!==gs)){var M=parseFloat(h)*mr,T=Math.sin(M),P=Math.cos(M),v;M=parseFloat(u)*mr,v=Math.cos(M),o=zh(y,o,T*v*-x),a=zh(y,a,-Math.sin(M)*-x),l=zh(y,l,P*v*-x+x)}m!==mo&&(E+="perspective("+m+_s),(i||r)&&(E+="translate("+i+"%, "+r+"%) "),(w||o!==mo||a!==mo||l!==mo)&&(E+=l!==mo||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+_s),c!==gs&&(E+="rotate("+c+_s),h!==gs&&(E+="rotateY("+h+_s),u!==gs&&(E+="rotateX("+u+_s),(d!==gs||f!==gs)&&(E+="skew("+d+", "+f+_s),(_!==1||g!==1)&&(E+="scale("+_+", "+g+_s),y.style[Se]=E||"translate(0, 0)"},ZS=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,y=n.forceCSS,x=parseFloat(o),E=parseFloat(a),w,M,T,P,v;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=mr,c*=mr,w=Math.cos(l)*u,M=Math.sin(l)*u,T=Math.sin(l-c)*-d,P=Math.cos(l-c)*d,c&&(h*=mr,v=Math.tan(c-h),v=Math.sqrt(1+v*v),T*=v,P*=v,h&&(v=Math.tan(h),v=Math.sqrt(1+v*v),w*=v,M*=v)),w=be(w),M=be(M),T=be(T),P=be(P)):(w=u,P=d,M=T=0),(x&&!~(o+"").indexOf("px")||E&&!~(a+"").indexOf("px"))&&(x=Bi(f,"x",o,"px"),E=Bi(f,"y",a,"px")),(_||g||m||p)&&(x=be(x+_-(_*w+g*T)+m),E=be(E+g-(_*M+g*P)+p)),(i||r)&&(v=f.getBBox(),x=be(x+i/100*v.width),E=be(E+r/100*v.height)),v="matrix("+w+","+M+","+T+","+P+","+x+","+E+")",f.setAttribute("transform",v),y&&(f.style[Se]=v)},$S=function(t,e,n,i,r){var o=360,a=Ne(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?xs:1),c=l-i,h=i+c+"deg",u,d;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*vp)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*vp)%o-~~(c/o)*o)),t._pt=d=new rn(t._pt,e,n,i,c,LS),d.e=h,d.u="deg",t._props.push(n),d},wp=function(t,e){for(var n in e)t[n]=e[n];return t},KS=function(t,e,n){var i=wp({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Se]=e,a=_o(n,1),vs(n,Se),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Se],o[Se]=e,a=_o(n,1),o[Se]=c);for(l in gi)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(f=ze(c),_=ze(h),u=f!==_?Bi(n,l,c,_):parseFloat(c),d=parseFloat(h),t._pt=new rn(t._pt,a,l,u,d-u,Gh),t._pt.u=_||0,t._props.push(l));wp(a,i)};sn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});Ka[t>1?"border"+s:s]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(_){return mi(a,_,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(_,g){return f[_]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,u)}});var Kh={name:"css",register:Wh,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,d,f,_,g,m,p,y,x,E,w,M,T,P;Yh||Wh(),this.styles=this.styles||Ip(t),P=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(h=e[g],!(cn[g]&&Nh(g,e,n,i,t,r)))){if(f=typeof h,_=Ka[g],f==="function"&&(h=h.call(n,i,t,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=dr(h)),_)_(this,t,g,h,n)&&(T=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",fi.lastIndex=0,fi.test(c)||(m=ze(c),p=ze(h)),p?m!==p&&(c=Bi(t,g,c,p)+p):m&&(h+=m),this.add(a,"setProperty",c,h,i,r,0,0,g),o.push(g),P.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,r):l[g],Ne(c)&&~c.indexOf("random(")&&(c=dr(c)),ze(c+"")||c==="auto"||(c+=dn.units[g]||ze(mi(t,g))||""),(c+"").charAt(1)==="="&&(c=mi(t,g))):c=mi(t,g),d=parseFloat(c),y=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),u=parseFloat(h),g in Kn&&(g==="autoAlpha"&&(d===1&&mi(t,"visibility")==="hidden"&&u&&(d=0),P.push("visibility",0,a.visibility),Hi(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=Kn[g],~g.indexOf(",")&&(g=g.split(",")[0]))),x=g in gi,x){if(this.styles.save(g),E||(w=t._gsap,w.renderTransform&&!e.parseTransform||_o(t,e.parseTransform),M=e.smoothOrigin!==!1&&w.smooth,E=this._pt=new rn(this._pt,a,Se,0,1,w.renderTransform,w,0,-1),E.dep=1),g==="scale")this._pt=new rn(this._pt,w,"scaleY",w.scaleY,(y?ps(w.scaleY,y+u):u)-w.scaleY||0,Gh),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){P.push(fn,0,a[fn]),h=XS(h),w.svg?Xh(t,h,0,M,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==w.zOrigin&&Hi(this,w,"zOrigin",w.zOrigin,p),Hi(this,a,g,Ja(c),Ja(h)));continue}else if(g==="svgOrigin"){Xh(t,h,1,M,0,this);continue}else if(g in Np){$S(this,w,g,d,y?ps(d,y+h):h);continue}else if(g==="smoothOrigin"){Hi(this,w,"smooth",w.smooth,h);continue}else if(g==="force3D"){w[g]=h;continue}else if(g==="transform"){KS(this,h,t);continue}}else g in a||(g=gr(g)||g);if(x||(u||u===0)&&(d||d===0)&&!PS.test(h)&&g in a)m=(c+"").substr((d+"").length),u||(u=0),p=ze(h)||(g in dn.units?dn.units[g]:m),m!==p&&(d=Bi(t,g,c,p)),this._pt=new rn(this._pt,x?w:a,g,d,(y?ps(d,y+u):u)-d,!x&&(p==="px"||g==="zIndex")&&e.autoRound!==!1?NS:Gh),this._pt.u=p||0,m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=OS);else if(g in a)WS.call(this,t,g,c,y?y+h:h);else if(g in t)this.add(t,g,c||t[g],y?y+h:h,i,r);else if(g!=="parseTransform"){Xa(g,h);continue}x||(g in a?P.push(g,0,a[g]):P.push(g,1,c||t[g])),o.push(g)}}T&&Bh(this)},render:function(t,e){if(e.tween._time||!qh())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:mi,aliases:Kn,getSetter:function(t,e,n){var i=Kn[e];return i&&i.indexOf(",")<0&&(e=i),e in gi&&e!==fn&&(t._gsap.x||mi(t,"x"))?n&&yp===n?e==="scale"?HS:FS:(yp=n||{})&&(e==="scale"?BS:kS):t.style&&!Wa(t.style[e])?DS:~e.indexOf("-")?US:$a(t,e)},core:{_removeProperty:vs,_getMatrix:$h}};Ze.utils.checkPrefix=gr;Ze.core.getStyleSaver=Ip;(function(s,t,e,n){var i=sn(s+","+t+","+e,function(r){gi[r]=1});sn(t,function(r){dn.units[r]="deg",Np[r]=1}),Kn[i[13]]=s+","+t,sn(n,function(r){var o=r.split(":");Kn[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");sn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){dn.units[s]="px"});Ze.registerPlugin(Kh);var de=Ze.registerPlugin(Kh)||Ze,eT=de.core.Tween;function Fp(s){let t=s._params(),{duration:e,zOut:n,showcaseY:i,coverAngle:r,bookRotation:o,ease:a,pageFanAngle:l,pullOffDist:c,moveMult:h,rotateMult:u,coverOpenMult:d,pageFanMult:f,rotateOverlap:_,coverDelay:g,pageFanOffset:m}=t.open,p=de.timeline(),y=s._openCtx?.camera,x=y?Na(y,n):new I(0,i,s.initialZ+n),E={x:y?x.x:0,y:x.y+(y?i:0),z:x.z};s._showcaseCenter=new I(E.x,E.y,E.z);let w=new I,M=new I,T=new I(E.x,E.y,E.z),P=new I,v={t:0};p.to(v,{t:1,duration:e*h,ease:"power2.inOut",onStart:()=>{w.copy(s.position),M.copy(w).z+=c},onUpdate:()=>{let C=v.t,N=1-C;P.copy(w).multiplyScalar(N*N).addScaledVector(M,2*N*C).addScaledVector(T,C*C),s.position.copy(P)}});let b=y?io(y,s._showcaseCenter):0;p.to(s.rotation,{y:o+b,duration:e*u,ease:a},`>-${_}`);let F=-s.dimensions.width/2*Math.cos(r),B=F*Math.cos(b),H=-F*Math.sin(b);return p.to(s.frontCoverPivot.rotation,{y:r,duration:e*d,ease:a},`>-${g}`),p.to(s.position,{x:E.x+B,z:E.z+H,duration:e*d,ease:a},"<"),p.to(s.parts.pages.rotation,{y:l,duration:e*f,ease:"power2.out"},`<${m}`),p}function Hp(s){let t=s._params(),{duration:e,pageSettleMult:n,coverCloseMult:i,rotateMult:r,moveMult:o,rotateOverlap:a}=t.close,{ease:l,pullOffDist:c}=t.open,h=s.isHovered?s.initialZ+t.hover.zOffset:s.initialZ,u=de.timeline();u.to(s.parts.pages.rotation,{y:0,duration:e*n,ease:"power2.in"}),u.to(s.frontCoverPivot.rotation,{y:0,duration:e*i,ease:l},"<"),u.to(s.rotation,{y:s.initialRotationY,duration:e*r,ease:l},`>-${a}`);let d=new I,f=new I(s.initialX,s.initialY,h),_=f.clone();_.z+=c;let g=new I,m={t:0};return u.to(m,{t:1,duration:e*o,ease:"power2.inOut",onStart:()=>{d.copy(s.position)},onUpdate:()=>{let p=m.t,y=1-p;g.copy(d).multiplyScalar(y*y).addScaledVector(_,2*y*p).addScaledVector(f,p*p),s.position.copy(g)}},`>-${a}`),u}var ja=class extends Yn{constructor(t,{width:e,height:n,thickness:i,color:r,content:o,modalInfo:a=null}){super(),this.bookId=t,this.color=r,this.content=o,this.modalInfo=a,this.spineText=a?.kind==="review"?no(o).main:o,this._typeScale=1,this._pagesPainted=!1;let l=this.modalInfo?Cf(this):null;this.dimensions={width:e??l?.width??kt.WIDTH,height:n??l?.height??kt.HEIGHT,thickness:i??l?.thickness??kt.THICKNESS},l&&(this._typeScale=l.typeScale),this.createGeometry()}createGeometry(){let t=this.dimensions.width,e=this.dimensions.height,n=this.dimensions.thickness,i=kt.COVER.THICKNESS,r=kt.PAGE.INSET;this._pageFace={w:t-r*2,h:e-r*2,z:(n-i*2)/2};let o=vf(this),a=kt.MATERIAL;this.materials={cover:new Ft({map:o,roughness:a.COVER_ROUGHNESS,metalness:a.COVER_METALNESS}),spine:new Ft({map:yf(this),roughness:a.COVER_ROUGHNESS,metalness:a.COVER_METALNESS}),titlePage:new Ft({map:ih(),roughness:a.COVER_ROUGHNESS,metalness:a.COVER_METALNESS}),contentPage:new Ft({map:ih(),roughness:a.PAGE_ROUGHNESS,metalness:a.PAGE_METALNESS}),pages:new Ft({color:a.PAGE_COLOR,roughness:a.PAGE_ROUGHNESS,metalness:a.PAGE_METALNESS}),pageEdge:new Ft({color:a.PAGE_EDGE_COLOR,roughness:a.PAGE_EDGE_ROUGHNESS,metalness:a.PAGE_EDGE_METALNESS})};let l=new pe(t,e,i),c=new pe(i,e,n,1,1,kt.TEXTURE.SPINE_CURVE_SEGMENTS);mf(c,n,kt.TEXTURE.SPINE_CURVE_DEPTH);let h=new pe(t-r*2,e-r*2,n-i*2),u=[this.materials.cover,this.materials.spine,this.materials.cover,this.materials.cover,this.materials.cover,this.materials.cover],d=this.materials.cover;this.modalInfo?.kind==="review"&&this.modalInfo.coverImgSrcFull?(d=new Ft({map:o,roughness:a.COVER_ROUGHNESS,metalness:a.COVER_METALNESS}),this.materials.frontArt=d,Tf(d,this.modalInfo.coverImgSrcFull,this.modalInfo.coverImgSrc)):this.modalInfo?.logoSrc&&(d=Sf(this,this.modalInfo.logoSrc,t/e,this.modalInfo.logoScale),this.materials.frontArt=d);let f=[this.materials.cover,this.materials.cover,this.materials.cover,this.materials.cover,d,this.materials.titlePage];this.parts={frontCover:new Rt(l,f),backCover:new Rt(l,this.materials.cover),spine:new Rt(c,u),pages:new Rt(h,[this.materials.pageEdge,this.materials.pages,this.materials.pages,this.materials.pages,this.materials.contentPage,this.materials.pages])},this.parts.backCover.position.set(0,0,-n/2+i/2),this.parts.spine.position.set(-t/2+i/2,0,0),this.parts.pages.position.set(0,0,0),this.frontCoverPivot=new tn,this.frontCoverPivot.position.set(-t/2,0,n/2-i/2),this.parts.frontCover.position.set(t/2,0,0),this.frontCoverPivot.add(this.parts.frontCover);let _=new tn;[this.parts.backCover,this.parts.spine,this.parts.pages,this.frontCoverPivot].forEach(g=>{g.castShadow=!0,g.receiveShadow=!0,g.children&&g.children.forEach(m=>{m.castShadow=!0,m.receiveShadow=!0}),_.add(g)}),this.add(_),this.userData.isBook=!0,this.userData.bookId=this.bookId}_params(){return window.animParams||ui}setHovered(t){if(this.isHovered===t||(this.isHovered=t,this.isOpen))return;if(!(this._activeTl&&this._activeTl.isActive())){let{duration:n,zOffset:i,ease:r}=this._params().hover;de.to(this.position,{z:t?this.initialZ+i:this.initialZ,duration:n,ease:r})}let e=t?kt.MATERIAL.HOVER_EMISSIVE:kt.MATERIAL.DEFAULT_EMISSIVE;Object.values(this.materials).forEach(n=>{n?.emissive&&n.emissive.setHex(e)})}_projectHotspot(t,e,n,i){this.parts.pages.updateWorldMatrix(!0,!1);let o=new I((t/this._contentCanvasW-.5)*this._pageFace.w,(.5-e/this._contentCanvasH)*this._pageFace.h,this._pageFace.z).applyMatrix4(this.parts.pages.matrixWorld);return this._worldToScreen(o,n,i)}paintPages(){if(this._pagesPainted)return[];let t=Mf(this),e=Rf(this);return this.materials.titlePage.map=t,this.materials.contentPage.map=e,this._pagesPainted=!0,[t,e]}open(t={}){return this.paintPages().forEach(e=>t.renderer?.initTexture(e)),this._activeTl&&this._activeTl.kill(),de.killTweensOf(this.position),this.isOpen=!0,Object.values(this.materials).forEach(e=>{e?.emissive&&e.emissive.setHex(kt.MATERIAL.DEFAULT_EMISSIVE)}),this._openCtx=t,this._activeTl=Fp(this),this._activeTl.call(()=>{this._showLinkOverlay(this._openCtx),this._openCtx.onShowcased?.(this._showcaseCenter)}),this._activeTl}close(){return this._activeTl&&this._activeTl.kill(),de.killTweensOf(this.position),this.isOpen=!1,this._linkOverlay?.hide(),this._activeTl=Hp(this),this._activeTl}toggleOpen(){return this.isOpen?this.close():this.open()}updateScale(t){let e=Math.min(1,t/kt.SCALE_BASE_WIDTH);this.scale.set(e,e,e)}};var Jh=()=>window.matchMedia?.("(hover: hover)").matches??!0;function tl(s){let t=s?.pointerType;return t?t!=="mouse":!Jh()}var Qa=null;function el(s,t){Qa?.close();let e=ff,n=document.createElement("div");n.style.cssText=["position:fixed","inset:0","z-index:9999","display:flex","align-items:center","justify-content:center",`background:${e.BACKDROP}`,"padding:16px"].join(";");let i=document.createElement("div");i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.style.cssText=[`background:${e.BG}`,`color:${e.TEXT}`,"padding:18px 20px","border-radius:12px","max-width:320px","width:100%",'font:15px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',"box-shadow:0 8px 28px rgba(0,0,0,0.5)","backdrop-filter:blur(6px)","text-align:center"].join(";");let r=document.createElement("p");r.style.cssText="margin:0 0 16px;",r.textContent=t??`Open ${new URL(s).host} in a new tab?`;let o=document.createElement("div");o.style.cssText="display:flex;gap:10px;justify-content:center;";let a="flex:1;padding:10px 0;border-radius:8px;font:inherit;font-weight:600;cursor:pointer;text-decoration:none;text-align:center;",l=document.createElement("button");l.type="button",l.textContent="Cancel",l.style.cssText=a+`background:transparent;color:${e.TEXT};border:1px solid ${e.TEXT};`;let c=document.createElement("a");c.href=s,c.target="_blank",c.rel="noopener noreferrer",c.textContent="Go",c.style.cssText=a+`background:${e.ACCENT};color:${e.BG_SOLID};border:1px solid ${e.ACCENT};`;let h=()=>{n.remove(),document.removeEventListener("keydown",u),Qa===d&&(Qa=null)},u=f=>{f.key==="Escape"&&h()},d={close:h};l.addEventListener("click",h),c.addEventListener("click",h),n.addEventListener("click",f=>{f.target===n&&h()}),document.addEventListener("keydown",u),o.append(l,c),i.append(r,o),n.appendChild(i),document.body.appendChild(n),c.focus(),Qa=d}var nl=class extends Yn{constructor(t,{color:e,link:n,linkPrompt:i,hoverLabel:r}){super(),this.bookId=t,this.color=e??[77,98,89],this.link=n??null,this.linkPrompt=i,this.hoverLabel=r,this.dimensions={width:zn.WIDTH,height:zn.HEIGHT,thickness:zn.THICKNESS},this._allMats=[],this._camera=null,this._renderer=null,this._overlayEl=null,this._rafId=null,this._buildGeometry(),this.userData.isBook=!0,this.userData.bookId=t}applyPlacement(t,e){let{shelfSurfaceY:n,supportX:i,backEdgeZ:r}=e,{leanBack:o,swivel:a,leanSide:l,offsetFromSupport:c,offsetFromBack:h}=t;this.rotation.set(o,a,l);let{width:u,height:d,thickness:f}=this.dimensions,_=new en().setFromEuler(this.rotation),g=1/0;for(let m of[-1,1])for(let p of[-1,1])for(let y of[-1,1]){let x=new I(m*u/2,p*d/2,y*f/2).applyQuaternion(_);x.y<g&&(g=x.y)}this.position.set(i+c,n-g,r+h),this.initialX=this.position.x,this.initialY=this.position.y,this.initialZ=this.position.z,this.initialRotationY=this.rotation.y}setContext(t,e){this._camera=t,this._renderer=e}_buildGeometry(){let{width:t,height:e,thickness:n}=this.dimensions,[i,r,o]=this.color,a=new Ft({map:this._buildFrontTexture(),roughness:.82,metalness:0}),l=new Ft({color:new wt(i/255*.72,r/255*.72,o/255*.72),roughness:.9}),c=new Ft({color:new wt(.93,.91,.86),roughness:.95}),h=new Ft({color:new wt(i/255,r/255,o/255),roughness:.88});this._allMats.push(a,l,c,h);let u=new Rt(new pe(t,e,n),[h,h,c,c,a,l]);u.castShadow=u.receiveShadow=!0,this.add(u);let d=new Ft({color:new wt(.2,.2,.2),roughness:.25,metalness:.85});this._allMats.push(d);let f=zn.NUM_COILS,_=zn.COIL_RADIUS,g=new ns(_,zn.COIL_TUBE_RADIUS,10,24);for(let m=0;m<f;m++){let p=new Rt(g,d);p.position.set(-t/2+(m+.5)*(t/f),e/2,0),p.rotation.y=Math.PI/2,p.castShadow=!0,this.add(p)}}_buildFrontTexture(){let n=document.createElement("canvas");n.width=375,n.height=488;let i=n.getContext("2d"),[r,o,a]=this.color;i.fillStyle=`rgb(${r},${o},${a})`,i.fillRect(0,0,375,488);let l=(m,p)=>Math.min(255,Math.round(m*p));i.strokeStyle=`rgba(${l(r,.83)},${l(o,.83)},${l(a,.83)},0.55)`,i.lineWidth=1;for(let m=96;m<472;m+=22)i.beginPath(),i.moveTo(46,m),i.lineTo(357,m),i.stroke();i.strokeStyle="rgba(210,75,65,0.5)",i.lineWidth=1.5,i.beginPath(),i.moveTo(46,80),i.lineTo(46,470),i.stroke(),i.fillStyle="rgba(0,0,0,0.22)",i.fillRect(0,0,375,64),i.font="bold 15px Georgia, serif",i.fillStyle="rgba(255,255,255,0.7)",i.textAlign="center",i.textBaseline="middle",i.fillText("PERSONAL BLOG",375/2,34);let c=36,h=104,u=303,d=196;i.fillStyle="rgba(255,255,255,0.13)",i.fillRect(c,h,u,d),i.strokeStyle="rgba(255,255,255,0.32)",i.lineWidth=1.5,i.strokeRect(c,h,u,d);let f=(.299*r+.587*o+.114*a)/255,_="#1a1a1a",g="#f0ece4";return i.fillStyle=f>.5?_:g,i.font="bold 84px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText("Blog",375/2,h+d*.42),i.font="24px Georgia, serif",i.fillStyle=f>.5?"#2a2a2a":"#ccc",i.fillText("the.btw.so",375/2,h+d*.76),new Ae(n)}_ensureOverlay(){if(this._overlayEl)return;let t=document.createElement("div");t.style.cssText="position:fixed;top:0;left:0;width:0;height:0;pointer-events:none;z-index:10;display:none;",document.body.appendChild(t),this._overlayEl=t,this._overlayResize=()=>this._updateOverlay()}_showOverlay(){if(!this._camera||!this._renderer||!this.link)return;this._ensureOverlay(),this._overlayEl.innerHTML="";let t=document.createElement("a");t.href=this.link,t.target="_blank",t.rel="noopener noreferrer",t.style.cssText="position:absolute;display:block;pointer-events:auto;cursor:pointer;",t.addEventListener("mouseleave",()=>{this.setHovered(!1),this._renderer&&(this._renderer.domElement.style.cursor="default")}),Qc(t,this._renderer.domElement),t.addEventListener("click",e=>{e.defaultPrevented||!tl(e)||(e.preventDefault(),el(this.link,this.linkPrompt))}),this._overlayEl.appendChild(t),this.hoverLabel&&Jh()&&this._overlayEl.appendChild(this._buildLabel()),this._overlayEl.style.display="block",window.addEventListener("resize",this._overlayResize),this._startOverlayLoop()}_buildLabel(){let t=zn,e=document.createElement("div");e.style.cssText=["position:absolute","pointer-events:none","white-space:nowrap",`background:${t.LABEL_BG}`,`color:${t.LABEL_TEXT}`,"padding:5px 10px","border-radius:8px",'font:13px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',"box-shadow:0 4px 14px rgba(0,0,0,0.4)","backdrop-filter:blur(5px)","opacity:0",`transition:opacity ${t.HOVER_DURATION}s ease`].join(";"),e.textContent=this.hoverLabel+" ";let n=document.createElement("span");return n.textContent="\u2197",n.style.cssText=`color:${t.LABEL_ACCENT};font-weight:600;`,e.appendChild(n),requestAnimationFrame(()=>{e.style.opacity="1"}),e}_startOverlayLoop(){let t=()=>{this.isHovered&&(this._updateOverlay(),this._rafId=requestAnimationFrame(t))};this._rafId=requestAnimationFrame(t)}_updateOverlay(){if(!this._overlayEl||this._overlayEl.style.display==="none"||!this._camera||!this._renderer)return;let t=this._renderer.domElement.getBoundingClientRect(),{width:e,height:n,thickness:i}=this.dimensions;this.updateWorldMatrix(!0,!1);let r=e/2,o=n/2,a=i/2,l=[[-r,-o,-a],[r,-o,-a],[-r,o,-a],[r,o,-a],[-r,-o,a],[r,-o,a],[-r,o,a],[r,o,a]].map(([x,E,w])=>{let M=new I(x,E,w).applyMatrix4(this.matrixWorld);return this._worldToScreen(M,this._camera,t)}),c=l.map(x=>x.x),h=l.map(x=>x.y),u=Math.min(...c),d=Math.max(...c),f=Math.min(...h),_=Math.max(...h),g=this._overlayEl.children[0];if(!g)return;g.style.left=`${u}px`,g.style.top=`${f}px`,g.style.width=`${d-u}px`,g.style.height=`${_-f}px`;let m=this._overlayEl.children[1];if(!m)return;let p=zn.LABEL_GAP_PX,y=f-p-m.offsetHeight>=t.top;m.style.left=`${(u+d)/2}px`,m.style.top=`${y?f-p:_+p}px`,m.style.transform=`translate(-50%, ${y?"-100%":"0"})`}_hideOverlay(){this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._overlayEl&&(this._overlayEl.style.display="none",this._overlayEl.innerHTML="",window.removeEventListener("resize",this._overlayResize))}setHovered(t){if(this.isHovered===t)return;this.isHovered=t,de.to(this.position,{z:t?this.initialZ+zn.HOVER_Z_OFFSET:this.initialZ,duration:zn.HOVER_DURATION,ease:"power2.out"});let e=t?kt.MATERIAL.HOVER_EMISSIVE:kt.MATERIAL.DEFAULT_EMISSIVE;this._allMats.forEach(n=>n.emissive?.setHex(e)),t?this._showOverlay():this._hideOverlay()}open(){}close(){}getOpenInteractables(){return[]}};function Bp(s){let n=document.createElement("canvas");n.width=350,n.height=200;let i=n.getContext("2d"),[r,o,a]=s.color,l=`rgb(${Math.round(r*.4)},${Math.round(o*.4)},${Math.round(a*.4)})`;return i.fillStyle="#f8f4ec",i.fillRect(0,0,350,200),i.strokeStyle=l,i.lineWidth=3,i.strokeRect(7,7,336,186),i.fillStyle="#2a2a2a",i.font="bold 50px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText("Contact Info",350/2,200/2),new Ae(n)}function kp(s){let n=document.createElement("canvas");n.width=700,n.height=400;let i=n.getContext("2d"),[r,o,a]=s.color,l=`rgb(${Math.round(r*.4)},${Math.round(o*.4)},${Math.round(a*.4)})`,c=new Ae(n);c.anisotropy=8;let h=()=>{if(i.fillStyle="#f8f4ec",i.fillRect(0,0,700,400),i.strokeStyle=l,i.lineWidth=6,i.strokeRect(14,14,672,372),i.lineWidth=2,i.strokeRect(24,24,652,352),!s.modalInfo){c.needsUpdate=!0;return}let{name:d,jobTitle1:f,jobTitle2:_,linkedinText:g,githubText:m}=s.modalInfo,p=56,y=56,x=160,E=700-p-x+30,w=y-10;if(i.textAlign="left",i.textBaseline="top",i.font="bold 44px Georgia, serif",i.fillStyle="#1a1a1a",i.fillText(d??"",p,y),i.font="italic 22px Georgia, serif",i.fillStyle="#555",f&&i.fillText(f,p,y+56),_&&i.fillText(_,p,y+86),s._logoImg&&s._logoImg.complete&&s._logoImg.naturalWidth){let H=s._logoImg,C=Math.min(x/H.naturalWidth,x/H.naturalHeight),N=H.naturalWidth*C,U=H.naturalHeight*C;i.drawImage(H,E+(x-N)/2,w+(x-U)/2,N,U)}i.strokeStyle=l,i.lineWidth=1.5,i.beginPath(),i.moveTo(p,210),i.lineTo(700-p,210),i.stroke();let M=p,T=p+140,P=[238,286,334],v=20,b=24,F=36;i.font=`bold ${v}px Georgia, serif`,i.fillStyle=l,i.fillText("Email:",M,P[0]),i.fillText("LinkedIn:",M,P[1]),i.fillText("GitHub:",M,P[2]),s._linkHotspots=[];let B=(H,C)=>{H&&s._linkHotspots.push({url:H,x0:M,x1:700-p,y0:C-4,y1:C-4+F})};if(s._emailImg&&s._emailImg.complete&&s._emailImg.naturalWidth){let H=s._emailImg,C=b/H.naturalHeight;i.drawImage(H,T,P[0],H.naturalWidth*C,b)}i.font=`${v}px Georgia, serif`,i.fillStyle="#2a2a2a",g&&i.fillText(g,T,P[1]),m&&i.fillText(m,T,P[2]),B(s.modalInfo.linkedinUrl,P[1]),B(s.modalInfo.githubUrl,P[2]),c.needsUpdate=!0};s._contactCanvasW=700,s._contactCanvasH=400,h();let u=d=>{if(!d)return null;let f=new Image;return f.onload=h,f.src=d,f};return s.modalInfo&&(s._logoImg=u(s.modalInfo.personalLogoSrc),s._emailImg=u(s.modalInfo.emailSrc)),c}function il(s){return new I(0,.12+s.cardH/2*Math.cos(Math.abs(s.leanAngle)),-.4)}function zp(s){let t=new Ft({color:new wt(.12,.12,.12),roughness:.35,metalness:.75});s._allMats.push(t);let e=new Rt(new pe(s.cardW+.5,.12,2.1),t);e.position.set(0,.06,0),e.castShadow=!0,e.receiveShadow=!0,s.add(e);let n=new Rt(new pe(s.cardW+.5,1.4,.1),t);n.position.set(0,.12+.55,-.95),n.rotation.x=s.leanAngle,n.castShadow=!0,s.add(n);let i=new Rt(new pe(s.cardW+.5,.28,.1),t);i.position.set(0,.12+.14,.95),i.castShadow=!0,s.add(i);for(let c of[-1,1]){let h=new Rt(new pe(.1,.9,2.1),t);h.position.set(c*(s.cardW/2+.3),.12+.45,0),h.castShadow=!0,s.add(h)}let r=new Ft({color:new wt(.92,.88,.82),roughness:.9});s._allMats.push(r);let o=new Rt(new pe(s.cardW,s.cardH,.3),r);o.position.copy(il(s)),o.rotation.x=s.leanAngle,o.castShadow=!0,s.add(o),s._restingTex=Bp(s),s._contactTex=kp(s),s._faceMat=new Ft({map:s._restingTex,roughness:.85,metalness:0}),s._backMat=new Ft({map:s._contactTex,roughness:.85,metalness:0});let a=new Ft({color:new wt(.89,.85,.79),roughness:.95});s._allMats.push(s._faceMat,s._backMat,a),s.flyingCard=new Rt(new pe(s.cardW,s.cardH,s.cardT),[a,a,a,a,s._faceMat,s._backMat]);let l=il(s);l.z+=Cn.STACK_Z_OFFSET,s.flyingCard.position.copy(l),s.flyingCard.rotation.x=s.leanAngle,s.flyingCard.castShadow=!0,s.add(s.flyingCard)}function Gp(s){let{duration:t,ease:e}=s._p().open,n=s._openCtx?.camera,i=n?Na(n,Cn.SHOWCASE_DISTANCE):new I(0,16,185);s._showcaseCenter=i.clone();let r=de.timeline();r.to(s.flyingCard.position,{y:s._flyWorldRestPos.y+.6,duration:t*.25,ease:"power2.out"}),r.to(s.flyingCard.position,{x:i.x,y:i.y,z:i.z,duration:t*.85,ease:"power2.inOut"},">-0.05");let o=n?io(n,i):0;return r.to(s.flyingCard.rotation,{x:0,y:o,z:0,duration:t*.7,ease:e},"<0.1"),r.to(s.flyingCard.rotation,{y:o+Math.PI,duration:t*.7,ease:"power2.inOut"}),r.call(()=>{s._showLinkOverlay(s._openCtx),s._openCtx.onShowcased?.(s._showcaseCenter)}),r}function Vp(s){let{duration:t}=s._p().close,e=de.timeline();s._linkOverlay?.hide();let n=s._openCtx?.camera?io(s._openCtx.camera,s.flyingCard.position):0;return e.to(s.flyingCard.rotation,{y:n,duration:t*.5,ease:"power2.inOut"}),e.to(s.flyingCard.position,{x:s._flyWorldRestPos.x,y:s._flyWorldRestPos.y+.6,z:s._flyWorldRestPos.z,duration:t*.85,ease:"power2.inOut"}),e.to(s.flyingCard.rotation,{x:s._flyWorldRestRot.x,y:s._flyWorldRestRot.y,z:s._flyWorldRestRot.z,duration:t*.7,ease:"power2.inOut"},"<"),e.to(s.flyingCard.position,{y:s._flyWorldRestPos.y,duration:t*.25,ease:"power2.in"}),e.call(()=>{if(s._cardInScene){s.add(s.flyingCard);let i=il(s);i.z+=Cn.STACK_Z_OFFSET,s.flyingCard.position.copy(i),s.flyingCard.rotation.set(s.leanAngle,0,0),s._cardInScene=!1}}),e}var sl=class extends Yn{constructor(t,{modalInfo:e,color:n}){super(),this.bookId=t,this.modalInfo=e,this.color=n||[147,147,147],this.cardW=Cn.WIDTH,this.cardH=Cn.HEIGHT,this.cardT=Cn.THICKNESS,this.leanAngle=Cn.LEAN_ANGLE,this._cardInScene=!1,this._allMats=[],zp(this),this.userData.isBook=!0,this.userData.bookId=t}_projectHotspot(t,e,n,i){this.flyingCard.updateWorldMatrix(!0,!1);let r=t/this._contactCanvasW,o=1-e/this._contactCanvasH,l=new I((.5-r)*this.cardW,(o-.5)*this.cardH,-this.cardT/2).applyMatrix4(this.flyingCard.matrixWorld);return this._worldToScreen(l,n,i)}getOpenInteractables(){return this.flyingCard?[this.flyingCard]:[]}setHovered(t){if(this.isHovered===t)return;this.isHovered=t,this.isOpen||de.to(this.position,{z:t?this.initialZ+.4:this.initialZ,duration:.3,ease:"power2.out"});let e=t?kt.MATERIAL.HOVER_EMISSIVE:kt.MATERIAL.DEFAULT_EMISSIVE;this._allMats.forEach(n=>n.emissive?.setHex(e))}open(t={}){if(this._activeTl&&this._activeTl.kill(),this.isOpen=!0,this._openCtx=t,!this._cardInScene){this._flyWorldRestPos=new I,this._flyWorldRestRot=new js;let e=new en;this.flyingCard.getWorldPosition(this._flyWorldRestPos),this.flyingCard.getWorldQuaternion(e),this._flyWorldRestRot.setFromQuaternion(e),this.parent.add(this.flyingCard),this.flyingCard.position.copy(this._flyWorldRestPos),this.flyingCard.rotation.copy(this._flyWorldRestRot),this._cardInScene=!0}return this._activeTl=Gp(this),this._activeTl}close(){return this._activeTl&&this._activeTl.kill(),this.isOpen=!1,this._activeTl=Vp(this),this._activeTl}_p(){return window.animParams||ui}};function Wp(){let s=Qt.WIDTH/2-jc.EDGE_PADDING;return{left:-s,right:s}}function Xp(s,t,e,n=jc.JUSTIFY){let i=s.length;if(i===0)return[];let r=Math.max(0,e-t-s.reduce((h,u)=>h+u,0)),o,a;n==="space-between"?(a=i>1?r/(i-1):0,o=i>1?0:r/2):n==="space-evenly"?a=o=r/(i+1):(a=r/i,o=a/2);let l=[],c=t+o;for(let h=0;h<i;h++)l.push(c+s[h]/2),c+=s[h]+a;return l}var Es=class s{constructor(t,e,n,i=Qt.WIDTH){this.id=t,this.y=e,this.width=i,this.books=new Map,this.groups=[],this.createGeometry(n)}createGeometry(t){this.material=t,this.geometry=new pe(this.width,Qt.SHELF_THICKNESS,Qt.DEPTH),this.mesh=new Rt(this.geometry,this.material),this.mesh.position.set(0,this.y,0),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}static sectionWidth(t){let e=Qt.BOOK_SPACING;return t.reduce((n,i)=>n+i.dimensions.thickness,0)+e*(t.length-1)}positionBooks(t,e){let n=Qt.BOOK_SPACING,i=e-s.sectionWidth(t)/2;t.forEach(r=>{this.books.set(r.bookId,r),r.rotation.y=Math.PI/2,r.initialRotationY=Math.PI/2;let o=i+r.dimensions.thickness/2;r.position.set(o,this.y+Qt.SHELF_THICKNESS/2+r.dimensions.height/2,0),r.initialX=r.position.x,r.initialY=r.position.y,r.initialZ=r.position.z,i+=r.dimensions.thickness+n})}registerGroup(t){if(t.id){let e=this.groups.findIndex(n=>n.id===t.id);if(e!==-1){this.groups[e]=t;return}}this.groups.push(t)}layout(){let{left:t,right:e}=Wp();for(let r of this.groups.filter(o=>o.anchored))r.place(null),r.reserveSide==="right"?e-=r.width:t+=r.width;let n=this.groups.filter(r=>!r.anchored).sort((r,o)=>r.order-o.order),i=Xp(n.map(r=>r.width),t,e);n.forEach((r,o)=>r.place(i[o]))}removeBook(t){this.books.delete(t)}getBooks(){return Array.from(this.books.values())}};var xo=null;function Yp(s,t,e){let n=JS(),i=s-Qt.SHELF_THICKNESS/2,r=-Qt.DEPTH/2-ve.WALL_GAP,o=t/2-Kt.END_INSET,a=[];for(let l=0;l<Kt.COUNT;l++){let c=Kt.COUNT===1?.5:l/(Kt.COUNT-1),h=-o+c*2*o,u=new Rt(n,e);u.position.set(h+Kt.PLATE/2,i,r),u.rotation.y=-Math.PI/2,u.castShadow=!0,u.receiveShadow=!0,a.push(u)}return a}function JS(){if(xo)return xo;let s=Kt.NOSE_R,t=-(Kt.DROP-Kt.FOOT_R),e=new li;e.moveTo(0,0),e.lineTo(Kt.ARM-s,0),e.quadraticCurveTo(Kt.ARM,0,Kt.ARM,-s),e.lineTo(Kt.ARM,-(Kt.TIP-s)),e.quadraticCurveTo(Kt.ARM,-Kt.TIP,Kt.ARM-s,-Kt.TIP),e.quadraticCurveTo(Kt.STOCK,-Kt.TIP,Kt.STOCK,t),e.quadraticCurveTo(Kt.STOCK,-Kt.DROP,Kt.STOCK-Kt.FOOT_R,-Kt.DROP),e.lineTo(0,-Kt.DROP),e.lineTo(0,0),xo=new Ci(e,{depth:Kt.PLATE,bevelEnabled:!1,curveSegments:Kt.SEGMENTS});let n=xo.attributes.uv;for(let i=0;i<n.count;i++)n.setXY(i,n.getX(i)/Qt.WIDTH,n.getY(i)/Qt.WIDTH);return n.needsUpdate=!0,xo}var rl=class{constructor(){this.shelves=new Map,this.objects=[],this._setupMaterials(),this._buildShelves()}_setupMaterials(){this.shelfMaterial=this._woodMaterial(),this.supportMaterial=this._woodMaterial({color:Kt.COLOR,roughness:Kt.ROUGHNESS}),new ir().load("assets/textures/wood2-h-cropped.png",t=>{t.wrapS=t.wrapT=ji;for(let e of[this.shelfMaterial,this.supportMaterial])e.map=t,e.needsUpdate=!0})}_woodMaterial(t={}){return new Ft({color:new wt(t.color??Pa.COLOR),roughness:t.roughness??Pa.ROUGHNESS,metalness:Pa.METALNESS})}_buildShelves(){let{WIDTH:t}=Qt;rr.forEach((e,n)=>{let i=new Es(String.fromCharCode(65+n),e,this.shelfMaterial,t);this.objects.push(i.mesh,...Yp(e,t,this.supportMaterial)),this.shelves.set(i.id,i)})}};var ol=null;function Zp(){if(ol)return ol;let s=La.TEXTURE,t=s.SIZE_X,e=s.SIZE_Y,n=new ImageData(t,e),i=new ImageData(t,e),[r,o,a]=s.LINEN,l=t*.5;for(let c=0;c<e;c++){let u=(1-c/(e-1)-s.GLOW_CENTER)/s.GLOW_FALLOFF,d=s.GLOW_FLOOR+(1-s.GLOW_FLOOR)*Math.exp(-u*u*2.2),f=Math.round(255*Math.min(1,d)),_=Math.sin(c/s.WEAVE_PERIOD*Math.PI),g=Math.sin(c*.021)*Math.sin(c*.113);for(let m=0;m<t;m++){let y=Math.sin(m/s.WEAVE_PERIOD*Math.PI)*_*s.WEAVE_DEPTH+g*Math.sin(m*.017)*s.SLUB_DEPTH+(Math.random()-.5)*2*s.GRAIN,x=1;Math.abs(m-l)<s.SEAM_WIDTH&&(x=s.SEAM_DARKEN);let E=(c*t+m)*4;n.data[E]=al((r+y)*x),n.data[E+1]=al((o+y)*x),n.data[E+2]=al((a+y)*x),n.data[E+3]=255;let w=al(f+y*.6);i.data[E]=i.data[E+1]=i.data[E+2]=w,i.data[E+3]=255}}return ol={linen:qp(n,ne),glow:qp(i)},ol}function al(s){return s<0?0:s>255?255:s}function qp(s,t){let e=document.createElement("canvas");e.width=s.width,e.height=s.height,e.getContext("2d").putImageData(s,0,0);let n=new Ae(e);return n.wrapS=n.wrapT=_n,n.anisotropy=8,t&&(n.colorSpace=t),n}var ct=La,ll=class extends tn{constructor(){super(),this.name="floorLamp",this.metal=new Ft({color:new wt(ct.METAL_COLOR),roughness:ct.METAL_ROUGHNESS,metalness:ct.METAL_METALNESS,envMapIntensity:ct.METAL_ENV_INTENSITY}),this._buildBase(),this._buildPole(),this._buildSocket(),this._buildHarp(),this._buildShade(),this._buildLight(),this.position.set(ct.POSITION.x,ci,ct.POSITION.z),this.rotation.y=ct.ROTATION_Y}_add(t,{cast:e=!0,receive:n=!0}={}){return t.castShadow=e,t.receiveShadow=n,this.add(t),t}_buildBase(){let t=ct.BASE_RADIUS,e=ct.BASE_HEIGHT,n=ct.POLE_RADIUS,i=[[0,0],[t,0],[t,.16*e],[.93*t,.34*e],[.6*t,.56*e],[.28*t,.76*e],[2.4*n,.92*e],[n,e]];this._add(new Rt(new Vr($p(i),ct.BASE_SEGMENTS),this.metal))}_buildPole(){let t=ct.BASE_HEIGHT,e=ct.POLE_TOP_Y-t,n=new Rt(new Ri(ct.POLE_RADIUS,ct.POLE_RADIUS,e,24),this.metal);n.position.y=t+e/2,this._add(n);let i=new Ri(ct.COLLAR_RADIUS,ct.COLLAR_RADIUS,ct.COLLAR_HEIGHT,24);for(let r of ct.COLLAR_YS){let o=new Rt(i,this.metal);o.position.y=r,this._add(o)}}_buildSocket(){let t=new Rt(new Ri(ct.SOCKET_RADIUS,ct.SOCKET_RADIUS*.8,ct.SOCKET_HEIGHT,24),this.metal);t.position.y=ct.POLE_TOP_Y+ct.SOCKET_HEIGHT/2,this._add(t);let e=new Rt(new qr(ct.BULB_RADIUS,24,16),new Ft({color:new wt(ct.BULB_COLOR),emissive:new wt(ct.BULB_COLOR),emissiveIntensity:ct.BULB_EMISSIVE_INTENSITY,roughness:.4}));e.position.y=ct.BULB_Y,this._add(e,{cast:!1,receive:!1});let n=ct.POLE_TOP_Y+ct.SOCKET_HEIGHT*.6,i=new Rt(new Ri(ct.CHAIN_RADIUS,ct.CHAIN_RADIUS,ct.CHAIN_LENGTH,8),this.metal);i.position.set(ct.CHAIN_OFFSET,n-ct.CHAIN_LENGTH/2,0),this._add(i,{cast:!1});let r=new Rt(new qr(ct.CHAIN_BEAD_RADIUS,12,8),this.metal);r.position.set(ct.CHAIN_OFFSET,n-ct.CHAIN_LENGTH,0),this._add(r,{cast:!1})}_buildHarp(){let t=new Rt(new ns(ct.POLE_RADIUS*2.2,ct.HARP_WIRE_RADIUS*1.6,10,28),this.metal);t.rotation.x=Math.PI/2,t.position.y=ct.HARP_BASE_Y,this._add(t,{cast:!1});let e=ct.HARP_TOP_Y-ct.HARP_BASE_Y;for(let i of[-1,1]){let r=new er([new I(i*ct.POLE_RADIUS*2,ct.HARP_BASE_Y,0),new I(i*ct.HARP_WIDTH*.85,ct.HARP_BASE_Y+e*.22,0),new I(i*ct.HARP_WIDTH,ct.HARP_BASE_Y+e*.55,0),new I(i*ct.HARP_WIDTH*.55,ct.HARP_BASE_Y+e*.88,0),new I(0,ct.HARP_TOP_Y,0)]);this._add(new Rt(new Ea(r,48,ct.HARP_WIRE_RADIUS,8,!1),this.metal),{cast:!1})}let n=new Rt(new Vr($p([[0,0],[ct.FINIAL_RADIUS*.4,.15*ct.FINIAL_RADIUS],[ct.FINIAL_RADIUS,.9*ct.FINIAL_RADIUS],[ct.FINIAL_RADIUS*.7,1.7*ct.FINIAL_RADIUS],[ct.FINIAL_RADIUS*.25,2.2*ct.FINIAL_RADIUS],[0,2.4*ct.FINIAL_RADIUS]]),24),this.metal);n.position.y=ct.FINIAL_Y,this._add(n,{cast:!1})}_buildShade(){let{linen:t,glow:e}=Zp(),n=new Rt(new Ri(ct.SHADE_TOP_RADIUS,ct.SHADE_BOTTOM_RADIUS,ct.SHADE_HEIGHT,ct.SHADE_SEGMENTS,1,!0),new Ft({map:t,bumpMap:t,bumpScale:ct.SHADE_BUMP_SCALE,emissive:new wt(ct.SHADE_EMISSIVE),emissiveMap:e,emissiveIntensity:ct.SHADE_EMISSIVE_INTENSITY,roughness:ct.SHADE_ROUGHNESS,metalness:0,side:on,transparent:!0,opacity:ct.SHADE_OPACITY}));n.position.y=ct.SHADE_BOTTOM_Y+ct.SHADE_HEIGHT/2,this._add(n,{cast:ct.SHADE_CASTS_SHADOW,receive:!0});let i=[[ct.SHADE_BOTTOM_RADIUS,ct.SHADE_BOTTOM_Y],[ct.SHADE_TOP_RADIUS,ct.SHADE_BOTTOM_Y+ct.SHADE_HEIGHT]];for(let[r,o]of i){let a=new Rt(new ns(r,ct.TRIM_TUBE_RADIUS,10,ct.SHADE_SEGMENTS),this.metal);a.rotation.x=Math.PI/2,a.position.y=o,this._add(a,{cast:!1})}}_buildLight(){let t=new rs(ct.LIGHT_COLOR,ct.LIGHT_INTENSITY,ct.LIGHT_DISTANCE,ct.LIGHT_DECAY);t.position.y=ct.BULB_Y,t.castShadow=!0,t.shadow.mapSize.width=ct.LIGHT_SHADOW_MAP,t.shadow.mapSize.height=ct.LIGHT_SHADOW_MAP,t.shadow.camera.near=ct.LIGHT_SHADOW_NEAR,t.shadow.camera.far=ct.LIGHT_DISTANCE,t.shadow.bias=ct.LIGHT_SHADOW_BIAS,t.shadow.normalBias=ct.LIGHT_SHADOW_NORMAL_BIAS,t.shadow.radius=ct.LIGHT_SHADOW_RADIUS,this.add(t),this.light=t}};function $p(s,t=8){return new er(s.map(([n,i])=>new I(n,i,0))).getPoints(s.length*t).map(n=>new lt(Math.max(0,n.x),n.y))}var De=eo.TEXTURE,_r=null;function Kp(){if(_r)return _r;let s=De.SIZE,t=s/1024,e=document.createElement("canvas");e.width=e.height=s;let n=e.getContext("2d");jS(n,s);let i=`rgb(${De.CHALK.join(",")})`;return tM(n,i,t),eM(n,i,t),nM(n,i,s,t,eo.MESSAGE),iM(n,s,t),sM(e,n,s),_r=new Ae(e),_r.colorSpace=ne,_r.anisotropy=8,_r}function jS(s,t){s.fillStyle=`rgb(${De.SLATE.join(",")})`,s.fillRect(0,0,t,t);for(let i=0;i<De.SMUDGES;i++){let r=Math.random()*t,o=Math.random()*t,a=t*(.05+Math.random()*.14),l=s.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,"rgba(255,255,255,0.045)"),l.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=l,s.fillRect(r-a,o-a,a*2,a*2)}let e=s.getImageData(0,0,t,t),n=e.data;for(let i=0;i<n.length;i+=4){let r=(Math.random()-.5)*2*De.SLATE_GRAIN;n[i]+=r,n[i+1]+=r,n[i+2]+=r}s.putImageData(e,0,0)}function xr(s,t,e,n,{close:i=!1,width:r=De.STROKE}={}){s.lineCap="round",s.lineJoin="round";let o=De.JITTER*n;for(let[a,l]of[[r*n*1.9,.16],[r*n,.92]])s.strokeStyle=t,s.globalAlpha=l,s.lineWidth=a,s.beginPath(),e.forEach(([c,h],u)=>{let d=c*n+(Math.random()-.5)*o,f=h*n+(Math.random()-.5)*o;u===0?s.moveTo(d,f):s.lineTo(d,f)}),i&&s.closePath(),s.stroke();s.globalAlpha=1}function QS(s,t,e,n,i,r){let o=[];for(let a=0;a<=Math.PI*2+.01;a+=Math.PI/24)o.push([e+Math.cos(a)*i,n+Math.sin(a)*i]);xr(s,t,o,r)}function tM(s,t,e){xr(s,t,[[452,318],[372,432],[400,560],[335,694],[424,662],[470,722],[560,664],[642,700],[600,560],[632,432],[572,318]],e,{close:!0,width:De.STROKE*.85})}function eM(s,t,e){QS(s,t,512,232,70,e),xr(s,t,[[512,302],[512,522]],e),xr(s,t,[[390,296],[512,362],[634,296]],e),xr(s,t,[[430,694],[512,522],[594,694]],e),xr(s,t,[[458,320],[566,320]],e,{width:De.STROKE*.7})}function nM(s,t,e,n,i){let r=[...i],o=De.FONT_SIZE*n,a=De.LETTER_GAP*o,l=d=>(s.font=`${d}px ${De.FONT}`,r.reduce((f,_)=>f+s.measureText(_).width+a,-a)),c=e*.88,h=l(o);h>c&&(o*=c/h),s.textAlign="center",s.textBaseline="middle",s.fillStyle=t,s.save(),s.translate(e/2,858*n),s.rotate(-.02);let u=-l(o)/2;for(let d of r){let f=o*(1+(Math.random()-.5)*2*De.LETTER_SIZE);s.font=`${f}px ${De.FONT}`;let _=s.measureText(d).width;s.save(),s.translate(u+_/2,(Math.random()-.5)*2*De.LETTER_SHIFT*o),s.rotate((Math.random()-.5)*2*De.LETTER_ROT);for(let[g,m,p]of[[0,0,.88],[2.5*n,1.5*n,.24],[-2*n,-1.5*n,.2]])s.globalAlpha=p,s.fillText(d,g,m);s.globalAlpha=1,s.restore(),u+=_+a}s.restore()}function iM(s,t,e){s.fillStyle=`rgb(${De.CHALK.join(",")})`;for(let n=0;n<t*1.5;n++){s.globalAlpha=Math.random()*.18;let i=Math.random()*1.8*e;s.fillRect(Math.random()*t,Math.random()*t,i,i)}s.globalAlpha=1}function sM(s,t,e){if(!De.BLUR)return;let n=document.createElement("canvas");n.width=n.height=e,n.getContext("2d").drawImage(s,0,0),t.clearRect(0,0,e,e),t.filter=`blur(${De.BLUR}px)`,t.drawImage(n,0,0),t.filter="none"}var re=eo,Jp=Math.PI/180,cl=class extends Yn{constructor(){super(),this.name="floorHatch",this.lidMat=new Ft({color:new wt(re.LID_COLOR),metalness:re.METALNESS,roughness:re.ROUGHNESS}),this.rimMat=new Ft({color:new wt(re.RIM_COLOR),metalness:re.METALNESS,roughness:re.ROUGHNESS}),this._buildWell(),this._buildRim(),this._buildLid(),this.position.set(re.POSITION_X,ci,ls-re.GAP_FROM_WALL-re.SIZE/2)}_add(t,e,{cast:n=!0,receive:i=!0}={}){return e.castShadow=n,e.receiveShadow=i,t.add(e),e}_buildWell(){let t=new Rt(new nn(re.SIZE,re.SIZE),new Ft({color:new wt(re.WELL_COLOR),metalness:.5,roughness:.8}));t.rotation.x=-Math.PI/2,t.position.y=re.FLOOR_LIFT,this._add(this,t,{cast:!1});let e=new Rt(new nn(re.SIZE*.98,re.SIZE*.98),new Ft({map:Kp(),roughness:.95,metalness:0}));e.rotation.x=-Math.PI/2,e.position.y=re.FLOOR_LIFT+.04,this._add(this,e,{cast:!1})}_buildRim(){let t=re.SIZE,e=re.RIM_WIDTH,n=re.CURB_HEIGHT,i=t+e*2,r=n/2;for(let[o,a]of[[0,1],[0,-1],[1,0],[-1,0]]){let l=o?new pe(e,n,t):new pe(i,n,e),c=new Rt(l,this.rimMat);c.position.set(o*(t+e)/2,r,a*(t+e)/2),this._add(this,c)}}_buildLid(){let t=re.SIZE,e=re.LID_THICKNESS;this.hinge=new tn,this.hinge.position.set(0,re.CURB_HEIGHT-e/2,-t/2),this.add(this.hinge);let n=new Rt(new pe(t,e,t),this.lidMat);n.position.z=t/2,this._add(this.hinge,n);let i=re.HANDLE,r=new Rt(new pe(i.LENGTH,i.HEIGHT,i.WIDTH),this.rimMat);r.position.set(0,e/2+i.HEIGHT/2,t-i.INSET),this._add(this.hinge,r)}setHovered(t){this.isHovered!==t&&(this.isHovered=t,!this.isOpen&&de.to(this.hinge.rotation,{x:t?-re.HOVER_ANGLE*Jp:0,duration:re.HOVER_TIME,ease:"power2.out"}))}open(){this.isOpen=!0,de.to(this.hinge.rotation,{x:-re.OPEN_ANGLE*Jp,duration:re.OPEN_TIME,ease:"back.out(1.4)"})}close(){this.isOpen=!1,this.isHovered=!1,de.to(this.hinge.rotation,{x:0,duration:re.CLOSE_TIME,ease:"power2.inOut"})}};function rM(s,t,e){let n=new li,i=-s/2,r=-t/2;return n.moveTo(i+e,r),n.lineTo(i+s-e,r),n.quadraticCurveTo(i+s,r,i+s,r+e),n.lineTo(i+s,r+t-e),n.quadraticCurveTo(i+s,r+t,i+s-e,r+t),n.lineTo(i+e,r+t),n.quadraticCurveTo(i,r+t,i,r+t-e),n.lineTo(i,r+e),n.quadraticCurveTo(i,r,i+e,r),n}var hl=class{constructor(t,e){this.text=t;let{texture:n,widthIn:i}=this._buildTexture(t);n.colorSpace=ne,n.repeat.set(1/i,1/ie.HEIGHT),n.offset.set(.5,.5),this.geometry=new Ci(rM(i,ie.HEIGHT,ie.CORNER_RADIUS),{depth:ie.DEPTH,bevelEnabled:!1,curveSegments:20}),this.geometry.center();let r=new Ft({map:n,color:new wt(ie.BASE_COLOR),metalness:ie.METALNESS,roughness:ie.ROUGHNESS,envMapIntensity:ie.ENV_INTENSITY,emissiveMap:n,emissive:new wt(16777215),emissiveIntensity:ie.EMISSIVE_INTENSITY}),o=new Ft({color:new wt(ie.SIDE_COLOR),metalness:ie.METALNESS,roughness:ie.ROUGHNESS,envMapIntensity:ie.ENV_INTENSITY,emissive:new wt(ie.SIDE_COLOR),emissiveIntensity:ie.EMISSIVE_INTENSITY});this.mesh=new Rt(this.geometry,[r,o]),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0;let a=Qt.DEPTH/2+ie.DEPTH/2-ie.FRONT_PROUD;this.mesh.position.set(0,e.y,a)}setCenterX(t){this.mesh.position.x=t}_buildTexture(t){let e=ie.PIXELS_PER_UNIT,n=document.createElement("canvas"),i=n.getContext("2d"),r=ie.FONT_IN*e;i.font=`bold ${r}px Georgia, serif`;let o=i.measureText(t).width/e,a=Aa.clamp(o+2*ie.PAD_X,ie.MIN_WIDTH,ie.MAX_WIDTH),l=a-2*ie.PAD_X;o>l&&(r*=l/o),n.width=Math.round(a*e),n.height=Math.round(ie.HEIGHT*e);let c=n.width,h=n.height,u=i.createLinearGradient(0,0,0,h);u.addColorStop(0,ie.GRADIENT_TOP),u.addColorStop(1,ie.GRADIENT_BOTTOM),i.fillStyle=u,i.fillRect(0,0,c,h);let d=i.createRadialGradient(c/2,0,0,c/2,0,h*1.1);d.addColorStop(0,ie.GLARE),d.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=d,i.fillRect(0,0,c,h),i.font=`bold ${r}px Georgia, serif`,i.fillStyle=ie.TEXT_COLOR,i.textAlign="center",i.textBaseline="middle",i.fillText(t,c/2,h/2+h*.04);let f=new Ae(n);return f.anisotropy=8,{texture:f,widthIn:a}}};var jh=null;function jp(){if(jh)return jh;let s=uf,t=document.createElement("canvas");t.width=s.WIDTH,t.height=s.HEIGHT;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,t.height);for(let[o,a]of s.GRADIENT)n.addColorStop(o,a);e.fillStyle=n,e.fillRect(0,0,t.width,t.height);let i=e.createRadialGradient(t.width/2,s.BAND_CENTER_Y,0,t.width/2,s.BAND_CENTER_Y,t.width/2);i.addColorStop(0,s.BAND_INNER),i.addColorStop(1,s.BAND_OUTER),e.fillStyle=i,e.fillRect(0,0,t.width,t.height);let r=new Ae(t);return r.mapping=Or,r.colorSpace=ne,jh=r,r}function Qp(s,{wallZ:t}){let e=ve.PLANE_SIZE,n=new Ft({color:new wt(ve.WALL_COLOR),roughness:ve.WALL_ROUGHNESS,metalness:0}),i=new Rt(new nn(e,e),n);i.position.set(0,0,t),i.receiveShadow=!0,s.add(i);let r=e/2-t;for(let a of[-1,1]){let l=new Rt(new nn(r,e),n);l.rotation.y=-a*Math.PI/2,l.position.set(a*ve.SIDE_WALL_X,0,t+r/2),l.receiveShadow=!0,s.add(l)}let o=new Rt(new nn(e,e),new Qs({side:on,shadowSide:on,colorWrite:!1,depthWrite:!1}));return o.position.set(0,0,t-ve.SHADOW_BLOCKER_GAP),o.castShadow=!0,s.add(o),{sideDepth:r}}function tm(s,{wallZ:t,floorY:e,sideDepth:n}){let i=ve.PLANE_SIZE,r=ve.BASEBOARD_HEIGHT,o=ve.BASEBOARD_DEPTH,a=ve.BASEBOARD_SINK,l=new li;l.moveTo(0,-a),l.lineTo(o,-a),l.lineTo(o,r*.5),l.quadraticCurveTo(o,r*.74,o*.55,r*.8),l.quadraticCurveTo(o*.12,r*.86,o*.12,r),l.lineTo(0,r),l.lineTo(0,-a);let c=new Ft({color:new wt(ve.BASEBOARD_COLOR),roughness:ve.BASEBOARD_ROUGHNESS,metalness:0}),h=new Ci(l,{depth:i,bevelEnabled:!1,curveSegments:24}),u=new Rt(h,c);u.rotation.y=-Math.PI/2,u.position.set(i/2,e,t),u.castShadow=!0,u.receiveShadow=!0,s.add(u);let d=new Ft({color:new wt(ve.BASEBOARD_COLOR),roughness:ve.BASEBOARD_ROUGHNESS,metalness:0});for(let f of[-1,1]){let _=new Rt(new nn(n,r+a),d);_.rotation.y=-f*Math.PI/2,_.position.set(f*(ve.SIDE_WALL_X-o),e+(r-a)/2,t+n/2),_.castShadow=!0,_.receiveShadow=!0,s.add(_)}}var ul=null;function em(){if(ul)return ul;let s=vn,t=s.TEXTURE_SIZE,e=oM(t,s),n=aM(t,e,s),i=lM(t,e,s),r=cM(t,s);for(let o of[n,i,r])o.wrapS=o.wrapT=ji,o.repeat.set(s.REPEAT,s.REPEAT),o.anisotropy=s.ANISOTROPY;return n.colorSpace=ne,ul={map:n,normalMap:i,displacementMap:r},ul}function oM(s,t){let e=new Float32Array(s*s),n=t.TUFT_CELLS,i=1;for(let r=0;r<t.OCTAVES;r++)im(e,s,n,i),n=Math.min(s,n*2),i*=t.PERSISTENCE;for(let r=0;r<e.length;r++)e[r]+=Math.random()*t.GRAIN;return nm(e),e}function nm(s){let t=1/0,e=-1/0;for(let i of s)i<t&&(t=i),i>e&&(e=i);let n=e-t||1;for(let i=0;i<s.length;i++)s[i]=(s[i]-t)/n}function im(s,t,e,n){let i=new Float32Array(e*e);for(let o=0;o<i.length;o++)i[o]=Math.random();let r=e/t;for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=a*r,c=o*r,h=Math.floor(l),u=Math.floor(c),d=l-h,f=c-u,_=(h+1)%e,g=(u+1)%e,m=h%e,p=u%e,y=i[p*e+m],x=i[p*e+_],E=i[g*e+m],w=i[g*e+_],M=y+(x-y)*d,T=E+(w-E)*d;s[o*t+a]+=(M+(T-M)*f)*n}}function aM(s,t,e){let n=document.createElement("canvas");n.width=n.height=s;let i=n.getContext("2d"),r=i.createImageData(s,s),o=r.data,a=e.COLOR>>16&255,l=e.COLOR>>8&255,c=e.COLOR&255;for(let h=0;h<s*s;h++){let u=1+(t[h]-.55)*2*e.COLOR_VARIATION,d=h*4;o[d]=Ss(a*u),o[d+1]=Ss(l*u),o[d+2]=Ss(c*u),o[d+3]=255}return i.putImageData(r,0,0),new Ae(n)}function lM(s,t,e){let n=document.createElement("canvas");n.width=n.height=s;let i=n.getContext("2d"),r=i.createImageData(s,s),o=r.data,a=e.NORMAL_STRENGTH,l=(c,h)=>t[(h+s)%s*s+(c+s)%s];for(let c=0;c<s;c++)for(let h=0;h<s;h++){let u=(l(h-1,c)-l(h+1,c))*a,d=(l(h,c-1)-l(h,c+1))*a,f=Math.sqrt(u*u+d*d+1),_=(c*s+h)*4;o[_]=Ss((u/f*.5+.5)*255),o[_+1]=Ss((d/f*.5+.5)*255),o[_+2]=Ss((1/f*.5+.5)*255),o[_+3]=255}return i.putImageData(r,0,0),new Ae(n)}function cM(s,t){let e=new Float32Array(s*s),n=t.DISP_CELLS,i=1;for(let c=0;c<t.DISP_OCTAVES;c++)im(e,s,n,i),n=Math.min(s,n*2),i*=.5;nm(e);let r=document.createElement("canvas");r.width=r.height=s;let o=r.getContext("2d"),a=o.createImageData(s,s),l=a.data;for(let c=0;c<e.length;c++){let h=Ss(e[c]*255),u=c*4;l[u]=l[u+1]=l[u+2]=h,l[u+3]=255}return o.putImageData(a,0,0),new Ae(r)}function Ss(s){return s<0?0:s>255?255:s}function sm(s,{floorY:t}){let e=ve.PLANE_SIZE,n=em(),i=new lt(vn.NORMAL_SCALE,vn.NORMAL_SCALE),r=vn.DISPLACEMENT_SCALE/2,o=new Rt(new nn(e,e),new Ft({map:n.map,normalMap:n.normalMap,normalScale:i,roughness:ve.FLOOR_ROUGHNESS,metalness:0}));o.rotation.x=-Math.PI/2,o.position.set(0,t-r-.05,0),o.receiveShadow=!0,s.add(o);let l=vn.REPEAT/e*vn.PATCH_SIZE,c=n.map.clone(),h=n.normalMap.clone();for(let d of[c,h,n.displacementMap])d.repeat.set(l,l),d.needsUpdate=!0;let u=new Rt(new nn(vn.PATCH_SIZE,vn.PATCH_SIZE,vn.PATCH_SEGMENTS,vn.PATCH_SEGMENTS),new Ft({map:c,normalMap:h,normalScale:i,displacementMap:n.displacementMap,displacementScale:vn.DISPLACEMENT_SCALE,displacementBias:-r,roughness:ve.FLOOR_ROUGHNESS,metalness:0}));u.rotation.x=-Math.PI/2,u.position.set(0,t,0),u.receiveShadow=!0,s.add(u)}var rm={type:"change"},Qh={type:"start"},om={type:"end"},dl=new Js,am=new Hn,hM=Math.cos(70*Aa.DEG2RAD),fl=class extends Wn{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:os.ROTATE,MIDDLE:os.DOLLY,RIGHT:os.PAN},this.touches={ONE:Xn.ROTATE,TWO:Xn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(L){L.addEventListener("keydown",et),this._domElementKeyEvents=L},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",et),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(rm),n.update(),r=i.NONE},this.update=(function(){let L=new I,rt=new en().setFromUnitVectors(t.up,new I(0,1,0)),gt=rt.clone().invert(),dt=new I,Pt=new en,qt=new I,Jt=2*Math.PI;return function(mt=null){let D=n.object.position;L.copy(D).sub(n.target),L.applyQuaternion(rt),a.setFromVector3(L),n.autoRotate&&r===i.NONE&&F(v(mt)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let ft=n.minAzimuthAngle,pt=n.maxAzimuthAngle;isFinite(ft)&&isFinite(pt)&&(ft<-Math.PI?ft+=Jt:ft>Math.PI&&(ft-=Jt),pt<-Math.PI?pt+=Jt:pt>Math.PI&&(pt-=Jt),ft<=pt?a.theta=Math.max(ft,Math.min(pt,a.theta)):a.theta=a.theta>(ft+pt)/2?Math.max(ft,a.theta):Math.min(pt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&M||n.object.isOrthographicCamera?a.radius=X(a.radius):a.radius=X(a.radius*c),L.setFromSpherical(a),L.applyQuaternion(gt),D.copy(n.target).add(L),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Dt=!1;if(n.zoomToCursor&&M){let Lt=null;if(n.object.isPerspectiveCamera){let te=L.length();Lt=X(te*c);let ee=te-Lt;n.object.position.addScaledVector(E,ee),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let te=new I(w.x,w.y,0);te.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Dt=!0;let ee=new I(w.x,w.y,0);ee.unproject(n.object),n.object.position.sub(ee).add(te),n.object.updateMatrixWorld(),Lt=L.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Lt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Lt).add(n.object.position):(dl.origin.copy(n.object.position),dl.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(dl.direction))<hM?t.lookAt(n.target):(am.setFromNormalAndCoplanarPoint(n.object.up,n.target),dl.intersectPlane(am,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Dt=!0);return c=1,M=!1,Dt||dt.distanceToSquared(n.object.position)>o||8*(1-Pt.dot(n.object.quaternion))>o||qt.distanceToSquared(n.target)>0?(n.dispatchEvent(rm),dt.copy(n.object.position),Pt.copy(n.object.quaternion),qt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Mt),n.domElement.removeEventListener("pointerdown",vt),n.domElement.removeEventListener("pointercancel",S),n.domElement.removeEventListener("wheel",it),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",S),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",et),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,o=1e-6,a=new jr,l=new jr,c=1,h=new I,u=new lt,d=new lt,f=new lt,_=new lt,g=new lt,m=new lt,p=new lt,y=new lt,x=new lt,E=new I,w=new lt,M=!1,T=[],P={};function v(L){return L!==null?2*Math.PI/60*n.autoRotateSpeed*L:2*Math.PI/60/60*n.autoRotateSpeed}function b(L){let rt=Math.abs(L)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*rt)}function F(L){l.theta-=L}function B(L){l.phi-=L}let H=(function(){let L=new I;return function(gt,dt){L.setFromMatrixColumn(dt,0),L.multiplyScalar(-gt),h.add(L)}})(),C=(function(){let L=new I;return function(gt,dt){n.screenSpacePanning===!0?L.setFromMatrixColumn(dt,1):(L.setFromMatrixColumn(dt,0),L.crossVectors(n.object.up,L)),L.multiplyScalar(gt),h.add(L)}})(),N=(function(){let L=new I;return function(gt,dt){let Pt=n.domElement;if(n.object.isPerspectiveCamera){let qt=n.object.position;L.copy(qt).sub(n.target);let Jt=L.length();Jt*=Math.tan(n.object.fov/2*Math.PI/180),H(2*gt*Jt/Pt.clientHeight,n.object.matrix),C(2*dt*Jt/Pt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(H(gt*(n.object.right-n.object.left)/n.object.zoom/Pt.clientWidth,n.object.matrix),C(dt*(n.object.top-n.object.bottom)/n.object.zoom/Pt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function U(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function W(L){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=L:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function V(L,rt){if(!n.zoomToCursor)return;M=!0;let gt=n.domElement.getBoundingClientRect(),dt=L-gt.left,Pt=rt-gt.top,qt=gt.width,Jt=gt.height;w.x=dt/qt*2-1,w.y=-(Pt/Jt)*2+1,E.set(w.x,w.y,1).unproject(n.object).sub(n.object.position).normalize()}function X(L){return Math.max(n.minDistance,Math.min(n.maxDistance,L))}function J(L){u.set(L.clientX,L.clientY)}function Q(L){V(L.clientX,L.clientX),p.set(L.clientX,L.clientY)}function tt(L){_.set(L.clientX,L.clientY)}function k(L){d.set(L.clientX,L.clientY),f.subVectors(d,u).multiplyScalar(n.rotateSpeed);let rt=n.domElement;F(2*Math.PI*f.x/rt.clientHeight),B(2*Math.PI*f.y/rt.clientHeight),u.copy(d),n.update()}function j(L){y.set(L.clientX,L.clientY),x.subVectors(y,p),x.y>0?U(b(x.y)):x.y<0&&W(b(x.y)),p.copy(y),n.update()}function ht(L){g.set(L.clientX,L.clientY),m.subVectors(g,_).multiplyScalar(n.panSpeed),N(m.x,m.y),_.copy(g),n.update()}function bt(L){V(L.clientX,L.clientY),L.deltaY<0?W(b(L.deltaY)):L.deltaY>0&&U(b(L.deltaY)),n.update()}function ut(L){let rt=!1;switch(L.code){case n.keys.UP:L.ctrlKey||L.metaKey||L.shiftKey?B(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(0,n.keyPanSpeed),rt=!0;break;case n.keys.BOTTOM:L.ctrlKey||L.metaKey||L.shiftKey?B(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(0,-n.keyPanSpeed),rt=!0;break;case n.keys.LEFT:L.ctrlKey||L.metaKey||L.shiftKey?F(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(n.keyPanSpeed,0),rt=!0;break;case n.keys.RIGHT:L.ctrlKey||L.metaKey||L.shiftKey?F(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):N(-n.keyPanSpeed,0),rt=!0;break}rt&&(L.preventDefault(),n.update())}function Et(L){if(T.length===1)u.set(L.pageX,L.pageY);else{let rt=Yt(L),gt=.5*(L.pageX+rt.x),dt=.5*(L.pageY+rt.y);u.set(gt,dt)}}function Ct(L){if(T.length===1)_.set(L.pageX,L.pageY);else{let rt=Yt(L),gt=.5*(L.pageX+rt.x),dt=.5*(L.pageY+rt.y);_.set(gt,dt)}}function yt(L){let rt=Yt(L),gt=L.pageX-rt.x,dt=L.pageY-rt.y,Pt=Math.sqrt(gt*gt+dt*dt);p.set(0,Pt)}function St(L){n.enableZoom&&yt(L),n.enablePan&&Ct(L)}function O(L){n.enableZoom&&yt(L),n.enableRotate&&Et(L)}function nt(L){if(T.length==1)d.set(L.pageX,L.pageY);else{let gt=Yt(L),dt=.5*(L.pageX+gt.x),Pt=.5*(L.pageY+gt.y);d.set(dt,Pt)}f.subVectors(d,u).multiplyScalar(n.rotateSpeed);let rt=n.domElement;F(2*Math.PI*f.x/rt.clientHeight),B(2*Math.PI*f.y/rt.clientHeight),u.copy(d)}function $(L){if(T.length===1)g.set(L.pageX,L.pageY);else{let rt=Yt(L),gt=.5*(L.pageX+rt.x),dt=.5*(L.pageY+rt.y);g.set(gt,dt)}m.subVectors(g,_).multiplyScalar(n.panSpeed),N(m.x,m.y),_.copy(g)}function at(L){let rt=Yt(L),gt=L.pageX-rt.x,dt=L.pageY-rt.y,Pt=Math.sqrt(gt*gt+dt*dt);y.set(0,Pt),x.set(0,Math.pow(y.y/p.y,n.zoomSpeed)),U(x.y),p.copy(y);let qt=(L.pageX+rt.x)*.5,Jt=(L.pageY+rt.y)*.5;V(qt,Jt)}function K(L){n.enableZoom&&at(L),n.enablePan&&$(L)}function It(L){n.enableZoom&&at(L),n.enableRotate&&nt(L)}function vt(L){n.enabled!==!1&&(T.length===0&&(n.domElement.setPointerCapture(L.pointerId),n.domElement.addEventListener("pointermove",A),n.domElement.addEventListener("pointerup",S)),Nt(L),L.pointerType==="touch"?At(L):G(L))}function A(L){n.enabled!==!1&&(L.pointerType==="touch"?xt(L):ot(L))}function S(L){Bt(L),T.length===0&&(n.domElement.releasePointerCapture(L.pointerId),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",S)),n.dispatchEvent(om),r=i.NONE}function G(L){let rt;switch(L.button){case 0:rt=n.mouseButtons.LEFT;break;case 1:rt=n.mouseButtons.MIDDLE;break;case 2:rt=n.mouseButtons.RIGHT;break;default:rt=-1}switch(rt){case os.DOLLY:if(n.enableZoom===!1)return;Q(L),r=i.DOLLY;break;case os.ROTATE:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enablePan===!1)return;tt(L),r=i.PAN}else{if(n.enableRotate===!1)return;J(L),r=i.ROTATE}break;case os.PAN:if(L.ctrlKey||L.metaKey||L.shiftKey){if(n.enableRotate===!1)return;J(L),r=i.ROTATE}else{if(n.enablePan===!1)return;tt(L),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Qh)}function ot(L){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;k(L);break;case i.DOLLY:if(n.enableZoom===!1)return;j(L);break;case i.PAN:if(n.enablePan===!1)return;ht(L);break}}function it(L){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(L.preventDefault(),n.dispatchEvent(Qh),bt(L),n.dispatchEvent(om))}function et(L){n.enabled===!1||n.enablePan===!1||ut(L)}function At(L){switch(st(L),T.length){case 1:switch(n.touches.ONE){case Xn.ROTATE:if(n.enableRotate===!1)return;Et(L),r=i.TOUCH_ROTATE;break;case Xn.PAN:if(n.enablePan===!1)return;Ct(L),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case Xn.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;St(L),r=i.TOUCH_DOLLY_PAN;break;case Xn.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;O(L),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Qh)}function xt(L){switch(st(L),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;nt(L),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;$(L),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;K(L),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;It(L),n.update();break;default:r=i.NONE}}function Mt(L){n.enabled!==!1&&L.preventDefault()}function Nt(L){T.push(L.pointerId)}function Bt(L){delete P[L.pointerId];for(let rt=0;rt<T.length;rt++)if(T[rt]==L.pointerId){T.splice(rt,1);return}}function st(L){let rt=P[L.pointerId];rt===void 0&&(rt=new lt,P[L.pointerId]=rt),rt.set(L.pageX,L.pageY)}function Yt(L){let rt=L.pointerId===T[0]?T[1]:T[0];return P[rt]}n.domElement.addEventListener("contextmenu",Mt),n.domElement.addEventListener("pointerdown",vt),n.domElement.addEventListener("pointercancel",S),n.domElement.addEventListener("wheel",it,{passive:!1}),this.update()}};var pl=class{constructor(t){this._domElement=t,this.setupCamera(),this.setupControls()}setupCamera(){this.camera=new Xe(hi.FOV,window.innerWidth/window.innerHeight,hi.NEAR,hi.FAR),this.camera.position.copy(this._defaultPosition(this._fitDistance()))}_contentSpan(){let t=Qt.SHELF_THICKNESS/2,e=rr[rr.length-1]+t+kt.HEIGHT,n=rr[0]-t-Kt.DROP;return{center:(e+n)/2,half:(e-n)/2}}_defaultPosition(t){let e=hi.DEFAULT_YAW*Math.PI/180;return new I(Math.sin(e)*t,this._contentSpan().center+hi.EYE_RISE,Math.cos(e)*t)}_fitDistance(){let t=this.camera.fov*Math.PI/180,e=hi.FRAME_MARGIN,n=this._contentSpan().half*e,i=Qt.WIDTH/2*e,r=n/Math.tan(t/2),o=i/(Math.tan(t/2)*this.camera.aspect);return Math.max(r,o)}setupControls(){let t=or;this.controls=new fl(this.camera,this._domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=t.DAMPING_FACTOR,this.controls.maxPolarAngle=Math.PI/t.MAX_POLAR_ANGLE_DENOM,this.controls.minDistance=t.MIN_DISTANCE,this.controls.maxDistance=Math.max(t.MAX_DISTANCE,this._fitDistance()*t.MAX_DISTANCE_FIT_MARGIN),this.controls.zoomSpeed=t.ZOOM_SPEED,this.controls.rotateSpeed=t.ROTATE_SPEED,this.controls.enablePan=!0,this.controls.panSpeed=t.PAN_SPEED,this.controls.screenSpacePanning=!0,this._isTouchDevice()&&this._setupTouchControls();let e=t.BOUNDS_CLEARANCE;this._minY=ci+e,this._minZ=ls+e,this.controls.target.y=this._contentSpan().center,this.controls.update(),this.controls.saveState()}_clampToBounds(){for(let t of[this.camera.position,this.controls.target])t.y<this._minY&&(t.y=this._minY),t.z<this._minZ&&(t.z=this._minZ)}_isTouchDevice(){return"ontouchstart"in window||navigator.maxTouchPoints>0}_setupTouchControls(){let t=or;this.controls.touches.ONE=Xn.PAN,this.controls.touches.TWO=Xn.DOLLY_ROTATE,this.controls.zoomSpeed=t.TOUCH_ZOOM_SPEED;let e=this._domElement,n=0,i=0,r=0,o=!1,a=()=>{o=!1,this.controls.enableZoom=!0,this.controls.enableRotate=!0};e.addEventListener("touchstart",l=>{if(l.touches.length!==2){a();return}let[c,h]=l.touches;n=Math.hypot(c.clientX-h.clientX,c.clientY-h.clientY),i=(c.clientX+h.clientX)/2,r=(c.clientY+h.clientY)/2,o=!1,this.controls.enableZoom=!1,this.controls.enableRotate=!1},{passive:!0}),e.addEventListener("touchmove",l=>{if(l.touches.length!==2||o)return;let[c,h]=l.touches,u=Math.hypot(c.clientX-h.clientX,c.clientY-h.clientY),d=(c.clientX+h.clientX)/2,f=(c.clientY+h.clientY)/2,_=Math.abs(u-n),g=Math.hypot(d-i,f-r);Math.max(_,g)<t.TOUCH_GESTURE_THRESHOLD_PX||(o=!0,_>=g?this.controls.enableZoom=!0:this.controls.enableRotate=!0)},{passive:!0}),e.addEventListener("touchend",a),e.addEventListener("touchcancel",a)}update(){return this.controls.enabled?(this.controls.update(),this._clampToBounds(),!0):!1}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix();let t=this._fitDistance();this.controls.position0.copy(this._defaultPosition(t));let e=Math.max(or.MAX_DISTANCE,t*or.MAX_DISTANCE_FIT_MARGIN);if(this._focused){this._prevMaxDistance=e;return}this.controls.maxDistance=e,this.controls.enabled&&(this.camera.position.copy(this._defaultPosition(t)),this.controls.target.copy(this.controls.target0),this.controls.update())}lockCamera(){this._killFlyTweens(),this.controls.enabled=!1}unlockCamera(){this.controls.enabled=!0,this.controls.update()}snapToDefault(){this._killFlyTweens(),this.controls.reset()}focusOpenItem(t){this._killFlyTweens(),this.controls.target.copy(t),this._prevMinDistance=this.controls.minDistance,this._prevMaxDistance=this.controls.maxDistance,this.controls.minDistance=or.FOCUS_MIN_DISTANCE,this.controls.maxDistance=this.camera.position.distanceTo(t),this.controls.enabled=!0,this._focused=!0,this.controls.update()}unfocusAndFlyToDefault(){this._focused=!1,this._prevMinDistance!=null&&(this.controls.minDistance=this._prevMinDistance),this._prevMaxDistance!=null&&(this.controls.maxDistance=this._prevMaxDistance),this._prevMinDistance=this._prevMaxDistance=null,this.lockCamera(),this.flyToDefault(()=>this.unlockCamera())}flyToDefault(t){this._killFlyTweens();let{position0:e,target0:n}=this.controls;this._flyTweens=[de.to(this.camera.position,{x:e.x,y:e.y,z:e.z,duration:.6,ease:"power2.inOut"}),de.to(this.controls.target,{x:n.x,y:n.y,z:n.z,duration:.6,ease:"power2.inOut",onComplete:()=>{this._flyTweens=null,t&&t()}})]}_killFlyTweens(){this._flyTweens&&(this._flyTweens.forEach(t=>t.kill()),this._flyTweens=null)}};var uM={BASIC:Hd,PCF:Qr,PCF_SOFT:Vc,VSM:Fn},ml=class{constructor(){this.setupScene(),this.setupRenderer(),this.setupLighting(),this.setupBackdrop(),this.cameraController=new pl(this.renderer.domElement),this.scene.add(this.cameraController.camera),this.setupEventListeners(),this.interactionManager=null}get camera(){return this.cameraController.camera}setupScene(){this.scene=new fa,this.scene.background=new wt(hf),this.scene.environment=jp()}setupBackdrop(){let{sideDepth:t}=Qp(this.scene,{wallZ:ls});tm(this.scene,{wallZ:ls,floorY:ci,sideDepth:t}),sm(this.scene,{floorY:ci})}setupRenderer(){this.renderer=new zr({antialias:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,pf.MAX_PIXEL_RATIO)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=uM[Ia.SHADOW_TYPE]??Qr,this.renderer.toneMapping=Wc,this.renderer.toneMappingExposure=Ia.TONE_MAPPING_EXPOSURE,document.body.appendChild(this.renderer.domElement)}setupLighting(){let t=Ia,e=new Ma(t.AMBIENT_COLOR,t.AMBIENT_INTENSITY);this.scene.add(e);let n=new Jr(t.KEY_COLOR,t.KEY_INTENSITY);n.position.set(t.KEY_POSITION.x,t.KEY_POSITION.y,t.KEY_POSITION.z),n.castShadow=!0,n.shadow.mapSize.width=t.SHADOW_MAP_SIZE,n.shadow.mapSize.height=t.SHADOW_MAP_SIZE,n.shadow.camera.near=t.SHADOW_NEAR,n.shadow.camera.far=t.SHADOW_FAR,n.shadow.camera.left=t.SHADOW_LEFT,n.shadow.camera.right=t.SHADOW_RIGHT,n.shadow.camera.top=t.SHADOW_TOP,n.shadow.camera.bottom=t.SHADOW_BOTTOM,n.shadow.bias=t.SHADOW_BIAS,n.shadow.normalBias=t.SHADOW_NORMAL_BIAS,n.shadow.radius=t.SHADOW_RADIUS,this.scene.add(n);let i=new Jr(t.FILL_COLOR,t.FILL_INTENSITY);i.position.set(t.FILL_POSITION.x,t.FILL_POSITION.y,t.FILL_POSITION.z),this.scene.add(i);let r=new rs(t.SCONCE_COLOR,t.SCONCE_INTENSITY,t.SCONCE_DISTANCE);r.position.set(t.SCONCE_X,t.SCONCE_Y,t.SCONCE_Z),this.scene.add(r);let o=new rs(t.SCONCE_COLOR,t.SCONCE_INTENSITY,t.SCONCE_DISTANCE);o.position.set(-t.SCONCE_X,t.SCONCE_Y,t.SCONCE_Z),this.scene.add(o)}setupEventListeners(){window.addEventListener("resize",()=>this.onWindowResize())}onWindowResize(){this.renderer.setSize(window.innerWidth,window.innerHeight),this.cameraController.onResize()}animate(){requestAnimationFrame(()=>this.animate()),this.cameraController.update()&&this.interactionManager?.openItem?.object?.syncOverlay?.(),this.renderer.render(this.scene,this.cameraController.camera)}add(t){this.scene.add(t)}remove(t){this.scene.remove(t)}};var gl=class{constructor(t,e,{onOpen:n,onShowcased:i,onCloseStart:r}={}){this.camera=t,this.renderer=e,this.raycaster=new Ta,this.mouse=new lt,this.hoveredItem=null,this.openItem=null,this.items=new Map,this._onOpen=n??null,this._onShowcased=i??null,this._onCloseStart=r??null,this._pendingOpen=null,this.setupEventListeners()}registerItem(t,e,n){this.items.set(t,{object:e,...n})}unregisterItem(t){this.items.delete(t)}closeOpenItem(t){if(this._pendingOpen&&(this._pendingOpen.kill(),this._pendingOpen=null),!this.openItem){t&&t();return}let e=this.openItem;if(this.openItem=null,this._onCloseStart&&this._onCloseStart(e),e.object.close(),t){let n=(window.animParams??{close:{openDelay:.4}}).close.openDelay;this._pendingOpen=de.delayedCall(n,()=>{this._pendingOpen=null,t()})}}openItemEntry(t){this.openItem=t,this._onOpen&&this._onOpen(t),t.object.open({camera:this.camera,renderer:this.renderer,onLinkClick:()=>this.closeOpenItem(),onShowcased:e=>this._onShowcased?.(e)})}_raycastTargets(){let t=Array.from(this.items.values()).map(n=>n.object),e=this.openItem?.object?.getOpenInteractables?.()??[];for(let n of e)t.includes(n)||t.push(n);return t}_classifyTopIntersect(t){if(!t.length)return{kind:"none",item:null};let e=t[0].object;if(this.openItem){let i=this.openItem.object;if((i.getOpenInteractables?.()??[]).includes(e))return{kind:"open-interactable",item:this.openItem};if(this.isChildOfItem(e,i))return{kind:"open-body",item:this.openItem}}let n=this.findItemFromMesh(e);return n?{kind:"closed",item:n}:{kind:"none",item:null}}_updateMouse(t){let e=this.renderer.domElement.getBoundingClientRect();this.mouse.x=(t.clientX-e.left)/e.width*2-1,this.mouse.y=-((t.clientY-e.top)/e.height)*2+1}onMouseMove(t){if(t.buttons!==0&&this._downPos&&Math.hypot(t.clientX-this._downPos.x,t.clientY-this._downPos.y)>to.DRAG_THRESHOLD_PX&&(this._dragging=!0),this._dragging){this.hoveredItem&&(this.hoveredItem.object.setHovered(!1),this.hoveredItem=null),this.renderer.domElement.style.cursor="default";return}this._updateMouse(t),this.raycaster.setFromCamera(this.mouse,this.camera);let e=this.raycaster.intersectObjects(this._raycastTargets(),!0),{kind:n,item:i}=this._classifyTopIntersect(e),r=n==="closed"?i:null;this.hoveredItem!==r&&(this.hoveredItem&&this.hoveredItem.object.setHovered(!1),r&&r.object.setHovered(!0),this.hoveredItem=r);let o=n==="closed"||n==="open-interactable"||n==="open-body"&&i.standalone;this.renderer.domElement.style.cursor=o?"pointer":"default"}onClick(t){let e=this._downPos;if(this._downPos=null,e&&Math.hypot(t.clientX-e.x,t.clientY-e.y)>to.DRAG_THRESHOLD_PX)return;this._updateMouse(t),this.raycaster.setFromCamera(this.mouse,this.camera);let n=this.raycaster.intersectObjects(this._raycastTargets(),!0),{kind:i,item:r}=this._classifyTopIntersect(n);if(i==="open-body"||i==="open-interactable"){i==="open-body"&&r.standalone&&this.closeOpenItem();return}if(i==="none"){this.closeOpenItem();return}if(r.link){tl(t)?el(r.link,r.linkPrompt):window.open(r.link,"_blank","noopener,noreferrer"),this.closeOpenItem();return}this.closeOpenItem(()=>this.openItemEntry(r))}setupEventListeners(){this.renderer.domElement.addEventListener("mousemove",t=>this.onMouseMove(t)),this.renderer.domElement.addEventListener("mousedown",t=>{this._downPos={x:t.clientX,y:t.clientY}}),this.renderer.domElement.addEventListener("click",t=>this.onClick(t)),window.addEventListener("mouseup",()=>{this._dragging=!1}),document.addEventListener("keydown",t=>{t.key==="Escape"&&this.closeOpenItem()})}findItemFromMesh(t){for(let e of this.items.values())if(this.isChildOfItem(t,e.object))return e;return null}isChildOfItem(t,e){let n=t;for(;n;){if(n===e)return!0;n=n.parent}return!1}};var _l=[],tu=!1;function lm(s){_l.push(s),!tu&&(tu=!0,requestAnimationFrame(()=>setTimeout(cm,0)))}function cm(){let s=performance.now();do try{_l.shift()()}catch(t){console.error(t)}while(_l.length&&performance.now()-s<6);_l.length?setTimeout(cm,0):tu=!1}var hm=[{id:"gr8667460467",title:"On Bullshit",author:"Harry G. Frankfurt",coverImgSrc:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1726601299l/385._SY75_.jpg",coverImgSrcFull:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1726601299l/385.jpg",rating:4,genres:["language","philosophy"],dateAdded:"2026-06-07 21:09:51",review:"",reviewUrl:"https://www.goodreads.com/review/show/8667460467",bookUrl:"https://www.goodreads.com/book/show/385.On_Bullshit",authorUrl:"https://www.goodreads.com/author/show/219.Harry_G_Frankfurt"},{id:"gr8667373918",title:"If Anyone Builds It, Everyone Dies: Why Superhuman AI Would Kill Us All",author:"Eliezer Yudkowsky",coverImgSrc:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1751650717l/228646231._SY75_.jpg",coverImgSrcFull:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1751650717l/228646231.jpg",rating:4,genres:["artificial-intelligence","book-club-suited"],dateAdded:"2026-06-07 20:39:16",review:"",reviewUrl:"https://www.goodreads.com/review/show/8667373918",bookUrl:"https://www.goodreads.com/book/show/228646231-if-anyone-builds-it-everyone-dies",authorUrl:"https://www.goodreads.com/author/show/4533716.Eliezer_Yudkowsky"},{id:"gr8634711495",title:"Hamas: The Quest for Power",author:"Beverley Milton-Edwards",coverImgSrc:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1718697429l/205409665._SY75_.jpg",coverImgSrcFull:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1718697429l/205409665.jpg",rating:2,genres:["politics","religion","true-story"],dateAdded:"2026-05-27 02:02:28",review:"",reviewUrl:"https://www.goodreads.com/review/show/8634711495",bookUrl:"https://www.goodreads.com/book/show/205409665-hamas",authorUrl:"https://www.goodreads.com/author/show/115645.Beverley_Milton_Edwards"},{id:"gr2482666573",title:"The Sparrow",author:"Mary Doria Russell",coverImgSrc:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1230829367l/334176._SY75_.jpg",coverImgSrcFull:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1230829367l/334176.jpg",rating:4,genres:["sci-fi","religion","language"],dateAdded:"2026-05-25 04:26:54",review:"",reviewUrl:"https://www.goodreads.com/review/show/2482666573",bookUrl:"https://www.goodreads.com/book/show/334176.The_Sparrow",authorUrl:"https://www.goodreads.com/author/show/4007.Mary_Doria_Russell"},{id:"gr8629225594",title:"Letters to a Young Poet",author:"Rainer Maria Rilke",coverImgSrc:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1321994947l/46199._SY75_.jpg",coverImgSrcFull:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1321994947l/46199.jpg",rating:3,genres:["self-improvement","book-club-suited","inspirational"],dateAdded:"2026-05-25 04:17:12",review:"",reviewUrl:"https://www.goodreads.com/review/show/8629225594",bookUrl:"https://www.goodreads.com/book/show/46199.Letters_to_a_Young_Poet",authorUrl:"https://www.goodreads.com/author/show/7906.Rainer_Maria_Rilke"},{id:"gr8629219659",title:"What Is Life?: Evolution as Computation",author:"Blaise Aguera y Arcas",coverImgSrc:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1736390670l/222531818._SX50_.jpg",coverImgSrcFull:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1736390670l/222531818.jpg",rating:3,genres:["artificial-intelligence","computer-science","neuroscience","paradigm-shifting","science"],dateAdded:"2026-05-25 04:14:54",review:"",reviewUrl:"https://www.goodreads.com/review/show/8629219659",bookUrl:"https://www.goodreads.com/book/show/222531818-what-is-life",authorUrl:"https://www.goodreads.com/author/show/30815663.Blaise_Aguera_y_Arcas"},{id:"gr8629216010",title:"Understanding Beliefs",author:"Nils J. Nilsson",coverImgSrc:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1400839146l/21977917._SX50_.jpg",coverImgSrcFull:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1400839146l/21977917.jpg",rating:2,genres:["philosophy","psychology"],dateAdded:"2026-05-25 04:12:10",review:"",reviewUrl:"https://www.goodreads.com/review/show/8629216010",bookUrl:"https://www.goodreads.com/book/show/21977917-understanding-beliefs",authorUrl:"https://www.goodreads.com/author/show/48031.Nils_J_Nilsson"},{id:"gr8629212565",title:"Still the Mind: An Introduction to Meditation",author:"Alan W. Watts",coverImgSrc:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1388284898l/60548._SX50_.jpg",coverImgSrcFull:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1388284898l/60548.jpg",rating:5,genres:["philosophy","self-improvement"],dateAdded:"2026-05-25 04:10:24",review:"",reviewUrl:"https://www.goodreads.com/review/show/8629212565",bookUrl:"https://www.goodreads.com/book/show/60548.Still_the_Mind",authorUrl:"https://www.goodreads.com/author/show/1501668.Alan_W_Watts"}];var xl=class{constructor(){this.sceneManager=new ml,this.interactionManager=new gl(this.sceneManager.camera,this.sceneManager.renderer,{onOpen:t=>{t.standalone||(this.sceneManager.cameraController.snapToDefault(),this.sceneManager.cameraController.lockCamera())},onShowcased:t=>{this.sceneManager.cameraController.focusOpenItem(t)},onCloseStart:t=>{t.standalone||this.sceneManager.cameraController.unfocusAndFlyToDefault()}}),this.sceneManager.interactionManager=this.interactionManager,this.shelfRun=new rl,this.shelfRun.objects.forEach(t=>this.sceneManager.add(t)),this.shelves=this.shelfRun.shelves,this.floorLamp=new ll,this.sceneManager.add(this.floorLamp),this.floorHatch=new cl,this.sceneManager.add(this.floorHatch),this.interactionManager.registerItem("floorHatch",this.floorHatch,{standalone:!0}),this.items=new Map}createBook(t,e){let n=new ja(t,e);return this.sceneManager.add(n),this.interactionManager.registerItem(t,n,{title:e.content??t,modalInfo:e.modalInfo??null,color:e.color,link:e.link??null}),this.items.set(t,{object:n}),lm(()=>{n.parent&&n.paintPages().forEach(i=>this.sceneManager.renderer.initTexture(i))}),n}addBooksFromConfig(t,e){this._placements={},this._refLabels={};let n=new Set;for(let[i,r]of Object.entries(e)){let o=this.shelves.get(i);if(o)for(let[a,l]of Object.entries(r.sections??{})){let c=parseInt(a),h=null;if(l.label&&(h=new hl(l.label,o),this.sceneManager.add(h.mesh)),l.ref){this._placements[l.ref]={shelfId:i,section:c},h&&(this._refLabels[l.ref]=h);continue}let u=[];for(let d of l.items??[]){let f=null;for(let _ of Object.values(t))if(d in _){f=_[d];break}f&&u.push(this.createBook(d,f))}u.length>0&&(o.registerGroup({id:`${i}:${a}`,order:c,width:Es.sectionWidth(u),place:d=>{o.positionBooks(u,d),h?.setCenterX(d)}}),n.add(o))}}n.forEach(i=>i.layout())}placementFor(t){return this._placements?.[t]??null}addContactCard(t){let e=new sl("contact",t),{shelfId:n,section:i}=this.placementFor("contact"),{shelfAngle:r}=t.placement,o=this.shelves.get(n),a=o.y+Qt.SHELF_THICKNESS/2;e.position.set(0,a,0),e.rotation.y=r,e.initialY=a,e.initialZ=0,e.initialRotationY=r,o.registerGroup({id:"contact",order:i,width:Cn.WIDTH,place:l=>{e.position.x=l,e.initialX=l}}),o.layout(),this.sceneManager.add(e),this.interactionManager.registerItem("contact",e,{title:"Contact Info",modalInfo:t.modalInfo??null,color:t.color}),this.items.set("contact",{object:e})}addBlogNotebook(t){let e=new nl("blog",t);e.setContext(this.sceneManager.camera,this.sceneManager.renderer);let{shelfId:n,section:i}=this.placementFor("blog"),{flowReserve:r}=t.placement,o=this.shelves.get(n);e.applyPlacement(t.placement,{shelfSurfaceY:o.y+Qt.SHELF_THICKNESS/2,supportX:-(Qt.WIDTH/2-Kt.END_INSET),backEdgeZ:-Qt.DEPTH/2}),o.registerGroup({id:"blog",order:i,width:r,anchored:!0,reserveSide:"left",place:()=>{}}),o.layout(),this.sceneManager.add(e),this.interactionManager.registerItem("blog",e,{title:"Blog",link:t.link??null,linkPrompt:t.linkPrompt,color:t.color}),this.items.set("blog",{object:e})}addBookReviews(t){this._goodreadsConfig=t,this._goodreadsPlacement=this.placementFor("goodreads"),this._reviewReads=hm,this._reviewBooks=this._buildReviewBooks(this._reviewReads,t),this._refreshReviews(t)}_hashColor(t){let e=Object.values(he),n=0;for(let i=0;i<t.length;i++)n=n*31+t.charCodeAt(i)|0;return e[Math.abs(n)%e.length]}_buildReviewBooks(t,e){let{shelfId:n,section:i}=this._goodreadsPlacement,r=this.shelves.get(n);if(!r)return[];let o=t.map(l=>this.createBook(l.id,{color:this._hashColor(l.title),content:l.title,modalInfo:{kind:"review",author:l.author,rating:l.rating,genres:l.genres,dateAdded:l.dateAdded,review:l.review,coverImgSrc:l.coverImgSrc,coverImgSrcFull:l.coverImgSrcFull,reviewUrl:l.reviewUrl,bookUrl:l.bookUrl,authorUrl:l.authorUrl}})),a=this._refLabels?.goodreads??null;return r.registerGroup({id:"goodreads",order:i,width:Es.sectionWidth(o),place:l=>{r.positionBooks(o,l),a?.setCenterX(l)}}),r.layout(),o}async _refreshReviews(t){let e;try{e=await wf(t)}catch(i){console.warn("[goodreads] live refresh failed \u2014 keeping snapshot",i);return}if(!e.length)return;let n=i=>i.map(r=>`${r.title}|${r.rating}|${r.dateAdded}|${r.review?1:0}`).join("~");n(e)!==n(this._reviewReads)&&this._swapReviewBooks(e,t)}_swapReviewBooks(t,e){let n=this.shelves.get(this._goodreadsPlacement.shelfId);for(let r of this._reviewBooks)this.interactionManager.unregisterItem(r.bookId),this.items.delete(r.bookId),n?.removeBook(r.bookId),this._fadeBook(r,1,0,()=>this.sceneManager.remove(r));this._reviewReads=t;let i=this._buildReviewBooks(t,e);i.forEach(r=>this._fadeBook(r,0,1)),this._reviewBooks=i}_fadeBook(t,e,n,i){let r=Object.values(t.materials);r.forEach(a=>{a.transparent=!0,a.opacity=e});let o={o:e};de.to(o,{o:n,duration:.5,ease:"power2.inOut",onUpdate:()=>r.forEach(a=>{a.opacity=o.o}),onComplete:i})}animate(){this.sceneManager.animate()}};var um={A:{sections:{1:{ref:"blog"},2:{label:"RECENT READS",ref:"goodreads"}}},B:{sections:{2:{label:"CODING PROJECTS",items:["audiobookmarks","aitools","gdrivesync","xldefgen","macromap","farsicheatsheets"]},4:{label:"SKILLS",items:["skillsA","skillsB","skillsC","skillsD"]}}},C:{sections:{1:{label:"EDUCATION",items:["bachelors","masters"]},3:{label:"EMPLOYMENT",items:["translate","montco","aei","msu1","msu2","inventives","syera","ruck","castle"]},4:{ref:"contact"}}}},yo={education:{bachelors:{id:"bachelors",height:8,thickness:3,color:he.brown,content:"B.S. Chemical Engineering & German",modalInfo:{kind:"education",logoSrc:"assets/images/Wyoming_Athletics_logo.svg",logoAlt:"Wyoming Logo",degree:"Bachelor of Science in German, Chemical Engineering, Engineering Honors",university:"University of Wyoming: Laramie, WY",gpa:"3.68",graduationDate:"Graduated May 2018",projects:["Carbon capture and storage (CCS) innovative cost recovery","Anti-cancer drug delivery methods"]}},masters:{id:"masters",height:8,color:he.red,content:"M.S. Computational Linguistics",modalInfo:{kind:"education",logoSrc:"assets/images/hawk-logo-color-2.svg",logoAlt:"Montclair Logo",logoScale:1.25,degree:"Master of Science in Computational Linguistics",university:"Montclair State University: Montclair, NJ",gpa:"3.97",graduationDate:"Graduated May 2022",projects:["Cross-lingual definition modeling without bilingual corpora","Farsi NLP Tools"]}}},skills:{skillsA:{id:"skillsA",color:he.gray,content:"Programming Languages",modalInfo:{kind:"skills",groups:[{label:"Primary",items:["Python","TypeScript / JavaScript","SQL","Bash"]},{label:"Also used",items:["MATLAB","VBA"]}]}},skillsB:{id:"skillsB",color:he.purple,content:"Tools & Frameworks",modalInfo:{kind:"skills",columns:2,groups:[{label:"AI / ML",items:["LangChain","LangGraph","LangSmith","Hugging Face","PyTorch","scikit-learn"]},{label:"Retrieval & Data",items:["FAISS","Pinecone","PostgreSQL","Redis","MongoDB"]},{label:"Web",items:["React","Node.js","Next.js"]},{label:"Infrastructure",items:["AWS","Azure","Docker","Git","GitHub Actions (CI/CD)"]}]}},skillsC:{id:"skillsC",color:he.blue,content:"\u0632\u0628\u0627\u0646\u200C\u0647\u0627",modalInfo:{kind:"skills",title:"Languages",groups:[{label:"",items:["English \u2014 Native","German \u2014 Fluent","Spanish \u2014 Working","Persian (Farsi) \u2014 Limited","Egyptian Arabic \u2014 Basic"]}]}},skillsD:{id:"skillsD",color:he.yellowGreen,content:"Other Skills",modalInfo:{kind:"skills",groups:[{label:"Beyond code",items:["Technical lecturing","Technical writing & documentation","Prompt engineering & LLM evaluation","CAD drafting (AutoCAD)","German\u2013English translation"]}]}}},experience:{translate:{id:"translate",color:he.yellow,content:"Freelance Translation",modalInfo:{kind:"experience",company:"Self-Employed",position:"Freelance German-English Translator",startDate:"December 2016",endDate:"June 2018",accomplishments:["Provided an array of services including audio translation, transcription, and software localization, as well as translating texts in the marketing, legal, and STEM disciplines. Projects included:","Localized a CAD software interface, ensuring user-friendly and culturally appropriate language.","Translated a body of legal documents for a county victim/witness assistance program.","Transcribed and translated sensitive German audio recordings for a legal case.","Provided German rewriting services for a marketing firm.","Rendered translation and editing services for an online media group."]}},montco:{id:"montco",color:he.purple,content:"Montco Hunger Solutions",modalInfo:{kind:"experience",company:"Montco Hunger Solutions (a subsidiary of the Share Food Program)",position:"Program Assistant",startDate:"June 2018",endDate:"September 2018",accomplishments:["Managed a county-wide distribution of supplemental food to disadvantaged populations, ensuring quality control and timely deliveries.","Tracked invoices, scheduled food distribution, and handled box truck deliveries.","Provided training and mentoring to the food cupboard and shelter staff, also monitoring adherence to procedural standards.","Administered contracts, facilitated client enrollment, managed data collection, and maintained accurate records.","Assisted the development of promotional materials to support program engagement."]}},aei:{id:"aei",color:he.gray,content:"AEI",modalInfo:{kind:"experience",company:"AEI Consultants",position:"Staff Engineer",startDate:"September 2018",endDate:"May 2022",accomplishments:["Directed hundreds of environmental investigations and remediation projects across residential, commercial, and industrial properties, concluding each with a technical report for clientele.","Expertly crafted precise, scaled CAD figures encompassing site layouts, isoconcentration maps, as well as detailed cross-sectional illustrations of geology and contaminant distributions.","Automated the creation of conditional, format-specific contaminant reporting tables using Excel VBA."]}},msu1:{id:"msu1",color:he.red,content:"MSU",modalInfo:{kind:"experience",company:"Montclair State University",position:"Graduate Research Assistant",startDate:"September 2021",endDate:"June 2022",accomplishments:["Independently pioneered a research initiative in zero-shot cross-lingual definition generation utilizing deep learning techniques.","Appointed as a Teaching Assistant for APLN 550 (Computational Linguistics), providing support through tutoring and assignment grading.","Entrusted with full instructional duties for half of the semester, led the graduate course during the professor's leave of absence with success."]}},msu2:{id:"msu2",color:he.red,content:"MSU",modalInfo:{kind:"experience",company:"Montclair State University",position:"Adjunct Lecturer",startDate:"August 2022",endDate:"December 2022",accomplishments:["Developed and taught LNGN 445, a beginner-friendly course in Natural Language Processing, with a significant emphasis on Python programming to reinforce theoretical knowledge with practical skills.","Crafted a syllabus that integrates Python coding from the ground up, enabling students with little or no programming experience to master foundational NLP techniques."]}},inventives:{id:"inventives",color:he.yellowGreen,content:"Inventives",modalInfo:{kind:"experience",company:"Inventives",position:"Artificial Intelligence Developer",startDate:"June 2022",endDate:"January 2024",accomplishments:["Engineering lead for medical record analysis product, designing the system, backend API, and innovative document analysis methods.","Developed a performant spore counting software for an international biological firm, employing computer vision to identify and enumerate spores in large images, drastically boosting research efficiency.","Optimized a Retrieval-Augmented Generation (RAG) system enabling LLM responses to incorporate information from client databases.","Advanced voice synthesis technology for a digital alter ego platform, enabling user-customizable pronunciations and enriching voice realism.","Architected and built a robust file storage and retrieval system, engineered for use in diverse applications.","Designed bespoke machine learning classifiers with high precision, fostering intelligent document organization.","Instituted comprehensive AI model performance evaluation frameworks as well as tools for gauging live performance and reliability of outputs.","Revolutionized client workflows by automating complex browser tasks using Selenium, effectively eliminating hours of tedium.","Engineered a sophisticated, clean frontend application to serve as a file explorer and search tool for a client's private database.","Diligently maintained production-level codebases for both backend and frontend infrastructures, ensuring excellent user experience."]}},syera:{id:"syera",color:he.blue,content:"Syera",modalInfo:{kind:"experience",company:"Syera",position:"Founding Software Engineer",startDate:"January 2024",endDate:"November 2024",accomplishments:["Architected an end-to-end ML pipeline for medical record processing, including OCR, record segmentation, classification, extraction, and timeline generation.","Built a chunked LLM orchestration system enabling classification and extraction over arbitrarily large documents (100+ pages).","Implemented multi-stage confidence scoring and LLM-based arbitration for ambiguous predictions, producing auditable outputs with reasoning traces.","Designed hybrid extraction approaches: regex-based date detection followed by LLM correction and significance labeling, balancing deterministic extraction with generative refinement for timeline event detection.","Led technical architecture as founding engineer on a 3-person dev team."]}},ruck:{id:"ruck",color:he.green,content:"Ruck",modalInfo:{kind:"experience",company:"Ruck",position:"Software Engineer",startDate:"November 2024",endDate:"April 2026",accomplishments:["Built and maintained a multi-stage LLM pipeline for inventory processing, combining OCR, deterministic parsing, structured extraction, and generative enrichment.","Designed automated vendor onboarding with AI-assisted inventory ingestion, reducing onboarding from 2-3 days to 1-2 hours for 10-2,000+ SKUs.","Led architecture and deployment of a unified v2 platform consolidating 3 web apps and 1 mobile app onto shared backend infrastructure, eliminating data sync issues and supporting ~200 vendors processing 200+ orders monthly in production."]}},castle:{id:"castle",color:he.tan,content:"Castle Biosciences",modalInfo:{kind:"experience",company:"Castle Biosciences",position:"AI Engineer",startDate:"April 2026",endDate:"Present",accomplishments:["Designing and deploying generative AI and agentic automation systems to streamline internal workflows and support decision-making across the organization.","Establishing AI governance best practices and guardrails for responsible enterprise use.","Collaborating with cross-functional stakeholders to translate business needs into scalable AI solutions."]}}},projects:{audiobookmarks:{id:"audiobookmarks",color:he.blue,content:"AudioBookmarks",modalInfo:{kind:"project",tagline:"Turn audiobook bookmarks into searchable notes",tech:"Python \xB7 Playwright \xB7 OpenAI Whisper",repoUrl:"https://github.com/brandontwilde/audiobookmarks",highlights:["Drives Libby and Hoopla in the browser to capture the audio around each bookmark.","Transcribes the snippets with Whisper and selects the most relevant quote.","Saves the results as notes in an Obsidian vault."]}},aitools:{id:"aitools",color:he.green,content:"AI Tools",modalInfo:{kind:"project",tagline:"A unified toolkit for everyday AI tasks",tech:"Python \xB7 OpenAI \xB7 Anthropic \xB7 Google \xB7 Azure",repoUrl:"https://github.com/brandontwilde/ai-tools",highlights:["One interface for LLM prompting and chat across multiple providers.","Bundled tools for translation, image analysis and generation, transcription, and OCR.","Installable as a package with optional per-provider dependencies."]}},gdrivesync:{id:"gdrivesync",color:he.yellowGreen,content:"gdrive-sync",modalInfo:{kind:"project",tagline:"Keep a local folder in sync with Google Drive",tech:"Bash \xB7 rclone \xB7 systemd",repoUrl:"https://github.com/brandontwilde/gdrive-sync",highlights:["Mirrors a local directory to Google Drive via rclone whenever it changes.","Installs as a background systemd service with configurable sync delays."]}},xldefgen:{id:"xldefgen",color:he.red,content:"XLdefgen",modalInfo:{kind:"project",tagline:"Zero-shot cross-lingual definition generation",tech:"Python \xB7 PyTorch \xB7 mT5 \xB7 Hugging Face",repoUrl:"https://github.com/brandontwilde/XLdefgen",highlights:["Turns a small multilingual mT5 into a language-agnostic definition generator.","Produces English definitions for foreign-language terms with no bilingual training data.","Master's research project; the full paper is included in the repo."]}},macromap:{id:"macromap",color:he.purple,content:"Macro Map",modalInfo:{kind:"project",tagline:"Find foods that fit your remaining macros",tech:"JavaScript \xB7 Python \xB7 USDA FoodData Central",siteUrl:"https://brandontwilde.github.io/macro-map/",repoUrl:"https://github.com/brandontwilde/macro-map",highlights:["Plots foods on a protein / carbs / fat triangle to show what fits your remaining targets.","Picks amounts of two or three foods that together hit a target.","Supports custom foods loaded from JSON."]}},farsicheatsheets:{id:"farsicheatsheets",color:he.yellow,content:"Farsi Cheat Sheets",modalInfo:{kind:"project",tagline:"Reference charts for spoken Tehrani Persian",tech:"HTML \xB7 CSS \xB7 headless Chrome",siteUrl:"https://brandontwilde.github.io/farsi-cheat-sheets/",repoUrl:"https://github.com/brandontwilde/farsi-cheat-sheets",highlights:["Verb conjugation charts, vocabulary, and quick-reference sheets for colloquial Tehrani speech.","Notes the formal written form alongside each spoken one.","Printable PDF versions of every sheet."]}}},other:{blog:{id:"blog",color:he.green,link:"https://the.btw.so",linkPrompt:"Read the blog at the.btw.so?",hoverLabel:"Blog \xB7 the.btw.so",placement:{leanBack:-.62,swivel:.34,leanSide:.23,offsetFromSupport:2.575,offsetFromBack:4.2,flowReserve:13}},goodreads:{userId:"7208433",proxyBase:"https://api.rss2json.com/v1/api.json?rss_url="},contact:{id:"contact",color:he.white,placement:{shelfAngle:-.35},modalInfo:{name:"Brandon T Wilde",jobTitle1:"AI Engineer",jobTitle2:"Chemical Engineer",personalLogoSrc:"assets/images/wilde_ribbon_purple_sm_8.png",personalLogoAlt:"Personal Logo",emailSrc:"assets/images/email.png",linkedinUrl:"https://www.linkedin.com/in/brandon-wilde3/",linkedinText:"https://www.linkedin.com/in/brandon-wilde3/",githubUrl:"https://www.github.com/brandontwilde",githubText:"https://www.github.com/brandontwilde"}}}};function dm(){window.animParams=JSON.parse(JSON.stringify(ui)),window.animParams.open.coverAngle=ui.open.coverAngle;let s=pm();document.body.appendChild(s),document.addEventListener("keydown",t=>{t.key==="`"&&fm(s)})}function dM({label:s,min:t,max:e,step:n,value:i,fmt:r,onInput:o}){let a=document.createElement("div");a.style.cssText="margin-bottom:7px;";let l=document.createElement("div");l.style.cssText="display:flex;justify-content:space-between;";let c=document.createElement("span");c.textContent=s,c.style.color="#bbb";let h=document.createElement("span");h.style.cssText="color:#f0c060;min-width:48px;text-align:right;",h.textContent=r(i),l.appendChild(c),l.appendChild(h);let u=document.createElement("input");return u.type="range",u.min=t,u.max=e,u.step=n,u.value=i,u.style.cssText="width:100%;margin-top:2px;accent-color:#f0c060;",u.addEventListener("input",()=>{let d=parseFloat(u.value);h.textContent=r(d),o(d)}),a.appendChild(l),a.appendChild(u),a}function fm(s){let t=s.querySelector("#anim-panel-body");t.style.display=t.style.display==="none"?"block":"none"}function pm(){let s=document.createElement("div");s.id="anim-debug-panel",s.style.cssText=["position:fixed","top:12px","right:12px","background:rgba(15,15,20,0.88)","color:#e8e4dc","padding:10px 14px 12px","border-radius:8px","font:12px/1.5 monospace","z-index:99999","min-width:240px","box-shadow:0 4px 18px rgba(0,0,0,0.5)","backdrop-filter:blur(4px)"].join(";");let t=document.createElement("div");t.style.cssText="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;";let e=document.createElement("span");e.textContent="\u2699 Animation Controls",e.style.cssText="font-weight:bold;letter-spacing:0.04em;";let n=document.createElement("button");n.textContent="\u25BE",n.title="Toggle (`)",n.style.cssText="background:none;border:none;color:#aaa;cursor:pointer;font-size:14px;padding:0 2px;",n.onclick=()=>fm(s),t.appendChild(e),t.appendChild(n),s.appendChild(t);let i=document.createElement("div");i.id="anim-panel-body",i.style.display="none",s.appendChild(i),[{label:"Open duration (s)",path:["open","duration"],min:.1,max:4,step:.05,fmt:a=>a.toFixed(2)+"s"},{label:"Close duration (s)",path:["close","duration"],min:.1,max:4,step:.05,fmt:a=>a.toFixed(2)+"s"},{label:"Open delay (s)",path:["close","openDelay"],min:0,max:4,step:.05,fmt:a=>a.toFixed(2)+"s"},{label:"Pull-out (zOut)",path:["open","zOut"],min:1,max:200,step:1,fmt:a=>a.toFixed(0)},{label:"Arc curvature (in)",path:["open","pullOffDist"],min:0,max:60,step:.5,fmt:a=>a.toFixed(1)},{label:"Move duration (\xD7)",path:["open","moveMult"],min:.2,max:3,step:.05,fmt:a=>a.toFixed(2)+"\xD7"},{label:"Center Y",path:["open","showcaseY"],min:-30,max:30,step:.5,fmt:a=>a.toFixed(1)},{label:"Cover angle (\xB0)",path:["open","coverAngle"],min:45,max:175,step:1,get:a=>Math.round(Math.abs(a.open.coverAngle)*180/Math.PI),set:(a,l)=>{a.open.coverAngle=-(l*Math.PI/180)},fmt:a=>a+"\xB0"},{label:"Hover duration (s)",path:["hover","duration"],min:.05,max:1,step:.05,fmt:a=>a.toFixed(2)+"s"},{label:"Hover Z offset",path:["hover","zOffset"],min:0,max:6,step:.1,fmt:a=>a.toFixed(1)}].forEach(a=>{let l=window.animParams;i.appendChild(dM({...a,value:a.get?a.get(l):fM(l,a.path),onInput:c=>{a.set?a.set(window.animParams,c):pM(window.animParams,a.path,c)}}))});let o=document.createElement("button");return o.textContent="Reset to defaults",o.style.cssText=["margin-top:8px","width:100%","padding:4px 0","background:#2a2a35","border:1px solid #444","border-radius:4px","color:#ccc","cursor:pointer","font:11px monospace"].join(";"),o.onclick=()=>{window.animParams=JSON.parse(JSON.stringify(ui)),window.animParams.open.coverAngle=ui.open.coverAngle,i.remove(),s.remove();let a=pm();document.body.appendChild(a),a.querySelector("#anim-panel-body").style.display="block"},i.appendChild(o),s}function fM(s,t){return t.reduce((e,n)=>e[n],s)}function pM(s,t,e){let n=t[t.length-1],i=t.slice(0,-1).reduce((r,o)=>r[o],s);i[n]=e}var Ms="http://www.w3.org/2000/svg",mM=0,gM=()=>"ontouchstart"in window||navigator.maxTouchPoints>0,mm=()=>window.matchMedia?.("(pointer: fine)").matches??!0;function gm(){let s=df,t=document.createElement("div");t.id="nav-hints",t.style.cssText=["position:fixed",ym(s.CORNER,s.MARGIN_PX),`background:${s.BG}`,`color:${s.TEXT}`,"padding:12px 14px","border-radius:10px",'font:13px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',"z-index:9998","max-width:230px","box-shadow:0 6px 22px rgba(0,0,0,0.45)","backdrop-filter:blur(5px)","user-select:none","transition:opacity 0.25s ease"].join(";"),t.appendChild(_M(s)),t.appendChild(xM(s)),t.style.display="none";let e=EM(s),n=0;function i(){e.style.display="none",t.style.display="block",n=Date.now()}function r(){t.style.display="none",e.style.display="flex"}e.onmouseenter=i,e.onclick=i,t.onmouseleave=r,t.onclick=()=>{Date.now()-n>250&&r()},document.body.appendChild(t),document.body.appendChild(e)}function _M(s){let t=document.createElement("div");t.style.cssText="margin-bottom:9px;";let e=document.createElement("span");return e.textContent="Navigation",e.style.cssText="font-weight:600;letter-spacing:0.03em;",t.appendChild(e),t}function xM(s){let t=[_m,[["left",[["Left-drag","orbit"],["Left-click","open"]]],["right",[["Right-drag","pan"]]],["wheel",[["Scroll","zoom"]]]]],e=[xm,[["one",[["One finger","pan"],["Tap","open"]]],["two",[["Two-finger drag","orbit"],["Pinch","zoom"]]]]],n=[];mm()&&n.push(t),gM()&&n.push(e),n.length||n.push(t);let i=document.createElement("div");i.style.cssText="display:flex;flex-direction:column;gap:9px;";for(let[r,o]of n)for(let[a,l]of o)i.appendChild(yM(a,l,s,r));return i}function yM(s,t,e,n){let i=document.createElement("div");i.style.cssText="display:flex;align-items:center;gap:10px;";let r=n(s,e);r.style.flex="0 0 auto",i.appendChild(r);let o=document.createElement("div");o.style.cssText="display:flex;flex-direction:column;gap:1px;";for(let[a,l]of t)o.appendChild(vM(a,l,e));return i.appendChild(o),i}function vM(s,t,e){let n=document.createElement("span"),i=document.createElement("span");i.textContent=s,i.style.cssText=`color:${e.ACCENT};font-weight:600;`;let r=document.createElement("span");return r.textContent=` \u2014 ${t}`,r.style.color=e.TEXT,n.append(i,r),n}function _m(s,t,e=1){let r=document.createElementNS(Ms,"svg");r.setAttribute("width",22*e),r.setAttribute("height",34*e),r.setAttribute("viewBox","0 0 22 34");let o=2,a=1,l=18,c=32,h=9,u=a+c/2,d=o+l/2,f=`mouse-clip-${mM++}`,_=document.createElementNS(Ms,"defs"),g=document.createElementNS(Ms,"clipPath");if(g.setAttribute("id",f),g.appendChild(yr(o,a,l,c,h)),_.appendChild(g),r.appendChild(_),s==="left"||s==="right"){let x=SM(s==="left"?o:d,a,l/2,c/2-2,t.ACCENT);x.setAttribute("clip-path",`url(#${f})`),r.appendChild(x)}let m=yr(o,a,l,c,h);m.setAttribute("fill","none"),m.setAttribute("stroke",t.TEXT),m.setAttribute("stroke-width","1.5"),r.appendChild(m),r.appendChild(MM(d,a,d,u,t.TEXT,1));let p=yr(d-1.5,a+4,3,6,1.5);return p.setAttribute("fill",s==="wheel"?t.ACCENT:t.TEXT),r.appendChild(p),r}function xm(s,t,e=1){let r=document.createElementNS(Ms,"svg");r.setAttribute("width",24*e),r.setAttribute("height",34*e),r.setAttribute("viewBox","0 0 24 34");let o=s==="two"?2:1,a=s!=="none",l=t.TEXT,c="1.5",h=(_,g)=>(_.setAttribute("fill",g),_.setAttribute("stroke",l),_.setAttribute("stroke-width",c),r.appendChild(_),_);h(yr(5,14,14,16,4),"none"),h(yr(2.5,18,3.5,6.5,1.75),"none").setAttribute("transform","rotate(-22 4 21)");let u=3.2,d=1.6,f=15;return[8,11.4,14.8,18.2].forEach((_,g)=>{let m=g<o,p=m?4:11,y=m&&a?t.ACCENT:"none",x=h(yr(_-u/2,p,u,f-p,d),y);g===1&&m&&x.setAttribute("transform",`rotate(11 ${_} ${f})`)}),r}function EM(s){let t=document.createElement("button");return t.id="nav-hints-pill",t.title="How to navigate",t.style.cssText=["position:fixed",ym(s.CORNER,s.MARGIN_PX),`background:${s.BG}`,"width:40px","height:40px","border-radius:50%","border:none","cursor:pointer","display:flex","align-items:center","justify-content:center","box-shadow:0 6px 22px rgba(0,0,0,0.45)","backdrop-filter:blur(5px)","z-index:9998","padding:0"].join(";"),t.appendChild((mm()?_m:xm)("none",s,.62)),t}function yr(s,t,e,n,i){let r=document.createElementNS(Ms,"rect");return r.setAttribute("x",s),r.setAttribute("y",t),r.setAttribute("width",e),r.setAttribute("height",n),r.setAttribute("rx",i),r.setAttribute("ry",i),r}function SM(s,t,e,n,i){let r=document.createElementNS(Ms,"rect");return r.setAttribute("x",s),r.setAttribute("y",t),r.setAttribute("width",e),r.setAttribute("height",n),r.setAttribute("fill",i),r}function MM(s,t,e,n,i,r){let o=document.createElementNS(Ms,"line");return o.setAttribute("x1",s),o.setAttribute("y1",t),o.setAttribute("x2",e),o.setAttribute("y2",n),o.setAttribute("stroke",i),o.setAttribute("stroke-width",r),o}function ym(s,t){let[e,n]=s.split("-");return`${e}:${t}px;${n}:${t}px`}var TM=["localhost","127.0.0.1",""].includes(window.location.hostname);TM&&dm();gm();var vo=new xl;vo.addBooksFromConfig(yo,um);vo.addBookReviews(yo.other.goodreads);vo.addContactCard(yo.other.contact);vo.addBlogNotebook(yo.other.blog);vo.animate();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.12.5
   * https://gsap.com
   *
   * @license Copyright 2008-2024, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license or for
   * Club GSAP members, the agreement issued with that membership.
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.12.5
   * https://gsap.com
   *
   * Copyright 2008-2024, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license or for
   * Club GSAP members, the agreement issued with that membership.
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
//# sourceMappingURL=main-4B4PMT74.js.map
