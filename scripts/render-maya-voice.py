"""Render SHIVAI's lines with Maya 2 Native (Maya Research, Apache-2.0) through mlx-audio (MIT) on Apple silicon.

Usage:
  VENV/bin/python scripts/render-maya-voice.py OUTPUT_DIR --voice NAME            # a built-in Maya voice
  VENV/bin/python scripts/render-maya-voice.py OUTPUT_DIR --ref REF.wav --ref-text "exact words in REF"   # clone
  options: --only N (first N lines, for tests), --lines 1,5,9 (pick lines by number)
Needs: pip install mlx-audio soundfile; ffmpeg. Output: OUTPUT_DIR/1/<file> (Vocal 1) and OUTPUT_DIR/2/<file> (Vocal 2).
The voice is used as Maya produces it: no effects, pitch or speed changes. Finished clips are skipped (resumable).
"""
import argparse, json, subprocess, time
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / 'dist/assets/voice/index.json'
_src = (ROOT / 'scripts/render-indian-voice.py').read_text().split('def render')[0]
_g = {'__file__': str(ROOT / 'scripts/render-indian-voice.py')}; exec(_src, _g)
speakable = _g['speakable']          # the same pronunciation rules as before (valve numbers, STBD, H2 ...)
import re as _re
def maya_text(line):
    t = speakable(line)
    t = _re.sub(r'\biii\b', 'three', t, flags=_re.I)                   # III compartment: Maya read it as "Italy"
    t = _re.sub(r'\b(inlet|outlet|Open) (\d+) ', r'\1, \2, ', t)       # pause around valve numbers in lists
    t = _re.sub(r'\bexa\b', 'E X A', t, flags=_re.I)
    t = _re.sub(r'\b([fecm]) ([er])\b', lambda m: m[1].upper() + ' ' + m[2].upper(), t)   # F/E, E/R, M/R, C/R compartments
    t = _re.sub(r'\b(\d+) l\b', r'\1 litres', t)
    t = _re.sub(r'\b[Cc]ooler (\d) (\d+) (\d+)', r'Cooler \1, valves \2 and \3,', t)   # cooler 1 (35 / 40)
    t = _re.sub(r'lined up (\d+) (\d+) open', r'lined up, \1 and \2 open', t)
    t = _re.sub(r'lined up (\d+) open', r'lined up, \1 open', t)
    return t

ap = argparse.ArgumentParser()
ap.add_argument('out', type=Path)
ap.add_argument('--voice'); ap.add_argument('--ref'); ap.add_argument('--ref-text')
ap.add_argument('--model', default='maya-research/maya2-native')
ap.add_argument('--only', type=int, default=0); ap.add_argument('--lines', default='')
args = ap.parse_args()
assert bool(args.voice) != bool(args.ref), 'give --voice or --ref'

from mlx_audio.tts.utils import load
model = load(args.model)
items = list(enumerate(json.loads(INDEX.read_text()).items(), 1))
if args.lines: keep = {int(n) for n in args.lines.split(',')}; items = [x for x in items if x[0] in keep]
if args.only: items = items[:args.only]
for v in ('1', '2'): (args.out / v).mkdir(parents=True, exist_ok=True)

def say(text):
    kw = dict(voice=args.voice) if args.voice else dict(ref_audio=args.ref, ref_text=args.ref_text, ref_lang='en')
    r = next(model.generate(text, lang_code='en', **kw))
    return np.array(r.audio, dtype=np.float32).ravel(), r.sample_rate

t0, done = time.time(), 0
for n, (line, name) in items:
    for v in ('1',):                                  # client, 25 Dec 2026: one voice only
        out = args.out / v / name
        if out.exists(): continue
        text = maya_text(line)
        if v == '2':
            for a, b in [('I am ', "I'm "), ('let us ', "let's "), ('Let us ', "Let's "), ('I will ', "I'll ")]: text = text.replace(a, b)
        x, sr = say(text)
        if len(x) < sr * 0.3: x, sr = say(text)          # retry an empty take once
        x = np.r_[np.zeros(int(sr * .06), np.float32), x, np.zeros(int(sr * .12), np.float32)]
        tmp = out.with_suffix('.tmp.m4a')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-',
                        '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', '-y', str(tmp)],
                       input=x.tobytes(), check=True)
        tmp.replace(out); done += 1
    if n % 10 == 0 or n == items[-1][0]:
        el = time.time() - t0; left = sum(1 for m, (l, f) in items if m > n) * 2
        print(f'line {n}  {done} clips  {el / 60:.1f} min  ~{el / max(done, 1) * left / 60:.0f} min left', flush=True)
