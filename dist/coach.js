// Cherry: the trainer chat on every circuit (client, December 2026).
// Two modes, chosen at the top of the side panel:
//   Learning: the trainee operates the circuit. Cherry says what to do next and how, and after every tap says whether it
//             was right, or what was wrong and how to put it right.
//   Training: Cherry runs the circuit by itself: she says each instruction, does it, then explains why while it works.
// Trainees do not type: Cherry guides them the whole way. Everything is scripted and works offline.
// The panel docks at the right and the circuit makes room for it (never covered). What is shown is exactly what is
// said: each sentence appears as Cherry speaks it (client: "align the chat and voice at a time"). No emoji symbols.
//
// initCoach({
//   circuit,            e.g. 'Circuit 3 · Battery and Panel Cooling'
//   intro,              one or two sentences Cherry says when Training starts
//   current(),          → { text, ids, done, why }: the next step in words ('Mode 1 · Step 2 of 7 · …' prefixes become
//                         the step badge and progress bar), the part id(s) that do it, done when all steps are done, why
//   wrong(),            → '' or what is wrong right now (wrong process)
//   perform(id),        does one tap of that part (training), 'start' presses Start
//   prepare(),          optional, async: get the circuit ready for a demonstration (reset, choose a mode)
//   idOf(el),           the part id of a tapped element (or null)
//   label(id),          the part's name in words
//   settle,             ms to wait after a tap before judging it (default 450)
//   transientWrong,     true when wrong() only reports a warning that fades by itself (no "corrected" message then)
// })

const css = `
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
@media(prefers-reduced-motion:reduce){#cherry *,#cherry{animation:none!important;transition:none!important}}`;

const ICON = {
  on: '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  off: '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  why: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  again: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
  hear: '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M9 5v14"/><path d="M15 5v14"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="m7 4 13 8-13 8z"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'
};

// Training speed (client, 22 Dec 2026): 1x 2x 3x buttons in the header, shown only while Training mode is open. The voice,
// the pauses and the circuit's own animation all follow it; outside Training it is always 1x.
export const demoSpeed = { rate: 1 };
const voiceRate = () => ({ 1: 1, 2: 1.5, 3: 2 })[demoSpeed.rate];   // browsers distort speech played faster than this: the voice stays clear while the circuit runs at the full 2x / 3x
const TAP_GAP = 520;                                       // the circuits ignore a second tap on a part within 0.5 s
const wait = ms => new Promise(r => setTimeout(r, ms));
const pace = ms => wait(ms / demoSpeed.rate);
const tapPace = ms => wait(Math.max(Math.min(ms, TAP_GAP), ms / demoSpeed.rate));
const esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const SYM = /[✓✗⚠👆▶■⏸🍒🎓🎬]️?\s*/gu;                       // symbols the circuit texts may carry: never shown, never said
const tidy = t => String(t || '').replace(SYM, '').replace(/[ \t]+\n/g, '\n').trim();
const PREFIX = /^(?:Mode (\d+)\s*·\s*)?Step (\d+)(?: of (\d+))?\s*·\s*/i;   // 'Mode 1 · Step 2 of 7 · ' → badge + progress
function stepOf(text) {
  const t = tidy(text), m = PREFIX.exec(t);
  return m ? { text: t.slice(m[0].length), mode: m[1], step: +m[2], total: m[3] ? +m[3] : 0 } : { text: t };
}
const badge = s => s.step ? (s.mode ? 'Mode ' + s.mode + ' · ' : '') + 'Step ' + s.step + (s.total ? ' of ' + s.total : '') : 'Next step';

export function initCoach(A) {
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const bubble = document.createElement('button'); bubble.id = 'cherry-bubble'; bubble.type = 'button'; bubble.setAttribute('aria-label', 'Open SHIVAI, your trainer');
  bubble.innerHTML = '<span class="ch-mono"><img class="ch-logo" src="assets/logo-satavahana.png" alt=""></span>SHIVAI';
  const box = document.createElement('section'); box.id = 'cherry'; box.setAttribute('aria-label', 'SHIVAI · your trainer');
  box.innerHTML = `<div class="ch-head"><span class="ch-mono" aria-hidden="true"><img class="ch-logo" src="assets/logo-satavahana.png" alt=""></span><div class="ch-who"><b>SHIVAI</b><span class="ch-st"><span class="ch-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="ch-stt"></span></span></div>
<button type="button" class="ch-icon ch-voice" aria-pressed="true" aria-label="Voice on or off">${ICON.on}</button><button type="button" class="ch-icon ch-x" aria-label="Close">${ICON.close}</button></div>
<div class="ch-modes" role="group" aria-label="Mode"><button type="button" data-k="learn">Learning<small>You operate · I guide</small></button><button type="button" data-k="train">Training<small>I operate · you watch</small></button></div>
<div class="ch-prog" aria-live="polite"><span><em class="ch-pl"></em><em class="ch-pr"></em></span><b><i></i></b></div>
<div class="ch-log" role="log" aria-live="polite"></div><div class="ch-quick"></div>
<div class="ch-choose" role="group" aria-label="Choose a mode"><p>What would you like to do?</p><button type="button" data-pick="learn"><b>Learning</b><span>You operate the circuit, I guide you in text</span></button><button type="button" data-pick="train"><b>Training</b><span>I operate the circuit and explain with voice</span></button></div>`;
  document.body.append(bubble, box);
  const fitTop = () => document.documentElement.style.setProperty('--ch-top', (document.querySelector('header')?.getBoundingClientRect().bottom || 70) + 'px');
  fitTop(); addEventListener('resize', fitTop); addEventListener('load', fitTop);
  const $ = q => box.querySelector(q);
  const speedBar = document.createElement('div'); speedBar.className = 'demo-speed'; speedBar.hidden = true;
  speedBar.setAttribute('role', 'group'); speedBar.setAttribute('aria-label', 'Training speed');
  speedBar.innerHTML = [1, 2, 3].map(r => `<button type="button" data-rate="${r}" aria-label="Training speed ${r} times">${r}x</button>`).join('');
  (document.querySelector('header .top-actions') || document.body).prepend(speedBar);
  function setSpeed(r) {
    demoSpeed.rate = r; if (audio) audio.playbackRate = audio.defaultPlaybackRate = voiceRate();
    for (const b of speedBar.children) b.setAttribute('aria-pressed', String(+b.dataset.rate === r));
  }
  speedBar.onclick = e => { const b = e.target.closest('button'); if (b) setSpeed(+b.dataset.rate); };
  function showSpeed() {                                   // Training on: shown; Training off (Learning, or SHIVAI closed): hidden and back to 1x
    const on = mode === 'train' && box.classList.contains('open');
    if (on === !speedBar.hidden) return;
    speedBar.hidden = !on; setSpeed(1); fitTop();
  }
  const log = $('.ch-log'), quick = $('.ch-quick'), voiceBtn = $('.ch-voice'), stt = $('.ch-stt'), prog = $('.ch-prog');
  let mode = '', voice = true, runId = 0, paused = false, running = false, talking = false;

  // ---- pointing: a gold ring (client, 25 Dec 2026: no name, the part has its own label) on the part Cherry is talking about (follows zoom and pan)
  const ring = document.createElement('div'); ring.id = 'cherry-point'; document.body.append(ring);
  let pointEl = null, pointRaf = 0;
  function findPart(id) {
    if (!id) return null;
    if (id === 'start') return document.getElementById('start');
    if (A.find) { const el = A.find(id); if (el) return el; }
    for (const el of document.querySelectorAll('button, [role=button]')) {
      if (box.contains(el) || el === bubble) continue;
      let k = null; try { k = A.idOf(el); } catch {}
      if (k === id) { const r = el.getBoundingClientRect(); if (r.width && r.height) return el; }
    }
    return null;
  }
  function track() {
    pointRaf = 0; if (!pointEl || !pointEl.isConnected) { ring.style.display = 'none'; return; }
    const r = pointEl.getBoundingClientRect(), wide = r.width > r.height * 1.4;   // wide buttons (Start) get a rounded box, parts a circle
    const w = wide ? r.width + 16 : Math.max(56, Math.min(130, Math.max(r.width, r.height) + 22)), h = wide ? r.height + 16 : w;
    Object.assign(ring.style, { display: 'block', width: w + 'px', height: h + 'px', borderRadius: wide ? '16px' : '50%', left: (r.left + r.width / 2 - w / 2) + 'px', top: (r.top + r.height / 2 - h / 2) + 'px' });
    pointRaf = requestAnimationFrame(track);
  }
  function point(id) {
    pointEl = findPart(id);
    if (pointEl && !pointRaf) pointRaf = requestAnimationFrame(track);
    if (!pointEl) ring.style.display = 'none';
  }

  // ---- status line, progress bar
  function status() {
    stt.textContent = talking ? 'Speaking' : !mode ? 'Choose a mode to begin' : mode === 'learn' ? 'Watching your taps' : running ? (paused ? 'Paused' : 'Operating the circuit') : 'Demonstration finished';
    box.classList.toggle('talking', talking);
  }
  function progress(s, done) {
    const show = done ? prog.classList.contains('on') : !!s?.step;
    prog.classList.toggle('on', show); if (!show) return;
    if (done) { $('.ch-pr').textContent = 'Complete'; $('.ch-prog i').style.width = '100%'; return; }
    $('.ch-pl').textContent = (s.mode ? 'Mode ' + s.mode + ' · ' : '') + 'Step ' + s.step + (s.total ? ' of ' + s.total : '');
    $('.ch-pr').textContent = s.total ? Math.round((s.step - 1) / s.total * 100) + '%' : '';
    $('.ch-prog i').style.width = s.total ? ((s.step - 1) / s.total * 100) + '%' : '0%';
  }

  // ---- messages: a label, the main line and the explanation; one span per spoken sentence, shown as it is spoken
  const SPLIT = /((?<=[.!?:])\s+|\n+)/;
  function fill(p, text, n) {
    for (const part of text.split(SPLIT)) {
      if (!part) continue;
      if (/[a-z0-9]/i.test(part)) { const sp = document.createElement('span'); sp.className = 's'; sp.dataset.i = n++; sp.textContent = part; p.append(sp); }
      else p.append(part);
    }
    return n;
  }
  function add(kind, chip, main, why = '') {
    log.querySelectorAll('.m:not(.sys)').forEach(x => x.classList.add('old'));
    const m = document.createElement('div'); m.className = 'm ' + kind;
    m.innerHTML = `<div class="m-chip">${esc(chip)}</div><p class="m-main"></p><p class="m-why"></p>`;
    fill(m.querySelector('.m-why'), why, fill(m.querySelector('.m-main'), main, 0));
    log.append(m); log.scrollTop = log.scrollHeight; return m;
  }
  function note(text) { const m = document.createElement('div'); m.className = 'm sys'; m.textContent = text; log.append(m); log.scrollTop = log.scrollHeight; }
  function say(kind, chip, main, why = '', onLine) { main = tidy(main); why = tidy(why); const m = add(kind, chip, main, why); return speak(main + (why ? '\n' + why : ''), m, onLine); }

  const synth = window.speechSynthesis;
  const VDIR = ['assets', 'voice', ''].join('/');
  const norm = t => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const embeddedVoice = window.BATTERY_PORTABLE && window.TRAINER_AUDIO;
  let clips = {};
  const loadClips = () => embeddedVoice ? Promise.resolve(clips = embeddedVoice.index) : fetch(VDIR + 'index.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).then(j => { clips = j || {}; }).catch(() => {});
  let clipsReady = loadClips();
  const heard = window.__cherryLines = window.__cherryLines || new Set();   // every sentence Cherry says (to record new clips)
  let talkId = 0, audio = null, liveEl = null;
  function hush() { talkId++; synth?.cancel(); if (audio) { audio.pause(); audio = null; } if (liveEl) { liveEl.classList.remove('live'); liveEl = null; } talking = false; status(); }
  const cleanText = text => text.replace(SYM, '').replace(/kg\/cm²/g, 'kilograms per square centimetre').replace(/°C/g, ' degrees').replace(/→/g, ' then ').replace(/ · /g, '. ');
  const sentences = t => t.split(/(?<=[.!?:])\s+|\n+/).map(x => x.trim()).filter(x => /[a-z0-9]/i.test(x));
  function clipSource(file) {
    return embeddedVoice ? embeddedVoice.files[file] : VDIR + file + '?v=teacher4';
  }
  // Client, 26 Dec 2026: "there is latency in voice". Each sentence is downloaded before it is needed and played from
  // memory, so one follows the other without waiting for the network.
  const ready = new Map();                                 // file -> promise of a playable address
  // A download can get stuck for half a minute and leave SHIVAI silent. No answer after 1.2 s: ask again, on a new address so
  // the browser does not queue it behind the stuck one. The first complete copy is played.
  // Clips fetched ahead (calm) ask once; the retries start only when the sentence is about to be spoken.
  const hurry = new Map();
  function fetchClip(file, calm) {
    return new Promise((res, rej) => {
      const stops = [], timers = [], last = 3; let open = 0, got = false;
      const ask = n => {
        if (got) return; if (n > 1 || n && calm && hurry.has(file)) stops[stops.length - (n > 1 ? 2 : 1)]?.abort();   // a stuck request is dropped, so it does not hold a connection
        const c = new AbortController(); stops.push(c); open++;
        fetch(clipSource(file) + (n ? '&again=' + n : ''), { signal: c.signal }).then(r => { if (!r.ok) throw 0; return r.blob(); })
          .then(b => { if (got) return; got = true; hurry.delete(file); timers.forEach(clearTimeout); stops.forEach(x => x !== c && x.abort()); res(b); }, () => { open--; if (!open && !got && n === last) { hurry.delete(file); rej(); } });
      };
      const t0 = Date.now(), rush = () => { hurry.delete(file); timers.splice(0).forEach(clearTimeout); [1200, 2800, 6000].forEach((t, i) => timers.push(setTimeout(ask, Math.max(i * 1500, t - (Date.now() - t0)), i + 1))); };
      ask(0); if (calm) { hurry.set(file, rush); [4500, 9000, 15000].forEach((t, i) => timers.push(setTimeout(ask, t, i + 1))); } else rush();
    });
  }
  function loadClip(file, calm) {
    if (!calm) hurry.get(file)?.();
    if (embeddedVoice) return Promise.resolve(clipSource(file));
    if (!ready.has(file)) ready.set(file, fetchClip(file, calm).then(b => URL.createObjectURL(b.type.startsWith('audio') ? b : new Blob([b], { type: 'audio/mp4' }))).catch(() => { ready.delete(file); return clipSource(file); }));
    return ready.get(file);
  }
  const preload = (...texts) => clipsReady.then(() => { for (const t of texts) if (t) for (const l of sentences(cleanText(tidy(t)))) { const f = clips[norm(l)]; if (f) loadClip(f); } });
  preload('Let me show you how this is done.');
  // Training: every sentence of the procedure is fetched from the start, in order, three at a time, so a slow moment is not heard as a silence
  // It starts when a mode is chosen or SHIVAI is opened, before Training is pressed: the internet can stall for several seconds.
  let aheadId = 0;
  const tourLines = () => [...A.tour.flatMap(sec => [sec.say, ...sec.steps.flatMap(st => [st.text, st.why])]), A.tourEnd?.text || ''];
  async function fetchAhead() {
    if (!(A.ahead || A.tour) || embeddedVoice) return; const my = ++aheadId, stop = () => my !== aheadId; await clipsReady; if (stop()) return;
    const files = [...new Set([A.intro, 'Watch the circuit as I go.', 'Let us begin.', ...LINES.lead, ...(A.ahead ? A.ahead() : tourLines()), 'That is the complete procedure.', 'Now switch to Learning and try it yourself.'].filter(Boolean).flatMap(t => sentences(cleanText(tidy(t))).map(l => clips[norm(l)])).filter(Boolean))];
    let i = 0; const lane = async () => { while (i < files.length && !stop()) await loadClip(files[i++], true); };
    lane(); lane(); lane();
  }
  const wake = () => preload('Let me show you how this is done.', A.intro, 'Watch the circuit as I go.', 'Let us begin.', ...LINES.lead, A.tour?.[0]?.say, A.tour?.[0]?.steps[0]?.text, A.tour?.[0]?.steps[0]?.why);
  function playClip(file, my, onStart) {
    return new Promise(res => {
      const a = audio = new Audio(); a.defaultPlaybackRate = a.playbackRate = voiceRate();
      const play = async () => {
        const src = await Promise.race([loadClip(file), wait(5000).then(() => clipSource(file) + (embeddedVoice ? '' : '&stream=1'))]);   // very slow link: stream it instead of waiting
        if (my !== talkId) return done(true);
        a.onplaying = () => { if (my === talkId) onStart?.(); };   // the action starts when the sentence is really heard
        a.src = src;
        a.play().catch(error => { if (error.name !== 'AbortError') done(false); });
      };
      const done = ok => {
        clearTimeout(timeout);
        clearInterval(check);
        a.onended = a.onerror = a.onplaying = null;
        if (audio === a) audio = null;
        res(ok);
      };
      // Long equipment lists can take more than 20 seconds when read clearly.
      const timeout = setTimeout(() => { a.pause(); done(false); }, 60000);
      const check = setInterval(() => { if (my !== talkId) { a.pause(); done(true); } }, 150);
      a.onended = () => done(true);
      a.onerror = () => done(false);
      play();
    });
  }
  let lastSpoken = '', lastEl = null;
  async function speak(text, el, onLine) {
    lastSpoken = text; lastEl = el; const lines = sentences(cleanText(text)); lines.forEach(l => heard.add(l));
    if (!voice) { onLine?.(lines.length); return; }
    hush(); const my = talkId;
    const spans = el ? [...el.querySelectorAll('.s')] : [];
    const marks = spans.length === lines.length;              // the words appear as the voice reaches them
    if (marks) { el.classList.add('live'); spans.forEach(x => x.classList.remove('said', 'now')); liveEl = el; }
    if (!Object.keys(clips).length) clipsReady = loadClips();
    await clipsReady;
    await wait(60);   // Chrome can drop speech that is started right after cancel()
    if (my !== talkId) return;
    preload(...lines);
    talking = true; status();
    for (let i = 0; i < lines.length; i++) {
      if (my !== talkId || !voice) break;
      if (marks) { spans.forEach((x, j) => { x.classList.toggle('said', j < i); x.classList.toggle('now', j === i); }); log.scrollTop = log.scrollHeight; }
      const f = clips[norm(lines[i])];
      // Client, 22 Dec 2026: only SHIVAI's recorded (Maya 2 Ahana) voice is used. A sentence without a clip is
      // shown and given a quiet reading pause; the browser's own computer voice is never used.
      if (!f) onLine?.(i);
      if (!(f && await playClip(f, my, () => onLine?.(i)) !== false)) await pace(Math.min(6000, 900 + lines[i].length * 55));
      if (i < lines.length - 1) await pace(140);              // a breath between sentences, like a person
    }
    if (my === talkId) { onLine?.(lines.length); talking = false; status(); if (marks) { el.classList.remove('live'); liveEl = null; } }
  }
  const setVoice = v => { voice = v; voiceBtn.innerHTML = voice ? ICON.on : ICON.off; voiceBtn.setAttribute('aria-pressed', String(voice)); if (!voice) hush(); };
  const voiceChoice = {};                                  // what the trainee chose in each mode (client: Learning is silent unless they turn the voice on)
  voiceBtn.onclick = () => { setVoice(!voice); if (mode) voiceChoice[mode] = voice; };

  // ---- a teacher's words: varied, warm, never the same line twice in a row
  const LINES = {
    praise: ['Good.', 'Well done.', 'That is right.', 'Nicely done.', 'Exactly right.', 'Perfect.'],
    lead: ['Next step.', 'Now watch this one.', 'Moving on.', 'Here is the next step.', 'Now the next one.'],
    yet: ['Not that one yet.', 'Hold on, that comes later.', 'Careful, not that one yet.'],
    nudge: ['Take your time.', 'No hurry.', 'Whenever you are ready.']
  };
  const used = {};
  const pick = k => { const a = LINES[k]; let i = Math.floor(Math.random() * a.length); if (a.length > 1 && i === used[k]) i = (i + 1) % a.length; used[k] = i; return a[i]; };

  // ---- open / close: the panel docks at the side and the circuit makes room for it
  const setOpen = open => { if (!open) { point(null); clearTimeout(idleT); } box.classList.toggle('open', open); document.body.classList.toggle('cherry-open', open); showSpeed(); fitTop(); dispatchEvent(new Event('resize')); };
  // Client, 25 Dec 2026: SHIVAI first asks Learning or Training, every time it is opened; the chat opens for the one chosen.
  let lastMode = '';
  bubble.onclick = () => { hush(); mode = ''; log.innerHTML = ''; box.classList.add('choosing'); setOpen(true); status(); wake(); fetchAhead(); };
  box.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { delete voiceChoice.train; box.classList.remove('choosing'); setMode(b.dataset.pick); });
  $('.ch-x').onclick = () => { stopTraining(true); hush(); mode = ''; setOpen(false); };
  box.querySelectorAll('.ch-modes button').forEach(b => b.onclick = () => setMode(b.dataset.k));

  function setQuick() {
    const q = mode === 'train' ? (running ? [paused ? ['Resume demo', 'play', resume, 1] : ['Pause demo', 'pause', pause, 1], ['Stop demo', 'stop', () => stopTraining()]] : [['Watch again', 'again', startTraining, 1]])
      : mode === 'learn' ? [['What next?', 'next', nextHint, 1], ['Why this step?', 'why', why], ['Start again', 'again', startLearning]]
      : [];
    quick.innerHTML = '';
    for (const [t, ic, f, main] of q) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = ICON[ic] + '<span>' + esc(t) + '</span>'; if (main) b.className = 'main'; b.onclick = f; quick.append(b); }
    status();
  }
  function setMode(k) {
    if (mode === k) return; const was = mode || lastMode; lastMode = k; stopTraining(true); clearTimeout(idleT); point(null); mode = k; hush(); log.innerHTML = '';   // each mode has its own chat
    box.querySelectorAll('.ch-modes button').forEach(b => b.classList.toggle('on', b.dataset.k === k)); showSpeed();
    voiceBtn.hidden = k === 'learn';                       // client, 25 Dec 2026: Learning is text only, the voice belongs to Training
    setVoice(k === 'train' && voiceChoice.train !== false);
    if (k === 'learn') startLearning(was === 'train'); else startTraining();
  }

  // Client, 26 Dec 2026: choosing another ventilation mode starts a new session; the chat, voice and steps of the old one go
  window.addEventListener('ins-new-session', () => {
    fetchAhead();
    if (!mode) return; const k = mode; stopTraining(true); clearTimeout(idleT); clearTimeout(pending); point(null); mode = ''; hush(); lastMode = ''; progress(null); prog.classList.remove('on'); setMode(k);
  });
  // ---- learning: guide, then judge every tap
  let slips = 0, t0 = 0, idleT = 0, idleN = 0;
  function idle() {
    clearTimeout(idleT); return;                          // client: no automatic suggestions in Learning
    if (mode !== 'learn') return;
    idleT = setTimeout(() => {
      const c = A.current(); if (mode !== 'learn' || c.done || talking) return idle();
      const s = stepOf(c.text); idleN++; point(c.ids[0]);
      if (idleN === 1) say('intro', 'A little help', pick('nudge') + ' ' + 'The next step is:', s.text);
      else say('intro', 'Here it is', 'Let me show you where it is.', s.text);
      idle();
    }, idleN ? 30000 : 22000);
  }
  async function startLearning(fresh) {
    hush(); if (fresh !== false && A.prepare) { await A.prepare(); await wait(A.settle || 450); }   // always from the start of the procedure
    if (mode !== 'learn') return;
    const s = stepOf(A.current().text); setQuick(); progress(s); slips = 0; idleN = 0; t0 = Date.now();
    say('intro', 'Learning mode', 'Now it is your turn. Operate the circuit yourself, and I will check every step.', 'Tap What next if you need a hint.');
  }
  function recap() {
    const n = slips, min = Math.max(1, Math.round((Date.now() - t0) / 60000));
    return (n ? 'You made ' + n + (n === 1 ? ' mistake.' : ' mistakes.') : 'You made no mistakes. Excellent work.') + ' It took you about ' + min + (min === 1 ? ' minute.' : ' minutes.');
  }
  function why() { const c = A.current(), s = stepOf(c.text); if (!c.done) point(c.ids[0]); say('intro', 'Why this step', c.done ? 'All steps are done.' : c.why || 'This step: ' + s.text); }
  function nextHint() {
    const c = A.current(), w = A.wrong(), s = stepOf(c.text); progress(s, c.done);
    if (w) { if (A.softWrong?.(w)) point(c.ids[0]); say('bad', 'Not right', 'Not right. ' + w, s.text); }      // a low reading: the ring shows where to tap again
    else if (c.done) say('ok', 'Complete', 'All steps are done.', s.text);
    else { point(c.ids[0]); say('step', badge(s), 'Next: ' + s.text); }
    idle();
  }
  let pending = null;
  document.addEventListener('click', e => {
    if (mode !== 'learn' || box.contains(e.target) || bubble.contains(e.target)) return;
    const el = e.target.closest?.('button, [role=button], .part-button, .vnum'); if (!el) return;
    const before = A.current(), id = A.idOf(el), wasWrong = A.wrong();
    clearTimeout(pending); pending = setTimeout(() => judge(before, id, wasWrong), A.settle || 450);
  }, true);
  // a slider dragged on the circuit (e.g. pit pressure) is checked too, not only taps
  let lastWrong = '';
  document.addEventListener('change', e => {
    if (mode !== 'learn' || box.contains(e.target) || !e.target.matches?.('input')) return;
    clearTimeout(pending); pending = setTimeout(() => judge(A.current(), null, lastWrong), A.settle || 450);
  }, true);
  function judge(before, id, wasWrong) {
    const after = A.current(), w = A.wrong(), name = id ? A.label(id) : ''; lastWrong = w;
    if (!id && after.text === before.text && w === wasWrong) return;          // a tap on something that is not part of the circuit
    const a = stepOf(after.text), b = stepOf(before.text);
    if (name) note('You tapped ' + name);
    progress(a, after.done); point(null);
    if (w && w !== wasWrong) { if (!A.softWrong?.(w)) slips++; say('bad', 'Not right', 'Not right. ' + w); return; }
    if (!w && wasWrong && !A.transientWrong) { say('ok', 'Corrected', 'That is better.'); return; }
    const progressed = after.text !== before.text || (id && before.ids.includes(id));
    if (after.done && !before.done) { point(null); clearTimeout(idleT);
      say('ok', 'Complete', pick('praise') + ' ' + a.text, 'You have completed every step. ' + recap()).then(async () => {   // then explain what they are looking at (e.g. the battery pit)
        for (const e of A.explain || []) { if (mode !== 'learn') break; point(e.show || null); await say('step', e.chip || 'Explained', e.text.replace(/ Watch:.*$/, ''), e.why || ''); }
        point(null); });
      return; }
    if (progressed && !w) { say('ok', 'Correct', pick('praise')); return; }
    if (id && A.free?.(id)) return;                          // allowed any time in this mode: neither a step nor a mistake
    if (id && !before.done && A.undid?.(id)) { say('ok', 'Corrected', 'That is better. You closed it again.'); }
    else if (id && !before.done) { slips++; say('bad', 'Not the next step', A.whyNot?.(id) || pick('yet')); }   // the circuit can say why (e.g. which steps come first)
  }

  // ---- training: Cherry says each instruction, does it at once, then explains why while it works
  async function startTraining() {
    if (running) return; running = true; paused = false; const my = ++runId; setQuick();
    const cancelled = () => my !== runId;
    if (A.prepare) await A.prepare(); if (cancelled()) return;
    fetchAhead();
    await say('intro', 'Training mode', 'Let me show you how this is done.', (A.intro ? A.intro + '\n' : '') + 'Watch the circuit as I go.'); if (cancelled()) return;
    if (A.tour) { await runTour(my, cancelled); if (!cancelled()) { running = false; setQuick(); } return; }
    let first = true;
    let last = '', same = 0;
    for (let n = 0; n < 80; n++) {
      while (paused && !cancelled()) await wait(200);
      if (cancelled()) return;
      const c = A.current(), s = stepOf(c.text);
      if (c.done) {
        point(c.ids[0] || null); progress(s, true);
        if (!A.explain) { await say('ok', 'Complete', s.text + ' That is the complete procedure.', 'Now switch to Learning and try it yourself.'); break; }
        await say('ok', 'Running', s.text); if (cancelled()) return;
        for (const e of A.explain || []) {                    // after the procedure: what the trainee is looking at (e.g. the battery pit)
          while (paused && !cancelled()) await wait(200); if (cancelled()) return;
          point(e.show || null); let did = false; const at = Math.max(0, sentences(cleanText(e.text)).findIndex(x => /^Watch/.test(x))); await say('step', e.chip || 'Explained', e.text, e.why || '', i => { if (i >= at && !did && e.do) { did = true; e.do(); } }); if (cancelled()) return; if (!did && e.do) e.do(); await pace(200);
        }
        point(null); await say('ok', 'Complete', 'That is the complete procedure.', 'Now switch to Learning and try it yourself.'); break;
      }
      if (c.text === last) { if (++same > 10) { await say('bad', 'Stopped', 'I could not complete this step: ' + s.text); break; } }
      else {
        same = 0; last = c.text; progress(s);
        let doing = null;
        const act = async () => {                              // client: the action runs while the voice explains it, repeated taps too (e.g. the hand reducer)
          for (let k = 0; k < 11 && c.ids.length; k++) {
            while (paused && !cancelled()) await wait(200); if (cancelled()) return;
            if (k && A.current().text !== c.text) break;
            A.perform(c.ids[0]);
            await tapPace(A.settle ? A.settle + 600 : 1000);
          }
          if (cancelled()) return; const nx = A.current(); preload(stepOf(nx.text).text, nx.why);
        };
        const lead = first ? 'Let us begin.' : pick('lead'); first = false; point(c.ids[0]);
        const nLead = sentences(cleanText(lead)).length;
        await say('step', badge(s), lead + ' ' + s.text, c.why || '', i => { if (i >= nLead && !doing) doing = act(); });   // starts together with the instruction
        if (cancelled()) return; while (paused && !cancelled()) await wait(200); if (cancelled()) return;
        await (doing || act()); if (cancelled()) return;
        continue;
      }
      if (!c.ids.length) { await tapPace(800); continue; }
      A.perform(c.ids[0]);                                   // the same step again (e.g. hand reducer taps): no new words
      await tapPace(A.settle ? A.settle + 600 : 1000);
    }
    if (!cancelled()) { running = false; setQuick(); }
  }
  // A.tour: [{ title, say, steps: [{ text, why, ids: [ids to tap in order], show: id to point at }] }]
  async function runTour(my, cancelled) {
    const all = A.tour.flatMap(sec => sec.steps), total = all.length; let n = 0;
    const hold = async () => { while (paused && !cancelled()) await wait(200); };
    for (const [si, sec] of A.tour.entries()) {
      if (cancelled()) return; await hold();
      progress({ step: n + 1, total }); point(null);
      await say('intro', 'Part ' + (si + 1) + ' · ' + sec.title, sec.say); if (cancelled()) return;
      for (const [ti, st] of sec.steps.entries()) {
        await hold(); if (cancelled()) return; n++;
        progress({ step: n, total }); point(st.show || st.ids?.[0] || null);
        const nx = sec.steps[ti + 1] || A.tour[si + 1]?.steps[0], nx2 = sec.steps[ti + 2]; setTimeout(() => preload(nx2?.text, nx2?.why), 1500); preload(nx?.text, nx?.why, sec.steps[ti + 1] ? '' : A.tour[si + 1]?.say);
        const lead = ti === 0 ? 'Let us begin.' : pick('lead'), nLead = sentences(cleanText(lead)).length;
        let acted = false;
        const act = async () => { if (acted || cancelled()) return; acted = true; for (const id of st.ids || []) { await hold(); if (cancelled()) return; point(id); A.perform(id); await tapPace(st.ids.length > 4 ? 380 : A.settle ? A.settle + 250 : 700); }   // a long row of valves opens briskly, so the voice is not left waiting
        };
        let doing = null;
        await say('step', 'Step ' + n + ' of ' + total, lead + ' ' + st.text, st.why || '', i => { if (i >= nLead && !doing) doing = act(); });   // starts together with the instruction
        if (cancelled()) return; await hold(); await (doing || act()); if (cancelled()) return;
        await pace(200);
      }
    }
    point(A.tourEnd?.show || null); progress(null, true);
    await say('ok', 'Complete', (A.tourEnd?.text || 'That is every part of the circuit.') + ' That is the complete procedure.', 'Now switch to Learning and try it yourself.');
  }
  function pause() { paused = true; hush(); setQuick(); note('Paused'); }
  function resume() { paused = false; setQuick(); }
  function stopTraining(quiet) { point(null); if (!running) return; runId++; running = false; paused = false; hush(); if (!quiet) note('Demonstration stopped'); setQuick(); }

  status();
  return { say };
}
