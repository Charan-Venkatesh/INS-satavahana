// Big screens (TVs, 4K, 120-inch walls): scale the interface caps with the screen so labels and panels keep their proportion to the drawing.
const setUi=()=>document.documentElement.style.setProperty('--ui',Math.max(1,Math.min(3,Math.min(innerWidth/1920,innerHeight/1000))).toFixed(3));setUi();addEventListener('resize',setUi);
const status=document.querySelector('#offline-status');
const setStatus=text=>{if(status)status.textContent=text};
const isFile=location.protocol==='file:'||window.BATTERY_PORTABLE===true;
if(isFile){document.body.classList.add('offline-file');setStatus('Offline copy · all 3D assets included');}
else{
 const update=()=>{if(!navigator.onLine)setStatus('Offline · using saved 3D assets')};
 window.addEventListener('offline',update);window.addEventListener('online',()=>setStatus('Online · offline assets remain saved'));
 if('serviceWorker' in navigator&&window.isSecureContext){
  let refreshing=false,touched=false;addEventListener('pointerdown',()=>{touched=true},{once:true,capture:true});   // once in use it never reloads by itself: a new version opens next time
  const hadController=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController&&!refreshing&&!touched){refreshing=true;location.reload()}});
  navigator.serviceWorker.addEventListener('message',event=>{if(event.data?.type==='OFFLINE_READY')setStatus(navigator.onLine?'Ready for offline use on this device':'Offline · using saved 3D assets')});
  const start=()=>navigator.serviceWorker.register('./sw.js').then(async reg=>{const ready=await navigator.serviceWorker.ready;ready.active?.postMessage({type:'CHECK_OFFLINE'});setTimeout(()=>ready.active?.postMessage({type:'WARM'}),4000);   /* client: no latency on opening — cache only after the page has loaded, voice clips later in the background */reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='activated')worker.postMessage({type:'CHECK_OFFLINE'})})})}).catch(()=>setStatus('Use the downloadable copy for offline access'));
  if(document.readyState==='complete')setTimeout(start,1500);else addEventListener('load',()=>setTimeout(start,1500),{once:true});
 }else setStatus('Download the offline copy to use without internet');
}
