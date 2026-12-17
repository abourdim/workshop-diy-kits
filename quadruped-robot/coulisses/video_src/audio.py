"""Synthesize the teaser's sound: a low bed, clicks on cuts, servo buzzes while walking and on the end card."""
import wave
import numpy as np

SR, DUR = 48000, 20.0
t = np.arange(int(SR * DUR)) / SR
out = np.zeros_like(t)
rng = np.random.default_rng(7)


def env(t0, a, d, length):
    """Attack/decay envelope starting at t0."""
    x = t - t0
    e = np.where(x < 0, 0, np.where(x < a, x / a, np.exp(-(x - a) / d)))
    return np.where(x > length, 0, e)


def lowpass(x, k):
    return np.convolve(x, np.ones(k) / k, mode='same')


# 1. bed: low drone that swells and fades, quiet
bed = 0.5 * np.sin(2 * np.pi * 55 * t) + 0.3 * np.sin(2 * np.pi * 82.5 * t) + 0.15 * np.sin(2 * np.pi * 110 * t + 0.3 * np.sin(2 * np.pi * 0.2 * t))
bed_env = np.clip(t / 1.5, 0, 1) * np.clip((19.8 - t) / 1.2, 0, 1)
bed_env *= np.where(t < 16.2, 1.0, 0.55)  # duck under the end card
out += 0.10 * bed * bed_env

# 2. clicks on cuts and on key words
noise = rng.standard_normal(len(t))
for c, g in [(0.5, .5), (2.3, .9), (4.2, .7), (8.2, .7), (12.2, .7), (16.2, .5)]:
    click = noise * env(c, 0.001, 0.012, 0.08)
    thump = np.sin(2 * np.pi * 70 * (t - c)) * env(c, 0.002, 0.09, 0.4)
    out += g * (0.35 * lowpass(click, 6) + 0.5 * thump)


def servo(t0, length, gain, f0=240.0):
    """SG90-like buzz: a gear-rattling sawtooth with a short pitch glide."""
    x = t - t0
    m = (x >= 0) & (x < length)
    f = f0 + 60 * np.clip(x / length, 0, 1)
    phase = 2 * np.pi * np.cumsum(np.where(m, f, 0)) / SR
    saw = 2 * ((phase / (2 * np.pi)) % 1) - 1
    gear = 1 + 0.35 * np.sign(np.sin(2 * np.pi * 37 * x))
    e = np.clip(x / 0.01, 0, 1) * np.clip((length - x) / 0.03, 0, 1) * m
    return gain * lowpass(saw * gear, 4) * e


# 3. walking: one buzz per half-cycle of the trot (0.45 s), from the button press
press, T = 12.9, 0.9
k = 0
while press + k * T / 2 < 16.1:
    out += servo(press + k * T / 2 + 0.02, 0.26, 0.10, 220 + 25 * (k % 2))
    k += 1

# 4. end card: two servo moves on the words, then a final tick
out += servo(16.55, 0.32, 0.16, 200)
out += servo(17.35, 0.22, 0.16, 260)
out += 0.4 * lowpass(noise * env(17.6, 0.001, 0.01, 0.05), 5)

# master: soft limit and fades
out *= np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.4, 0, 1)
out = np.tanh(out * 1.6) / np.tanh(1.6)
out *= 0.8 / np.max(np.abs(out))
pcm = (out * 32767).astype(np.int16)
stereo = np.repeat(pcm[:, None], 2, axis=1)
with wave.open('teaser_audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(stereo.tobytes())
print('ok', len(pcm) / SR, 's')
