"""Render both SHIVAI performances to a staging directory.

Usage: python3 scripts/render-indian-voice.py MODEL_DIR OUTPUT_DIR
MODEL_DIR is a trusted local snapshot of sulabhkatiyar/indic-tiny-tts-english
(c2b1dd7607a2198483a7373a4d861e6663cc1c7c). Requires numpy, scipy,
onnxruntime and ffmpeg. Use a fresh directory when changing the settings.
"""
import argparse
import concurrent.futures
import json
from pathlib import Path
import re
import subprocess
import sys

INDEX = Path(__file__).resolve().parents[1] / 'dist/assets/voice/index.json'
DIGITS = 'zero one two three four five six seven eight nine'.split()


def speakable(text):
    # Index keys lose case, punctuation and decimal points during lookup.
    text = re.sub(r'^in mode (\d) ', r'In mode \1, ', text)
    text = re.sub(r'(\d) (?=valve |blower |standard blower )', r'\1, ', text)
    text = re.sub(r'\b0 (\d{1,2})\b', lambda m: 'zero point ' + ' '.join(DIGITS[int(n)] for n in m[1]), text)
    text = re.sub(r'\bpump 40 15\b', 'pump forty fifteen', text)
    text = re.sub(r'\bpump 5 17\b', 'pump five seventeen', text)
    text = re.sub(r'\b(1\d\d)\b', lambda m: ' '.join(DIGITS[int(n)] for n in m[1]), text)
    text = re.sub(r'\b(stbd|pg|h2|i|shivai)\b', lambda m: {
        'stbd': 'starboard', 'pg': 'P G', 'h2': 'H two', 'i': 'I', 'shivai': 'Shivai'
    }[m[1]], text)
    for a,b in [('hello I am Shivai your trainer', "Hello, I'm Shivai, your trainer"),
                (' or training ', ', or training '), (' or learning ', ', or learning '),
                (' step by step', ', step by step'), (' so the ', ', so the '),
                (' and the filter ', ', and the filter '), (' a few times until ', ' a few times, until '),
                ('the battery pits the battery breakers', 'the battery pits, the battery breakers'),
                ('kilograms per square centimetre the ', 'kilograms per square centimetre, the '),
                (' it sends ', '. It sends '), (' it the water comes ', ' it. The water comes '),
                (' there one pump', ' there. One pump')]:
        text = text.replace(a,b)
    return text[0].upper() + text[1:] + ('?' if text.startswith(('what ', 'why ', 'how ')) else '.')


def render(item):
    import numpy as np
    from scipy import signal

    i, (line, name) = item
    if not re.fullmatch(r'[a-z0-9-]+\.m4a', name):
        raise ValueError(name)
    for v in (1, 2):
        out = args.output / str(v) / name
        if out.exists():
            continue
        seed = i * 17 + v + 450
        rng = np.random.default_rng(seed)
        text = speakable(line)
        if v == 2:
            text = text.replace('I am ', "I'm ").replace('let us ', "let's ")
            text = text.replace('Let us ', "Let's ").replace('I will ', "I'll ")
        speed = (.895 if v == 1 else 1.015) + rng.uniform(-.018, .018)
        if any(c.isdigit() for c in line):
            speed -= .038
        x = model.synthesize(text, voice='female', speed=speed, seed=seed)
        if len(x) < 2500 or not np.isfinite(x).all():
            raise ValueError(line)

        # A brighter lecture delivery and a lower, softer conversational reading.
        x = signal.resample_poly(x, 100, 104 if v == 1 else 94)
        highpass = signal.butter(2, 105 if v == 1 else 80, btype='highpass', fs=24000, output='sos')
        x = signal.sosfilt(highpass, x)
        if v == 1:
            x += .14 * signal.sosfilt(signal.butter(1, 1800, btype='highpass', fs=24000, output='sos'), x)
        x *= .102 / max(.007, x.std())
        x = np.r_[np.zeros(960), x, np.zeros(3100)]

        # Filtered room tone and soft early reflections stay inside the clip.
        band = signal.butter(2, [95, 760], btype='bandpass', fs=24000, output='sos')
        room = signal.sosfilt(band, rng.normal(size=len(x)))
        room *= .0023 / room.std()
        for ms, gain in [(17, .047), (31, .028), (53, .018)]:
            room += gain * np.roll(x, ms * (24 if v == 1 else 28))
        y = .96 * np.tanh((x + room) / .96)
        y[:900] *= np.linspace(0, 1, 900)
        y[-2250:] *= np.linspace(1, 0, 2250)
        tmp = out.with_suffix('.tmp.m4a')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', '24000',
                        '-ac', '1', '-i', '-', '-c:a', 'aac', '-b:a', '64k',
                        '-movflags', '+faststart', '-y', str(tmp)],
                       input=y.astype('<f4').tobytes(), check=True)
        tmp.replace(out)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('model', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    sys.path.insert(0, str(args.model.resolve()))
    from indic_tiny_tts import TinyTTSOnnx
    model = TinyTTSOnnx(str(args.model.resolve()), threads=1)
    for v in ('1', '2'):
        (args.output / v).mkdir(exist_ok=True, parents=True)
    items = list(enumerate(json.loads(INDEX.read_text()).items()))
    with concurrent.futures.ThreadPoolExecutor(3) as pool:
        for i, _ in enumerate(pool.map(render, items), 1):
            if i % 50 == 0 or i == len(items):
                print(i, flush=True)
