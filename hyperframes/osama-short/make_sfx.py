# Small cartoon sound effects at the cues build.mjs writes (cues.json): swish on cuts, pops, a slap, a thud, a snip, a scribble, wind.
import json, numpy as np, subprocess
C = json.load(open("cues.json")); SR = 44100; N = int((C["dur"] + 0.5) * SR); out = np.zeros(N); rng = np.random.default_rng(9)
def bp(x, lo, hi): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def env(n, a, r): e = np.ones(n); na, nr = int(a * SR), int(r * SR); e[:na] = np.linspace(0, 1, na); e[n - nr:] *= np.linspace(1, 0, nr); return e
def k(d): return np.arange(int(d * SR)) / SR
S = {
  "swish": lambda: bp(rng.standard_normal(int(0.25 * SR)), 800, 6000) * np.sin(np.linspace(0, np.pi, int(0.25 * SR))) ** 2 * 0.35,
  "whoosh": lambda: bp(rng.standard_normal(int(0.5 * SR)), 300, 3000) * np.sin(np.linspace(0, np.pi, int(0.5 * SR))) ** 2 * 0.6,
  "pop": lambda: np.sin(2 * np.pi * np.cumsum(900 * np.exp(-k(0.12) * 25)) / SR) * np.exp(-k(0.12) * 30) * 0.8,
  "slap": lambda: bp(rng.standard_normal(int(0.15 * SR)), 300, 5000) * np.exp(-k(0.15) * 40) * 1.2,
  "thud": lambda: (np.sin(2 * np.pi * 80 * k(0.35) * (1 - 0.3 * k(0.35))) * np.exp(-k(0.35) * 14) + bp(rng.standard_normal(int(0.35 * SR)), 100, 1500) * np.exp(-k(0.35) * 30) * 0.4),
  "snip": lambda: np.concatenate([bp(rng.standard_normal(int(0.04 * SR)), 3000, 9000) * np.exp(-k(0.04) * 80), np.zeros(int(0.06 * SR)), bp(rng.standard_normal(int(0.04 * SR)), 3000, 9000) * np.exp(-k(0.04) * 80)]) * 0.9,
  "scribble": lambda: bp(rng.standard_normal(int(1.3 * SR)), 2000, 8000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 7 * k(1.3)))) * env(int(1.3 * SR), 0.05, 0.1) * 0.25,
  "truck": lambda: (bp(rng.standard_normal(int(2.8 * SR)), 60, 400) * 1.6 + np.sin(2 * np.pi * 55 * k(2.8)) * 0.2) * np.sin(np.linspace(0, np.pi, int(2.8 * SR))) * 0.6,
  "fire": lambda: (bp(rng.standard_normal(int(2.2 * SR)), 300, 4000) * (0.4 + 0.6 * (rng.random(int(2.2 * SR)) > 0.995)) ) * env(int(2.2 * SR), 0.2, 0.4) * 0.5,
  "click": lambda: bp(rng.standard_normal(int(0.03 * SR)), 2000, 8000) * np.exp(-k(0.03) * 200) * 0.8,
  "brush": lambda: bp(rng.standard_normal(int(1.5 * SR)), 1500, 7000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 2 * k(1.5)))) * env(int(1.5 * SR), 0.05, 0.1) * 0.3,
  "sting": lambda: (np.sin(2 * np.pi * 110 * k(0.9)) + np.sin(2 * np.pi * 116.5 * k(0.9)) + 0.5 * np.sin(2 * np.pi * 220 * k(0.9))) * np.exp(-k(0.9) * 4) * 0.35,
  "marker": lambda: bp(rng.standard_normal(int(0.6 * SR)), 1000, 5000) * env(int(0.6 * SR), 0.02, 0.1) * 0.35,
  "wind": lambda: bp(rng.standard_normal(int(1.0 * SR)), 200, 1200) * np.sin(np.linspace(0, np.pi, int(1.0 * SR))) * 0.5,
}
for name, t in C["cues"]:
    s = S[name](); i = int(t * SR); j = min(N, i + len(s)); out[i:j] += s[: j - i]
out = np.tanh(out * 1.2) / 1.2
raw = (np.clip(np.stack([out, out], 1), -1, 1) * 32767).astype(np.int16).tobytes()
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", "192k", "assets/audio/sfx.mp3"], input=raw, check=True)
print("sfx ok")
