# Light, quirky explainer music made in code (like the reference): plucked marimba melody, pizzicato bass, soft shaker, 104 bpm.
import numpy as np, subprocess, sys
SR = 44100; BPM = 104; B = 60 / BPM; DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 22.0
N = int(DUR * SR); out = np.zeros(N); rng = np.random.default_rng(5)
def note(m): return 440 * 2 ** ((m - 69) / 12)
def add(sig, t, g):
    i = int(t * SR); j = min(N, i + len(sig))
    if i < N: out[i:j] += g * sig[: j - i]
def marimba(f, d=0.5):
    k = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * f * k) + 0.25 * np.sin(2 * np.pi * f * 4 * k) * np.exp(-k * 30)) * np.exp(-k * 7)
def pluck(f, d=0.45):
    k = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * f * k) + 0.4 * np.sin(2 * np.pi * 2 * f * k)) * np.exp(-k * 9) * np.minimum(1, k * 400)
def shaker():
    n = int(0.06 * SR); x = rng.standard_normal(n); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); X[f < 5000] = 0
    return np.fft.irfft(X, n) * np.exp(-np.arange(n) / SR * 60)
# C major-ish quirky progression: C, Am, F, G — melody bounces on the off-beats
chords = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]
mel = [72, 76, 79, 76, 74, 72, 69, 72, 72, 74, 77, 74, 71, 74, 79, 77]
bar = 4 * B; t = 0.0; i = 0
while t < DUR:
    ch = chords[(i // 4) % 4] if False else chords[int(t // bar) % 4]
    beat = int(round(t / B))
    add(pluck(note(ch[0] - 12)), t, 0.35) if beat % 2 == 0 else add(pluck(note(ch[2] - 12)), t, 0.25)
    add(marimba(note(mel[i % len(mel)])), t + B / 2, 0.16)
    if beat % 4 == 1: add(marimba(note(ch[1] + 12), 0.3), t + B * 0.75, 0.08)
    add(shaker(), t, 0.05); add(shaker(), t + B / 2, 0.08)
    t += B; i += 1
out *= np.interp(np.arange(N) / SR, [0, 0.4, DUR - 1.2, DUR], [0, 1, 1, 0])
out = np.tanh(out * 1.4) / 1.4
raw = (np.clip(np.stack([out, out], 1), -1, 1) * 32767).astype(np.int16).tobytes()
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", "192k", "assets/audio/music.mp3"], input=raw, check=True)
print("music", DUR)
