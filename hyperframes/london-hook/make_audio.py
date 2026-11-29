# Wind bed, a wedding bell that turns sour, thunder and a deep hit on «به قتل», a low drone under the graves.
import numpy as np, subprocess
SR = 44100; TOTAL = 5.3; N = int(TOTAL * SR); t = np.arange(N) / SR; rng = np.random.default_rng(3)
def lpf(x, fc): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[f > fc] = 0; return np.fft.irfft(X, len(x))
def bpf(x, lo, hi): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def add(buf, sig, sec, g=1.0):
    i = int(sec * SR); j = min(len(buf), i + len(sig))
    if i < len(buf): buf[i:j] += g * sig[: j - i]
mix = np.zeros(N)
wind = bpf(rng.standard_normal(N), 150, 1400) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.4 * t) ** 2) * 0.05
mix += wind * np.interp(t, [0, 0.4, TOTAL], [0, 1, 1])
def bell(f, dur, g):
    k = np.arange(int(dur * SR)) / SR
    return g * sum(a * np.sin(2 * np.pi * f * m * k) for m, a in [(1, 1), (2.01, 0.5), (3.02, 0.25), (4.2, 0.15)]) * np.exp(-k * 2.2)
add(mix, bell(784, 2.5, 0.10), 0.22); add(mix, bell(988, 2.5, 0.07), 0.62); add(mix, bell(740, 2.5, 0.08), 1.65)  # music-box notes
add(mix, bell(698, 2.5, 0.07), 2.15)  # the sour note
k = np.arange(int(2.0 * SR)) / SR; drone = (np.sin(2 * np.pi * 55 * k) + 0.6 * np.sin(2 * np.pi * 58.3 * k)) * np.interp(k, [0, 1.5, 2.0], [0, 1, 1])
add(mix, drone * 0.10, 1.5)
th = lpf(rng.standard_normal(int(2.5 * SR)), 220) * 8 + bpf(rng.standard_normal(int(2.5 * SR)), 300, 3000) * 0.5
k = np.arange(len(th)) / SR; th *= np.exp(-k * 1.6) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 2.5 * k))) * np.interp(k, [0, 0.03], [0, 1])
add(mix, th * 0.22, 3.42)
k = np.arange(int(1.4 * SR)) / SR; hit = np.sin(2 * np.pi * 48 * k * (1 - 0.25 * k)) * np.exp(-k * 3)
add(mix, hit * 0.45, 3.53)
k = np.arange(int(1.8 * SR)) / SR; low = (np.sin(2 * np.pi * 41 * k) + 0.5 * np.sin(2 * np.pi * 61.5 * k)) * np.interp(k, [0, 0.6, 1.8], [0, 1, 0.7])
add(mix, low * 0.12, 3.9)
mix *= np.interp(t, [0, 0.15, TOTAL - 0.25, TOTAL], [0, 1, 1, 0.6])
mix = np.tanh(mix * 1.2) / 1.2
raw = (np.clip(np.stack([mix, mix], 1), -1, 1) * 32767).astype(np.int16).tobytes()
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", "192k", "assets/audio/fx.mp3"], input=raw, check=True)
