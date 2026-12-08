"""Banda sonora sintetizada (sin voz): drone de suspense, viento, mar, golpes de corte, truenos, sirena."""
import math
import wave
import numpy as np

SR = 48000


def _lp(x, a):
    """Filtro paso bajo de un polo (a cerca de 1 = más grave)."""
    from scipy.signal import lfilter
    return lfilter([1 - a], [1, -a], x)


def _env(t, a, b, fi=0.5, fo=0.5):
    return np.clip((t - a) / fi, 0, 1) * np.clip((b - t) / fo, 0, 1)


def build(path, dur):
    from scipy.signal import butter, sosfilt
    n = int(SR * dur)
    t = np.arange(n) / SR
    r = np.random.default_rng(1)
    out = np.zeros((n, 2))

    # --- drone grave (dos sierras desafinadas, filtradas) con evolución armónica
    def saw(f):
        ph = np.cumsum(f / SR)
        return 2 * (ph % 1) - 1
    root = 55.0 * np.where(t < 32, 1.0, np.where(t < 55, 2 ** (-1 / 12), 2 ** (-3 / 12)))
    dr = saw(root) + saw(root * 1.004) + 0.6 * saw(root * 1.498) + 0.4 * saw(root * 0.5)
    sos = butter(2, 260, "low", fs=SR, output="sos")
    dr = sosfilt(sos, dr)
    swell = 0.55 + 0.45 * np.sin(2 * math.pi * t / 9.0) ** 2
    lvl = 0.16 * np.clip(t / 3, 0, 1) * swell * (1 - 0.6 * _env(t, 54.7, 55.4, 0.2, 0.2))
    out += (dr * lvl)[:, None]

    # --- cluster agudo inquietante (senos) en la investigación y final
    for f, a in ((659.3, 0.012), (698.5, 0.010), (987.8, 0.006)):
        e = _env(t, 41, 55, 2, 1.5) + _env(t, 58, dur, 3, 2)
        trem = 0.6 + 0.4 * np.sin(2 * math.pi * 4.3 * t + f)
        out[:, 0] += a * np.sin(2 * math.pi * f * t) * e * trem
        out[:, 1] += a * np.sin(2 * math.pi * f * 1.002 * t) * e * trem

    # --- viento (ruido rosa filtrado con modulación)
    wn = r.standard_normal((n, 2))
    sosw = butter(2, [250, 1800], "band", fs=SR, output="sos")
    wind = sosfilt(sosw, wn, axis=0)
    gust = 0.5 + 0.5 * np.sin(2 * math.pi * t / 5.3) * np.sin(2 * math.pi * t / 2.1 + 1)
    storm = 0.35 + 0.65 * (_env(t, 21.5, 32.3, 0.6, 0.5) + _env(t, 55, dur, 1, 2))
    storm = np.clip(storm - 0.3 * _env(t, 5, 13, 0.4, 0.4) - 0.2 * _env(t, 13, 22, 0.3, 0.3), 0.08, 1)
    out += wind * (0.05 * gust * storm)[:, None]

    # --- mar (ruido grave con oleaje)
    sosm = butter(2, 500, "low", fs=SR, output="sos")
    sea = sosfilt(sosm, r.standard_normal((n, 2)), axis=0)
    waves = (0.4 + 0.6 * np.clip(np.sin(2 * math.pi * t / 3.4), 0, 1) ** 2)
    sea_lvl = 0.22 * waves * (0.4 + 0.6 * storm) * (1 - 0.8 * _env(t, 5, 13, 0.4, 0.4)) * (1 - 0.7 * _env(t, 13, 22, 0.3, 0.3))
    out += sea * sea_lvl[:, None]

    # --- golpes de corte (sub-bass) en momentos clave
    def boom(t0, amp=0.6, f0=60):
        i0 = int(t0 * SR)
        L = int(1.8 * SR)
        if i0 >= n:
            return
        tt = np.arange(min(L, n - i0)) / SR
        s = np.sin(2 * math.pi * (f0 * tt - 18 * tt * tt)) * np.exp(-tt * 3.0)
        s += 0.3 * _lp(r.standard_normal(len(tt)), 0.97) * np.exp(-tt * 6) * 4
        out[i0:i0 + len(tt)] += (amp * s)[:, None]
    for tb in (0.05, 5.0, 13.0, 22.0, 32.0, 41.2, 43.0, 55.25, 65.0):
        boom(tb, 0.5 if tb not in (41.2, 65.0) else 0.75)

    # --- truenos (sincronizados con los relámpagos)
    def thunder(t0, amp=0.5):
        i0 = int(t0 * SR)
        L = int(3.5 * SR)
        if i0 >= n:
            return
        tt = np.arange(min(L, n - i0)) / SR
        nz = r.standard_normal((len(tt), 2))
        nz = sosfilt(butter(2, 180, "low", fs=SR, output="sos"), nz, axis=0) * 6
        crack = sosfilt(butter(2, 2500, "low", fs=SR, output="sos"), r.standard_normal((len(tt), 2)), axis=0)
        e = np.exp(-tt * 1.3) * (0.6 + 0.4 * np.sin(tt * 11) ** 2)
        out[i0:i0 + len(tt)] += amp * (nz * e[:, None] + crack * np.exp(-tt * 12)[:, None] * 0.8)
    for tt_ in (22.9, 24.6, 28.4, 30.6, 56.2, 62.4):
        thunder(tt_, 0.45)

    # --- sirena de vapor del Hesperus
    i0, i1 = int(37.3 * SR), int(38.6 * SR)
    tt = t[i0:i1] - 37.3
    horn = (np.sin(2 * math.pi * 110 * tt) + 0.5 * np.sin(2 * math.pi * 165 * tt) + 0.3 * np.sin(2 * math.pi * 220 * tt))
    horn = sosfilt(butter(2, 900, "low", fs=SR, output="sos"), horn)
    he = np.clip(tt / 0.15, 0, 1) * np.clip((1.3 - tt) / 0.3, 0, 1)
    out[i0:i1] += (0.22 * horn * he)[:, None]
    # silbido de la bengala
    i0, i1 = int(37.2 * SR), int(38.9 * SR)
    tt = t[i0:i1] - 37.2
    fw = 1800 + 1400 * tt
    whis = np.sin(2 * math.pi * np.cumsum(fw) / SR) * np.exp(-tt * 1.5) * 0.03
    out[i0:i1] += whis[:, None]

    # --- pulso tipo latido (tensión) en el descubrimiento
    for k, tb in enumerate(np.arange(39.0, 43.0, 0.75)):
        boom(tb, 0.28, 48)

    # --- crujido de la puerta
    i0 = int(41.5 * SR)
    L = int(1.1 * SR)
    tt = np.arange(L) / SR
    f = 180 + 60 * np.sin(tt * 9) + 40 * tt
    creak = np.sign(np.sin(2 * math.pi * np.cumsum(f) / SR)) * (r.random(L) > 0.4)
    creak = sosfilt(butter(2, [300, 2500], "band", fs=SR, output="sos"), creak) * np.exp(-tt * 1.5) * 0.12
    out[i0:i0 + L] += creak[:, None]

    # fundido final y normalización
    out *= np.clip((dur - t) / 1.2, 0, 1)[:, None]
    out *= np.clip(t / 0.3, 0, 1)[:, None]
    peak = np.abs(out).max()
    out = out / peak * 0.89
    out = np.tanh(out * 1.2) / np.tanh(1.2)
    pcm = (out * 32000).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
