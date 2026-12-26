if(!window.__insRan){window.__insRan=1;(()=>{var Jd=()=>document.documentElement.style.setProperty("--ui",Math.max(1,Math.min(3,Math.min(innerWidth/1920,innerHeight/1e3))).toFixed(3));Jd();addEventListener("resize",Jd);var Zd=document.querySelector("#offline-status"),ar=i=>{Zd&&(Zd.textContent=i)},d0=location.protocol==="file:"||window.BATTERY_PORTABLE===!0;if(d0)document.body.classList.add("offline-file"),ar("Offline copy \xB7 all 3D assets included");else{let i=()=>{navigator.onLine||ar("Offline \xB7 using saved 3D assets")};if(window.addEventListener("offline",i),window.addEventListener("online",()=>ar("Online \xB7 offline assets remain saved")),"serviceWorker"in navigator&&window.isSecureContext){let e=!1,t=!1;addEventListener("pointerdown",()=>{t=!0},{once:!0,capture:!0});let n=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{n&&!e&&!t&&(e=!0,location.reload())}),navigator.serviceWorker.addEventListener("message",r=>{r.data?.type==="OFFLINE_READY"&&ar(navigator.onLine?"Ready for offline use on this device":"Offline \xB7 using saved 3D assets")});let s=()=>navigator.serviceWorker.register("./sw.js").then(async r=>{let o=await navigator.serviceWorker.ready;o.active?.postMessage({type:"CHECK_OFFLINE"}),setTimeout(()=>o.active?.postMessage({type:"WARM"}),4e3),r.addEventListener("updatefound",()=>{let a=r.installing;a?.addEventListener("statechange",()=>{a.state==="activated"&&a.postMessage({type:"CHECK_OFFLINE"})})})}).catch(()=>ar("Use the downloadable copy for offline access"));document.readyState==="complete"?setTimeout(s,1500):addEventListener("load",()=>setTimeout(s,1500),{once:!0})}else ar("Download the offline copy to use without internet")}function $d(i,e,t,n){let s=new Set(e);for(let o of i)o.ready=!1,o.reached||(o.fill=0);let r=!0;for(;r;){r=!1;for(let o of i)!o.reached||o.ready||!s.has(o.from)||(o.ready=!0,o.fill===1&&!s.has(o.to)&&(s.add(o.to),r=!0))}for(let o of i){if(!o.ready){o.fill=0;continue}let a=o.drainOnly?32:n;o.fill=Math.min(1,o.fill+a*t/Math.max(1,o.len)),o.fill===1&&s.add(o.to)}return s}var Sc=()=>({T:0,firing:!1,cooling:!1});function jd(i,{running:e,air:t,armed:n,water:s},r){let o=i.firing,a=!1;!e||!t?(i.firing=i.cooling=!1,i.T=Math.max(0,i.T-6*r)):s||!n?(i.T=n&&i.T<25?Math.min(25,i.T+10*r):Math.min(i.T,Math.max(25,i.T-3*r)),(i.T<=40||!n)&&(i.cooling=!1),i.firing=n&&!i.cooling):i.T<40?(i.firing=!0,i.T=Math.min(40,i.T+10*r)):i.cooling?(i.firing=!1,i.T=Math.max(40,i.T-3*r),i.T<=40&&(i.cooling=!1)):(i.cooling=!1,i.firing=!0,i.T=Math.min(70,i.T+4*r),i.T>=70&&(i.firing=!1,i.cooling=!0,a=!0));let l=Math.round(i.T),c=!e||!t?l>0?"Cooling":"Off":i.cooling?s?"Cooling":"Off \xB7 cut off at 70 \xB0C":i.firing?s?"Cooled by water":"Heating":n?"Ready":"Room temperature";return{temperature:l,heating:i.firing,state:c,cutoff:a&&o}}var Qd=()=>document.documentElement.style.setProperty("--ui",Math.max(1,Math.min(innerWidth/1920,innerHeight/1080)).toFixed(3));Qd();addEventListener("resize",Qd);function ef(i,{worldPerPx:e,apply:t,baseDrag:n=null,min:s=1,max:r=4}){let o={z:1,px:0,py:0},a=()=>{let R=i.getBoundingClientRect();return[R.left+R.width/2,R.top+R.height/2]};function l(R,A,T){if(R=Math.min(r,Math.max(s,R)),Math.abs(R-o.z)<1e-4)return;let[I,M]=a(),w=e();o.px+=(A-I)*w*(1-o.z/R),o.py+=(T-M)*w*(1-o.z/R),o.z=R,o.z===1&&(o.px=0,o.py=0),t(),m()}let c=()=>{o.z=1,o.px=0,o.py=0,t(),m()},u=document.createElement("style");u.textContent=`.zoom-ctl{position:fixed;right:18px;bottom:18px;z-index:40;display:flex;flex-direction:column;gap:8px}
.zoom-ctl button{width:clamp(48px,3.2vw,72px);height:clamp(48px,3.2vw,72px);border-radius:14px;border:0;background:linear-gradient(180deg,#1b5574,#0d2536);color:#fff;font:800 clamp(22px,1.5vw,34px)/1 Arial,sans-serif;box-shadow:0 6px 18px #0b2a3d55;cursor:pointer;touch-action:manipulation}
.zoom-ctl button:active{transform:scale(.94)}.zoom-ctl button:disabled{opacity:.4}
.zoom-ctl .zl{font:800 clamp(11px,.7vw,15px)/1 Arial,sans-serif;color:#0d2536;background:#ffffffe6;border:1px solid #cfdde7;border-radius:10px;padding:6px 0;text-align:center}`,document.head.append(u);let d=document.createElement("div");d.className="zoom-ctl",d.setAttribute("role","group"),d.setAttribute("aria-label","Zoom"),d.innerHTML='<button type="button" data-z="in" aria-label="Zoom in">+</button><div class="zl">100%</div><button type="button" data-z="out" aria-label="Zoom out">\u2212</button><button type="button" data-z="reset" aria-label="Reset zoom">\u27F2</button>',document.body.append(d);let h=d.querySelector(".zl"),f=d.querySelector("[data-z=in]"),g=d.querySelector("[data-z=out]"),x=d.querySelector("[data-z=reset]");function m(){h.textContent=Math.round(o.z*100)+"%",f.disabled=o.z>=r,g.disabled=x.disabled=o.z<=s,i.style.cursor=o.z>1?"grab":""}d.addEventListener("click",R=>{let A=R.target.dataset?.z;if(!A)return;let[T,I]=a();A==="in"?l(o.z*1.4,T,I):A==="out"?l(o.z/1.4,T,I):c()}),m(),i.addEventListener("wheel",R=>{(R.ctrlKey||R.metaKey)&&(R.preventDefault(),R.stopPropagation(),l(o.z*Math.exp(-R.deltaY*.0025),R.clientX,R.clientY))},{passive:!1}),i.style.touchAction="none";let p=new Map,y=null,_=null;i.addEventListener("pointerdown",R=>{if(i.setPointerCapture?.(R.pointerId),p.set(R.pointerId,[R.clientX,R.clientY]),p.size===2){let[A,T]=[...p.values()];y={d:Math.hypot(A[0]-T[0],A[1]-T[1]),z:o.z},_=null}else p.size===1&&(_={x:R.clientX,y:R.clientY})}),i.addEventListener("pointermove",R=>{if(p.has(R.pointerId)){if(p.set(R.pointerId,[R.clientX,R.clientY]),y&&p.size>=2){let[A,T]=[...p.values()],I=Math.hypot(A[0]-T[0],A[1]-T[1]);y.d>0&&l(y.z*I/y.d,(A[0]+T[0])/2,(A[1]+T[1])/2);return}if(_){let A=R.clientX-_.x,T=R.clientY-_.y;if(_.x=R.clientX,_.y=R.clientY,o.z>1){let I=e();o.px-=A*I,o.py-=T*I,t(),i.style.cursor="grabbing"}else n&&n(A)}}});let v=R=>{p.delete(R.pointerId),p.size<2&&(y=null),p.size||(_=null,m())};return i.addEventListener("pointerup",v),i.addEventListener("pointercancel",v),o}var f0=0,tf=1,p0=2;var Ep=1,Qo=2,Di=3,mi=0,Tn=1,Jt=2,ls=0,cs=1,Oo=2,nf=3,sf=4,m0=5,ks=100,g0=101,x0=102,v0=103,y0=104,_0=200,b0=201,M0=202,w0=203,lh=204,ch=205,S0=206,T0=207,E0=208,A0=209,R0=210,C0=211,I0=212,P0=213,L0=214,hh=0,uh=1,dh=2,Nr=3,fh=4,ph=5,mh=6,gh=7,wu=0,D0=1,N0=2,hs=0,U0=1,O0=2,F0=3,ea=4,B0=5,k0=6,z0=7,rf="attached",H0="detached",Ap=300,Ur=301,Or=302,xh=303,vh=304,ql=306,gi=1e3,Oi=1001,Fo=1002,fn=1003,Su=1004;var Ar=1005;var Sn=1006,Po=1007;var pi=1008;var ki=1009,Rp=1010,Cp=1011,Bo=1012,Tu=1013,Hs=1014,ri=1015,ta=1016,Eu=1017,Au=1018,Fr=1020,Ip=35902,Pp=1021,Lp=1022,Vn=1023,Dp=1024,Np=1025,Ir=1026,Br=1027,Ru=1028,Cu=1029,Up=1030,Iu=1031;var Pu=1033,cl=33776,hl=33777,ul=33778,dl=33779,yh=35840,_h=35841,bh=35842,Mh=35843,wh=36196,Sh=37492,Th=37496,Eh=37808,Ah=37809,Rh=37810,Ch=37811,Ih=37812,Ph=37813,Lh=37814,Dh=37815,Nh=37816,Uh=37817,Oh=37818,Fh=37819,Bh=37820,kh=37821,fl=36492,zh=36494,Hh=36495,Op=36283,Vh=36284,Gh=36285,Wh=36286;var kr=2300,zr=2301,Tc=2302,of=2400,af=2401,lf=2402,V0=2500;var Fp=0,Yl=1,na=2,G0=3200,W0=3201;var Lu=0,X0=1,os="",At="srgb",xn="srgb-linear",Kl="linear",Ot="srgb";var lr=7680;var cf=519,q0=512,Y0=513,K0=514,Bp=515,Z0=516,J0=517,$0=518,j0=519,Xh=35044,Zn=35048;var hf="300 es",Fi=2e3,pl=2001,ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,Pr=Math.PI/180,Hr=180/Math.PI;function Gn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function en(i,e,t){return Math.max(e,Math.min(t,i))}function Du(i,e){return(i%e+e)%e}function Q0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function eg(i,e,t){return i!==e?(t-i)/(e-i):0}function Lo(i,e,t){return(1-t)*i+t*e}function tg(i,e,t,n){return Lo(i,e,1-Math.exp(-t*n))}function ng(i,e=1){return e-Math.abs(Du(i,e*2)-e)}function ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function og(i,e){return i+Math.random()*(e-i)}function ag(i){return i*(.5-Math.random())}function lg(i){i!==void 0&&(uf=i);let e=uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cg(i){return i*Pr}function hg(i){return i*Hr}function ug(i){return(i&i-1)===0&&i!==0}function dg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Zl={DEG2RAD:Pr,RAD2DEG:Hr,generateUUID:Gn,clamp:en,euclideanModulo:Du,mapLinear:Q0,inverseLerp:eg,lerp:Lo,damp:tg,pingpong:ng,smoothstep:ig,smootherstep:sg,randInt:rg,randFloat:og,randFloatSpread:ag,seededRandom:lg,degToRad:cg,radToDeg:hg,isPowerOfTwo:ug,ceilPowerOfTwo:dg,floorPowerOfTwo:fg,setQuaternionFromProperEuler:pg,normalize:Dt,denormalize:si},re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],_=s[4],v=s[7],R=s[2],A=s[5],T=s[8];return r[0]=o*x+a*y+l*R,r[3]=o*m+a*_+l*A,r[6]=o*p+a*v+l*T,r[1]=c*x+u*y+d*R,r[4]=c*m+u*_+d*A,r[7]=c*p+u*v+d*T,r[2]=h*x+f*y+g*R,r[5]=h*m+f*_+g*A,r[8]=h*p+f*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ec.makeScale(e,t)),this}rotate(e){return this.premultiply(Ec.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new ft;function kp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mg(){let i=ko("canvas");return i.style.display="block",i}var df={};function Co(i){i in df||(df[i]=!0,console.warn(i))}function gg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function xg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vt={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ot&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ot&&(i.r=Lr(i.r),i.g=Lr(i.g),i.b=Lr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===os?Kl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ff=[.64,.33,.3,.6,.15,.06],pf=[.2126,.7152,.0722],mf=[.3127,.329],gf=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);vt.define({[xn]:{primaries:ff,whitePoint:mf,transfer:Kl,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:pf,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:ff,whitePoint:mf,transfer:Ot,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:pf,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});var cr,qh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cr===void 0&&(cr=ko("canvas")),cr.width=e.width,cr.height=e.height;let n=cr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yg=0,ml=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ac(s[o].image)):r.push(Ac(s[o]))}else r=Ac(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _g=0,on=class i extends ds{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Sn,o=pi,a=Vn,l=ki,c=i.DEFAULT_ANISOTROPY,u=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Gn(),this.name="",this.source=new ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ap)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Ap;on.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(f+1)/2,R=(p+1)/2,A=(u+h)/4,T=(d+x)/4,I=(g+m)/4;return _>v&&_>R?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=T/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=T/r,s=I/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yh=class extends ds{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new on(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ml(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class extends Yh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gl=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kh=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==h||c!==f||u!==g){let m=1-a,p=l*h+c*f+u*g+d*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),A=Math.atan2(R,p*y);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}let v=a*y;if(l=l*m+h*v,c=c*m+f*v,u=u*m+g*v,d=d*m+x*v,m===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-a*f,e[t+2]=c*g+u*f+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new C,vf=new pn,Mn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vo),Ra.subVectors(this.max,vo),hr.subVectors(e.a,vo),ur.subVectors(e.b,vo),dr.subVectors(e.c,vo),es.subVectors(ur,hr),ts.subVectors(dr,ur),Ls.subVectors(hr,dr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ls.z,Ls.y,es.z,0,-es.x,ts.z,0,-ts.x,Ls.z,0,-Ls.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ls.y,Ls.x,0];return!Cc(t,hr,ur,dr,Ra)||(t=[1,0,0,0,1,0,0,0,1],!Cc(t,hr,ur,dr,Ra))?!1:(Ca.crossVectors(es,ts),t=[Ca.x,Ca.y,Ca.z],Cc(t,hr,ur,dr,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ai=[new C,new C,new C,new C,new C,new C,new C,new C],ti=new C,Aa=new Mn,hr=new C,ur=new C,dr=new C,es=new C,ts=new C,Ls=new C,vo=new C,Ra=new C,Ca=new C,Ds=new C;function Cc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),u=n.dot(Ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var bg=new Mn,yo=new C,Ic=new C,Dn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(Ic)),this.expandByPoint(yo.copy(e.center).sub(Ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new C,Pc=new C,Ia=new C,ns=new C,Lc=new C,Pa=new C,Dc=new C,Vr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pc.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Pc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ia),a=ns.dot(this.direction),l=-ns.dot(Ia),c=ns.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Pc).addScaledVector(Ia,h),f}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){Lc.subVectors(t,e),Pa.subVectors(n,e),Dc.crossVectors(Lc,Pa);let o=this.direction.dot(Dc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let l=a*this.direction.dot(Pa.crossVectors(ns,Pa));if(l<0)return null;let c=a*this.direction.dot(Lc.cross(ns));if(c<0||l+c>o)return null;let u=-a*ns.dot(Dc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,s,r,o,a,l,c,u,d,h,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,h,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,d,h,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mg,e,wg)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),is.crossVectors(n,Pn),is.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),is.crossVectors(n,Pn)),is.normalize(),La.crossVectors(Pn,is),s[0]=is.x,s[4]=La.x,s[8]=Pn.x,s[1]=is.y,s[5]=La.y,s[9]=Pn.y,s[2]=is.z,s[6]=La.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],R=n[15],A=s[0],T=s[4],I=s[8],M=s[12],w=s[1],P=s[5],J=s[9],G=s[13],Z=s[2],te=s[6],B=s[10],ce=s[14],V=s[3],fe=s[7],ye=s[11],be=s[15];return r[0]=o*A+a*w+l*Z+c*V,r[4]=o*T+a*P+l*te+c*fe,r[8]=o*I+a*J+l*B+c*ye,r[12]=o*M+a*G+l*ce+c*be,r[1]=u*A+d*w+h*Z+f*V,r[5]=u*T+d*P+h*te+f*fe,r[9]=u*I+d*J+h*B+f*ye,r[13]=u*M+d*G+h*ce+f*be,r[2]=g*A+x*w+m*Z+p*V,r[6]=g*T+x*P+m*te+p*fe,r[10]=g*I+x*J+m*B+p*ye,r[14]=g*M+x*G+m*ce+p*be,r[3]=y*A+_*w+v*Z+R*V,r[7]=y*T+_*P+v*te+R*fe,r[11]=y*I+_*J+v*B+R*ye,r[15]=y*M+_*G+v*ce+R*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*a*h+n*c*h+s*a*f-n*l*f)+x*(+t*l*f-t*c*h+r*o*h-s*o*f+s*c*u-r*l*u)+m*(+t*c*d-t*a*f-r*o*d+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*d+t*a*h+s*o*d-n*o*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=d*m*c-x*h*c+x*l*f-a*m*f-d*l*p+a*h*p,_=g*h*c-u*m*c-g*l*f+o*m*f+u*l*p-o*h*p,v=u*x*c-g*d*c+g*a*f-o*x*f-u*a*p+o*d*p,R=g*d*l-u*x*l-g*a*h+o*x*h+u*a*m-o*d*m,A=t*y+n*_+s*v+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=y*T,e[1]=(x*h*r-d*m*r-x*s*f+n*m*f+d*s*p-n*h*p)*T,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*T,e[3]=(d*l*r-a*h*r-d*s*c+n*h*c+a*s*f-n*l*f)*T,e[4]=_*T,e[5]=(u*m*r-g*h*r+g*s*f-t*m*f-u*s*p+t*h*p)*T,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*T,e[7]=(o*h*r-u*l*r+u*s*c-t*h*c-o*s*f+t*l*f)*T,e[8]=v*T,e[9]=(g*d*r-u*x*r-g*n*f+t*x*f+u*n*p-t*d*p)*T,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*d*r-u*n*c+t*d*c+o*n*f-t*a*f)*T,e[12]=R*T,e[13]=(u*x*s-g*d*s+g*n*h-t*x*h-u*n*m+t*d*m)*T,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*T,e[15]=(o*d*s-u*a*s+u*n*l-t*d*l-o*n*h+t*a*h)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,g=r*d,x=o*u,m=o*d,p=a*d,y=l*c,_=l*u,v=l*d,R=n.x,A=n.y,T=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+v)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(h+p))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+_)*T,s[9]=(m-y)*T,s[10]=(1-(h+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),a=fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let c=1/r,u=1/o,d=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Fi){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s),f,g;if(a===Fi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===pl)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Fi){let l=this.elements,c=1/(t-e),u=1/(n-s),d=1/(o-r),h=(t+e)*c,f=(n+s)*u,g,x;if(a===Fi)g=(o+r)*d,x=-2*d;else if(a===pl)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new C,ni=new nt,Mg=new C(0,0,0),wg=new C(1,1,1),is=new C,La=new C,Pn=new C,yf=new nt,_f=new pn,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _f.setFromEuler(this),this.setFromQuaternion(_f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var xl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sg=0,bf=new C,pr=new pn,Ci=new nt,Da=new C,_o=new C,Tg=new C,Eg=new pn,Mf=new C(1,0,0),wf=new C(0,1,0),Sf=new C(0,0,1),Tf={type:"added"},Ag={type:"removed"},mr={type:"childadded",child:null},Nc={type:"childremoved",child:null},Nt=class i extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new oi,n=new pn,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new ft}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Sf,e)}translateOnAxis(e,t){return bf.copy(e).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(_o,Da,this.up):Ci.lookAt(Da,_o,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Ci),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tf),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ag),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tf),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,Tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,Eg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Nt.DEFAULT_UP=new C(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new C,Ii=new C,Uc=new C,Pi=new C,gr=new C,xr=new C,Ef=new C,Oc=new C,Fc=new C,Bc=new C,kc=new Tt,zc=new Tt,Hc=new Tt,Ui=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Ii.subVectors(n,t),Uc.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Ii),l=ii.dot(Uc),c=Ii.dot(Ii),u=Ii.dot(Uc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return kc.setScalar(0),zc.setScalar(0),Hc.setScalar(0),kc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),Hc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(kc,r.x),o.addScaledVector(zc,r.y),o.addScaledVector(Hc,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Ii.subVectors(e,t),ii.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ii.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),xr.subVectors(r,n),Oc.subVectors(e,n);let l=gr.dot(Oc),c=xr.dot(Oc);if(l<=0&&c<=0)return t.copy(n);Fc.subVectors(e,s);let u=gr.dot(Fc),d=xr.dot(Fc);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(gr,o);Bc.subVectors(e,r);let f=gr.dot(Bc),g=xr.dot(Bc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(xr,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Ef.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Ef,a);let p=1/(m+x+h);return o=x*p,a=h*p,t.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=Du(e,1),t=en(t,0,1),n=en(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vc(o,r,e+1/3),this.g=Vc(o,r,e),this.b=Vc(o,r,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=zp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return vt.fromWorkingColorSpace(dn.copy(this),e),Math.round(en(dn.r*255,0,255))*65536+Math.round(en(dn.g*255,0,255))*256+Math.round(en(dn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=At){vt.fromWorkingColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Na);let n=Lo(ss.h,Na.h,t),s=Lo(ss.s,Na.s,t),r=Lo(ss.l,Na.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Se;Se.NAMES=zp;var Rg=0,mn=class extends ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Gn(),this.name="",this.blending=cs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lh&&(n.blendSrc=this.blendSrc),this.blendDst!==ch&&(n.blendDst=this.blendDst),this.blendEquation!==ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mt=class extends mn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new C,Ua=new re,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xh,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xh&&(e.usage=this.usage),e}};var vl=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yl=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cg=0,Hn=new nt,Gc=new Nt,vr=new C,Ln=new Mn,bo=new Mn,rn=new C,_t=class i extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kp(e)?yl:vl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Ln.min,bo.min),Ln.expandByPoint(rn),rn.addVectors(Ln.max,bo.max),Ln.expandByPoint(rn)):(Ln.expandByPoint(bo.min),Ln.expandByPoint(bo.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)rn.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(e,c),rn.add(vr)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new C,l[I]=new C;let c=new C,u=new C,d=new C,h=new re,f=new re,g=new re,x=new C,m=new C;function p(I,M,w){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,w),h.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(P),a[I].add(x),a[M].add(x),a[w].add(x),l[I].add(m),l[M].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,M=y.length;I<M;++I){let w=y[I],P=w.start,J=w.count;for(let G=P,Z=P+J;G<Z;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let _=new C,v=new C,R=new C,A=new C;function T(I){R.fromBufferAttribute(s,I),A.copy(R);let M=a[I];_.copy(M),_.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(A,M);let P=v.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,P)}for(let I=0,M=y.length;I<M;++I){let w=y[I],P=w.start,J=w.count;for(let G=P,Z=P+J;G<Z;G+=3)T(e.getX(G+0)),T(e.getX(G+1)),T(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new mt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Af=new nt,Ns=new Vr,Oa=new Dn,Rf=new C,Fa=new C,Ba=new C,ka=new C,Wc=new C,za=new C,Cf=new C,Ha=new C,ve=class extends Nt{constructor(e=new _t,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Wc.fromBufferAttribute(d,e),o?za.addScaledVector(Wc,u):za.addScaledVector(Wc.sub(t),u))}t.add(za)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(Oa.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Oa,Rf)===null||Ns.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Af.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(Af),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,R=_;v<R;v+=3){let A=a.getX(v),T=a.getX(v+1),I=a.getX(v+2);s=Va(this,p,e,n,c,u,d,A,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Va(this,o,e,n,c,u,d,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,R=_;v<R;v+=3){let A=v,T=v+1,I=v+2;s=Va(this,p,e,n,c,u,d,A,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,v=m+2;s=Va(this,o,e,n,c,u,d,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ig(i,e,t,n,s,r,o,a){let l;if(e.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===mi,a),l===null)return null;Ha.copy(a),Ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:i}}function Va(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Fa),i.getVertexPosition(l,Ba),i.getVertexPosition(c,ka);let u=Ig(i,e,t,n,Fa,Ba,ka,Cf);if(u){let d=new C;Ui.getBarycoord(Cf,Fa,Ba,ka,d),s&&(u.uv=Ui.getInterpolatedAttribute(s,a,l,c,d,new re)),r&&(u.uv1=Ui.getInterpolatedAttribute(r,a,l,c,d,new re)),o&&(u.normal=Ui.getInterpolatedAttribute(o,a,l,c,d,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new C,materialIndex:0};Ui.getNormal(Fa,Ba,ka,h.normal),u.face=h,u.barycoord=d}return u}var lt=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function g(x,m,p,y,_,v,R,A,T,I,M){let w=v/T,P=R/I,J=v/2,G=R/2,Z=A/2,te=T+1,B=I+1,ce=0,V=0,fe=new C;for(let ye=0;ye<B;ye++){let be=ye*P-G;for(let We=0;We<te;We++){let ot=We*w-J;fe[x]=ot*y,fe[m]=be*_,fe[p]=Z,c.push(fe.x,fe.y,fe.z),fe[x]=0,fe[m]=0,fe[p]=A>0?1:-1,u.push(fe.x,fe.y,fe.z),d.push(We/T),d.push(1-ye/I),ce+=1}}for(let ye=0;ye<I;ye++)for(let be=0;be<T;be++){let We=h+be+te*ye,ot=h+be+te*(ye+1),se=h+(be+1)+te*(ye+1),ue=h+(be+1)+te*ye;l.push(We,ot,ue),l.push(ot,se,ue),V+=6}a.addGroup(f,V,M),f+=V,h+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Gr(i[t]);for(let s in n)e[s]=n[s]}return e}function Pg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Lg={clone:Gr,merge:bn},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends mn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=Pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_l=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new C,If=new re,Pf=new re,Zt=class extends _l{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,If,Pf),t.subVectors(Pf,If)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yr=-90,_r=1,Zh=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(yr,_r,e,t);s.layers=this.layers,this.add(s);let r=new Zt(yr,_r,e,t);r.layers=this.layers,this.add(r);let o=new Zt(yr,_r,e,t);o.layers=this.layers,this.add(o);let a=new Zt(yr,_r,e,t);a.layers=this.layers,this.add(a);let l=new Zt(yr,_r,e,t);l.layers=this.layers,this.add(l);let c=new Zt(yr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},bl=class extends on{constructor(e,t,n,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ur,super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jh=class extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lt(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:ls});r.uniforms.tEquirect.value=t;let o=new ve(s,r),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=Sn),new Zh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xc=new C,Ug=new C,Og=new ft,Ni=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xc.subVectors(n,t).cross(Ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Og.getNormalMatrix(e),s=this.coplanarPoint(Xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Us=new Dn,Ga=new C,zo=class{constructor(e=new Ni,t=new Ni,n=new Ni,s=new Ni,r=new Ni,o=new Ni){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,h-c,m-f,v-p).normalize(),n[1].setComponents(l+r,h+c,m+f,v+p).normalize(),n[2].setComponents(l+o,h+u,m+g,v+y).normalize(),n[3].setComponents(l-o,h-u,m-g,v-y).normalize(),n[4].setComponents(l-a,h-d,m-x,v-_).normalize(),t===Fi)n[5].setComponents(l+a,h+d,m+x,v+_).normalize();else if(t===pl)n[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){return Us.center.set(0,0,0),Us.radius=.7071067811865476,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ga.x=s.normal.x>0?e.max.x:e.min.x,Ga.y=s.normal.y>0?e.max.y:e.min.y,Ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fg(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var gn=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*h-o;for(let _=0;_<c;_++){let v=_*d-r;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),R=y+1+c*(p+1),A=y+1+c*p;f.push(_,v,A),f.push(v,R,A)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$g=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ax=`#define PI 3.141592653589793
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
} // validated`,lx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cx=`vec3 transformedNormal = objectNormal;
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
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tx=`#ifdef USE_GRADIENTMAP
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
}`,Ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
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
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ux=`PhysicalMaterial material;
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
#endif`,Ox=`struct PhysicalMaterial {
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
}`,Fx=`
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,kx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,Kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$x=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ov=`#ifdef USE_NORMALMAP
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
#endif`,av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mv=`float getShadowMask() {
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
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sv=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`#include <common>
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
}`,Wv=`#if DEPTH_PACKING == 3200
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
}`,Xv=`#define DISTANCE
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
}`,qv=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`uniform float scale;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#define LAMBERT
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define MATCAP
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
}`,ny=`#define MATCAP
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
}`,iy=`#define NORMAL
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
}`,sy=`#define NORMAL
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
}`,ry=`#define PHONG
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
}`,oy=`#define PHONG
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
}`,ay=`#define STANDARD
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
}`,ly=`#define STANDARD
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
}`,cy=`#define TOON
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
}`,hy=`#define TOON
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
}`,uy=`uniform float size;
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
}`,dy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,py=`uniform vec3 color;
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
}`,my=`uniform float rotation;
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
}`,gy=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Bg,alphahash_pars_fragment:kg,alphamap_fragment:zg,alphamap_pars_fragment:Hg,alphatest_fragment:Vg,alphatest_pars_fragment:Gg,aomap_fragment:Wg,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:Kg,beginnormal_vertex:Zg,bsdfs:Jg,iridescence_fragment:$g,bumpmap_pars_fragment:jg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:tx,clipping_planes_vertex:nx,color_fragment:ix,color_pars_fragment:sx,color_pars_vertex:rx,color_vertex:ox,common:ax,cube_uv_reflection_fragment:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:hx,displacementmap_vertex:ux,emissivemap_fragment:dx,emissivemap_pars_fragment:fx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:xx,envmap_pars_fragment:vx,envmap_pars_vertex:yx,envmap_physical_pars_fragment:Ix,envmap_vertex:_x,fog_vertex:bx,fog_pars_vertex:Mx,fog_fragment:wx,fog_pars_fragment:Sx,gradientmap_pars_fragment:Tx,lightmap_pars_fragment:Ex,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Rx,lights_pars_begin:Cx,lights_toon_fragment:Px,lights_toon_pars_fragment:Lx,lights_phong_fragment:Dx,lights_phong_pars_fragment:Nx,lights_physical_fragment:Ux,lights_physical_pars_fragment:Ox,lights_fragment_begin:Fx,lights_fragment_maps:Bx,lights_fragment_end:kx,logdepthbuf_fragment:zx,logdepthbuf_pars_fragment:Hx,logdepthbuf_pars_vertex:Vx,logdepthbuf_vertex:Gx,map_fragment:Wx,map_pars_fragment:Xx,map_particle_fragment:qx,map_particle_pars_fragment:Yx,metalnessmap_fragment:Kx,metalnessmap_pars_fragment:Zx,morphinstance_vertex:Jx,morphcolor_vertex:$x,morphnormal_vertex:jx,morphtarget_pars_vertex:Qx,morphtarget_vertex:ev,normal_fragment_begin:tv,normal_fragment_maps:nv,normal_pars_fragment:iv,normal_pars_vertex:sv,normal_vertex:rv,normalmap_pars_fragment:ov,clearcoat_normal_fragment_begin:av,clearcoat_normal_fragment_maps:lv,clearcoat_pars_fragment:cv,iridescence_pars_fragment:hv,opaque_fragment:uv,packing:dv,premultiplied_alpha_fragment:fv,project_vertex:pv,dithering_fragment:mv,dithering_pars_fragment:gv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:yv,shadowmap_pars_vertex:_v,shadowmap_vertex:bv,shadowmask_pars_fragment:Mv,skinbase_vertex:wv,skinning_pars_vertex:Sv,skinning_vertex:Tv,skinnormal_vertex:Ev,specularmap_fragment:Av,specularmap_pars_fragment:Rv,tonemapping_fragment:Cv,tonemapping_pars_fragment:Iv,transmission_fragment:Pv,transmission_pars_fragment:Lv,uv_pars_fragment:Dv,uv_pars_vertex:Nv,uv_vertex:Uv,worldpos_vertex:Ov,background_vert:Fv,background_frag:Bv,backgroundCube_vert:kv,backgroundCube_frag:zv,cube_vert:Hv,cube_frag:Vv,depth_vert:Gv,depth_frag:Wv,distanceRGBA_vert:Xv,distanceRGBA_frag:qv,equirect_vert:Yv,equirect_frag:Kv,linedashed_vert:Zv,linedashed_frag:Jv,meshbasic_vert:$v,meshbasic_frag:jv,meshlambert_vert:Qv,meshlambert_frag:ey,meshmatcap_vert:ty,meshmatcap_frag:ny,meshnormal_vert:iy,meshnormal_frag:sy,meshphong_vert:ry,meshphong_frag:oy,meshphysical_vert:ay,meshphysical_frag:ly,meshtoon_vert:cy,meshtoon_frag:hy,points_vert:uy,points_frag:dy,shadow_vert:fy,shadow_frag:py,sprite_vert:my,sprite_frag:gy},De={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},fi={basic:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Se(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:bn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:bn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Se(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:bn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:bn([De.points,De.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:bn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:bn([De.common,De.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:bn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:bn([De.sprite,De.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:bn([De.common,De.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:bn([De.lights,De.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};fi.physical={uniforms:bn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Wa={r:0,b:0,g:0},Os=new oi,xy=new nt;function vy(i,e,t,n,s,r,o){let a=new Se(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,v=g(y);v===null?p(a,l):v&&v.isColor&&(p(v,1),_=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===ql)?(u===void 0&&(u=new ve(new lt(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Gr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Os.copy(_.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xy.makeRotationFromEuler(Os)),u.material.toneMapped=vt.getTransfer(v.colorSpace)!==Ot,(d!==v||h!==v.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=v,h=v.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ve(new gn(2,2),new Xt({name:"BackgroundMaterial",uniforms:Gr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=vt.getTransfer(v.colorSpace)!==Ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Wa,Hp(i)),n.buffers.color.setClear(Wa.r,Wa.g,Wa.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m}}function yy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(w,P,J,G,Z){let te=!1,B=d(G,J,P);r!==B&&(r=B,c(r.object)),te=f(w,G,J,Z),te&&g(w,G,J,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,v(w,P,J,G),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function d(w,P,J){let G=J.wireframe===!0,Z=n[w.id];Z===void 0&&(Z={},n[w.id]=Z);let te=Z[P.id];te===void 0&&(te={},Z[P.id]=te);let B=te[G];return B===void 0&&(B=h(l()),te[G]=B),B}function h(w){let P=[],J=[],G=[];for(let Z=0;Z<t;Z++)P[Z]=0,J[Z]=0,G[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:J,attributeDivisors:G,object:w,attributes:{},index:null}}function f(w,P,J,G){let Z=r.attributes,te=P.attributes,B=0,ce=J.getAttributes();for(let V in ce)if(ce[V].location>=0){let ye=Z[V],be=te[V];if(be===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(be=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(be=w.instanceColor)),ye===void 0||ye.attribute!==be||be&&ye.data!==be.data)return!0;B++}return r.attributesNum!==B||r.index!==G}function g(w,P,J,G){let Z={},te=P.attributes,B=0,ce=J.getAttributes();for(let V in ce)if(ce[V].location>=0){let ye=te[V];ye===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(ye=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(ye=w.instanceColor));let be={};be.attribute=ye,ye&&ye.data&&(be.data=ye.data),Z[V]=be,B++}r.attributes=Z,r.attributesNum=B,r.index=G}function x(){let w=r.newAttributes;for(let P=0,J=w.length;P<J;P++)w[P]=0}function m(w){p(w,0)}function p(w,P){let J=r.newAttributes,G=r.enabledAttributes,Z=r.attributeDivisors;J[w]=1,G[w]===0&&(i.enableVertexAttribArray(w),G[w]=1),Z[w]!==P&&(i.vertexAttribDivisor(w,P),Z[w]=P)}function y(){let w=r.newAttributes,P=r.enabledAttributes;for(let J=0,G=P.length;J<G;J++)P[J]!==w[J]&&(i.disableVertexAttribArray(J),P[J]=0)}function _(w,P,J,G,Z,te,B){B===!0?i.vertexAttribIPointer(w,P,J,Z,te):i.vertexAttribPointer(w,P,J,G,Z,te)}function v(w,P,J,G){x();let Z=G.attributes,te=J.getAttributes(),B=P.defaultAttributeValues;for(let ce in te){let V=te[ce];if(V.location>=0){let fe=Z[ce];if(fe===void 0&&(ce==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),ce==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor)),fe!==void 0){let ye=fe.normalized,be=fe.itemSize,We=e.get(fe);if(We===void 0)continue;let ot=We.buffer,se=We.type,ue=We.bytesPerElement,pe=se===i.INT||se===i.UNSIGNED_INT||fe.gpuType===Tu;if(fe.isInterleavedBufferAttribute){let oe=fe.data,Le=oe.stride,Ae=fe.offset;if(oe.isInstancedInterleavedBuffer){for(let Ne=0;Ne<V.locationSize;Ne++)p(V.location+Ne,oe.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ne=0;Ne<V.locationSize;Ne++)m(V.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Ne=0;Ne<V.locationSize;Ne++)_(V.location+Ne,be/V.locationSize,se,ye,Le*ue,(Ae+be/V.locationSize*Ne)*ue,pe)}else{if(fe.isInstancedBufferAttribute){for(let oe=0;oe<V.locationSize;oe++)p(V.location+oe,fe.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let oe=0;oe<V.locationSize;oe++)m(V.location+oe);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let oe=0;oe<V.locationSize;oe++)_(V.location+oe,be/V.locationSize,se,ye,be*ue,be/V.locationSize*oe*ue,pe)}}else if(B!==void 0){let ye=B[ce];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(V.location,ye);break;case 3:i.vertexAttrib3fv(V.location,ye);break;case 4:i.vertexAttrib4fv(V.location,ye);break;default:i.vertexAttrib1fv(V.location,ye)}}}}y()}function R(){I();for(let w in n){let P=n[w];for(let J in P){let G=P[J];for(let Z in G)u(G[Z].object),delete G[Z];delete P[J]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let J in P){let G=P[J];for(let Z in G)u(G[Z].object),delete G[Z];delete P[J]}delete n[w.id]}function T(w){for(let P in n){let J=n[P];if(J[w.id]===void 0)continue;let G=J[w.id];for(let Z in G)u(G[Z].object),delete G[Z];delete J[w.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function _y(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,n,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*h[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function by(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Vn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let I=T===ta&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ki&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ri&&!I)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:R,maxSamples:A}}function My(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ni,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=u(g,h,_,f);for(let R=0;R!==_;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(d[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function wy(i){let e=new WeakMap;function t(o,a){return a===xh?o.mapping=Ur:a===vh&&(o.mapping=Or),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xh||a===vh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Jh(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var fs=class extends _l{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rr=4,Lf=[.125,.215,.35,.446,.526,.582],zs=20,qc=new fs,Df=new Se,Yc=null,Kc=0,Zc=0,Jc=!1,Bs=(1+Math.sqrt(5))/2,br=1/Bs,Nf=[new C(-Bs,br,0),new C(Bs,br,0),new C(-br,0,Bs),new C(br,0,Bs),new C(0,Bs,-br),new C(0,Bs,br),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],ps=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Yc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yc,Kc,Zc),this._renderer.xr.enabled=Jc,e.scissorTest=!1,Xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ur||e.mapping===Or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:ta,format:Vn,colorSpace:xn,depthBuffer:!1},s=Uf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sy(r)),this._blurMaterial=Ty(r,e,t)}return s}_compileMaterial(e){let t=new ve(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,n,s){let a=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Df),u.toneMapping=hs,u.autoClear=!1;let f=new Mt({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),g=new ve(new lt,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Df),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Xa(s,y*_,p>2?_:0,_,_),u.setRenderTarget(s),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ur||e.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Of());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Xa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,qc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nf[(s-r-1)%Nf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ve(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*zs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):zs;m>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zs}`);let p=[],y=0;for(let T=0;T<zs;++T){let I=T/x,M=Math.exp(-I*I/2);p.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-n;let v=this._sizeLods[s],R=3*v*(s>_-Rr?s-_+Rr:0),A=4*(this._cubeSize-v);Xa(t,R,A,3*v,2*v),l.setRenderTarget(t),l.render(d,qc)}};function Sy(i){let e=[],t=[],n=[],s=i,r=i-Rr+1+Lf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Rr?l=Lf[o-i+Rr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let A=0;A<f;A++){let T=A%3*2/3-1,I=A>2?0:-1,M=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];y.set(M,x*g*A),_.set(h,m*g*A);let w=[A,A,A,A,A,A];v.set(w,p*g*A)}let R=new _t;R.setAttribute("position",new mt(y,x)),R.setAttribute("uv",new mt(_,m)),R.setAttribute("faceIndex",new mt(v,p)),e.push(R),s>Rr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Uf(i,e,t){let n=new zi(i,e,t);return n.texture.mapping=ql,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ty(i,e,t){let n=new Float32Array(zs),s=new C(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Of(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Ff(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Nu(){return`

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
	`}function Ey(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===xh||l===vh,u=l===Ur||l===Or;if(c||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new ps(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new ps(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ay(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Co("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ry(i,e,t,n){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let x=h.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let g in h)e.update(h[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(d){let h=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let R=y[_+0],A=y[_+1],T=y[_+2];h.push(R,A,A,T,T,R)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let R=_+0,A=_+1,T=_+2;h.push(R,A,A,T,T,R)}}else return;let m=new(kp(h)?yl:vl)(h,1);m.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Cy(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*o,g),t.update(f,n,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(h,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Iy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Py(i,e,t){let n=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*R*4*d),T=new gl(A,v,R,d);T.type=ri,T.needsUpdate=!0;let I=_*4;for(let w=0;w<d;w++){let P=m[w],J=p[w],G=y[w],Z=v*R*4*w;for(let te=0;te<P.count;te++){let B=te*I;f===!0&&(s.fromBufferAttribute(P,te),A[Z+B+0]=s.x,A[Z+B+1]=s.y,A[Z+B+2]=s.z,A[Z+B+3]=0),g===!0&&(s.fromBufferAttribute(J,te),A[Z+B+4]=s.x,A[Z+B+5]=s.y,A[Z+B+6]=s.z,A[Z+B+7]=0),x===!0&&(s.fromBufferAttribute(G,te),A[Z+B+8]=s.x,A[Z+B+9]=s.y,A[Z+B+10]=s.z,A[Z+B+11]=G.itemSize===4?s.w:1)}}h={count:d,texture:T,size:new re(v,R)},n.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ly(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ml=class extends on{constructor(e,t,n,s,r,o,a,l,c,u=Ir){if(u!==Ir&&u!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ir&&(n=Hs),n===void 0&&u===Br&&(n=Fr),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gp=new on,Bf=new Ml(1,1),Wp=new gl,Xp=new Kh,qp=new bl,kf=[],zf=[],Hf=new Float32Array(16),Vf=new Float32Array(9),Gf=new Float32Array(4);function Jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jl(i,e){let t=zf[e];t===void 0&&(t=new Int32Array(e),zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function Fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Gf.set(n),i.uniformMatrix2fv(this.addr,!1,Gf),nn(t,n)}}function By(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),nn(t,n)}}function ky(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),nn(t,n)}}function zy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Wy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bf.compareFunction=Bp,r=Bf):r=Gp,t.setTexture2D(e||r,s)}function Zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xp,s)}function Jy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qp,s)}function $y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wp,s)}function jy(i){switch(i){case 5126:return Dy;case 35664:return Ny;case 35665:return Uy;case 35666:return Oy;case 35674:return Fy;case 35675:return By;case 35676:return ky;case 5124:case 35670:return zy;case 35667:case 35671:return Hy;case 35668:case 35672:return Vy;case 35669:case 35673:return Gy;case 5125:return Wy;case 36294:return Xy;case 36295:return qy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return $y}}function Qy(i,e){i.uniform1fv(this.addr,e)}function e_(i,e){let t=Jr(e,this.size,2);i.uniform2fv(this.addr,t)}function t_(i,e){let t=Jr(e,this.size,3);i.uniform3fv(this.addr,t)}function n_(i,e){let t=Jr(e,this.size,4);i.uniform4fv(this.addr,t)}function i_(i,e){let t=Jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s_(i,e){let t=Jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function r_(i,e){let t=Jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function o_(i,e){i.uniform1iv(this.addr,e)}function a_(i,e){i.uniform2iv(this.addr,e)}function l_(i,e){i.uniform3iv(this.addr,e)}function c_(i,e){i.uniform4iv(this.addr,e)}function h_(i,e){i.uniform1uiv(this.addr,e)}function u_(i,e){i.uniform2uiv(this.addr,e)}function d_(i,e){i.uniform3uiv(this.addr,e)}function f_(i,e){i.uniform4uiv(this.addr,e)}function p_(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Gp,r[o])}function m_(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xp,r[o])}function g_(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qp,r[o])}function x_(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wp,r[o])}function v_(i){switch(i){case 5126:return Qy;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}var $h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jy(t.type)}},jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v_(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function Wf(i,e){i.seq.push(e),i.map[e.id]=e}function y_(i,e,t){let n=i.name,s=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),o=$c.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Wf(t,c===void 0?new $h(a,i,e):new jh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Qh(a),Wf(t,d)),t=d}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);y_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Xf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var __=37297,b_=0;function M_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var qf=new ft;function w_(i){vt._getMatrix(qf,vt.workingColorSpace,i);let e=`mat3( ${qf.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case Kl:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+M_(i.getShaderSource(e),o)}else return s}function S_(i,e){let t=w_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function T_(i,e){let t;switch(e){case U0:t="Linear";break;case O0:t="Reinhard";break;case F0:t="Cineon";break;case ea:t="ACESFilmic";break;case k0:t="AgX";break;case z0:t="Neutral";break;case B0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qa=new C;function E_(){vt.getLuminanceCoefficients(qa);let i=qa.x.toFixed(4),e=qa.y.toFixed(4),t=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function R_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Io(i){return i!==""}function Kf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(I_,L_)}var P_=new Map;function L_(i,e){let t=pt[e];if(t===void 0){let n=P_.get(e);if(n!==void 0)t=pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return eu(t)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(D_,N_)}function N_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function U_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ep?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function O_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ur:case Or:e="ENVMAP_TYPE_CUBE";break;case ql:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Or:e="ENVMAP_MODE_REFRACTION";break}return e}function B_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wu:e="ENVMAP_BLENDING_MULTIPLY";break;case D0:e="ENVMAP_BLENDING_MIX";break;case N0:e="ENVMAP_BLENDING_ADD";break}return e}function k_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=U_(t),c=O_(t),u=F_(t),d=B_(t),h=k_(t),f=A_(t),g=R_(r),x=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Io).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Io).join(`
`),p.length>0&&(p+=`
`)):(m=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),p=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?pt.tonemapping_pars_fragment:"",t.toneMapping!==hs?T_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,S_("linearToOutputTexel",t.outputColorSpace),E_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),o=eu(o),o=Kf(o,t),o=Zf(o,t),a=eu(a),a=Kf(a,t),a=Zf(a,t),o=Jf(o),a=Jf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,v=y+p+a,R=Xf(s,s.VERTEX_SHADER,_),A=Xf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,R),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(P){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(x).trim(),G=s.getShaderInfoLog(R).trim(),Z=s.getShaderInfoLog(A).trim(),te=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,A);else{let ce=Yf(s,R,"vertex"),V=Yf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+J+`
`+ce+`
`+V)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(G===""||Z==="")&&(B=!1);B&&(P.diagnostics={runnable:te,programLog:J,vertexShader:{log:G,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(R),s.deleteShader(A),I=new Dr(s,x),M=C_(s,x)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,__)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var H_=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nu(e),t.set(e,n)),n}},nu=class{constructor(e){this.id=H_++,this.code=e,this.usedTimes=0}};function V_(i,e,t,n,s,r,o){let a=new xl,l=new tu,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,w,P,J,G){let Z=J.fog,te=G.geometry,B=M.isMeshStandardMaterial?J.environment:null,ce=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),V=ce&&ce.mapping===ql?ce.image.height:null,fe=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ye=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,be=ye!==void 0?ye.length:0,We=0;te.morphAttributes.position!==void 0&&(We=1),te.morphAttributes.normal!==void 0&&(We=2),te.morphAttributes.color!==void 0&&(We=3);let ot,se,ue,pe;if(fe){let ee=fi[fe];ot=ee.vertexShader,se=ee.fragmentShader}else ot=M.vertexShader,se=M.fragmentShader,l.update(M),ue=l.getVertexShaderID(M),pe=l.getFragmentShaderID(M);let oe=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Ae=G.isInstancedMesh===!0,Ne=G.isBatchedMesh===!0,$e=!!M.map,ae=!!M.matcap,he=!!ce,L=!!M.aoMap,N=!!M.lightMap,O=!!M.bumpMap,ne=!!M.normalMap,X=!!M.displacementMap,q=!!M.emissiveMap,le=!!M.metalnessMap,E=!!M.roughnessMap,b=M.anisotropy>0,H=M.clearcoat>0,Y=M.dispersion>0,Q=M.iridescence>0,K=M.sheen>0,Re=M.transmission>0,_e=b&&!!M.anisotropyMap,we=H&&!!M.clearcoatMap,je=H&&!!M.clearcoatNormalMap,ge=H&&!!M.clearcoatRoughnessMap,Te=Q&&!!M.iridescenceMap,Ve=Q&&!!M.iridescenceThicknessMap,Ke=K&&!!M.sheenColorMap,Ue=K&&!!M.sheenRoughnessMap,ht=!!M.specularMap,it=!!M.specularColorMap,St=!!M.specularIntensityMap,F=Re&&!!M.transmissionMap,Ce=Re&&!!M.thicknessMap,ie=!!M.gradientMap,de=!!M.alphaMap,Ee=M.alphaTest>0,Ie=!!M.alphaHash,st=!!M.extensions,It=hs;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(It=i.toneMapping);let Kt={shaderID:fe,shaderType:M.type,shaderName:M.name,vertexShader:ot,fragmentShader:se,defines:M.defines,customVertexShaderID:ue,customFragmentShaderID:pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ne,batchingColor:Ne&&G._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&G.instanceColor!==null,instancingMorph:Ae&&G.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:xn,alphaToCoverage:!!M.alphaToCoverage,map:$e,matcap:ae,envMap:he,envMapMode:he&&ce.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:N,bumpMap:O,normalMap:ne,displacementMap:h&&X,emissiveMap:q,normalMapObjectSpace:ne&&M.normalMapType===X0,normalMapTangentSpace:ne&&M.normalMapType===Lu,metalnessMap:le,roughnessMap:E,anisotropy:b,anisotropyMap:_e,clearcoat:H,clearcoatMap:we,clearcoatNormalMap:je,clearcoatRoughnessMap:ge,dispersion:Y,iridescence:Q,iridescenceMap:Te,iridescenceThicknessMap:Ve,sheen:K,sheenColorMap:Ke,sheenRoughnessMap:Ue,specularMap:ht,specularColorMap:it,specularIntensityMap:St,transmission:Re,transmissionMap:F,thicknessMap:Ce,gradientMap:ie,opaque:M.transparent===!1&&M.blending===cs&&M.alphaToCoverage===!1,alphaMap:de,alphaTest:Ee,alphaHash:Ie,combine:M.combine,mapUv:$e&&x(M.map.channel),aoMapUv:L&&x(M.aoMap.channel),lightMapUv:N&&x(M.lightMap.channel),bumpMapUv:O&&x(M.bumpMap.channel),normalMapUv:ne&&x(M.normalMap.channel),displacementMapUv:X&&x(M.displacementMap.channel),emissiveMapUv:q&&x(M.emissiveMap.channel),metalnessMapUv:le&&x(M.metalnessMap.channel),roughnessMapUv:E&&x(M.roughnessMap.channel),anisotropyMapUv:_e&&x(M.anisotropyMap.channel),clearcoatMapUv:we&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&x(M.sheenRoughnessMap.channel),specularMapUv:ht&&x(M.specularMap.channel),specularColorMapUv:it&&x(M.specularColorMap.channel),specularIntensityMapUv:St&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:Ce&&x(M.thicknessMap.channel),alphaMapUv:de&&x(M.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(ne||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!te.attributes.uv&&($e||de),fog:!!Z,useFog:M.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Le,skinning:G.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:We,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:$e&&M.map.isVideoTexture===!0&&vt.getTransfer(M.map.colorSpace)===Ot,decodeVideoTextureEmissive:q&&M.emissiveMap.isVideoTexture===!0&&vt.getTransfer(M.emissiveMap.colorSpace)===Ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Jt,flipSided:M.side===Tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:st&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&M.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)w.push(P),w.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(w,M),_(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function y(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function _(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=g[M.type],P;if(w){let J=fi[w];P=Lg.clone(J.uniforms)}else P=M.uniforms;return P}function R(M,w){let P;for(let J=0,G=u.length;J<G;J++){let Z=u[J];if(Z.cacheKey===w){P=Z,++P.usedTimes;break}}return P===void 0&&(P=new z_(i,w,M,r),u.push(P)),P}function A(M){if(--M.usedTimes===0){let w=u.indexOf(M);u[w]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:A,releaseShaderCache:T,programs:u,dispose:I}}function G_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function W_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,h,f,g,x,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function a(d,h,f,g,x,m){let p=o(d,h,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,h,f,g,x,m){let p=o(d,h,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||W_),n.length>1&&n.sort(h||jf),s.length>1&&s.sort(h||jf)}function u(){for(let d=e,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function X_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Qf,i.set(n,[o])):s>=r.length?(o=new Qf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Se};break;case"SpotLight":t={position:new C,direction:new C,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function Y_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var K_=0;function Z_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function J_(i){let e=new q_,t=Y_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new nt,o=new nt;function a(c){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,_=0,v=0,R=0,A=0,T=0;c.sort(Z_);for(let M=0,w=c.length;M<w;M++){let P=c[M],J=P.color,G=P.intensity,Z=P.distance,te=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=J.r*G,d+=J.g*G,h+=J.b*G;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],G);T++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ce=P.shadow,V=t.get(P);V.shadowIntensity=ce.intensity,V.shadowBias=ce.bias,V.shadowNormalBias=ce.normalBias,V.shadowRadius=ce.radius,V.shadowMapSize=ce.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=te,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=B,f++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(J).multiplyScalar(G),B.distance=Z,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[x]=B;let ce=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,ce.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[x]=ce.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=ce.intensity,V.shadowBias=ce.bias,V.shadowNormalBias=ce.normalBias,V.shadowRadius=ce.radius,V.shadowMapSize=ce.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=te,v++}x++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(J).multiplyScalar(G),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=B,m++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let ce=P.shadow,V=t.get(P);V.shadowIntensity=ce.intensity,V.shadowBias=ce.bias,V.shadowNormalBias=ce.normalBias,V.shadowRadius=ce.radius,V.shadowMapSize=ce.mapSize,V.shadowCameraNear=ce.camera.near,V.shadowCameraFar=ce.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=te,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=B,g++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(G),B.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=T,n.version=K_++)}function l(c,u){let d=0,h=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function ep(i){let e=new J_(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function $_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ep(i),e.set(s,[a])):r>=o.length?(a=new ep(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var iu=class extends mn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},su=class extends mn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`;function eb(i,e,t){let n=new zo,s=new re,r=new re,o=new Tt,a=new iu({depthPacking:W0}),l=new su,c={},u=t.maxTextureSize,d={[mi]:Tn,[Tn]:mi,[Jt]:Jt},h=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:j_,fragmentShader:Q_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ve(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ep;let p=this.type;this.render=function(A,T,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),J=i.state;J.setBlending(ls),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let G=p!==Di&&this.type===Di,Z=p===Di&&this.type!==Di;for(let te=0,B=A.length;te<B;te++){let ce=A[te],V=ce.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let fe=V.getFrameExtents();if(s.multiply(fe),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/fe.x),s.x=r.x*fe.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/fe.y),s.y=r.y*fe.y,V.mapSize.y=r.y)),V.map===null||G===!0||Z===!0){let be=this.type!==Di?{minFilter:fn,magFilter:fn}:{};V.map!==null&&V.map.dispose(),V.map=new zi(s.x,s.y,be),V.map.texture.name=ce.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ye=V.getViewportCount();for(let be=0;be<ye;be++){let We=V.getViewport(be);o.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),J.viewport(o),V.updateMatrices(ce,be),n=V.getFrustum(),v(T,I,V.camera,ce,this.type)}V.isPointLightShadow!==!0&&this.type===Di&&y(V,I),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,w,P)};function y(A,T){let I=e.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zi(s.x,s.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,I,h,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,I,f,x,null)}function _(A,T,I,M){let w=null,P=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)w=P;else if(w=I.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let J=w.uuid,G=T.uuid,Z=c[J];Z===void 0&&(Z={},c[J]=Z);let te=Z[G];te===void 0&&(te=w.clone(),Z[G]=te,T.addEventListener("dispose",R)),w=te}if(w.visible=T.visible,w.wireframe=T.wireframe,M===Di?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:d[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let J=i.properties.get(w);J.light=I}return w}function v(A,T,I,M,w){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Di)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let G=e.update(A),Z=A.material;if(Array.isArray(Z)){let te=G.groups;for(let B=0,ce=te.length;B<ce;B++){let V=te[B],fe=Z[V.materialIndex];if(fe&&fe.visible){let ye=_(A,fe,M,w);A.onBeforeShadow(i,A,T,I,G,ye,V),i.renderBufferDirect(I,null,G,ye,A,V),A.onAfterShadow(i,A,T,I,G,ye,V)}}}else if(Z.visible){let te=_(A,Z,M,w);A.onBeforeShadow(i,A,T,I,G,te,null),i.renderBufferDirect(I,null,G,te,A,null),A.onAfterShadow(i,A,T,I,G,te,null)}}let J=A.children;for(let G=0,Z=J.length;G<Z;G++)v(J[G],T,I,M,w)}function R(A){A.target.removeEventListener("dispose",R);for(let I in c){let M=c[I],w=A.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var tb={[hh]:uh,[dh]:mh,[fh]:gh,[Nr]:ph,[uh]:hh,[mh]:dh,[gh]:fh,[ph]:Nr};function nb(i,e){function t(){let F=!1,Ce=new Tt,ie=null,de=new Tt(0,0,0,0);return{setMask:function(Ee){ie!==Ee&&!F&&(i.colorMask(Ee,Ee,Ee,Ee),ie=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,Ie,st,It,Kt){Kt===!0&&(Ee*=It,Ie*=It,st*=It),Ce.set(Ee,Ie,st,It),de.equals(Ce)===!1&&(i.clearColor(Ee,Ie,st,It),de.copy(Ce))},reset:function(){F=!1,ie=null,de.set(-1,0,0,0)}}}function n(){let F=!1,Ce=!1,ie=null,de=null,Ee=null;return{setReversed:function(Ie){if(Ce!==Ie){let st=e.get("EXT_clip_control");Ce?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT);let It=Ee;Ee=null,this.setClear(It)}Ce=Ie},getReversed:function(){return Ce},setTest:function(Ie){Ie?oe(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(Ie){ie!==Ie&&!F&&(i.depthMask(Ie),ie=Ie)},setFunc:function(Ie){if(Ce&&(Ie=tb[Ie]),de!==Ie){switch(Ie){case hh:i.depthFunc(i.NEVER);break;case uh:i.depthFunc(i.ALWAYS);break;case dh:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case fh:i.depthFunc(i.EQUAL);break;case ph:i.depthFunc(i.GEQUAL);break;case mh:i.depthFunc(i.GREATER);break;case gh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Ie}},setLocked:function(Ie){F=Ie},setClear:function(Ie){Ee!==Ie&&(Ce&&(Ie=1-Ie),i.clearDepth(Ie),Ee=Ie)},reset:function(){F=!1,ie=null,de=null,Ee=null,Ce=!1}}}function s(){let F=!1,Ce=null,ie=null,de=null,Ee=null,Ie=null,st=null,It=null,Kt=null;return{setTest:function(ee){F||(ee?oe(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(ee){Ce!==ee&&!F&&(i.stencilMask(ee),Ce=ee)},setFunc:function(ee,Oe,Be){(ie!==ee||de!==Oe||Ee!==Be)&&(i.stencilFunc(ee,Oe,Be),ie=ee,de=Oe,Ee=Be)},setOp:function(ee,Oe,Be){(Ie!==ee||st!==Oe||It!==Be)&&(i.stencilOp(ee,Oe,Be),Ie=ee,st=Oe,It=Be)},setLocked:function(ee){F=ee},setClear:function(ee){Kt!==ee&&(i.clearStencil(ee),Kt=ee)},reset:function(){F=!1,Ce=null,ie=null,de=null,Ee=null,Ie=null,st=null,It=null,Kt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,R=null,A=null,T=new Se(0,0,0),I=0,M=!1,w=null,P=null,J=null,G=null,Z=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ce=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=ce>=1):V.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=ce>=2);let fe=null,ye={},be=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),ot=new Tt().fromArray(be),se=new Tt().fromArray(We);function ue(F,Ce,ie,de){let Ee=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(F,Ie),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<ie;st++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(Ce+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ie}let pe={};pe[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(Nr),O(!1),ne(tf),oe(i.CULL_FACE),L(ls);function oe(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Le(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ae(F,Ce){return d[F]!==Ce?(i.bindFramebuffer(F,Ce),d[F]=Ce,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ce),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Ne(F,Ce){let ie=f,de=!1;if(F){ie=h.get(Ce),ie===void 0&&(ie=[],h.set(Ce,ie));let Ee=F.textures;if(ie.length!==Ee.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,st=Ee.length;Ie<st;Ie++)ie[Ie]=i.COLOR_ATTACHMENT0+Ie;ie.length=Ee.length,de=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,de=!0);de&&i.drawBuffers(ie)}function $e(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let ae={[ks]:i.FUNC_ADD,[g0]:i.FUNC_SUBTRACT,[x0]:i.FUNC_REVERSE_SUBTRACT};ae[v0]=i.MIN,ae[y0]=i.MAX;let he={[_0]:i.ZERO,[b0]:i.ONE,[M0]:i.SRC_COLOR,[lh]:i.SRC_ALPHA,[R0]:i.SRC_ALPHA_SATURATE,[E0]:i.DST_COLOR,[S0]:i.DST_ALPHA,[w0]:i.ONE_MINUS_SRC_COLOR,[ch]:i.ONE_MINUS_SRC_ALPHA,[A0]:i.ONE_MINUS_DST_COLOR,[T0]:i.ONE_MINUS_DST_ALPHA,[C0]:i.CONSTANT_COLOR,[I0]:i.ONE_MINUS_CONSTANT_COLOR,[P0]:i.CONSTANT_ALPHA,[L0]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,Ce,ie,de,Ee,Ie,st,It,Kt,ee){if(F===ls){x===!0&&(Le(i.BLEND),x=!1);return}if(x===!1&&(oe(i.BLEND),x=!0),F!==m0){if(F!==m||ee!==M){if((p!==ks||v!==ks)&&(i.blendEquation(i.FUNC_ADD),p=ks,v=ks),ee)switch(F){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,_=null,R=null,A=null,T.set(0,0,0),I=0,m=F,M=ee}return}Ee=Ee||Ce,Ie=Ie||ie,st=st||de,(Ce!==p||Ee!==v)&&(i.blendEquationSeparate(ae[Ce],ae[Ee]),p=Ce,v=Ee),(ie!==y||de!==_||Ie!==R||st!==A)&&(i.blendFuncSeparate(he[ie],he[de],he[Ie],he[st]),y=ie,_=de,R=Ie,A=st),(It.equals(T)===!1||Kt!==I)&&(i.blendColor(It.r,It.g,It.b,Kt),T.copy(It),I=Kt),m=F,M=!1}function N(F,Ce){F.side===Jt?Le(i.CULL_FACE):oe(i.CULL_FACE);let ie=F.side===Tn;Ce&&(ie=!ie),O(ie),F.blending===cs&&F.transparent===!1?L(ls):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let de=F.stencilWrite;a.setTest(de),de&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),q(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function O(F){w!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),w=F)}function ne(F){F!==f0?(oe(i.CULL_FACE),F!==P&&(F===tf?i.cullFace(i.BACK):F===p0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),P=F}function X(F){F!==J&&(B&&i.lineWidth(F),J=F)}function q(F,Ce,ie){F?(oe(i.POLYGON_OFFSET_FILL),(G!==Ce||Z!==ie)&&(i.polygonOffset(Ce,ie),G=Ce,Z=ie)):Le(i.POLYGON_OFFSET_FILL)}function le(F){F?oe(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function E(F){F===void 0&&(F=i.TEXTURE0+te-1),fe!==F&&(i.activeTexture(F),fe=F)}function b(F,Ce,ie){ie===void 0&&(fe===null?ie=i.TEXTURE0+te-1:ie=fe);let de=ye[ie];de===void 0&&(de={type:void 0,texture:void 0},ye[ie]=de),(de.type!==F||de.texture!==Ce)&&(fe!==ie&&(i.activeTexture(ie),fe=ie),i.bindTexture(F,Ce||pe[F]),de.type=F,de.texture=Ce)}function H(){let F=ye[fe];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ve(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ke(F){ot.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ot.copy(F))}function Ue(F){se.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),se.copy(F))}function ht(F,Ce){let ie=c.get(Ce);ie===void 0&&(ie=new WeakMap,c.set(Ce,ie));let de=ie.get(F);de===void 0&&(de=i.getUniformBlockIndex(Ce,F.name),ie.set(F,de))}function it(F,Ce){let de=c.get(Ce).get(F);l.get(Ce)!==de&&(i.uniformBlockBinding(Ce,de,F.__bindingPointIndex),l.set(Ce,de))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},fe=null,ye={},d={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,R=null,A=null,T=new Se(0,0,0),I=0,M=!1,w=null,P=null,J=null,G=null,Z=null,ot.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Le,bindFramebuffer:Ae,drawBuffers:Ne,useProgram:$e,setBlending:L,setMaterial:N,setFlipSided:O,setCullFace:ne,setLineWidth:X,setPolygonOffset:q,setScissorTest:le,activeTexture:E,bindTexture:b,unbindTexture:H,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:Te,texImage3D:Ve,updateUBOMapping:ht,uniformBlockBinding:it,texStorage2D:je,texStorage3D:ge,texSubImage2D:K,texSubImage3D:Re,compressedTexSubImage2D:_e,compressedTexSubImage3D:we,scissor:Ke,viewport:Ue,reset:St}}function tp(i,e,t,n){let s=ib(n);switch(t){case Pp:return i*e;case Dp:return i*e;case Np:return i*e*2;case Ru:return i*e/s.components*s.byteLength;case Cu:return i*e/s.components*s.byteLength;case Up:return i*e*2/s.components*s.byteLength;case Iu:return i*e*2/s.components*s.byteLength;case Lp:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case Pu:return i*e*4/s.components*s.byteLength;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _h:case Mh:return Math.max(i,16)*Math.max(e,8)/4;case yh:case bh:return Math.max(i,8)*Math.max(e,8)/2;case wh:case Sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fl:case zh:case Hh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Op:case Vh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gh:case Wh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ib(i){switch(i){case ki:case Rp:return{byteLength:1,components:1};case Bo:case Cp:case ta:return{byteLength:2,components:1};case Eu:case Au:return{byteLength:2,components:4};case Hs:case Tu:case ri:return{byteLength:4,components:1};case Ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function sb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return f?new OffscreenCanvas(E,b):ko("canvas")}function x(E,b,H){let Y=1,Q=le(E);if((Q.width>H||Q.height>H)&&(Y=H/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let K=Math.floor(Y*Q.width),Re=Math.floor(Y*Q.height);d===void 0&&(d=g(K,Re));let _e=b?g(K,Re):d;return _e.width=K,_e.height=Re,_e.getContext("2d").drawImage(E,0,0,K,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Re+")."),_e}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(E,b,H,Y,Q=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=b;if(b===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),b===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){let Re=Q?Kl:vt.getTransfer(Y);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=Re===Ot?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(E,b){let H;return E?b===null||b===Hs||b===Fr?H=i.DEPTH24_STENCIL8:b===ri?H=i.DEPTH32F_STENCIL8:b===Bo&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hs||b===Fr?H=i.DEPTH_COMPONENT24:b===ri?H=i.DEPTH_COMPONENT32F:b===Bo&&(H=i.DEPTH_COMPONENT16),H}function R(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==fn&&E.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function A(E){let b=E.target;b.removeEventListener("dispose",A),I(b),b.isVideoTexture&&u.delete(b)}function T(E){let b=E.target;b.removeEventListener("dispose",T),w(b)}function I(E){let b=n.get(E);if(b.__webglInit===void 0)return;let H=E.source,Y=h.get(H);if(Y){let Q=Y[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(E),Object.keys(Y).length===0&&h.delete(H)}n.remove(E)}function M(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let H=E.source,Y=h.get(H);delete Y[b.__cacheKey],o.memory.textures--}function w(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let Q=0;Q<b.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)i.deleteFramebuffer(b.__webglFramebuffer[Y]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=E.textures;for(let Y=0,Q=H.length;Y<Q;Y++){let K=n.get(H[Y]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(H[Y])}n.remove(E)}let P=0;function J(){P=0}function G(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function Z(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function te(E,b){let H=n.get(E);if(E.isVideoTexture&&X(E),E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(H,E,b);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function B(E,b){let H=n.get(E);if(E.version>0&&H.__version!==E.version){se(H,E,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function ce(E,b){let H=n.get(E);if(E.version>0&&H.__version!==E.version){se(H,E,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function V(E,b){let H=n.get(E);if(E.version>0&&H.__version!==E.version){ue(H,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let fe={[gi]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},ye={[fn]:i.NEAREST,[Su]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},be={[q0]:i.NEVER,[j0]:i.ALWAYS,[Y0]:i.LESS,[Bp]:i.LEQUAL,[K0]:i.EQUAL,[$0]:i.GEQUAL,[Z0]:i.GREATER,[J0]:i.NOTEQUAL};function We(E,b){if(b.type===ri&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===Po||b.magFilter===Ar||b.magFilter===pi||b.minFilter===Sn||b.minFilter===Po||b.minFilter===Ar||b.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,fe[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,fe[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,fe[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ye[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ye[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,be[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===fn||b.minFilter!==Ar&&b.minFilter!==pi||b.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ot(E,b){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",A));let Y=b.source,Q=h.get(Y);Q===void 0&&(Q={},h.set(Y,Q));let K=Z(b);if(K!==E.__cacheKey){Q[K]===void 0&&(Q[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[K].usedTimes++;let Re=Q[E.__cacheKey];Re!==void 0&&(Q[E.__cacheKey].usedTimes--,Re.usedTimes===0&&M(b)),E.__cacheKey=K,E.__webglTexture=Q[K].texture}return H}function se(E,b,H){let Y=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=ot(E,b),K=b.source;t.bindTexture(Y,E.__webglTexture,i.TEXTURE0+H);let Re=n.get(K);if(K.version!==Re.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);let _e=vt.getPrimaries(vt.workingColorSpace),we=b.colorSpace===os?null:vt.getPrimaries(b.colorSpace),je=b.colorSpace===os||_e===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ge=x(b.image,!1,s.maxTextureSize);ge=q(b,ge);let Te=r.convert(b.format,b.colorSpace),Ve=r.convert(b.type),Ke=_(b.internalFormat,Te,Ve,b.colorSpace,b.isVideoTexture);We(Y,b);let Ue,ht=b.mipmaps,it=b.isVideoTexture!==!0,St=Re.__version===void 0||Q===!0,F=K.dataReady,Ce=R(b,ge);if(b.isDepthTexture)Ke=v(b.format===Br,b.type),St&&(it?t.texStorage2D(i.TEXTURE_2D,1,Ke,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Ke,ge.width,ge.height,0,Te,Ve,null));else if(b.isDataTexture)if(ht.length>0){it&&St&&t.texStorage2D(i.TEXTURE_2D,Ce,Ke,ht[0].width,ht[0].height);for(let ie=0,de=ht.length;ie<de;ie++)Ue=ht[ie],it?F&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Ue.width,Ue.height,Te,Ve,Ue.data):t.texImage2D(i.TEXTURE_2D,ie,Ke,Ue.width,Ue.height,0,Te,Ve,Ue.data);b.generateMipmaps=!1}else it?(St&&t.texStorage2D(i.TEXTURE_2D,Ce,Ke,ge.width,ge.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge.width,ge.height,Te,Ve,ge.data)):t.texImage2D(i.TEXTURE_2D,0,Ke,ge.width,ge.height,0,Te,Ve,ge.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){it&&St&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Ke,ht[0].width,ht[0].height,ge.depth);for(let ie=0,de=ht.length;ie<de;ie++)if(Ue=ht[ie],b.format!==Vn)if(Te!==null)if(it){if(F)if(b.layerUpdates.size>0){let Ee=tp(Ue.width,Ue.height,b.format,b.type);for(let Ie of b.layerUpdates){let st=Ue.data.subarray(Ie*Ee/Ue.data.BYTES_PER_ELEMENT,(Ie+1)*Ee/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Ie,Ue.width,Ue.height,1,Te,st)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Ue.width,Ue.height,ge.depth,Te,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Ke,Ue.width,Ue.height,ge.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Ue.width,Ue.height,ge.depth,Te,Ve,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Ke,Ue.width,Ue.height,ge.depth,0,Te,Ve,Ue.data)}else{it&&St&&t.texStorage2D(i.TEXTURE_2D,Ce,Ke,ht[0].width,ht[0].height);for(let ie=0,de=ht.length;ie<de;ie++)Ue=ht[ie],b.format!==Vn?Te!==null?it?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Ue.width,Ue.height,Te,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Ke,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?F&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Ue.width,Ue.height,Te,Ve,Ue.data):t.texImage2D(i.TEXTURE_2D,ie,Ke,Ue.width,Ue.height,0,Te,Ve,Ue.data)}else if(b.isDataArrayTexture)if(it){if(St&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Ke,ge.width,ge.height,ge.depth),F)if(b.layerUpdates.size>0){let ie=tp(ge.width,ge.height,b.format,b.type);for(let de of b.layerUpdates){let Ee=ge.data.subarray(de*ie/ge.data.BYTES_PER_ELEMENT,(de+1)*ie/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ge.width,ge.height,1,Te,Ve,Ee)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Te,Ve,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ke,ge.width,ge.height,ge.depth,0,Te,Ve,ge.data);else if(b.isData3DTexture)it?(St&&t.texStorage3D(i.TEXTURE_3D,Ce,Ke,ge.width,ge.height,ge.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Te,Ve,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Ke,ge.width,ge.height,ge.depth,0,Te,Ve,ge.data);else if(b.isFramebufferTexture){if(St)if(it)t.texStorage2D(i.TEXTURE_2D,Ce,Ke,ge.width,ge.height);else{let ie=ge.width,de=ge.height;for(let Ee=0;Ee<Ce;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Ke,ie,de,0,Te,Ve,null),ie>>=1,de>>=1}}else if(ht.length>0){if(it&&St){let ie=le(ht[0]);t.texStorage2D(i.TEXTURE_2D,Ce,Ke,ie.width,ie.height)}for(let ie=0,de=ht.length;ie<de;ie++)Ue=ht[ie],it?F&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Te,Ve,Ue):t.texImage2D(i.TEXTURE_2D,ie,Ke,Te,Ve,Ue);b.generateMipmaps=!1}else if(it){if(St){let ie=le(ge);t.texStorage2D(i.TEXTURE_2D,Ce,Ke,ie.width,ie.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ve,ge)}else t.texImage2D(i.TEXTURE_2D,0,Ke,Te,Ve,ge);m(b)&&p(Y),Re.__version=K.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ue(E,b,H){if(b.image.length!==6)return;let Y=ot(E,b),Q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);let K=n.get(Q);if(Q.version!==K.__version||Y===!0){t.activeTexture(i.TEXTURE0+H);let Re=vt.getPrimaries(vt.workingColorSpace),_e=b.colorSpace===os?null:vt.getPrimaries(b.colorSpace),we=b.colorSpace===os||Re===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let je=b.isCompressedTexture||b.image[0].isCompressedTexture,ge=b.image[0]&&b.image[0].isDataTexture,Te=[];for(let de=0;de<6;de++)!je&&!ge?Te[de]=x(b.image[de],!0,s.maxCubemapSize):Te[de]=ge?b.image[de].image:b.image[de],Te[de]=q(b,Te[de]);let Ve=Te[0],Ke=r.convert(b.format,b.colorSpace),Ue=r.convert(b.type),ht=_(b.internalFormat,Ke,Ue,b.colorSpace),it=b.isVideoTexture!==!0,St=K.__version===void 0||Y===!0,F=Q.dataReady,Ce=R(b,Ve);We(i.TEXTURE_CUBE_MAP,b);let ie;if(je){it&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ht,Ve.width,Ve.height);for(let de=0;de<6;de++){ie=Te[de].mipmaps;for(let Ee=0;Ee<ie.length;Ee++){let Ie=ie[Ee];b.format!==Vn?Ke!==null?it?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee,0,0,Ie.width,Ie.height,Ke,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee,ht,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee,0,0,Ie.width,Ie.height,Ke,Ue,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee,ht,Ie.width,Ie.height,0,Ke,Ue,Ie.data)}}}else{if(ie=b.mipmaps,it&&St){ie.length>0&&Ce++;let de=le(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ht,de.width,de.height)}for(let de=0;de<6;de++)if(ge){it?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Te[de].width,Te[de].height,Ke,Ue,Te[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ht,Te[de].width,Te[de].height,0,Ke,Ue,Te[de].data);for(let Ee=0;Ee<ie.length;Ee++){let st=ie[Ee].image[de].image;it?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee+1,0,0,st.width,st.height,Ke,Ue,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee+1,ht,st.width,st.height,0,Ke,Ue,st.data)}}else{it?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ke,Ue,Te[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ht,Ke,Ue,Te[de]);for(let Ee=0;Ee<ie.length;Ee++){let Ie=ie[Ee];it?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee+1,0,0,Ke,Ue,Ie.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee+1,ht,Ke,Ue,Ie.image[de])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function pe(E,b,H,Y,Q,K){let Re=r.convert(H.format,H.colorSpace),_e=r.convert(H.type),we=_(H.internalFormat,Re,_e,H.colorSpace),je=n.get(b),ge=n.get(H);if(ge.__renderTarget=b,!je.__hasExternalTextures){let Te=Math.max(1,b.width>>K),Ve=Math.max(1,b.height>>K);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,we,Te,Ve,b.depth,0,Re,_e,null):t.texImage2D(Q,K,we,Te,Ve,0,Re,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,ge.__webglTexture,0,O(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,ge.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(E,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let Y=b.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,K=v(b.stencilBuffer,Q),Re=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=O(b);ne(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,K,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,E)}else{let Y=b.textures;for(let Q=0;Q<Y.length;Q++){let K=Y[Q],Re=r.convert(K.format,K.colorSpace),_e=r.convert(K.type),we=_(K.internalFormat,Re,_e,K.colorSpace),je=O(b);H&&ne(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,we,b.width,b.height):ne(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,we,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,we,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),te(b.depthTexture,0);let Q=Y.__webglTexture,K=O(b);if(b.depthTexture.format===Ir)ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Br)ne(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ae(E){let b=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=Y}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Le(b.__webglFramebuffer,E)}else if(H){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=i.createRenderbuffer(),oe(b.__webglDepthbuffer[Y],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),oe(b.__webglDepthbuffer,E,!1);else{let Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(E,b,H){let Y=n.get(E);b!==void 0&&pe(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ae(E)}function $e(E){let b=E.texture,H=n.get(E),Y=n.get(b);E.addEventListener("dispose",T);let Q=E.textures,K=E.isWebGLCubeRenderTarget===!0,Re=Q.length>1;if(Re||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=b.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[_e]=[];for(let we=0;we<b.mipmaps.length;we++)H.__webglFramebuffer[_e][we]=i.createFramebuffer()}else H.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let _e=0;_e<b.mipmaps.length;_e++)H.__webglFramebuffer[_e]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Re)for(let _e=0,we=Q.length;_e<we;_e++){let je=n.get(Q[_e]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&ne(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let _e=0;_e<Q.length;_e++){let we=Q[_e];H.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[_e]);let je=r.convert(we.format,we.colorSpace),ge=r.convert(we.type),Te=_(we.internalFormat,je,ge,we.colorSpace,E.isXRRenderTarget===!0),Ve=O(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Te,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,H.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),We(i.TEXTURE_CUBE_MAP,b);for(let _e=0;_e<6;_e++)if(b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)pe(H.__webglFramebuffer[_e][we],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we);else pe(H.__webglFramebuffer[_e],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let _e=0,we=Q.length;_e<we;_e++){let je=Q[_e],ge=n.get(je);t.bindTexture(i.TEXTURE_2D,ge.__webglTexture),We(i.TEXTURE_2D,je),pe(H.__webglFramebuffer,E,je,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),m(je)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(_e=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,Y.__webglTexture),We(_e,b),b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)pe(H.__webglFramebuffer[we],E,b,i.COLOR_ATTACHMENT0,_e,we);else pe(H.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,_e,0);m(b)&&p(_e),t.unbindTexture()}E.depthBuffer&&Ae(E)}function ae(E){let b=E.textures;for(let H=0,Y=b.length;H<Y;H++){let Q=b[H];if(m(Q)){let K=y(E),Re=n.get(Q).__webglTexture;t.bindTexture(K,Re),p(K),t.unbindTexture()}}}let he=[],L=[];function N(E){if(E.samples>0){if(ne(E)===!1){let b=E.textures,H=E.width,Y=E.height,Q=i.COLOR_BUFFER_BIT,K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(E),_e=b.length>1;if(_e)for(let we=0;we<b.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let we=0;we<b.length;we++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);let je=n.get(b[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,H,Y,0,0,H,Y,Q,i.NEAREST),l===!0&&(he.length=0,L.length=0,he.push(i.COLOR_ATTACHMENT0+we),E.depthBuffer&&E.resolveDepthBuffer===!1&&(he.push(K),L.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let we=0;we<b.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);let je=n.get(b[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function O(E){return Math.min(s.maxSamples,E.samples)}function ne(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function X(E){let b=o.render.frame;u.get(E)!==b&&(u.set(E,b),E.update())}function q(E,b){let H=E.colorSpace,Y=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==xn&&H!==os&&(vt.getTransfer(H)===Ot?(Y!==Vn||Q!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function le(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=J,this.setTexture2D=te,this.setTexture2DArray=B,this.setTexture3D=ce,this.setTextureCube=V,this.rebindTextures=Ne,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ne}function rb(i,e){function t(n,s=os){let r,o=vt.getTransfer(s);if(n===ki)return i.UNSIGNED_BYTE;if(n===Eu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Au)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ip)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rp)return i.BYTE;if(n===Cp)return i.SHORT;if(n===Bo)return i.UNSIGNED_SHORT;if(n===Tu)return i.INT;if(n===Hs)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===ta)return i.HALF_FLOAT;if(n===Pp)return i.ALPHA;if(n===Lp)return i.RGB;if(n===Vn)return i.RGBA;if(n===Dp)return i.LUMINANCE;if(n===Np)return i.LUMINANCE_ALPHA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Br)return i.DEPTH_STENCIL;if(n===Ru)return i.RED;if(n===Cu)return i.RED_INTEGER;if(n===Up)return i.RG;if(n===Iu)return i.RG_INTEGER;if(n===Pu)return i.RGBA_INTEGER;if(n===cl||n===hl||n===ul||n===dl)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yh||n===_h||n===bh||n===Mh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wh||n===Sh||n===Th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wh||n===Sh)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Th)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eh||n===Ah||n===Rh||n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Nh||n===Uh||n===Oh||n===Fh||n===Bh||n===kh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ah)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ch)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ih)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ph)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===zh||n===Hh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Op||n===Vh||n===Gh||n===Wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ru=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ut=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ob={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ob)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new on,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:ab,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends ds{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,x=new ou,m=t.getContextAttributes(),p=null,y=null,_=[],v=[],R=new re,A=null,T=new Zt;T.viewport=new Tt;let I=new Zt;I.viewport=new Tt;let M=[T,I],w=new ru,P=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ue=_[se];return ue===void 0&&(ue=new Do,_[se]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(se){let ue=_[se];return ue===void 0&&(ue=new Do,_[se]=ue),ue.getGripSpace()},this.getHand=function(se){let ue=_[se];return ue===void 0&&(ue=new Do,_[se]=ue),ue.getHandSpace()};function G(se){let ue=v.indexOf(se.inputSource);if(ue===-1)return;let pe=_[ue];pe!==void 0&&(pe.update(se.inputSource,se.frame,c||o),pe.dispatchEvent({type:se.type,data:se.inputSource}))}function Z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",te);for(let se=0;se<_.length;se++){let ue=v[se];ue!==null&&(v[se]=null,_[se].disconnect(ue))}P=null,J=null,x.reset(),e.setRenderTarget(p),f=null,h=null,d=null,s=null,y=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",te),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zi(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ue=null,pe=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?Br:Ir,pe=m.stencil?Fr:Hs);let Le={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(Le),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new zi(h.textureWidth,h.textureHeight,{format:Vn,type:ki,depthTexture:new Ml(h.textureWidth,h.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function te(se){for(let ue=0;ue<se.removed.length;ue++){let pe=se.removed[ue],oe=v.indexOf(pe);oe>=0&&(v[oe]=null,_[oe].disconnect(pe))}for(let ue=0;ue<se.added.length;ue++){let pe=se.added[ue],oe=v.indexOf(pe);if(oe===-1){for(let Ae=0;Ae<_.length;Ae++)if(Ae>=v.length){v.push(pe),oe=Ae;break}else if(v[Ae]===null){v[Ae]=pe,oe=Ae;break}if(oe===-1)break}let Le=_[oe];Le&&Le.connect(pe)}}let B=new C,ce=new C;function V(se,ue,pe){B.setFromMatrixPosition(ue.matrixWorld),ce.setFromMatrixPosition(pe.matrixWorld);let oe=B.distanceTo(ce),Le=ue.projectionMatrix.elements,Ae=pe.projectionMatrix.elements,Ne=Le[14]/(Le[10]-1),$e=Le[14]/(Le[10]+1),ae=(Le[9]+1)/Le[5],he=(Le[9]-1)/Le[5],L=(Le[8]-1)/Le[0],N=(Ae[8]+1)/Ae[0],O=Ne*L,ne=Ne*N,X=oe/(-L+N),q=X*-L;if(ue.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(q),se.translateZ(X),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Le[10]===-1)se.projectionMatrix.copy(ue.projectionMatrix),se.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let le=Ne+X,E=$e+X,b=O-q,H=ne+(oe-q),Y=ae*$e/E*le,Q=he*$e/E*le;se.projectionMatrix.makePerspective(b,H,Y,Q,le,E),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function fe(se,ue){ue===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ue.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let ue=se.near,pe=se.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(pe=x.depthFar)),w.near=I.near=T.near=ue,w.far=I.far=T.far=pe,(P!==w.near||J!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,J=w.far),T.layers.mask=se.layers.mask|2,I.layers.mask=se.layers.mask|4,w.layers.mask=T.layers.mask|I.layers.mask;let oe=se.parent,Le=w.cameras;fe(w,oe);for(let Ae=0;Ae<Le.length;Ae++)fe(Le[Ae],oe);Le.length===2?V(w,T,I):w.projectionMatrix.copy(T.projectionMatrix),ye(se,w,oe)};function ye(se,ue,pe){pe===null?se.matrix.copy(ue.matrixWorld):(se.matrix.copy(pe.matrixWorld),se.matrix.invert(),se.matrix.multiply(ue.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ue.projectionMatrix),se.projectionMatrixInverse.copy(ue.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Hr*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(se){l=se,h!==null&&(h.fixedFoveation=se),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=se)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let be=null;function We(se,ue){if(u=ue.getViewerPose(c||o),g=ue,u!==null){let pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let oe=!1;pe.length!==w.cameras.length&&(w.cameras.length=0,oe=!0);for(let Ae=0;Ae<pe.length;Ae++){let Ne=pe[Ae],$e=null;if(f!==null)$e=f.getViewport(Ne);else{let he=d.getViewSubImage(h,Ne);$e=he.viewport,Ae===0&&(e.setRenderTargetTextures(y,he.colorTexture,h.ignoreDepthValues?void 0:he.depthStencilTexture),e.setRenderTarget(y))}let ae=M[Ae];ae===void 0&&(ae=new Zt,ae.layers.enable(Ae),ae.viewport=new Tt,M[Ae]=ae),ae.matrix.fromArray(Ne.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ne.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set($e.x,$e.y,$e.width,$e.height),Ae===0&&(w.matrix.copy(ae.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),oe===!0&&w.cameras.push(ae)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")){let Ae=d.getDepthInformation(pe[0]);Ae&&Ae.isValid&&Ae.texture&&x.init(e,Ae,s.renderState)}}for(let pe=0;pe<_.length;pe++){let oe=v[pe],Le=_[pe];oe!==null&&Le!==void 0&&Le.update(oe,ue,c||o)}be&&be(se,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let ot=new Vp;ot.setAnimationLoop(We),this.setAnimationLoop=function(se){be=se},this.dispose=function(){}}},Fs=new oi,cb=new nt;function hb(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Fs.copy(v),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),m.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(Fs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ub(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(g(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",m));let R=_.program;n.updateUBOMapping(y,R);let A=e.render.frame;r[y.id]!==A&&(h(y),r[y.id]=A)}function u(y){let _=d();y.__bindingPointIndex=_;let v=i.createBuffer(),R=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let _=s[y.id],v=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,T=v.length;A<T;A++){let I=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,w=I.length;M<w;M++){let P=I[M];if(f(P,A,M,R)===!0){let J=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],Z=0;for(let te=0;te<G.length;te++){let B=G[te],ce=x(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,J+Z,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,Z),Z+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,R){let A=y.value,T=_+"_"+v;if(R[T]===void 0)return typeof A=="number"||typeof A=="boolean"?R[T]=A:R[T]=A.clone(),!0;{let I=R[T];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return R[T]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(y){let _=y.uniforms,v=0,R=16;for(let T=0,I=_.length;T<I;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,P=M.length;w<P;w++){let J=M[w],G=Array.isArray(J.value)?J.value:[J.value];for(let Z=0,te=G.length;Z<te;Z++){let B=G[Z],ce=x(B),V=v%R,fe=V%ce.boundary,ye=V+fe;v+=fe,ye!==0&&R-ye<ce.storage&&(v+=R-ye),J.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=v,v+=ce.storage}}}let A=v%R;return A>0&&(v+=R-A),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ms=class{constructor(e={}){let{canvas:t=mg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=hs,this.toneMappingExposure=1;let v=this,R=!1,A=0,T=0,I=null,M=-1,w=null,P=new Tt,J=new Tt,G=null,Z=new Se(0),te=0,B=t.width,ce=t.height,V=1,fe=null,ye=null,be=new Tt(0,0,B,ce),We=new Tt(0,0,B,ce),ot=!1,se=new zo,ue=!1,pe=!1,oe=new nt,Le=new nt,Ae=new C,Ne=new Tt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function he(){return I===null?V:1}let L=n;function N(S,k){return t.getContext(S,k)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),L===null){let k="webgl2";if(L=N(k,S),L===null)throw N(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let O,ne,X,q,le,E,b,H,Y,Q,K,Re,_e,we,je,ge,Te,Ve,Ke,Ue,ht,it,St,F;function Ce(){O=new Ay(L),O.init(),it=new rb(L,O),ne=new by(L,O,e,it),X=new nb(L,O),ne.reverseDepthBuffer&&h&&X.buffers.depth.setReversed(!0),q=new Iy(L),le=new G_,E=new sb(L,O,X,le,ne,it,q),b=new wy(v),H=new Ey(v),Y=new Fg(L),St=new yy(L,Y),Q=new Ry(L,Y,q,St),K=new Ly(L,Q,Y,q),Ke=new Py(L,ne,E),ge=new My(le),Re=new V_(v,b,H,O,ne,St,ge),_e=new hb(v,le),we=new X_,je=new $_(O),Ve=new vy(v,b,H,X,K,f,l),Te=new eb(v,K,ne),F=new ub(L,q,ne,X),Ue=new _y(L,O,q),ht=new Cy(L,O,q),q.programs=Re.programs,v.capabilities=ne,v.extensions=O,v.properties=le,v.renderLists=we,v.shadowMap=Te,v.state=X,v.info=q}Ce();let ie=new au(v,L);this.xr=ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=O.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=O.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(B,ce,!1))},this.getSize=function(S){return S.set(B,ce)},this.setSize=function(S,k,j=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,ce=k,t.width=Math.floor(S*V),t.height=Math.floor(k*V),j===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(B*V,ce*V).floor()},this.setDrawingBufferSize=function(S,k,j){B=S,ce=k,V=j,t.width=Math.floor(S*j),t.height=Math.floor(k*j),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(be)},this.setViewport=function(S,k,j,$){S.isVector4?be.set(S.x,S.y,S.z,S.w):be.set(S,k,j,$),X.viewport(P.copy(be).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(We)},this.setScissor=function(S,k,j,$){S.isVector4?We.set(S.x,S.y,S.z,S.w):We.set(S,k,j,$),X.scissor(J.copy(We).multiplyScalar(V).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(S){X.setScissorTest(ot=S)},this.setOpaqueSort=function(S){fe=S},this.setTransparentSort=function(S){ye=S},this.getClearColor=function(S){return S.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(S=!0,k=!0,j=!0){let $=0;if(S){let z=!1;if(I!==null){let Me=I.texture.format;z=Me===Pu||Me===Iu||Me===Cu}if(z){let Me=I.texture.type,Fe=Me===ki||Me===Hs||Me===Bo||Me===Fr||Me===Eu||Me===Au,Xe=Ve.getClearColor(),qe=Ve.getClearAlpha(),ct=Xe.r,dt=Xe.g,Ye=Xe.b;Fe?(g[0]=ct,g[1]=dt,g[2]=Ye,g[3]=qe,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=ct,x[1]=dt,x[2]=Ye,x[3]=qe,L.clearBufferiv(L.COLOR,0,x))}else $|=L.COLOR_BUFFER_BIT}k&&($|=L.DEPTH_BUFFER_BIT),j&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),we.dispose(),je.dispose(),le.dispose(),b.dispose(),H.dispose(),K.dispose(),St.dispose(),F.dispose(),Re.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",D),ie.removeEventListener("sessionend",W),me.stop()};function de(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let S=q.autoReset,k=Te.enabled,j=Te.autoUpdate,$=Te.needsUpdate,z=Te.type;Ce(),q.autoReset=S,Te.enabled=k,Te.autoUpdate=j,Te.needsUpdate=$,Te.type=z}function Ie(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function st(S){let k=S.target;k.removeEventListener("dispose",st),It(k)}function It(S){Kt(S),le.remove(S)}function Kt(S){let k=le.get(S).programs;k!==void 0&&(k.forEach(function(j){Re.releaseProgram(j)}),S.isShaderMaterial&&Re.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,j,$,z,Me){k===null&&(k=$e);let Fe=z.isMesh&&z.matrixWorld.determinant()<0,Xe=cn(S,k,j,$,z);X.setMaterial($,Fe);let qe=j.index,ct=1;if($.wireframe===!0){if(qe=Q.getWireframeAttribute(j),qe===void 0)return;ct=2}let dt=j.drawRange,Ye=j.attributes.position,Et=dt.start*ct,Bt=(dt.start+dt.count)*ct;Me!==null&&(Et=Math.max(Et,Me.start*ct),Bt=Math.min(Bt,(Me.start+Me.count)*ct)),qe!==null?(Et=Math.max(Et,0),Bt=Math.min(Bt,qe.count)):Ye!=null&&(Et=Math.max(Et,0),Bt=Math.min(Bt,Ye.count));let Ht=Bt-Et;if(Ht<0||Ht===1/0)return;St.setup(z,$,Xe,j,qe);let wn,Pt=Ue;if(qe!==null&&(wn=Y.get(qe),Pt=ht,Pt.setIndex(wn)),z.isMesh)$.wireframe===!0?(X.setLineWidth($.wireframeLinewidth*he()),Pt.setMode(L.LINES)):Pt.setMode(L.TRIANGLES);else if(z.isLine){let Je=$.linewidth;Je===void 0&&(Je=1),X.setLineWidth(Je*he()),z.isLineSegments?Pt.setMode(L.LINES):z.isLineLoop?Pt.setMode(L.LINE_LOOP):Pt.setMode(L.LINE_STRIP)}else z.isPoints?Pt.setMode(L.POINTS):z.isSprite&&Pt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Pt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))Pt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Je=z._multiDrawStarts,Ei=z._multiDrawCounts,Lt=z._multiDrawCount,ei=qe?Y.get(qe).bytesPerElement:1,or=le.get($).currentProgram.getUniforms();for(let In=0;In<Lt;In++)or.setValue(L,"_gl_DrawID",In),Pt.render(Je[In]/ei,Ei[In])}else if(z.isInstancedMesh)Pt.renderInstances(Et,Ht,z.count);else if(j.isInstancedBufferGeometry){let Je=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ei=Math.min(j.instanceCount,Je);Pt.renderInstances(Et,Ht,Ei)}else Pt.render(Et,Ht)};function ee(S,k,j){S.transparent===!0&&S.side===Jt&&S.forceSinglePass===!1?(S.side=Tn,S.needsUpdate=!0,tt(S,k,j),S.side=mi,S.needsUpdate=!0,tt(S,k,j),S.side=Jt):tt(S,k,j)}this.compile=function(S,k,j=null){j===null&&(j=S),p=je.get(j),p.init(k),_.push(p),j.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),S!==j&&S.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let $=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let Me=z.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let Xe=Me[Fe];ee(Xe,j,z),$.add(Xe)}else ee(Me,j,z),$.add(Me)}),_.pop(),p=null,$},this.compileAsync=function(S,k,j=null){let $=this.compile(S,k,j);return new Promise(z=>{function Me(){if($.forEach(function(Fe){le.get(Fe).currentProgram.isReady()&&$.delete(Fe)}),$.size===0){z(S);return}setTimeout(Me,10)}O.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Oe=null;function Be(S){Oe&&Oe(S)}function D(){me.stop()}function W(){me.start()}let me=new Vp;me.setAnimationLoop(Be),typeof self<"u"&&me.setContext(self),this.setAnimationLoop=function(S){Oe=S,ie.setAnimationLoop(S),S===null?me.stop():me.start()},ie.addEventListener("sessionstart",D),ie.addEventListener("sessionend",W),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(k),k=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,k,I),p=je.get(S,_.length),p.init(k),_.push(p),Le.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),se.setFromProjectionMatrix(Le),pe=this.localClippingEnabled,ue=ge.init(this.clippingPlanes,pe),m=we.get(S,y.length),m.init(),y.push(m),ie.enabled===!0&&ie.isPresenting===!0){let Me=v.xr.getDepthSensingMesh();Me!==null&&xe(Me,k,-1/0,v.sortObjects)}xe(S,k,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(fe,ye),ae=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ae&&Ve.addToRenderList(m,S),this.info.render.frame++,ue===!0&&ge.beginShadows();let j=p.state.shadowsArray;Te.render(j,S,k),ue===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,z=m.transmissive;if(p.setupLights(),k.isArrayCamera){let Me=k.cameras;if(z.length>0)for(let Fe=0,Xe=Me.length;Fe<Xe;Fe++){let qe=Me[Fe];Ge($,z,S,qe)}ae&&Ve.render(S);for(let Fe=0,Xe=Me.length;Fe<Xe;Fe++){let qe=Me[Fe];Pe(m,S,qe,qe.viewport)}}else z.length>0&&Ge($,z,S,k),ae&&Ve.render(S),Pe(m,S,k);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,k),St.resetDefaultState(),M=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],ue===!0&&ge.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function xe(S,k,j,$){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||se.intersectsSprite(S)){$&&Ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Le);let Fe=K.update(S),Xe=S.material;Xe.visible&&m.push(S,Fe,Xe,j,Ne.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||se.intersectsObject(S))){let Fe=K.update(S),Xe=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ne.copy(S.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ne.copy(Fe.boundingSphere.center)),Ne.applyMatrix4(S.matrixWorld).applyMatrix4(Le)),Array.isArray(Xe)){let qe=Fe.groups;for(let ct=0,dt=qe.length;ct<dt;ct++){let Ye=qe[ct],Et=Xe[Ye.materialIndex];Et&&Et.visible&&m.push(S,Fe,Et,j,Ne.z,Ye)}}else Xe.visible&&m.push(S,Fe,Xe,j,Ne.z,null)}}let Me=S.children;for(let Fe=0,Xe=Me.length;Fe<Xe;Fe++)xe(Me[Fe],k,j,$)}function Pe(S,k,j,$){let z=S.opaque,Me=S.transmissive,Fe=S.transparent;p.setupLightsView(j),ue===!0&&ge.setGlobalState(v.clippingPlanes,j),$&&X.viewport(P.copy($)),z.length>0&&Ze(z,k,j),Me.length>0&&Ze(Me,k,j),Fe.length>0&&Ze(Fe,k,j),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Ge(S,k,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new zi(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?ta:ki,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let Me=p.state.transmissionRenderTarget[$.id],Fe=$.viewport||P;Me.setSize(Fe.z,Fe.w);let Xe=v.getRenderTarget();v.setRenderTarget(Me),v.getClearColor(Z),te=v.getClearAlpha(),te<1&&v.setClearColor(16777215,.5),v.clear(),ae&&Ve.render(j);let qe=v.toneMapping;v.toneMapping=hs;let ct=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ue===!0&&ge.setGlobalState(v.clippingPlanes,$),Ze(S,j,$),E.updateMultisampleRenderTarget(Me),E.updateRenderTargetMipmap(Me),O.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Ye=0,Et=k.length;Ye<Et;Ye++){let Bt=k[Ye],Ht=Bt.object,wn=Bt.geometry,Pt=Bt.material,Je=Bt.group;if(Pt.side===Jt&&Ht.layers.test($.layers)){let Ei=Pt.side;Pt.side=Tn,Pt.needsUpdate=!0,Qe(Ht,j,$,wn,Pt,Je),Pt.side=Ei,Pt.needsUpdate=!0,dt=!0}}dt===!0&&(E.updateMultisampleRenderTarget(Me),E.updateRenderTargetMipmap(Me))}v.setRenderTarget(Xe),v.setClearColor(Z,te),ct!==void 0&&($.viewport=ct),v.toneMapping=qe}function Ze(S,k,j){let $=k.isScene===!0?k.overrideMaterial:null;for(let z=0,Me=S.length;z<Me;z++){let Fe=S[z],Xe=Fe.object,qe=Fe.geometry,ct=$===null?Fe.material:$,dt=Fe.group;Xe.layers.test(j.layers)&&Qe(Xe,k,j,qe,ct,dt)}}function Qe(S,k,j,$,z,Me){S.onBeforeRender(v,k,j,$,z,Me),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(v,k,j,$,S,Me),z.transparent===!0&&z.side===Jt&&z.forceSinglePass===!1?(z.side=Tn,z.needsUpdate=!0,v.renderBufferDirect(j,k,$,z,S,Me),z.side=mi,z.needsUpdate=!0,v.renderBufferDirect(j,k,$,z,S,Me),z.side=Jt):v.renderBufferDirect(j,k,$,z,S,Me),S.onAfterRender(v,k,j,$,z,Me)}function tt(S,k,j){k.isScene!==!0&&(k=$e);let $=le.get(S),z=p.state.lights,Me=p.state.shadowsArray,Fe=z.state.version,Xe=Re.getParameters(S,z.state,Me,k,j),qe=Re.getProgramCacheKey(Xe),ct=$.programs;$.environment=S.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(S.isMeshStandardMaterial?H:b).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,ct===void 0&&(S.addEventListener("dispose",st),ct=new Map,$.programs=ct);let dt=ct.get(qe);if(dt!==void 0){if($.currentProgram===dt&&$.lightsStateVersion===Fe)return Ft(S,Xe),dt}else Xe.uniforms=Re.getUniforms(S),S.onBeforeCompile(Xe,v),dt=Re.acquireProgram(Xe,qe),ct.set(qe,dt),$.uniforms=Xe.uniforms;let Ye=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ye.clippingPlanes=ge.uniform),Ft(S,Xe),$.needsLights=jt(S),$.lightsStateVersion=Fe,$.needsLights&&(Ye.ambientLightColor.value=z.state.ambient,Ye.lightProbe.value=z.state.probe,Ye.directionalLights.value=z.state.directional,Ye.directionalLightShadows.value=z.state.directionalShadow,Ye.spotLights.value=z.state.spot,Ye.spotLightShadows.value=z.state.spotShadow,Ye.rectAreaLights.value=z.state.rectArea,Ye.ltc_1.value=z.state.rectAreaLTC1,Ye.ltc_2.value=z.state.rectAreaLTC2,Ye.pointLights.value=z.state.point,Ye.pointLightShadows.value=z.state.pointShadow,Ye.hemisphereLights.value=z.state.hemi,Ye.directionalShadowMap.value=z.state.directionalShadowMap,Ye.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ye.spotShadowMap.value=z.state.spotShadowMap,Ye.spotLightMatrix.value=z.state.spotLightMatrix,Ye.spotLightMap.value=z.state.spotLightMap,Ye.pointShadowMap.value=z.state.pointShadowMap,Ye.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=dt,$.uniformsList=null,dt}function rt(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Dr.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Ft(S,k){let j=le.get(S);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function cn(S,k,j,$,z){k.isScene!==!0&&(k=$e),E.resetTextureUnits();let Me=k.fog,Fe=$.isMeshStandardMaterial?k.environment:null,Xe=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:xn,qe=($.isMeshStandardMaterial?H:b).get($.envMap||Fe),ct=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,dt=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ye=!!j.morphAttributes.position,Et=!!j.morphAttributes.normal,Bt=!!j.morphAttributes.color,Ht=hs;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ht=v.toneMapping);let wn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pt=wn!==void 0?wn.length:0,Je=le.get($),Ei=p.state.lights;if(ue===!0&&(pe===!0||S!==w)){let zn=S===w&&$.id===M;ge.setState($,S,zn)}let Lt=!1;$.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Ei.state.version||Je.outputColorSpace!==Xe||z.isBatchedMesh&&Je.batching===!1||!z.isBatchedMesh&&Je.batching===!0||z.isBatchedMesh&&Je.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Je.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Je.instancing===!1||!z.isInstancedMesh&&Je.instancing===!0||z.isSkinnedMesh&&Je.skinning===!1||!z.isSkinnedMesh&&Je.skinning===!0||z.isInstancedMesh&&Je.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Je.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Je.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Je.instancingMorph===!1&&z.morphTexture!==null||Je.envMap!==qe||$.fog===!0&&Je.fog!==Me||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ge.numPlanes||Je.numIntersection!==ge.numIntersection)||Je.vertexAlphas!==ct||Je.vertexTangents!==dt||Je.morphTargets!==Ye||Je.morphNormals!==Et||Je.morphColors!==Bt||Je.toneMapping!==Ht||Je.morphTargetsCount!==Pt)&&(Lt=!0):(Lt=!0,Je.__version=$.version);let ei=Je.currentProgram;Lt===!0&&(ei=tt($,k,z));let or=!1,In=!1,go=!1,Vt=ei.getUniforms(),di=Je.uniforms;if(X.useProgram(ei.program)&&(or=!0,In=!0,go=!0),$.id!==M&&(M=$.id,In=!0),or||w!==S){X.buffers.depth.getReversed()?(oe.copy(S.projectionMatrix),xg(oe),vg(oe),Vt.setValue(L,"projectionMatrix",oe)):Vt.setValue(L,"projectionMatrix",S.projectionMatrix),Vt.setValue(L,"viewMatrix",S.matrixWorldInverse);let ji=Vt.map.cameraPosition;ji!==void 0&&ji.setValue(L,Ae.setFromMatrixPosition(S.matrixWorld)),ne.logarithmicDepthBuffer&&Vt.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Vt.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,In=!0,go=!0)}if(z.isSkinnedMesh){Vt.setOptional(L,z,"bindMatrix"),Vt.setOptional(L,z,"bindMatrixInverse");let zn=z.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Vt.setValue(L,"boneTexture",zn.boneTexture,E))}z.isBatchedMesh&&(Vt.setOptional(L,z,"batchingTexture"),Vt.setValue(L,"batchingTexture",z._matricesTexture,E),Vt.setOptional(L,z,"batchingIdTexture"),Vt.setValue(L,"batchingIdTexture",z._indirectTexture,E),Vt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Vt.setValue(L,"batchingColorTexture",z._colorsTexture,E));let xo=j.morphAttributes;if((xo.position!==void 0||xo.normal!==void 0||xo.color!==void 0)&&Ke.update(z,j,ei),(In||Je.receiveShadow!==z.receiveShadow)&&(Je.receiveShadow=z.receiveShadow,Vt.setValue(L,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(di.envMap.value=qe,di.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(di.envMapIntensity.value=k.environmentIntensity),In&&(Vt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Je.needsLights&&Ut(di,go),Me&&$.fog===!0&&_e.refreshFogUniforms(di,Me),_e.refreshMaterialUniforms(di,$,V,ce,p.state.transmissionRenderTarget[S.id]),Dr.upload(L,rt(Je),di,E)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Dr.upload(L,rt(Je),di,E),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Vt.setValue(L,"center",z.center),Vt.setValue(L,"modelViewMatrix",z.modelViewMatrix),Vt.setValue(L,"normalMatrix",z.normalMatrix),Vt.setValue(L,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let zn=$.uniformsGroups;for(let ji=0,Qi=zn.length;ji<Qi;ji++){let Kd=zn[ji];F.update(Kd,ei),F.bind(Kd,ei)}}return ei}function Ut(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function jt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,k,j){le.get(S.texture).__webglTexture=k,le.get(S.depthTexture).__webglTexture=j;let $=le.get(S);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=j===void 0,$.__autoAllocateDepthBuffer||O.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){let j=le.get(S);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,j=0){I=S,A=k,T=j;let $=!0,z=null,Me=!1,Fe=!1;if(S){let qe=le.get(S);if(qe.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(qe.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(qe.__hasExternalTextures)E.rebindTextures(S,le.get(S.texture).__webglTexture,le.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ye=S.depthTexture;if(qe.__boundDepthTexture!==Ye){if(Ye!==null&&le.has(Ye)&&(S.width!==Ye.image.width||S.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}let ct=S.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Fe=!0);let dt=le.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(dt[k])?z=dt[k][j]:z=dt[k],Me=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?z=le.get(S).__webglMultisampledFramebuffer:Array.isArray(dt)?z=dt[j]:z=dt,P.copy(S.viewport),J.copy(S.scissor),G=S.scissorTest}else P.copy(be).multiplyScalar(V).floor(),J.copy(We).multiplyScalar(V).floor(),G=ot;if(X.bindFramebuffer(L.FRAMEBUFFER,z)&&$&&X.drawBuffers(S,z),X.viewport(P),X.scissor(J),X.setScissorTest(G),Me){let qe=le.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,qe.__webglTexture,j)}else if(Fe){let qe=le.get(S.texture),ct=k||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,qe.__webglTexture,j||0,ct)}M=-1},this.readRenderTargetPixels=function(S,k,j,$,z,Me,Fe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Xe=Xe[Fe]),Xe){X.bindFramebuffer(L.FRAMEBUFFER,Xe);try{let qe=S.texture,ct=qe.format,dt=qe.type;if(!ne.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-$&&j>=0&&j<=S.height-z&&L.readPixels(k,j,$,z,it.convert(ct),it.convert(dt),Me)}finally{let qe=I!==null?le.get(I).__webglFramebuffer:null;X.bindFramebuffer(L.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(S,k,j,$,z,Me,Fe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Fe!==void 0&&(Xe=Xe[Fe]),Xe){let qe=S.texture,ct=qe.format,dt=qe.type;if(!ne.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-$&&j>=0&&j<=S.height-z){X.bindFramebuffer(L.FRAMEBUFFER,Xe);let Ye=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.bufferData(L.PIXEL_PACK_BUFFER,Me.byteLength,L.STREAM_READ),L.readPixels(k,j,$,z,it.convert(ct),it.convert(dt),0);let Et=I!==null?le.get(I).__webglFramebuffer:null;X.bindFramebuffer(L.FRAMEBUFFER,Et);let Bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await gg(L,Bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Me),L.deleteBuffer(Ye),L.deleteSync(Bt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,j=0){S.isTexture!==!0&&(Co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);let $=Math.pow(2,-j),z=Math.floor(S.image.width*$),Me=Math.floor(S.image.height*$),Fe=k!==null?k.x:0,Xe=k!==null?k.y:0;E.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,Fe,Xe,z,Me),X.unbindTexture()},this.copyTextureToTexture=function(S,k,j=null,$=null,z=0){S.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,S=arguments[1],k=arguments[2],z=arguments[3]||0,j=null);let Me,Fe,Xe,qe,ct,dt,Ye,Et,Bt,Ht=S.isCompressedTexture?S.mipmaps[z]:S.image;j!==null?(Me=j.max.x-j.min.x,Fe=j.max.y-j.min.y,Xe=j.isBox3?j.max.z-j.min.z:1,qe=j.min.x,ct=j.min.y,dt=j.isBox3?j.min.z:0):(Me=Ht.width,Fe=Ht.height,Xe=Ht.depth||1,qe=0,ct=0,dt=0),$!==null?(Ye=$.x,Et=$.y,Bt=$.z):(Ye=0,Et=0,Bt=0);let wn=it.convert(k.format),Pt=it.convert(k.type),Je;k.isData3DTexture?(E.setTexture3D(k,0),Je=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(E.setTexture2DArray(k,0),Je=L.TEXTURE_2D_ARRAY):(E.setTexture2D(k,0),Je=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let Ei=L.getParameter(L.UNPACK_ROW_LENGTH),Lt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ei=L.getParameter(L.UNPACK_SKIP_PIXELS),or=L.getParameter(L.UNPACK_SKIP_ROWS),In=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ht.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,ct),L.pixelStorei(L.UNPACK_SKIP_IMAGES,dt);let go=S.isDataArrayTexture||S.isData3DTexture,Vt=k.isDataArrayTexture||k.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let di=le.get(S),xo=le.get(k),zn=le.get(di.__renderTarget),ji=le.get(xo.__renderTarget);X.bindFramebuffer(L.READ_FRAMEBUFFER,zn.__webglFramebuffer),X.bindFramebuffer(L.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let Qi=0;Qi<Xe;Qi++)go&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(S).__webglTexture,z,dt+Qi),S.isDepthTexture?(Vt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(k).__webglTexture,z,Bt+Qi),L.blitFramebuffer(qe,ct,Me,Fe,Ye,Et,Me,Fe,L.DEPTH_BUFFER_BIT,L.NEAREST)):Vt?L.copyTexSubImage3D(Je,z,Ye,Et,Bt+Qi,qe,ct,Me,Fe):L.copyTexSubImage2D(Je,z,Ye,Et,Bt+Qi,qe,ct,Me,Fe);X.bindFramebuffer(L.READ_FRAMEBUFFER,null),X.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Vt?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Je,z,Ye,Et,Bt,Me,Fe,Xe,wn,Pt,Ht.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Je,z,Ye,Et,Bt,Me,Fe,Xe,wn,Ht.data):L.texSubImage3D(Je,z,Ye,Et,Bt,Me,Fe,Xe,wn,Pt,Ht):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,z,Ye,Et,Me,Fe,wn,Pt,Ht.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,z,Ye,Et,Ht.width,Ht.height,wn,Ht.data):L.texSubImage2D(L.TEXTURE_2D,z,Ye,Et,Me,Fe,wn,Pt,Ht);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ei),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Lt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ei),L.pixelStorei(L.UNPACK_SKIP_ROWS,or),L.pixelStorei(L.UNPACK_SKIP_IMAGES,In),z===0&&k.generateMipmaps&&L.generateMipmap(Je),X.unbindTexture()},this.copyTextureToTexture3D=function(S,k,j=null,$=null,z=0){return S.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,$=arguments[1]||null,S=arguments[2],k=arguments[3],z=arguments[4]||0),Co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,j,$,z)},this.initRenderTarget=function(S){le.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),X.unbindTexture()},this.resetState=function(){A=0,T=0,I=null,X.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var xi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xh,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new C,Vs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ho=class extends mn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mr,Mo=new C,wr=new C,Sr=new C,Tr=new re,wo=new re,Yp=new nt,Ya=new C,So=new C,Ka=new C,np=new re,jc=new re,ip=new re,wl=class extends Nt{constructor(e=new Ho){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wr(t,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new Vs(n,3,0,!1)),Mr.setAttribute("uv",new Vs(n,2,3,!1))}this.geometry=Mr,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),Yp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Sr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Za(Ya.set(-.5,-.5,0),Sr,o,wr,s,r),Za(So.set(.5,-.5,0),Sr,o,wr,s,r),Za(Ka.set(.5,.5,0),Sr,o,wr,s,r),np.set(0,0),jc.set(1,0),ip.set(1,1);let a=e.ray.intersectTriangle(Ya,So,Ka,!1,Mo);if(a===null&&(Za(So.set(-.5,.5,0),Sr,o,wr,s,r),jc.set(0,1),a=e.ray.intersectTriangle(Ya,Ka,So,!1,Mo),a===null))return;let l=e.ray.origin.distanceTo(Mo);l<e.near||l>e.far||t.push({distance:l,point:Mo.clone(),uv:Ui.getInterpolation(Mo,Ya,So,Ka,np,jc,ip,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Za(i,e,t,n,s,r){Tr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(wo.x=r*Tr.x-s*Tr.y,wo.y=s*Tr.x+r*Tr.y):wo.copy(Tr),i.copy(e),i.x+=wo.x,i.y+=wo.y,i.applyMatrix4(Yp)}var sp=new C,rp=new Tt,op=new Tt,db=new C,ap=new nt,Ja=new C,Qc=new Dn,lp=new nt,eh=new Vr,Sl=class extends ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rf,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingBox.expandByPoint(Ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingSphere.expandByPoint(Ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qc.copy(this.boundingSphere),Qc.applyMatrix4(s),e.ray.intersectsSphere(Qc)!==!1&&(lp.copy(s).invert(),eh.copy(e.ray).applyMatrix4(lp),!(this.boundingBox!==null&&eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,eh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===H0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;rp.fromBufferAttribute(s.attributes.skinIndex,e),op.fromBufferAttribute(s.attributes.skinWeight,e),sp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=op.getComponent(r);if(o!==0){let a=rp.getComponent(r);ap.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(db.copy(sp).applyMatrix4(ap),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Vo=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Tl=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,l,c=fn,u=fn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cp=new nt,fb=new nt,El=class i{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:fb;cp.multiplyMatrices(a,t[r]),cp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Tl(t,e,e,Vn,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vo),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Gs=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new nt,hp=new nt,$a=[],up=new Mn,pb=new nt,To=new ve,Eo=new Dn,ai=class extends ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),up.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(up)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Eo.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),hp.multiplyMatrices(n,Er),To.matrixWorld=hp,To.raycast(e,$a);for(let o=0,a=$a.length;o<a;o++){let l=$a[o];l.instanceId=r,l.object=this,t.push(l)}$a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tl(new Float32Array(s*this.count),s,this.count,Ru,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Nn=class extends mn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Al=new C,Rl=new C,dp=new nt,Ao=new Vr,ja=new Dn,th=new C,fp=new C,Hi=class extends Nt{constructor(e=new _t,t=new Nn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Al.fromBufferAttribute(t,s-1),Rl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Al.distanceTo(Rl);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;dp.copy(s).invert(),Ao.copy(e.ray).applyMatrix4(dp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=u.getX(x),y=u.getX(x+1),_=Qa(this,e,Ao,l,p,y);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=Qa(this,e,Ao,l,x,m);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Qa(this,e,Ao,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Qa(this,e,Ao,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qa(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Al.fromBufferAttribute(o,s),Rl.fromBufferAttribute(o,r),t.distanceSqToSegment(Al,Rl,th,fp)>n)return;th.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(th);if(!(l<e.near||l>e.far))return{distance:l,point:fp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var pp=new C,mp=new C,Wn=class extends Hi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pp.fromBufferAttribute(t,s),mp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pp.distanceTo(mp);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cl=class extends Hi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Go=class extends mn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gp=new nt,lu=new Vr,el=new Dn,tl=new C,Xn=class extends Nt{constructor(e=new _t,t=new Go){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;gp.copy(s).invert(),lu.copy(e.ray).applyMatrix4(gp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,x=f;g<x;g++){let m=c.getX(g);tl.fromBufferAttribute(d,m),xp(tl,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,x=f;g<x;g++)tl.fromBufferAttribute(d,g),xp(tl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xp(i,e,t,n,s,r,o){let a=lu.distanceSqToPoint(i);if(a<t){let l=new C;lu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var En=class extends on{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new re:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,s=[],r=[],o=[],a=new C,l=new nt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(en(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(en(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wo=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cu=class extends Wo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var nl=new C,nh=new Uu,ih=new Uu,sh=new Uu,Xo=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(nl.subVectors(s[0],s[1]).add(s[0]),c=nl);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),nh.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,x,m),ih.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,x,m),sh.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),ih.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),sh.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(nh.calc(l),ih.calc(l),sh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function mb(i,e){let t=1-i;return t*t*e}function gb(i,e){return 2*(1-i)*i*e}function xb(i,e){return i*i*e}function No(i,e,t,n){return mb(i,e)+gb(i,t)+xb(i,n)}function vb(i,e){let t=1-i;return t*t*t*e}function yb(i,e){let t=1-i;return 3*t*t*i*e}function _b(i,e){return 3*(1-i)*i*i*e}function bb(i,e){return i*i*i*e}function Uo(i,e,t,n,s){return vb(i,e)+yb(i,t)+_b(i,n)+bb(i,s)}var Il=class extends qn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(e,s.x,r.x,o.x,a.x),Uo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends qn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Uo(e,s.x,r.x,o.x,a.x),Uo(e,s.y,r.y,o.y,a.y),Uo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends qn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yn=class extends qn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends qn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(No(e,s.x,r.x,o.x),No(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends qn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(No(e,s.x,r.x,o.x),No(e,s.y,r.y,o.y),No(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(vp(a,l.x,c.x,u.x,d.x),vp(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:cu,CatmullRomCurve3:Xo,CubicBezierCurve:Il,CubicBezierCurve3:qo,EllipseCurve:Wo,LineCurve:Pl,LineCurve3:Yn,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:Xr,SplineCurve:Dl}),Vi=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Nl[s.type]().fromJSON(s))}return this}},Ul=class extends Vi{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Pl(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ll(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Il(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Dl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Wo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ol=class i extends _t{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=en(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,d=new C,h=new re,f=new C,g=new C,x=new C,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){let _=n+y*u*s,v=Math.sin(_),R=Math.cos(_);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*v,d.y=e[A].y,d.z=e[A].x*R,o.push(d.x,d.y,d.z),h.x=y/t,h.y=A/(e.length-1),a.push(h.x,h.y);let T=l[3*A+0]*v,I=l[3*A+1],M=l[3*A+0]*R;c.push(T,I,M)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,R=v,A=v+e.length,T=v+e.length+1,I=v+1;r.push(R,A,I),r.push(T,I,A)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var vi=class i extends _t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,u=new re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wt=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function y(){let v=new C,R=new C,A=0,T=(t-e)/n;for(let I=0;I<=r;I++){let M=[],w=I/r,P=w*(t-e)+e;for(let J=0;J<=s;J++){let G=J/s,Z=G*l+a,te=Math.sin(Z),B=Math.cos(Z);R.x=P*te,R.y=-w*n+m,R.z=P*B,d.push(R.x,R.y,R.z),v.set(te,T,B).normalize(),h.push(v.x,v.y,v.z),f.push(G,1-w),M.push(g++)}x.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let w=x[M][I],P=x[M+1][I],J=x[M+1][I+1],G=x[M][I+1];(e>0||M!==0)&&(u.push(w,P,G),A+=3),(t>0||M!==r-1)&&(u.push(P,J,G),A+=3)}c.addGroup(p,A,0),p+=A}function _(v){let R=g,A=new re,T=new C,I=0,M=v===!0?e:t,w=v===!0?1:-1;for(let J=1;J<=s;J++)d.push(0,m*w,0),h.push(0,w,0),f.push(.5,.5),g++;let P=g;for(let J=0;J<=s;J++){let Z=J/s*l+a,te=Math.cos(Z),B=Math.sin(Z);T.x=M*B,T.y=m*w,T.z=M*te,d.push(T.x,T.y,T.z),h.push(0,w,0),A.x=te*.5+.5,A.y=B*.5*w+.5,f.push(A.x,A.y),g++}for(let J=0;J<s;J++){let G=R+J,Z=P+J;v===!0?u.push(Z,Z+1,G):u.push(Z+1,Z,G),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qr=class i extends wt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var il=new C,sl=new C,rh=new C,rl=new Ui,gs=class extends _t{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Pr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=rl;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),rl.getNormal(rh),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=d[y],R=d[_],A=rl[u[y]],T=rl[u[_]],I=`${v}_${R}`,M=`${R}_${v}`;M in h&&h[M]?(rh.dot(h[M].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(T.x,T.y,T.z)),h[M]=null):I in h||(h[I]={index0:c[y],index1:c[_],normal:rh.clone()})}}for(let g in h)if(h[g]){let{index0:x,index1:m}=h[g];il.fromBufferAttribute(a,x),sl.fromBufferAttribute(a,m),f.push(il.x,il.y,il.z),f.push(sl.x,sl.y,sl.z)}this.setAttribute("position",new at(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},li=class extends Ul{constructor(e){super(e),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ul().fromJSON(s))}return this}},Mb={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,d,h,f;if(n&&(r=Ab(i,e,r,t)),i.length>80*t){a=c=i[0],l=u=i[1];for(let g=t;g<s;g+=t)d=i[g],h=i[g+1],d<a&&(a=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Yo(r,o,t,a,l,f,0),o}};function Kp(i,e,t,n,s){let r,o;if(s===Bb(i,e,t,n)>0)for(r=e;r<t;r+=n)o=yp(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=yp(r,i[r],i[r+1],o);return o&&$l(o,o.next)&&(Zo(o),o=o.next),o}function Ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($l(t,t.next)||Wt(t.prev,t,t.next)===0)){if(Zo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Lb(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Sb(i,n,s,r):wb(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Zo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Tb(Ws(i),e,t),Yo(i,e,t,n,s,r,2)):o===2&&Eb(i,e,t,n,s,r):Yo(Ws(i),e,t,n,s,r,1);break}}}function wb(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,h=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Cr(s,a,r,l,o,c,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sb(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=a<l?a<c?a:c:l<c?l:c,g=u<d?u<h?u:h:d<h?d:h,x=a>l?a>c?a:c:l>c?l:c,m=u>d?u>h?u:h:d>h?d:h,p=hu(f,g,e,t,n),y=hu(x,m,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Cr(a,u,l,d,c,h,_.x,_.y)&&Wt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Cr(a,u,l,d,c,h,v.x,v.y)&&Wt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Cr(a,u,l,d,c,h,_.x,_.y)&&Wt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Cr(a,u,l,d,c,h,v.x,v.y)&&Wt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Tb(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!$l(s,r)&&Zp(s,n,n.next,r)&&Ko(s,r)&&Ko(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Zo(n),Zo(n.next),n=i=r),n=n.next}while(n!==i);return Ws(n)}function Eb(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ub(o,a)){let l=Jp(o,a);o=Ws(o,o.next),l=Ws(l,l.next),Yo(o,e,t,n,s,r,0),Yo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ab(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Kp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Nb(c));for(s.sort(Rb),r=0;r<s.length;r++)t=Cb(s[r],t);return t}function Rb(i,e){return i.x-e.x}function Cb(i,e){let t=Ib(i,e);if(!t)return e;let n=Jp(t,i);return Ws(n,n.next),Ws(t,t.next)}function Ib(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,s=t.x<t.next.x?t:t.next,h===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Cr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Ko(t,i)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&Pb(s,t)))&&(s=t,u=d)),t=t.next;while(t!==a);return s}function Pb(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function Lb(i,e,t,n){let s=i;do s.z===0&&(s.z=hu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Db(s)}function Db(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function hu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Nb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Cr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ub(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ob(i,e)&&(Ko(i,e)&&Ko(e,i)&&Fb(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||$l(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $l(i,e){return i.x===e.x&&i.y===e.y}function Zp(i,e,t,n){let s=al(Wt(i,e,t)),r=al(Wt(i,e,n)),o=al(Wt(t,n,i)),a=al(Wt(t,n,e));return!!(s!==r&&o!==a||s===0&&ol(i,t,e)||r===0&&ol(i,n,e)||o===0&&ol(t,i,n)||a===0&&ol(t,e,n))}function ol(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function al(i){return i>0?1:i<0?-1:0}function Ob(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Zp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ko(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function Fb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jp(i,e){let t=new uu(i.i,i.x,i.y),n=new uu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yp(i,e,t,n){let s=new uu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Bb(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var us=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_p(e),bp(n,e);let o=e.length;t.forEach(_p);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,bp(n,t[l]);let a=Mb.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _p(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fl=class i extends _t{constructor(e=new li([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:kb,_,v=!1,R,A,T,I;p&&(_=p.getSpacedPoints(u),v=!0,h=!1,R=p.computeFrenetFrames(u,!1),A=new C,T=new C,I=new C),h||(m=0,f=0,g=0,x=0);let M=a.extractPoints(c),w=M.shape,P=M.holes;if(!us.isClockWise(w)){w=w.reverse();for(let ae=0,he=P.length;ae<he;ae++){let L=P[ae];us.isClockWise(L)&&(P[ae]=L.reverse())}}let G=us.triangulateShape(w,P),Z=w;for(let ae=0,he=P.length;ae<he;ae++){let L=P[ae];w=w.concat(L)}function te(ae,he,L){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(he,L)}let B=w.length,ce=G.length;function V(ae,he,L){let N,O,ne,X=ae.x-he.x,q=ae.y-he.y,le=L.x-ae.x,E=L.y-ae.y,b=X*X+q*q,H=X*E-q*le;if(Math.abs(H)>Number.EPSILON){let Y=Math.sqrt(b),Q=Math.sqrt(le*le+E*E),K=he.x-q/Y,Re=he.y+X/Y,_e=L.x-E/Q,we=L.y+le/Q,je=((_e-K)*E-(we-Re)*le)/(X*E-q*le);N=K+X*je-ae.x,O=Re+q*je-ae.y;let ge=N*N+O*O;if(ge<=2)return new re(N,O);ne=Math.sqrt(ge/2)}else{let Y=!1;X>Number.EPSILON?le>Number.EPSILON&&(Y=!0):X<-Number.EPSILON?le<-Number.EPSILON&&(Y=!0):Math.sign(q)===Math.sign(E)&&(Y=!0),Y?(N=-q,O=X,ne=Math.sqrt(b)):(N=X,O=q,ne=Math.sqrt(b/2))}return new re(N/ne,O/ne)}let fe=[];for(let ae=0,he=Z.length,L=he-1,N=ae+1;ae<he;ae++,L++,N++)L===he&&(L=0),N===he&&(N=0),fe[ae]=V(Z[ae],Z[L],Z[N]);let ye=[],be,We=fe.concat();for(let ae=0,he=P.length;ae<he;ae++){let L=P[ae];be=[];for(let N=0,O=L.length,ne=O-1,X=N+1;N<O;N++,ne++,X++)ne===O&&(ne=0),X===O&&(X=0),be[N]=V(L[N],L[ne],L[X]);ye.push(be),We=We.concat(be)}for(let ae=0;ae<m;ae++){let he=ae/m,L=f*Math.cos(he*Math.PI/2),N=g*Math.sin(he*Math.PI/2)+x;for(let O=0,ne=Z.length;O<ne;O++){let X=te(Z[O],fe[O],N);oe(X.x,X.y,-L)}for(let O=0,ne=P.length;O<ne;O++){let X=P[O];be=ye[O];for(let q=0,le=X.length;q<le;q++){let E=te(X[q],be[q],N);oe(E.x,E.y,-L)}}}let ot=g+x;for(let ae=0;ae<B;ae++){let he=h?te(w[ae],We[ae],ot):w[ae];v?(T.copy(R.normals[0]).multiplyScalar(he.x),A.copy(R.binormals[0]).multiplyScalar(he.y),I.copy(_[0]).add(T).add(A),oe(I.x,I.y,I.z)):oe(he.x,he.y,0)}for(let ae=1;ae<=u;ae++)for(let he=0;he<B;he++){let L=h?te(w[he],We[he],ot):w[he];v?(T.copy(R.normals[ae]).multiplyScalar(L.x),A.copy(R.binormals[ae]).multiplyScalar(L.y),I.copy(_[ae]).add(T).add(A),oe(I.x,I.y,I.z)):oe(L.x,L.y,d/u*ae)}for(let ae=m-1;ae>=0;ae--){let he=ae/m,L=f*Math.cos(he*Math.PI/2),N=g*Math.sin(he*Math.PI/2)+x;for(let O=0,ne=Z.length;O<ne;O++){let X=te(Z[O],fe[O],N);oe(X.x,X.y,d+L)}for(let O=0,ne=P.length;O<ne;O++){let X=P[O];be=ye[O];for(let q=0,le=X.length;q<le;q++){let E=te(X[q],be[q],N);v?oe(E.x,E.y+_[u-1].y,_[u-1].x+L):oe(E.x,E.y,d+L)}}}se(),ue();function se(){let ae=s.length/3;if(h){let he=0,L=B*he;for(let N=0;N<ce;N++){let O=G[N];Le(O[2]+L,O[1]+L,O[0]+L)}he=u+m*2,L=B*he;for(let N=0;N<ce;N++){let O=G[N];Le(O[0]+L,O[1]+L,O[2]+L)}}else{for(let he=0;he<ce;he++){let L=G[he];Le(L[2],L[1],L[0])}for(let he=0;he<ce;he++){let L=G[he];Le(L[0]+B*u,L[1]+B*u,L[2]+B*u)}}n.addGroup(ae,s.length/3-ae,0)}function ue(){let ae=s.length/3,he=0;pe(Z,he),he+=Z.length;for(let L=0,N=P.length;L<N;L++){let O=P[L];pe(O,he),he+=O.length}n.addGroup(ae,s.length/3-ae,1)}function pe(ae,he){let L=ae.length;for(;--L>=0;){let N=L,O=L-1;O<0&&(O=ae.length-1);for(let ne=0,X=u+m*2;ne<X;ne++){let q=B*ne,le=B*(ne+1),E=he+N+q,b=he+O+q,H=he+O+le,Y=he+N+le;Ae(E,b,H,Y)}}}function oe(ae,he,L){l.push(ae),l.push(he),l.push(L)}function Le(ae,he,L){Ne(ae),Ne(he),Ne(L);let N=s.length/3,O=y.generateTopUV(n,s,N-3,N-2,N-1);$e(O[0]),$e(O[1]),$e(O[2])}function Ae(ae,he,L,N){Ne(ae),Ne(he),Ne(N),Ne(he),Ne(L),Ne(N);let O=s.length/3,ne=y.generateSideWallUV(n,s,O-6,O-3,O-2,O-1);$e(ne[0]),$e(ne[1]),$e(ne[3]),$e(ne[1]),$e(ne[2]),$e(ne[3])}function Ne(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function $e(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zb(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Nl[s.type]().fromJSON(s)),new i(n,e.options)}},kb={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new re(r,o),new re(a,l),new re(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new re(o,1-l),new re(c,1-d),new re(h,1-g),new re(x,1-p)]:[new re(a,1-l),new re(u,1-d),new re(f,1-g),new re(m,1-p)]}};function zb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bl=class i extends _t{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new C,g=new re;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,_=y,v=y+n+1,R=y+n+2,A=y+1;a.push(_,v,A),a.push(v,R,A)}}this.setIndex(a),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xs=class i extends _t{constructor(e=new li([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(o,2));function c(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;us.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];us.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=us.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],_=y[0]+d,v=y[1]+d,R=y[2]+d;n.push(_,v,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Hb(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Hb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var An=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new C,h=new C,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let A=R/t;d.x=-e*Math.cos(s+A*r)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(s+A*r)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(A+v,1-_),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=u[p][y+1],v=u[p][y],R=u[p+1][y],A=u[p+1][y+1];(p!==0||o>0)&&f.push(_,v,A),(p!==n-1||l<Math.PI)&&f.push(v,R,A)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Un=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new C,d=new C,h=new C;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yi=class i extends _t{constructor(e=new Xr(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new re,u=new C,d=[],h=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function x(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),y(),p()}function m(_){u=e.getPointAt(_/t,u);let v=o.normals[_],R=o.binormals[_];for(let A=0;A<=s;A++){let T=A/s*Math.PI*2,I=Math.sin(T),M=-Math.cos(T);l.x=M*v.x+I*R.x,l.y=M*v.y+I*R.y,l.z=M*v.z+I*R.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let R=(s+1)*(_-1)+(v-1),A=(s+1)*_+(v-1),T=(s+1)*_+v,I=(s+1)*(_-1)+v;g.push(R,A,I),g.push(A,T,I)}}function y(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)c.x=_/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Yr=class extends mn{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Se(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var gt=class extends mn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zt=class extends gt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Kr=class extends mn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Jo=class extends Nn{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ll(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Mp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function $p(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},du=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:of,endingEnd:of}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case af:r=e,a=2*t-n;break;case lf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case af:o=e,l=2*n-t;break;case lf:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let R=0;R!==a;++R)r[R]=p*o[u+R]+y*o[c+R]+_*o[l+R]+v*o[d+R];return r}},fu=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},pu=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ll(t,this.TimeBufferType),this.values=ll(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ll(e.times,Array),values:ll(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new du(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case zr:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return zr;case this.InterpolantFactoryMethodSmooth:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Vb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=zr;var ys=class extends Kn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=kr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Kn{};kl.prototype.ValueTypeName="color";var Gi=class extends Kn{};Gi.prototype.ValueTypeName="number";var mu=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wi=class extends Kn{InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Kn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=kr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Kn{};Xi.prototype.ValueTypeName="vector";var zl=class{constructor(e="",t=-1,n=[],s=V0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Gn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Xb(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Gb(l);l=Mp(l,1,u),c=Mp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Gi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,h,f,g,x){if(f.length!==0){let m=[],p=[];$p(f,m,p,g),m.length!==0&&x.push(new d(h,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)f[h[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let y=0;y!==h[g].morphTargets.length;++y){let _=h[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}s.push(new Gi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+t[d].name+"]";n(Xi,f+".position",h,"pos",s),n(Wi,f+".quaternion",h,"rot",s),n(Xi,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Wb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return Xi;case"color":return kl;case"quaternion":return Wi;case"bool":case"boolean":return ys;case"string":return _s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Xb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Wb(i.type);if(i.times===void 0){let t=[],n=[];$p(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var as={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},gu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},qb=new gu,qi=class{constructor(e){this.manager=e!==void 0?e:qb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},xu=class extends Error{constructor(e,t){super(e),this.response=t}},$o=class extends qi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=as.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Li[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,x=0,m=new ReadableStream({start(p){y();function y(){d.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let A=0,T=u.length;A<T;A++){let I=u[A];I.onProgress&&I.onProgress(R)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(m)}else throw new xu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{as.add(e,c);let u=Li[e];delete Li[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Li[e];if(u===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var vu=class extends qi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=as.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=ko("img");function l(){u(),as.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Hl=class extends qi{constructor(e){super(e)}load(e,t,n,s){let r=new on,o=new vu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zr=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bs=class extends Zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},oh=new nt,wp=new C,Sp=new C,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(wp),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yu=class extends jo{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Hr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Vl=class extends Zr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Tp=new nt,Ro=new C,ah=new C,_u=class extends jo{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ro.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ro),ah.copy(n.position),ah.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ah),n.updateMatrixWorld(),s.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Tp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tp)}},Gl=class extends Zr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},bu=class extends jo{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ci=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new bu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ms=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Wl=class extends qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=as.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return as.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),as.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});as.add(e,l),r.manager.itemStart(e)}};var Ou="\\[\\]\\.:\\/",Yb=new RegExp("["+Ou+"]","g"),Fu="[^"+Ou+"]",Kb="[^"+Ou.replace("\\.","")+"]",Zb=/((?:WC+[\/:])*)/.source.replace("WC",Fu),Jb=/(WCOD+)?/.source.replace("WCOD",Kb),$b=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),jb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),Qb=new RegExp("^"+Zb+Jb+$b+jb+"$"),e1=["material","materials","bones","map"],Mu=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yb,"")}static parseTrackName(e){let t=Qb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Mu;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DM=new Float32Array(1);var Xl=class extends Wn{constructor(e=10,t=10,n=4473924,s=8947848){n=new Se(n),s=new Se(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let h=0,f=0,g=-a;h<=t;h++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let x=h===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let u=new _t;u.setAttribute("position",new at(l,3)),u.setAttribute("color",new at(c,3));let d=new Nn({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var t1=`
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
.battery-card:hover{border-color:#2f5d50}`,jp=[["sp","Air pressure (kgf/cm\xB2)",.13,.45,.005,.145,3],["sd","Orifice dia. (mm)",.03,.3,.01,.1,2],["sg","Electrolyte sp. gravity",1,1.3,.01,1.28,2],["sh2","Real battery height (cm)",10,60,1,25,0],["sv","Bubble display scale",1,3,.1,1,1],["so","Case clarity",.05,.8,.01,.16,2],["sl","Length L (model)",1,3,.05,1.9,2],["sw","Width W (model)",.6,2,.05,1,2],["sh","Height (model)",1,4,.05,2.8,2]],Jn=null,ia=null,Ql=null;function Qp(){if(Ql)return Ql;let i=(s,r,o)=>new gt({color:s,roughness:r,metalness:o}),e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d");t.fillStyle="#f2c56e",t.fillRect(0,0,512,256),t.fillStyle="#2a2016";for(let s=0;s<4;s++)for(let r=0;r<12;r++)t.fillRect(r*42.6+s%2*21+8,28+s*52,20,22);let n=new En(e);return n.colorSpace=At,n.wrapS=gi,Ql={M:i,lidM:i(15260064,.7,0),steel:i(12369084,.3,.9),rubberM:i(1908513,.8,0),holeM:i(921360,.9,0),octM:i(4016700,.55,.45),bronzeM:i(9071178,.5,.6),redM:i(13121323,.5,0),clearM:new zt({color:15922422,transparent:!0,opacity:.45,roughness:.08,transmission:.4,side:Jt}),hoseM:new zt({color:15721656,transparent:!0,opacity:.6,roughness:.12,transmission:.5,side:Jt}),ventM:new gt({map:n,roughness:.6}),ventTopM:i(15910254,.6,0)},Ql}function em({W:i=1,L:e=1.9,nippleHose:t=!0,hose:n=t,centre:s=[1.3,2.25,3.4,4.4]}={}){let r=Qp(),o=new ut,a=i,l=0,c=(y,_,v,R,A)=>{let T=new ve(y,_);return T.position.set(v,R,A),T.castShadow=T.receiveShadow=!0,o.add(T),T},u=(y,_,v)=>new wt(y,y,_,v||40),d=(y,_,v,R,A)=>c(new Ol(y.map(([T,I])=>new re(T,I)),48),_,v,R,A),h=y=>(.1+.16*y-.5)*e;function f(y,_,v){v==="oct"?c(new wt(.12*a,.12*a,.03*a,8),r.octM,y,.015*a,_).rotation.y=Math.PI/8:d([[0,0],[.118*a,0],[.12*a,.012*a],[.112*a,.03*a],[.09*a,.026*a],[.08*a,.012*a],[0,.012*a]],r.steel,y,0,_);let R=.012*a;for(let A=0;A<4;A++)c(u((.078-A*.003)*a,.011*a,32),r.rubberM,y,R+.0055*a,_),R+=.012*a;if(c(u(.022*a,.004*a,20),r.holeM,y,R+.001*a,_),v==="post"){c(u(.02*a,.3*a,16),r.steel,y,R+.15*a,_);for(let A=0;A<9;A++)c(new Un(.022*a,.004*a,6,20),r.steel,y,R+.05*a+A*.018*a,_).rotation.x=Math.PI/2}}for(let y=0;y<2;y++)for(let _=0;_<6;_++)f((y?.26:-.26)*i,h(_),_===0||_===5?"post":y===0&&_===2?"oct":"");let g=h(s[0]);if(t&&(c(new wt(.085*a,.085*a,.015*a,8),r.bronzeM,0,l+.0075*a,g),c(u(.032*a,.045*a,24),r.rubberM,0,l+.037*a,g),c(new wt(.014*a,.02*a,.06*a,20),r.rubberM,0,l+.09*a,g),n)){let y=new Xo([[0,l+.08,g],[0,l+.3,g],[-.08,l+.48,g+.08],[-.32,l+.52,g+.2],[-.5,l+.42,g+.3]].map(_=>new C(..._)));c(new yi(y,60,.022*a,12,!1),r.hoseM,0,0,0)}g=h(s[1]),c(u(.095*a,.02*a),r.rubberM,0,l+.01*a,g),c(new wt(.085*a,.085*a,.22*a,48,1,!0),r.ventM,0,l+.13*a,g),c(u(.086*a,.012*a),r.ventTopM,0,l+.246*a,g);let x={x:0,y:l+.02*a,z:g,r:.085*a,h:.22*a},m=new C(0,l+.12*a,h(s[0]));g=h(s[2]),d([[0,0],[.105*a,0],[.108*a,.01*a],[.07*a,.016*a],[0,.016*a]],r.steel,0,l,g),c(u(.06*a,.2*a,40),r.clearM,0,l+.116*a,g).castShadow=!1;for(let[y,_]of[[.06,r.redM],[.08,r.redM],[.12,r.rubberM]])c(new Un(.061*a,.004*a,6,40),_,0,l+y*a,g).rotation.x=Math.PI/2;g=h(s[3]);let p=new C(0,l,g);c(new Un(.07*a,.012*a,10,40),r.steel,0,l+.004*a,g).rotation.x=Math.PI/2,c(u(.05*a,.003*a,32),r.holeM,0,l+.002*a,g);for(let y of[-.45,.45])c(new An(.035*a,20,10,0,Math.PI*2,0,Math.PI/2),r.lidM,0,l,y*e);return{group:o,vent:x,nipple:m,hole:p}}var n1=new C(Math.sin(1.02)*Math.cos(3.927),Math.cos(1.02),Math.sin(1.02)*Math.sin(3.927));function tm(i,e,t,n=!1,s=!1){let{x:r,z:o}=s?i.hole:i.nipple,a=e*.04,l=(p,y)=>new C(p*e,-t*y,0),c=p=>new zt({color:3842303,emissive:741288,emissiveIntensity:.35,transparent:!0,opacity:.5,roughness:.08,metalness:0,clearcoat:1,depthWrite:!1,depthTest:!p}),u=(p,y,_)=>{let v=new Vi;p.forEach(A=>v.add(A));let R=new ve(new yi(v,160,a,24,!1),c(y));R.name=_,R.renderOrder=y?20:5,R.position.set(r,0,o),i.group.add(R)},d=.2,h=.8;u([new Yn(new C(0,.015,0),l(0,d))],!1,"Internal air inlet downpipe"),u([new Yn(l(0,d),l(0,h))],n,"Internal air inlet downpipe, lower part");let f=.35,g=f*e/t,x=.5523,m=h-g-.13;for(let p of[1,-1]){u([new qo(l(0,h),l(p*f*x,h),l(p*f,h-g*(1-x)),l(p*f,h-g)),new Yn(l(p*f,h-g),l(p*f,m))],n,"Internal air inlet, anchor arm to the "+(p>0?"right":"left"));let y=new ve(new Un(a,a*.28,10,32),c(n));y.material.opacity=.9,y.rotation.x=Math.PI/2,y.position.copy(l(p*f,m)).add(new C(r,0,o)),y.renderOrder=n?21:6,i.group.add(y)}}function i1(i,e,t){let s=46*i.length,r=.12,o=new Nt,a=()=>Math.random(),l=new ai(new An(1,10,7),new gt({color:16777215,transparent:!0,opacity:.8,roughness:.05,metalness:.1,depthWrite:!1}),s);l.renderOrder=4,l.frustumCulled=!1,l.name="Air bubbles from the plates",e.add(l);let c=d=>Object.assign(d,{x:(a()-.5)*.034,z:(a()-.5)*.034,vx:(a()-.5)*.134,vz:(a()-.5)*.134,r:.0159*(.88+.24*a()),ph:a()*6.28}),u=Array.from({length:s},(d,h)=>c({t:(h%46+a())/46}));return d=>{u.forEach((h,f)=>{h.t+=d/.92,h.t>=1&&(h.t%=1,c(h));let g=i[Math.floor(f/46)],x=h.t*.92,m=h.r*.8;o.position.set(g.x+h.x+h.vx*x+m*Math.sin(44*x+h.ph),r+h.t*(t-r),g.z+h.z+h.vz*x+m*Math.cos(37.7*x+h.ph)),o.scale.set(h.r,h.r*.86,h.r),o.updateMatrix(),l.setMatrixAt(f,o.matrix)}),l.instanceMatrix.needsUpdate=!0}}function s1(i,e,t,n){let a=t*.33+.35,l=i.hole.z,c=Math.random()*50,u=x=>{let m=Math.sin(x*127.1+c)*43758.5453;return m-Math.floor(m)},d=new Xt({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vN; void main(){ mat4 m = modelViewMatrix * instanceMatrix; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * m * vec4(position, 1.); }",fragmentShader:`varying vec3 vN; void main(){ vec3 q = normalize(vN); float rim = smoothstep(.35, 1., 1. - abs(q.z)), hl = pow(max(0., dot(q, normalize(vec3(-.45, .6, .66)))), 14.);
      gl_FragColor = vec4(mix(mix(vec3(.86, .95, 1.), vec3(.10, .40, .80), rim), vec3(1.), hl), .5 + .45 * max(rim, hl)); #include <colorspace_fragment>
      }`.replace("; #include",`;
#include`)}),h=new ai(new An(1,14,10),d,40);h.name="Air bubbles from the anchor",h.renderOrder=22,h.frustumCulled=!1,e.add(h);let f=Array.from({length:40},(x,m)=>(m%20+.7*u(m))/20),g=new Nt;return x=>{for(let m=0;m<40;m++){let p=m<20?-1:1,y=u(m+50),_=u(m+90);f[m]+=x*.4*(.85+.3*y),f[m]>=1&&(f[m]-=1);let v=f[m],R=Math.min(1,v*5),A=Math.min(1,(1-v)*14);g.position.set(p*.35+R*(.05*(y-.5)+.018*Math.sin(v*15+m*2.1)),a+v*(n-a),l+R*(.1*(_-.5)+.018*Math.cos(v*13+m*1.3))),g.scale.setScalar((.017+.02*_)*(.55+.45*R+.25*v)*A),g.updateMatrix(),h.setMatrixAt(m,g.matrix)}h.instanceMatrix.needsUpdate=!0}}var Xs=null;function r1(){if(Xs)return Xs;let i=document.createElement("canvas");i.width=256,i.height=512;let e=i.getContext("2d");e.fillStyle="#123638",e.fillRect(0,0,256,512);for(let t=0;t<46;t++){let n=t*5.6+t%3,s=3+t*37%5,r=t*1.7;for(let[o,a]of[[4.2,"#1d5154"],[2.2,"#3b8486"],[.9,"#7cc0bd"]]){e.strokeStyle=a,e.lineWidth=o,e.beginPath();for(let l=0;l<=512;l+=6){let c=n+Math.sin(l/23+r)*s+Math.sin(l/7+r*2)*1.2;l?e.lineTo(c,l):e.moveTo(c,l)}e.stroke()}}return e.fillStyle="#e8d9a0",e.fillRect(0,0,10,512),e.fillRect(246,0,10,512),e.fillRect(0,500,256,12),Xs=new En(i),Xs.colorSpace=At,Xs.wrapS=gi,Xs.anisotropy=4,Xs}function nm({centre:i,opaque:e=!1,caseColor:t=14478580,caseOpacity:n=.22,edgeColor:s=4016709,coverColor:r=4609116,cutaway:o=!1,lowAnchor:a=!1}={}){let d=Qp(),h=new ut,f=(te,B,ce,V)=>{let fe=new ve(te,B);return fe.position.y=ce,V&&(fe.renderOrder=V),h.add(fe),fe},g=a,x=2.8*.86;g?f(new lt(1*.96,x-.06,1.9*.96),new gt({color:2064352,transparent:!0,opacity:.55,roughness:.1,depthWrite:!1}),.06+(x-.06)/2,2):e||f(new lt(1*.96,2.8*.8,1.9*.96),new gt({color:8376768,transparent:!0,opacity:.35,depthWrite:!1}),2.8*.42,2);let m=[];for(let te=0;te<2;te++)for(let B=0;B<6;B++){let ce=te?.26:-.26,V=(.1+.16*B-.5)*1.9,fe=new ve(new lt(.2,2.8*.6,.035),g?d.M(3107436,.7,.3):new gt({color:7040885,roughness:.6,metalness:.6}));if(g)for(let[ye,be,We,ot,se,ue]of[[.03,2.8*.4-.26,2.8*.8+.07,13148746,.35,.85],[.04,.05,.085,3026478,.6,.3]]){let pe=new ve(new wt(ye,ye,be,20),d.M(ot,se,ue));pe.position.set(ce,We,V),h.add(pe)}fe.position.set(ce,.2+2.8*.3,V),e||h.add(fe),m.push({x:ce,z:V})}if(e&&o){let te=.6719999999999999,B=new Kr({color:r,emissive:new Se(r).multiplyScalar(.35)});f(new lt(1,te,1.9),B,2.8-te/2,3);let V=(fe=>{let ye=r1().clone();return ye.needsUpdate=!0,ye.repeat.set(fe,1),new Kr({map:ye,emissive:795172})})(1);f(new lt(1,2.8-te,1.9),[V,V,B,B,B,B],(2.8-te)/2,3)}else f(new lt(1,2.8,1.9),e?new Kr({color:r,emissive:new Se(r).multiplyScalar(.35)}):new zt({color:t,transparent:!0,opacity:n,roughness:.05,side:Jt,depthWrite:!1}),2.8/2,3);let p=new Wn(new gs(new lt(1,2.8,1.9)),new Nn({color:s}));p.position.y=2.8/2,h.add(p),g&&f(new lt(1*1.02,.06,1.9*1.02),d.M(10659756,.45,.5),.03),f(new lt(1*1.02,.06,1.9*1.02),d.lidM,2.8-.03);let y=em({W:1,L:1.9,hose:!1,centre:i});y.group.position.y=2.8,h.add(y.group),tm(y,1,2.8,a,a);let _=14,v=m.length*_,R=2.8*.82,A=new ai(new An(.028,8,6),new Mt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}),v);A.renderOrder=4,A.frustumCulled=!1,!e&&!a&&h.add(A);let T=a?s1(y,h,2.8,x):null,I=a?i1(m,h,x):null,M=Array.from({length:v},()=>Math.random()),w=new Nt,P=sm(g?700:420);y.group.add(P.points);function J(te,B,ce){T?.(te),I?.(te);for(let V=0;V<v&&!T;V++){let fe=m[Math.floor(V/_)];M[V]=(M[V]+te*.55*(.8+.4*(V*37%10)/10))%1;let ye=B>0&&V%_/_<.35+.65*B,be=.12+M[V]*(R-.12);w.position.set(fe.x+.06*Math.sin(V*1.7+M[V]*9),be,fe.z+.03*Math.cos(V*2.3+M[V]*7)),w.scale.setScalar(ye?.7+M[V]*.6:0),w.updateMatrix(),A.setMatrixAt(V,w.matrix)}A.instanceMatrix.needsUpdate=!0,P.update(te,g?.71:B,y.vent,ce,g)}let G=y.nipple.clone().add(new C(0,2.8,0)),Z=y.hole.clone().add(new C(0,2.8,0));return{group:h,update:J,nipple:G,hole:Z,size:{W:1,L:1.9,H:2.8}}}function im(i,e){let t=(r,o)=>{let a=new C().crossVectors(o,r).normalize(),l=new C().crossVectors(r,a);return new nt().makeBasis(a,l,r)},n=t(n1.clone(),new C(0,1,0)),s=t(e.clone().normalize(),i.clone().normalize());return new pn().setFromRotationMatrix(s.multiply(n.transpose()))}function sm(i=700){let e=new _t,t=new Float32Array(i*3),n=new Float32Array(i),s=new Float32Array(i);e.setAttribute("position",new mt(t,3)),e.setAttribute("aAlpha",new mt(n,1)),e.setAttribute("aSize",new mt(s,1));let r=new Xt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:400},uPersp:{value:1}},vertexShader:"attribute float aAlpha;attribute float aSize;varying float vAl;uniform float uScale;uniform float uPersp;void main(){vAl=aAlpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=aSize*uScale/mix(1.,-mv.z,uPersp);}",fragmentShader:"varying float vAl;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=pow(1.-r,1.6)*vAl;if(a<.004)discard;gl_FragColor=vec4(mix(vec3(.62,.72,.8),vec3(.45,.56,.66),r*r),a);}"}),o=new Xn(e,r);o.frustumCulled=!1,o.renderOrder=6;let a=Array.from({length:i},()=>({age:Math.random(),life:1.2+Math.random()*.8,live:!1}));function l(c,u,d,h,f){r.uniforms.uScale.value=h,r.uniforms.uPersp.value=f?1:0;for(let g=0;g<i;g++){let x=a[g];if(x.age+=c/x.life,x.age>=1&&(x.age%=1,x.live=Math.random()<u,x.a=Math.random()*6.283,x.h=.15+Math.random()*.75,x.sp=.6+Math.random()*.8),!x.live||!d){n[g]=0;continue}let m=x.age,p=d.r/.085,y=d.r+m*.22*x.sp*p,_=d.y+x.h*d.h+m*m*.55*x.sp*p;t[g*3]=(d.x||0)+Math.cos(x.a)*y,t[g*3+1]=_,t[g*3+2]=d.z+Math.sin(x.a)*y,s[g]=(.03+m*.16)*p,n[g]=u*.85*Math.min(1,m/.06)*Math.pow(1-m,1.2)}e.attributes.position.needsUpdate=e.attributes.aAlpha.needsUpdate=e.attributes.aSize.needsUpdate=!0}return{points:o,update:l}}{let i=document.createElement("style");i.textContent=t1,document.head.append(i)}function Bu({side:i,pressure:e,title:t}){Jn||o1(),Jn.querySelector("h2").textContent=t||"Battery cell \xB7 "+(i==="stbd"?"STBD":"PORT")+" \u2014 transparent with air bubbling";let n=Jn.querySelector("#bd-sp");n.value=String(Math.min(+n.max,Math.max(+n.min,e))),Jn.showModal(),ia.resize(),ia.physChange(),ia.start()}function o1(){Jn=document.createElement("dialog"),Jn.id="battery-detail",Jn.innerHTML=`<div class="bd-head"><h2></h2><button id="bd-close">Close \xD7</button></div>
<div class="bd-views">
 <button data-view="drawing">Drawing view</button><button data-view="top">Top close-up</button>
 <button data-view="front">Front</button><button data-view="side">Side zoom</button>
 <button id="bd-rb">Auto-rotate: off</button><button id="bd-bb">Bubbles: on</button>
</div>
<div id="bd-c"></div>
<div class="bd-panel"><div style="font-weight:600;margin-bottom:6px">Air flow and bubble physics (live)</div><div id="bd-ro"></div></div>
<div class="bd-sliders">${jp.map(([i,e,t,n,s,r])=>`<span>${e}</span><input type="range" id="bd-${i}" min="${t}" max="${n}" step="${s}" value="${r}"><span id="bd-v${i}"></span>`).join("")}</div>
<div class="bd-note">Pressure starts at this branch's PG reading (hand reducer ON 0.13\u20130.16, OFF 0.45 kgf/cm\xB2). Assumptions: 12 air orifices (one under each plate), discharge coefficient 0.6, air at 20 \xB0C, supply pressure measured at the orifices, surface tension 0.073 N/m. Drag to rotate, scroll or pinch to zoom.</div>`,document.body.append(Jn),ia=a1(Jn),Jn.querySelector("#bd-close").onclick=()=>Jn.close(),Jn.addEventListener("close",()=>ia.stop())}function a1(i){let e=ee=>i.querySelector("#bd-"+ee),t=ee=>+e(ee).value,n=e("c"),s=new xi,r=new Zt(16,680/520,1,300),o=new ms({antialias:!0,alpha:!0});o.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),o.shadowMap.enabled=!0,o.shadowMap.type=Qo,n.appendChild(o.domElement),s.add(new bs(16777215,9079434,.9*Math.PI));let a=new ci(16777215,.8*Math.PI);a.position.set(-6,10,-4),a.castShadow=!0,a.shadow.mapSize.width=2048,a.shadow.mapSize.height=2048;let l=a.shadow.camera;l.left=-8,l.right=8,l.top=8,l.bottom=-8,l.near=1,l.far=40,s.add(a);let c=new ci(16777215,.35*Math.PI);c.position.set(6,3,5),s.add(c);let u=new ve(new gn(60,60),new Yr({opacity:.2}));u.rotation.x=-Math.PI/2,u.receiveShadow=!0,s.add(u);let d=(ee,Oe,Be)=>new gt({color:ee,roughness:Oe,metalness:Be}),h=d(10659756,.45,.5),f=d(12369084,.3,.9),g=d(13148746,.35,.85),x=d(3026478,.6,.3),m=d(3107436,.7,.3),p=new zt({color:15260064,transparent:!0,opacity:.4,roughness:.05,metalness:0,side:Jt,depthWrite:!1}),y=new gt({color:2064352,transparent:!0,opacity:.55,roughness:.1,metalness:0,depthWrite:!1}),_=new gt({color:16777215,transparent:!0,opacity:.8,roughness:.05,metalness:.1,depthWrite:!1}),v=new ut;s.add(v);let R=new ut;s.add(R);let A=new An(1,12,9);function T(ee,Oe,Be,D,W,me){let xe=new ve(ee,Oe);return xe.position.set(Be,D,W),me||(xe.castShadow=!0,xe.receiveShadow=!0),v.add(xe),xe}let I=(ee,Oe,Be)=>new wt(ee,ee,Oe,Be||40),M=(ee,Oe)=>new wt(ee,ee,Oe,6);function w(ee,Oe,Be,D,W){let me=T(new Un(D,.012*W,8,32),f,ee,Oe,Be);me.rotation.x=Math.PI/2,T(I(D*.75,.006*W),g,ee,Oe+.003*W,Be),T(I(D*.22,.01*W,16),x,ee,Oe+.006*W,Be)}function P(ee,Oe,Be,D){let W=.12*D,me=Oe;T(I(W*1.04,.02*D),f,ee,me+.01*D,Be),me+=.02*D,T(M(W,.11*D),f,ee,me+.055*D,Be).rotation.y=Math.PI/6,me+=.11*D,T(I(.082*D,.17*D),g,ee,me+.085*D,Be),me+=.17*D,w(ee,me,Be,.066*D,D)}function J(ee,Oe,Be,D){let W=Oe;T(I(.17*D,.02*D),f,ee,W+.01*D,Be),W+=.02*D,T(M(.16*D,.13*D),f,ee,W+.065*D,Be).rotation.y=Math.PI/6,W+=.13*D,T(M(.14*D,.12*D),f,ee,W+.06*D,Be),W+=.12*D,w(ee,W,Be,.075*D,D)}function G(ee,Oe,Be,D){T(M(.1*D,.06*D),f,ee,Oe+.03*D,Be).rotation.y=Math.PI/6}let Z=new C(0,1.4,0),te=1.4,B=20,ce=2.8,V=1,fe=1.9,ye=[],be=2,We=!0,ot=.12,se=2500,ue=new ai(A,_,se);ue.frustumCulled=!1,ue.renderOrder=4,R.add(ue);let pe=[],oe=new Nt,Le=[];for(let ee=0;ee<se;ee++)pe.push({a:!1});function Ae(){Le=[];for(let ee=se-1;ee>=0;ee--)pe[ee].a=!1,Le.push(ee)}Ae();let Ne=9.81,$e=101325,ae=98066.5,he=.6,L=.073,N={Q:0,db:0,f:0,u:0,dPe:0,s:.09,depth:0,Ph:0,Pg:0,rho:1280,dispScale:1,tRise:0,alive:0,hold:0,acc:[]},O=(ee,Oe)=>Math.sqrt(2*L/(Oe*ee)+Ne*ee/2)*Math.tanh(ee/.0015);function ne(){let ee=t("sp")*ae,Oe=t("sg"),Be=1e3*Oe,D=t("sd")*.001,me=t("sh2")/100/ce,xe=(be-ot)*me,Pe=Be*Ne*xe,Ge=ee-Pe,Ze=0,Qe=0,tt=0,rt=0;if(Ge>0){let Ut=1.204*($e+ee)/$e,jt=Math.PI*D*D/4,S=he*Math.sqrt(2*Ge/Ut);Ze=jt*S;let k=Math.PI*D*L/(Be*Ne),j=1.378*Math.pow(Ze,1.2)/Math.pow(Ne,.6),$=Math.max(k,j);Qe=Math.cbrt(6*$/Math.PI),tt=Ze/$,rt=O(Qe,Be)}Object.assign(N,{Q:Ze,db:Qe,f:tt,u:rt,dPe:Ge,s:me,depth:xe,Ph:Pe,Pg:ee,rho:Be}),N.dispScale=t("sv"),N.tRise=rt>0?xe/rt:0,N.alive=12*tt*N.tRise;let Ft=V*me*fe*me;N.hold=rt>0&&Ft>0?12*Ze/Ft/rt:0,N.acc=ye.map(()=>tt>0?Math.random()/tt:0);let cn=[["Supply pressure",(ee/ae).toFixed(3)+" kgf/cm\xB2  ("+(ee/1e3).toFixed(1)+" kPa)"],["Electrolyte head at orifice ("+(xe*100).toFixed(1)+" cm)",(Pe/ae).toFixed(3)+" kgf/cm\xB2"],["Net driving pressure",Ge>0?(Ge/ae).toFixed(3)+" kgf/cm\xB2":"no flow (head exceeds supply)"],["Air flow per orifice",Ge>0?(Ze*1e6).toFixed(2)+" mL/s":"0"],["Total air flow (12 orifices)",Ge>0?(12*Ze*6e4).toFixed(2)+" L/min":"0"],["Bubble diameter",Ge>0?(Qe*1e3).toFixed(2)+" mm":"-"],["Bubbles per second, per orifice",Ge>0?tt.toFixed(0)+" Hz":"-"],["Bubble rise speed",Ge>0?(rt*100).toFixed(1)+" cm/s":"-"],["Time to reach surface",Ge>0?N.tRise.toFixed(2)+" s":"-"],["Bubbles in liquid at once",Ge>0?Math.round(N.alive)+(N.alive>se?" (display capped at "+se+")":""):"-"],["Gas hold-up (volume fraction)",Ge>0?(N.hold*100).toFixed(2)+" %":"-"]];e("ro").innerHTML=cn.map(Ut=>"<span>"+Ut[0]+"</span><span>"+Ut[1]+"</span>").join("");for(let[Ut,,,,,,jt]of jp)e("v"+Ut).textContent=t(Ut).toFixed(jt)}function X(ee,Oe){if(!Le.length)return;let Be=Le.pop(),D=pe[Be],W=ye[ee],me=N.db*(.88+.24*Math.random());D.a=!0,D.d=me,D.u=O(me,N.rho),D.x0=W.x+(Math.random()-.5)*.003/N.s,D.z0=W.z+(Math.random()-.5)*.003/N.s,D.vx=(Math.random()-.5)*.012/N.s,D.vz=(Math.random()-.5)*.012/N.s,D.y=ot+Oe,D.t=0,D.ph=Math.random()*6.28}function q(ee){oe.position.set(0,-50,0),oe.scale.set(0,0,0),oe.updateMatrix(),ue.setMatrixAt(ee,oe.matrix)}function le(ee){if(N.f>0){let me=1/N.f;for(let xe=0;xe<ye.length;xe++)for(N.acc[xe]+=ee;N.acc[xe]>=me;)N.acc[xe]-=me,X(xe,N.acc[xe]*N.u/N.s)}let Oe=N.s,Be=$e+N.rho*Ne*N.depth,D=V*.47,W=fe*.47;for(let me=0;me<se;me++){let xe=pe[me];if(!xe.a){q(me);continue}if(xe.y+=xe.u/Oe*ee,xe.t+=ee,xe.y>=be){xe.a=!1,Le.push(me),q(me);continue}let Pe=xe.d/Oe,Ge=.4*Pe,Ze=xe.x0+xe.vx*xe.t+Ge*Math.sin(6.283*7*xe.t+xe.ph),Qe=xe.z0+xe.vz*xe.t+Ge*Math.cos(6.283*6*xe.t+xe.ph);Ze=Math.max(-D,Math.min(D,Ze)),Qe=Math.max(-W,Math.min(W,Qe));let tt=$e+N.rho*Ne*(be-xe.y)*Oe,rt=Math.cbrt(Be/tt),Ft=Pe/2*rt*N.dispScale,cn=xe.d>.002?.86:1;oe.position.set(Ze,xe.y,Qe),oe.scale.set(Ft,Ft*cn,Ft),oe.updateMatrix(),ue.setMatrixAt(me,oe.matrix)}ue.instanceMatrix.needsUpdate=!0}function E(){if(Ae(),N.f<=0){le(.001);return}let ee=Math.min(150,Math.ceil((N.tRise+.3)/.02));for(let Oe=0;Oe<ee;Oe++)le(.02)}function b(ee,Oe,Be){for(;v.children.length;)v.children.pop().geometry?.dispose();ce=Be,V=Oe,fe=ee,be=Be*.86;let D=T(new lt(Oe,Be,ee),p,0,Be/2,0,!0);D.renderOrder=3;let W=new Wn(new gs(new lt(Oe,Be,ee)),new Nn({color:11048282}));W.position.y=Be/2,v.add(W);let me=T(new lt(Oe*.96,be-.06,ee*.96),y,0,.06+(be-.06)/2,0,!0);me.renderOrder=2,T(new lt(Oe*1.02,.06,ee*1.02),d(15260064,.7,0),0,Be-.03,0),T(new lt(Oe*1.02,.06,ee*1.02),h,0,.03,0),ye=[];let xe=Be*.6,Pe=.2;for(let Ze=0;Ze<2;Ze++)for(let Qe=0;Qe<6;Qe++){let tt=(.1+.16*Qe-.5)*ee,rt=(Ze?.26:-.26)*Oe;T(new lt(.2*Oe,xe,.035),m,rt,Pe+xe/2,tt);let Ft=Be-.06-(Pe+xe);T(I(.03*Oe,Ft,16),g,rt,Pe+xe+Ft/2,tt),T(I(.04*Oe,.05,20),x,rt,.085,tt),ye.push({x:rt,z:tt})}let Ge=em({W:Oe,L:ee});Ge.group.position.y=Be,v.add(Ge.group),tm(Ge,Oe,Be,!0),H={...Ge.vent,y:Ge.vent.y+Be},B=Math.max(ee,Be,Oe)*6.9}let H=null,Y=sm();s.add(Y.points);function Q(ee){let Oe=12*N.Q*6e4,Be=H&&We&&N.f>0?Math.min(1,.35+Oe/1.2):0;Y.update(ee,Be,H,o.domElement.height/(2*Math.tan(r.fov*Math.PI/360)),!0)}let K=3.927,Re=1.08,_e=20,we=K,je=Re,ge=_e,Te=!1,Ve=!1,Ke=1;function Ue(ee,Oe,Be,D){we=ee,je=Oe,Te=!1,Ve=Be,Ke=D,ge=B*D,te=Be?ce:ce/2,e("rb").textContent="Auto-rotate: off"}let ht={drawing:[3.927,1.08,!1,1],top:[3.927,1.08,!0,.42],front:[Math.PI,Math.PI/2,!1,1],side:[Math.PI/2,Math.PI/2,!1,.6]};i.querySelectorAll("[data-view]").forEach(ee=>ee.onclick=()=>Ue(...ht[ee.dataset.view])),e("rb").onclick=()=>{Te=!Te,e("rb").textContent="Auto-rotate: "+(Te?"on":"off")},e("bb").onclick=()=>{We=!We,R.visible=We,e("bb").textContent="Bubbles: "+(We?"on":"off")};function it(){b(t("sl"),t("sw"),t("sh")),ne(),E(),ge=B*Ke,te=Ve?ce:ce/2}function St(){ne(),E()}["sl","sw","sh"].forEach(ee=>e(ee).addEventListener("input",it)),["sp","sd","sg","sh2"].forEach(ee=>e(ee).addEventListener("input",St)),e("sv").addEventListener("input",()=>{N.dispScale=t("sv"),e("vsv").textContent=N.dispScale.toFixed(1)}),e("so").addEventListener("input",()=>{let ee=t("so");p.opacity=ee,y.opacity=.12+ee*1,e("vso").textContent=ee.toFixed(2)}),it(),_e=ge,Z.y=te;let F=!1,Ce=0,ie=0,de=0,Ee={};n.addEventListener("pointerdown",ee=>{F=!0,Ce=ee.clientX,ie=ee.clientY,Ee[ee.pointerId]=ee,n.setPointerCapture(ee.pointerId),n.style.cursor="grabbing"}),n.addEventListener("pointerup",ee=>{F=!1,delete Ee[ee.pointerId],de=0,n.style.cursor="grab"}),n.addEventListener("pointermove",ee=>{Ee[ee.pointerId]=ee;let Oe=Object.keys(Ee);if(Oe.length===2){let Be=Ee[Oe[0]],D=Ee[Oe[1]],W=Math.hypot(Be.clientX-D.clientX,Be.clientY-D.clientY);de&&(ge=Math.max(B*.15,Math.min(B*2,ge*de/W))),de=W;return}F&&(we-=(ee.clientX-Ce)*.008,je=Math.max(.05,Math.min(Math.PI-.05,je-(ee.clientY-ie)*.008)),Ce=ee.clientX,ie=ee.clientY,Te=!1)}),n.addEventListener("wheel",ee=>{ee.preventDefault(),ge=Math.max(B*.15,Math.min(B*2,ge*(1+ee.deltaY*.001)))},{passive:!1});function Ie(){let ee=n.clientWidth||680,Oe=n.clientHeight||520;r.aspect=ee/Oe,r.updateProjectionMatrix(),o.setSize(ee,Oe)}window.addEventListener("resize",Ie);let st=performance.now(),It=0;function Kt(){It=requestAnimationFrame(Kt);let ee=performance.now(),Oe=Math.min(.05,(ee-st)/1e3);st=ee,Te&&(we+=.006),We&&le(Oe),Q(Oe),K+=(we-K)*.12,Re+=(je-Re)*.12,_e+=(ge-_e)*.12,Z.y+=(te-Z.y)*.12,r.position.set(Z.x+_e*Math.sin(Re)*Math.cos(K),Z.y+_e*Math.cos(Re),Z.z+_e*Math.sin(Re)*Math.sin(K)),r.lookAt(Z),o.render(s,r)}return{resize:Ie,physChange:St,start(){It||(st=performance.now(),Kt())},stop(){cancelAnimationFrame(It),It=0}}}function ku(i,e){if(e===Fp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===na||e===Yl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===na)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var jr=class extends qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ms.extractUrlBase(e);o=Ms.resolveURL(c,this.path)}else o=Ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new $o(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cm){try{o[xt.KHR_BINARY_GLTF]=new ad(e)}catch(d){s&&s(d);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new pd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case xt.KHR_MATERIALS_UNLIT:o[d]=new Wu;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[d]=new ld(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[d]=new cd;break;case xt.KHR_MESH_QUANTIZATION:o[d]=new hd;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function l1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gu=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Se(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],xn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ci(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gl(u),c.distance=d;break;case"spot":c=new Vl(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Wu=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){let s=[];e.color=new Se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},qu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(a,a)}return Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],xn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,At)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},$u=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(a[0],a[1],a[2],xn),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Qu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(a[0],a[1],a[2],xn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,At)),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},id=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},sd=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},rd=class{constructor(e){this.name=xt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},od=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==$n.TRIANGLES&&c.mode!==$n.TRIANGLE_STRIP&&c.mode!==$n.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(let g of d){let x=new nt,m=new C,p=new pn,y=new C(1,1,1),_=new ai(g.geometry,g.material,h);for(let v=0;v<h;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),_.setMatrixAt(v,x.compose(m,p,y));for(let v in l)if(v==="_COLOR_0"){let R=l[v];_.instanceColor=new Gs(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Nt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},cm="glTF",sa=12,rm={JSON:1313821514,BIN:5130562},ad=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,sa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-sa,r=new DataView(e,sa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===rm.JSON){let c=new Uint8Array(e,sa+o,a);this.content=n.decode(c)}else if(l===rm.BIN){let c=sa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ld=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let d=dd[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=dd[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],f=$r[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}d(f)},a,c,xn,h)})})}},cd=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},hd=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},ec=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,g=e*c,x=g-c,m=-2*f+3*h,p=f-h,y=1-m,_=p-h+d;for(let v=0;v!==a;v++){let R=o[x+v+a],A=o[x+v+l]*u,T=o[g+v+a],I=o[g+v]*u;r[v]=y*R+_*A+m*T+p*I}return r}},c1=new pn,ud=class extends ec{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return c1.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},om={9728:fn,9729:Sn,9984:Su,9985:Po,9986:Ar,9987:pi},am={33071:Oi,33648:Fo,10497:gi},zu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h1={CUBICSPLINE:void 0,LINEAR:zr,STEP:kr},Hu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function u1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new gt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),i.DefaultMaterial}function qs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function d1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function f1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function p1(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vu(t.attributes):e=i.indices+":"+Vu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Vu(i.targets[n]);return e}function Vu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function fd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function m1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var g1=new nt,pd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Hl(this.options.manager):this.textureLoader=new Wl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $o(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return qs(r,a,s),Yi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=zu[s.type],a=$r[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new mt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=zu[s.type],c=$r[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==d){let p=Math.floor(h/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(y);_||(x=new c(a,p*f,s.count*f/u),_=new Wr(x,f/u),t.cache.add(y,_)),m=new Vs(_,l,h%f/u,g)}else a===null?x=new c(s.count*l):x=new c(a,h,s.count*l),m=new mt(x,l,g);if(s.sparse!==void 0){let p=zu.SCALAR,y=$r[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,R=new y(o[1],_,s.sparse.count*p),A=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,I=R.length;T<I;T++){let M=R[T];if(m.setX(M,A[T*l]),l>=2&&m.setY(M,A[T*l+1]),l>=3&&m.setZ(M,A[T*l+2]),l>=4&&m.setW(M,A[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=om[h.magFilter]||Sn,u.minFilter=om[h.minFilter]||pi,u.wrapS=am[h.wrapS]||gi,u.wrapT=am[h.wrapT]||gi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==fn&&u.minFilter!==Sn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let h=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let m=new on(x);m.needsUpdate=!0,h(m)}),t.load(Ms.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return c===!0&&a.revokeObjectURL(l),Yi(d,o),d.userData.mimeType=o.mimeType||m1(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Go,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Nn,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return gt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[xt.KHR_MATERIALS_UNLIT]){let d=s[xt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],xn),a.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,At)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Jt);let u=r.alphaMode||Hu.OPAQUE;if(u===Hu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Hu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Mt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Mt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Mt){let d=r.emissiveFactor;a.emissive=new Se().setRGB(d[0],d[1],d[2],xn)}return r.emissiveTexture!==void 0&&o!==Mt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,At)),Promise.all(c).then(function(){let d=new o(a);return r.name&&(d.name=r.name),Yi(d,r),t.associations.set(d,{materials:e}),r.extensions&&qs(s,d,r),d})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return lm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=p1(c),d=s[u];if(d)o.push(d.promise);else{let h;c.extensions&&c.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=lm(new _t,c,t),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?u1(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,y=c[f];if(m.mode===$n.TRIANGLES||m.mode===$n.TRIANGLE_STRIP||m.mode===$n.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Sl(x,y):new ve(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===$n.TRIANGLE_STRIP?p.geometry=ku(p.geometry,Yl):m.mode===$n.TRIANGLE_FAN&&(p.geometry=ku(p.geometry,na));else if(m.mode===$n.LINES)p=new Wn(x,y);else if(m.mode===$n.LINE_STRIP)p=new Hi(x,y);else if(m.mode===$n.LINE_LOOP)p=new Cl(x,y);else if(m.mode===$n.POINTS)p=new Xn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&f1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Yi(p,r),m.extensions&&qs(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&qs(s,d[0],r),d[0];let h=new ut;r.extensions&&qs(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(Zl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new fs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let d=o[c];if(d){a.push(d);let h=new nt;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new El(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],x=d[3],m=d[4],p=[];for(let y=0,_=h.length;y<_;y++){let v=h[y],R=f[y],A=g[y],T=x[y],I=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let M=n._createAnimationTracks(v,R,A,T,I);if(M)for(let w=0;w<M.length;w++)p.push(M[w])}return new zl(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,g1)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Vo:c.length>1?u=new ut:c.length===1?u=c[0]:u=new Nt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=o),Yi(u,r),r.extensions&&qs(n,u,r),r.matrix!==void 0){let d=new nt;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ut;n.name&&(r.name=s.createUniqueName(n.name)),Yi(r,n),n.extensions&&qs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++)r.add(l[u]);let c=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof mn||h instanceof on)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ws[r.path]===ws.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(ws[r.path]){case ws.weights:c=Gi;break;case ws.rotation:c=Wi;break;case ws.position:case ws.scale:c=Xi;break;default:switch(n.itemSize){case 1:c=Gi;break;case 2:case 3:default:c=Xi;break}break}let u=s.interpolation!==void 0?h1[s.interpolation]:zr,d=this._getArrayFromAccessor(n);for(let h=0,f=l.length;h<f;h++){let g=new c(l[h]+"."+ws[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=fd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Wi?ud:ec;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function x1(i,e,t){let n=e.attributes,s=new Mn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){let u=fd($r[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,l=new C;for(let c=0,u=r.length;c<u;c++){let d=r[c];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let x=fd($r[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Dn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function lm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=dd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return vt.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),Yi(i,e),x1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?d1(i,e.targets,t):i})}var v1=!0;function y1(i){let e=null;i.traverse(s=>{if(!s.isMesh)return;let r=s.name||"",o=[].concat(s.material)[0];!e&&o?.name==="Cream enamel"&&(e=o),(/cut face/i.test(r)||/cut face/i.test(o?.name||"")||/^Motor[_ |]*Dark[_ ]cavity/i.test(r))&&(s.visible=!1)}),e||(e=new gt({color:"#e8e2c4",roughness:.6}));let t=new ut;t.name="Closed motor covers";let n=(s,r,o,a,l)=>{let c=new ve(s,e);c.position.set(r,o,a),l&&(c.rotation.z=l),c.castShadow=c.receiveShadow=!0,t.add(c)};return n(new wt(.177,.177,.2,64),-.282,.345,0,Math.PI/2),n(new lt(.2,.322,.307),-.521,.315,-.0025),n(new lt(.242,.242,.097),-.25,.255,.1825),n(new wt(.171,.171,.088,64),-.094,.345,0,Math.PI/2),i.add(t),i}var _1=null,tc=()=>_1||(_1=new Promise((i,e)=>new jr().load("assets/blower_assembly.glb",t=>i(v1?y1(t.scene):t.scene),void 0,e))),ra=4,md=1.4,gd=3;var b1=null,hm=()=>b1||(b1=new Promise((i,e)=>new jr().load("assets/pump_set.glb",t=>i(t.scene),void 0,e))),um=6;var M1=`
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
@media(max-width:560px){#blower-detail .bl-hint{display:none}}`;{let i=document.createElement("style");i.textContent=M1,document.head.append(i)}var Rt,_i;function dm(i){Rt||w1(),Rt.querySelector("h2").textContent=i.title+" \u2014 3D view",Rt.querySelector("h3").textContent=i.title,_i.source=i,_i.show(i.kind||"blower"),_i.sync(),Rt.showModal(),_i.resize(),_i.start()}function w1(){Rt=document.createElement("dialog"),Rt.id="blower-detail",Rt.innerHTML=`<div class="bl-head"><h2></h2><div class="bl-views" role="group" aria-label="View"><button type="button" data-v="top" aria-pressed="true">Top</button><button type="button" data-v="iso" aria-pressed="false">3D</button><button type="button" data-v="side" aria-pressed="false">Side</button><button id="bl-close">Close \xD7</button></div></div>
<div class="bl-stage"><div class="bl-panel"><h3></h3><div class="bl-sub"></div>
<button id="bl-power" type="button" aria-pressed="false"><span class="bl-led"></span><span id="bl-power-label">Power OFF</span></button>
<div class="bl-row"><label for="bl-speed">Speed</label><input id="bl-speed" type="range" min="20" max="100" value="100"><span id="bl-speed-val">100%</span></div>
<div class="bl-status"><span id="bl-what">Fan</span><b id="bl-state">Stopped</b></div><div class="bl-status"><span id="bl-qname">Airflow</span><b id="bl-flow">0 m\xB3/h</b></div><div class="bl-meter"><div id="bl-bar"></div></div>
<label class="bl-check"><input id="bl-air" type="checkbox" checked> Show air</label><div class="bl-warn" id="bl-warn" role="alert"></div></div>
<div class="bl-hint"></div></div>`,document.body.append(Rt);let i=Rt.querySelector(".bl-stage"),e=new ms({antialias:!0});e.setPixelRatio(Math.min(devicePixelRatio,2)),e.toneMapping=ea,e.shadowMap.enabled=!0,e.shadowMap.type=Qo,i.prepend(e.domElement);let t=new xi;t.background=new Se(15265264);{let N=new xi,O=new ps(e),ne=new Mt({color:new Se(5,5,5),side:Jt});N.background=new Se(10134699);for(let[X,q,le,E]of[[6,1,0,-2],[1,6,-2.5,0],[6,.6,0,3],[.6,6,3,0]]){let b=new ve(new gn(X,q),ne);b.rotation.x=Math.PI/2,b.position.set(le,4,E),N.add(b)}t.environment=O.fromScene(N,.04).texture,O.dispose()}let n=new Zt(35,1,.01,50),s=new C(-.15,.38,-.05),r={r:2.2,th:.6,ph:1.05},o=()=>{n.position.set(s.x+r.r*Math.sin(r.ph)*Math.cos(r.th),s.y+r.r*Math.cos(r.ph),s.z+r.r*Math.sin(r.ph)*Math.sin(r.th)),n.lookAt(s)};o();let a={top:{th:Math.PI/2,ph:.02},iso:{th:.6,ph:1.05},side:{th:Math.PI/2,ph:Math.PI*.49}},l=null,c=N=>Rt.querySelectorAll(".bl-views [data-v]").forEach(O=>O.setAttribute("aria-pressed",String(O.dataset.v===N))),u=(N,O)=>{l=a[N],c(N),O?(r.th=l.th,r.ph=l.ph,l=null,o()):d()},d=()=>{if(!l)return;let N=.16;r.th+=(l.th-r.th)*N,r.ph+=(l.ph-r.ph)*N,o(),Math.abs(l.th-r.th)+Math.abs(l.ph-r.ph)<.002?(r.th=l.th,r.ph=l.ph,o(),l=null):requestAnimationFrame(d)};Rt.querySelectorAll(".bl-views [data-v]").forEach(N=>N.onclick=()=>u(N.dataset.v)),t.add(new bs(16777215,12108488,.6));let h=new ci(16777215,1.6);h.position.set(1.5,3,2),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:.5,far:8}),h.shadow.bias=-4e-4,t.add(h);let f=new ve(new vi(4,64),new Yr({opacity:.18}));f.rotation.x=-Math.PI/2,f.receiveShadow=!0,t.add(f);let g=new Xl(4,40,12831954,14081505);g.position.y=5e-4,t.add(g);let x=new Map,m=0,p=e.domElement;p.addEventListener("pointerdown",N=>{p.setPointerCapture(N.pointerId),x.set(N.pointerId,[N.clientX,N.clientY])}),p.addEventListener("pointermove",N=>{if(!x.has(N.pointerId))return;let[O,ne]=x.get(N.pointerId);if(x.set(N.pointerId,[N.clientX,N.clientY]),x.size===1)r.th+=(N.clientX-O)*.008,r.ph=Math.min(Math.PI*.495,Math.max(.02,r.ph-(N.clientY-ne)*.006)),l=null,c("");else{let[X,q]=[...x.values()],le=Math.hypot(X[0]-q[0],X[1]-q[1]);m&&(r.r=Math.min(6,Math.max(.6,r.r*m/le))),m=le}o()});let y=N=>{x.delete(N.pointerId),m=0};p.addEventListener("pointerup",y),p.addEventListener("pointercancel",y),p.addEventListener("wheel",N=>{N.preventDefault(),r.r=Math.min(6,Math.max(.6,r.r*Math.exp(N.deltaY*.001))),o()},{passive:!1});let _={x0:.025,x1:.155,z0:-.39,z1:-.14,y:.722},v=new C(.2,.345,0),R=null,A="blower",T=ra,I={},M={blower:{load:tc,rotor:"Rotor",rate:ra,target:[-.15,.38,-.05],r:2.2,sub:"P-31 blower \xB7 3D model \xB7 drag to turn, pinch or scroll to zoom",what:"Fan",q:"Airflow",hint:"Power and Speed run this blower on the circuit"},gauge:{load:()=>Promise.resolve(G()),rotor:"Needle",rate:0,target:[0,.06,.05],r:1.5,sub:"Pressure gauge (PG) \xB7 0\u20134 kg/cm\xB2 \xB7 drag to turn, pinch or scroll to zoom",what:"Gauge",q:"Pressure",hint:"Reads the live pressure at this tapping on the circuit"},pump:{load:hm,rotor:"Shaft",rate:um,target:[-.1,.25,0],r:2.4,sub:"Cooling-water pump set \xB7 Blender model \xB7 drag to turn, pinch or scroll to zoom",what:"Pump",q:"Water flow",hint:"Power and Speed run this pump on the circuit"}},w=null,P=null;function J(N){let O=Math.round(N*100);if(O===P)return;P=O;let{c:ne,tex:X}=w,q=ne.getContext("2d");q.clearRect(0,0,512,512),q.save(),q.translate(256,256),q.scale(2,2),q.fillStyle="#f8fbf5",q.beginPath(),q.arc(0,0,126,0,7),q.fill(),q.strokeStyle="#1f3a33",q.lineWidth=4,q.beginPath(),q.arc(0,0,121,0,7),q.stroke(),q.lineWidth=9,q.strokeStyle="#d9534f",q.beginPath(),q.arc(0,0,106,(135+3.5/4*270)*Math.PI/180,405*Math.PI/180),q.stroke(),q.fillStyle=q.strokeStyle="#1f3a33",q.textAlign="center",q.textBaseline="middle";for(let le=0;le<=40;le++){let E=(135+le*6.75)*Math.PI/180,b=le%10===0,H=le%5===0,Y=b?90:H?96:101;q.lineWidth=b?3.6:H?2.4:1.2,q.beginPath(),q.moveTo(Math.cos(E)*112,Math.sin(E)*112),q.lineTo(Math.cos(E)*Y,Math.sin(E)*Y),q.stroke(),H&&(q.font=(b?"bold 19px":"14px")+" Arial",q.fillText((le/10).toFixed(b?0:1),Math.cos(E)*74,Math.sin(E)*74))}q.font="bold 15px Arial",q.fillText("kg/cm\xB2",0,32),q.font="bold 13px Georgia",q.fillText("PG",0,-36),q.fillStyle="#f4f7f6",q.lineWidth=1.5,q.beginPath(),q.roundRect(-38,50,76,28,6),q.fill(),q.stroke(),q.fillStyle="#14302a",q.font="bold 19px Arial",q.fillText(N.toFixed(2),0,65),q.restore(),X.needsUpdate=!0}function G(){let N=new ut,O=.3,ne=.11,X=.07,q=new gt({color:"#e9eef1",metalness:.95,roughness:.14}),le=new gt({color:"#c9a24a",metalness:.9,roughness:.3}),E=new ve(new wt(O,O,ne,96),q);E.position.y=X,N.add(E);let b=new ve(new wt(O*.92,O*.92,.03,64),q);b.position.y=X-ne/2-.012,N.add(b);let H=new ve(new Un(O,.022,20,96),q);H.rotation.x=Math.PI/2,H.position.y=X+ne/2,N.add(H);let Y=document.createElement("canvas");Y.width=Y.height=512;let Q=new En(Y);Q.colorSpace=At,Q.anisotropy=8,w={c:Y,tex:Q},P=null,J(0);let K=new ve(new vi(O-.012,96),new Mt({map:Q,toneMapped:!1}));K.rotation.x=-Math.PI/2,K.position.y=X+ne/2+.001,N.add(K);let Re=new gt({color:"#1f3a33",roughness:.4}),_e=new ut;_e.name="Needle",_e.position.y=X+ne/2+.008,N.add(_e);let we=new ve(new lt(.25,.006,.012),Re);we.position.x=.085,_e.add(we);let je=new ve(new qr(.008,.04,12),Re);je.rotation.z=-Math.PI/2,je.position.x=.225,_e.add(je);let ge=new ve(new wt(.02,.02,.014,24),Re);ge.position.y=X+ne/2+.008,N.add(ge);let Te=new ve(new vi(O-.005,64),new zt({color:"#ffffff",transparent:!0,opacity:.12,roughness:0,clearcoat:1,depthWrite:!1}));Te.rotation.x=-Math.PI/2,Te.position.y=X+ne/2+.02,N.add(Te);let Ve=new ve(new wt(.035,.035,.1,24),le);Ve.rotation.x=Math.PI/2,Ve.position.set(0,X,O+.045),N.add(Ve);let Ke=new ve(new wt(.055,.055,.05,6),le);Ke.rotation.x=Math.PI/2,Ke.position.set(0,X,O+.11),N.add(Ke);let Ue=new ve(new wt(.028,.028,.08,20),le);return Ue.rotation.x=Math.PI/2,Ue.position.set(0,X,O+.17),N.add(Ue),N}function Z(N){let O=document.createElement("canvas");O.width=O.height=128;let ne=O.getContext("2d"),X=ne.createRadialGradient(64,64,4,64,64,64);X.addColorStop(0,"#05080a"),X.addColorStop(.55,"#141b20"),X.addColorStop(.86,"#3d4a52"),X.addColorStop(.93,"#9aa6ad"),X.addColorStop(1,"#c9d1d6"),ne.fillStyle=X,ne.beginPath(),ne.arc(64,64,64,0,7),ne.fill();let q=new En(O);q.colorSpace=At;let le=new Mt({map:q,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});for(let[E,b,H,Y,Q]of[[.3,.607,.124,.05,"y"],[.526,.235,0,.056,"x"]]){let K=new ve(new vi(Y,48),le);K.position.set(E,b,H),Q==="y"?K.rotation.x=-Math.PI/2:K.rotation.y=Math.PI/2,K.name="Open_Port",N.add(K)}}function te(N){A=N;let O=M[N];T=O.rate,Rt.querySelector(".bl-sub").textContent=O.sub,Rt.querySelector("#bl-what").textContent=O.what,Rt.querySelector("#bl-qname").textContent=O.q,Rt.querySelector(".bl-hint").textContent=O.hint,Rt.querySelector(".bl-check").style.display=N==="blower"?"":"none";for(let X of["#bl-power",".bl-row","#bl-warn"])Rt.querySelector(X).style.display=N==="gauge"?"none":"";ce.points.visible=V.points.visible=N==="blower"&&Rt.querySelector("#bl-air").checked,s.set(...O.target),r.r=O.r,u("top",!0);for(let X of Object.values(I))X.visible=!1;R=null;let ne=X=>{X.visible=!0,R=X.getObjectByName(O.rotor)};I[N]?ne(I[N]):O.load().then(X=>{let q=X.clone(!0);if(q.traverse(le=>{le.isMesh&&(le.castShadow=!0,le.receiveShadow=!0)}),N==="blower"){let le=q.getObjectByName("Air_Outlet");le&&(_.y=le.position.y);let E=q.getObjectByName("Air_Inlet");E&&v.copy(E.position)}else N==="pump"&&(q.position.y=.075,Z(q));t.add(q),I[N]=q,q.visible=!1,A===N&&ne(q)})}function B(N,O){let ne=new _t,X=new Float32Array(N*3),q=new Float32Array(N),le=new Float32Array(N);ne.setAttribute("position",new mt(X,3).setUsage(Zn)),ne.setAttribute("aAlpha",new mt(q,1).setUsage(Zn)),ne.setAttribute("aSize",new mt(le,1).setUsage(Zn));let E=new Xt({uniforms:{uColor:{value:new Se(O)},uScale:{value:1}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vAlpha;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=aSize*uScale/-mv.z;gl_Position=projectionMatrix*mv;vAlpha=aAlpha;}",fragmentShader:"uniform vec3 uColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-0.5);if(d>0.5)discard;gl_FragColor=vec4(uColor,smoothstep(0.5,0.0,d)*vAlpha);}",transparent:!0,depthWrite:!1}),b=new Xn(ne,E);return b.frustumCulled=!1,t.add(b),{count:N,points:b,mat:E,pos:X,alpha:q,size:le,vel:new Float32Array(N*3),age:new Float32Array(N).fill(1e9),life:new Float32Array(N).fill(1),next:0,carry:0}}let ce=Object.assign(B(2600,6132674),{alpha0:.24,size0:.05}),V=Object.assign(B(1200,8038092),{alpha0:0,size0:.02}),fe=(N,O)=>N+Math.random()*(O-N);function ye(N,O){let ne=N.next;N.next=(N.next+1)%N.count,N.age[ne]=0,O(ne,N.pos,N.vel,N.life),N.alpha[ne]=N.alpha0,N.size[ne]=N.size0}function be(N,O,ne,X){for(N.carry+=O*ne;N.carry>=1;)ye(N,X),N.carry-=1}let We=N=>(O,ne,X,q)=>{ne[O*3]=fe(_.x0,_.x1),ne[O*3+1]=_.y+.005,ne[O*3+2]=fe(_.z0,_.z1);let le=(_.z0+_.z1)/2,E=(_.x0+_.x1)/2;X[O*3]=(ne[O*3]-E)*1.6*N+fe(-.05,.05),X[O*3+1]=fe(1.5,2.3)*N,X[O*3+2]=(ne[O*3+2]-le)*1.2*N-.18*N+fe(-.05,.05),q[O]=fe(.9,1.5)},ot=()=>(N,O,ne,X)=>{let q=Math.sqrt(Math.random())*.2,le=Math.random()*Math.PI*2;O[N*3]=v.x+fe(.2,.45),O[N*3+1]=v.y+q*Math.sin(le),O[N*3+2]=v.z+q*Math.cos(le),ne[N*3]=ne[N*3+1]=ne[N*3+2]=0,X[N]=3};function se(N,O,ne){let{pos:X,vel:q,age:le,life:E,alpha:b,size:H}=N;for(let Y=0;Y<N.count;Y++){le[Y]+=O;let Q=le[Y]/E[Y];if(Q>=1){b[Y]=0;continue}let K=Y*3,Re=.6*Q;q[K]+=(Math.sin(X[K+1]*9+ne*3+Y)*Re-q[K]*.6)*O,q[K+2]+=(Math.cos(X[K+1]*7-ne*2.5+Y*.7)*Re-q[K+2]*.4)*O,q[K+1]-=q[K+1]*.9*O,X[K]+=q[K]*O,X[K+1]+=q[K+1]*O,X[K+2]+=q[K+2]*O,b[Y]=.24*Math.pow(1-Q,1.5),H[Y]=.05+.08*Q}}let ue=new C;function pe(N,O,ne){let{pos:X,vel:q,age:le,life:E,alpha:b,size:H}=N;for(let Y=0;Y<N.count;Y++){if(le[Y]>=E[Y]){b[Y]=0;continue}le[Y]+=O;let Q=Y*3;ue.set(v.x-X[Q],v.y-X[Q+1],v.z-X[Q+2]);let K=ue.length(),Re=Math.hypot(X[Q+1]-v.y,X[Q+2]-v.z);if(X[Q]<v.x+.01||K<.02){le[Y]=E[Y],b[Y]=0;continue}ue.multiplyScalar((.35+.25/(K+.08))*ne/K);let _e=-(X[Q+2]-v.z),we=X[Q+1]-v.y,je=.6*ne*Math.max(0,1-Re/.35);q[Q]+=(ue.x-q[Q])*3*O,q[Q+1]+=(ue.y+_e*je-q[Q+1])*3*O,q[Q+2]+=(ue.z+we*je-q[Q+2])*3*O,X[Q]+=q[Q]*O,X[Q+1]+=q[Q+1]*O,X[Q+2]+=q[Q+2]*O,b[Y]=.18*Math.min(1,le[Y]*2)*Math.min(1,(X[Q]-v.x)/.06),H[Y]=.018+.01*Math.min(1,K)}}let oe=N=>{let O=N.points.geometry;O.attributes.position.needsUpdate=O.attributes.aAlpha.needsUpdate=O.attributes.aSize.needsUpdate=!0};function Le(){let N=i.clientWidth,O=i.clientHeight;!N||!O||(n.aspect=N/O,n.updateProjectionMatrix(),e.setSize(N,O,!1),ce.mat.uniforms.uScale.value=V.mat.uniforms.uScale.value=O*e.getPixelRatio()/(2*Math.tan(Zl.degToRad(n.fov/2))))}addEventListener("resize",()=>Rt.open&&Le());let Ae={power:Rt.querySelector("#bl-power"),label:Rt.querySelector("#bl-power-label"),speed:Rt.querySelector("#bl-speed"),speedVal:Rt.querySelector("#bl-speed-val"),state:Rt.querySelector("#bl-state"),flow:Rt.querySelector("#bl-flow"),bar:Rt.querySelector("#bl-bar"),air:Rt.querySelector("#bl-air"),warn:Rt.querySelector("#bl-warn")};Ae.power.addEventListener("click",()=>{Ae.warn.textContent=_i.source.toggle()||""}),Ae.speed.addEventListener("input",()=>{Ae.speedVal.textContent=Ae.speed.value+"%",_i.source.setSpeed(Ae.speed.value/100)}),Ae.air.addEventListener("change",()=>{ce.points.visible=V.points.visible=Ae.air.checked&&A==="blower"});let Ne=0,$e=0,ae=0,he=!1;function L(N){if(!Rt.open){he=!1;return}let O=Math.min(.05,Math.max(0,ae?(N-ae)/1e3:.016));ae=N,$e+=O;let ne=_i.source;if(A==="gauge"){let E=Math.max(0,ne.pressure());J(E),R&&(R.rotation.y=-(135+Math.min(4,E)/4*270)*Math.PI/180),Ae.state.textContent=E>.05?"Under pressure":"No pressure",Ae.flow.textContent=E.toFixed(2)+" kg/cm\xB2",Ae.bar.style.width=Math.min(100,E/4*100).toFixed(1)+"%",e.render(t,n),requestAnimationFrame(L);return}let X=ne.speed(),q=ne.running();Ne+=X*T*Math.PI*2*O,R&&(R.rotation.x=Ne),se(ce,O,$e),pe(V,O,Math.max(X,.05)),X>.03&&A==="blower"&&(be(ce,1600*X,O,We(X)),be(V,650*X,O,ot(X))),oe(ce),oe(V),Ae.power.classList.toggle("on",q),Ae.power.setAttribute("aria-pressed",String(q)),Ae.label.textContent=q?"Power ON":"Power OFF",Ae.state.textContent=X<.002?"Stopped":q&&Math.abs(ne.setPoint()-X)<.02?"Running":q?"Spinning up":"Coasting down";let le=ne.flow();Ae.flow.textContent=Math.round(le)+" m\xB3/h",Ae.bar.style.width=Math.min(100,le/6).toFixed(1)+"%",e.render(t,n),requestAnimationFrame(L)}Rt.querySelector("#bl-close").addEventListener("click",()=>Rt.close()),_i={source:null,resize:Le,show:te,sync(){if(A==="gauge")return;let N=Math.round(_i.source.setPoint()*100);Ae.speed.value=String(N),Ae.speedVal.textContent=N+"%",Ae.warn.textContent=""},start(){he||(he=!0,ae=0,requestAnimationFrame(L))}}}var $t={blowerQ:600,galleyQ:300,draughtQ:120,recirc:.3,leak:.1,pitVolume:60,h2Gen:2.4,ductArea:.03,ambient:25,heater:60,perPercent:85,lightOff:70,coolerEff:.88,burnerTau:4,coolerTau:3},xd=2,vd=4;function yd(i){let e=i.open,t=i.flap,n=e.v122&&(t.a||t.b),s={},r=(p,y)=>{let _=n&&y&&(e.v114||e.v117);return i.speed[p]>.02&&!_&&(s[p]=!0),_?$t.blowerQ*i.speed[p]:0},o=r("b1",e.v109),a=r("b2",e.v110),l=e.v134||t.g,c=l?$t.galleyQ*i.speed.bg:0;i.speed.bg>.02&&!l&&(s.bg=!0);let u=c*(e.v134?t.g?.5:1:0),d=e.v123&&e.v58?$t.draughtQ*(e.vin?1:.4):0,h=e.v117?(e.v114?$t.recirc:1)*(o+a):0,f=o+a+u+d,g=!1;if(!e.vin&&f>0){let p=Math.min(1,(h+$t.leak*f)/f);p<1&&(o*=p,a*=p,u*=p,h*=p,g=!0),f=o+a+u+d}let x=o+a,m=(t.a?1:0)+(t.b?1:0);return{q1:o,q2:a,qm:x,qg:c,qgPit:u,qgRoom:c-u,recirc:h,draught:d,out:f,starved:g,blocked:s,qa:t.a&&m?x/m:0,qb:t.b&&m?x/m:0,header:x+u,toCompt:x-h,inlet:e.vin?Math.max(0,f-h):0,velocity:x/3600/$t.ductArea}}function fm(i,e,t,n,s,r={a:!0,b:!0}){let o=x=>.95*Math.min(1,Math.max(0,(x-$t.lightOff)/40)),a=e.qa+e.qb,l=a>0?(e.qa*o(i.Ta)+e.qb*o(i.Tb))/a:0,c=i.h2*(1-l),u=(s?$t.h2Gen/$t.pitVolume*100:0)-(e.out*i.h2-e.recirc*c)/$t.pitVolume;i.h2=Math.max(0,i.h2+u*t);let d=$t.ambient,h=x=>1-Math.exp(-n/x),f=(x,m)=>x>0&&m?d+$t.heater+$t.perPercent*i.h2:d;i.Ta+=(f(e.qa,r.a)-i.Ta)*h($t.burnerTau),i.Tb+=(f(e.qb,r.b)-i.Tb)*h($t.burnerTau);let g=a>0?(e.qa*i.Ta+e.qb*i.Tb)/a:d;return i.Tcool+=((a>0?d+(1-$t.coolerEff)*(g-d):d)-i.Tcool)*h($t.coolerTau),i.after=c,i.burnt=l,i}var nc=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),pm=!1;function S1(){if(pm)return;pm=!0;let i=document.createElement("style");i.textContent=`
body.vm-on header .header-title{visibility:visible;display:block!important}
body.vm-on header .mode-select,body.vm-on header #reset,body.vm-on header #start{display:none!important}
.vm{position:fixed;left:0;right:0;bottom:0;top:var(--vm-top,0px);z-index:45;display:flex;overflow:auto;background:#fff;color:#0f2a3d;font-family:Inter,Arial,sans-serif;transition:opacity .35s ease}
.vm.out{opacity:0;pointer-events:none}
.vm-in{margin:auto;width:min(1100px,100%);padding:clamp(24px,5vh,calc(64px*var(--ui,1))) clamp(18px,4vw,calc(56px*var(--ui,1)));text-align:center}
.vm-label{margin:0;font:700 clamp(15px,1.3vw,calc(18px*var(--ui,1))) Inter,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#1f7fbf;animation:vm-in .5s .05s ease both}
.vm-name{margin:10px 0 0;font:800 clamp(34px,4.4vw,calc(64px*var(--ui,1)))/1.05 Inter,Arial,sans-serif;letter-spacing:-.025em}
.vm-name>span{display:block;overflow:hidden;padding-bottom:.08em}
.vm-name>span>span{display:block;animation:vm-up .8s .1s cubic-bezier(.2,.8,.2,1) both}
@keyframes vm-up{from{transform:translateY(105%)}to{transform:none}}
@keyframes vm-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.vm-ask{margin:clamp(18px,3.5vh,calc(36px*var(--ui,1))) 0 clamp(14px,2.4vh,calc(24px*var(--ui,1)));}
.vm-in>.vm-ask:first-child{margin-top:0;font-size:clamp(20px,1.8vw,calc(28px*var(--ui,1)));color:#0f2a3d}
.vm-ask{font:600 clamp(17px,1.4vw,calc(20px*var(--ui,1))) Inter,Arial,sans-serif;color:#4a6273;animation:vm-in .5s .45s ease both}
.vm-grid{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(10px,1.4vw,calc(18px*var(--ui,1)))}
.vm-grid li{flex:0 1 190px;animation:vm-in .45s ease both}
.vm-grid.list{flex-direction:column;align-items:stretch;max-width:860px;margin:0 auto}
.vm-grid.list li{flex:none}
.vm-grid.list .vm-btn{flex-direction:row;justify-content:flex-start;min-height:clamp(72px,9vh,calc(104px*var(--ui,1)));padding:14px 22px;gap:20px;text-align:left}
.vm-grid.list .vm-k{flex:0 0 auto;width:52px;height:52px;font-size:24px}
.vm-grid.list .vm-btn b{font-size:clamp(18px,1.6vw,calc(24px*var(--ui,1)))}
.vm-grid.list .vm-btn small{margin-left:auto;font-size:clamp(14px,1.1vw,calc(18px*var(--ui,1)));font-weight:700;color:#1f7fbf;white-space:nowrap}
.vm-grid.list .vm-btn.urgent small{color:#c2410c}
${[1,2,3,4,5,6,7,8].map(e=>`.vm-grid li:nth-child(${e}){animation-delay:${.5+e*.07}s}`).join("")}
.vm-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;width:100%;height:100%;min-height:clamp(150px,22vh,calc(210px*var(--ui,1)));padding:20px 14px;border:2px solid #d3dee6;border-radius:18px;background:#f6f9fb;color:inherit;font:inherit;cursor:pointer;transition:border-color .15s,background .15s,transform .1s,box-shadow .15s}
.vm-btn:hover{border-color:#0f2a3d;background:#fff;box-shadow:0 6px 18px rgba(15,42,61,.10)}
.vm-btn:active{transform:scale(.97)}
.vm-btn:focus-visible{outline:3px solid #1f7fbf;outline-offset:3px}
.vm-k{display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:#0f2a3d;color:#fff;font:800 27px Arial,sans-serif}
.vm-btn b{font-size:clamp(18px,1.5vw,calc(21px*var(--ui,1)));line-height:1.2}
.vm-btn small{font-size:14px;color:#5a7282}
.vm-btn.urgent{border-color:#f0b48f;background:#fff6f0}
.vm-btn.urgent:hover{border-color:#c2410c}
.vm-btn.urgent .vm-k{background:#c2410c}
@media(max-width:560px){.vm-grid:not(.list) li{flex-basis:calc(50% - 6px)}.vm-grid.list .vm-btn{flex-wrap:wrap;gap:10px 14px}.vm-grid.list .vm-btn small{margin-left:66px}.vm-btn{min-height:130px}.vm-k{width:48px;height:48px;font-size:22px}}
/* INS Sathavahana look (Dec 2026): matches the entry screen \u2014 white, navy, gold */
.vm{background:#fff;color:#0a2550}
.vm-in>.vm-ask:first-child{display:flex;align-items:center;justify-content:center;gap:clamp(12px,1.4vw,calc(22px*var(--ui,1)));font:600 clamp(22px,2vw,calc(40px*var(--ui,1)))/1.1 "Trajan Pro","Cinzel","Optima","Palatino Linotype",Palatino,Georgia,serif;letter-spacing:.12em;color:#0a2550}
.vm-in>.vm-ask:first-child::before,.vm-in>.vm-ask:first-child::after{content:"";flex:0 1 clamp(60px,12vw,calc(220px*var(--ui,1)));height:2px;background:linear-gradient(90deg,transparent,#d9b349)}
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
@media(prefers-reduced-motion:reduce){.vm,.vm *{animation:none!important;transition:none!important}}`,document.head.append(i)}function mm({name:i,label:e="",modes:t,onOpen:n,list:s=!1,header:r=document.querySelector("header")}){let o=new URLSearchParams(location.search).get("mode");if(o&&t[o])return history.replaceState(null,"",location.pathname),setTimeout(()=>n(Number(o))),{close(){}};S1();let a=Object.keys(t).map(Number),l=document.createElement("div");l.className="vm",l.setAttribute("role","dialog"),l.setAttribute("aria-labelledby",i?"vm-name":"vm-ask"),l.innerHTML=`<div class="vm-in">
      ${e?`<p class="vm-label">${nc(e)}</p>`:""}
      ${i?`<h2 id="vm-name" class="vm-name"><span><span>${nc(i)}</span></span></h2>`:""}
      <p class="vm-ask" id="vm-ask">Choose a mode</p>
      <ol class="vm-grid${s?" list":""}">${a.map(h=>`<li><button type="button" class="vm-btn${t[h].urgent?" urgent":""}" data-m="${h}">
        <span class="vm-k">${h}</span><b>${nc(t[h].name)}</b>${t[h].kind?`<small>${nc(t[h].kind)}</small>`:""}</button></li>`).join("")}</ol>
    </div>`,document.body.append(l),document.body.classList.add("vm-on");let c=()=>l.style.setProperty("--vm-top",(r?.getBoundingClientRect().height||0)+"px");c(),addEventListener("resize",c);let u=!1,d=()=>{u||(u=!0,removeEventListener("resize",c),l.classList.add("out"),document.body.classList.remove("vm-on"),setTimeout(()=>l.remove(),400))};return l.querySelectorAll(".vm-btn").forEach(h=>h.onclick=()=>{u||(n(+h.dataset.m),d())}),{close:d}}var T1=`
:root{--chw:clamp(300px,22vw,calc(380px*var(--ui,1)))}
#cherry-bubble{position:fixed;right:16px;top:calc(var(--ch-top,80px) + 14px);z-index:80;display:flex;align-items:center;gap:10px;height:52px;padding:0 20px 0 8px;border-radius:999px;border:2px solid #d9b349;background:#0a2550;color:#fff;cursor:pointer;box-shadow:0 10px 26px #0a255040;font:700 16px/1 Inter,system-ui,Arial,sans-serif;letter-spacing:.02em;transition:transform .2s,box-shadow .2s;scale:var(--ui,1);transform-origin:top right}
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
#cherry .ch-icon:hover{background:#ffffff24}#cherry .ch-icon[hidden]{display:none}
#cherry .ch-modes{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:14px 16px 0;padding:4px;border-radius:14px;background:#e6ecf4}
#cherry .ch-modes button{border:0;border-radius:11px;background:transparent;padding:9px 6px;color:#4a5d78;font-size:15px;font-weight:700;cursor:pointer;transition:background .2s,color .2s,box-shadow .2s}
#cherry .ch-modes button small{display:block;margin-top:1px;font-size:11.5px;font-weight:500;color:#7f91aa}
#cherry .ch-modes button.on{background:#fff;color:#0a2550;box-shadow:0 1px 3px #0a255026,0 0 0 1px #d9b34966}
#cherry .ch-modes button.on small{color:#a07c1c}
#cherry .ch-prog{display:none;margin:12px 16px 0}
#cherry .ch-choose{display:none;flex:1 1 auto;min-height:0;overflow-y:auto;flex-direction:column;justify-content:center;gap:14px;padding:20px 16px}
#cherry .ch-choose p{margin:0 0 4px;text-align:center;font-size:18px;font-weight:700;color:#0a2550}
#cherry .ch-choose button{display:block;width:100%;min-height:104px;padding:16px;border:2px solid #d9b349;border-radius:16px;background:#fff;color:#0a2550;text-align:center;cursor:pointer;box-shadow:0 4px 14px #0a255014}
#cherry .ch-choose button:last-child{background:#0a2550;color:#fff}
#cherry .ch-choose b{display:block;font-size:21px;margin-bottom:4px}#cherry .ch-choose span{font-size:14px;opacity:.85}
#cherry.choosing .ch-choose{display:flex}#cherry.choosing :is(.ch-modes,.ch-prog,.ch-log,.ch-quick,.ch-voice){display:none!important}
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
@keyframes chPt{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
.demo-speed{display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:#e6ecf4;border:1px solid #d9b349}
.demo-speed[hidden]{display:none!important}
@media(max-width:2499px){.demo-speed{margin-right:-14px}.demo-speed:not([hidden])~.mode-select{margin-right:0}.demo-speed:not([hidden])~.mode-select>span{display:none}.demo-speed:not([hidden])~.mode-select select{min-width:0;width:214px;padding:0 28px 0 10px;font-size:13px;background-position:right 10px center;text-overflow:ellipsis}}   /* room for the title in Circuit 2 */
header .demo-speed button{min-width:44px!important;min-height:44px!important;padding:0 8px!important;border:0!important;border-radius:999px!important;background:transparent!important;color:#103468!important;font:800 16px/1 Inter,system-ui,Arial,sans-serif!important}
header .demo-speed button[aria-pressed="true"]{background:#0a2550!important;color:#ffdb78!important}
@media(max-width:700px){:root{--chw:48vw}#cherry{font-size:13.5px}#cherry .ch-modes small{display:none}#cherry .ch-quick{grid-template-columns:1fr 1fr}#cherry-bubble{height:46px;font-size:14px;padding-right:14px}}
@media(prefers-reduced-motion:reduce){#cherry *,#cherry{animation:none!important;transition:none!important}}`,oa={on:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',off:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>',close:'<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',why:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',again:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',hear:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M9 5v14"/><path d="M15 5v14"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="m7 4 13 8-13 8z"/></svg>',stop:'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'},Qr={rate:1},gm=()=>({1:1,2:1.5,3:2})[Qr.rate],E1=520,bi=i=>new Promise(e=>setTimeout(e,i)),ic=i=>bi(i/Qr.rate),sc=i=>bi(Math.max(Math.min(i,E1),i/Qr.rate)),xm=i=>String(i).replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e]),ym=/[✓✗⚠👆▶■⏸🍒🎓🎬]️?\s*/gu,aa=i=>String(i||"").replace(ym,"").replace(/[ \t]+\n/g,`
`).trim(),A1=/^(?:Mode (\d+)\s*·\s*)?Step (\d+)(?: of (\d+))?\s*·\s*/i;function Ss(i){let e=aa(i),t=A1.exec(e);return t?{text:e.slice(t[0].length),mode:t[1],step:+t[2],total:t[3]?+t[3]:0}:{text:e}}var vm=i=>i.step?(i.mode?"Mode "+i.mode+" \xB7 ":"")+"Step "+i.step+(i.total?" of "+i.total:""):"Next step";function _m(i){let e=document.createElement("style");e.textContent=T1,document.head.append(e);let t=document.createElement("button");t.id="cherry-bubble",t.type="button",t.setAttribute("aria-label","Open SHIVAI, your trainer"),t.innerHTML='<span class="ch-mono"><img class="ch-logo" src="assets/logo-satavahana.png" alt=""></span>SHIVAI';let n=document.createElement("section");n.id="cherry",n.setAttribute("aria-label","SHIVAI \xB7 your trainer"),n.innerHTML=`<div class="ch-head"><span class="ch-mono" aria-hidden="true"><img class="ch-logo" src="assets/logo-satavahana.png" alt=""></span><div class="ch-who"><b>SHIVAI</b><span class="ch-st"><span class="ch-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="ch-stt"></span></span></div>
<button type="button" class="ch-icon ch-voice" aria-pressed="true" aria-label="Voice on or off">${oa.on}</button><button type="button" class="ch-icon ch-x" aria-label="Close">${oa.close}</button></div>
<div class="ch-modes" role="group" aria-label="Mode"><button type="button" data-k="learn">Learning<small>You operate \xB7 I guide</small></button><button type="button" data-k="train">Training<small>I operate \xB7 you watch</small></button></div>
<div class="ch-prog" aria-live="polite"><span><em class="ch-pl"></em><em class="ch-pr"></em></span><b><i></i></b></div>
<div class="ch-log" role="log" aria-live="polite"></div><div class="ch-quick"></div>
<div class="ch-choose" role="group" aria-label="Choose a mode"><p>What would you like to do?</p><button type="button" data-pick="learn"><b>Learning</b><span>You operate the circuit, I guide you in text</span></button><button type="button" data-pick="train"><b>Training</b><span>I operate the circuit and explain with voice</span></button></div>`,document.body.append(t,n);let s=()=>document.documentElement.style.setProperty("--ch-top",(document.querySelector("header")?.getBoundingClientRect().bottom||70)+"px");s(),addEventListener("resize",s),addEventListener("load",s);let r=D=>n.querySelector(D),o=document.createElement("div");o.className="demo-speed",o.hidden=!0,o.setAttribute("role","group"),o.setAttribute("aria-label","Training speed"),o.innerHTML=[1,2,3].map(D=>`<button type="button" data-rate="${D}" aria-label="Training speed ${D} times">${D}x</button>`).join(""),(document.querySelector("header .top-actions")||document.body).prepend(o);function a(D){Qr.rate=D,pe&&(pe.playbackRate=pe.defaultPlaybackRate=gm());for(let W of o.children)W.setAttribute("aria-pressed",String(+W.dataset.rate===D))}o.onclick=D=>{let W=D.target.closest("button");W&&a(+W.dataset.rate)};function l(){let D=g==="train"&&n.classList.contains("open");D!==!o.hidden&&(o.hidden=!D,a(1),s())}let c=r(".ch-log"),u=r(".ch-quick"),d=r(".ch-voice"),h=r(".ch-stt"),f=r(".ch-prog"),g="",x=!0,m=0,p=!1,y=!1,_=!1,v=document.createElement("div");v.id="cherry-point",document.body.append(v);let R=null,A=0;function T(D){if(!D)return null;if(D==="start")return document.getElementById("start");if(i.find){let W=i.find(D);if(W)return W}for(let W of document.querySelectorAll("button, [role=button]")){if(n.contains(W)||W===t)continue;let me=null;try{me=i.idOf(W)}catch{}if(me===D){let xe=W.getBoundingClientRect();if(xe.width&&xe.height)return W}}return null}function I(){if(A=0,!R||!R.isConnected){v.style.display="none";return}let D=R.getBoundingClientRect(),W=D.width>D.height*1.4,me=W?D.width+16:Math.max(56,Math.min(130,Math.max(D.width,D.height)+22)),xe=W?D.height+16:me;Object.assign(v.style,{display:"block",width:me+"px",height:xe+"px",borderRadius:W?"16px":"50%",left:D.left+D.width/2-me/2+"px",top:D.top+D.height/2-xe/2+"px"}),A=requestAnimationFrame(I)}function M(D){R=T(D),R&&!A&&(A=requestAnimationFrame(I)),R||(v.style.display="none")}function w(){h.textContent=_?"Speaking":g?g==="learn"?"Watching your taps":y?p?"Paused":"Operating the circuit":"Demonstration finished":"Choose a mode to begin",n.classList.toggle("talking",_)}function P(D,W){let me=W?f.classList.contains("on"):!!D?.step;if(f.classList.toggle("on",me),!!me){if(W){r(".ch-pr").textContent="Complete",r(".ch-prog i").style.width="100%";return}r(".ch-pl").textContent=(D.mode?"Mode "+D.mode+" \xB7 ":"")+"Step "+D.step+(D.total?" of "+D.total:""),r(".ch-pr").textContent=D.total?Math.round((D.step-1)/D.total*100)+"%":"",r(".ch-prog i").style.width=D.total?(D.step-1)/D.total*100+"%":"0%"}}let J=/((?<=[.!?:])\s+|\n+)/;function G(D,W,me){for(let xe of W.split(J))if(xe)if(/[a-z0-9]/i.test(xe)){let Pe=document.createElement("span");Pe.className="s",Pe.dataset.i=me++,Pe.textContent=xe,D.append(Pe)}else D.append(xe);return me}function Z(D,W,me,xe=""){c.querySelectorAll(".m:not(.sys)").forEach(Ge=>Ge.classList.add("old"));let Pe=document.createElement("div");return Pe.className="m "+D,Pe.innerHTML=`<div class="m-chip">${xm(W)}</div><p class="m-main"></p><p class="m-why"></p>`,G(Pe.querySelector(".m-why"),xe,G(Pe.querySelector(".m-main"),me,0)),c.append(Pe),c.scrollTop=c.scrollHeight,Pe}function te(D){let W=document.createElement("div");W.className="m sys",W.textContent=D,c.append(W),c.scrollTop=c.scrollHeight}function B(D,W,me,xe="",Pe){me=aa(me),xe=aa(xe);let Ge=Z(D,W,me,xe);return Y(me+(xe?`
`+xe:""),Ge,Pe)}let ce=window.speechSynthesis,V=["assets","voice",""].join("/"),fe=D=>D.toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),ye=window.BATTERY_PORTABLE&&window.TRAINER_AUDIO,be={},We=()=>ye?Promise.resolve(be=ye.index):fetch(V+"index.json",{cache:"no-cache"}).then(D=>D.ok?D.json():{}).then(D=>{be=D||{}}).catch(()=>{}),ot=We(),se=window.__cherryLines=window.__cherryLines||new Set,ue=0,pe=null,oe=null;function Le(){ue++,ce?.cancel(),pe&&(pe.pause(),pe=null),oe&&(oe.classList.remove("live"),oe=null),_=!1,w()}let Ae=D=>D.replace(ym,"").replace(/kg\/cm²/g,"kilograms per square centimetre").replace(/°C/g," degrees").replace(/→/g," then ").replace(/ · /g,". "),Ne=D=>D.split(/(?<=[.!?:])\s+|\n+/).map(W=>W.trim()).filter(W=>/[a-z0-9]/i.test(W));function $e(D){return ye?ye.files[D]:V+D+"?v=teacher4"}let ae=new Map,he=new Map;function L(D,W){return new Promise((me,xe)=>{let Pe=[],Ge=[],Qe=0,tt=!1,rt=Ut=>{if(tt)return;(Ut>1||Ut&&W&&he.has(D))&&Pe[Pe.length-(Ut>1?2:1)]?.abort();let jt=new AbortController;Pe.push(jt),Qe++,fetch($e(D)+(Ut?"&again="+Ut:""),{signal:jt.signal}).then(S=>{if(!S.ok)throw 0;return S.blob()}).then(S=>{tt||(tt=!0,he.delete(D),Ge.forEach(clearTimeout),Pe.forEach(k=>k!==jt&&k.abort()),me(S))},()=>{Qe--,!Qe&&!tt&&Ut===3&&(he.delete(D),xe())})},Ft=Date.now(),cn=()=>{he.delete(D),Ge.splice(0).forEach(clearTimeout),[1200,2800,6e3].forEach((Ut,jt)=>Ge.push(setTimeout(rt,Math.max(jt*1500,Ut-(Date.now()-Ft)),jt+1)))};rt(0),W?(he.set(D,cn),[4500,9e3,15e3].forEach((Ut,jt)=>Ge.push(setTimeout(rt,Ut,jt+1)))):cn()})}function N(D,W){return W||he.get(D)?.(),ye?Promise.resolve($e(D)):(ae.has(D)||ae.set(D,L(D,W).then(me=>URL.createObjectURL(me.type.startsWith("audio")?me:new Blob([me],{type:"audio/mp4"}))).catch(()=>(ae.delete(D),$e(D)))),ae.get(D))}let O=(...D)=>ot.then(()=>{for(let W of D)if(W)for(let me of Ne(Ae(aa(W)))){let xe=be[fe(me)];xe&&N(xe)}});O("Let me show you how this is done.");let ne=0,X=()=>[...i.tour.flatMap(D=>[D.say,...D.steps.flatMap(W=>[W.text,W.why])]),i.tourEnd?.text||""];async function q(){if(!(i.ahead||i.tour)||ye)return;let D=++ne,W=()=>D!==ne;if(await ot,W())return;let me=[...new Set([i.intro,"Watch the circuit as I go.","Let us begin.",...Re.lead,...i.ahead?i.ahead():X(),"That is the complete procedure.","Now switch to Learning and try it yourself."].filter(Boolean).flatMap(Ge=>Ne(Ae(aa(Ge))).map(Ze=>be[fe(Ze)])).filter(Boolean))],xe=0,Pe=async()=>{for(;xe<me.length&&!W();)await N(me[xe++],!0)};Pe(),Pe(),Pe()}let le=()=>O("Let me show you how this is done.",i.intro,"Watch the circuit as I go.","Let us begin.",...Re.lead,i.tour?.[0]?.say,i.tour?.[0]?.steps[0]?.text,i.tour?.[0]?.steps[0]?.why);function E(D,W,me){return new Promise(xe=>{let Pe=pe=new Audio;Pe.defaultPlaybackRate=Pe.playbackRate=gm();let Ge=async()=>{let rt=await Promise.race([N(D),bi(5e3).then(()=>$e(D)+(ye?"":"&stream=1"))]);if(W!==ue)return Ze(!0);Pe.onplaying=()=>{W===ue&&me?.()},Pe.src=rt,Pe.play().catch(Ft=>{Ft.name!=="AbortError"&&Ze(!1)})},Ze=rt=>{clearTimeout(Qe),clearInterval(tt),Pe.onended=Pe.onerror=Pe.onplaying=null,pe===Pe&&(pe=null),xe(rt)},Qe=setTimeout(()=>{Pe.pause(),Ze(!1)},6e4),tt=setInterval(()=>{W!==ue&&(Pe.pause(),Ze(!0))},150);Pe.onended=()=>Ze(!0),Pe.onerror=()=>Ze(!1),Ge()})}let b="",H=null;async function Y(D,W,me){b=D,H=W;let xe=Ne(Ae(D));if(xe.forEach(Qe=>se.add(Qe)),!x){me?.(xe.length);return}Le();let Pe=ue,Ge=W?[...W.querySelectorAll(".s")]:[],Ze=Ge.length===xe.length;if(Ze&&(W.classList.add("live"),Ge.forEach(Qe=>Qe.classList.remove("said","now")),oe=W),Object.keys(be).length||(ot=We()),await ot,await bi(60),Pe===ue){O(...xe),_=!0,w();for(let Qe=0;Qe<xe.length&&!(Pe!==ue||!x);Qe++){Ze&&(Ge.forEach((rt,Ft)=>{rt.classList.toggle("said",Ft<Qe),rt.classList.toggle("now",Ft===Qe)}),c.scrollTop=c.scrollHeight);let tt=be[fe(xe[Qe])];tt||me?.(Qe),tt&&await E(tt,Pe,()=>me?.(Qe))!==!1||await ic(Math.min(6e3,900+xe[Qe].length*55)),Qe<xe.length-1&&await ic(140)}Pe===ue&&(me?.(xe.length),_=!1,w(),Ze&&(W.classList.remove("live"),oe=null))}}let Q=D=>{x=D,d.innerHTML=x?oa.on:oa.off,d.setAttribute("aria-pressed",String(x)),x||Le()},K={};d.onclick=()=>{Q(!x),g&&(K[g]=x)};let Re={praise:["Good.","Well done.","That is right.","Nicely done.","Exactly right.","Perfect."],lead:["Next step.","Now watch this one.","Moving on.","Here is the next step.","Now the next one."],yet:["Not that one yet.","Hold on, that comes later.","Careful, not that one yet."],nudge:["Take your time.","No hurry.","Whenever you are ready."]},_e={},we=D=>{let W=Re[D],me=Math.floor(Math.random()*W.length);return W.length>1&&me===_e[D]&&(me=(me+1)%W.length),_e[D]=me,W[me]},je=D=>{D||(M(null),clearTimeout(ht)),n.classList.toggle("open",D),document.body.classList.toggle("cherry-open",D),l(),s(),dispatchEvent(new Event("resize"))},ge="";t.onclick=()=>{Le(),g="",c.innerHTML="",n.classList.add("choosing"),je(!0),w(),le(),q()},n.querySelectorAll("[data-pick]").forEach(D=>D.onclick=()=>{delete K.train,n.classList.remove("choosing"),Ve(D.dataset.pick)}),r(".ch-x").onclick=()=>{Be(!0),Le(),g="",je(!1)},n.querySelectorAll(".ch-modes button").forEach(D=>D.onclick=()=>Ve(D.dataset.k));function Te(){let D=g==="train"?y?[p?["Resume demo","play",Oe,1]:["Pause demo","pause",ee,1],["Stop demo","stop",()=>Be()]]:[["Watch again","again",It,1]]:g==="learn"?[["What next?","next",de,1],["Why this step?","why",ie],["Start again","again",F]]:[];u.innerHTML="";for(let[W,me,xe,Pe]of D){let Ge=document.createElement("button");Ge.type="button",Ge.innerHTML=oa[me]+"<span>"+xm(W)+"</span>",Pe&&(Ge.className="main"),Ge.onclick=xe,u.append(Ge)}w()}function Ve(D){if(g===D)return;let W=g||ge;ge=D,Be(!0),clearTimeout(ht),M(null),g=D,Le(),c.innerHTML="",n.querySelectorAll(".ch-modes button").forEach(me=>me.classList.toggle("on",me.dataset.k===D)),l(),d.hidden=D==="learn",Q(D==="train"&&K.train!==!1),D==="learn"?F(W==="train"):It()}window.addEventListener("ins-new-session",()=>{if(q(),!g)return;let D=g;Be(!0),clearTimeout(ht),clearTimeout(Ee),M(null),g="",Le(),ge="",P(null),f.classList.remove("on"),Ve(D)});let Ke=0,Ue=0,ht=0,it=0;function St(){clearTimeout(ht)}async function F(D){if(Le(),D!==!1&&i.prepare&&(await i.prepare(),await bi(i.settle||450)),g!=="learn")return;let W=Ss(i.current().text);Te(),P(W),Ke=0,it=0,Ue=Date.now(),B("intro","Learning mode","Now it is your turn. Operate the circuit yourself, and I will check every step.","Tap What next if you need a hint.")}function Ce(){let D=Ke,W=Math.max(1,Math.round((Date.now()-Ue)/6e4));return(D?"You made "+D+(D===1?" mistake.":" mistakes."):"You made no mistakes. Excellent work.")+" It took you about "+W+(W===1?" minute.":" minutes.")}function ie(){let D=i.current(),W=Ss(D.text);D.done||M(D.ids[0]),B("intro","Why this step",D.done?"All steps are done.":D.why||"This step: "+W.text)}function de(){let D=i.current(),W=i.wrong(),me=Ss(D.text);P(me,D.done),W?(i.softWrong?.(W)&&M(D.ids[0]),B("bad","Not right","Not right. "+W,me.text)):D.done?B("ok","Complete","All steps are done.",me.text):(M(D.ids[0]),B("step",vm(me),"Next: "+me.text)),St()}let Ee=null;document.addEventListener("click",D=>{if(g!=="learn"||n.contains(D.target)||t.contains(D.target))return;let W=D.target.closest?.("button, [role=button], .part-button, .vnum");if(!W)return;let me=i.current(),xe=i.idOf(W),Pe=i.wrong();clearTimeout(Ee),Ee=setTimeout(()=>st(me,xe,Pe),i.settle||450)},!0);let Ie="";document.addEventListener("change",D=>{g!=="learn"||n.contains(D.target)||!D.target.matches?.("input")||(clearTimeout(Ee),Ee=setTimeout(()=>st(i.current(),null,Ie),i.settle||450))},!0);function st(D,W,me){let xe=i.current(),Pe=i.wrong(),Ge=W?i.label(W):"";if(Ie=Pe,!W&&xe.text===D.text&&Pe===me)return;let Ze=Ss(xe.text),Qe=Ss(D.text);if(Ge&&te("You tapped "+Ge),P(Ze,xe.done),M(null),Pe&&Pe!==me){i.softWrong?.(Pe)||Ke++,B("bad","Not right","Not right. "+Pe);return}if(!Pe&&me&&!i.transientWrong){B("ok","Corrected","That is better.");return}let tt=xe.text!==D.text||W&&D.ids.includes(W);if(xe.done&&!D.done){M(null),clearTimeout(ht),B("ok","Complete",we("praise")+" "+Ze.text,"You have completed every step. "+Ce()).then(async()=>{for(let rt of i.explain||[]){if(g!=="learn")break;M(rt.show||null),await B("step",rt.chip||"Explained",rt.text.replace(/ Watch:.*$/,""),rt.why||"")}M(null)});return}if(tt&&!Pe){B("ok","Correct",we("praise"));return}W&&i.free?.(W)||(W&&!D.done&&i.undid?.(W)?B("ok","Corrected","That is better. You closed it again."):W&&!D.done&&(Ke++,B("bad","Not the next step",i.whyNot?.(W)||we("yet"))))}async function It(){if(y)return;y=!0,p=!1;let D=++m;Te();let W=()=>D!==m;if(i.prepare&&await i.prepare(),W()||(q(),await B("intro","Training mode","Let me show you how this is done.",(i.intro?i.intro+`
`:"")+"Watch the circuit as I go."),W()))return;if(i.tour){await Kt(D,W),W()||(y=!1,Te());return}let me=!0,xe="",Pe=0;for(let Ge=0;Ge<80;Ge++){for(;p&&!W();)await bi(200);if(W())return;let Ze=i.current(),Qe=Ss(Ze.text);if(Ze.done){if(M(Ze.ids[0]||null),P(Qe,!0),!i.explain){await B("ok","Complete",Qe.text+" That is the complete procedure.","Now switch to Learning and try it yourself.");break}if(await B("ok","Running",Qe.text),W())return;for(let tt of i.explain||[]){for(;p&&!W();)await bi(200);if(W())return;M(tt.show||null);let rt=!1,Ft=Math.max(0,Ne(Ae(tt.text)).findIndex(cn=>/^Watch/.test(cn)));if(await B("step",tt.chip||"Explained",tt.text,tt.why||"",cn=>{cn>=Ft&&!rt&&tt.do&&(rt=!0,tt.do())}),W())return;!rt&&tt.do&&tt.do(),await ic(200)}M(null),await B("ok","Complete","That is the complete procedure.","Now switch to Learning and try it yourself.");break}if(Ze.text===xe){if(++Pe>10){await B("bad","Stopped","I could not complete this step: "+Qe.text);break}}else{Pe=0,xe=Ze.text,P(Qe);let tt=null,rt=async()=>{for(let jt=0;jt<11&&Ze.ids.length;jt++){for(;p&&!W();)await bi(200);if(W())return;if(jt&&i.current().text!==Ze.text)break;i.perform(Ze.ids[0]),await sc(i.settle?i.settle+600:1e3)}if(W())return;let Ut=i.current();O(Ss(Ut.text).text,Ut.why)},Ft=me?"Let us begin.":we("lead");me=!1,M(Ze.ids[0]);let cn=Ne(Ae(Ft)).length;if(await B("step",vm(Qe),Ft+" "+Qe.text,Ze.why||"",Ut=>{Ut>=cn&&!tt&&(tt=rt())}),W())return;for(;p&&!W();)await bi(200);if(W()||(await(tt||rt()),W()))return;continue}if(!Ze.ids.length){await sc(800);continue}i.perform(Ze.ids[0]),await sc(i.settle?i.settle+600:1e3)}W()||(y=!1,Te())}async function Kt(D,W){let me=i.tour.flatMap(Ze=>Ze.steps),xe=me.length,Pe=0,Ge=async()=>{for(;p&&!W();)await bi(200)};for(let[Ze,Qe]of i.tour.entries()){if(W()||(await Ge(),P({step:Pe+1,total:xe}),M(null),await B("intro","Part "+(Ze+1)+" \xB7 "+Qe.title,Qe.say),W()))return;for(let[tt,rt]of Qe.steps.entries()){if(await Ge(),W())return;Pe++,P({step:Pe,total:xe}),M(rt.show||rt.ids?.[0]||null);let Ft=Qe.steps[tt+1]||i.tour[Ze+1]?.steps[0],cn=Qe.steps[tt+2];setTimeout(()=>O(cn?.text,cn?.why),1500),O(Ft?.text,Ft?.why,Qe.steps[tt+1]?"":i.tour[Ze+1]?.say);let Ut=tt===0?"Let us begin.":we("lead"),jt=Ne(Ae(Ut)).length,S=!1,k=async()=>{if(!(S||W())){S=!0;for(let $ of rt.ids||[]){if(await Ge(),W())return;M($),i.perform($),await sc(rt.ids.length>4?380:i.settle?i.settle+250:700)}}},j=null;if(await B("step","Step "+Pe+" of "+xe,Ut+" "+rt.text,rt.why||"",$=>{$>=jt&&!j&&(j=k())}),W()||(await Ge(),await(j||k()),W()))return;await ic(200)}}M(i.tourEnd?.show||null),P(null,!0),await B("ok","Complete",(i.tourEnd?.text||"That is every part of the circuit.")+" That is the complete procedure.","Now switch to Learning and try it yourself.")}function ee(){p=!0,Le(),Te(),te("Paused")}function Oe(){p=!1,Te()}function Be(D){M(null),y&&(m++,y=!1,p=!1,Le(),D||te("Demonstration stopped"),Te())}return w(),{say:B}}var hn={z:1,px:0,py:0},$i=document.querySelector("#viewport"),co=document.querySelector("#labels"),sn=document.querySelector("#circuit"),Rn=(()=>{let i=$i.clientWidth,e=$i.clientHeight;if(!i||!e||i<=740)return 1;let t=(i*.8-64)/e/1.47,n=(i-64)/e/1.49;return Math.max(1,Math.min(1.3,.35*t+.65*n))})(),et=(i,e,t=0)=>new C((i-1e3)*Rn,t,e-786),bt=24,R1=60,bm=.35,C1=520,js=new Se("#8e9ca3"),Mm=new Se("#9aa7ae"),wm=new Se("#22b45a"),Gm=matchMedia("(pointer: coarse)").matches;function Sd(){return Math.min(Gm?2:4,(devicePixelRatio||1)*(window.visualViewport?.scale||1))}var yn=new ms({antialias:!0});yn.setPixelRatio(Sd());yn.outputColorSpace=At;yn.toneMapping=ea;yn.toneMappingExposure=1.05;$i.append(yn.domElement);var ze=new xi;ze.background=new Se("#ccdaea");var Qn=null,ba=!1,Ma=new ut,gc=new ut;ze.add(Ma,gc);Ma.visible=!1;{let i=ze.add.bind(ze);ze.add=(...e)=>Qn==="ext"?Ma.add(...e):Qn==="base"?gc.add(...e):i(...e)}var Pd=(i,e)=>(...t)=>{let n=Qn;Qn=i;try{return e(...t)}finally{Qn=n}},vn=new fs(-1e3,1e3,600,-600,1,8e3);vn.position.set(0,3e3,0);vn.up.set(0,0,-1);vn.lookAt(0,0,0);{let i=new xi,e=new ps(yn),t=new Mt({color:new Se(6,6,6),side:Jt});i.background=new Se("#2a2f36");for(let[n,s,r,o]of[[14,.5,0,-2],[.5,14,-2.5,0],[14,.25,0,3],[.25,14,3,0]]){let a=new ve(new gn(n,s),t);a.rotation.x=Math.PI/2,a.position.set(r,6,o),i.add(a)}ze.environment=e.fromScene(i,.02).texture,e.dispose()}ze.add(new bs("#dfefff","#20282c",1.1));var Wm=new ci("#ffffff",1.6);Wm.position.set(-600,2e3,-900);ze.add(Wm);function ma(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new En(t);return n.colorSpace=At,n}var dc=ma(128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)}),I1=ma(128,(i,e)=>{let t=i.createRadialGradient(e/2,e*.62,2,e/2,e*.55,e*.45);t.addColorStop(0,"rgba(255,250,215,1)"),t.addColorStop(.4,"rgba(255,190,80,.9)"),t.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=t,i.beginPath(),i.moveTo(e/2,e*.08),i.bezierCurveTo(e*.9,e*.5,e*.78,e*.95,e/2,e*.95),i.bezierCurveTo(e*.22,e*.95,e*.1,e*.5,e/2,e*.08),i.fill()}),ow=ma(512,(i,e)=>{let t=i.createRadialGradient(e/2,e*.42,10,e/2,e/2,e*.72);t.addColorStop(0,"#f6f8f9"),t.addColorStop(1,"#d9e1e5"),i.fillStyle=t,i.fillRect(0,0,e,e)}),da=(i,e,t,n=1)=>{let s=new wl(new Ho({map:i,color:e,transparent:!0,opacity:n,depthWrite:!1,blending:Oo}));return s.scale.setScalar(t),s},qt={metal:new gt({color:"#b9c2c8",metalness:.85,roughness:.32}),dark:new gt({color:"#2a3237",metalness:.5,roughness:.5}),red:new gt({color:"#c8322b",metalness:.3,roughness:.4}),glass:new zt({color:"#8fb3c6",metalness:0,roughness:.06,transparent:!0,opacity:.34,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.6}),flange:new gt({color:"#9aa6ad",metalness:.8,roughness:.35}),pit:new Mt({color:"#3b6fb5",transparent:!0,opacity:.09,depthWrite:!1})},rc=8,Xm=(()=>{let i={uTime:{value:0},uCenter:{value:new re},uHalf:{value:new re(1,1)},uFlow:{value:0},uOk:{value:0},uVent:{value:0},uMouse:{value:new C},uRip:{value:Array.from({length:rc},()=>new Tt(0,0,-99,0))}},e=new ve(new gn(1,1),new Xt({uniforms:i,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:"varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 vP;uniform float uTime,uFlow,uOk,uVent;uniform vec2 uCenter,uHalf;uniform vec3 uMouse;uniform vec4 uRip[${rc}];
float gl(vec2 p,float s){vec2 g=abs(fract(p/s-.5)-.5)/fwidth(p/s);return 1.-min(min(g.x,g.y),1.);}
void main(){vec2 q=(vP-uCenter)/uHalf;float t=uTime,r=length(q*vec2(.85,1.));
 vec3 col=mix(vec3(.894,.925,.961),vec3(.80,.855,.918),smoothstep(.05,1.35,r));   /* Dec 2026: same floor as circuits 1 and 3 */
 vec2 a=vec2(.55*sin(t*.071),.35*cos(t*.053)),b=vec2(-.6*cos(t*.047),.4*sin(t*.061+1.3));
 col+=vec3(.012,.016,.02)*exp(-dot(q-a,q-a)*2.2)+vec3(.006,.012,.02)*exp(-dot(q-b,q-b)*2.6);
 float wave=.55+.45*sin(t*.9-r*5.);
 col=mix(col,vec3(.80,.89,.98),.14*uFlow*wave);
 float lit=0.,md=length(vP-uMouse.xy);lit+=uMouse.z*exp(-md*md/(260.*260.));col+=vec3(.06,.10,.13)*uMouse.z*exp(-md*md/(420.*420.));
 for(int i=0;i<${rc};i++){vec4 R=uRip[i];float age=t-R.z;if(age<0.||age>2.4)continue;float d=length(vP-R.xy),rad=age*520.,f=1.-age/2.4;
  float ring=exp(-pow((d-rad)/34.,2.))*f*f;col=mix(col,vec3(.38,.72,.97),ring*.45*R.w);lit+=ring*1.6+exp(-d*d/(rad*rad+1.))*f*.4;}
 col+=vec3(.03,.045,.06)*min(lit,1.);col*=1.-.10*smoothstep(.7,1.5,r);gl_FragColor=vec4(col,1.);}`}));e.rotation.x=-Math.PI/2,e.position.y=-700,e.renderOrder=-10,e.frustumCulled=!1,ze.add(e);let t=0,n=0,s=r=>{let o=$i.getBoundingClientRect();return new C((r.clientX-o.left)/o.width*2-1,-((r.clientY-o.top)/o.height*2-1),0).unproject(vn)};return sn.addEventListener("pointerdown",r=>{let o=s(r);i.uRip.value[t].set(o.x,o.z,i.uTime.value,1),t=(t+1)%rc},{capture:!0,passive:!0}),sn.addEventListener("pointermove",r=>{let o=s(r);i.uMouse.value.x=o.x,i.uMouse.value.y=o.z,n=r.pointerType==="mouse"?1:0},{passive:!0}),sn.addEventListener("pointerleave",()=>{n=0},{passive:!0}),{fit(){let r=vn.right-vn.left,o=vn.top-vn.bottom,a=(vn.left+vn.right)/2,l=-(vn.top+vn.bottom)/2;e.scale.set(r*1.02,o*1.02,1),e.position.x=a,e.position.z=l,i.uCenter.value.set(a,l),i.uHalf.value.set(r/2,o/2)},update(r,o,a,l){let c=Math.min(1,r*2.5),u=(d,h)=>d.value+=(h-d.value)*c;i.uTime.value+=r,u(i.uFlow,o?1:0),u(i.uOk,a?1:0),u(i.uVent,0),i.uMouse.value.z+=(n-i.uMouse.value.z)*c}}})();{let i=new ve(new gn(1780*Rn,370),qt.pit);i.rotation.x=-Math.PI/2,i.position.copy(et(1e3,1340,-20)),ze.add(i);let e=new Wn(new gs(new gn(1780*Rn,370)),new Nn({color:"#1b4a8a"}));e.rotation.x=-Math.PI/2,e.position.copy(et(1e3,1340,-19)),ze.add(e);let t=new Hi(new _t().setFromPoints([et(90,1150,-18),et(1890,1150,-18)]),new Jo({color:"#7d94a0",dashSize:16,gapSize:12}));t.computeLineDistances(),ze.add(t)}var xc=[];for(let i of[460,545,630,715,1265,1350,1435,1520]){let e=nm({opaque:!0,coverColor:16181680,edgeColor:12099674}),t=34,n=im(new C(0,0,-1),new C(0,1,0));e.group.scale.setScalar(t),e.group.quaternion.copy(n);let s=new C(0,e.size.H/2*t,0).applyQuaternion(n);e.group.position.copy(et(i,1400,30)).sub(s),ze.add(e.group),e.group.updateMatrixWorld(!0);let r=e.group.localToWorld(e.nipple.clone());xc.push({b:e,sc:t,x:i,nip:r,up:new C(0,1,0).applyQuaternion(n)})}var P1=[588,1392].map(i=>{let e=da(dc,"#e0a21c",1,0);return e.material.blending=cs,e.scale.set(520*Rn,150,1),e.position.copy(et(i,1330,80)),ze.add(e),e}),Zs={dirty:new Se("#2a4fc0"),clean:new Se("#2457d6"),room:new Se("#1f86d1")},an=[];function L1(i,e=26){let t=i.map(([r,o,a])=>et(r,o,a??bt)),n=new Vi,s=t[0];for(let r=1;r<t.length;r++){let o=t[r-1],a=t[r],l=t[r+1];if(!l){n.add(new Yn(s,a));break}let c=a.clone().sub(o),u=l.clone().sub(a),d=Math.min(e,c.length()/2,u.length()/2),h=a.clone().addScaledVector(c.normalize(),-d),f=a.clone().addScaledVector(u.normalize(),d);n.add(new Yn(s,h)),n.add(new Xr(h,a,f)),s=f,(n.bends||(n.bends=[])).push([h,c.clone()],[f,u.clone()])}return n}var fc={v123:24,v122:24,v134:24,v109:24,v110:24,v114:24,v117:24,vin:24,fg:24,v58:27,fa:14,fb:14,flt:50,clr:50,chk:15},fa=new Set(["J","H","S1","J2","S2","J3","T117","J4","TV","R0","MR0"]),D1=new Set(["b1","b2","bg"]),Ld=new gt({color:"#c4cbd0",metalness:.95,roughness:.28}),N1=new gt({color:"#4a5156",metalness:.9,roughness:.35}),U1=new C(0,1,0),O1=new wt(1.5,1.5,.34,32),F1=new wt(.13,.13,.62,10),Td={null:[[],[]],ext:[[],[]],base:[[],[]]},Dd=null;function vc(i,e,t){let n=new pn().setFromUnitVectors(U1,e.clone().normalize()),s=new C(t,t,t),[r,o]=Td[Qn];r.push(new nt().compose(i,n,s));for(let a=0;a<6;a++){let l=a/6*Math.PI*2;o.push(new nt().compose(i.clone().add(new C(Math.cos(l)*t*1.26,0,Math.sin(l)*t*1.26).applyQuaternion(n)),n,s))}Dd=null}function eo(){let i=0;for(let[e,t]of[[null,ze],["ext",Ma],["base",gc]])for(let[n,s,r]of[[O1,Ld,Td[e][0]],[F1,N1,Td[e][1]]]){let o=eo.meshes?.[i];o&&(o.parent?.remove(o),o.dispose());let a=new ai(n,s,r.length);r.forEach((l,c)=>a.setMatrixAt(c,l)),a.frustumCulled=!1,t===ze?Object.getPrototypeOf(ze).add.call(ze,a):t.add(a),(eo.meshes||(eo.meshes=[]))[i++]=a}Dd=eo.meshes}var qm=new zt({color:"#000000",roughness:.02,metalness:0,envMapIntensity:1.1,transparent:!0,blending:Oo,depthWrite:!1}),B1=new Mt({colorWrite:!1,depthWrite:!0,transparent:!0});function Ym(i,e){let t=new ve(i,B1);return t.renderOrder=5.5,e&&t.position.copy(e),ze.add(t),t}function k1(i){Ym(i);let e=new ve(i,qt.glass);e.renderOrder=6,ze.add(e);let t=new ve(i,qm);return t.renderOrder=7,ze.add(t),e}var Sm=new Set;function Km(i,e,t){if(Sm.has(i))return;Sm.add(i);let n=new An(t,32,20);Ym(n,e);let s=new ve(n,qt.glass);s.position.copy(e),s.renderOrder=6,ze.add(s);let r=new ve(n,qm);r.position.copy(e),r.renderOrder=7,ze.add(r)}function z1(i,e,t){let n=i.map(r=>r.slice()),s=(r,o,a)=>{let[l,c]=n[r],[u,d]=n[o],h=Math.hypot((u-l)*Rn,d-c);if(!a||!h)return;let f=Math.min(a,h-1)/h;n[r][0]=l+(u-l)*f,n[r][1]=c+(d-c)*f};return s(0,1,e),s(n.length-1,n.length-2,t),n}var H1=new li([new re(-9,-11),new re(3,0),new re(-9,11),new re(-3,0)]),V1=new zt({color:"#efe4b8",roughness:.12,transmission:Gm?0:.35,thickness:3,transparent:!0,opacity:.85,side:Jt});function He(i,e,t,n,s,{r=13,curve:o=null}={}){o||(n=z1(n,fc[i]||0,fc[e]||0));let a=o||L1(n),l=a.getLength(),c=new yi(a,Math.max(16,Math.round(l/6)),r,16,!1);if(o){let pe=new ve(c,V1);pe.renderOrder=6,ze.add(pe)}else k1(c);if(!o&&r>9)for(let[pe,oe,Le]of[[i,0,1],[e,1,-1]]){let Ae=a.getPointAt(oe),Ne=a.getTangentAt(oe).multiplyScalar(Le);if(!(D1.has(pe)||/^M[LR]\d/.test(pe)&&!fa.has(pe)))if(fa.has(pe)){Km(pe,Ae,r);continue}else vc(Ae,Ne,r)}let u=new Xt({transparent:!0,depthWrite:!1,uniforms:{uPhase:{value:Math.random()*10},uAlpha:{value:0},uReach:{value:0},uCut:{value:new re},uLen:{value:l},uColor:{value:Zs[s].clone()}},vertexShader:"attribute float aU;attribute float aSeed;varying float vU;varying float vS;void main(){vU=aU;vS=aSeed;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uPhase;uniform float uAlpha;uniform float uReach;uniform float uLen;uniform vec3 uColor;varying float vU;varying float vS;uniform vec2 uCut;void main(){if(vU/uLen>uReach||vU<uCut.x||vU>uLen-uCut.y)discard;float x=fract(uPhase*(.8+.4*vS)-vU/90.+vS*7.);float head=pow(1.-x,4.);float a=uAlpha*(.3+.7*head);if(a<.01)discard;gl_FragColor=vec4(mix(uColor,uColor*.5,head*.6),a);}"}),d=new ut;ze.add(d);let h=[],f=[],g=[],x=a.getSpacedPoints(Math.max(4,Math.ceil(l/5))),m=r>9?22:8;for(let pe=0;pe<m;pe++){let oe=pe*37%m/m,Le=pe/m*Math.PI*2,Ae=r*(.25+.55*(pe*53%97/97)),Ne=[],$e=[],ae=[];for(let he=0;he<x.length;he++){let L=x[Math.max(0,he-1)],N=x[Math.min(x.length-1,he+1)],O=N.clone().sub(L).normalize(),ne=new C(0,1,0).cross(O);ne.lengthSq()<1e-6&&ne.set(1,0,0),ne.normalize();let X=O.clone().cross(ne).normalize(),q=l*he/(x.length-1),le=Le+q*.02,E=x[he].clone().addScaledVector(ne,Math.cos(le)*Ae).addScaledVector(X,Math.sin(le)*Ae);Ne.push(E.x,E.y,E.z),$e.push(q),ae.push(oe)}for(let he=1;he<$e.length;he++)h.push(Ne[he*3-3],Ne[he*3-2],Ne[he*3-1],Ne[he*3],Ne[he*3+1],Ne[he*3+2]),f.push($e[he-1],$e[he]),g.push(oe,oe)}let p=new _t;p.setAttribute("position",new at(h,3)),p.setAttribute("aU",new at(f,1)),p.setAttribute("aSeed",new at(g,1));let y=new Wn(p,u);y.renderOrder=4,y.frustumCulled=!1,d.add(y);let _=null;if(l>70){_=new ve(new xs(H1),new Mt({color:Zs[s],transparent:!0,opacity:0,depthWrite:!1}));let pe=a.getPointAt(.5),oe=a.getTangentAt(.5);_.rotation.order="YXZ",_.rotation.set(-Math.PI/2,Math.atan2(-oe.z,oe.x),0),_.position.copy(pe).add(new C(0,r+4,0)),_.renderOrder=7,ze.add(_)}let v=new Xt({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:Zs[s].clone()},uAlpha:{value:0},uReach:{value:0},uPhase:{value:Math.random()},uLen:{value:l},uCut:{value:new re}},vertexShader:"varying float vU;void main(){vU=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uAlpha;uniform float uReach;uniform float uPhase;uniform float uLen;varying float vU;uniform vec2 uCut;void main(){if(vU>uReach||vU*uLen<uCut.x||vU*uLen>uLen-uCut.y)discard;float x=fract(vU*uLen/60.-uPhase);float band=smoothstep(.05,.2,x)*(1.-smoothstep(.32,.55,x));vec3 blue=vec3(.03,.15,.46);vec3 pulse=vec3(.3,.74,1.);gl_FragColor=vec4(mix(blue,pulse,band),uAlpha*.94);}"}),R=new ve(new yi(a,Math.max(16,Math.round(l/6)),r*.72,12,!1),v);R.renderOrder=3,ze.add(R),R.visible=!1;let A=[[i,0],[e,1]].filter(([pe])=>!o&&r>9&&fa.has(pe)).map(([,pe])=>{let oe=new ve(new An(r*.72,24,16),new Xt({transparent:!0,depthWrite:!1,uniforms:{uAlpha:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uAlpha;void main(){gl_FragColor=vec4(.03,.15,.46,uAlpha*.94);}"}));return oe.position.copy(a.getPointAt(pe)),oe.renderOrder=2,oe.visible=!1,oe.userData.end=pe,oe.userData.dir=a.getTangentAt(pe).multiplyScalar(pe?-1:1),oe.userData.node=pe?e:i,oe.userData.r=r*.72,ze.add(oe),oe}),T=Math.max(8,Math.round(l/4)),I=a.getSpacedPoints(T-1),M=Math.max(3,Math.round(l/(r>9?16:22))),w=new Float32Array(M*3),P=new Float32Array(M),J=new Float32Array(M),G=new _t;G.setAttribute("position",new mt(w,3).setUsage(Zn)),G.setAttribute("aAlpha",new mt(P,1).setUsage(Zn)),G.setAttribute("aSize",new mt(J,1));let Z=Array.from({length:M},(pe,oe)=>(J[oe]=r*(.45+Math.random()*.45),{u:Math.random(),off:(Math.random()*2-1)*r*.45,h:(Math.random()*2-1)*r*.3,sp:.8+Math.random()*.4,wob:Math.random()*6.28})),te=new Xt({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:Zs[s].clone()},uScale:{value:1},uAlpha:{value:0}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}",fragmentShader:"uniform vec3 uColor;uniform float uAlpha;varying float vA;void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;float rim=smoothstep(.62,.82,d)*(1.-smoothstep(.9,1.,d));float glint=smoothstep(.28,.0,length(c-vec2(-.17,-.17))*2.);vec3 col=mix(uColor,vec3(1.),glint*.8);float a=(rim*.95+.22*(1.-d)+glint*.6)*vA*uAlpha;if(a<.01)discard;gl_FragColor=vec4(col,a);}"}),B=new Xn(G,te);B.frustumCulled=!1,B.renderOrder=5,ze.add(B);let ce=Math.max(4,Math.round(l/(r>9?6:9))),V=new Float32Array(ce*3),fe=new Float32Array(ce),ye=new Float32Array(ce),be=new _t;be.setAttribute("position",new mt(V,3).setUsage(Zn)),be.setAttribute("aAlpha",new mt(fe,1).setUsage(Zn)),be.setAttribute("aSize",new mt(ye,1));let We=Array.from({length:ce},(pe,oe)=>(ye[oe]=r*(.18+Math.random()*.22),{u:Math.random(),off:(Math.random()*2-1)*r*.7,h:(Math.random()*2-1)*r*.5,sp:.6+Math.random()*.8,ph:Math.random()*6.28,a:.6+Math.random()*.4})),ot=new Xt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1},uAlpha:{value:0}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}",fragmentShader:"uniform float uAlpha;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;vec3 col=mix(vec3(1.),vec3(.55,.62,.68),smoothstep(.55,1.,d));float a=(1.-smoothstep(.75,1.,d))*vA*uAlpha;if(a<.01)discard;gl_FragColor=vec4(col,a);}"}),se=new Xn(be,ot);se.frustumCulled=!1,se.renderOrder=5,ze.add(se);let ue={from:i,to:e,key:t,air:s,path:a,len:l,mat:u,streams:d,chevron:_,fill:0,show:0,reached:!1,lut:I,N:T,bubbles:Z,bpos:w,bal:P,bgeo:G,bmat:te,bpts:B,snow:We,spos:V,sal:fe,sgeo:be,smat:ot,spts:se,core:R,coreMat:v,knees:A};return an.push(ue),ue}var Ys=null;function G1(){if(!Ys||Ys.n!==an.length){Ys=new Map,Ys.n=an.length;for(let i of an)for(let e of i.knees){let t=e.userData.node;(Ys.get(t)||Ys.set(t,[]).get(t)).push({p:i,k:e})}}for(let i of Ys.values()){let e=i.filter(n=>n.k.visible),t=e.filter(n=>e.some(s=>s!==n&&n.k.userData.dir.dot(s.k.userData.dir)<-.95));for(let n of i){let s=t.length&&e.includes(n)&&!t.includes(n)?n.k.userData.r:0,r=n.k.userData.end?"y":"x";n.p.mat.uniforms.uCut.value[r]=s,n.p.coreMat.uniforms.uCut.value[r]=s,(t.length||n!==e[0])&&(n.k.visible=!1)}}}function W1(i,e,t,n,s,r){let o=t>1,a=!o&&i.fill>0&&i.fill<1,l=i.fill>0?o||a?1:.8:0;i.show+=(l-i.show)*Math.min(1,e*4);let c=i.mat.uniforms;c.uAlpha.value=i.show,c.uReach.value=i.fill,c.uColor.value.copy(n),c.uPhase.value+=e*(o?.2+1*Math.min(1.5,t/600):a?.5:.12),i.streams.visible=i.show>.01;let u=i.coreMat.uniforms;u.uAlpha.value=i.show,u.uReach.value=i.fill,u.uColor.value.copy(n),i.core.visible=i.streams.visible;for(let h of i.knees)h.visible=i.show>.01&&(h.userData.end?i.fill>.995:i.fill>0),h.material.uniforms.uAlpha.value=i.show;u.uPhase.value+=e*(o?.5+.9*Math.min(1.5,t/600):a?.8:.15);let d=i.bmat.uniforms;if(d.uAlpha.value=i.show,d.uScale.value=s,d.uColor.value.copy(n),i.bpts.visible=i.show>.01,o||i.fill>0){let h=(o?16+84*Math.min(1.5,t/600):6)/i.len,f=r/1e3;for(let g=0;g<i.bubbles.length;g++){let x=i.bubbles[g];x.u+=h*x.sp*e,x.u>=(o?1:i.fill)&&(x.u=o?x.u%1:Math.random()*i.fill*.3);let m=Math.min(1,x.u)*(i.N-1),p=Math.floor(m),y=m-p,_=i.lut[p],v=i.lut[Math.min(i.N-1,p+1)],R=v.x-_.x,A=v.z-_.z,T=Math.hypot(R,A)||1,I=x.off+Math.sin(f*3+x.wob)*1.5;i.bpos[g*3]=_.x+R*y-A/T*I,i.bpos[g*3+1]=_.y+(v.y-_.y)*y+x.h+2,i.bpos[g*3+2]=_.z+A*y+R/T*I,i.bal[g]=x.u<=i.fill?1:0}i.bgeo.attributes.position.needsUpdate=i.bgeo.attributes.aAlpha.needsUpdate=!0,i.smat.uniforms.uAlpha.value=i.show,i.smat.uniforms.uScale.value=s;for(let g=0;g<i.snow.length;g++){let x=i.snow[g];x.u+=h*.8*x.sp*e,x.u>=(o?1:i.fill)&&(x.u=o?x.u%1:Math.random()*i.fill*.3);let m=Math.min(1,x.u)*(i.N-1),p=Math.floor(m),y=m-p,_=i.lut[p],v=i.lut[Math.min(i.N-1,p+1)],R=v.x-_.x,A=v.z-_.z,T=Math.hypot(R,A)||1,I=x.off+Math.sin(f*1.6+x.ph)*3;i.spos[g*3]=_.x+R*y-A/T*I,i.spos[g*3+1]=_.y+(v.y-_.y)*y+x.h+Math.cos(f*1.3+x.ph)*2,i.spos[g*3+2]=_.z+A*y+R/T*I,i.sal[g]=x.u<=i.fill?x.a:0}i.sgeo.attributes.position.needsUpdate=i.sgeo.attributes.aAlpha.needsUpdate=!0}i.spts.visible=i.show>.01,i.chevron&&(i.chevron.visible=!1,i.chevron.material.color.copy(n),i.chevron.material.opacity=i.fill>.5?o?.55+.4*Math.sin(r/200+i.len):.3:0)}var Nd=[],Ps=i=>i.m3+i.exq;function ho(i,e,t,n,s,r=!1,o=r){let l=new Float32Array(1680),c=new Float32Array(560),u=new Float32Array(560),d=new _t;d.setAttribute("position",new mt(l,3).setUsage(Zn)),d.setAttribute("aAlpha",new mt(c,1).setUsage(Zn)),d.setAttribute("aSize",new mt(u,1).setUsage(Zn));let h=new Xt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1}},vertexShader:"attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=pow(1.-d,1.8)*vA;if(a<.004)discard;gl_FragColor=vec4(mix(vec3(.42,.58,.66),vec3(.80,.89,.93),pow(1.-d,2.)),a);}"}),f=new Xn(d,h);f.frustumCulled=!1,f.renderOrder=8,ze.add(f);let g=Array.from({length:560},()=>({age:Math.random(),life:1.6+Math.random()*1.2,live:!1})),x=s===Ps;Nd.push({vapour:x,o:et(i,e,bt+6),d:new C(t,0,n).normalize(),key:s,pos:l,al:c,sz:u,geo:d,mat:h,pts:f,parts:g,level:0,intake:r,idle:o})}function X1(i,e,t){let n=t>1?Math.min(1,.75+t/700):0;if(i.level+=(n-i.level)*Math.min(1,e*2),i.mat.uniforms.uScale.value=As*yn.getPixelRatio(),i.pts.visible=i.level>.01,!i.pts.visible)return;let s=new C(-i.d.z,0,i.d.x);for(let r=0;r<i.parts.length;r++){let o=i.parts[r];if(o.age+=e/o.life/(i.intake?2.2:1),o.age>=1&&(o.age%=1,o.live=Math.random()<i.level,o.sp=.75+Math.random()*.5,o.sw=(Math.floor(Math.random()*5)-2)/2+(Math.random()-.5)*.12,o.up=Math.random(),o.ph=Math.random()*6.28),!o.live){i.al[r]=0;continue}let a=i.intake?1-o.age:o.age,l=(1-Math.pow(1-a,1.6))*(i.intake?85:230)*o.sp,c=(i.intake?3:10)+a*(i.intake?42:60),u=i.o.clone().addScaledVector(i.d,l).addScaledVector(s,o.sw*c+Math.sin(a*5+o.ph)*2);i.vapour&&(u.z-=a*a*55+Math.sin(7*a+o.ph)*a*18,i.sz[r]=25+a*95,i.al[r]=i.level*.38*Math.min(1,a/.08)*(1-a)**1.5),i.pos[r*3]=u.x,i.pos[r*3+1]=u.y+o.up*10,i.pos[r*3+2]=u.z,i.vapour||(i.sz[r]=12+a*30,i.al[r]=i.intake?i.level*1*Math.min(1,o.age/.15)*Math.min(1,a/.08):i.level*.95*Math.min(1,a/.06)*Math.pow(1-a,1.2))}i.geo.attributes.position.needsUpdate=i.geo.attributes.aAlpha.needsUpdate=i.geo.attributes.aSize.needsUpdate=!0}var pc=[];function ui(i,e,t,n,s,r=3,o=30){let a=new li([new re(-26,-3),new re(6,-3),new re(6,-10),new re(20,0),new re(6,10),new re(6,3),new re(-26,3)]),l=new ut;l.position.copy(et(i,e,4)),l.rotation.y=-{r:0,d:-Math.PI/2,l:Math.PI,u:Math.PI/2}[t],ze.add(l);let c=new Mt({color:Zs[n],transparent:!0,opacity:.3});for(let u=0;u<r;u++){let d=new ve(new xs(a),c);d.rotation.x=-Math.PI/2,d.position.z=(u-(r-1)/2)*o,l.add(d)}pc.push({m:c,key:s,g:l,x0:l.position.x})}var Ct=new Map;function yc(i,e,t=2){let n=new ve(new Bl(e-3,e+3,48),new Mt({color:js.clone(),transparent:!0,opacity:.95,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=t,i.add(n);let s=da(dc,js.clone(),e*3,.35);return s.position.y=t-1,i.add(s),{ring:n,glow:s,color:js.clone()}}function ro(i,e,t,n,s,r,o){let a={id:i,type:e,x:t,y:n,title:s,size:r,tag:Qn,...o};return Ct.set(i,a),a}function ln(i,e,t,n,s,r="top"){let o=new ut;o.position.copy(et(e,t,bt)),ze.add(o);let a=44,l=30,c=n?new C(0,0,1):new C(1,0,0);o.add(new ve(new lt(n?l:a,30,n?a:l),qt.metal));let u=new Mt({color:"#1d2327"}),d=Math.hypot(a,l)-4,h=Math.atan2(l,a);for(let v of[1,-1]){let R=new ve(new lt(d,1,2.6),u);R.position.y=15.5,R.rotation.y=(n?Math.PI/2:0)+v*h,o.add(R)}let f={top:new C(0,0,-1),bottom:new C(0,0,1),left:new C(-1,0,0),right:new C(1,0,0)}[r],g=new ut;g.position.copy(f.clone().multiplyScalar(l/2+2)).setY(20),o.add(g);let x=new ve(new lt(30,4,5),qt.red);x.position.x=15,g.add(x);let m=new ve(new An(6,14,10),qt.red);m.position.x=31,g.add(m);let p=new ve(new lt(3,4,14),qt.red);p.position.x=22,g.add(p);let y=Math.atan2(-f.z,f.x),_=Math.atan2(-c.z,c.x);return g.rotation.y=y,ro(i,"valve",e,t,s,64,{key:i,lamp:yc(o,32,-10),wheel:g,wheelTarget:y,closedAngle:y,openAngle:y+Math.sign(Math.sin(_-y)||1)*Math.PI/2})}var q1=new Mt({color:"#111518"}),wa=bt+18;function Gt(i,e,t,n,s,r=4){let o=Math.hypot(n-e,s-t),a=new ve(new gn(o+r,r),q1);return a.rotation.x=-Math.PI/2,a.rotation.z=-Math.atan2(s-t,n-e),a.position.set((e+n)/2,0,(t+s)/2),a.renderOrder=12,i.add(a),a}function Tm(i,e,t){let n=new li(e.map(([r,o])=>new re(r,-o))),s=new ve(new xs(n),t);return s.rotation.x=-Math.PI/2,s.position.y=-.5,s.renderOrder=11,i.add(s),s}function Cn(i,e,t,n=15){let s=document.createElement("canvas"),r=8;s.width=i.length*n*r*.7+20,s.height=n*r*1.3;let o=s.getContext("2d");o.font="bold "+n*r+"px Arial, sans-serif",o.fillStyle="#111518",o.textAlign="center",o.textBaseline="middle",o.fillText(i,s.width/2,s.height/2);let a=new En(s);a.colorSpace=At,a.anisotropy=8;let l=new ve(new gn(s.width/r,s.height/r),new Mt({map:a,transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.copy(et(e,t,wa)),l.renderOrder=12,ze.add(l)}var Em=new Se("#1f9e7a"),aw=new Se("#111518");function Zm(i,e,t,n,s=["EXHAUST","KLINKET"],r=!1){let o=new ut;o.position.copy(et(e,t,wa)),ze.add(o);let a=new Se("#8fb3c6"),l=new Mt({color:a.clone(),transparent:!0,opacity:.42,depthWrite:!1}),c={color:js.clone()};if(r){let h=Tm(o,[[-17,-13],[17,-13],[17,13],[-17,13]],l);return h.onBeforeRender=()=>{l.color.copy(U.running?c.color:a),l.opacity=U.running?.5:.42},Gt(o,-17,-13,17,-13,2.6),Gt(o,17,-13,17,13,2.6),Gt(o,17,13,-17,13,2.6),Gt(o,-17,13,-17,-13,2.6),Gt(o,-11,11,11,-11,3),Gt(o,-25,-20,-25,20,4),Gt(o,25,-20,25,20,4),ro(i,"valve",e,t,n,64,{key:i,lamp:{ring:{material:c},glow:{material:{color:new Se}},color:js.clone(),on:Em}})}let u=[[[-26,-17],[-26,17],[0,0]],[[26,-17],[26,17],[0,0]]],d=new Se("#161b1f");for(let h of u){let f=Tm(o,h,l);f.onBeforeRender=()=>{l.color.copy(U.running?c.color:d),l.opacity=U.running?.75:.95}}for(let h of u)for(let f=0;f<3;f++)Gt(o,...h[f],...h[(f+1)%3],2.6);return Gt(o,0,0,0,-40,4),Gt(o,-16,-40,34,-40,4),Gt(o,34,-40,34,-66,4),s.forEach((h,f)=>Cn(h,e+(s.length>1?96:8),t-86-(s.length-1-f)*22,15)),ro(i,"valve",e,t,n,64,{key:i,lamp:{ring:{material:c},glow:{material:{color:new Se}},color:js.clone(),on:Em}})}function Jm(i,e,t,n,s){let r=new ut;r.position.copy(et(t,n,bt)),ze.add(r),r.add(new ve(new lt(24,30,32),qt.metal));let o=new ve(new lt(30,3,4),new Mt({color:"#14191c"}));o.position.y=16,r.add(o),r.add(new ve(new wt(3.5,3.5,3,12),new Mt({color:"#ffcf5a"}))).position.y=18;let a=new ve(new lt(3,3,18),qt.dark);a.position.set(0,16,-24),r.add(a);let l=new ve(new lt(16,3,3),qt.dark);return l.position.set(0,16,-33),r.add(l),o.rotation.y=Math.PI/2,ro(i,"flap",t,n,s,60,{key:e,lamp:yc(r,26,-10),blade:o,bladeTarget:Math.PI/2})}var Am=(()=>{let e=((n,s)=>{let r=new C().crossVectors(s,n).normalize(),o=new C().crossVectors(n,r);return new nt().makeBasis(r,o,n)})(new C(.1943,.2092,-.9584).normalize(),new C(0,1,0)),t=new nt().makeBasis(new C(1,0,0),new C(0,0,-1),new C(0,1,0));return new pn().setFromRotationMatrix(t.multiply(e.transpose()))})();function uo(i,e,t,n,s,r,o=!1){let a=new ut;a.position.copy(et(e,t,bt)),ze.add(a);let l=new ut;l.position.set(-n*.8,40,-n*.42),a.add(l);let c=ro(i,"blower",e,t,s,n,{key:i,rotor:null,speed:0,angle:0,group:a,lamp:yc(l,10,0)});return tc().then(u=>{let d=u.clone(!0),h=new ut;h.add(d),h.quaternion.copy(Am),a.add(h);let f=d.getObjectByName("Air_Inlet"),g=d.getObjectByName("Air_Outlet"),x=f?f.position.clone():new C(.2,.345,0),m=new C(.09,g?g.position.y:.722,-.265);h.updateMatrixWorld(!0);let p=new Mn().setFromObject(h);if(h.scale.setScalar(n/(p.max.x-p.min.x)),o){let T=new ut;T.scale.x=-1,a.add(T),T.add(h)}h.updateMatrixWorld(!0),a.updateMatrixWorld(!0);let y=h.localToWorld(x.clone()).sub(a.position);o&&(y.x=-y.x),h.position.sub(y),h.updateMatrixWorld(!0);let _=h.localToWorld(m.clone()),v=new C(0,1,0).applyQuaternion(Am);c.rotor=d.getObjectByName("Rotor");let R=T=>[T.x/Rn+1e3,T.z+786,T.y],A=new Mn().setFromObject(h).max.y+14;r(R(_),R(_.clone().addScaledVector(v,28)),A),_a()}).catch(u=>{console.error("Blower model failed",u);let d=document.querySelector("#vent-warning");d&&(d.textContent="\u26A0 Blower model did not load: "+(u?.message||u),d.className="",d.style.opacity="1")}),c}function $m(i,e,t,n,s){let r=new ut;r.position.copy(et(t,n,bt)),ze.add(r);let o=new gt({color:"#3b4448",metalness:.5,roughness:.45,emissive:"#ff5a10",emissiveIntensity:0}),a=110,l=44,c=80,u=new ve(new lt(a-8,4,c-8),o);u.position.y=-l/2+4,r.add(u);for(let[_,v,R,A]of[[a,4,0,-c/2+2],[a,4,0,c/2-2],[4,c,-a/2+2,0],[4,c,a/2-2,0]]){let T=new ve(new lt(_,l,v),o);T.position.set(R,0,A),r.add(T)}r.add(new Wn(new gs(new lt(a,l,c)),new Nn({color:"#1d2327"})));let d=[];for(let _=0;_<2;_++)for(let v=0;v<6;v++){let R=-a/2+14+v*(a-28)/5,A=_?13:-13,T=new ve(new wt(2.6,3.2,4,10),new gt({color:"#20262a",metalness:.6,roughness:.4}));T.position.set(R,-l/2+8,A),r.add(T);let I=da(I1,"#ffffff",1,0);I.position.set(R,-2,A-7),I.renderOrder=8,r.add(I),d.push({f:I,x0:R,ph:Math.random()*6.28,sp:9+Math.random()*6})}let h=da(dc,"#ff6a1a",1,0);h.scale.set(a*1.1,c*1.1,1),h.position.y=-6,h.renderOrder=7,r.add(h);let f=new ve(new lt(a-6,2,c-6),new zt({color:"#3a2a22",roughness:.05,transparent:!0,opacity:.32,clearcoat:1,depthWrite:!1}));f.position.y=l/2-1,f.renderOrder=9,r.add(f);let g=da(dc,"#ff8a2a",230,0);g.position.y=10,g.renderOrder=9,r.add(g);let x=document.createElement("canvas");x.width=640,x.height=460;let m=new En(x);m.colorSpace=At,m.anisotropy=8;let p=new ve(new gn(a-4,c-4),new Mt({map:m,transparent:!0,toneMapped:!1}));p.rotation.x=-Math.PI/2,p.position.y=l/2+1.5,p.renderOrder=10,r.add(p);let y=new ut;return y.position.set(66,0,-46),r.add(y),ro(i,"burner",t,n,s,110,{key:e,lamp:yc(y,9,24),mat:o,glow:g,nozzles:d,ember:h,face:{c:x,tex:m,shown:""},label:s.replace("H\u2082 burner","H\u2082 BURNER")})}function Ud(i,e,t){let n=l=>ma(128,(c,u)=>{c.fillStyle=l?"#4e94c4":"#b4bcc1",c.fillRect(0,0,u,u),c.strokeStyle=l?"#e9f6ff":"#f1f3f4",c.lineWidth=7,c.lineCap="round",c.lineJoin="round",c.beginPath();for(let d=0;d<5;d++){let h=u*(.16+d*.17);if(d%2===0?(c.moveTo(u*.14,h),c.lineTo(u*.86,h)):(c.moveTo(u*.86,h),c.lineTo(u*.14,h)),d<4){let f=d%2===0?u*.86:u*.14;c.moveTo(f,h),c.lineTo(f,h+u*.17)}}c.stroke()}),s=t==="cool"?n(!1):ma(128,(l,c)=>{l.fillStyle="#ffffff",l.fillRect(0,0,c,c),l.fillStyle="#1d2327";for(let u=0;u<9;u++)l.beginPath(),l.arc(c*(.15+u*.0875),c*(.15+u*.0875),4,0,7),l.fill()}),r=new gt({color:t==="cool"?"#7b868c":"#46525a",metalness:.5,roughness:.4}),o=new gt({map:s,metalness:.3,roughness:.5}),a=new ve(new lt(68,40,68),[r,r,o,r,r,r]);return a.rotation.y=Math.PI/4,a.position.copy(et(i,e,bt)),ze.add(a),{side:r,face:o,texOn:t==="cool"?n(!0):null,texOff:t==="cool"?s:null}}function jm(i,e,t){let n=new ut;n.position.copy(et(i,e,bt)),n.rotation.y=-{r:0,l:Math.PI}[t],ze.add(n);let s=new li([new re(-14,-30),new re(16,-46),new re(16,46),new re(-14,30)]),r=new ve(new Fl(s,{depth:30,bevelEnabled:!1}),qt.metal);r.rotation.x=-Math.PI/2,r.position.y=-15,n.add(r);for(let o=-3;o<=3;o++){let a=new ve(new lt(16,3,3),qt.dark);a.position.set(8,16,o*11),n.add(a)}}var Y1=new gt({color:"#8d989f",metalness:.7,roughness:.4});function sr(i,e=2.5){let t=new Vi;for(let n=1;n<i.length;n++)t.add(new Yn(et(i[n-1][0],i[n-1][1],bt-4),et(i[n][0],i[n][1],bt-4)));ze.add(new ve(new yi(t,i.length*4,e,8,!1),Y1))}function Od(i,e){let t=new ve(new wt(5,5,8,14),Ld);t.position.copy(et(i,e,bt+14)),ze.add(t)}function Fd(i,e){Od(i,e);let t=new ve(new wt(6,6,10,14),qt.metal);t.position.copy(et(i,e,bt+14)),ze.add(t);let n=new ve(new An(7,14,10),qt.dark);n.position.copy(et(i,e-14,bt+18)),ze.add(n),sr([[i,e],[i,e-14]],2)}function Qm(i,e,t){let n=new ut;n.position.copy(et(i,e+18,bt)),ze.add(n);let s=new ve(new wt(16,30,26,32,1,!0),qt.glass);s.rotation.x=Math.PI/2,s.renderOrder=6,n.add(s);let r=new ve(new Un(30,2.4,8,32),Ld);r.position.z=13,n.add(r);let o=new ve(new vi(28,32),new Mt({color:"#5d6b72",transparent:!0,opacity:.35}));o.position.z=12,n.add(o)}function K1(i,e){let t=new li([new re(-14,-14),new re(14,-14),new re(0,12)]),n=new ve(new xs(t),qt.dark);n.rotation.x=-Math.PI/2,n.position.copy(et(i,e,bt+16)),ze.add(n);let s=new ve(new wt(16,16,26,20),qt.metal);s.rotation.z=Math.PI/2,s.position.copy(et(i,e,bt)),ze.add(s)}function Z1(i,e,t="arrow"){let n=document.createElement("canvas");n.width=n.height=256;let s=new En(n);s.colorSpace=At,s.anisotropy=yn.capabilities.getMaxAnisotropy();let r=new Mt({map:s}),o=new gt({color:"#c9d2d7",metalness:.7,roughness:.3}),a=new ve(new wt(20,20,8,32),[o,r,o]);a.position.copy(et(i,e,bt)),ze.add(a);let l=null;return c=>{let u=Math.round(c);if(u===l)return;l=u;let d=n.getContext("2d");if(d.fillStyle="#ffffff",d.beginPath(),d.arc(128,128,120,0,7),d.fill(),d.strokeStyle="#1d2327",d.lineWidth=16,d.stroke(),d.fillStyle=d.strokeStyle="#1d2327",t==="V")d.save(),d.translate(128,128),d.rotate(-Math.PI/2),d.font="bold 150px Georgia, serif",d.textAlign="center",d.textBaseline="middle",d.fillText(t,0,10),d.restore();else{let h=-Math.PI*(.85-.7*Math.min(1,Math.max(0,(c-20)/200))),f=Math.cos(h),g=Math.sin(h),x=128-f*72,m=128-g*72,p=128+f*78,y=128+g*78;d.lineWidth=12,d.beginPath(),d.moveTo(x,m),d.lineTo(p-f*20,y-g*20),d.stroke(),d.beginPath(),d.moveTo(p,y),d.lineTo(p-f*40-g*22,y-g*40+f*22),d.lineTo(p-f*40+g*22,y-g*40-f*22),d.closePath(),d.fill()}s.needsUpdate=!0}}var lw=xc.filter(i=>i.x<1e3).sort((i,e)=>e.x-i.x),cw=xc.filter(i=>i.x>1e3).sort((i,e)=>e.x-i.x);He("pitOut","J",i=>i.out+Ps(i),[[270,1300],[270,1095]],"dirty");Qm(270,1300,"in");He("J","v123",i=>i.draught+Ps(i),[[270,1095],[270,1e3]],"dirty");He("v123","TV",i=>i.draught+Ps(i),[[270,1e3],[270,360]],"dirty");He("TV","v58",i=>i.draught+Ps(i),[[270,360],[196,360]],"dirty");He("vent","TV","draught",[[300,320],[300,360],[270,360]],"room");{let i=new ut;i.position.copy(et(300,312,bt+18)),ze.add(i),Gt(i,-22,0,22,0,6)}He("J","H","header",[[270,1095],[385,1095]],"dirty");He("H","v122","qm",[[385,1095],[385,1e3]],"dirty");He("H","v134","qgPit",[[385,1095],[520,1095],[520,990]],"dirty");He("v122","flt","qm",[[385,1e3],[385,760]],"dirty");He("flt","S1","qm",[[385,760],[385,585]],"dirty");He("S1","fa","qa",[[385,585],[385,440],[490,440]],"dirty");He("S1","fb","qb",[[385,585],[490,585]],"dirty");var _c=56/Rn;He("fa","h1","qa",[[490,440],[640-_c,440]],"dirty");He("fb","h2","qb",[[490,585],[650-_c,585]],"dirty");He("h1","J2","qa",[[640+_c,440],[790,440],[790,512]],"clean");He("h2","J2","qb",[[650+_c,585],[790,585],[790,512]],"clean");He("J2","clr","qm",[[790,512],[910,512]],"clean");He("clr","S2","qm",[[910,512],[1035,512]],"clean");He("S2","v109","q1",[[1035,512],[1035,420],[1140,420]],"clean");He("S2","v110","q2",[[1035,512],[1035,665],[1150,665]],"clean");He("J3","T117","qm",[[1445,450],[1545,450]],"clean");He("T117","v114","toCompt",[[1545,450],[1580,450]],"clean");He("v114","compartment","toCompt",[[1580,450],[1625,450]],"clean");He("T117","v117","recirc",[[1545,450],[1545,960]],"clean");He("v117","chk","recirc",[[1545,960],[1545,1020],[1595,1020]],"clean");He("chk","J4","recirc",[[1595,1020],[1640,1020]],"clean");He("compt","vin","inlet",[[1675,790],[1640,790],[1640,950]],"room");He("vin","J4","inlet",[[1640,950],[1640,1020]],"room");He("J4","pitIn","pitIn",[[1640,1020],[1640,1300]],"room");Qm(1640,1300,"out");He("compt","fg","qgRoom",[[625,750],[560,750],[560,825]],"room");ln("v123",270,1e3,!0,"Valve 123","left");Zm("v58",196,360,"Exhaust Klinket 58");ln("v122",385,1e3,!0,"Valve 122","right");ln("v109",1140,420,!1,"Valve 109");ln("v110",1150,665,!1,"Valve 110");ln("v114",1580,450,!1,"Valve 114");ln("v117",1545,960,!0,"Valve 117","left");ln("vin",1640,950,!0,"Valve 118 (inlet from outside)","right");ln("v134",520,990,!0,"Valve 134","right");Jm("fa","a",490,440,"Flap 103 (burner 1)");Jm("fb","b",490,585,"Flap 103 (burner 2)");Object.assign(ln("fg",560,825,!0,"Galley flap","right"),{type:"flap",key:"g"});$m("h1","a",640,440,"H\u2082 burner 1");$m("h2","b",650,585,"H\u2082 burner 2");uo("b1",1300,420,140,"Blower 1",([i,e,t],[n,s,r],o)=>{He("v109","b1","q1",[[1140,420],[1300,420]],"clean"),vc(et(1298,420,bt),new C(1,0,0),13),He("b1","J3","q1",[[i,e,t],[n,s,r],[1445,s,r],[1445,450]],"clean")});uo("b2",1300,665,140,"Blower 2",([i,e,t],[n,s,r],o)=>{He("v110","b2","q2",[[1150,665],[1300,665]],"clean"),vc(et(1298,665,bt),new C(1,0,0),13),He("b2","J3","q2",[[i,e,t],[n,s,r],[1445,s,r],[1445,450]],"clean")});uo("bg",650,880,122,"Galley blower",([i,e,t],[n,s,r],o)=>{He("v134","bg","qgPit",[[520,990],[520,880],[650,880]],"dirty"),vc(et(648,880,bt),new C(1,0,0),13),He("fg","bg","qgRoom",[[560,825],[560,880]],"room"),Km("GJ",et(560,880,bt),13),He("bg","galley","qg",[[i,e,t],[n,s,r],[780,s,r]],"dirty"),ho(782,s,1,0,"qg"),ui(830,s,"r","dirty","qg",2,26)});var Rm=Ud(385,760,"filter"),la=Ud(910,512,"cool"),to=new gt({color:"#8f999f",metalness:.4,roughness:.45});{let i=n=>{let s=new Vi;for(let r=1;r<n.length;r++)s.add(new Yn(et(n[r-1][0],n[r-1][1],bt-2),et(n[r][0],n[r][1],bt-2)));ze.add(new ve(new yi(s,n.length*4,4.5,8,!1),to))};i([[890,528],[890,610]]),i([[930,528],[930,600]]);let e=new ve(new An(9,16,12),to);e.position.copy(et(890,612,bt-2)),ze.add(e);let t=new ve(new qr(10,18,3),to);t.position.copy(et(930,612,bt-2)),t.rotation.x=Math.PI/2,ze.add(t),Cn("WATER IN",852,640,11),Cn("WATER OUT",976,640,11)}var J1=new Se("#2a95cf"),$1=new Se("#8f999f"),j1=new Se("#2f6f9e"),Q1=new Se("#7b868c"),Cm=null;function eM(i){i!==Cm&&(Cm=i,la.face.map=i?la.texOn:la.texOff,la.face.needsUpdate=!0,la.side.color.copy(i?j1:Q1),to.color.copy(i?J1:$1),to.emissive.set(i?"#0d4d73":"#000000"),to.emissiveIntensity=i?.5:0)}var e0=new Se("#8e9ca3"),_d=e0.clone();{let i=new ut;i.position.copy(et(372,890,wa)),i.position.x-=372,ze.add(i),Gt(i,318,0,328,0,3.5),Gt(i,330,-11,330,11,3.5),Gt(i,330,-11,342,-11,3.5),Gt(i,330,11,342,11,3.5),Gt(i,347,-13,347,13,3.5),Gt(i,352,-13,352,13,3.5),Gt(i,352,0,372,0,3.5)}function Im(i,e,t){let n=document.createElement("canvas");n.width=n.height=512;let s=new En(n);s.colorSpace=At,s.anisotropy=8;let r=29,o=new ve(new wt(r+3,r+3,8,40),new gt({color:"#c9d2d7",metalness:.75,roughness:.3}));o.position.copy(et(i,e,bt)),ze.add(o);let a=new ve(new vi(r,48),new Mt({map:s,toneMapped:!1}));a.rotation.x=-Math.PI/2,a.position.copy(et(i,e,bt+4.2)),a.renderOrder=3,ze.add(a);let l=-1,c=u=>(-225+Math.min(150,Math.max(0,u))/150*270)*Math.PI/180;return u=>{let d=u;if(d===l)return;l=d;let h=n.getContext("2d"),f=256;h.clearRect(0,0,512,512),h.fillStyle="#fbfcfd",h.beginPath(),h.arc(f,f,250,0,7),h.fill(),h.lineWidth=12,h.strokeStyle="#26323a",h.stroke();for(let[m,p,y]of[[0,40,"#2f7fd0"],[40,70,"#f08a24"],[70,150,"#d8322b"]])h.beginPath(),h.arc(f,f,205,c(m),c(p)),h.lineWidth=26,h.strokeStyle=y,h.stroke();h.strokeStyle="#26323a",h.fillStyle="#26323a",h.textAlign="center",h.textBaseline="middle";for(let m=0;m<=150;m+=10){let p=c(m),y=m%50===0,_=y?165:180;h.lineWidth=y?7:4,h.beginPath(),h.moveTo(f+218*Math.cos(p),f+218*Math.sin(p)),h.lineTo(f+_*Math.cos(p),f+_*Math.sin(p)),h.stroke(),y&&(h.font="bold 38px Arial",h.fillText(m,f+132*Math.cos(p),f+132*Math.sin(p)))}let g=u<40?"#2f7fd0":u<=70?"#e07b14":"#d8322b";h.font="bold 40px Arial",h.fillStyle="#4a5a64",h.fillText(t,f,f-70),h.font="bold 66px Arial",h.fillStyle=g,h.fillText(Math.round(u)+"\xB0C",f,f+118);let x=c(u);h.strokeStyle="#c8261c",h.lineWidth=12,h.lineCap="round",h.beginPath(),h.moveTo(f-40*Math.cos(x),f-40*Math.sin(x)),h.lineTo(f+190*Math.cos(x),f+190*Math.sin(x)),h.stroke(),h.fillStyle="#26323a",h.beginPath(),h.arc(f,f,22,0,7),h.fill(),s.needsUpdate=!0}}var Pm=[Im(632,690,"B1"),Im(694,690,"B2")];sr([[580,585],[580,690],[612,690]]);sr([[652,690],[674,690]]);sr([[714,690],[745,690],[745,585]]);sr([[845,512],[845,345],[877,345]]);sr([[917,345],[950,345],[950,512]]);var tM=Z1(897,345,"V");sr([[1e3,1108],[1e3,1155]]);Od(1e3,1155);[[580,585],[745,585],[845,512],[950,512]].forEach(([i,e])=>Od(i,e));Fd(755,440);Fd(770,585);Fd(990,512);K1(1595,1020);function nM(i,e){let t=new ut;t.position.copy(et(i,e-22,bt+10)),ze.add(t),t.add(new ve(new lt(2.5,3,12),qt.dark));for(let n of[-6,-11]){let s=new ve(new lt(14,3,2.5),qt.dark);s.position.z=n,t.add(s)}}[[445,440],[455,585],[728,440],[740,585],[1468,450],[1498,450],[1563,450]].forEach(([i,e])=>nM(i,e));for(let i of[-5,5]){let e=new ve(new wt(17,17,3,20),qt.dark);e.rotation.x=Math.PI/2,e.position.copy(et(385,1060+i,bt)),ze.add(e)}{let i=new ut;i.position.copy(et(385,950,bt)),ze.add(i);let e=new ve(new lt(18,3,2.5),qt.dark);e.position.x=-22,i.add(e);let t=new ve(new lt(2.5,3,10),qt.dark);t.position.x=-31,i.add(t)}for(let i of[-6,0,6]){let e=new ve(new Un(15,2,8,24),qt.dark);e.position.copy(et(385,842+i,bt)),ze.add(e)}{let i=new ve(new xs(new li([new re(-13,-10),new re(13,-10),new re(0,14)])),new Mt({color:"#5d6b72"}));i.rotation.x=-Math.PI/2,i.position.copy(et(270,630,bt+18)),ze.add(i)}jm(1645,450,"r");jm(1690,790,"l");ho(1665,450,1,0,"toCompt");ui(1720,450,"r","clean","toCompt");ui(1765,790,"l","room","inlet");ho(1712,790,1,0,"inlet",!0,!1);ui(680,750,"l","room","qgRoom",1);ui(365,345,"l","room","draught",1);ui(360,1345,"l","dirty","out",2,40);ui(1600,1285,"l","room","pitIn",2,40);Qn="ext";var Yt=20,ga=-32,xa=218,Rs=53,bc=105,Bd=535;for(let i of["J5","D1","D2","D3"])fa.add(i);Object.assign(fc,{vmr:24,ver:24,kl:27,aclr:50});He("J5","vmr","aiuQ",[[Rs,Yt],[-440,Yt]],"room");He("aclr","J5","aiuQ",[[Rs,bc],[Rs,Yt]],"room");He("J5","kl","aiuQ",[[Rs,Yt],[Bd,Yt]],"room");He("kl","D1","aiuQ",[[Bd,Yt],[620,Yt]],"room");He("D1","D2","aiuQ",[[620,Yt],[1e3,Yt]],"room");He("D2","D3","aiuQ",[[1e3,Yt],[1380,Yt]],"room");He("D3","ver","aiuQ",[[1380,Yt],[1880,Yt]],"room");for(let[i,e]of[[1,620],[2,1e3],[3,1380]]){He("D"+i,"pitUp"+i,"aiuQ",[[e,Yt],[e,Yt+52]],"room");let t=new ut;t.position.copy(et(e,Yt-42,wa)),t.rotation.y=Math.PI,ze.add(t),Gt(t,0,18,0,-14,4),Gt(t,0,-16,-9,-4,4),Gt(t,0,-16,9,-4,4)}ln("vmr",-440,Yt,!1,"M/R valve","top");ln("ver",1880,Yt,!1,"E/R valve","top");Zm("kl",Bd,Yt,"Klinket",["KLINKET"]);Ud(Rs,bc,"cool");uo("aiu",ga,xa,122,"Air Induction Unit blower",Pd("ext",([i,e,t],[n,s,r])=>{He("aiu","aclr","aiuQ",[[i,e,t],[n,s,r],[Rs,s,r],[Rs,bc]],"room"),ui(ga-55,xa,"r","room","aiuQ",1),pc[pc.length-1].glide=!0}));Cn("M/R",-440,Yt+44,17);Cn("E/R",120,Yt-40,17);Cn("E/R",1880,Yt+44,17);Cn("ENGINE ROOM",85,1100,18);Cn("AIR INDUCTION UNIT",ga-106,xa-73,15);Cn("COOLER 806 4C",Rs-120,bc,15);ho(ga+12,xa,-1,0,"aiuQ",!0,!1);Qn=null;Cn("BATTERY PIT",1e3,1180,18);Cn("III rd COMPARTMENT",1e3,1500,14);Qn="ext";for(let i of["K1","K2","XJ","LJ","T6"])fa.add(i);Object.assign(fc,{v124:24,v125:24,v126:20,v128:24,v129:24,vexA:24,vexB:24});var Ti=360,tr=250,Bn=620,kn=880,Mc=700;He("v58","K1",i=>i.m3+i.exq,[[196,Ti],[40,Ti]],"dirty");He("K1","vexA","exq",[[40,Ti],[-20,Ti]],"dirty");He("vexA","exb","exq",[[-20,Ti],[-110,Ti]],"dirty");He("vexB","XJ","exq",[[-205,tr],[-260,tr]],"dirty");He("XJ","out3",Ps,[[-260,tr],[-260,185],[-320,185]],"dirty");He("K1","v128","m3",[[40,Ti],[40,Mc]],"dirty");He("v128","K2","m3",[[40,Mc],[40,kn]],"dirty");He("co2","v129","co2",[[184,kn],[120,kn]],"room");He("v129","K2","co2",[[120,kn],[40,kn]],"room");He("K2","std",i=>i.m3+i.co2,[[40,kn],[-60,kn]],"dirty");He("T6","LJ","m3",[[-160,Bn],[-260,Bn]],"dirty");He("T6","v126","ex",[[-160,Bn],[-160,Bn+95]],"dirty");He("LJ","v124","none",[[-260,Bn],[-325,Bn]],"dirty");He("LJ","v125","m3",[[-260,Bn],[-260,430]],"dirty");He("v125","XJ","m3",[[-260,430],[-260,tr]],"dirty");ln("vexA",-20,Ti,!1,"Exhaust blower inlet valve","bottom");ln("vexB",-205,tr,!1,"Exhaust blower outlet valve","top");ln("v129",120,kn,!1,"Valve 129 (CO\u2082 unit)","top");ln("v128",40,Mc,!0,"Valve 128","right");ln("v125",-260,430,!0,"Valve 125","left");ln("v124",-325,Bn,!1,"Valve 124","top");ln("v126",-160,Bn+95,!0,"Valve 126","right");uo("exb",-110,Ti,140,"Exhaust Blower",Pd("ext",([i,e,t],[n,s,r])=>{He("exb","vexB","exq",[[i,e,t],[i,tr,r],[-205,tr]],"dirty")}),!0);uo("std",-60,kn,140,"Standard Blower 127",Pd("ext",([i,e,t],[n,s,r])=>{He("std","T6","m3",[[i,e,t],[i,Bn,r],[-160,Bn]],"dirty")}),!0);ho(-322,185,-1,-.18,Ps);ui(-345,185,"l","dirty",Ps,1);ui(235,kn,"l","room","co2",1);{let i=new ut;i.position.copy(et(-260,215,wa)),ze.add(i),Gt(i,0,12,0,-14,3.5),Gt(i,0,-16,-8,-5,3.5),Gt(i,0,-16,8,-5,3.5)}Cn("FROM CARBON",118,760,12);Cn("DIOXIDE AIR",118,776,12);Cn("PURIFICATION UNIT",118,792,12);{let i=[et(-370,52,2),et(192,52,2),et(192,1130,2),et(-370,1130,2),et(-370,52,2)],e=new Hi(new _t().setFromPoints(i),new Jo({color:"#1d2327",dashSize:14,gapSize:9}));e.computeLineDistances(),ze.add(e)}Qn="base";He("v58","overboard","draught",[[196,360],[60,360]],"dirty");ho(60,360,-1,0,"draught");ui(30,360,"l","dirty","draught",1);Qn=null;var kd=()=>({running:!1,open:{v58:!1,v123:!1,v122:!1,v134:!1,v109:!1,v110:!1,v114:!1,v117:!1,vin:!1,vmr:!1,ver:!1,kl:!1,v124:!1,v125:!1,v126:!1,v128:!1,v129:!1,vexA:!1,vexB:!1},flap:{a:!1,b:!1,g:!1},on:{b1:!1,b2:!1,bg:!1,aiu:!1,std:!1,exb:!1},set:{b1:1,b2:1,bg:1,aiu:1,std:1,exb:1},burn:{a:!1,b:!1},pit:{h2:0,Ta:$t.ambient,Tb:$t.ambient,Tcool:$t.ambient,after:0,burnt:0}}),U=kd(),yt=yd({open:U.open,flap:U.flap,speed:{b1:0,b2:0,bg:0}}),oo=i=>i.type==="valve"?U.open[i.key]:i.type==="flap"?U.flap[i.key]:i.type==="blower"?U.on[i.key]:Cs&&U.burn[i.key],iM=i=>i.type==="blower"?U.on[i.key]?"RUNNING":"STOPPED":i.type==="burner"?oo(i)?"ON":"OFF":oo(i)?"OPEN":"CLOSED",bd=i=>i in U.open?U.open[i]:i==="fa"?U.flap.a:i==="fb"?U.flap.b:i==="fg"?U.flap.g:i in U.on?U.on[i]:!0;function Lm(i,e){if(i.outlet===void 0){let t=null,n=140;for(let s of an){if(an.some(a=>a.from===s.to))continue;let r=s.path.getPoint(1),o=Math.hypot(r.x-e.x,r.z-e.z);o<n&&(n=o,t=s)}i.outlet=t}return!i.outlet||i.outlet.fill===1}var t0=()=>U.running?["pitOut","compt","vent","co2","aiu"]:[];function sM(){let i=new Set(t0());for(let r of an)r.reached=!1;for(let r=!0;r;){r=!1;for(let o of an)!o.reached&&i.has(o.from)&&bd(o.from)&&(o.reached=!0,r=!0,i.add(o.to))}let e=new Set,t=new Set,n=r=>r in U.open||r in U.on||r==="fa"||r==="fb"||r==="fg";for(let r=!0;r;){r=!1;for(let o of an)o.reached&&(!e.has(o)&&(n(o.from)||an.some(a=>a.to===o.from&&e.has(a)))&&(e.add(o),r=!0),!t.has(o)&&(e.has(o)||n(o.to)&&bd(o.to)||an.some(a=>a.from===o.to&&a.reached&&!n(o.to)&&t.has(a)&&!e.has(a))||an.some(a=>a.from===o.to&&a.reached&&n(a.to)&&bd(a.to)))&&(t.add(o),r=!0))}let s=ke?["pitOut>J","J>v123","J>H","H>v122","H>v134"]:[];for(let r of an)!t.has(r)&&!s.includes(r.from+">"+r.to)&&(r.reached=!1)}{let i=document.createElement("style");i.textContent=`#vent-warning,#h2-alarm{position:absolute;left:50%;transform:translateX(-50%);z-index:20;padding:10px 18px;border-radius:10px;font:700 15px/1.3 system-ui;box-shadow:0 6px 24px #0008;pointer-events:none;transition:opacity .3s;max-width:90%;text-align:center;background:#1d2224ee}
#vent-warning{top:18px;border:1.5px solid #e74c3c;color:#ff5a4d;opacity:0}#vent-warning.info{border-color:#22b45a;color:#bff5cf}
#h2-alarm{bottom:14px;border:1.5px solid #ffb020;color:#ffd27a;display:none!important}   /* client: H\u2082 warning banner removed */#h2-alarm.red{border-color:#ff4a3d;color:#ff8c84}`,document.head.append(i)}for(let i of Ct.values()){let e=document.createElement("button");e.className="part-button",e.setAttribute("aria-label",i.title),e.dataset.part=i.id,e.addEventListener("click",()=>Gd(i.id)),co.append(e),i.button=e}var Es=document.createElement("div");Es.id="vent-warning";Es.setAttribute("role","alert");sn.append(Es);var Js=document.createElement("div");Js.id="h2-alarm";Js.setAttribute("role","status");sn.append(Js);var Dm=0;function jn(i,e=!1){Es.textContent=i,Es.className=e?"info":"",Es.style.opacity="1",clearTimeout(Dm),Dm=setTimeout(()=>{Es.style.opacity="0"},e?2200:4e3)}var Ts=i=>jn(i),Zi=document.createElement("div");Zi.id="lock-warning";Zi.setAttribute("role","alert");Zi.hidden=!0;sn.append(Zi);{let i=document.createElement("style");i.textContent=`#lock-warning{position:absolute;left:50%;top:clamp(14px,2.2%,40px);transform:translateX(-50%);z-index:30;display:flex;align-items:center;gap:.8em;width:max-content;max-width:min(92%,46em);padding:.8em 1.2em;border-radius:14px;background:#fff;border:2px solid #d3281f;border-left-width:10px;color:#7d130d;font:700 clamp(15px,calc(1.25cqw),calc(24px*var(--ui,1)))/1.35 Arial,sans-serif;box-shadow:0 12px 34px #7d130d40;animation:lockIn .25s ease-out;pointer-events:none}
#lock-warning[hidden]{display:none}#lock-warning b{display:block;font-size:1.1em;color:#d3281f}#lock-warning i{font-style:normal;font-size:1.9em;line-height:1}
.fan-options button.locked{color:#8a95a3;background:#eceff3;border-style:dashed}.fan-options button.locked::after{content:' \u{1F512}';font-size:.85em}
@keyframes lockIn{from{opacity:0;transform:translate(-50%,-14px)}}`,document.head.append(i)}var Ed=0,rr=()=>{clearTimeout(Ed),Zi.hidden=!0},zd=!1;function Hd(i,e){zd&&(Zi.innerHTML="<i>\u26A0</i><span><b>"+i+"</b>"+e+"</span>",Zi.hidden=!0,Zi.offsetWidth,Zi.hidden=!1,clearTimeout(Ed),Ed=setTimeout(rr,6e3))}var n0=()=>U.running?ke?[1,2,5].includes(ke)&&hi[ke].steps.every(([i,e])=>/^Crack 114/.test(i)||e()):yt.qa+yt.qb>0:!1,Vd=()=>!U.on.b1&&!U.on.b2||!n0(),Nm={v58:"58",v123:"123",v122:"122",v134:"134",v109:"109",v110:"110",v114:"114",v117:"117",vin:"118"};function rM(i){let e=U.open,t=U.flap,n=[];return i==="aiu"||i==="std"||i==="exb"?n:i==="bg"?(!e.v134&&!t.g&&n.push("134 or the galley flap"),n):(e.v122||n.push("122"),!t.a&&!t.b&&n.push("a FLAP 103"),i==="b1"&&!e.v109&&n.push("109"),i==="b2"&&!e.v110&&n.push("110"),!e.v114&&!e.v117&&n.push("114 or 117"),n)}function oM(i){let e=U.open,t=U.flap,n=U.on,s=n.b1||n.b2,r=i.key;if(i.type==="valve"){if(r==="v109"&&n.b1)return"Stop Blower 1 before closing 109.";if(r==="v110"&&n.b2)return"Stop Blower 2 before closing 110.";if(r==="v122"&&s)return"Stop the running blower before closing 122.";if(r==="v134"&&n.bg&&!t.g)return"Stop the galley blower before closing 134."}else if(i.type==="flap"){if((r==="a"||r==="b")&&s&&!(r==="a"?t.b:t.a))return"Stop the blowers before closing the last FLAP 103.";if(r==="g"&&n.bg&&!e.v134)return"Stop the galley blower before closing its flap."}return""}var ao={};function Gd(i){let e=performance.now();if(i!=="v114"&&i!=="v117"&&e-(ao[i]??-1e9)<450)return;ao[i]=e;let t=Ct.get(i);if(!U.running){Ts("\u26A0 Circuit is OFF \u2014 choose a mode or press Start first.");return}if(i==="v114"&&U.open.v114&&!Ji){Ji=!0,t.wheelTarget=(t.openAngle+t.closedAngle)/2,lo(),jn("Valve 114 \xB7 CRACKED OPEN",!0);return}if(i==="v126"){let s=!nr;nr=s,U.open.v126=s,t.wheelTarget=s?(t.openAngle+t.closedAngle)/2:t.closedAngle,jn("Valve 126 \xB7 "+(s?"CRACKED OPEN":"CLOSED"),!0),setTimeout(()=>zm(i,!s),0);return}if((i==="fa"||i==="fb")&&U.flap[t.key]&&ke!==4){jn("103 stays open \u2014 it opens automatically"+(ke?" in Mode "+ke:" with Start"),!0);return}let n=oo(t);if(t.type==="valve"||t.type==="flap"){let s=t.type==="valve"?U.open:U.flap;if(s[t.key]){let r=oM(t);if(r){Ts("\u26A0 "+r);return}}if(s[t.key]=!s[t.key],i==="v114"&&(Ji=!1),i==="v122"&&ke===4){U.flap.a=U.flap.b=U.open.v122;for(let r of["fa","fb"])Ct.get(r).bladeTarget=U.open.v122?0:Math.PI/2}(i==="v114"||i==="v117")&&lo(),t.wheel&&(t.wheelTarget=s[t.key]?t.openAngle:t.closedAngle),t.blade&&(t.bladeTarget=s[t.key]?0:Math.PI/2)}else if(t.type==="blower"){if(!U.on[t.key]&&!ke){let s=rM(t.key);if(s.length){Ts("\u26A0 "+t.title+" cannot start \u2014 open "+s.join(", ")+" first.");return}}if(U.on[t.key]=!U.on[t.key],(i==="b1"||i==="b2")&&rr(),ke===4&&Fn(),(i==="b1"||i==="b2"||ke===3&&s0().includes(i))&&(U.on[i]&&(Qs=!0),Fn()),U.on[i]&&ke===3&&(i==="aiu"||i==="exb")){let s=i==="aiu"?U.open.kl?[]:["the KLINKET at the top"]:[["v123","123"],["v58","the Exhaust Klinket 58"],["vexA","the exhaust blower inlet valve"],["vexB","the exhaust blower outlet valve"]].filter(r=>!U.open[r[0]]).map(r=>r[1]);if(s.length){Ts("\u26A0 "+(i==="aiu"?"Supply blower":"Exhaust blower")+" is running \u2014 open "+s.join(", ")+" to let the air through.");return}}U.on[t.key]&&t.key!=="bg"&&ke!==4&&!U.open.vin&&!U.open.v117&&setTimeout(()=>U.on[t.key]&&!U.open.vin&&!U.open.v117&&Ts("\u26A0 118 is closed \u2014 the pit cannot draw fresh air."),1500)}else t.type==="burner"&&(U.burn[t.key]=!U.burn[t.key],Fn());jn(t.title+" \xB7 "+iM(t),!0),setTimeout(()=>zm(i,n),0)}var no=(i,e,t)=>dm({title:e,flow:t,speed:()=>Ct.get(i).speed,running:()=>U.on[i],setPoint:()=>U.set[i],setSpeed:n=>{U.set[i]=n},toggle:()=>{let n=U.on[i];return ao[i]=-1e9,Gd(i),U.on[i]===n?Es.textContent:""}}),Sa=[["b1",1398,470,()=>no("b1","Blower 1",()=>yt.q1)],["b2",1398,715,()=>no("b2","Blower 2",()=>yt.q2)],["bg",705,925,()=>no("bg","Galley blower",()=>yt.qg)],["cellsL",760,1350,()=>Bu({side:"port",pressure:.145,title:"Battery cell \xB7 left bank (pit air out)"})],["cellsR",1550,1350,()=>Bu({side:"stbd",pressure:.145,title:"Battery cell \xB7 right bank (fresh air in)"})]].map(([i,e,t,n])=>{let s=document.createElement("button");return s.className="vinfo",s.setAttribute("aria-label",i+" details"),s.innerHTML="<span>i</span>",s.addEventListener("click",n),co.append(s),{id:i,x:e,y:t,button:s}});{let i=document.createElement("style");i.textContent=`.vinfo{position:absolute;transform:translate(-50%,-50%);width:clamp(28px,calc(var(--k,1)*56px),calc(84px*var(--ui,1)));height:clamp(28px,calc(var(--k,1)*56px),calc(84px*var(--ui,1)));border:0;background:transparent;pointer-events:auto;padding:0;cursor:pointer}
.vinfo span{display:block;margin:auto;width:clamp(14px,calc(var(--k,1)*32px),calc(52px*var(--ui,1)));height:clamp(14px,calc(var(--k,1)*32px),calc(52px*var(--ui,1)));box-sizing:border-box;border-radius:50%;border:clamp(1px,calc(var(--k,1)*2.5px),calc(3px*var(--ui,1))) solid #1f3a33;color:#1f3a33;font:700 clamp(9px,calc(var(--k,1)*20px),calc(32px*var(--ui,1)))/1 Georgia,serif;display:grid;place-items:center;text-align:center;background:#ffffffd9}`,document.head.append(i)}var va=document.querySelector("#start"),aM=document.querySelector("#reset");function Wd(){for(let i of an)i.fill=i.show=0;for(let i of Nd)i.level=0;ua=0,Qs=$s=Si=!1,rr();for(let i in U.open)U.open[i]=!1;for(let i in U.flap)U.flap[i]=!1;for(let i in U.on)U.on[i]=!1;for(let i in U.burn)U.burn[i]=!1;for(let i of Ct.values())i.wheel&&(i.wheelTarget=i.closedAngle),i.blade&&(i.bladeTarget=Math.PI/2)}function wc(){va.innerHTML=U.running?"<span>\u2161</span> Pause":"<span>\u25B6</span> Start",va.setAttribute("aria-pressed",String(U.running))}va.addEventListener("click",()=>{if(U.running=!U.running,!U.running)Wd(),ke=0,Ji=nr=!1;else{U.flap.a=U.flap.b=!0;for(let i of["fa","fb"])Ct.get(i).bladeTarget=0}wc(),Fn()});aM?.addEventListener("click",()=>{U.running=!1,ke=0,Ji=nr=!1,Wd(),Object.assign(U.pit,kd().pit),wc(),Fn(),jn("Circuit reset \u2014 all valves closed, H\u2082 cleared.",!0)});wc();{let i=document.createElement("style");i.textContent=`
.port-no{position:absolute;transform:translate(-50%,-50%);pointer-events:none;font:700 clamp(7px,calc(var(--k,1)*22px),calc(36px*var(--ui,1)))/1 Arial,sans-serif;color:#fff;background:#1d4f6e;border:2px solid #fff;border-radius:.5em;padding:.18em .42em;box-shadow:0 .15em .5em #0b2a3d55;white-space:nowrap;z-index:3}
.port-no.dim{background:#6b8494}
.vcard{position:absolute;font-family:Arial,sans-serif;color:#173f57;background:linear-gradient(180deg,#ffffffee,#eef5faee);border:1.5px solid #9dbcd2;border-radius:1em;box-shadow:0 .5em 1.6em #12405e26;pointer-events:auto;z-index:4}
.vcard.vent-pressure{transform:translate(-50%,-100%);animation:none;pointer-events:none;text-align:center;
 font-size:clamp(6px,calc(var(--k,1)*17px),calc(24px*var(--ui,1)));width:11.5em;padding:.55em .3em .7em;border-top:.32em solid #1f7fbf}
.vent-pressure h3{margin:0;font-size:.93em;letter-spacing:.1em}
.vent-pressure svg{display:block;width:8em;margin:.1em auto -.7em}
.vent-pressure output{font:bold 1.85em/1 Arial;font-variant-numeric:tabular-nums}
.vent-pressure small{font-size:1em;margin-left:.2em;font-weight:700}
.modes h3{margin:0 0 .35em;font-size:.8em;letter-spacing:.14em;color:#3c6680}
#circuit{container-type:inline-size}
body.vent-compact .zoom-ctl{bottom:136px;right:10px}
@media(max-height:490px){body.vent-compact .zoom-ctl{flex-direction:row;align-items:center;bottom:126px;gap:3px}
 body.vent-compact .zoom-ctl button{width:36px;height:36px}}
.vent-controls{position:absolute;z-index:5;left:clamp(8px,1.5cqw,calc(36px*var(--ui,1)));top:50%;transform:translateY(-50%);width:clamp(184px,16cqw,calc(272px*var(--ui,1)));display:grid;gap:clamp(8px,2vh,calc(24px*var(--ui,1)));font:600 clamp(14px,1.1cqw,calc(21px*var(--ui,1)))/1.2 Arial,sans-serif;color:#102e58;max-height:96%;overflow:auto;touch-action:pan-y}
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
.vent-controls[hidden]{display:none}
.fan-options:not([hidden]){display:flex;gap:5px;margin-top:4px}
.fan-options button{justify-content:center;text-align:center;border:1px solid #b5cae0;background:#f3f7fd;font-size:.9em;padding:4px}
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

.modes{transform:translate(-50%,-50%);font-size:clamp(7px,calc(var(--k,1)*14px),calc(26px*var(--ui,1)));width:27em;padding:.8em 1em 1em}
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
.tap-tip{position:absolute;transform:translate(-50%,-100%);pointer-events:none;z-index:6;font:700 clamp(10px,calc(var(--k,1)*15px),calc(28px*var(--ui,1)))/1.25 Arial,sans-serif;background:#1f7fbf;color:#fff;padding:.45em .75em;border-radius:.7em;box-shadow:0 .4em 1.2em #0b2a3d55;max-width:16em;text-align:center;animation:tipBob 1.2s ease-in-out infinite}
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


.mode-bar{position:absolute;transform:translate(-50%,-50%) scale(.94);width:clamp(200px,12.5vw,calc(300px*var(--ui,1)));display:flex;flex-direction:column;align-items:stretch;gap:clamp(8px,.6vw,calc(14px*var(--ui,1)));padding:clamp(12px,.9vw,calc(20px*var(--ui,1)));box-sizing:border-box;background:linear-gradient(180deg,#ffffffee,#f1f7fbee);border:1px solid #c9d8e2;border-radius:clamp(14px,1vw,calc(24px*var(--ui,1)));box-shadow:0 12px 34px #12405e2b;backdrop-filter:blur(4px);z-index:15;font-family:Arial,sans-serif;opacity:0;pointer-events:none;transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
.mode-bar.show{opacity:1;pointer-events:auto;transform:translate(-50%,-50%) scale(1)}
@keyframes mbIn{from{opacity:0;translate:-14px 0}to{opacity:1;translate:0 0}}@keyframes mbGlow{0%,100%{box-shadow:0 4px 14px #1d4f6e44}50%{box-shadow:0 0 0 5px #1d4f6e22,0 6px 18px #1d4f6e55}}@keyframes mbPop{0%{scale:1}40%{scale:1.22}100%{scale:1}}
.mode-bar.show button{animation:mbIn .45s cubic-bezier(.2,.8,.2,1) both}.mode-bar.show button:nth-child(2){animation-delay:.06s}.mode-bar.show button:nth-child(3){animation-delay:.12s}.mode-bar.show button:nth-child(4){animation-delay:.18s}.mode-bar.show button:nth-child(5){animation-delay:.24s}
.mode-bar .ml{font:700 clamp(11px,.72vw,calc(19px*var(--ui,1)))/1.3 Arial;letter-spacing:.16em;color:#4a7088;text-align:center}
.mode-bar .seg{display:flex;flex-direction:column;gap:clamp(4px,.35vw,calc(9px*var(--ui,1)))}
.mode-bar button{display:flex;align-items:center;gap:clamp(6px,.5vw,calc(12px*var(--ui,1)));min-height:clamp(42px,2.9vw,calc(72px*var(--ui,1)));padding:0 clamp(8px,.7vw,calc(18px*var(--ui,1)));border:0;border-radius:clamp(9px,.7vw,calc(16px*var(--ui,1)));background:transparent;color:#1d4f6e;cursor:pointer;text-align:left;transition:background .2s,color .2s,transform .12s}
.mode-bar button b{flex:0 0 auto;display:grid;place-items:center;width:clamp(24px,1.7vw,calc(40px*var(--ui,1)));height:clamp(24px,1.7vw,calc(40px*var(--ui,1)));border-radius:50%;background:#e3edf4;color:#1d4f6e;font:700 clamp(12px,.85vw,calc(20px*var(--ui,1)))/1 Arial;transition:background .2s,color .2s}
.mode-bar button span{display:flex;flex-direction:column;font:700 clamp(13px,.9vw,calc(22px*var(--ui,1)))/1.15 Arial;white-space:nowrap}
.mode-bar button small{font:400 clamp(11px,.72vw,calc(17px*var(--ui,1)))/1.2 Arial;color:#5a7586;margin-top:2px}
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
.vcard{animation:fadeUp .7s cubic-bezier(.2,.8,.2,1) both}.modes{animation-delay:.3s}
.modes li.now{animation:stepIn .45s cubic-bezier(.2,.8,.2,1)}
.modes:has(.msg.ok){animation:okGlow 2.2s ease-in-out infinite}.modes:has(.msg.bad){animation:badPulse 1.2s ease-in-out infinite}
.port-no{animation:fadeUp .6s cubic-bezier(.2,.8,.2,1) both}
.vinfo span{transition:transform .12s,background .2s}.vinfo:active span{transform:scale(.92)}
#start[aria-pressed="false"]{animation:startPulse 2.2s ease-out infinite}
@media(prefers-reduced-motion:reduce){.vcard,.port-no,.modes li.now,.modes,#start{animation:none!important}}
@media(max-width:700px){.modes{display:none}}`,document.head.append(i)}var Ad=[];function fo(i,e,t){co.append(i);let n={el:i,x:e,y:t};return Ad.push(n),n}{let i=document.createElement("style");i.textContent=".nametag{position:absolute;transform:translate(-50%,-50%);pointer-events:none;white-space:nowrap;font:700 clamp(8px,calc(var(--k,1)*17px),calc(24px*var(--ui,1)))/1.15 Arial,sans-serif;color:#123a52;background:#ffffffee;border:1px solid #cfdde7;border-left:.28em solid #1f7fbf;border-radius:.55em;padding:.25em .6em .3em;box-shadow:0 .25em .7em #12405e22;z-index:3}",document.head.append(i);for(let[e,t,n,s]of[["Blower 1",1300,505],["Blower 2",1300,750],["Galley blower",650,955],["H\u2082 burner 1",660,372],["H\u2082 burner 2",670,518],["Cooler",898,438],["Filter",318,760],["Supply blower",272,192,"ext m3-only"],["Exhaust blower",-110,Ti+78,"ext"],["Standard blower 127",-90,kn+84,"ext"]]){let r=document.createElement("div");r.className="nametag"+(s?" "+s:" main"),r.textContent=e,fo(r,t,n)}}var ya=[["v58","58",196,398],["fa","103",490,398],["fb","103",490,628],["v109","109",1140,378],["v110","110",1150,708],["v114","114",1580,408],["v117","117",1500,960],["vin","118",1688,950],["v122","122",440,1055],["v123","123",222,1e3],["v134","134",575,1045],["fg","Galley flap",605,785],[null,"101",340,936],["v124","124",-325,Bn-45],["v125","125",-305,430],["v126","126",-112,Bn+95],["v128","128",88,Mc],["v129","129",120,kn-48]];for(let[i,e,t,n]of ya){let s=document.createElement("div");s.className="port-no",s.textContent=e,fo(s,t,n).port=i,["v114","v117","vin"].includes(i)&&(s.style.pointerEvents="auto",s.style.cursor="pointer",s.onclick=()=>Ct.get(i).button.click())}{let i=[...document.querySelectorAll(".port-no")].find(t=>t.textContent==="Galley flap"),e=Ct.get("fg")?.button;if(i&&e){i.classList.add("hover-only");let t=0,n=r=>{clearTimeout(t),i.classList.toggle("peek",r)};e.addEventListener("pointerenter",r=>{r.pointerType==="mouse"&&n(!0)}),e.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&n(!1)}),addEventListener("pointermove",r=>{r.pointerType==="mouse"&&r.target!==e&&i.classList.contains("peek")&&n(!1)},{passive:!0}),e.addEventListener("pointerup",r=>{r.pointerType!=="mouse"&&(n(!0),t=setTimeout(()=>n(!1),2500))});let s=document.createElement("style");s.textContent="#circuit .port-no.hover-only{visibility:hidden;opacity:0!important;transition:opacity .2s,visibility .2s}#circuit .port-no.hover-only.peek{visibility:visible;opacity:1!important}",document.head.append(s)}}var cc=Sc(),wi=0,Cs=!1,lM="Off",ke=0,Qs=!1,Si=!1,$s=!1;function cM(i,e){return`<div class="fan-options" id="${i}" role="group" aria-label="${e}" hidden>
    <button type="button" data-fan="b1">Blower 1</button>
    <button type="button" data-fan="b2">Blower 2</button>
  </div>`}var i0=()=>ke===3?[["std","Blower 127"],["aiu","Supply blower"],["exb","Exhaust blower"]]:[["b1","Blower 1"],["b2","Blower 2"]],s0=()=>i0().map(i=>i[0]),Um="";function hM(){let i=ke===4;document.body.classList.contains("vent-m4")!==i&&(document.body.classList.toggle("vent-m4",i),pa.firstChild.data=i?"Standard blower":"Blowers",setTimeout(mo,0));let e=s0().join();e!==Um&&(Um=e,mc.innerHTML=i0().map(([t,n])=>'<button type="button" data-fan="'+t+'">'+n+"</button>").join(""))}var On=document.createElement("div");On.className="vent-controls";On.setAttribute("role","group");On.setAttribute("aria-label","Ventilation controls");On.innerHTML=`
  <section><button type="button" role="switch" data-switch="blowers" aria-controls="blower-options">Blowers<span></span></button>
    ${cM("blower-options","Blower controls")}
  </section>
  <section class="burners" hidden><button type="button" role="switch" data-switch="burners">Burners<span></span></button></section>
  <section><button type="button" role="switch" data-switch="cooler">Cooler<span></span></button></section>
  <section class="interlock"><button type="button" role="switch" data-switch="interlock">Interlocking switch<span></span></button></section>`;sn.append(On);var pa=On.querySelector("[role=switch]"),ha=On.querySelector("[data-switch=burners]"),hc=On.querySelector("[data-switch=cooler]"),uc=On.querySelector("[data-switch=interlock]"),mc=On.querySelector(".fan-options"),Ta=document.createElement("div");Ta.className="vcard vent-pressure";var uM=Array.from({length:13},(i,e)=>`<line transform="rotate(${-135+22.5*e} 60 60)" x1="60" y1="12" x2="60" y2="${e%3?16:21}" stroke-width="${e%3?1.5:2.5}"/>`).join("");Ta.innerHTML=`<h3>PIT VACUUM</h3>
<svg viewBox="0 0 120 120" aria-hidden="true">
  <circle cx="60" cy="60" r="57" fill="#f7fafc" stroke="#9db6c8" stroke-width="2"/>
  <path d="M23.23 96.77 A52 52 0 1 1 96.77 96.77" stroke="#2c87cf" stroke-width="6" fill="none"/>
  <g stroke="#24506b">${uM}</g>
  <g text-anchor="middle" fill="#24506b" font-size="12" font-weight="bold">
    <text x="37" y="87">0</text><text x="60" y="34">50</text><text x="83" y="87">100</text>
  </g>
  <line class="needle" x1="60" y1="60" x2="60" y2="17" stroke="#173f57" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="60" cy="60" r="5" fill="#173f57"/>
</svg><output aria-live="off" aria-label="Simulated pit vacuum in millimetres">0</output><small>mm</small>`;fo(Ta,1e3,1110);var dM=Ta.querySelector("output"),fM=Ta.querySelector(".needle"),ua=0,Om="";function pM(){let i=U.open,e=U.on,t=o=>o.filter(Boolean).length/o.length,n=[...Object.values(i),...Object.values(e)].filter(Boolean).length,s=Math.min(.8,Math.max(0,n-(ke===3?2:0))/10);if(!hi?.[ke])return s;if(n0())return 1;let r=t(hi[ke].steps.map(o=>o[1]()).slice(ke===4?0:1));return ke===3?Math.max(s,r,t([i.v58,i.vexA,i.vexB,i.kl,e.aiu,e.exb])):ke===4?Math.max(s,r,t([i.vin,i.v123,i.v58,i.v128,i.v125,e.std])):Math.max(s,r)}function r0(i){let e=U.running?(ke===3?42:ke===4?7.5:50)*.003*pM():0,t=e>ua?md:gd;ua+=(e-ua)*(1-Math.exp(-i/t));let n=Math.min(100,ua/.3*100),s=ke===4?(Math.round(n*10)/10).toFixed(1):n.toFixed(0);Om!==s&&(dM.value=Om=s,fM.setAttribute("transform",`rotate(${-135+n/100*270} 60 60)`))}var o0=()=>U.burn.a||U.burn.b,io=()=>U.running?wi:0;function Xd(i){let e=U.on.b1||U.on.b2,t=yt.qa+yt.qb>0,n=!Vd()&&(U.burn.a&&(yt.qa>0||e)||U.burn.b&&(yt.qb>0||e)),s=cc.cooling,r=jd(cc,{running:U.running,air:t?an.some(o=>(o.from==="h1"||o.from==="h2")&&o.fill>0):e&&n,armed:n,water:Si},i);Cs=r.heating,r.cutoff?jn("\u{1F525} Burner reached 70 \xB0C \u2014 switched OFF. Switch the Cooler ON to bring it down.",!0):s&&!cc.cooling&&n&&jn("\u{1F525} Burner back at 40 \xB0C \u2014 switched ON automatically",!0),lM=r.state,mM(),wi!==r.temperature&&(wi=r.temperature)}var Fm="";function mM(){let i=o0(),e=[ke,U.running,i].join();e!==Fm&&(Fm=e,ha.closest("section").hidden=![1,2,5].includes(ke),ha.disabled=!U.running,ha.setAttribute("aria-checked",String(i)),ha.querySelector("span").textContent=i?"ON":"OFF")}ha.onclick=()=>{U.burn.a=U.burn.b=!o0(),Fn(),rr(),jn("Burners \xB7 "+(U.burn.a?"ON":"OFF"),!0)};uc.onclick=()=>{$s=!$s,$s&&(U.burn.a=U.burn.b=!0),rr(),Xd(0),Fn(),$s&&Vd()&&Hd("Interlocking is ON","The burners stay OFF until a blower is running. Start a blower.")};hc.onclick=()=>{Si=!Si,Fn(),jn(Si?"Cooler ON \u2014 water flows through it, the burner temperature comes down":"Cooler OFF \u2014 no water in it, the burner temperature goes up",!0)};{let i=document.createElement("style");i.textContent=`body .vent-controls section[hidden],body.vent-m3 .vent-controls .interlock,body.vent-m4 .vent-controls section:not(:first-child){display:none}body:is(.vent-m3,.vent-m4):not(.vent-compact) .vent-controls{top:auto;bottom:clamp(14px,2.4vh,calc(30px*var(--ui,1)));transform:none;gap:6px}body.vent-m3:not(.vent-compact) .vent-controls section{padding:3px 5px}.nametag.ext{display:none}body.vent-ext .nametag.ext{display:block}body.vent-ext:not(.vent-m3) .nametag.m3-only{display:none}
body.vent-ext.vent-compact .nametag.main,body.vent-ext.vent-compact .vinfo.main{display:none!important}`,document.head.append(i)}window.__pipes=()=>an.map(i=>[i.from,i.to,i.reached,+i.fill.toFixed(2)]);var Bm=0;function Fn(){r0(0),Xd(0),pa.disabled=!U.running;let i=ke===4?U.on.std:Qs;pa.setAttribute("aria-checked",String(i)),pa.querySelector("span").textContent=i?"ON":"OFF",hc.disabled=!U.running,hc.setAttribute("aria-checked",String(Si)),hc.querySelector("span").textContent=Si?"ON":"OFF",uc.disabled=!U.running,uc.setAttribute("aria-checked",String($s)),uc.querySelector("span").textContent=$s?"ON":"OFF",hM(),mc.hidden=!Qs||ke===4;for(let e of mc.children)e.setAttribute("aria-pressed",String(U.on[e.dataset.fan]))}pa.onclick=()=>{if(ke===4){ao.std=-1/0,Ct.get("std").button.click(),Fn();let i=[["vin","118"],["v123","123"],["v58","the Exhaust Klinket 58"],["v128","128"],["v125","125"]].filter(e=>!U.open[e[0]]).map(e=>e[1]);U.on.std&&i.length?Hd("Standard blower is running","Open "+i.join(", ")+" to let the air through."):rr();return}if(Qs=!Qs,!Qs)for(let i of["b1","b2","std","exb","aiu"])U.on[i]&&(ao[i]=-1/0,Gd(i));Fn()};mc.addEventListener("click",i=>{let e=i.target.dataset?.fan;e&&(ao[e]=-1/0,Ct.get(e).button.click())});Fn();var gM=[{h:46,core:"#eaf7ff",mid:"#3c9bff",bed:["#0b1626","#12304e"],led:"#46a8ff",word:"COOL"},{h:112,core:"#fff3c4",mid:"#ff9418",bed:["#1d0f05","#5a2a08"],led:"#ffa12a",word:"WARM"},{h:168,core:"#fff7d6",mid:"#ff3216",bed:["#260704","#7a1608"],led:"#ff4a32",word:"HOT"},{h:0,core:"#000000",mid:"#3a3f42",bed:["#0d0f10","#1a1d1f"],led:"#ff4a32",word:"OFF"}],xM=(()=>{let i=document.createElement("canvas");i.width=640,i.height=460;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,640,460);t.addColorStop(0,"#c9d0d4"),t.addColorStop(.5,"#9ea8ae"),t.addColorStop(1,"#7d878d"),e.fillStyle=t,e.fillRect(0,0,640,460);for(let n=0;n<900;n++){let s=Math.random()*460;e.strokeStyle=`rgba(${Math.random()<.5?"255,255,255":"40,48,52"},${.03+Math.random()*.05})`,e.lineWidth=1,e.beginPath(),e.moveTo(Math.random()*120,s),e.lineTo(520+Math.random()*120,s+(Math.random()-.5)*2),e.stroke()}return i})();function vM(i,e){let t=U.burn[i.key]&&Cs,n=t?wi<40?0:1:3,s=gM[n],r=performance.now(),o=t?1:0;i.mat.color.set("#59646a"),i.mat.emissive.set(s.mid),i.mat.emissiveIntensity=[0,.12,.28,0][n]*o,i.glow.material.color.set(s.mid),i.glow.material.opacity=[.05,.22,.42,0][n]*o*(.85+.15*Math.sin(r/160));let a=i.face;if(!a||r-(a.at||0)<70)return;a.at=r;let l=a.c.getContext("2d"),c=a.c.width,u=a.c.height,d=r/1e3,h=(T,I,M,w,P)=>{l.beginPath(),l.moveTo(T+P,I),l.arcTo(T+M,I,T+M,I+w,P),l.arcTo(T+M,I+w,T,I+w,P),l.arcTo(T,I+w,T,I,P),l.arcTo(T,I,T+M,I,P),l.closePath()};l.clearRect(0,0,c,u),l.save(),h(4,4,c-8,u-8,26),l.clip(),l.drawImage(xM,0,0,c,u),l.restore(),h(4,4,c-8,u-8,26),l.lineWidth=8,l.strokeStyle="#3e474c",l.stroke();for(let[T,I]of[[34,34],[c-34,34],[34,u-34],[c-34,u-34]]){let M=l.createRadialGradient(T-4,I-4,2,T,I,15);M.addColorStop(0,"#eef2f4"),M.addColorStop(1,"#5d676d"),l.fillStyle=M,l.beginPath();for(let w=0;w<6;w++){let P=w*Math.PI/3;l.lineTo(T+14*Math.cos(P),I+14*Math.sin(P))}l.closePath(),l.fill(),l.strokeStyle="#3e474c",l.lineWidth=2,l.stroke()}l.fillStyle="#2f383d",l.font="bold 26px Arial",l.textAlign="left",l.textBaseline="middle",l.fillText(i.label,66,36);let f=62,g=60,x=c-124,m=250;l.save(),h(f,g,x,m,18),l.clip();let p=l.createLinearGradient(0,g,0,g+m);p.addColorStop(0,s.bed[0]),p.addColorStop(1,s.bed[1]),l.fillStyle=p,l.fillRect(f,g,x,m),l.strokeStyle=n===1||n===2?"rgba(255,170,90,.18)":"rgba(120,170,230,.16)",l.lineWidth=2;for(let T=0,I=g+10;I<g+m;T++,I+=22)for(let M=f+(T%2?13:0);M<f+x;M+=26){l.beginPath();for(let w=0;w<6;w++){let P=Math.PI/6+w*Math.PI/3;l.lineTo(M+13*Math.cos(P),I+13*Math.sin(P))}l.closePath(),l.stroke()}if(n===1||n===2){let T=l.createRadialGradient(c/2,g+m,10,c/2,g+m,x*.7);T.addColorStop(0,n===2?"rgba(255,90,30,.55)":"rgba(255,150,40,.35)"),T.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=T,l.fillRect(f,g,x,m)}l.globalCompositeOperation="lighter";for(let T=0;T<7;T++){let I=f+42+T*(x-84)/6,M=g+m-22,w=.8+.14*Math.sin(d*9+T*1.7)+.08*Math.sin(d*23+T),P=s.h*w*o,J=16+s.h*.1,G=Math.sin(d*5+T*2.1)*J*.25,Z=l.createLinearGradient(0,M,0,M-P);Z.addColorStop(0,s.core),Z.addColorStop(.35,s.mid),Z.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=Z,l.globalAlpha=.9,l.beginPath(),l.moveTo(I-J,M),l.bezierCurveTo(I-J,M-P*.45,I-J*.2+G,M-P*.7,I+G*1.6,M-P),l.bezierCurveTo(I+J*.2+G,M-P*.7,I+J,M-P*.45,I+J,M),l.closePath(),l.fill(),l.globalAlpha=1,l.fillStyle="#3a3f42",l.fillRect(I-9,M-2,18,10)}l.globalCompositeOperation="source-over",l.restore();let y=l.createLinearGradient(f,g,f+x,g+m);y.addColorStop(0,"rgba(255,255,255,.22)"),y.addColorStop(.35,"rgba(255,255,255,0)"),y.addColorStop(.6,"rgba(255,255,255,.07)"),y.addColorStop(1,"rgba(255,255,255,0)"),h(f,g,x,m,18),l.fillStyle=y,l.fill(),l.lineWidth=10,l.strokeStyle="#2a3236",l.stroke();let _=c/2-150,v=328,R=300,A=104;h(_,v,R,A,12),l.fillStyle="#0b0f11",l.fill(),l.lineWidth=5,l.strokeStyle="#2a3236",l.stroke(),l.textAlign="center",l.fillStyle=s.led,l.shadowColor=s.led,l.shadowBlur=18,l.font='bold 74px "Courier New", monospace',l.fillText(io(i.key)+"\xB0C",c/2-18,v+A/2+4),l.shadowBlur=0,l.font="bold 22px Arial",l.fillText(s.word,_+R-40,v+24),a.tex.needsUpdate=!0}function oc(i,e,t){let n=document.createElement("div");n.className="vinfo-card",n.setAttribute("role","dialog"),n.setAttribute("aria-label",i);let s=()=>"<div><h2>"+i+"</h2><p>"+e+"</p><dl>"+t().map(([a,l])=>"<dt>"+a+"</dt><dd>"+l+"</dd>").join("")+'</dl><button type="button">Close</button></div>';n.innerHTML=s(),document.body.append(n);let r=setInterval(()=>{let a=n.querySelector("dl");a&&(a.outerHTML="<dl>"+t().map(([l,c])=>"<dt>"+l+"</dt><dd>"+c+"</dd>").join("")+"</dl>")},400),o=()=>{clearInterval(r),n.remove()};n.addEventListener("click",a=>{(a.target===n||a.target.tagName==="BUTTON")&&o()})}var km=i=>i<40?"Blue \xB7 below 40 \xB0C":i<=70?"Orange \xB7 40\u201370 \xB0C":"Red \xB7 above 70 \xB0C",yM=[["h1",752,380,()=>oc("H\u2082 burner 1","Catalytic hydrogen burner. Pit air passes through it after FLAP 103 and the hydrogen given off by the batteries is recombined with oxygen, which heats the air.",()=>[["Temperature",io("a")+" \xB0C"],["Colour",Cs&&U.burn.a&&wi>0?km(wi):"Off"],["Air through it",Math.round(yt.qa)+" m\xB3/h"],["Flap 103",U.flap.a?"OPEN":"CLOSED"]])],["h2",582,545,()=>oc("H\u2082 burner 2","Second catalytic hydrogen burner, in parallel with burner 1 behind its own FLAP 103.",()=>[["Temperature",io("b")+" \xB0C"],["Colour",Cs&&U.burn.b&&wi>0?km(wi):"Off"],["Air through it",Math.round(yt.qb)+" m\xB3/h"],["Flap 103",U.flap.b?"OPEN":"CLOSED"]])],["clr",960,470,()=>oc("Cooler","Air cooler after the burners. It takes the heat added by the burners back out before the air reaches blowers 1 and 2 (valves 109 / 110).",()=>[["Air through it",Math.round(yt.qm)+" m\xB3/h"],["Cooler",Si?"ON":"OFF"],["Outlet temperature",Math.round(Si?U.pit.Tcool:Math.max(U.pit.Tcool,wi))+" \xB0C"],["Air velocity (V)",yt.velocity.toFixed(1)+" m/s"]])],["flt",440,720,()=>oc("Filter","Filter on the suction line after valve 122. It cleans the pit air before the H\u2082 burners.",()=>[["Valve 122",U.open.v122?"OPEN":"CLOSED"],["Air through it",Math.round(yt.qm)+" m\xB3/h"]])]].map(([i,e,t,n])=>{let s=document.createElement("button");return s.className="vinfo",s.setAttribute("aria-label",i+" details"),s.innerHTML="<span>i</span>",s.addEventListener("click",n),co.append(s),{id:i,x:e,y:t,button:s}});Sa.push(...yM);for(let i of Sa)i.id.startsWith("cells")||i.button.classList.add("main");var _M=new Set(["exb","std","aiu"]);Sa.push(...[["exb",-50,305,()=>no("exb","Exhaust Blower",()=>yt.exq)],["std",-60,kn+108,()=>no("std","Standard Blower 127",()=>yt.m3)],["aiu",ga+105,xa+48,()=>no("aiu","Air Induction Unit blower",()=>yt.aiuQ)]].map(([i,e,t,n])=>{let s=document.createElement("button");return s.className="vinfo",s.setAttribute("aria-label",i+" details"),s.innerHTML="<span>i</span>",s.addEventListener("click",n),co.append(s),{id:i,x:e,y:t,button:s}}));var Ji=!1,nr=!1,bM="",MM=()=>U.open.v109&&U.on.b1||U.open.v110&&U.on.b2,Md=[["Open 103 (done when the mode is chosen)",()=>U.flap.a||U.flap.b,["fa","fb"]],["Open 109 (for Blower 1) or 110 (for Blower 2)",()=>U.open.v109||U.open.v110,["v109","v110"]],["Run the matching blower \u2014 109 \u2192 Blower 1, 110 \u2192 Blower 2",MM,()=>U.open.v109?["b1"]:U.open.v110?["b2"]:["b1","b2"]],["Open 114",()=>U.open.v114,["v114"]],["Open 117",()=>U.open.v117,["v117"]],["Open 122",()=>U.open.v122,["v122"]],["Crack 114 open \u2014 tap 114 again",()=>Ji,["v114"]]],wM=[["Open 118, 123 and 103 (done when the mode is chosen)",()=>U.open.vin&&U.open.v123&&(U.flap.a||U.flap.b),()=>U.open.vin?U.open.v123?["fa","fb"]:["v123"]:["vin"]],["Open the Klinket 58",()=>U.open.v58,["v58"]],["Open the exhaust blower inlet valve",()=>U.open.vexA,["vexA"]],["Open the exhaust blower outlet valve",()=>U.open.vexB,["vexB"]],["Open the Klinket",()=>U.open.kl,["kl"]],["Start the Supply Blower",()=>U.on.aiu,["aiu"]],["Start the Exhaust Blower",()=>U.on.exb,["exb"]]],SM=[["Open 118",()=>U.open.vin,["vin"]],["Open 123",()=>U.open.v123,["v123"]],["Open the Klinket 58",()=>U.open.v58,["v58"]],["Open 128",()=>U.open.v128,["v128"]],["Open 125",()=>U.open.v125,["v125"]],["Start the Standard Blower 127",()=>U.on.std,["std"]]],hi={3:{name:"Supply & exhaust",title:"Mode 3 \xB7 Ventilation of battery by supply and exhaust blower",steps:wM},4:{name:"Standard blower",title:"Mode 4 \xB7 Ventilation of battery by standard blower",steps:SM,note:"In the tubes, 250 litres per minute. At the outlet, 50 litres per minute"},1:{name:"Closed cycle",title:"Mode 1 \xB7 Ventilation of battery (closed cycle)",steps:Md},2:{name:"Into compt",title:"Mode 2 \xB7 Ventilation of battery into compartment",steps:[...Md,["Open 118 \u2014 air from outside",()=>U.open.vin,["vin"]]]},5:{name:"Mixed Regime",title:"Mode 5 \xB7 Ventilation of battery during urgent dive (Mixed Regime)",steps:[...Md,["Open 134",()=>U.open.v134,["v134"]],["Start the galley blower",()=>U.on.bg,["bg"]]]}};function so(){let i=hi[ke]?.steps||[],e=0;for(;e<i.length&&i[e][1]();)e++;return{st:i,i:e}}var Rd=!1;function TM(){Wd(),Object.assign(cc,Sc()),wi=0,Cs=!1,Object.assign(U.pit,kd().pit);for(let i of Ct.values())i.type==="blower"&&(i.speed=0);for(let i in U.set)U.set[i]=1}function Ea(i){if(ke=i,Ji=nr=!1,bM=Cd="",TM(),U.running=!0,wc(),Fn(),i!==4){U.flap.a=U.flap.b=!0;for(let e of["fa","fb"])Ct.get(e).bladeTarget=0}if(i===3)for(let e of["vin","v123"]){U.open[e]=!0;let t=[...Ct.values()].find(n=>n.type==="valve"&&n.key===e);t?.wheel&&(t.wheelTarget=t.openAngle)}jn(hi[i].title+(i===4?" \u2014 all ports closed":" \u2014 103 opened, all other ports closed"),!0),qd(),lo(),Rd||window.dispatchEvent(new Event("ins-new-session")),document.querySelectorAll(".port-no").forEach((e,t)=>{(ya[t][0]==="fa"||ya[t][0]==="fb")&&(e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash"))})}var Ki=document.createElement("div");Ki.className="vcard modes";Ki.setAttribute("role","region");Ki.setAttribute("aria-label","Ventilation modes");fo(Ki,1180,905);var ca=[];function qd(){let{st:i,i:e}=so(),t=hi[ke];Ki.style.display=t?"":"none";let n=(a,l,c)=>'<button type="button" data-m="'+a+'"'+(ke==a?' class="on"':"")+(c?' disabled title="Comes with the engine-room section"':"")+">Mode "+a+"<small>"+l+"</small></button>",s="<h3>BATTERY VENTILATION SYSTEMS"+(t?" \xB7 MODE "+ke:"")+"</h3>";if(!U.running)s+='<div class="hint">Press \u25B6 Start, then choose a mode (1\u20135) at the top of the screen.</div>';else if(!t)s+='<div class="hint">Choose a mode at the top of the screen: Mode 1, 2, 3, 4 or 5.</div>';else{s+='<div class="hint">'+t.title+'</div><div class="cur">'+(e<i.length?"<b>Step "+(e+1)+" / "+i.length+"</b> "+i[e][0]:"")+'</div><div class="dots">'+i.map((l,c)=>'<i class="'+(c<e?"d":c===e?"n":"")+'"></i>').join("")+"</div>";let a=ir();s+=a?zd?'<div class="msg bad">\u26A0 '+a+"</div>":"":e>=i.length?'<div class="msg ok">\u2713 '+t.title.split(" \xB7 ")[1]+" \u2014 complete"+(t.note?"<br>"+t.note:"")+"</div>":""}s!==Ki._html&&(Ki._html=s,Ki.innerHTML=s,Ki.querySelectorAll("[data-m]").forEach(a=>a.onclick=()=>Ea(+a.dataset.m)));let r=t&&e<i.length?typeof i[e][2]=="function"?i[e][2]():i[e][2]:[];for(let a of Ct.values())a.button.classList.toggle("next",r.includes(a.id));let o=t&&e<i.length?i[e][0].replace(/ \(done.*\)/,""):"";r.forEach((a,l)=>{let c=ca[l];c||(c=ca[l]=document.createElement("div"),c.className="tap-tip",co.append(c),c._a=fo(c,0,0));let u=Ct.get(a),d=l>0;c.classList.toggle("below",d),c._a.x=u.x,c._a.y=d?u.y+u.size*.55+48:u.y-u.size*.55-30;let h="<b>\u{1F446} TAP HERE</b><span>"+o+"</span>";c.innerHTML!==h&&(c.innerHTML=h),c.style.display=""});for(let a=r.length;a<ca.length;a++)ca[a].style.display="none";for(let a of ca)if(a.style.display!=="none"){let[l,c]=Ks(a._a.x,a._a.y,80);a.style.left=l+"px",a.style.top=c+"px"}}function ir(){return ke?U.on.b1&&U.on.b2?"Both blowers running \u2014 operate a single blower (1 or 2).":U.open.v109&&U.on.b2&&!U.open.v110?"Wrong process: 109 is open but Blower 2 is running \u2014 109 goes with Blower 1.":U.open.v110&&U.on.b1&&!U.open.v109?"Wrong process: 110 is open but Blower 1 is running \u2014 110 goes with Blower 2.":U.open.v109&&U.open.v110?"Open only one of 109 / 110 for the single running blower.":"":""}var Cd="";function EM(){let i=ir();i!==Cd&&(Cd=i,i?Hd("Wrong process",i.replace(/^Wrong process: /,"").replace(/^./,e=>e.toUpperCase())):rr())}function zm(i,e){if([1,2,5].includes(ke)&&EM(),!ke)return;let{st:t,i:n}=so();if(n>=t.length){let o=ir();o&&Ts("\u26A0 "+o);return}let s=typeof t[n][2]=="function"?t[n][2]():t[n][2],r=ir();r?Ts("\u26A0 "+r):!e&&!s.includes(i)&&!t.slice(0,n).some(o=>(typeof o[2]=="function"?o[2]():o[2]).includes(i))&&Ts("\u26A0 Wrong step \u2014 next: "+t[n][0])}var AM={3:["fa","fb","vin","v123","v58","vexA","vexB","kl"],4:["vin","v123","v58","v128","v125"],1:["fa","fb","v109","v110","v114","v117","v122"],2:["fa","fb","v109","v110","v114","v117","v122","vin"],5:["fa","fb","v109","v110","v114","v117","v122","v134"]},Is=document.createElement("div");Is.className="mode-bar";Is.setAttribute("role","toolbar");Is.setAttribute("aria-label","Ventilation mode");Is.innerHTML='<div class="ml">VENTILATION<br>MODE</div><div class="seg">'+[[1,"Closed cycle"],[2,"Into compartment"],[3,"Supply & exhaust"],[4,"Standard blower"],[5,"Mixed Regime"]].map(([i,e])=>'<button type="button" data-m="'+i+'"'+(hi[i]?"":' class="soon"')+"><b>"+i+"</b><span>Mode "+i+"<small>"+e+"</small></span></button>").join("")+"</div>";var Id={normal:[-40,775],ext:[2085,820]},Hm=fo(Is,...Id.normal);Is.querySelectorAll("button").forEach(i=>i.onclick=()=>{let e=+i.dataset.m;if(!hi[e]){jn("Mode "+e+" will be added with the engine-room section.",!0);return}Ea(e)});function a0(i){ba=i,document.body.classList.toggle("vent-ext",i),[Hm.x,Hm.y]=i?Id.ext:Id.normal,Ma.visible=i,gc.visible=!i;for(let e of Ct.values())e.tag==="ext"&&e.button&&(e.button.style.display=i?"":"none");for(let e of Sa)_M.has(e.id)&&(e.button.style.display=i?"":"none");document.querySelectorAll(".port-no").forEach((e,t)=>{let n=ya[t][0];Ct.get(n)?.tag==="ext"&&(e.style.display=i?"":"none")}),mo()}var po=document.createElement("label");po.className="mode-select";po.innerHTML='<span>MODE</span><select aria-label="Ventilation mode"><option value="">Select mode\u2026</option>'+[[1,"Closed cycle"],[2,"Into compartment"],[3,"Supply & exhaust"],[4,"Standard blower"],[5,"Mixed Regime"]].map(([i,e])=>'<option value="'+i+'">Mode '+i+" \xB7 "+e+"</option>").join("")+"</select>";document.querySelector("header .top-actions")?.prepend(po);var er=po.querySelector("select");er.addEventListener("change",()=>{er.value&&Ea(+er.value)});{let i=document.createElement("style");i.textContent=`
.mode-bar{display:none!important}
.vcard.modes{display:none!important}
.tap-tip{display:none!important}
.mode-select{display:flex;align-items:center;gap:10px;margin-right:6px;font:700 13px Arial,sans-serif;letter-spacing:.14em;color:#4a7088}
.mode-select select{-webkit-appearance:none;appearance:none;min-height:52px;min-width:clamp(210px,14vw,calc(320px*var(--ui,1)));padding:0 44px 0 16px;border-radius:12px;border:2px solid #1d4f6e;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' stroke='%231d4f6e' stroke-width='2.4' fill='none'/%3E%3C/svg%3E") no-repeat right 16px center;color:#1d4f6e;font:700 clamp(14px,.95vw,calc(22px*var(--ui,1))) Arial,sans-serif;letter-spacing:0;cursor:pointer;box-shadow:0 4px 14px #12405e1f;transition:border-color .2s,box-shadow .2s}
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
.port-no.use{background:#ffffffec!important;scale:1.06;border-left-color:#1f7fbf!important;color:#0f4566!important;box-shadow:0 0 0 .18em #1f7fbf55,0 .2em .6em #12405e22}`,document.head.append(i)}function lo(){er.value!==String(ke||"")&&(er.value=ke?String(ke):""),po.classList.toggle("on",!!ke),document.body.classList.toggle("vent-m3",ke===3),(ke===3||ke===4)!==ba&&a0(ke===3||ke===4),Is.classList.toggle("show",U.running),Is.querySelectorAll("button").forEach(e=>e.classList.toggle("on",+e.dataset.m===ke));let i=AM[ke]||null;document.querySelectorAll(".port-no").forEach((e,t)=>{let[n,s]=ya[t],r=n&&Ct.get(n),o=!!(r&&U.running&&oo(r)),a=o&&(n==="v114"&&Ji||n==="v126"&&nr);(n==="v114"||n==="v117"||n==="vin")&&r.button.setAttribute("aria-pressed",a?"mixed":String(o)),e.classList.toggle("use",!!i&&i.includes(n)),e.classList.toggle("dim",!!i&&!i.includes(n)),e.classList.toggle("is-open",o&&!a),e.classList.toggle("is-crack",a);let l=s+(a?"<em>CRACKED</em>":o?"<em>OPEN</em>":"");e.innerHTML!==l&&(e.innerHTML=l)})}setInterval(()=>{qd(),lo()},250);qd();lo();var wd=new C;function Ks(i,e,t=bt){return wd.copy(et(i,e,t)).project(vn),[(wd.x+1)/2*$i.clientWidth,(1-wd.y)/2*$i.clientHeight]}var As=1,Mi={l:0,r:0,t:0,b:0},l0=()=>sn.clientWidth>740&&!ba&&!On.hidden?On.offsetWidth+On.offsetLeft+10:0,c0=()=>{let i=document.querySelector(".zoom-ctl");if(sn.clientWidth<=740||!i)return 0;let e=sn.getBoundingClientRect(),t=i.getBoundingClientRect(),n=t.width&&t.left>e.left&&t.left<e.right?e.right-t.left+6:0,s=ba&&document.querySelector("#cherry-bubble")?.getBoundingClientRect();return s&&s.width&&s.bottom>e.top+8&&(n=Math.max(n,e.right-s.left)),n};function _a(){let i=$i.clientWidth,e=$i.clientHeight;if(!i||!e)return;yn.getPixelRatio()!==Sd()&&yn.setPixelRatio(Sd()),yn.setSize(i,e);let[t,n,s,r]=ba?[2400*Rn,1650,-275*Rn,-64]:[1910*Rn,1300,-50*Rn,111];document.body.classList.toggle("vent-compact",sn.clientWidth<=740);let o=l0(),a=c0(),l=(i-o-a)/e;t+=Mi.l+Mi.r,n+=Mi.t+Mi.b,s+=(Mi.r-Mi.l)/2,r+=(Mi.b-Mi.t)/2;let c,u;l>t/n?(u=n/2,c=u*l):(c=t/2,u=c/l);let d=o*u/e,h=a*u/e;c+=d+h,s+=h-d;let f=c,g=u;c/=hn.z,u/=hn.z,hn.px=Math.max(-f*(1-1/hn.z),Math.min(f*(1-1/hn.z),hn.px)),hn.py=Math.max(-g*(1-1/hn.z),Math.min(g*(1-1/hn.z),hn.py)),Object.assign(vn,{left:s+hn.px-c,right:s+hn.px+c,top:-(r+hn.py)+u,bottom:-(r+hn.py)-u}),vn.updateProjectionMatrix(),Xm.fit(),As=e/(2*u);let x=Math.max(0,(44-(Ct.get("vin").x-Ct.get("v117").x)*Rn*As)/2);for(let m of Ct.values()){let[p,y]=Ks(m.x,m.y),_=Math.max(44,m.size*As),v=p+(m.id==="v117"?-x:m.id==="vin"?x:0);Object.assign(m.button.style,{left:v+"px",top:y+"px",width:_+"px",height:_+"px",minWidth:"44px",minHeight:"44px"})}for(let m of Sa){let[p,y]=Ks(m.x,m.y,80);Object.assign(m.button.style,{left:p+"px",top:y+"px"})}for(let m of Ad){let[p,y]=Ks(m.x,m.y,80);Object.assign(m.el.style,{left:p+"px",top:y+"px"})}for(let m of Ad){let p=m.port&&Ct.get(m.port);if(!p)continue;let y=m.x-p.x,_=m.y-p.y,v=p.size/2+16,R=Math.abs(y)>=Math.abs(_),A=Math.min(Math.abs(y),Math.abs(_))>.6*Math.max(Math.abs(y),Math.abs(_)),T=Math.sign(y||1),I=Math.sign(_||1);if(A){let[P,J]=Ks(p.x+T*(p.size*.35+10)/Rn,p.y+I*(p.size/2+10),80);Object.assign(m.el.style,{left:P+"px",top:J+"px",transform:"translate("+(T>0?"0":"-100%")+","+(I>0?"0":"-100%")+")"});continue}let[M,w]=R?Ks(p.x+T*v/Rn,p.y,80):Ks(p.x,p.y+I*v,80);Object.assign(m.el.style,{left:M+"px",top:w+"px",transform:R?y>=0?"translate(0,-50%)":"translate(-100%,-50%)":_>=0?"translate(-50%,0)":"translate(-50%,-100%)"})}sn.style.setProperty("--k",String(As)),h0()}function h0(){let i=document.querySelector("#cherry-bubble"),e=document.querySelector(".mode-select")?.getBoundingClientRect();if(!i||!e)return;let t=Math.max(0,...[...document.querySelectorAll("header a, header button, header img, .header-title")].map(o=>o.getBoundingClientRect()).filter(o=>o.width&&o.left<e.left-60).map(o=>o.right)),n=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui"))||1,s=142*n+28,r=innerWidth>740&&e.width&&e.left-t>=s;i.style.right=r?innerWidth-e.left+14+"px":"",i.style.top=r?e.top+e.height/2-26*n+"px":""}a0(!1);function mo(){RM(),Yd()}function RM(){if(Mi={l:0,r:0,t:0,b:0},_a(),!(hn&&hn.z>1.001))for(let i=0;i<2;i++){let e=sn.getBoundingClientRect(),t={l:0,r:0,t:0,b:0},n=14;for(let r of sn.querySelectorAll("#labels > *")){if(r.offsetParent===null)continue;let o=r.getBoundingClientRect();o.width&&(t.l=Math.max(t.l,e.left+n+l0()-o.left),t.r=Math.max(t.r,o.right-(e.right-n-c0())),t.t=Math.max(t.t,e.top+n-o.top),t.b=Math.max(t.b,o.bottom-(e.bottom-n)))}if(t.l+t.r+t.t+t.b<1)break;let s=1/As;for(let r of"lrtb")Mi[r]+=t[r]*s*1.05;_a()}}function Yd(){let i=[...sn.querySelectorAll("#labels > .nametag")].filter(l=>l.offsetParent),e=l=>({l:l.left,r:l.right,t:l.top,b:l.bottom}),t=[...sn.querySelectorAll("#labels > .port-no, #labels > .vinfo, #labels > .vcard, .vent-controls")].filter(l=>l.offsetParent&&l.getBoundingClientRect().width).map(l=>e(l.getBoundingClientRect())),n=(l,c,u=3)=>l.l<c.r+u&&c.l<l.r+u&&l.t<c.b+u&&c.t<l.b+u,s=sn.getBoundingClientRect(),r=[];for(let l of i){let c=+l.dataset.dx||0,u=+l.dataset.dy||0,d=l.getBoundingClientRect();if(!d.width)continue;let h={l:d.left-c,r:d.right-c,t:d.top-u,b:d.bottom-u},f=h.b-h.t,g=(y,_)=>{let v={l:h.l+y,r:h.r+y,t:h.t+_,b:h.b+_};return v.l>=s.left+4&&v.r<=s.right-4&&v.t>=s.top+4&&v.b<=s.bottom-4&&!t.some(R=>n(v,R))&&!r.some(R=>n(v,R))},x=g(0,0)?[0,0]:null;for(let y=4;!x&&y<=28;y+=4)for(let[_,v]of[[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(g(_*y,v*y)){x=[_*y,v*y];break}let[m,p]=x||[0,0];(m!==c||p!==u)&&(l.dataset.dx=m,l.dataset.dy=p,l.style.translate=m+"px "+p+"px"),r.push({l:h.l+m,r:h.r+m,t:h.t+p,b:h.b+p})}let o=[...sn.querySelectorAll("#labels > .port-no, #labels > .vcard, .vent-controls")].filter(l=>l.offsetParent&&l.getBoundingClientRect().width).map(l=>e(l.getBoundingClientRect())),a=[...sn.querySelectorAll("#labels > .vinfo")].filter(l=>l.offsetParent);for(let l of a){let c=+l.dataset.dx||0,u=+l.dataset.dy||0,d=l.getBoundingClientRect();if(!d.width)continue;let h={l:d.left-c,r:d.right-c,t:d.top-u,b:d.bottom-u},f=(p,y)=>{let _={l:h.l+p,r:h.r+p,t:h.t+y,b:h.b+y};return!o.some(v=>n(_,v,8))&&!r.some(v=>n(_,v,4))},g=f(0,0)?[0,0]:null;for(let p=4;!g&&p<=260;p+=4)for(let[y,_]of[[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[1,-1],[-1,1],[1,1]])if(f(y*p,_*p)){g=[y*p,_*p];break}let[x,m]=g||[0,0];(x!==c||m!==u)&&(l.dataset.dx=x,l.dataset.dy=m,l.style.marginLeft=x+"px",l.style.marginTop=m+"px"),r.push({l:h.l+x,r:h.r+x,t:h.t+m,b:h.b+m})}}setInterval(()=>{document.hidden||Yd()},400);var Vm=0;new ResizeObserver(mo).observe($i);window.visualViewport?.addEventListener("resize",mo);_a();requestAnimationFrame(mo);setTimeout(mo,1500);new ResizeObserver(h0).observe(po);hn=ef(yn.domElement,{worldPerPx:()=>1/As,apply:_a});var CM=new Se,ac=i=>typeof i=="function"?i(yt):i==="pitIn"?yt.inlet+yt.recirc:i==="out"?yt.out:yt[i]||0,lc=0;function u0(i){Dd||eo();let e=Math.min(.05,Math.max(0,lc?(i-lc)/1e3:.016))*Qr.rate;lc=Math.max(lc,i),Bm+=e;for(let h of Ct.values())if(h.type==="blower"){let f=U.on[h.key]?U.set[h.key]:0,g=f>h.speed?md:gd;h.speed+=(f-h.speed)*(1-Math.exp(-e/g)),!f&&h.speed<.002&&(h.speed=0),h.angle+=h.speed*ra*Math.PI*2*e,h.rotor&&(h.rotor.rotation.x=h.angle)}let t=h=>U.on[h]?Ct.get(h).speed:0;yt=yd({open:U.open,flap:U.flap,speed:{b1:t("b1"),b2:t("b2"),bg:t("bg")}});let n=U.open.v123&&U.open.v58&&U.open.v128&&U.open.v125;yt.m3=U.on.std&&n?250*t("std"):0,yt.ex=yt.m3&&nr?50:0,yt.co2=U.on.std&&U.open.v129?120*t("std"):0,yt.exq=U.on.exb&&U.open.vexA&&U.open.vexB&&U.open.v58&&U.open.v123?200*t("exb"):0,yt.aiuQ=U.on.aiu&&U.open.kl?250*t("aiu"):0,Ji&&U.open.v114&&U.open.v117&&(yt.toCompt=yt.qm*.2,yt.recirc=yt.qm-yt.toCompt),i-Vm>350&&(Vm=i,Yd()),r0(e),Xd(e),eM(U.running&&Si);let s={a:Cs&&U.burn.a,b:Cs&&U.burn.b};fm(U.pit,yt,U.running?e*R1/3600:0,e,U.running,s),U.pit.Ta=io("a"),U.pit.Tb=io("b"),sM();let r=CM.copy(Zs.dirty),o=As*yn.getPixelRatio(),a=e*bm,l=Bm*1e3*bm;$d(an,t0(),a,C1);for(let h of an)W1(h,a,h.reached?ac(h.key):0,h.air==="dirty"?r:Zs[h.air],o,l);G1();let c=.55+.35*Math.sin(l/260);for(let h of pc){if(h.glide){let f=ac(h.key)>1,g=l/2600%1;if(!f){h.g.position.x=h.x0,h.m.opacity=.25;continue}h.g.position.x=h.x0-40+g*70,h.m.opacity=.95*Math.sin(g*Math.PI);continue}h.m.opacity=ac(h.key)>1&&Lm(h,h.g.position)?c:.3}for(let h of Ct.values()){if(h.wheel&&(h.wheel.rotation.y+=(h.wheelTarget-h.wheel.rotation.y)*Math.min(1,e*6)),h.blade&&(h.blade.rotation.y+=(h.bladeTarget-h.blade.rotation.y)*Math.min(1,e*6)),h.type==="burner"){let g=io(h.key),x=Math.min(1,Math.max(0,(g-40)/80));vM(h,e),h.ember.material.opacity=0;let m=Math.min(1,Math.max(0,(x-.08)/.6)),p=i/1e3;for(let y of h.nozzles){let _=.72+.18*Math.sin(p*y.sp+y.ph)+.1*Math.sin(p*y.sp*2.3+y.ph*1.7);y.f.material.opacity=Math.min(1,m*1.4)*(.8+.2*_),y.f.scale.set(12+7*m*_,(12+34*m)*_,1),y.f.position.x=y.x0+Math.sin(p*7+y.ph)*.8}}let f=U.running?(h.type==="burner"?s[h.key]:oo(h))?h.lamp.on||wm:Mm:js;h.lamp.color.lerp(f,Math.min(1,e*8)),h.lamp.ring.material.color.copy(h.lamp.color),h.lamp.glow.material.color.copy(h.lamp.color)}Pm[0](U.pit.Ta),Pm[1](U.pit.Tb),tM(yt.velocity*30),_d.lerp(U.running?U.open.v122?wm:Mm:e0,Math.min(1,e*6)),Rm.face.color.copy(_d),Rm.side.color.copy(_d).multiplyScalar(.7);for(let h of Nd)X1(h,a,h.intake||Lm(h,h.o)?ac(h.key):0);for(let h of P1)h.material.opacity=U.running?Math.min(.75,.08+U.pit.h2/4*.67):0;let u=U.running?.7:0;for(let{b:h,sc:f}of xc)h.update(e,u,o*f);let d=U.pit.h2;U.running&&d>=xd?(Js.style.display="block",Js.className=d>=vd?"red":"",Js.textContent=d>=vd?"\u26A0 H\u2082 DANGER "+d.toFixed(1)+" % \u2014 explosive limit reached, ventilate now":"\u26A0 H\u2082 HIGH "+d.toFixed(1)+" % \u2014 start the battery pit ventilation"):Js.style.display="none";{let h=so();Xm.update(e,U.running,!!ke&&h.i>=h.st.length&&!ir(),U.running&&U.pit.h2>=xd||zd&&!!ir())}yn.render(ze,vn),requestAnimationFrame(u0)}requestAnimationFrame(u0);addEventListener("pagehide",()=>{yn.dispose(),yn.forceContextLoss()});addEventListener("pageshow",i=>{i.persisted&&location.reload()});{let i={1:{name:"Ventilation of battery (closed cycle).",kind:"(Mode-1)"},2:{name:"Ventilation of battery into compartment.",kind:"(Mode-2)"},3:{name:"Ventilation of battery by supply and exhaust blower.",kind:"(Mode-3)"},4:{name:"Ventilation of battery by standard blower.",kind:"(Mode-4)"},5:{name:"Ventilation of battery during urgent dive (Mixed Regime).",kind:"(Mode-5)",urgent:!0}},e=null,t=()=>{e=mm({modes:i,list:!0,onOpen:n=>{e=null,Ea(n),lo()}})};t(),er.addEventListener("change",()=>{er.value?(e?.close(),e=null):e||t()})}{let i={start:"Start switches the ventilation circuit on.",fa:"Flap 103 opens the battery pit to the suction line, so the pit air, with its hydrogen, can be drawn out.",v109:"Valve 109 lines up Blower 1. Only the valve of the blower that runs is opened.",v110:"Valve 110 lines up Blower 2. Only the valve of the blower that runs is opened.",b1:"The blower draws the hydrogen-laden air out of the battery pit. Run only one blower.",b2:"The blower draws the hydrogen-laden air out of the battery pit. Run only one blower.",v122:"Valve 122 leads the pit air to the filter, which cleans it before the H2 burners burn off the hydrogen.",vin:"Valve 118 lets fresh air in from outside.",v134:"In an urgent dive, valve 134 and the galley blower take the battery air away quickly.",bg:"The galley blower helps move the air during an urgent dive.",std:"The Standard Blower draws the air out of the battery pit and sends it overboard.",aiu:"The Supply Blower draws in fresh air and sends it through the cooler and the Klinket into the third compartment.",v128:"Valve 128 leads the pit air to the Standard Blower.",v125:"Valve 125 lets the air from the Standard Blower go overboard.",v123:"Valve 123 lets the pit air out into the exhaust line.",v58:"The Klinket 58 lets the pit air pass into the engine room line.",kl:"The Klinket lets the fresh air from the blower pass into the compartment line.",exb:"The Exhaust Blower draws the air out of the battery pit and sends it overboard.",vexA:"This valve lets the pit air into the Exhaust Blower.",vexB:"This valve lets the air from the Exhaust Blower go overboard."},e=new Map([...Ct.values()].map(n=>[n.button,n.id])),t=n=>typeof n[2]=="function"?n[2]():n[2];_m({circuit:"Circuit 2 \xB7 Battery ventilation systems",get intro(){return ke===3?"This mode draws the air and its hydrogen out of the battery pit with the Exhaust Blower, while the Supply Blower sends in fresh air. Valves 118, 123 and 103 are already open.":ke===4?"This mode draws the air and its hydrogen out of the battery pit with the Standard Blower. The H2 burners are not used in this mode.":"This circuit draws the air out of the battery pit to remove the hydrogen the cells give off, and burns the hydrogen in the H2 burners."},current(){if(!ke)return{text:"Choose a ventilation mode, 1 to 5, from the list on the screen.",ids:[],done:!1,why:"Each mode is a different way of ventilating the battery pit, depending on the boat's situation."};let{st:n,i:s}=so(),r=hi[ke];if(s>=n.length)return{text:r.title.split(" \xB7 ")[1]+" is complete."+(r.note?" "+r.note+".":""),ids:[],done:!0};if(!U.running)return{text:"Press Start to switch the circuit on.",ids:["start"],done:!1,why:i.start};let o=t(n[s]),a=o[0];return{text:"Mode "+ke+" \xB7 Step "+(s+1)+" of "+n.length+" \xB7 "+n[s][0],ids:o,done:!1,why:i[a]||i[{fb:"fa"}[a]]||""}},ahead(){let n=hi[ke];return n?[...n.steps.flatMap(s=>{let r=t(s)[0];return[s[0],i[r]||i[{fb:"fa"}[r]]||""]}),n.title.split(" \xB7 ")[1]+" is complete."+(n.note?" "+n.note+".":"")]:[]},wrong:()=>ir(),whyNot(n){if(!ke)return"";let{st:s,i:r}=so(),o=c=>Nm[c]?"valve "+Nm[c]:{b1:"Blower 1",b2:"Blower 2",fa:"flap 103",fb:"flap 103",bg:"the galley blower",std:"Standard Blower 127",aiu:ke===3?"the Supply Blower":"the Air Induction Unit blower",exb:"the Exhaust Blower",vexA:"the exhaust blower inlet valve",vexB:"the exhaust blower outlet valve",kl:"the Klinket",v58:"the Klinket 58"}[c]||"valve "+c.replace(/^v/,""),a=s.findIndex((c,u)=>u>r&&t(c).includes(n));if(a<0)return s.some(c=>t(c).includes(n))?"":"Not that one. "+o(n)[0].toUpperCase()+o(n).slice(1)+" is not used in Mode "+ke+".";let l=s.slice(r,a).map(c=>[...new Set(t(c).map(o))].join(" or "));return"Not yet. In Mode "+ke+", "+o(n)+(Ct.get(n)?.type==="blower"?" is started after ":" is opened after ")+(l.length>1?l.slice(0,-1).join(", ")+" and "+l[l.length-1]:l[0])+"."},undid(n){let s=Ct.get(n);if(!ke||!s||oo(s))return!1;let{st:r,i:o}=so();return!r.slice(0,o+1).some(a=>t(a).includes(n))},perform(n){n==="start"?U.running||va.click():Ct.get(n)?.button.click(),Vd()||(U.burn.a=U.burn.b=!0,Fn())},async prepare(){let n=ke,s=ke||1,r=document.querySelector('.vm-btn[data-m="'+s+'"]');Rd=!0;try{r?r.click():Ea(s)}finally{Rd=!1}return"I have set up Mode "+s+": "+hi[s].title.split(" \xB7 ")[1]+"."+(n?"":" To see another mode, choose it first.")},idOf:n=>n===va?"start":e.get(n)||null,label:n=>n==="start"?"Start":Ct.get(n)?.title||n,settle:500})}})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */

}