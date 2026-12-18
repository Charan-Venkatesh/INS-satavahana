// Opening screen: a clean page with the circuit's name and one big button per mode. One tap opens the circuit in that mode.
//
// modePicker({
//   name, label,                    circuit name (animated in) and the small line above it ("Circuit 2")
//   modes: { k: { name, kind, urgent } }
//   onOpen(k), list (one full-width row per mode, for long mode names), header (its title stays in view; the mode,
//   Reset and Start controls are hidden while this screen shows)
// }) → { close() }

const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

let cssDone = false;
function css() {
  if (cssDone) return; cssDone = true;
  const st = document.createElement('style'); st.textContent = `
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
${[1, 2, 3, 4, 5, 6, 7, 8].map(i => `.vm-grid li:nth-child(${i}){animation-delay:${.5 + i * .07}s}`).join('')}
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
/* INS Sathavahana look (Dec 2026): matches the entry screen — white, navy, gold */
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
@media(prefers-reduced-motion:reduce){.vm,.vm *{animation:none!important;transition:none!important}}`;
  document.head.append(st);
}

export function modePicker({ name, label = '', modes: M, onOpen, list = false, header = document.querySelector('header') }) {
  const want = new URLSearchParams(location.search).get('mode');   // deep link (entry screen, previews): ?mode=4 opens that mode directly, once
  if (want && M[want]) { history.replaceState(null, '', location.pathname); setTimeout(() => onOpen(Number(want))); return { close() {} }; }
  css();
  const keys = Object.keys(M).map(Number);
  const ui = document.createElement('div'); ui.className = 'vm'; ui.setAttribute('role', 'dialog'); ui.setAttribute('aria-labelledby', name ? 'vm-name' : 'vm-ask');
  ui.innerHTML = `<div class="vm-in">
      ${label ? `<p class="vm-label">${esc(label)}</p>` : ''}
      ${name ? `<h2 id="vm-name" class="vm-name"><span><span>${esc(name)}</span></span></h2>` : ''}
      <p class="vm-ask" id="vm-ask">Choose a mode</p>
      <ol class="vm-grid${list ? ' list' : ''}">${keys.map(k => `<li><button type="button" class="vm-btn${M[k].urgent ? ' urgent' : ''}" data-m="${k}">
        <span class="vm-k">${k}</span><b>${esc(M[k].name)}</b>${M[k].kind ? `<small>${esc(M[k].kind)}</small>` : ''}</button></li>`).join('')}</ol>
    </div>`;
  document.body.append(ui); document.body.classList.add('vm-on');
  const fitTop = () => ui.style.setProperty('--vm-top', (header?.getBoundingClientRect().height || 0) + 'px'); fitTop(); addEventListener('resize', fitTop);
  let closed = false;
  const close = () => { if (closed) return; closed = true; removeEventListener('resize', fitTop); ui.classList.add('out'); document.body.classList.remove('vm-on'); setTimeout(() => ui.remove(), 400); };
  ui.querySelectorAll('.vm-btn').forEach(b => b.onclick = () => { if (closed) return; onOpen(+b.dataset.m); close(); });
  return { close };
}
