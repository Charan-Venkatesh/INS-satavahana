// Cherry: the trainer chat bubble on every circuit (client, 8 December 2026).
// Two modes, chosen at the top of the chat window:
//   Learning: the trainee operates the circuit. Cherry says what to do next and how, and after every tap says whether it
//             was right, or what was wrong and how to put it right.
//   Training: Cherry runs the circuit by itself, step by step, explaining each step aloud (browser speech) as it does it.
// Trainees do not type: Cherry guides them the whole way (client). Everything is scripted and works offline.
//
// initCoach({
//   circuit,            name shown to the AI, e.g. 'Circuit 3 · Battery and Panel Cooling'
//   intro,              one or two sentences Cherry says when a mode starts
//   current(),          → { text, ids, done, why }: the next step in words, the part id(s) that do it, done when all
//                         steps are done, and optionally why the step is done (said in Training and on "Why?")
//   wrong(),            → '' or what is wrong right now (wrong process)
//   perform(id),        does one tap of that part (training), 'start' presses Start
//   prepare(),          optional, async: get the circuit ready for a demonstration (reset, choose a mode); may return a line to say
//   idOf(el),           the part id of a tapped element (or null)
//   label(id),          the part's name in words
//   settle,             ms to wait after a tap before judging it (default 450)
//   transientWrong,     true when wrong() only reports a warning that fades by itself (no "corrected" message then)
// })

const css = `
#cherry-bubble{position:fixed;right:14px;top:calc(var(--ch-top,80px) + 12px);z-index:80;width:56px;height:56px;border-radius:50%;border:3px solid #d9b349;background:#0a2550;color:#fff;cursor:pointer;display:grid;place-items:center;box-shadow:0 8px 24px #0a255055;font:700 26px/1 system-ui;padding:0;transition:transform .2s}
#cherry-bubble:hover{transform:scale(1.06)}#cherry-bubble small{position:absolute;bottom:-20px;left:50%;transform:translateX(-50%);font:700 12px/1 system-ui;color:#0a2550;background:#fff;border:1px solid #d9b349;border-radius:999px;padding:3px 8px;white-space:nowrap}
#cherry-bubble.talking{animation:cherryTalk 1s ease-in-out infinite}@keyframes cherryTalk{50%{box-shadow:0 0 0 8px #d9b34955}}
#cherry{position:fixed;right:14px;top:calc(var(--ch-top,80px) + 92px);z-index:81;width:min(250px,calc(100vw - 28px));max-height:min(300px,38dvh);display:none;flex-direction:column;border-radius:18px;background:#fff;border:1px solid #d6dfeb;box-shadow:0 18px 50px #0a25503a;overflow:hidden;font:13.5px/1.4 system-ui,Arial,sans-serif;color:#13233a}
#cherry.open{display:flex}
#cherry .ch-head{display:flex;align-items:center;gap:8px;padding:7px 10px;background:#0a2550;color:#fff;border-bottom:3px solid #d9b349}
#cherry .ch-av{width:30px;height:30px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:18px;flex:none}
#cherry .ch-head b{display:block;font-size:15px}#cherry .ch-head span{font-size:11px;color:#c9d6ea}
#cherry .ch-head button{margin-left:auto;min-width:34px;min-height:34px;border:1px solid #ffffff44;border-radius:10px;background:transparent;color:#fff;font-size:18px;cursor:pointer}
#cherry .ch-head button+button{margin-left:6px}
#cherry .ch-modes{display:flex;gap:6px;padding:7px 8px;background:#f3f6fa;border-bottom:1px solid #e3e9f2}
#cherry .ch-modes button{flex:1;min-height:40px;border:2px solid #d6dfeb;border-radius:12px;background:#fff;color:#0a2550;font:700 14px system-ui;cursor:pointer}
#cherry .ch-modes button small{display:block;font-weight:500;font-size:11px;color:#5a6f8c}
#cherry .ch-modes button.on{background:#0a2550;border-color:#0a2550;color:#fff}#cherry .ch-modes button.on small{color:#d9b349}
#cherry .ch-log{flex:1 1 auto;min-height:0;overflow:auto;padding:8px;display:flex;flex-direction:column;gap:6px;background:#fbfcfe}
#cherry .m{max-width:100%;padding:7px 10px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word}
#cherry .m.c{align-self:flex-start;background:#eef3fa;border:1px solid #dde6f2;border-top-left-radius:4px}
#cherry .m.u{align-self:flex-end;background:#0a2550;color:#fff;border-top-right-radius:4px}
#cherry .m.ok{background:#e7f6ec;border-color:#b8e2c6}#cherry .m.bad{background:#fdecea;border-color:#f3c2bd}#cherry .m.step{border-left:4px solid #d9b349}
#cherry .ch-log>.m:not(:last-child){display:none}#cherry.has-mode .ch-modes small{display:none}#cherry.has-mode .ch-modes button{min-height:32px;font-size:13px}#cherry .ch-head>div>span{display:none}
#cherry .m.typing{color:#5a6f8c;font-style:italic}
#cherry .ch-quick{display:flex;flex-wrap:wrap;gap:5px;padding:6px 8px 0}
#cherry .ch-quick button{min-height:34px;padding:0 10px;border:1px solid #d6dfeb;border-radius:999px;background:#fff;color:#0a2550;font:600 13px system-ui;cursor:pointer}
#cherry .ch-quick button.main{background:#d9b349;border-color:#d9b349;color:#0a2550}
#cherry .ch-quick{padding-bottom:8px}
@media(max-width:560px){#cherry-bubble{width:48px;height:48px;font-size:22px}#cherry{top:calc(var(--ch-top,80px) + 80px)}}`;

const wait = ms => new Promise(r => setTimeout(r, ms));
const esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

export function initCoach(A) {
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const bubble = document.createElement('button'); bubble.id = 'cherry-bubble'; bubble.type = 'button'; bubble.setAttribute('aria-label', 'Open Cherry, the trainer chat');
  bubble.innerHTML = '🍒<small>Cherry</small>';
  const box = document.createElement('section'); box.id = 'cherry'; box.setAttribute('aria-label', 'Cherry · trainer chat');
  box.innerHTML = `<div class="ch-head"><div class="ch-av">🍒</div><div><b>Cherry</b><span>Your trainer · ${esc(A.circuit)}</span></div>
<button type="button" class="ch-voice" aria-pressed="true" title="Voice on / off">🔊</button><button type="button" class="ch-x" aria-label="Close">×</button></div>
<div class="ch-modes" role="group" aria-label="Mode"><button type="button" data-k="learn">Learning<small>You operate · I guide</small></button><button type="button" data-k="train">Training<small>I operate · you watch</small></button></div>
<div class="ch-log" role="log" aria-live="polite"></div><div class="ch-quick"></div>`;
  document.body.append(bubble, box);
  const fitTop = () => document.documentElement.style.setProperty('--ch-top', (document.querySelector('header')?.getBoundingClientRect().bottom || 70) + 'px');
  fitTop(); addEventListener('resize', fitTop); addEventListener('load', fitTop);
  const log = box.querySelector('.ch-log'), quick = box.querySelector('.ch-quick'), voiceBtn = box.querySelector('.ch-voice');
  let mode = '', voice = true, runId = 0, paused = false, running = false;

  function add(text, cls = 'c') { const m = document.createElement('div'); m.className = 'm ' + cls; m.textContent = text; log.append(m); log.scrollTop = log.scrollHeight; return m; }
  function say(text, cls, spoken) { add(text, cls); return speak(spoken ?? text); }

  // ---- voice (the browser's own speech; silent where it is not available)
  const synth = window.speechSynthesis;
  // a clear female voice, like a smart speaker (client): the most natural one the device has, in this order
  const FEMALE = [/Aria.*Natural/i, /Jenny.*Natural/i, /Ava.*(Natural|Premium|Enhanced)/i, /Google US English/i, /Samantha/i, /^Ava\b/i, /Allison/i, /Susan/i, /Zira/i, /Aria/i, /Jenny/i,
    /Google UK English Female/i, /Serena/i, /Karen/i, /Tessa/i, /Moira/i, /Veena/i, /Heera/i, /Neerja/i, /Flo \(English \(United States/i, /Kathy/i, /female/i];
  const MALE = /\b(Alex|Albert|Fred|Ralph|Junior|Daniel|Rishi|Eddy|Reed|Rocko|Grandpa|Aaron|Arthur|Gordon|Tom|Evan|Nathan|Oliver|Guy|Davis|Andrew|Brian|Christopher|Eric|Roger|Steffan|Ryan|Thomas|Mark|David|George|Ravi|Prabhat|Prakash|Lee|James|William|Liam|Connor|Mitchell|Male)\b/i;
  const NOVELTY = /Bad News|Good News|Bahh|Bells|Boing|Bubbles|Cellos|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Grandma/i;
  let chosen = null;
  function pickVoice() {
    if (chosen) return chosen; const vs = (synth?.getVoices() || []).filter(v => /^en/i.test(v.lang) && !MALE.test(v.name) && !NOVELTY.test(v.name)); if (!vs.length) return null;
    for (const re of FEMALE) { const v = vs.find(v => re.test(v.name)); if (v) return (chosen = v); }
    return (chosen = vs.find(v => /en-(US|IN|GB)/i.test(v.lang)) || vs[0]);
  }
  const voicesReady = new Promise(res => { if (!synth || synth.getVoices().length) return res(); synth.addEventListener?.('voiceschanged', res, { once: true }); setTimeout(res, 2000); });
  // Cherry's own recorded voice (female, made once with the Mac's Samantha voice, no API): one clip per sentence in
  // assets/voice, listed in index.json. A sentence with no clip is spoken by the browser instead.
  const VDIR = ['assets', 'voice', ''].join('/');
  const norm = t => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  let clips = {}; const loadClips = () => fetch(VDIR + 'index.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).then(j => { clips = j || {}; }).catch(() => {});
  let clipsReady = loadClips();
  const heard = window.__cherryLines = window.__cherryLines || new Set();   // every sentence Cherry says (to record new clips)
  let talkId = 0, audio = null;
  function hush() { talkId++; synth?.cancel(); if (audio) { audio.pause(); audio = null; } bubble.classList.remove('talking'); }
  const cleanText = text => text.replace(/[✓✗⚠👆▶■⏸🍒🎓🎬]/g, '').replace(/kg\/cm²/g, 'kilograms per square centimetre').replace(/°C/g, ' degrees').replace(/→/g, ' then ').replace(/ · /g, '. ');
  const sentences = t => t.split(/(?<=[.!?:])\s+|\n+/).map(x => x.trim()).filter(x => /[a-z0-9]/i.test(x));
  function playClip(file, my) {
    return new Promise(res => {
      const a = audio = new Audio(VDIR + file); const done = () => { clearTimeout(t); res(); };
      const t = setTimeout(done, 20000); a.onended = done; a.onerror = () => { clearTimeout(t); res(false); }; a.play().catch(() => { clearTimeout(t); res(false); });
      const chk = setInterval(() => { if (my !== talkId) { a.pause(); clearInterval(chk); done(); } else if (a.ended) clearInterval(chk); }, 150);
    });
  }
  function synthSay(line, my) {
    return new Promise(res => {
      if (!synth || my !== talkId) return res();
      const u = new SpeechSynthesisUtterance(line); const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US'; u.rate = 0.98; u.pitch = 1.1;
      const done = () => { clearTimeout(t); res(); };
      const t = setTimeout(done, 1500 + line.length * 85);   // some browsers never fire 'end'
      u.onend = u.onerror = done; synth.speak(u);
    });
  }
  let lastSpoken = '';
  async function speak(text) {
    lastSpoken = text; const lines = sentences(cleanText(text)); lines.forEach(l => heard.add(l));
    if (!voice) return;
    hush(); const my = talkId;
    if (!Object.keys(clips).length) clipsReady = loadClips();
    await Promise.all([clipsReady, voicesReady]);
    await wait(60);   // Chrome can drop speech that is started right after cancel()
    bubble.classList.add('talking');
    for (const line of lines) {
      if (my !== talkId || !voice) break;
      const f = clips[norm(line)];
      if (!(f && await playClip(f, my) !== false)) await synthSay(line, my);
    }
    if (my === talkId) bubble.classList.remove('talking');
  }
  synth?.addEventListener?.('voiceschanged', () => { chosen = null; });
  voiceBtn.onclick = () => { voice = !voice; voiceBtn.textContent = voice ? '🔊' : '🔇'; voiceBtn.setAttribute('aria-pressed', String(voice)); if (!voice) hush(); };

  // ---- open / close
  bubble.onclick = () => { const open = !box.classList.contains('open'); box.classList.toggle('open', open); if (open && !mode) { add('Hello, I am Cherry. Choose Learning to operate the circuit yourself while I guide you, or Training to watch me operate it step by step with a spoken explanation.'); setQuick(); } };
  box.querySelector('.ch-x').onclick = () => { box.classList.remove('open'); stopTraining(); hush(); };
  box.querySelectorAll('.ch-modes button').forEach(b => b.onclick = () => setMode(b.dataset.k));

  function setQuick() {
    const q = mode === 'train' ? [running ? (paused ? ['▶ Resume', resume, 1] : ['⏸ Pause', pause, 1]) : ['▶ Watch again', startTraining, 1], ...(running ? [['■ Stop', stopTraining]] : [])]
      : mode === 'learn' ? [['What next?', nextHint, 1], ['Why this step?', why], ['Repeat', () => speak(lastSpoken)], ['Start again', startLearning]]
      : [];
    quick.innerHTML = ''; for (const [t, f, main] of q) { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (main) b.className = 'main'; b.onclick = f; quick.append(b); }
  }
  function setMode(k) {
    if (mode === k) return; stopTraining(); mode = k; box.classList.add('has-mode');
    box.querySelectorAll('.ch-modes button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
    if (k === 'learn') startLearning(); else startTraining();
  }

  // ---- learning: guide, then judge every tap
  function startLearning() { setQuick(); say('🎓 Learning mode: your turn. You operate, I watch every tap and tell you if it is right or wrong.\n\n👆 First: ' + A.current().text, 'c step'); }
  function why() { const c = A.current(); say(c.done ? 'All steps are done.' : c.why ? c.why : 'This step: ' + c.text, 'c'); }
  function nextHint() { const c = A.current(), w = A.wrong(); say(w ? '⚠ ' + w : c.done ? '✓ All steps are done. ' + c.text : '👆 Next: ' + c.text, w ? 'c bad' : 'c step'); }
  let pending = null;
  document.addEventListener('click', e => {
    if (mode !== 'learn' || box.contains(e.target) || e.target === bubble) return;
    const el = e.target.closest?.('button, [role=button], .part-button, .vnum'); if (!el) return;
    const before = A.current(), id = A.idOf(el), wasWrong = A.wrong();
    clearTimeout(pending); pending = setTimeout(() => judge(before, id, wasWrong), A.settle || 450);
  }, true);
  function judge(before, id, wasWrong) {
    const after = A.current(), w = A.wrong(), name = id ? A.label(id) : '';
    if (!id && after.text === before.text && w === wasWrong) return;          // a tap on something that is not part of the circuit
    if (w && w !== wasWrong) { say('✗ Not right. ' + w + '\n\n👆 ' + after.text, 'c bad'); return; }
    if (!w && wasWrong && !A.transientWrong) { say('✓ Corrected.' + (after.done ? '' : '\n\n👆 Next: ' + after.text), 'c ok'); return; }
    const progressed = after.text !== before.text || (id && before.ids.includes(id));
    if (after.done && !before.done) { say('✓ Correct' + (name ? ' — ' + name : '') + '. ' + after.text + '\nWell done: every step is complete.', 'c ok', 'Correct. ' + after.text + '\nWell done: every step is complete.'); return; }
    if (progressed && !w) { say('✓ Correct' + (name ? ' — ' + name : '') + '.\n\n👆 Next: ' + after.text, 'c ok', 'Correct.\nNext: ' + after.text); return; }
    if (id && !before.done) say('✗ That is not the next step' + (name ? ' (you tapped ' + name + ')' : '') + '.\n\n👆 Do this first: ' + before.text, 'c bad', 'That is not the next step.\nDo this first: ' + before.text);
  }

  // ---- training: Cherry operates the circuit itself
  async function startTraining() {
    if (running) return; running = true; paused = false; const my = ++runId; setQuick();
    const cancelled = () => my !== runId;
    const pre = A.prepare ? await A.prepare() : ''; if (cancelled()) return;
    add('🎬 Training: watch me operate.', 'c'); await speak('Watch me. ' + (A.intro || ''));
    let last = '', same = 0;
    for (let n = 0; n < 80; n++) {
      while (paused && !cancelled()) await wait(200);
      if (cancelled()) return;
      const c = A.current();
      if (c.done) { await say('✓ ' + c.text + ' The demonstration is complete. Switch to Learning to try it yourself.', 'c ok'); break; }
      if (c.text === last) { if (++same > 10) { await say('I could not complete this step: ' + c.text, 'c bad'); break; } }
      else {
        // explain and operate together: the tap happens while Cherry is still talking about it
        same = 0; last = c.text; add('👆 ' + c.text, 'c step'); const talk = speak(c.text + (c.why ? '. ' + c.why : ''));
        await wait(1400); if (cancelled()) return; while (paused && !cancelled()) await wait(200); if (cancelled()) return;
        if (c.ids.length) A.perform(c.ids[0]);
        await Promise.all([talk, wait(A.settle ? A.settle + 600 : 1000)]); if (cancelled()) return;
        continue;
      }
      if (!c.ids.length) { await wait(800); continue; }
      A.perform(c.ids[0]);                                   // the same step again (e.g. hand reducer taps): no new words
      await wait(A.settle ? A.settle + 600 : 1000);
    }
    if (!cancelled()) { running = false; setQuick(); }
  }
  function pause() { paused = true; hush(); setQuick(); add('Paused.'); }
  function resume() { paused = false; setQuick(); }
  function stopTraining() { if (!running) return; runId++; running = false; paused = false; hush(); add('Demonstration stopped.'); setQuick(); }

  return { say };
}
