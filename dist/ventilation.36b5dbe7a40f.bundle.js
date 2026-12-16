(()=>{var Rd=document.querySelector("#offline-status"),er=i=>{Rd&&(Rd.textContent=i)},km=location.protocol==="file:"||window.BATTERY_PORTABLE===!0;if(km)document.body.classList.add("offline-file"),er("Offline copy \xB7 all 3D assets included");else{let i=()=>{navigator.onLine||er("Offline \xB7 using saved 3D assets")};if(window.addEventListener("offline",i),window.addEventListener("online",()=>er("Online \xB7 offline assets remain saved")),"serviceWorker"in navigator&&window.isSecureContext){let e=!1,t=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{t&&!e&&(e=!0,location.reload())}),navigator.serviceWorker.addEventListener("message",n=>{n.data?.type==="OFFLINE_READY"&&er(navigator.onLine?"Ready for offline use on this device":"Offline \xB7 using saved 3D assets")}),navigator.serviceWorker.register("./sw.js").then(async n=>{(await navigator.serviceWorker.ready).active?.postMessage({type:"CHECK_OFFLINE"}),n.addEventListener("updatefound",()=>{let r=n.installing;r?.addEventListener("statechange",()=>{r.state==="activated"&&r.postMessage({type:"CHECK_OFFLINE"})})})}).catch(()=>er("Use the downloadable copy for offline access"))}else er("Download the offline copy to use without internet")}function Cd(i){if(i==null)return{temperature:0,heating:!1,state:"Off"};let e=Math.max(0,i);return e<10500?{temperature:Math.floor(e/150),heating:!0,state:"Heating"}:e<2*10500?{temperature:70-Math.floor((e-10500)/150),heating:!1,state:"Off \xB7 cut off at 70 \xB0C",cutoff:!0}:{temperature:0,heating:!1,state:"Off \xB7 cut off at 70 \xB0C",cutoff:!0}}var Id=()=>document.documentElement.style.setProperty("--ui",Math.max(1,Math.min(innerWidth/1920,innerHeight/1080)).toFixed(3));Id();addEventListener("resize",Id);function Pd(i,{worldPerPx:e,apply:t,baseDrag:n=null,min:s=1,max:r=4}){let o={z:1,px:0,py:0},a=()=>{let R=i.getBoundingClientRect();return[R.left+R.width/2,R.top+R.height/2]};function l(R,T,S){if(R=Math.min(r,Math.max(s,R)),Math.abs(R-o.z)<1e-4)return;let[P,w]=a(),M=e();o.px+=(T-P)*M*(1-o.z/R),o.py+=(S-w)*M*(1-o.z/R),o.z=R,o.z===1&&(o.px=0,o.py=0),t(),m()}let c=()=>{o.z=1,o.px=0,o.py=0,t(),m()},d=document.createElement("style");d.textContent=`.zoom-ctl{position:fixed;right:18px;bottom:18px;z-index:40;display:flex;flex-direction:column;gap:8px}
.zoom-ctl button{width:clamp(48px,3.2vw,72px);height:clamp(48px,3.2vw,72px);border-radius:14px;border:0;background:linear-gradient(180deg,#1b5574,#0d2536);color:#fff;font:800 clamp(22px,1.5vw,34px)/1 Arial,sans-serif;box-shadow:0 6px 18px #0b2a3d55;cursor:pointer;touch-action:manipulation}
.zoom-ctl button:active{transform:scale(.94)}.zoom-ctl button:disabled{opacity:.4}
.zoom-ctl .zl{font:800 clamp(11px,.7vw,15px)/1 Arial,sans-serif;color:#0d2536;background:#ffffffe6;border:1px solid #cfdde7;border-radius:10px;padding:6px 0;text-align:center}`,document.head.append(d);let u=document.createElement("div");u.className="zoom-ctl",u.setAttribute("role","group"),u.setAttribute("aria-label","Zoom"),u.innerHTML='<button type="button" data-z="in" aria-label="Zoom in">+</button><div class="zl">100%</div><button type="button" data-z="out" aria-label="Zoom out">\u2212</button><button type="button" data-z="reset" aria-label="Reset zoom">\u27F2</button>',document.body.append(u);let h=u.querySelector(".zl"),f=u.querySelector("[data-z=in]"),g=u.querySelector("[data-z=out]"),x=u.querySelector("[data-z=reset]");function m(){h.textContent=Math.round(o.z*100)+"%",f.disabled=o.z>=r,g.disabled=x.disabled=o.z<=s,i.style.cursor=o.z>1?"grab":""}u.addEventListener("click",R=>{let T=R.target.dataset?.z;if(!T)return;let[S,P]=a();T==="in"?l(o.z*1.4,S,P):T==="out"?l(o.z/1.4,S,P):c()}),m(),i.addEventListener("wheel",R=>{(R.ctrlKey||R.metaKey)&&(R.preventDefault(),R.stopPropagation(),l(o.z*Math.exp(-R.deltaY*.0025),R.clientX,R.clientY))},{passive:!1}),i.style.touchAction="none";let p=new Map,y=null,_=null;i.addEventListener("pointerdown",R=>{if(i.setPointerCapture?.(R.pointerId),p.set(R.pointerId,[R.clientX,R.clientY]),p.size===2){let[T,S]=[...p.values()];y={d:Math.hypot(T[0]-S[0],T[1]-S[1]),z:o.z},_=null}else p.size===1&&(_={x:R.clientX,y:R.clientY})}),i.addEventListener("pointermove",R=>{if(p.has(R.pointerId)){if(p.set(R.pointerId,[R.clientX,R.clientY]),y&&p.size>=2){let[T,S]=[...p.values()],P=Math.hypot(T[0]-S[0],T[1]-S[1]);y.d>0&&l(y.z*P/y.d,(T[0]+S[0])/2,(T[1]+S[1])/2);return}if(_){let T=R.clientX-_.x,S=R.clientY-_.y;if(_.x=R.clientX,_.y=R.clientY,o.z>1){let P=e();o.px-=T*P,o.py-=S*P,t(),i.style.cursor="grabbing"}else n&&n(T)}}});let v=R=>{p.delete(R.pointerId),p.size<2&&(y=null),p.size||(_=null,m())};return i.addEventListener("pointerup",v),i.addEventListener("pointercancel",v),o}var zm=0,Ld=1,Hm=2;var ip=1,Xo=2,Ai=3,ci=0,wn=1,Yt=2,ts=0,ns=1,Ro=2,Dd=3,Nd=4,Vm=5,Ls=100,Gm=101,Wm=102,Xm=103,qm=104,Ym=200,Zm=201,Km=202,Jm=203,Yc=204,Zc=205,$m=206,jm=207,Qm=208,e0=209,t0=210,n0=211,i0=212,s0=213,r0=214,Kc=0,Jc=1,$c=2,Ar=3,jc=4,Qc=5,eh=6,th=7,lu=0,o0=1,a0=2,is=0,l0=1,c0=2,h0=3,qo=4,u0=5,d0=6,f0=7,Ud="attached",p0="detached",sp=300,Rr=301,Cr=302,nh=303,ih=304,Nl=306,hi=1e3,Ii=1001,Co=1002,an=1003,cu=1004;var _r=1005;var Mn=1006,wo=1007;var li=1008;var Di=1009,rp=1010,op=1011,Io=1012,hu=1013,Ns=1014,ti=1015,Yo=1016,uu=1017,du=1018,Ir=1020,ap=35902,lp=1021,cp=1022,On=1023,hp=1024,up=1025,wr=1026,Pr=1027,fu=1028,pu=1029,dp=1030,mu=1031;var gu=1033,Ja=33776,$a=33777,ja=33778,Qa=33779,sh=35840,rh=35841,oh=35842,ah=35843,lh=36196,ch=37492,hh=37496,uh=37808,dh=37809,fh=37810,ph=37811,mh=37812,gh=37813,xh=37814,vh=37815,yh=37816,_h=37817,bh=37818,Mh=37819,wh=37820,Sh=37821,el=36492,Th=36494,Eh=36495,fp=36283,Ah=36284,Rh=36285,Ch=36286;var Lr=2300,Dr=2301,hc=2302,Od=2400,Fd=2401,Bd=2402,m0=2500;var pp=0,Ul=1,Zo=2,g0=3200,x0=3201;var xu=0,v0=1,Qi="",wt="srgb",un="srgb-linear",Ol="linear",It="srgb";var tr=7680;var kd=519,y0=512,_0=513,b0=514,mp=515,M0=516,w0=517,S0=518,T0=519,Ih=35044,Gn=35048;var zd="300 es",Pi=2e3,tl=2001,rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hd=1234567,Sr=Math.PI/180,Nr=180/Math.PI;function Fn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function vu(i,e){return(i%e+e)%e}function E0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function A0(i,e,t){return i!==e?(t-i)/(e-i):0}function So(i,e,t){return(1-t)*i+t*e}function R0(i,e,t,n){return So(i,e,1-Math.exp(-t*n))}function C0(i,e=1){return e-Math.abs(vu(i,e*2)-e)}function I0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function P0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function L0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function D0(i,e){return i+Math.random()*(e-i)}function N0(i){return i*(.5-Math.random())}function U0(i){i!==void 0&&(Hd=i);let e=Hd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function O0(i){return i*Sr}function F0(i){return i*Nr}function B0(i){return(i&i-1)===0&&i!==0}function k0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function z0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function H0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),u=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*d,l*u,l*h,a*c);break;case"YZY":i.set(l*h,a*d,l*u,a*c);break;case"ZXZ":i.set(l*u,l*h,a*d,a*c);break;case"XZX":i.set(a*d,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*d,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Fl={DEG2RAD:Sr,RAD2DEG:Nr,generateUUID:Fn,clamp:$t,euclideanModulo:vu,mapLinear:E0,inverseLerp:A0,lerp:So,damp:R0,pingpong:C0,smoothstep:I0,smootherstep:P0,randInt:L0,randFloat:D0,randFloatSpread:N0,seededRandom:U0,degToRad:O0,radToDeg:F0,isPowerOfTwo:B0,ceilPowerOfTwo:k0,floorPowerOfTwo:z0,setQuaternionFromProperEuler:H0,normalize:Ct,denormalize:ei},ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],_=s[4],v=s[7],R=s[2],T=s[5],S=s[8];return r[0]=o*x+a*y+l*R,r[3]=o*m+a*_+l*T,r[6]=o*p+a*v+l*S,r[1]=c*x+d*y+u*R,r[4]=c*m+d*_+u*T,r[7]=c*p+d*v+u*S,r[2]=h*x+f*y+g*R,r[5]=h*m+f*_+g*T,r[8]=h*p+f*v+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,h=a*l-d*r,f=c*r-o*l,g=t*u+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-d*n)*x,e[2]=(a*n-s*o)*x,e[3]=h*x,e[4]=(d*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(uc.makeScale(e,t)),this}rotate(e){return this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uc=new lt;function gp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function V0(){let i=Po("canvas");return i.style.display="block",i}var Vd={};function bo(i){i in Vd||(Vd[i]=!0,console.warn(i))}function G0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function W0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function X0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ft={enabled:!0,workingColorSpace:un,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?Ol:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gd=[.64,.33,.3,.6,.15,.06],Wd=[.2126,.7152,.0722],Xd=[.3127,.329],qd=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft.define({[un]:{primaries:Gd,whitePoint:Xd,transfer:Ol,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:Wd,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:Gd,whitePoint:Xd,transfer:It,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:Wd,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}});var nr,Ph=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nr===void 0&&(nr=Po("canvas")),nr.width=e.width,nr.height=e.height;let n=nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},q0=0,nl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dc(s[o].image)):r.push(dc(s[o]))}else r=dc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ph.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Y0=0,tn=class i extends rs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=Mn,o=li,a=On,l=Di,c=i.DEFAULT_ANISOTROPY,d=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Fn(),this.name="",this.source=new nl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=sp;tn.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(f+1)/2,R=(p+1)/2,T=(d+h)/4,S=(u+x)/4,P=(g+m)/4;return _>v&&_>R?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=S/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=S/r,s=P/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(h-d)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lh=class extends rs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new nl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends Lh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},il=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dh=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],h=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==h||c!==f||d!==g){let m=1-a,p=l*h+c*f+d*g+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),T=Math.atan2(R,p*y);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}let v=a*y;if(l=l*m+h*v,c=c*m+f*v,d=d*m+g*v,u=u*m+x*v,m===1-a){let R=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=R,c*=R,d*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+d*u+l*f-c*h,e[t+1]=l*g+d*h+c*u-a*f,e[t+2]=c*g+d*f+a*h-l*u,e[t+3]=d*g-a*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),u=a(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"YZX":this._x=h*d*u+c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u-h*f*g;break;case"XZY":this._x=h*d*u-c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+a+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*d,this.y=n+l*d+a*c-r*u,this.z=s+l*u+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new C,Zd=new ln,xn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),ma.subVectors(this.max,co),ir.subVectors(e.a,co),sr.subVectors(e.b,co),rr.subVectors(e.c,co),Yi.subVectors(sr,ir),Zi.subVectors(rr,sr),Ts.subVectors(ir,rr);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-Ts.z,Ts.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,Ts.z,0,-Ts.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-Ts.y,Ts.x,0];return!pc(t,ir,sr,rr,ma)||(t=[1,0,0,0,1,0,0,0,1],!pc(t,ir,sr,rr,ma))?!1:(ga.crossVectors(Yi,Zi),t=[ga.x,ga.y,ga.z],pc(t,ir,sr,rr,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},bi=[new C,new C,new C,new C,new C,new C,new C,new C],$n=new C,pa=new xn,ir=new C,sr=new C,rr=new C,Yi=new C,Zi=new C,Ts=new C,co=new C,ma=new C,ga=new C,Es=new C;function pc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Es.fromArray(i,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),d=n.dot(Es);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Z0=new xn,ho=new C,mc=new C,Cn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Z0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(mc)),this.expandByPoint(ho.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new C,gc=new C,xa=new C,Ki=new C,xc=new C,va=new C,vc=new C,Ur=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gc.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(gc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=Ki.dot(this.direction),l=-Ki.dot(xa),c=Ki.lengthSq(),d=Math.abs(1-o*o),u,h,f,g;if(d>0)if(u=o*l-a,h=o*a-l,g=r*d,u>=0)if(h>=-g)if(h<=g){let x=1/d;u*=x,h*=x,f=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gc).addScaledVector(xa,h),f}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){xc.subVectors(t,e),va.subVectors(n,e),vc.crossVectors(xc,va);let o=this.direction.dot(vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,e);let l=a*this.direction.dot(va.crossVectors(Ki,va));if(l<0)return null;let c=a*this.direction.dot(xc.cross(Ki));if(c<0||l+c>o)return null;let d=-a*Ki.dot(vc);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class i{constructor(e,t,n,s,r,o,a,l,c,d,u,h,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,u,h,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,d,u,h,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=o*d,f=o*u,g=a*d,x=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*d,f=l*u,g=c*d,x=c*u;t[0]=h+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*d,f=l*u,g=c*d,x=c*u;t[0]=h-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*d,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*d,f=o*u,g=a*d,x=a*u;t[0]=l*d,t[4]=g*c-f,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*d,t[4]=x-h*u,t[8]=g*u+f,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=f*u+g,t[10]=h-x*u}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=o*d,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K0,e,J0)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Ji.crossVectors(n,An),Ji.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ji.crossVectors(n,An)),Ji.normalize(),ya.crossVectors(An,Ji),s[0]=Ji.x,s[4]=ya.x,s[8]=An.x,s[1]=Ji.y,s[5]=ya.y,s[9]=An.y,s[2]=Ji.z,s[6]=ya.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],R=n[15],T=s[0],S=s[4],P=s[8],w=s[12],M=s[1],D=s[5],H=s[9],O=s[13],W=s[2],ie=s[6],J=s[10],ue=s[14],K=s[3],ge=s[7],ve=s[11],Ie=s[15];return r[0]=o*T+a*M+l*W+c*K,r[4]=o*S+a*D+l*ie+c*ge,r[8]=o*P+a*H+l*J+c*ve,r[12]=o*w+a*O+l*ue+c*Ie,r[1]=d*T+u*M+h*W+f*K,r[5]=d*S+u*D+h*ie+f*ge,r[9]=d*P+u*H+h*J+f*ve,r[13]=d*w+u*O+h*ue+f*Ie,r[2]=g*T+x*M+m*W+p*K,r[6]=g*S+x*D+m*ie+p*ge,r[10]=g*P+x*H+m*J+p*ve,r[14]=g*w+x*O+m*ue+p*Ie,r[3]=y*T+_*M+v*W+R*K,r[7]=y*S+_*D+v*ie+R*ge,r[11]=y*P+_*H+v*J+R*ve,r[15]=y*w+_*O+v*ue+R*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*h+n*c*h+s*a*f-n*l*f)+x*(+t*l*f-t*c*h+r*o*h-s*o*f+s*c*d-r*l*d)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*d-n*c*d)+p*(-s*a*d-t*l*u+t*a*h+s*o*u-n*o*h+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*c-x*h*c+x*l*f-a*m*f-u*l*p+a*h*p,_=g*h*c-d*m*c-g*l*f+o*m*f+d*l*p-o*h*p,v=d*x*c-g*u*c+g*a*f-o*x*f-d*a*p+o*u*p,R=g*u*l-d*x*l-g*a*h+o*x*h+d*a*m-o*u*m,T=t*y+n*_+s*v+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=y*S,e[1]=(x*h*r-u*m*r-x*s*f+n*m*f+u*s*p-n*h*p)*S,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*S,e[3]=(u*l*r-a*h*r-u*s*c+n*h*c+a*s*f-n*l*f)*S,e[4]=_*S,e[5]=(d*m*r-g*h*r+g*s*f-t*m*f-d*s*p+t*h*p)*S,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*S,e[7]=(o*h*r-d*l*r+d*s*c-t*h*c-o*s*f+t*l*f)*S,e[8]=v*S,e[9]=(g*u*r-d*x*r-g*n*f+t*x*f+d*n*p-t*u*p)*S,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*S,e[11]=(d*a*r-o*u*r-d*n*c+t*u*c+o*n*f-t*a*f)*S,e[12]=R*S,e[13]=(d*x*s-g*u*s+g*n*h-t*x*h-d*n*m+t*u*m)*S,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*S,e[15]=(o*u*s-d*a*s+d*n*l-t*u*l-o*n*h+t*a*h)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,u=a+a,h=r*c,f=r*d,g=r*u,x=o*d,m=o*u,p=a*u,y=l*c,_=l*d,v=l*u,R=n.x,T=n.y,S=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+v)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(h+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+_)*S,s[9]=(m-y)*S,s[10]=(1-(h+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);let c=1/r,d=1/o,u=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=d,jn.elements[5]*=d,jn.elements[6]*=d,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Pi){let l=this.elements,c=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),h=(n+s)/(n-s),f,g;if(a===Pi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===tl)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pi){let l=this.elements,c=1/(t-e),d=1/(n-s),u=1/(o-r),h=(t+e)*c,f=(n+s)*d,g,x;if(a===Pi)g=(o+r)*u,x=-2*u;else if(a===tl)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new C,jn=new Je,K0=new C(0,0,0),J0=new C(1,1,1),Ji=new C,ya=new C,An=new C,Kd=new Je,Jd=new ln,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var sl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$0=0,$d=new C,ar=new ln,wi=new Je,_a=new C,uo=new C,j0=new C,Q0=new ln,jd=new C(1,0,0),Qd=new C(0,1,0),ef=new C(0,0,1),tf={type:"added"},eg={type:"removed"},lr={type:"childadded",child:null},yc={type:"childremoved",child:null},Pt=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new ni,n=new ln,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new lt}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Qd,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return $d.copy(e).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Qd,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(uo,_a,this.up):wi.lookAt(_a,uo,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(wi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),lr.child=e,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eg),yc.child=e,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,j0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,Q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Pt.DEFAULT_UP=new C(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new C,Si=new C,_c=new C,Ti=new C,cr=new C,hr=new C,nf=new C,bc=new C,Mc=new C,wc=new C,Sc=new xt,Tc=new xt,Ec=new xt,Ci=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Si.subVectors(n,t),_c.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Si),l=Qn.dot(_c),c=Si.dot(Si),d=Si.dot(_c),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(c*l-a*d)*h,g=(o*d-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(o,Ti.y),l.addScaledVector(a,Ti.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Sc.setScalar(0),Tc.setScalar(0),Ec.setScalar(0),Sc.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,n),Ec.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Sc,r.x),o.addScaledVector(Tc,r.y),o.addScaledVector(Ec,r.z),o}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Si.subVectors(e,t),Qn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Qn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),hr.subVectors(r,n),bc.subVectors(e,n);let l=cr.dot(bc),c=hr.dot(bc);if(l<=0&&c<=0)return t.copy(n);Mc.subVectors(e,s);let d=cr.dot(Mc),u=hr.dot(Mc);if(d>=0&&u<=d)return t.copy(s);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(cr,o);wc.subVectors(e,r);let f=cr.dot(wc),g=hr.dot(wc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(hr,a);let m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return nf.subVectors(r,s),a=(u-d)/(u-d+(f-g)),t.copy(s).addScaledVector(nf,a);let p=1/(m+x+h);return o=x*p,a=h*p,t.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=vu(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ac(o,r,e+1/3),this.g=Ac(o,r,e),this.b=Ac(o,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return ft.fromWorkingColorSpace(on.copy(this),e),Math.round($t(on.r*255,0,255))*65536+Math.round($t(on.g*255,0,255))*256+Math.round($t(on.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=wt){ft.fromWorkingColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(ba);let n=So($i.h,ba.h,t),s=So($i.s,ba.s,t),r=So($i.l,ba.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Re;Re.NAMES=xp;var tg=0,cn=class extends rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Fn(),this.name="",this.blending=ns,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yc&&(n.blendSrc=this.blendSrc),this.blendDst!==Zc&&(n.blendDst=this.blendDst),this.blendEquation!==Ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gt=class extends cn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new C,Ma=new ce,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ih,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ih&&(e.usage=this.usage),e}};var rl=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ol=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},ng=0,Un=new Je,Rc=new Pt,ur=new C,Rn=new xn,fo=new xn,en=new C,pt=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gp(e)?ol:rl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Rn.min,fo.min),Rn.expandByPoint(en),en.addVectors(Rn.max,fo.max),Rn.expandByPoint(en)):(Rn.expandByPoint(fo.min),Rn.expandByPoint(fo.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)en.fromBufferAttribute(a,c),l&&(ur.fromBufferAttribute(e,c),en.add(ur)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new C,l[P]=new C;let c=new C,d=new C,u=new C,h=new ce,f=new ce,g=new ce,x=new C,m=new C;function p(P,w,M){c.fromBufferAttribute(n,P),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),h.fromBufferAttribute(r,P),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),d.sub(c),u.sub(c),f.sub(h),g.sub(h);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(D),a[P].add(x),a[w].add(x),a[M].add(x),l[P].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,w=y.length;P<w;++P){let M=y[P],D=M.start,H=M.count;for(let O=D,W=D+H;O<W;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new C,v=new C,R=new C,T=new C;function S(P){R.fromBufferAttribute(s,P),T.copy(R);let w=a[P];_.copy(w),_.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(T,w);let D=v.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,D)}for(let P=0,w=y.length;P<w;++P){let M=y[P],D=M.start,H=M.count;for(let O=D,W=D+H;O<W;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,d=new C,u=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let p=0;p<d;p++)h[g++]=c[f++]}return new ut(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,u=c.length;d<u;d++){let h=c[d],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sf=new Je,As=new Ur,wa=new Cn,rf=new C,Sa=new C,Ta=new C,Ea=new C,Cc=new C,Aa=new C,of=new C,Ra=new C,me=class extends Pt{constructor(e=new pt,t=new gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=a[l],u=r[l];d!==0&&(Cc.fromBufferAttribute(u,e),o?Aa.addScaledVector(Cc,d):Aa.addScaledVector(Cc.sub(t),d))}t.add(Aa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(wa.containsPoint(As.origin)===!1&&(As.intersectSphere(wa,rf)===null||As.origin.distanceToSquared(rf)>(e.far-e.near)**2))&&(sf.copy(r).invert(),As.copy(e.ray).applyMatrix4(sf),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,R=_;v<R;v+=3){let T=a.getX(v),S=a.getX(v+1),P=a.getX(v+2);s=Ca(this,p,e,n,c,d,u,T,S,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Ca(this,o,e,n,c,d,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,R=_;v<R;v+=3){let T=v,S=v+1,P=v+2;s=Ca(this,p,e,n,c,d,u,T,S,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,v=m+2;s=Ca(this,o,e,n,c,d,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ig(i,e,t,n,s,r,o,a){let l;if(e.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ci,a),l===null)return null;Ra.copy(a),Ra.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ra);return c<t.near||c>t.far?null:{distance:c,point:Ra.clone(),object:i}}function Ca(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Sa),i.getVertexPosition(l,Ta),i.getVertexPosition(c,Ea);let d=ig(i,e,t,n,Sa,Ta,Ea,of);if(d){let u=new C;Ci.getBarycoord(of,Sa,Ta,Ea,u),s&&(d.uv=Ci.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(d.uv1=Ci.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(d.normal=Ci.getInterpolatedAttribute(o,a,l,c,u,new C),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new C,materialIndex:0};Ci.getNormal(Sa,Ta,Ea,h.normal),d.face=h,d.barycoord=u}return d}var rt=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],u=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(u,2));function g(x,m,p,y,_,v,R,T,S,P,w){let M=v/S,D=R/P,H=v/2,O=R/2,W=T/2,ie=S+1,J=P+1,ue=0,K=0,ge=new C;for(let ve=0;ve<J;ve++){let Ie=ve*D-O;for(let Xe=0;Xe<ie;Xe++){let nt=Xe*M-H;ge[x]=nt*y,ge[m]=Ie*_,ge[p]=W,c.push(ge.x,ge.y,ge.z),ge[x]=0,ge[m]=0,ge[p]=T>0?1:-1,d.push(ge.x,ge.y,ge.z),u.push(Xe/S),u.push(1-ve/P),ue+=1}}for(let ve=0;ve<P;ve++)for(let Ie=0;Ie<S;Ie++){let Xe=h+Ie+ie*ve,nt=h+Ie+ie*(ve+1),re=h+(Ie+1)+ie*(ve+1),oe=h+(Ie+1)+ie*ve;l.push(Xe,nt,oe),l.push(nt,re,oe),K+=6}a.addGroup(f,K,w),f+=K,h+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=Or(i[t]);for(let s in n)e[s]=n[s]}return e}function sg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var rg={clone:Or,merge:gn},og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends cn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=og,this.fragmentShader=ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},al=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new C,af=new ce,lf=new ce,qt=class extends al{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,af,lf),t.subVectors(lf,af)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dr=-90,fr=1,Nh=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(dr,fr,e,t);s.layers=this.layers,this.add(s);let r=new qt(dr,fr,e,t);r.layers=this.layers,this.add(r);let o=new qt(dr,fr,e,t);o.layers=this.layers,this.add(o);let a=new qt(dr,fr,e,t);a.layers=this.layers,this.add(a);let l=new qt(dr,fr,e,t);l.layers=this.layers,this.add(l);let c=new qt(dr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ll=class extends tn{constructor(e,t,n,s,r,o,a,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Rr,super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Uh=class extends Ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ll(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rt(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:Or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:ts});r.uniforms.tEquirect.value=t;let o=new me(s,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=Mn),new Nh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ic=new C,lg=new C,cg=new lt,Ri=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ic.subVectors(n,t).cross(lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cg.getNormalMatrix(e),s=this.coplanarPoint(Ic).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new Cn,Ia=new C,Lo=class{constructor(e=new Ri,t=new Ri,n=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],u=s[6],h=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,h-c,m-f,v-p).normalize(),n[1].setComponents(l+r,h+c,m+f,v+p).normalize(),n[2].setComponents(l+o,h+d,m+g,v+y).normalize(),n[3].setComponents(l-o,h-d,m-g,v-y).normalize(),n[4].setComponents(l-a,h-u,m-x,v-_).normalize(),t===Pi)n[5].setComponents(l+a,h+u,m+x,v+_).normalize();else if(t===tl)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ia.x=s.normal.x>0?e.max.x:e.min.x,Ia.y=s.normal.y>0?e.max.y:e.min.y,Ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hg(i){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){let g=u[h],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hn=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,u=e/a,h=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<d;p++){let y=p*h-o;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),R=y+1+c*(p+1),T=y+1+c*p;f.push(_,v,T),f.push(v,R,T)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dg=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yg=`#ifdef USE_BATCHING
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
#endif`,_g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,Tg=`#ifdef USE_BUMPMAP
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ng=`#define PI 3.141592653589793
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
} // validated`,Ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jg=`#ifdef USE_GRADIENTMAP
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
}`,Qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lx=`PhysicalMaterial material;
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
#endif`,cx=`struct PhysicalMaterial {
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
}`,hx=`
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_x=`#if defined( USE_POINTS_UV )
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
#endif`,bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dx=`#ifdef USE_NORMALMAP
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
#endif`,Nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kx=`float getShadowMask() {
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
}`,Jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uv=`uniform sampler2D t2D;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`#include <common>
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
}`,xv=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,yv=`#define DISTANCE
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Ev=`#define LAMBERT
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
}`,Av=`#define LAMBERT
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
}`,Rv=`#define MATCAP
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
}`,Cv=`#define MATCAP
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
}`,Iv=`#define NORMAL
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
}`,Pv=`#define NORMAL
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
}`,Lv=`#define PHONG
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
}`,Dv=`#define PHONG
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
}`,Nv=`#define STANDARD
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
}`,Uv=`#define STANDARD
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
}`,Ov=`#define TOON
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
}`,Fv=`#define TOON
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
}`,Bv=`uniform float size;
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
}`,kv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Hv=`uniform vec3 color;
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
}`,Vv=`uniform float rotation;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:ug,alphahash_pars_fragment:dg,alphamap_fragment:fg,alphamap_pars_fragment:pg,alphatest_fragment:mg,alphatest_pars_fragment:gg,aomap_fragment:xg,aomap_pars_fragment:vg,batching_pars_vertex:yg,batching_vertex:_g,begin_vertex:bg,beginnormal_vertex:Mg,bsdfs:wg,iridescence_fragment:Sg,bumpmap_pars_fragment:Tg,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Rg,clipping_planes_vertex:Cg,color_fragment:Ig,color_pars_fragment:Pg,color_pars_vertex:Lg,color_vertex:Dg,common:Ng,cube_uv_reflection_fragment:Ug,defaultnormal_vertex:Og,displacementmap_pars_vertex:Fg,displacementmap_vertex:Bg,emissivemap_fragment:kg,emissivemap_pars_fragment:zg,colorspace_fragment:Hg,colorspace_pars_fragment:Vg,envmap_fragment:Gg,envmap_common_pars_fragment:Wg,envmap_pars_fragment:Xg,envmap_pars_vertex:qg,envmap_physical_pars_fragment:ix,envmap_vertex:Yg,fog_vertex:Zg,fog_pars_vertex:Kg,fog_fragment:Jg,fog_pars_fragment:$g,gradientmap_pars_fragment:jg,lightmap_pars_fragment:Qg,lights_lambert_fragment:ex,lights_lambert_pars_fragment:tx,lights_pars_begin:nx,lights_toon_fragment:sx,lights_toon_pars_fragment:rx,lights_phong_fragment:ox,lights_phong_pars_fragment:ax,lights_physical_fragment:lx,lights_physical_pars_fragment:cx,lights_fragment_begin:hx,lights_fragment_maps:ux,lights_fragment_end:dx,logdepthbuf_fragment:fx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:gx,map_fragment:xx,map_pars_fragment:vx,map_particle_fragment:yx,map_particle_pars_fragment:_x,metalnessmap_fragment:bx,metalnessmap_pars_fragment:Mx,morphinstance_vertex:wx,morphcolor_vertex:Sx,morphnormal_vertex:Tx,morphtarget_pars_vertex:Ex,morphtarget_vertex:Ax,normal_fragment_begin:Rx,normal_fragment_maps:Cx,normal_pars_fragment:Ix,normal_pars_vertex:Px,normal_vertex:Lx,normalmap_pars_fragment:Dx,clearcoat_normal_fragment_begin:Nx,clearcoat_normal_fragment_maps:Ux,clearcoat_pars_fragment:Ox,iridescence_pars_fragment:Fx,opaque_fragment:Bx,packing:kx,premultiplied_alpha_fragment:zx,project_vertex:Hx,dithering_fragment:Vx,dithering_pars_fragment:Gx,roughnessmap_fragment:Wx,roughnessmap_pars_fragment:Xx,shadowmap_pars_fragment:qx,shadowmap_pars_vertex:Yx,shadowmap_vertex:Zx,shadowmask_pars_fragment:Kx,skinbase_vertex:Jx,skinning_pars_vertex:$x,skinning_vertex:jx,skinnormal_vertex:Qx,specularmap_fragment:ev,specularmap_pars_fragment:tv,tonemapping_fragment:nv,tonemapping_pars_fragment:iv,transmission_fragment:sv,transmission_pars_fragment:rv,uv_pars_fragment:ov,uv_pars_vertex:av,uv_vertex:lv,worldpos_vertex:cv,background_vert:hv,background_frag:uv,backgroundCube_vert:dv,backgroundCube_frag:fv,cube_vert:pv,cube_frag:mv,depth_vert:gv,depth_frag:xv,distanceRGBA_vert:vv,distanceRGBA_frag:yv,equirect_vert:_v,equirect_frag:bv,linedashed_vert:Mv,linedashed_frag:wv,meshbasic_vert:Sv,meshbasic_frag:Tv,meshlambert_vert:Ev,meshlambert_frag:Av,meshmatcap_vert:Rv,meshmatcap_frag:Cv,meshnormal_vert:Iv,meshnormal_frag:Pv,meshphong_vert:Lv,meshphong_frag:Dv,meshphysical_vert:Nv,meshphysical_frag:Uv,meshtoon_vert:Ov,meshtoon_frag:Fv,points_vert:Bv,points_frag:kv,shadow_vert:zv,shadow_frag:Hv,sprite_vert:Vv,sprite_frag:Gv},De={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ai={basic:{uniforms:gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Re(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:gn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:gn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:gn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Re(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:gn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:gn([De.points,De.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:gn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:gn([De.common,De.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:gn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:gn([De.sprite,De.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:gn([De.common,De.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:gn([De.lights,De.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ai.physical={uniforms:gn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Pa={r:0,b:0,g:0},Cs=new ni,Wv=new Je;function Xv(i,e,t,n,s,r,o){let a=new Re(0),l=r===!0?0:1,c,d,u=null,h=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,v=g(y);v===null?p(a,l):v&&v.isColor&&(p(v,1),_=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===Nl)?(d===void 0&&(d=new me(new rt(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Or(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Cs.copy(_.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(Cs)),d.material.toneMapped=ft.getTransfer(v.colorSpace)!==It,(u!==v||h!==v.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new me(new hn(2,2),new Zt({name:"BackgroundMaterial",uniforms:Or(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ft.getTransfer(v.colorSpace)!==It,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Pa,vp(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m}}function qv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(M,D,H,O,W){let ie=!1,J=u(O,H,D);r!==J&&(r=J,c(r.object)),ie=f(M,O,H,W),ie&&g(M,O,H,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,v(M,D,H,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function u(M,D,H){let O=H.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let ie=W[D.id];ie===void 0&&(ie={},W[D.id]=ie);let J=ie[O];return J===void 0&&(J=h(l()),ie[O]=J),J}function h(M){let D=[],H=[],O=[];for(let W=0;W<t;W++)D[W]=0,H[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,D,H,O){let W=r.attributes,ie=D.attributes,J=0,ue=H.getAttributes();for(let K in ue)if(ue[K].location>=0){let ve=W[K],Ie=ie[K];if(Ie===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Ie=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Ie=M.instanceColor)),ve===void 0||ve.attribute!==Ie||Ie&&ve.data!==Ie.data)return!0;J++}return r.attributesNum!==J||r.index!==O}function g(M,D,H,O){let W={},ie=D.attributes,J=0,ue=H.getAttributes();for(let K in ue)if(ue[K].location>=0){let ve=ie[K];ve===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor));let Ie={};Ie.attribute=ve,ve&&ve.data&&(Ie.data=ve.data),W[K]=Ie,J++}r.attributes=W,r.attributesNum=J,r.index=O}function x(){let M=r.newAttributes;for(let D=0,H=M.length;D<H;D++)M[D]=0}function m(M){p(M,0)}function p(M,D){let H=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;H[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),W[M]!==D&&(i.vertexAttribDivisor(M,D),W[M]=D)}function y(){let M=r.newAttributes,D=r.enabledAttributes;for(let H=0,O=D.length;H<O;H++)D[H]!==M[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function _(M,D,H,O,W,ie,J){J===!0?i.vertexAttribIPointer(M,D,H,W,ie):i.vertexAttribPointer(M,D,H,O,W,ie)}function v(M,D,H,O){x();let W=O.attributes,ie=H.getAttributes(),J=D.defaultAttributeValues;for(let ue in ie){let K=ie[ue];if(K.location>=0){let ge=W[ue];if(ge===void 0&&(ue==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),ue==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor)),ge!==void 0){let ve=ge.normalized,Ie=ge.itemSize,Xe=e.get(ge);if(Xe===void 0)continue;let nt=Xe.buffer,re=Xe.type,oe=Xe.bytesPerElement,ye=re===i.INT||re===i.UNSIGNED_INT||ge.gpuType===hu;if(ge.isInterleavedBufferAttribute){let pe=ge.data,Ue=pe.stride,Se=ge.offset;if(pe.isInstancedInterleavedBuffer){for(let Oe=0;Oe<K.locationSize;Oe++)p(K.location+Oe,pe.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Oe=0;Oe<K.locationSize;Oe++)m(K.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Oe=0;Oe<K.locationSize;Oe++)_(K.location+Oe,Ie/K.locationSize,re,ve,Ue*oe,(Se+Ie/K.locationSize*Oe)*oe,ye)}else{if(ge.isInstancedBufferAttribute){for(let pe=0;pe<K.locationSize;pe++)p(K.location+pe,ge.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let pe=0;pe<K.locationSize;pe++)m(K.location+pe);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let pe=0;pe<K.locationSize;pe++)_(K.location+pe,Ie/K.locationSize,re,ve,Ie*oe,Ie/K.locationSize*pe*oe,ye)}}else if(J!==void 0){let ve=J[ue];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(K.location,ve);break;case 3:i.vertexAttrib3fv(K.location,ve);break;case 4:i.vertexAttrib4fv(K.location,ve);break;default:i.vertexAttrib1fv(K.location,ve)}}}}y()}function R(){P();for(let M in n){let D=n[M];for(let H in D){let O=D[H];for(let W in O)d(O[W].object),delete O[W];delete D[H]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let H in D){let O=D[H];for(let W in O)d(O[W].object),delete O[W];delete D[H]}delete n[M.id]}function S(M){for(let D in n){let H=n[D];if(H[M.id]===void 0)continue;let O=H[M.id];for(let W in O)d(O[W].object),delete O[W];delete H[M.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Yv(i,e,t){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];t.update(f,n,1)}function l(c,d,u,h){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*h[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==On&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let P=S===Yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Di&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ti&&!P)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:R,maxSamples:T}}function Kv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ri,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{let y=r?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=d(g,h,_,f);for(let R=0;R!==_;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Jv(i){let e=new WeakMap;function t(o,a){return a===nh?o.mapping=Rr:a===ih&&(o.mapping=Cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===nh||a===ih)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Uh(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var os=class extends al{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},br=4,cf=[.125,.215,.35,.446,.526,.582],Ds=20,Pc=new os,hf=new Re,Lc=null,Dc=0,Nc=0,Uc=!1,Ps=(1+Math.sqrt(5))/2,pr=1/Ps,uf=[new C(-Ps,pr,0),new C(Ps,pr,0),new C(-pr,0,Ps),new C(pr,0,Ps),new C(0,Ps,-pr),new C(0,Ps,pr),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],as=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lc,Dc,Nc),this._renderer.xr.enabled=Uc,e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rr||e.mapping===Cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Yo,format:On,colorSpace:un,depthBuffer:!1},s=df(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$v(r)),this._blurMaterial=jv(r,e,t)}return s}_compileMaterial(e){let t=new me(this._lodPlanes[0],e);this._renderer.compile(t,Pc)}_sceneToCubeUV(e,t,n,s){let a=new qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(hf),d.toneMapping=is,d.autoClear=!1;let f=new gt({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new me(new rt,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(hf),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;La(s,y*_,p>2?_:0,_,_),d.setRenderTarget(s),x&&d.render(g,a),d.render(e,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Rr||e.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;La(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Pc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=uf[(s-r-1)%uf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new me(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ds-1),x=r/g,m=isFinite(r)?1+Math.floor(d*x):Ds;m>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ds}`);let p=[],y=0;for(let S=0;S<Ds;++S){let P=S/x,w=Math.exp(-P*P/2);p.push(w),S===0?y+=w:S<m&&(y+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-n;let v=this._sizeLods[s],R=3*v*(s>_-br?s-_+br:0),T=4*(this._cubeSize-v);La(t,R,T,3*v,2*v),l.setRenderTarget(t),l.render(u,Pc)}};function $v(i){let e=[],t=[],n=[],s=i,r=i-br+1+cf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-br?l=cf[o-i+br-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){let S=T%3*2/3-1,P=T>2?0:-1,w=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];y.set(w,x*g*T),_.set(h,m*g*T);let M=[T,T,T,T,T,T];v.set(M,p*g*T)}let R=new pt;R.setAttribute("position",new ut(y,x)),R.setAttribute("uv",new ut(_,m)),R.setAttribute("faceIndex",new ut(v,p)),e.push(R),s>br&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function df(i,e,t){let n=new Ni(i,e,t);return n.texture.mapping=Nl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function La(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function jv(i,e,t){let n=new Float32Array(Ds),s=new C(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function ff(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yu(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function pf(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function yu(){return`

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
	`}function Qv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===nh||l===ih,d=l===Rr||l===Cr;if(c||d){let u=e.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new as(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new as(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ey(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ty(i,e,t,n){let s={},r=new WeakMap;function o(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let x=h.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let g in h)e.update(h[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(u){let h=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let R=y[_+0],T=y[_+1],S=y[_+2];h.push(R,T,T,S,S,R)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let R=_+0,T=_+1,S=_+2;h.push(R,T,T,S,S,R)}}else return;let m=new(gp(h)?ol:rl)(h,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function d(u){let h=r.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function ny(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*o,g),t.update(f,n,g))}function d(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(h,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function iy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sy(i,e,t){let n=new WeakMap,s=new xt;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,h=n.get(a);if(h===void 0||h.count!==u){let w=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*R*4*u),S=new il(T,v,R,u);S.type=ti,S.needsUpdate=!0;let P=_*4;for(let M=0;M<u;M++){let D=m[M],H=p[M],O=y[M],W=v*R*4*M;for(let ie=0;ie<D.count;ie++){let J=ie*P;f===!0&&(s.fromBufferAttribute(D,ie),T[W+J+0]=s.x,T[W+J+1]=s.y,T[W+J+2]=s.z,T[W+J+3]=0),g===!0&&(s.fromBufferAttribute(H,ie),T[W+J+4]=s.x,T[W+J+5]=s.y,T[W+J+6]=s.z,T[W+J+7]=0),x===!0&&(s.fromBufferAttribute(O,ie),T[W+J+8]=s.x,T[W+J+9]=s.y,T[W+J+10]=s.z,T[W+J+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:S,size:new ce(v,R)},n.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ry(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var cl=class extends tn{constructor(e,t,n,s,r,o,a,l,c,d=wr){if(d!==wr&&d!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===wr&&(n=Ns),n===void 0&&d===Pr&&(n=Ir),super(null,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_p=new tn,mf=new cl(1,1),bp=new il,Mp=new Dh,wp=new ll,gf=[],xf=[],vf=new Float32Array(16),yf=new Float32Array(9),_f=new Float32Array(4);function Vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bl(i,e){let t=xf[e];t===void 0&&(t=new Int32Array(e),xf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;_f.set(n),i.uniformMatrix2fv(this.addr,!1,_f),Qt(t,n)}}function uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),Qt(t,n)}}function dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),Qt(t,n)}}function fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(mf.compareFunction=mp,r=mf):r=_p,t.setTexture2D(e||r,s)}function My(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mp,s)}function wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wp,s)}function Sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bp,s)}function Ty(i){switch(i){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return vy;case 36295:return yy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Sy}}function Ey(i,e){i.uniform1fv(this.addr,e)}function Ay(i,e){let t=Vr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ry(i,e){let t=Vr(e,this.size,3);i.uniform3fv(this.addr,t)}function Cy(i,e){let t=Vr(e,this.size,4);i.uniform4fv(this.addr,t)}function Iy(i,e){let t=Vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Py(i,e){let t=Vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ly(i,e){let t=Vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dy(i,e){i.uniform1iv(this.addr,e)}function Ny(i,e){i.uniform2iv(this.addr,e)}function Uy(i,e){i.uniform3iv(this.addr,e)}function Oy(i,e){i.uniform4iv(this.addr,e)}function Fy(i,e){i.uniform1uiv(this.addr,e)}function By(i,e){i.uniform2uiv(this.addr,e)}function ky(i,e){i.uniform3uiv(this.addr,e)}function zy(i,e){i.uniform4uiv(this.addr,e)}function Hy(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||_p,r[o])}function Vy(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mp,r[o])}function Gy(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||wp,r[o])}function Wy(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bp,r[o])}function Xy(i){switch(i){case 5126:return Ey;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Iy;case 35675:return Py;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Uy;case 35669:case 35673:return Oy;case 5125:return Fy;case 36294:return By;case 36295:return ky;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Wy}}var Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ty(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xy(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function bf(i,e){i.seq.push(e),i.map[e.id]=e}function qy(i,e,t){let n=i.name,s=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),o=Oc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bf(t,c===void 0?new Oh(a,i,e):new Fh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Bh(a),bf(t,u)),t=u}}}var Er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);qy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yy=37297,Zy=0;function Ky(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var wf=new lt;function Jy(i){ft._getMatrix(wf,ft.workingColorSpace,i);let e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Ol:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ky(i.getShaderSource(e),o)}else return s}function $y(i,e){let t=Jy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jy(i,e){let t;switch(e){case l0:t="Linear";break;case c0:t="Reinhard";break;case h0:t="Cineon";break;case qo:t="ACESFilmic";break;case d0:t="AgX";break;case f0:t="Neutral";break;case u0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Da=new C;function Qy(){ft.getLuminanceCoefficients(Da);let i=Da.x.toFixed(4),e=Da.y.toFixed(4),t=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function t_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function n_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Mo(i){return i!==""}function Tf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(i_,r_)}var s_=new Map;function r_(i,e){let t=ct[e];if(t===void 0){let n=s_.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kh(t)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(o_,a_)}function a_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function l_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ip?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function c_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rr:case Cr:e="ENVMAP_TYPE_CUBE";break;case Nl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cr:e="ENVMAP_MODE_REFRACTION";break}return e}function u_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lu:e="ENVMAP_BLENDING_MULTIPLY";break;case o0:e="ENVMAP_BLENDING_MIX";break;case a0:e="ENVMAP_BLENDING_ADD";break}return e}function d_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function f_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=l_(t),c=c_(t),d=h_(t),u=u_(t),h=d_(t),f=e_(t),g=t_(r),x=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),p.length>0&&(p+=`
`)):(m=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),p=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?ct.tonemapping_pars_fragment:"",t.toneMapping!==is?jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,$y("linearToOutputTexel",t.outputColorSpace),Qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),o=kh(o),o=Tf(o,t),o=Ef(o,t),a=kh(a),a=Tf(a,t),a=Ef(a,t),o=Af(o),a=Af(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,v=y+p+a,R=Mf(s,s.VERTEX_SHADER,_),T=Mf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(D){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(R).trim(),W=s.getShaderInfoLog(T).trim(),ie=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,T);else{let ue=Sf(s,R,"vertex"),K=Sf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+ue+`
`+K)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||W==="")&&(J=!1);J&&(D.diagnostics={runnable:ie,programLog:H,vertexShader:{log:O,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(R),s.deleteShader(T),P=new Er(s,x),w=n_(s,x)}let P;this.getUniforms=function(){return P===void 0&&S(this),P};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Yy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}var p_=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=p_++,this.code=e,this.usedTimes=0}};function m_(i,e,t,n,s,r,o){let a=new sl,l=new zh,c=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,D,H,O){let W=H.fog,ie=O.geometry,J=w.isMeshStandardMaterial?H.environment:null,ue=(w.isMeshStandardMaterial?t:e).get(w.envMap||J),K=ue&&ue.mapping===Nl?ue.image.height:null,ge=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ve=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Ie=ve!==void 0?ve.length:0,Xe=0;ie.morphAttributes.position!==void 0&&(Xe=1),ie.morphAttributes.normal!==void 0&&(Xe=2),ie.morphAttributes.color!==void 0&&(Xe=3);let nt,re,oe,ye;if(ge){let I=ai[ge];nt=I.vertexShader,re=I.fragmentShader}else nt=w.vertexShader,re=w.fragmentShader,l.update(w),oe=l.getVertexShaderID(w),ye=l.getFragmentShaderID(w);let pe=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),Se=O.isInstancedMesh===!0,Oe=O.isBatchedMesh===!0,Ye=!!w.map,ee=!!w.matcap,fe=!!ue,L=!!w.aoMap,N=!!w.lightMap,U=!!w.bumpMap,ne=!!w.normalMap,X=!!w.displacementMap,Y=!!w.emissiveMap,ae=!!w.metalnessMap,A=!!w.roughnessMap,b=w.anisotropy>0,G=w.clearcoat>0,q=w.dispersion>0,Q=w.iridescence>0,Z=w.sheen>0,Me=w.transmission>0,xe=b&&!!w.anisotropyMap,_e=G&&!!w.clearcoatMap,Ze=G&&!!w.clearcoatNormalMap,de=G&&!!w.clearcoatRoughnessMap,Ce=Q&&!!w.iridescenceMap,ke=Q&&!!w.iridescenceThicknessMap,We=Z&&!!w.sheenColorMap,Ne=Z&&!!w.sheenRoughnessMap,ht=!!w.specularMap,Qe=!!w.specularColorMap,Mt=!!w.specularIntensityMap,F=Me&&!!w.transmissionMap,we=Me&&!!w.thicknessMap,te=!!w.gradientMap,he=!!w.alphaMap,Ee=w.alphaTest>0,Le=!!w.alphaHash,$e=!!w.extensions,Rt=is;w.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let zt={shaderID:ge,shaderType:w.type,shaderName:w.name,vertexShader:nt,fragmentShader:re,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&O._colorsTexture!==null,instancing:Se,instancingColor:Se&&O.instanceColor!==null,instancingMorph:Se&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:un,alphaToCoverage:!!w.alphaToCoverage,map:Ye,matcap:ee,envMap:fe,envMapMode:fe&&ue.mapping,envMapCubeUVHeight:K,aoMap:L,lightMap:N,bumpMap:U,normalMap:ne,displacementMap:h&&X,emissiveMap:Y,normalMapObjectSpace:ne&&w.normalMapType===v0,normalMapTangentSpace:ne&&w.normalMapType===xu,metalnessMap:ae,roughnessMap:A,anisotropy:b,anisotropyMap:xe,clearcoat:G,clearcoatMap:_e,clearcoatNormalMap:Ze,clearcoatRoughnessMap:de,dispersion:q,iridescence:Q,iridescenceMap:Ce,iridescenceThicknessMap:ke,sheen:Z,sheenColorMap:We,sheenRoughnessMap:Ne,specularMap:ht,specularColorMap:Qe,specularIntensityMap:Mt,transmission:Me,transmissionMap:F,thicknessMap:we,gradientMap:te,opaque:w.transparent===!1&&w.blending===ns&&w.alphaToCoverage===!1,alphaMap:he,alphaTest:Ee,alphaHash:Le,combine:w.combine,mapUv:Ye&&x(w.map.channel),aoMapUv:L&&x(w.aoMap.channel),lightMapUv:N&&x(w.lightMap.channel),bumpMapUv:U&&x(w.bumpMap.channel),normalMapUv:ne&&x(w.normalMap.channel),displacementMapUv:X&&x(w.displacementMap.channel),emissiveMapUv:Y&&x(w.emissiveMap.channel),metalnessMapUv:ae&&x(w.metalnessMap.channel),roughnessMapUv:A&&x(w.roughnessMap.channel),anisotropyMapUv:xe&&x(w.anisotropyMap.channel),clearcoatMapUv:_e&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(w.sheenRoughnessMap.channel),specularMapUv:ht&&x(w.specularMap.channel),specularColorMapUv:Qe&&x(w.specularColorMap.channel),specularIntensityMapUv:Mt&&x(w.specularIntensityMap.channel),transmissionMapUv:F&&x(w.transmissionMap.channel),thicknessMapUv:we&&x(w.thicknessMap.channel),alphaMapUv:he&&x(w.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(ne||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!ie.attributes.uv&&(Ye||he),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ue,skinning:O.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Ye&&w.map.isVideoTexture===!0&&ft.getTransfer(w.map.colorSpace)===It,decodeVideoTextureEmissive:Y&&w.emissiveMap.isVideoTexture===!0&&ft.getTransfer(w.emissiveMap.colorSpace)===It,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Yt,flipSided:w.side===wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:$e&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&w.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)M.push(D),M.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(y(M,w),_(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=g[w.type],D;if(M){let H=ai[M];D=rg.clone(H.uniforms)}else D=w.uniforms;return D}function R(w,M){let D;for(let H=0,O=d.length;H<O;H++){let W=d[H];if(W.cacheKey===M){D=W,++D.usedTimes;break}}return D===void 0&&(D=new f_(i,M,w,r),d.push(D)),D}function T(w){if(--w.usedTimes===0){let M=d.indexOf(w);d[M]=d[d.length-1],d.pop(),w.destroy()}}function S(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:S,programs:d,dispose:P}}function g_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function x_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function If(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,h,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,h,f,g,x,m){let p=o(u,h,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,h,f,g,x,m){let p=o(u,h,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,h){t.length>1&&t.sort(u||x_),n.length>1&&n.sort(h||Cf),s.length>1&&s.sort(h||Cf)}function d(){for(let u=e,h=i.length;u<h;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function v_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new If,i.set(n,[o])):s>=r.length?(o=new If,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function y_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Re};break;case"SpotLight":t={position:new C,direction:new C,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function __(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var b_=0;function M_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function w_(i){let e=new y_,t=__(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new Je,o=new Je;function a(c){let d=0,u=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,_=0,v=0,R=0,T=0,S=0;c.sort(M_);for(let w=0,M=c.length;w<M;w++){let D=c[w],H=D.color,O=D.intensity,W=D.distance,ie=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=H.r*O,u+=H.g*O,h+=H.b*O;else if(D.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(D.sh.coefficients[J],O);S++}else if(D.isDirectionalLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ue=D.shadow,K=t.get(D);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=ie,n.directionalShadowMatrix[f]=D.shadow.matrix,y++}n.directional[f]=J,f++}else if(D.isSpotLight){let J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(H).multiplyScalar(O),J.distance=W,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[x]=J;let ue=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,ue.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[x]=ue.matrix,D.castShadow){let K=t.get(D);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=ie,v++}x++}else if(D.isRectAreaLight){let J=e.get(D);J.color.copy(H).multiplyScalar(O),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=J,m++}else if(D.isPointLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let ue=D.shadow,K=t.get(D);K.shadowIntensity=ue.intensity,K.shadowBias=ue.bias,K.shadowNormalBias=ue.normalBias,K.shadowRadius=ue.radius,K.shadowMapSize=ue.mapSize,K.shadowCameraNear=ue.camera.near,K.shadowCameraFar=ue.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=ie,n.pointShadowMatrix[g]=D.shadow.matrix,_++}n.point[g]=J,g++}else if(D.isHemisphereLight){let J=e.get(D);J.skyColor.copy(D.color).multiplyScalar(O),J.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[p]=J,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==_||P.numSpotShadows!==v||P.numSpotMaps!==R||P.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=_,P.numSpotShadows=v,P.numSpotMaps=R,P.numLightProbes=S,n.version=b_++)}function l(c,d){let u=0,h=0,f=0,g=0,x=0,m=d.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Pf(i){let e=new w_(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function S_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pf(i),e.set(s,[a])):r>=o.length?(a=new Pf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Vh=class extends cn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=g0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gh=class extends cn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`;function A_(i,e,t){let n=new Lo,s=new ce,r=new ce,o=new xt,a=new Vh({depthPacking:x0}),l=new Gh,c={},d=t.maxTextureSize,u={[ci]:wn,[wn]:ci,[Yt]:Yt},h=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:T_,fragmentShader:E_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ip;let p=this.type;this.render=function(T,S,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ts),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=p!==Ai&&this.type===Ai,W=p===Ai&&this.type!==Ai;for(let ie=0,J=T.length;ie<J;ie++){let ue=T[ie],K=ue.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ge=K.getFrameExtents();if(s.multiply(ge),r.copy(K.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ge.x),s.x=r.x*ge.x,K.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ge.y),s.y=r.y*ge.y,K.mapSize.y=r.y)),K.map===null||O===!0||W===!0){let Ie=this.type!==Ai?{minFilter:an,magFilter:an}:{};K.map!==null&&K.map.dispose(),K.map=new Ni(s.x,s.y,Ie),K.map.texture.name=ue.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let ve=K.getViewportCount();for(let Ie=0;Ie<ve;Ie++){let Xe=K.getViewport(Ie);o.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),H.viewport(o),K.updateMatrices(ue,Ie),n=K.getFrustum(),v(S,P,K.camera,ue,this.type)}K.isPointLightShadow!==!0&&this.type===Ai&&y(K,P),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,D)};function y(T,S){let P=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ni(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(S,null,P,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(S,null,P,f,x,null)}function _(T,S,P,w){let M=null,D=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)M=D;else if(M=P.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let H=M.uuid,O=S.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let ie=W[O];ie===void 0&&(ie=M.clone(),W[O]=ie,S.addEventListener("dispose",R)),M=ie}if(M.visible=S.visible,M.wireframe=S.wireframe,w===Ai?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=i.properties.get(M);H.light=P}return M}function v(T,S,P,w,M){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ai)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let O=e.update(T),W=T.material;if(Array.isArray(W)){let ie=O.groups;for(let J=0,ue=ie.length;J<ue;J++){let K=ie[J],ge=W[K.materialIndex];if(ge&&ge.visible){let ve=_(T,ge,w,M);T.onBeforeShadow(i,T,S,P,O,ve,K),i.renderBufferDirect(P,null,O,ve,T,K),T.onAfterShadow(i,T,S,P,O,ve,K)}}}else if(W.visible){let ie=_(T,W,w,M);T.onBeforeShadow(i,T,S,P,O,ie,null),i.renderBufferDirect(P,null,O,ie,T,null),T.onAfterShadow(i,T,S,P,O,ie,null)}}let H=T.children;for(let O=0,W=H.length;O<W;O++)v(H[O],S,P,w,M)}function R(T){T.target.removeEventListener("dispose",R);for(let P in c){let w=c[P],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var R_={[Kc]:Jc,[$c]:eh,[jc]:th,[Ar]:Qc,[Jc]:Kc,[eh]:$c,[th]:jc,[Qc]:Ar};function C_(i,e){function t(){let F=!1,we=new xt,te=null,he=new xt(0,0,0,0);return{setMask:function(Ee){te!==Ee&&!F&&(i.colorMask(Ee,Ee,Ee,Ee),te=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,Le,$e,Rt,zt){zt===!0&&(Ee*=Rt,Le*=Rt,$e*=Rt),we.set(Ee,Le,$e,Rt),he.equals(we)===!1&&(i.clearColor(Ee,Le,$e,Rt),he.copy(we))},reset:function(){F=!1,te=null,he.set(-1,0,0,0)}}}function n(){let F=!1,we=!1,te=null,he=null,Ee=null;return{setReversed:function(Le){if(we!==Le){let $e=e.get("EXT_clip_control");we?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);let Rt=Ee;Ee=null,this.setClear(Rt)}we=Le},getReversed:function(){return we},setTest:function(Le){Le?pe(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(Le){te!==Le&&!F&&(i.depthMask(Le),te=Le)},setFunc:function(Le){if(we&&(Le=R_[Le]),he!==Le){switch(Le){case Kc:i.depthFunc(i.NEVER);break;case Jc:i.depthFunc(i.ALWAYS);break;case $c:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case jc:i.depthFunc(i.EQUAL);break;case Qc:i.depthFunc(i.GEQUAL);break;case eh:i.depthFunc(i.GREATER);break;case th:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Le}},setLocked:function(Le){F=Le},setClear:function(Le){Ee!==Le&&(we&&(Le=1-Le),i.clearDepth(Le),Ee=Le)},reset:function(){F=!1,te=null,he=null,Ee=null,we=!1}}}function s(){let F=!1,we=null,te=null,he=null,Ee=null,Le=null,$e=null,Rt=null,zt=null;return{setTest:function(I){F||(I?pe(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(I){we!==I&&!F&&(i.stencilMask(I),we=I)},setFunc:function(I,B,le){(te!==I||he!==B||Ee!==le)&&(i.stencilFunc(I,B,le),te=I,he=B,Ee=le)},setOp:function(I,B,le){(Le!==I||$e!==B||Rt!==le)&&(i.stencilOp(I,B,le),Le=I,$e=B,Rt=le)},setLocked:function(I){F=I},setClear:function(I){zt!==I&&(i.clearStencil(I),zt=I)},reset:function(){F=!1,we=null,te=null,he=null,Ee=null,Le=null,$e=null,Rt=null,zt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,d={},u={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,R=null,T=null,S=new Re(0,0,0),P=0,w=!1,M=null,D=null,H=null,O=null,W=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ue=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=ue>=1):K.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=ue>=2);let ge=null,ve={},Ie=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),nt=new xt().fromArray(Ie),re=new xt().fromArray(Xe);function oe(F,we,te,he){let Ee=new Uint8Array(4),Le=i.createTexture();i.bindTexture(F,Le),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<te;$e++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(we+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Le}let ye={};ye[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(i.DEPTH_TEST),o.setFunc(Ar),U(!1),ne(Ld),pe(i.CULL_FACE),L(ts);function pe(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function Ue(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function Se(F,we){return u[F]!==we?(i.bindFramebuffer(F,we),u[F]=we,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=we),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=we),!0):!1}function Oe(F,we){let te=f,he=!1;if(F){te=h.get(we),te===void 0&&(te=[],h.set(we,te));let Ee=F.textures;if(te.length!==Ee.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,$e=Ee.length;Le<$e;Le++)te[Le]=i.COLOR_ATTACHMENT0+Le;te.length=Ee.length,he=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,he=!0);he&&i.drawBuffers(te)}function Ye(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let ee={[Ls]:i.FUNC_ADD,[Gm]:i.FUNC_SUBTRACT,[Wm]:i.FUNC_REVERSE_SUBTRACT};ee[Xm]=i.MIN,ee[qm]=i.MAX;let fe={[Ym]:i.ZERO,[Zm]:i.ONE,[Km]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[t0]:i.SRC_ALPHA_SATURATE,[Qm]:i.DST_COLOR,[$m]:i.DST_ALPHA,[Jm]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[e0]:i.ONE_MINUS_DST_COLOR,[jm]:i.ONE_MINUS_DST_ALPHA,[n0]:i.CONSTANT_COLOR,[i0]:i.ONE_MINUS_CONSTANT_COLOR,[s0]:i.CONSTANT_ALPHA,[r0]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,we,te,he,Ee,Le,$e,Rt,zt,I){if(F===ts){x===!0&&(Ue(i.BLEND),x=!1);return}if(x===!1&&(pe(i.BLEND),x=!0),F!==Vm){if(F!==m||I!==w){if((p!==Ls||v!==Ls)&&(i.blendEquation(i.FUNC_ADD),p=Ls,v=Ls),I)switch(F){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFunc(i.ONE,i.ONE);break;case Dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,_=null,R=null,T=null,S.set(0,0,0),P=0,m=F,w=I}return}Ee=Ee||we,Le=Le||te,$e=$e||he,(we!==p||Ee!==v)&&(i.blendEquationSeparate(ee[we],ee[Ee]),p=we,v=Ee),(te!==y||he!==_||Le!==R||$e!==T)&&(i.blendFuncSeparate(fe[te],fe[he],fe[Le],fe[$e]),y=te,_=he,R=Le,T=$e),(Rt.equals(S)===!1||zt!==P)&&(i.blendColor(Rt.r,Rt.g,Rt.b,zt),S.copy(Rt),P=zt),m=F,w=!1}function N(F,we){F.side===Yt?Ue(i.CULL_FACE):pe(i.CULL_FACE);let te=F.side===wn;we&&(te=!te),U(te),F.blending===ns&&F.transparent===!1?L(ts):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let he=F.stencilWrite;a.setTest(he),he&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Y(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function U(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function ne(F){F!==zm?(pe(i.CULL_FACE),F!==D&&(F===Ld?i.cullFace(i.BACK):F===Hm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),D=F}function X(F){F!==H&&(J&&i.lineWidth(F),H=F)}function Y(F,we,te){F?(pe(i.POLYGON_OFFSET_FILL),(O!==we||W!==te)&&(i.polygonOffset(we,te),O=we,W=te)):Ue(i.POLYGON_OFFSET_FILL)}function ae(F){F?pe(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function A(F){F===void 0&&(F=i.TEXTURE0+ie-1),ge!==F&&(i.activeTexture(F),ge=F)}function b(F,we,te){te===void 0&&(ge===null?te=i.TEXTURE0+ie-1:te=ge);let he=ve[te];he===void 0&&(he={type:void 0,texture:void 0},ve[te]=he),(he.type!==F||he.texture!==we)&&(ge!==te&&(i.activeTexture(te),ge=te),i.bindTexture(F,we||ye[F]),he.type=F,he.texture=we)}function G(){let F=ve[ge];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function We(F){nt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),nt.copy(F))}function Ne(F){re.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),re.copy(F))}function ht(F,we){let te=c.get(we);te===void 0&&(te=new WeakMap,c.set(we,te));let he=te.get(F);he===void 0&&(he=i.getUniformBlockIndex(we,F.name),te.set(F,he))}function Qe(F,we){let he=c.get(we).get(F);l.get(we)!==he&&(i.uniformBlockBinding(we,he,F.__bindingPointIndex),l.set(we,he))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ge=null,ve={},u={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,R=null,T=null,S=new Re(0,0,0),P=0,w=!1,M=null,D=null,H=null,O=null,W=null,nt.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:Ue,bindFramebuffer:Se,drawBuffers:Oe,useProgram:Ye,setBlending:L,setMaterial:N,setFlipSided:U,setCullFace:ne,setLineWidth:X,setPolygonOffset:Y,setScissorTest:ae,activeTexture:A,bindTexture:b,unbindTexture:G,compressedTexImage2D:q,compressedTexImage3D:Q,texImage2D:Ce,texImage3D:ke,updateUBOMapping:ht,uniformBlockBinding:Qe,texStorage2D:Ze,texStorage3D:de,texSubImage2D:Z,texSubImage3D:Me,compressedTexSubImage2D:xe,compressedTexSubImage3D:_e,scissor:We,viewport:Ne,reset:Mt}}function Lf(i,e,t,n){let s=I_(n);switch(t){case lp:return i*e;case hp:return i*e;case up:return i*e*2;case fu:return i*e/s.components*s.byteLength;case pu:return i*e/s.components*s.byteLength;case dp:return i*e*2/s.components*s.byteLength;case mu:return i*e*2/s.components*s.byteLength;case cp:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case gu:return i*e*4/s.components*s.byteLength;case Ja:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rh:case ah:return Math.max(i,16)*Math.max(e,8)/4;case sh:case oh:return Math.max(i,8)*Math.max(e,8)/2;case lh:case ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case el:case Th:case Eh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fp:case Ah:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Rh:case Ch:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I_(i){switch(i){case Di:case rp:return{byteLength:1,components:1};case Io:case op:case Yo:return{byteLength:2,components:1};case uu:case du:return{byteLength:2,components:4};case Ns:case hu:case ti:return{byteLength:4,components:1};case ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function P_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,d=new WeakMap,u,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):Po("canvas")}function x(A,b,G){let q=1,Q=ae(A);if((Q.width>G||Q.height>G)&&(q=G/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor(q*Q.width),Me=Math.floor(q*Q.height);u===void 0&&(u=g(Z,Me));let xe=b?g(Z,Me):u;return xe.width=Z,xe.height=Me,xe.getContext("2d").drawImage(A,0,0,Z,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Me+")."),xe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,b,G,q,Q=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=b;if(b===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),b===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),b===i.RGBA){let Me=Q?Ol:ft.getTransfer(q);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=Me===It?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(A,b){let G;return A?b===null||b===Ns||b===Ir?G=i.DEPTH24_STENCIL8:b===ti?G=i.DEPTH32F_STENCIL8:b===Io&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ns||b===Ir?G=i.DEPTH_COMPONENT24:b===ti?G=i.DEPTH_COMPONENT32F:b===Io&&(G=i.DEPTH_COMPONENT16),G}function R(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==an&&A.minFilter!==Mn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){let b=A.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&d.delete(b)}function S(A){let b=A.target;b.removeEventListener("dispose",S),M(b)}function P(A){let b=n.get(A);if(b.__webglInit===void 0)return;let G=A.source,q=h.get(G);if(q){let Q=q[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(A),Object.keys(q).length===0&&h.delete(G)}n.remove(A)}function w(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let G=A.source,q=h.get(G);delete q[b.__cacheKey],o.memory.textures--}function M(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let Q=0;Q<b.__webglFramebuffer[q].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[q][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)i.deleteFramebuffer(b.__webglFramebuffer[q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=A.textures;for(let q=0,Q=G.length;q<Q;q++){let Z=n.get(G[q]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(G[q])}n.remove(A)}let D=0;function H(){D=0}function O(){let A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function W(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function ie(A,b){let G=n.get(A);if(A.isVideoTexture&&X(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){let q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(G,A,b);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function J(A,b){let G=n.get(A);if(A.version>0&&G.__version!==A.version){re(G,A,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function ue(A,b){let G=n.get(A);if(A.version>0&&G.__version!==A.version){re(G,A,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function K(A,b){let G=n.get(A);if(A.version>0&&G.__version!==A.version){oe(G,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let ge={[hi]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},ve={[an]:i.NEAREST,[cu]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[wo]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Ie={[y0]:i.NEVER,[T0]:i.ALWAYS,[_0]:i.LESS,[mp]:i.LEQUAL,[b0]:i.EQUAL,[S0]:i.GEQUAL,[M0]:i.GREATER,[w0]:i.NOTEQUAL};function Xe(A,b){if(b.type===ti&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Mn||b.magFilter===wo||b.magFilter===_r||b.magFilter===li||b.minFilter===Mn||b.minFilter===wo||b.minFilter===_r||b.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ge[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ge[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ge[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ve[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ve[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===an||b.minFilter!==_r&&b.minFilter!==li||b.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function nt(A,b){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",T));let q=b.source,Q=h.get(q);Q===void 0&&(Q={},h.set(q,Q));let Z=W(b);if(Z!==A.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[Z].usedTimes++;let Me=Q[A.__cacheKey];Me!==void 0&&(Q[A.__cacheKey].usedTimes--,Me.usedTimes===0&&w(b)),A.__cacheKey=Z,A.__webglTexture=Q[Z].texture}return G}function re(A,b,G){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);let Q=nt(A,b),Z=b.source;t.bindTexture(q,A.__webglTexture,i.TEXTURE0+G);let Me=n.get(Z);if(Z.version!==Me.__version||Q===!0){t.activeTexture(i.TEXTURE0+G);let xe=ft.getPrimaries(ft.workingColorSpace),_e=b.colorSpace===Qi?null:ft.getPrimaries(b.colorSpace),Ze=b.colorSpace===Qi||xe===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let de=x(b.image,!1,s.maxTextureSize);de=Y(b,de);let Ce=r.convert(b.format,b.colorSpace),ke=r.convert(b.type),We=_(b.internalFormat,Ce,ke,b.colorSpace,b.isVideoTexture);Xe(q,b);let Ne,ht=b.mipmaps,Qe=b.isVideoTexture!==!0,Mt=Me.__version===void 0||Q===!0,F=Z.dataReady,we=R(b,de);if(b.isDepthTexture)We=v(b.format===Pr,b.type),Mt&&(Qe?t.texStorage2D(i.TEXTURE_2D,1,We,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,We,de.width,de.height,0,Ce,ke,null));else if(b.isDataTexture)if(ht.length>0){Qe&&Mt&&t.texStorage2D(i.TEXTURE_2D,we,We,ht[0].width,ht[0].height);for(let te=0,he=ht.length;te<he;te++)Ne=ht[te],Qe?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ne.width,Ne.height,Ce,ke,Ne.data):t.texImage2D(i.TEXTURE_2D,te,We,Ne.width,Ne.height,0,Ce,ke,Ne.data);b.generateMipmaps=!1}else Qe?(Mt&&t.texStorage2D(i.TEXTURE_2D,we,We,de.width,de.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de.width,de.height,Ce,ke,de.data)):t.texImage2D(i.TEXTURE_2D,0,We,de.width,de.height,0,Ce,ke,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Qe&&Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,We,ht[0].width,ht[0].height,de.depth);for(let te=0,he=ht.length;te<he;te++)if(Ne=ht[te],b.format!==On)if(Ce!==null)if(Qe){if(F)if(b.layerUpdates.size>0){let Ee=Lf(Ne.width,Ne.height,b.format,b.type);for(let Le of b.layerUpdates){let $e=Ne.data.subarray(Le*Ee/Ne.data.BYTES_PER_ELEMENT,(Le+1)*Ee/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Le,Ne.width,Ne.height,1,Ce,$e)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Ne.width,Ne.height,de.depth,Ce,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,We,Ne.width,Ne.height,de.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Ne.width,Ne.height,de.depth,Ce,ke,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,We,Ne.width,Ne.height,de.depth,0,Ce,ke,Ne.data)}else{Qe&&Mt&&t.texStorage2D(i.TEXTURE_2D,we,We,ht[0].width,ht[0].height);for(let te=0,he=ht.length;te<he;te++)Ne=ht[te],b.format!==On?Ce!==null?Qe?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Ne.width,Ne.height,Ce,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,te,We,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ne.width,Ne.height,Ce,ke,Ne.data):t.texImage2D(i.TEXTURE_2D,te,We,Ne.width,Ne.height,0,Ce,ke,Ne.data)}else if(b.isDataArrayTexture)if(Qe){if(Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,We,de.width,de.height,de.depth),F)if(b.layerUpdates.size>0){let te=Lf(de.width,de.height,b.format,b.type);for(let he of b.layerUpdates){let Ee=de.data.subarray(he*te/de.data.BYTES_PER_ELEMENT,(he+1)*te/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,de.width,de.height,1,Ce,ke,Ee)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ce,ke,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,de.width,de.height,de.depth,0,Ce,ke,de.data);else if(b.isData3DTexture)Qe?(Mt&&t.texStorage3D(i.TEXTURE_3D,we,We,de.width,de.height,de.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ce,ke,de.data)):t.texImage3D(i.TEXTURE_3D,0,We,de.width,de.height,de.depth,0,Ce,ke,de.data);else if(b.isFramebufferTexture){if(Mt)if(Qe)t.texStorage2D(i.TEXTURE_2D,we,We,de.width,de.height);else{let te=de.width,he=de.height;for(let Ee=0;Ee<we;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,We,te,he,0,Ce,ke,null),te>>=1,he>>=1}}else if(ht.length>0){if(Qe&&Mt){let te=ae(ht[0]);t.texStorage2D(i.TEXTURE_2D,we,We,te.width,te.height)}for(let te=0,he=ht.length;te<he;te++)Ne=ht[te],Qe?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ce,ke,Ne):t.texImage2D(i.TEXTURE_2D,te,We,Ce,ke,Ne);b.generateMipmaps=!1}else if(Qe){if(Mt){let te=ae(de);t.texStorage2D(i.TEXTURE_2D,we,We,te.width,te.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,ke,de)}else t.texImage2D(i.TEXTURE_2D,0,We,Ce,ke,de);m(b)&&p(q),Me.__version=Z.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function oe(A,b,G){if(b.image.length!==6)return;let q=nt(A,b),Q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let Z=n.get(Q);if(Q.version!==Z.__version||q===!0){t.activeTexture(i.TEXTURE0+G);let Me=ft.getPrimaries(ft.workingColorSpace),xe=b.colorSpace===Qi?null:ft.getPrimaries(b.colorSpace),_e=b.colorSpace===Qi||Me===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ze=b.isCompressedTexture||b.image[0].isCompressedTexture,de=b.image[0]&&b.image[0].isDataTexture,Ce=[];for(let he=0;he<6;he++)!Ze&&!de?Ce[he]=x(b.image[he],!0,s.maxCubemapSize):Ce[he]=de?b.image[he].image:b.image[he],Ce[he]=Y(b,Ce[he]);let ke=Ce[0],We=r.convert(b.format,b.colorSpace),Ne=r.convert(b.type),ht=_(b.internalFormat,We,Ne,b.colorSpace),Qe=b.isVideoTexture!==!0,Mt=Z.__version===void 0||q===!0,F=Q.dataReady,we=R(b,ke);Xe(i.TEXTURE_CUBE_MAP,b);let te;if(Ze){Qe&&Mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ht,ke.width,ke.height);for(let he=0;he<6;he++){te=Ce[he].mipmaps;for(let Ee=0;Ee<te.length;Ee++){let Le=te[Ee];b.format!==On?We!==null?Qe?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,0,0,Le.width,Le.height,We,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,ht,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,0,0,Le.width,Le.height,We,Ne,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,ht,Le.width,Le.height,0,We,Ne,Le.data)}}}else{if(te=b.mipmaps,Qe&&Mt){te.length>0&&we++;let he=ae(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ht,he.width,he.height)}for(let he=0;he<6;he++)if(de){Qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ce[he].width,Ce[he].height,We,Ne,Ce[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ht,Ce[he].width,Ce[he].height,0,We,Ne,Ce[he].data);for(let Ee=0;Ee<te.length;Ee++){let $e=te[Ee].image[he].image;Qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,0,0,$e.width,$e.height,We,Ne,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,ht,$e.width,$e.height,0,We,Ne,$e.data)}}else{Qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,We,Ne,Ce[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ht,We,Ne,Ce[he]);for(let Ee=0;Ee<te.length;Ee++){let Le=te[Ee];Qe?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,0,0,We,Ne,Le.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,ht,We,Ne,Le.image[he])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ye(A,b,G,q,Q,Z){let Me=r.convert(G.format,G.colorSpace),xe=r.convert(G.type),_e=_(G.internalFormat,Me,xe,G.colorSpace),Ze=n.get(b),de=n.get(G);if(de.__renderTarget=b,!Ze.__hasExternalTextures){let Ce=Math.max(1,b.width>>Z),ke=Math.max(1,b.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,_e,Ce,ke,b.depth,0,Me,xe,null):t.texImage2D(Q,Z,_e,Ce,ke,0,Me,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Q,de.__webglTexture,0,U(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Q,de.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(A,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let q=b.depthTexture,Q=q&&q.isDepthTexture?q.type:null,Z=v(b.stencilBuffer,Q),Me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=U(b);ne(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,Z,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,A)}else{let q=b.textures;for(let Q=0;Q<q.length;Q++){let Z=q[Q],Me=r.convert(Z.format,Z.colorSpace),xe=r.convert(Z.type),_e=_(Z.internalFormat,Me,xe,Z.colorSpace),Ze=U(b);G&&ne(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,_e,b.width,b.height):ne(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,_e,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_e,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ie(b.depthTexture,0);let Q=q.__webglTexture,Z=U(b);if(b.depthTexture.format===wr)ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Pr)ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Se(A){let b=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let q=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=q}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ue(b.__webglFramebuffer,A)}else if(G){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=i.createRenderbuffer(),pe(b.__webglDepthbuffer[q],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),pe(b.__webglDepthbuffer,A,!1);else{let q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(A,b,G){let q=n.get(A);b!==void 0&&ye(q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Se(A)}function Ye(A){let b=A.texture,G=n.get(A),q=n.get(b);A.addEventListener("dispose",S);let Q=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Me=Q.length>1;if(Me||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[xe]=[];for(let _e=0;_e<b.mipmaps.length;_e++)G.__webglFramebuffer[xe][_e]=i.createFramebuffer()}else G.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let xe=0;xe<b.mipmaps.length;xe++)G.__webglFramebuffer[xe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let xe=0,_e=Q.length;xe<_e;xe++){let Ze=n.get(Q[xe]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ne(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xe=0;xe<Q.length;xe++){let _e=Q[xe];G.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[xe]);let Ze=r.convert(_e.format,_e.colorSpace),de=r.convert(_e.type),Ce=_(_e.internalFormat,Ze,de,_e.colorSpace,A.isXRRenderTarget===!0),ke=U(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ce,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,G.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,b);for(let xe=0;xe<6;xe++)if(b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)ye(G.__webglFramebuffer[xe][_e],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,_e);else ye(G.__webglFramebuffer[xe],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let xe=0,_e=Q.length;xe<_e;xe++){let Ze=Q[xe],de=n.get(Ze);t.bindTexture(i.TEXTURE_2D,de.__webglTexture),Xe(i.TEXTURE_2D,Ze),ye(G.__webglFramebuffer,A,Ze,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),m(Ze)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,q.__webglTexture),Xe(xe,b),b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)ye(G.__webglFramebuffer[_e],A,b,i.COLOR_ATTACHMENT0,xe,_e);else ye(G.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,xe,0);m(b)&&p(xe),t.unbindTexture()}A.depthBuffer&&Se(A)}function ee(A){let b=A.textures;for(let G=0,q=b.length;G<q;G++){let Q=b[G];if(m(Q)){let Z=y(A),Me=n.get(Q).__webglTexture;t.bindTexture(Z,Me),p(Z),t.unbindTexture()}}}let fe=[],L=[];function N(A){if(A.samples>0){if(ne(A)===!1){let b=A.textures,G=A.width,q=A.height,Q=i.COLOR_BUFFER_BIT,Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(A),xe=b.length>1;if(xe)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);let Ze=n.get(b[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,G,q,0,0,G,q,Q,i.NEAREST),l===!0&&(fe.length=0,L.length=0,fe.push(i.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.resolveDepthBuffer===!1&&(fe.push(Z),L.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);let Ze=n.get(b[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function U(A){return Math.min(s.maxSamples,A.samples)}function ne(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function X(A){let b=o.render.frame;d.get(A)!==b&&(d.set(A,b),A.update())}function Y(A,b){let G=A.colorSpace,q=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==un&&G!==Qi&&(ft.getTransfer(G)===It?(q!==On||Q!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function ae(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=ie,this.setTexture2DArray=J,this.setTexture3D=ue,this.setTextureCube=K,this.rebindTextures=Oe,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ne}function L_(i,e){function t(n,s=Qi){let r,o=ft.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===uu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===du)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ap)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rp)return i.BYTE;if(n===op)return i.SHORT;if(n===Io)return i.UNSIGNED_SHORT;if(n===hu)return i.INT;if(n===Ns)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Yo)return i.HALF_FLOAT;if(n===lp)return i.ALPHA;if(n===cp)return i.RGB;if(n===On)return i.RGBA;if(n===hp)return i.LUMINANCE;if(n===up)return i.LUMINANCE_ALPHA;if(n===wr)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===fu)return i.RED;if(n===pu)return i.RED_INTEGER;if(n===dp)return i.RG;if(n===mu)return i.RG_INTEGER;if(n===gu)return i.RGBA_INTEGER;if(n===Ja||n===$a||n===ja||n===Qa)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sh||n===rh||n===oh||n===ah)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lh||n===ch||n===hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lh||n===ch)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uh||n===dh||n===fh||n===ph||n===mh||n===gh||n===xh||n===vh||n===yh||n===_h||n===bh||n===Mh||n===wh||n===Sh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ph)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_h)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sh)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===Th||n===Eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fp||n===Ah||n===Rh||n===Ch)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Wh=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},st=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},D_={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new tn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:N_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new me(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends rs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,g=null,x=new Xh,m=t.getContextAttributes(),p=null,y=null,_=[],v=[],R=new ce,T=null,S=new qt;S.viewport=new xt;let P=new qt;P.viewport=new xt;let w=[S,P],M=new Wh,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let oe=_[re];return oe===void 0&&(oe=new To,_[re]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(re){let oe=_[re];return oe===void 0&&(oe=new To,_[re]=oe),oe.getGripSpace()},this.getHand=function(re){let oe=_[re];return oe===void 0&&(oe=new To,_[re]=oe),oe.getHandSpace()};function O(re){let oe=v.indexOf(re.inputSource);if(oe===-1)return;let ye=_[oe];ye!==void 0&&(ye.update(re.inputSource,re.frame,c||o),ye.dispatchEvent({type:re.type,data:re.inputSource}))}function W(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ie);for(let re=0;re<_.length;re++){let oe=v[re];oe!==null&&(v[re]=null,_[re].disconnect(oe))}D=null,H=null,x.reset(),e.setRenderTarget(p),f=null,h=null,u=null,s=null,y=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ie),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ni(f.framebufferWidth,f.framebufferHeight,{format:On,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,ye=null,pe=null;m.depth&&(pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?Pr:wr,ye=m.stencil?Ir:Ns);let Ue={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=new XRWebGLBinding(s,t),h=u.createProjectionLayer(Ue),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ni(h.textureWidth,h.textureHeight,{format:On,type:Di,depthTexture:new cl(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ie(re){for(let oe=0;oe<re.removed.length;oe++){let ye=re.removed[oe],pe=v.indexOf(ye);pe>=0&&(v[pe]=null,_[pe].disconnect(ye))}for(let oe=0;oe<re.added.length;oe++){let ye=re.added[oe],pe=v.indexOf(ye);if(pe===-1){for(let Se=0;Se<_.length;Se++)if(Se>=v.length){v.push(ye),pe=Se;break}else if(v[Se]===null){v[Se]=ye,pe=Se;break}if(pe===-1)break}let Ue=_[pe];Ue&&Ue.connect(ye)}}let J=new C,ue=new C;function K(re,oe,ye){J.setFromMatrixPosition(oe.matrixWorld),ue.setFromMatrixPosition(ye.matrixWorld);let pe=J.distanceTo(ue),Ue=oe.projectionMatrix.elements,Se=ye.projectionMatrix.elements,Oe=Ue[14]/(Ue[10]-1),Ye=Ue[14]/(Ue[10]+1),ee=(Ue[9]+1)/Ue[5],fe=(Ue[9]-1)/Ue[5],L=(Ue[8]-1)/Ue[0],N=(Se[8]+1)/Se[0],U=Oe*L,ne=Oe*N,X=pe/(-L+N),Y=X*-L;if(oe.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(Y),re.translateZ(X),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Ue[10]===-1)re.projectionMatrix.copy(oe.projectionMatrix),re.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let ae=Oe+X,A=Ye+X,b=U-Y,G=ne+(pe-Y),q=ee*Ye/A*ae,Q=fe*Ye/A*ae;re.projectionMatrix.makePerspective(b,G,q,Q,ae,A),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function ge(re,oe){oe===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(oe.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let oe=re.near,ye=re.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),M.near=P.near=S.near=oe,M.far=P.far=S.far=ye,(D!==M.near||H!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,H=M.far),S.layers.mask=re.layers.mask|2,P.layers.mask=re.layers.mask|4,M.layers.mask=S.layers.mask|P.layers.mask;let pe=re.parent,Ue=M.cameras;ge(M,pe);for(let Se=0;Se<Ue.length;Se++)ge(Ue[Se],pe);Ue.length===2?K(M,S,P):M.projectionMatrix.copy(S.projectionMatrix),ve(re,M,pe)};function ve(re,oe,ye){ye===null?re.matrix.copy(oe.matrixWorld):(re.matrix.copy(ye.matrixWorld),re.matrix.invert(),re.matrix.multiply(oe.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(oe.projectionMatrix),re.projectionMatrixInverse.copy(oe.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Nr*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(re){l=re,h!==null&&(h.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Ie=null;function Xe(re,oe){if(d=oe.getViewerPose(c||o),g=oe,d!==null){let ye=d.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let pe=!1;ye.length!==M.cameras.length&&(M.cameras.length=0,pe=!0);for(let Se=0;Se<ye.length;Se++){let Oe=ye[Se],Ye=null;if(f!==null)Ye=f.getViewport(Oe);else{let fe=u.getViewSubImage(h,Oe);Ye=fe.viewport,Se===0&&(e.setRenderTargetTextures(y,fe.colorTexture,h.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(y))}let ee=w[Se];ee===void 0&&(ee=new qt,ee.layers.enable(Se),ee.viewport=new xt,w[Se]=ee),ee.matrix.fromArray(Oe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Oe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Se===0&&(M.matrix.copy(ee.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),pe===!0&&M.cameras.push(ee)}let Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){let Se=u.getDepthInformation(ye[0]);Se&&Se.isValid&&Se.texture&&x.init(e,Se,s.renderState)}}for(let ye=0;ye<_.length;ye++){let pe=v[ye],Ue=_[ye];pe!==null&&Ue!==void 0&&Ue.update(pe,oe,c||o)}Ie&&Ie(re,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let nt=new yp;nt.setAnimationLoop(Xe),this.setAnimationLoop=function(re){Ie=re},this.dispose=function(){}}},Is=new ni,O_=new Je;function F_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,vp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Is.copy(v),Is.x*=-1,Is.y*=-1,Is.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),m.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(Is)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(g(y),v=d(y),s[y.id]=v,y.addEventListener("dispose",m));let R=_.program;n.updateUBOMapping(y,R);let T=e.render.frame;r[y.id]!==T&&(h(y),r[y.id]=T)}function d(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),R=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let _=s[y.id],v=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,S=v.length;T<S;T++){let P=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,M=P.length;w<M;w++){let D=P[w];if(f(D,T,w,R)===!0){let H=D.__offset,O=Array.isArray(D.value)?D.value:[D.value],W=0;for(let ie=0;ie<O.length;ie++){let J=O[ie],ue=x(J);typeof J=="number"||typeof J=="boolean"?(D.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,H+W,D.__data)):J.isMatrix3?(D.__data[0]=J.elements[0],D.__data[1]=J.elements[1],D.__data[2]=J.elements[2],D.__data[3]=0,D.__data[4]=J.elements[3],D.__data[5]=J.elements[4],D.__data[6]=J.elements[5],D.__data[7]=0,D.__data[8]=J.elements[6],D.__data[9]=J.elements[7],D.__data[10]=J.elements[8],D.__data[11]=0):(J.toArray(D.__data,W),W+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,R){let T=y.value,S=_+"_"+v;if(R[S]===void 0)return typeof T=="number"||typeof T=="boolean"?R[S]=T:R[S]=T.clone(),!0;{let P=R[S];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return R[S]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(y){let _=y.uniforms,v=0,R=16;for(let S=0,P=_.length;S<P;S++){let w=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,D=w.length;M<D;M++){let H=w[M],O=Array.isArray(H.value)?H.value:[H.value];for(let W=0,ie=O.length;W<ie;W++){let J=O[W],ue=x(J),K=v%R,ge=K%ue.boundary,ve=K+ge;v+=ge,ve!==0&&R-ve<ue.storage&&(v+=R-ve),H.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=ue.storage}}}let T=v%R;return T>0&&(v+=R-T),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ls=class{constructor(e={}){let{canvas:t=V0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this.toneMapping=is,this.toneMappingExposure=1;let v=this,R=!1,T=0,S=0,P=null,w=-1,M=null,D=new xt,H=new xt,O=null,W=new Re(0),ie=0,J=t.width,ue=t.height,K=1,ge=null,ve=null,Ie=new xt(0,0,J,ue),Xe=new xt(0,0,J,ue),nt=!1,re=new Lo,oe=!1,ye=!1,pe=new Je,Ue=new Je,Se=new C,Oe=new xt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function fe(){return P===null?K:1}let L=n;function N(E,k){return t.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Le,!1),L===null){let k="webgl2";if(L=N(k,E),L===null)throw N(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let U,ne,X,Y,ae,A,b,G,q,Q,Z,Me,xe,_e,Ze,de,Ce,ke,We,Ne,ht,Qe,Mt,F;function we(){U=new ey(L),U.init(),Qe=new L_(L,U),ne=new Zv(L,U,e,Qe),X=new C_(L,U),ne.reverseDepthBuffer&&h&&X.buffers.depth.setReversed(!0),Y=new iy(L),ae=new g_,A=new P_(L,U,X,ae,ne,Qe,Y),b=new Jv(v),G=new Qv(v),q=new hg(L),Mt=new qv(L,q),Q=new ty(L,q,Y,Mt),Z=new ry(L,Q,q,Y),We=new sy(L,ne,A),de=new Kv(ae),Me=new m_(v,b,G,U,ne,Mt,de),xe=new F_(v,ae),_e=new v_,Ze=new S_(U),ke=new Xv(v,b,G,X,Z,f,l),Ce=new A_(v,Z,ne),F=new B_(L,Y,ne,X),Ne=new Yv(L,U,Y),ht=new ny(L,U,Y),Y.programs=Me.programs,v.capabilities=ne,v.extensions=U,v.properties=ae,v.renderLists=_e,v.shadowMap=Ce,v.state=X,v.info=Y}we();let te=new qh(v,L);this.xr=te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=U.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=U.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(J,ue,!1))},this.getSize=function(E){return E.set(J,ue)},this.setSize=function(E,k,$=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=E,ue=k,t.width=Math.floor(E*K),t.height=Math.floor(k*K),$===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(J*K,ue*K).floor()},this.setDrawingBufferSize=function(E,k,$){J=E,ue=k,K=$,t.width=Math.floor(E*$),t.height=Math.floor(k*$),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(Ie)},this.setViewport=function(E,k,$,j){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,k,$,j),X.viewport(D.copy(Ie).multiplyScalar(K).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,k,$,j){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,k,$,j),X.scissor(H.copy(Xe).multiplyScalar(K).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(E){X.setScissorTest(nt=E)},this.setOpaqueSort=function(E){ge=E},this.setTransparentSort=function(E){ve=E},this.getClearColor=function(E){return E.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(E=!0,k=!0,$=!0){let j=0;if(E){let V=!1;if(P!==null){let be=P.texture.format;V=be===gu||be===mu||be===pu}if(V){let be=P.texture.type,Fe=be===Di||be===Ns||be===Io||be===Ir||be===uu||be===du,He=ke.getClearColor(),Ve=ke.getClearAlpha(),tt=He.r,at=He.g,Ge=He.b;Fe?(g[0]=tt,g[1]=at,g[2]=Ge,g[3]=Ve,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=tt,x[1]=at,x[2]=Ge,x[3]=Ve,L.clearBufferiv(L.COLOR,0,x))}else j|=L.COLOR_BUFFER_BIT}k&&(j|=L.DEPTH_BUFFER_BIT),$&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),_e.dispose(),Ze.dispose(),ae.dispose(),b.dispose(),G.dispose(),Z.dispose(),Mt.dispose(),F.dispose(),Me.dispose(),te.dispose(),te.removeEventListener("sessionstart",se),te.removeEventListener("sessionend",Te),Ae.stop()};function he(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=Y.autoReset,k=Ce.enabled,$=Ce.autoUpdate,j=Ce.needsUpdate,V=Ce.type;we(),Y.autoReset=E,Ce.enabled=k,Ce.autoUpdate=$,Ce.needsUpdate=j,Ce.type=V}function Le(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $e(E){let k=E.target;k.removeEventListener("dispose",$e),Rt(k)}function Rt(E){zt(E),ae.remove(E)}function zt(E){let k=ae.get(E).programs;k!==void 0&&(k.forEach(function($){Me.releaseProgram($)}),E.isShaderMaterial&&Me.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,$,j,V,be){k===null&&(k=Ye);let Fe=V.isMesh&&V.matrixWorld.determinant()<0,He=yi(E,k,$,j,V);X.setMaterial(j,Fe);let Ve=$.index,tt=1;if(j.wireframe===!0){if(Ve=Q.getWireframeAttribute($),Ve===void 0)return;tt=2}let at=$.drawRange,Ge=$.attributes.position,_t=at.start*tt,Dt=(at.start+at.count)*tt;be!==null&&(_t=Math.max(_t,be.start*tt),Dt=Math.min(Dt,(be.start+be.count)*tt)),Ve!==null?(_t=Math.max(_t,0),Dt=Math.min(Dt,Ve.count)):Ge!=null&&(_t=Math.max(_t,0),Dt=Math.min(Dt,Ge.count));let Ot=Dt-_t;if(Ot<0||Ot===1/0)return;Mt.setup(V,j,He,$,Ve);let bn,Et=Ne;if(Ve!==null&&(bn=q.get(Ve),Et=ht,Et.setIndex(bn)),V.isMesh)j.wireframe===!0?(X.setLineWidth(j.wireframeLinewidth*fe()),Et.setMode(L.LINES)):Et.setMode(L.TRIANGLES);else if(V.isLine){let qe=j.linewidth;qe===void 0&&(qe=1),X.setLineWidth(qe*fe()),V.isLineSegments?Et.setMode(L.LINES):V.isLineLoop?Et.setMode(L.LINE_LOOP):Et.setMode(L.LINE_STRIP)}else V.isPoints?Et.setMode(L.POINTS):V.isSprite&&Et.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Et.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(U.get("WEBGL_multi_draw"))Et.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let qe=V._multiDrawStarts,_i=V._multiDrawCounts,At=V._multiDrawCount,Jn=Ve?q.get(Ve).bytesPerElement:1,Qs=ae.get(j).currentProgram.getUniforms();for(let En=0;En<At;En++)Qs.setValue(L,"_gl_DrawID",En),Et.render(qe[En]/Jn,_i[En])}else if(V.isInstancedMesh)Et.renderInstances(_t,Ot,V.count);else if($.isInstancedBufferGeometry){let qe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,_i=Math.min($.instanceCount,qe);Et.renderInstances(_t,Ot,_i)}else Et.render(_t,Ot)};function I(E,k,$){E.transparent===!0&&E.side===Yt&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,Gt(E,k,$),E.side=ci,E.needsUpdate=!0,Gt(E,k,$),E.side=Yt):Gt(E,k,$)}this.compile=function(E,k,$=null){$===null&&($=E),p=Ze.get($),p.init(k),_.push(p),$.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),E!==$&&E.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let j=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let be=V.material;if(be)if(Array.isArray(be))for(let Fe=0;Fe<be.length;Fe++){let He=be[Fe];I(He,$,V),j.add(He)}else I(be,$,V),j.add(be)}),_.pop(),p=null,j},this.compileAsync=function(E,k,$=null){let j=this.compile(E,k,$);return new Promise(V=>{function be(){if(j.forEach(function(Fe){ae.get(Fe).currentProgram.isReady()&&j.delete(Fe)}),j.size===0){V(E);return}setTimeout(be,10)}U.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let B=null;function le(E){B&&B(E)}function se(){Ae.stop()}function Te(){Ae.start()}let Ae=new yp;Ae.setAnimationLoop(le),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(E){B=E,te.setAnimationLoop(E),E===null?Ae.stop():Ae.start()},te.addEventListener("sessionstart",se),te.addEventListener("sessionend",Te),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(k),k=te.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,k,P),p=Ze.get(E,_.length),p.init(k),_.push(p),Ue.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),re.setFromProjectionMatrix(Ue),ye=this.localClippingEnabled,oe=de.init(this.clippingPlanes,ye),m=_e.get(E,y.length),m.init(),y.push(m),te.enabled===!0&&te.isPresenting===!0){let be=v.xr.getDepthSensingMesh();be!==null&&Pe(be,k,-1/0,v.sortObjects)}Pe(E,k,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ge,ve),ee=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ee&&ke.addToRenderList(m,E),this.info.render.frame++,oe===!0&&de.beginShadows();let $=p.state.shadowsArray;Ce.render($,E,k),oe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,V=m.transmissive;if(p.setupLights(),k.isArrayCamera){let be=k.cameras;if(V.length>0)for(let Fe=0,He=be.length;Fe<He;Fe++){let Ve=be[Fe];Ke(j,V,E,Ve)}ee&&ke.render(E);for(let Fe=0,He=be.length;Fe<He;Fe++){let Ve=be[Fe];it(m,E,Ve,Ve.viewport)}}else V.length>0&&Ke(j,V,E,k),ee&&ke.render(E),it(m,E,k);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(v,E,k),Mt.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],oe===!0&&de.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Pe(E,k,$,j){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||re.intersectsSprite(E)){j&&Oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ue);let Fe=Z.update(E),He=E.material;He.visible&&m.push(E,Fe,He,$,Oe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||re.intersectsObject(E))){let Fe=Z.update(E),He=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Oe.copy(E.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Oe.copy(Fe.boundingSphere.center)),Oe.applyMatrix4(E.matrixWorld).applyMatrix4(Ue)),Array.isArray(He)){let Ve=Fe.groups;for(let tt=0,at=Ve.length;tt<at;tt++){let Ge=Ve[tt],_t=He[Ge.materialIndex];_t&&_t.visible&&m.push(E,Fe,_t,$,Oe.z,Ge)}}else He.visible&&m.push(E,Fe,He,$,Oe.z,null)}}let be=E.children;for(let Fe=0,He=be.length;Fe<He;Fe++)Pe(be[Fe],k,$,j)}function it(E,k,$,j){let V=E.opaque,be=E.transmissive,Fe=E.transparent;p.setupLightsView($),oe===!0&&de.setGlobalState(v.clippingPlanes,$),j&&X.viewport(D.copy(j)),V.length>0&&ot(V,k,$),be.length>0&&ot(be,k,$),Fe.length>0&&ot(Fe,k,$),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Ke(E,k,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Ni(1,1,{generateMipmaps:!0,type:U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float")?Yo:Di,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let be=p.state.transmissionRenderTarget[j.id],Fe=j.viewport||D;be.setSize(Fe.z,Fe.w);let He=v.getRenderTarget();v.setRenderTarget(be),v.getClearColor(W),ie=v.getClearAlpha(),ie<1&&v.setClearColor(16777215,.5),v.clear(),ee&&ke.render($);let Ve=v.toneMapping;v.toneMapping=is;let tt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),oe===!0&&de.setGlobalState(v.clippingPlanes,j),ot(E,$,j),A.updateMultisampleRenderTarget(be),A.updateRenderTargetMipmap(be),U.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Ge=0,_t=k.length;Ge<_t;Ge++){let Dt=k[Ge],Ot=Dt.object,bn=Dt.geometry,Et=Dt.material,qe=Dt.group;if(Et.side===Yt&&Ot.layers.test(j.layers)){let _i=Et.side;Et.side=wn,Et.needsUpdate=!0,Lt(Ot,$,j,bn,Et,qe),Et.side=_i,Et.needsUpdate=!0,at=!0}}at===!0&&(A.updateMultisampleRenderTarget(be),A.updateRenderTargetMipmap(be))}v.setRenderTarget(He),v.setClearColor(W,ie),tt!==void 0&&(j.viewport=tt),v.toneMapping=Ve}function ot(E,k,$){let j=k.isScene===!0?k.overrideMaterial:null;for(let V=0,be=E.length;V<be;V++){let Fe=E[V],He=Fe.object,Ve=Fe.geometry,tt=j===null?Fe.material:j,at=Fe.group;He.layers.test($.layers)&&Lt(He,k,$,Ve,tt,at)}}function Lt(E,k,$,j,V,be){E.onBeforeRender(v,k,$,j,V,be),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(v,k,$,j,E,be),V.transparent===!0&&V.side===Yt&&V.forceSinglePass===!1?(V.side=wn,V.needsUpdate=!0,v.renderBufferDirect($,k,j,V,E,be),V.side=ci,V.needsUpdate=!0,v.renderBufferDirect($,k,j,V,E,be),V.side=Yt):v.renderBufferDirect($,k,j,V,E,be),E.onAfterRender(v,k,$,j,V,be)}function Gt(E,k,$){k.isScene!==!0&&(k=Ye);let j=ae.get(E),V=p.state.lights,be=p.state.shadowsArray,Fe=V.state.version,He=Me.getParameters(E,V.state,be,k,$),Ve=Me.getProgramCacheKey(He),tt=j.programs;j.environment=E.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(E.isMeshStandardMaterial?G:b).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,tt===void 0&&(E.addEventListener("dispose",$e),tt=new Map,j.programs=tt);let at=tt.get(Ve);if(at!==void 0){if(j.currentProgram===at&&j.lightsStateVersion===Fe)return pn(E,He),at}else He.uniforms=Me.getUniforms(E),E.onBeforeCompile(He,v),at=Me.acquireProgram(He,Ve),tt.set(Ve,at),j.uniforms=He.uniforms;let Ge=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=de.uniform),pn(E,He),j.needsLights=oo(E),j.lightsStateVersion=Fe,j.needsLights&&(Ge.ambientLightColor.value=V.state.ambient,Ge.lightProbe.value=V.state.probe,Ge.directionalLights.value=V.state.directional,Ge.directionalLightShadows.value=V.state.directionalShadow,Ge.spotLights.value=V.state.spot,Ge.spotLightShadows.value=V.state.spotShadow,Ge.rectAreaLights.value=V.state.rectArea,Ge.ltc_1.value=V.state.rectAreaLTC1,Ge.ltc_2.value=V.state.rectAreaLTC2,Ge.pointLights.value=V.state.point,Ge.pointLightShadows.value=V.state.pointShadow,Ge.hemisphereLights.value=V.state.hemi,Ge.directionalShadowMap.value=V.state.directionalShadowMap,Ge.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ge.spotShadowMap.value=V.state.spotShadowMap,Ge.spotLightMatrix.value=V.state.spotLightMatrix,Ge.spotLightMap.value=V.state.spotLightMap,Ge.pointShadowMap.value=V.state.pointShadowMap,Ge.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=at,j.uniformsList=null,at}function Wt(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function pn(E,k){let $=ae.get(E);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function yi(E,k,$,j,V){k.isScene!==!0&&(k=Ye),A.resetTextureUnits();let be=k.fog,Fe=j.isMeshStandardMaterial?k.environment:null,He=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:un,Ve=(j.isMeshStandardMaterial?G:b).get(j.envMap||Fe),tt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,at=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ge=!!$.morphAttributes.position,_t=!!$.morphAttributes.normal,Dt=!!$.morphAttributes.color,Ot=is;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ot=v.toneMapping);let bn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Et=bn!==void 0?bn.length:0,qe=ae.get(j),_i=p.state.lights;if(oe===!0&&(ye===!0||E!==M)){let Nn=E===M&&j.id===w;de.setState(j,E,Nn)}let At=!1;j.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==_i.state.version||qe.outputColorSpace!==He||V.isBatchedMesh&&qe.batching===!1||!V.isBatchedMesh&&qe.batching===!0||V.isBatchedMesh&&qe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&qe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&qe.instancing===!1||!V.isInstancedMesh&&qe.instancing===!0||V.isSkinnedMesh&&qe.skinning===!1||!V.isSkinnedMesh&&qe.skinning===!0||V.isInstancedMesh&&qe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&qe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&qe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&qe.instancingMorph===!1&&V.morphTexture!==null||qe.envMap!==Ve||j.fog===!0&&qe.fog!==be||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==de.numPlanes||qe.numIntersection!==de.numIntersection)||qe.vertexAlphas!==tt||qe.vertexTangents!==at||qe.morphTargets!==Ge||qe.morphNormals!==_t||qe.morphColors!==Dt||qe.toneMapping!==Ot||qe.morphTargetsCount!==Et)&&(At=!0):(At=!0,qe.__version=j.version);let Jn=qe.currentProgram;At===!0&&(Jn=Gt(j,k,V));let Qs=!1,En=!1,ao=!1,Ft=Jn.getUniforms(),oi=qe.uniforms;if(X.useProgram(Jn.program)&&(Qs=!0,En=!0,ao=!0),j.id!==w&&(w=j.id,En=!0),Qs||M!==E){X.buffers.depth.getReversed()?(pe.copy(E.projectionMatrix),W0(pe),X0(pe),Ft.setValue(L,"projectionMatrix",pe)):Ft.setValue(L,"projectionMatrix",E.projectionMatrix),Ft.setValue(L,"viewMatrix",E.matrixWorldInverse);let Xi=Ft.map.cameraPosition;Xi!==void 0&&Xi.setValue(L,Se.setFromMatrixPosition(E.matrixWorld)),ne.logarithmicDepthBuffer&&Ft.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ft.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,En=!0,ao=!0)}if(V.isSkinnedMesh){Ft.setOptional(L,V,"bindMatrix"),Ft.setOptional(L,V,"bindMatrixInverse");let Nn=V.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Ft.setValue(L,"boneTexture",Nn.boneTexture,A))}V.isBatchedMesh&&(Ft.setOptional(L,V,"batchingTexture"),Ft.setValue(L,"batchingTexture",V._matricesTexture,A),Ft.setOptional(L,V,"batchingIdTexture"),Ft.setValue(L,"batchingIdTexture",V._indirectTexture,A),Ft.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&Ft.setValue(L,"batchingColorTexture",V._colorsTexture,A));let lo=$.morphAttributes;if((lo.position!==void 0||lo.normal!==void 0||lo.color!==void 0)&&We.update(V,$,Jn),(En||qe.receiveShadow!==V.receiveShadow)&&(qe.receiveShadow=V.receiveShadow,Ft.setValue(L,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(oi.envMap.value=Ve,oi.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(oi.envMapIntensity.value=k.environmentIntensity),En&&(Ft.setValue(L,"toneMappingExposure",v.toneMappingExposure),qe.needsLights&&_n(oi,ao),be&&j.fog===!0&&xe.refreshFogUniforms(oi,be),xe.refreshMaterialUniforms(oi,j,K,ue,p.state.transmissionRenderTarget[E.id]),Er.upload(L,Wt(qe),oi,A)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Er.upload(L,Wt(qe),oi,A),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ft.setValue(L,"center",V.center),Ft.setValue(L,"modelViewMatrix",V.modelViewMatrix),Ft.setValue(L,"normalMatrix",V.normalMatrix),Ft.setValue(L,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Nn=j.uniformsGroups;for(let Xi=0,qi=Nn.length;Xi<qi;Xi++){let Ad=Nn[Xi];F.update(Ad,Jn),F.bind(Ad,Jn)}}return Jn}function _n(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function oo(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,k,$){ae.get(E.texture).__webglTexture=k,ae.get(E.depthTexture).__webglTexture=$;let j=ae.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=$===void 0,j.__autoAllocateDepthBuffer||U.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){let $=ae.get(E);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,$=0){P=E,T=k,S=$;let j=!0,V=null,be=!1,Fe=!1;if(E){let Ve=ae.get(E);if(Ve.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(Ve.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Ve.__hasExternalTextures)A.rebindTextures(E,ae.get(E.texture).__webglTexture,ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ge=E.depthTexture;if(Ve.__boundDepthTexture!==Ge){if(Ge!==null&&ae.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let tt=E.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Fe=!0);let at=ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(at[k])?V=at[k][$]:V=at[k],be=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?V=ae.get(E).__webglMultisampledFramebuffer:Array.isArray(at)?V=at[$]:V=at,D.copy(E.viewport),H.copy(E.scissor),O=E.scissorTest}else D.copy(Ie).multiplyScalar(K).floor(),H.copy(Xe).multiplyScalar(K).floor(),O=nt;if(X.bindFramebuffer(L.FRAMEBUFFER,V)&&j&&X.drawBuffers(E,V),X.viewport(D),X.scissor(H),X.setScissorTest(O),be){let Ve=ae.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ve.__webglTexture,$)}else if(Fe){let Ve=ae.get(E.texture),tt=k||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ve.__webglTexture,$||0,tt)}w=-1},this.readRenderTargetPixels=function(E,k,$,j,V,be,Fe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(He=He[Fe]),He){X.bindFramebuffer(L.FRAMEBUFFER,He);try{let Ve=E.texture,tt=Ve.format,at=Ve.type;if(!ne.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-j&&$>=0&&$<=E.height-V&&L.readPixels(k,$,j,V,Qe.convert(tt),Qe.convert(at),be)}finally{let Ve=P!==null?ae.get(P).__webglFramebuffer:null;X.bindFramebuffer(L.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,k,$,j,V,be,Fe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(He=He[Fe]),He){let Ve=E.texture,tt=Ve.format,at=Ve.type;if(!ne.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-j&&$>=0&&$<=E.height-V){X.bindFramebuffer(L.FRAMEBUFFER,He);let Ge=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ge),L.bufferData(L.PIXEL_PACK_BUFFER,be.byteLength,L.STREAM_READ),L.readPixels(k,$,j,V,Qe.convert(tt),Qe.convert(at),0);let _t=P!==null?ae.get(P).__webglFramebuffer:null;X.bindFramebuffer(L.FRAMEBUFFER,_t);let Dt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await G0(L,Dt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ge),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,be),L.deleteBuffer(Ge),L.deleteSync(Dt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,$=0){E.isTexture!==!0&&(bo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);let j=Math.pow(2,-$),V=Math.floor(E.image.width*j),be=Math.floor(E.image.height*j),Fe=k!==null?k.x:0,He=k!==null?k.y:0;A.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,Fe,He,V,be),X.unbindTexture()},this.copyTextureToTexture=function(E,k,$=null,j=null,V=0){E.isTexture!==!0&&(bo("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],k=arguments[2],V=arguments[3]||0,$=null);let be,Fe,He,Ve,tt,at,Ge,_t,Dt,Ot=E.isCompressedTexture?E.mipmaps[V]:E.image;$!==null?(be=$.max.x-$.min.x,Fe=$.max.y-$.min.y,He=$.isBox3?$.max.z-$.min.z:1,Ve=$.min.x,tt=$.min.y,at=$.isBox3?$.min.z:0):(be=Ot.width,Fe=Ot.height,He=Ot.depth||1,Ve=0,tt=0,at=0),j!==null?(Ge=j.x,_t=j.y,Dt=j.z):(Ge=0,_t=0,Dt=0);let bn=Qe.convert(k.format),Et=Qe.convert(k.type),qe;k.isData3DTexture?(A.setTexture3D(k,0),qe=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(A.setTexture2DArray(k,0),qe=L.TEXTURE_2D_ARRAY):(A.setTexture2D(k,0),qe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let _i=L.getParameter(L.UNPACK_ROW_LENGTH),At=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Jn=L.getParameter(L.UNPACK_SKIP_PIXELS),Qs=L.getParameter(L.UNPACK_SKIP_ROWS),En=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ot.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ot.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ve),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,at);let ao=E.isDataArrayTexture||E.isData3DTexture,Ft=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let oi=ae.get(E),lo=ae.get(k),Nn=ae.get(oi.__renderTarget),Xi=ae.get(lo.__renderTarget);X.bindFramebuffer(L.READ_FRAMEBUFFER,Nn.__webglFramebuffer),X.bindFramebuffer(L.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let qi=0;qi<He;qi++)ao&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(E).__webglTexture,V,at+qi),E.isDepthTexture?(Ft&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(k).__webglTexture,V,Dt+qi),L.blitFramebuffer(Ve,tt,be,Fe,Ge,_t,be,Fe,L.DEPTH_BUFFER_BIT,L.NEAREST)):Ft?L.copyTexSubImage3D(qe,V,Ge,_t,Dt+qi,Ve,tt,be,Fe):L.copyTexSubImage2D(qe,V,Ge,_t,Dt+qi,Ve,tt,be,Fe);X.bindFramebuffer(L.READ_FRAMEBUFFER,null),X.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ft?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(qe,V,Ge,_t,Dt,be,Fe,He,bn,Et,Ot.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(qe,V,Ge,_t,Dt,be,Fe,He,bn,Ot.data):L.texSubImage3D(qe,V,Ge,_t,Dt,be,Fe,He,bn,Et,Ot):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,V,Ge,_t,be,Fe,bn,Et,Ot.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,V,Ge,_t,Ot.width,Ot.height,bn,Ot.data):L.texSubImage2D(L.TEXTURE_2D,V,Ge,_t,be,Fe,bn,Et,Ot);L.pixelStorei(L.UNPACK_ROW_LENGTH,_i),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,At),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Jn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,En),V===0&&k.generateMipmaps&&L.generateMipmap(qe),X.unbindTexture()},this.copyTextureToTexture3D=function(E,k,$=null,j=null,V=0){return E.isTexture!==!0&&(bo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,j=arguments[1]||null,E=arguments[2],k=arguments[3],V=arguments[4]||0),bo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,$,j,V)},this.initRenderTarget=function(E){ae.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),X.unbindTexture()},this.resetState=function(){T=0,S=0,P=null,X.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var ui=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ih,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new C,Us=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Do=class extends cn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mr,po=new C,gr=new C,xr=new C,vr=new ce,mo=new ce,Sp=new Je,Na=new C,go=new C,Ua=new C,Df=new ce,Fc=new ce,Nf=new ce,hl=class extends Pt{constructor(e=new Do){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fr(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Us(n,3,0,!1)),mr.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=mr,this.material=e,this.center=new ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Sp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Oa(Na.set(-.5,-.5,0),xr,o,gr,s,r),Oa(go.set(.5,-.5,0),xr,o,gr,s,r),Oa(Ua.set(.5,.5,0),xr,o,gr,s,r),Df.set(0,0),Fc.set(1,0),Nf.set(1,1);let a=e.ray.intersectTriangle(Na,go,Ua,!1,po);if(a===null&&(Oa(go.set(-.5,.5,0),xr,o,gr,s,r),Fc.set(0,1),a=e.ray.intersectTriangle(Na,Ua,go,!1,po),a===null))return;let l=e.ray.origin.distanceTo(po);l<e.near||l>e.far||t.push({distance:l,point:po.clone(),uv:Ci.getInterpolation(po,Na,go,Ua,Df,Fc,Nf,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Oa(i,e,t,n,s,r){vr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(mo.x=r*vr.x-s*vr.y,mo.y=s*vr.x+r*vr.y):mo.copy(vr),i.copy(e),i.x+=mo.x,i.y+=mo.y,i.applyMatrix4(Sp)}var Uf=new C,Of=new xt,Ff=new xt,k_=new C,Bf=new Je,Fa=new C,Bc=new Cn,kf=new Je,kc=new Ur,ul=class extends me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ud,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bc.copy(this.boundingSphere),Bc.applyMatrix4(s),e.ray.intersectsSphere(Bc)!==!1&&(kf.copy(s).invert(),kc.copy(e.ray).applyMatrix4(kf),!(this.boundingBox!==null&&kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ud?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===p0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Of.fromBufferAttribute(s.attributes.skinIndex,e),Ff.fromBufferAttribute(s.attributes.skinWeight,e),Uf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ff.getComponent(r);if(o!==0){let a=Of.getComponent(r);Bf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(k_.copy(Uf).applyMatrix4(Bf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},No=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},dl=class extends tn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=an,d=an,u,h){super(null,o,a,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zf=new Je,z_=new Je,fl=class i{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:z_;zf.multiplyMatrices(a,t[r]),zf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dl(t,e,e,On,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new No),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Os=class extends ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new Je,Hf=new Je,Ba=[],Vf=new xn,H_=new Je,xo=new me,vo=new Cn,Ui=class extends me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),Vf.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(Vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),vo.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(n),e.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),Hf.multiplyMatrices(n,yr),xo.matrixWorld=Hf,xo.raycast(e,Ba);for(let o=0,a=Ba.length;o<a;o++){let l=Ba[o];l.instanceId=r,l.object=this,t.push(l)}Ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dl(new Float32Array(s*this.count),s,this.count,fu,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var In=class extends cn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new C,ml=new C,Gf=new Je,yo=new Ur,ka=new Cn,zc=new C,Wf=new C,Oi=class extends Pt{constructor(e=new pt,t=new In){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)pl.fromBufferAttribute(t,s-1),ml.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pl.distanceTo(ml);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;Gf.copy(s).invert(),yo.copy(e.ray).applyMatrix4(Gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=d.getX(x),y=d.getX(x+1),_=za(this,e,yo,l,p,y);_&&t.push(_)}if(this.isLineLoop){let x=d.getX(g-1),m=d.getX(f),p=za(this,e,yo,l,x,m);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=za(this,e,yo,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=za(this,e,yo,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function za(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(pl.fromBufferAttribute(o,s),ml.fromBufferAttribute(o,r),t.distanceSqToSegment(pl,ml,zc,Wf)>n)return;zc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(zc);if(!(l<e.near||l>e.far))return{distance:l,point:Wf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Xf=new C,qf=new C,Bn=class extends Oi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Xf.fromBufferAttribute(t,s),qf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xf.distanceTo(qf);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},gl=class extends Oi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Uo=class extends cn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yf=new Je,Yh=new Ur,Ha=new Cn,Va=new C,kn=class extends Pt{constructor(e=new pt,t=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;Yf.copy(s).invert(),Yh.copy(e.ray).applyMatrix4(Yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,x=f;g<x;g++){let m=c.getX(g);Va.fromBufferAttribute(u,m),Zf(Va,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=h,x=f;g<x;g++)Va.fromBufferAttribute(u,g),Zf(Va,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zf(i,e,t,n,s,r,o){let a=Yh.distanceSqToPoint(i);if(a<t){let l=new C;Yh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sn=class extends tn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],h=n[s+1]-d,f=(o-d)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,s=[],r=[],o=[],a=new C,l=new Je;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($t(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oo=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zh=class extends Oo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _u(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,u){let h=(o-r)/c-(a-r)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+u)+(l-a)/u;h*=d,f*=d,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ga=new C,Hc=new _u,Vc=new _u,Gc=new _u,Fo=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(Ga.subVectors(s[0],s[1]).add(s[0]),c=Ga);let u=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Hc.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,x,m),Vc.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,x,m),Gc.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Vc.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),Gc.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(Hc.calc(l),Vc.calc(l),Gc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function V_(i,e){let t=1-i;return t*t*e}function G_(i,e){return 2*(1-i)*i*e}function W_(i,e){return i*i*e}function Eo(i,e,t,n){return V_(i,e)+G_(i,t)+W_(i,n)}function X_(i,e){let t=1-i;return t*t*t*e}function q_(i,e){let t=1-i;return 3*t*t*i*e}function Y_(i,e){return 3*(1-i)*i*i*e}function Z_(i,e){return i*i*i*e}function Ao(i,e,t,n,s){return X_(i,e)+q_(i,t)+Y_(i,n)+Z_(i,s)}var xl=class extends zn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(e,s.x,r.x,o.x,a.x),Ao(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends zn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(e,s.x,r.x,o.x,a.x),Ao(e,s.y,r.y,o.y,a.y),Ao(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends zn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},di=class extends zn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends zn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends zn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y),Eo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Kf(a,l.x,c.x,d.x,u.x),Kf(a,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},bl=Object.freeze({__proto__:null,ArcCurve:Zh,CatmullRomCurve3:Fo,CubicBezierCurve:xl,CubicBezierCurve3:Bo,EllipseCurve:Oo,LineCurve:vl,LineCurve3:di,QuadraticBezierCurve:yl,QuadraticBezierCurve3:Br,SplineCurve:_l}),cs=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new bl[s.type]().fromJSON(s))}return this}},Ml=class extends cs{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vl(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new yl(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new xl(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _l(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Oo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wl=class i extends pt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$t(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],d=1/t,u=new C,h=new ce,f=new C,g=new C,x=new C,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){let _=n+y*d*s,v=Math.sin(_),R=Math.cos(_);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*v,u.y=e[T].y,u.z=e[T].x*R,o.push(u.x,u.y,u.z),h.x=y/t,h.y=T/(e.length-1),a.push(h.x,h.y);let S=l[3*T+0]*v,P=l[3*T+1],w=l[3*T+0]*R;c.push(S,P,w)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,R=v,T=v+e.length,S=v+e.length+1,P=v+1;r.push(R,T,P),r.push(S,P,T)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var fi=class i extends pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,d=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/e+1)/2,d.y=(o[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vt=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],h=[],f=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function y(){let v=new C,R=new C,T=0,S=(t-e)/n;for(let P=0;P<=r;P++){let w=[],M=P/r,D=M*(t-e)+e;for(let H=0;H<=s;H++){let O=H/s,W=O*l+a,ie=Math.sin(W),J=Math.cos(W);R.x=D*ie,R.y=-M*n+m,R.z=D*J,u.push(R.x,R.y,R.z),v.set(ie,S,J).normalize(),h.push(v.x,v.y,v.z),f.push(O,1-M),w.push(g++)}x.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let M=x[w][P],D=x[w+1][P],H=x[w+1][P+1],O=x[w][P+1];(e>0||w!==0)&&(d.push(M,D,O),T+=3),(t>0||w!==r-1)&&(d.push(D,H,O),T+=3)}c.addGroup(p,T,0),p+=T}function _(v){let R=g,T=new ce,S=new C,P=0,w=v===!0?e:t,M=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*M,0),h.push(0,M,0),f.push(.5,.5),g++;let D=g;for(let H=0;H<=s;H++){let W=H/s*l+a,ie=Math.cos(W),J=Math.sin(W);S.x=w*J,S.y=m*M,S.z=w*ie,u.push(S.x,S.y,S.z),h.push(0,M,0),T.x=ie*.5+.5,T.y=J*.5*M+.5,f.push(T.x,T.y),g++}for(let H=0;H<s;H++){let O=R+H,W=D+H;v===!0?d.push(W,W+1,O):d.push(W+1,W,O),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sl=class i extends vt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wa=new C,Xa=new C,Wc=new C,qa=new Ci,hs=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Sr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],d=["a","b","c"],u=new Array(3),h={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=qa;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),qa.getNormal(Wc),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=u[y],R=u[_],T=qa[d[y]],S=qa[d[_]],P=`${v}_${R}`,w=`${R}_${v}`;w in h&&h[w]?(Wc.dot(h[w].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(S.x,S.y,S.z)),h[w]=null):P in h||(h[P]={index0:c[y],index1:c[_],normal:Wc.clone()})}}for(let g in h)if(h[g]){let{index0:x,index1:m}=h[g];Wa.fromBufferAttribute(a,x),Xa.fromBufferAttribute(a,m),f.push(Wa.x,Wa.y,Wa.z),f.push(Xa.x,Xa.y,Xa.z)}this.setAttribute("position",new et(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ii=class extends Ml{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ml().fromJSON(s))}return this}},K_={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Tp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,d,u,h,f;if(n&&(r=eb(i,e,r,t)),i.length>80*t){a=c=i[0],l=d=i[1];for(let g=t;g<s;g+=t)u=i[g],h=i[g+1],u<a&&(a=u),h<l&&(l=h),u>c&&(c=u),h>d&&(d=h);f=Math.max(c-a,d-l),f=f!==0?32767/f:0}return ko(r,o,t,a,l,f,0),o}};function Tp(i,e,t,n,s){let r,o;if(s===ub(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Jf(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Jf(r,i[r],i[r+1],o);return o&&kl(o,o.next)&&(Ho(o),o=o.next),o}function Fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(kl(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ko(i,e,t,n,s,r,o){if(!i)return;!o&&r&&rb(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?$_(i,n,s,r):J_(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ho(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=j_(Fs(i),e,t),ko(i,e,t,n,s,r,2)):o===2&&Q_(i,e,t,n,s,r):ko(Fs(i),e,t,n,s,r,1);break}}}function J_(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,d=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,h=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=f&&Mr(s,a,r,l,o,c,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ht(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,d=s.y,u=r.y,h=o.y,f=a<l?a<c?a:c:l<c?l:c,g=d<u?d<h?d:h:u<h?u:h,x=a>l?a>c?a:c:l>c?l:c,m=d>u?d>h?d:h:u>h?u:h,p=Kh(f,g,e,t,n),y=Kh(x,m,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Mr(a,d,l,u,c,h,_.x,_.y)&&Ht(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Mr(a,d,l,u,c,h,v.x,v.y)&&Ht(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Mr(a,d,l,u,c,h,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Mr(a,d,l,u,c,h,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function j_(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!kl(s,r)&&Ep(s,n,n.next,r)&&zo(s,r)&&zo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ho(n),Ho(n.next),n=i=r),n=n.next}while(n!==i);return Fs(n)}function Q_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lb(o,a)){let l=Ap(o,a);o=Fs(o,o.next),l=Fs(l,l.next),ko(o,e,t,n,s,r,0),ko(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function eb(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Tp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ab(c));for(s.sort(tb),r=0;r<s.length;r++)t=nb(s[r],t);return t}function tb(i,e){return i.x-e.x}function nb(i,e){let t=ib(i,e);if(!t)return e;let n=Ap(t,i);return Fs(n,n.next),Fs(t,t.next)}function ib(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,s=t.x<t.next.x?t:t.next,h===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,d=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Mr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),zo(t,i)&&(u<d||u===d&&(t.x>s.x||t.x===s.x&&sb(s,t)))&&(s=t,d=u)),t=t.next;while(t!==a);return s}function sb(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function rb(i,e,t,n){let s=i;do s.z===0&&(s.z=Kh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ob(s)}function ob(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Kh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ab(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Mr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function lb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cb(i,e)&&(zo(i,e)&&zo(e,i)&&hb(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||kl(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function kl(i,e){return i.x===e.x&&i.y===e.y}function Ep(i,e,t,n){let s=Za(Ht(i,e,t)),r=Za(Ht(i,e,n)),o=Za(Ht(t,n,i)),a=Za(Ht(t,n,e));return!!(s!==r&&o!==a||s===0&&Ya(i,t,e)||r===0&&Ya(i,n,e)||o===0&&Ya(t,i,n)||a===0&&Ya(t,e,n))}function Ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Za(i){return i>0?1:i<0?-1:0}function cb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ep(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zo(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function hb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ap(i,e){let t=new Jh(i.i,i.x,i.y),n=new Jh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jf(i,e,t,n){let s=new Jh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ub(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ss=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];$f(e),jf(n,e);let o=e.length;t.forEach($f);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,jf(n,t[l]);let a=K_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function $f(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Tl=class i extends pt{constructor(e=new ii([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:db,_,v=!1,R,T,S,P;p&&(_=p.getSpacedPoints(d),v=!0,h=!1,R=p.computeFrenetFrames(d,!1),T=new C,S=new C,P=new C),h||(m=0,f=0,g=0,x=0);let w=a.extractPoints(c),M=w.shape,D=w.holes;if(!ss.isClockWise(M)){M=M.reverse();for(let ee=0,fe=D.length;ee<fe;ee++){let L=D[ee];ss.isClockWise(L)&&(D[ee]=L.reverse())}}let O=ss.triangulateShape(M,D),W=M;for(let ee=0,fe=D.length;ee<fe;ee++){let L=D[ee];M=M.concat(L)}function ie(ee,fe,L){return fe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(fe,L)}let J=M.length,ue=O.length;function K(ee,fe,L){let N,U,ne,X=ee.x-fe.x,Y=ee.y-fe.y,ae=L.x-ee.x,A=L.y-ee.y,b=X*X+Y*Y,G=X*A-Y*ae;if(Math.abs(G)>Number.EPSILON){let q=Math.sqrt(b),Q=Math.sqrt(ae*ae+A*A),Z=fe.x-Y/q,Me=fe.y+X/q,xe=L.x-A/Q,_e=L.y+ae/Q,Ze=((xe-Z)*A-(_e-Me)*ae)/(X*A-Y*ae);N=Z+X*Ze-ee.x,U=Me+Y*Ze-ee.y;let de=N*N+U*U;if(de<=2)return new ce(N,U);ne=Math.sqrt(de/2)}else{let q=!1;X>Number.EPSILON?ae>Number.EPSILON&&(q=!0):X<-Number.EPSILON?ae<-Number.EPSILON&&(q=!0):Math.sign(Y)===Math.sign(A)&&(q=!0),q?(N=-Y,U=X,ne=Math.sqrt(b)):(N=X,U=Y,ne=Math.sqrt(b/2))}return new ce(N/ne,U/ne)}let ge=[];for(let ee=0,fe=W.length,L=fe-1,N=ee+1;ee<fe;ee++,L++,N++)L===fe&&(L=0),N===fe&&(N=0),ge[ee]=K(W[ee],W[L],W[N]);let ve=[],Ie,Xe=ge.concat();for(let ee=0,fe=D.length;ee<fe;ee++){let L=D[ee];Ie=[];for(let N=0,U=L.length,ne=U-1,X=N+1;N<U;N++,ne++,X++)ne===U&&(ne=0),X===U&&(X=0),Ie[N]=K(L[N],L[ne],L[X]);ve.push(Ie),Xe=Xe.concat(Ie)}for(let ee=0;ee<m;ee++){let fe=ee/m,L=f*Math.cos(fe*Math.PI/2),N=g*Math.sin(fe*Math.PI/2)+x;for(let U=0,ne=W.length;U<ne;U++){let X=ie(W[U],ge[U],N);pe(X.x,X.y,-L)}for(let U=0,ne=D.length;U<ne;U++){let X=D[U];Ie=ve[U];for(let Y=0,ae=X.length;Y<ae;Y++){let A=ie(X[Y],Ie[Y],N);pe(A.x,A.y,-L)}}}let nt=g+x;for(let ee=0;ee<J;ee++){let fe=h?ie(M[ee],Xe[ee],nt):M[ee];v?(S.copy(R.normals[0]).multiplyScalar(fe.x),T.copy(R.binormals[0]).multiplyScalar(fe.y),P.copy(_[0]).add(S).add(T),pe(P.x,P.y,P.z)):pe(fe.x,fe.y,0)}for(let ee=1;ee<=d;ee++)for(let fe=0;fe<J;fe++){let L=h?ie(M[fe],Xe[fe],nt):M[fe];v?(S.copy(R.normals[ee]).multiplyScalar(L.x),T.copy(R.binormals[ee]).multiplyScalar(L.y),P.copy(_[ee]).add(S).add(T),pe(P.x,P.y,P.z)):pe(L.x,L.y,u/d*ee)}for(let ee=m-1;ee>=0;ee--){let fe=ee/m,L=f*Math.cos(fe*Math.PI/2),N=g*Math.sin(fe*Math.PI/2)+x;for(let U=0,ne=W.length;U<ne;U++){let X=ie(W[U],ge[U],N);pe(X.x,X.y,u+L)}for(let U=0,ne=D.length;U<ne;U++){let X=D[U];Ie=ve[U];for(let Y=0,ae=X.length;Y<ae;Y++){let A=ie(X[Y],Ie[Y],N);v?pe(A.x,A.y+_[d-1].y,_[d-1].x+L):pe(A.x,A.y,u+L)}}}re(),oe();function re(){let ee=s.length/3;if(h){let fe=0,L=J*fe;for(let N=0;N<ue;N++){let U=O[N];Ue(U[2]+L,U[1]+L,U[0]+L)}fe=d+m*2,L=J*fe;for(let N=0;N<ue;N++){let U=O[N];Ue(U[0]+L,U[1]+L,U[2]+L)}}else{for(let fe=0;fe<ue;fe++){let L=O[fe];Ue(L[2],L[1],L[0])}for(let fe=0;fe<ue;fe++){let L=O[fe];Ue(L[0]+J*d,L[1]+J*d,L[2]+J*d)}}n.addGroup(ee,s.length/3-ee,0)}function oe(){let ee=s.length/3,fe=0;ye(W,fe),fe+=W.length;for(let L=0,N=D.length;L<N;L++){let U=D[L];ye(U,fe),fe+=U.length}n.addGroup(ee,s.length/3-ee,1)}function ye(ee,fe){let L=ee.length;for(;--L>=0;){let N=L,U=L-1;U<0&&(U=ee.length-1);for(let ne=0,X=d+m*2;ne<X;ne++){let Y=J*ne,ae=J*(ne+1),A=fe+N+Y,b=fe+U+Y,G=fe+U+ae,q=fe+N+ae;Se(A,b,G,q)}}}function pe(ee,fe,L){l.push(ee),l.push(fe),l.push(L)}function Ue(ee,fe,L){Oe(ee),Oe(fe),Oe(L);let N=s.length/3,U=y.generateTopUV(n,s,N-3,N-2,N-1);Ye(U[0]),Ye(U[1]),Ye(U[2])}function Se(ee,fe,L,N){Oe(ee),Oe(fe),Oe(N),Oe(fe),Oe(L),Oe(N);let U=s.length/3,ne=y.generateSideWallUV(n,s,U-6,U-3,U-2,U-1);Ye(ne[0]),Ye(ne[1]),Ye(ne[3]),Ye(ne[1]),Ye(ne[2]),Ye(ne[3])}function Oe(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function Ye(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new bl[s.type]().fromJSON(s)),new i(n,e.options)}},db={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-u),new ce(h,1-g),new ce(x,1-p)]:[new ce(a,1-l),new ce(d,1-u),new ce(f,1-g),new ce(m,1-p)]}};function fb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var El=class i extends pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],d=[],u=e,h=(t-e)/s,f=new C,g=new ce;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,d.push(g.x,g.y)}u+=h}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,_=y,v=y+n+1,R=y+n+2,T=y+1;a.push(_,v,T),a.push(v,R,T)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},us=class i extends pt{constructor(e=new ii([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function c(d){let u=s.length/3,h=d.extractPoints(t),f=h.shape,g=h.holes;ss.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];ss.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=ss.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],_=y[0]+u,v=y[1]+u,R=y[2]+u;n.push(_,v,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return pb(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function pb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var pi=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],u=new C,h=new C,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(T+v,1-_),y.push(c++)}d.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=d[p][y+1],v=d[p][y],R=d[p+1][y],T=d[p+1][y+1];(p!==0||o>0)&&f.push(_,v,T),(p!==n-1||l<Math.PI)&&f.push(v,R,T)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hn=class i extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],d=new C,u=new C,h=new C;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Fi=class i extends pt{constructor(e=new Br(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new ce,d=new C,u=[],h=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function x(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),y(),p()}function m(_){d=e.getPointAt(_/t,d);let v=o.normals[_],R=o.binormals[_];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,P=Math.sin(S),w=-Math.cos(S);l.x=w*v.x+P*R.x,l.y=w*v.y+P*R.y,l.z=w*v.z+P*R.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let R=(s+1)*(_-1)+(v-1),T=(s+1)*_+(v-1),S=(s+1)*_+v,P=(s+1)*(_-1)+v;g.push(R,T,P),g.push(T,S,P)}}function y(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)c.x=_/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new bl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var kr=class extends cn{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Re(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var mt=class extends cn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bt=class extends mt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var zr=class extends cn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Vo=class extends In{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ka(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function mb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Qf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Rp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$h=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Od,endingEnd:Od}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fd:r=e,a=2*t-n;break;case Bd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fd:o=e,l=2*n-t;break;case Bd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let R=0;R!==a;++R)r[R]=p*o[d+R]+y*o[c+R]+_*o[l+R]+v*o[u+R];return r}},jh=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(s-t),u=1-d;for(let h=0;h!==a;++h)r[h]=o[c+h]*u+o[l+h]*d;return r}},Qh=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $h(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case Dr:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Dr;case this.InterpolantFactoryMethodSmooth:return hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&mb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,h=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[h+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Dr;var fs=class extends Vn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Lr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Vn{};Al.prototype.ValueTypeName="color";var Bi=class extends Vn{};Bi.prototype.ValueTypeName="number";var eu=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},ki=class extends Vn{InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}};ki.prototype.ValueTypeName="quaternion";ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Vn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Lr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Vn{};zi.prototype.ValueTypeName="vector";var Rl=class{constructor(e="",t=-1,n=[],s=m0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Fn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(vb(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Vn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let d=gb(l);l=Qf(l,1,d),c=Qf(c,1,d),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Bi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],d=c.name.match(r);if(d&&d.length>1){let u=d[1],h=s[u];h||(s[u]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,h,f,g,x){if(f.length!==0){let m=[],p=[];Rp(f,m,p,g),m.length!==0&&x.push(new u(h,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let h=c[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)f[h[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let y=0;y!==h[g].morphTargets.length;++y){let _=h[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new Bi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(zi,f+".position",h,"pos",s),n(ki,f+".quaternion",h,"rot",s),n(zi,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function xb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bi;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return Al;case"quaternion":return ki;case"bool":case"boolean":return fs;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xb(i.type);if(i.times===void 0){let t=[],n=[];Rp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var es={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},tu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}},yb=new tu,Hi=class{constructor(e){this.manager=e!==void 0?e:yb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},nu=class extends Error{constructor(e,t){super(e),this.response=t}},Go=class extends Hi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=es.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:n,onError:s});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let d=Ei[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let T=0,S=d.length;T<S;T++){let P=d[T];P.onProgress&&P.onProgress(R)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(m)}else throw new nu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{es.add(e,c);let d=Ei[e];delete Ei[e];for(let u=0,h=d.length;u<h;u++){let f=d[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let d=Ei[e];if(d===void 0)throw this.manager.itemError(e),c;delete Ei[e];for(let u=0,h=d.length;u<h;u++){let f=d[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var iu=class extends Hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=es.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Po("img");function l(){d(),es.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Cl=class extends Hi{constructor(e){super(e)}load(e,t,n,s){let r=new tn,o=new iu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Hr=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ms=class extends Hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xc=new Je,ep=new C,tp=new C,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lo,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},su=class extends Wo{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Il=class extends Hr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},np=new Je,_o=new C,qc=new C,ru=class extends Wo{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_o.setFromMatrixPosition(e.matrixWorld),n.position.copy(_o),qc.copy(n.position),qc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qc),n.updateMatrixWorld(),s.makeTranslation(-_o.x,-_o.y,-_o.z),np.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(np)}},Pl=class extends Hr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ou=class extends Wo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},si=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new ou}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ll=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=es.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return es.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),es.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});es.add(e,l),r.manager.itemStart(e)}};var bu="\\[\\]\\.:\\/",_b=new RegExp("["+bu+"]","g"),Mu="[^"+bu+"]",bb="[^"+bu.replace("\\.","")+"]",Mb=/((?:WC+[\/:])*)/.source.replace("WC",Mu),wb=/(WCOD+)?/.source.replace("WCOD",bb),Sb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),Tb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),Eb=new RegExp("^"+Mb+wb+Sb+Tb+"$"),Ab=["material","materials","bones","map"],au=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_b,"")}static parseTrackName(e){let t=Eb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ab.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=au;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W1=new Float32Array(1);var Dl=class extends Bn{constructor(e=10,t=10,n=4473924,s=8947848){n=new Re(n),s=new Re(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let h=0,f=0,g=-a;h<=t;h++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let x=h===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let d=new pt;d.setAttribute("position",new et(l,3)),d.setAttribute("color",new et(c,3));let u=new In({vertexColors:!0,toneMapped:!1});super(d,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Rb=`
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
.battery-card:hover{border-color:#2f5d50}`,Cp=[["sp","Air pressure (kgf/cm\xB2)",.13,.45,.005,.145,3],["sd","Orifice dia. (mm)",.03,.3,.01,.1,2],["sg","Electrolyte sp. gravity",1,1.3,.01,1.28,2],["sh2","Real battery height (cm)",10,60,1,25,0],["sv","Bubble display scale",1,3,.1,1,1],["so","Case clarity",.05,.8,.01,.16,2],["sl","Length L (model)",1,3,.05,1.9,2],["sw","Width W (model)",.6,2,.05,1,2],["sh","Height (model)",1,4,.05,2.8,2]],Wn=null,Ko=null,Hl=null;function Ip(){if(Hl)return Hl;let i=(s,r,o)=>new mt({color:s,roughness:r,metalness:o}),e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d");t.fillStyle="#f2c56e",t.fillRect(0,0,512,256),t.fillStyle="#2a2016";for(let s=0;s<4;s++)for(let r=0;r<12;r++)t.fillRect(r*42.6+s%2*21+8,28+s*52,20,22);let n=new Sn(e);return n.colorSpace=wt,n.wrapS=hi,Hl={M:i,lidM:i(15260064,.7,0),steel:i(12369084,.3,.9),rubberM:i(1908513,.8,0),holeM:i(921360,.9,0),octM:i(4016700,.55,.45),bronzeM:i(9071178,.5,.6),redM:i(13121323,.5,0),clearM:new Bt({color:15922422,transparent:!0,opacity:.45,roughness:.08,transmission:.4,side:Yt}),hoseM:new Bt({color:15721656,transparent:!0,opacity:.6,roughness:.12,transmission:.5,side:Yt}),ventM:new mt({map:n,roughness:.6}),ventTopM:i(15910254,.6,0)},Hl}function Pp({W:i=1,L:e=1.9,nippleHose:t=!0,hose:n=t,centre:s=[1.3,2.25,3.4,4.4]}={}){let r=Ip(),o=new st,a=i,l=0,c=(p,y,_,v,R)=>{let T=new me(p,y);return T.position.set(_,v,R),T.castShadow=T.receiveShadow=!0,o.add(T),T},d=(p,y,_)=>new vt(p,p,y,_||40),u=(p,y,_,v,R)=>c(new wl(p.map(([T,S])=>new ce(T,S)),48),y,_,v,R),h=p=>(.1+.16*p-.5)*e;function f(p,y,_){_==="oct"?c(new vt(.12*a,.12*a,.03*a,8),r.octM,p,.015*a,y).rotation.y=Math.PI/8:u([[0,0],[.118*a,0],[.12*a,.012*a],[.112*a,.03*a],[.09*a,.026*a],[.08*a,.012*a],[0,.012*a]],r.steel,p,0,y);let v=.012*a;for(let R=0;R<4;R++)c(d((.078-R*.003)*a,.011*a,32),r.rubberM,p,v+.0055*a,y),v+=.012*a;if(c(d(.022*a,.004*a,20),r.holeM,p,v+.001*a,y),_==="post"){c(d(.02*a,.3*a,16),r.steel,p,v+.15*a,y);for(let R=0;R<9;R++)c(new Hn(.022*a,.004*a,6,20),r.steel,p,v+.05*a+R*.018*a,y).rotation.x=Math.PI/2}}for(let p=0;p<2;p++)for(let y=0;y<6;y++)f((p?.26:-.26)*i,h(y),y===0||y===5?"post":p===0&&y===2?"oct":"");let g=h(s[0]);if(t&&(c(new vt(.085*a,.085*a,.015*a,8),r.bronzeM,0,l+.0075*a,g),c(d(.032*a,.045*a,24),r.rubberM,0,l+.037*a,g),c(new vt(.014*a,.02*a,.06*a,20),r.rubberM,0,l+.09*a,g),n)){let p=new Fo([[0,l+.08,g],[0,l+.3,g],[-.08,l+.48,g+.08],[-.32,l+.52,g+.2],[-.5,l+.42,g+.3]].map(y=>new C(...y)));c(new Fi(p,60,.022*a,12,!1),r.hoseM,0,0,0)}g=h(s[1]),c(d(.095*a,.02*a),r.rubberM,0,l+.01*a,g),c(new vt(.085*a,.085*a,.22*a,48,1,!0),r.ventM,0,l+.13*a,g),c(d(.086*a,.012*a),r.ventTopM,0,l+.246*a,g);let x={x:0,y:l+.02*a,z:g,r:.085*a,h:.22*a},m=new C(0,l+.12*a,h(s[0]));g=h(s[2]),u([[0,0],[.105*a,0],[.108*a,.01*a],[.07*a,.016*a],[0,.016*a]],r.steel,0,l,g),c(d(.06*a,.2*a,40),r.clearM,0,l+.116*a,g).castShadow=!1;for(let[p,y]of[[.06,r.redM],[.08,r.redM],[.12,r.rubberM]])c(new Hn(.061*a,.004*a,6,40),y,0,l+p*a,g).rotation.x=Math.PI/2;g=h(s[3]),c(new Hn(.07*a,.012*a,10,40),r.steel,0,l+.004*a,g).rotation.x=Math.PI/2,c(d(.05*a,.003*a,32),r.holeM,0,l+.002*a,g);for(let p of[-.45,.45])c(new pi(.035*a,20,10,0,Math.PI*2,0,Math.PI/2),r.lidM,0,l,p*e);return{group:o,vent:x,nipple:m}}var Cb=new C(Math.sin(1.02)*Math.cos(3.927),Math.cos(1.02),Math.sin(1.02)*Math.sin(3.927));function Lp(i,e,t){let{x:n,z:s}=i.nipple,r=t*.86,o=e*.075,a=n>0?-1:1,l=-r+o,c=new cs;c.add(new di(new C(0,.015,0),new C(0,l,0)));let d=new C(0,l,0),u=new C(a*2*o,l,0);c.add(new Bo(d,new C(0,l-o*1.33,0),new C(a*2*o,l-o*1.33,0),u)),c.add(new di(u,new C(a*2*o,l+t*.12,0)));let h=new me(new Fi(c,80,e*.028,16,!1),new mt({color:2653087,metalness:.15,roughness:.35}));h.name="Internal air inlet downpipe",h.position.set(n,0,s),i.group.add(h)}var Bs=null;function Ib(){if(Bs)return Bs;let i=document.createElement("canvas");i.width=256,i.height=512;let e=i.getContext("2d");e.fillStyle="#123638",e.fillRect(0,0,256,512);for(let t=0;t<46;t++){let n=t*5.6+t%3,s=3+t*37%5,r=t*1.7;for(let[o,a]of[[4.2,"#1d5154"],[2.2,"#3b8486"],[.9,"#7cc0bd"]]){e.strokeStyle=a,e.lineWidth=o,e.beginPath();for(let l=0;l<=512;l+=6){let c=n+Math.sin(l/23+r)*s+Math.sin(l/7+r*2)*1.2;l?e.lineTo(c,l):e.moveTo(c,l)}e.stroke()}}return e.fillStyle="#e8d9a0",e.fillRect(0,0,10,512),e.fillRect(246,0,10,512),e.fillRect(0,500,256,12),Bs=new Sn(i),Bs.colorSpace=wt,Bs.wrapS=hi,Bs.anisotropy=4,Bs}function Dp({centre:i,opaque:e=!1,caseColor:t=14478580,caseOpacity:n=.22,edgeColor:s=4016709,coverColor:r=4609116,cutaway:o=!1}={}){let d=Ip(),u=new st,h=(w,M,D,H)=>{let O=new me(w,M);return O.position.y=D,H&&(O.renderOrder=H),u.add(O),O};e||h(new rt(1*.96,2.8*.8,1.9*.96),new mt({color:8376768,transparent:!0,opacity:.35,depthWrite:!1}),2.8*.42,2);let f=[];for(let w=0;w<2;w++)for(let M=0;M<6;M++){let D=w?.26:-.26,H=(.1+.16*M-.5)*1.9,O=new me(new rt(.2,2.8*.6,.035),new mt({color:7040885,roughness:.6,metalness:.6}));O.position.set(D,.2+2.8*.3,H),e||u.add(O),f.push({x:D,z:H})}if(e&&o){let w=.6719999999999999,M=new zr({color:r,emissive:new Re(r).multiplyScalar(.35)});h(new rt(1,w,1.9),M,2.8-w/2,3);let H=(O=>{let W=Ib().clone();return W.needsUpdate=!0,W.repeat.set(O,1),new zr({map:W,emissive:795172})})(1);h(new rt(1,2.8-w,1.9),[H,H,M,M,M,M],(2.8-w)/2,3)}else h(new rt(1,2.8,1.9),e?new zr({color:r,emissive:new Re(r).multiplyScalar(.35)}):new Bt({color:t,transparent:!0,opacity:n,roughness:.05,side:Yt,depthWrite:!1}),2.8/2,3);let g=new Bn(new hs(new rt(1,2.8,1.9)),new In({color:s}));g.position.y=2.8/2,u.add(g),h(new rt(1*1.02,.06,1.9*1.02),d.lidM,2.8-.03);let x=Pp({W:1,L:1.9,hose:!1,centre:i});x.group.position.y=2.8,u.add(x.group),Lp(x,1,2.8);let m=14,p=f.length*m,y=2.8*.82,_=new Ui(new pi(.028,8,6),new gt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}),p);_.renderOrder=4,_.frustumCulled=!1,e||u.add(_);let v=Array.from({length:p},()=>Math.random()),R=new Pt,T=Up(420);x.group.add(T.points);function S(w,M,D){for(let H=0;H<p;H++){let O=f[Math.floor(H/m)];v[H]=(v[H]+w*.55*(.8+.4*(H*37%10)/10))%1;let W=M>0&&H%m/m<.35+.65*M,ie=.12+v[H]*(y-.12);R.position.set(O.x+.06*Math.sin(H*1.7+v[H]*9),ie,O.z+.03*Math.cos(H*2.3+v[H]*7)),R.scale.setScalar(W?.7+v[H]*.6:0),R.updateMatrix(),_.setMatrixAt(H,R.matrix)}_.instanceMatrix.needsUpdate=!0,T.update(w,M,x.vent,D,!1)}let P=x.nipple.clone().add(new C(0,2.8,0));return{group:u,update:S,nipple:P,size:{W:1,L:1.9,H:2.8}}}function Np(i,e){let t=(r,o)=>{let a=new C().crossVectors(o,r).normalize(),l=new C().crossVectors(r,a);return new Je().makeBasis(a,l,r)},n=t(Cb.clone(),new C(0,1,0)),s=t(e.clone().normalize(),i.clone().normalize());return new ln().setFromRotationMatrix(s.multiply(n.transpose()))}function Up(i=700){let e=new pt,t=new Float32Array(i*3),n=new Float32Array(i),s=new Float32Array(i);e.setAttribute("position",new ut(t,3)),e.setAttribute("aAlpha",new ut(n,1)),e.setAttribute("aSize",new ut(s,1));let r=new Zt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:400},uPersp:{value:1}},vertexShader:"attribute float aAlpha;attribute float aSize;varying float vAl;uniform float uScale;uniform float uPersp;void main(){vAl=aAlpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=aSize*uScale/mix(1.,-mv.z,uPersp);}",fragmentShader:"varying float vAl;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=pow(1.-r,1.6)*vAl;if(a<.004)discard;gl_FragColor=vec4(mix(vec3(.62,.72,.8),vec3(.45,.56,.66),r*r),a);}"}),o=new kn(e,r);o.frustumCulled=!1,o.renderOrder=6;let a=Array.from({length:i},()=>({age:Math.random(),life:1.2+Math.random()*.8,live:!1}));function l(c,d,u,h,f){r.uniforms.uScale.value=h,r.uniforms.uPersp.value=f?1:0;for(let g=0;g<i;g++){let x=a[g];if(x.age+=c/x.life,x.age>=1&&(x.age%=1,x.live=Math.random()<d,x.a=Math.random()*6.283,x.h=.15+Math.random()*.75,x.sp=.6+Math.random()*.8),!x.live||!u){n[g]=0;continue}let m=x.age,p=u.r/.085,y=u.r+m*.22*x.sp*p,_=u.y+x.h*u.h+m*m*.55*x.sp*p;t[g*3]=(u.x||0)+Math.cos(x.a)*y,t[g*3+1]=_,t[g*3+2]=u.z+Math.sin(x.a)*y,s[g]=(.03+m*.16)*p,n[g]=d*.85*Math.min(1,m/.06)*Math.pow(1-m,1.2)}e.attributes.position.needsUpdate=e.attributes.aAlpha.needsUpdate=e.attributes.aSize.needsUpdate=!0}return{points:o,update:l}}{let i=document.createElement("style");i.textContent=Rb,document.head.append(i)}function wu({side:i,pressure:e,title:t}){Wn||Pb(),Wn.querySelector("h2").textContent=t||"Battery cell \xB7 "+(i==="stbd"?"STBD":"PORT")+" \u2014 transparent with air bubbling";let n=Wn.querySelector("#bd-sp");n.value=String(Math.min(+n.max,Math.max(+n.min,e))),Wn.showModal(),Ko.resize(),Ko.physChange(),Ko.start()}function Pb(){Wn=document.createElement("dialog"),Wn.id="battery-detail",Wn.innerHTML=`<div class="bd-head"><h2></h2><button id="bd-close">Close \xD7</button></div>
<div class="bd-views">
 <button data-view="drawing">Drawing view</button><button data-view="top">Top close-up</button>
 <button data-view="front">Front</button><button data-view="side">Side zoom</button>
 <button id="bd-rb">Auto-rotate: off</button><button id="bd-bb">Bubbles: on</button>
</div>
<div id="bd-c"></div>
<div class="bd-panel"><div style="font-weight:600;margin-bottom:6px">Air flow and bubble physics (live)</div><div id="bd-ro"></div></div>
<div class="bd-sliders">${Cp.map(([i,e,t,n,s,r])=>`<span>${e}</span><input type="range" id="bd-${i}" min="${t}" max="${n}" step="${s}" value="${r}"><span id="bd-v${i}"></span>`).join("")}</div>
<div class="bd-note">Pressure starts at this branch's PG reading (hand reducer ON 0.13\u20130.16, OFF 0.45 kgf/cm\xB2). Assumptions: 12 air orifices (one under each plate), discharge coefficient 0.6, air at 20 \xB0C, supply pressure measured at the orifices, surface tension 0.073 N/m. Drag to rotate, scroll or pinch to zoom.</div>`,document.body.append(Wn),Ko=Lb(Wn),Wn.querySelector("#bd-close").onclick=()=>Wn.close(),Wn.addEventListener("close",()=>Ko.stop())}function Lb(i){let e=I=>i.querySelector("#bd-"+I),t=I=>+e(I).value,n=e("c"),s=new ui,r=new qt(16,680/520,1,300),o=new ls({antialias:!0,alpha:!0});o.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),o.shadowMap.enabled=!0,o.shadowMap.type=Xo,n.appendChild(o.domElement),s.add(new ms(16777215,9079434,.9*Math.PI));let a=new si(16777215,.8*Math.PI);a.position.set(-6,10,-4),a.castShadow=!0,a.shadow.mapSize.width=2048,a.shadow.mapSize.height=2048;let l=a.shadow.camera;l.left=-8,l.right=8,l.top=8,l.bottom=-8,l.near=1,l.far=40,s.add(a);let c=new si(16777215,.35*Math.PI);c.position.set(6,3,5),s.add(c);let d=new me(new hn(60,60),new kr({opacity:.2}));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,s.add(d);let u=(I,B,le)=>new mt({color:I,roughness:B,metalness:le}),h=u(10659756,.45,.5),f=u(12369084,.3,.9),g=u(13148746,.35,.85),x=u(3026478,.6,.3),m=u(3107436,.7,.3),p=new Bt({color:15260064,transparent:!0,opacity:.4,roughness:.05,metalness:0,side:Yt,depthWrite:!1}),y=new mt({color:2064352,transparent:!0,opacity:.55,roughness:.1,metalness:0,depthWrite:!1}),_=new mt({color:16777215,transparent:!0,opacity:.8,roughness:.05,metalness:.1,depthWrite:!1}),v=new st;s.add(v);let R=new st;s.add(R);let T=new pi(1,12,9);function S(I,B,le,se,Te,Ae){let Pe=new me(I,B);return Pe.position.set(le,se,Te),Ae||(Pe.castShadow=!0,Pe.receiveShadow=!0),v.add(Pe),Pe}let P=(I,B,le)=>new vt(I,I,B,le||40),w=(I,B)=>new vt(I,I,B,6);function M(I,B,le,se,Te){let Ae=S(new Hn(se,.012*Te,8,32),f,I,B,le);Ae.rotation.x=Math.PI/2,S(P(se*.75,.006*Te),g,I,B+.003*Te,le),S(P(se*.22,.01*Te,16),x,I,B+.006*Te,le)}function D(I,B,le,se){let Te=.12*se,Ae=B;S(P(Te*1.04,.02*se),f,I,Ae+.01*se,le),Ae+=.02*se,S(w(Te,.11*se),f,I,Ae+.055*se,le).rotation.y=Math.PI/6,Ae+=.11*se,S(P(.082*se,.17*se),g,I,Ae+.085*se,le),Ae+=.17*se,M(I,Ae,le,.066*se,se)}function H(I,B,le,se){let Te=B;S(P(.17*se,.02*se),f,I,Te+.01*se,le),Te+=.02*se,S(w(.16*se,.13*se),f,I,Te+.065*se,le).rotation.y=Math.PI/6,Te+=.13*se,S(w(.14*se,.12*se),f,I,Te+.06*se,le),Te+=.12*se,M(I,Te,le,.075*se,se)}function O(I,B,le,se){S(w(.1*se,.06*se),f,I,B+.03*se,le).rotation.y=Math.PI/6}let W=new C(0,1.4,0),ie=1.4,J=20,ue=2.8,K=1,ge=1.9,ve=[],Ie=2,Xe=!0,nt=.12,re=2500,oe=new Ui(T,_,re);oe.frustumCulled=!1,oe.renderOrder=4,R.add(oe);let ye=[],pe=new Pt,Ue=[];for(let I=0;I<re;I++)ye.push({a:!1});function Se(){Ue=[];for(let I=re-1;I>=0;I--)ye[I].a=!1,Ue.push(I)}Se();let Oe=9.81,Ye=101325,ee=98066.5,fe=.6,L=.073,N={Q:0,db:0,f:0,u:0,dPe:0,s:.09,depth:0,Ph:0,Pg:0,rho:1280,dispScale:1,tRise:0,alive:0,hold:0,acc:[]},U=(I,B)=>Math.sqrt(2*L/(B*I)+Oe*I/2)*Math.tanh(I/.0015);function ne(){let I=t("sp")*ee,B=t("sg"),le=1e3*B,se=t("sd")*.001,Ae=t("sh2")/100/ue,Pe=(Ie-nt)*Ae,it=le*Oe*Pe,Ke=I-it,ot=0,Lt=0,Gt=0,Wt=0;if(Ke>0){let _n=1.204*(Ye+I)/Ye,oo=Math.PI*se*se/4,E=fe*Math.sqrt(2*Ke/_n);ot=oo*E;let k=Math.PI*se*L/(le*Oe),$=1.378*Math.pow(ot,1.2)/Math.pow(Oe,.6),j=Math.max(k,$);Lt=Math.cbrt(6*j/Math.PI),Gt=ot/j,Wt=U(Lt,le)}Object.assign(N,{Q:ot,db:Lt,f:Gt,u:Wt,dPe:Ke,s:Ae,depth:Pe,Ph:it,Pg:I,rho:le}),N.dispScale=t("sv"),N.tRise=Wt>0?Pe/Wt:0,N.alive=12*Gt*N.tRise;let pn=K*Ae*ge*Ae;N.hold=Wt>0&&pn>0?12*ot/pn/Wt:0,N.acc=ve.map(()=>Gt>0?Math.random()/Gt:0);let yi=[["Supply pressure",(I/ee).toFixed(3)+" kgf/cm\xB2  ("+(I/1e3).toFixed(1)+" kPa)"],["Electrolyte head at orifice ("+(Pe*100).toFixed(1)+" cm)",(it/ee).toFixed(3)+" kgf/cm\xB2"],["Net driving pressure",Ke>0?(Ke/ee).toFixed(3)+" kgf/cm\xB2":"no flow (head exceeds supply)"],["Air flow per orifice",Ke>0?(ot*1e6).toFixed(2)+" mL/s":"0"],["Total air flow (12 orifices)",Ke>0?(12*ot*6e4).toFixed(2)+" L/min":"0"],["Bubble diameter",Ke>0?(Lt*1e3).toFixed(2)+" mm":"-"],["Bubbles per second, per orifice",Ke>0?Gt.toFixed(0)+" Hz":"-"],["Bubble rise speed",Ke>0?(Wt*100).toFixed(1)+" cm/s":"-"],["Time to reach surface",Ke>0?N.tRise.toFixed(2)+" s":"-"],["Bubbles in liquid at once",Ke>0?Math.round(N.alive)+(N.alive>re?" (display capped at "+re+")":""):"-"],["Gas hold-up (volume fraction)",Ke>0?(N.hold*100).toFixed(2)+" %":"-"]];e("ro").innerHTML=yi.map(_n=>"<span>"+_n[0]+"</span><span>"+_n[1]+"</span>").join("");for(let[_n,,,,,,oo]of Cp)e("v"+_n).textContent=t(_n).toFixed(oo)}function X(I,B){if(!Ue.length)return;let le=Ue.pop(),se=ye[le],Te=ve[I],Ae=N.db*(.88+.24*Math.random());se.a=!0,se.d=Ae,se.u=U(Ae,N.rho),se.x0=Te.x+(Math.random()-.5)*.003/N.s,se.z0=Te.z+(Math.random()-.5)*.003/N.s,se.vx=(Math.random()-.5)*.012/N.s,se.vz=(Math.random()-.5)*.012/N.s,se.y=nt+B,se.t=0,se.ph=Math.random()*6.28}function Y(I){pe.position.set(0,-50,0),pe.scale.set(0,0,0),pe.updateMatrix(),oe.setMatrixAt(I,pe.matrix)}function ae(I){if(N.f>0){let Ae=1/N.f;for(let Pe=0;Pe<ve.length;Pe++)for(N.acc[Pe]+=I;N.acc[Pe]>=Ae;)N.acc[Pe]-=Ae,X(Pe,N.acc[Pe]*N.u/N.s)}let B=N.s,le=Ye+N.rho*Oe*N.depth,se=K*.47,Te=ge*.47;for(let Ae=0;Ae<re;Ae++){let Pe=ye[Ae];if(!Pe.a){Y(Ae);continue}if(Pe.y+=Pe.u/B*I,Pe.t+=I,Pe.y>=Ie){Pe.a=!1,Ue.push(Ae),Y(Ae);continue}let it=Pe.d/B,Ke=.4*it,ot=Pe.x0+Pe.vx*Pe.t+Ke*Math.sin(6.283*7*Pe.t+Pe.ph),Lt=Pe.z0+Pe.vz*Pe.t+Ke*Math.cos(6.283*6*Pe.t+Pe.ph);ot=Math.max(-se,Math.min(se,ot)),Lt=Math.max(-Te,Math.min(Te,Lt));let Gt=Ye+N.rho*Oe*(Ie-Pe.y)*B,Wt=Math.cbrt(le/Gt),pn=it/2*Wt*N.dispScale,yi=Pe.d>.002?.86:1;pe.position.set(ot,Pe.y,Lt),pe.scale.set(pn,pn*yi,pn),pe.updateMatrix(),oe.setMatrixAt(Ae,pe.matrix)}oe.instanceMatrix.needsUpdate=!0}function A(){if(Se(),N.f<=0){ae(.001);return}let I=Math.min(150,Math.ceil((N.tRise+.3)/.02));for(let B=0;B<I;B++)ae(.02)}function b(I,B,le){for(;v.children.length;)v.children.pop().geometry?.dispose();ue=le,K=B,ge=I,Ie=le*.86;let se=S(new rt(B,le,I),p,0,le/2,0,!0);se.renderOrder=3;let Te=new Bn(new hs(new rt(B,le,I)),new In({color:11048282}));Te.position.y=le/2,v.add(Te);let Ae=S(new rt(B*.96,Ie-.06,I*.96),y,0,.06+(Ie-.06)/2,0,!0);Ae.renderOrder=2,S(new rt(B*1.02,.06,I*1.02),u(15260064,.7,0),0,le-.03,0),S(new rt(B*1.02,.06,I*1.02),h,0,.03,0),ve=[];let Pe=le*.6,it=.2;for(let ot=0;ot<2;ot++)for(let Lt=0;Lt<6;Lt++){let Gt=(.1+.16*Lt-.5)*I,Wt=(ot?.26:-.26)*B;S(new rt(.2*B,Pe,.035),m,Wt,it+Pe/2,Gt);let pn=le-.06-(it+Pe);S(P(.03*B,pn,16),g,Wt,it+Pe+pn/2,Gt),S(P(.04*B,.05,20),x,Wt,.085,Gt),ve.push({x:Wt,z:Gt})}let Ke=Pp({W:B,L:I});Ke.group.position.y=le,v.add(Ke.group),Lp(Ke,B,le),G={...Ke.vent,y:Ke.vent.y+le},J=Math.max(I,le,B)*6.9}let G=null,q=Up();s.add(q.points);function Q(I){let B=12*N.Q*6e4,le=G&&Xe&&N.f>0?Math.min(1,.35+B/1.2):0;q.update(I,le,G,o.domElement.height/(2*Math.tan(r.fov*Math.PI/360)),!0)}let Z=3.927,Me=1.08,xe=20,_e=Z,Ze=Me,de=xe,Ce=!1,ke=!1,We=1;function Ne(I,B,le,se){_e=I,Ze=B,Ce=!1,ke=le,We=se,de=J*se,ie=le?ue:ue/2,e("rb").textContent="Auto-rotate: off"}let ht={drawing:[3.927,1.08,!1,1],top:[3.927,1.08,!0,.42],front:[Math.PI,Math.PI/2,!1,1],side:[Math.PI/2,Math.PI/2,!1,.6]};i.querySelectorAll("[data-view]").forEach(I=>I.onclick=()=>Ne(...ht[I.dataset.view])),e("rb").onclick=()=>{Ce=!Ce,e("rb").textContent="Auto-rotate: "+(Ce?"on":"off")},e("bb").onclick=()=>{Xe=!Xe,R.visible=Xe,e("bb").textContent="Bubbles: "+(Xe?"on":"off")};function Qe(){b(t("sl"),t("sw"),t("sh")),ne(),A(),de=J*We,ie=ke?ue:ue/2}function Mt(){ne(),A()}["sl","sw","sh"].forEach(I=>e(I).addEventListener("input",Qe)),["sp","sd","sg","sh2"].forEach(I=>e(I).addEventListener("input",Mt)),e("sv").addEventListener("input",()=>{N.dispScale=t("sv"),e("vsv").textContent=N.dispScale.toFixed(1)}),e("so").addEventListener("input",()=>{let I=t("so");p.opacity=I,y.opacity=.12+I*1,e("vso").textContent=I.toFixed(2)}),Qe(),xe=de,W.y=ie;let F=!1,we=0,te=0,he=0,Ee={};n.addEventListener("pointerdown",I=>{F=!0,we=I.clientX,te=I.clientY,Ee[I.pointerId]=I,n.setPointerCapture(I.pointerId),n.style.cursor="grabbing"}),n.addEventListener("pointerup",I=>{F=!1,delete Ee[I.pointerId],he=0,n.style.cursor="grab"}),n.addEventListener("pointermove",I=>{Ee[I.pointerId]=I;let B=Object.keys(Ee);if(B.length===2){let le=Ee[B[0]],se=Ee[B[1]],Te=Math.hypot(le.clientX-se.clientX,le.clientY-se.clientY);he&&(de=Math.max(J*.15,Math.min(J*2,de*he/Te))),he=Te;return}F&&(_e-=(I.clientX-we)*.008,Ze=Math.max(.05,Math.min(Math.PI-.05,Ze-(I.clientY-te)*.008)),we=I.clientX,te=I.clientY,Ce=!1)}),n.addEventListener("wheel",I=>{I.preventDefault(),de=Math.max(J*.15,Math.min(J*2,de*(1+I.deltaY*.001)))},{passive:!1});function Le(){let I=n.clientWidth||680,B=n.clientHeight||520;r.aspect=I/B,r.updateProjectionMatrix(),o.setSize(I,B)}window.addEventListener("resize",Le);let $e=performance.now(),Rt=0;function zt(){Rt=requestAnimationFrame(zt);let I=performance.now(),B=Math.min(.05,(I-$e)/1e3);$e=I,Ce&&(_e+=.006),Xe&&ae(B),Q(B),Z+=(_e-Z)*.12,Me+=(Ze-Me)*.12,xe+=(de-xe)*.12,W.y+=(ie-W.y)*.12,r.position.set(W.x+xe*Math.sin(Me)*Math.cos(Z),W.y+xe*Math.cos(Me),W.z+xe*Math.sin(Me)*Math.sin(Z)),r.lookAt(W),o.render(s,r)}return{resize:Le,physChange:Mt,start(){Rt||($e=performance.now(),zt())},stop(){cancelAnimationFrame(Rt),Rt=0}}}function Su(i,e){if(e===pp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Zo||e===Ul){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Zo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Wr=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=gs.extractUrlBase(e);o=gs.resolveURL(c,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Go(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(d){t(d),r.manager.itemEnd(e)},a)}catch(d){a(d)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===zp){try{o[dt.KHR_BINARY_GLTF]=new qu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Qu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){let u=r.extensionsUsed[d],h=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:o[u]=new Cu;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Yu(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[u]=new Zu;break;case dt.KHR_MESH_QUANTIZATION:o[u]=new Ku;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Db(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ru=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,d=new Re(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],un);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new si(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Pl(d),c.distance=u;break;case"spot":c=new Il(d),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Cu=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return gt}extendParams(e,t,n){let s=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],un),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(s)}},Iu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Pu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(a,a)}return Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Du=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],un)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,wt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],un),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Bu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],un),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,wt)),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Vu=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gu=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wu=class{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,d=s.count,u=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,u,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(d*u);return o.decodeGltfBuffer(new Uint8Array(f),d,u,h,s.mode,s.filter),f})})}else return null}},Xu=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Xn.TRIANGLES&&c.mode!==Xn.TRIANGLE_STRIP&&c.mode!==Xn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let d=c.pop(),u=d.isGroup?d.children:[d],h=c[0].count,f=[];for(let g of u){let x=new Je,m=new C,p=new ln,y=new C(1,1,1),_=new Ui(g.geometry,g.material,h);for(let v=0;v<h;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),_.setMatrixAt(v,x.compose(m,p,y));for(let v in l)if(v==="_COLOR_0"){let R=l[v];_.instanceColor=new Os(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Pt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}},zp="glTF",Jo=12,Op={JSON:1313821514,BIN:5130562},qu=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Jo,r=new DataView(e,Jo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Op.JSON){let c=new Uint8Array(e,Jo+o,a);this.content=n.decode(c)}else if(l===Op.BIN){let c=Jo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let d in o){let u=$u[d]||d.toLowerCase();a[u]=o[d]}for(let d in e.attributes){let u=$u[d]||d.toLowerCase();if(o[d]!==void 0){let h=n.accessors[e.attributes[d]],f=Gr[h.componentType];c[u]=f.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(u,h){s.decodeDracoFile(d,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},a,c,un,h)})})}},Zu=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ku=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Vl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=s-t,u=(n-t)/d,h=u*u,f=h*u,g=e*c,x=g-c,m=-2*f+3*h,p=f-h,y=1-m,_=p-h+u;for(let v=0;v!==a;v++){let R=o[x+v+a],T=o[x+v+l]*d,S=o[g+v+a],P=o[g+v]*d;r[v]=y*R+_*T+m*S+p*P}return r}},Nb=new ln,Ju=class extends Vl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Nb.fromArray(r).normalize().toArray(r),r}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fp={9728:an,9729:Mn,9984:cu,9985:wo,9986:_r,9987:li},Bp={33071:Ii,33648:Co,10497:hi},Tu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$u={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ub={CUBICSPLINE:void 0,LINEAR:Dr,STEP:Lr},Eu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ob(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new mt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),i.DefaultMaterial}function ks(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Fb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,d=e.length;c<d;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){let u=e[c];if(n){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(h)}if(s){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let d=c[0],u=c[1],h=c[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Bb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function kb(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Au(t.attributes):e=i.indices+":"+Au(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Au(i.targets[n]);return e}function Au(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ju(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Hb=new Je,Qu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Db,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Cl(this.options.manager):this.textureLoader=new Ll(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Go(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ks(r,a,s),Vi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,d]of o.children.entries())r(d,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Tu[s.type],a=Gr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ut(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Tu[s.type],c=Gr[s.componentType],d=c.BYTES_PER_ELEMENT,u=d*l,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(h/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(y);_||(x=new c(a,p*f,s.count*f/d),_=new Fr(x,f/d),t.cache.add(y,_)),m=new Us(_,l,h%f/d,g)}else a===null?x=new c(s.count*l):x=new c(a,h,s.count*l),m=new ut(x,l,g);if(s.sparse!==void 0){let p=Tu.SCALAR,y=Gr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,R=new y(o[1],_,s.sparse.count*p),T=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,P=R.length;S<P;S++){let w=R[S];if(m.setX(w,T[S*l]),l>=2&&m.setY(w,T[S*l+1]),l>=3&&m.setZ(w,T[S*l+2]),l>=4&&m.setW(w,T[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return d.magFilter=Fp[h.magFilter]||Mn,d.minFilter=Fp[h.minFilter]||li,d.wrapS=Bp[h.wrapS]||hi,d.wrapT=Bp[h.wrapT]||hi,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==an&&d.minFilter!==Mn,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let d=Promise.resolve(l).then(function(u){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let m=new tn(x);m.needsUpdate=!0,h(m)}),t.load(gs.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Vi(u,o),u.userData.mimeType=o.mimeType||zb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Uo,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new In,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return mt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let u=s[dt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],un),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,wt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Yt);let d=r.alphaMode||Eu.OPAQUE;if(d===Eu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===Eu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==gt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ce(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==gt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==gt){let u=r.emissiveFactor;a.emissive=new Re().setRGB(u[0],u[1],u[2],un)}return r.emissiveTexture!==void 0&&o!==gt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,wt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ks(s,u,r),u})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return kp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],d=kb(c),u=s[d];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=kp(new pt,c,t),s[d]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let d=o[l].material===void 0?Ob(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),d=l[l.length-1],u=[];for(let f=0,g=d.length;f<g;f++){let x=d[f],m=o[f],p,y=c[f];if(m.mode===Xn.TRIANGLES||m.mode===Xn.TRIANGLE_STRIP||m.mode===Xn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ul(x,y):new me(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Xn.TRIANGLE_STRIP?p.geometry=Su(p.geometry,Ul):m.mode===Xn.TRIANGLE_FAN&&(p.geometry=Su(p.geometry,Zo));else if(m.mode===Xn.LINES)p=new Bn(x,y);else if(m.mode===Xn.LINE_STRIP)p=new Oi(x,y);else if(m.mode===Xn.LINE_LOOP)p=new gl(x,y);else if(m.mode===Xn.POINTS)p=new kn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Bb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Vi(p,r),m.extensions&&ks(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ks(s,u[0],r),u[0];let h=new st;r.extensions&&ks(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(Fl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new os(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,d=o.length;c<d;c++){let u=o[c];if(u){a.push(u);let h=new Je;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new fl(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let u=0,h=s.channels.length;u<h;u++){let f=s.channels[u],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),d.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(u){let h=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,_=h.length;y<_;y++){let v=h[y],R=f[y],T=g[y],S=x[y],P=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let w=n._createAnimationTracks(v,R,T,S,P);if(w)for(let M=0;M<w.length;M++)p.push(w[M])}return new Rl(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,d=a.length;c<d;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let d=c[0],u=c[1],h=c[2];h!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(h,Hb)});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(r.isBone===!0?d=new No:c.length>1?d=new st:c.length===1?d=c[0]:d=new Pt,d!==c[0])for(let u=0,h=c.length;u<h;u++)d.add(c[u]);if(r.name&&(d.userData.name=r.name,d.name=o),Vi(d,r),r.extensions&&ks(n,d,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),d.applyMatrix4(u)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return s.associations.has(d)||s.associations.set(d,{}),s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new st;n.name&&(r.name=s.createUniqueName(n.name)),Vi(r,n),n.extensions&&ks(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,u=l.length;d<u;d++)r.add(l[d]);let c=d=>{let u=new Map;for(let[h,f]of s.associations)(h instanceof cn||h instanceof tn)&&u.set(h,f);return d.traverse(h=>{let f=s.associations.get(h);f!=null&&u.set(h,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];xs[r.path]===xs.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(xs[r.path]){case xs.weights:c=Bi;break;case xs.rotation:c=ki;break;case xs.position:case xs.scale:c=zi;break;default:switch(n.itemSize){case 1:c=Bi;break;case 2:case 3:default:c=zi;break}break}let d=s.interpolation!==void 0?Ub[s.interpolation]:Dr,u=this._getArrayFromAccessor(n);for(let h=0,f=l.length;h<f;h++){let g=new c(l[h]+"."+xs[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ju(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ki?Ju:Vl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Vb(i,e,t){let n=e.attributes,s=new xn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){let d=ju(Gr[a.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,l=new C;for(let c=0,d=r.length;c<d;c++){let u=r[c];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let x=ju(Gr[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Cn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function kp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=$u[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ft.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Vi(i,e),Vb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Fb(i,e.targets,t):i})}var Gb=!0;function Wb(i){let e=null;i.traverse(s=>{if(!s.isMesh)return;let r=s.name||"",o=[].concat(s.material)[0];!e&&o?.name==="Cream enamel"&&(e=o),(/cut face/i.test(r)||/cut face/i.test(o?.name||"")||/^Motor[_ |]*Dark[_ ]cavity/i.test(r))&&(s.visible=!1)}),e||(e=new mt({color:"#e8e2c4",roughness:.6}));let t=new st;t.name="Closed motor covers";let n=(s,r,o,a,l)=>{let c=new me(s,e);c.position.set(r,o,a),l&&(c.rotation.z=l),c.castShadow=c.receiveShadow=!0,t.add(c)};return n(new vt(.177,.177,.2,64),-.282,.345,0,Math.PI/2),n(new rt(.2,.322,.307),-.521,.315,-.0025),n(new rt(.242,.242,.097),-.25,.255,.1825),n(new vt(.171,.171,.088,64),-.094,.345,0,Math.PI/2),i.add(t),i}var Xb=null,Gl=()=>Xb||(Xb=new Promise((i,e)=>new Wr().load("assets/blower_assembly.glb",t=>i(Gb?Wb(t.scene):t.scene),void 0,e))),$o=4,ed=1.4,td=3;var qb=null,Hp=()=>qb||(qb=new Promise((i,e)=>new Wr().load("assets/pump_set.glb",t=>i(t.scene),void 0,e))),Vp=6;var Yb=`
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
@media(max-width:560px){#blower-detail .bl-hint{display:none}}`;{let i=document.createElement("style");i.textContent=Yb,document.head.append(i)}var St,mi;function Gp(i){St||Zb(),St.querySelector("h2").textContent=i.title+" \u2014 3D view",St.querySelector("h3").textContent=i.title,mi.source=i,mi.show(i.kind||"blower"),mi.sync(),St.showModal(),mi.resize(),mi.start()}function Zb(){St=document.createElement("dialog"),St.id="blower-detail",St.innerHTML=`<div class="bl-head"><h2></h2><div class="bl-views" role="group" aria-label="View"><button type="button" data-v="top" aria-pressed="true">Top</button><button type="button" data-v="iso" aria-pressed="false">3D</button><button type="button" data-v="side" aria-pressed="false">Side</button><button id="bl-close">Close \xD7</button></div></div>
<div class="bl-stage"><div class="bl-panel"><h3></h3><div class="bl-sub"></div>
<button id="bl-power" type="button" aria-pressed="false"><span class="bl-led"></span><span id="bl-power-label">Power OFF</span></button>
<div class="bl-row"><label for="bl-speed">Speed</label><input id="bl-speed" type="range" min="20" max="100" value="100"><span id="bl-speed-val">100%</span></div>
<div class="bl-status"><span id="bl-what">Fan</span><b id="bl-state">Stopped</b></div><div class="bl-status"><span id="bl-qname">Airflow</span><b id="bl-flow">0 m\xB3/h</b></div><div class="bl-meter"><div id="bl-bar"></div></div>
<label class="bl-check"><input id="bl-air" type="checkbox" checked> Show air</label><div class="bl-warn" id="bl-warn" role="alert"></div></div>
<div class="bl-hint"></div></div>`,document.body.append(St);let i=St.querySelector(".bl-stage"),e=new ls({antialias:!0});e.setPixelRatio(Math.min(devicePixelRatio,2)),e.toneMapping=qo,e.shadowMap.enabled=!0,e.shadowMap.type=Xo,i.prepend(e.domElement);let t=new ui;t.background=new Re(15265264);{let N=new ui,U=new as(e),ne=new gt({color:new Re(5,5,5),side:Yt});N.background=new Re(10134699);for(let[X,Y,ae,A]of[[6,1,0,-2],[1,6,-2.5,0],[6,.6,0,3],[.6,6,3,0]]){let b=new me(new hn(X,Y),ne);b.rotation.x=Math.PI/2,b.position.set(ae,4,A),N.add(b)}t.environment=U.fromScene(N,.04).texture,U.dispose()}let n=new qt(35,1,.01,50),s=new C(-.15,.38,-.05),r={r:2.2,th:.6,ph:1.05},o=()=>{n.position.set(s.x+r.r*Math.sin(r.ph)*Math.cos(r.th),s.y+r.r*Math.cos(r.ph),s.z+r.r*Math.sin(r.ph)*Math.sin(r.th)),n.lookAt(s)};o();let a={top:{th:Math.PI/2,ph:.02},iso:{th:.6,ph:1.05},side:{th:Math.PI/2,ph:Math.PI*.49}},l=null,c=N=>St.querySelectorAll(".bl-views [data-v]").forEach(U=>U.setAttribute("aria-pressed",String(U.dataset.v===N))),d=(N,U)=>{l=a[N],c(N),U?(r.th=l.th,r.ph=l.ph,l=null,o()):u()},u=()=>{if(!l)return;let N=.16;r.th+=(l.th-r.th)*N,r.ph+=(l.ph-r.ph)*N,o(),Math.abs(l.th-r.th)+Math.abs(l.ph-r.ph)<.002?(r.th=l.th,r.ph=l.ph,o(),l=null):requestAnimationFrame(u)};St.querySelectorAll(".bl-views [data-v]").forEach(N=>N.onclick=()=>d(N.dataset.v)),t.add(new ms(16777215,12108488,.6));let h=new si(16777215,1.6);h.position.set(1.5,3,2),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:.5,far:8}),h.shadow.bias=-4e-4,t.add(h);let f=new me(new fi(4,64),new kr({opacity:.18}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,t.add(f);let g=new Dl(4,40,12831954,14081505);g.position.y=5e-4,t.add(g);let x=new Map,m=0,p=e.domElement;p.addEventListener("pointerdown",N=>{p.setPointerCapture(N.pointerId),x.set(N.pointerId,[N.clientX,N.clientY])}),p.addEventListener("pointermove",N=>{if(!x.has(N.pointerId))return;let[U,ne]=x.get(N.pointerId);if(x.set(N.pointerId,[N.clientX,N.clientY]),x.size===1)r.th+=(N.clientX-U)*.008,r.ph=Math.min(Math.PI*.495,Math.max(.02,r.ph-(N.clientY-ne)*.006)),l=null,c("");else{let[X,Y]=[...x.values()],ae=Math.hypot(X[0]-Y[0],X[1]-Y[1]);m&&(r.r=Math.min(6,Math.max(.6,r.r*m/ae))),m=ae}o()});let y=N=>{x.delete(N.pointerId),m=0};p.addEventListener("pointerup",y),p.addEventListener("pointercancel",y),p.addEventListener("wheel",N=>{N.preventDefault(),r.r=Math.min(6,Math.max(.6,r.r*Math.exp(N.deltaY*.001))),o()},{passive:!1});let _={x0:.025,x1:.155,z0:-.39,z1:-.14,y:.722},v=new C(.2,.345,0),R=null,T="blower",S=$o,P={},w={blower:{load:Gl,rotor:"Rotor",rate:$o,target:[-.15,.38,-.05],r:2.2,sub:"P-31 blower \xB7 3D model \xB7 drag to turn, pinch or scroll to zoom",what:"Fan",q:"Airflow",hint:"Power and Speed run this blower on the circuit"},gauge:{load:()=>Promise.resolve(O()),rotor:"Needle",rate:0,target:[0,.06,.05],r:1.5,sub:"Pressure gauge (PG) \xB7 0\u20134 kg/cm\xB2 \xB7 drag to turn, pinch or scroll to zoom",what:"Gauge",q:"Pressure",hint:"Reads the live pressure at this tapping on the circuit"},pump:{load:Hp,rotor:"Shaft",rate:Vp,target:[-.1,.25,0],r:2.4,sub:"Cooling-water pump set \xB7 Blender model \xB7 drag to turn, pinch or scroll to zoom",what:"Pump",q:"Water flow",hint:"Power and Speed run this pump on the circuit"}},M=null,D=null;function H(N){let U=Math.round(N*100);if(U===D)return;D=U;let{c:ne,tex:X}=M,Y=ne.getContext("2d");Y.clearRect(0,0,512,512),Y.save(),Y.translate(256,256),Y.scale(2,2),Y.fillStyle="#f8fbf5",Y.beginPath(),Y.arc(0,0,126,0,7),Y.fill(),Y.strokeStyle="#1f3a33",Y.lineWidth=4,Y.beginPath(),Y.arc(0,0,121,0,7),Y.stroke(),Y.lineWidth=9,Y.strokeStyle="#d9534f",Y.beginPath(),Y.arc(0,0,106,(135+3.5/4*270)*Math.PI/180,405*Math.PI/180),Y.stroke(),Y.fillStyle=Y.strokeStyle="#1f3a33",Y.textAlign="center",Y.textBaseline="middle";for(let ae=0;ae<=40;ae++){let A=(135+ae*6.75)*Math.PI/180,b=ae%10===0,G=ae%5===0,q=b?90:G?96:101;Y.lineWidth=b?3.6:G?2.4:1.2,Y.beginPath(),Y.moveTo(Math.cos(A)*112,Math.sin(A)*112),Y.lineTo(Math.cos(A)*q,Math.sin(A)*q),Y.stroke(),G&&(Y.font=(b?"bold 19px":"14px")+" Arial",Y.fillText((ae/10).toFixed(b?0:1),Math.cos(A)*74,Math.sin(A)*74))}Y.font="bold 15px Arial",Y.fillText("kg/cm\xB2",0,32),Y.font="bold 13px Georgia",Y.fillText("PG",0,-36),Y.fillStyle="#f4f7f6",Y.lineWidth=1.5,Y.beginPath(),Y.roundRect(-38,50,76,28,6),Y.fill(),Y.stroke(),Y.fillStyle="#14302a",Y.font="bold 19px Arial",Y.fillText(N.toFixed(2),0,65),Y.restore(),X.needsUpdate=!0}function O(){let N=new st,U=.3,ne=.11,X=.07,Y=new mt({color:"#e9eef1",metalness:.95,roughness:.14}),ae=new mt({color:"#c9a24a",metalness:.9,roughness:.3}),A=new me(new vt(U,U,ne,96),Y);A.position.y=X,N.add(A);let b=new me(new vt(U*.92,U*.92,.03,64),Y);b.position.y=X-ne/2-.012,N.add(b);let G=new me(new Hn(U,.022,20,96),Y);G.rotation.x=Math.PI/2,G.position.y=X+ne/2,N.add(G);let q=document.createElement("canvas");q.width=q.height=512;let Q=new Sn(q);Q.colorSpace=wt,Q.anisotropy=8,M={c:q,tex:Q},D=null,H(0);let Z=new me(new fi(U-.012,96),new gt({map:Q,toneMapped:!1}));Z.rotation.x=-Math.PI/2,Z.position.y=X+ne/2+.001,N.add(Z);let Me=new mt({color:"#1f3a33",roughness:.4}),xe=new st;xe.name="Needle",xe.position.y=X+ne/2+.008,N.add(xe);let _e=new me(new rt(.25,.006,.012),Me);_e.position.x=.085,xe.add(_e);let Ze=new me(new Sl(.008,.04,12),Me);Ze.rotation.z=-Math.PI/2,Ze.position.x=.225,xe.add(Ze);let de=new me(new vt(.02,.02,.014,24),Me);de.position.y=X+ne/2+.008,N.add(de);let Ce=new me(new fi(U-.005,64),new Bt({color:"#ffffff",transparent:!0,opacity:.12,roughness:0,clearcoat:1,depthWrite:!1}));Ce.rotation.x=-Math.PI/2,Ce.position.y=X+ne/2+.02,N.add(Ce);let ke=new me(new vt(.035,.035,.1,24),ae);ke.rotation.x=Math.PI/2,ke.position.set(0,X,U+.045),N.add(ke);let We=new me(new vt(.055,.055,.05,6),ae);We.rotation.x=Math.PI/2,We.position.set(0,X,U+.11),N.add(We);let Ne=new me(new vt(.028,.028,.08,20),ae);return Ne.rotation.x=Math.PI/2,Ne.position.set(0,X,U+.17),N.add(Ne),N}function W(N){let U=document.createElement("canvas");U.width=U.height=128;let ne=U.getContext("2d"),X=ne.createRadialGradient(64,64,4,64,64,64);X.addColorStop(0,"#05080a"),X.addColorStop(.55,"#141b20"),X.addColorStop(.86,"#3d4a52"),X.addColorStop(.93,"#9aa6ad"),X.addColorStop(1,"#c9d1d6"),ne.fillStyle=X,ne.beginPath(),ne.arc(64,64,64,0,7),ne.fill();let Y=new Sn(U);Y.colorSpace=wt;let ae=new gt({map:Y,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});for(let[A,b,G,q,Q]of[[.3,.607,.124,.05,"y"],[.526,.235,0,.056,"x"]]){let Z=new me(new fi(q,48),ae);Z.position.set(A,b,G),Q==="y"?Z.rotation.x=-Math.PI/2:Z.rotation.y=Math.PI/2,Z.name="Open_Port",N.add(Z)}}function ie(N){T=N;let U=w[N];S=U.rate,St.querySelector(".bl-sub").textContent=U.sub,St.querySelector("#bl-what").textContent=U.what,St.querySelector("#bl-qname").textContent=U.q,St.querySelector(".bl-hint").textContent=U.hint,St.querySelector(".bl-check").style.display=N==="blower"?"":"none";for(let X of["#bl-power",".bl-row","#bl-warn"])St.querySelector(X).style.display=N==="gauge"?"none":"";ue.points.visible=K.points.visible=N==="blower"&&St.querySelector("#bl-air").checked,s.set(...U.target),r.r=U.r,d("top",!0);for(let X of Object.values(P))X.visible=!1;R=null;let ne=X=>{X.visible=!0,R=X.getObjectByName(U.rotor)};P[N]?ne(P[N]):U.load().then(X=>{let Y=X.clone(!0);if(Y.traverse(ae=>{ae.isMesh&&(ae.castShadow=!0,ae.receiveShadow=!0)}),N==="blower"){let ae=Y.getObjectByName("Air_Outlet");ae&&(_.y=ae.position.y);let A=Y.getObjectByName("Air_Inlet");A&&v.copy(A.position)}else N==="pump"&&(Y.position.y=.075,W(Y));t.add(Y),P[N]=Y,Y.visible=!1,T===N&&ne(Y)})}function J(N,U){let ne=new pt,X=new Float32Array(N*3),Y=new Float32Array(N),ae=new Float32Array(N);ne.setAttribute("position",new ut(X,3).setUsage(Gn)),ne.setAttribute("aAlpha",new ut(Y,1).setUsage(Gn)),ne.setAttribute("aSize",new ut(ae,1).setUsage(Gn));let A=new Zt({uniforms:{uColor:{value:new Re(U)},uScale:{value:1}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vAlpha;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=aSize*uScale/-mv.z;gl_Position=projectionMatrix*mv;vAlpha=aAlpha;}",fragmentShader:"uniform vec3 uColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-0.5);if(d>0.5)discard;gl_FragColor=vec4(uColor,smoothstep(0.5,0.0,d)*vAlpha);}",transparent:!0,depthWrite:!1}),b=new kn(ne,A);return b.frustumCulled=!1,t.add(b),{count:N,points:b,mat:A,pos:X,alpha:Y,size:ae,vel:new Float32Array(N*3),age:new Float32Array(N).fill(1e9),life:new Float32Array(N).fill(1),next:0,carry:0}}let ue=Object.assign(J(2600,6132674),{alpha0:.24,size0:.05}),K=Object.assign(J(1200,8038092),{alpha0:0,size0:.02}),ge=(N,U)=>N+Math.random()*(U-N);function ve(N,U){let ne=N.next;N.next=(N.next+1)%N.count,N.age[ne]=0,U(ne,N.pos,N.vel,N.life),N.alpha[ne]=N.alpha0,N.size[ne]=N.size0}function Ie(N,U,ne,X){for(N.carry+=U*ne;N.carry>=1;)ve(N,X),N.carry-=1}let Xe=N=>(U,ne,X,Y)=>{ne[U*3]=ge(_.x0,_.x1),ne[U*3+1]=_.y+.005,ne[U*3+2]=ge(_.z0,_.z1);let ae=(_.z0+_.z1)/2,A=(_.x0+_.x1)/2;X[U*3]=(ne[U*3]-A)*1.6*N+ge(-.05,.05),X[U*3+1]=ge(1.5,2.3)*N,X[U*3+2]=(ne[U*3+2]-ae)*1.2*N-.18*N+ge(-.05,.05),Y[U]=ge(.9,1.5)},nt=()=>(N,U,ne,X)=>{let Y=Math.sqrt(Math.random())*.2,ae=Math.random()*Math.PI*2;U[N*3]=v.x+ge(.2,.45),U[N*3+1]=v.y+Y*Math.sin(ae),U[N*3+2]=v.z+Y*Math.cos(ae),ne[N*3]=ne[N*3+1]=ne[N*3+2]=0,X[N]=3};function re(N,U,ne){let{pos:X,vel:Y,age:ae,life:A,alpha:b,size:G}=N;for(let q=0;q<N.count;q++){ae[q]+=U;let Q=ae[q]/A[q];if(Q>=1){b[q]=0;continue}let Z=q*3,Me=.6*Q;Y[Z]+=(Math.sin(X[Z+1]*9+ne*3+q)*Me-Y[Z]*.6)*U,Y[Z+2]+=(Math.cos(X[Z+1]*7-ne*2.5+q*.7)*Me-Y[Z+2]*.4)*U,Y[Z+1]-=Y[Z+1]*.9*U,X[Z]+=Y[Z]*U,X[Z+1]+=Y[Z+1]*U,X[Z+2]+=Y[Z+2]*U,b[q]=.24*Math.pow(1-Q,1.5),G[q]=.05+.08*Q}}let oe=new C;function ye(N,U,ne){let{pos:X,vel:Y,age:ae,life:A,alpha:b,size:G}=N;for(let q=0;q<N.count;q++){if(ae[q]>=A[q]){b[q]=0;continue}ae[q]+=U;let Q=q*3;oe.set(v.x-X[Q],v.y-X[Q+1],v.z-X[Q+2]);let Z=oe.length(),Me=Math.hypot(X[Q+1]-v.y,X[Q+2]-v.z);if(X[Q]<v.x+.01||Z<.02){ae[q]=A[q],b[q]=0;continue}oe.multiplyScalar((.35+.25/(Z+.08))*ne/Z);let xe=-(X[Q+2]-v.z),_e=X[Q+1]-v.y,Ze=.6*ne*Math.max(0,1-Me/.35);Y[Q]+=(oe.x-Y[Q])*3*U,Y[Q+1]+=(oe.y+xe*Ze-Y[Q+1])*3*U,Y[Q+2]+=(oe.z+_e*Ze-Y[Q+2])*3*U,X[Q]+=Y[Q]*U,X[Q+1]+=Y[Q+1]*U,X[Q+2]+=Y[Q+2]*U,b[q]=.18*Math.min(1,ae[q]*2)*Math.min(1,(X[Q]-v.x)/.06),G[q]=.018+.01*Math.min(1,Z)}}let pe=N=>{let U=N.points.geometry;U.attributes.position.needsUpdate=U.attributes.aAlpha.needsUpdate=U.attributes.aSize.needsUpdate=!0};function Ue(){let N=i.clientWidth,U=i.clientHeight;!N||!U||(n.aspect=N/U,n.updateProjectionMatrix(),e.setSize(N,U,!1),ue.mat.uniforms.uScale.value=K.mat.uniforms.uScale.value=U*e.getPixelRatio()/(2*Math.tan(Fl.degToRad(n.fov/2))))}addEventListener("resize",()=>St.open&&Ue());let Se={power:St.querySelector("#bl-power"),label:St.querySelector("#bl-power-label"),speed:St.querySelector("#bl-speed"),speedVal:St.querySelector("#bl-speed-val"),state:St.querySelector("#bl-state"),flow:St.querySelector("#bl-flow"),bar:St.querySelector("#bl-bar"),air:St.querySelector("#bl-air"),warn:St.querySelector("#bl-warn")};Se.power.addEventListener("click",()=>{Se.warn.textContent=mi.source.toggle()||""}),Se.speed.addEventListener("input",()=>{Se.speedVal.textContent=Se.speed.value+"%",mi.source.setSpeed(Se.speed.value/100)}),Se.air.addEventListener("change",()=>{ue.points.visible=K.points.visible=Se.air.checked&&T==="blower"});let Oe=0,Ye=0,ee=0,fe=!1;function L(N){if(!St.open){fe=!1;return}let U=Math.min(.05,Math.max(0,ee?(N-ee)/1e3:.016));ee=N,Ye+=U;let ne=mi.source;if(T==="gauge"){let A=Math.max(0,ne.pressure());H(A),R&&(R.rotation.y=-(135+Math.min(4,A)/4*270)*Math.PI/180),Se.state.textContent=A>.05?"Under pressure":"No pressure",Se.flow.textContent=A.toFixed(2)+" kg/cm\xB2",Se.bar.style.width=Math.min(100,A/4*100).toFixed(1)+"%",e.render(t,n),requestAnimationFrame(L);return}let X=ne.speed(),Y=ne.running();Oe+=X*S*Math.PI*2*U,R&&(R.rotation.x=Oe),re(ue,U,Ye),ye(K,U,Math.max(X,.05)),X>.03&&T==="blower"&&(Ie(ue,1600*X,U,Xe(X)),Ie(K,650*X,U,nt(X))),pe(ue),pe(K),Se.power.classList.toggle("on",Y),Se.power.setAttribute("aria-pressed",String(Y)),Se.label.textContent=Y?"Power ON":"Power OFF",Se.state.textContent=X<.002?"Stopped":Y&&Math.abs(ne.setPoint()-X)<.02?"Running":Y?"Spinning up":"Coasting down";let ae=ne.flow();Se.flow.textContent=Math.round(ae)+" m\xB3/h",Se.bar.style.width=Math.min(100,ae/6).toFixed(1)+"%",e.render(t,n),requestAnimationFrame(L)}St.querySelector("#bl-close").addEventListener("click",()=>St.close()),mi={source:null,resize:Ue,show:ie,sync(){if(T==="gauge")return;let N=Math.round(mi.source.setPoint()*100);Se.speed.value=String(N),Se.speedVal.textContent=N+"%",Se.warn.textContent=""},start(){fe||(fe=!0,ee=0,requestAnimationFrame(L))}}}var Kt={blowerQ:600,galleyQ:300,draughtQ:120,recirc:.3,leak:.1,pitVolume:60,h2Gen:2.4,ductArea:.03,ambient:25,heater:60,perPercent:85,lightOff:70,coolerEff:.88,burnerTau:4,coolerTau:3},nd=2,id=4;function sd(i){let e=i.open,t=i.flap,n=e.v122&&(t.a||t.b),s={},r=(p,y)=>{let _=n&&y&&(e.v114||e.v117);return i.speed[p]>.02&&!_&&(s[p]=!0),_?Kt.blowerQ*i.speed[p]:0},o=r("b1",e.v109),a=r("b2",e.v110),l=e.v134||t.g,c=l?Kt.galleyQ*i.speed.bg:0;i.speed.bg>.02&&!l&&(s.bg=!0);let d=c*(e.v134?t.g?.5:1:0),u=e.v123&&e.v58?Kt.draughtQ*(e.vin?1:.4):0,h=e.v117?(e.v114?Kt.recirc:1)*(o+a):0,f=o+a+d+u,g=!1;if(!e.vin&&f>0){let p=Math.min(1,(h+Kt.leak*f)/f);p<1&&(o*=p,a*=p,d*=p,h*=p,g=!0),f=o+a+d+u}let x=o+a,m=(t.a?1:0)+(t.b?1:0);return{q1:o,q2:a,qm:x,qg:c,qgPit:d,qgRoom:c-d,recirc:h,draught:u,out:f,starved:g,blocked:s,qa:t.a&&m?x/m:0,qb:t.b&&m?x/m:0,header:x+d,toCompt:x-h,inlet:e.vin?Math.max(0,f-h):0,velocity:x/3600/Kt.ductArea}}function Wp(i,e,t,n,s,r={a:!0,b:!0}){let o=x=>.95*Math.min(1,Math.max(0,(x-Kt.lightOff)/40)),a=e.qa+e.qb,l=a>0?(e.qa*o(i.Ta)+e.qb*o(i.Tb))/a:0,c=i.h2*(1-l),d=(s?Kt.h2Gen/Kt.pitVolume*100:0)-(e.out*i.h2-e.recirc*c)/Kt.pitVolume;i.h2=Math.max(0,i.h2+d*t);let u=Kt.ambient,h=x=>1-Math.exp(-n/x),f=(x,m)=>x>0&&m?u+Kt.heater+Kt.perPercent*i.h2:u;i.Ta+=(f(e.qa,r.a)-i.Ta)*h(Kt.burnerTau),i.Tb+=(f(e.qb,r.b)-i.Tb)*h(Kt.burnerTau);let g=a>0?(e.qa*i.Ta+e.qb*i.Tb)/a:u;return i.Tcool+=((a>0?u+(1-Kt.coolerEff)*(g-u):u)-i.Tcool)*h(Kt.coolerTau),i.after=c,i.burnt=l,i}var Wl=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Xp=!1;function Kb(){if(Xp)return;Xp=!0;let i=document.createElement("style");i.textContent=`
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
@media(prefers-reduced-motion:reduce){.vm,.vm *{animation:none!important;transition:none!important}}`,document.head.append(i)}function qp({name:i,label:e="",modes:t,onOpen:n,list:s=!1,header:r=document.querySelector("header")}){let o=new URLSearchParams(location.search).get("mode");if(o&&t[o])return history.replaceState(null,"",location.pathname),setTimeout(()=>n(Number(o))),{close(){}};Kb();let a=Object.keys(t).map(Number),l=document.createElement("div");l.className="vm",l.setAttribute("role","dialog"),l.setAttribute("aria-labelledby",i?"vm-name":"vm-ask"),l.innerHTML=`<div class="vm-in">
      ${e?`<p class="vm-label">${Wl(e)}</p>`:""}
      ${i?`<h2 id="vm-name" class="vm-name"><span><span>${Wl(i)}</span></span></h2>`:""}
      <p class="vm-ask" id="vm-ask">Choose a mode</p>
      <ol class="vm-grid${s?" list":""}">${a.map(h=>`<li><button type="button" class="vm-btn${t[h].urgent?" urgent":""}" data-m="${h}">
        <span class="vm-k">${h}</span><b>${Wl(t[h].name)}</b>${t[h].kind?`<small>${Wl(t[h].kind)}</small>`:""}</button></li>`).join("")}</ol>
    </div>`,document.body.append(l),document.body.classList.add("vm-on");let c=()=>l.style.setProperty("--vm-top",(r?.getBoundingClientRect().height||0)+"px");c(),addEventListener("resize",c);let d=!1,u=()=>{d||(d=!0,removeEventListener("resize",c),l.classList.add("out"),document.body.classList.remove("vm-on"),setTimeout(()=>l.remove(),400))};return l.querySelectorAll(".vm-btn").forEach(h=>h.onclick=()=>{d||(n(+h.dataset.m),u())}),{close:u}}var Jb=`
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
#cherry .ch-vocals{display:flex;gap:6px;margin:10px 16px 0}
#cherry .ch-vocals button{flex:1;min-height:38px;border:1px solid #ccd7e6;border-radius:10px;background:#fff;color:#29476b;font:600 14px system-ui;cursor:pointer}
#cherry .ch-vocals button[aria-pressed="true"]{background:#103565;color:#fff;border-color:#103565}
#cherry .ch-vocals button[aria-pressed="true"]::before{content:"\u2713 ";color:#ffdb78}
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
@media(prefers-reduced-motion:reduce){#cherry *,#cherry{animation:none!important;transition:none!important}}`,jo={on:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',off:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>',close:'<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',why:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',again:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',hear:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M9 5v14"/><path d="M15 5v14"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="m7 4 13 8-13 8z"/></svg>',stop:'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'},Pn=i=>new Promise(e=>setTimeout(e,i)),Yp=i=>String(i).replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e]),Kp=/[✓✗⚠👆▶■⏸🍒🎓🎬]️?\s*/gu,rd=i=>String(i||"").replace(Kp,"").replace(/[ \t]+\n/g,`
`).trim(),$b=/^(?:Mode (\d+)\s*·\s*)?Step (\d+)(?: of (\d+))?\s*·\s*/i;function zs(i){let e=rd(i),t=$b.exec(e);return t?{text:e.slice(t[0].length),mode:t[1],step:+t[2],total:t[3]?+t[3]:0}:{text:e}}var Zp=i=>i.step?(i.mode?"Mode "+i.mode+" \xB7 ":"")+"Step "+i.step+(i.total?" of "+i.total:""):"Next step";function Jp(i){let e=document.createElement("style");e.textContent=Jb,document.head.append(e);let t=document.createElement("button");t.id="cherry-bubble",t.type="button",t.setAttribute("aria-label","Open SHIVAI, your trainer"),t.innerHTML='<span class="ch-mono"><img class="ch-logo" src="assets/logo-satavahana.png" alt=""></span>SHIVAI';let n=document.createElement("section");n.id="cherry",n.setAttribute("aria-label","SHIVAI \xB7 your trainer"),n.innerHTML=`<div class="ch-head"><span class="ch-mono" aria-hidden="true"><img class="ch-logo" src="assets/logo-satavahana.png" alt=""></span><div class="ch-who"><b>SHIVAI</b><span class="ch-st"><span class="ch-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="ch-stt"></span></span></div>
<button type="button" class="ch-icon ch-voice" aria-pressed="true" aria-label="Voice on or off">${jo.on}</button><button type="button" class="ch-icon ch-x" aria-label="Close">${jo.close}</button></div>
<div class="ch-vocals" role="group" aria-label="Teacher voice">
<button type="button" data-vocal="1" title="Lecturer">Vocal 1</button>
<button type="button" data-vocal="2" title="Conversational">Vocal 2</button>
</div>
<div class="ch-modes" role="group" aria-label="Mode"><button type="button" data-k="learn">Learning<small>You operate \xB7 I guide</small></button><button type="button" data-k="train">Training<small>I operate \xB7 you watch</small></button></div>
<div class="ch-prog" aria-live="polite"><span><em class="ch-pl"></em><em class="ch-pr"></em></span><b><i></i></b></div>
<div class="ch-log" role="log" aria-live="polite"></div><div class="ch-quick"></div>`,document.body.append(t,n);let s=()=>document.documentElement.style.setProperty("--ch-top",(document.querySelector("header")?.getBoundingClientRect().bottom||70)+"px");s(),addEventListener("resize",s),addEventListener("load",s);let r=I=>n.querySelector(I),o=r(".ch-log"),a=r(".ch-quick"),l=r(".ch-voice"),c=r(".ch-stt"),d=r(".ch-prog"),u="",h=!0,f=0,g=!1,x=!1,m=!1,p=document.createElement("div");p.id="cherry-point",p.innerHTML="<b></b>",document.body.append(p);let y=null,_=0;function v(I){if(!I)return null;if(I==="start")return document.getElementById("start");if(i.find){let B=i.find(I);if(B)return B}for(let B of document.querySelectorAll("button, [role=button]")){if(n.contains(B)||B===t)continue;let le=null;try{le=i.idOf(B)}catch{}if(le===I){let se=B.getBoundingClientRect();if(se.width&&se.height)return B}}return null}function R(){if(_=0,!y||!y.isConnected){p.style.display="none";return}let I=y.getBoundingClientRect(),B=I.width>I.height*1.4,le=B?I.width+16:Math.max(56,Math.min(130,Math.max(I.width,I.height)+22)),se=B?I.height+16:le;Object.assign(p.style,{display:"block",width:le+"px",height:se+"px",borderRadius:B?"16px":"50%",left:I.left+I.width/2-le/2+"px",top:I.top+I.height/2-se/2+"px"}),p.classList.toggle("up",I.top+I.height/2>innerHeight-140),_=requestAnimationFrame(R)}function T(I){y=v(I),p.querySelector("b").textContent=y?I==="start"?"Start":i.label(I):"",y&&!_&&(_=requestAnimationFrame(R)),y||(p.style.display="none")}function S(){c.textContent=m?"Speaking":u?u==="learn"?"Watching your taps":x?g?"Paused":"Operating the circuit":"Demonstration finished":"Choose a mode to begin",n.classList.toggle("talking",m)}function P(I,B){let le=B?d.classList.contains("on"):!!I?.step;if(d.classList.toggle("on",le),!!le){if(B){r(".ch-pr").textContent="Complete",r(".ch-prog i").style.width="100%";return}r(".ch-pl").textContent=(I.mode?"Mode "+I.mode+" \xB7 ":"")+"Step "+I.step+(I.total?" of "+I.total:""),r(".ch-pr").textContent=I.total?Math.round((I.step-1)/I.total*100)+"%":"",r(".ch-prog i").style.width=I.total?(I.step-1)/I.total*100+"%":"0%"}}let w=/((?<=[.!?:])\s+|\n+)/;function M(I,B,le){for(let se of B.split(w))if(se)if(/[a-z0-9]/i.test(se)){let Te=document.createElement("span");Te.className="s",Te.dataset.i=le++,Te.textContent=se,I.append(Te)}else I.append(se);return le}function D(I,B,le,se=""){o.querySelectorAll(".m:not(.sys)").forEach(Ae=>Ae.classList.add("old"));let Te=document.createElement("div");return Te.className="m "+I,Te.innerHTML=`<div class="m-chip">${Yp(B)}</div><p class="m-main"></p><p class="m-why"></p>`,M(Te.querySelector(".m-why"),se,M(Te.querySelector(".m-main"),le,0)),o.append(Te),o.scrollTop=o.scrollHeight,Te}function H(I){let B=document.createElement("div");B.className="m sys",B.textContent=I,o.append(B),o.scrollTop=o.scrollHeight}function O(I,B,le,se="",Te){le=rd(le),se=rd(se);let Ae=D(I,B,le,se);return b(le+(se?`
`+se:""),Ae,Te)}let W="shivai.vocal",ie="1";try{localStorage.getItem(W)==="2"&&(ie="2")}catch{}let J=[...n.querySelectorAll("[data-vocal]")];function ue(){for(let I of J)I.setAttribute("aria-pressed",String(I.dataset.vocal===ie))}ue();let K=window.speechSynthesis,ge=[/Neerja|Veena|Heera|Kavya|Aarti|Google India English Female/i,/Samantha.*(Premium|Enhanced)/i,/Aria|Jenny|Ava|Serena|Allison/i,/Samantha|Google UK English Female|Google US English|Zira|Moira|Karen|Tessa|Susan|Flo |Kathy|Female/i],ve=null;function Ie(){if(ve)return ve;let I=(K?.getVoices()||[]).filter(B=>/^en/i.test(B.lang));for(let B of ge){let le=I.find(se=>B.test(se.name));if(le)return ve=le}return null}K?.addEventListener?.("voiceschanged",()=>{ve=null});let Xe=new Promise(I=>{if(!K||K.getVoices().length)return I();K.addEventListener?.("voiceschanged",I,{once:!0}),setTimeout(I,2e3)}),nt=["assets","voice",""].join("/"),re=I=>I.toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),oe=window.BATTERY_PORTABLE&&window.TRAINER_AUDIO,ye={},pe=()=>oe?Promise.resolve(ye=oe.index):fetch(nt+"index.json",{cache:"no-cache"}).then(I=>I.ok?I.json():{}).then(I=>{ye=I||{}}).catch(()=>{}),Ue=pe(),Se=window.__cherryLines=window.__cherryLines||new Set,Oe=0,Ye=null,ee=null;function fe(){Oe++,K?.cancel(),Ye&&(Ye.pause(),Ye=null),ee&&(ee.classList.remove("live"),ee=null),m=!1,S()}let L=I=>I.replace(Kp,"").replace(/kg\/cm²/g,"kilograms per square centimetre").replace(/°C/g," degrees").replace(/→/g," then ").replace(/ · /g,". "),N=I=>I.split(/(?<=[.!?:])\s+|\n+/).map(B=>B.trim()).filter(B=>/[a-z0-9]/i.test(B));function U(I){let B=ie==="2"?"vocal2/"+I:I;return oe?oe.files[B]:nt+B+"?v=teacher1"}let ne=null;function X(I,B){return new Promise(le=>{let se=Ye=new Audio,Te=ne=()=>{se.src=U(I),se.play().catch(Ke=>{Ke.name!=="AbortError"&&Ae(!1)})},Ae=Ke=>{clearTimeout(Pe),clearInterval(it),se.onended=se.onerror=null,Ye===se&&(Ye=null,ne=null),le(Ke)},Pe=setTimeout(()=>{se.pause(),Ae(!1)},6e4),it=setInterval(()=>{B!==Oe&&(se.pause(),Ae(!0))},150);se.onended=()=>Ae(!0),se.onerror=()=>Ae(!1),Te()})}function Y(I,B){return new Promise(le=>{if(!K||B!==Oe)return le();let se=Ie();if(!se)return le();let Te=I.replace(/\bSTBD\b/gi,"starboard").replace(/\bPG\b/g,"P G").replace(/\bH2\b/gi,"H two").replace(/\b40\/15\b/g,"forty fifteen").replace(/\b5\/17\b/g,"five seventeen").replace(/\b1\d\d\b/g,Ke=>Ke.split("").join(" ")),Ae=new SpeechSynthesisUtterance(Te);Ae.voice=se,Ae.lang=se.lang,Ae.rate=ie==="1"?.9:.97,Ae.pitch=ie==="1"?1.04:.94;let Pe=()=>{clearTimeout(it),le()},it=setTimeout(Pe,2500+Te.length*125);Ae.onend=Ae.onerror=Pe,K.speak(Ae)})}let ae="",A=null;async function b(I,B,le){ae=I,A=B;let se=N(L(I));if(se.forEach(it=>Se.add(it)),!h){le?.(se.length);return}fe();let Te=Oe,Ae=B?[...B.querySelectorAll(".s")]:[],Pe=Ae.length===se.length;if(Pe&&(B.classList.add("live"),Ae.forEach(it=>it.classList.remove("said","now")),ee=B),Object.keys(ye).length||(Ue=pe()),await Promise.all([Ue,Xe]),await Pn(60),Te===Oe){m=!0,S();for(let it=0;it<se.length&&!(Te!==Oe||!h);it++){le?.(it),Pe&&(Ae.forEach((ot,Lt)=>{ot.classList.toggle("said",Lt<it),ot.classList.toggle("now",Lt===it)}),o.scrollTop=o.scrollHeight);let Ke=ye[re(se[it])];Ke&&await X(Ke,Te)!==!1||await Y(se[it],Te),it<se.length-1&&await Pn(ie==="1"?330:225)}Te===Oe&&(le?.(se.length),m=!1,S(),Pe&&(B.classList.remove("live"),ee=null))}}for(let I of J)I.onclick=()=>{ie=I.dataset.vocal;try{localStorage.setItem(W,ie)}catch{}ue(),h&&(Ye&&ne?ne():!u&&!m&&ae&&b(ae,A))};let G=I=>{h=I,l.innerHTML=h?jo.on:jo.off,l.setAttribute("aria-pressed",String(h)),h||fe()},q={};l.onclick=()=>{G(!h),u&&(q[u]=h)};let Q={praise:["Good.","Well done.","That is right.","Nicely done.","Exactly right.","Perfect."],lead:["Next step.","Now watch this one.","Moving on.","Here is the next step.","Now the next one."],yet:["Not that one yet.","Hold on, that comes later.","Careful, not that one yet."],nudge:["Take your time.","No hurry.","Whenever you are ready."]},Z={},Me=I=>{let B=Q[I],le=Math.floor(Math.random()*B.length);return B.length>1&&le===Z[I]&&(le=(le+1)%B.length),Z[I]=le,B[le]},xe=I=>{I||(T(null),clearTimeout(ke)),n.classList.toggle("open",I),document.body.classList.toggle("cherry-open",I),s(),dispatchEvent(new Event("resize"))};t.onclick=()=>{xe(!0),S(),!u&&!o.childElementCount&&(O("intro","Welcome","Hello, I am SHIVAI, your trainer.","Choose Training to watch me operate the circuit first, or Learning to operate it yourself while I guide you."),_e())},r(".ch-x").onclick=()=>{xe(!1),zt(!0),fe()},n.querySelectorAll(".ch-modes button").forEach(I=>I.onclick=()=>Ze(I.dataset.k));function _e(){let I=u==="train"?x?[g?["Resume demo","play",Rt,1]:["Pause demo","pause",$e,1],["Stop demo","stop",()=>zt()]]:[["Watch again","again",Ee,1]]:u==="learn"?[["What next?","next",F,1],["Why this step?","why",Mt],["Repeat","hear",()=>b(ae,A)],["Start again","again",ht]]:[];a.innerHTML="";for(let[B,le,se,Te]of I){let Ae=document.createElement("button");Ae.type="button",Ae.innerHTML=jo[le]+"<span>"+Yp(B)+"</span>",Te&&(Ae.className="main"),Ae.onclick=se,a.append(Ae)}S()}function Ze(I){if(u===I)return;let B=u;zt(!0),clearTimeout(ke),T(null),u=I,n.querySelectorAll(".ch-modes button").forEach(le=>le.classList.toggle("on",le.dataset.k===I)),G(I in q?q[I]:I==="train"),I==="learn"?ht(B==="train"):Ee()}let de=0,Ce=0,ke=0,We=0;function Ne(){clearTimeout(ke)}async function ht(I){if(fe(),I!==!1&&i.prepare&&(await i.prepare(),await Pn(i.settle||450)),u!=="learn")return;let B=zs(i.current().text);_e(),P(B),de=0,We=0,Ce=Date.now(),O("intro","Learning mode","Now it is your turn. Operate the circuit yourself, and I will check every step.","Tap What next if you need a hint.")}function Qe(){let I=de,B=Math.max(1,Math.round((Date.now()-Ce)/6e4));return(I?"You made "+I+(I===1?" mistake.":" mistakes."):"You made no mistakes. Excellent work.")+" It took you about "+B+(B===1?" minute.":" minutes.")}function Mt(){let I=i.current(),B=zs(I.text);I.done||T(I.ids[0]),O("intro","Why this step",I.done?"All steps are done.":I.why||"This step: "+B.text)}function F(){let I=i.current(),B=i.wrong(),le=zs(I.text);P(le,I.done),B?O("bad","Not right","Not right. "+B,le.text):I.done?O("ok","Complete","All steps are done.",le.text):(T(I.ids[0]),O("step",Zp(le),"Next: "+le.text)),Ne()}let we=null;document.addEventListener("click",I=>{if(u!=="learn"||n.contains(I.target)||t.contains(I.target))return;let B=I.target.closest?.("button, [role=button], .part-button, .vnum");if(!B)return;let le=i.current(),se=i.idOf(B),Te=i.wrong();clearTimeout(we),we=setTimeout(()=>he(le,se,Te),i.settle||450)},!0);let te="";document.addEventListener("change",I=>{u!=="learn"||n.contains(I.target)||!I.target.matches?.("input")||(clearTimeout(we),we=setTimeout(()=>he(i.current(),null,te),i.settle||450))},!0);function he(I,B,le){let se=i.current(),Te=i.wrong(),Ae=B?i.label(B):"";if(te=Te,!B&&se.text===I.text&&Te===le)return;let Pe=zs(se.text),it=zs(I.text);if(Ae&&H("You tapped "+Ae),P(Pe,se.done),T(null),Te&&Te!==le){i.softWrong?.(Te)||de++,O("bad","Not right","Not right. "+Te);return}if(!Te&&le&&!i.transientWrong){O("ok","Corrected","That is better.");return}let Ke=se.text!==I.text||B&&I.ids.includes(B);if(se.done&&!I.done){T(null),clearTimeout(ke),O("ok","Complete",Me("praise")+" "+Pe.text,"You have completed every step. "+Qe()).then(async()=>{for(let ot of i.explain||[]){if(u!=="learn")break;T(ot.show||null),await O("step",ot.chip||"Explained",ot.text.replace(/ Watch:.*$/,""),ot.why||"")}T(null)});return}if(Ke&&!Te){O("ok","Correct",Me("praise"));return}B&&!I.done&&i.undid?.(B)?O("ok","Corrected","That is better. You closed it again."):B&&!I.done&&(de++,O("bad","Not the next step",i.whyNot?.(B)||Me("yet")))}async function Ee(){if(x)return;x=!0,g=!1;let I=++f;_e();let B=()=>I!==f;if(i.prepare&&await i.prepare(),B()||(await O("intro","Training mode","Let me show you how this is done.",(i.intro?i.intro+`
`:"")+"Watch the circuit as I go."),B()))return;if(i.tour){await Le(I,B),B()||(x=!1,_e());return}let le=!0,se="",Te=0;for(let Ae=0;Ae<80;Ae++){for(;g&&!B();)await Pn(200);if(B())return;let Pe=i.current(),it=zs(Pe.text);if(Pe.done){if(T(Pe.ids[0]||null),P(it,!0),!i.explain){await O("ok","Complete",it.text+" That is the complete procedure.","Now switch to Learning and try it yourself.");break}if(await O("ok","Running",it.text),B())return;for(let Ke of i.explain||[]){for(;g&&!B();)await Pn(200);if(B())return;T(Ke.show||null);let ot=!1;if(await O("step",Ke.chip||"Explained",Ke.text,Ke.why||"",Lt=>{Lt>=1&&!ot&&Ke.do&&(ot=!0,Ke.do())}),B())return;!ot&&Ke.do&&Ke.do(),await Pn(400)}T(null),await O("ok","Complete","That is the complete procedure.","Now switch to Learning and try it yourself.");break}if(Pe.text===se){if(++Te>10){await O("bad","Stopped","I could not complete this step: "+it.text);break}}else{Te=0,se=Pe.text,P(it);let Ke=!1,ot=()=>{Ke||B()||g||(Ke=!0,Pe.ids.length&&i.perform(Pe.ids[0]))},Lt=le?"Let us begin.":Me("lead");le=!1,T(Pe.ids[0]);let Gt=N(L(Lt)).length;if(await O("step",Zp(it),Lt+" "+it.text,Pe.why||"",Wt=>{Wt>=Gt+1&&ot()}),B())return;for(;g&&!B();)await Pn(200);if(B()||(ot(),await Pn(i.settle?i.settle+600:1e3),B()))return;continue}if(!Pe.ids.length){await Pn(800);continue}i.perform(Pe.ids[0]),await Pn(i.settle?i.settle+600:1e3)}B()||(x=!1,_e())}async function Le(I,B){let le=i.tour.flatMap(Pe=>Pe.steps),se=le.length,Te=0,Ae=async()=>{for(;g&&!B();)await Pn(200)};for(let[Pe,it]of i.tour.entries()){if(B()||(await Ae(),P({step:Te+1,total:se}),T(null),await O("intro","Part "+(Pe+1)+" \xB7 "+it.title,it.say),B()))return;for(let[Ke,ot]of it.steps.entries()){if(await Ae(),B())return;Te++,P({step:Te,total:se}),T(ot.show||ot.ids?.[0]||null);let Lt=Ke===0?"Let us begin.":Me("lead"),Gt=N(L(Lt)).length,Wt=!1,pn=async()=>{if(!(Wt||B())){Wt=!0;for(let _n of ot.ids||[]){if(await Ae(),B())return;T(_n),i.perform(_n),await Pn(i.settle?i.settle+250:700)}}},yi=null;if(await O("step","Step "+Te+" of "+se,Lt+" "+ot.text,ot.why||"",_n=>{_n>=Gt+1&&!yi&&(yi=pn())}),B()||(await Ae(),await(yi||pn()),B()))return;await Pn(500)}}T(i.tourEnd?.show||null),P(null,!0),await O("ok","Complete",(i.tourEnd?.text||"That is every part of the circuit.")+" That is the complete procedure.","Now switch to Learning and try it yourself.")}function $e(){g=!0,fe(),_e(),H("Paused")}function Rt(){g=!1,_e()}function zt(I){T(null),x&&(f++,x=!1,g=!1,fe(),I||H("Demonstration stopped"),_e())}return S(),{say:O}}var sn={z:1,px:0,py:0},Ys=document.querySelector("#viewport"),to=document.querySelector("#labels"),Yn=document.querySelector("#circuit"),je=(i,e,t=0)=>new C(i-1e3,t,e-786),Tt=24,jb=60,$p=.35,Qb=520,Ws=new Re("#8e9ca3"),jp=new Re("#9aa7ae"),Qp=new Re("#22b45a"),vm=matchMedia("(pointer: coarse)").matches;function cd(){return Math.min(vm?2:4,(devicePixelRatio||1)*(window.visualViewport?.scale||1))}var fn=new ls({antialias:!0});fn.setPixelRatio(cd());fn.outputColorSpace=wt;fn.toneMapping=qo;fn.toneMappingExposure=1.05;Ys.append(fn.domElement);var ze=new ui;ze.background=new Re("#ccdaea");var Zn=null,md=!1,no=new st,ec=new st;ze.add(no,ec);no.visible=!1;{let i=ze.add.bind(ze);ze.add=(...e)=>Zn==="ext"?no.add(...e):Zn==="base"?ec.add(...e):i(...e)}var gd=(i,e)=>(...t)=>{let n=Zn;Zn=i;try{return e(...t)}finally{Zn=n}},dn=new os(-1e3,1e3,600,-600,1,8e3);dn.position.set(0,3e3,0);dn.up.set(0,0,-1);dn.lookAt(0,0,0);{let i=new ui,e=new as(fn),t=new gt({color:new Re(6,6,6),side:Yt});i.background=new Re("#2a2f36");for(let[n,s,r,o]of[[14,.5,0,-2],[.5,14,-2.5,0],[14,.25,0,3],[.25,14,3,0]]){let a=new me(new hn(n,s),t);a.rotation.x=Math.PI/2,a.position.set(r,6,o),i.add(a)}ze.environment=e.fromScene(i,.02).texture,e.dispose()}ze.add(new ms("#dfefff","#20282c",1.1));var ym=new si("#ffffff",1.6);ym.position.set(-600,2e3,-900);ze.add(ym);function tc(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new Sn(t);return n.colorSpace=wt,n}var Kl=tc(128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),e1=tc(128,(i,e)=>{let t=i.createRadialGradient(e/2,e*.62,2,e/2,e*.55,e*.45);t.addColorStop(0,"rgba(255,250,215,1)"),t.addColorStop(.4,"rgba(255,190,80,.9)"),t.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=t,i.beginPath(),i.moveTo(e/2,e*.08),i.bezierCurveTo(e*.9,e*.5,e*.78,e*.95,e/2,e*.95),i.bezierCurveTo(e*.22,e*.95,e*.1,e*.5,e/2,e*.08),i.fill()}),gM=tc(512,(i,e)=>{let t=i.createRadialGradient(e/2,e*.42,10,e/2,e/2,e*.72);t.addColorStop(0,"#f6f8f9"),t.addColorStop(1,"#d9e1e5"),i.fillStyle=t,i.fillRect(0,0,e,e)}),na=(i,e,t,n=1)=>{let s=new hl(new Do({map:i,color:e,transparent:!0,opacity:n,depthWrite:!1,blending:Ro}));return s.scale.setScalar(t),s},Vt={metal:new mt({color:"#b9c2c8",metalness:.85,roughness:.32}),dark:new mt({color:"#2a3237",metalness:.5,roughness:.5}),red:new mt({color:"#c8322b",metalness:.3,roughness:.4}),glass:new Bt({color:"#8fb3c6",metalness:0,roughness:.06,transparent:!0,opacity:.34,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.6}),flange:new mt({color:"#9aa6ad",metalness:.8,roughness:.35}),pit:new gt({color:"#3b6fb5",transparent:!0,opacity:.09,depthWrite:!1})},Xl=8,_m=(()=>{let i={uTime:{value:0},uCenter:{value:new ce},uHalf:{value:new ce(1,1)},uFlow:{value:0},uOk:{value:0},uVent:{value:0},uMouse:{value:new C},uRip:{value:Array.from({length:Xl},()=>new xt(0,0,-99,0))}},e=new me(new hn(1,1),new Zt({uniforms:i,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:"varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 vP;uniform float uTime,uFlow,uOk,uVent;uniform vec2 uCenter,uHalf;uniform vec3 uMouse;uniform vec4 uRip[${Xl}];
float gl(vec2 p,float s){vec2 g=abs(fract(p/s-.5)-.5)/fwidth(p/s);return 1.-min(min(g.x,g.y),1.);}
void main(){vec2 q=(vP-uCenter)/uHalf;float t=uTime,r=length(q*vec2(.85,1.));
 vec3 col=mix(vec3(.894,.925,.961),vec3(.80,.855,.918),smoothstep(.05,1.35,r));   /* Dec 2026: same floor as circuits 1 and 3 */
 vec2 a=vec2(.55*sin(t*.071),.35*cos(t*.053)),b=vec2(-.6*cos(t*.047),.4*sin(t*.061+1.3));
 col+=vec3(.012,.016,.02)*exp(-dot(q-a,q-a)*2.2)+vec3(.006,.012,.02)*exp(-dot(q-b,q-b)*2.6);
 float wave=.55+.45*sin(t*.9-r*5.);
 col=mix(col,vec3(.80,.89,.98),.14*uFlow*wave);
 float lit=0.,md=length(vP-uMouse.xy);lit+=uMouse.z*exp(-md*md/(260.*260.));col+=vec3(.06,.10,.13)*uMouse.z*exp(-md*md/(420.*420.));
 for(int i=0;i<${Xl};i++){vec4 R=uRip[i];float age=t-R.z;if(age<0.||age>2.4)continue;float d=length(vP-R.xy),rad=age*520.,f=1.-age/2.4;
  float ring=exp(-pow((d-rad)/34.,2.))*f*f;col=mix(col,vec3(.38,.72,.97),ring*.45*R.w);lit+=ring*1.6+exp(-d*d/(rad*rad+1.))*f*.4;}
 col+=vec3(.03,.045,.06)*min(lit,1.);col*=1.-.10*smoothstep(.7,1.5,r);gl_FragColor=vec4(col,1.);}`}));e.rotation.x=-Math.PI/2,e.position.y=-700,e.renderOrder=-10,e.frustumCulled=!1,ze.add(e);let t=0,n=0,s=r=>{let o=Ys.getBoundingClientRect();return new C((r.clientX-o.left)/o.width*2-1,-((r.clientY-o.top)/o.height*2-1),0).unproject(dn)};return Yn.addEventListener("pointerdown",r=>{let o=s(r);i.uRip.value[t].set(o.x,o.z,i.uTime.value,1),t=(t+1)%Xl},{capture:!0,passive:!0}),Yn.addEventListener("pointermove",r=>{let o=s(r);i.uMouse.value.x=o.x,i.uMouse.value.y=o.z,n=r.pointerType==="mouse"?1:0},{passive:!0}),Yn.addEventListener("pointerleave",()=>{n=0},{passive:!0}),{fit(){let r=dn.right-dn.left,o=dn.top-dn.bottom,a=(dn.left+dn.right)/2,l=-(dn.top+dn.bottom)/2;e.scale.set(r*1.02,o*1.02,1),e.position.x=a,e.position.z=l,i.uCenter.value.set(a,l),i.uHalf.value.set(r/2,o/2)},update(r,o,a,l){let c=Math.min(1,r*2.5),d=(u,h)=>u.value+=(h-u.value)*c;i.uTime.value+=r,d(i.uFlow,o?1:0),d(i.uOk,a?1:0),d(i.uVent,0),i.uMouse.value.z+=(n-i.uMouse.value.z)*c}}})();{let i=new me(new hn(1780,370),Vt.pit);i.rotation.x=-Math.PI/2,i.position.copy(je(1e3,1340,-20)),ze.add(i);let e=new Bn(new hs(new hn(1780,370)),new In({color:"#1b4a8a"}));e.rotation.x=-Math.PI/2,e.position.copy(je(1e3,1340,-19)),ze.add(e);let t=new Oi(new pt().setFromPoints([je(90,1150,-18),je(1890,1150,-18)]),new Vo({color:"#7d94a0",dashSize:16,gapSize:12}));t.computeLineDistances(),ze.add(t)}var nc=[];for(let i of[460,545,630,715,1265,1350,1435,1520]){let e=Dp({opaque:!0,coverColor:16181680,edgeColor:12099674}),t=34,n=Np(new C(0,0,-1),new C(0,1,0));e.group.scale.setScalar(t),e.group.quaternion.copy(n);let s=new C(0,e.size.H/2*t,0).applyQuaternion(n);e.group.position.copy(je(i,1400,30)).sub(s),ze.add(e.group),e.group.updateMatrixWorld(!0);let r=e.group.localToWorld(e.nipple.clone());nc.push({b:e,sc:t,x:i,nip:r,up:new C(0,1,0).applyQuaternion(n)})}var t1=[588,1392].map(i=>{let e=na(Kl,"#e0a21c",1,0);return e.material.blending=ns,e.scale.set(520,150,1),e.position.copy(je(i,1330,80)),ze.add(e),e}),Vs={dirty:new Re("#2a4fc0"),clean:new Re("#2457d6"),room:new Re("#1f86d1")},ia=[];function n1(i,e=26){let t=i.map(([r,o,a])=>je(r,o,a??Tt)),n=new cs,s=t[0];for(let r=1;r<t.length;r++){let o=t[r-1],a=t[r],l=t[r+1];if(!l){n.add(new di(s,a));break}let c=a.clone().sub(o),d=l.clone().sub(a),u=Math.min(e,c.length()/2,d.length()/2),h=a.clone().addScaledVector(c.normalize(),-u),f=a.clone().addScaledVector(d.normalize(),u);n.add(new di(s,h)),n.add(new Br(h,a,f)),s=f,(n.bends||(n.bends=[])).push([h,c.clone()],[f,d.clone()])}return n}var Jl={v123:24,v122:24,v134:24,v109:24,v110:24,v114:24,v117:24,vin:24,fg:24,v58:27,fa:14,fb:14,flt:50,clr:50,chk:15},$l=new Set(["J","H","S1","J2","S2","J3","T117","J4","TV","R0","MR0"]),i1=new Set(["b1","b2","bg"]),xd=new mt({color:"#c4cbd0",metalness:.95,roughness:.28}),s1=new mt({color:"#4a5156",metalness:.9,roughness:.35}),r1=new C(0,1,0),o1=new vt(1.5,1.5,.34,32),a1=new vt(.13,.13,.62,10),hd={null:[[],[]],ext:[[],[]],base:[[],[]]},vd=null;function ic(i,e,t){let n=new ln().setFromUnitVectors(r1,e.clone().normalize()),s=new C(t,t,t),[r,o]=hd[Zn];r.push(new Je().compose(i,n,s));for(let a=0;a<6;a++){let l=a/6*Math.PI*2;o.push(new Je().compose(i.clone().add(new C(Math.cos(l)*t*1.26,0,Math.sin(l)*t*1.26).applyQuaternion(n)),n,s))}vd=null}function Xr(){let i=0;for(let[e,t]of[[null,ze],["ext",no],["base",ec]])for(let[n,s,r]of[[o1,xd,hd[e][0]],[a1,s1,hd[e][1]]]){let o=Xr.meshes?.[i];o&&(o.parent?.remove(o),o.dispose());let a=new Ui(n,s,r.length);r.forEach((l,c)=>a.setMatrixAt(c,l)),a.frustumCulled=!1,t===ze?Object.getPrototypeOf(ze).add.call(ze,a):t.add(a),(Xr.meshes||(Xr.meshes=[]))[i++]=a}vd=Xr.meshes}var bm=new Bt({color:"#000000",roughness:.02,metalness:0,envMapIntensity:1.1,transparent:!0,blending:Ro,depthWrite:!1}),l1=new gt({colorWrite:!1,depthWrite:!0,transparent:!0});function Mm(i,e){let t=new me(i,l1);return t.renderOrder=5.5,e&&t.position.copy(e),ze.add(t),t}function c1(i){Mm(i);let e=new me(i,Vt.glass);e.renderOrder=6,ze.add(e);let t=new me(i,bm);return t.renderOrder=7,ze.add(t),e}var em=new Set;function wm(i,e,t){if(em.has(i))return;em.add(i);let n=new pi(t,32,20);Mm(n,e);let s=new me(n,Vt.glass);s.position.copy(e),s.renderOrder=6,ze.add(s);let r=new me(n,bm);r.position.copy(e),r.renderOrder=7,ze.add(r)}function h1(i,e,t){let n=i.map(r=>r.slice()),s=(r,o,a)=>{let[l,c]=n[r],[d,u]=n[o],h=Math.hypot(d-l,u-c);if(!a||!h)return;let f=Math.min(a,h-1)/h;n[r][0]=l+(d-l)*f,n[r][1]=c+(u-c)*f};return s(0,1,e),s(n.length-1,n.length-2,t),n}var u1=new ii([new ce(-9,-11),new ce(3,0),new ce(-9,11),new ce(-3,0)]),d1=new Bt({color:"#efe4b8",roughness:.12,transmission:vm?0:.35,thickness:3,transparent:!0,opacity:.85,side:Yt});function Be(i,e,t,n,s,{r=13,curve:o=null}={}){o||(n=h1(n,Jl[i]||0,Jl[e]||0));let a=o||n1(n),l=a.getLength(),c=new Fi(a,Math.max(16,Math.round(l/6)),r,16,!1);if(o){let oe=new me(c,d1);oe.renderOrder=6,ze.add(oe)}else c1(c);if(!o&&r>9)for(let[oe,ye,pe]of[[i,0,1],[e,1,-1]]){let Ue=a.getPointAt(ye),Se=a.getTangentAt(ye).multiplyScalar(pe);if(!(i1.has(oe)||/^M[LR]\d/.test(oe)&&!$l.has(oe)))if($l.has(oe)){wm(oe,Ue,r);continue}else ic(Ue,Se,r)}let d=new Zt({transparent:!0,depthWrite:!1,uniforms:{uPhase:{value:Math.random()*10},uAlpha:{value:0},uReach:{value:0},uLen:{value:l},uColor:{value:Vs[s].clone()}},vertexShader:"attribute float aU;attribute float aSeed;varying float vU;varying float vS;void main(){vU=aU;vS=aSeed;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uPhase;uniform float uAlpha;uniform float uReach;uniform float uLen;uniform vec3 uColor;varying float vU;varying float vS;void main(){if(vU/uLen>uReach)discard;float x=fract(uPhase*(.8+.4*vS)-vU/90.+vS*7.);float head=pow(1.-x,4.);float a=uAlpha*(.3+.7*head);if(a<.01)discard;gl_FragColor=vec4(mix(uColor,uColor*.5,head*.6),a);}"}),u=new st;ze.add(u);let h=[],f=[],g=[],x=a.getSpacedPoints(Math.max(4,Math.ceil(l/5))),m=r>9?22:8;for(let oe=0;oe<m;oe++){let ye=oe*37%m/m,pe=oe/m*Math.PI*2,Ue=r*(.25+.55*(oe*53%97/97)),Se=[],Oe=[],Ye=[];for(let ee=0;ee<x.length;ee++){let fe=x[Math.max(0,ee-1)],L=x[Math.min(x.length-1,ee+1)],N=L.clone().sub(fe).normalize(),U=new C(0,1,0).cross(N);U.lengthSq()<1e-6&&U.set(1,0,0),U.normalize();let ne=N.clone().cross(U).normalize(),X=l*ee/(x.length-1),Y=pe+X*.02,ae=x[ee].clone().addScaledVector(U,Math.cos(Y)*Ue).addScaledVector(ne,Math.sin(Y)*Ue);Se.push(ae.x,ae.y,ae.z),Oe.push(X),Ye.push(ye)}for(let ee=1;ee<Oe.length;ee++)h.push(Se[ee*3-3],Se[ee*3-2],Se[ee*3-1],Se[ee*3],Se[ee*3+1],Se[ee*3+2]),f.push(Oe[ee-1],Oe[ee]),g.push(ye,ye)}let p=new pt;p.setAttribute("position",new et(h,3)),p.setAttribute("aU",new et(f,1)),p.setAttribute("aSeed",new et(g,1));let y=new Bn(p,d);y.renderOrder=4,y.frustumCulled=!1,u.add(y);let _=null;if(l>70){_=new me(new us(u1),new gt({color:Vs[s],transparent:!0,opacity:0,depthWrite:!1}));let oe=a.getPointAt(.5),ye=a.getTangentAt(.5);_.rotation.order="YXZ",_.rotation.set(-Math.PI/2,Math.atan2(-ye.z,ye.x),0),_.position.copy(oe).add(new C(0,r+4,0)),_.renderOrder=7,ze.add(_)}let v=new Zt({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:Vs[s].clone()},uAlpha:{value:0},uReach:{value:0},uPhase:{value:Math.random()},uLen:{value:l}},vertexShader:"varying float vU;void main(){vU=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uAlpha;uniform float uReach;uniform float uPhase;uniform float uLen;varying float vU;void main(){if(vU>uReach)discard;float x=fract(vU*uLen/60.-uPhase);float band=smoothstep(.05,.2,x)*(1.-smoothstep(.32,.55,x));vec3 blue=vec3(.03,.15,.46);vec3 pulse=vec3(.3,.74,1.);gl_FragColor=vec4(mix(blue,pulse,band),uAlpha*.94);}"}),R=new me(new Fi(a,Math.max(16,Math.round(l/6)),r*.72,12,!1),v);R.renderOrder=3,ze.add(R),R.visible=!1;let T=Math.max(8,Math.round(l/4)),S=a.getSpacedPoints(T-1),P=Math.max(3,Math.round(l/(r>9?16:22))),w=new Float32Array(P*3),M=new Float32Array(P),D=new Float32Array(P),H=new pt;H.setAttribute("position",new ut(w,3).setUsage(Gn)),H.setAttribute("aAlpha",new ut(M,1).setUsage(Gn)),H.setAttribute("aSize",new ut(D,1));let O=Array.from({length:P},(oe,ye)=>(D[ye]=r*(.45+Math.random()*.45),{u:Math.random(),off:(Math.random()*2-1)*r*.45,h:(Math.random()*2-1)*r*.3,sp:.8+Math.random()*.4,wob:Math.random()*6.28})),W=new Zt({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:Vs[s].clone()},uScale:{value:1},uAlpha:{value:0}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}",fragmentShader:"uniform vec3 uColor;uniform float uAlpha;varying float vA;void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;float rim=smoothstep(.62,.82,d)*(1.-smoothstep(.9,1.,d));float glint=smoothstep(.28,.0,length(c-vec2(-.17,-.17))*2.);vec3 col=mix(uColor,vec3(1.),glint*.8);float a=(rim*.95+.22*(1.-d)+glint*.6)*vA*uAlpha;if(a<.01)discard;gl_FragColor=vec4(col,a);}"}),ie=new kn(H,W);ie.frustumCulled=!1,ie.renderOrder=5,ze.add(ie);let J=Math.max(4,Math.round(l/(r>9?6:9))),ue=new Float32Array(J*3),K=new Float32Array(J),ge=new Float32Array(J),ve=new pt;ve.setAttribute("position",new ut(ue,3).setUsage(Gn)),ve.setAttribute("aAlpha",new ut(K,1).setUsage(Gn)),ve.setAttribute("aSize",new ut(ge,1));let Ie=Array.from({length:J},(oe,ye)=>(ge[ye]=r*(.18+Math.random()*.22),{u:Math.random(),off:(Math.random()*2-1)*r*.7,h:(Math.random()*2-1)*r*.5,sp:.6+Math.random()*.8,ph:Math.random()*6.28,a:.6+Math.random()*.4})),Xe=new Zt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1},uAlpha:{value:0}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}",fragmentShader:"uniform float uAlpha;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;vec3 col=mix(vec3(1.),vec3(.55,.62,.68),smoothstep(.55,1.,d));float a=(1.-smoothstep(.75,1.,d))*vA*uAlpha;if(a<.01)discard;gl_FragColor=vec4(col,a);}"}),nt=new kn(ve,Xe);nt.frustumCulled=!1,nt.renderOrder=5,ze.add(nt);let re={from:i,to:e,key:t,air:s,path:a,len:l,mat:d,streams:u,chevron:_,fill:0,show:0,reached:!1,lut:S,N:T,bubbles:O,bpos:w,bal:M,bgeo:H,bmat:W,bpts:ie,snow:Ie,spos:ue,sal:K,sgeo:ve,smat:Xe,spts:nt,core:R,coreMat:v};return ia.push(re),re}function f1(i,e,t,n,s,r){i.fill=Math.min(1,Math.max(0,i.fill+(i.reached?1:-1.6)*Qb*e/i.len));let o=t>1,a=i.fill>0?o?1:.4:0;i.show+=(a-i.show)*Math.min(1,e*4);let l=i.mat.uniforms;l.uAlpha.value=i.show,l.uReach.value=i.fill,l.uColor.value.copy(n),l.uPhase.value+=e*(o?.2+1*Math.min(1.5,t/600):0),i.streams.visible=i.show>.01;let c=i.coreMat.uniforms;c.uAlpha.value=i.show,c.uReach.value=i.fill,c.uColor.value.copy(n),i.core.visible=i.streams.visible,c.uPhase.value+=e*(o?.5+.9*Math.min(1.5,t/600):0);let d=i.bmat.uniforms;if(d.uAlpha.value=i.show,d.uScale.value=s,d.uColor.value.copy(n),i.bpts.visible=i.show>.01,o||i.fill>0){let u=(o?16+84*Math.min(1.5,t/600):6)/i.len,h=r/1e3;for(let f=0;f<i.bubbles.length;f++){let g=i.bubbles[f];g.u+=u*g.sp*e,g.u>=(o?1:i.fill)&&(g.u=o?g.u%1:Math.random()*i.fill*.3);let x=Math.min(1,g.u)*(i.N-1),m=Math.floor(x),p=x-m,y=i.lut[m],_=i.lut[Math.min(i.N-1,m+1)],v=_.x-y.x,R=_.z-y.z,T=Math.hypot(v,R)||1,S=g.off+Math.sin(h*3+g.wob)*1.5;i.bpos[f*3]=y.x+v*p-R/T*S,i.bpos[f*3+1]=y.y+(_.y-y.y)*p+g.h+2,i.bpos[f*3+2]=y.z+R*p+v/T*S,i.bal[f]=g.u<=i.fill?1:0}i.bgeo.attributes.position.needsUpdate=i.bgeo.attributes.aAlpha.needsUpdate=!0,i.smat.uniforms.uAlpha.value=i.show,i.smat.uniforms.uScale.value=s;for(let f=0;f<i.snow.length;f++){let g=i.snow[f];g.u+=u*.8*g.sp*e,g.u>=(o?1:i.fill)&&(g.u=o?g.u%1:Math.random()*i.fill*.3);let x=Math.min(1,g.u)*(i.N-1),m=Math.floor(x),p=x-m,y=i.lut[m],_=i.lut[Math.min(i.N-1,m+1)],v=_.x-y.x,R=_.z-y.z,T=Math.hypot(v,R)||1,S=g.off+Math.sin(h*1.6+g.ph)*3;i.spos[f*3]=y.x+v*p-R/T*S,i.spos[f*3+1]=y.y+(_.y-y.y)*p+g.h+Math.cos(h*1.3+g.ph)*2,i.spos[f*3+2]=y.z+R*p+v/T*S,i.sal[f]=g.u<=i.fill?g.a:0}i.sgeo.attributes.position.needsUpdate=i.sgeo.attributes.aAlpha.needsUpdate=!0}i.spts.visible=i.show>.01,i.chevron&&(i.chevron.visible=!1,i.chevron.material.color.copy(n),i.chevron.material.opacity=i.fill>.5?o?.55+.4*Math.sin(r/200+i.len):.3:0)}var yd=[],Ss=i=>i.m3+i.exq;function io(i,e,t,n,s,r=!1,o=r){let l=new Float32Array(1680),c=new Float32Array(560),d=new Float32Array(560),u=new pt;u.setAttribute("position",new ut(l,3).setUsage(Gn)),u.setAttribute("aAlpha",new ut(c,1).setUsage(Gn)),u.setAttribute("aSize",new ut(d,1).setUsage(Gn));let h=new Zt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=pow(1.-d,1.8)*vA;if(a<.004)discard;gl_FragColor=vec4(mix(vec3(.42,.58,.66),vec3(.80,.89,.93),pow(1.-d,2.)),a);}"}),f=new kn(u,h);f.frustumCulled=!1,f.renderOrder=8,ze.add(f);let g=Array.from({length:560},()=>({age:Math.random(),life:1.6+Math.random()*1.2,live:!1})),x=s===Ss;yd.push({vapour:x,o:je(i,e,Tt+6),d:new C(t,0,n).normalize(),key:s,pos:l,al:c,sz:d,geo:u,mat:h,pts:f,parts:g,level:0,intake:r,idle:o})}function p1(i,e,t){let n=t>1?Math.min(1,.75+t/700):i.idle&&no.visible?.7:0;if(i.level+=(n-i.level)*Math.min(1,e*2),i.mat.uniforms.uScale.value=_s*fn.getPixelRatio(),i.pts.visible=i.level>.01,!i.pts.visible)return;let s=new C(-i.d.z,0,i.d.x);for(let r=0;r<i.parts.length;r++){let o=i.parts[r];if(o.age+=e/o.life/(i.intake?2.2:1),o.age>=1&&(o.age%=1,o.live=Math.random()<i.level,o.sp=.75+Math.random()*.5,o.sw=(Math.floor(Math.random()*5)-2)/2+(Math.random()-.5)*.12,o.up=Math.random(),o.ph=Math.random()*6.28),!o.live){i.al[r]=0;continue}let a=i.intake?1-o.age:o.age,l=(1-Math.pow(1-a,1.6))*(i.intake?85:230)*o.sp,c=(i.intake?3:10)+a*(i.intake?42:60),d=i.o.clone().addScaledVector(i.d,l).addScaledVector(s,o.sw*c+Math.sin(a*5+o.ph)*2);i.vapour&&(d.z-=a*a*55+Math.sin(7*a+o.ph)*a*18,i.sz[r]=25+a*95,i.al[r]=i.level*.38*Math.min(1,a/.08)*(1-a)**1.5),i.pos[r*3]=d.x,i.pos[r*3+1]=d.y+o.up*10,i.pos[r*3+2]=d.z,i.vapour||(i.sz[r]=12+a*30,i.al[r]=i.intake?i.level*1*Math.min(1,o.age/.15)*Math.min(1,a/.08):i.level*.95*Math.min(1,a/.06)*Math.pow(1-a,1.2))}i.geo.attributes.position.needsUpdate=i.geo.attributes.aAlpha.needsUpdate=i.geo.attributes.aSize.needsUpdate=!0}var jl=[];function ri(i,e,t,n,s,r=3,o=30){let a=new ii([new ce(-26,-3),new ce(6,-3),new ce(6,-10),new ce(20,0),new ce(6,10),new ce(6,3),new ce(-26,3)]),l=new st;l.position.copy(je(i,e,4)),l.rotation.y=-{r:0,d:-Math.PI/2,l:Math.PI,u:Math.PI/2}[t],ze.add(l);let c=new gt({color:Vs[n],transparent:!0,opacity:.3});for(let d=0;d<r;d++){let u=new me(new us(a),c);u.rotation.x=-Math.PI/2,u.position.z=(d-(r-1)/2)*o,l.add(u)}jl.push({m:c,key:s,g:l,x0:l.position.x})}var Ut=new Map;function sc(i,e,t=2){let n=new me(new El(e-3,e+3,48),new gt({color:Ws.clone(),transparent:!0,opacity:.95,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=t,i.add(n);let s=na(Kl,Ws.clone(),e*3,.35);return s.position.y=t-1,i.add(s),{ring:n,glow:s,color:Ws.clone()}}function $r(i,e,t,n,s,r,o){let a={id:i,type:e,x:t,y:n,title:s,size:r,tag:Zn,...o};return Ut.set(i,a),a}function nn(i,e,t,n,s,r="top"){let o=new st;o.position.copy(je(e,t,Tt)),ze.add(o);let a=44,l=30,c=n?new C(0,0,1):new C(1,0,0);o.add(new me(new rt(n?l:a,30,n?a:l),Vt.metal));let d=new gt({color:"#1d2327"}),u=Math.hypot(a,l)-4,h=Math.atan2(l,a);for(let v of[1,-1]){let R=new me(new rt(u,1,2.6),d);R.position.y=15.5,R.rotation.y=(n?Math.PI/2:0)+v*h,o.add(R)}let f={top:new C(0,0,-1),bottom:new C(0,0,1),left:new C(-1,0,0),right:new C(1,0,0)}[r],g=new st;g.position.copy(f.clone().multiplyScalar(l/2+2)).setY(20),o.add(g);let x=new me(new rt(30,4,5),Vt.red);x.position.x=15,g.add(x);let m=new me(new pi(6,14,10),Vt.red);m.position.x=31,g.add(m);let p=new me(new rt(3,4,14),Vt.red);p.position.x=22,g.add(p);let y=Math.atan2(-f.z,f.x),_=Math.atan2(-c.z,c.x);return g.rotation.y=y,$r(i,"valve",e,t,s,64,{key:i,lamp:sc(o,32,-10),wheel:g,wheelTarget:y,closedAngle:y,openAngle:y+Math.sign(Math.sin(_-y)||1)*Math.PI/2})}var m1=new gt({color:"#111518"}),ha=Tt+18;function kt(i,e,t,n,s,r=4){let o=Math.hypot(n-e,s-t),a=new me(new hn(o+r,r),m1);return a.rotation.x=-Math.PI/2,a.rotation.z=-Math.atan2(s-t,n-e),a.position.set((e+n)/2,0,(t+s)/2),a.renderOrder=12,i.add(a),a}function tm(i,e,t){let n=new ii(e.map(([r,o])=>new ce(r,-o))),s=new me(new us(n),t);return s.rotation.x=-Math.PI/2,s.position.y=-.5,s.renderOrder=11,i.add(s),s}function Dn(i,e,t,n=15){let s=document.createElement("canvas"),r=8;s.width=i.length*n*r*.7+20,s.height=n*r*1.3;let o=s.getContext("2d");o.font="bold "+n*r+"px Arial, sans-serif",o.fillStyle="#111518",o.textAlign="center",o.textBaseline="middle",o.fillText(i,s.width/2,s.height/2);let a=new Sn(s);a.colorSpace=wt,a.anisotropy=8;let l=new me(new hn(s.width/r,s.height/r),new gt({map:a,transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.copy(je(e,t,ha)),l.renderOrder=12,ze.add(l)}var nm=new Re("#1f9e7a"),xM=new Re("#111518");function Sm(i,e,t,n,s=["EXHAUST","KLINKET"],r=!1){let o=new st;o.position.copy(je(e,t,ha)),ze.add(o);let a=new Re("#8fb3c6"),l=new gt({color:a.clone(),transparent:!0,opacity:.42,depthWrite:!1}),c={color:Ws.clone()};if(r){let h=tm(o,[[-17,-13],[17,-13],[17,13],[-17,13]],l);return h.onBeforeRender=()=>{l.color.copy(z.running?c.color:a),l.opacity=z.running?.5:.42},kt(o,-17,-13,17,-13,2.6),kt(o,17,-13,17,13,2.6),kt(o,17,13,-17,13,2.6),kt(o,-17,13,-17,-13,2.6),kt(o,-11,11,11,-11,3),kt(o,-25,-20,-25,20,4),kt(o,25,-20,25,20,4),$r(i,"valve",e,t,n,64,{key:i,lamp:{ring:{material:c},glow:{material:{color:new Re}},color:Ws.clone(),on:nm}})}let d=[[[-26,-17],[-26,17],[0,0]],[[26,-17],[26,17],[0,0]]],u=new Re("#161b1f");for(let h of d){let f=tm(o,h,l);f.onBeforeRender=()=>{l.color.copy(z.running?c.color:u),l.opacity=z.running?.75:.95}}for(let h of d)for(let f=0;f<3;f++)kt(o,...h[f],...h[(f+1)%3],2.6);return kt(o,0,0,0,-40,4),kt(o,-16,-40,34,-40,4),kt(o,34,-40,34,-66,4),s.forEach((h,f)=>Dn(h,e+8,t-86-(s.length-1-f)*22,15)),$r(i,"valve",e,t,n,64,{key:i,lamp:{ring:{material:c},glow:{material:{color:new Re}},color:Ws.clone(),on:nm}})}function Tm(i,e,t,n,s){let r=new st;r.position.copy(je(t,n,Tt)),ze.add(r),r.add(new me(new rt(24,30,32),Vt.metal));let o=new me(new rt(30,3,4),new gt({color:"#14191c"}));o.position.y=16,r.add(o),r.add(new me(new vt(3.5,3.5,3,12),new gt({color:"#ffcf5a"}))).position.y=18;let a=new me(new rt(3,3,18),Vt.dark);a.position.set(0,16,-24),r.add(a);let l=new me(new rt(16,3,3),Vt.dark);return l.position.set(0,16,-33),r.add(l),o.rotation.y=Math.PI/2,$r(i,"flap",t,n,s,60,{key:e,lamp:sc(r,26,-10),blade:o,bladeTarget:Math.PI/2})}var im=(()=>{let e=((n,s)=>{let r=new C().crossVectors(s,n).normalize(),o=new C().crossVectors(n,r);return new Je().makeBasis(r,o,n)})(new C(.1943,.2092,-.9584).normalize(),new C(0,1,0)),t=new Je().makeBasis(new C(1,0,0),new C(0,0,-1),new C(0,1,0));return new ln().setFromRotationMatrix(t.multiply(e.transpose()))})();function so(i,e,t,n,s,r,o=!1){let a=new st;a.position.copy(je(e,t,Tt)),ze.add(a);let l=new st;l.position.set(-n*.8,40,-n*.42),a.add(l);let c=$r(i,"blower",e,t,s,n,{key:i,rotor:null,speed:0,angle:0,group:a,lamp:sc(l,10,0)});return Gl().then(d=>{let u=d.clone(!0),h=new st;h.add(u),h.quaternion.copy(im),a.add(h);let f=u.getObjectByName("Air_Inlet"),g=u.getObjectByName("Air_Outlet"),x=f?f.position.clone():new C(.2,.345,0),m=new C(.09,g?g.position.y:.722,-.265);h.updateMatrixWorld(!0);let p=new xn().setFromObject(h);if(h.scale.setScalar(n/(p.max.x-p.min.x)),o){let S=new st;S.scale.x=-1,a.add(S),S.add(h)}h.updateMatrixWorld(!0),a.updateMatrixWorld(!0);let y=h.localToWorld(x.clone()).sub(a.position);o&&(y.x=-y.x),h.position.sub(y),h.updateMatrixWorld(!0);let _=h.localToWorld(m.clone()),v=new C(0,1,0).applyQuaternion(im);c.rotor=u.getObjectByName("Rotor");let R=S=>[S.x+1e3,S.z+786,S.y],T=new xn().setFromObject(h).max.y+14;r(R(_),R(_.clone().addScaledVector(v,28)),T),ca()}).catch(d=>{console.error("Blower model failed",d);let u=document.querySelector("#vent-warning");u&&(u.textContent="\u26A0 Blower model did not load: "+(d?.message||d),u.className="",u.style.opacity="1")}),c}function Em(i,e,t,n,s){let r=new st;r.position.copy(je(t,n,Tt)),ze.add(r);let o=new mt({color:"#3b4448",metalness:.5,roughness:.45,emissive:"#ff5a10",emissiveIntensity:0}),a=110,l=44,c=80,d=new me(new rt(a-8,4,c-8),o);d.position.y=-l/2+4,r.add(d);for(let[_,v,R,T]of[[a,4,0,-c/2+2],[a,4,0,c/2-2],[4,c,-a/2+2,0],[4,c,a/2-2,0]]){let S=new me(new rt(_,l,v),o);S.position.set(R,0,T),r.add(S)}r.add(new Bn(new hs(new rt(a,l,c)),new In({color:"#1d2327"})));let u=[];for(let _=0;_<2;_++)for(let v=0;v<6;v++){let R=-a/2+14+v*(a-28)/5,T=_?13:-13,S=new me(new vt(2.6,3.2,4,10),new mt({color:"#20262a",metalness:.6,roughness:.4}));S.position.set(R,-l/2+8,T),r.add(S);let P=na(e1,"#ffffff",1,0);P.position.set(R,-2,T-7),P.renderOrder=8,r.add(P),u.push({f:P,x0:R,ph:Math.random()*6.28,sp:9+Math.random()*6})}let h=na(Kl,"#ff6a1a",1,0);h.scale.set(a*1.1,c*1.1,1),h.position.y=-6,h.renderOrder=7,r.add(h);let f=new me(new rt(a-6,2,c-6),new Bt({color:"#3a2a22",roughness:.05,transparent:!0,opacity:.32,clearcoat:1,depthWrite:!1}));f.position.y=l/2-1,f.renderOrder=9,r.add(f);let g=na(Kl,"#ff8a2a",230,0);g.position.y=10,g.renderOrder=9,r.add(g);let x=document.createElement("canvas");x.width=640,x.height=460;let m=new Sn(x);m.colorSpace=wt,m.anisotropy=8;let p=new me(new hn(a-4,c-4),new gt({map:m,transparent:!0,toneMapped:!1}));p.rotation.x=-Math.PI/2,p.position.y=l/2+1.5,p.renderOrder=10,r.add(p);let y=new st;return y.position.set(66,0,-46),r.add(y),$r(i,"burner",t,n,s,110,{key:e,lamp:sc(y,9,24),mat:o,glow:g,nozzles:u,ember:h,face:{c:x,tex:m,shown:""},label:s.replace("H\u2082 burner","H\u2082 BURNER")})}function _d(i,e,t){let n=tc(128,(a,l)=>{if(a.fillStyle=t==="cool"?"#4e94c4":"#ffffff",a.fillRect(0,0,l,l),t==="cool"){a.strokeStyle="rgba(255,255,255,.6)",a.lineWidth=4;for(let c=1;c<7;c++)a.beginPath(),a.moveTo(c*l/7,8),a.lineTo(c*l/7,l-8),a.stroke()}else{a.fillStyle="#1d2327";for(let c=0;c<9;c++)a.beginPath(),a.arc(l*(.15+c*.0875),l*(.15+c*.0875),4,0,7),a.fill()}}),s=new mt({color:t==="cool"?"#2f6f9e":"#46525a",metalness:.5,roughness:.4}),r=new mt({map:n,metalness:.3,roughness:.5}),o=new me(new rt(68,40,68),[s,s,r,s,s,s]);return o.rotation.y=Math.PI/4,o.position.copy(je(i,e,Tt)),ze.add(o),{side:s,face:r}}function Am(i,e,t){let n=new st;n.position.copy(je(i,e,Tt)),n.rotation.y=-{r:0,l:Math.PI}[t],ze.add(n);let s=new ii([new ce(-14,-30),new ce(16,-46),new ce(16,46),new ce(-14,30)]),r=new me(new Tl(s,{depth:30,bevelEnabled:!1}),Vt.metal);r.rotation.x=-Math.PI/2,r.position.y=-15,n.add(r);for(let o=-3;o<=3;o++){let a=new me(new rt(16,3,3),Vt.dark);a.position.set(8,16,o*11),n.add(a)}}var g1=new mt({color:"#8d989f",metalness:.7,roughness:.4});function $s(i,e=2.5){let t=new cs;for(let n=1;n<i.length;n++)t.add(new di(je(i[n-1][0],i[n-1][1],Tt-4),je(i[n][0],i[n][1],Tt-4)));ze.add(new me(new Fi(t,i.length*4,e,8,!1),g1))}function bd(i,e){let t=new me(new vt(5,5,8,14),xd);t.position.copy(je(i,e,Tt+14)),ze.add(t)}function Md(i,e){bd(i,e);let t=new me(new vt(6,6,10,14),Vt.metal);t.position.copy(je(i,e,Tt+14)),ze.add(t);let n=new me(new pi(7,14,10),Vt.dark);n.position.copy(je(i,e-14,Tt+18)),ze.add(n),$s([[i,e],[i,e-14]],2)}function Rm(i,e,t){let n=new st;n.position.copy(je(i,e+18,Tt)),ze.add(n);let s=new me(new vt(16,30,26,32,1,!0),Vt.glass);s.rotation.x=Math.PI/2,s.renderOrder=6,n.add(s);let r=new me(new Hn(30,2.4,8,32),xd);r.position.z=13,n.add(r);let o=new me(new fi(28,32),new gt({color:"#5d6b72",transparent:!0,opacity:.35}));o.position.z=12,n.add(o)}function x1(i,e){let t=new ii([new ce(-14,-14),new ce(14,-14),new ce(0,12)]),n=new me(new us(t),Vt.dark);n.rotation.x=-Math.PI/2,n.position.copy(je(i,e,Tt+16)),ze.add(n);let s=new me(new vt(16,16,26,20),Vt.metal);s.rotation.z=Math.PI/2,s.position.copy(je(i,e,Tt)),ze.add(s)}function v1(i,e,t="arrow"){let n=document.createElement("canvas");n.width=n.height=256;let s=new Sn(n);s.colorSpace=wt,s.anisotropy=fn.capabilities.getMaxAnisotropy();let r=new gt({map:s}),o=new mt({color:"#c9d2d7",metalness:.7,roughness:.3}),a=new me(new vt(20,20,8,32),[o,r,o]);a.position.copy(je(i,e,Tt)),ze.add(a);let l=null;return c=>{let d=Math.round(c);if(d===l)return;l=d;let u=n.getContext("2d");if(u.fillStyle="#ffffff",u.beginPath(),u.arc(128,128,120,0,7),u.fill(),u.strokeStyle="#1d2327",u.lineWidth=16,u.stroke(),u.fillStyle=u.strokeStyle="#1d2327",t==="V")u.save(),u.translate(128,128),u.rotate(-Math.PI/2),u.font="bold 150px Georgia, serif",u.textAlign="center",u.textBaseline="middle",u.fillText(t,0,10),u.restore();else{let h=-Math.PI*(.85-.7*Math.min(1,Math.max(0,(c-20)/200))),f=Math.cos(h),g=Math.sin(h),x=128-f*72,m=128-g*72,p=128+f*78,y=128+g*78;u.lineWidth=12,u.beginPath(),u.moveTo(x,m),u.lineTo(p-f*20,y-g*20),u.stroke(),u.beginPath(),u.moveTo(p,y),u.lineTo(p-f*40-g*22,y-g*40+f*22),u.lineTo(p-f*40+g*22,y-g*40-f*22),u.closePath(),u.fill()}s.needsUpdate=!0}}var vM=nc.filter(i=>i.x<1e3).sort((i,e)=>e.x-i.x),yM=nc.filter(i=>i.x>1e3).sort((i,e)=>e.x-i.x);Be("pitOut","J",i=>i.out+Ss(i),[[270,1300],[270,1095]],"dirty");Rm(270,1300,"in");Be("J","v123",i=>i.draught+Ss(i),[[270,1095],[270,1e3]],"dirty");Be("v123","TV",i=>i.draught+Ss(i),[[270,1e3],[270,360]],"dirty");Be("TV","v58",i=>i.draught+Ss(i),[[270,360],[196,360]],"dirty");Be("vent","TV","draught",[[300,320],[300,360],[270,360]],"room");{let i=new st;i.position.copy(je(300,312,Tt+18)),ze.add(i),kt(i,-22,0,22,0,6)}Be("J","H","header",[[270,1095],[385,1095]],"dirty");Be("H","v122","qm",[[385,1095],[385,1e3]],"dirty");Be("H","v134","qgPit",[[385,1095],[520,1095],[520,990]],"dirty");Be("v122","flt","qm",[[385,1e3],[385,760]],"dirty");Be("flt","S1","qm",[[385,760],[385,585]],"dirty");Be("S1","fa","qa",[[385,585],[385,440],[490,440]],"dirty");Be("S1","fb","qb",[[385,585],[490,585]],"dirty");Be("fa","h1","qa",[[490,440],[585,440]],"dirty");Be("fb","h2","qb",[[490,585],[595,585]],"dirty");Be("h1","J2","qa",[[695,440],[790,440],[790,512]],"clean");Be("h2","J2","qb",[[705,585],[790,585],[790,512]],"clean");Be("J2","clr","qm",[[790,512],[910,512]],"clean");Be("clr","S2","qm",[[910,512],[1035,512]],"clean");Be("S2","v109","q1",[[1035,512],[1035,420],[1140,420]],"clean");Be("S2","v110","q2",[[1035,512],[1035,665],[1150,665]],"clean");Be("J3","T117","qm",[[1445,450],[1545,450]],"clean");Be("T117","v114","toCompt",[[1545,450],[1580,450]],"clean");Be("v114","compartment","toCompt",[[1580,450],[1625,450]],"clean");Be("T117","v117","recirc",[[1545,450],[1545,960]],"clean");Be("v117","chk","recirc",[[1545,960],[1545,1020],[1595,1020]],"clean");Be("chk","J4","recirc",[[1595,1020],[1640,1020]],"clean");Be("compt","vin","inlet",[[1675,790],[1640,790],[1640,950]],"room");Be("vin","J4","inlet",[[1640,950],[1640,1020]],"room");Be("J4","pitIn","pitIn",[[1640,1020],[1640,1300]],"room");Rm(1640,1300,"out");Be("compt","fg","qgRoom",[[625,750],[560,750],[560,825]],"room");nn("v123",270,1e3,!0,"Valve 123","left");Sm("v58",196,360,"Exhaust Klinket 58");nn("v122",385,1e3,!0,"Valve 122","right");nn("v109",1140,420,!1,"Valve 109");nn("v110",1150,665,!1,"Valve 110");nn("v114",1580,450,!1,"Valve 114");nn("v117",1545,960,!0,"Valve 117","left");nn("vin",1640,950,!0,"Valve 118 (inlet from outside)","right");nn("v134",520,990,!0,"Valve 134","right");Tm("fa","a",490,440,"Flap 103 (burner 1)");Tm("fb","b",490,585,"Flap 103 (burner 2)");Object.assign(nn("fg",560,825,!0,"Galley flap","right"),{type:"flap",key:"g"});Em("h1","a",640,440,"H\u2082 burner 1");Em("h2","b",650,585,"H\u2082 burner 2");so("b1",1300,420,140,"Blower 1",([i,e,t],[n,s,r],o)=>{Be("v109","b1","q1",[[1140,420],[1300,420]],"clean"),ic(je(1298,420,Tt),new C(1,0,0),13),Be("b1","J3","q1",[[i,e,t],[n,s,r],[1445,s,r],[1445,450]],"clean")});so("b2",1300,665,140,"Blower 2",([i,e,t],[n,s,r],o)=>{Be("v110","b2","q2",[[1150,665],[1300,665]],"clean"),ic(je(1298,665,Tt),new C(1,0,0),13),Be("b2","J3","q2",[[i,e,t],[n,s,r],[1445,s,r],[1445,450]],"clean")});so("bg",650,880,122,"Galley blower",([i,e,t],[n,s,r],o)=>{Be("v134","bg","qgPit",[[520,990],[520,880],[650,880]],"dirty"),ic(je(648,880,Tt),new C(1,0,0),13),Be("fg","bg","qgRoom",[[560,825],[560,880]],"room"),wm("GJ",je(560,880,Tt),13),Be("bg","galley","qg",[[i,e,t],[n,s,r],[780,s,r]],"dirty"),io(782,s,1,0,"qg"),ri(830,s,"r","dirty","qg",2,26)});var sm=_d(385,760,"filter");_d(910,512,"cool");var Cm=new Re("#8e9ca3"),od=Cm.clone();{let i=new st;i.position.copy(je(0,890,ha)),ze.add(i),kt(i,318,0,328,0,3.5),kt(i,330,-11,330,11,3.5),kt(i,330,-11,342,-11,3.5),kt(i,330,11,342,11,3.5),kt(i,347,-13,347,13,3.5),kt(i,352,-13,352,13,3.5),kt(i,352,0,372,0,3.5)}function rm(i,e,t){let n=document.createElement("canvas");n.width=n.height=512;let s=new Sn(n);s.colorSpace=wt,s.anisotropy=8;let r=29,o=new me(new vt(r+3,r+3,8,40),new mt({color:"#c9d2d7",metalness:.75,roughness:.3}));o.position.copy(je(i,e,Tt)),ze.add(o);let a=new me(new fi(r,48),new gt({map:s,toneMapped:!1}));a.rotation.x=-Math.PI/2,a.position.copy(je(i,e,Tt+4.2)),a.renderOrder=3,ze.add(a);let l=-1,c=d=>(-225+Math.min(150,Math.max(0,d))/150*270)*Math.PI/180;return d=>{let u=d;if(u===l)return;l=u;let h=n.getContext("2d"),f=256;h.clearRect(0,0,512,512),h.fillStyle="#fbfcfd",h.beginPath(),h.arc(f,f,250,0,7),h.fill(),h.lineWidth=12,h.strokeStyle="#26323a",h.stroke();for(let[m,p,y]of[[0,40,"#2f7fd0"],[40,70,"#f08a24"],[70,150,"#d8322b"]])h.beginPath(),h.arc(f,f,205,c(m),c(p)),h.lineWidth=26,h.strokeStyle=y,h.stroke();h.strokeStyle="#26323a",h.fillStyle="#26323a",h.textAlign="center",h.textBaseline="middle";for(let m=0;m<=150;m+=10){let p=c(m),y=m%50===0,_=y?165:180;h.lineWidth=y?7:4,h.beginPath(),h.moveTo(f+218*Math.cos(p),f+218*Math.sin(p)),h.lineTo(f+_*Math.cos(p),f+_*Math.sin(p)),h.stroke(),y&&(h.font="bold 38px Arial",h.fillText(m,f+132*Math.cos(p),f+132*Math.sin(p)))}let g=d<40?"#2f7fd0":d<=70?"#e07b14":"#d8322b";h.font="bold 40px Arial",h.fillStyle="#4a5a64",h.fillText(t,f,f-70),h.font="bold 66px Arial",h.fillStyle=g,h.fillText(Math.round(d)+"\xB0C",f,f+118);let x=c(d);h.strokeStyle="#c8261c",h.lineWidth=12,h.lineCap="round",h.beginPath(),h.moveTo(f-40*Math.cos(x),f-40*Math.sin(x)),h.lineTo(f+190*Math.cos(x),f+190*Math.sin(x)),h.stroke(),h.fillStyle="#26323a",h.beginPath(),h.arc(f,f,22,0,7),h.fill(),s.needsUpdate=!0}}var om=[rm(632,690,"B1"),rm(694,690,"B2")];$s([[580,585],[580,690],[612,690]]);$s([[652,690],[674,690]]);$s([[714,690],[745,690],[745,585]]);$s([[845,512],[845,345],[877,345]]);$s([[917,345],[950,345],[950,512]]);var y1=v1(897,345,"V");$s([[1e3,1108],[1e3,1155]]);bd(1e3,1155);[[580,585],[745,585],[845,512],[950,512]].forEach(([i,e])=>bd(i,e));Md(755,440);Md(770,585);Md(990,512);x1(1595,1020);function _1(i,e){let t=new st;t.position.copy(je(i,e-22,Tt+10)),ze.add(t),t.add(new me(new rt(2.5,3,12),Vt.dark));for(let n of[-6,-11]){let s=new me(new rt(14,3,2.5),Vt.dark);s.position.z=n,t.add(s)}}[[445,440],[455,585],[728,440],[740,585],[1468,450],[1498,450],[1563,450]].forEach(([i,e])=>_1(i,e));for(let i of[-5,5]){let e=new me(new vt(17,17,3,20),Vt.dark);e.rotation.x=Math.PI/2,e.position.copy(je(385,1060+i,Tt)),ze.add(e)}{let i=new st;i.position.copy(je(385,950,Tt)),ze.add(i);let e=new me(new rt(18,3,2.5),Vt.dark);e.position.x=-22,i.add(e);let t=new me(new rt(2.5,3,10),Vt.dark);t.position.x=-31,i.add(t)}for(let i of[-6,0,6]){let e=new me(new Hn(15,2,8,24),Vt.dark);e.position.copy(je(385,842+i,Tt)),ze.add(e)}{let i=new me(new us(new ii([new ce(-13,-10),new ce(13,-10),new ce(0,14)])),new gt({color:"#5d6b72"}));i.rotation.x=-Math.PI/2,i.position.copy(je(270,630,Tt+18)),ze.add(i)}Am(1645,450,"r");Am(1690,790,"l");io(1665,450,1,0,"toCompt");ri(1720,450,"r","clean","toCompt");ri(1765,790,"l","room","inlet");io(1712,790,1,0,"inlet",!0,!1);ri(680,750,"l","room","qgRoom",1);ri(365,345,"l","room","draught",1);ri(360,1345,"l","dirty","out",2,40);ri(1600,1285,"l","room","pitIn",2,40);Zn="ext";var Xt=20,sa=-32,ra=218,bs=53,rc=105,wd=535;for(let i of["J5","D1","D2","D3"])$l.add(i);Object.assign(Jl,{vmr:24,ver:24,kl:27,aclr:50});Be("J5","vmr","aiuQ",[[bs,Xt],[-440,Xt]],"room");Be("aclr","J5","aiuQ",[[bs,rc],[bs,Xt]],"room");Be("J5","kl","aiuQ",[[bs,Xt],[wd,Xt]],"room");Be("kl","D1","aiuQ",[[wd,Xt],[620,Xt]],"room");Be("D1","D2","aiuQ",[[620,Xt],[1e3,Xt]],"room");Be("D2","D3","aiuQ",[[1e3,Xt],[1380,Xt]],"room");Be("D3","ver","aiuQ",[[1380,Xt],[1880,Xt]],"room");for(let[i,e]of[[1,620],[2,1e3],[3,1380]]){Be("D"+i,"pitUp"+i,"aiuQ",[[e,Xt],[e,Xt+52]],"room");let t=new st;t.position.copy(je(e,Xt-42,ha)),t.rotation.y=Math.PI,ze.add(t),kt(t,0,18,0,-14,4),kt(t,0,-16,-9,-4,4),kt(t,0,-16,9,-4,4)}nn("vmr",-440,Xt,!1,"M/R valve","top");nn("ver",1880,Xt,!1,"E/R valve","top");Sm("kl",wd,Xt,"Klinket",["KLINKET"]);_d(bs,rc,"cool");so("aiu",sa,ra,122,"Air Induction Unit blower",gd("ext",([i,e,t],[n,s,r])=>{Be("aiu","aclr","aiuQ",[[i,e,t],[n,s,r],[bs,s,r],[bs,rc]],"room"),ri(sa-55,ra,"r","room","aiuQ",1),jl[jl.length-1].glide=!0}));Dn("M/R",-440,Xt+44,17);Dn("E/R",120,Xt-40,17);Dn("E/R",1880,Xt-52,17);Dn("ENGINE ROOM",-205,1100,18);Dn("AIR INDUCTION UNIT",sa-106,ra-73,15);Dn("COOLER 806 4C",bs-120,rc,15);io(sa+12,ra,-1,0,"aiuQ",!0,!1);Zn=null;Dn("BATTERY PIT",1e3,1180,18);Dn("III rd COMPARTMENT",1e3,1500,14);Zn="ext";for(let i of["K1","K2","XJ","LJ","T6"])$l.add(i);Object.assign(Jl,{v124:24,v125:24,v126:20,v128:24,v129:24,vexA:24,vexB:24});var vi=360,Zs=250,Ln=620,vn=880,oc=700;Be("v58","K1",i=>i.m3+i.exq,[[196,vi],[40,vi]],"dirty");Be("K1","vexA","exq",[[40,vi],[-20,vi]],"dirty");Be("vexA","exb","exq",[[-20,vi],[-110,vi]],"dirty");Be("vexB","XJ","exq",[[-205,Zs],[-260,Zs]],"dirty");Be("XJ","out3",Ss,[[-260,Zs],[-260,185],[-320,185]],"dirty");Be("K1","v128","m3",[[40,vi],[40,oc]],"dirty");Be("v128","K2","m3",[[40,oc],[40,vn]],"dirty");Be("co2","v129","co2",[[184,vn],[120,vn]],"room");Be("v129","K2","co2",[[120,vn],[40,vn]],"room");Be("K2","std",i=>i.m3+i.co2,[[40,vn],[-60,vn]],"dirty");Be("T6","LJ","m3",[[-160,Ln],[-260,Ln]],"dirty");Be("T6","v126","ex",[[-160,Ln],[-160,Ln+95]],"dirty");Be("LJ","v124","none",[[-260,Ln],[-325,Ln]],"dirty");Be("LJ","v125","m3",[[-260,Ln],[-260,430]],"dirty");Be("v125","XJ","m3",[[-260,430],[-260,Zs]],"dirty");nn("vexA",-20,vi,!1,"Exhaust blower inlet valve","bottom");nn("vexB",-205,Zs,!1,"Exhaust blower outlet valve","top");nn("v129",120,vn,!1,"Valve 129 (CO\u2082 unit)","top");nn("v128",40,oc,!0,"Valve 128","right");nn("v125",-260,430,!0,"Valve 125","left");nn("v124",-325,Ln,!1,"Valve 124","top");nn("v126",-160,Ln+95,!0,"Valve 126","right");so("exb",-110,vi,105,"Exhaust Blower",gd("ext",([i,e,t],[n,s,r])=>{Be("exb","vexB","exq",[[i,e,t],[i,Zs,r],[-205,Zs]],"dirty")}),!0);so("std",-60,vn,105,"Standard Blower 127",gd("ext",([i,e,t],[n,s,r])=>{Be("std","T6","m3",[[i,e,t],[i,Ln,r],[-160,Ln]],"dirty")}),!0);io(-322,185,-1,-.18,Ss);ri(-345,185,"l","dirty",Ss,1);ri(235,vn,"l","room","co2",1);{let i=new st;i.position.copy(je(-260,215,ha)),ze.add(i),kt(i,0,12,0,-14,3.5),kt(i,0,-16,-8,-5,3.5),kt(i,0,-16,8,-5,3.5)}Dn("EXHAUST BLOWER",-110,vi+72,15);Dn("STANDARD BLOWER 127",-90,vn+80,15);Dn("FROM CARBON DIOXIDE",118,vn+86,13);Dn("AIR PURIFICATION UNIT",118,vn+107,13);{let i=[je(-370,52,2),je(192,52,2),je(192,1130,2),je(-370,1130,2),je(-370,52,2)],e=new Oi(new pt().setFromPoints(i),new Vo({color:"#1d2327",dashSize:14,gapSize:9}));e.computeLineDistances(),ze.add(e)}Zn="base";Be("v58","overboard","draught",[[196,360],[60,360]],"dirty");io(60,360,-1,0,"draught");ri(30,360,"l","dirty","draught",1);Zn=null;var Im=()=>({running:!1,open:{v58:!1,v123:!1,v122:!1,v134:!1,v109:!1,v110:!1,v114:!1,v117:!1,vin:!1,vmr:!1,ver:!1,kl:!1,v124:!1,v125:!1,v126:!1,v128:!1,v129:!1,vexA:!1,vexB:!1},flap:{a:!1,b:!1,g:!1},on:{b1:!1,b2:!1,bg:!1,aiu:!1,std:!1,exb:!1},set:{b1:1,b2:1,bg:1,aiu:1,std:1,exb:1},burn:{a:!1,b:!1},pit:{h2:0,Ta:Kt.ambient,Tb:Kt.ambient,Tcool:Kt.ambient,after:0,burnt:0}}),z=Im(),bt=sd({open:z.open,flap:z.flap,speed:{b1:0,b2:0,bg:0}}),jr=i=>i.type==="valve"?z.open[i.key]:i.type==="flap"?z.flap[i.key]:i.type==="blower"?z.on[i.key]:Tn&&z.burn[i.key],b1=i=>i.type==="blower"?z.on[i.key]?"RUNNING":"STOPPED":i.type==="burner"?jr(i)?"ON":"OFF":jr(i)?"OPEN":"CLOSED",M1=i=>i in z.open?z.open[i]:i==="fa"?z.flap.a:i==="fb"?z.flap.b:i==="fg"?z.flap.g:i in z.on?z.on[i]:!0;function w1(){let i=new Set(z.running?["pitOut","compt","vent","co2","aiu"]:[]);for(let e of ia)e.reached=!1;for(let e=!0;e;){e=!1;for(let t of ia)!t.reached&&i.has(t.from)&&M1(t.from)&&(t.reached=!0,e=!0,i.add(t.to))}}{let i=document.createElement("style");i.textContent=`#vent-warning,#h2-alarm{position:absolute;left:50%;transform:translateX(-50%);z-index:20;padding:10px 18px;border-radius:10px;font:700 15px/1.3 system-ui;box-shadow:0 6px 24px #0008;pointer-events:none;transition:opacity .3s;max-width:90%;text-align:center;background:#1d2224ee}
#vent-warning{top:18px;border:1.5px solid #e74c3c;color:#ff5a4d;opacity:0}#vent-warning.info{border-color:#22b45a;color:#bff5cf}
#h2-alarm{bottom:14px;border:1.5px solid #ffb020;color:#ffd27a;display:none!important}   /* client: H\u2082 warning banner removed */#h2-alarm.red{border-color:#ff4a3d;color:#ff8c84}`,document.head.append(i)}for(let i of Ut.values()){let e=document.createElement("button");e.className="part-button",e.setAttribute("aria-label",i.title),e.dataset.part=i.id,e.addEventListener("click",()=>Sd(i.id)),to.append(e),i.button=e}var ys=document.createElement("div");ys.id="vent-warning";ys.setAttribute("role","alert");Yn.append(ys);var Gs=document.createElement("div");Gs.id="h2-alarm";Gs.setAttribute("role","status");Yn.append(Gs);var am=0;function xi(i,e=!1){ys.textContent=i,ys.className=e?"info":"",ys.style.opacity="1",clearTimeout(am),am=setTimeout(()=>{ys.style.opacity="0"},e?2200:4e3)}var vs=i=>xi(i),lm={v58:"58",v123:"123",v122:"122",v134:"134",v109:"109",v110:"110",v114:"114",v117:"117",vin:"118"};function S1(i){let e=z.open,t=z.flap,n=[];return i==="aiu"||i==="std"||i==="exb"?n:i==="bg"?(!e.v134&&!t.g&&n.push("134 or the galley flap"),n):(e.v122||n.push("122"),!t.a&&!t.b&&n.push("a FLAP 103"),i==="b1"&&!e.v109&&n.push("109"),i==="b2"&&!e.v110&&n.push("110"),!e.v114&&!e.v117&&n.push("114 or 117"),n)}function T1(i){let e=z.open,t=z.flap,n=z.on,s=n.b1||n.b2,r=i.key;if(i.type==="valve"){if(r==="v109"&&n.b1)return"Stop Blower 1 before closing 109.";if(r==="v110"&&n.b2)return"Stop Blower 2 before closing 110.";if(r==="v122"&&s)return"Stop the running blower before closing 122.";if(r==="v134"&&n.bg&&!t.g)return"Stop the galley blower before closing 134."}else if(i.type==="flap"){if((r==="a"||r==="b")&&s&&!(r==="a"?t.b:t.a))return"Stop the blowers before closing the last FLAP 103.";if(r==="g"&&n.bg&&!e.v134)return"Stop the galley blower before closing its flap."}return""}var oa={};function Sd(i){let e=performance.now();if(i!=="v114"&&i!=="v117"&&e-(oa[i]??-1e9)<450)return;oa[i]=e;let t=Ut.get(i);if(!z.running){vs("\u26A0 Circuit is OFF \u2014 choose a mode or press Start first.");return}if(i==="v114"&&z.open.v114&&!Wi){Wi=!0,t.wheelTarget=(t.openAngle+t.closedAngle)/2,eo(),xi("Valve 114 \xB7 CRACKED OPEN",!0);return}if(i==="v126"){let s=!Ms;Ms=s,z.open.v126=s,t.wheelTarget=s?(t.openAngle+t.closedAngle)/2:t.closedAngle,xi("Valve 126 \xB7 "+(s?"CRACKED OPEN":"CLOSED"),!0),setTimeout(()=>gm(i,!s),0);return}if((i==="fa"||i==="fb")&&z.flap[t.key]&&yt!==4){xi("103 stays open \u2014 it opens automatically"+(yt?" in Mode "+yt:" with Start"),!0);return}let n=jr(t);if(t.type==="valve"||t.type==="flap"){let s=t.type==="valve"?z.open:z.flap;if(s[t.key]){let r=T1(t);if(r){vs("\u26A0 "+r);return}}s[t.key]=!s[t.key],i==="v114"&&(Wi=!1),(i==="v114"||i==="v117")&&eo(),t.wheel&&(t.wheelTarget=s[t.key]?t.openAngle:t.closedAngle),t.blade&&(t.bladeTarget=s[t.key]?0:Math.PI/2)}else if(t.type==="blower"){if(!z.on[t.key]&&!yt){let s=S1(t.key);if(s.length){vs("\u26A0 "+t.title+" cannot start \u2014 open "+s.join(", ")+" first.");return}}z.on[t.key]=!z.on[t.key],(i==="b1"||i==="b2")&&(z.on[i]&&(Xs=!0),Kn()),z.on[t.key]&&t.key!=="bg"&&!z.open.vin&&!z.open.v117&&setTimeout(()=>z.on[t.key]&&!z.open.vin&&!z.open.v117&&vs("\u26A0 118 is closed \u2014 the pit cannot draw fresh air."),1500)}else if(t.type==="burner"){z.burn[t.key]=!z.burn[t.key],Kn();let s=t.key==="a"?bt.qa:bt.qb;if(z.burn[t.key]&&s<=0){vs("\u26A0 "+t.title+" is ON but has no air \u2014 open 122 and its FLAP 103, and run a blower.");return}}xi(t.title+" \xB7 "+b1(t),!0),setTimeout(()=>gm(i,n),0)}var qr=(i,e,t)=>Gp({title:e,flow:t,speed:()=>Ut.get(i).speed,running:()=>z.on[i],setPoint:()=>z.set[i],setSpeed:n=>{z.set[i]=n},toggle:()=>{let n=z.on[i];return oa[i]=-1e9,Sd(i),z.on[i]===n?ys.textContent:""}}),ac=[["b1",1398,470,()=>qr("b1","Blower 1",()=>bt.q1)],["b2",1398,715,()=>qr("b2","Blower 2",()=>bt.q2)],["bg",705,925,()=>qr("bg","Galley blower",()=>bt.qg)],["cellsL",760,1350,()=>wu({side:"port",pressure:.145,title:"Battery cell \xB7 left bank (pit air out)"})],["cellsR",1550,1350,()=>wu({side:"stbd",pressure:.145,title:"Battery cell \xB7 right bank (fresh air in)"})]].map(([i,e,t,n])=>{let s=document.createElement("button");return s.className="vinfo",s.setAttribute("aria-label",i+" details"),s.innerHTML="<span>i</span>",s.addEventListener("click",n),to.append(s),{id:i,x:e,y:t,button:s}});{let i=document.createElement("style");i.textContent=`.vinfo{position:absolute;transform:translate(-50%,-50%);width:clamp(28px,calc(var(--k,1)*56px),84px);height:clamp(28px,calc(var(--k,1)*56px),84px);border:0;background:transparent;pointer-events:auto;padding:0;cursor:pointer}
.vinfo span{display:block;margin:auto;width:clamp(14px,calc(var(--k,1)*32px),52px);height:clamp(14px,calc(var(--k,1)*32px),52px);box-sizing:border-box;border-radius:50%;border:clamp(1px,calc(var(--k,1)*2.5px),3px) solid #1f3a33;color:#1f3a33;font:700 clamp(9px,calc(var(--k,1)*20px),32px)/1 Georgia,serif;display:grid;place-items:center;text-align:center;background:#ffffffd9}`,document.head.append(i)}var aa=document.querySelector("#start"),E1=document.querySelector("#reset");function Td(){for(let i of ia)i.fill=i.show=0;for(let i of yd)i.level=0;ta=0,Xs=Zr=!1,Ks.b1=Ks.b2=!1;for(let i in z.open)z.open[i]=!1;for(let i in z.flap)z.flap[i]=!1;for(let i in z.on)z.on[i]=!1;for(let i in z.burn)z.burn[i]=!1;for(let i of Ut.values())i.wheel&&(i.wheelTarget=i.closedAngle),i.blade&&(i.bladeTarget=Math.PI/2)}function lc(){aa.innerHTML=z.running?"<span>\u2161</span> Pause":"<span>\u25B6</span> Start",aa.setAttribute("aria-pressed",String(z.running))}aa.addEventListener("click",()=>{if(z.running=!z.running,!z.running)Td(),yt=0,Wi=Ms=!1;else{z.flap.a=z.flap.b=!0;for(let i of["fa","fb"])Ut.get(i).bladeTarget=0}lc(),Kn()});E1?.addEventListener("click",()=>{z.running=!1,yt=0,Wi=Ms=!1,Td(),Object.assign(z.pit,Im().pit),lc(),Kn(),xi("Circuit reset \u2014 all valves closed, H\u2082 cleared.",!0)});lc();{let i=document.createElement("style");i.textContent=`
.port-no{position:absolute;transform:translate(-50%,-50%);pointer-events:none;font:700 clamp(7px,calc(var(--k,1)*22px),36px)/1 Arial,sans-serif;color:#fff;background:#1d4f6e;border:2px solid #fff;border-radius:.5em;padding:.18em .42em;box-shadow:0 .15em .5em #0b2a3d55;white-space:nowrap;z-index:3}
.port-no.dim{background:#6b8494}
.vcard{position:absolute;font-family:Arial,sans-serif;color:#173f57;background:linear-gradient(180deg,#ffffffee,#eef5faee);border:1.5px solid #9dbcd2;border-radius:1em;box-shadow:0 .5em 1.6em #12405e26;pointer-events:auto;z-index:4}
.vcard.vent-pressure{transform:translate(-50%,-100%);animation:none;pointer-events:none;text-align:center;
 font-size:clamp(6px,calc(var(--k,1)*17px),24px);width:11.5em;padding:.55em .3em .7em;border-top:.32em solid #1f7fbf}
.vent-pressure h3{margin:0;font-size:.93em;letter-spacing:.1em}
.vent-pressure svg{display:block;width:8em;margin:.1em auto -.7em}
.vent-pressure output{font:bold 1.85em/1 Arial;font-variant-numeric:tabular-nums}
.vent-pressure small{font-size:1em;margin-left:.2em;font-weight:700}
.btemp{transform:translate(-50%,-50%);font-size:clamp(6px,calc(var(--k,1)*13px),26px);width:15em;padding:.7em .9em .8em;text-align:center}
.btemp h3,.modes h3{margin:0 0 .35em;font-size:.8em;letter-spacing:.14em;color:#3c6680}
.btemp .tv{font:700 2em/1.1 Arial;color:#2f7fd0;transition:color .3s}.btemp .tv small{font-size:.45em;margin-left:.15em}
#circuit{container-type:inline-size}
body.vent-compact .zoom-ctl{bottom:136px;right:10px}
@media(max-height:490px){body.vent-compact .zoom-ctl{flex-direction:row;align-items:center;bottom:126px;gap:3px}
 body.vent-compact .zoom-ctl button{width:36px;height:36px}}
.vent-controls{position:absolute;z-index:5;left:clamp(8px,1.5cqw,36px);top:50%;transform:translateY(-50%);width:clamp(184px,16cqw,272px);display:grid;gap:clamp(8px,2vh,24px);font:600 clamp(14px,1.1cqw,21px)/1.2 Arial,sans-serif;color:#102e58;max-height:96%;overflow:auto;touch-action:pan-y}
.vent-controls section{background:#ffffffed;border:1px solid #bacde3;box-shadow:0 3px 10px #0c356312;border-radius:14px;padding:6px}
.vent-controls button{display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;padding:8px;border:0;border-radius:9px;min-height:46px;background:transparent;color:inherit;text-align:left;font:inherit;cursor:pointer}
.vent-controls button:disabled{opacity:.58;cursor:default}
.vent-controls button:hover:not(:disabled){background:#e9f1fb}
.vent-controls [role=switch] span{display:flex;gap:5px;align-items:center;background:#e5ebf2;color:#48596f;border-radius:20px;padding:6px 8px;font:700 .82em Arial}
.vent-controls [role=switch] span:before{content:'';width:12px;height:12px;background:currentColor;border-radius:50%}
.vent-controls [aria-checked=true] span{background:#d8f4e5;color:#087348;flex-direction:row-reverse}
.heat-status{display:flex;justify-content:space-between;align-items:center;margin:0 9px 6px;color:#506782}
.heat-status strong{font:700 1.4em Arial;color:#1766a5}
.vent-controls .cancel-cycle[hidden]{display:none}
.vent-controls .cancel-cycle{justify-content:center;min-height:32px;font-size:.85em;color:#174c82}
.heat-track{height:5px;margin:0 9px 10px;background:#e0e8f2;border-radius:6px;overflow:hidden}
.heat-track i{display:block;width:0;height:100%;transition:width .1s linear}
.fan-options:not([hidden]){display:flex;gap:5px;margin-top:4px}
.fan-options button{justify-content:center;border:1px solid #b5cae0;background:#f3f7fd;font-size:.9em;padding:4px}
.fan-options button[aria-pressed=true]{color:white;background:#087348;border-color:#087348}
@container (max-width:740px){
 .vent-controls{top:auto;bottom:6px;left:1%;transform:none;width:98%;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:4px;font-size:12px}
 .vent-controls section{padding:3px;border-radius:10px}
 .vent-controls button{padding:3px;gap:3px;flex-wrap:wrap;justify-content:center;text-align:center}
 .vent-controls [role=switch] span{padding:4px 6px}
 .vent-controls [role=switch] span:before{width:8px;height:8px}
 .heat-status{margin:3px;flex-wrap:wrap}
 .heat-track{margin:4px}
 .fan-options button{min-width:0;min-height:36px}
 #circuit #viewport,#circuit #labels{bottom:118px}
}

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
@media(max-width:700px){.modes,.btemp{display:none}}`,document.head.append(i)}var ud=[];function js(i,e,t){to.append(i);let n={el:i,x:e,y:t};return ud.push(n),n}{let i=document.createElement("style");i.textContent=".nametag{position:absolute;transform:translate(-50%,-50%);pointer-events:none;white-space:nowrap;font:700 clamp(10px,calc(var(--k,1)*17px),24px)/1.15 Arial,sans-serif;color:#123a52;background:#ffffffee;border:1px solid #cfdde7;border-left:.28em solid #1f7fbf;border-radius:.55em;padding:.25em .6em .3em;box-shadow:0 .25em .7em #12405e22;z-index:3}",document.head.append(i);for(let[e,t,n]of[["Blower 1",1300,505],["Blower 2",1300,750],["Galley blower",650,955],["H\u2082 burner 1",560,470],["H\u2082 burner 2",565,618],["Cooler",910,572],["Filter",318,760]]){let s=document.createElement("div");s.className="nametag",s.textContent=e,js(s,t,n)}}var la=[["v58","58",196,398],["fa","103",490,398],["fb","103",490,628],["v109","109",1140,378],["v110","110",1150,708],["v114","114",1580,408],["v117","117",1500,960],["vin","118",1688,950],["v122","122",440,1055],["v123","123",222,1e3],["v134","134",575,1045],["fg","Galley flap",605,785],[null,"101",340,936],["v124","124",-325,Ln-45],["v125","125",-305,430],["v126","126",-112,Ln+95],["v128","128",88,oc],["v129","129",120,vn-48]];for(let[i,e,t,n]of la){let s=document.createElement("div");s.className="port-no",s.textContent=e,js(s,t,n).port=i,["v114","v117","vin"].includes(i)&&(s.style.pointerEvents="auto",s.style.cursor="pointer",s.onclick=()=>Ut.get(i).button.click())}{let i=[...document.querySelectorAll(".port-no")].find(t=>t.textContent==="Galley flap"),e=Ut.get("fg")?.button;if(i&&e){i.classList.add("hover-only");let t=0,n=r=>{clearTimeout(t),i.classList.toggle("peek",r)};e.addEventListener("pointerenter",r=>{r.pointerType==="mouse"&&n(!0)}),e.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&n(!1)}),addEventListener("pointermove",r=>{r.pointerType==="mouse"&&r.target!==e&&i.classList.contains("peek")&&n(!1)},{passive:!0}),e.addEventListener("pointerup",r=>{r.pointerType!=="mouse"&&(n(!0),t=setTimeout(()=>n(!1),2500))});let s=document.createElement("style");s.textContent="#circuit .port-no.hover-only{visibility:hidden;opacity:0!important;transition:opacity .2s,visibility .2s}#circuit .port-no.hover-only.peek{visibility:visible;opacity:1!important}",document.head.append(s)}}var Yr=null,qn=0,Tn=!1,Xs=!1,Zr=!1,Ks={b1:!1,b2:!1};function cm(i,e){return`<div class="fan-options" id="${i}" role="group" aria-label="${e}" hidden>
    <button type="button" data-fan="b1">Blower 1</button>
    <button type="button" data-fan="b2">Blower 2</button>
  </div>`}var yn=document.createElement("div");yn.className="vent-controls";yn.setAttribute("role","group");yn.setAttribute("aria-label","Ventilation controls");yn.innerHTML=`
  <section><button type="button" role="switch" data-switch="blowers" aria-controls="blower-options">Blowers<span></span></button>
    ${cm("blower-options","Blower controls")}
  </section>
  <section><button type="button" role="switch" data-switch="burner">Burner<span></span></button>
    <div class="heat-status"><strong>0\xB0C</strong><small>Off</small></div>
    <div class="heat-track"><i></i></div>
    <button type="button" class="cancel-cycle" hidden>Cancel restart</button>
  </section>
  <section><button type="button" role="switch" data-switch="interlock" aria-controls="interlock-options">Interlocking switch<span></span></button>
    ${cm("interlock-options","Interlocking selections")}
  </section>`;Yn.append(yn);var Pm=yn.querySelector(".cancel-cycle"),[Lm,ea,Dm]=yn.querySelectorAll("[role=switch]"),[dd,fd]=yn.querySelectorAll(".fan-options"),hm=yn.querySelector("strong"),um=yn.querySelector("small"),dm=yn.querySelector(".heat-track i"),cc=document.createElement("div");cc.className="vcard btemp";cc.innerHTML='<h3>BURNER TEMPERATURE</h3><div class="tv"><span>0</span><small>\xB0C</small></div>';var fm=cc.querySelector(".tv span");js(cc,1320,900);var ua=document.createElement("div");ua.className="vcard vent-pressure";var A1=Array.from({length:13},(i,e)=>`<line transform="rotate(${-135+22.5*e} 60 60)" x1="60" y1="12" x2="60" y2="${e%3?16:21}" stroke-width="${e%3?1.5:2.5}"/>`).join("");ua.innerHTML=`<h3>PIT VACUUM</h3>
<svg viewBox="0 0 120 120" aria-hidden="true">
  <circle cx="60" cy="60" r="57" fill="#f7fafc" stroke="#9db6c8" stroke-width="2"/>
  <path d="M23.23 96.77 A52 52 0 1 1 96.77 96.77" stroke="#2c87cf" stroke-width="6" fill="none"/>
  <g stroke="#24506b">${A1}</g>
  <g text-anchor="middle" fill="#24506b" font-size="12" font-weight="bold">
    <text x="37" y="87">0</text><text x="60" y="34">50</text><text x="83" y="87">100</text>
  </g>
  <line class="needle" x1="60" y1="60" x2="60" y2="17" stroke="#173f57" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="60" cy="60" r="5" fill="#173f57"/>
</svg><output aria-live="off" aria-label="Simulated pit vacuum in millimetres">0</output><small>mm</small>`;js(ua,1e3,1110);var R1=ua.querySelector("output"),C1=ua.querySelector(".needle"),ta=0,pm="";function Nm(i){let e=.145*((z.on.b1?z.set.b1:0)+(z.on.b2?z.set.b2:0)),t=e>ta?ed:td;ta+=(e-ta)*(1-Math.exp(-i/t));let n=Math.min(100,ta/.3*100),s=n.toFixed(0);pm!==s&&(R1.value=pm=s,C1.setAttribute("transform",`rotate(${-135+n/100*270} 60 60)`))}var I1=()=>z.burn.a||z.burn.b,Kr=i=>z.burn[i]?qn:0;function Um(i){let e=Cd(Yr===null?null:i-Yr),t=Tn;if(Tn=e.heating,t&&!Tn&&e.cutoff&&xi("\u{1F525} Burner reached 70 \xB0C \u2014 switched OFF automatically",!0),ea.getAttribute("aria-checked")!==String(Tn)&&(ea.setAttribute("aria-checked",String(Tn)),ea.querySelector("span").textContent=Tn?"ON":"OFF"),Pm.hidden=!0,ea.disabled=!z.running,um.textContent!==e.state&&(um.textContent=e.state),qn===e.temperature)return;qn=e.temperature,hm.textContent=qn+"\xB0C",fm.textContent=qn;let n=qn<40?"#1766a5":"#b35709";hm.style.color=fm.parentElement.style.color=dm.style.background=n,dm.style.width=100*qn/70+"%"}var Ql=0,Om=1;function Kn(){let i=Ql*1e3;I1()?Yr===null&&(Yr=i):Yr=null,Nm(0),Um(i);let e=[Xs,Zr];[Lm,Dm].forEach((t,n)=>{t.disabled=!z.running,t.setAttribute("aria-checked",String(e[n])),t.querySelector("span").textContent=e[n]?"ON":"OFF"}),dd.hidden=!Xs,fd.hidden=!Zr;for(let t of dd.children)t.setAttribute("aria-pressed",String(z.on[t.dataset.fan]));for(let t of fd.children)t.setAttribute("aria-pressed",String(Ks[t.dataset.fan]))}Lm.onclick=()=>{if(Xs=!Xs,!Xs)for(let i of["b1","b2"])z.on[i]&&(oa[i]=-1/0,Sd(i));Kn()};ea.onclick=()=>{if(Tn){z.burn.a=z.burn.b=!1,Kn();return}z.burn.a=z.burn.b=!0,Yr=Ql*1e3,Kn()};Pm.onclick=()=>{z.burn.a=z.burn.b=!1,Kn()};Dm.onclick=()=>{Zr=!Zr,Zr||(Ks.b1=Ks.b2=!1),Kn()};for(let i of fd.children)i.onclick=()=>{let e=i.dataset.fan;Ks[e]=!Ks[e],Kn()};for(let i of dd.children)i.onclick=()=>{let e=i.dataset.fan;oa[e]=-1/0,Ut.get(e).button.click()};Kn();var P1=[{h:46,core:"#eaf7ff",mid:"#3c9bff",bed:["#0b1626","#12304e"],led:"#46a8ff",word:"COOL"},{h:112,core:"#fff3c4",mid:"#ff9418",bed:["#1d0f05","#5a2a08"],led:"#ffa12a",word:"WARM"},{h:168,core:"#fff7d6",mid:"#ff3216",bed:["#260704","#7a1608"],led:"#ff4a32",word:"HOT"},{h:0,core:"#000000",mid:"#3a3f42",bed:["#0d0f10","#1a1d1f"],led:"#ff4a32",word:"OFF"}],L1=(()=>{let i=document.createElement("canvas");i.width=640,i.height=460;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,640,460);t.addColorStop(0,"#c9d0d4"),t.addColorStop(.5,"#9ea8ae"),t.addColorStop(1,"#7d878d"),e.fillStyle=t,e.fillRect(0,0,640,460);for(let n=0;n<900;n++){let s=Math.random()*460;e.strokeStyle=`rgba(${Math.random()<.5?"255,255,255":"40,48,52"},${.03+Math.random()*.05})`,e.lineWidth=1,e.beginPath(),e.moveTo(Math.random()*120,s),e.lineTo(520+Math.random()*120,s+(Math.random()-.5)*2),e.stroke()}return i})();function D1(i,e){let t=z.burn[i.key]&&Tn,n=t?qn<40?0:1:3,s=P1[n],r=performance.now(),o=t?1:0;i.mat.color.set("#59646a"),i.mat.emissive.set(s.mid),i.mat.emissiveIntensity=[0,.12,.28,0][n]*o,i.glow.material.color.set(s.mid),i.glow.material.opacity=[.05,.22,.42,0][n]*o*(.85+.15*Math.sin(r/160));let a=i.face;if(!a||r-(a.at||0)<70)return;a.at=r;let l=a.c.getContext("2d"),c=a.c.width,d=a.c.height,u=r/1e3,h=(S,P,w,M,D)=>{l.beginPath(),l.moveTo(S+D,P),l.arcTo(S+w,P,S+w,P+M,D),l.arcTo(S+w,P+M,S,P+M,D),l.arcTo(S,P+M,S,P,D),l.arcTo(S,P,S+w,P,D),l.closePath()};l.clearRect(0,0,c,d),l.save(),h(4,4,c-8,d-8,26),l.clip(),l.drawImage(L1,0,0,c,d),l.restore(),h(4,4,c-8,d-8,26),l.lineWidth=8,l.strokeStyle="#3e474c",l.stroke();for(let[S,P]of[[34,34],[c-34,34],[34,d-34],[c-34,d-34]]){let w=l.createRadialGradient(S-4,P-4,2,S,P,15);w.addColorStop(0,"#eef2f4"),w.addColorStop(1,"#5d676d"),l.fillStyle=w,l.beginPath();for(let M=0;M<6;M++){let D=M*Math.PI/3;l.lineTo(S+14*Math.cos(D),P+14*Math.sin(D))}l.closePath(),l.fill(),l.strokeStyle="#3e474c",l.lineWidth=2,l.stroke()}l.fillStyle="#2f383d",l.font="bold 26px Arial",l.textAlign="left",l.textBaseline="middle",l.fillText(i.label,66,36);let f=62,g=60,x=c-124,m=250;l.save(),h(f,g,x,m,18),l.clip();let p=l.createLinearGradient(0,g,0,g+m);p.addColorStop(0,s.bed[0]),p.addColorStop(1,s.bed[1]),l.fillStyle=p,l.fillRect(f,g,x,m),l.strokeStyle=n===1||n===2?"rgba(255,170,90,.18)":"rgba(120,170,230,.16)",l.lineWidth=2;for(let S=0,P=g+10;P<g+m;S++,P+=22)for(let w=f+(S%2?13:0);w<f+x;w+=26){l.beginPath();for(let M=0;M<6;M++){let D=Math.PI/6+M*Math.PI/3;l.lineTo(w+13*Math.cos(D),P+13*Math.sin(D))}l.closePath(),l.stroke()}if(n===1||n===2){let S=l.createRadialGradient(c/2,g+m,10,c/2,g+m,x*.7);S.addColorStop(0,n===2?"rgba(255,90,30,.55)":"rgba(255,150,40,.35)"),S.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=S,l.fillRect(f,g,x,m)}l.globalCompositeOperation="lighter";for(let S=0;S<7;S++){let P=f+42+S*(x-84)/6,w=g+m-22,M=.8+.14*Math.sin(u*9+S*1.7)+.08*Math.sin(u*23+S),D=s.h*M*o,H=16+s.h*.1,O=Math.sin(u*5+S*2.1)*H*.25,W=l.createLinearGradient(0,w,0,w-D);W.addColorStop(0,s.core),W.addColorStop(.35,s.mid),W.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=W,l.globalAlpha=.9,l.beginPath(),l.moveTo(P-H,w),l.bezierCurveTo(P-H,w-D*.45,P-H*.2+O,w-D*.7,P+O*1.6,w-D),l.bezierCurveTo(P+H*.2+O,w-D*.7,P+H,w-D*.45,P+H,w),l.closePath(),l.fill(),l.globalAlpha=1,l.fillStyle="#3a3f42",l.fillRect(P-9,w-2,18,10)}l.globalCompositeOperation="source-over",l.restore();let y=l.createLinearGradient(f,g,f+x,g+m);y.addColorStop(0,"rgba(255,255,255,.22)"),y.addColorStop(.35,"rgba(255,255,255,0)"),y.addColorStop(.6,"rgba(255,255,255,.07)"),y.addColorStop(1,"rgba(255,255,255,0)"),h(f,g,x,m,18),l.fillStyle=y,l.fill(),l.lineWidth=10,l.strokeStyle="#2a3236",l.stroke();let _=c/2-150,v=328,R=300,T=104;h(_,v,R,T,12),l.fillStyle="#0b0f11",l.fill(),l.lineWidth=5,l.strokeStyle="#2a3236",l.stroke(),l.textAlign="center",l.fillStyle=s.led,l.shadowColor=s.led,l.shadowBlur=18,l.font='bold 74px "Courier New", monospace',l.fillText(Kr(i.key)+"\xB0C",c/2-18,v+T/2+4),l.shadowBlur=0,l.font="bold 22px Arial",l.fillText(s.word,_+R-40,v+24),a.tex.needsUpdate=!0}function ql(i,e,t){let n=document.createElement("div");n.className="vinfo-card",n.setAttribute("role","dialog"),n.setAttribute("aria-label",i);let s=()=>"<div><h2>"+i+"</h2><p>"+e+"</p><dl>"+t().map(([a,l])=>"<dt>"+a+"</dt><dd>"+l+"</dd>").join("")+'</dl><button type="button">Close</button></div>';n.innerHTML=s(),document.body.append(n);let r=setInterval(()=>{let a=n.querySelector("dl");a&&(a.outerHTML="<dl>"+t().map(([l,c])=>"<dt>"+l+"</dt><dd>"+c+"</dd>").join("")+"</dl>")},400),o=()=>{clearInterval(r),n.remove()};n.addEventListener("click",a=>{(a.target===n||a.target.tagName==="BUTTON")&&o()})}var mm=i=>i<40?"Blue \xB7 below 40 \xB0C":i<=70?"Orange \xB7 40\u201370 \xB0C":"Red \xB7 above 70 \xB0C",N1=[["h1",572,400,()=>ql("H\u2082 burner 1","Catalytic hydrogen burner. Pit air passes through it after FLAP 103 and the hydrogen given off by the batteries is recombined with oxygen, which heats the air.",()=>[["Temperature",Kr("a")+" \xB0C"],["Colour",Tn&&z.burn.a&&qn>0?mm(qn):"Off"],["Air through it",Math.round(bt.qa)+" m\xB3/h"],["Flap 103",z.flap.a?"OPEN":"CLOSED"]])],["h2",582,545,()=>ql("H\u2082 burner 2","Second catalytic hydrogen burner, in parallel with burner 1 behind its own FLAP 103.",()=>[["Temperature",Kr("b")+" \xB0C"],["Colour",Tn&&z.burn.b&&qn>0?mm(qn):"Off"],["Air through it",Math.round(bt.qb)+" m\xB3/h"],["Flap 103",z.flap.b?"OPEN":"CLOSED"]])],["clr",960,470,()=>ql("Cooler","Air cooler after the burners. It takes the heat added by the burners back out before the air reaches blowers 1 and 2 (valves 109 / 110).",()=>[["Air through it",Math.round(bt.qm)+" m\xB3/h"],["Outlet temperature",Math.round(z.pit.Tcool)+" \xB0C"],["Air velocity (V)",bt.velocity.toFixed(1)+" m/s"]])],["flt",440,720,()=>ql("Filter","Filter on the suction line after valve 122. It cleans the pit air before the H\u2082 burners.",()=>[["Valve 122",z.open.v122?"OPEN":"CLOSED"],["Air through it",Math.round(bt.qm)+" m\xB3/h"]])]].map(([i,e,t,n])=>{let s=document.createElement("button");return s.className="vinfo",s.setAttribute("aria-label",i+" details"),s.innerHTML="<span>i</span>",s.addEventListener("click",n),to.append(s),{id:i,x:e,y:t,button:s}});ac.push(...N1);var U1=new Set(["exb","std","aiu"]);ac.push(...[["exb",-50,305,()=>qr("exb","Exhaust Blower",()=>bt.exq)],["std",-60,vn+108,()=>qr("std","Standard Blower 127",()=>bt.m3)],["aiu",sa+105,ra+48,()=>qr("aiu","Air Induction Unit blower",()=>bt.aiuQ)]].map(([i,e,t,n])=>{let s=document.createElement("button");return s.className="vinfo",s.setAttribute("aria-label",i+" details"),s.innerHTML="<span>i</span>",s.addEventListener("click",n),to.append(s),{id:i,x:e,y:t,button:s}}));var yt=0,Wi=!1,Ms=!1,O1="",F1=()=>z.open.v109&&z.on.b1||z.open.v110&&z.on.b2,ad=[["Open 103 (done when the mode is chosen)",()=>z.flap.a||z.flap.b,["fa","fb"]],["Open 109 (for Blower 1) or 110 (for Blower 2)",()=>z.open.v109||z.open.v110,["v109","v110"]],["Run the matching blower \u2014 109 \u2192 Blower 1, 110 \u2192 Blower 2",F1,()=>z.open.v109?["b1"]:z.open.v110?["b2"]:["b1","b2"]],["Open 114",()=>z.open.v114,["v114"]],["Open 117",()=>z.open.v117,["v117"]],["Open 122",()=>z.open.v122,["v122"]],["Crack 114 open \u2014 tap 114 again",()=>Wi,["v114"]]],B1=[["Open 103 (done when the mode is chosen)",()=>z.flap.a||z.flap.b,["fa","fb"]],["Open 118",()=>z.open.vin,["vin"]],["Open 123",()=>z.open.v123,["v123"]],["Open the Klinket 58",()=>z.open.v58,["v58"]],["Open 128",()=>z.open.v128,["v128"]],["Open 125",()=>z.open.v125,["v125"]],["Start the Standard Blower 127",()=>z.on.std,["std"]],["Crack 126 open \u2014 tap 126",()=>Ms,["v126"]]],k1=[["Open 118",()=>z.open.vin,["vin"]],["Open 123",()=>z.open.v123,["v123"]],["Open the Klinket",()=>z.open.kl,["kl"]],["Start the Air Induction Unit blower",()=>z.on.aiu,["aiu"]]],Js={3:{name:"Supply & exhaust",title:"Mode 3 \xB7 Ventilation of battery by supply and exhaust blower",steps:B1,note:"In the tubes 250 L/min \xB7 out 50 L/min"},4:{name:"Standard blower",title:"Mode 4 \xB7 Ventilation of battery by standard blower",steps:k1},1:{name:"Closed cycle",title:"Mode 1 \xB7 Ventilation of battery (closed cycle)",steps:ad},2:{name:"Into compt",title:"Mode 2 \xB7 Ventilation of battery into compartment",steps:[...ad,["Open 118 \u2014 air from outside",()=>z.open.vin,["vin"]]]},5:{name:"Mixed Regime",title:"Mode 5 \xB7 Ventilation of battery during urgent dive (Mixed Regime)",steps:[...ad,["Open 134",()=>z.open.v134,["v134"]],["Start the galley blower",()=>z.on.bg,["bg"]]]}};function Jr(){let i=Js[yt]?.steps||[],e=0;for(;e<i.length&&i[e][1]();)e++;return{st:i,i:e}}function da(i){if(yt=i,Wi=Ms=!1,O1="",Td(),z.running=!0,lc(),Kn(),i!==4){z.flap.a=z.flap.b=!0;for(let e of["fa","fb"])Ut.get(e).bladeTarget=0}xi(Js[i].title+(i===4?" \u2014 all ports closed":" \u2014 103 opened, all other ports closed"),!0),Ed(),eo(),document.querySelectorAll(".port-no").forEach((e,t)=>{(la[t][0]==="fa"||la[t][0]==="fb")&&(e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash"))})}var Gi=document.createElement("div");Gi.className="vcard modes";Gi.setAttribute("role","region");Gi.setAttribute("aria-label","Ventilation modes");js(Gi,1180,905);var Qo=[];function Ed(){let{st:i,i:e}=Jr(),t=Js[yt];Gi.style.display=t?"":"none";let n=(a,l,c)=>'<button type="button" data-m="'+a+'"'+(yt==a?' class="on"':"")+(c?' disabled title="Comes with the engine-room section"':"")+">Mode "+a+"<small>"+l+"</small></button>",s="<h3>BATTERY VENTILATION SYSTEMS"+(t?" \xB7 MODE "+yt:"")+"</h3>";if(!z.running)s+='<div class="hint">Press \u25B6 Start, then choose a mode (1\u20135) at the top of the screen.</div>';else if(!t)s+='<div class="hint">Choose a mode at the top of the screen: Mode 1, 2, 3, 4 or 5.</div>';else{s+='<div class="hint">'+t.title+'</div><div class="cur">'+(e<i.length?"<b>Step "+(e+1)+" / "+i.length+"</b> "+i[e][0]:"")+'</div><div class="dots">'+i.map((l,c)=>'<i class="'+(c<e?"d":c===e?"n":"")+'"></i>').join("")+"</div>";let a=Qr();s+=a?'<div class="msg bad">\u26A0 '+a+"</div>":e>=i.length?'<div class="msg ok">\u2713 '+t.title.split(" \xB7 ")[1]+" \u2014 complete"+(t.note?"<br>"+t.note:"")+"</div>":""}s!==Gi._html&&(Gi._html=s,Gi.innerHTML=s,Gi.querySelectorAll("[data-m]").forEach(a=>a.onclick=()=>da(+a.dataset.m)));let r=t&&e<i.length?typeof i[e][2]=="function"?i[e][2]():i[e][2]:[];for(let a of Ut.values())a.button.classList.toggle("next",r.includes(a.id));let o=t&&e<i.length?i[e][0].replace(/ \(done.*\)/,""):"";r.forEach((a,l)=>{let c=Qo[l];c||(c=Qo[l]=document.createElement("div"),c.className="tap-tip",to.append(c),c._a=js(c,0,0));let d=Ut.get(a),u=l>0;c.classList.toggle("below",u),c._a.x=d.x,c._a.y=u?d.y+d.size*.55+48:d.y-d.size*.55-30;let h="<b>\u{1F446} TAP HERE</b><span>"+o+"</span>";c.innerHTML!==h&&(c.innerHTML=h),c.style.display=""});for(let a=r.length;a<Qo.length;a++)Qo[a].style.display="none";for(let a of Qo)if(a.style.display!=="none"){let[l,c]=Hs(a._a.x,a._a.y,80);a.style.left=l+"px",a.style.top=c+"px"}}function Qr(){return yt?z.on.b1&&z.on.b2?"Both blowers running \u2014 operate a single blower (1 or 2).":z.open.v109&&z.on.b2&&!z.open.v110?"Wrong process: 109 is open but Blower 2 is running \u2014 109 goes with Blower 1.":z.open.v110&&z.on.b1&&!z.open.v109?"Wrong process: 110 is open but Blower 1 is running \u2014 110 goes with Blower 2.":z.open.v109&&z.open.v110?"Open only one of 109 / 110 for the single running blower.":"":""}function gm(i,e){if(!yt)return;let{st:t,i:n}=Jr();if(n>=t.length){let o=Qr();o&&vs("\u26A0 "+o);return}let s=typeof t[n][2]=="function"?t[n][2]():t[n][2],r=Qr();r?vs("\u26A0 "+r):!e&&!s.includes(i)&&!t.slice(0,n).some(o=>(typeof o[2]=="function"?o[2]():o[2]).includes(i))&&vs("\u26A0 Wrong step \u2014 next: "+t[n][0])}var z1={3:["fa","fb","vin","v123","v58","v125","v126","v128"],4:["vin","v123"],1:["fa","fb","v109","v110","v114","v117","v122"],2:["fa","fb","v109","v110","v114","v117","v122","vin"],5:["fa","fb","v109","v110","v114","v117","v122","v134"]},ws=document.createElement("div");ws.className="mode-bar";ws.setAttribute("role","toolbar");ws.setAttribute("aria-label","Ventilation mode");ws.innerHTML='<div class="ml">VENTILATION<br>MODE</div><div class="seg">'+[[1,"Closed cycle"],[2,"Into compartment"],[3,"Supply & exhaust"],[4,"Standard blower"],[5,"Mixed Regime"]].map(([i,e])=>'<button type="button" data-m="'+i+'"'+(Js[i]?"":' class="soon"')+"><b>"+i+"</b><span>Mode "+i+"<small>"+e+"</small></span></button>").join("")+"</div>";var pd={normal:[-40,775],ext:[2085,820]},xm=js(ws,...pd.normal);ws.querySelectorAll("button").forEach(i=>i.onclick=()=>{let e=+i.dataset.m;if(!Js[e]){xi("Mode "+e+" will be added with the engine-room section.",!0);return}da(e)});function Fm(i){md=i,[xm.x,xm.y]=i?pd.ext:pd.normal,no.visible=i,ec.visible=!i;for(let e of Ut.values())e.tag==="ext"&&e.button&&(e.button.style.display=i?"":"none");for(let e of ac)U1.has(e.id)&&(e.button.style.display=i?"":"none");document.querySelectorAll(".port-no").forEach((e,t)=>{let n=la[t][0];Ut.get(n)?.tag==="ext"&&(e.style.display=i?"":"none")}),fa()}var ro=document.createElement("label");ro.className="mode-select";ro.innerHTML='<span>MODE</span><select aria-label="Ventilation mode"><option value="">Select mode\u2026</option>'+[[1,"Closed cycle"],[2,"Into compartment"],[3,"Supply & exhaust"],[4,"Standard blower"],[5,"Mixed Regime"]].map(([i,e])=>'<option value="'+i+'">Mode '+i+" \xB7 "+e+"</option>").join("")+"</select>";document.querySelector("header .top-actions")?.prepend(ro);{let i=document.createElement("div");i.className="speed-select",i.setAttribute("role","radiogroup"),i.setAttribute("aria-label","Simulation speed"),i.innerHTML=[1,2,3].map(t=>'<button type="button" role="radio" data-x="'+t+'" aria-checked="'+(t===1)+'">'+t+"\xD7</button>").join(""),i.addEventListener("click",t=>{let n=+t.target.dataset?.x;n&&(Om=n,i.querySelectorAll("button").forEach(s=>s.setAttribute("aria-checked",String(+s.dataset.x===n))),xi("Speed "+n+"\xD7",!0))}),ro.after(i);let e=document.createElement("style");e.textContent=`.speed-select{display:flex;gap:4px;padding:4px;border-radius:14px;background:#ffffff;border:1px solid #d7e0e8;box-shadow:0 2px 10px #0b2a3d14;margin-right:6px}
.speed-select button{min-width:52px;min-height:44px;border:0;border-radius:10px;background:transparent;color:#1d3557;font:800 clamp(14px,.95vw,22px) Arial,sans-serif;cursor:pointer}
.speed-select button[aria-checked=true]{background:#0d2536;color:#fff}`,document.head.append(e)}var qs=ro.querySelector("select");qs.addEventListener("change",()=>{qs.value&&da(+qs.value)});{let i=document.createElement("style");i.textContent=`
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
.port-no.use{background:#ffffffec!important;scale:1.06;border-left-color:#1f7fbf!important;color:#0f4566!important;box-shadow:0 0 0 .18em #1f7fbf55,0 .2em .6em #12405e22}`,document.head.append(i)}function eo(){qs.value!==String(yt||"")&&(qs.value=yt?String(yt):""),ro.classList.toggle("on",!!yt),(yt===3||yt===4)!==md&&Fm(yt===3||yt===4),ws.classList.toggle("show",z.running),ws.querySelectorAll("button").forEach(e=>e.classList.toggle("on",+e.dataset.m===yt));let i=z1[yt]||null;document.querySelectorAll(".port-no").forEach((e,t)=>{let[n,s]=la[t],r=n&&Ut.get(n),o=!!(r&&z.running&&jr(r)),a=o&&(n==="v114"&&Wi||n==="v126"&&Ms);(n==="v114"||n==="v117"||n==="vin")&&r.button.setAttribute("aria-pressed",a?"mixed":String(o)),e.classList.toggle("use",!!i&&i.includes(n)),e.classList.toggle("dim",!!i&&!i.includes(n)),e.classList.toggle("is-open",o&&!a),e.classList.toggle("is-crack",a);let l=s+(a?"<em>CRACKED</em>":o?"<em>OPEN</em>":"");e.innerHTML!==l&&(e.innerHTML=l)})}setInterval(()=>{Ed(),eo()},250);Ed();eo();var ld=new C;function Hs(i,e,t=Tt){return ld.copy(je(i,e,t)).project(dn),[(ld.x+1)/2*Ys.clientWidth,(1-ld.y)/2*Ys.clientHeight]}var _s=1,gi={l:0,r:0,t:0,b:0};function ca(){let i=Ys.clientWidth,e=Ys.clientHeight;if(!i||!e)return;fn.getPixelRatio()!==cd()&&fn.setPixelRatio(cd()),fn.setSize(i,e);let[t,n,s,r]=md?[2340,1600,-205,-51]:[1940,1340,-10,109];document.body.classList.toggle("vent-compact",Yn.clientWidth<=740);let o=yn.offsetWidth+yn.offsetLeft+10,a=Yn.clientWidth>740?o:0,l=(i-a)/e;t+=90+gi.l+gi.r,n+=110+gi.t+gi.b,s+=(gi.r-gi.l)/2,r+=(gi.b-gi.t)/2;let c,d;l>t/n?(d=n/2,c=d*l):(c=t/2,d=c/l);let u=a*d/e;c+=u,s-=u;let h=c,f=d;c/=sn.z,d/=sn.z,sn.px=Math.max(-h*(1-1/sn.z),Math.min(h*(1-1/sn.z),sn.px)),sn.py=Math.max(-f*(1-1/sn.z),Math.min(f*(1-1/sn.z),sn.py)),Object.assign(dn,{left:s+sn.px-c,right:s+sn.px+c,top:-(r+sn.py)+d,bottom:-(r+sn.py)-d}),dn.updateProjectionMatrix(),_m.fit(),_s=e/(2*d);let g=Math.max(0,(44-(Ut.get("vin").x-Ut.get("v117").x)*_s)/2);for(let x of Ut.values()){let[m,p]=Hs(x.x,x.y),y=Math.max(44,x.size*_s),_=m+(x.id==="v117"?-g:x.id==="vin"?g:0);Object.assign(x.button.style,{left:_+"px",top:p+"px",width:y+"px",height:y+"px",minWidth:"44px",minHeight:"44px"})}for(let x of ac){let[m,p]=Hs(x.x,x.y,80);Object.assign(x.button.style,{left:m+"px",top:p+"px"})}for(let x of ud){let[m,p]=Hs(x.x,x.y,80);Object.assign(x.el.style,{left:m+"px",top:p+"px"})}for(let x of ud){let m=x.port&&Ut.get(x.port);if(!m)continue;let p=x.x-m.x,y=x.y-m.y,_=m.size/2+16,v=Math.abs(p)>=Math.abs(y),R=Math.min(Math.abs(p),Math.abs(y))>.6*Math.max(Math.abs(p),Math.abs(y)),T=Math.sign(p||1),S=Math.sign(y||1);if(R){let[M,D]=Hs(m.x+T*(m.size*.35+10),m.y+S*(m.size/2+10),80);Object.assign(x.el.style,{left:M+"px",top:D+"px",transform:"translate("+(T>0?"0":"-100%")+","+(S>0?"0":"-100%")+")"});continue}let[P,w]=v?Hs(m.x+T*_,m.y,80):Hs(m.x,m.y+S*_,80);Object.assign(x.el.style,{left:P+"px",top:w+"px",transform:v?p>=0?"translate(0,-50%)":"translate(-100%,-50%)":y>=0?"translate(-50%,0)":"translate(-50%,-100%)"})}Yn.style.setProperty("--k",String(_s))}Fm(!1);function fa(){if(gi={l:0,r:0,t:0,b:0},ca(),!(sn&&sn.z>1.001))for(let i=0;i<2;i++){let e=Yn.getBoundingClientRect(),t={l:0,r:0,t:0,b:0},n=14;for(let r of Yn.querySelectorAll("#labels > *")){if(r.offsetParent===null)continue;let o=r.getBoundingClientRect();o.width&&(t.l=Math.max(t.l,e.left+n+(Yn.clientWidth>740?yn.offsetLeft+yn.offsetWidth:0)-o.left),t.r=Math.max(t.r,o.right-(e.right-n)),t.t=Math.max(t.t,e.top+n-o.top),t.b=Math.max(t.b,o.bottom-(e.bottom-n)))}if(t.l+t.r+t.t+t.b<1)break;let s=1/_s;for(let r of"lrtb")gi[r]+=t[r]*s*1.05;ca()}}new ResizeObserver(fa).observe(Ys);window.visualViewport?.addEventListener("resize",fa);ca();requestAnimationFrame(fa);setTimeout(fa,1500);sn=Pd(fn.domElement,{worldPerPx:()=>1/_s,apply:ca});var H1=new Re,Yl=i=>typeof i=="function"?i(bt):i==="pitIn"?bt.inlet+bt.recirc:i==="out"?bt.out:bt[i]||0,Zl=0;function Bm(i){vd||Xr();let e=Math.min(.05,Math.max(0,Zl?(i-Zl)/1e3:.016))*Om;Zl=Math.max(Zl,i),Ql+=e;for(let h of Ut.values())if(h.type==="blower"){let f=z.on[h.key]?z.set[h.key]:0,g=f>h.speed?ed:td;h.speed+=(f-h.speed)*(1-Math.exp(-e/g)),!f&&h.speed<.002&&(h.speed=0),h.angle+=h.speed*$o*Math.PI*2*e,h.rotor&&(h.rotor.rotation.x=h.angle)}let t=h=>z.on[h]?Ut.get(h).speed:0;bt=sd({open:z.open,flap:z.flap,speed:{b1:t("b1"),b2:t("b2"),bg:t("bg")}});let n=z.open.v123&&z.open.v58&&z.open.v128&&z.open.v125;bt.m3=z.on.std&&n?250*t("std"):0,bt.ex=bt.m3&&Ms?50:0,bt.co2=z.on.std&&z.open.v129?120*t("std"):0,bt.exq=z.on.exb&&z.open.vexA&&z.open.vexB&&z.open.v58&&z.open.v123?200*t("exb"):0,bt.aiuQ=z.on.aiu&&z.open.kl?250*t("aiu"):0,Wi&&z.open.v114&&z.open.v117&&(bt.toCompt=bt.qm*.2,bt.recirc=bt.qm-bt.toCompt),Nm(e),Um(Ql*1e3);let s={a:Tn&&z.burn.a,b:Tn&&z.burn.b};Wp(z.pit,bt,z.running?e*jb/3600:0,e,z.running,s),z.pit.Ta=Kr("a"),z.pit.Tb=Kr("b"),w1();let r=H1.copy(Vs.dirty),o=_s*fn.getPixelRatio(),a=e*$p,l=i*$p;for(let h of ia)f1(h,a,h.reached?Yl(h.key):0,h.air==="dirty"?r:Vs[h.air],o,l);let c=.55+.35*Math.sin(l/260);for(let h of jl){if(h.glide){let f=Yl(h.key)>1,g=l/2600%1;if(!f){h.g.position.x=h.x0,h.m.opacity=.25;continue}h.g.position.x=h.x0-40+g*70,h.m.opacity=.95*Math.sin(g*Math.PI);continue}h.m.opacity=Yl(h.key)>1?c:.3}for(let h of Ut.values()){if(h.wheel&&(h.wheel.rotation.y+=(h.wheelTarget-h.wheel.rotation.y)*Math.min(1,e*6)),h.blade&&(h.blade.rotation.y+=(h.bladeTarget-h.blade.rotation.y)*Math.min(1,e*6)),h.type==="burner"){let g=Tn?Kr(h.key):0,x=Math.min(1,Math.max(0,(g-40)/80));D1(h,e),h.ember.material.opacity=0;let m=Math.min(1,Math.max(0,(x-.08)/.6)),p=i/1e3;for(let y of h.nozzles){let _=.72+.18*Math.sin(p*y.sp+y.ph)+.1*Math.sin(p*y.sp*2.3+y.ph*1.7);y.f.material.opacity=Math.min(1,m*1.4)*(.8+.2*_),y.f.scale.set(12+7*m*_,(12+34*m)*_,1),y.f.position.x=y.x0+Math.sin(p*7+y.ph)*.8}}let f=z.running?(h.type==="burner"?s[h.key]:jr(h))?h.lamp.on||Qp:jp:Ws;h.lamp.color.lerp(f,Math.min(1,e*8)),h.lamp.ring.material.color.copy(h.lamp.color),h.lamp.glow.material.color.copy(h.lamp.color)}om[0](z.pit.Ta),om[1](z.pit.Tb),y1(bt.velocity*30),od.lerp(z.running?z.open.v122?Qp:jp:Cm,Math.min(1,e*6)),sm.face.color.copy(od),sm.side.color.copy(od).multiplyScalar(.7);for(let h of yd)p1(h,a,Yl(h.key));for(let h of t1)h.material.opacity=z.running?Math.min(.75,.08+z.pit.h2/4*.67):0;let d=z.running?.7:0;for(let{b:h,sc:f}of nc)h.update(e,d,o*f);let u=z.pit.h2;z.running&&u>=nd?(Gs.style.display="block",Gs.className=u>=id?"red":"",Gs.textContent=u>=id?"\u26A0 H\u2082 DANGER "+u.toFixed(1)+" % \u2014 explosive limit reached, ventilate now":"\u26A0 H\u2082 HIGH "+u.toFixed(1)+" % \u2014 start the battery pit ventilation"):Gs.style.display="none";{let h=Jr();_m.update(e,z.running,!!yt&&h.i>=h.st.length&&!Qr(),z.running&&z.pit.h2>=nd||!!Qr())}fn.render(ze,dn),requestAnimationFrame(Bm)}requestAnimationFrame(Bm);addEventListener("pagehide",()=>{fn.dispose(),fn.forceContextLoss()});addEventListener("pageshow",i=>{i.persisted&&location.reload()});{let i={1:{name:"Ventilation of battery (closed cycle).",kind:"(Mode-1)"},2:{name:"Ventilation of battery into compartment.",kind:"(Mode-2)"},3:{name:"Ventilation of battery by supply and exhaust blower.",kind:"(Mode-3)"},4:{name:"Ventilation of battery by standard blower.",kind:"(Mode-4)"},5:{name:"Ventilation of battery during urgent dive (Mixed Regime).",kind:"(Mode-5)",urgent:!0}},e=null,t=()=>{e=qp({modes:i,list:!0,onOpen:n=>{e=null,da(n),eo()}})};t(),qs.addEventListener("change",()=>{qs.value?(e?.close(),e=null):e||t()})}{let i={start:"Start switches the ventilation circuit on.",fa:"Flap 103 opens the battery pit to the suction line, so the pit air, with its hydrogen, can be drawn out.",v109:"Valve 109 lines up Blower 1. Only the valve of the blower that runs is opened.",v110:"Valve 110 lines up Blower 2. Only the valve of the blower that runs is opened.",b1:"The blower draws the hydrogen-laden air out of the battery pit. Run only one blower.",b2:"The blower draws the hydrogen-laden air out of the battery pit. Run only one blower.",v122:"Valve 122 leads the pit air to the filter, which cleans it before the H2 burners burn off the hydrogen.",vin:"Valve 118 lets fresh air in from outside.",v134:"In an urgent dive, valve 134 and the galley blower take the battery air away quickly.",bg:"The galley blower helps move the air during an urgent dive.",std:"Standard Blower 127 supplies and exhausts the battery air in Mode 3.",aiu:"The Air Induction Unit blower brings the air in for Mode 4."},e=new Map([...Ut.values()].map(n=>[n.button,n.id])),t=n=>typeof n[2]=="function"?n[2]():n[2];Jp({circuit:"Circuit 2 \xB7 Battery ventilation systems",intro:"This circuit draws the air out of the battery pit to remove the hydrogen the cells give off, and burns the hydrogen in the H2 burners.",current(){if(!yt)return{text:"Choose a ventilation mode, 1 to 5, from the list on the screen.",ids:[],done:!1,why:"Each mode is a different way of ventilating the battery pit, depending on the boat's situation."};let{st:n,i:s}=Jr(),r=Js[yt];if(s>=n.length)return{text:r.title.split(" \xB7 ")[1]+" is complete."+(r.note?" "+r.note+".":""),ids:[],done:!0};if(!z.running)return{text:"Press Start to switch the circuit on.",ids:["start"],done:!1,why:i.start};let o=t(n[s]),a=o[0];return{text:"Mode "+yt+" \xB7 Step "+(s+1)+" of "+n.length+" \xB7 "+n[s][0],ids:o,done:!1,why:i[a]||i[{fb:"fa"}[a]]||""}},wrong:()=>Qr(),whyNot(n){if(!yt)return"";let{st:s,i:r}=Jr(),o=c=>lm[c]?"valve "+lm[c]:{b1:"Blower 1",b2:"Blower 2",fa:"flap 103",fb:"flap 103",bg:"the galley blower",std:"Standard Blower 127",aiu:"the Air Induction Unit blower",kl:"the Klinket",v58:"the Klinket 58"}[c]||"valve "+c.replace(/^v/,""),a=s.findIndex((c,d)=>d>r&&t(c).includes(n));if(a<0)return s.some(c=>t(c).includes(n))?"":"Not that one. "+o(n)[0].toUpperCase()+o(n).slice(1)+" is not used in Mode "+yt+".";let l=s.slice(r,a).map(c=>[...new Set(t(c).map(o))].join(" or "));return"Not yet. In Mode "+yt+", "+o(n)+" is opened after "+(l.length>1?l.slice(0,-1).join(", ")+" and "+l[l.length-1]:l[0])+"."},undid(n){let s=Ut.get(n);if(!yt||!s||jr(s))return!1;let{st:r,i:o}=Jr();return!r.slice(0,o+1).some(a=>t(a).includes(n))},perform(n){n==="start"?z.running||aa.click():Ut.get(n)?.button.click()},async prepare(){let n=yt,s=yt||1,r=document.querySelector('.vm-btn[data-m="'+s+'"]');return r?r.click():da(s),"I have set up Mode "+s+": "+Js[s].title.split(" \xB7 ")[1]+"."+(n?"":" To see another mode, choose it first.")},idOf:n=>n===aa?"start":e.get(n)||null,label:n=>n==="start"?"Start":Ut.get(n)?.title||n,settle:500})}})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
