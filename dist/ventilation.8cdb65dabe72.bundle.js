(()=>{var ud=document.querySelector("#offline-status"),qs=i=>{ud&&(ud.textContent=i)},fm=location.protocol==="file:"||window.BATTERY_PORTABLE===!0;if(fm)document.body.classList.add("offline-file"),qs("Offline copy \xB7 all 3D assets included");else{let i=()=>{navigator.onLine||qs("Offline \xB7 using saved 3D assets")};if(window.addEventListener("offline",i),window.addEventListener("online",()=>qs("Online \xB7 offline assets remain saved")),"serviceWorker"in navigator&&window.isSecureContext){let e=!1,t=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{t&&!e&&(e=!0,location.reload())}),navigator.serviceWorker.addEventListener("message",n=>{n.data?.type==="OFFLINE_READY"&&qs(navigator.onLine?"Ready for offline use on this device":"Offline \xB7 using saved 3D assets")}),navigator.serviceWorker.register("./sw.js").then(async n=>{(await navigator.serviceWorker.ready).active?.postMessage({type:"CHECK_OFFLINE"}),n.addEventListener("updatefound",()=>{let r=n.installing;r?.addEventListener("statechange",()=>{r.state==="activated"&&r.postMessage({type:"CHECK_OFFLINE"})})})}).catch(()=>qs("Use the downloadable copy for offline access"))}else qs("Download the offline copy to use without internet")}var dd=()=>document.documentElement.style.setProperty("--ui",Math.max(1,Math.min(innerWidth/1920,innerHeight/1080)).toFixed(3));dd();addEventListener("resize",dd);function fd(i,{worldPerPx:e,apply:t,baseDrag:n=null,min:s=1,max:r=4}){let o={z:1,px:0,py:0},a=()=>{let R=i.getBoundingClientRect();return[R.left+R.width/2,R.top+R.height/2]};function l(R,S,E){if(R=Math.min(r,Math.max(s,R)),Math.abs(R-o.z)<1e-4)return;let[I,w]=a(),M=e();o.px+=(S-I)*M*(1-o.z/R),o.py+=(E-w)*M*(1-o.z/R),o.z=R,o.z===1&&(o.px=0,o.py=0),t(),g()}let c=()=>{o.z=1,o.px=0,o.py=0,t(),g()},u=document.createElement("style");u.textContent=`.zoom-ctl{position:fixed;right:18px;bottom:18px;z-index:40;display:flex;flex-direction:column;gap:8px}
.zoom-ctl button{width:clamp(48px,3.2vw,72px);height:clamp(48px,3.2vw,72px);border-radius:14px;border:0;background:linear-gradient(180deg,#1b5574,#0d2536);color:#fff;font:800 clamp(22px,1.5vw,34px)/1 Arial,sans-serif;box-shadow:0 6px 18px #0b2a3d55;cursor:pointer;touch-action:manipulation}
.zoom-ctl button:active{transform:scale(.94)}.zoom-ctl button:disabled{opacity:.4}
.zoom-ctl .zl{font:800 clamp(11px,.7vw,15px)/1 Arial,sans-serif;color:#0d2536;background:#ffffffe6;border:1px solid #cfdde7;border-radius:10px;padding:6px 0;text-align:center}`,document.head.append(u);let h=document.createElement("div");h.className="zoom-ctl",h.setAttribute("role","group"),h.setAttribute("aria-label","Zoom"),h.innerHTML='<button type="button" data-z="in" aria-label="Zoom in">+</button><div class="zl">100%</div><button type="button" data-z="out" aria-label="Zoom out">\u2212</button><button type="button" data-z="reset" aria-label="Reset zoom">\u27F2</button>',document.body.append(h);let d=h.querySelector(".zl"),f=h.querySelector("[data-z=in]"),m=h.querySelector("[data-z=out]"),x=h.querySelector("[data-z=reset]");function g(){d.textContent=Math.round(o.z*100)+"%",f.disabled=o.z>=r,m.disabled=x.disabled=o.z<=s,i.style.cursor=o.z>1?"grab":""}h.addEventListener("click",R=>{let S=R.target.dataset?.z;if(!S)return;let[E,I]=a();S==="in"?l(o.z*1.4,E,I):S==="out"?l(o.z/1.4,E,I):c()}),g(),i.addEventListener("wheel",R=>{(R.ctrlKey||R.metaKey)&&(R.preventDefault(),R.stopPropagation(),l(o.z*Math.exp(-R.deltaY*.0025),R.clientX,R.clientY))},{passive:!1}),i.style.touchAction="none";let p=new Map,_=null,y=null;i.addEventListener("pointerdown",R=>{if(i.setPointerCapture?.(R.pointerId),p.set(R.pointerId,[R.clientX,R.clientY]),p.size===2){let[S,E]=[...p.values()];_={d:Math.hypot(S[0]-E[0],S[1]-E[1]),z:o.z},y=null}else p.size===1&&(y={x:R.clientX,y:R.clientY})}),i.addEventListener("pointermove",R=>{if(p.has(R.pointerId)){if(p.set(R.pointerId,[R.clientX,R.clientY]),_&&p.size>=2){let[S,E]=[...p.values()],I=Math.hypot(S[0]-E[0],S[1]-E[1]);_.d>0&&l(_.z*I/_.d,(S[0]+E[0])/2,(S[1]+E[1])/2);return}if(y){let S=R.clientX-y.x,E=R.clientY-y.y;if(y.x=R.clientX,y.y=R.clientY,o.z>1){let I=e();o.px-=S*I,o.py-=E*I,t(),i.style.cursor="grabbing"}else n&&n(S)}}});let v=R=>{p.delete(R.pointerId),p.size<2&&(_=null),p.size||(y=null,g())};return i.addEventListener("pointerup",v),i.addEventListener("pointercancel",v),o}var pm=0,pd=1,mm=2;var kf=1,No=2,wi=3,si=0,bn=1,qt=2,Ji=0,$i=1,xo=2,md=3,gd=4,gm=5,As=100,xm=101,vm=102,ym=103,_m=104,bm=200,Mm=201,wm=202,Sm=203,Uc=204,Oc=205,Tm=206,Em=207,Am=208,Rm=209,Cm=210,Im=211,Pm=212,Lm=213,Dm=214,Fc=0,Bc=1,kc=2,yr=3,zc=4,Hc=5,Vc=6,Gc=7,Jh=0,Nm=1,Um=2,ji=0,Om=1,Fm=2,Bm=3,Uo=4,km=5,zm=6,Hm=7,xd="attached",Vm="detached",zf=300,_r=301,br=302,Wc=303,Xc=304,bl=306,ri=1e3,Ei=1001,vo=1002,ln=1003,$h=1004;var dr=1005;var _n=1006,uo=1007;var ii=1008;var Ci=1009,Hf=1010,Vf=1011,yo=1012,jh=1013,Cs=1014,Jn=1015,Oo=1016,Qh=1017,eu=1018,Mr=1020,Gf=35902,Wf=1021,Xf=1022,Nn=1023,qf=1024,Yf=1025,mr=1026,wr=1027,tu=1028,nu=1029,Zf=1030,iu=1031;var su=1033,Fa=33776,Ba=33777,ka=33778,za=33779,qc=35840,Yc=35841,Zc=35842,Kc=35843,Jc=36196,$c=37492,jc=37496,Qc=37808,eh=37809,th=37810,nh=37811,ih=37812,sh=37813,rh=37814,oh=37815,ah=37816,lh=37817,ch=37818,hh=37819,uh=37820,dh=37821,Ha=36492,fh=36494,ph=36495,Kf=36283,mh=36284,gh=36285,xh=36286;var Sr=2300,Tr=2301,jl=2302,vd=2400,yd=2401,_d=2402,Gm=2500;var Jf=0,Ml=1,Fo=2,Wm=3200,Xm=3201;var ru=0,qm=1,Zi="",Mt="srgb",dn="srgb-linear",wl="linear",Ct="srgb";var Ys=7680;var bd=519,Ym=512,Zm=513,Km=514,$f=515,Jm=516,$m=517,jm=518,Qm=519,vh=35044,Hn=35048;var Md="300 es",Ai=2e3,Va=2001,es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,gr=Math.PI/180,Er=180/Math.PI;function Un(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function ou(i,e){return(i%e+e)%e}function e0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function t0(i,e,t){return i!==e?(t-i)/(e-i):0}function fo(i,e,t){return(1-t)*i+t*e}function n0(i,e,t,n){return fo(i,e,1-Math.exp(-t*n))}function i0(i,e=1){return e-Math.abs(ou(i,e*2)-e)}function s0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function r0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function o0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function a0(i,e){return i+Math.random()*(e-i)}function l0(i){return i*(.5-Math.random())}function c0(i){i!==void 0&&(wd=i);let e=wd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h0(i){return i*gr}function u0(i){return i*Er}function d0(i){return(i&i-1)===0&&i!==0}function f0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function p0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function m0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sl={DEG2RAD:gr,RAD2DEG:Er,generateUUID:Un,clamp:Jt,euclideanModulo:ou,mapLinear:e0,inverseLerp:t0,lerp:fo,damp:n0,pingpong:i0,smoothstep:s0,smootherstep:r0,randInt:o0,randFloat:a0,randFloatSpread:l0,seededRandom:c0,degToRad:h0,radToDeg:u0,isPowerOfTwo:d0,ceilPowerOfTwo:f0,floorPowerOfTwo:p0,setQuaternionFromProperEuler:m0,normalize:Rt,denormalize:Kn},ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],_=s[1],y=s[4],v=s[7],R=s[2],S=s[5],E=s[8];return r[0]=o*x+a*_+l*R,r[3]=o*g+a*y+l*S,r[6]=o*p+a*v+l*E,r[1]=c*x+u*_+h*R,r[4]=c*g+u*y+h*S,r[7]=c*p+u*v+h*E,r[2]=d*x+f*_+m*R,r[5]=d*g+f*y+m*S,r[8]=d*p+f*v+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new lt;function jf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function g0(){let i=_o("canvas");return i.style.display="block",i}var Sd={};function co(i){i in Sd||(Sd[i]=!0,console.warn(i))}function x0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function v0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function y0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var dt={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ct&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ct&&(i.r=xr(i.r),i.g=xr(i.g),i.b=xr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?wl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Td=[.64,.33,.3,.6,.15,.06],Ed=[.2126,.7152,.0722],Ad=[.3127,.329],Rd=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[dn]:{primaries:Td,whitePoint:Ad,transfer:wl,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:Ed,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:Td,whitePoint:Ad,transfer:Ct,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:Ed,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}});var Zs,yh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Zs===void 0&&(Zs=_o("canvas")),Zs.width=e.width,Zs.height=e.height;let n=Zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_0=0,Ga=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b0=0,en=class i extends es{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=_n,o=ii,a=Nn,l=Ci,c=i.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Un(),this.name="",this.source=new Ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=zf;en.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(f+1)/2,R=(p+1)/2,S=(u+d)/4,E=(h+x)/4,I=(m+g)/4;return y>v&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=E/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=E/r,s=I/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_h=class extends es{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ga(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends _h{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wa=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bh=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),S=Math.atan2(R,p*_);g=Math.sin(g*S)/R,a=Math.sin(a*S)/R}let v=a*_;if(l=l*g+d*v,c=c*g+f*v,u=u*g+m*v,h=h*g+x*v,g===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new C,Id=new cn,xn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),na.subVectors(this.max,jr),Ks.subVectors(e.a,jr),Js.subVectors(e.b,jr),$s.subVectors(e.c,jr),Vi.subVectors(Js,Ks),Gi.subVectors($s,Js),_s.subVectors(Ks,$s);let t=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-_s.z,_s.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,_s.z,0,-_s.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-_s.y,_s.x,0];return!nc(t,Ks,Js,$s,na)||(t=[1,0,0,0,1,0,0,0,1],!nc(t,Ks,Js,$s,na))?!1:(ia.crossVectors(Vi,Gi),t=[ia.x,ia.y,ia.z],nc(t,Ks,Js,$s,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},xi=[new C,new C,new C,new C,new C,new C,new C,new C],qn=new C,ta=new xn,Ks=new C,Js=new C,$s=new C,Vi=new C,Gi=new C,_s=new C,jr=new C,na=new C,ia=new C,bs=new C;function nc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),c=t.dot(bs),u=n.dot(bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var M0=new xn,Qr=new C,ic=new C,En=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):M0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(ic)),this.expandByPoint(Qr.copy(e.center).sub(ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new C,sc=new C,sa=new C,Wi=new C,rc=new C,ra=new C,oc=new C,Ar=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sc.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(sa),a=Wi.dot(this.direction),l=-Wi.dot(sa),c=Wi.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sc).addScaledVector(sa,d),f}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){rc.subVectors(t,e),ra.subVectors(n,e),oc.crossVectors(rc,ra);let o=this.direction.dot(oc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);let l=a*this.direction.dot(ra.crossVectors(Wi,ra));if(l<0)return null;let c=a*this.direction.dot(rc.cross(Wi));if(c<0||l+c>o)return null;let u=-a*Wi.dot(oc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,g)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(w0,e,S0)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Xi.crossVectors(n,Sn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Xi.crossVectors(n,Sn)),Xi.normalize(),oa.crossVectors(Sn,Xi),s[0]=Xi.x,s[4]=oa.x,s[8]=Sn.x,s[1]=Xi.y,s[5]=oa.y,s[9]=Sn.y,s[2]=Xi.z,s[6]=oa.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],y=n[7],v=n[11],R=n[15],S=s[0],E=s[4],I=s[8],w=s[12],M=s[1],L=s[5],V=s[9],O=s[13],G=s[2],re=s[6],J=s[10],he=s[14],ee=s[3],me=s[7],Me=s[11],Le=s[15];return r[0]=o*S+a*M+l*G+c*ee,r[4]=o*E+a*L+l*re+c*me,r[8]=o*I+a*V+l*J+c*Me,r[12]=o*w+a*O+l*he+c*Le,r[1]=u*S+h*M+d*G+f*ee,r[5]=u*E+h*L+d*re+f*me,r[9]=u*I+h*V+d*J+f*Me,r[13]=u*w+h*O+d*he+f*Le,r[2]=m*S+x*M+g*G+p*ee,r[6]=m*E+x*L+g*re+p*me,r[10]=m*I+x*V+g*J+p*Me,r[14]=m*w+x*O+g*he+p*Le,r[3]=_*S+y*M+v*G+R*ee,r[7]=_*E+y*L+v*re+R*me,r[11]=_*I+y*V+v*J+R*Me,r[15]=_*w+y*O+v*he+R*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=h*g*c-x*d*c+x*l*f-a*g*f-h*l*p+a*d*p,y=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,v=u*x*c-m*h*c+m*a*f-o*x*f-u*a*p+o*h*p,R=m*h*l-u*x*l-m*a*d+o*x*d+u*a*g-o*h*g,S=t*_+n*y+s*v+r*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=_*E,e[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*p-n*d*p)*E,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*E,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*E,e[4]=y*E,e[5]=(u*g*r-m*d*r+m*s*f-t*g*f-u*s*p+t*d*p)*E,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*E,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*E,e[8]=v*E,e[9]=(m*h*r-u*x*r-m*n*f+t*x*f+u*n*p-t*h*p)*E,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*E,e[12]=R*E,e[13]=(u*x*s-m*h*s+m*n*d-t*x*d-u*n*g+t*h*g)*E,e[14]=(m*a*s-o*x*s-m*n*l+t*x*l+o*n*g-t*a*g)*E,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,_=l*c,y=l*u,v=l*h,R=n.x,S=n.y,E=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+v)*R,s[2]=(m-y)*R,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+y)*E,s[9]=(g-_)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),a=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yn.copy(this);let c=1/r,u=1/o,h=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,t.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ai){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),f,m;if(a===Ai)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Va)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ai){let l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(o-r),d=(t+e)*c,f=(n+s)*u,m,x;if(a===Ai)m=(o+r)*h,x=-2*h;else if(a===Va)m=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},js=new C,Yn=new je,w0=new C(0,0,0),S0=new C(1,1,1),Xi=new C,oa=new C,Sn=new C,Pd=new je,Ld=new cn,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T0=0,Dd=new C,Qs=new cn,yi=new je,aa=new C,eo=new C,E0=new C,A0=new cn,Nd=new C(1,0,0),Ud=new C(0,1,0),Od=new C(0,0,1),Fd={type:"added"},R0={type:"removed"},er={type:"childadded",child:null},ac={type:"childremoved",child:null},It=class i extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new $n,n=new cn,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new lt}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Ud,e)}rotateZ(e){return this.rotateOnAxis(Od,e)}translateOnAxis(e,t){return Dd.copy(e).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Ud,e)}translateZ(e){return this.translateOnAxis(Od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(eo,aa,this.up):yi.lookAt(aa,eo,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(yi),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fd),er.child=e,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fd),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,E0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,A0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};It.DEFAULT_UP=new C(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new C,_i=new C,lc=new C,bi=new C,tr=new C,nr=new C,Bd=new C,cc=new C,hc=new C,uc=new C,dc=new xt,fc=new xt,pc=new xt,Ti=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),_i.subVectors(n,t),lc.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(_i),l=Zn.dot(lc),c=_i.dot(_i),u=_i.dot(lc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return dc.setScalar(0),fc.setScalar(0),pc.setScalar(0),dc.fromBufferAttribute(e,t),fc.fromBufferAttribute(e,n),pc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(dc,r.x),o.addScaledVector(fc,r.y),o.addScaledVector(pc,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),_i.subVectors(e,t),Zn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Zn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;tr.subVectors(s,n),nr.subVectors(r,n),cc.subVectors(e,n);let l=tr.dot(cc),c=nr.dot(cc);if(l<=0&&c<=0)return t.copy(n);hc.subVectors(e,s);let u=tr.dot(hc),h=nr.dot(hc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(tr,o);uc.subVectors(e,r);let f=tr.dot(uc),m=nr.dot(uc);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(nr,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Bd.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(Bd,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(tr,o).addScaledVector(nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},la={h:0,s:0,l:0};function mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=ou(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=mc(o,r,e+1/3),this.g=mc(o,r,e),this.b=mc(o,r,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=Qf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return dt.fromWorkingColorSpace(an.copy(this),e),Math.round(Jt(an.r*255,0,255))*65536+Math.round(Jt(an.g*255,0,255))*256+Math.round(Jt(an.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Mt){dt.fromWorkingColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(la);let n=fo(qi.h,la.h,t),s=fo(qi.s,la.s,t),r=fo(qi.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ce;Ce.NAMES=Qf;var C0=0,hn=class extends es{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Un(),this.name="",this.blending=$i,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Oc,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uc&&(n.blendSrc=this.blendSrc),this.blendDst!==Oc&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mt=class extends hn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new C,ca=new ae,ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vh&&(e.usage=this.usage),e}};var qa=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ya=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},I0=0,Dn=new je,gc=new It,ir=new C,Tn=new xn,to=new xn,Qt=new C,ft=class i extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jf(e)?Ya:qa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Tn.min,to.min),Tn.expandByPoint(Qt),Qt.addVectors(Tn.max,to.max),Tn.expandByPoint(Qt)):(Tn.expandByPoint(to.min),Tn.expandByPoint(to.max))}Tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qt.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(e,c),Qt.add(ir)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new C,l[I]=new C;let c=new C,u=new C,h=new C,d=new ae,f=new ae,m=new ae,x=new C,g=new C;function p(I,w,M){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(L),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(L),a[I].add(x),a[w].add(x),a[M].add(x),l[I].add(g),l[w].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,w=_.length;I<w;++I){let M=_[I],L=M.start,V=M.count;for(let O=L,G=L+V;O<G;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new C,v=new C,R=new C,S=new C;function E(I){R.fromBufferAttribute(s,I),S.copy(R);let w=a[I];y.copy(w),y.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(S,w);let L=v.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,w=_.length;I<w;++I){let M=_[I],L=M.start,V=M.count;for(let O=L,G=L+V;O<G;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,h=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new ht(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new je,Ms=new Ar,ha=new En,zd=new C,ua=new C,da=new C,fa=new C,xc=new C,pa=new C,Hd=new C,ma=new C,ge=class extends It{constructor(e=new ft,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(xc.fromBufferAttribute(h,e),o?pa.addScaledVector(xc,u):pa.addScaledVector(xc.sub(t),u))}t.add(pa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(ha.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(ha,zd)===null||Ms.origin.distanceToSquared(zd)>(e.far-e.near)**2))&&(kd.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(kd),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,R=y;v<R;v+=3){let S=a.getX(v),E=a.getX(v+1),I=a.getX(v+2);s=ga(this,p,e,n,c,u,h,S,E,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=ga(this,o,e,n,c,u,h,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,R=y;v<R;v+=3){let S=v,E=v+1,I=v+2;s=ga(this,p,e,n,c,u,h,S,E,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,v=g+2;s=ga(this,o,e,n,c,u,h,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function P0(i,e,t,n,s,r,o,a){let l;if(e.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===si,a),l===null)return null;ma.copy(a),ma.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ma);return c<t.near||c>t.far?null:{distance:c,point:ma.clone(),object:i}}function ga(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ua),i.getVertexPosition(l,da),i.getVertexPosition(c,fa);let u=P0(i,e,t,n,ua,da,fa,Hd);if(u){let h=new C;Ti.getBarycoord(Hd,ua,da,fa,h),s&&(u.uv=Ti.getInterpolatedAttribute(s,a,l,c,h,new ae)),r&&(u.uv1=Ti.getInterpolatedAttribute(r,a,l,c,h,new ae)),o&&(u.normal=Ti.getInterpolatedAttribute(o,a,l,c,h,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};Ti.getNormal(ua,da,fa,d.normal),u.face=d,u.barycoord=h}return u}var st=class i extends ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2));function m(x,g,p,_,y,v,R,S,E,I,w){let M=v/E,L=R/I,V=v/2,O=R/2,G=S/2,re=E+1,J=I+1,he=0,ee=0,me=new C;for(let Me=0;Me<J;Me++){let Le=Me*L-O;for(let Xe=0;Xe<re;Xe++){let rt=Xe*M-V;me[x]=rt*_,me[g]=Le*y,me[p]=G,c.push(me.x,me.y,me.z),me[x]=0,me[g]=0,me[p]=S>0?1:-1,u.push(me.x,me.y,me.z),h.push(Xe/E),h.push(1-Me/I),he+=1}}for(let Me=0;Me<I;Me++)for(let Le=0;Le<E;Le++){let Xe=d+Le+re*Me,rt=d+Le+re*(Me+1),se=d+(Le+1)+re*(Me+1),le=d+(Le+1)+re*Me;l.push(Xe,rt,le),l.push(rt,se,le),ee+=6}a.addGroup(f,ee,w),f+=ee,d+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=Rr(i[t]);for(let s in n)e[s]=n[s]}return e}function L0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ep(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var D0={clone:Rr,merge:gn},N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends hn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Za=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new C,Vd=new ae,Gd=new ae,Xt=class extends Za{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Vd,Gd),t.subVectors(Gd,Vd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sr=-90,rr=1,Mh=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new Xt(sr,rr,e,t);r.layers=this.layers,this.add(r);let o=new Xt(sr,rr,e,t);o.layers=this.layers,this.add(o);let a=new Xt(sr,rr,e,t);a.layers=this.layers,this.add(a);let l=new Xt(sr,rr,e,t);l.layers=this.layers,this.add(l);let c=new Xt(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ka=class extends en{constructor(e,t,n,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:_r,super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wh=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ka(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new st(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Ji});r.uniforms.tEquirect.value=t;let o=new ge(s,r),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=_n),new Mh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},vc=new C,O0=new C,F0=new lt,Si=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vc.subVectors(n,t).cross(O0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||F0.getNormalMatrix(e),s=this.coplanarPoint(vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new En,xa=new C,bo=class{constructor(e=new Si,t=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],_=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,g-f,v-p).normalize(),n[1].setComponents(l+r,d+c,g+f,v+p).normalize(),n[2].setComponents(l+o,d+u,g+m,v+_).normalize(),n[3].setComponents(l-o,d-u,g-m,v-_).normalize(),n[4].setComponents(l-a,d-h,g-x,v-y).normalize(),t===Ai)n[5].setComponents(l+a,d+h,g+x,v+y).normalize();else if(t===Va)n[5].setComponents(a,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function B0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var un=class i extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let _=p*d-o;for(let y=0;y<c;y++){let v=y*h-r;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),R=_+1+c*(p+1),S=_+1+c*p;f.push(y,v,S),f.push(v,R,S)}this.setIndex(f),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},k0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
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
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,Fg=`struct PhysicalMaterial {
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
}`,Bg=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,qx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ev=`#define LAMBERT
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
}`,tv=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,rv=`#define NORMAL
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
}`,ov=`#define PHONG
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
}`,av=`#define PHONG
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
}`,lv=`#define STANDARD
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
}`,cv=`#define STANDARD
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
}`,hv=`#define TOON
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
}`,uv=`#define TOON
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
}`,dv=`uniform float size;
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:k0,alphahash_pars_fragment:z0,alphamap_fragment:H0,alphamap_pars_fragment:V0,alphatest_fragment:G0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:q0,batching_pars_vertex:Y0,batching_vertex:Z0,begin_vertex:K0,beginnormal_vertex:J0,bsdfs:$0,iridescence_fragment:j0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:eg,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:og,color_vertex:ag,common:lg,cube_uv_reflection_fragment:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:ug,displacementmap_vertex:dg,emissivemap_fragment:fg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:xg,envmap_common_pars_fragment:vg,envmap_pars_fragment:yg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Pg,envmap_vertex:bg,fog_vertex:Mg,fog_pars_vertex:wg,fog_fragment:Sg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Ig,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:Og,lights_physical_pars_fragment:Fg,lights_fragment_begin:Bg,lights_fragment_maps:kg,lights_fragment_end:zg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:Zg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:$g,morphcolor_vertex:jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:ex,morphtarget_vertex:tx,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ox,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:dx,packing:fx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:bx,shadowmap_vertex:Mx,shadowmask_pars_fragment:wx,skinbase_vertex:Sx,skinning_pars_vertex:Tx,skinning_vertex:Ex,skinnormal_vertex:Ax,specularmap_fragment:Rx,specularmap_pars_fragment:Cx,tonemapping_fragment:Ix,tonemapping_pars_fragment:Px,transmission_fragment:Lx,transmission_pars_fragment:Dx,uv_pars_fragment:Nx,uv_pars_vertex:Ux,uv_vertex:Ox,worldpos_vertex:Fx,background_vert:Bx,background_frag:kx,backgroundCube_vert:zx,backgroundCube_frag:Hx,cube_vert:Vx,cube_frag:Gx,depth_vert:Wx,depth_frag:Xx,distanceRGBA_vert:qx,distanceRGBA_frag:Yx,equirect_vert:Zx,equirect_frag:Kx,linedashed_vert:Jx,linedashed_frag:$x,meshbasic_vert:jx,meshbasic_frag:Qx,meshlambert_vert:ev,meshlambert_frag:tv,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:ov,meshphong_frag:av,meshphysical_vert:lv,meshphysical_frag:cv,meshtoon_vert:hv,meshtoon_frag:uv,points_vert:dv,points_frag:fv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:xv},Ne={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ni={basic:{uniforms:gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:gn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:gn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:gn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:gn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:gn([Ne.points,Ne.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:gn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:gn([Ne.common,Ne.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:gn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:gn([Ne.sprite,Ne.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:gn([Ne.common,Ne.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:gn([Ne.lights,Ne.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ni.physical={uniforms:gn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var va={r:0,b:0,g:0},Ss=new $n,vv=new je;function yv(i,e,t,n,s,r,o){let a=new Ce(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,v=m(_);v===null?p(a,l):v&&v.isColor&&(p(v,1),y=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){let v=m(y);v&&(v.isCubeTexture||v.mapping===bl)?(u===void 0&&(u=new ge(new st(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Rr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ss.copy(y.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(vv.makeRotationFromEuler(Ss)),u.material.toneMapped=dt.getTransfer(v.colorSpace)!==Ct,(h!==v||d!==v.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ge(new un(2,2),new Yt({name:"BackgroundMaterial",uniforms:Rr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=dt.getTransfer(v.colorSpace)!==Ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(va,ep(i)),n.buffers.color.setClear(va.r,va.g,va.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g}}function _v(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,L,V,O,G){let re=!1,J=h(O,V,L);r!==J&&(r=J,c(r.object)),re=f(M,O,V,G),re&&m(M,O,V,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,v(M,L,V,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,L,V){let O=V.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let re=G[L.id];re===void 0&&(re={},G[L.id]=re);let J=re[O];return J===void 0&&(J=d(l()),re[O]=J),J}function d(M){let L=[],V=[],O=[];for(let G=0;G<t;G++)L[G]=0,V[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,L,V,O){let G=r.attributes,re=L.attributes,J=0,he=V.getAttributes();for(let ee in he)if(he[ee].location>=0){let Me=G[ee],Le=re[ee];if(Le===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(Le=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(Le=M.instanceColor)),Me===void 0||Me.attribute!==Le||Le&&Me.data!==Le.data)return!0;J++}return r.attributesNum!==J||r.index!==O}function m(M,L,V,O){let G={},re=L.attributes,J=0,he=V.getAttributes();for(let ee in he)if(he[ee].location>=0){let Me=re[ee];Me===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(Me=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(Me=M.instanceColor));let Le={};Le.attribute=Me,Me&&Me.data&&(Le.data=Me.data),G[ee]=Le,J++}r.attributes=G,r.attributesNum=J,r.index=O}function x(){let M=r.newAttributes;for(let L=0,V=M.length;L<V;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){let V=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;V[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),G[M]!==L&&(i.vertexAttribDivisor(M,L),G[M]=L)}function _(){let M=r.newAttributes,L=r.enabledAttributes;for(let V=0,O=L.length;V<O;V++)L[V]!==M[V]&&(i.disableVertexAttribArray(V),L[V]=0)}function y(M,L,V,O,G,re,J){J===!0?i.vertexAttribIPointer(M,L,V,G,re):i.vertexAttribPointer(M,L,V,O,G,re)}function v(M,L,V,O){x();let G=O.attributes,re=V.getAttributes(),J=L.defaultAttributeValues;for(let he in re){let ee=re[he];if(ee.location>=0){let me=G[he];if(me===void 0&&(he==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),he==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),me!==void 0){let Me=me.normalized,Le=me.itemSize,Xe=e.get(me);if(Xe===void 0)continue;let rt=Xe.buffer,se=Xe.type,le=Xe.bytesPerElement,we=se===i.INT||se===i.UNSIGNED_INT||me.gpuType===jh;if(me.isInterleavedBufferAttribute){let fe=me.data,De=fe.stride,Se=me.offset;if(fe.isInstancedInterleavedBuffer){for(let Fe=0;Fe<ee.locationSize;Fe++)p(ee.location+Fe,fe.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Fe=0;Fe<ee.locationSize;Fe++)g(ee.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Fe=0;Fe<ee.locationSize;Fe++)y(ee.location+Fe,Le/ee.locationSize,se,Me,De*le,(Se+Le/ee.locationSize*Fe)*le,we)}else{if(me.isInstancedBufferAttribute){for(let fe=0;fe<ee.locationSize;fe++)p(ee.location+fe,me.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let fe=0;fe<ee.locationSize;fe++)g(ee.location+fe);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let fe=0;fe<ee.locationSize;fe++)y(ee.location+fe,Le/ee.locationSize,se,Me,Le*le,Le/ee.locationSize*fe*le,we)}}else if(J!==void 0){let Me=J[he];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(ee.location,Me);break;case 3:i.vertexAttrib3fv(ee.location,Me);break;case 4:i.vertexAttrib4fv(ee.location,Me);break;default:i.vertexAttrib1fv(ee.location,Me)}}}}_()}function R(){I();for(let M in n){let L=n[M];for(let V in L){let O=L[V];for(let G in O)u(O[G].object),delete O[G];delete L[V]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let V in L){let O=L[V];for(let G in O)u(O[G].object),delete O[G];delete L[V]}delete n[M.id]}function E(M){for(let L in n){let V=n[L];if(V[M.id]===void 0)continue;let O=V[M.id];for(let G in O)u(O[G].object),delete O[G];delete V[M.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function bv(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Nn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===Oo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ci&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Jn&&!I)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:S}}function wv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Si,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,y=_*4,v=p.clippingState||null;l.value=v,v=u(m,d,y,f);for(let R=0;R!==y;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(h[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Sv(i){let e=new WeakMap;function t(o,a){return a===Wc?o.mapping=_r:a===Xc&&(o.mapping=br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wc||a===Xc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wh(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ts=class extends Za{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fr=4,Wd=[.125,.215,.35,.446,.526,.582],Rs=20,yc=new ts,Xd=new Ce,_c=null,bc=0,Mc=0,wc=!1,Es=(1+Math.sqrt(5))/2,or=1/Es,qd=[new C(-Es,or,0),new C(Es,or,0),new C(-or,0,Es),new C(or,0,Es),new C(0,Es,-or),new C(0,Es,or),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],ns=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){_c=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_c,bc,Mc),this._renderer.xr.enabled=wc,e.scissorTest=!1,ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_c=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Oo,format:Nn,colorSpace:dn,depthBuffer:!1},s=Yd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tv(r)),this._blurMaterial=Ev(r,e,t)}return s}_compileMaterial(e){let t=new ge(this._lodPlanes[0],e);this._renderer.compile(t,yc)}_sceneToCubeUV(e,t,n,s){let a=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Xd),u.toneMapping=ji,u.autoClear=!1;let f=new mt({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),m=new ge(new st,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(Xd),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;ya(s,_*y,p>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===_r||e.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ya(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,yc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qd[(s-r-1)%qd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ge(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Rs-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Rs;g>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Rs}`);let p=[],_=0;for(let E=0;E<Rs;++E){let I=E/x,w=Math.exp(-I*I/2);p.push(w),E===0?_+=w:E<g&&(_+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let v=this._sizeLods[s],R=3*v*(s>y-fr?s-y+fr:0),S=4*(this._cubeSize-v);ya(t,R,S,3*v,2*v),l.setRenderTarget(t),l.render(h,yc)}};function Tv(i){let e=[],t=[],n=[],s=i,r=i-fr+1+Wd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-fr?l=Wd[o-i+fr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let S=0;S<f;S++){let E=S%3*2/3-1,I=S>2?0:-1,w=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];_.set(w,x*m*S),y.set(d,g*m*S);let M=[S,S,S,S,S,S];v.set(M,p*m*S)}let R=new ft;R.setAttribute("position",new ht(_,x)),R.setAttribute("uv",new ht(y,g)),R.setAttribute("faceIndex",new ht(v,p)),e.push(R),s>fr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yd(i,e,t){let n=new Ii(i,e,t);return n.texture.mapping=bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ev(i,e,t){let n=new Float32Array(Rs),s=new C(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:au(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Zd(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:au(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Kd(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function au(){return`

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
	`}function Av(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wc||l===Xc,u=l===_r||l===br;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ns(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new ns(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Rv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&co("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cv(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let R=_[y+0],S=_[y+1],E=_[y+2];d.push(R,S,S,E,E,R)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let R=y+0,S=y+1,E=y+2;d.push(R,S,S,E,E,R)}}else return;let g=new(jf(d)?Ya:qa)(d,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Iv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Pv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lv(i,e,t){let n=new WeakMap,s=new xt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*R*4*h),E=new Wa(S,v,R,h);E.type=Jn,E.needsUpdate=!0;let I=y*4;for(let M=0;M<h;M++){let L=g[M],V=p[M],O=_[M],G=v*R*4*M;for(let re=0;re<L.count;re++){let J=re*I;f===!0&&(s.fromBufferAttribute(L,re),S[G+J+0]=s.x,S[G+J+1]=s.y,S[G+J+2]=s.z,S[G+J+3]=0),m===!0&&(s.fromBufferAttribute(V,re),S[G+J+4]=s.x,S[G+J+5]=s.y,S[G+J+6]=s.z,S[G+J+7]=0),x===!0&&(s.fromBufferAttribute(O,re),S[G+J+8]=s.x,S[G+J+9]=s.y,S[G+J+10]=s.z,S[G+J+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new ae(v,R)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Dv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ja=class extends en{constructor(e,t,n,s,r,o,a,l,c,u=mr){if(u!==mr&&u!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===mr&&(n=Cs),n===void 0&&u===wr&&(n=Mr),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},np=new en,Jd=new Ja(1,1),ip=new Wa,sp=new bh,rp=new Ka,$d=[],jd=[],Qd=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$d[s];if(r===void 0&&(r=new Float32Array(s),$d[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tl(i,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),jt(t,n)}}function kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;ef.set(n),i.uniformMatrix3fv(this.addr,!1,ef),jt(t,n)}}function zv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;Qd.set(n),i.uniformMatrix4fv(this.addr,!1,Qd),jt(t,n)}}function Hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jd.compareFunction=$f,r=Jd):r=np,t.setTexture2D(e||r,s)}function Jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sp,s)}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rp,s)}function jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ip,s)}function Qv(i){switch(i){case 5126:return Nv;case 35664:return Uv;case 35665:return Ov;case 35666:return Fv;case 35674:return Bv;case 35675:return kv;case 35676:return zv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return jv}}function ey(i,e){i.uniform1fv(this.addr,e)}function ty(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function ny(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function iy(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function sy(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ry(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function oy(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ay(i,e){i.uniform1iv(this.addr,e)}function ly(i,e){i.uniform2iv(this.addr,e)}function cy(i,e){i.uniform3iv(this.addr,e)}function hy(i,e){i.uniform4iv(this.addr,e)}function uy(i,e){i.uniform1uiv(this.addr,e)}function dy(i,e){i.uniform2uiv(this.addr,e)}function fy(i,e){i.uniform3uiv(this.addr,e)}function py(i,e){i.uniform4uiv(this.addr,e)}function my(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||np,r[o])}function gy(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sp,r[o])}function xy(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||rp,r[o])}function vy(i,e,t){let n=this.cache,s=e.length,r=Tl(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ip,r[o])}function yy(i){switch(i){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return vy}}var Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qv(t.type)}},Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yy(t.type)}},Eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function nf(i,e){i.seq.push(e),i.map[e.id]=e}function _y(i,e,t){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),o=Sc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nf(t,c===void 0?new Sh(a,i,e):new Th(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Eh(a),nf(t,h)),t=h}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);_y(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var by=37297,My=0;function wy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rf=new lt;function Sy(i){dt._getMatrix(rf,dt.workingColorSpace,i);let e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case wl:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function of(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+wy(i.getShaderSource(e),o)}else return s}function Ty(i,e){let t=Sy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ey(i,e){let t;switch(e){case Om:t="Linear";break;case Fm:t="Reinhard";break;case Bm:t="Cineon";break;case Uo:t="ACESFilmic";break;case zm:t="AgX";break;case Hm:t="Neutral";break;case km:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _a=new C;function Ay(){dt.getLuminanceCoefficients(_a);let i=_a.x.toFixed(4),e=_a.y.toFixed(4),t=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function Cy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Iy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ho(i){return i!==""}function af(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(Py,Dy)}var Ly=new Map;function Dy(i,e){let t=ct[e];if(t===void 0){let n=Ly.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}var Ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(i){return i.replace(Ny,Uy)}function Uy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Oy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===No?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function Fy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case br:e="ENVMAP_TYPE_CUBE";break;case bl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function By(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===br&&(e="ENVMAP_MODE_REFRACTION"),e}function ky(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jh:e="ENVMAP_BLENDING_MULTIPLY";break;case Nm:e="ENVMAP_BLENDING_MIX";break;case Um:e="ENVMAP_BLENDING_ADD";break}return e}function zy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Oy(t),c=Fy(t),u=By(t),h=ky(t),d=zy(t),f=Ry(t),m=Cy(r),x=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ho).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ho).join(`
`),p.length>0&&(p+=`
`)):(g=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),p=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?ct.tonemapping_pars_fragment:"",t.toneMapping!==ji?Ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Ty("linearToOutputTexel",t.outputColorSpace),Ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=Ah(o),o=af(o,t),o=lf(o,t),a=Ah(a),a=af(a,t),a=lf(a,t),o=cf(o),a=cf(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,v=_+p+a,R=sf(s,s.VERTEX_SHADER,y),S=sf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(L){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(R).trim(),G=s.getShaderInfoLog(S).trim(),re=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,S);else{let he=of(s,R,"vertex"),ee=of(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+he+`
`+ee)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(O===""||G==="")&&(J=!1);J&&(L.diagnostics={runnable:re,programLog:V,vertexShader:{log:O,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(R),s.deleteShader(S),I=new vr(s,x),w=Iy(s,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,by)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=My++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=S,this}var Vy=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=Vy++,this.code=e,this.usedTimes=0}};function Gy(i,e,t,n,s,r,o){let a=new Xa,l=new Rh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,L,V,O){let G=V.fog,re=O.geometry,J=w.isMeshStandardMaterial?V.environment:null,he=(w.isMeshStandardMaterial?t:e).get(w.envMap||J),ee=he&&he.mapping===bl?he.image.height:null,me=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let Me=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Le=Me!==void 0?Me.length:0,Xe=0;re.morphAttributes.position!==void 0&&(Xe=1),re.morphAttributes.normal!==void 0&&(Xe=2),re.morphAttributes.color!==void 0&&(Xe=3);let rt,se,le,we;if(me){let B=ni[me];rt=B.vertexShader,se=B.fragmentShader}else rt=w.vertexShader,se=w.fragmentShader,l.update(w),le=l.getVertexShaderID(w),we=l.getFragmentShaderID(w);let fe=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Se=O.isInstancedMesh===!0,Fe=O.isBatchedMesh===!0,$e=!!w.map,te=!!w.matcap,pe=!!he,P=!!w.aoMap,D=!!w.lightMap,U=!!w.bumpMap,ie=!!w.normalMap,W=!!w.displacementMap,Y=!!w.emissiveMap,oe=!!w.metalnessMap,A=!!w.roughnessMap,b=w.anisotropy>0,k=w.clearcoat>0,X=w.dispersion>0,$=w.iridescence>0,K=w.sheen>0,Ae=w.transmission>0,ve=b&&!!w.anisotropyMap,Te=k&&!!w.clearcoatMap,Ke=k&&!!w.clearcoatNormalMap,ue=k&&!!w.clearcoatRoughnessMap,Pe=$&&!!w.iridescenceMap,qe=$&&!!w.iridescenceThicknessMap,Ze=K&&!!w.sheenColorMap,Ue=K&&!!w.sheenRoughnessMap,ot=!!w.specularMap,et=!!w.specularColorMap,yt=!!w.specularIntensityMap,F=Ae&&!!w.transmissionMap,Ie=Ae&&!!w.thicknessMap,ne=!!w.gradientMap,ce=!!w.alphaMap,Re=w.alphaTest>0,N=!!w.alphaHash,Z=!!w.extensions,ye=ji;w.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Ee={shaderID:me,shaderType:w.type,shaderName:w.name,vertexShader:rt,fragmentShader:se,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:we,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Fe,batchingColor:Fe&&O._colorsTexture!==null,instancing:Se,instancingColor:Se&&O.instanceColor!==null,instancingMorph:Se&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:dn,alphaToCoverage:!!w.alphaToCoverage,map:$e,matcap:te,envMap:pe,envMapMode:pe&&he.mapping,envMapCubeUVHeight:ee,aoMap:P,lightMap:D,bumpMap:U,normalMap:ie,displacementMap:d&&W,emissiveMap:Y,normalMapObjectSpace:ie&&w.normalMapType===qm,normalMapTangentSpace:ie&&w.normalMapType===ru,metalnessMap:oe,roughnessMap:A,anisotropy:b,anisotropyMap:ve,clearcoat:k,clearcoatMap:Te,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ue,dispersion:X,iridescence:$,iridescenceMap:Pe,iridescenceThicknessMap:qe,sheen:K,sheenColorMap:Ze,sheenRoughnessMap:Ue,specularMap:ot,specularColorMap:et,specularIntensityMap:yt,transmission:Ae,transmissionMap:F,thicknessMap:Ie,gradientMap:ne,opaque:w.transparent===!1&&w.blending===$i&&w.alphaToCoverage===!1,alphaMap:ce,alphaTest:Re,alphaHash:N,combine:w.combine,mapUv:$e&&x(w.map.channel),aoMapUv:P&&x(w.aoMap.channel),lightMapUv:D&&x(w.lightMap.channel),bumpMapUv:U&&x(w.bumpMap.channel),normalMapUv:ie&&x(w.normalMap.channel),displacementMapUv:W&&x(w.displacementMap.channel),emissiveMapUv:Y&&x(w.emissiveMap.channel),metalnessMapUv:oe&&x(w.metalnessMap.channel),roughnessMapUv:A&&x(w.roughnessMap.channel),anisotropyMapUv:ve&&x(w.anisotropyMap.channel),clearcoatMapUv:Te&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&x(w.sheenRoughnessMap.channel),specularMapUv:ot&&x(w.specularMap.channel),specularColorMapUv:et&&x(w.specularColorMap.channel),specularIntensityMapUv:yt&&x(w.specularIntensityMap.channel),transmissionMapUv:F&&x(w.transmissionMap.channel),thicknessMapUv:Ie&&x(w.thicknessMap.channel),alphaMapUv:ce&&x(w.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(ie||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!re.attributes.uv&&($e||ce),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:De,skinning:O.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:$e&&w.map.isVideoTexture===!0&&dt.getTransfer(w.map.colorSpace)===Ct,decodeVideoTextureEmissive:Y&&w.emissiveMap.isVideoTexture===!0&&dt.getTransfer(w.emissiveMap.colorSpace)===Ct,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===qt,flipSided:w.side===bn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Z&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Z&&w.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(_(M,w),y(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=m[w.type],L;if(M){let V=ni[M];L=D0.clone(V.uniforms)}else L=w.uniforms;return L}function R(w,M){let L;for(let V=0,O=u.length;V<O;V++){let G=u[V];if(G.cacheKey===M){L=G,++L.usedTimes;break}}return L===void 0&&(L=new Hy(i,M,w,r),u.push(L)),L}function S(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function E(w){l.remove(w)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:I}}function Wy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function uf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function df(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,m,x,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Xy),n.length>1&&n.sort(d||uf),s.length>1&&s.sort(d||uf)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function qy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new df,i.set(n,[o])):s>=r.length?(o=new df,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ce};break;case"SpotLight":t={position:new C,direction:new C,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function Zy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ky=0;function Jy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $y(i){let e=new Yy,t=Zy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new je,o=new je;function a(c){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,R=0,S=0,E=0;c.sort(Jy);for(let w=0,M=c.length;w<M;w++){let L=c[w],V=L.color,O=L.intensity,G=L.distance,re=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=V.r*O,h+=V.g*O,d+=V.b*O;else if(L.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(L.sh.coefficients[J],O);E++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let he=L.shadow,ee=t.get(L);ee.shadowIntensity=he.intensity,ee.shadowBias=he.bias,ee.shadowNormalBias=he.normalBias,ee.shadowRadius=he.radius,ee.shadowMapSize=he.mapSize,n.directionalShadow[f]=ee,n.directionalShadowMap[f]=re,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=J,f++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(V).multiplyScalar(O),J.distance=G,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[x]=J;let he=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,he.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[x]=he.matrix,L.castShadow){let ee=t.get(L);ee.shadowIntensity=he.intensity,ee.shadowBias=he.bias,ee.shadowNormalBias=he.normalBias,ee.shadowRadius=he.radius,ee.shadowMapSize=he.mapSize,n.spotShadow[x]=ee,n.spotShadowMap[x]=re,v++}x++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(V).multiplyScalar(O),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=J,g++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let he=L.shadow,ee=t.get(L);ee.shadowIntensity=he.intensity,ee.shadowBias=he.bias,ee.shadowNormalBias=he.normalBias,ee.shadowRadius=he.radius,ee.shadowMapSize=he.mapSize,ee.shadowCameraNear=he.camera.near,ee.shadowCameraFar=he.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=re,n.pointShadowMatrix[m]=L.shadow.matrix,y++}n.point[m]=J,m++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(O),J.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[p]=J,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==_||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+R-S,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=_,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=E,n.version=Ky++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function ff(i){let e=new $y(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ff(i),e.set(s,[a])):r>=o.length?(a=new ff(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ih=class extends hn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ph=class extends hn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`;function t_(i,e,t){let n=new bo,s=new ae,r=new ae,o=new xt,a=new Ih({depthPacking:Xm}),l=new Ph,c={},u=t.maxTextureSize,h={[si]:bn,[bn]:si,[qt]:qt},d=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Qy,fragmentShader:e_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ft;m.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ge(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kf;let p=this.type;this.render=function(S,E,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ji),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=p!==wi&&this.type===wi,G=p===wi&&this.type!==wi;for(let re=0,J=S.length;re<J;re++){let he=S[re],ee=he.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let me=ee.getFrameExtents();if(s.multiply(me),r.copy(ee.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/me.x),s.x=r.x*me.x,ee.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/me.y),s.y=r.y*me.y,ee.mapSize.y=r.y)),ee.map===null||O===!0||G===!0){let Le=this.type!==wi?{minFilter:ln,magFilter:ln}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Ii(s.x,s.y,Le),ee.map.texture.name=he.name+".shadowMap",ee.camera.updateProjectionMatrix()}i.setRenderTarget(ee.map),i.clear();let Me=ee.getViewportCount();for(let Le=0;Le<Me;Le++){let Xe=ee.getViewport(Le);o.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),V.viewport(o),ee.updateMatrices(he,Le),n=ee.getFrustum(),v(E,I,ee.camera,he,this.type)}ee.isPointLightShadow!==!0&&this.type===wi&&_(ee,I),ee.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,M,L)};function _(S,E){let I=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ii(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,I,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,I,f,x,null)}function y(S,E,I,w){let M=null,L=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let V=M.uuid,O=E.uuid,G=c[V];G===void 0&&(G={},c[V]=G);let re=G[O];re===void 0&&(re=M.clone(),G[O]=re,E.addEventListener("dispose",R)),M=re}if(M.visible=E.visible,M.wireframe=E.wireframe,w===wi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=i.properties.get(M);V.light=I}return M}function v(S,E,I,w,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===wi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let O=e.update(S),G=S.material;if(Array.isArray(G)){let re=O.groups;for(let J=0,he=re.length;J<he;J++){let ee=re[J],me=G[ee.materialIndex];if(me&&me.visible){let Me=y(S,me,w,M);S.onBeforeShadow(i,S,E,I,O,Me,ee),i.renderBufferDirect(I,null,O,Me,S,ee),S.onAfterShadow(i,S,E,I,O,Me,ee)}}}else if(G.visible){let re=y(S,G,w,M);S.onBeforeShadow(i,S,E,I,O,re,null),i.renderBufferDirect(I,null,O,re,S,null),S.onAfterShadow(i,S,E,I,O,re,null)}}let V=S.children;for(let O=0,G=V.length;O<G;O++)v(V[O],E,I,w,M)}function R(S){S.target.removeEventListener("dispose",R);for(let I in c){let w=c[I],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var n_={[Fc]:Bc,[kc]:Vc,[zc]:Gc,[yr]:Hc,[Bc]:Fc,[Vc]:kc,[Gc]:zc,[Hc]:yr};function i_(i,e){function t(){let F=!1,Ie=new xt,ne=null,ce=new xt(0,0,0,0);return{setMask:function(Re){ne!==Re&&!F&&(i.colorMask(Re,Re,Re,Re),ne=Re)},setLocked:function(Re){F=Re},setClear:function(Re,N,Z,ye,Ee){Ee===!0&&(Re*=ye,N*=ye,Z*=ye),Ie.set(Re,N,Z,ye),ce.equals(Ie)===!1&&(i.clearColor(Re,N,Z,ye),ce.copy(Ie))},reset:function(){F=!1,ne=null,ce.set(-1,0,0,0)}}}function n(){let F=!1,Ie=!1,ne=null,ce=null,Re=null;return{setReversed:function(N){if(Ie!==N){let Z=e.get("EXT_clip_control");Ie?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT);let ye=Re;Re=null,this.setClear(ye)}Ie=N},getReversed:function(){return Ie},setTest:function(N){N?fe(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(N){ne!==N&&!F&&(i.depthMask(N),ne=N)},setFunc:function(N){if(Ie&&(N=n_[N]),ce!==N){switch(N){case Fc:i.depthFunc(i.NEVER);break;case Bc:i.depthFunc(i.ALWAYS);break;case kc:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case zc:i.depthFunc(i.EQUAL);break;case Hc:i.depthFunc(i.GEQUAL);break;case Vc:i.depthFunc(i.GREATER);break;case Gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=N}},setLocked:function(N){F=N},setClear:function(N){Re!==N&&(Ie&&(N=1-N),i.clearDepth(N),Re=N)},reset:function(){F=!1,ne=null,ce=null,Re=null,Ie=!1}}}function s(){let F=!1,Ie=null,ne=null,ce=null,Re=null,N=null,Z=null,ye=null,Ee=null;return{setTest:function(B){F||(B?fe(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(B){Ie!==B&&!F&&(i.stencilMask(B),Ie=B)},setFunc:function(B,de,_e){(ne!==B||ce!==de||Re!==_e)&&(i.stencilFunc(B,de,_e),ne=B,ce=de,Re=_e)},setOp:function(B,de,_e){(N!==B||Z!==de||ye!==_e)&&(i.stencilOp(B,de,_e),N=B,Z=de,ye=_e)},setLocked:function(B){F=B},setClear:function(B){Ee!==B&&(i.clearStencil(B),Ee=B)},reset:function(){F=!1,Ie=null,ne=null,ce=null,Re=null,N=null,Z=null,ye=null,Ee=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,R=null,S=null,E=new Ce(0,0,0),I=0,w=!1,M=null,L=null,V=null,O=null,G=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,he=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(ee)[1]),J=he>=1):ee.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),J=he>=2);let me=null,Me={},Le=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),rt=new xt().fromArray(Le),se=new xt().fromArray(Xe);function le(F,Ie,ne,ce){let Re=new Uint8Array(4),N=i.createTexture();i.bindTexture(F,N),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Z=0;Z<ne;Z++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(Ie+Z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return N}let we={};we[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(yr),U(!1),ie(pd),fe(i.CULL_FACE),P(Ji);function fe(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function De(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Se(F,Ie){return h[F]!==Ie?(i.bindFramebuffer(F,Ie),h[F]=Ie,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ie),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Fe(F,Ie){let ne=f,ce=!1;if(F){ne=d.get(Ie),ne===void 0&&(ne=[],d.set(Ie,ne));let Re=F.textures;if(ne.length!==Re.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let N=0,Z=Re.length;N<Z;N++)ne[N]=i.COLOR_ATTACHMENT0+N;ne.length=Re.length,ce=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ne)}function $e(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let te={[As]:i.FUNC_ADD,[xm]:i.FUNC_SUBTRACT,[vm]:i.FUNC_REVERSE_SUBTRACT};te[ym]=i.MIN,te[_m]=i.MAX;let pe={[bm]:i.ZERO,[Mm]:i.ONE,[wm]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[Cm]:i.SRC_ALPHA_SATURATE,[Am]:i.DST_COLOR,[Tm]:i.DST_ALPHA,[Sm]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[Rm]:i.ONE_MINUS_DST_COLOR,[Em]:i.ONE_MINUS_DST_ALPHA,[Im]:i.CONSTANT_COLOR,[Pm]:i.ONE_MINUS_CONSTANT_COLOR,[Lm]:i.CONSTANT_ALPHA,[Dm]:i.ONE_MINUS_CONSTANT_ALPHA};function P(F,Ie,ne,ce,Re,N,Z,ye,Ee,B){if(F===Ji){x===!0&&(De(i.BLEND),x=!1);return}if(x===!1&&(fe(i.BLEND),x=!0),F!==gm){if(F!==g||B!==w){if((p!==As||v!==As)&&(i.blendEquation(i.FUNC_ADD),p=As,v=As),B)switch(F){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xo:i.blendFunc(i.ONE,i.ONE);break;case md:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case md:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,y=null,R=null,S=null,E.set(0,0,0),I=0,g=F,w=B}return}Re=Re||Ie,N=N||ne,Z=Z||ce,(Ie!==p||Re!==v)&&(i.blendEquationSeparate(te[Ie],te[Re]),p=Ie,v=Re),(ne!==_||ce!==y||N!==R||Z!==S)&&(i.blendFuncSeparate(pe[ne],pe[ce],pe[N],pe[Z]),_=ne,y=ce,R=N,S=Z),(ye.equals(E)===!1||Ee!==I)&&(i.blendColor(ye.r,ye.g,ye.b,Ee),E.copy(ye),I=Ee),g=F,w=!1}function D(F,Ie){F.side===qt?De(i.CULL_FACE):fe(i.CULL_FACE);let ne=F.side===bn;Ie&&(ne=!ne),U(ne),F.blending===$i&&F.transparent===!1?P(Ji):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ce=F.stencilWrite;a.setTest(ce),ce&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Y(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function U(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function ie(F){F!==pm?(fe(i.CULL_FACE),F!==L&&(F===pd?i.cullFace(i.BACK):F===mm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),L=F}function W(F){F!==V&&(J&&i.lineWidth(F),V=F)}function Y(F,Ie,ne){F?(fe(i.POLYGON_OFFSET_FILL),(O!==Ie||G!==ne)&&(i.polygonOffset(Ie,ne),O=Ie,G=ne)):De(i.POLYGON_OFFSET_FILL)}function oe(F){F?fe(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function A(F){F===void 0&&(F=i.TEXTURE0+re-1),me!==F&&(i.activeTexture(F),me=F)}function b(F,Ie,ne){ne===void 0&&(me===null?ne=i.TEXTURE0+re-1:ne=me);let ce=Me[ne];ce===void 0&&(ce={type:void 0,texture:void 0},Me[ne]=ce),(ce.type!==F||ce.texture!==Ie)&&(me!==ne&&(i.activeTexture(ne),me=ne),i.bindTexture(F,Ie||we[F]),ce.type=F,ce.texture=Ie)}function k(){let F=Me[me];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ke(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qe(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ze(F){rt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),rt.copy(F))}function Ue(F){se.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),se.copy(F))}function ot(F,Ie){let ne=c.get(Ie);ne===void 0&&(ne=new WeakMap,c.set(Ie,ne));let ce=ne.get(F);ce===void 0&&(ce=i.getUniformBlockIndex(Ie,F.name),ne.set(F,ce))}function et(F,Ie){let ce=c.get(Ie).get(F);l.get(Ie)!==ce&&(i.uniformBlockBinding(Ie,ce,F.__bindingPointIndex),l.set(Ie,ce))}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},me=null,Me={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,R=null,S=null,E=new Ce(0,0,0),I=0,w=!1,M=null,L=null,V=null,O=null,G=null,rt.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:De,bindFramebuffer:Se,drawBuffers:Fe,useProgram:$e,setBlending:P,setMaterial:D,setFlipSided:U,setCullFace:ie,setLineWidth:W,setPolygonOffset:Y,setScissorTest:oe,activeTexture:A,bindTexture:b,unbindTexture:k,compressedTexImage2D:X,compressedTexImage3D:$,texImage2D:Pe,texImage3D:qe,updateUBOMapping:ot,uniformBlockBinding:et,texStorage2D:Ke,texStorage3D:ue,texSubImage2D:K,texSubImage3D:Ae,compressedTexSubImage2D:ve,compressedTexSubImage3D:Te,scissor:Ze,viewport:Ue,reset:yt}}function pf(i,e,t,n){let s=s_(n);switch(t){case Wf:return i*e;case qf:return i*e;case Yf:return i*e*2;case tu:return i*e/s.components*s.byteLength;case nu:return i*e/s.components*s.byteLength;case Zf:return i*e*2/s.components*s.byteLength;case iu:return i*e*2/s.components*s.byteLength;case Xf:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case su:return i*e*4/s.components*s.byteLength;case Fa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:case Kc:return Math.max(i,16)*Math.max(e,8)/4;case qc:case Zc:return Math.max(i,8)*Math.max(e,8)/2;case Jc:case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ch:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ha:case fh:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kf:case mh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gh:case xh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s_(i){switch(i){case Ci:case Hf:return{byteLength:1,components:1};case yo:case Vf:case Oo:return{byteLength:2,components:1};case Qh:case eu:return{byteLength:2,components:4};case Cs:case jh:case Jn:return{byteLength:4,components:1};case Gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function r_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return f?new OffscreenCanvas(A,b):_o("canvas")}function x(A,b,k){let X=1,$=oe(A);if(($.width>k||$.height>k)&&(X=k/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(X*$.width),Ae=Math.floor(X*$.height);h===void 0&&(h=m(K,Ae));let ve=b?m(K,Ae):h;return ve.width=K,ve.height=Ae,ve.getContext("2d").drawImage(A,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+K+"x"+Ae+")."),ve}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,b,k,X,$=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=b;if(b===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),b===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),b===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){let Ae=$?wl:dt.getTransfer(X);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=Ae===Ct?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(A,b){let k;return A?b===null||b===Cs||b===Mr?k=i.DEPTH24_STENCIL8:b===Jn?k=i.DEPTH32F_STENCIL8:b===yo&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Cs||b===Mr?k=i.DEPTH_COMPONENT24:b===Jn?k=i.DEPTH_COMPONENT32F:b===yo&&(k=i.DEPTH_COMPONENT16),k}function R(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==ln&&A.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function S(A){let b=A.target;b.removeEventListener("dispose",S),I(b),b.isVideoTexture&&u.delete(b)}function E(A){let b=A.target;b.removeEventListener("dispose",E),M(b)}function I(A){let b=n.get(A);if(b.__webglInit===void 0)return;let k=A.source,X=d.get(k);if(X){let $=X[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(A),Object.keys(X).length===0&&d.delete(k)}n.remove(A)}function w(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let k=A.source,X=d.get(k);delete X[b.__cacheKey],o.memory.textures--}function M(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(b.__webglFramebuffer[X]))for(let $=0;$<b.__webglFramebuffer[X].length;$++)i.deleteFramebuffer(b.__webglFramebuffer[X][$]);else i.deleteFramebuffer(b.__webglFramebuffer[X]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[X])}else{if(Array.isArray(b.__webglFramebuffer))for(let X=0;X<b.__webglFramebuffer.length;X++)i.deleteFramebuffer(b.__webglFramebuffer[X]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let X=0;X<b.__webglColorRenderbuffer.length;X++)b.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[X]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=A.textures;for(let X=0,$=k.length;X<$;X++){let K=n.get(k[X]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(k[X])}n.remove(A)}let L=0;function V(){L=0}function O(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function G(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function re(A,b){let k=n.get(A);if(A.isVideoTexture&&W(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){let X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(k,A,b);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function J(A,b){let k=n.get(A);if(A.version>0&&k.__version!==A.version){se(k,A,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function he(A,b){let k=n.get(A);if(A.version>0&&k.__version!==A.version){se(k,A,b);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function ee(A,b){let k=n.get(A);if(A.version>0&&k.__version!==A.version){le(k,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let me={[ri]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},Me={[ln]:i.NEAREST,[$h]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[uo]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Le={[Ym]:i.NEVER,[Qm]:i.ALWAYS,[Zm]:i.LESS,[$f]:i.LEQUAL,[Km]:i.EQUAL,[jm]:i.GEQUAL,[Jm]:i.GREATER,[$m]:i.NOTEQUAL};function Xe(A,b){if(b.type===Jn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===uo||b.magFilter===dr||b.magFilter===ii||b.minFilter===_n||b.minFilter===uo||b.minFilter===dr||b.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,me[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,me[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,me[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Me[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Me[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ln||b.minFilter!==dr&&b.minFilter!==ii||b.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function rt(A,b){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",S));let X=b.source,$=d.get(X);$===void 0&&($={},d.set(X,$));let K=G(b);if(K!==A.__cacheKey){$[K]===void 0&&($[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),$[K].usedTimes++;let Ae=$[A.__cacheKey];Ae!==void 0&&($[A.__cacheKey].usedTimes--,Ae.usedTimes===0&&w(b)),A.__cacheKey=K,A.__webglTexture=$[K].texture}return k}function se(A,b,k){let X=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=i.TEXTURE_3D);let $=rt(A,b),K=b.source;t.bindTexture(X,A.__webglTexture,i.TEXTURE0+k);let Ae=n.get(K);if(K.version!==Ae.__version||$===!0){t.activeTexture(i.TEXTURE0+k);let ve=dt.getPrimaries(dt.workingColorSpace),Te=b.colorSpace===Zi?null:dt.getPrimaries(b.colorSpace),Ke=b.colorSpace===Zi||ve===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ue=x(b.image,!1,s.maxTextureSize);ue=Y(b,ue);let Pe=r.convert(b.format,b.colorSpace),qe=r.convert(b.type),Ze=y(b.internalFormat,Pe,qe,b.colorSpace,b.isVideoTexture);Xe(X,b);let Ue,ot=b.mipmaps,et=b.isVideoTexture!==!0,yt=Ae.__version===void 0||$===!0,F=K.dataReady,Ie=R(b,ue);if(b.isDepthTexture)Ze=v(b.format===wr,b.type),yt&&(et?t.texStorage2D(i.TEXTURE_2D,1,Ze,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Ze,ue.width,ue.height,0,Pe,qe,null));else if(b.isDataTexture)if(ot.length>0){et&&yt&&t.texStorage2D(i.TEXTURE_2D,Ie,Ze,ot[0].width,ot[0].height);for(let ne=0,ce=ot.length;ne<ce;ne++)Ue=ot[ne],et?F&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ue.width,Ue.height,Pe,qe,Ue.data):t.texImage2D(i.TEXTURE_2D,ne,Ze,Ue.width,Ue.height,0,Pe,qe,Ue.data);b.generateMipmaps=!1}else et?(yt&&t.texStorage2D(i.TEXTURE_2D,Ie,Ze,ue.width,ue.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,Pe,qe,ue.data)):t.texImage2D(i.TEXTURE_2D,0,Ze,ue.width,ue.height,0,Pe,qe,ue.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){et&&yt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Ze,ot[0].width,ot[0].height,ue.depth);for(let ne=0,ce=ot.length;ne<ce;ne++)if(Ue=ot[ne],b.format!==Nn)if(Pe!==null)if(et){if(F)if(b.layerUpdates.size>0){let Re=pf(Ue.width,Ue.height,b.format,b.type);for(let N of b.layerUpdates){let Z=Ue.data.subarray(N*Re/Ue.data.BYTES_PER_ELEMENT,(N+1)*Re/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,N,Ue.width,Ue.height,1,Pe,Z)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ue.width,Ue.height,ue.depth,Pe,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ze,Ue.width,Ue.height,ue.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ue.width,Ue.height,ue.depth,Pe,qe,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ze,Ue.width,Ue.height,ue.depth,0,Pe,qe,Ue.data)}else{et&&yt&&t.texStorage2D(i.TEXTURE_2D,Ie,Ze,ot[0].width,ot[0].height);for(let ne=0,ce=ot.length;ne<ce;ne++)Ue=ot[ne],b.format!==Nn?Pe!==null?et?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Ue.width,Ue.height,Pe,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ze,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?F&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ue.width,Ue.height,Pe,qe,Ue.data):t.texImage2D(i.TEXTURE_2D,ne,Ze,Ue.width,Ue.height,0,Pe,qe,Ue.data)}else if(b.isDataArrayTexture)if(et){if(yt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Ze,ue.width,ue.height,ue.depth),F)if(b.layerUpdates.size>0){let ne=pf(ue.width,ue.height,b.format,b.type);for(let ce of b.layerUpdates){let Re=ue.data.subarray(ce*ne/ue.data.BYTES_PER_ELEMENT,(ce+1)*ne/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,ue.width,ue.height,1,Pe,qe,Re)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Pe,qe,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ze,ue.width,ue.height,ue.depth,0,Pe,qe,ue.data);else if(b.isData3DTexture)et?(yt&&t.texStorage3D(i.TEXTURE_3D,Ie,Ze,ue.width,ue.height,ue.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Pe,qe,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Ze,ue.width,ue.height,ue.depth,0,Pe,qe,ue.data);else if(b.isFramebufferTexture){if(yt)if(et)t.texStorage2D(i.TEXTURE_2D,Ie,Ze,ue.width,ue.height);else{let ne=ue.width,ce=ue.height;for(let Re=0;Re<Ie;Re++)t.texImage2D(i.TEXTURE_2D,Re,Ze,ne,ce,0,Pe,qe,null),ne>>=1,ce>>=1}}else if(ot.length>0){if(et&&yt){let ne=oe(ot[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Ze,ne.width,ne.height)}for(let ne=0,ce=ot.length;ne<ce;ne++)Ue=ot[ne],et?F&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Pe,qe,Ue):t.texImage2D(i.TEXTURE_2D,ne,Ze,Pe,qe,Ue);b.generateMipmaps=!1}else if(et){if(yt){let ne=oe(ue);t.texStorage2D(i.TEXTURE_2D,Ie,Ze,ne.width,ne.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,qe,ue)}else t.texImage2D(i.TEXTURE_2D,0,Ze,Pe,qe,ue);g(b)&&p(X),Ae.__version=K.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function le(A,b,k){if(b.image.length!==6)return;let X=rt(A,b),$=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let K=n.get($);if($.version!==K.__version||X===!0){t.activeTexture(i.TEXTURE0+k);let Ae=dt.getPrimaries(dt.workingColorSpace),ve=b.colorSpace===Zi?null:dt.getPrimaries(b.colorSpace),Te=b.colorSpace===Zi||Ae===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ke=b.isCompressedTexture||b.image[0].isCompressedTexture,ue=b.image[0]&&b.image[0].isDataTexture,Pe=[];for(let ce=0;ce<6;ce++)!Ke&&!ue?Pe[ce]=x(b.image[ce],!0,s.maxCubemapSize):Pe[ce]=ue?b.image[ce].image:b.image[ce],Pe[ce]=Y(b,Pe[ce]);let qe=Pe[0],Ze=r.convert(b.format,b.colorSpace),Ue=r.convert(b.type),ot=y(b.internalFormat,Ze,Ue,b.colorSpace),et=b.isVideoTexture!==!0,yt=K.__version===void 0||X===!0,F=$.dataReady,Ie=R(b,qe);Xe(i.TEXTURE_CUBE_MAP,b);let ne;if(Ke){et&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,ot,qe.width,qe.height);for(let ce=0;ce<6;ce++){ne=Pe[ce].mipmaps;for(let Re=0;Re<ne.length;Re++){let N=ne[Re];b.format!==Nn?Ze!==null?et?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,N.width,N.height,Ze,N.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,ot,N.width,N.height,0,N.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,N.width,N.height,Ze,Ue,N.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,ot,N.width,N.height,0,Ze,Ue,N.data)}}}else{if(ne=b.mipmaps,et&&yt){ne.length>0&&Ie++;let ce=oe(Pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,ot,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(ue){et?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Pe[ce].width,Pe[ce].height,Ze,Ue,Pe[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ot,Pe[ce].width,Pe[ce].height,0,Ze,Ue,Pe[ce].data);for(let Re=0;Re<ne.length;Re++){let Z=ne[Re].image[ce].image;et?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,Z.width,Z.height,Ze,Ue,Z.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,ot,Z.width,Z.height,0,Ze,Ue,Z.data)}}else{et?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ze,Ue,Pe[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ot,Ze,Ue,Pe[ce]);for(let Re=0;Re<ne.length;Re++){let N=ne[Re];et?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,Ze,Ue,N.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,ot,Ze,Ue,N.image[ce])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=$.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function we(A,b,k,X,$,K){let Ae=r.convert(k.format,k.colorSpace),ve=r.convert(k.type),Te=y(k.internalFormat,Ae,ve,k.colorSpace),Ke=n.get(b),ue=n.get(k);if(ue.__renderTarget=b,!Ke.__hasExternalTextures){let Pe=Math.max(1,b.width>>K),qe=Math.max(1,b.height>>K);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,K,Te,Pe,qe,b.depth,0,Ae,ve,null):t.texImage2D($,K,Te,Pe,qe,0,Ae,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ie(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,$,ue.__webglTexture,0,U(b)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,$,ue.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(A,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let X=b.depthTexture,$=X&&X.isDepthTexture?X.type:null,K=v(b.stencilBuffer,$),Ae=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=U(b);ie(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,K,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,A)}else{let X=b.textures;for(let $=0;$<X.length;$++){let K=X[$],Ae=r.convert(K.format,K.colorSpace),ve=r.convert(K.type),Te=y(K.internalFormat,Ae,ve,K.colorSpace),Ke=U(b);k&&ie(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,Te,b.width,b.height):ie(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,Te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Te,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(b.depthTexture);X.__renderTarget=b,(!X.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),re(b.depthTexture,0);let $=X.__webglTexture,K=U(b);if(b.depthTexture.format===mr)ie(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(b.depthTexture.format===wr)ie(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Se(A){let b=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let X=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){let $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=X}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");De(b.__webglFramebuffer,A)}else if(k){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=i.createRenderbuffer(),fe(b.__webglDepthbuffer[X],A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),fe(b.__webglDepthbuffer,A,!1);else{let X=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(A,b,k){let X=n.get(A);b!==void 0&&we(X.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Se(A)}function $e(A){let b=A.texture,k=n.get(A),X=n.get(b);A.addEventListener("dispose",E);let $=A.textures,K=A.isWebGLCubeRenderTarget===!0,Ae=$.length>1;if(Ae||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=b.version,o.memory.textures++),K){k.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ve]=[];for(let Te=0;Te<b.mipmaps.length;Te++)k.__webglFramebuffer[ve][Te]=i.createFramebuffer()}else k.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ve=0;ve<b.mipmaps.length;ve++)k.__webglFramebuffer[ve]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ve=0,Te=$.length;ve<Te;ve++){let Ke=n.get($[ve]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ie(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ve=0;ve<$.length;ve++){let Te=$[ve];k.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ve]);let Ke=r.convert(Te.format,Te.colorSpace),ue=r.convert(Te.type),Pe=y(Te.internalFormat,Ke,ue,Te.colorSpace,A.isXRRenderTarget===!0),qe=U(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Pe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,k.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,b);for(let ve=0;ve<6;ve++)if(b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)we(k.__webglFramebuffer[ve][Te],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Te);else we(k.__webglFramebuffer[ve],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ve=0,Te=$.length;ve<Te;ve++){let Ke=$[ve],ue=n.get(Ke);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture),Xe(i.TEXTURE_2D,Ke),we(k.__webglFramebuffer,A,Ke,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),g(Ke)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,X.__webglTexture),Xe(ve,b),b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)we(k.__webglFramebuffer[Te],A,b,i.COLOR_ATTACHMENT0,ve,Te);else we(k.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,ve,0);g(b)&&p(ve),t.unbindTexture()}A.depthBuffer&&Se(A)}function te(A){let b=A.textures;for(let k=0,X=b.length;k<X;k++){let $=b[k];if(g($)){let K=_(A),Ae=n.get($).__webglTexture;t.bindTexture(K,Ae),p(K),t.unbindTexture()}}}let pe=[],P=[];function D(A){if(A.samples>0){if(ie(A)===!1){let b=A.textures,k=A.width,X=A.height,$=i.COLOR_BUFFER_BIT,K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(A),ve=b.length>1;if(ve)for(let Te=0;Te<b.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Te=0;Te<b.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Te]);let Ke=n.get(b[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,k,X,0,0,k,X,$,i.NEAREST),l===!0&&(pe.length=0,P.length=0,pe.push(i.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.resolveDepthBuffer===!1&&(pe.push(K),P.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Te=0;Te<b.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Te]);let Ke=n.get(b[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function U(A){return Math.min(s.maxSamples,A.samples)}function ie(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function W(A){let b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Y(A,b){let k=A.colorSpace,X=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==dn&&k!==Zi&&(dt.getTransfer(k)===Ct?(X!==Nn||$!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function oe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=V,this.setTexture2D=re,this.setTexture2DArray=J,this.setTexture3D=he,this.setTextureCube=ee,this.rebindTextures=Fe,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ie}function o_(i,e){function t(n,s=Zi){let r,o=dt.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Qh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hf)return i.BYTE;if(n===Vf)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===jh)return i.INT;if(n===Cs)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Oo)return i.HALF_FLOAT;if(n===Wf)return i.ALPHA;if(n===Xf)return i.RGB;if(n===Nn)return i.RGBA;if(n===qf)return i.LUMINANCE;if(n===Yf)return i.LUMINANCE_ALPHA;if(n===mr)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===tu)return i.RED;if(n===nu)return i.RED_INTEGER;if(n===Zf)return i.RG;if(n===iu)return i.RG_INTEGER;if(n===su)return i.RGBA_INTEGER;if(n===Fa||n===Ba||n===ka||n===za)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qc||n===Yc||n===Zc||n===Kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jc||n===$c||n===jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jc||n===$c)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===dh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ih)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ah)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ch)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ha||n===fh||n===ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ha)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kf||n===mh||n===gh||n===xh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lh=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},it=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},a_={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new en,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends es{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=new Dh,g=t.getContextAttributes(),p=null,_=null,y=[],v=[],R=new ae,S=null,E=new Xt;E.viewport=new xt;let I=new Xt;I.viewport=new xt;let w=[E,I],M=new Lh,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let le=y[se];return le===void 0&&(le=new po,y[se]=le),le.getTargetRaySpace()},this.getControllerGrip=function(se){let le=y[se];return le===void 0&&(le=new po,y[se]=le),le.getGripSpace()},this.getHand=function(se){let le=y[se];return le===void 0&&(le=new po,y[se]=le),le.getHandSpace()};function O(se){let le=v.indexOf(se.inputSource);if(le===-1)return;let we=y[le];we!==void 0&&(we.update(se.inputSource,se.frame,c||o),we.dispatchEvent({type:se.type,data:se.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",re);for(let se=0;se<y.length;se++){let le=v[se];le!==null&&(v[se]=null,y[se].disconnect(le))}L=null,V=null,x.reset(),e.setRenderTarget(p),f=null,d=null,h=null,s=null,_=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",re),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ii(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let le=null,we=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?wr:mr,we=g.stencil?Mr:Cs);let De={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(De),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ii(d.textureWidth,d.textureHeight,{format:Nn,type:Ci,depthTexture:new Ja(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function re(se){for(let le=0;le<se.removed.length;le++){let we=se.removed[le],fe=v.indexOf(we);fe>=0&&(v[fe]=null,y[fe].disconnect(we))}for(let le=0;le<se.added.length;le++){let we=se.added[le],fe=v.indexOf(we);if(fe===-1){for(let Se=0;Se<y.length;Se++)if(Se>=v.length){v.push(we),fe=Se;break}else if(v[Se]===null){v[Se]=we,fe=Se;break}if(fe===-1)break}let De=y[fe];De&&De.connect(we)}}let J=new C,he=new C;function ee(se,le,we){J.setFromMatrixPosition(le.matrixWorld),he.setFromMatrixPosition(we.matrixWorld);let fe=J.distanceTo(he),De=le.projectionMatrix.elements,Se=we.projectionMatrix.elements,Fe=De[14]/(De[10]-1),$e=De[14]/(De[10]+1),te=(De[9]+1)/De[5],pe=(De[9]-1)/De[5],P=(De[8]-1)/De[0],D=(Se[8]+1)/Se[0],U=Fe*P,ie=Fe*D,W=fe/(-P+D),Y=W*-P;if(le.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Y),se.translateZ(W),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),De[10]===-1)se.projectionMatrix.copy(le.projectionMatrix),se.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let oe=Fe+W,A=$e+W,b=U-Y,k=ie+(fe-Y),X=te*$e/A*oe,$=pe*$e/A*oe;se.projectionMatrix.makePerspective(b,k,X,$,oe,A),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function me(se,le){le===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(le.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let le=se.near,we=se.far;x.texture!==null&&(x.depthNear>0&&(le=x.depthNear),x.depthFar>0&&(we=x.depthFar)),M.near=I.near=E.near=le,M.far=I.far=E.far=we,(L!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,V=M.far),E.layers.mask=se.layers.mask|2,I.layers.mask=se.layers.mask|4,M.layers.mask=E.layers.mask|I.layers.mask;let fe=se.parent,De=M.cameras;me(M,fe);for(let Se=0;Se<De.length;Se++)me(De[Se],fe);De.length===2?ee(M,E,I):M.projectionMatrix.copy(E.projectionMatrix),Me(se,M,fe)};function Me(se,le,we){we===null?se.matrix.copy(le.matrixWorld):(se.matrix.copy(we.matrixWorld),se.matrix.invert(),se.matrix.multiply(le.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(le.projectionMatrix),se.projectionMatrixInverse.copy(le.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Er*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=se)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Le=null;function Xe(se,le){if(u=le.getViewerPose(c||o),m=le,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let fe=!1;we.length!==M.cameras.length&&(M.cameras.length=0,fe=!0);for(let Se=0;Se<we.length;Se++){let Fe=we[Se],$e=null;if(f!==null)$e=f.getViewport(Fe);else{let pe=h.getViewSubImage(d,Fe);$e=pe.viewport,Se===0&&(e.setRenderTargetTextures(_,pe.colorTexture,d.ignoreDepthValues?void 0:pe.depthStencilTexture),e.setRenderTarget(_))}let te=w[Se];te===void 0&&(te=new Xt,te.layers.enable(Se),te.viewport=new xt,w[Se]=te),te.matrix.fromArray(Fe.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Fe.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set($e.x,$e.y,$e.width,$e.height),Se===0&&(M.matrix.copy(te.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),fe===!0&&M.cameras.push(te)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){let Se=h.getDepthInformation(we[0]);Se&&Se.isValid&&Se.texture&&x.init(e,Se,s.renderState)}}for(let we=0;we<y.length;we++){let fe=v[we],De=y[we];fe!==null&&De!==void 0&&De.update(fe,le,c||o)}Le&&Le(se,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let rt=new tp;rt.setAnimationLoop(Xe),this.setAnimationLoop=function(se){Le=se},this.dispose=function(){}}},Ts=new $n,h_=new je;function u_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ep(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,Ts.copy(v),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),g.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(Ts)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(m(_),v=u(_),s[_.id]=v,_.addEventListener("dispose",g));let R=y.program;n.updateUBOMapping(_,R);let S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function u(_){let y=h();_.__bindingPointIndex=y;let v=i.createBuffer(),R=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=s[_.id],v=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,E=v.length;S<E;S++){let I=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,M=I.length;w<M;w++){let L=I[w];if(f(L,S,w,R)===!0){let V=L.__offset,O=Array.isArray(L.value)?L.value:[L.value],G=0;for(let re=0;re<O.length;re++){let J=O[re],he=x(J);typeof J=="number"||typeof J=="boolean"?(L.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,V+G,L.__data)):J.isMatrix3?(L.__data[0]=J.elements[0],L.__data[1]=J.elements[1],L.__data[2]=J.elements[2],L.__data[3]=0,L.__data[4]=J.elements[3],L.__data[5]=J.elements[4],L.__data[6]=J.elements[5],L.__data[7]=0,L.__data[8]=J.elements[6],L.__data[9]=J.elements[7],L.__data[10]=J.elements[8],L.__data[11]=0):(J.toArray(L.__data,G),G+=he.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,v,R){let S=_.value,E=y+"_"+v;if(R[E]===void 0)return typeof S=="number"||typeof S=="boolean"?R[E]=S:R[E]=S.clone(),!0;{let I=R[E];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return R[E]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function m(_){let y=_.uniforms,v=0,R=16;for(let E=0,I=y.length;E<I;E++){let w=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,L=w.length;M<L;M++){let V=w[M],O=Array.isArray(V.value)?V.value:[V.value];for(let G=0,re=O.length;G<re;G++){let J=O[G],he=x(J),ee=v%R,me=ee%he.boundary,Me=ee+me;v+=me,Me!==0&&R-Me<he.storage&&(v+=R-Me),V.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=he.storage}}}let S=v%R;return S>0&&(v+=R-S),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var is=class{constructor(e={}){let{canvas:t=g0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=ji,this.toneMappingExposure=1;let v=this,R=!1,S=0,E=0,I=null,w=-1,M=null,L=new xt,V=new xt,O=null,G=new Ce(0),re=0,J=t.width,he=t.height,ee=1,me=null,Me=null,Le=new xt(0,0,J,he),Xe=new xt(0,0,J,he),rt=!1,se=new bo,le=!1,we=!1,fe=new je,De=new je,Se=new C,Fe=new xt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function pe(){return I===null?ee:1}let P=n;function D(T,z){return t.getContext(T,z)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",N,!1),P===null){let z="webgl2";if(P=D(z,T),P===null)throw D(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let U,ie,W,Y,oe,A,b,k,X,$,K,Ae,ve,Te,Ke,ue,Pe,qe,Ze,Ue,ot,et,yt,F;function Ie(){U=new Rv(P),U.init(),et=new o_(P,U),ie=new Mv(P,U,e,et),W=new i_(P,U),ie.reverseDepthBuffer&&d&&W.buffers.depth.setReversed(!0),Y=new Pv(P),oe=new Wy,A=new r_(P,U,W,oe,ie,et,Y),b=new Sv(v),k=new Av(v),X=new B0(P),yt=new _v(P,X),$=new Cv(P,X,Y,yt),K=new Dv(P,$,X,Y),Ze=new Lv(P,ie,A),ue=new wv(oe),Ae=new Gy(v,b,k,U,ie,yt,ue),ve=new u_(v,oe),Te=new qy,Ke=new jy(U),qe=new yv(v,b,k,W,K,f,l),Pe=new t_(v,K,ie),F=new d_(P,Y,ie,W),Ue=new bv(P,U,Y),ot=new Iv(P,U,Y),Y.programs=Ae.programs,v.capabilities=ie,v.extensions=U,v.properties=oe,v.renderLists=Te,v.shadowMap=Pe,v.state=W,v.info=Y}Ie();let ne=new Nh(v,P);this.xr=ne,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=U.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=U.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(T){T!==void 0&&(ee=T,this.setSize(J,he,!1))},this.getSize=function(T){return T.set(J,he)},this.setSize=function(T,z,j=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=T,he=z,t.width=Math.floor(T*ee),t.height=Math.floor(z*ee),j===!0&&(t.style.width=T+"px",t.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(J*ee,he*ee).floor()},this.setDrawingBufferSize=function(T,z,j){J=T,he=z,ee=j,t.width=Math.floor(T*j),t.height=Math.floor(z*j),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(Le)},this.setViewport=function(T,z,j,Q){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,z,j,Q),W.viewport(L.copy(Le).multiplyScalar(ee).round())},this.getScissor=function(T){return T.copy(Xe)},this.setScissor=function(T,z,j,Q){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,z,j,Q),W.scissor(V.copy(Xe).multiplyScalar(ee).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(T){W.setScissorTest(rt=T)},this.setOpaqueSort=function(T){me=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(T=!0,z=!0,j=!0){let Q=0;if(T){let H=!1;if(I!==null){let be=I.texture.format;H=be===su||be===iu||be===nu}if(H){let be=I.texture.type,Oe=be===Ci||be===Cs||be===yo||be===Mr||be===Qh||be===eu,Ve=qe.getClearColor(),Ge=qe.getClearAlpha(),nt=Ve.r,at=Ve.g,We=Ve.b;Oe?(m[0]=nt,m[1]=at,m[2]=We,m[3]=Ge,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=nt,x[1]=at,x[2]=We,x[3]=Ge,P.clearBufferiv(P.COLOR,0,x))}else Q|=P.COLOR_BUFFER_BIT}z&&(Q|=P.DEPTH_BUFFER_BIT),j&&(Q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",N,!1),Te.dispose(),Ke.dispose(),oe.dispose(),b.dispose(),k.dispose(),K.dispose(),yt.dispose(),F.dispose(),Ae.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",xe),ne.removeEventListener("sessionend",Je),ke.stop()};function ce(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let T=Y.autoReset,z=Pe.enabled,j=Pe.autoUpdate,Q=Pe.needsUpdate,H=Pe.type;Ie(),Y.autoReset=T,Pe.enabled=z,Pe.autoUpdate=j,Pe.needsUpdate=Q,Pe.type=H}function N(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Z(T){let z=T.target;z.removeEventListener("dispose",Z),ye(z)}function ye(T){Ee(T),oe.remove(T)}function Ee(T){let z=oe.get(T).programs;z!==void 0&&(z.forEach(function(j){Ae.releaseProgram(j)}),T.isShaderMaterial&&Ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,j,Q,H,be){z===null&&(z=$e);let Oe=H.isMesh&&H.matrixWorld.determinant()<0,Ve=Zr(T,z,j,Q,H);W.setMaterial(Q,Oe);let Ge=j.index,nt=1;if(Q.wireframe===!0){if(Ge=$.getWireframeAttribute(j),Ge===void 0)return;nt=2}let at=j.drawRange,We=j.attributes.position,_t=at.start*nt,Pt=(at.start+at.count)*nt;be!==null&&(_t=Math.max(_t,be.start*nt),Pt=Math.min(Pt,(be.start+be.count)*nt)),Ge!==null?(_t=Math.max(_t,0),Pt=Math.min(Pt,Ge.count)):We!=null&&(_t=Math.max(_t,0),Pt=Math.min(Pt,We.count));let Dt=Pt-_t;if(Dt<0||Dt===1/0)return;yt.setup(H,Q,Ve,j,Ge);let yn,Et=Ue;if(Ge!==null&&(yn=X.get(Ge),Et=ot,Et.setIndex(yn)),H.isMesh)Q.wireframe===!0?(W.setLineWidth(Q.wireframeLinewidth*pe()),Et.setMode(P.LINES)):Et.setMode(P.TRIANGLES);else if(H.isLine){let Ye=Q.linewidth;Ye===void 0&&(Ye=1),W.setLineWidth(Ye*pe()),H.isLineSegments?Et.setMode(P.LINES):H.isLineLoop?Et.setMode(P.LINE_LOOP):Et.setMode(P.LINE_STRIP)}else H.isPoints?Et.setMode(P.POINTS):H.isSprite&&Et.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Et.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(U.get("WEBGL_multi_draw"))Et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ye=H._multiDrawStarts,gi=H._multiDrawCounts,At=H._multiDrawCount,Xn=Ge?X.get(Ge).bytesPerElement:1,Xs=oe.get(Q).currentProgram.getUniforms();for(let wn=0;wn<At;wn++)Xs.setValue(P,"_gl_DrawID",wn),Et.render(Ye[wn]/Xn,gi[wn])}else if(H.isInstancedMesh)Et.renderInstances(_t,Dt,H.count);else if(j.isInstancedBufferGeometry){let Ye=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,gi=Math.min(j.instanceCount,Ye);Et.renderInstances(_t,Dt,gi)}else Et.render(_t,Dt)};function B(T,z,j){T.transparent===!0&&T.side===qt&&T.forceSinglePass===!1?(T.side=bn,T.needsUpdate=!0,Bt(T,z,j),T.side=si,T.needsUpdate=!0,Bt(T,z,j),T.side=qt):Bt(T,z,j)}this.compile=function(T,z,j=null){j===null&&(j=T),p=Ke.get(j),p.init(z),y.push(p),j.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==j&&T.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Q=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let be=H.material;if(be)if(Array.isArray(be))for(let Oe=0;Oe<be.length;Oe++){let Ve=be[Oe];B(Ve,j,H),Q.add(Ve)}else B(be,j,H),Q.add(be)}),y.pop(),p=null,Q},this.compileAsync=function(T,z,j=null){let Q=this.compile(T,z,j);return new Promise(H=>{function be(){if(Q.forEach(function(Oe){oe.get(Oe).currentProgram.isReady()&&Q.delete(Oe)}),Q.size===0){H(T);return}setTimeout(be,10)}U.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let de=null;function _e(T){de&&de(T)}function xe(){ke.stop()}function Je(){ke.start()}let ke=new tp;ke.setAnimationLoop(_e),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(T){de=T,ne.setAnimationLoop(T),T===null?ke.stop():ke.start()},ne.addEventListener("sessionstart",xe),ne.addEventListener("sessionend",Je),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(z),z=ne.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,z,I),p=Ke.get(T,y.length),p.init(z),y.push(p),De.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),se.setFromProjectionMatrix(De),we=this.localClippingEnabled,le=ue.init(this.clippingPlanes,we),g=Te.get(T,_.length),g.init(),_.push(g),ne.enabled===!0&&ne.isPresenting===!0){let be=v.xr.getDepthSensingMesh();be!==null&&He(be,z,-1/0,v.sortObjects)}He(T,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(me,Me),te=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,te&&qe.addToRenderList(g,T),this.info.render.frame++,le===!0&&ue.beginShadows();let j=p.state.shadowsArray;Pe.render(j,T,z),le===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,H=g.transmissive;if(p.setupLights(),z.isArrayCamera){let be=z.cameras;if(H.length>0)for(let Oe=0,Ve=be.length;Oe<Ve;Oe++){let Ge=be[Oe];Tt(Q,H,T,Ge)}te&&qe.render(T);for(let Oe=0,Ve=be.length;Oe<Ve;Oe++){let Ge=be[Oe];nn(g,T,Ge,Ge.viewport)}}else H.length>0&&Tt(Q,H,T,z),te&&qe.render(T),nn(g,T,z);I!==null&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(v,T,z),yt.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],le===!0&&ue.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function He(T,z,j,Q){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||se.intersectsSprite(T)){Q&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(De);let Oe=K.update(T),Ve=T.material;Ve.visible&&g.push(T,Oe,Ve,j,Fe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||se.intersectsObject(T))){let Oe=K.update(T),Ve=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Fe.copy(Oe.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(De)),Array.isArray(Ve)){let Ge=Oe.groups;for(let nt=0,at=Ge.length;nt<at;nt++){let We=Ge[nt],_t=Ve[We.materialIndex];_t&&_t.visible&&g.push(T,Oe,_t,j,Fe.z,We)}}else Ve.visible&&g.push(T,Oe,Ve,j,Fe.z,null)}}let be=T.children;for(let Oe=0,Ve=be.length;Oe<Ve;Oe++)He(be[Oe],z,j,Q)}function nn(T,z,j,Q){let H=T.opaque,be=T.transmissive,Oe=T.transparent;p.setupLightsView(j),le===!0&&ue.setGlobalState(v.clippingPlanes,j),Q&&W.viewport(L.copy(Q)),H.length>0&&Ft(H,z,j),be.length>0&&Ft(be,z,j),Oe.length>0&&Ft(Oe,z,j),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function Tt(T,z,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Ii(1,1,{generateMipmaps:!0,type:U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float")?Oo:Ci,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let be=p.state.transmissionRenderTarget[Q.id],Oe=Q.viewport||L;be.setSize(Oe.z,Oe.w);let Ve=v.getRenderTarget();v.setRenderTarget(be),v.getClearColor(G),re=v.getClearAlpha(),re<1&&v.setClearColor(16777215,.5),v.clear(),te&&qe.render(j);let Ge=v.toneMapping;v.toneMapping=ji;let nt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),le===!0&&ue.setGlobalState(v.clippingPlanes,Q),Ft(T,j,Q),A.updateMultisampleRenderTarget(be),A.updateRenderTargetMipmap(be),U.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let We=0,_t=z.length;We<_t;We++){let Pt=z[We],Dt=Pt.object,yn=Pt.geometry,Et=Pt.material,Ye=Pt.group;if(Et.side===qt&&Dt.layers.test(Q.layers)){let gi=Et.side;Et.side=bn,Et.needsUpdate=!0,Kt(Dt,j,Q,yn,Et,Ye),Et.side=gi,Et.needsUpdate=!0,at=!0}}at===!0&&(A.updateMultisampleRenderTarget(be),A.updateRenderTargetMipmap(be))}v.setRenderTarget(Ve),v.setClearColor(G,re),nt!==void 0&&(Q.viewport=nt),v.toneMapping=Ge}function Ft(T,z,j){let Q=z.isScene===!0?z.overrideMaterial:null;for(let H=0,be=T.length;H<be;H++){let Oe=T[H],Ve=Oe.object,Ge=Oe.geometry,nt=Q===null?Oe.material:Q,at=Oe.group;Ve.layers.test(j.layers)&&Kt(Ve,z,j,Ge,nt,at)}}function Kt(T,z,j,Q,H,be){T.onBeforeRender(v,z,j,Q,H,be),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(v,z,j,Q,T,be),H.transparent===!0&&H.side===qt&&H.forceSinglePass===!1?(H.side=bn,H.needsUpdate=!0,v.renderBufferDirect(j,z,Q,H,T,be),H.side=si,H.needsUpdate=!0,v.renderBufferDirect(j,z,Q,H,T,be),H.side=qt):v.renderBufferDirect(j,z,Q,H,T,be),T.onAfterRender(v,z,j,Q,H,be)}function Bt(T,z,j){z.isScene!==!0&&(z=$e);let Q=oe.get(T),H=p.state.lights,be=p.state.shadowsArray,Oe=H.state.version,Ve=Ae.getParameters(T,H.state,be,z,j),Ge=Ae.getProgramCacheKey(Ve),nt=Q.programs;Q.environment=T.isMeshStandardMaterial?z.environment:null,Q.fog=z.fog,Q.envMap=(T.isMeshStandardMaterial?k:b).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,nt===void 0&&(T.addEventListener("dispose",Z),nt=new Map,Q.programs=nt);let at=nt.get(Ge);if(at!==void 0){if(Q.currentProgram===at&&Q.lightsStateVersion===Oe)return Pn(T,Ve),at}else Ve.uniforms=Ae.getUniforms(T),T.onBeforeCompile(Ve,v),at=Ae.acquireProgram(Ve,Ge),nt.set(Ge,at),Q.uniforms=Ve.uniforms;let We=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=ue.uniform),Pn(T,Ve),Q.needsLights=Kr(T),Q.lightsStateVersion=Oe,Q.needsLights&&(We.ambientLightColor.value=H.state.ambient,We.lightProbe.value=H.state.probe,We.directionalLights.value=H.state.directional,We.directionalLightShadows.value=H.state.directionalShadow,We.spotLights.value=H.state.spot,We.spotLightShadows.value=H.state.spotShadow,We.rectAreaLights.value=H.state.rectArea,We.ltc_1.value=H.state.rectAreaLTC1,We.ltc_2.value=H.state.rectAreaLTC2,We.pointLights.value=H.state.point,We.pointLightShadows.value=H.state.pointShadow,We.hemisphereLights.value=H.state.hemi,We.directionalShadowMap.value=H.state.directionalShadowMap,We.directionalShadowMatrix.value=H.state.directionalShadowMatrix,We.spotShadowMap.value=H.state.spotShadowMap,We.spotLightMatrix.value=H.state.spotLightMatrix,We.spotLightMap.value=H.state.spotLightMap,We.pointShadowMap.value=H.state.pointShadowMap,We.pointShadowMatrix.value=H.state.pointShadowMatrix),Q.currentProgram=at,Q.uniformsList=null,at}function sn(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=vr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Pn(T,z){let j=oe.get(T);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function Zr(T,z,j,Q,H){z.isScene!==!0&&(z=$e),A.resetTextureUnits();let be=z.fog,Oe=Q.isMeshStandardMaterial?z.environment:null,Ve=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:dn,Ge=(Q.isMeshStandardMaterial?k:b).get(Q.envMap||Oe),nt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,at=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),We=!!j.morphAttributes.position,_t=!!j.morphAttributes.normal,Pt=!!j.morphAttributes.color,Dt=ji;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Dt=v.toneMapping);let yn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Et=yn!==void 0?yn.length:0,Ye=oe.get(Q),gi=p.state.lights;if(le===!0&&(we===!0||T!==M)){let Ln=T===M&&Q.id===w;ue.setState(Q,T,Ln)}let At=!1;Q.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==gi.state.version||Ye.outputColorSpace!==Ve||H.isBatchedMesh&&Ye.batching===!1||!H.isBatchedMesh&&Ye.batching===!0||H.isBatchedMesh&&Ye.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ye.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ye.instancing===!1||!H.isInstancedMesh&&Ye.instancing===!0||H.isSkinnedMesh&&Ye.skinning===!1||!H.isSkinnedMesh&&Ye.skinning===!0||H.isInstancedMesh&&Ye.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ye.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ye.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ye.instancingMorph===!1&&H.morphTexture!==null||Ye.envMap!==Ge||Q.fog===!0&&Ye.fog!==be||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ue.numPlanes||Ye.numIntersection!==ue.numIntersection)||Ye.vertexAlphas!==nt||Ye.vertexTangents!==at||Ye.morphTargets!==We||Ye.morphNormals!==_t||Ye.morphColors!==Pt||Ye.toneMapping!==Dt||Ye.morphTargetsCount!==Et)&&(At=!0):(At=!0,Ye.__version=Q.version);let Xn=Ye.currentProgram;At===!0&&(Xn=Bt(Q,z,H));let Xs=!1,wn=!1,Jr=!1,Nt=Xn.getUniforms(),ti=Ye.uniforms;if(W.useProgram(Xn.program)&&(Xs=!0,wn=!0,Jr=!0),Q.id!==w&&(w=Q.id,wn=!0),Xs||M!==T){W.buffers.depth.getReversed()?(fe.copy(T.projectionMatrix),v0(fe),y0(fe),Nt.setValue(P,"projectionMatrix",fe)):Nt.setValue(P,"projectionMatrix",T.projectionMatrix),Nt.setValue(P,"viewMatrix",T.matrixWorldInverse);let zi=Nt.map.cameraPosition;zi!==void 0&&zi.setValue(P,Se.setFromMatrixPosition(T.matrixWorld)),ie.logarithmicDepthBuffer&&Nt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Nt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,wn=!0,Jr=!0)}if(H.isSkinnedMesh){Nt.setOptional(P,H,"bindMatrix"),Nt.setOptional(P,H,"bindMatrixInverse");let Ln=H.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Nt.setValue(P,"boneTexture",Ln.boneTexture,A))}H.isBatchedMesh&&(Nt.setOptional(P,H,"batchingTexture"),Nt.setValue(P,"batchingTexture",H._matricesTexture,A),Nt.setOptional(P,H,"batchingIdTexture"),Nt.setValue(P,"batchingIdTexture",H._indirectTexture,A),Nt.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&Nt.setValue(P,"batchingColorTexture",H._colorsTexture,A));let $r=j.morphAttributes;if(($r.position!==void 0||$r.normal!==void 0||$r.color!==void 0)&&Ze.update(H,j,Xn),(wn||Ye.receiveShadow!==H.receiveShadow)&&(Ye.receiveShadow=H.receiveShadow,Nt.setValue(P,"receiveShadow",H.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(ti.envMap.value=Ge,ti.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&z.environment!==null&&(ti.envMapIntensity.value=z.environmentIntensity),wn&&(Nt.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&mi(ti,Jr),be&&Q.fog===!0&&ve.refreshFogUniforms(ti,be),ve.refreshMaterialUniforms(ti,Q,ee,he,p.state.transmissionRenderTarget[T.id]),vr.upload(P,sn(Ye),ti,A)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(vr.upload(P,sn(Ye),ti,A),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Nt.setValue(P,"center",H.center),Nt.setValue(P,"modelViewMatrix",H.modelViewMatrix),Nt.setValue(P,"normalMatrix",H.normalMatrix),Nt.setValue(P,"modelMatrix",H.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Ln=Q.uniformsGroups;for(let zi=0,Hi=Ln.length;zi<Hi;zi++){let hd=Ln[zi];F.update(hd,Xn),F.bind(hd,Xn)}}return Xn}function mi(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Kr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,z,j){oe.get(T.texture).__webglTexture=z,oe.get(T.depthTexture).__webglTexture=j;let Q=oe.get(T);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||U.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){let j=oe.get(T);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,j=0){I=T,S=z,E=j;let Q=!0,H=null,be=!1,Oe=!1;if(T){let Ge=oe.get(T);if(Ge.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(P.FRAMEBUFFER,null),Q=!1;else if(Ge.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Ge.__hasExternalTextures)A.rebindTextures(T,oe.get(T.texture).__webglTexture,oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let We=T.depthTexture;if(Ge.__boundDepthTexture!==We){if(We!==null&&oe.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}let nt=T.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Oe=!0);let at=oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(at[z])?H=at[z][j]:H=at[z],be=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?H=oe.get(T).__webglMultisampledFramebuffer:Array.isArray(at)?H=at[j]:H=at,L.copy(T.viewport),V.copy(T.scissor),O=T.scissorTest}else L.copy(Le).multiplyScalar(ee).floor(),V.copy(Xe).multiplyScalar(ee).floor(),O=rt;if(W.bindFramebuffer(P.FRAMEBUFFER,H)&&Q&&W.drawBuffers(T,H),W.viewport(L),W.scissor(V),W.setScissorTest(O),be){let Ge=oe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ge.__webglTexture,j)}else if(Oe){let Ge=oe.get(T.texture),nt=z||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.__webglTexture,j||0,nt)}w=-1},this.readRenderTargetPixels=function(T,z,j,Q,H,be,Oe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){W.bindFramebuffer(P.FRAMEBUFFER,Ve);try{let Ge=T.texture,nt=Ge.format,at=Ge.type;if(!ie.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Q&&j>=0&&j<=T.height-H&&P.readPixels(z,j,Q,H,et.convert(nt),et.convert(at),be)}finally{let Ge=I!==null?oe.get(I).__webglFramebuffer:null;W.bindFramebuffer(P.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,z,j,Q,H,be,Oe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){let Ge=T.texture,nt=Ge.format,at=Ge.type;if(!ie.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-Q&&j>=0&&j<=T.height-H){W.bindFramebuffer(P.FRAMEBUFFER,Ve);let We=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,We),P.bufferData(P.PIXEL_PACK_BUFFER,be.byteLength,P.STREAM_READ),P.readPixels(z,j,Q,H,et.convert(nt),et.convert(at),0);let _t=I!==null?oe.get(I).__webglFramebuffer:null;W.bindFramebuffer(P.FRAMEBUFFER,_t);let Pt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await x0(P,Pt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,We),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,be),P.deleteBuffer(We),P.deleteSync(Pt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,j=0){T.isTexture!==!0&&(co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);let Q=Math.pow(2,-j),H=Math.floor(T.image.width*Q),be=Math.floor(T.image.height*Q),Oe=z!==null?z.x:0,Ve=z!==null?z.y:0;A.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,j,0,0,Oe,Ve,H,be),W.unbindTexture()},this.copyTextureToTexture=function(T,z,j=null,Q=null,H=0){T.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,T=arguments[1],z=arguments[2],H=arguments[3]||0,j=null);let be,Oe,Ve,Ge,nt,at,We,_t,Pt,Dt=T.isCompressedTexture?T.mipmaps[H]:T.image;j!==null?(be=j.max.x-j.min.x,Oe=j.max.y-j.min.y,Ve=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,nt=j.min.y,at=j.isBox3?j.min.z:0):(be=Dt.width,Oe=Dt.height,Ve=Dt.depth||1,Ge=0,nt=0,at=0),Q!==null?(We=Q.x,_t=Q.y,Pt=Q.z):(We=0,_t=0,Pt=0);let yn=et.convert(z.format),Et=et.convert(z.type),Ye;z.isData3DTexture?(A.setTexture3D(z,0),Ye=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),Ye=P.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),Ye=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);let gi=P.getParameter(P.UNPACK_ROW_LENGTH),At=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Xn=P.getParameter(P.UNPACK_SKIP_PIXELS),Xs=P.getParameter(P.UNPACK_SKIP_ROWS),wn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Dt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Dt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),P.pixelStorei(P.UNPACK_SKIP_ROWS,nt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,at);let Jr=T.isDataArrayTexture||T.isData3DTexture,Nt=z.isDataArrayTexture||z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let ti=oe.get(T),$r=oe.get(z),Ln=oe.get(ti.__renderTarget),zi=oe.get($r.__renderTarget);W.bindFramebuffer(P.READ_FRAMEBUFFER,Ln.__webglFramebuffer),W.bindFramebuffer(P.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let Hi=0;Hi<Ve;Hi++)Jr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.get(T).__webglTexture,H,at+Hi),T.isDepthTexture?(Nt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.get(z).__webglTexture,H,Pt+Hi),P.blitFramebuffer(Ge,nt,be,Oe,We,_t,be,Oe,P.DEPTH_BUFFER_BIT,P.NEAREST)):Nt?P.copyTexSubImage3D(Ye,H,We,_t,Pt+Hi,Ge,nt,be,Oe):P.copyTexSubImage2D(Ye,H,We,_t,Pt+Hi,Ge,nt,be,Oe);W.bindFramebuffer(P.READ_FRAMEBUFFER,null),W.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Nt?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ye,H,We,_t,Pt,be,Oe,Ve,yn,Et,Dt.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(Ye,H,We,_t,Pt,be,Oe,Ve,yn,Dt.data):P.texSubImage3D(Ye,H,We,_t,Pt,be,Oe,Ve,yn,Et,Dt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,H,We,_t,be,Oe,yn,Et,Dt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,H,We,_t,Dt.width,Dt.height,yn,Dt.data):P.texSubImage2D(P.TEXTURE_2D,H,We,_t,be,Oe,yn,Et,Dt);P.pixelStorei(P.UNPACK_ROW_LENGTH,gi),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,At),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xs),P.pixelStorei(P.UNPACK_SKIP_IMAGES,wn),H===0&&z.generateMipmaps&&P.generateMipmap(Ye),W.unbindTexture()},this.copyTextureToTexture3D=function(T,z,j=null,Q=null,H=0){return T.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Q=arguments[1]||null,T=arguments[2],z=arguments[3],H=arguments[4]||0),co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,j,Q,H)},this.initRenderTarget=function(T){oe.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),W.unbindTexture()},this.resetState=function(){S=0,E=0,I=null,W.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var oi=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vh,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new C,Is=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Mo=class extends hn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ar,no=new C,lr=new C,cr=new C,hr=new ae,io=new ae,op=new je,ba=new C,so=new C,Ma=new C,mf=new ae,Tc=new ae,gf=new ae,$a=class extends It{constructor(e=new Mo){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cr(t,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new Is(n,3,0,!1)),ar.setAttribute("uv",new Is(n,2,3,!1))}this.geometry=ar,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),op.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;wa(ba.set(-.5,-.5,0),cr,o,lr,s,r),wa(so.set(.5,-.5,0),cr,o,lr,s,r),wa(Ma.set(.5,.5,0),cr,o,lr,s,r),mf.set(0,0),Tc.set(1,0),gf.set(1,1);let a=e.ray.intersectTriangle(ba,so,Ma,!1,no);if(a===null&&(wa(so.set(-.5,.5,0),cr,o,lr,s,r),Tc.set(0,1),a=e.ray.intersectTriangle(ba,Ma,so,!1,no),a===null))return;let l=e.ray.origin.distanceTo(no);l<e.near||l>e.far||t.push({distance:l,point:no.clone(),uv:Ti.getInterpolation(no,ba,so,Ma,mf,Tc,gf,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function wa(i,e,t,n,s,r){hr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(io.x=r*hr.x-s*hr.y,io.y=s*hr.x+r*hr.y):io.copy(hr),i.copy(e),i.x+=io.x,i.y+=io.y,i.applyMatrix4(op)}var xf=new C,vf=new xt,yf=new xt,f_=new C,_f=new je,Sa=new C,Ec=new En,bf=new je,Ac=new Ar,ja=class extends ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xd,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sa),this.boundingSphere.expandByPoint(Sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(s),e.ray.intersectsSphere(Ec)!==!1&&(bf.copy(s).invert(),Ac.copy(e.ray).applyMatrix4(bf),!(this.boundingBox!==null&&Ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ac)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;vf.fromBufferAttribute(s.attributes.skinIndex,e),yf.fromBufferAttribute(s.attributes.skinWeight,e),xf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=yf.getComponent(r);if(o!==0){let a=vf.getComponent(r);_f.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(f_.copy(xf).applyMatrix4(_f),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},wo=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qa=class extends en{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ln,u=ln,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mf=new je,p_=new je,el=class i{constructor(e=[],t=[]){this.uuid=Un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:p_;Mf.multiplyMatrices(a,t[r]),Mf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qa(t,e,e,Nn,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new wo),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ps=class extends ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new je,wf=new je,Ta=[],Sf=new xn,m_=new je,ro=new ge,oo=new En,Pi=class extends ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,m_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Sf.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),oo.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),wf.multiplyMatrices(n,ur),ro.matrixWorld=wf,ro.raycast(e,Ta);for(let o=0,a=Ta.length;o<a;o++){let l=Ta[o];l.instanceId=r,l.object=this,t.push(l)}Ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qa(new Float32Array(s*this.count),s,this.count,tu,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var An=class extends hn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new C,nl=new C,Tf=new je,ao=new Ar,Ea=new En,Rc=new C,Ef=new C,Li=class extends It{constructor(e=new ft,t=new An){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)tl.fromBufferAttribute(t,s-1),nl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=tl.distanceTo(nl);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;Tf.copy(s).invert(),ao.copy(e.ray).applyMatrix4(Tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=u.getX(x),_=u.getX(x+1),y=Aa(this,e,ao,l,p,_);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(f),p=Aa(this,e,ao,l,x,g);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=Aa(this,e,ao,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Aa(this,e,ao,l,m-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Aa(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(tl.fromBufferAttribute(o,s),nl.fromBufferAttribute(o,r),t.distanceSqToSegment(tl,nl,Rc,Ef)>n)return;Rc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Rc);if(!(l<e.near||l>e.far))return{distance:l,point:Ef.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Af=new C,Rf=new C,On=class extends Li{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Af.fromBufferAttribute(t,s),Rf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Af.distanceTo(Rf);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},il=class extends Li{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},So=class extends hn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cf=new je,Uh=new Ar,Ra=new En,Ca=new C,Fn=class extends It{constructor(e=new ft,t=new So){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;Cf.copy(s).invert(),Uh.copy(e.ray).applyMatrix4(Cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);Ca.fromBufferAttribute(h,g),If(Ca,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Ca.fromBufferAttribute(h,m),If(Ca,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function If(i,e,t,n,s,r,o){let a=Uh.distanceSqToPoint(i);if(a<t){let l=new C;Uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Mn=class extends en{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ae:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,s=[],r=[],o=[],a=new C,l=new je;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Jt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},To=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oh=class extends To{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ia=new C,Cc=new lu,Ic=new lu,Pc=new lu,Eo=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Ia.subVectors(s[0],s[1]).add(s[0]),c=Ia);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Cc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,g),Ic.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,g),Pc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ic.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Pc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Cc.calc(l),Ic.calc(l),Pc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function g_(i,e){let t=1-i;return t*t*e}function x_(i,e){return 2*(1-i)*i*e}function v_(i,e){return i*i*e}function mo(i,e,t,n){return g_(i,e)+x_(i,t)+v_(i,n)}function y_(i,e){let t=1-i;return t*t*t*e}function __(i,e){let t=1-i;return 3*t*t*i*e}function b_(i,e){return 3*(1-i)*i*i*e}function M_(i,e){return i*i*i*e}function go(i,e,t,n,s){return y_(i,e)+__(i,t)+b_(i,n)+M_(i,s)}var sl=class extends Bn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ao=class extends Bn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y),go(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends Bn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ai=class extends Bn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends Bn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends Bn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y),mo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Pf(a,l.x,c.x,u.x,h.x),Pf(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},ll=Object.freeze({__proto__:null,ArcCurve:Oh,CatmullRomCurve3:Eo,CubicBezierCurve:sl,CubicBezierCurve3:Ao,EllipseCurve:To,LineCurve:rl,LineCurve3:ai,QuadraticBezierCurve:ol,QuadraticBezierCurve3:Ir,SplineCurve:al}),ss=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ll[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ll[s.type]().fromJSON(s))}return this}},cl=class extends ss{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rl(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ol(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new sl(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new al(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new To(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hl=class i extends ft{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Jt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new C,d=new ae,f=new C,m=new C,x=new C,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let _=0;_<=t;_++){let y=n+_*u*s,v=Math.sin(y),R=Math.cos(y);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*v,h.y=e[S].y,h.z=e[S].x*R,o.push(h.x,h.y,h.z),d.x=_/t,d.y=S/(e.length-1),a.push(d.x,d.y);let E=l[3*S+0]*v,I=l[3*S+1],w=l[3*S+0]*R;c.push(E,I,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,R=v,S=v+e.length,E=v+e.length+1,I=v+1;r.push(R,S,I),r.push(E,I,S)}this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var li=class i extends ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,u=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vt=class i extends ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function _(){let v=new C,R=new C,S=0,E=(t-e)/n;for(let I=0;I<=r;I++){let w=[],M=I/r,L=M*(t-e)+e;for(let V=0;V<=s;V++){let O=V/s,G=O*l+a,re=Math.sin(G),J=Math.cos(G);R.x=L*re,R.y=-M*n+g,R.z=L*J,h.push(R.x,R.y,R.z),v.set(re,E,J).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-M),w.push(m++)}x.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let M=x[w][I],L=x[w+1][I],V=x[w+1][I+1],O=x[w][I+1];(e>0||w!==0)&&(u.push(M,L,O),S+=3),(t>0||w!==r-1)&&(u.push(L,V,O),S+=3)}c.addGroup(p,S,0),p+=S}function y(v){let R=m,S=new ae,E=new C,I=0,w=v===!0?e:t,M=v===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;let L=m;for(let V=0;V<=s;V++){let G=V/s*l+a,re=Math.cos(G),J=Math.sin(G);E.x=w*J,E.y=g*M,E.z=w*re,h.push(E.x,E.y,E.z),d.push(0,M,0),S.x=re*.5+.5,S.y=J*.5*M+.5,f.push(S.x,S.y),m++}for(let V=0;V<s;V++){let O=R+V,G=L+V;v===!0?u.push(G,G+1,O):u.push(G+1,G,O),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ul=class i extends vt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pa=new C,La=new C,Lc=new C,Da=new Ti,rs=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(gr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=Da;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Da.getNormal(Lc),h[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=h[_],R=h[y],S=Da[u[_]],E=Da[u[y]],I=`${v}_${R}`,w=`${R}_${v}`;w in d&&d[w]?(Lc.dot(d[w].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(E.x,E.y,E.z)),d[w]=null):I in d||(d[I]={index0:c[_],index1:c[y],normal:Lc.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:g}=d[m];Pa.fromBufferAttribute(a,x),La.fromBufferAttribute(a,g),f.push(Pa.x,Pa.y,Pa.z),f.push(La.x,La.y,La.z)}this.setAttribute("position",new tt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},jn=class extends cl{constructor(e){super(e),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new cl().fromJSON(s))}return this}},w_={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ap(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=R_(i,e,r,t)),i.length>80*t){a=c=i[0],l=u=i[1];for(let m=t;m<s;m+=t)h=i[m],d=i[m+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Ro(r,o,t,a,l,f,0),o}};function ap(i,e,t,n,s){let r,o;if(s===k_(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Lf(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Lf(r,i[r],i[r+1],o);return o&&El(o,o.next)&&(Io(o),o=o.next),o}function Ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(El(t,t.next)||kt(t.prev,t,t.next)===0)){if(Io(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ro(i,e,t,n,s,r,o){if(!i)return;!o&&r&&D_(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?T_(i,n,s,r):S_(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Io(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=E_(Ls(i),e,t),Ro(i,e,t,n,s,r,2)):o===2&&A_(i,e,t,n,s,r):Ro(Ls(i),e,t,n,s,r,1);break}}}function S_(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&pr(s,a,r,l,o,c,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function T_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=u<h?u<d?u:d:h<d?h:d,x=a>l?a>c?a:c:l>c?l:c,g=u>h?u>d?u:d:h>d?h:d,p=Fh(f,m,e,t,n),_=Fh(x,g,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&pr(a,u,l,h,c,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&pr(a,u,l,h,c,d,v.x,v.y)&&kt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&pr(a,u,l,h,c,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&pr(a,u,l,h,c,d,v.x,v.y)&&kt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function E_(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!El(s,r)&&lp(s,n,n.next,r)&&Co(s,r)&&Co(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Io(n),Io(n.next),n=i=r),n=n.next}while(n!==i);return Ls(n)}function A_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&O_(o,a)){let l=cp(o,a);o=Ls(o,o.next),l=Ls(l,l.next),Ro(o,e,t,n,s,r,0),Ro(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function R_(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ap(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(U_(c));for(s.sort(C_),r=0;r<s.length;r++)t=I_(s[r],t);return t}function C_(i,e){return i.x-e.x}function I_(i,e){let t=P_(i,e);if(!t)return e;let n=cp(t,i);return Ls(n,n.next),Ls(t,t.next)}function P_(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&pr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Co(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&L_(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function L_(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function D_(i,e,t,n){let s=i;do s.z===0&&(s.z=Fh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,N_(s)}function N_(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Fh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function U_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function O_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!F_(i,e)&&(Co(i,e)&&Co(e,i)&&B_(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||El(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function El(i,e){return i.x===e.x&&i.y===e.y}function lp(i,e,t,n){let s=Ua(kt(i,e,t)),r=Ua(kt(i,e,n)),o=Ua(kt(t,n,i)),a=Ua(kt(t,n,e));return!!(s!==r&&o!==a||s===0&&Na(i,t,e)||r===0&&Na(i,n,e)||o===0&&Na(t,i,n)||a===0&&Na(t,e,n))}function Na(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ua(i){return i>0?1:i<0?-1:0}function F_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Co(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function B_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cp(i,e){let t=new Bh(i.i,i.x,i.y),n=new Bh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lf(i,e,t,n){let s=new Bh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function k_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Qi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Df(e),Nf(n,e);let o=e.length;t.forEach(Df);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Nf(n,t[l]);let a=w_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Df(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var dl=class i extends ft{constructor(e=new jn([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:z_,y,v=!1,R,S,E,I;p&&(y=p.getSpacedPoints(u),v=!0,d=!1,R=p.computeFrenetFrames(u,!1),S=new C,E=new C,I=new C),d||(g=0,f=0,m=0,x=0);let w=a.extractPoints(c),M=w.shape,L=w.holes;if(!Qi.isClockWise(M)){M=M.reverse();for(let te=0,pe=L.length;te<pe;te++){let P=L[te];Qi.isClockWise(P)&&(L[te]=P.reverse())}}let O=Qi.triangulateShape(M,L),G=M;for(let te=0,pe=L.length;te<pe;te++){let P=L[te];M=M.concat(P)}function re(te,pe,P){return pe||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(pe,P)}let J=M.length,he=O.length;function ee(te,pe,P){let D,U,ie,W=te.x-pe.x,Y=te.y-pe.y,oe=P.x-te.x,A=P.y-te.y,b=W*W+Y*Y,k=W*A-Y*oe;if(Math.abs(k)>Number.EPSILON){let X=Math.sqrt(b),$=Math.sqrt(oe*oe+A*A),K=pe.x-Y/X,Ae=pe.y+W/X,ve=P.x-A/$,Te=P.y+oe/$,Ke=((ve-K)*A-(Te-Ae)*oe)/(W*A-Y*oe);D=K+W*Ke-te.x,U=Ae+Y*Ke-te.y;let ue=D*D+U*U;if(ue<=2)return new ae(D,U);ie=Math.sqrt(ue/2)}else{let X=!1;W>Number.EPSILON?oe>Number.EPSILON&&(X=!0):W<-Number.EPSILON?oe<-Number.EPSILON&&(X=!0):Math.sign(Y)===Math.sign(A)&&(X=!0),X?(D=-Y,U=W,ie=Math.sqrt(b)):(D=W,U=Y,ie=Math.sqrt(b/2))}return new ae(D/ie,U/ie)}let me=[];for(let te=0,pe=G.length,P=pe-1,D=te+1;te<pe;te++,P++,D++)P===pe&&(P=0),D===pe&&(D=0),me[te]=ee(G[te],G[P],G[D]);let Me=[],Le,Xe=me.concat();for(let te=0,pe=L.length;te<pe;te++){let P=L[te];Le=[];for(let D=0,U=P.length,ie=U-1,W=D+1;D<U;D++,ie++,W++)ie===U&&(ie=0),W===U&&(W=0),Le[D]=ee(P[D],P[ie],P[W]);Me.push(Le),Xe=Xe.concat(Le)}for(let te=0;te<g;te++){let pe=te/g,P=f*Math.cos(pe*Math.PI/2),D=m*Math.sin(pe*Math.PI/2)+x;for(let U=0,ie=G.length;U<ie;U++){let W=re(G[U],me[U],D);fe(W.x,W.y,-P)}for(let U=0,ie=L.length;U<ie;U++){let W=L[U];Le=Me[U];for(let Y=0,oe=W.length;Y<oe;Y++){let A=re(W[Y],Le[Y],D);fe(A.x,A.y,-P)}}}let rt=m+x;for(let te=0;te<J;te++){let pe=d?re(M[te],Xe[te],rt):M[te];v?(E.copy(R.normals[0]).multiplyScalar(pe.x),S.copy(R.binormals[0]).multiplyScalar(pe.y),I.copy(y[0]).add(E).add(S),fe(I.x,I.y,I.z)):fe(pe.x,pe.y,0)}for(let te=1;te<=u;te++)for(let pe=0;pe<J;pe++){let P=d?re(M[pe],Xe[pe],rt):M[pe];v?(E.copy(R.normals[te]).multiplyScalar(P.x),S.copy(R.binormals[te]).multiplyScalar(P.y),I.copy(y[te]).add(E).add(S),fe(I.x,I.y,I.z)):fe(P.x,P.y,h/u*te)}for(let te=g-1;te>=0;te--){let pe=te/g,P=f*Math.cos(pe*Math.PI/2),D=m*Math.sin(pe*Math.PI/2)+x;for(let U=0,ie=G.length;U<ie;U++){let W=re(G[U],me[U],D);fe(W.x,W.y,h+P)}for(let U=0,ie=L.length;U<ie;U++){let W=L[U];Le=Me[U];for(let Y=0,oe=W.length;Y<oe;Y++){let A=re(W[Y],Le[Y],D);v?fe(A.x,A.y+y[u-1].y,y[u-1].x+P):fe(A.x,A.y,h+P)}}}se(),le();function se(){let te=s.length/3;if(d){let pe=0,P=J*pe;for(let D=0;D<he;D++){let U=O[D];De(U[2]+P,U[1]+P,U[0]+P)}pe=u+g*2,P=J*pe;for(let D=0;D<he;D++){let U=O[D];De(U[0]+P,U[1]+P,U[2]+P)}}else{for(let pe=0;pe<he;pe++){let P=O[pe];De(P[2],P[1],P[0])}for(let pe=0;pe<he;pe++){let P=O[pe];De(P[0]+J*u,P[1]+J*u,P[2]+J*u)}}n.addGroup(te,s.length/3-te,0)}function le(){let te=s.length/3,pe=0;we(G,pe),pe+=G.length;for(let P=0,D=L.length;P<D;P++){let U=L[P];we(U,pe),pe+=U.length}n.addGroup(te,s.length/3-te,1)}function we(te,pe){let P=te.length;for(;--P>=0;){let D=P,U=P-1;U<0&&(U=te.length-1);for(let ie=0,W=u+g*2;ie<W;ie++){let Y=J*ie,oe=J*(ie+1),A=pe+D+Y,b=pe+U+Y,k=pe+U+oe,X=pe+D+oe;Se(A,b,k,X)}}}function fe(te,pe,P){l.push(te),l.push(pe),l.push(P)}function De(te,pe,P){Fe(te),Fe(pe),Fe(P);let D=s.length/3,U=_.generateTopUV(n,s,D-3,D-2,D-1);$e(U[0]),$e(U[1]),$e(U[2])}function Se(te,pe,P,D){Fe(te),Fe(pe),Fe(D),Fe(pe),Fe(P),Fe(D);let U=s.length/3,ie=_.generateSideWallUV(n,s,U-6,U-3,U-2,U-1);$e(ie[0]),$e(ie[1]),$e(ie[3]),$e(ie[1]),$e(ie[2]),$e(ie[3])}function Fe(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function $e(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return H_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ll[s.type]().fromJSON(s)),new i(n,e.options)}},z_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ae(r,o),new ae(a,l),new ae(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-h),new ae(d,1-m),new ae(x,1-p)]:[new ae(a,1-l),new ae(u,1-h),new ae(f,1-m),new ae(g,1-p)]}};function H_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fl=class i extends ft{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new C,m=new ae;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let _=p+g,y=_,v=_+n+1,R=_+n+2,S=_+1;a.push(y,v,S),a.push(v,R,S)}}this.setIndex(a),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},os=class i extends ft{constructor(e=new jn([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(o,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,m=d.holes;Qi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];Qi.isClockWise(_)===!0&&(m[g]=_.reverse())}let x=Qi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];f=f.concat(_)}for(let g=0,p=f.length;g<p;g++){let _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=x.length;g<p;g++){let _=x[g],y=_[0]+h,v=_[1]+h,R=_[2]+h;n.push(y,v,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return V_(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function V_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ci=class i extends ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new C,d=new C,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let S=R/t;h.x=-e*Math.cos(s+S*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+S*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(S+v,1-y),_.push(c++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=u[p][_+1],v=u[p][_],R=u[p+1][_],S=u[p+1][_+1];(p!==0||o>0)&&f.push(y,v,S),(p!==n-1||l<Math.PI)&&f.push(v,R,S)}this.setIndex(f),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kn=class i extends ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new C,h=new C,d=new C;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,_=(s+1)*f+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Di=class i extends ft{constructor(e=new Ir(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new ae,u=new C,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),p()}function g(y){u=e.getPointAt(y/t,u);let v=o.normals[y],R=o.binormals[y];for(let S=0;S<=s;S++){let E=S/s*Math.PI*2,I=Math.sin(E),w=-Math.cos(E);l.x=w*v.x+I*R.x,l.y=w*v.y+I*R.y,l.z=w*v.z+I*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let R=(s+1)*(y-1)+(v-1),S=(s+1)*y+(v-1),E=(s+1)*y+v,I=(s+1)*(y-1)+v;m.push(R,S,I),m.push(S,E,I)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)c.x=y/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ll[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Pr=class extends hn{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Ce(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var pt=class extends hn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ut=class extends pt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Lr=class extends hn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Po=class extends An{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Oa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function G_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function W_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Uf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function hp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kh=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vd,endingEnd:vd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yd:r=e,a=2*t-n;break;case _d:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yd:o=e,l=2*n-t;break;case _d:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let R=0;R!==a;++R)r[R]=p*o[u+R]+_*o[c+R]+y*o[l+R]+v*o[h+R];return r}},zh=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Hh=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oa(t,this.TimeBufferType),this.values=Oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oa(e.times,Array),values:Oa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case Tr:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&G_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Tr;var ls=class extends zn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Sr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends zn{};pl.prototype.ValueTypeName="color";var Ni=class extends zn{};Ni.prototype.ValueTypeName="number";var Vh=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ui=class extends zn{InterpolantFactoryMethodLinear(e){return new Vh(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName="quaternion";Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends zn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Sr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends zn{};Oi.prototype.ValueTypeName="vector";var ml=class{constructor(e="",t=-1,n=[],s=Gm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Un(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(q_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=W_(l);l=Uf(l,1,u),c=Uf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ni(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,m,x){if(f.length!==0){let g=[],p=[];hp(f,g,p,m),g.length!==0&&x.push(new h(d,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let _=0;_!==d[m].morphTargets.length;++_){let y=d[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Ni(".morphTargetInfluence["+x+"]",g,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(Oi,f+".position",d,"pos",s),n(Ui,f+".quaternion",d,"rot",s),n(Oi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function X_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ni;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return pl;case"quaternion":return Ui;case"bool":case"boolean":return ls;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function q_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=X_(i.type);if(i.times===void 0){let t=[],n=[];hp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Gh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}},Y_=new Gh,Fi=class{constructor(e){this.manager=e!==void 0?e:Y_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},Wh=class extends Error{constructor(e,t){super(e),this.response=t}},Lo=class extends Fi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ki.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:s});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Mi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){_();function _(){h.read().then(({done:y,value:v})=>{if(y)p.close();else{x+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let S=0,E=u.length;S<E;S++){let I=u[S];I.onProgress&&I.onProgress(R)}p.enqueue(v),_()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Wh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Ki.add(e,c);let u=Mi[e];delete Mi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Mi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Mi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Xh=class extends Fi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ki.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=_o("img");function l(){u(),Ki.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var gl=class extends Fi{constructor(e){super(e)}load(e,t,n,s){let r=new en,o=new Xh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Dr=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},hs=class extends Dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dc=new je,Of=new C,Ff=new C,Do=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bo,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),Ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ff),t.updateMatrixWorld(),Dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qh=class extends Do{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Er*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xl=class extends Dr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new qh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bf=new je,lo=new C,Nc=new C,Yh=class extends Do{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(lo),Nc.copy(n.position),Nc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nc),n.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),Bf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf)}},vl=class extends Dr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zh=class extends Do{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qn=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var us=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var yl=class extends Fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ki.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ki.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ki.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ki.add(e,l),r.manager.itemStart(e)}};var cu="\\[\\]\\.:\\/",Z_=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",K_="[^"+cu.replace("\\.","")+"]",J_=/((?:WC+[\/:])*)/.source.replace("WC",hu),$_=/(WCOD+)?/.source.replace("WCOD",K_),j_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),Q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),eb=new RegExp("^"+J_+$_+j_+Q_+"$"),tb=["material","materials","bones","map"],Kh=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z_,"")}static parseTrackName(e){let t=eb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Kh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p1=new Float32Array(1);var _l=class extends On{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ce(n),s=new Ce(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,m=-a;d<=t;d++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let x=d===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let u=new ft;u.setAttribute("position",new tt(l,3)),u.setAttribute("color",new tt(c,3));let h=new An({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var nb=`
#battery-detail{width:min(960px,96vw);max-width:96vw;max-height:94dvh;padding:16px;border:1px solid #c4d7c8;border-radius:16px;background:#f4f5f7;color:#222;font-family:system-ui,Arial,sans-serif}
#battery-detail::backdrop{background:#193c3555}
#battery-detail .bd-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}
#battery-detail h2{font-size:18px;margin:0}
#battery-detail .bd-views{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}
#battery-detail button{padding:6px 12px;cursor:pointer;border:1px solid #c4d7c8;border-radius:8px;background:#fff;font:inherit;font-size:13px}
#battery-detail .bd-panel,#battery-detail .bd-sliders,#battery-detail .bd-note,#battery-detail .bd-views{display:none!important}
#bd-c{width:100%;height:min(760px,80dvh);touch-action:none;cursor:grab;background:#e9ecef;border-radius:8px}
#battery-detail .bd-panel{margin-top:10px;padding:10px 12px;border:1px solid #ccc;border-radius:8px;font-size:13px;background:#fff}
#bd-ro{display:grid;grid-template-columns:1fr auto;gap:2px 14px;color:#555}
#bd-ro span:nth-child(even){color:#111;text-align:right}
#battery-detail .bd-sliders{display:grid;grid-template-columns:auto 1fr auto;gap:6px 10px;align-items:center;margin-top:10px;font-size:13px;color:#444}
#battery-detail .bd-note{font-size:12px;color:#555;margin-top:6px}
.battery-info{position:absolute;transform:translate(-50%,-50%);width:22px;height:22px;padding:0;line-height:18px;border-radius:50%;border:1.5px solid #2f5d50;background:#fff;color:#2f5d50;font:italic 700 12px/18px Georgia,serif;cursor:pointer;pointer-events:auto;box-shadow:0 2px 8px #193c3530;z-index:2}
.battery-info:hover{background:#2f5d50;color:#fff}
.battery-card{position:absolute;transform:translate(-50%,-50%);padding:0;border:1.5px solid #9fb8a7;border-radius:10px;background:#fbfbf8;cursor:pointer;pointer-events:auto;box-shadow:0 2px 10px #193c3522;overflow:hidden;z-index:2}
.battery-card img{width:100%;height:100%;object-fit:contain;display:block}
.battery-card .bi{position:absolute;top:4px;right:4px;width:22px;height:22px;border-radius:50%;border:1.5px solid #2f5d50;background:#fff;color:#2f5d50;font:italic 700 13px/19px Georgia,serif;text-align:center}
.battery-card:hover{border-color:#2f5d50}`,up=[["sp","Air pressure (kgf/cm\xB2)",.13,.45,.005,.145,3],["sd","Orifice dia. (mm)",.03,.3,.01,.1,2],["sg","Electrolyte sp. gravity",1,1.3,.01,1.28,2],["sh2","Real battery height (cm)",10,60,1,25,0],["sv","Bubble display scale",1,3,.1,1,1],["so","Case clarity",.05,.8,.01,.16,2],["sl","Length L (model)",1,3,.05,1.9,2],["sw","Width W (model)",.6,2,.05,1,2],["sh","Height (model)",1,4,.05,2.8,2]],Vn=null,Bo=null,Rl=null;function dp(){if(Rl)return Rl;let i=(s,r,o)=>new pt({color:s,roughness:r,metalness:o}),e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d");t.fillStyle="#f2c56e",t.fillRect(0,0,512,256),t.fillStyle="#2a2016";for(let s=0;s<4;s++)for(let r=0;r<12;r++)t.fillRect(r*42.6+s%2*21+8,28+s*52,20,22);let n=new Mn(e);return n.colorSpace=Mt,n.wrapS=ri,Rl={M:i,lidM:i(15260064,.7,0),steel:i(12369084,.3,.9),rubberM:i(1908513,.8,0),holeM:i(921360,.9,0),octM:i(4016700,.55,.45),bronzeM:i(9071178,.5,.6),redM:i(13121323,.5,0),clearM:new Ut({color:15922422,transparent:!0,opacity:.45,roughness:.08,transmission:.4,side:qt}),hoseM:new Ut({color:15721656,transparent:!0,opacity:.6,roughness:.12,transmission:.5,side:qt}),ventM:new pt({map:n,roughness:.6}),ventTopM:i(15910254,.6,0)},Rl}function fp({W:i=1,L:e=1.9,nippleHose:t=!0,hose:n=t,centre:s=[1.3,2.25,3.4,4.4]}={}){let r=dp(),o=new it,a=i,l=0,c=(p,_,y,v,R)=>{let S=new ge(p,_);return S.position.set(y,v,R),S.castShadow=S.receiveShadow=!0,o.add(S),S},u=(p,_,y)=>new vt(p,p,_,y||40),h=(p,_,y,v,R)=>c(new hl(p.map(([S,E])=>new ae(S,E)),48),_,y,v,R),d=p=>(.1+.16*p-.5)*e;function f(p,_,y){y==="oct"?c(new vt(.12*a,.12*a,.03*a,8),r.octM,p,.015*a,_).rotation.y=Math.PI/8:h([[0,0],[.118*a,0],[.12*a,.012*a],[.112*a,.03*a],[.09*a,.026*a],[.08*a,.012*a],[0,.012*a]],r.steel,p,0,_);let v=.012*a;for(let R=0;R<4;R++)c(u((.078-R*.003)*a,.011*a,32),r.rubberM,p,v+.0055*a,_),v+=.012*a;if(c(u(.022*a,.004*a,20),r.holeM,p,v+.001*a,_),y==="post"){c(u(.02*a,.3*a,16),r.steel,p,v+.15*a,_);for(let R=0;R<9;R++)c(new kn(.022*a,.004*a,6,20),r.steel,p,v+.05*a+R*.018*a,_).rotation.x=Math.PI/2}}for(let p=0;p<2;p++)for(let _=0;_<6;_++)f((p?.26:-.26)*i,d(_),_===0||_===5?"post":p===0&&_===2?"oct":"");let m=d(s[0]);if(t&&(c(new vt(.085*a,.085*a,.015*a,8),r.bronzeM,0,l+.0075*a,m),c(u(.032*a,.045*a,24),r.rubberM,0,l+.037*a,m),c(new vt(.014*a,.02*a,.06*a,20),r.rubberM,0,l+.09*a,m),n)){let p=new Eo([[0,l+.08,m],[0,l+.3,m],[-.08,l+.48,m+.08],[-.32,l+.52,m+.2],[-.5,l+.42,m+.3]].map(_=>new C(..._)));c(new Di(p,60,.022*a,12,!1),r.hoseM,0,0,0)}m=d(s[1]),c(u(.095*a,.02*a),r.rubberM,0,l+.01*a,m),c(new vt(.085*a,.085*a,.22*a,48,1,!0),r.ventM,0,l+.13*a,m),c(u(.086*a,.012*a),r.ventTopM,0,l+.246*a,m);let x={x:0,y:l+.02*a,z:m,r:.085*a,h:.22*a},g=new C(0,l+.12*a,d(s[0]));m=d(s[2]),h([[0,0],[.105*a,0],[.108*a,.01*a],[.07*a,.016*a],[0,.016*a]],r.steel,0,l,m),c(u(.06*a,.2*a,40),r.clearM,0,l+.116*a,m).castShadow=!1;for(let[p,_]of[[.06,r.redM],[.08,r.redM],[.12,r.rubberM]])c(new kn(.061*a,.004*a,6,40),_,0,l+p*a,m).rotation.x=Math.PI/2;m=d(s[3]),c(new kn(.07*a,.012*a,10,40),r.steel,0,l+.004*a,m).rotation.x=Math.PI/2,c(u(.05*a,.003*a,32),r.holeM,0,l+.002*a,m);for(let p of[-.45,.45])c(new ci(.035*a,20,10,0,Math.PI*2,0,Math.PI/2),r.lidM,0,l,p*e);return{group:o,vent:x,nipple:g}}var ib=new C(Math.sin(1.02)*Math.cos(3.927),Math.cos(1.02),Math.sin(1.02)*Math.sin(3.927));function pp(i,e,t){let{x:n,z:s}=i.nipple,r=t*.86,o=e*.075,a=n>0?-1:1,l=-r+o,c=new ss;c.add(new ai(new C(0,.015,0),new C(0,l,0)));let u=new C(0,l,0),h=new C(a*2*o,l,0);c.add(new Ao(u,new C(0,l-o*1.33,0),new C(a*2*o,l-o*1.33,0),h)),c.add(new ai(h,new C(a*2*o,l+t*.12,0)));let d=new ge(new Di(c,80,e*.028,16,!1),new pt({color:2653087,metalness:.15,roughness:.35}));d.name="Internal air inlet downpipe",d.position.set(n,0,s),i.group.add(d)}var Ds=null;function sb(){if(Ds)return Ds;let i=document.createElement("canvas");i.width=256,i.height=512;let e=i.getContext("2d");e.fillStyle="#123638",e.fillRect(0,0,256,512);for(let t=0;t<46;t++){let n=t*5.6+t%3,s=3+t*37%5,r=t*1.7;for(let[o,a]of[[4.2,"#1d5154"],[2.2,"#3b8486"],[.9,"#7cc0bd"]]){e.strokeStyle=a,e.lineWidth=o,e.beginPath();for(let l=0;l<=512;l+=6){let c=n+Math.sin(l/23+r)*s+Math.sin(l/7+r*2)*1.2;l?e.lineTo(c,l):e.moveTo(c,l)}e.stroke()}}return e.fillStyle="#e8d9a0",e.fillRect(0,0,10,512),e.fillRect(246,0,10,512),e.fillRect(0,500,256,12),Ds=new Mn(i),Ds.colorSpace=Mt,Ds.wrapS=ri,Ds.anisotropy=4,Ds}function mp({centre:i,opaque:e=!1,caseColor:t=14478580,caseOpacity:n=.22,edgeColor:s=4016709,coverColor:r=4609116,cutaway:o=!1}={}){let u=dp(),h=new it,d=(w,M,L,V)=>{let O=new ge(w,M);return O.position.y=L,V&&(O.renderOrder=V),h.add(O),O};e||d(new st(1*.96,2.8*.8,1.9*.96),new pt({color:8376768,transparent:!0,opacity:.35,depthWrite:!1}),2.8*.42,2);let f=[];for(let w=0;w<2;w++)for(let M=0;M<6;M++){let L=w?.26:-.26,V=(.1+.16*M-.5)*1.9,O=new ge(new st(.2,2.8*.6,.035),new pt({color:7040885,roughness:.6,metalness:.6}));O.position.set(L,.2+2.8*.3,V),e||h.add(O),f.push({x:L,z:V})}if(e&&o){let w=.6719999999999999,M=new Lr({color:r,emissive:new Ce(r).multiplyScalar(.35)});d(new st(1,w,1.9),M,2.8-w/2,3);let V=(O=>{let G=sb().clone();return G.needsUpdate=!0,G.repeat.set(O,1),new Lr({map:G,emissive:795172})})(1);d(new st(1,2.8-w,1.9),[V,V,M,M,M,M],(2.8-w)/2,3)}else d(new st(1,2.8,1.9),e?new Lr({color:r,emissive:new Ce(r).multiplyScalar(.35)}):new Ut({color:t,transparent:!0,opacity:n,roughness:.05,side:qt,depthWrite:!1}),2.8/2,3);let m=new On(new rs(new st(1,2.8,1.9)),new An({color:s}));m.position.y=2.8/2,h.add(m),d(new st(1*1.02,.06,1.9*1.02),u.lidM,2.8-.03);let x=fp({W:1,L:1.9,hose:!1,centre:i});x.group.position.y=2.8,h.add(x.group),pp(x,1,2.8);let g=14,p=f.length*g,_=2.8*.82,y=new Pi(new ci(.028,8,6),new mt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}),p);y.renderOrder=4,y.frustumCulled=!1,e||h.add(y);let v=Array.from({length:p},()=>Math.random()),R=new It,S=xp(420);x.group.add(S.points);function E(w,M,L){for(let V=0;V<p;V++){let O=f[Math.floor(V/g)];v[V]=(v[V]+w*.55*(.8+.4*(V*37%10)/10))%1;let G=M>0&&V%g/g<.35+.65*M,re=.12+v[V]*(_-.12);R.position.set(O.x+.06*Math.sin(V*1.7+v[V]*9),re,O.z+.03*Math.cos(V*2.3+v[V]*7)),R.scale.setScalar(G?.7+v[V]*.6:0),R.updateMatrix(),y.setMatrixAt(V,R.matrix)}y.instanceMatrix.needsUpdate=!0,S.update(w,M,x.vent,L,!1)}let I=x.nipple.clone().add(new C(0,2.8,0));return{group:h,update:E,nipple:I,size:{W:1,L:1.9,H:2.8}}}function gp(i,e){let t=(r,o)=>{let a=new C().crossVectors(o,r).normalize(),l=new C().crossVectors(r,a);return new je().makeBasis(a,l,r)},n=t(ib.clone(),new C(0,1,0)),s=t(e.clone().normalize(),i.clone().normalize());return new cn().setFromRotationMatrix(s.multiply(n.transpose()))}function xp(i=700){let e=new ft,t=new Float32Array(i*3),n=new Float32Array(i),s=new Float32Array(i);e.setAttribute("position",new ht(t,3)),e.setAttribute("aAlpha",new ht(n,1)),e.setAttribute("aSize",new ht(s,1));let r=new Yt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:400},uPersp:{value:1}},vertexShader:"attribute float aAlpha;attribute float aSize;varying float vAl;uniform float uScale;uniform float uPersp;void main(){vAl=aAlpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=aSize*uScale/mix(1.,-mv.z,uPersp);}",fragmentShader:"varying float vAl;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=pow(1.-r,1.6)*vAl;if(a<.004)discard;gl_FragColor=vec4(mix(vec3(.62,.72,.8),vec3(.45,.56,.66),r*r),a);}"}),o=new Fn(e,r);o.frustumCulled=!1,o.renderOrder=6;let a=Array.from({length:i},()=>({age:Math.random(),life:1.2+Math.random()*.8,live:!1}));function l(c,u,h,d,f){r.uniforms.uScale.value=d,r.uniforms.uPersp.value=f?1:0;for(let m=0;m<i;m++){let x=a[m];if(x.age+=c/x.life,x.age>=1&&(x.age%=1,x.live=Math.random()<u,x.a=Math.random()*6.283,x.h=.15+Math.random()*.75,x.sp=.6+Math.random()*.8),!x.live||!h){n[m]=0;continue}let g=x.age,p=h.r/.085,_=h.r+g*.22*x.sp*p,y=h.y+x.h*h.h+g*g*.55*x.sp*p;t[m*3]=(h.x||0)+Math.cos(x.a)*_,t[m*3+1]=y,t[m*3+2]=h.z+Math.sin(x.a)*_,s[m]=(.03+g*.16)*p,n[m]=u*.85*Math.min(1,g/.06)*Math.pow(1-g,1.2)}e.attributes.position.needsUpdate=e.attributes.aAlpha.needsUpdate=e.attributes.aSize.needsUpdate=!0}return{points:o,update:l}}{let i=document.createElement("style");i.textContent=nb,document.head.append(i)}function uu({side:i,pressure:e,title:t}){Vn||rb(),Vn.querySelector("h2").textContent=t||"Battery cell \xB7 "+(i==="stbd"?"STBD":"PORT")+" \u2014 transparent with air bubbling";let n=Vn.querySelector("#bd-sp");n.value=String(Math.min(+n.max,Math.max(+n.min,e))),Vn.showModal(),Bo.resize(),Bo.physChange(),Bo.start()}function rb(){Vn=document.createElement("dialog"),Vn.id="battery-detail",Vn.innerHTML=`<div class="bd-head"><h2></h2><button id="bd-close">Close \xD7</button></div>
<div class="bd-views">
 <button data-view="drawing">Drawing view</button><button data-view="top">Top close-up</button>
 <button data-view="front">Front</button><button data-view="side">Side zoom</button>
 <button id="bd-rb">Auto-rotate: off</button><button id="bd-bb">Bubbles: on</button>
</div>
<div id="bd-c"></div>
<div class="bd-panel"><div style="font-weight:600;margin-bottom:6px">Air flow and bubble physics (live)</div><div id="bd-ro"></div></div>
<div class="bd-sliders">${up.map(([i,e,t,n,s,r])=>`<span>${e}</span><input type="range" id="bd-${i}" min="${t}" max="${n}" step="${s}" value="${r}"><span id="bd-v${i}"></span>`).join("")}</div>
<div class="bd-note">Pressure starts at this branch's PG reading (hand reducer ON 0.13\u20130.16, OFF 0.45 kgf/cm\xB2). Assumptions: 12 air orifices (one under each plate), discharge coefficient 0.6, air at 20 \xB0C, supply pressure measured at the orifices, surface tension 0.073 N/m. Drag to rotate, scroll or pinch to zoom.</div>`,document.body.append(Vn),Bo=ob(Vn),Vn.querySelector("#bd-close").onclick=()=>Vn.close(),Vn.addEventListener("close",()=>Bo.stop())}function ob(i){let e=B=>i.querySelector("#bd-"+B),t=B=>+e(B).value,n=e("c"),s=new oi,r=new Xt(16,680/520,1,300),o=new is({antialias:!0,alpha:!0});o.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),o.shadowMap.enabled=!0,o.shadowMap.type=No,n.appendChild(o.domElement),s.add(new hs(16777215,9079434,.9*Math.PI));let a=new Qn(16777215,.8*Math.PI);a.position.set(-6,10,-4),a.castShadow=!0,a.shadow.mapSize.width=2048,a.shadow.mapSize.height=2048;let l=a.shadow.camera;l.left=-8,l.right=8,l.top=8,l.bottom=-8,l.near=1,l.far=40,s.add(a);let c=new Qn(16777215,.35*Math.PI);c.position.set(6,3,5),s.add(c);let u=new ge(new un(60,60),new Pr({opacity:.2}));u.rotation.x=-Math.PI/2,u.receiveShadow=!0,s.add(u);let h=(B,de,_e)=>new pt({color:B,roughness:de,metalness:_e}),d=h(10659756,.45,.5),f=h(12369084,.3,.9),m=h(13148746,.35,.85),x=h(3026478,.6,.3),g=h(3107436,.7,.3),p=new Ut({color:15260064,transparent:!0,opacity:.4,roughness:.05,metalness:0,side:qt,depthWrite:!1}),_=new pt({color:2064352,transparent:!0,opacity:.55,roughness:.1,metalness:0,depthWrite:!1}),y=new pt({color:16777215,transparent:!0,opacity:.8,roughness:.05,metalness:.1,depthWrite:!1}),v=new it;s.add(v);let R=new it;s.add(R);let S=new ci(1,12,9);function E(B,de,_e,xe,Je,ke){let He=new ge(B,de);return He.position.set(_e,xe,Je),ke||(He.castShadow=!0,He.receiveShadow=!0),v.add(He),He}let I=(B,de,_e)=>new vt(B,B,de,_e||40),w=(B,de)=>new vt(B,B,de,6);function M(B,de,_e,xe,Je){let ke=E(new kn(xe,.012*Je,8,32),f,B,de,_e);ke.rotation.x=Math.PI/2,E(I(xe*.75,.006*Je),m,B,de+.003*Je,_e),E(I(xe*.22,.01*Je,16),x,B,de+.006*Je,_e)}function L(B,de,_e,xe){let Je=.12*xe,ke=de;E(I(Je*1.04,.02*xe),f,B,ke+.01*xe,_e),ke+=.02*xe,E(w(Je,.11*xe),f,B,ke+.055*xe,_e).rotation.y=Math.PI/6,ke+=.11*xe,E(I(.082*xe,.17*xe),m,B,ke+.085*xe,_e),ke+=.17*xe,M(B,ke,_e,.066*xe,xe)}function V(B,de,_e,xe){let Je=de;E(I(.17*xe,.02*xe),f,B,Je+.01*xe,_e),Je+=.02*xe,E(w(.16*xe,.13*xe),f,B,Je+.065*xe,_e).rotation.y=Math.PI/6,Je+=.13*xe,E(w(.14*xe,.12*xe),f,B,Je+.06*xe,_e),Je+=.12*xe,M(B,Je,_e,.075*xe,xe)}function O(B,de,_e,xe){E(w(.1*xe,.06*xe),f,B,de+.03*xe,_e).rotation.y=Math.PI/6}let G=new C(0,1.4,0),re=1.4,J=20,he=2.8,ee=1,me=1.9,Me=[],Le=2,Xe=!0,rt=.12,se=2500,le=new Pi(S,y,se);le.frustumCulled=!1,le.renderOrder=4,R.add(le);let we=[],fe=new It,De=[];for(let B=0;B<se;B++)we.push({a:!1});function Se(){De=[];for(let B=se-1;B>=0;B--)we[B].a=!1,De.push(B)}Se();let Fe=9.81,$e=101325,te=98066.5,pe=.6,P=.073,D={Q:0,db:0,f:0,u:0,dPe:0,s:.09,depth:0,Ph:0,Pg:0,rho:1280,dispScale:1,tRise:0,alive:0,hold:0,acc:[]},U=(B,de)=>Math.sqrt(2*P/(de*B)+Fe*B/2)*Math.tanh(B/.0015);function ie(){let B=t("sp")*te,de=t("sg"),_e=1e3*de,xe=t("sd")*.001,ke=t("sh2")/100/he,He=(Le-rt)*ke,nn=_e*Fe*He,Tt=B-nn,Ft=0,Kt=0,Bt=0,sn=0;if(Tt>0){let mi=1.204*($e+B)/$e,Kr=Math.PI*xe*xe/4,T=pe*Math.sqrt(2*Tt/mi);Ft=Kr*T;let z=Math.PI*xe*P/(_e*Fe),j=1.378*Math.pow(Ft,1.2)/Math.pow(Fe,.6),Q=Math.max(z,j);Kt=Math.cbrt(6*Q/Math.PI),Bt=Ft/Q,sn=U(Kt,_e)}Object.assign(D,{Q:Ft,db:Kt,f:Bt,u:sn,dPe:Tt,s:ke,depth:He,Ph:nn,Pg:B,rho:_e}),D.dispScale=t("sv"),D.tRise=sn>0?He/sn:0,D.alive=12*Bt*D.tRise;let Pn=ee*ke*me*ke;D.hold=sn>0&&Pn>0?12*Ft/Pn/sn:0,D.acc=Me.map(()=>Bt>0?Math.random()/Bt:0);let Zr=[["Supply pressure",(B/te).toFixed(3)+" kgf/cm\xB2  ("+(B/1e3).toFixed(1)+" kPa)"],["Electrolyte head at orifice ("+(He*100).toFixed(1)+" cm)",(nn/te).toFixed(3)+" kgf/cm\xB2"],["Net driving pressure",Tt>0?(Tt/te).toFixed(3)+" kgf/cm\xB2":"no flow (head exceeds supply)"],["Air flow per orifice",Tt>0?(Ft*1e6).toFixed(2)+" mL/s":"0"],["Total air flow (12 orifices)",Tt>0?(12*Ft*6e4).toFixed(2)+" L/min":"0"],["Bubble diameter",Tt>0?(Kt*1e3).toFixed(2)+" mm":"-"],["Bubbles per second, per orifice",Tt>0?Bt.toFixed(0)+" Hz":"-"],["Bubble rise speed",Tt>0?(sn*100).toFixed(1)+" cm/s":"-"],["Time to reach surface",Tt>0?D.tRise.toFixed(2)+" s":"-"],["Bubbles in liquid at once",Tt>0?Math.round(D.alive)+(D.alive>se?" (display capped at "+se+")":""):"-"],["Gas hold-up (volume fraction)",Tt>0?(D.hold*100).toFixed(2)+" %":"-"]];e("ro").innerHTML=Zr.map(mi=>"<span>"+mi[0]+"</span><span>"+mi[1]+"</span>").join("");for(let[mi,,,,,,Kr]of up)e("v"+mi).textContent=t(mi).toFixed(Kr)}function W(B,de){if(!De.length)return;let _e=De.pop(),xe=we[_e],Je=Me[B],ke=D.db*(.88+.24*Math.random());xe.a=!0,xe.d=ke,xe.u=U(ke,D.rho),xe.x0=Je.x+(Math.random()-.5)*.003/D.s,xe.z0=Je.z+(Math.random()-.5)*.003/D.s,xe.vx=(Math.random()-.5)*.012/D.s,xe.vz=(Math.random()-.5)*.012/D.s,xe.y=rt+de,xe.t=0,xe.ph=Math.random()*6.28}function Y(B){fe.position.set(0,-50,0),fe.scale.set(0,0,0),fe.updateMatrix(),le.setMatrixAt(B,fe.matrix)}function oe(B){if(D.f>0){let ke=1/D.f;for(let He=0;He<Me.length;He++)for(D.acc[He]+=B;D.acc[He]>=ke;)D.acc[He]-=ke,W(He,D.acc[He]*D.u/D.s)}let de=D.s,_e=$e+D.rho*Fe*D.depth,xe=ee*.47,Je=me*.47;for(let ke=0;ke<se;ke++){let He=we[ke];if(!He.a){Y(ke);continue}if(He.y+=He.u/de*B,He.t+=B,He.y>=Le){He.a=!1,De.push(ke),Y(ke);continue}let nn=He.d/de,Tt=.4*nn,Ft=He.x0+He.vx*He.t+Tt*Math.sin(6.283*7*He.t+He.ph),Kt=He.z0+He.vz*He.t+Tt*Math.cos(6.283*6*He.t+He.ph);Ft=Math.max(-xe,Math.min(xe,Ft)),Kt=Math.max(-Je,Math.min(Je,Kt));let Bt=$e+D.rho*Fe*(Le-He.y)*de,sn=Math.cbrt(_e/Bt),Pn=nn/2*sn*D.dispScale,Zr=He.d>.002?.86:1;fe.position.set(Ft,He.y,Kt),fe.scale.set(Pn,Pn*Zr,Pn),fe.updateMatrix(),le.setMatrixAt(ke,fe.matrix)}le.instanceMatrix.needsUpdate=!0}function A(){if(Se(),D.f<=0){oe(.001);return}let B=Math.min(150,Math.ceil((D.tRise+.3)/.02));for(let de=0;de<B;de++)oe(.02)}function b(B,de,_e){for(;v.children.length;)v.children.pop().geometry?.dispose();he=_e,ee=de,me=B,Le=_e*.86;let xe=E(new st(de,_e,B),p,0,_e/2,0,!0);xe.renderOrder=3;let Je=new On(new rs(new st(de,_e,B)),new An({color:11048282}));Je.position.y=_e/2,v.add(Je);let ke=E(new st(de*.96,Le-.06,B*.96),_,0,.06+(Le-.06)/2,0,!0);ke.renderOrder=2,E(new st(de*1.02,.06,B*1.02),h(15260064,.7,0),0,_e-.03,0),E(new st(de*1.02,.06,B*1.02),d,0,.03,0),Me=[];let He=_e*.6,nn=.2;for(let Ft=0;Ft<2;Ft++)for(let Kt=0;Kt<6;Kt++){let Bt=(.1+.16*Kt-.5)*B,sn=(Ft?.26:-.26)*de;E(new st(.2*de,He,.035),g,sn,nn+He/2,Bt);let Pn=_e-.06-(nn+He);E(I(.03*de,Pn,16),m,sn,nn+He+Pn/2,Bt),E(I(.04*de,.05,20),x,sn,.085,Bt),Me.push({x:sn,z:Bt})}let Tt=fp({W:de,L:B});Tt.group.position.y=_e,v.add(Tt.group),pp(Tt,de,_e),k={...Tt.vent,y:Tt.vent.y+_e},J=Math.max(B,_e,de)*6.9}let k=null,X=xp();s.add(X.points);function $(B){let de=12*D.Q*6e4,_e=k&&Xe&&D.f>0?Math.min(1,.35+de/1.2):0;X.update(B,_e,k,o.domElement.height/(2*Math.tan(r.fov*Math.PI/360)),!0)}let K=3.927,Ae=1.08,ve=20,Te=K,Ke=Ae,ue=ve,Pe=!1,qe=!1,Ze=1;function Ue(B,de,_e,xe){Te=B,Ke=de,Pe=!1,qe=_e,Ze=xe,ue=J*xe,re=_e?he:he/2,e("rb").textContent="Auto-rotate: off"}let ot={drawing:[3.927,1.08,!1,1],top:[3.927,1.08,!0,.42],front:[Math.PI,Math.PI/2,!1,1],side:[Math.PI/2,Math.PI/2,!1,.6]};i.querySelectorAll("[data-view]").forEach(B=>B.onclick=()=>Ue(...ot[B.dataset.view])),e("rb").onclick=()=>{Pe=!Pe,e("rb").textContent="Auto-rotate: "+(Pe?"on":"off")},e("bb").onclick=()=>{Xe=!Xe,R.visible=Xe,e("bb").textContent="Bubbles: "+(Xe?"on":"off")};function et(){b(t("sl"),t("sw"),t("sh")),ie(),A(),ue=J*Ze,re=qe?he:he/2}function yt(){ie(),A()}["sl","sw","sh"].forEach(B=>e(B).addEventListener("input",et)),["sp","sd","sg","sh2"].forEach(B=>e(B).addEventListener("input",yt)),e("sv").addEventListener("input",()=>{D.dispScale=t("sv"),e("vsv").textContent=D.dispScale.toFixed(1)}),e("so").addEventListener("input",()=>{let B=t("so");p.opacity=B,_.opacity=.12+B*1,e("vso").textContent=B.toFixed(2)}),et(),ve=ue,G.y=re;let F=!1,Ie=0,ne=0,ce=0,Re={};n.addEventListener("pointerdown",B=>{F=!0,Ie=B.clientX,ne=B.clientY,Re[B.pointerId]=B,n.setPointerCapture(B.pointerId),n.style.cursor="grabbing"}),n.addEventListener("pointerup",B=>{F=!1,delete Re[B.pointerId],ce=0,n.style.cursor="grab"}),n.addEventListener("pointermove",B=>{Re[B.pointerId]=B;let de=Object.keys(Re);if(de.length===2){let _e=Re[de[0]],xe=Re[de[1]],Je=Math.hypot(_e.clientX-xe.clientX,_e.clientY-xe.clientY);ce&&(ue=Math.max(J*.15,Math.min(J*2,ue*ce/Je))),ce=Je;return}F&&(Te-=(B.clientX-Ie)*.008,Ke=Math.max(.05,Math.min(Math.PI-.05,Ke-(B.clientY-ne)*.008)),Ie=B.clientX,ne=B.clientY,Pe=!1)}),n.addEventListener("wheel",B=>{B.preventDefault(),ue=Math.max(J*.15,Math.min(J*2,ue*(1+B.deltaY*.001)))},{passive:!1});function N(){let B=n.clientWidth||680,de=n.clientHeight||520;r.aspect=B/de,r.updateProjectionMatrix(),o.setSize(B,de)}window.addEventListener("resize",N);let Z=performance.now(),ye=0;function Ee(){ye=requestAnimationFrame(Ee);let B=performance.now(),de=Math.min(.05,(B-Z)/1e3);Z=B,Pe&&(Te+=.006),Xe&&oe(de),$(de),K+=(Te-K)*.12,Ae+=(Ke-Ae)*.12,ve+=(ue-ve)*.12,G.y+=(re-G.y)*.12,r.position.set(G.x+ve*Math.sin(Ae)*Math.cos(K),G.y+ve*Math.cos(Ae),G.z+ve*Math.sin(Ae)*Math.sin(K)),r.lookAt(G),o.render(s,r)}return{resize:N,physChange:yt,start(){ye||(Z=performance.now(),Ee())},stop(){cancelAnimationFrame(ye),ye=0}}}function du(i,e){if(e===Jf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Fo||e===Ml){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Fo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Or=class extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Du(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=us.extractUrlBase(e);o=us.resolveURL(c,this.path)}else o=us.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Lo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Mp){try{o[ut.KHR_BINARY_GLTF]=new Nu(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Hu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ut.KHR_MATERIALS_UNLIT:o[h]=new xu;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[h]=new Uu(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[h]=new Ou;break;case ut.KHR_MESH_QUANTIZATION:o[h]=new Fu;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ab(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gu=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ce(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],dn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Qn(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vl(u),c.distance=h;break;case"spot":c=new xl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},xu=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(s)}},vu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},yu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},bu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],dn),Promise.all(r)}},Tu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Eu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],dn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}},Au=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ut}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Cu=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Iu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Pu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Lu=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Du=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Gn.TRIANGLES&&c.mode!==Gn.TRIANGLE_STRIP&&c.mode!==Gn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let m of h){let x=new je,g=new C,p=new cn,_=new C(1,1,1),y=new Pi(m.geometry,m.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),y.setMatrixAt(v,x.compose(g,p,_));for(let v in l)if(v==="_COLOR_0"){let R=l[v];y.instanceColor=new Ps(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);It.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Mp="glTF",ko=12,vp={JSON:1313821514,BIN:5130562},Nu=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ko),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ko,r=new DataView(e,ko),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===vp.JSON){let c=new Uint8Array(e,ko+o,a);this.content=n.decode(c)}else if(l===vp.BIN){let c=ko+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=ku[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=ku[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Ur[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let x=f.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}h(f)},a,c,dn,d)})})}},Ou=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fu=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},Cl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*c,x=m-c,g=-2*f+3*d,p=f-d,_=1-g,y=p-d+h;for(let v=0;v!==a;v++){let R=o[x+v+a],S=o[x+v+l]*u,E=o[m+v+a],I=o[m+v]*u;r[v]=_*R+y*S+g*E+p*I}return r}},lb=new cn,Bu=class extends Cl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return lb.fromArray(r).normalize().toArray(r),r}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yp={9728:ln,9729:_n,9984:$h,9985:uo,9986:dr,9987:ii},_p={33071:Ei,33648:vo,10497:ri},fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cb={CUBICSPLINE:void 0,LINEAR:Tr,STEP:Sr},pu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),i.DefaultMaterial}function Ns(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ub(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function db(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fb(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+mu(t.attributes):e=i.indices+":"+mu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+mu(i.targets[n]);return e}function mu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function zu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function pb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var mb=new je,Hu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ab,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new gl(this.options.manager):this.textureLoader=new yl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ns(r,a,s),Bi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(us.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=fu[s.type],a=Ur[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ht(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=fu[s.type],c=Ur[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(f&&f!==h){let p=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(_);y||(x=new c(a,p*f,s.count*f/u),y=new Cr(x,f/u),t.cache.add(_,y)),g=new Is(y,l,d%f/u,m)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),g=new ht(x,l,m);if(s.sparse!==void 0){let p=fu.SCALAR,_=Ur[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,R=new _(o[1],y,s.sparse.count*p),S=new c(o[2],v,s.sparse.count*l);a!==null&&(g=new ht(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,I=R.length;E<I;E++){let w=R[E];if(g.setX(w,S[E*l]),l>=2&&g.setY(w,S[E*l+1]),l>=3&&g.setZ(w,S[E*l+2]),l>=4&&g.setW(w,S[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=yp[d.magFilter]||_n,u.minFilter=yp[d.minFilter]||ii,u.wrapS=_p[d.wrapS]||ri,u.wrapT=_p[d.wrapT]||ri,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ln&&u.minFilter!==_n,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new en(x);g.needsUpdate=!0,d(g)}),t.load(us.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Bi(h,o),h.userData.mimeType=o.mimeType||pb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new So,hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new An,hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return pt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let h=s[ut.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],dn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Mt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=qt);let u=r.alphaMode||pu.OPAQUE;if(u===pu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===pu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==mt){let h=r.emissiveFactor;a.emissive=new Ce().setRGB(h[0],h[1],h[2],dn)}return r.emissiveTexture!==void 0&&o!==mt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Bi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ns(s,h,r),h})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return bp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=fb(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=bp(new ft,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?hb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let x=u[f],g=o[f],p,_=c[f];if(g.mode===Gn.TRIANGLES||g.mode===Gn.TRIANGLE_STRIP||g.mode===Gn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ja(x,_):new ge(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Gn.TRIANGLE_STRIP?p.geometry=du(p.geometry,Ml):g.mode===Gn.TRIANGLE_FAN&&(p.geometry=du(p.geometry,Fo));else if(g.mode===Gn.LINES)p=new On(x,_);else if(g.mode===Gn.LINE_STRIP)p=new Li(x,_);else if(g.mode===Gn.LINE_LOOP)p=new il(x,_);else if(g.mode===Gn.POINTS)p=new Fn(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&db(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Bi(p,r),g.extensions&&Ns(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ns(s,h[0],r),h[0];let d=new it;r.extensions&&Ns(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(Sl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ts(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new je;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new el(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],x=f.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,_=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let _=0,y=d.length;_<y;_++){let v=d[_],R=f[_],S=m[_],E=x[_],I=g[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let w=n._createAnimationTracks(v,R,S,E,I);if(w)for(let M=0;M<w.length;M++)p.push(w[M])}return new ml(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,mb)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new wo:c.length>1?u=new it:c.length===1?u=c[0]:u=new It,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Bi(u,r),r.extensions&&Ns(n,u,r),r.matrix!==void 0){let h=new je;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new it;n.name&&(r.name=s.createUniqueName(n.name)),Bi(r,n),n.extensions&&Ns(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof hn||d instanceof en)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ds[r.path]===ds.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ds[r.path]){case ds.weights:c=Ni;break;case ds.rotation:c=Ui;break;case ds.position:case ds.scale:c=Oi;break;default:n.itemSize===1?c=Ni:c=Oi;break}let u=s.interpolation!==void 0?cb[s.interpolation]:Tr,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+ds[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ui?Bu:Cl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gb(i,e,t){let n=e.attributes,s=new xn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){let u=zu(Ur[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,l=new C;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=zu(Ur[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new En;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function bp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=ku[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return dt.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Bi(i,e),gb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ub(i,e.targets,t):i})}var xb=!0;function vb(i){let e=null;i.traverse(s=>{if(!s.isMesh)return;let r=s.name||"",o=[].concat(s.material)[0];!e&&o?.name==="Cream enamel"&&(e=o),(/cut face/i.test(r)||/cut face/i.test(o?.name||"")||/^Motor[_ |]*Dark[_ ]cavity/i.test(r))&&(s.visible=!1)}),e||(e=new pt({color:"#e8e2c4",roughness:.6}));let t=new it;t.name="Closed motor covers";let n=(s,r,o,a,l)=>{let c=new ge(s,e);c.position.set(r,o,a),l&&(c.rotation.z=l),c.castShadow=c.receiveShadow=!0,t.add(c)};return n(new vt(.177,.177,.2,64),-.282,.345,0,Math.PI/2),n(new st(.2,.322,.307),-.521,.315,-.0025),n(new st(.242,.242,.097),-.25,.255,.1825),n(new vt(.171,.171,.088,64),-.094,.345,0,Math.PI/2),i.add(t),i}var yb=null,Il=()=>yb||(yb=new Promise((i,e)=>new Or().load("assets/blower_assembly.glb",t=>i(xb?vb(t.scene):t.scene),void 0,e))),zo=4,wp=1.4,Sp=3;var _b=null,Tp=()=>_b||(_b=new Promise((i,e)=>new Or().load("assets/pump_set.glb",t=>i(t.scene),void 0,e))),Ep=6;var bb=`
#blower-detail{width:min(1000px,96vw);max-width:96vw;max-height:94dvh;padding:16px;border:1px solid #c4d7c8;border-radius:16px;background:#f4f5f7;color:#222;font-family:system-ui,Arial,sans-serif}
#blower-detail::backdrop{background:#193c3555}
#blower-detail .bl-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}
#blower-detail h2{font-size:18px;margin:0}
#blower-detail button{min-height:44px;padding:0 16px;cursor:pointer;border:1px solid #c4d7c8;border-radius:8px;background:#fff;color:#222;font:inherit;font-size:14px}
#blower-detail .bl-stage{position:relative;height:min(620px,72dvh);border-radius:12px;overflow:hidden;touch-action:none;background:#e8edf0}
#blower-detail canvas{display:block;width:100%;height:100%}
#blower-detail .bl-panel{position:absolute;left:12px;bottom:12px;width:min(290px,calc(100% - 24px));padding:14px;border-radius:12px;background:#ffffffe6;border:1px solid #d5dfe3;box-shadow:0 4px 16px #0001}
#blower-detail .bl-panel h3{margin:0 0 2px;font-size:15px}#blower-detail .bl-sub{color:#6b7a80;font-size:12px;margin-bottom:12px}
#blower-detail #bl-power{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;font-weight:600}
#blower-detail .bl-led{width:11px;height:11px;border-radius:50%;background:#e0483a;box-shadow:0 0 8px #e0483a}
#blower-detail #bl-power.on{background:#e3f5ea;border-color:#9fd6b3}#blower-detail #bl-power.on .bl-led{background:#22b45a;box-shadow:0 0 10px #22b45a}
#blower-detail .bl-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px}
#blower-detail .bl-row label{color:#6b7a80}#blower-detail input[type=range]{flex:1;accent-color:#22b45a}
#blower-detail .bl-status{display:flex;justify-content:space-between;margin-top:10px;font-variant-numeric:tabular-nums}
#blower-detail .bl-meter{height:6px;border-radius:3px;background:#dde5e9;overflow:hidden;margin-top:6px}#blower-detail .bl-meter>div{height:100%;width:0;background:linear-gradient(90deg,#4f8fc4,#9fd0f0)}
#blower-detail .bl-check{display:flex;gap:6px;align-items:center;margin-top:10px;color:#6b7a80;cursor:pointer}
#blower-detail .bl-warn{margin-top:8px;color:#c0392b;font-size:13px;min-height:1em}
#blower-detail .bl-hint{position:absolute;right:12px;bottom:12px;color:#6b7a80;font-size:12px}
#blower-detail .bl-views{display:flex;gap:6px;align-items:center}#blower-detail .bl-views button[aria-pressed="true"]{background:#1d4f6e;border-color:#1d4f6e;color:#fff}
@media(max-width:560px){#blower-detail .bl-hint{display:none}}`;{let i=document.createElement("style");i.textContent=bb,document.head.append(i)}var wt,hi;function Ap(i){wt||Mb(),wt.querySelector("h2").textContent=i.title+" \u2014 3D view",wt.querySelector("h3").textContent=i.title,hi.source=i,hi.show(i.kind||"blower"),hi.sync(),wt.showModal(),hi.resize(),hi.start()}function Mb(){wt=document.createElement("dialog"),wt.id="blower-detail",wt.innerHTML=`<div class="bl-head"><h2></h2><div class="bl-views" role="group" aria-label="View"><button type="button" data-v="top" aria-pressed="true">Top</button><button type="button" data-v="iso" aria-pressed="false">3D</button><button type="button" data-v="side" aria-pressed="false">Side</button><button id="bl-close">Close \xD7</button></div></div>
<div class="bl-stage"><div class="bl-panel"><h3></h3><div class="bl-sub"></div>
<button id="bl-power" type="button" aria-pressed="false"><span class="bl-led"></span><span id="bl-power-label">Power OFF</span></button>
<div class="bl-row"><label for="bl-speed">Speed</label><input id="bl-speed" type="range" min="20" max="100" value="100"><span id="bl-speed-val">100%</span></div>
<div class="bl-status"><span id="bl-what">Fan</span><b id="bl-state">Stopped</b></div><div class="bl-status"><span id="bl-qname">Airflow</span><b id="bl-flow">0 m\xB3/h</b></div><div class="bl-meter"><div id="bl-bar"></div></div>
<label class="bl-check"><input id="bl-air" type="checkbox" checked> Show air</label><div class="bl-warn" id="bl-warn" role="alert"></div></div>
<div class="bl-hint"></div></div>`,document.body.append(wt);let i=wt.querySelector(".bl-stage"),e=new is({antialias:!0});e.setPixelRatio(Math.min(devicePixelRatio,2)),e.toneMapping=Uo,e.shadowMap.enabled=!0,e.shadowMap.type=No,i.prepend(e.domElement);let t=new oi;t.background=new Ce(15265264);{let D=new oi,U=new ns(e),ie=new mt({color:new Ce(5,5,5),side:qt});D.background=new Ce(10134699);for(let[W,Y,oe,A]of[[6,1,0,-2],[1,6,-2.5,0],[6,.6,0,3],[.6,6,3,0]]){let b=new ge(new un(W,Y),ie);b.rotation.x=Math.PI/2,b.position.set(oe,4,A),D.add(b)}t.environment=U.fromScene(D,.04).texture,U.dispose()}let n=new Xt(35,1,.01,50),s=new C(-.15,.38,-.05),r={r:2.2,th:.6,ph:1.05},o=()=>{n.position.set(s.x+r.r*Math.sin(r.ph)*Math.cos(r.th),s.y+r.r*Math.cos(r.ph),s.z+r.r*Math.sin(r.ph)*Math.sin(r.th)),n.lookAt(s)};o();let a={top:{th:Math.PI/2,ph:.02},iso:{th:.6,ph:1.05},side:{th:Math.PI/2,ph:Math.PI*.49}},l=null,c=D=>wt.querySelectorAll(".bl-views [data-v]").forEach(U=>U.setAttribute("aria-pressed",String(U.dataset.v===D))),u=(D,U)=>{l=a[D],c(D),U?(r.th=l.th,r.ph=l.ph,l=null,o()):h()},h=()=>{if(!l)return;let D=.16;r.th+=(l.th-r.th)*D,r.ph+=(l.ph-r.ph)*D,o(),Math.abs(l.th-r.th)+Math.abs(l.ph-r.ph)<.002?(r.th=l.th,r.ph=l.ph,o(),l=null):requestAnimationFrame(h)};wt.querySelectorAll(".bl-views [data-v]").forEach(D=>D.onclick=()=>u(D.dataset.v)),t.add(new hs(16777215,12108488,.6));let d=new Qn(16777215,1.6);d.position.set(1.5,3,2),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:.5,far:8}),d.shadow.bias=-4e-4,t.add(d);let f=new ge(new li(4,64),new Pr({opacity:.18}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,t.add(f);let m=new _l(4,40,12831954,14081505);m.position.y=5e-4,t.add(m);let x=new Map,g=0,p=e.domElement;p.addEventListener("pointerdown",D=>{p.setPointerCapture(D.pointerId),x.set(D.pointerId,[D.clientX,D.clientY])}),p.addEventListener("pointermove",D=>{if(!x.has(D.pointerId))return;let[U,ie]=x.get(D.pointerId);if(x.set(D.pointerId,[D.clientX,D.clientY]),x.size===1)r.th+=(D.clientX-U)*.008,r.ph=Math.min(Math.PI*.495,Math.max(.02,r.ph-(D.clientY-ie)*.006)),l=null,c("");else{let[W,Y]=[...x.values()],oe=Math.hypot(W[0]-Y[0],W[1]-Y[1]);g&&(r.r=Math.min(6,Math.max(.6,r.r*g/oe))),g=oe}o()});let _=D=>{x.delete(D.pointerId),g=0};p.addEventListener("pointerup",_),p.addEventListener("pointercancel",_),p.addEventListener("wheel",D=>{D.preventDefault(),r.r=Math.min(6,Math.max(.6,r.r*Math.exp(D.deltaY*.001))),o()},{passive:!1});let y={x0:.025,x1:.155,z0:-.39,z1:-.14,y:.722},v=new C(.2,.345,0),R=null,S="blower",E=zo,I={},w={blower:{load:Il,rotor:"Rotor",rate:zo,target:[-.15,.38,-.05],r:2.2,sub:"P-31 blower \xB7 3D model \xB7 drag to turn, pinch or scroll to zoom",what:"Fan",q:"Airflow",hint:"Power and Speed run this blower on the circuit"},gauge:{load:()=>Promise.resolve(O()),rotor:"Needle",rate:0,target:[0,.06,.05],r:1.5,sub:"Pressure gauge (PG) \xB7 0\u20134 kg/cm\xB2 \xB7 drag to turn, pinch or scroll to zoom",what:"Gauge",q:"Pressure",hint:"Reads the live pressure at this tapping on the circuit"},pump:{load:Tp,rotor:"Shaft",rate:Ep,target:[-.1,.25,0],r:2.4,sub:"Cooling-water pump set \xB7 Blender model \xB7 drag to turn, pinch or scroll to zoom",what:"Pump",q:"Water flow",hint:"Power and Speed run this pump on the circuit"}},M=null,L=null;function V(D){let U=Math.round(D*100);if(U===L)return;L=U;let{c:ie,tex:W}=M,Y=ie.getContext("2d");Y.clearRect(0,0,512,512),Y.save(),Y.translate(256,256),Y.scale(2,2),Y.fillStyle="#f8fbf5",Y.beginPath(),Y.arc(0,0,126,0,7),Y.fill(),Y.strokeStyle="#1f3a33",Y.lineWidth=4,Y.beginPath(),Y.arc(0,0,121,0,7),Y.stroke(),Y.lineWidth=9,Y.strokeStyle="#d9534f",Y.beginPath(),Y.arc(0,0,106,(135+3.5/4*270)*Math.PI/180,405*Math.PI/180),Y.stroke(),Y.fillStyle=Y.strokeStyle="#1f3a33",Y.textAlign="center",Y.textBaseline="middle";for(let oe=0;oe<=40;oe++){let A=(135+oe*6.75)*Math.PI/180,b=oe%10===0,k=oe%5===0,X=b?90:k?96:101;Y.lineWidth=b?3.6:k?2.4:1.2,Y.beginPath(),Y.moveTo(Math.cos(A)*112,Math.sin(A)*112),Y.lineTo(Math.cos(A)*X,Math.sin(A)*X),Y.stroke(),k&&(Y.font=(b?"bold 19px":"14px")+" Arial",Y.fillText((oe/10).toFixed(b?0:1),Math.cos(A)*74,Math.sin(A)*74))}Y.font="bold 15px Arial",Y.fillText("kg/cm\xB2",0,32),Y.font="bold 13px Georgia",Y.fillText("PG",0,-36),Y.fillStyle="#f4f7f6",Y.lineWidth=1.5,Y.beginPath(),Y.roundRect(-38,50,76,28,6),Y.fill(),Y.stroke(),Y.fillStyle="#14302a",Y.font="bold 19px Arial",Y.fillText(D.toFixed(2),0,65),Y.restore(),W.needsUpdate=!0}function O(){let D=new it,U=.3,ie=.11,W=.07,Y=new pt({color:"#e9eef1",metalness:.95,roughness:.14}),oe=new pt({color:"#c9a24a",metalness:.9,roughness:.3}),A=new ge(new vt(U,U,ie,96),Y);A.position.y=W,D.add(A);let b=new ge(new vt(U*.92,U*.92,.03,64),Y);b.position.y=W-ie/2-.012,D.add(b);let k=new ge(new kn(U,.022,20,96),Y);k.rotation.x=Math.PI/2,k.position.y=W+ie/2,D.add(k);let X=document.createElement("canvas");X.width=X.height=512;let $=new Mn(X);$.colorSpace=Mt,$.anisotropy=8,M={c:X,tex:$},L=null,V(0);let K=new ge(new li(U-.012,96),new mt({map:$,toneMapped:!1}));K.rotation.x=-Math.PI/2,K.position.y=W+ie/2+.001,D.add(K);let Ae=new pt({color:"#1f3a33",roughness:.4}),ve=new it;ve.name="Needle",ve.position.y=W+ie/2+.008,D.add(ve);let Te=new ge(new st(.25,.006,.012),Ae);Te.position.x=.085,ve.add(Te);let Ke=new ge(new ul(.008,.04,12),Ae);Ke.rotation.z=-Math.PI/2,Ke.position.x=.225,ve.add(Ke);let ue=new ge(new vt(.02,.02,.014,24),Ae);ue.position.y=W+ie/2+.008,D.add(ue);let Pe=new ge(new li(U-.005,64),new Ut({color:"#ffffff",transparent:!0,opacity:.12,roughness:0,clearcoat:1,depthWrite:!1}));Pe.rotation.x=-Math.PI/2,Pe.position.y=W+ie/2+.02,D.add(Pe);let qe=new ge(new vt(.035,.035,.1,24),oe);qe.rotation.x=Math.PI/2,qe.position.set(0,W,U+.045),D.add(qe);let Ze=new ge(new vt(.055,.055,.05,6),oe);Ze.rotation.x=Math.PI/2,Ze.position.set(0,W,U+.11),D.add(Ze);let Ue=new ge(new vt(.028,.028,.08,20),oe);return Ue.rotation.x=Math.PI/2,Ue.position.set(0,W,U+.17),D.add(Ue),D}function G(D){let U=document.createElement("canvas");U.width=U.height=128;let ie=U.getContext("2d"),W=ie.createRadialGradient(64,64,4,64,64,64);W.addColorStop(0,"#05080a"),W.addColorStop(.55,"#141b20"),W.addColorStop(.86,"#3d4a52"),W.addColorStop(.93,"#9aa6ad"),W.addColorStop(1,"#c9d1d6"),ie.fillStyle=W,ie.beginPath(),ie.arc(64,64,64,0,7),ie.fill();let Y=new Mn(U);Y.colorSpace=Mt;let oe=new mt({map:Y,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});for(let[A,b,k,X,$]of[[.3,.607,.124,.05,"y"],[.526,.235,0,.056,"x"]]){let K=new ge(new li(X,48),oe);K.position.set(A,b,k),$==="y"?K.rotation.x=-Math.PI/2:K.rotation.y=Math.PI/2,K.name="Open_Port",D.add(K)}}function re(D){S=D;let U=w[D];E=U.rate,wt.querySelector(".bl-sub").textContent=U.sub,wt.querySelector("#bl-what").textContent=U.what,wt.querySelector("#bl-qname").textContent=U.q,wt.querySelector(".bl-hint").textContent=U.hint,wt.querySelector(".bl-check").style.display=D==="blower"?"":"none";for(let W of["#bl-power",".bl-row","#bl-warn"])wt.querySelector(W).style.display=D==="gauge"?"none":"";he.points.visible=ee.points.visible=D==="blower"&&wt.querySelector("#bl-air").checked,s.set(...U.target),r.r=U.r,u("top",!0);for(let W of Object.values(I))W.visible=!1;R=null;let ie=W=>{W.visible=!0,R=W.getObjectByName(U.rotor)};I[D]?ie(I[D]):U.load().then(W=>{let Y=W.clone(!0);if(Y.traverse(oe=>{oe.isMesh&&(oe.castShadow=!0,oe.receiveShadow=!0)}),D==="blower"){let oe=Y.getObjectByName("Air_Outlet");oe&&(y.y=oe.position.y);let A=Y.getObjectByName("Air_Inlet");A&&v.copy(A.position)}else D==="pump"&&(Y.position.y=.075,G(Y));t.add(Y),I[D]=Y,Y.visible=!1,S===D&&ie(Y)})}function J(D,U){let ie=new ft,W=new Float32Array(D*3),Y=new Float32Array(D),oe=new Float32Array(D);ie.setAttribute("position",new ht(W,3).setUsage(Hn)),ie.setAttribute("aAlpha",new ht(Y,1).setUsage(Hn)),ie.setAttribute("aSize",new ht(oe,1).setUsage(Hn));let A=new Yt({uniforms:{uColor:{value:new Ce(U)},uScale:{value:1}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vAlpha;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=aSize*uScale/-mv.z;gl_Position=projectionMatrix*mv;vAlpha=aAlpha;}",fragmentShader:"uniform vec3 uColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-0.5);if(d>0.5)discard;gl_FragColor=vec4(uColor,smoothstep(0.5,0.0,d)*vAlpha);}",transparent:!0,depthWrite:!1}),b=new Fn(ie,A);return b.frustumCulled=!1,t.add(b),{count:D,points:b,mat:A,pos:W,alpha:Y,size:oe,vel:new Float32Array(D*3),age:new Float32Array(D).fill(1e9),life:new Float32Array(D).fill(1),next:0,carry:0}}let he=Object.assign(J(2600,6132674),{alpha0:.24,size0:.05}),ee=Object.assign(J(1200,8038092),{alpha0:0,size0:.02}),me=(D,U)=>D+Math.random()*(U-D);function Me(D,U){let ie=D.next;D.next=(D.next+1)%D.count,D.age[ie]=0,U(ie,D.pos,D.vel,D.life),D.alpha[ie]=D.alpha0,D.size[ie]=D.size0}function Le(D,U,ie,W){for(D.carry+=U*ie;D.carry>=1;)Me(D,W),D.carry-=1}let Xe=D=>(U,ie,W,Y)=>{ie[U*3]=me(y.x0,y.x1),ie[U*3+1]=y.y+.005,ie[U*3+2]=me(y.z0,y.z1);let oe=(y.z0+y.z1)/2,A=(y.x0+y.x1)/2;W[U*3]=(ie[U*3]-A)*1.6*D+me(-.05,.05),W[U*3+1]=me(1.5,2.3)*D,W[U*3+2]=(ie[U*3+2]-oe)*1.2*D-.18*D+me(-.05,.05),Y[U]=me(.9,1.5)},rt=()=>(D,U,ie,W)=>{let Y=Math.sqrt(Math.random())*.2,oe=Math.random()*Math.PI*2;U[D*3]=v.x+me(.2,.45),U[D*3+1]=v.y+Y*Math.sin(oe),U[D*3+2]=v.z+Y*Math.cos(oe),ie[D*3]=ie[D*3+1]=ie[D*3+2]=0,W[D]=3};function se(D,U,ie){let{pos:W,vel:Y,age:oe,life:A,alpha:b,size:k}=D;for(let X=0;X<D.count;X++){oe[X]+=U;let $=oe[X]/A[X];if($>=1){b[X]=0;continue}let K=X*3,Ae=.6*$;Y[K]+=(Math.sin(W[K+1]*9+ie*3+X)*Ae-Y[K]*.6)*U,Y[K+2]+=(Math.cos(W[K+1]*7-ie*2.5+X*.7)*Ae-Y[K+2]*.4)*U,Y[K+1]-=Y[K+1]*.9*U,W[K]+=Y[K]*U,W[K+1]+=Y[K+1]*U,W[K+2]+=Y[K+2]*U,b[X]=.24*Math.pow(1-$,1.5),k[X]=.05+.08*$}}let le=new C;function we(D,U,ie){let{pos:W,vel:Y,age:oe,life:A,alpha:b,size:k}=D;for(let X=0;X<D.count;X++){if(oe[X]>=A[X]){b[X]=0;continue}oe[X]+=U;let $=X*3;le.set(v.x-W[$],v.y-W[$+1],v.z-W[$+2]);let K=le.length(),Ae=Math.hypot(W[$+1]-v.y,W[$+2]-v.z);if(W[$]<v.x+.01||K<.02){oe[X]=A[X],b[X]=0;continue}le.multiplyScalar((.35+.25/(K+.08))*ie/K);let ve=-(W[$+2]-v.z),Te=W[$+1]-v.y,Ke=.6*ie*Math.max(0,1-Ae/.35);Y[$]+=(le.x-Y[$])*3*U,Y[$+1]+=(le.y+ve*Ke-Y[$+1])*3*U,Y[$+2]+=(le.z+Te*Ke-Y[$+2])*3*U,W[$]+=Y[$]*U,W[$+1]+=Y[$+1]*U,W[$+2]+=Y[$+2]*U,b[X]=.18*Math.min(1,oe[X]*2)*Math.min(1,(W[$]-v.x)/.06),k[X]=.018+.01*Math.min(1,K)}}let fe=D=>{let U=D.points.geometry;U.attributes.position.needsUpdate=U.attributes.aAlpha.needsUpdate=U.attributes.aSize.needsUpdate=!0};function De(){let D=i.clientWidth,U=i.clientHeight;!D||!U||(n.aspect=D/U,n.updateProjectionMatrix(),e.setSize(D,U,!1),he.mat.uniforms.uScale.value=ee.mat.uniforms.uScale.value=U*e.getPixelRatio()/(2*Math.tan(Sl.degToRad(n.fov/2))))}addEventListener("resize",()=>wt.open&&De());let Se={power:wt.querySelector("#bl-power"),label:wt.querySelector("#bl-power-label"),speed:wt.querySelector("#bl-speed"),speedVal:wt.querySelector("#bl-speed-val"),state:wt.querySelector("#bl-state"),flow:wt.querySelector("#bl-flow"),bar:wt.querySelector("#bl-bar"),air:wt.querySelector("#bl-air"),warn:wt.querySelector("#bl-warn")};Se.power.addEventListener("click",()=>{Se.warn.textContent=hi.source.toggle()||""}),Se.speed.addEventListener("input",()=>{Se.speedVal.textContent=Se.speed.value+"%",hi.source.setSpeed(Se.speed.value/100)}),Se.air.addEventListener("change",()=>{he.points.visible=ee.points.visible=Se.air.checked&&S==="blower"});let Fe=0,$e=0,te=0,pe=!1;function P(D){if(!wt.open){pe=!1;return}let U=Math.min(.05,Math.max(0,te?(D-te)/1e3:.016));te=D,$e+=U;let ie=hi.source;if(S==="gauge"){let A=Math.max(0,ie.pressure());V(A),R&&(R.rotation.y=-(135+Math.min(4,A)/4*270)*Math.PI/180),Se.state.textContent=A>.05?"Under pressure":"No pressure",Se.flow.textContent=A.toFixed(2)+" kg/cm\xB2",Se.bar.style.width=Math.min(100,A/4*100).toFixed(1)+"%",e.render(t,n),requestAnimationFrame(P);return}let W=ie.speed(),Y=ie.running();Fe+=W*E*Math.PI*2*U,R&&(R.rotation.x=Fe),se(he,U,$e),we(ee,U,Math.max(W,.05)),W>.03&&S==="blower"&&(Le(he,1600*W,U,Xe(W)),Le(ee,650*W,U,rt(W))),fe(he),fe(ee),Se.power.classList.toggle("on",Y),Se.power.setAttribute("aria-pressed",String(Y)),Se.label.textContent=Y?"Power ON":"Power OFF",Se.state.textContent=W<.002?"Stopped":Y&&Math.abs(ie.setPoint()-W)<.02?"Running":Y?"Spinning up":"Coasting down";let oe=ie.flow();Se.flow.textContent=Math.round(oe)+" m\xB3/h",Se.bar.style.width=Math.min(100,oe/6).toFixed(1)+"%",e.render(t,n),requestAnimationFrame(P)}wt.querySelector("#bl-close").addEventListener("click",()=>wt.close()),hi={source:null,resize:De,show:re,sync(){if(S==="gauge")return;let D=Math.round(hi.source.setPoint()*100);Se.speed.value=String(D),Se.speedVal.textContent=D+"%",Se.warn.textContent=""},start(){pe||(pe=!0,te=0,requestAnimationFrame(P))}}}var Vt={blowerQ:600,galleyQ:300,draughtQ:120,recirc:.3,leak:.1,pitVolume:60,h2Gen:2.4,ductArea:.03,ambient:25,heater:60,perPercent:85,lightOff:70,coolerEff:.88,burnerTau:4,coolerTau:3},Vu=2,Gu=4;function Wu(i){let e=i.open,t=i.flap,n=e.v122&&(t.a||t.b),s={},r=(p,_)=>{let y=n&&_&&(e.v114||e.v117);return i.speed[p]>.02&&!y&&(s[p]=!0),y?Vt.blowerQ*i.speed[p]:0},o=r("b1",e.v109),a=r("b2",e.v110),l=e.v134||t.g,c=l?Vt.galleyQ*i.speed.bg:0;i.speed.bg>.02&&!l&&(s.bg=!0);let u=c*(e.v134?t.g?.5:1:0),h=e.v123&&e.v58?Vt.draughtQ*(e.vin?1:.4):0,d=e.v117?(e.v114?Vt.recirc:1)*(o+a):0,f=o+a+u+h,m=!1;if(!e.vin&&f>0){let p=Math.min(1,(d+Vt.leak*f)/f);p<1&&(o*=p,a*=p,u*=p,d*=p,m=!0),f=o+a+u}let x=o+a,g=(t.a?1:0)+(t.b?1:0);return{q1:o,q2:a,qm:x,qg:c,qgPit:u,qgRoom:c-u,recirc:d,draught:h,out:f,starved:m,blocked:s,qa:t.a&&g?x/g:0,qb:t.b&&g?x/g:0,header:x+u,toCompt:x-d,inlet:e.vin?Math.max(0,f-d):0,velocity:x/3600/Vt.ductArea}}function Rp(i,e,t,n,s,r={a:!0,b:!0}){let o=x=>.95*Math.min(1,Math.max(0,(x-Vt.lightOff)/40)),a=e.qa+e.qb,l=a>0?(e.qa*o(i.Ta)+e.qb*o(i.Tb))/a:0,c=i.h2*(1-l),u=(s?Vt.h2Gen/Vt.pitVolume*100:0)-(e.out*i.h2-e.recirc*c)/Vt.pitVolume;i.h2=Math.max(0,i.h2+u*t);let h=Vt.ambient,d=x=>1-Math.exp(-n/x),f=(x,g)=>x>0&&g?h+Vt.heater+Vt.perPercent*i.h2:h;i.Ta+=(f(e.qa,r.a)-i.Ta)*d(Vt.burnerTau),i.Tb+=(f(e.qb,r.b)-i.Tb)*d(Vt.burnerTau);let m=a>0?(e.qa*i.Ta+e.qb*i.Tb)/a:h;return i.Tcool+=((a>0?h+(1-Vt.coolerEff)*(m-h):h)-i.Tcool)*d(Vt.coolerTau),i.after=c,i.burnt=l,i}var Pl=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Cp=!1;function wb(){if(Cp)return;Cp=!0;let i=document.createElement("style");i.textContent=`
body.vm-on header .header-title{visibility:visible;display:block!important}
body.vm-on header .mode-select,body.vm-on header #reset,body.vm-on header #start{display:none!important}
.vm{position:fixed;left:0;right:0;bottom:0;top:var(--vm-top,0px);z-index:45;display:flex;overflow:auto;background:#fff;color:#0f2a3d;font-family:Inter,Arial,sans-serif;transition:opacity .35s ease}
.vm.out{opacity:0;pointer-events:none}
.vm-in{margin:auto;width:min(1100px,100%);padding:clamp(24px,5vh,64px) clamp(18px,4vw,56px);text-align:center}
.vm-label{margin:0;font:700 clamp(15px,1.3vw,18px) Inter,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#1f7fbf;animation:vm-in .5s .05s ease both}
.vm-name{margin:10px 0 0;font:800 clamp(34px,4.4vw,64px)/1.05 Inter,Arial,sans-serif;letter-spacing:-.025em}
.vm-name>span{display:block;overflow:hidden;padding-bottom:.08em}
.vm-name>span>span{display:block;animation:vm-up .8s .1s cubic-bezier(.2,.8,.2,1) both}
@keyframes vm-up{from{transform:translateY(105%)}to{transform:none}}
@keyframes vm-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.vm-ask{margin:clamp(18px,3.5vh,36px) 0 clamp(14px,2.4vh,24px);}
.vm-in>.vm-ask:first-child{margin-top:0;font-size:clamp(20px,1.8vw,28px);color:#0f2a3d}
.vm-ask{font:600 clamp(17px,1.4vw,20px) Inter,Arial,sans-serif;color:#4a6273;animation:vm-in .5s .45s ease both}
.vm-grid{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(10px,1.4vw,18px)}
.vm-grid li{flex:0 1 190px;animation:vm-in .45s ease both}
.vm-grid.list{flex-direction:column;align-items:stretch;max-width:860px;margin:0 auto}
.vm-grid.list li{flex:none}
.vm-grid.list .vm-btn{flex-direction:row;justify-content:flex-start;min-height:clamp(72px,9vh,104px);padding:14px 22px;gap:20px;text-align:left}
.vm-grid.list .vm-k{flex:0 0 auto;width:52px;height:52px;font-size:24px}
.vm-grid.list .vm-btn b{font-size:clamp(18px,1.6vw,24px)}
.vm-grid.list .vm-btn small{margin-left:auto;font-size:clamp(14px,1.1vw,18px);font-weight:700;color:#1f7fbf;white-space:nowrap}
.vm-grid.list .vm-btn.urgent small{color:#c2410c}
${[1,2,3,4,5,6,7,8].map(e=>`.vm-grid li:nth-child(${e}){animation-delay:${.5+e*.07}s}`).join("")}
.vm-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;width:100%;height:100%;min-height:clamp(150px,22vh,210px);padding:20px 14px;border:2px solid #d3dee6;border-radius:18px;background:#f6f9fb;color:inherit;font:inherit;cursor:pointer;transition:border-color .15s,background .15s,transform .1s,box-shadow .15s}
.vm-btn:hover{border-color:#0f2a3d;background:#fff;box-shadow:0 6px 18px rgba(15,42,61,.10)}
.vm-btn:active{transform:scale(.97)}
.vm-btn:focus-visible{outline:3px solid #1f7fbf;outline-offset:3px}
.vm-k{display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:#0f2a3d;color:#fff;font:800 27px Arial,sans-serif}
.vm-btn b{font-size:clamp(18px,1.5vw,21px);line-height:1.2}
.vm-btn small{font-size:14px;color:#5a7282}
.vm-btn.urgent{border-color:#f0b48f;background:#fff6f0}
.vm-btn.urgent:hover{border-color:#c2410c}
.vm-btn.urgent .vm-k{background:#c2410c}
@media(max-width:560px){.vm-grid:not(.list) li{flex-basis:calc(50% - 6px)}.vm-grid.list .vm-btn{flex-wrap:wrap;gap:10px 14px}.vm-grid.list .vm-btn small{margin-left:66px}.vm-btn{min-height:130px}.vm-k{width:48px;height:48px;font-size:22px}}
/* INS Sathavahana look (Dec 2026): matches the entry screen \u2014 white, navy, gold */
.vm{background:#fff;color:#0a2550}
.vm-in>.vm-ask:first-child{display:flex;align-items:center;justify-content:center;gap:clamp(12px,1.4vw,22px);font:600 clamp(22px,2vw,40px)/1.1 "Trajan Pro","Cinzel","Optima","Palatino Linotype",Palatino,Georgia,serif;letter-spacing:.12em;color:#0a2550}
.vm-in>.vm-ask:first-child::before,.vm-in>.vm-ask:first-child::after{content:"";flex:0 1 clamp(60px,12vw,220px);height:2px;background:linear-gradient(90deg,transparent,#d9b349)}
.vm-in>.vm-ask:first-child::after{transform:scaleX(-1)}
.vm-btn{border:1px solid #e3eaf3;border-radius:16px;background:#fff;box-shadow:0 1px 2px #0d2a520a,0 8px 22px #0d2a520d;transition:border-color .3s,transform .35s cubic-bezier(.22,.9,.24,1),box-shadow .35s}
.vm-btn:hover,.vm-btn:focus-visible{border-color:#e6c770;background:#fff;transform:translateY(-3px);box-shadow:0 14px 30px #0d2a521c;outline:none}
.vm-k{background:#fff;color:#0a2550;border:2px solid #d9b349;font:700 24px Georgia,serif;box-shadow:0 2px 6px #0d2a5214}
.vm-grid.list .vm-k{width:48px;height:48px;font-size:22px}
.vm-btn b{color:#0a2550;font-weight:650}
.vm-grid.list .vm-btn small{color:#53698a;font-weight:700;letter-spacing:.08em;padding:.35em .8em;border-radius:999px;background:#f3f6fa;border:1px solid #e6ecf4;margin-left:auto}
.vm-grid.list .vm-btn::after{content:"";flex:0 0 auto;width:40px;height:40px;border-radius:50%;background:#0a2550 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23d9b349' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E") center/50% no-repeat;transition:background-color .3s,transform .35s}
.vm-grid.list .vm-btn:hover::after{background-color:#b8901f;transform:translateX(3px)}
.vm-btn.urgent{border-color:#f3d2bf;background:#fffaf6}
.vm-btn.urgent:hover{border-color:#c2410c}
.vm-btn.urgent .vm-k{background:#fff;color:#c2410c;border-color:#c2410c}
.vm-grid.list .vm-btn.urgent small{color:#c2410c;background:#fff1e8;border-color:#f6d6c3}
@media(max-width:560px){.vm-grid.list .vm-btn::after{display:none}}
@media(prefers-reduced-motion:reduce){.vm,.vm *{animation:none!important;transition:none!important}}`,document.head.append(i)}function Ip({name:i,label:e="",modes:t,onOpen:n,list:s=!1,header:r=document.querySelector("header")}){let o=new URLSearchParams(location.search).get("mode");if(o&&t[o])return history.replaceState(null,"",location.pathname),setTimeout(()=>n(Number(o))),{close(){}};wb();let a=Object.keys(t).map(Number),l=document.createElement("div");l.className="vm",l.setAttribute("role","dialog"),l.setAttribute("aria-labelledby",i?"vm-name":"vm-ask"),l.innerHTML=`<div class="vm-in">
      ${e?`<p class="vm-label">${Pl(e)}</p>`:""}
      ${i?`<h2 id="vm-name" class="vm-name"><span><span>${Pl(i)}</span></span></h2>`:""}
      <p class="vm-ask" id="vm-ask">Choose a mode</p>
      <ol class="vm-grid${s?" list":""}">${a.map(d=>`<li><button type="button" class="vm-btn${t[d].urgent?" urgent":""}" data-m="${d}">
        <span class="vm-k">${d}</span><b>${Pl(t[d].name)}</b>${t[d].kind?`<small>${Pl(t[d].kind)}</small>`:""}</button></li>`).join("")}</ol>
    </div>`,document.body.append(l),document.body.classList.add("vm-on");let c=()=>l.style.setProperty("--vm-top",(r?.getBoundingClientRect().height||0)+"px");c(),addEventListener("resize",c);let u=!1,h=()=>{u||(u=!0,removeEventListener("resize",c),l.classList.add("out"),document.body.classList.remove("vm-on"),setTimeout(()=>l.remove(),400))};return l.querySelectorAll(".vm-btn").forEach(d=>d.onclick=()=>{u||(n(+d.dataset.m),h())}),{close:h}}var Sb=`
:root{--chw:clamp(300px,22vw,380px)}
#cherry-bubble{position:fixed;right:16px;top:calc(var(--ch-top,80px) + 14px);z-index:80;display:flex;align-items:center;gap:10px;height:52px;padding:0 20px 0 8px;border-radius:999px;border:2px solid #d9b349;background:#0a2550;color:#fff;cursor:pointer;box-shadow:0 10px 26px #0a255040;font:700 16px/1 Inter,system-ui,Arial,sans-serif;letter-spacing:.02em;transition:transform .2s,box-shadow .2s}
#cherry-bubble:hover{transform:translateY(-2px);box-shadow:0 14px 30px #0a255055}
#cherry-bubble .ch-mono{width:36px;height:36px;font-size:17px}
body.cherry-open #cherry-bubble{display:none}
.ch-logo{width:86%;height:86%;object-fit:contain;display:block}.ch-mono{display:grid;place-items:center;border-radius:50%;overflow:hidden;background:#fff;color:#0a2550;border:2px solid #d9b349;font:700 20px/1 Georgia,'Times New Roman',serif;flex:none}
#cherry{position:fixed;right:0;top:var(--ch-top,80px);bottom:0;z-index:81;width:var(--chw);display:none;flex-direction:column;background:#f6f8fb;border-left:1px solid #dbe3ee;box-shadow:-14px 0 34px #0a25501a;font:15px/1.55 Inter,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;color:#0f1f3a;-webkit-font-smoothing:antialiased}
#cherry.open{display:flex;animation:chIn .28s cubic-bezier(.2,.8,.2,1)}
@keyframes chIn{from{transform:translateX(24px);opacity:0}to{transform:none;opacity:1}}
html body.cherry-open>main{padding-right:calc(var(--chw) + 8px)!important}
body.cherry-open .zoom-ctl{right:calc(var(--chw) + 18px)!important}
body.cherry-open .vm{right:var(--chw)!important}
#cherry button{font-family:inherit;-webkit-tap-highlight-color:transparent}
#cherry svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#cherry .ch-head{display:flex;align-items:center;gap:12px;padding:14px 16px;background:linear-gradient(135deg,#0a2550 0%,#14407c 100%);color:#fff;border-bottom:2px solid #d9b349}
#cherry .ch-head .ch-mono{width:44px;height:44px;position:relative}
#cherry .ch-head .ch-mono::after{content:'';position:absolute;right:-2px;bottom:-2px;width:12px;height:12px;border-radius:50%;background:#22c55e;border:2px solid #0a2550}
#cherry .ch-who{flex:1;min-width:0}
#cherry .ch-who b{display:block;font-size:17px;font-weight:700;letter-spacing:.01em}
#cherry .ch-st{display:flex;align-items:center;gap:7px;font-size:12.5px;color:#c7d4ea;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#cherry .ch-eq{display:none;align-items:flex-end;gap:2px;height:12px}
#cherry.talking .ch-eq{display:inline-flex}
#cherry .ch-eq i{width:3px;height:100%;border-radius:2px;background:#e9c867;animation:chEq .8s ease-in-out infinite;transform-origin:bottom}
#cherry .ch-eq i:nth-child(2){animation-delay:.15s}#cherry .ch-eq i:nth-child(3){animation-delay:.3s}#cherry .ch-eq i:nth-child(4){animation-delay:.45s}
@keyframes chEq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
#cherry .ch-icon{display:grid;place-items:center;width:42px;height:42px;border-radius:12px;border:1px solid #ffffff30;background:#ffffff12;color:#fff;cursor:pointer;transition:background .2s}
#cherry .ch-icon:hover{background:#ffffff24}
#cherry .ch-modes{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:14px 16px 0;padding:4px;border-radius:14px;background:#e6ecf4}
#cherry .ch-modes button{border:0;border-radius:11px;background:transparent;padding:9px 6px;color:#4a5d78;font-size:15px;font-weight:700;cursor:pointer;transition:background .2s,color .2s,box-shadow .2s}
#cherry .ch-modes button small{display:block;margin-top:1px;font-size:11.5px;font-weight:500;color:#7f91aa}
#cherry .ch-modes button.on{background:#fff;color:#0a2550;box-shadow:0 1px 3px #0a255026,0 0 0 1px #d9b34966}
#cherry .ch-modes button.on small{color:#a07c1c}
#cherry .ch-prog{display:none;margin:12px 16px 0}
#cherry .ch-prog.on{display:block}
#cherry .ch-prog span{display:flex;justify-content:space-between;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#53698a}
#cherry .ch-prog em{font-style:normal}
#cherry .ch-prog b{display:block;height:6px;margin-top:6px;border-radius:99px;background:#e1e8f1;overflow:hidden}
#cherry .ch-prog b i{display:block;height:100%;width:0;border-radius:inherit;background:linear-gradient(90deg,#d9b349,#e9c867);transition:width .5s ease}
#cherry .ch-log{flex:1 1 auto;min-height:0;overflow-y:auto;padding:14px 16px 18px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}
#cherry .m{background:#fff;border:1px solid #e3e9f2;border-radius:16px;padding:13px 15px;box-shadow:0 1px 2px #0a25500d,0 4px 14px #0a25500a;animation:mIn .3s ease both;transition:opacity .3s}
@keyframes mIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
#cherry .m.old{opacity:.55}
#cherry .m-chip{display:inline-flex;align-items:center;gap:6px;margin-bottom:8px;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;line-height:1.4;letter-spacing:.08em;text-transform:uppercase;color:#7a5a0c;background:#fbf2d6}
#cherry .m-chip::before{content:'';width:6px;height:6px;border-radius:50%;background:currentColor}
#cherry .m.intro .m-chip{color:#1d3f75;background:#e5edf9}
#cherry .m.ok{border-color:#c6efd3}#cherry .m.ok .m-chip{color:#15803d;background:#dcfce7}
#cherry .m.bad{border-color:#f3a39b;border-left:5px solid #d92d20;background:#fef3f2}#cherry .m.bad .m-chip{color:#fff;background:#d92d20}#cherry .m.bad .m-main{color:#b42318}#cherry .m.bad.old{opacity:.8}
#cherry .m-main{margin:0;font-size:15.5px;font-weight:600;color:#0f1f3a;white-space:pre-wrap}
#cherry .m-why{margin:7px 0 0;font-size:14px;color:#4d607c;white-space:pre-wrap}
#cherry .m-why:empty{display:none}
#cherry .m.live .s:not(.said):not(.now){display:none}
#cherry .m .s{transition:background .25s}
#cherry .m.live .s.now{background:linear-gradient(transparent 58%,#fde9a6 58%);animation:sIn .25s ease}
@keyframes sIn{from{opacity:0}to{opacity:1}}
#cherry .m.sys{align-self:center;padding:2px 0;background:none;border:0;box-shadow:none;font-size:12.5px;color:#7f91aa;animation:none}
#cherry .ch-quick{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:8px;padding:12px 16px 16px;border-top:1px solid #e3e9f2;background:#fff}
#cherry .ch-quick:empty{display:none}
#cherry .ch-quick button{display:flex;align-items:center;justify-content:center;gap:7px;min-height:48px;padding:0 8px;white-space:nowrap;border:1px solid #d6dfeb;border-radius:12px;background:#fff;color:#0a2550;font-size:13.5px;font-weight:600;cursor:pointer;transition:background .2s,border-color .2s,transform .1s}
#cherry .ch-quick button:hover{border-color:#b9c7da;background:#f6f8fb}
#cherry .ch-quick button:active{transform:scale(.98)}
#cherry .ch-quick button.main{background:#0a2550;border-color:#0a2550;color:#fff}
#cherry .ch-quick button.main:hover{background:#14407c}
#cherry-point{position:fixed;z-index:79;display:none;pointer-events:none;border-radius:50%;border:3px solid #d9b349;box-shadow:0 0 0 5px #d9b34940,0 0 26px 4px #d9b34999;animation:chPt 1.3s ease-in-out infinite}
#cherry-point b{position:absolute;left:50%;top:calc(100% + 8px);transform:translateX(-50%);white-space:nowrap;padding:4px 10px;border-radius:999px;background:#0a2550;color:#fff;font:700 12.5px/1.3 Inter,system-ui,Arial,sans-serif;letter-spacing:.02em;box-shadow:0 4px 12px #0a255040;border:1px solid #d9b349}
#cherry-point.up b{top:auto;bottom:calc(100% + 8px)}
@keyframes chPt{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
@media(max-width:700px){:root{--chw:48vw}#cherry{font-size:13.5px}#cherry .ch-modes small{display:none}#cherry .ch-quick{grid-template-columns:1fr 1fr}#cherry-bubble{height:46px;font-size:14px;padding-right:14px}}
@media(prefers-reduced-motion:reduce){#cherry *,#cherry{animation:none!important;transition:none!important}}`,Ho={on:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',off:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>',close:'<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',why:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',again:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',hear:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M9 5v14"/><path d="M15 5v14"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="m7 4 13 8-13 8z"/></svg>',stop:'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'},Rn=i=>new Promise(e=>setTimeout(e,i)),Pp=i=>String(i).replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e]),Dp=/[✓✗⚠👆▶■⏸🍒🎓🎬]️?\s*/gu,Xu=i=>String(i||"").replace(Dp,"").replace(/[ \t]+\n/g,`
`).trim(),Tb=/^(?:Mode (\d+)\s*·\s*)?Step (\d+)(?: of (\d+))?\s*·\s*/i;function Us(i){let e=Xu(i),t=Tb.exec(e);return t?{text:e.slice(t[0].length),mode:t[1],step:+t[2],total:t[3]?+t[3]:0}:{text:e}}var Lp=i=>i.step?(i.mode?"Mode "+i.mode+" \xB7 ":"")+"Step "+i.step+(i.total?" of "+i.total:""):"Next step";function Np(i){let e=document.createElement("style");e.textContent=Sb,document.head.append(e);let t=document.createElement("button");t.id="cherry-bubble",t.type="button",t.setAttribute("aria-label","Open SHIVAI, your trainer"),t.innerHTML='<span class="ch-mono"><img class="ch-logo" src="assets/logo-satavahana.png" alt=""></span>SHIVAI';let n=document.createElement("section");n.id="cherry",n.setAttribute("aria-label","SHIVAI \xB7 your trainer"),n.innerHTML=`<div class="ch-head"><span class="ch-mono" aria-hidden="true"><img class="ch-logo" src="assets/logo-satavahana.png" alt=""></span><div class="ch-who"><b>SHIVAI</b><span class="ch-st"><span class="ch-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="ch-stt"></span></span></div>
<button type="button" class="ch-icon ch-voice" aria-pressed="true" aria-label="Voice on or off">${Ho.on}</button><button type="button" class="ch-icon ch-x" aria-label="Close">${Ho.close}</button></div>
<div class="ch-modes" role="group" aria-label="Mode"><button type="button" data-k="learn">Learning<small>You operate \xB7 I guide</small></button><button type="button" data-k="train">Training<small>I operate \xB7 you watch</small></button></div>
<div class="ch-prog" aria-live="polite"><span><em class="ch-pl"></em><em class="ch-pr"></em></span><b><i></i></b></div>
<div class="ch-log" role="log" aria-live="polite"></div><div class="ch-quick"></div>`,document.body.append(t,n);let s=()=>document.documentElement.style.setProperty("--ch-top",(document.querySelector("header")?.getBoundingClientRect().bottom||70)+"px");s(),addEventListener("resize",s),addEventListener("load",s);let r=N=>n.querySelector(N),o=r(".ch-log"),a=r(".ch-quick"),l=r(".ch-voice"),c=r(".ch-stt"),u=r(".ch-prog"),h="",d=!0,f=0,m=!1,x=!1,g=!1,p=document.createElement("div");p.id="cherry-point",p.innerHTML="<b></b>",document.body.append(p);let _=null,y=0;function v(N){if(!N)return null;if(N==="start")return document.getElementById("start");if(i.find){let Z=i.find(N);if(Z)return Z}for(let Z of document.querySelectorAll("button, [role=button]")){if(n.contains(Z)||Z===t)continue;let ye=null;try{ye=i.idOf(Z)}catch{}if(ye===N){let Ee=Z.getBoundingClientRect();if(Ee.width&&Ee.height)return Z}}return null}function R(){if(y=0,!_||!_.isConnected){p.style.display="none";return}let N=_.getBoundingClientRect(),Z=N.width>N.height*1.4,ye=Z?N.width+16:Math.max(56,Math.min(130,Math.max(N.width,N.height)+22)),Ee=Z?N.height+16:ye;Object.assign(p.style,{display:"block",width:ye+"px",height:Ee+"px",borderRadius:Z?"16px":"50%",left:N.left+N.width/2-ye/2+"px",top:N.top+N.height/2-Ee/2+"px"}),p.classList.toggle("up",N.top+N.height/2>innerHeight-140),y=requestAnimationFrame(R)}function S(N){_=v(N),p.querySelector("b").textContent=_?N==="start"?"Start":i.label(N):"",_&&!y&&(y=requestAnimationFrame(R)),_||(p.style.display="none")}function E(){c.textContent=g?"Speaking":h?h==="learn"?"Watching your taps":x?m?"Paused":"Operating the circuit":"Demonstration finished":"Choose a mode to begin",n.classList.toggle("talking",g)}function I(N,Z){let ye=Z?u.classList.contains("on"):!!N?.step;if(u.classList.toggle("on",ye),!!ye){if(Z){r(".ch-pr").textContent="Complete",r(".ch-prog i").style.width="100%";return}r(".ch-pl").textContent=(N.mode?"Mode "+N.mode+" \xB7 ":"")+"Step "+N.step+(N.total?" of "+N.total:""),r(".ch-pr").textContent=N.total?Math.round((N.step-1)/N.total*100)+"%":"",r(".ch-prog i").style.width=N.total?(N.step-1)/N.total*100+"%":"0%"}}let w=/((?<=[.!?:])\s+|\n+)/;function M(N,Z,ye){for(let Ee of Z.split(w))if(Ee)if(/[a-z0-9]/i.test(Ee)){let B=document.createElement("span");B.className="s",B.dataset.i=ye++,B.textContent=Ee,N.append(B)}else N.append(Ee);return ye}function L(N,Z,ye,Ee=""){o.querySelectorAll(".m:not(.sys)").forEach(de=>de.classList.add("old"));let B=document.createElement("div");return B.className="m "+N,B.innerHTML=`<div class="m-chip">${Pp(Z)}</div><p class="m-main"></p><p class="m-why"></p>`,M(B.querySelector(".m-why"),Ee,M(B.querySelector(".m-main"),ye,0)),o.append(B),o.scrollTop=o.scrollHeight,B}function V(N){let Z=document.createElement("div");Z.className="m sys",Z.textContent=N,o.append(Z),o.scrollTop=o.scrollHeight}function O(N,Z,ye,Ee="",B){ye=Xu(ye),Ee=Xu(Ee);let de=L(N,Z,ye,Ee);return W(ye+(Ee?`
`+Ee:""),de,B)}let G=window.speechSynthesis,re=[/Aria.*Natural/i,/Jenny.*Natural/i,/Ava.*(Natural|Premium|Enhanced)/i,/Google US English/i,/Samantha/i,/^Ava\b/i,/Allison/i,/Susan/i,/Zira/i,/Aria/i,/Jenny/i,/Google UK English Female/i,/Serena/i,/Karen/i,/Tessa/i,/Moira/i,/Veena/i,/Heera/i,/Neerja/i,/Flo \(English \(United States/i,/Kathy/i,/female/i],he=[/Rishi/i,/Ravi/i,/Prabhat/i,/Aman/i,/Google UK English Male/i,/Daniel/i,/Guy.*Natural/i,/Andrew.*Natural/i,/Christopher/i,/Reed/i,/Eddy/i,/Aaron/i,/\b(Alex|Albert|Fred|Ralph|Junior|Daniel|Rishi|Eddy|Reed|Rocko|Grandpa|Aaron|Arthur|Gordon|Tom|Evan|Nathan|Oliver|Guy|Davis|Andrew|Brian|Christopher|Eric|Roger|Steffan|Ryan|Thomas|Mark|David|George|Ravi|Prabhat|Prakash|Lee|James|William|Liam|Connor|Mitchell|Male)\b/i],ee=/Bad News|Good News|Bahh|Bells|Boing|Bubbles|Cellos|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Grandma/i,me=null;function Me(){if(me)return me;let N=(G?.getVoices()||[]).filter(Z=>/^en/i.test(Z.lang)&&!ee.test(Z.name));if(!N.length)return null;for(let Z of he){let ye=N.find(Ee=>Z.test(Ee.name));if(ye)return me=ye}return me=N.find(Z=>/en-(IN|GB|US)/i.test(Z.lang)&&!re.some(ye=>ye.test(Z.name)))||N[0]}G?.addEventListener?.("voiceschanged",()=>{me=null});let Le=new Promise(N=>{if(!G||G.getVoices().length)return N();G.addEventListener?.("voiceschanged",N,{once:!0}),setTimeout(N,2e3)}),Xe=["assets","voice",""].join("/"),rt=N=>N.toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),se={},le=()=>fetch(Xe+"index.json",{cache:"no-cache"}).then(N=>N.ok?N.json():{}).then(N=>{se=N||{}}).catch(()=>{}),we=le(),fe=window.__cherryLines=window.__cherryLines||new Set,De=0,Se=null,Fe=null;function $e(){De++,G?.cancel(),Se&&(Se.pause(),Se=null),Fe&&(Fe.classList.remove("live"),Fe=null),g=!1,E()}let te=N=>N.replace(Dp,"").replace(/kg\/cm²/g,"kilograms per square centimetre").replace(/°C/g," degrees").replace(/→/g," then ").replace(/ · /g,". "),pe=N=>N.split(/(?<=[.!?:])\s+|\n+/).map(Z=>Z.trim()).filter(Z=>/[a-z0-9]/i.test(Z));function P(N,Z){return new Promise(ye=>{let Ee=Se=new Audio(Xe+N+"?v=m1"),B=()=>{clearTimeout(de),ye()},de=setTimeout(B,2e4);Ee.onended=B,Ee.onerror=()=>{clearTimeout(de),ye(!1)},Ee.play().catch(()=>{clearTimeout(de),ye(!1)});let _e=setInterval(()=>{Z!==De?(Ee.pause(),clearInterval(_e),B()):Ee.ended&&clearInterval(_e)},150)})}function D(N,Z){return new Promise(ye=>{if(!G||Z!==De)return ye();let Ee=new SpeechSynthesisUtterance(N),B=Me();B?(Ee.voice=B,Ee.lang=B.lang):Ee.lang="en-US",Ee.rate=.98,Ee.pitch=1.1;let de=()=>{clearTimeout(_e),ye()},_e=setTimeout(de,1500+N.length*85);Ee.onend=Ee.onerror=de,G.speak(Ee)})}let U="",ie=null;async function W(N,Z,ye){U=N,ie=Z;let Ee=pe(te(N));if(Ee.forEach(xe=>fe.add(xe)),!d){ye?.(Ee.length);return}$e();let B=De,de=Z?[...Z.querySelectorAll(".s")]:[],_e=de.length===Ee.length;if(_e&&(Z.classList.add("live"),de.forEach(xe=>xe.classList.remove("said","now")),Fe=Z),Object.keys(se).length||(we=le()),await Promise.all([we,Le]),await Rn(60),B===De){g=!0,E();for(let xe=0;xe<Ee.length&&!(B!==De||!d);xe++){ye?.(xe),_e&&(de.forEach((ke,He)=>{ke.classList.toggle("said",He<xe),ke.classList.toggle("now",He===xe)}),o.scrollTop=o.scrollHeight);let Je=se[rt(Ee[xe])];Je&&await P(Je,B)!==!1||await D(Ee[xe],B),xe<Ee.length-1&&await Rn(220)}B===De&&(ye?.(Ee.length),g=!1,E(),_e&&(Z.classList.remove("live"),Fe=null))}}let Y=N=>{d=N,l.innerHTML=d?Ho.on:Ho.off,l.setAttribute("aria-pressed",String(d)),d||$e()},oe={};l.onclick=()=>{Y(!d),h&&(oe[h]=d)};let A={praise:["Good.","Well done.","That is right.","Nicely done.","Exactly right.","Perfect."],lead:["Next step.","Now watch this one.","Moving on.","Here is the next step.","Now the next one."],yet:["Not that one yet.","Hold on, that comes later.","Careful, not that one yet."],nudge:["Take your time.","No hurry.","Whenever you are ready."]},b={},k=N=>{let Z=A[N],ye=Math.floor(Math.random()*Z.length);return Z.length>1&&ye===b[N]&&(ye=(ye+1)%Z.length),b[N]=ye,Z[ye]},X=N=>{N||(S(null),clearTimeout(Te)),n.classList.toggle("open",N),document.body.classList.toggle("cherry-open",N),s(),dispatchEvent(new Event("resize"))};t.onclick=()=>{X(!0),E(),!h&&!o.childElementCount&&(O("intro","Welcome","Hello, I am SHIVAI, your trainer.","Choose Training to watch me operate the circuit first, or Learning to operate it yourself while I guide you."),$())},r(".ch-x").onclick=()=>{X(!1),Re(!0),$e()},n.querySelectorAll(".ch-modes button").forEach(N=>N.onclick=()=>K(N.dataset.k));function $(){let N=h==="train"?x?[m?["Resume demo","play",ce,1]:["Pause demo","pause",ne,1],["Stop demo","stop",()=>Re()]]:[["Watch again","again",F,1]]:h==="learn"?[["What next?","next",Ue,1],["Why this step?","why",Ze],["Repeat","hear",()=>W(U,ie)],["Start again","again",Pe]]:[];a.innerHTML="";for(let[Z,ye,Ee,B]of N){let de=document.createElement("button");de.type="button",de.innerHTML=Ho[ye]+"<span>"+Pp(Z)+"</span>",B&&(de.className="main"),de.onclick=Ee,a.append(de)}E()}function K(N){if(h===N)return;let Z=h;Re(!0),clearTimeout(Te),S(null),h=N,n.querySelectorAll(".ch-modes button").forEach(ye=>ye.classList.toggle("on",ye.dataset.k===N)),Y(N in oe?oe[N]:N==="train"),N==="learn"?Pe(Z==="train"):F()}let Ae=0,ve=0,Te=0,Ke=0;function ue(){clearTimeout(Te)}async function Pe(N){if($e(),N!==!1&&i.prepare&&(await i.prepare(),await Rn(i.settle||450)),h!=="learn")return;let Z=Us(i.current().text);$(),I(Z),Ae=0,Ke=0,ve=Date.now(),O("intro","Learning mode","Now it is your turn. Operate the circuit yourself, and I will check every step.","Tap What next if you need a hint.")}function qe(){let N=Ae,Z=Math.max(1,Math.round((Date.now()-ve)/6e4));return(N?"You made "+N+(N===1?" mistake.":" mistakes."):"You made no mistakes. Excellent work.")+" It took you about "+Z+(Z===1?" minute.":" minutes.")}function Ze(){let N=i.current(),Z=Us(N.text);N.done||S(N.ids[0]),O("intro","Why this step",N.done?"All steps are done.":N.why||"This step: "+Z.text)}function Ue(){let N=i.current(),Z=i.wrong(),ye=Us(N.text);I(ye,N.done),Z?O("bad","Not right","Not right. "+Z,ye.text):N.done?O("ok","Complete","All steps are done.",ye.text):(S(N.ids[0]),O("step",Lp(ye),"Next: "+ye.text)),ue()}let ot=null;document.addEventListener("click",N=>{if(h!=="learn"||n.contains(N.target)||t.contains(N.target))return;let Z=N.target.closest?.("button, [role=button], .part-button, .vnum");if(!Z)return;let ye=i.current(),Ee=i.idOf(Z),B=i.wrong();clearTimeout(ot),ot=setTimeout(()=>yt(ye,Ee,B),i.settle||450)},!0);let et="";document.addEventListener("change",N=>{h!=="learn"||n.contains(N.target)||!N.target.matches?.("input")||(clearTimeout(ot),ot=setTimeout(()=>yt(i.current(),null,et),i.settle||450))},!0);function yt(N,Z,ye){let Ee=i.current(),B=i.wrong(),de=Z?i.label(Z):"";if(et=B,!Z&&Ee.text===N.text&&B===ye)return;let _e=Us(Ee.text),xe=Us(N.text);if(de&&V("You tapped "+de),I(_e,Ee.done),S(null),B&&B!==ye){i.softWrong?.(B)||Ae++,O("bad","Not right","Not right. "+B);return}if(!B&&ye&&!i.transientWrong){O("ok","Corrected","That is better.");return}let Je=Ee.text!==N.text||Z&&N.ids.includes(Z);if(Ee.done&&!N.done){S(null),clearTimeout(Te),O("ok","Complete",k("praise")+" "+_e.text,"You have completed every step. "+qe()).then(async()=>{for(let ke of i.explain||[]){if(h!=="learn")break;S(ke.show||null),await O("step",ke.chip||"Explained",ke.text.replace(/ Watch:.*$/,""),ke.why||"")}S(null)});return}if(Je&&!B){O("ok","Correct",k("praise"));return}Z&&!N.done&&i.undid?.(Z)?O("ok","Corrected","That is better. You closed it again."):Z&&!N.done&&(Ae++,O("bad","Not the next step",i.whyNot?.(Z)||k("yet")))}async function F(){if(x)return;x=!0,m=!1;let N=++f;$();let Z=()=>N!==f;if(i.prepare&&await i.prepare(),Z()||(await O("intro","Training mode","Let me show you how this is done.",(i.intro?i.intro+`
`:"")+"Watch the circuit as I go."),Z()))return;if(i.tour){await Ie(N,Z),Z()||(x=!1,$());return}let ye=!0,Ee="",B=0;for(let de=0;de<80;de++){for(;m&&!Z();)await Rn(200);if(Z())return;let _e=i.current(),xe=Us(_e.text);if(_e.done){if(S(_e.ids[0]||null),I(xe,!0),!i.explain){await O("ok","Complete",xe.text+" That is the complete procedure.","Now switch to Learning and try it yourself.");break}if(await O("ok","Running",xe.text),Z())return;for(let Je of i.explain||[]){for(;m&&!Z();)await Rn(200);if(Z())return;S(Je.show||null);let ke=!1;if(await O("step",Je.chip||"Explained",Je.text,Je.why||"",He=>{He>=1&&!ke&&Je.do&&(ke=!0,Je.do())}),Z())return;!ke&&Je.do&&Je.do(),await Rn(400)}S(null),await O("ok","Complete","That is the complete procedure.","Now switch to Learning and try it yourself.");break}if(_e.text===Ee){if(++B>10){await O("bad","Stopped","I could not complete this step: "+xe.text);break}}else{B=0,Ee=_e.text,I(xe);let Je=!1,ke=()=>{Je||Z()||m||(Je=!0,_e.ids.length&&i.perform(_e.ids[0]))},He=ye?"Let us begin.":k("lead");ye=!1,S(_e.ids[0]);let nn=pe(te(He)).length;if(await O("step",Lp(xe),He+" "+xe.text,_e.why||"",Tt=>{Tt>=nn+1&&ke()}),Z())return;for(;m&&!Z();)await Rn(200);if(Z()||(ke(),await Rn(i.settle?i.settle+600:1e3),Z()))return;continue}if(!_e.ids.length){await Rn(800);continue}i.perform(_e.ids[0]),await Rn(i.settle?i.settle+600:1e3)}Z()||(x=!1,$())}async function Ie(N,Z){let ye=i.tour.flatMap(_e=>_e.steps),Ee=ye.length,B=0,de=async()=>{for(;m&&!Z();)await Rn(200)};for(let[_e,xe]of i.tour.entries()){if(Z()||(await de(),I({step:B+1,total:Ee}),S(null),await O("intro","Part "+(_e+1)+" \xB7 "+xe.title,xe.say),Z()))return;for(let[Je,ke]of xe.steps.entries()){if(await de(),Z())return;B++,I({step:B,total:Ee}),S(ke.show||ke.ids?.[0]||null);let He=Je===0?"Let us begin.":k("lead"),nn=pe(te(He)).length,Tt=!1,Ft=async()=>{if(!(Tt||Z())){Tt=!0;for(let Bt of ke.ids||[]){if(await de(),Z())return;S(Bt),i.perform(Bt),await Rn(i.settle?i.settle+250:700)}}},Kt=null;if(await O("step","Step "+B+" of "+Ee,He+" "+ke.text,ke.why||"",Bt=>{Bt>=nn+1&&!Kt&&(Kt=Ft())}),Z()||(await de(),await(Kt||Ft()),Z()))return;await Rn(500)}}S(i.tourEnd?.show||null),I(null,!0),await O("ok","Complete",(i.tourEnd?.text||"That is every part of the circuit.")+" That is the complete procedure.","Now switch to Learning and try it yourself.")}function ne(){m=!0,$e(),$(),V("Paused")}function ce(){m=!1,$()}function Re(N){S(null),x&&(f++,x=!1,m=!1,$e(),N||V("Demonstration stopped"),$())}return E(),{say:O}}var rn={z:1,px:0,py:0},Vs=document.querySelector("#viewport"),Gr=document.querySelector("#labels"),ms=document.querySelector("#circuit"),Qe=(i,e,t=0)=>new C(i-1e3,t,e-786),St=24,Eb=60,Ab=520,ks=new Ce("#8e9ca3"),Up=new Ce("#9aa7ae"),Op=new Ce("#22b45a"),Zp=matchMedia("(pointer: coarse)").matches;function Ku(){return Math.min(Zp?2:4,(devicePixelRatio||1)*(window.visualViewport?.scale||1))}var pn=new is({antialias:!0});pn.setPixelRatio(Ku());pn.outputColorSpace=Mt;pn.toneMapping=Uo;pn.toneMappingExposure=1.05;Vs.append(pn.domElement);var ze=new oi;ze.background=new Ce("#ccdaea");var Wn=null,td=!1,Wr=new it,Vl=new it;ze.add(Wr,Vl);Wr.visible=!1;{let i=ze.add.bind(ze);ze.add=(...e)=>Wn==="ext"?Wr.add(...e):Wn==="base"?Vl.add(...e):i(...e)}var nd=(i,e)=>(...t)=>{let n=Wn;Wn=i;try{return e(...t)}finally{Wn=n}},fn=new ts(-1e3,1e3,600,-600,1,8e3);fn.position.set(0,3e3,0);fn.up.set(0,0,-1);fn.lookAt(0,0,0);{let i=new oi,e=new ns(pn),t=new mt({color:new Ce(6,6,6),side:qt});i.background=new Ce("#2a2f36");for(let[n,s,r,o]of[[14,.5,0,-2],[.5,14,-2.5,0],[14,.25,0,3],[.25,14,3,0]]){let a=new ge(new un(n,s),t);a.rotation.x=Math.PI/2,a.position.set(r,6,o),i.add(a)}ze.environment=e.fromScene(i,.02).texture,e.dispose()}ze.add(new hs("#dfefff","#20282c",1.1));var Kp=new Qn("#ffffff",1.6);Kp.position.set(-600,2e3,-900);ze.add(Kp);function Gl(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new Mn(t);return n.colorSpace=Mt,n}var Ol=Gl(128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),Rb=Gl(128,(i,e)=>{let t=i.createRadialGradient(e/2,e*.62,2,e/2,e*.55,e*.45);t.addColorStop(0,"rgba(255,250,215,1)"),t.addColorStop(.4,"rgba(255,190,80,.9)"),t.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=t,i.beginPath(),i.moveTo(e/2,e*.08),i.bezierCurveTo(e*.9,e*.5,e*.78,e*.95,e/2,e*.95),i.bezierCurveTo(e*.22,e*.95,e*.1,e*.5,e/2,e*.08),i.fill()}),k1=Gl(512,(i,e)=>{let t=i.createRadialGradient(e/2,e*.42,10,e/2,e/2,e*.72);t.addColorStop(0,"#f6f8f9"),t.addColorStop(1,"#d9e1e5"),i.fillStyle=t,i.fillRect(0,0,e,e)}),Go=(i,e,t,n=1)=>{let s=new $a(new Mo({map:i,color:e,transparent:!0,opacity:n,depthWrite:!1,blending:xo}));return s.scale.setScalar(t),s},Ht={metal:new pt({color:"#b9c2c8",metalness:.85,roughness:.32}),dark:new pt({color:"#2a3237",metalness:.5,roughness:.5}),red:new pt({color:"#c8322b",metalness:.3,roughness:.4}),glass:new Ut({color:"#8fb3c6",metalness:0,roughness:.06,transparent:!0,opacity:.34,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.6}),flange:new pt({color:"#9aa6ad",metalness:.8,roughness:.35}),pit:new mt({color:"#3b6fb5",transparent:!0,opacity:.09,depthWrite:!1})},Ll=8,Jp=(()=>{let i={uTime:{value:0},uCenter:{value:new ae},uHalf:{value:new ae(1,1)},uFlow:{value:0},uOk:{value:0},uVent:{value:0},uMouse:{value:new C},uRip:{value:Array.from({length:Ll},()=>new xt(0,0,-99,0))}},e=new ge(new un(1,1),new Yt({uniforms:i,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:"varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 vP;uniform float uTime,uFlow,uOk,uVent;uniform vec2 uCenter,uHalf;uniform vec3 uMouse;uniform vec4 uRip[${Ll}];
float gl(vec2 p,float s){vec2 g=abs(fract(p/s-.5)-.5)/fwidth(p/s);return 1.-min(min(g.x,g.y),1.);}
void main(){vec2 q=(vP-uCenter)/uHalf;float t=uTime,r=length(q*vec2(.85,1.));
 vec3 col=mix(vec3(.894,.925,.961),vec3(.80,.855,.918),smoothstep(.05,1.35,r));   /* Dec 2026: same floor as circuits 1 and 3 */
 vec2 a=vec2(.55*sin(t*.071),.35*cos(t*.053)),b=vec2(-.6*cos(t*.047),.4*sin(t*.061+1.3));
 col+=vec3(.012,.016,.02)*exp(-dot(q-a,q-a)*2.2)+vec3(.006,.012,.02)*exp(-dot(q-b,q-b)*2.6);
 float wave=.55+.45*sin(t*.9-r*5.);
 col=mix(col,vec3(.80,.89,.98),.14*uFlow*wave);
 float lit=0.,md=length(vP-uMouse.xy);lit+=uMouse.z*exp(-md*md/(260.*260.));col+=vec3(.06,.10,.13)*uMouse.z*exp(-md*md/(420.*420.));
 for(int i=0;i<${Ll};i++){vec4 R=uRip[i];float age=t-R.z;if(age<0.||age>2.4)continue;float d=length(vP-R.xy),rad=age*520.,f=1.-age/2.4;
  float ring=exp(-pow((d-rad)/34.,2.))*f*f;col=mix(col,vec3(.38,.72,.97),ring*.45*R.w);lit+=ring*1.6+exp(-d*d/(rad*rad+1.))*f*.4;}
 col+=vec3(.03,.045,.06)*min(lit,1.);col*=1.-.10*smoothstep(.7,1.5,r);gl_FragColor=vec4(col,1.);}`}));e.rotation.x=-Math.PI/2,e.position.y=-700,e.renderOrder=-10,e.frustumCulled=!1,ze.add(e);let t=0,n=0,s=r=>{let o=Vs.getBoundingClientRect();return new C((r.clientX-o.left)/o.width*2-1,-((r.clientY-o.top)/o.height*2-1),0).unproject(fn)};return ms.addEventListener("pointerdown",r=>{let o=s(r);i.uRip.value[t].set(o.x,o.z,i.uTime.value,1),t=(t+1)%Ll},{capture:!0,passive:!0}),ms.addEventListener("pointermove",r=>{let o=s(r);i.uMouse.value.x=o.x,i.uMouse.value.y=o.z,n=r.pointerType==="mouse"?1:0},{passive:!0}),ms.addEventListener("pointerleave",()=>{n=0},{passive:!0}),{fit(){let r=fn.right-fn.left,o=fn.top-fn.bottom,a=(fn.left+fn.right)/2,l=-(fn.top+fn.bottom)/2;e.scale.set(r*1.02,o*1.02,1),e.position.x=a,e.position.z=l,i.uCenter.value.set(a,l),i.uHalf.value.set(r/2,o/2)},update(r,o,a,l){let c=Math.min(1,r*2.5),u=(h,d)=>h.value+=(d-h.value)*c;i.uTime.value+=r,u(i.uFlow,o?1:0),u(i.uOk,a?1:0),u(i.uVent,0),i.uMouse.value.z+=(n-i.uMouse.value.z)*c}}})();{let i=new ge(new un(1780,370),Ht.pit);i.rotation.x=-Math.PI/2,i.position.copy(Qe(1e3,1340,-20)),ze.add(i);let e=new On(new rs(new un(1780,370)),new An({color:"#1b4a8a"}));e.rotation.x=-Math.PI/2,e.position.copy(Qe(1e3,1340,-19)),ze.add(e);let t=new Li(new ft().setFromPoints([Qe(90,1150,-18),Qe(1890,1150,-18)]),new Po({color:"#7d94a0",dashSize:16,gapSize:12}));t.computeLineDistances(),ze.add(t)}var Wl=[];for(let i of[460,545,630,715,1265,1350,1435,1520]){let e=mp({opaque:!0,coverColor:15909912,edgeColor:10123784}),t=34,n=gp(new C(0,0,-1),new C(0,1,0));e.group.scale.setScalar(t),e.group.quaternion.copy(n);let s=new C(0,e.size.H/2*t,0).applyQuaternion(n);e.group.position.copy(Qe(i,1400,30)).sub(s),ze.add(e.group),e.group.updateMatrixWorld(!0);let r=e.group.localToWorld(e.nipple.clone());Wl.push({b:e,sc:t,x:i,nip:r,up:new C(0,1,0).applyQuaternion(n)})}var Cb=[588,1392].map(i=>{let e=Go(Ol,"#e0a21c",1,0);return e.material.blending=$i,e.scale.set(520,150,1),e.position.copy(Qe(i,1330,80)),ze.add(e),e}),Fs={dirty:new Ce("#2a4fc0"),clean:new Ce("#2457d6"),room:new Ce("#1f86d1")},Fl=[];function Ib(i,e=26){let t=i.map(([r,o,a])=>Qe(r,o,a??St)),n=new ss,s=t[0];for(let r=1;r<t.length;r++){let o=t[r-1],a=t[r],l=t[r+1];if(!l){n.add(new ai(s,a));break}let c=a.clone().sub(o),u=l.clone().sub(a),h=Math.min(e,c.length()/2,u.length()/2),d=a.clone().addScaledVector(c.normalize(),-h),f=a.clone().addScaledVector(u.normalize(),h);n.add(new ai(s,d)),n.add(new Ir(d,a,f)),s=f,(n.bends||(n.bends=[])).push([d,c.clone()],[f,u.clone()])}return n}var Bl={v123:24,v122:24,v134:24,v109:24,v110:24,v114:24,v117:24,vin:24,fg:24,v58:27,fa:14,fb:14,flt:50,clr:50,chk:15},kl=new Set(["J","H","S1","J2","S2","J3","T117","J4","TV","R0","MR0"]),Pb=new Set(["b1","b2","bg"]),id=new pt({color:"#c4cbd0",metalness:.95,roughness:.28}),Lb=new pt({color:"#4a5156",metalness:.9,roughness:.35}),Db=new C(0,1,0),Nb=new vt(1.5,1.5,.34,32),Ub=new vt(.13,.13,.62,10),Ju={null:[[],[]],ext:[[],[]],base:[[],[]]},sd=null;function Xl(i,e,t){let n=new cn().setFromUnitVectors(Db,e.clone().normalize()),s=new C(t,t,t),[r,o]=Ju[Wn];r.push(new je().compose(i,n,s));for(let a=0;a<6;a++){let l=a/6*Math.PI*2;o.push(new je().compose(i.clone().add(new C(Math.cos(l)*t*1.26,0,Math.sin(l)*t*1.26).applyQuaternion(n)),n,s))}sd=null}function Fr(){let i=0;for(let[e,t]of[[null,ze],["ext",Wr],["base",Vl]])for(let[n,s,r]of[[Nb,id,Ju[e][0]],[Ub,Lb,Ju[e][1]]]){let o=Fr.meshes?.[i];o&&(o.parent?.remove(o),o.dispose());let a=new Pi(n,s,r.length);r.forEach((l,c)=>a.setMatrixAt(c,l)),a.frustumCulled=!1,t===ze?Object.getPrototypeOf(ze).add.call(ze,a):t.add(a),(Fr.meshes||(Fr.meshes=[]))[i++]=a}sd=Fr.meshes}var $p=new Ut({color:"#000000",roughness:.02,metalness:0,envMapIntensity:1.1,transparent:!0,blending:xo,depthWrite:!1}),Ob=new mt({colorWrite:!1,depthWrite:!0,transparent:!0});function jp(i,e){let t=new ge(i,Ob);return t.renderOrder=5.5,e&&t.position.copy(e),ze.add(t),t}function Fb(i){jp(i);let e=new ge(i,Ht.glass);e.renderOrder=6,ze.add(e);let t=new ge(i,$p);return t.renderOrder=7,ze.add(t),e}var Fp=new Set;function Qp(i,e,t){if(Fp.has(i))return;Fp.add(i);let n=new ci(t,32,20);jp(n,e);let s=new ge(n,Ht.glass);s.position.copy(e),s.renderOrder=6,ze.add(s);let r=new ge(n,$p);r.position.copy(e),r.renderOrder=7,ze.add(r)}function Bb(i,e,t){let n=i.map(r=>r.slice()),s=(r,o,a)=>{let[l,c]=n[r],[u,h]=n[o],d=Math.hypot(u-l,h-c);if(!a||!d)return;let f=Math.min(a,d-1)/d;n[r][0]=l+(u-l)*f,n[r][1]=c+(h-c)*f};return s(0,1,e),s(n.length-1,n.length-2,t),n}var kb=new jn([new ae(-9,-11),new ae(3,0),new ae(-9,11),new ae(-3,0)]),zb=new Ut({color:"#efe4b8",roughness:.12,transmission:Zp?0:.35,thickness:3,transparent:!0,opacity:.85,side:qt});function Be(i,e,t,n,s,{r=13,curve:o=null}={}){o||(n=Bb(n,Bl[i]||0,Bl[e]||0));let a=o||Ib(n),l=a.getLength(),c=new Di(a,Math.max(16,Math.round(l/6)),r,16,!1);if(o){let le=new ge(c,zb);le.renderOrder=6,ze.add(le)}else Fb(c);if(!o&&r>9)for(let[le,we,fe]of[[i,0,1],[e,1,-1]]){let De=a.getPointAt(we),Se=a.getTangentAt(we).multiplyScalar(fe);if(!(Pb.has(le)||/^M[LR]\d/.test(le)&&!kl.has(le)))if(kl.has(le)){Qp(le,De,r);continue}else Xl(De,Se,r)}let u=new Yt({transparent:!0,depthWrite:!1,uniforms:{uPhase:{value:Math.random()*10},uAlpha:{value:0},uReach:{value:0},uLen:{value:l},uColor:{value:Fs[s].clone()}},vertexShader:"attribute float aU;attribute float aSeed;varying float vU;varying float vS;void main(){vU=aU;vS=aSeed;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uPhase;uniform float uAlpha;uniform float uReach;uniform float uLen;uniform vec3 uColor;varying float vU;varying float vS;void main(){if(vU/uLen>uReach)discard;float x=fract(uPhase*(.8+.4*vS)-vU/90.+vS*7.);float head=pow(1.-x,4.);float a=uAlpha*(.3+.7*head);if(a<.01)discard;gl_FragColor=vec4(mix(uColor,uColor*.5,head*.6),a);}"}),h=new it;ze.add(h);let d=[],f=[],m=[],x=a.getSpacedPoints(Math.max(4,Math.ceil(l/5))),g=r>9?22:8;for(let le=0;le<g;le++){let we=le*37%g/g,fe=le/g*Math.PI*2,De=r*(.25+.55*(le*53%97/97)),Se=[],Fe=[],$e=[];for(let te=0;te<x.length;te++){let pe=x[Math.max(0,te-1)],P=x[Math.min(x.length-1,te+1)],D=P.clone().sub(pe).normalize(),U=new C(0,1,0).cross(D);U.lengthSq()<1e-6&&U.set(1,0,0),U.normalize();let ie=D.clone().cross(U).normalize(),W=l*te/(x.length-1),Y=fe+W*.02,oe=x[te].clone().addScaledVector(U,Math.cos(Y)*De).addScaledVector(ie,Math.sin(Y)*De);Se.push(oe.x,oe.y,oe.z),Fe.push(W),$e.push(we)}for(let te=1;te<Fe.length;te++)d.push(Se[te*3-3],Se[te*3-2],Se[te*3-1],Se[te*3],Se[te*3+1],Se[te*3+2]),f.push(Fe[te-1],Fe[te]),m.push(we,we)}let p=new ft;p.setAttribute("position",new tt(d,3)),p.setAttribute("aU",new tt(f,1)),p.setAttribute("aSeed",new tt(m,1));let _=new On(p,u);_.renderOrder=4,_.frustumCulled=!1,h.add(_);let y=null;if(l>70){y=new ge(new os(kb),new mt({color:Fs[s],transparent:!0,opacity:0,depthWrite:!1}));let le=a.getPointAt(.5),we=a.getTangentAt(.5);y.rotation.order="YXZ",y.rotation.set(-Math.PI/2,Math.atan2(-we.z,we.x),0),y.position.copy(le).add(new C(0,r+4,0)),y.renderOrder=7,ze.add(y)}let v=new Yt({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:Fs[s].clone()},uAlpha:{value:0},uReach:{value:0},uPhase:{value:Math.random()},uLen:{value:l}},vertexShader:"varying float vU;void main(){vU=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 uColor;uniform float uAlpha;uniform float uReach;uniform float uPhase;uniform float uLen;varying float vU;void main(){if(vU>uReach)discard;float x=fract(vU*uLen/60.-uPhase);float band=smoothstep(0.,.25,x)*(1.-smoothstep(.45,.75,x));vec3 deep=vec3(.03,.16,.55);gl_FragColor=vec4(mix(deep,deep*.45,band),uAlpha*(.62+.3*band));}"}),R=new ge(new Di(a,Math.max(16,Math.round(l/6)),r*.72,12,!1),v);R.renderOrder=3,ze.add(R),R.visible=!1;let S=Math.max(8,Math.round(l/4)),E=a.getSpacedPoints(S-1),I=Math.max(3,Math.round(l/(r>9?16:22))),w=new Float32Array(I*3),M=new Float32Array(I),L=new Float32Array(I),V=new ft;V.setAttribute("position",new ht(w,3).setUsage(Hn)),V.setAttribute("aAlpha",new ht(M,1).setUsage(Hn)),V.setAttribute("aSize",new ht(L,1));let O=Array.from({length:I},(le,we)=>(L[we]=r*(.45+Math.random()*.45),{u:Math.random(),off:(Math.random()*2-1)*r*.45,h:(Math.random()*2-1)*r*.3,sp:.8+Math.random()*.4,wob:Math.random()*6.28})),G=new Yt({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:Fs[s].clone()},uScale:{value:1},uAlpha:{value:0}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}",fragmentShader:"uniform vec3 uColor;uniform float uAlpha;varying float vA;void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;float rim=smoothstep(.62,.82,d)*(1.-smoothstep(.9,1.,d));float glint=smoothstep(.28,.0,length(c-vec2(-.17,-.17))*2.);vec3 col=mix(uColor,vec3(1.),glint*.8);float a=(rim*.95+.22*(1.-d)+glint*.6)*vA*uAlpha;if(a<.01)discard;gl_FragColor=vec4(col,a);}"}),re=new Fn(V,G);re.frustumCulled=!1,re.renderOrder=5,ze.add(re);let J=Math.max(4,Math.round(l/(r>9?6:9))),he=new Float32Array(J*3),ee=new Float32Array(J),me=new Float32Array(J),Me=new ft;Me.setAttribute("position",new ht(he,3).setUsage(Hn)),Me.setAttribute("aAlpha",new ht(ee,1).setUsage(Hn)),Me.setAttribute("aSize",new ht(me,1));let Le=Array.from({length:J},(le,we)=>(me[we]=r*(.18+Math.random()*.22),{u:Math.random(),off:(Math.random()*2-1)*r*.7,h:(Math.random()*2-1)*r*.5,sp:.6+Math.random()*.8,ph:Math.random()*6.28,a:.6+Math.random()*.4})),Xe=new Yt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1},uAlpha:{value:0}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}",fragmentShader:"uniform float uAlpha;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;vec3 col=mix(vec3(1.),vec3(.55,.62,.68),smoothstep(.55,1.,d));float a=(1.-smoothstep(.75,1.,d))*vA*uAlpha;if(a<.01)discard;gl_FragColor=vec4(col,a);}"}),rt=new Fn(Me,Xe);rt.frustumCulled=!1,rt.renderOrder=5,ze.add(rt);let se={from:i,to:e,key:t,air:s,path:a,len:l,mat:u,streams:h,chevron:y,fill:0,show:0,reached:!1,lut:E,N:S,bubbles:O,bpos:w,bal:M,bgeo:V,bmat:G,bpts:re,snow:Le,spos:he,sal:ee,sgeo:Me,smat:Xe,spts:rt,core:R,coreMat:v};return Fl.push(se),se}function Hb(i,e,t,n,s,r){i.fill=Math.min(1,Math.max(0,i.fill+(i.reached?1:-1.6)*Ab*e/i.len));let o=t>1,a=i.fill>0?o?1:.4:0;i.show+=(a-i.show)*Math.min(1,e*4);let l=i.mat.uniforms;l.uAlpha.value=i.show,l.uReach.value=i.fill,l.uColor.value.copy(n),l.uPhase.value+=e*(o?.2+1*Math.min(1.5,t/600):0),i.streams.visible=i.show>.01;let c=i.coreMat.uniforms;c.uAlpha.value=i.show,c.uReach.value=i.fill,c.uColor.value.copy(n),i.core.visible=i.streams.visible,c.uPhase.value+=e*(o?.5+.9*Math.min(1.5,t/600):0);let u=i.bmat.uniforms;u.uAlpha.value=i.show,u.uScale.value=s,u.uColor.value.copy(n),i.bpts.visible=!1,i.spts.visible=!1,i.chevron&&(i.chevron.visible=!1,i.chevron.material.color.copy(n),i.chevron.material.opacity=i.fill>.5?o?.55+.4*Math.sin(r/200+i.len):.3:0)}var em=[];function Xr(i,e,t,n,s,r=!1,o=r){let l=new Float32Array(1680),c=new Float32Array(560),u=new Float32Array(560),h=new ft;h.setAttribute("position",new ht(l,3).setUsage(Hn)),h.setAttribute("aAlpha",new ht(c,1).setUsage(Hn)),h.setAttribute("aSize",new ht(u,1).setUsage(Hn));let d=new Yt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=pow(1.-d,1.8)*vA;if(a<.004)discard;gl_FragColor=vec4(mix(vec3(.42,.58,.66),vec3(.80,.89,.93),pow(1.-d,2.)),a);}"}),f=new Fn(h,d);f.frustumCulled=!1,f.renderOrder=8,ze.add(f);let m=Array.from({length:560},()=>({age:Math.random(),life:1.6+Math.random()*1.2,live:!1}));em.push({o:Qe(i,e,St+6),d:new C(t,0,n).normalize(),key:s,pos:l,al:c,sz:u,geo:h,mat:d,pts:f,parts:m,level:0,intake:r,idle:o})}function Vb(i,e,t){let n=t>1?Math.min(1,.75+t/700):i.idle&&Wr.visible?.7:0;if(i.level+=(n-i.level)*Math.min(1,e*2),i.mat.uniforms.uScale.value=Hs*pn.getPixelRatio(),i.pts.visible=i.level>.01,!i.pts.visible)return;let s=new C(-i.d.z,0,i.d.x);for(let r=0;r<i.parts.length;r++){let o=i.parts[r];if(o.age+=e/o.life/(i.intake?2.2:1),o.age>=1&&(o.age%=1,o.live=Math.random()<i.level,o.sp=.75+Math.random()*.5,o.sw=(Math.floor(Math.random()*5)-2)/2+(Math.random()-.5)*.12,o.up=Math.random(),o.ph=Math.random()*6.28),!o.live){i.al[r]=0;continue}let a=i.intake?1-o.age:o.age,l=(1-Math.pow(1-a,1.6))*(i.intake?85:230)*o.sp,c=(i.intake?3:10)+a*(i.intake?42:60),u=i.o.clone().addScaledVector(i.d,l).addScaledVector(s,o.sw*c+Math.sin(a*5+o.ph)*2);i.pos[r*3]=u.x,i.pos[r*3+1]=u.y+o.up*10,i.pos[r*3+2]=u.z,i.sz[r]=12+a*30,i.al[r]=i.intake?i.level*1*Math.min(1,o.age/.15)*Math.min(1,a/.08):i.level*.95*Math.min(1,a/.06)*Math.pow(1-a,1.2)}i.geo.attributes.position.needsUpdate=i.geo.attributes.aAlpha.needsUpdate=i.geo.attributes.aSize.needsUpdate=!0}var zl=[];function ei(i,e,t,n,s,r=3,o=30){let a=new jn([new ae(-26,-3),new ae(6,-3),new ae(6,-10),new ae(20,0),new ae(6,10),new ae(6,3),new ae(-26,3)]),l=new it;l.position.copy(Qe(i,e,4)),l.rotation.y=-{r:0,d:-Math.PI/2,l:Math.PI,u:Math.PI/2}[t],ze.add(l);let c=new mt({color:Fs[n],transparent:!0,opacity:.3});for(let u=0;u<r;u++){let h=new ge(new os(a),c);h.rotation.x=-Math.PI/2,h.position.z=(u-(r-1)/2)*o,l.add(h)}zl.push({m:c,key:s,g:l,x0:l.position.x})}var Gt=new Map;function ql(i,e,t=2){let n=new ge(new fl(e-3,e+3,48),new mt({color:ks.clone(),transparent:!0,opacity:.95,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=t,i.add(n);let s=Go(Ol,ks.clone(),e*3,.35);return s.position.y=t-1,i.add(s),{ring:n,glow:s,color:ks.clone()}}function Hr(i,e,t,n,s,r,o){let a={id:i,type:e,x:t,y:n,title:s,size:r,tag:Wn,...o};return Gt.set(i,a),a}function tn(i,e,t,n,s,r="top"){let o=new it;o.position.copy(Qe(e,t,St)),ze.add(o);let a=44,l=30,c=n?new C(0,0,1):new C(1,0,0);o.add(new ge(new st(n?l:a,30,n?a:l),Ht.metal));let u=new mt({color:"#1d2327"}),h=Math.hypot(a,l)-4,d=Math.atan2(l,a);for(let v of[1,-1]){let R=new ge(new st(h,1,2.6),u);R.position.y=15.5,R.rotation.y=(n?Math.PI/2:0)+v*d,o.add(R)}let f={top:new C(0,0,-1),bottom:new C(0,0,1),left:new C(-1,0,0),right:new C(1,0,0)}[r],m=new it;m.position.copy(f.clone().multiplyScalar(l/2+2)).setY(20),o.add(m);let x=new ge(new st(30,4,5),Ht.red);x.position.x=15,m.add(x);let g=new ge(new ci(6,14,10),Ht.red);g.position.x=31,m.add(g);let p=new ge(new st(3,4,14),Ht.red);p.position.x=22,m.add(p);let _=Math.atan2(-f.z,f.x),y=Math.atan2(-c.z,c.x);return m.rotation.y=_,Hr(i,"valve",e,t,s,64,{key:i,lamp:ql(o,32,-10),wheel:m,wheelTarget:_,closedAngle:_,openAngle:_+Math.sign(Math.sin(y-_)||1)*Math.PI/2})}var Gb=new mt({color:"#111518"}),Ko=St+18;function Ot(i,e,t,n,s,r=4){let o=Math.hypot(n-e,s-t),a=new ge(new un(o+r,r),Gb);return a.rotation.x=-Math.PI/2,a.rotation.z=-Math.atan2(s-t,n-e),a.position.set((e+n)/2,0,(t+s)/2),a.renderOrder=12,i.add(a),a}function Bp(i,e,t){let n=new jn(e.map(([r,o])=>new ae(r,-o))),s=new ge(new os(n),t);return s.rotation.x=-Math.PI/2,s.position.y=-.5,s.renderOrder=11,i.add(s),s}function In(i,e,t,n=15){let s=document.createElement("canvas"),r=8;s.width=i.length*n*r*.7+20,s.height=n*r*1.3;let o=s.getContext("2d");o.font="bold "+n*r+"px Arial, sans-serif",o.fillStyle="#111518",o.textAlign="center",o.textBaseline="middle",o.fillText(i,s.width/2,s.height/2);let a=new Mn(s);a.colorSpace=Mt,a.anisotropy=8;let l=new ge(new un(s.width/r,s.height/r),new mt({map:a,transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.copy(Qe(e,t,Ko)),l.renderOrder=12,ze.add(l)}var kp=new Ce("#1f9e7a"),z1=new Ce("#111518");function tm(i,e,t,n,s=["EXHAUST","KLINKET"],r=!1){let o=new it;o.position.copy(Qe(e,t,Ko)),ze.add(o);let a=new Ce("#8fb3c6"),l=new mt({color:a.clone(),transparent:!0,opacity:.42,depthWrite:!1}),c={color:ks.clone()};if(r){let d=Bp(o,[[-17,-13],[17,-13],[17,13],[-17,13]],l);return d.onBeforeRender=()=>{l.color.copy(q.running?c.color:a),l.opacity=q.running?.5:.42},Ot(o,-17,-13,17,-13,2.6),Ot(o,17,-13,17,13,2.6),Ot(o,17,13,-17,13,2.6),Ot(o,-17,13,-17,-13,2.6),Ot(o,-11,11,11,-11,3),Ot(o,-25,-20,-25,20,4),Ot(o,25,-20,25,20,4),Hr(i,"valve",e,t,n,64,{key:i,lamp:{ring:{material:c},glow:{material:{color:new Ce}},color:ks.clone(),on:kp}})}let u=[[[-26,-17],[-26,17],[0,0]],[[26,-17],[26,17],[0,0]]],h=new Ce("#161b1f");for(let d of u){let f=Bp(o,d,l);f.onBeforeRender=()=>{l.color.copy(q.running?c.color:h),l.opacity=q.running?.75:.95}}for(let d of u)for(let f=0;f<3;f++)Ot(o,...d[f],...d[(f+1)%3],2.6);return Ot(o,0,0,0,-40,4),Ot(o,-16,-40,34,-40,4),Ot(o,34,-40,34,-66,4),s.forEach((d,f)=>In(d,e+8,t-86-(s.length-1-f)*22,15)),Hr(i,"valve",e,t,n,64,{key:i,lamp:{ring:{material:c},glow:{material:{color:new Ce}},color:ks.clone(),on:kp}})}function nm(i,e,t,n,s){let r=new it;r.position.copy(Qe(t,n,St)),ze.add(r),r.add(new ge(new st(24,30,32),Ht.metal));let o=new ge(new st(30,3,4),new mt({color:"#14191c"}));o.position.y=16,r.add(o),r.add(new ge(new vt(3.5,3.5,3,12),new mt({color:"#ffcf5a"}))).position.y=18;let a=new ge(new st(3,3,18),Ht.dark);a.position.set(0,16,-24),r.add(a);let l=new ge(new st(16,3,3),Ht.dark);return l.position.set(0,16,-33),r.add(l),o.rotation.y=Math.PI/2,Hr(i,"flap",t,n,s,60,{key:e,lamp:ql(r,26,-10),blade:o,bladeTarget:Math.PI/2})}var zp=(()=>{let e=((n,s)=>{let r=new C().crossVectors(s,n).normalize(),o=new C().crossVectors(n,r);return new je().makeBasis(r,o,n)})(new C(.1943,.2092,-.9584).normalize(),new C(0,1,0)),t=new je().makeBasis(new C(1,0,0),new C(0,0,-1),new C(0,1,0));return new cn().setFromRotationMatrix(t.multiply(e.transpose()))})();function qr(i,e,t,n,s,r,o=!1){let a=new it;a.position.copy(Qe(e,t,St)),ze.add(a);let l=new it;l.position.set(-n*.8,40,-n*.42),a.add(l);let c=Hr(i,"blower",e,t,s,n,{key:i,rotor:null,speed:0,angle:0,group:a,lamp:ql(l,10,0)});return Il().then(u=>{let h=u.clone(!0),d=new it;d.add(h),d.quaternion.copy(zp),a.add(d);let f=h.getObjectByName("Air_Inlet"),m=h.getObjectByName("Air_Outlet"),x=f?f.position.clone():new C(.2,.345,0),g=new C(.09,m?m.position.y:.722,-.265);d.updateMatrixWorld(!0);let p=new xn().setFromObject(d);if(d.scale.setScalar(n/(p.max.x-p.min.x)),o){let E=new it;E.scale.x=-1,a.add(E),E.add(d)}d.updateMatrixWorld(!0),a.updateMatrixWorld(!0);let _=d.localToWorld(x.clone()).sub(a.position);o&&(_.x=-_.x),d.position.sub(_),d.updateMatrixWorld(!0);let y=d.localToWorld(g.clone()),v=new C(0,1,0).applyQuaternion(zp);c.rotor=h.getObjectByName("Rotor");let R=E=>[E.x+1e3,E.z+786,E.y],S=new xn().setFromObject(d).max.y+14;r(R(y),R(y.clone().addScaledVector(v,28)),S),Zo()}).catch(u=>{console.error("Blower model failed",u);let h=document.querySelector("#vent-warning");h&&(h.textContent="\u26A0 Blower model did not load: "+(u?.message||u),h.className="",h.style.opacity="1")}),c}function im(i,e,t,n,s){let r=new it;r.position.copy(Qe(t,n,St)),ze.add(r);let o=new pt({color:"#3b4448",metalness:.5,roughness:.45,emissive:"#ff5a10",emissiveIntensity:0}),a=110,l=44,c=80,u=new ge(new st(a-8,4,c-8),o);u.position.y=-l/2+4,r.add(u);for(let[y,v,R,S]of[[a,4,0,-c/2+2],[a,4,0,c/2-2],[4,c,-a/2+2,0],[4,c,a/2-2,0]]){let E=new ge(new st(y,l,v),o);E.position.set(R,0,S),r.add(E)}r.add(new On(new rs(new st(a,l,c)),new An({color:"#1d2327"})));let h=[];for(let y=0;y<2;y++)for(let v=0;v<6;v++){let R=-a/2+14+v*(a-28)/5,S=y?13:-13,E=new ge(new vt(2.6,3.2,4,10),new pt({color:"#20262a",metalness:.6,roughness:.4}));E.position.set(R,-l/2+8,S),r.add(E);let I=Go(Rb,"#ffffff",1,0);I.position.set(R,-2,S-7),I.renderOrder=8,r.add(I),h.push({f:I,x0:R,ph:Math.random()*6.28,sp:9+Math.random()*6})}let d=Go(Ol,"#ff6a1a",1,0);d.scale.set(a*1.1,c*1.1,1),d.position.y=-6,d.renderOrder=7,r.add(d);let f=new ge(new st(a-6,2,c-6),new Ut({color:"#3a2a22",roughness:.05,transparent:!0,opacity:.32,clearcoat:1,depthWrite:!1}));f.position.y=l/2-1,f.renderOrder=9,r.add(f);let m=Go(Ol,"#ff8a2a",230,0);m.position.y=10,m.renderOrder=9,r.add(m);let x=document.createElement("canvas");x.width=640,x.height=460;let g=new Mn(x);g.colorSpace=Mt,g.anisotropy=8;let p=new ge(new un(a-4,c-4),new mt({map:g,transparent:!0,toneMapped:!1}));p.rotation.x=-Math.PI/2,p.position.y=l/2+1.5,p.renderOrder=10,r.add(p);let _=new it;return _.position.set(66,0,-46),r.add(_),Hr(i,"burner",t,n,s,110,{key:e,lamp:ql(_,9,24),mat:o,glow:m,nozzles:h,ember:d,face:{c:x,tex:g,shown:""},label:s.replace("H\u2082 burner","H\u2082 BURNER")})}function rd(i,e,t){let n=Gl(128,(a,l)=>{if(a.fillStyle=t==="cool"?"#4e94c4":"#ffffff",a.fillRect(0,0,l,l),t==="cool"){a.strokeStyle="rgba(255,255,255,.6)",a.lineWidth=4;for(let c=1;c<7;c++)a.beginPath(),a.moveTo(c*l/7,8),a.lineTo(c*l/7,l-8),a.stroke()}else{a.fillStyle="#1d2327";for(let c=0;c<9;c++)a.beginPath(),a.arc(l*(.15+c*.0875),l*(.15+c*.0875),4,0,7),a.fill()}}),s=new pt({color:t==="cool"?"#2f6f9e":"#46525a",metalness:.5,roughness:.4}),r=new pt({map:n,metalness:.3,roughness:.5}),o=new ge(new st(68,40,68),[s,s,r,s,s,s]);return o.rotation.y=Math.PI/4,o.position.copy(Qe(i,e,St)),ze.add(o),{side:s,face:r}}function sm(i,e,t){let n=new it;n.position.copy(Qe(i,e,St)),n.rotation.y=-{r:0,l:Math.PI}[t],ze.add(n);let s=new jn([new ae(-14,-30),new ae(16,-46),new ae(16,46),new ae(-14,30)]),r=new ge(new dl(s,{depth:30,bevelEnabled:!1}),Ht.metal);r.rotation.x=-Math.PI/2,r.position.y=-15,n.add(r);for(let o=-3;o<=3;o++){let a=new ge(new st(16,3,3),Ht.dark);a.position.set(8,16,o*11),n.add(a)}}var Wb=new pt({color:"#8d989f",metalness:.7,roughness:.4});function Yr(i,e=2.5){let t=new ss;for(let n=1;n<i.length;n++)t.add(new ai(Qe(i[n-1][0],i[n-1][1],St-4),Qe(i[n][0],i[n][1],St-4)));ze.add(new ge(new Di(t,i.length*4,e,8,!1),Wb))}function rm(i,e){let t=new ge(new vt(5,5,8,14),id);t.position.copy(Qe(i,e,St+14)),ze.add(t)}function od(i,e){rm(i,e);let t=new ge(new vt(6,6,10,14),Ht.metal);t.position.copy(Qe(i,e,St+14)),ze.add(t);let n=new ge(new ci(7,14,10),Ht.dark);n.position.copy(Qe(i,e-14,St+18)),ze.add(n),Yr([[i,e],[i,e-14]],2)}function om(i,e,t){let n=new it;n.position.copy(Qe(i,e+18,St)),ze.add(n);let s=new ge(new vt(16,30,26,32,1,!0),Ht.glass);s.rotation.x=Math.PI/2,s.renderOrder=6,n.add(s);let r=new ge(new kn(30,2.4,8,32),id);r.position.z=13,n.add(r);let o=new ge(new li(28,32),new mt({color:"#5d6b72",transparent:!0,opacity:.35}));o.position.z=12,n.add(o)}function Xb(i,e){let t=new jn([new ae(-14,-14),new ae(14,-14),new ae(0,12)]),n=new ge(new os(t),Ht.dark);n.rotation.x=-Math.PI/2,n.position.copy(Qe(i,e,St+16)),ze.add(n);let s=new ge(new vt(16,16,26,20),Ht.metal);s.rotation.z=Math.PI/2,s.position.copy(Qe(i,e,St)),ze.add(s)}function qb(i,e,t="arrow"){let n=document.createElement("canvas");n.width=n.height=256;let s=new Mn(n);s.colorSpace=Mt,s.anisotropy=pn.capabilities.getMaxAnisotropy();let r=new mt({map:s}),o=new pt({color:"#c9d2d7",metalness:.7,roughness:.3}),a=new ge(new vt(20,20,8,32),[o,r,o]);a.position.copy(Qe(i,e,St)),ze.add(a);let l=null;return c=>{let u=Math.round(c);if(u===l)return;l=u;let h=n.getContext("2d");if(h.fillStyle="#ffffff",h.beginPath(),h.arc(128,128,120,0,7),h.fill(),h.strokeStyle="#1d2327",h.lineWidth=16,h.stroke(),h.fillStyle=h.strokeStyle="#1d2327",t==="V")h.save(),h.translate(128,128),h.rotate(-Math.PI/2),h.font="bold 150px Georgia, serif",h.textAlign="center",h.textBaseline="middle",h.fillText("V",0,12),h.restore();else{let d=-Math.PI*(.85-.7*Math.min(1,Math.max(0,(c-20)/200))),f=Math.cos(d),m=Math.sin(d),x=128-f*72,g=128-m*72,p=128+f*78,_=128+m*78;h.lineWidth=12,h.beginPath(),h.moveTo(x,g),h.lineTo(p-f*20,_-m*20),h.stroke(),h.beginPath(),h.moveTo(p,_),h.lineTo(p-f*40-m*22,_-m*40+f*22),h.lineTo(p-f*40+m*22,_-m*40-f*22),h.closePath(),h.fill()}s.needsUpdate=!0}}var H1=Wl.filter(i=>i.x<1e3).sort((i,e)=>e.x-i.x),V1=Wl.filter(i=>i.x>1e3).sort((i,e)=>e.x-i.x);Be("pitOut","J",i=>i.out+i.m3,[[270,1300],[270,1095]],"dirty");om(270,1300,"in");Be("J","v123",i=>i.draught+i.m3,[[270,1095],[270,1e3]],"dirty");Be("v123","TV",i=>i.draught+i.m3,[[270,1e3],[270,360]],"dirty");Be("TV","v58",i=>i.draught+i.m3,[[270,360],[196,360]],"dirty");Be("vent","TV","draught",[[300,320],[300,360],[270,360]],"room");{let i=new it;i.position.copy(Qe(300,312,St+18)),ze.add(i),Ot(i,-22,0,22,0,6)}Be("J","H","header",[[270,1095],[385,1095]],"dirty");Be("H","v122","qm",[[385,1095],[385,1e3]],"dirty");Be("H","v134","qgPit",[[385,1095],[520,1095],[520,990]],"dirty");Be("v122","flt","qm",[[385,1e3],[385,760]],"dirty");Be("flt","S1","qm",[[385,760],[385,585]],"dirty");Be("S1","fa","qa",[[385,585],[385,440],[490,440]],"dirty");Be("S1","fb","qb",[[385,585],[490,585]],"dirty");Be("fa","h1","qa",[[490,440],[585,440]],"dirty");Be("fb","h2","qb",[[490,585],[595,585]],"dirty");Be("h1","J2","qa",[[695,440],[790,440],[790,512]],"clean");Be("h2","J2","qb",[[705,585],[790,585],[790,512]],"clean");Be("J2","clr","qm",[[790,512],[910,512]],"clean");Be("clr","S2","qm",[[910,512],[1035,512]],"clean");Be("S2","v109","q1",[[1035,512],[1035,420],[1140,420]],"clean");Be("S2","v110","q2",[[1035,512],[1035,665],[1150,665]],"clean");Be("J3","T117","qm",[[1445,450],[1545,450]],"clean");Be("T117","v114","toCompt",[[1545,450],[1580,450]],"clean");Be("v114","compartment","toCompt",[[1580,450],[1625,450]],"clean");Be("T117","v117","recirc",[[1545,450],[1545,960]],"clean");Be("v117","chk","recirc",[[1545,960],[1545,1020],[1595,1020]],"clean");Be("chk","J4","recirc",[[1595,1020],[1640,1020]],"clean");Be("compt","vin","inlet",[[1675,790],[1640,790],[1640,950]],"room");Be("vin","J4","inlet",[[1640,950],[1640,1020]],"room");Be("J4","pitIn","pitIn",[[1640,1020],[1640,1300]],"room");om(1640,1300,"out");Be("compt","fg","qgRoom",[[625,750],[560,750],[560,825]],"room");tn("v123",270,1e3,!0,"Valve 123","left");tm("v58",196,360,"Exhaust Klinket 58");tn("v122",385,1e3,!0,"Valve 122","right");tn("v109",1140,420,!1,"Valve 109");tn("v110",1150,665,!1,"Valve 110");tn("v114",1580,450,!1,"Valve 114");tn("v117",1545,960,!0,"Valve 117","left");tn("vin",1640,950,!0,"Valve 118 (inlet from outside)","right");tn("v134",520,990,!0,"Valve 134","right");nm("fa","a",490,440,"Flap 103 (burner 1)");nm("fb","b",490,585,"Flap 103 (burner 2)");Object.assign(tn("fg",560,825,!0,"Galley flap","right"),{type:"flap",key:"g"});im("h1","a",640,440,"H\u2082 burner 1");im("h2","b",650,585,"H\u2082 burner 2");qr("b1",1300,420,140,"Blower 1",([i,e,t],[n,s,r],o)=>{Be("v109","b1","q1",[[1140,420],[1300,420]],"clean"),Xl(Qe(1298,420,St),new C(1,0,0),13),Be("b1","J3","q1",[[i,e,t],[n,s,r],[1445,s,r],[1445,450]],"clean")});qr("b2",1300,665,140,"Blower 2",([i,e,t],[n,s,r],o)=>{Be("v110","b2","q2",[[1150,665],[1300,665]],"clean"),Xl(Qe(1298,665,St),new C(1,0,0),13),Be("b2","J3","q2",[[i,e,t],[n,s,r],[1445,s,r],[1445,450]],"clean")});qr("bg",650,880,122,"Galley blower",([i,e,t],[n,s,r],o)=>{Be("v134","bg","qgPit",[[520,990],[520,880],[650,880]],"dirty"),Xl(Qe(648,880,St),new C(1,0,0),13),Be("fg","bg","qgRoom",[[560,825],[560,880]],"room"),Qp("GJ",Qe(560,880,St),13),Be("bg","galley","qg",[[i,e,t],[n,s,r],[780,s,r]],"dirty"),Xr(782,s,1,0,"qg"),ei(830,s,"r","dirty","qg",2,26)});var Hp=rd(385,760,"filter");rd(910,512,"cool");var am=new Ce("#8e9ca3"),qu=am.clone();{let i=new it;i.position.copy(Qe(0,890,Ko)),ze.add(i),Ot(i,318,0,328,0,3.5),Ot(i,330,-11,330,11,3.5),Ot(i,330,-11,342,-11,3.5),Ot(i,330,11,342,11,3.5),Ot(i,347,-13,347,13,3.5),Ot(i,352,-13,352,13,3.5),Ot(i,352,0,372,0,3.5)}function Vp(i,e,t){let n=document.createElement("canvas");n.width=n.height=512;let s=new Mn(n);s.colorSpace=Mt,s.anisotropy=8;let r=29,o=new ge(new vt(r+3,r+3,8,40),new pt({color:"#c9d2d7",metalness:.75,roughness:.3}));o.position.copy(Qe(i,e,St)),ze.add(o);let a=new ge(new li(r,48),new mt({map:s,toneMapped:!1}));a.rotation.x=-Math.PI/2,a.position.copy(Qe(i,e,St+4.2)),a.renderOrder=3,ze.add(a);let l=-1,c=Vt.ambient,u=h=>(-225+Math.min(150,Math.max(0,h))/150*270)*Math.PI/180;return(h,d)=>{c+=(h-c)*Math.min(1,d*3);let f=Math.round(c*2)/2;if(f===l)return;l=f;let m=n.getContext("2d"),x=256;m.clearRect(0,0,512,512),m.fillStyle="#fbfcfd",m.beginPath(),m.arc(x,x,250,0,7),m.fill(),m.lineWidth=12,m.strokeStyle="#26323a",m.stroke();for(let[_,y,v]of[[0,40,"#2f7fd0"],[40,70,"#f08a24"],[70,150,"#d8322b"]])m.beginPath(),m.arc(x,x,205,u(_),u(y)),m.lineWidth=26,m.strokeStyle=v,m.stroke();m.strokeStyle="#26323a",m.fillStyle="#26323a",m.textAlign="center",m.textBaseline="middle";for(let _=0;_<=150;_+=10){let y=u(_),v=_%50===0,R=v?165:180;m.lineWidth=v?7:4,m.beginPath(),m.moveTo(x+218*Math.cos(y),x+218*Math.sin(y)),m.lineTo(x+R*Math.cos(y),x+R*Math.sin(y)),m.stroke(),v&&(m.font="bold 38px Arial",m.fillText(_,x+132*Math.cos(y),x+132*Math.sin(y)))}let g=c<40?"#2f7fd0":c<=70?"#e07b14":"#d8322b";m.font="bold 40px Arial",m.fillStyle="#4a5a64",m.fillText(t,x,x-70),m.font="bold 66px Arial",m.fillStyle=g,m.fillText(Math.round(c)+"\xB0C",x,x+118);let p=u(c);m.strokeStyle="#c8261c",m.lineWidth=12,m.lineCap="round",m.beginPath(),m.moveTo(x-40*Math.cos(p),x-40*Math.sin(p)),m.lineTo(x+190*Math.cos(p),x+190*Math.sin(p)),m.stroke(),m.fillStyle="#26323a",m.beginPath(),m.arc(x,x,22,0,7),m.fill(),s.needsUpdate=!0}}var Gp=[Vp(632,690,"B1"),Vp(694,690,"B2")];Yr([[580,585],[580,690],[612,690]]);Yr([[652,690],[674,690]]);Yr([[714,690],[745,690],[745,585]]);Yr([[845,512],[845,345],[877,345]]);Yr([[917,345],[950,345],[950,512]]);var Yb=qb(897,345,"V");[[580,585],[745,585],[845,512],[950,512]].forEach(([i,e])=>rm(i,e));od(755,440);od(770,585);od(990,512);Xb(1595,1020);function Zb(i,e){let t=new it;t.position.copy(Qe(i,e-22,St+10)),ze.add(t),t.add(new ge(new st(2.5,3,12),Ht.dark));for(let n of[-6,-11]){let s=new ge(new st(14,3,2.5),Ht.dark);s.position.z=n,t.add(s)}}[[445,440],[455,585],[728,440],[740,585],[1468,450],[1498,450],[1563,450]].forEach(([i,e])=>Zb(i,e));for(let i of[-5,5]){let e=new ge(new vt(17,17,3,20),Ht.dark);e.rotation.x=Math.PI/2,e.position.copy(Qe(385,1060+i,St)),ze.add(e)}{let i=new it;i.position.copy(Qe(385,950,St)),ze.add(i);let e=new ge(new st(18,3,2.5),Ht.dark);e.position.x=-22,i.add(e);let t=new ge(new st(2.5,3,10),Ht.dark);t.position.x=-31,i.add(t)}for(let i of[-6,0,6]){let e=new ge(new kn(15,2,8,24),Ht.dark);e.position.copy(Qe(385,842+i,St)),ze.add(e)}{let i=new ge(new os(new jn([new ae(-13,-10),new ae(13,-10),new ae(0,14)])),new mt({color:"#5d6b72"}));i.rotation.x=-Math.PI/2,i.position.copy(Qe(270,630,St+18)),ze.add(i)}sm(1645,450,"r");sm(1690,790,"l");Xr(1665,450,1,0,"toCompt");ei(1720,450,"r","clean","toCompt");ei(1765,790,"l","room","inlet");Xr(1712,790,1,0,"inlet",!0,!1);ei(680,750,"l","room","qgRoom",1);ei(365,345,"l","room","draught",1);ei(360,1345,"l","dirty","out",2,40);ei(1600,1285,"l","room","pitIn",2,40);Wn="ext";var Wt=20,Wo=380,Xo=222,xs=465,Yl=100,ad=535;for(let i of["J5","D1","D2","D3"])kl.add(i);Object.assign(Bl,{vmr:24,ver:24,kl:27,aclr:50});Be("vmr","J5","aiuQ",[[-440,Wt],[xs,Wt]],"room");Be("aclr","J5","aiuQ",[[xs,Yl],[xs,Wt]],"room");Be("J5","kl","aiuQ",[[xs,Wt],[ad,Wt]],"room");Be("kl","D1","aiuQ",[[ad,Wt],[620,Wt]],"room");Be("D1","D2","aiuQ",[[620,Wt],[1e3,Wt]],"room");Be("D2","D3","aiuQ",[[1e3,Wt],[1380,Wt]],"room");Be("D3","ver","aiuQ",[[1380,Wt],[1880,Wt]],"room");for(let[i,e]of[[1,620],[2,1e3],[3,1380]]){Be("D"+i,"pitUp"+i,"aiuQ",[[e,Wt],[e,Wt+52]],"room");let t=new it;t.position.copy(Qe(e,Wt-42,Ko)),t.rotation.y=Math.PI,ze.add(t),Ot(t,0,18,0,-14,4),Ot(t,0,-16,-9,-4,4),Ot(t,0,-16,9,-4,4)}tn("vmr",-440,Wt,!1,"M/R valve","top");tn("ver",1880,Wt,!1,"E/R valve","top");tm("kl",ad,Wt,"Klinket",["KLINKET"]);rd(xs,Yl,"cool");qr("aiu",Wo,Xo,122,"Air Induction Unit blower",nd("ext",([i,e,t],[n,s,r])=>{Be("aiu","aclr","aiuQ",[[i,e,t],[n,s,r],[xs,s,r],[xs,Yl]],"room"),ei(Wo-55,Xo,"r","room","aiuQ",1),zl[zl.length-1].glide=!0}));In("M/R",-440,Wt+44,17);In("E/R",120,Wt-40,17);In("E/R",1880,Wt-52,17);In("ENGINE ROOM",-205,1100,18);In("AIR INDUCTION UNIT",Wo-95,Xo-58,15);In("COOLER 806 4C",xs-110,Yl,15);Xr(Wo+12,Xo,-1,0,"aiuQ",!0,!1);Wn=null;In("BATTERY PIT",1e3,1180,18);In("III rd COMPARTMENT",1e3,1500,14);Wn="ext";for(let i of["K1","K2","XJ","LJ","T6"])kl.add(i);Object.assign(Bl,{v124:24,v125:24,v126:20,v128:24,v129:24,vexA:24,vexB:24});var pi=360,Gs=250,Cn=620,vn=880,Zl=700;Be("v58","K1",i=>i.m3+i.exq,[[196,pi],[40,pi]],"dirty");Be("K1","vexA","exq",[[40,pi],[-20,pi]],"dirty");Be("vexA","exb","exq",[[-20,pi],[-110,pi]],"dirty");Be("vexB","XJ","exq",[[-205,Gs],[-260,Gs]],"dirty");Be("XJ","out3",i=>i.m3+i.exq,[[-260,Gs],[-260,185],[-320,185]],"dirty");Be("K1","v128","m3",[[40,pi],[40,Zl]],"dirty");Be("v128","K2","m3",[[40,Zl],[40,vn]],"dirty");Be("co2","v129","co2",[[184,vn],[120,vn]],"room");Be("v129","K2","co2",[[120,vn],[40,vn]],"room");Be("K2","std",i=>i.m3+i.co2,[[40,vn],[-60,vn]],"dirty");Be("T6","LJ","m3",[[-160,Cn],[-260,Cn]],"dirty");Be("T6","v126","ex",[[-160,Cn],[-160,Cn+95]],"dirty");Be("LJ","v124","none",[[-260,Cn],[-325,Cn]],"dirty");Be("LJ","v125","m3",[[-260,Cn],[-260,430]],"dirty");Be("v125","XJ","m3",[[-260,430],[-260,Gs]],"dirty");tn("vexA",-20,pi,!1,"Exhaust blower inlet valve","bottom");tn("vexB",-205,Gs,!1,"Exhaust blower outlet valve","top");tn("v129",120,vn,!1,"Valve 129 (CO\u2082 unit)","top");tn("v128",40,Zl,!0,"Valve 128","right");tn("v125",-260,430,!0,"Valve 125","left");tn("v124",-325,Cn,!1,"Valve 124","top");tn("v126",-160,Cn+95,!0,"Valve 126","right");qr("exb",-110,pi,105,"Exhaust Blower",nd("ext",([i,e,t],[n,s,r])=>{Be("exb","vexB","exq",[[i,e,t],[i,Gs,r],[-205,Gs]],"dirty")}),!0);qr("std",-60,vn,105,"Standard Blower 127",nd("ext",([i,e,t],[n,s,r])=>{Be("std","T6","m3",[[i,e,t],[i,Cn,r],[-160,Cn]],"dirty")}),!0);Xr(-322,185,-1,0,"m3");ei(-345,185,"l","dirty","m3",1);ei(235,vn,"l","room","co2",1);{let i=new it;i.position.copy(Qe(-260,215,Ko)),ze.add(i),Ot(i,0,12,0,-14,3.5),Ot(i,0,-16,-8,-5,3.5),Ot(i,0,-16,8,-5,3.5)}In("EXHAUST BLOWER",-110,pi+72,15);In("STANDARD BLOWER 127",-90,vn+80,15);In("FROM CARBON DIOXIDE",118,vn+86,13);In("AIR PURIFICATION UNIT",118,vn+107,13);{let i=[Qe(-370,150,2),Qe(192,150,2),Qe(192,1130,2),Qe(-370,1130,2),Qe(-370,150,2)],e=new Li(new ft().setFromPoints(i),new Po({color:"#1d2327",dashSize:14,gapSize:9}));e.computeLineDistances(),ze.add(e)}Wn="base";Be("v58","overboard","draught",[[196,360],[60,360]],"dirty");Xr(60,360,-1,0,"draught");ei(30,360,"l","dirty","draught",1);Wn=null;var lm=()=>({running:!1,open:{v58:!1,v123:!1,v122:!1,v134:!1,v109:!1,v110:!1,v114:!1,v117:!1,vin:!1,vmr:!1,ver:!1,kl:!1,v124:!1,v125:!1,v126:!1,v128:!1,v129:!1,vexA:!1,vexB:!1},flap:{a:!1,b:!1,g:!1},on:{b1:!1,b2:!1,bg:!1,aiu:!1,std:!1,exb:!1},set:{b1:1,b2:1,bg:1,aiu:1,std:1,exb:1},burn:{a:!1,b:!1},pit:{h2:0,Ta:Vt.ambient,Tb:Vt.ambient,Tcool:Vt.ambient,after:0,burnt:0}}),q=lm(),bt=Wu({open:q.open,flap:q.flap,speed:{b1:0,b2:0,bg:0}}),Jo=i=>i.type==="valve"?q.open[i.key]:i.type==="flap"?q.flap[i.key]:i.type==="blower"?q.on[i.key]:q.burn[i.key],Kb=i=>i.type==="blower"?q.on[i.key]?"RUNNING":"STOPPED":i.type==="burner"?q.burn[i.key]?"ON":"OFF":Jo(i)?"OPEN":"CLOSED",Jb=i=>i in q.open?q.open[i]:i==="fa"?q.flap.a:i==="fb"?q.flap.b:i==="fg"?q.flap.g:i in q.on?q.on[i]:!0;function $b(){let i=new Set(q.running?["pitOut","compt","vent","co2","aiu"]:[]);for(let e of Fl)e.reached=!1;for(let e=!0;e;){e=!1;for(let t of Fl)!t.reached&&i.has(t.from)&&Jb(t.from)&&(t.reached=!0,e=!0,i.add(t.to))}}{let i=document.createElement("style");i.textContent=`#vent-warning,#h2-alarm{position:absolute;left:50%;transform:translateX(-50%);z-index:20;padding:10px 18px;border-radius:10px;font:700 15px/1.3 system-ui;box-shadow:0 6px 24px #0008;pointer-events:none;transition:opacity .3s;max-width:90%;text-align:center;background:#1d2224ee}
#vent-warning{top:18px;border:1.5px solid #e74c3c;color:#ff5a4d;opacity:0}#vent-warning.info{border-color:#22b45a;color:#bff5cf}
#h2-alarm{bottom:14px;border:1.5px solid #ffb020;color:#ffd27a;display:none!important}   /* client: H\u2082 warning banner removed */#h2-alarm.red{border-color:#ff4a3d;color:#ff8c84}`,document.head.append(i)}for(let i of Gt.values()){let e=document.createElement("button");e.className="part-button",e.setAttribute("aria-label",i.title),e.dataset.part=i.id,e.addEventListener("click",()=>cm(i.id)),Gr.append(e),i.button=e}var fs=document.createElement("div");fs.id="vent-warning";fs.setAttribute("role","alert");ms.append(fs);var Bs=document.createElement("div");Bs.id="h2-alarm";Bs.setAttribute("role","status");ms.append(Bs);var Wp=0;function ps(i,e=!1){fs.textContent=i,fs.className=e?"info":"",fs.style.opacity="1",clearTimeout(Wp),Wp=setTimeout(()=>{fs.style.opacity="0"},e?2200:4e3)}var di=i=>ps(i),$u={v58:"58",v123:"123",v122:"122",v134:"134",v109:"109",v110:"110",v114:"114",v117:"117",vin:"118"};function jb(i){let e=q.open,t=q.flap,n=[];return i==="aiu"||i==="std"||i==="exb"?n:i==="bg"?(!e.v134&&!t.g&&n.push("134 or the galley flap"),n):(e.v122||n.push("122"),!t.a&&!t.b&&n.push("a FLAP 103"),i==="b1"&&!e.v109&&n.push("109"),i==="b2"&&!e.v110&&n.push("110"),!e.v114&&!e.v117&&n.push("114 or 117"),n)}function Qb(i){let e=q.open,t=q.flap,n=q.on,s=n.b1||n.b2,r=i.key;if(i.type==="valve"){if(r==="v109"&&n.b1)return"Stop Blower 1 before closing 109.";if(r==="v110"&&n.b2)return"Stop Blower 2 before closing 110.";if(r==="v122"&&s)return"Stop the running blower before closing 122.";if((r==="v114"&&!e.v117||r==="v117"&&!e.v114)&&s)return"Stop the running blower before closing "+$u[r]+" \u2014 it is the only outlet.";if(r==="v134"&&n.bg&&!t.g)return"Stop the galley blower before closing 134."}else if(i.type==="flap"){if((r==="a"||r==="b")&&s&&!(r==="a"?t.b:t.a))return"Stop the blowers before closing the last FLAP 103.";if(r==="g"&&n.bg&&!e.v134)return"Stop the galley blower before closing its flap."}return""}var ju={};function cm(i){let e=performance.now();if(e-(ju[i]??-1e9)<450)return;ju[i]=e;let t=Gt.get(i);if(!q.running){di("\u26A0 Circuit is OFF \u2014 choose a mode or press Start first.");return}if(gt&&i==="v114"&&q.open.v114&&q.open.v122&&!fi){fi=!0,t.wheelTarget=(t.openAngle+t.closedAngle)/2,ps("Valve 114 \xB7 CRACKED OPEN",!0);return}if(i==="v114"&&fi&&(fi=!1),i==="v126"){let s=!vs;vs=s,q.open.v126=s,t.wheelTarget=s?(t.openAngle+t.closedAngle)/2:t.closedAngle,ps("Valve 126 \xB7 "+(s?"CRACKED OPEN":"CLOSED"),!0),setTimeout(()=>qp(i,!s),0);return}if((i==="fa"||i==="fb")&&q.flap[t.key]&&gt!==4){ps("103 stays open \u2014 it opens automatically"+(gt?" in Mode "+gt:" with Start"),!0);return}let n=Jo(t);if(t.type==="valve"||t.type==="flap"){let s=t.type==="valve"?q.open:q.flap;if(s[t.key]){let r=Qb(t);if(r){di("\u26A0 "+r);return}}s[t.key]=!s[t.key],t.wheel&&(t.wheelTarget=s[t.key]?t.openAngle:t.closedAngle),t.blade&&(t.bladeTarget=s[t.key]?0:Math.PI/2)}else if(t.type==="blower"){if(!q.on[t.key]&&!gt){let s=jb(t.key);if(s.length){di("\u26A0 "+t.title+" cannot start \u2014 open "+s.join(", ")+" first.");return}}q.on[t.key]=!q.on[t.key],q.on[t.key]&&t.key!=="bg"&&!q.open.vin&&!q.open.v117&&setTimeout(()=>q.on[t.key]&&!q.open.vin&&!q.open.v117&&di("\u26A0 118 is closed \u2014 the pit cannot draw fresh air."),1500)}else if(t.type==="burner"){if(!q.burn[t.key]&&zt>70){di("\u26A0 "+t.title+" stays OFF above 70 \xB0C \u2014 bring the temperature down first.");return}q.burn[t.key]=!q.burn[t.key],q.burn[t.key]&&(gs=!1);let s=t.key==="a"?bt.qa:bt.qb;if(q.burn[t.key]&&s<=0){di("\u26A0 "+t.title+" is ON but has no air \u2014 open 122 and its FLAP 103, and run a blower.");return}}ps(t.title+" \xB7 "+Kb(t),!0),setTimeout(()=>qp(i,n),0)}var kr=(i,e,t)=>Ap({title:e,flow:t,speed:()=>Gt.get(i).speed,running:()=>q.on[i],setPoint:()=>q.set[i],setSpeed:n=>{q.set[i]=n},toggle:()=>{let n=q.on[i];return ju[i]=-1e9,cm(i),q.on[i]===n?fs.textContent:""}}),Kl=[["b1",1398,470,()=>kr("b1","Blower 1",()=>bt.q1)],["b2",1398,715,()=>kr("b2","Blower 2",()=>bt.q2)],["bg",705,925,()=>kr("bg","Galley blower",()=>bt.qg)],["cellsL",760,1350,()=>uu({side:"port",pressure:.145,title:"Battery cell \xB7 left bank (pit air out)"})],["cellsR",1550,1350,()=>uu({side:"stbd",pressure:.145,title:"Battery cell \xB7 right bank (fresh air in)"})]].map(([i,e,t,n])=>{let s=document.createElement("button");return s.className="vinfo",s.setAttribute("aria-label",i+" details"),s.innerHTML="<span>i</span>",s.addEventListener("click",n),Gr.append(s),{id:i,x:e,y:t,button:s}});{let i=document.createElement("style");i.textContent=`.vinfo{position:absolute;transform:translate(-50%,-50%);width:clamp(28px,calc(var(--k,1)*56px),84px);height:clamp(28px,calc(var(--k,1)*56px),84px);border:0;background:transparent;pointer-events:auto;padding:0;cursor:pointer}
.vinfo span{display:block;margin:auto;width:clamp(14px,calc(var(--k,1)*32px),52px);height:clamp(14px,calc(var(--k,1)*32px),52px);box-sizing:border-box;border-radius:50%;border:clamp(1px,calc(var(--k,1)*2.5px),3px) solid #1f3a33;color:#1f3a33;font:700 clamp(9px,calc(var(--k,1)*20px),32px)/1 Georgia,serif;display:grid;place-items:center;text-align:center;background:#ffffffd9}`,document.head.append(i)}var qo=document.querySelector("#start"),e1=document.querySelector("#reset");function ld(){for(let i in q.open)q.open[i]=!1;for(let i in q.flap)q.flap[i]=!1;for(let i in q.on)q.on[i]=!1;for(let i in q.burn)q.burn[i]=!1;for(let i of Gt.values())i.wheel&&(i.wheelTarget=i.closedAngle),i.blade&&(i.bladeTarget=Math.PI/2)}function Jl(){qo.innerHTML=q.running?"<span>\u2161</span> Pause":"<span>\u25B6</span> Start",qo.setAttribute("aria-pressed",String(q.running))}qo.addEventListener("click",()=>{if(q.running=!q.running,!q.running)ld(),gt=0,fi=vs=!1;else{q.flap.a=q.flap.b=!0;for(let i of["fa","fb"])Gt.get(i).bladeTarget=0}Jl()});e1?.addEventListener("click",()=>{q.running=!1,gt=0,fi=vs=!1,ld(),Object.assign(q.pit,lm().pit),Jl(),ps("Circuit reset \u2014 all valves closed, H\u2082 cleared.",!0)});Jl();{let i=document.createElement("style");i.textContent=`
.port-no{position:absolute;transform:translate(-50%,-50%);pointer-events:none;font:700 clamp(7px,calc(var(--k,1)*22px),36px)/1 Arial,sans-serif;color:#fff;background:#1d4f6e;border:2px solid #fff;border-radius:.5em;padding:.18em .42em;box-shadow:0 .15em .5em #0b2a3d55;white-space:nowrap;z-index:3}
.port-no.dim{background:#6b8494}
.vcard{position:absolute;font-family:Arial,sans-serif;color:#173f57;background:linear-gradient(180deg,#ffffffee,#eef5faee);border:1.5px solid #9dbcd2;border-radius:1em;box-shadow:0 .5em 1.6em #12405e26;pointer-events:auto;z-index:4}
.btemp{transform:translate(-50%,-50%);font-size:clamp(6px,calc(var(--k,1)*13px),26px);width:15em;padding:.7em .9em .8em;text-align:center}
.btemp h3,.modes h3{margin:0 0 .35em;font-size:.8em;letter-spacing:.14em;color:#3c6680}
.btemp .tv{font:700 2em/1.1 Arial;color:#2f7fd0;transition:color .3s}.btemp .tv small{font-size:.45em;margin-left:.15em}
.btemp .row{display:flex;gap:.4em;align-items:center;margin-top:.45em}.btemp input{flex:1;min-width:0;height:1.8em;margin:0;-webkit-appearance:none;appearance:none;background:transparent;cursor:pointer;touch-action:none}
.btemp input::-webkit-slider-runnable-track{height:.5em;border-radius:.3em;background:linear-gradient(90deg,#2f7fd0 0 26.7%,#f08a24 26.7% 46.7%,#d8322b 46.7% 100%)}
.btemp input::-moz-range-track{height:.5em;border-radius:.3em;background:linear-gradient(90deg,#2f7fd0 0 26.7%,#f08a24 26.7% 46.7%,#d8322b 46.7% 100%)}
.btemp input::-webkit-slider-thumb{-webkit-appearance:none;width:1.4em;height:1.4em;margin-top:-.45em;border-radius:50%;background:#fff;border:.18em solid #1d4f6e;box-shadow:0 .15em .45em #12405e55}
.btemp input::-moz-range-thumb{width:1.05em;height:1.05em;border-radius:50%;background:#fff;border:.18em solid #1d4f6e;box-shadow:0 .15em .45em #12405e55}
.btemp input:active::-webkit-slider-thumb{transform:scale(1.12)}
.btemp button{width:2.3em;height:2.3em;border-radius:.6em;border:1px solid #a9c4d6;background:#fff;font:700 1.1em/1 Arial;color:#1d4d6b;padding:0}
.btemp .scale{display:flex;height:.45em;border-radius:.3em;overflow:hidden;margin-top:.5em}.btemp .scale i{flex:40}.btemp .scale i:nth-child(2){flex:30}.btemp .scale i:nth-child(3){flex:50}
.btemp .lg{display:flex;justify-content:space-between;font-size:.68em;color:#56778c;margin-top:.2em}
.modes{transform:translate(-50%,-50%);font-size:clamp(7px,calc(var(--k,1)*14px),26px);width:27em;padding:.8em 1em 1em}
.modes .tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:.35em;margin-bottom:.6em}
.modes .tabs button{min-height:3.2em;border-radius:.6em;border:1px solid #a9c4d6;background:#fff;color:#1d4d6b;font:700 .82em/1.15 Arial;padding:.2em}
.modes .tabs button small{display:block;font-weight:400;font-size:.82em;color:#5a7586}
.modes .tabs button.on{background:#1d4f6e;border-color:#1d4f6e;color:#fff}.modes .tabs button.on small{color:#cfe3f0}
.modes .tabs button:disabled{opacity:.45}
.modes ol{list-style:none;margin:0;padding:0;display:grid;gap:.3em}
.modes li{display:flex;gap:.6em;align-items:center;padding:.42em .6em;border-radius:.55em;background:#f3f7fa;color:#5a7586;font-size:.95em}
.modes li b{flex:0 0 auto;width:1.7em;height:1.7em;border-radius:50%;display:grid;place-items:center;background:#d5e2ea;color:#4a6577;font-size:.85em}
.modes li.done{color:#126b3c;background:#e6f6ec}.modes li.done b{background:#22a35a;color:#fff}
.modes li.now{color:#0f4566;background:#e1effa;outline:2px solid #1f7fbf;font-weight:700}.modes li.now b{background:#1f7fbf;color:#fff}
.modes .msg{margin-top:.55em;padding:.5em .7em;border-radius:.55em;font-weight:700;font-size:.92em;display:none}
.modes .msg.ok{display:block;background:#e3f6ea;color:#126b3c}.modes .msg.bad{display:block;background:#fdecea;color:#a8322a}
.modes .hint{font-size:.8em;color:#5a7586;margin:.1em 0 .5em}
.modes .cur{font-size:1em;color:#0f4566;line-height:1.35}.modes .cur b{color:#1f7fbf;margin-right:.3em}
.modes .dots{display:flex;gap:.35em;margin-top:.5em}.modes .dots i{width:.75em;height:.75em;border-radius:50%;background:#d5e2ea}.modes .dots i.d{background:#22a35a}.modes .dots i.n{background:#1f7fbf;box-shadow:0 0 0 .2em #1f7fbf44}
.tap-tip{position:absolute;transform:translate(-50%,-100%);pointer-events:none;z-index:6;font:700 clamp(10px,calc(var(--k,1)*15px),28px)/1.25 Arial,sans-serif;background:#1f7fbf;color:#fff;padding:.45em .75em;border-radius:.7em;box-shadow:0 .4em 1.2em #0b2a3d55;max-width:16em;text-align:center;animation:tipBob 1.2s ease-in-out infinite}
.tap-tip b{display:block;letter-spacing:.06em}.tap-tip span{display:block;font-weight:400;font-size:.82em;opacity:.95}
.tap-tip::after{content:"";position:absolute;left:50%;bottom:-.5em;transform:translateX(-50%);border:.55em solid transparent;border-bottom:0;border-top-color:#1f7fbf}
.tap-tip.below{transform:translate(-50%,0)}.tap-tip.below::after{bottom:auto;top:-.5em;border-top:0;border-bottom:.55em solid #1f7fbf}
@keyframes tipBob{50%{translate:0 -.35em}}
.port-no{transition:background .3s,opacity .3s,transform .3s}
.port-no em{font-style:normal;font-size:.62em;margin-left:.35em;letter-spacing:.06em;vertical-align:.12em}
.port-no.is-open{background:#1e9e5a!important;opacity:1!important}.port-no.is-crack{background:#d98a14!important;opacity:1!important}
.port-no.flash{animation:portFlash .5s ease-in-out 4}@keyframes portFlash{50%{box-shadow:0 0 0 .5em #1e9e5a66;scale:1.25}}.port-no.use{background:#1f7fbf;transform:translate(-50%,-50%) scale(1.12)}.port-no.dim{opacity:.35}
.part-button.next{animation:nextRing 1.1s ease-in-out infinite;border-radius:50%}
@keyframes nextRing{0%,100%{box-shadow:0 0 0 3px #1f7fbf,0 0 0 0 #1f7fbf66}50%{box-shadow:0 0 0 3px #1f7fbf,0 0 0 14px #1f7fbf00}}
.vinfo-card{position:fixed;inset:0;background:#0b2a3d55;display:grid;place-items:center;z-index:50}
.vinfo-card>div{width:min(460px,92vw);background:#fff;border-radius:16px;padding:20px 22px;font:15px/1.5 Arial,sans-serif;color:#173f57;box-shadow:0 20px 60px #0008}
.vinfo-card h2{margin:0 0 6px;font-size:20px}.vinfo-card p{margin:6px 0;color:#3f5f72}.vinfo-card dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:12px 0}.vinfo-card dt{color:#5a7586}.vinfo-card dd{margin:0;font-weight:700;text-align:right}
.vinfo-card button{margin-top:8px;width:100%;height:46px;border-radius:10px;border:0;background:#1d4f6e;color:#fff;font:700 15px Arial}


.mode-bar{position:absolute;transform:translate(-50%,-50%) scale(.94);width:clamp(200px,12.5vw,300px);display:flex;flex-direction:column;align-items:stretch;gap:clamp(8px,.6vw,14px);padding:clamp(12px,.9vw,20px);box-sizing:border-box;background:linear-gradient(180deg,#ffffffee,#f1f7fbee);border:1px solid #c9d8e2;border-radius:clamp(14px,1vw,24px);box-shadow:0 12px 34px #12405e2b;backdrop-filter:blur(4px);z-index:15;font-family:Arial,sans-serif;opacity:0;pointer-events:none;transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
.mode-bar.show{opacity:1;pointer-events:auto;transform:translate(-50%,-50%) scale(1)}
@keyframes mbIn{from{opacity:0;translate:-14px 0}to{opacity:1;translate:0 0}}@keyframes mbGlow{0%,100%{box-shadow:0 4px 14px #1d4f6e44}50%{box-shadow:0 0 0 5px #1d4f6e22,0 6px 18px #1d4f6e55}}@keyframes mbPop{0%{scale:1}40%{scale:1.22}100%{scale:1}}
.mode-bar.show button{animation:mbIn .45s cubic-bezier(.2,.8,.2,1) both}.mode-bar.show button:nth-child(2){animation-delay:.06s}.mode-bar.show button:nth-child(3){animation-delay:.12s}.mode-bar.show button:nth-child(4){animation-delay:.18s}.mode-bar.show button:nth-child(5){animation-delay:.24s}
.mode-bar .ml{font:700 clamp(11px,.72vw,19px)/1.3 Arial;letter-spacing:.16em;color:#4a7088;text-align:center}
.mode-bar .seg{display:flex;flex-direction:column;gap:clamp(4px,.35vw,9px)}
.mode-bar button{display:flex;align-items:center;gap:clamp(6px,.5vw,12px);min-height:clamp(42px,2.9vw,72px);padding:0 clamp(8px,.7vw,18px);border:0;border-radius:clamp(9px,.7vw,16px);background:transparent;color:#1d4f6e;cursor:pointer;text-align:left;transition:background .2s,color .2s,transform .12s}
.mode-bar button b{flex:0 0 auto;display:grid;place-items:center;width:clamp(24px,1.7vw,40px);height:clamp(24px,1.7vw,40px);border-radius:50%;background:#e3edf4;color:#1d4f6e;font:700 clamp(12px,.85vw,20px)/1 Arial;transition:background .2s,color .2s}
.mode-bar button span{display:flex;flex-direction:column;font:700 clamp(13px,.9vw,22px)/1.15 Arial;white-space:nowrap}
.mode-bar button small{font:400 clamp(11px,.72vw,17px)/1.2 Arial;color:#5a7586;margin-top:2px}
.mode-bar button:hover{background:#eef5fa;transform:translateX(3px)}.mode-bar button:active{transform:scale(.97)}
.mode-bar button.on{background:#1d4f6e;color:#fff;box-shadow:0 4px 14px #1d4f6e44;animation:mbGlow 2.4s ease-in-out infinite!important}.mode-bar button.on b{animation:mbPop .45s ease-out}.mode-bar button.on b{background:#fff;color:#1d4f6e}.mode-bar button.on small{color:#cfe3f0}
.mode-bar button.soon{opacity:.5}
@media(max-width:900px){.mode-bar button small{display:none}}
@keyframes fadeUp{from{opacity:0;translate:0 .8em}to{opacity:1;translate:0 0}}
@keyframes pop{0%{scale:1}35%{scale:1.16}100%{scale:1}}
@keyframes okGlow{0%,100%{box-shadow:0 0 0 .2em #22b45a30,0 .5em 1.6em #12405e26}50%{box-shadow:0 0 0 .5em #22b45a22,0 0 1.6em #22b45a55}}
@keyframes badPulse{0%,100%{box-shadow:0 0 0 .2em #e2574c33}50%{box-shadow:0 0 0 .55em #e2574c22,0 0 1.6em #e2574c55}}
@keyframes stepIn{from{opacity:0;translate:-.8em 0}to{opacity:1;translate:0 0}}
@keyframes startPulse{0%,100%{box-shadow:0 0 0 0 #245b4a66}50%{box-shadow:0 0 0 10px #245b4a00}}
.vcard{animation:fadeUp .7s cubic-bezier(.2,.8,.2,1) both}.btemp{animation-delay:.15s}.modes{animation-delay:.3s}
.btemp .tv span{display:inline-block}.btemp .tv span.pop{animation:pop .3s ease-out}
.modes li.now{animation:stepIn .45s cubic-bezier(.2,.8,.2,1)}
.modes:has(.msg.ok){animation:okGlow 2.2s ease-in-out infinite}.modes:has(.msg.bad){animation:badPulse 1.2s ease-in-out infinite}
.port-no{animation:fadeUp .6s cubic-bezier(.2,.8,.2,1) both}
.btemp button,.vinfo span{transition:transform .12s,background .2s}.btemp button:active,.vinfo:active span{transform:scale(.92)}
#start[aria-pressed="false"]{animation:startPulse 2.2s ease-out infinite}
@media(prefers-reduced-motion:reduce){.vcard,.port-no,.modes li.now,.modes,#start{animation:none!important}}
@media(max-width:700px){.modes,.btemp{display:none}}`,document.head.append(i)}var Qu=[];function $o(i,e,t){Gr.append(i);let n={el:i,x:e,y:t};return Qu.push(n),n}var Yo=[["v58","58",196,398],["fa","103",490,398],["fb","103",490,628],["v109","109",1140,378],["v110","110",1150,708],["v114","114",1580,408],["v117","117",1500,960],["vin","118",1688,950],["v122","122",440,1055],["v123","123",222,1e3],["v134","134",575,1045],["fg","Galley flap",605,785],[null,"101",340,936],["v124","124",-325,Cn-45],["v125","125",-305,430],["v126","126",-112,Cn+95],["v128","128",88,Zl],["v129","129",120,vn-48]];for(let[i,e,t,n]of Yo){let s=document.createElement("div");s.className="port-no",s.textContent=e,$o(s,t,n).port=i}{let i=[...document.querySelectorAll(".port-no")].find(t=>t.textContent==="Galley flap"),e=Gt.get("fg")?.button;if(i&&e){i.classList.add("hover-only");let t=0,n=r=>{clearTimeout(t),i.classList.toggle("peek",r)};e.addEventListener("pointerenter",r=>{r.pointerType==="mouse"&&n(!0)}),e.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&n(!1)}),addEventListener("pointermove",r=>{r.pointerType==="mouse"&&r.target!==e&&i.classList.contains("peek")&&n(!1)},{passive:!0}),e.addEventListener("pointerup",r=>{r.pointerType!=="mouse"&&(n(!0),t=setTimeout(()=>n(!1),2500))});let s=document.createElement("style");s.textContent="#circuit .port-no.hover-only{visibility:hidden;opacity:0!important;transition:opacity .2s,visibility .2s}#circuit .port-no.hover-only.peek{visibility:visible;opacity:1!important}",document.head.append(s)}}var zt=30,Br=30,Hl=1,gs=!1,hm=null;var t1=i=>i<40?"#2f7fd0":i<=70?"#e07b14":"#d8322b";{let i=document.createElement("div");i.className="vcard btemp",i.setAttribute("role","group"),i.setAttribute("aria-label","Burner temperature"),i.innerHTML='<h3>BURNER TEMPERATURE</h3><div class="tv"><span>30</span><small>\xB0C</small></div><div class="row"><button type="button" aria-label="Lower temperature">\u2212</button><input type="range" min="0" max="150" step="1" value="30" aria-label="Burner temperature, \xB0C"><button type="button" aria-label="Raise temperature">+</button></div><div class="scale"><i style="background:#2f7fd0"></i><i style="background:#f08a24"></i><i style="background:#d8322b"></i></div><div class="lg"><span>&lt;40 blue</span><span>40\u201370 orange</span><span>&gt;70 red</span></div>';let[e,t]=i.querySelectorAll("button"),n=i.querySelector("input"),s=i.querySelector(".tv"),r=s.querySelector("span"),o=(a,l=!1)=>{let c=zt;l||(Br=Math.max(0,Math.min(150,a))),zt=Math.max(0,Math.min(150,Math.round(a))),n.value=zt,r.textContent=zt,s.style.color=t1(zt),!l&&zt>70&&!gs?(gs=!0,q.burn.a=q.burn.b=!1,di("\u26A0 Burner temperature above 70 \xB0C \u2014 the H\u2082 burners are winding down; the temperature falls gradually.")):!l&&zt<=70&&(gs=!1),c!==zt&&(r.classList.remove("pop"),r.offsetWidth,r.classList.add("pop"))};n.addEventListener("input",()=>o(+n.value)),e.onclick=()=>o(zt-5),t.onclick=()=>o(zt+5),$o(i,1157,900),o(30),hm=o}var n1=[{h:46,core:"#eaf7ff",mid:"#3c9bff",bed:["#0b1626","#12304e"],led:"#46a8ff",word:"COOL"},{h:112,core:"#fff3c4",mid:"#ff9418",bed:["#1d0f05","#5a2a08"],led:"#ffa12a",word:"WARM"},{h:168,core:"#fff7d6",mid:"#ff3216",bed:["#260704","#7a1608"],led:"#ff4a32",word:"HOT"},{h:0,core:"#000000",mid:"#3a3f42",bed:["#0d0f10","#1a1d1f"],led:"#ff4a32",word:"OFF"}],i1=(()=>{let i=document.createElement("canvas");i.width=640,i.height=460;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,640,460);t.addColorStop(0,"#c9d0d4"),t.addColorStop(.5,"#9ea8ae"),t.addColorStop(1,"#7d878d"),e.fillStyle=t,e.fillRect(0,0,640,460);for(let n=0;n<900;n++){let s=Math.random()*460;e.strokeStyle=`rgba(${Math.random()<.5?"255,255,255":"40,48,52"},${.03+Math.random()*.05})`,e.lineWidth=1,e.beginPath(),e.moveTo(Math.random()*120,s),e.lineTo(520+Math.random()*120,s+(Math.random()-.5)*2),e.stroke()}return i})();function s1(i,e){let t=gs&&Hl<.04?3:zt<40?0:zt<=70?1:2,n=n1[t],s=performance.now(),r=gs?Hl:1;i.mat.color.set("#59646a"),i.mat.emissive.set(n.mid),i.mat.emissiveIntensity=[0,.12,.28,0][t]*r,i.glow.material.color.set(n.mid),i.glow.material.opacity=[.05,.22,.42,0][t]*r*(.85+.15*Math.sin(s/160));let o=i.face;if(!o||s-(o.at||0)<70)return;o.at=s;let a=o.c.getContext("2d"),l=o.c.width,c=o.c.height,u=s/1e3,h=(S,E,I,w,M)=>{a.beginPath(),a.moveTo(S+M,E),a.arcTo(S+I,E,S+I,E+w,M),a.arcTo(S+I,E+w,S,E+w,M),a.arcTo(S,E+w,S,E,M),a.arcTo(S,E,S+I,E,M),a.closePath()};a.clearRect(0,0,l,c),a.save(),h(4,4,l-8,c-8,26),a.clip(),a.drawImage(i1,0,0,l,c),a.restore(),h(4,4,l-8,c-8,26),a.lineWidth=8,a.strokeStyle="#3e474c",a.stroke();for(let[S,E]of[[34,34],[l-34,34],[34,c-34],[l-34,c-34]]){let I=a.createRadialGradient(S-4,E-4,2,S,E,15);I.addColorStop(0,"#eef2f4"),I.addColorStop(1,"#5d676d"),a.fillStyle=I,a.beginPath();for(let w=0;w<6;w++){let M=w*Math.PI/3;a.lineTo(S+14*Math.cos(M),E+14*Math.sin(M))}a.closePath(),a.fill(),a.strokeStyle="#3e474c",a.lineWidth=2,a.stroke()}a.fillStyle="#2f383d",a.font="bold 26px Arial",a.textAlign="left",a.textBaseline="middle",a.fillText(i.label,66,36);let d=62,f=60,m=l-124,x=250;a.save(),h(d,f,m,x,18),a.clip();let g=a.createLinearGradient(0,f,0,f+x);g.addColorStop(0,n.bed[0]),g.addColorStop(1,n.bed[1]),a.fillStyle=g,a.fillRect(d,f,m,x),a.strokeStyle=t===1||t===2?"rgba(255,170,90,.18)":"rgba(120,170,230,.16)",a.lineWidth=2;for(let S=0,E=f+10;E<f+x;S++,E+=22)for(let I=d+(S%2?13:0);I<d+m;I+=26){a.beginPath();for(let w=0;w<6;w++){let M=Math.PI/6+w*Math.PI/3;a.lineTo(I+13*Math.cos(M),E+13*Math.sin(M))}a.closePath(),a.stroke()}if(t===1||t===2){let S=a.createRadialGradient(l/2,f+x,10,l/2,f+x,m*.7);S.addColorStop(0,t===2?"rgba(255,90,30,.55)":"rgba(255,150,40,.35)"),S.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=S,a.fillRect(d,f,m,x)}a.globalCompositeOperation="lighter";for(let S=0;S<7;S++){let E=d+42+S*(m-84)/6,I=f+x-22,w=.8+.14*Math.sin(u*9+S*1.7)+.08*Math.sin(u*23+S),M=n.h*w*r,L=16+n.h*.1,V=Math.sin(u*5+S*2.1)*L*.25,O=a.createLinearGradient(0,I,0,I-M);O.addColorStop(0,n.core),O.addColorStop(.35,n.mid),O.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=O,a.globalAlpha=.9,a.beginPath(),a.moveTo(E-L,I),a.bezierCurveTo(E-L,I-M*.45,E-L*.2+V,I-M*.7,E+V*1.6,I-M),a.bezierCurveTo(E+L*.2+V,I-M*.7,E+L,I-M*.45,E+L,I),a.closePath(),a.fill(),a.globalAlpha=1,a.fillStyle="#3a3f42",a.fillRect(E-9,I-2,18,10)}a.globalCompositeOperation="source-over",a.restore();let p=a.createLinearGradient(d,f,d+m,f+x);p.addColorStop(0,"rgba(255,255,255,.22)"),p.addColorStop(.35,"rgba(255,255,255,0)"),p.addColorStop(.6,"rgba(255,255,255,.07)"),p.addColorStop(1,"rgba(255,255,255,0)"),h(d,f,m,x,18),a.fillStyle=p,a.fill(),a.lineWidth=10,a.strokeStyle="#2a3236",a.stroke();let _=l/2-150,y=328,v=300,R=104;h(_,y,v,R,12),a.fillStyle="#0b0f11",a.fill(),a.lineWidth=5,a.strokeStyle="#2a3236",a.stroke(),a.textAlign="center",a.fillStyle=n.led,a.shadowColor=n.led,a.shadowBlur=18,a.font='bold 74px "Courier New", monospace',a.fillText(zt+"\xB0C",l/2-18,y+R/2+4),a.shadowBlur=0,a.font="bold 22px Arial",a.fillText(n.word,_+v-40,y+24),o.tex.needsUpdate=!0}function Dl(i,e,t){let n=document.createElement("div");n.className="vinfo-card",n.setAttribute("role","dialog"),n.setAttribute("aria-label",i);let s=()=>"<div><h2>"+i+"</h2><p>"+e+"</p><dl>"+t().map(([a,l])=>"<dt>"+a+"</dt><dd>"+l+"</dd>").join("")+'</dl><button type="button">Close</button></div>';n.innerHTML=s(),document.body.append(n);let r=setInterval(()=>{let a=n.querySelector("dl");a&&(a.outerHTML="<dl>"+t().map(([l,c])=>"<dt>"+l+"</dt><dd>"+c+"</dd>").join("")+"</dl>")},400),o=()=>{clearInterval(r),n.remove()};n.addEventListener("click",a=>{(a.target===n||a.target.tagName==="BUTTON")&&o()})}var Xp=i=>i<40?"Blue \xB7 below 40 \xB0C":i<=70?"Orange \xB7 40\u201370 \xB0C":"Red \xB7 above 70 \xB0C",r1=[["h1",572,400,()=>Dl("H\u2082 burner 1","Catalytic hydrogen burner. Pit air passes through it after FLAP 103 and the hydrogen given off by the batteries is recombined with oxygen, which heats the air.",()=>[["Set temperature",zt+" \xB0C"],["Colour",Xp(zt)],["Air through it",Math.round(bt.qa)+" m\xB3/h"],["Flap 103",q.flap.a?"OPEN":"CLOSED"]])],["h2",582,545,()=>Dl("H\u2082 burner 2","Second catalytic hydrogen burner, in parallel with burner 1 behind its own FLAP 103.",()=>[["Set temperature",zt+" \xB0C"],["Colour",Xp(zt)],["Air through it",Math.round(bt.qb)+" m\xB3/h"],["Flap 103",q.flap.b?"OPEN":"CLOSED"]])],["clr",960,470,()=>Dl("Cooler","Air cooler after the burners. It takes the heat added by the burners back out before the air reaches blowers 1 and 2 (valves 109 / 110).",()=>[["Air through it",Math.round(bt.qm)+" m\xB3/h"],["Outlet temperature",Math.round(q.pit.Tcool)+" \xB0C"],["Air velocity (V)",bt.velocity.toFixed(1)+" m/s"]])],["flt",440,720,()=>Dl("Filter","Filter on the suction line after valve 122. It cleans the pit air before the H\u2082 burners.",()=>[["Valve 122",q.open.v122?"OPEN":"CLOSED"],["Air through it",Math.round(bt.qm)+" m\xB3/h"]])]].map(([i,e,t,n])=>{let s=document.createElement("button");return s.className="vinfo",s.setAttribute("aria-label",i+" details"),s.innerHTML="<span>i</span>",s.addEventListener("click",n),Gr.append(s),{id:i,x:e,y:t,button:s}});Kl.push(...r1);var o1=new Set(["exb","std","aiu"]);Kl.push(...[["exb",-50,305,()=>kr("exb","Exhaust Blower",()=>bt.exq)],["std",-60,vn+108,()=>kr("std","Standard Blower 127",()=>bt.m3)],["aiu",Wo-10,Xo+48,()=>kr("aiu","Air Induction Unit blower",()=>bt.aiuQ)]].map(([i,e,t,n])=>{let s=document.createElement("button");return s.className="vinfo",s.setAttribute("aria-label",i+" details"),s.innerHTML="<span>i</span>",s.addEventListener("click",n),Gr.append(s),{id:i,x:e,y:t,button:s}}));var gt=0,fi=!1,vs=!1,a1="",l1=()=>q.open.v109&&q.on.b1||q.open.v110&&q.on.b2,Yu=[["Open 103 (done when the mode is chosen)",()=>q.flap.a||q.flap.b,["fa","fb"]],["Open 109 (for Blower 1) or 110 (for Blower 2)",()=>q.open.v109||q.open.v110,["v109","v110"]],["Run the matching blower \u2014 109 \u2192 Blower 1, 110 \u2192 Blower 2",l1,()=>q.open.v109?["b1"]:q.open.v110?["b2"]:["b1","b2"]],["Open 114",()=>q.open.v114,["v114"]],["Open 117",()=>q.open.v117,["v117"]],["Open 122",()=>q.open.v122,["v122"]],["Crack 114 open \u2014 tap 114 again",()=>fi,["v114"]]],c1=[["Open 103 (done when the mode is chosen)",()=>q.flap.a||q.flap.b,["fa","fb"]],["Open 118",()=>q.open.vin,["vin"]],["Open 123",()=>q.open.v123,["v123"]],["Open the Klinket 58",()=>q.open.v58,["v58"]],["Open 128",()=>q.open.v128,["v128"]],["Open 125",()=>q.open.v125,["v125"]],["Start the Standard Blower 127",()=>q.on.std,["std"]],["Crack 126 open \u2014 tap 126",()=>vs,["v126"]]],h1=[["Open 118",()=>q.open.vin,["vin"]],["Open 123",()=>q.open.v123,["v123"]],["Open the Klinket",()=>q.open.kl,["kl"]],["Start the Air Induction Unit blower",()=>q.on.aiu,["aiu"]]],Ws={3:{name:"Supply & exhaust",title:"Mode 3 \xB7 Ventilation of battery by supply and exhaust blower",steps:c1,note:"In the tubes 250 L/min \xB7 out 50 L/min"},4:{name:"Standard blower",title:"Mode 4 \xB7 Ventilation of battery by standard blower",steps:h1},1:{name:"Closed",title:"Mode 1 \xB7 Ventilation of battery in closed",steps:Yu},2:{name:"Into compt",title:"Mode 2 \xB7 Ventilation of battery into compartment",steps:[...Yu,["Open 118 \u2014 air from outside",()=>q.open.vin,["vin"]]]},5:{name:"Urgent dive",title:"Mode 5 \xB7 Ventilation of battery during urgent dive",steps:[...Yu,["Open 134",()=>q.open.v134,["v134"]],["Start the galley blower",()=>q.on.bg,["bg"]]]}};function zr(){let i=Ws[gt]?.steps||[],e=0;for(;e<i.length&&i[e][1]();)e++;return{st:i,i:e}}function jo(i){if(gt=i,fi=vs=!1,a1="",ld(),q.running=!0,Jl(),i!==4){q.flap.a=q.flap.b=!0;for(let e of["fa","fb"])Gt.get(e).bladeTarget=0}ps(Ws[i].title+(i===4?" \u2014 all ports closed":" \u2014 103 opened, all other ports closed"),!0),cd(),$l(),document.querySelectorAll(".port-no").forEach((e,t)=>{(Yo[t][0]==="fa"||Yo[t][0]==="fb")&&(e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash"))})}var ki=document.createElement("div");ki.className="vcard modes";ki.setAttribute("role","region");ki.setAttribute("aria-label","Ventilation modes");$o(ki,1180,905);var Vo=[];function cd(){let{st:i,i:e}=zr(),t=Ws[gt];ki.style.display=t?"":"none";let n=(a,l,c)=>'<button type="button" data-m="'+a+'"'+(gt==a?' class="on"':"")+(c?' disabled title="Comes with the engine-room section"':"")+">Mode "+a+"<small>"+l+"</small></button>",s="<h3>BATTERY PIT VENTILATION"+(t?" \xB7 MODE "+gt:"")+"</h3>";if(!q.running)s+='<div class="hint">Press \u25B6 Start, then choose a mode (1\u20135) at the top of the screen.</div>';else if(!t)s+='<div class="hint">Choose a mode at the top of the screen: Mode 1, 2, 3, 4 or 5.</div>';else{s+='<div class="hint">'+t.title+'</div><div class="cur">'+(e<i.length?"<b>Step "+(e+1)+" / "+i.length+"</b> "+i[e][0]:"")+'</div><div class="dots">'+i.map((l,c)=>'<i class="'+(c<e?"d":c===e?"n":"")+'"></i>').join("")+"</div>";let a=Vr();s+=a?'<div class="msg bad">\u26A0 '+a+"</div>":e>=i.length?'<div class="msg ok">\u2713 '+t.title.split(" \xB7 ")[1]+" \u2014 complete"+(t.note?"<br>"+t.note:"")+"</div>":""}s!==ki._html&&(ki._html=s,ki.innerHTML=s,ki.querySelectorAll("[data-m]").forEach(a=>a.onclick=()=>jo(+a.dataset.m)));let r=t&&e<i.length?typeof i[e][2]=="function"?i[e][2]():i[e][2]:[];for(let a of Gt.values())a.button.classList.toggle("next",r.includes(a.id));let o=t&&e<i.length?i[e][0].replace(/ \(done.*\)/,""):"";r.forEach((a,l)=>{let c=Vo[l];c||(c=Vo[l]=document.createElement("div"),c.className="tap-tip",Gr.append(c),c._a=$o(c,0,0));let u=Gt.get(a),h=l>0;c.classList.toggle("below",h),c._a.x=u.x,c._a.y=h?u.y+u.size*.55+48:u.y-u.size*.55-30;let d="<b>\u{1F446} TAP HERE</b><span>"+o+"</span>";c.innerHTML!==d&&(c.innerHTML=d),c.style.display=""});for(let a=r.length;a<Vo.length;a++)Vo[a].style.display="none";for(let a of Vo)if(a.style.display!=="none"){let[l,c]=Os(a._a.x,a._a.y,80);a.style.left=l+"px",a.style.top=c+"px"}}function Vr(){return gt?q.on.b1&&q.on.b2?"Both blowers running \u2014 operate a single blower (1 or 2).":q.open.v109&&q.on.b2&&!q.open.v110?"Wrong process: 109 is open but Blower 2 is running \u2014 109 goes with Blower 1.":q.open.v110&&q.on.b1&&!q.open.v109?"Wrong process: 110 is open but Blower 1 is running \u2014 110 goes with Blower 2.":q.open.v109&&q.open.v110?"Open only one of 109 / 110 for the single running blower.":"":""}function qp(i,e){if(!gt)return;let{st:t,i:n}=zr();if(n>=t.length){let o=Vr();o&&di("\u26A0 "+o);return}let s=typeof t[n][2]=="function"?t[n][2]():t[n][2],r=Vr();r?di("\u26A0 "+r):!e&&!s.includes(i)&&!t.slice(0,n).some(o=>(typeof o[2]=="function"?o[2]():o[2]).includes(i))&&di("\u26A0 Wrong step \u2014 next: "+t[n][0])}var u1={3:["fa","fb","vin","v123","v58","v125","v126","v128"],4:["vin","v123"],1:["fa","fb","v109","v110","v114","v117","v122"],2:["fa","fb","v109","v110","v114","v117","v122","vin"],5:["fa","fb","v109","v110","v114","v117","v122","v134"]},ys=document.createElement("div");ys.className="mode-bar";ys.setAttribute("role","toolbar");ys.setAttribute("aria-label","Ventilation mode");ys.innerHTML='<div class="ml">VENTILATION<br>MODE</div><div class="seg">'+[[1,"Closed"],[2,"Into compartment"],[3,"Supply & exhaust"],[4,"Standard blower"],[5,"Urgent dive"]].map(([i,e])=>'<button type="button" data-m="'+i+'"'+(Ws[i]?"":' class="soon"')+"><b>"+i+"</b><span>Mode "+i+"<small>"+e+"</small></span></button>").join("")+"</div>";var ed={normal:[-40,775],ext:[2085,820]},Yp=$o(ys,...ed.normal);ys.querySelectorAll("button").forEach(i=>i.onclick=()=>{let e=+i.dataset.m;if(!Ws[e]){ps("Mode "+e+" will be added with the engine-room section.",!0);return}jo(e)});function um(i){td=i,[Yp.x,Yp.y]=i?ed.ext:ed.normal,Wr.visible=i,Vl.visible=!i;for(let e of Gt.values())e.tag==="ext"&&e.button&&(e.button.style.display=i?"":"none");for(let e of Kl)o1.has(e.id)&&(e.button.style.display=i?"":"none");document.querySelectorAll(".port-no").forEach((e,t)=>{let n=Yo[t][0];Gt.get(n)?.tag==="ext"&&(e.style.display=i?"":"none")}),ea()}var Qo=document.createElement("label");Qo.className="mode-select";Qo.innerHTML='<span>MODE</span><select aria-label="Ventilation mode"><option value="">Select mode\u2026</option>'+[[1,"Closed"],[2,"Into compartment"],[3,"Supply & exhaust"],[4,"Standard blower"],[5,"Urgent dive"]].map(([i,e])=>'<option value="'+i+'">Mode '+i+" \xB7 "+e+"</option>").join("")+"</select>";document.querySelector("header .top-actions")?.prepend(Qo);var zs=Qo.querySelector("select");zs.addEventListener("change",()=>{zs.value&&jo(+zs.value)});{let i=document.createElement("style");i.textContent=`
.mode-bar{display:none!important}
.vcard.modes{display:none!important}
.tap-tip{display:none!important}
.mode-select{display:flex;align-items:center;gap:10px;margin-right:6px;font:700 13px Arial,sans-serif;letter-spacing:.14em;color:#4a7088}
.mode-select select{-webkit-appearance:none;appearance:none;min-height:52px;min-width:clamp(210px,14vw,320px);padding:0 44px 0 16px;border-radius:12px;border:2px solid #1d4f6e;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' stroke='%231d4f6e' stroke-width='2.4' fill='none'/%3E%3C/svg%3E") no-repeat right 16px center;color:#1d4f6e;font:700 clamp(14px,.95vw,22px) Arial,sans-serif;letter-spacing:0;cursor:pointer;box-shadow:0 4px 14px #12405e1f;transition:border-color .2s,box-shadow .2s}
.mode-select select:hover{box-shadow:0 0 0 4px #1d4f6e22,0 4px 14px #12405e1f}
.mode-select select:focus-visible{outline:3px solid #1f7fbf;outline-offset:2px}
.mode-select.on select{background-color:#1d4f6e;color:#fff;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' stroke='%23ffffff' stroke-width='2.4' fill='none'/%3E%3C/svg%3E")}
.mode-select option{color:#173f57;background:#fff}
@media(max-width:1500px){.mode-select span{display:none}.mode-select select{min-width:190px}}
@media(max-width:1399px){header .header-title{display:none!important}}`,document.head.append(i)}{let i=document.createElement("style");i.textContent=`
.mode-select{color:#8fc8e8}
.mode-select select{border-color:#ffffff55;background-color:#ffffff;color:#0f2a3d}
.mode-select.on select{background-color:#fff;color:#0f2a3d;border-color:#fff;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' stroke='%231d4f6e' stroke-width='2.4' fill='none'/%3E%3C/svg%3E")}
.port-no{background:#ffffffec!important;color:#123a52!important;border:1px solid #cfdde7!important;border-left:.28em solid #1f7fbf!important;border-radius:.45em;box-shadow:0 .2em .6em #12405e22;padding:.16em .4em .16em .34em}
.port-no.dim{opacity:.55!important}
.port-no.is-open{background:#ffffffec!important;border-left-color:#16a34a!important;color:#0f6b36!important;opacity:1!important}
.port-no.is-crack{background:#ffffffec!important;border-left-color:#d98a14!important;color:#9a5a06!important;opacity:1!important}
.port-no.use{background:#ffffffec!important;scale:1.06;border-left-color:#1f7fbf!important;color:#0f4566!important;box-shadow:0 0 0 .18em #1f7fbf55,0 .2em .6em #12405e22}`,document.head.append(i)}function $l(){zs.value!==String(gt||"")&&(zs.value=gt?String(gt):""),Qo.classList.toggle("on",!!gt),(gt===3||gt===4)!==td&&um(gt===3||gt===4),ys.classList.toggle("show",q.running),ys.querySelectorAll("button").forEach(e=>e.classList.toggle("on",+e.dataset.m===gt));let i=u1[gt]||null;document.querySelectorAll(".port-no").forEach((e,t)=>{let[n,s]=Yo[t],r=n&&Gt.get(n),o=!!(r&&q.running&&Jo(r)),a=o&&(n==="v114"&&fi||n==="v126"&&vs);e.classList.toggle("use",!!i&&i.includes(n)),e.classList.toggle("dim",!!i&&!i.includes(n)),e.classList.toggle("is-open",o&&!a),e.classList.toggle("is-crack",a);let l=s+(a?"<em>CRACKED</em>":o?"<em>OPEN</em>":"");e.innerHTML!==l&&(e.innerHTML=l)})}setInterval(()=>{cd(),$l()},250);cd();$l();var Zu=new C;function Os(i,e,t=St){return Zu.copy(Qe(i,e,t)).project(fn),[(Zu.x+1)/2*Vs.clientWidth,(1-Zu.y)/2*Vs.clientHeight]}var Hs=1,ui={l:0,r:0,t:0,b:0};function Zo(){let i=Vs.clientWidth,e=Vs.clientHeight;if(!i||!e)return;pn.getPixelRatio()!==Ku()&&pn.setPixelRatio(Ku()),pn.setSize(i,e);let[t,n,s,r]=td?[2340,1600,-205,-51]:[1940,1340,-10,109],o=i/e;t+=90+ui.l+ui.r,n+=110+ui.t+ui.b,s+=(ui.r-ui.l)/2,r+=(ui.b-ui.t)/2;let a,l;o>t/n?(l=n/2,a=l*o):(a=t/2,l=a/o);let c=a,u=l;a/=rn.z,l/=rn.z,rn.px=Math.max(-c*(1-1/rn.z),Math.min(c*(1-1/rn.z),rn.px)),rn.py=Math.max(-u*(1-1/rn.z),Math.min(u*(1-1/rn.z),rn.py)),Object.assign(fn,{left:s+rn.px-a,right:s+rn.px+a,top:-(r+rn.py)+l,bottom:-(r+rn.py)-l}),fn.updateProjectionMatrix(),Jp.fit(),Hs=e/(2*l);for(let h of Gt.values()){let[d,f]=Os(h.x,h.y),m=Math.max(44,h.size*Hs);Object.assign(h.button.style,{left:d+"px",top:f+"px",width:m+"px",height:m+"px",minWidth:"44px",minHeight:"44px"})}for(let h of Kl){let[d,f]=Os(h.x,h.y,80);Object.assign(h.button.style,{left:d+"px",top:f+"px"})}for(let h of Qu){let[d,f]=Os(h.x,h.y,80);Object.assign(h.el.style,{left:d+"px",top:f+"px"})}for(let h of Qu){let d=h.port&&Gt.get(h.port);if(!d)continue;let f=h.x-d.x,m=h.y-d.y,x=d.size/2+16,g=Math.abs(f)>=Math.abs(m),p=Math.min(Math.abs(f),Math.abs(m))>.6*Math.max(Math.abs(f),Math.abs(m)),_=Math.sign(f||1),y=Math.sign(m||1);if(p){let[S,E]=Os(d.x+_*(d.size*.35+10),d.y+y*(d.size/2+10),80);Object.assign(h.el.style,{left:S+"px",top:E+"px",transform:"translate("+(_>0?"0":"-100%")+","+(y>0?"0":"-100%")+")"});continue}let[v,R]=g?Os(d.x+_*x,d.y,80):Os(d.x,d.y+y*x,80);Object.assign(h.el.style,{left:v+"px",top:R+"px",transform:g?f>=0?"translate(0,-50%)":"translate(-100%,-50%)":m>=0?"translate(-50%,0)":"translate(-50%,-100%)"})}ms.style.setProperty("--k",String(Hs))}um(!1);function ea(){if(ui={l:0,r:0,t:0,b:0},Zo(),!(rn&&rn.z>1.001))for(let i=0;i<2;i++){let e=ms.getBoundingClientRect(),t={l:0,r:0,t:0,b:0},n=14;for(let r of ms.querySelectorAll("#labels > *")){if(r.offsetParent===null)continue;let o=r.getBoundingClientRect();o.width&&(t.l=Math.max(t.l,e.left+n-o.left),t.r=Math.max(t.r,o.right-(e.right-n)),t.t=Math.max(t.t,e.top+n-o.top),t.b=Math.max(t.b,o.bottom-(e.bottom-n)))}if(t.l+t.r+t.t+t.b<1)break;let s=1/Hs;for(let r of"lrtb")ui[r]+=t[r]*s*1.05;Zo()}}new ResizeObserver(ea).observe(Vs);window.visualViewport?.addEventListener("resize",ea);Zo();requestAnimationFrame(ea);setTimeout(ea,1500);rn=fd(pn.domElement,{worldPerPx:()=>1/Hs,apply:Zo});var d1=new Ce,Nl=i=>typeof i=="function"?i(bt):i==="pitIn"?bt.inlet+bt.recirc:i==="out"?bt.out:bt[i]||0,Ul=0;function dm(i){sd||Fr();let e=Math.min(.05,Math.max(0,Ul?(i-Ul)/1e3:.016));Ul=Math.max(Ul,i);for(let c of Gt.values())if(c.type==="blower"){let u=q.on[c.key]?q.set[c.key]:0,h=u>c.speed?wp:Sp;c.speed+=(u-c.speed)*(1-Math.exp(-e/h)),!u&&c.speed<.002&&(c.speed=0),c.angle+=c.speed*zo*Math.PI*2*e,c.rotor&&(c.rotor.rotation.x=c.angle)}let t=c=>q.on[c]?Gt.get(c).speed:0;bt=Wu({open:q.open,flap:q.flap,speed:{b1:t("b1"),b2:t("b2"),bg:t("bg")}});let n=q.open.v123&&q.open.v58&&q.open.v128&&q.open.v125;bt.m3=q.on.std&&n?250*t("std"):0,bt.ex=bt.m3&&vs?50:0,bt.co2=q.on.std&&q.open.v129?120*t("std"):0,bt.exq=q.on.exb&&q.open.vexA&&q.open.vexB&&q.open.v58&&q.open.v123?200*t("exb"):0,bt.aiuQ=q.on.aiu&&q.open.kl?250*t("aiu"):0,fi&&q.open.v114&&q.open.v117&&(bt.toCompt=bt.qm*.2,bt.recirc=bt.qm-bt.toCompt),Rp(q.pit,bt,q.running?e*Eb/3600:0,e,q.running,q.burn),Hl+=((gs?0:1)-Hl)*(1-Math.exp(-e/1.6)),gs&&Br>30.4&&(Br=30+(Br-30)*Math.exp(-e*.12),Math.round(Br)!==zt&&hm(Br,!0)),q.pit.Ta=q.pit.Tb=zt,$b();let s=d1.copy(Fs.dirty),r=Hs*pn.getPixelRatio();for(let c of Fl)Hb(c,e,c.reached?Nl(c.key):0,c.air==="dirty"?s:Fs[c.air],r,i);let o=.55+.35*Math.sin(i/260);for(let c of zl){if(c.glide){let u=Nl(c.key)>1,h=i/2600%1;if(!u){c.g.position.x=c.x0,c.m.opacity=.25;continue}c.g.position.x=c.x0-40+h*70,c.m.opacity=.95*Math.sin(h*Math.PI);continue}c.m.opacity=Nl(c.key)>1?o:.3}for(let c of Gt.values()){if(c.wheel&&(c.wheel.rotation.y+=(c.wheelTarget-c.wheel.rotation.y)*Math.min(1,e*6)),c.blade&&(c.blade.rotation.y+=(c.bladeTarget-c.blade.rotation.y)*Math.min(1,e*6)),c.type==="burner"){let h=zt,d=Math.min(1,Math.max(0,(h-40)/80));s1(c,e),c.ember.material.opacity=0;let f=Math.min(1,Math.max(0,(d-.08)/.6)),m=i/1e3;for(let x of c.nozzles){let g=.72+.18*Math.sin(m*x.sp+x.ph)+.1*Math.sin(m*x.sp*2.3+x.ph*1.7);x.f.material.opacity=Math.min(1,f*1.4)*(.8+.2*g),x.f.scale.set(12+7*f*g,(12+34*f)*g,1),x.f.position.x=x.x0+Math.sin(m*7+x.ph)*.8}}let u=q.running?Jo(c)?c.lamp.on||Op:Up:ks;c.lamp.color.lerp(u,Math.min(1,e*8)),c.lamp.ring.material.color.copy(c.lamp.color),c.lamp.glow.material.color.copy(c.lamp.color)}Gp[0](zt,e),Gp[1](zt,e),Yb(bt.velocity*30),qu.lerp(q.running?q.open.v122?Op:Up:am,Math.min(1,e*6)),Hp.face.color.copy(qu),Hp.side.color.copy(qu).multiplyScalar(.7);for(let c of em)Vb(c,e,Nl(c.key));for(let c of Cb)c.material.opacity=q.running?Math.min(.75,.08+q.pit.h2/4*.67):0;let a=q.running?.7:0;for(let{b:c,sc:u}of Wl)c.update(e,a,r*u);let l=q.pit.h2;q.running&&l>=Vu?(Bs.style.display="block",Bs.className=l>=Gu?"red":"",Bs.textContent=l>=Gu?"\u26A0 H\u2082 DANGER "+l.toFixed(1)+" % \u2014 explosive limit reached, ventilate now":"\u26A0 H\u2082 HIGH "+l.toFixed(1)+" % \u2014 start the battery pit ventilation"):Bs.style.display="none";{let c=zr();Jp.update(e,q.running,!!gt&&c.i>=c.st.length&&!Vr(),q.running&&q.pit.h2>=Vu||!!Vr())}pn.render(ze,fn),requestAnimationFrame(dm)}requestAnimationFrame(dm);addEventListener("pagehide",()=>{pn.dispose(),pn.forceContextLoss()});addEventListener("pageshow",i=>{i.persisted&&location.reload()});{let i={1:{name:"Ventilation of battery in closed.",kind:"(Mode-1)"},2:{name:"Ventilation of battery into compartment.",kind:"(Mode-2)"},3:{name:"Ventilation of battery by supply and exhaust blower.",kind:"(Mode-3)"},4:{name:"Ventilation of battery by standard blower.",kind:"(Mode-4)"},5:{name:"Ventilation of battery during urgent dive.",kind:"(Mode-5)",urgent:!0}},e=null,t=()=>{e=Ip({modes:i,list:!0,onOpen:n=>{e=null,jo(n),$l()}})};t(),zs.addEventListener("change",()=>{zs.value?(e?.close(),e=null):e||t()})}{let i={start:"Start switches the ventilation circuit on.",fa:"Flap 103 opens the battery pit to the suction line, so the pit air, with its hydrogen, can be drawn out.",v109:"Valve 109 lines up Blower 1. Only the valve of the blower that runs is opened.",v110:"Valve 110 lines up Blower 2. Only the valve of the blower that runs is opened.",b1:"The blower draws the hydrogen-laden air out of the battery pit. Run only one blower.",b2:"The blower draws the hydrogen-laden air out of the battery pit. Run only one blower.",v122:"Valve 122 leads the pit air to the filter, which cleans it before the H2 burners burn off the hydrogen.",vin:"Valve 118 lets fresh air in from outside.",v134:"In an urgent dive, valve 134 and the galley blower take the battery air away quickly.",bg:"The galley blower helps move the air during an urgent dive.",std:"Standard Blower 127 supplies and exhausts the battery air in Mode 3.",aiu:"The Air Induction Unit blower brings the air in for Mode 4."},e=new Map([...Gt.values()].map(n=>[n.button,n.id])),t=n=>typeof n[2]=="function"?n[2]():n[2];Np({circuit:"Circuit 2 \xB7 Battery Pit Ventilation",intro:"This circuit draws the air out of the battery pit to remove the hydrogen the cells give off, and burns the hydrogen in the H2 burners.",current(){if(!gt)return{text:"Choose a ventilation mode, 1 to 5, from the list on the screen.",ids:[],done:!1,why:"Each mode is a different way of ventilating the battery pit, depending on the boat's situation."};let{st:n,i:s}=zr(),r=Ws[gt];if(s>=n.length)return{text:r.title.split(" \xB7 ")[1]+" is complete."+(r.note?" "+r.note+".":""),ids:[],done:!0};if(!q.running)return{text:"Press Start to switch the circuit on.",ids:["start"],done:!1,why:i.start};let o=t(n[s]),a=o[0];return{text:"Mode "+gt+" \xB7 Step "+(s+1)+" of "+n.length+" \xB7 "+n[s][0],ids:o,done:!1,why:i[a]||i[{fb:"fa"}[a]]||""}},wrong:()=>Vr(),whyNot(n){if(!gt)return"";let{st:s,i:r}=zr(),o=c=>$u[c]?"valve "+$u[c]:{b1:"Blower 1",b2:"Blower 2",fa:"flap 103",fb:"flap 103",bg:"the galley blower",std:"Standard Blower 127",aiu:"the Air Induction Unit blower",kl:"the Klinket",v58:"the Klinket 58"}[c]||"valve "+c.replace(/^v/,""),a=s.findIndex((c,u)=>u>r&&t(c).includes(n));if(a<0)return s.some(c=>t(c).includes(n))?"":"Not that one. "+o(n)[0].toUpperCase()+o(n).slice(1)+" is not used in Mode "+gt+".";let l=s.slice(r,a).map(c=>[...new Set(t(c).map(o))].join(" or "));return"Not yet. In Mode "+gt+", "+o(n)+" is opened after "+(l.length>1?l.slice(0,-1).join(", ")+" and "+l[l.length-1]:l[0])+"."},undid(n){let s=Gt.get(n);if(!gt||!s||Jo(s))return!1;let{st:r,i:o}=zr();return!r.slice(0,o+1).some(a=>t(a).includes(n))},perform(n){n==="start"?q.running||qo.click():Gt.get(n)?.button.click()},async prepare(){let n=gt,s=gt||1,r=document.querySelector('.vm-btn[data-m="'+s+'"]');return r?r.click():jo(s),"I have set up Mode "+s+": "+Ws[s].title.split(" \xB7 ")[1]+"."+(n?"":" To see another mode, choose it first.")},idOf:n=>n===qo?"start":e.get(n)||null,label:n=>n==="start"?"Start":Gt.get(n)?.title||n,settle:500})}})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
