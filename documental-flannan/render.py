"""Render del mini documental: fotogramas -> ffmpeg (H.264 1080x1920, 30 fps) + audio + subtítulos .srt.

Uso:
  python render.py                 # video completo
  python render.py --preview 1.0 14.5 33   # fotogramas sueltos a JPG
"""
import argparse
import math
import os
import subprocess
import sys
from multiprocessing import Pool

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

from engine import W, H, FPS, DATA, HERE, grade, smooth
import shots as S

FONT_OSW = os.path.join(DATA, "Oswald.ttf")
FONT_CIN = os.path.join(DATA, "Cinzel.ttf")
_fonts = {}


def font(path, size, var):
    k = (path, size, var)
    if k not in _fonts:
        f = ImageFont.truetype(path, size)
        try:
            f.set_variation_by_name(var)
        except Exception:
            pass
        _fonts[k] = f
    return _fonts[k]


def wrap(text, f, maxw):
    out = []
    for para in text.split("\n"):
        words, line = para.split(), ""
        for w_ in words:
            test = (line + " " + w_).strip()
            if f.getlength(test) <= maxw:
                line = test
            else:
                out.append(line)
                line = w_
        out.append(line)
    return out


def fade_in_out(t, a, b, fi=0.3, fo=0.3):
    return float(smooth(a, a + fi, t) * (1 - smooth(b - fo, b, t)))


def draw_overlay(frame_u8, t, labels):
    img = Image.fromarray(frame_u8)
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sh = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(ov)
    ds = ImageDraw.Draw(sh)

    def text(x, y, s, f, fill, alpha, anchor="mm", shadow=True, spacing=0):
        a = int(255 * alpha)
        if a <= 2:
            return
        if spacing:
            # tracking manual
            total = sum(f.getlength(ch) for ch in s) + spacing * (len(s) - 1)
            cx = x - total / 2 if anchor[0] == "m" else x
            for ch in s:
                if shadow:
                    ds.text((cx + 3, y + 4), ch, font=f, fill=int(200 * alpha), anchor="l" + anchor[1])
                d.text((cx, y), ch, font=f, fill=fill + (a,), anchor="l" + anchor[1])
                cx += f.getlength(ch) + spacing
            return
        if shadow:
            ds.text((x + 3, y + 4), s, font=f, fill=int(220 * alpha), anchor=anchor)
        d.text((x, y), s, font=f, fill=fill + (a,), anchor=anchor)

    # rótulo de recreación
    for a_, b_ in S.RECREATION:
        al = fade_in_out(t, a_, b_, 0.4, 0.4) * 0.75
        if al > 0:
            text(60, 130, "RECREACIÓN ILUSTRATIVA", font(FONT_OSW, 28, b"Light"), (230, 230, 225), al, anchor="lm",
                 spacing=4)

    # rótulos de la toma
    for lb in labels:
        al = lb.get("alpha", 1.0)
        k = lb["kind"]
        if k == "map":
            col = (255, 110, 90) if lb.get("accent") else (240, 240, 232)
            fm = font(FONT_OSW, lb["size"], b"Medium")
            half = (fm.getlength(lb["text"]) + 3 * len(lb["text"])) / 2
            lb["x"] = min(max(lb["x"], 45 + half), W - 45 - half)
            text(lb["x"], lb["y"], lb["text"], font(FONT_OSW, lb["size"], b"Medium"), col, al, spacing=3)
        elif k == "name":
            ta = al * lb.get("_fade", 1.0)
            x, y = lb["x"], lb["y"]
            d.rectangle([x - 22, y - 40, x - 14, y + 70], fill=(220, 60, 50, int(255 * ta)))
            text(x, y, lb["text"].upper(), font(FONT_OSW, lb["size"], b"SemiBold"), (245, 245, 240), ta, anchor="lm")
            text(x + 2, y + 56, lb["sub"].upper(), font(FONT_OSW, 34, b"Light"), (215, 215, 210), ta, anchor="lm",
                 spacing=5)
        elif k == "date":
            text(lb["x"], lb["y"], lb["text"], font(FONT_CIN, lb["size"], b"Bold"), (240, 236, 225), al * lb.get("_fade", 1))

    # títulos grandes
    for a_, b_, s in S.TITLES:
        al = fade_in_out(t, a_, b_, 0.35, 0.35)
        if al <= 0:
            continue
        final = s.startswith("¿")
        f = font(FONT_OSW, 112 if not final else 120, b"Bold")
        lines = s.split("\n")
        lh = 128
        yc = 470 if b_ < 6 else 1180
        y0 = yc - (len(lines) - 1) * lh / 2
        rise = (1 - smooth(a_, a_ + 0.6, t)) * 30
        for i, ln in enumerate(lines):
            col = (255, 255, 250) if not final else (255, 236, 220)
            text(W / 2, y0 + i * lh + rise, ln, f, col, al, spacing=4)
        yb = y0 + (len(lines) - 1) * lh + 95 + rise
        d.rectangle([W / 2 - 70, yb, W / 2 + 70, yb + 7], fill=(220, 60, 50, int(255 * al)))

    # subtítulos
    for a_, b_, s in S.SUBS:
        al = fade_in_out(t, a_, b_, 0.15, 0.15)
        if al <= 0:
            continue
        f = font(FONT_OSW, 47, b"Regular")
        lines = wrap(s, f, 920)
        lh = 62
        top = 1400
        hbox = lh * len(lines) + 34
        wbox = max(f.getlength(l) for l in lines) + 60
        d.rounded_rectangle([W / 2 - wbox / 2, top, W / 2 + wbox / 2, top + hbox], radius=14,
                            fill=(5, 8, 12, int(150 * al)))
        for i, ln in enumerate(lines):
            text(W / 2, top + 17 + lh / 2 + i * lh, ln, f, (250, 250, 245), al, shadow=False)

    sh = sh.filter(ImageFilter.GaussianBlur(6))
    black = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    black.putalpha(sh)
    img = img.convert("RGBA")
    img = Image.alpha_composite(img, black)
    img = Image.alpha_composite(img, ov)
    return np.asarray(img.convert("RGB"))


GRADES = {
    "s4": dict(contrast=1.15, sat=0.7, tint=np.array([0.92, 1.0, 1.1], np.float32)),
    "s7": dict(contrast=1.15, sat=0.75, tint=np.array([0.95, 1.0, 1.1], np.float32)),
    "s3": dict(contrast=1.1, sat=0.9, tint=np.array([1.0, 0.98, 0.98], np.float32)),
    "s2": dict(contrast=1.05, sat=0.95, vig=0.45, grain=0.025),
}


def render_frame(fidx):
    t = fidx / FPS
    for (a, b, fn) in S.TIMELINE:
        if a <= t < b or (fn is S.TIMELINE[-1][2] and t >= a):
            break
    tl = t - a
    img, labels = fn(tl, b - a, fidx)
    # fundido de rótulos de nombre y fecha
    for lb in labels:
        if lb["kind"] in ("name", "date"):
            lb["_fade"] = float(smooth(0.25, 0.6, tl) * (1 - smooth((b - a) - 0.35, (b - a) - 0.05, tl)))
    key = fn.__name__[:2]
    g = GRADES.get(key, {})
    img = grade(img, fidx, **g)
    # fundidos generales
    fade = smooth(0.0, 0.5, t) * (1 - smooth(S.DURATION - 0.6, S.DURATION, t) * 0.0)
    if 54.75 <= t < 55.25:  # pausa negra antes del final
        fade *= abs(t - 55.0) / 0.25
    if t >= 64.8:  # oscurecer imagen bajo la pregunta final
        fade *= 1 - 0.45 * smooth(64.8, 65.6, t)
    img = img * fade
    u8 = (np.clip(img, 0, 1) * 255 + 0.5).astype(np.uint8)
    return draw_overlay(u8, t, labels).tobytes()


def write_srt(path):
    def ts(x):
        ms = int(round(x * 1000))
        return "%02d:%02d:%02d,%03d" % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)
    items = [(a, b, s.replace("\n", " ")) for a, b, s in S.TITLES[:1]] + list(S.SUBS) + \
            [(a, b, s.replace("\n", " ")) for a, b, s in S.TITLES[1:]]
    items.sort()
    with open(path, "w", encoding="utf-8") as f:
        for i, (a, b, s) in enumerate(items, 1):
            f.write(f"{i}\n{ts(a)} --> {ts(b)}\n{s}\n\n")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--preview", nargs="*", type=float)
    ap.add_argument("--out", default=os.path.join(HERE, "flannan_documental_9x16.mp4"))
    ap.add_argument("--jobs", type=int, default=os.cpu_count())
    ap.add_argument("--start", type=float, default=0.0)
    ap.add_argument("--end", type=float, default=S.DURATION)
    a = ap.parse_args()
    if a.preview is not None:
        os.makedirs(os.path.join(HERE, "preview"), exist_ok=True)
        for t in a.preview:
            fr = np.frombuffer(render_frame(int(round(t * FPS))), np.uint8).reshape(H, W, 3)
            p = os.path.join(HERE, "preview", "f_%06.2f.jpg" % t)
            Image.fromarray(fr).save(p, quality=90)
            print(p)
        return
    import audio
    wav = os.path.join(HERE, "build_audio.wav")
    audio.build(wav, S.DURATION)
    write_srt(os.path.join(HERE, "subtitulos_es.srt"))
    f0, f1 = int(a.start * FPS), int(round(a.end * FPS))
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
           "-r", str(FPS), "-i", "-", "-ss", str(a.start), "-t", str(a.end - a.start), "-i", wav,
           "-c:v", "libx264", "-preset", "slow", "-crf", "19", "-pix_fmt", "yuv420p", "-profile:v", "high",
           "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest", a.out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    with Pool(a.jobs) as pool:
        for i, fr in enumerate(pool.imap(render_frame, range(f0, f1), chunksize=2)):
            p.stdin.write(fr)
            if i % 60 == 0:
                print(f"frame {f0 + i}/{f1}", flush=True)
    p.stdin.close()
    p.wait()
    os.remove(wav)
    print("OK", a.out)


if __name__ == "__main__":
    main()
