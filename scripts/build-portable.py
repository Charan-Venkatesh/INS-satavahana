from pathlib import Path
import argparse,subprocess,base64,re,hashlib,json,mimetypes,zipfile
parser=argparse.ArgumentParser();parser.add_argument('--esbuild',default='esbuild');args=parser.parse_args()
root=Path(__file__).resolve().parents[1];dist=root/'dist';offline=dist/'offline';offline.mkdir(exist_ok=True)
bundle=root/'.openai'/'portable-bundle.js'
subprocess.run([args.esbuild,str(dist/'app.js'),'--bundle','--minify','--format=iife','--platform=browser','--target=es2020','--alias:three='+str(dist/'assets/three.module.js'),'--outfile='+str(bundle)],check=True)
code=bundle.read_text();(dist/'app.bundle.js').write_text(code);bundle_name='app.'+hashlib.sha256(code.encode()).hexdigest()[:12]+'.bundle.js'
for old in dist.glob('app.*.bundle.js'):old.unlink()

# Online pages: a download can get stuck for many seconds while a page opens. After 6 s the page asks again for its code and
# styling (whichever copy arrives first runs, once), and 3D models and lists are asked again after 5 s.
once=lambda c:'if(!window.__insRan){window.__insRan=1;'+c+'\n}'
RETRY='''<script id="ins-retry">(function(){var B="__B__",n=0;function again(){var l=document.querySelector('link[rel=stylesheet][href="style.css"]');if(l&&!l.sheet&&n<5){var c=document.createElement("link");c.rel="stylesheet";c.href="style.css?again="+(n+1);c.onload=function(){if(l.isConnected&&!l.sheet)l.remove()};l.after(c)}if(window.__insRan)return;if(document.querySelector('script[src="'+B+'"]')){var s=document.createElement("script");s.src=B+"?again="+(n+1);document.body.appendChild(s)}if(++n<8)setTimeout(again,6000)}setTimeout(again,6000);
var F=window.fetch;window.fetch=function(u,o){var s=typeof u=="string"?u:u.url||String(u);if(!/assets\\//.test(s)||/\\.m4a/.test(s)||o&&o.signal)return F.apply(window,arguments);return new Promise(function(ok,no){var got=0,open=0,k=0,t=[];function go(){if(got||k>3)return;var m=k++;open++;F.call(window,m?s+(s.indexOf("?")<0?"?":"&")+"again="+m:u,o).then(function(r){if(!got){got=1;t.forEach(clearTimeout);ok(r)}},function(e){open--;if(!got&&!open){if(k>3){got=1;no(e)}else setTimeout(go,500)}})}go();[5000,11000,20000].forEach(function(x){t.push(setTimeout(go,x))})})}})()</script>'''.replace('\\\\','\\')
def with_retry(page,name):
 page=re.sub(r'<script id="ins-retry">.*?</script>','',page,flags=re.S);assert page.count('<link rel="stylesheet" href="style.css">')==1
 return page.replace('<link rel="stylesheet" href="style.css">',RETRY.replace('__B__',name)+'<link rel="stylesheet" href="style.css">')
# Screens 2 (ventilation) and 3 (cooling) are online only: each has its own bundle, linked from the header of every screen.
extra={}
for page in ('ventilation','cooling'):
 vb=root/'.openai'/(page+'-bundle.js')
 subprocess.run([args.esbuild,str(dist/(page+'.js')),'--bundle','--minify','--format=iife','--platform=browser','--target=es2020','--alias:three='+str(dist/'assets/three.module.js'),'--outfile='+str(vb)],check=True)
 vc=once(vb.read_text());vn=page+'.'+hashlib.sha256(vc.encode()).hexdigest()[:12]+'.bundle.js'
 for old in dist.glob(page+'.*.bundle.js'):old.unlink()
 (dist/vn).write_text(vc);extra[page]=vn
 ph=re.sub(r'<script(?: type="module")? src="'+page+r'(?:\.[a-f0-9]+)?(?:\.bundle)?\.js"></script>','<script src="'+vn+'"></script>',(dist/(page+'.html')).read_text());(dist/(page+'.html')).write_text(with_retry(ph,vn))
vname=extra['ventilation']
(dist/bundle_name).write_text(once(code))
html=re.sub(r'<script id="ins-retry">.*?</script>','',(dist/'agitation.html').read_text(),flags=re.S);css=(dist/'style.css').read_text()
paths=sorted(set(re.findall(r'assets/[A-Za-z0-9_.\-/]+',code+html)),key=len,reverse=True)
embedded=[]
for rel in paths:
 path=dist/rel
 if not path.is_file():continue
 mime=mimetypes.guess_type(path.name)[0] or ('model/gltf-binary' if path.suffix=='.glb' else 'application/octet-stream')
 data='data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode()
 code=code.replace(rel,data);html=html.replace(rel,data);embedded.append(rel)
html=re.sub(r'<script type="importmap">.*?</script>','',html,flags=re.S)
html=re.sub(r'<link rel="manifest"[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
code=re.sub(r'</script',r'<\/script',code,flags=re.I)
# Preserve the same narration when the HTML is opened directly from disk.
voice_dir=dist/'assets'/'voice'
voice_index=json.loads((voice_dir/'index.json').read_text())
voice_files={}
for name in sorted(set(voice_index.values())):
  voice_files[name]='data:audio/mp4;base64,'+base64.b64encode((voice_dir/name).read_bytes()).decode()
voice_json=json.dumps(dict(index=voice_index,files=voice_files,credits=(voice_dir/'credits.txt').read_text()),separators=(',',':')).replace('<',r'\u003c')
html=re.sub(r'<script(?: type="module")? src="app(?:\.[a-f0-9]+)?(?:\.bundle)?\.js"></script>',lambda _: '<script>window.BATTERY_PORTABLE=true;window.TRAINER_AUDIO='+voice_json+';</script><script>'+code+'</script>',html)
online=(dist/'agitation.html').read_text();online=re.sub(r'<script type="importmap">.*?</script>','',online,flags=re.S);online=re.sub(r'<script(?: type="module")? src="app(?:\.[a-f0-9]+)?(?:\.bundle)?\.js"></script>','<script src="'+bundle_name+'"></script>',online);(dist/'agitation.html').write_text(with_retry(online,bundle_name))
output=offline/'Battery-Agitation-Offline.html';output.write_text(html)
readme='''BATTERY AGITATION — ONLINE AND OFFLINE

OFFLINE ON A COMPUTER
Open Battery-Agitation-Offline.html in a modern browser. All 3D models, air positions, code, images and reference drawings are embedded. No server, internet connection, installation or sign-in is required for this downloaded file.

PHONES AND TABLETS
Open the public online page once while connected. No sign-in is required. Open Controls and wait for “Ready for offline use on this device”. You can then install/add it to the home screen using your browser's menu and reopen it without internet. Browser storage must remain available; clearing website data removes the offline cache.

ONLINE
https://battery-agitation-touchscreen-charan.elatedrose129.chatgpt.site
The online page is public and does not require a ChatGPT login.

TOUCH CONTROLS
The camera is fixed. Tap a part or use Controls → Choose a part. Adjustments move only the existing side handle, needle and illustrative air. Main pipe diameter is a visual estimate, not a measured engineering size.

GRAPHICS
Interactive 3D requires a modern browser with WebGL. If unavailable, the supplied top-view render is shown as a static fallback. Some file-preview apps do not execute HTML: open the downloaded file in a browser, or use the installed online version.
'''
(offline/'START-HERE.txt').write_text(readme)
with zipfile.ZipFile(offline/'Battery-Agitation-Offline.zip','w',zipfile.ZIP_DEFLATED) as z:
 z.write(output,output.name);z.writestr('START-HERE.txt',readme)
# Keep the single-file download below GitHub's 100 MiB limit. The zip keeps the
# original HTML, and its first entry already contains a raw DEFLATE stream.
with zipfile.ZipFile(offline/'Battery-Agitation-Offline.zip') as archive:
 info=archive.getinfo(output.name)
 with open(archive.filename,'rb') as source:
  source.seek(info.header_offset+26)
  name_len=int.from_bytes(source.read(2),'little'); extra_len=int.from_bytes(source.read(2),'little')
  source.seek(name_len+extra_len,1)
  packed=source.read(info.compress_size)
alphabet='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+-;<=>?@^_`{|}~'
with output.open('w') as dest:
 dest.write('<!doctype html><meta charset="utf-8"><title>Battery systems trainer</title><p>Opening offline trainer…</p><script id="data" type="text/plain">')
 for i in range(0,len(packed),65536):
  dest.write(base64.b85encode(packed[i:i+65536],pad=True).decode())
 dest.write('</script><script>(async()=>{const table=new Uint8Array(128);Array.from('+json.dumps(alphabet)+').forEach((c,i)=>table[c.charCodeAt(0)]=i);const text=document.getElementById("data").textContent;const bytes=new Uint8Array(text.length/5*4);for(let i=0,j=0;i<text.length;i+=5,j+=4){let n=0;for(let k=0;k<5;k++)n=n*85+table[text.charCodeAt(i+k)];bytes[j]=n>>>24;bytes[j+1]=n>>>16;bytes[j+2]=n>>>8;bytes[j+3]=n}const html=await new Response(new Blob([bytes.subarray(0,'+str(len(packed))+')]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();document.open();document.write(html);document.close()})().catch(()=>document.querySelector("p").textContent="Open the HTML from the offline ZIP in your browser.")</script>')
# Build a versioned cache list. Download bundles are deliberately not duplicated in browser storage.
core=['./'+bundle_name,'./'+vname,'./'+extra['cooling'],'./','./index.html','./agitation.html','./ventilation.html','./cooling.html','./style.css','./app.js','./app.bundle.js','./offline-support.js','./airflow3d.js','./battery-bubbles.js','./manifest.webmanifest']
core+=['./'+str(p.relative_to(dist)).replace('\\','/') for p in sorted((dist/'assets').rglob('*')) if p.is_file()]
hash_=hashlib.sha256()
for rel in core:
 if rel!='./':hash_.update((dist/rel[2:]).read_bytes())
version='battery-3d-'+hash_.hexdigest()[:16]
# Offline cache (client: "latency while opening the website"): the app files are cached on install, the ~1600 voice clips
# only later in the background; anything whose content hash is unchanged is copied from the previous cache, not downloaded.
app=[r for r in core if '/voice/' not in r]; later=[r for r in core if '/voice/' in r]
file_hash={r:hashlib.sha256((dist/('index.html' if r=='./' else r[2:])).read_bytes()).hexdigest()[:16] for r in core}
sw='''const CACHE=__VERSION__;const APP=__APP__;const LATER=__LATER__;const HASH=__HASH__;
async function olds(){const out=[];for(const k of await caches.keys())if(k.startsWith('battery-3d-')&&k!==CACHE){const c=await caches.open(k);const m=await c.match('./__files.json');out.push({c,h:m?await m.json():{}})}return out}
async function take(cache,path,old){if(await cache.match(path))return;   // already saved in this version (an interrupted install resumes)
 for(const o of old)if(o.h[path]&&o.h[path]===HASH[path]){const r=await o.c.match(path);if(r){await cache.put(path,r);return}}   // unchanged: reuse, no download
 const response=await fetch(new Request(path,{credentials:'same-origin',cache:'reload'}));if(!response.ok)throw new Error('Offline asset failed');const content=response.headers.get('content-type')||'';if(!path.endsWith('.html')&&path!=='./'&&content.includes('text/html'))throw new Error('Login page is not an offline asset');if(path==='./'||path.endsWith('.html')){const text=await response.clone().text();if(!text.includes('bundle.js')&&!text.includes('app.js')&&!text.includes('data-ins-page'))throw new Error('Sign in before offline preparation')}await cache.put(path,response)}
async function prepare(){const cache=await caches.open(CACHE),old=await olds();await Promise.all(APP.map(p=>take(cache,p,old)));await cache.put('./__files.json',new Response(JSON.stringify(HASH),{headers:{'content-type':'application/json'}}));await self.skipWaiting()}
let warming=null;
async function warm(){const cache=await caches.open(CACHE),old=await olds(),todo=[];for(const p of LATER)if(!(await cache.match(p)))todo.push(p);let i=0;const lane=async()=>{while(i<todo.length){const p=todo[i++];try{await take(cache,p,old)}catch{}}};await lane();   // one at a time, so it never holds up what the trainee is doing
 for(const k of await caches.keys())if(k.startsWith('battery-3d-')&&k!==CACHE)await caches.delete(k);for(const client of await self.clients.matchAll())client.postMessage({type:'OFFLINE_READY'})}
async function complete(){const cache=await caches.open(CACHE);return !!(await cache.match(LATER[LATER.length-1]||APP[0]))}
self.addEventListener('install',event=>event.waitUntil(prepare()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{const t=event.data?.type;if(t==='WARM')event.waitUntil(warming||(warming=warm().finally(()=>{warming=null})));if(t==='CHECK_OFFLINE')event.waitUntil(complete().then(ok=>{if(ok)event.source?.postMessage({type:'OFFLINE_READY'});else return warming||(warming=warm().finally(()=>{warming=null}))}))});
self.addEventListener('fetch',event=>{const request=event.request,url=new URL(request.url);if(request.method!=='GET'||url.origin!==self.location.origin||url.pathname.includes('/offline/'))return;
 const net=async(key,ok)=>{const response=await fetch(request);if(response.ok&&(!ok||await ok(response.clone())))(await caches.open(CACHE)).put(key,response.clone());return response};
 // the network is asked first, but a slow link is not waited for: after 2.5 s the saved copy opens and the fresh one is kept for next time
 const soon=async(key,ok)=>{const fresh=net(key,ok);fresh.catch(()=>{});const saved=await(await caches.open(CACHE)).match(key,{ignoreSearch:true});if(!saved)return fresh;return Promise.race([fresh.catch(()=>saved),new Promise(r=>setTimeout(()=>r(saved),2500))])};
 if(request.mode==='navigate'){const page=url.pathname.endsWith('agitation.html')?'./agitation.html':url.pathname.endsWith('ventilation.html')?'./ventilation.html':url.pathname.endsWith('cooling.html')?'./cooling.html':'./';
  const ours=async r=>{if(!(r.headers.get('content-type')||'').includes('text/html'))return false;const text=await r.text();return text.includes('bundle.js')||text.includes('app.js')||text.includes('data-ins-page')};event.respondWith(soon(page,ours));return}
 // versioned bundles, 3D models, pictures and voice: the saved copy at once (client, 26 Dec 2026: no latency on opening). A new version brings its own cache.
 if(/\.[0-9a-f]{12}\.bundle\.js$/.test(url.pathname)||url.pathname.includes('/assets/')&&!url.pathname.endsWith('.json')){event.respondWith((async()=>(await(await caches.open(CACHE)).match(request,{ignoreSearch:true}))||net(request))());return}
 event.respondWith(soon(request))});
'''.replace('__VERSION__',json.dumps(version)).replace('__APP__',json.dumps(app)).replace('__LATER__',json.dumps(later)).replace('__HASH__',json.dumps(file_hash))
(dist/'sw.js').write_text(sw)
manifest={'offline_file':str(output),'bytes':output.stat().st_size,'embedded_assets':embedded,'service_worker_cache':version,'cached_assets':len(core),'no_external_runtime_dependencies':True}
(root/'portable-build.json').write_text(json.dumps(manifest,indent=2));print(json.dumps(manifest,indent=2))
