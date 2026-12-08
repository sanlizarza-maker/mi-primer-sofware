"""Construcción procedural de sprites: faro, isla, puerta, interiores, personajes, barco, embarcadero."""
import math
import numpy as np
import cv2
from PIL import Image, ImageDraw

from engine import Sprite, N1, N2, N3, smooth, C

SS = 2  # supersampling para dibujo


def _new(w, h):
    im = Image.new("RGBA", (w * SS, h * SS), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)


def _P(pts, ox=0, oy=0, s=1.0):
    return [((x * s + ox) * SS, (y * s + oy) * SS) for x, y in pts]


def _np(im):
    im = im.resize((im.width // SS, im.height // SS), Image.LANCZOS)
    return np.asarray(im).astype(np.float32) / 255.0


def _rgb(c):
    return tuple(int(max(0, min(1, v)) * 255) for v in c) + (255,)


def _tex(T, w, h, sx=1.0, sy=1.0, ox=0, oy=0):
    s = T.shape[0]
    mx = ((np.arange(w, dtype=np.float32) / sx + ox) % s).astype(np.float32)
    my = ((np.arange(h, dtype=np.float32) / sy + oy) % s).astype(np.float32)
    return cv2.remap(T, np.broadcast_to(mx[None], (h, w)).copy(), np.broadcast_to(my[:, None], (h, w)).copy(),
                     cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)


def _mask(w, h, polys, ellipses=(), rects=()):
    im = Image.new("L", (w * SS, h * SS), 0)
    d = ImageDraw.Draw(im)
    for p in polys:
        d.polygon(_P(p), fill=255)
    for e in ellipses:
        d.ellipse([e[0] * SS, e[1] * SS, e[2] * SS, e[3] * SS], fill=255)
    for r in rects:
        d.rectangle([r[0] * SS, r[1] * SS, r[2] * SS, r[3] * SS], fill=255)
    im = im.resize((w, h), Image.LANCZOS)
    return np.asarray(im).astype(np.float32) / 255.0


# =========================================================== FARO
def lighthouse():
    w, h = 1400, 1700
    im, d = _new(w, h)
    stone = (222, 218, 206, 255)
    dark = (28, 30, 33, 255)
    # edificio de los fareros (adosado)
    d.rectangle(_P([(560, 1395), (1300, 1650)]), fill=(206, 203, 194, 255))
    d.polygon(_P([(548, 1398), (1312, 1398), (1296, 1372), (564, 1372)]), fill=(66, 68, 72, 255))
    for cx in (700, 1110):
        d.rectangle(_P([(cx, 1305), (cx + 42, 1374)]), fill=(186, 182, 172, 255))
        d.rectangle(_P([(cx - 4, 1298), (cx + 46, 1310)]), fill=(150, 146, 138, 255))
    for x in (640, 790, 940, 1090, 1210):
        d.rectangle(_P([(x, 1462), (x + 46, 1545)]), fill=(26, 30, 36, 255))
        d.rectangle(_P([(x - 4, 1545), (x + 50, 1553)]), fill=(170, 166, 156, 255))
    # torre
    tower = [(388, 1650), (612, 1650), (588, 650), (412, 650)]
    d.polygon(_P(tower), fill=stone)
    for y in (1000, 790):
        d.rectangle(_P([(489, y), (511, y + 58)]), fill=(30, 34, 40, 255))
    # galería y barandilla
    d.rectangle(_P([(362, 612), (638, 656)]), fill=(44, 46, 50, 255))
    d.line(_P([(362, 556), (638, 556)]), fill=dark, width=6 * SS)
    for x in range(366, 636, 15):
        d.line(_P([(x, 556), (x, 612)]), fill=dark, width=2 * SS)
    # cúpula
    d.ellipse(_P([(408, 372), (592, 492)]), fill=(34, 36, 40, 255))
    d.ellipse(_P([(482, 338), (518, 374)]), fill=(34, 36, 40, 255))
    d.line(_P([(500, 292), (500, 340)]), fill=dark, width=4 * SS)
    # linterna (cristal)
    d.rectangle(_P([(416, 432), (584, 612)]), fill=(58, 68, 76, 255))
    for x in (416, 458, 500, 542, 584):
        d.line(_P([(x, 432), (x, 612)]), fill=dark, width=5 * SS)
    for x0 in range(416, 584, 42):
        d.line(_P([(x0, 612), (x0 + 42, 432)]), fill=(40, 44, 48, 255), width=2 * SS)
    d.line(_P([(412, 432), (588, 432)]), fill=dark, width=6 * SS)
    # puerta
    d.rectangle(_P([(470, 1545), (530, 1650)]), fill=(30, 48, 40, 255))
    d.ellipse(_P([(470, 1515), (530, 1575)]), fill=(30, 48, 40, 255))
    # muro del recinto
    d.rectangle(_P([(70, 1598), (1370, 1650)]), fill=(146, 144, 138, 255))
    d.rectangle(_P([(70, 1592), (1370, 1600)]), fill=(120, 118, 112, 255))
    a = _np(im)
    # sombreado cilíndrico de la torre
    tm = _mask(w, h, [tower])
    xs = np.arange(w, dtype=np.float32)
    cyl = 0.5 + 0.55 * np.cos(np.clip((xs - 455) / 170 * math.pi / 2, -math.pi / 2, math.pi / 2))
    shade = 1 + (cyl[None, :] - 1) * tm
    a[..., :3] *= shade[..., None]
    # suciedad y meteorización
    n = _tex(N2, w, h, 1.2, 1.2)
    streak = _tex(N2, w, h, 6.0, 0.25, 30, 10)
    a[..., :3] *= (0.82 + 0.22 * n)[..., None] * (0.9 + 0.12 * streak)[..., None]
    for y in range(680, 1650, 42):  # hiladas de piedra
        a[y:y + 2, :, :3] *= np.where(tm[y:y + 2, :, None] > 0.5, 0.86, 1.0)
    a[..., :3] = np.clip(a[..., :3], 0, 1)
    meta = dict(anchor=(500 / w, 1650 / h), lantern=(500, 520), door=(500, 1600), top=292)
    return Sprite(a), meta


# =========================================================== ISLA (perfil)
def _noise1d(n, seed, octaves=6, base=6):
    r = np.random.default_rng(seed)
    out = np.zeros(n, np.float32)
    amp = 1.0
    for o in range(octaves):
        k = base * 2 ** o
        g = r.uniform(-1, 1, k + 3)
        xs = np.linspace(0, k, n)
        out += amp * np.interp(xs, np.arange(k + 3), g)
        amp *= 0.5
    return out


def island_side(seed=5):
    w, h = 2600, 1000
    xs = np.arange(w, dtype=np.float32)
    top = 190 + 18 * _noise1d(w, seed, 5, 4)
    left = smooth(80, 620, xs)
    right = 1 - smooth(1950, 2520, xs)
    prof = left * right
    ytop = h - (h - top) * (prof ** 0.55) + 22 * _noise1d(w, seed + 1, 6, 24) * (1 - prof * 0.6)
    plateau = (xs > 1180) & (xs < 1640)
    ytop[plateau] = np.minimum(ytop[plateau], 0) + 175 + 4 * _noise1d(w, seed + 2, 3, 6)[plateau]
    ytop = cv2.GaussianBlur(ytop.reshape(1, -1), (0, 0), 3).ravel()
    ytop = np.clip(ytop, 0, h)
    yy = np.arange(h, dtype=np.float32)[:, None]
    m = np.clip(yy - ytop[None, :] + 0.5, 0, 1)
    rock_n = _tex(N2, w, h, 3.5, 0.9, 10, 50)
    rock_n2 = _tex(N2, w, h, 0.8, 0.8, 200, 100)
    base = C(0.17, 0.165, 0.155)
    col = base * (0.45 + 0.75 * rock_n[..., None]) * (0.75 + 0.4 * rock_n2[..., None])
    depth = (yy - ytop[None, :])
    wet = smooth(h - 260, h, yy)[..., None] * np.ones((1, w, 1))
    col = col * (1 - 0.45 * wet)
    # hierba encima
    grass = (1 - smooth(14, 40 + 30 * rock_n2, depth)) * (prof[None, :] > 0.25)
    gcol = C(0.24, 0.27, 0.17) * (0.7 + 0.5 * rock_n2[..., None])
    col = col * (1 - grass[..., None]) + gcol * grass[..., None]
    # luz desde arriba-izquierda en el borde superior
    rim = (1 - smooth(0, 10, depth)) * 0.25
    col = col + rim[..., None] * C(0.6, 0.62, 0.6)
    a = np.dstack([np.clip(col, 0, 1), m]).astype(np.float32)
    px = 1410
    meta = dict(plateau=(px, float(ytop[px])), w=w, h=h, ytop=ytop)
    return Sprite(a), meta


# =========================================================== PUERTA
def door_scene():
    w, h = 1188, 2112
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    n = _tex(N2, w, h, 1.4, 1.4)
    n2 = _tex(N1, w, h, 2.0, 2.0, 5, 5)
    wall = C(0.74, 0.73, 0.69) * (0.8 + 0.25 * n[..., None])
    # hiladas de piedra
    row = (yy // 118).astype(int)
    joint_h = (yy % 118) < 5
    off = np.where(row % 2 == 0, 0, 120)
    joint_v = ((xx + off) % 240) < 5
    wall = wall * np.where((joint_h | joint_v)[..., None], 0.72, 1.0)
    wall = wall * (0.85 + 0.2 * n2[..., None])
    # regueros
    st = _tex(N2, w, h, 8, 0.2, 40, 0)
    wall = wall * (0.9 + 0.12 * st[..., None])
    ox, oy = 384, 780       # hueco de la puerta
    dw, dh = 420, 1000
    # marco de piedra
    frame = np.zeros((h, w), np.float32)
    frame[oy - 260 - 40:oy + dh, ox - 50:ox + dw + 50] = 1
    arch_c = (ox + dw / 2, oy)
    archm = (((xx - arch_c[0]) / (dw / 2 + 50)) ** 2 + ((yy - arch_c[1]) / 260) ** 2 <= 1) & (yy < oy)
    frame = np.where(yy < oy, archm, frame > 0).astype(np.float32)
    wall = wall * (1 - frame[..., None]) + C(0.82, 0.81, 0.77) * (0.85 + 0.2 * n[..., None]) * frame[..., None]
    # interior oscuro
    inner = np.zeros((h, w), np.float32)
    inner[oy:oy + dh, ox:ox + dw] = 1
    arch_i = (((xx - arch_c[0]) / (dw / 2)) ** 2 + ((yy - arch_c[1]) / 210) ** 2 <= 1) & (yy < oy)
    inner = np.maximum(inner, arch_i.astype(np.float32))
    floor = smooth(oy + dh - 320, oy + dh, yy)
    ic = C(0.008, 0.01, 0.012) + C(0.05, 0.055, 0.06) * floor[..., None] * (0.6 + 0.6 * n[..., None])
    img = wall * (1 - inner[..., None]) + ic * inner[..., None]
    # sombra interior de la arquivolta
    # escalón
    step = (yy > oy + dh) & (yy < oy + dh + 70) & (xx > ox - 90) & (xx < ox + dw + 90)
    img = np.where(step[..., None], C(0.55, 0.55, 0.53) * (0.8 + 0.3 * n[..., None]), img)
    ground = yy >= oy + dh + 70
    img = np.where(ground[..., None], C(0.3, 0.31, 0.3) * (0.6 + 0.6 * n[..., None]), img)
    # luz: degradado desde arriba izquierda
    lightg = 0.75 + 0.35 * (1 - np.clip((xx / w + yy / h) / 2, 0, 1))
    img = img * lightg[..., None]
    a = np.dstack([np.clip(img, 0, 1), np.ones((h, w), np.float32)])
    # textura de la hoja de la puerta
    pw, ph = 420, 1000
    py, px = np.mgrid[0:ph, 0:pw].astype(np.float32)
    pn = _tex(N2, pw, ph, 4, 0.3, 9, 9)
    panel = C(0.11, 0.2, 0.16) * (0.7 + 0.45 * pn[..., None])
    planks = (px % 70) < 3
    panel = panel * np.where(planks[..., None], 0.5, 1.0)
    for yb in (120, 860):
        panel[yb:yb + 26, 10:380] = C(0.06, 0.06, 0.06)
    panel[:, :6] *= 0.5
    panel[:, -6:] *= 0.5
    panel[480:520, 340:372] = C(0.25, 0.22, 0.15)
    meta = dict(opening=(ox, oy, dw, dh), panel=panel.astype(np.float32))
    return Sprite(a), meta


def draw_door(canvas, panel, quad_pts):
    """Proyecta la hoja de la puerta sobre un cuadrilátero de pantalla."""
    ph, pw = panel.shape[:2]
    src = np.array([[0, 0], [pw, 0], [pw, ph], [0, ph]], np.float32)
    dst = np.array(quad_pts, np.float32)
    x0, y0 = np.floor(dst.min(0)).astype(int)
    x1, y1 = np.ceil(dst.max(0)).astype(int)
    H_, W_ = canvas.shape[:2]
    x0, y0 = max(0, x0), max(0, y0)
    x1, y1 = min(W_, x1), min(H_, y1)
    if x1 <= x0 or y1 <= y0:
        return
    M = cv2.getPerspectiveTransform(src, dst - np.array([x0, y0], np.float32))
    rgba = np.dstack([panel, np.ones(panel.shape[:2], np.float32)])
    out = cv2.warpPerspective(rgba, M, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0))
    al = out[..., 3:4]
    reg = canvas[y0:y1, x0:x1]
    reg[:] = reg * (1 - al) + out[..., :3] * al


# =========================================================== PERSONAJES
def _rim(m, dx, dy, col, width=4):
    M = np.float32([[1, 0, dx], [0, 1, dy]])
    sh = cv2.warpAffine(m, M, (m.shape[1], m.shape[0]))
    r = np.clip(m - sh, 0, 1)
    r = cv2.GaussianBlur(r, (0, 0), max(1, width / 3)) * m
    return r[..., None] * col


def person(kind, height=1400):
    """Silueta histórica con luz de contorno. kind: ducat, marshall, mcarthur, moore, captain, inspector, sailor."""
    hh = height
    w = int(hh * 0.5)
    ox = w / 2
    S = hh

    def T(pts, sx=1.0):
        return [(ox + x * S * sx, y * S) for x, y in pts]

    polys, ell = [], []
    profile = kind in ("ducat", "marshall", "captain", "inspector", "sailor")
    sxw = {"marshall": 0.9, "ducat": 1.0, "captain": 1.05, "inspector": 0.95, "sailor": 0.95}.get(kind, 1.0)
    if profile:
        # cabeza
        ell.append((ox - 0.052 * S, 0.012 * S + 0.0, ox + 0.052 * S, 0.13 * S))
        polys.append(T([(-0.05, 0.062), (-0.07, 0.084), (-0.048, 0.09)]))      # nariz
        polys.append(T([(-0.026, 0.11), (0.032, 0.11), (0.034, 0.17), (-0.03, 0.17)]))  # cuello
        if kind == "inspector":   # bombín
            ell.append((ox - 0.05 * S, -0.012 * S, ox + 0.05 * S, 0.07 * S))
            polys.append(T([(-0.085, 0.034), (0.085, 0.034), (0.08, 0.046), (-0.08, 0.046)]))
        else:                     # gorra de visera
            polys.append(T([(-0.058, 0.04), (-0.064, 0.012), (0.064, 0.006), (0.064, 0.04)]))
            polys.append(T([(-0.056, 0.034), (-0.104, 0.05), (-0.098, 0.056), (-0.05, 0.046)]))
        if kind in ("ducat", "captain"):
            polys.append(T([(-0.056, 0.084), (-0.062, 0.12), (-0.036, 0.158), (0.012, 0.142), (0.03, 0.1)]))
        elif kind == "marshall":
            polys.append(T([(-0.062, 0.09), (-0.05, 0.1), (-0.032, 0.096), (-0.04, 0.088)]))
        else:
            polys.append(T([(-0.058, 0.09), (-0.05, 0.12), (-0.02, 0.135), (0.02, 0.12)]))
        coat_len = 0.78 if kind == "inspector" else 0.6
        polys.append(T([(-0.072, 0.16), (0.075, 0.155), (0.108, 0.2), (0.104, 0.45), (0.11, coat_len),
                        (-0.092, coat_len), (-0.086, 0.45), (-0.094, 0.22)], sxw))
        polys.append(T([(-0.07, coat_len - 0.01), (0.07, coat_len - 0.01), (0.066, 0.96), (0.022, 0.96),
                        (0.002, 0.72), (-0.02, 0.96), (-0.076, 0.96)], sxw))
        polys.append(T([(-0.112, 0.95), (0.072, 0.95), (0.072, 1.0), (-0.116, 1.0)], sxw))
        if kind in ("inspector", "sailor", "captain"):
            polys.append(T([(0.0, 0.18), (0.06, 0.18), (0.05, 0.44), (-0.0, 0.46)]))  # brazo colgando
        shoulder = (ox + 0.0 * S, 0.2 * S)
        hip = (ox, 0.45 * S)
    else:
        ell.append((ox - 0.05 * S, 0.016 * S, ox + 0.05 * S, 0.132 * S))
        ell.append((ox - 0.062 * S, 0.006 * S, ox + 0.062 * S, 0.066 * S))   # gorra plana
        ell.append((ox - 0.062 * S, 0.064 * S, ox - 0.04 * S, 0.094 * S))
        ell.append((ox + 0.04 * S, 0.064 * S, ox + 0.062 * S, 0.094 * S))
        polys.append(T([(-0.032, 0.11), (0.032, 0.11), (0.036, 0.16), (-0.036, 0.16)]))
        broad = 1.12 if kind == "mcarthur" else 1.0
        coat = 0.72 if kind == "moore" else 0.6
        polys.append(T([(-0.06, 0.145), (0.06, 0.145), (0.15, 0.172), (0.172, 0.23), (0.165, 0.46),
                        (0.15, 0.5), (0.13, coat), (-0.13, coat), (-0.15, 0.5), (-0.165, 0.46),
                        (-0.172, 0.23), (-0.15, 0.172)], broad))
        polys.append(T([(-0.115, coat - 0.01), (-0.01, coat - 0.01), (-0.02, 0.97), (-0.105, 0.97)], broad))
        polys.append(T([(0.01, coat - 0.01), (0.115, coat - 0.01), (0.105, 0.97), (0.02, 0.97)], broad))
        polys.append(T([(-0.12, 0.96), (-0.01, 0.96), (-0.01, 1.0), (-0.125, 1.0)], broad))
        polys.append(T([(0.01, 0.96), (0.12, 0.96), (0.125, 1.0), (0.01, 1.0)], broad))
        shoulder = (ox + 0.15 * S, 0.2 * S)
        hip = (ox, 0.5 * S)
    m = _mask(w, hh, polys, [e for e in ell])
    n = _tex(N2, w, hh, 1.0, 1.0, 77, 31)
    body = {"moore": C(0.06, 0.055, 0.035), "mcarthur": C(0.05, 0.045, 0.04)}.get(kind, C(0.035, 0.04, 0.05))
    col = body * (0.75 + 0.5 * n[..., None])
    rgba = np.dstack([col, m]).astype(np.float32)
    return rgba, dict(shoulder=shoulder, hip=hip, w=w, h=hh)


def lit_person(kind, height, rims):
    """rims: lista de (dx, dy, color, ancho) para luces de contorno."""
    rgba, meta = person(kind, height)
    m = rgba[..., 3]
    for dx, dy, col, wd in rims:
        rgba[..., :3] += _rim(m, dx, dy, col, wd)
    rgba[..., :3] = np.clip(rgba[..., :3], 0, 1)
    return Sprite(rgba), meta


def draw_arm(canvas, sh, hand, l1, l2, thick, col, bend=1):
    """Brazo de dos segmentos con IK simple dibujado sobre el lienzo."""
    sx, sy = sh
    hx, hy = hand
    d = math.hypot(hx - sx, hy - sy)
    d = min(d, l1 + l2 - 1e-3)
    a = math.atan2(hy - sy, hx - sx)
    cosb = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d + 1e-6)
    b = math.acos(max(-1, min(1, cosb)))
    ex = sx + l1 * math.cos(a + bend * b)
    ey = sy + l1 * math.sin(a + bend * b)
    hx = sx + d * math.cos(a)
    hy = sy + d * math.sin(a)
    c = tuple(float(v) for v in col)
    cv2.line(canvas, (int(sx), int(sy)), (int(ex), int(ey)), c, int(thick), cv2.LINE_AA)
    cv2.line(canvas, (int(ex), int(ey)), (int(hx), int(hy)), c, int(thick * 0.85), cv2.LINE_AA)
    cv2.circle(canvas, (int(ex), int(ey)), int(thick * 0.48), c, -1, cv2.LINE_AA)
    cv2.circle(canvas, (int(hx), int(hy)), int(thick * 0.45), c, -1, cv2.LINE_AA)
    return (hx, hy)


# =========================================================== INTERIORES
def lens_room():
    w, h = 1188, 2112
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    skyc = C(0.16, 0.22, 0.3) * (1 - yy[..., None] / h) + C(0.42, 0.47, 0.52) * (yy[..., None] / h)
    n1 = _tex(N1, w, h, 2.4, 1.0, 30, 0)
    skyc = skyc * (0.8 + 0.35 * n1[..., None])
    img = skyc.copy()
    # cristalera romboidal
    lat = ((np.abs(((xx + yy * 0.55) % 190) - 95) < 3) | (np.abs(((xx - yy * 0.55) % 190) - 95) < 3))
    img = np.where(lat[..., None], C(0.05, 0.055, 0.06), img)
    img[1520:] = C(0.06, 0.06, 0.065) * (0.7 + 0.5 * _tex(N2, w, h - 1520, 1, 1)[..., None])
    img[1500:1530] = C(0.18, 0.15, 0.1)
    # lente de Fresnel
    cx, cy, R = 520.0, 930.0, 430.0
    rr = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2)
    inl = rr < R
    ring_w = 28.0
    p = np.where(rr > 130, ((rr - 130) % ring_w) / ring_w, rr / 130)
    bright = np.where(rr > 130, 0.25 + 0.75 * p ** 3, 0.35 + 0.5 * (1 - (rr / 130) ** 2))
    refl = skyc[::-1, ::-1] * 0.9
    glass = refl * 0.55 + C(0.62, 0.68, 0.64) * bright[..., None] * 0.55
    # bandas catadióptricas por encima y por debajo
    img = np.where(inl[..., None], glass, img)
    for k in range(5):
        y0 = cy - R - 40 - k * 46
        y1 = cy + R + 10 + k * 46
        for yb in (y0, y1):
            band = (yy > yb) & (yy < yb + 32) & (np.abs(xx - cx) < R * (0.95 - k * 0.12))
            pp = (yy - yb) / 32
            bc = C(0.55, 0.6, 0.58) * (0.3 + 0.7 * pp[..., None] ** 2) + refl * 0.3
            img = np.where(band[..., None], bc, img)
    brass = C(0.42, 0.3, 0.14)
    ringm = (np.abs(rr - R) < 9) | (np.abs(rr - 130) < 5)
    img = np.where(ringm[..., None], brass, img)
    for xb in (cx - R * 0.7, cx + R * 0.7):
        bar = (np.abs(xx - xb) < 7) & (yy > cy - R - 280) & (yy < cy + R + 270)
        img = np.where(bar[..., None], brass * 0.8, img)
    # pedestal
    ped = (np.abs(xx - cx) < 90) & (yy > cy + R + 250)
    img = np.where(ped[..., None], C(0.12, 0.1, 0.07), img)
    a = np.dstack([np.clip(img, 0, 1), np.ones((h, w), np.float32)])
    return Sprite(a), dict(lens=(cx, cy, R))


def desk_room():
    w, h = 1188, 2112
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    n = _tex(N2, w, h, 1.2, 1.2, 3, 3)
    wall = C(0.62, 0.6, 0.55) * (0.82 + 0.25 * n[..., None])
    wain = yy > 1150
    planks = (xx % 90) < 4
    wall = np.where(wain[..., None], C(0.28, 0.2, 0.13) * (0.8 + 0.3 * n[..., None]) * np.where(planks[..., None], 0.6, 1), wall)
    wall[1140:1160] = C(0.2, 0.15, 0.1)
    img = wall
    # barómetro (caja de madera + dial)
    bcx, bcy = 260, 640
    case = (((xx - bcx) / 135) ** 2 + ((yy - bcy) / 135) ** 2 <= 1) | ((np.abs(xx - bcx) < 45) & (yy > bcy - 330) & (yy < bcy))
    img = np.where(case[..., None], C(0.25, 0.14, 0.07) * (0.8 + 0.3 * n[..., None]), img)
    dial = ((xx - bcx) ** 2 + (yy - bcy) ** 2) < 105 ** 2
    img = np.where(dial[..., None], C(0.85, 0.82, 0.72), img)
    tk = (np.abs(np.sqrt((xx - bcx) ** 2 + (yy - bcy) ** 2) - 92) < 7) & ((np.degrees(np.arctan2(yy - bcy, xx - bcx)) % 10) < 1.4)
    img = np.where(tk[..., None], C(0.1, 0.1, 0.1), img)
    small = ((xx - bcx) ** 2 + (yy - bcy + 250) ** 2) < 40 ** 2
    img = np.where(small[..., None], C(0.8, 0.78, 0.7), img)
    # reloj de pared
    ccx, ccy = 840, 560
    rim = ((xx - ccx) ** 2 + (yy - ccy) ** 2) < 135 ** 2
    img = np.where(rim[..., None], C(0.22, 0.13, 0.06), img)
    face = ((xx - ccx) ** 2 + (yy - ccy) ** 2) < 112 ** 2
    img = np.where(face[..., None], C(0.86, 0.84, 0.76), img)
    ang = (np.degrees(np.arctan2(yy - ccy, xx - ccx)) % 30)
    tk = (np.abs(np.sqrt((xx - ccx) ** 2 + (yy - ccy) ** 2) - 96) < 9) & (ang < 3)
    img = np.where(tk[..., None], C(0.08, 0.08, 0.08), img)
    box = (np.abs(xx - ccx) < 70) & (yy > ccy + 130) & (yy < ccy + 560)
    img = np.where(box[..., None], C(0.2, 0.12, 0.06) * (0.8 + 0.3 * n[..., None]), img)
    win = (np.abs(xx - ccx) < 46) & (yy > ccy + 170) & (yy < ccy + 520)
    img = np.where(win[..., None], C(0.06, 0.05, 0.04), img)
    # mesa
    top = 1360
    tb = yy > top
    wood = C(0.3, 0.19, 0.1) * (0.7 + 0.45 * _tex(N2, w, h, 7, 0.4, 1, 1)[..., None])
    img = np.where(tb[..., None], wood, img)
    img[top - 6:top + 8] = C(0.18, 0.11, 0.06)
    # cuaderno de registro abierto
    book = np.zeros((h, w), np.float32)
    pts_l = np.array([[200, 1500], [470, 1470], [480, 1720], [180, 1760]], np.int32)
    pts_r = np.array([[470, 1470], [740, 1495], [770, 1755], [480, 1720]], np.int32)
    cv2.fillConvexPoly(book, pts_l, 1.0, cv2.LINE_AA)
    cv2.fillConvexPoly(book, pts_r, 1.0, cv2.LINE_AA)
    lines = np.zeros((h, w), np.float32)
    for k in range(14):
        y = 1505 + k * 17
        cv2.line(lines, (215, y + 2), (455, y - 8 + k), 1.0, 1, cv2.LINE_AA)
        cv2.line(lines, (495, y - 6), (745, y + 6 + k), 1.0, 1, cv2.LINE_AA)
    pc = C(0.82, 0.78, 0.66) - C(0.35, 0.35, 0.33) * lines[..., None] * 0.6
    img = img * (1 - book[..., None]) + pc * book[..., None]
    # tintero
    ink = ((xx - 860) / 50) ** 2 + ((yy - 1560) / 30) ** 2 < 1
    img = np.where(ink[..., None], C(0.04, 0.05, 0.07), img)
    a = np.dstack([np.clip(img, 0, 1), np.ones((h, w), np.float32)])
    return Sprite(a), dict(clock=(ccx, ccy), lamp=(1000, 1300), book=(470, 1600), pend=(ccx, ccy + 180))


def window_room():
    w, h = 1188, 2112
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    n = _tex(N2, w, h, 1.3, 1.3, 11, 4)
    wall = C(0.2, 0.2, 0.19) * (0.7 + 0.45 * n[..., None])
    alpha = np.ones((h, w), np.float32)
    x0, y0, x1, y1 = 230, 380, 960, 1420
    reveal = (xx > x0 - 70) & (xx < x1 + 70) & (yy > y0 - 70) & (yy < y1 + 90)
    wall = np.where(reveal[..., None], C(0.42, 0.44, 0.45) * (0.75 + 0.35 * n[..., None]), wall)
    sill = (xx > x0 - 90) & (xx < x1 + 90) & (yy > y1 + 40) & (yy < y1 + 110)
    wall = np.where(sill[..., None], C(0.55, 0.55, 0.53), wall)
    pane = (xx > x0) & (xx < x1) & (yy > y0) & (yy < y1)
    alpha[pane] = 0.0
    fr = C(0.7, 0.7, 0.67)
    bars = pane & ((np.abs(xx - (x0 + x1) / 2) < 10) | (np.abs(yy - (y0 + (y1 - y0) / 3)) < 9) |
                   (np.abs(yy - (y0 + 2 * (y1 - y0) / 3)) < 9))
    border = reveal & ~pane & (((xx > x0 - 22) & (xx < x1 + 22) & (yy > y0 - 22) & (yy < y1 + 22)))
    wall = np.where((bars | border)[..., None], fr * (0.8 + 0.2 * n[..., None]), wall)
    alpha[bars] = 1.0
    a = np.dstack([np.clip(wall, 0, 1), alpha])
    return Sprite(a), dict(pane=(x0, y0, x1, y1))


# =========================================================== BARCO
def ship():
    w, h = 1450, 700
    im, d = _new(w, h)
    blk = (14, 15, 17, 255)
    d.line(_P([(305, 100), (312, 480)]), fill=blk, width=8 * SS)
    d.line(_P([(1050, 120), (1042, 472)]), fill=blk, width=8 * SS)
    for a, b in [((308, 110), (1360, 405)), ((1048, 128), (1360, 405)), ((306, 112), (88, 470)),
                 ((308, 112), (1048, 128)), ((306, 200), (205, 470)), ((1047, 210), (1150, 465))]:
        d.line(_P([a, b]), fill=(20, 20, 22, 255), width=2 * SS)
    d.polygon(_P([(80, 478), (1240, 468), (1365, 396), (1300, 562), (160, 568), (96, 535)]), fill=blk)
    d.polygon(_P([(150, 548), (1300, 545), (1296, 566), (160, 570)]), fill=(92, 22, 16, 255))
    d.line(_P([(90, 488), (1250, 478)]), fill=(200, 196, 186, 255), width=3 * SS)
    d.rectangle(_P([(440, 395), (860, 472)]), fill=(205, 200, 188, 255))
    d.rectangle(_P([(690, 340), (830, 396)]), fill=(210, 205, 192, 255))
    for x in range(460, 850, 34):
        d.rectangle(_P([(x, 418), (x + 14, 440)]), fill=(30, 32, 36, 255))
    for x in range(700, 825, 26):
        d.rectangle(_P([(x, 352), (x + 14, 370)]), fill=(30, 32, 36, 255))
    d.rectangle(_P([(560, 230), (632, 398)]), fill=(196, 160, 96, 255))
    d.rectangle(_P([(560, 230), (632, 268)]), fill=blk)
    d.ellipse(_P([(462, 370), (560, 400)]), fill=(214, 210, 200, 255))
    d.ellipse(_P([(880, 445), (980, 474)]), fill=(214, 210, 200, 255))
    a = _np(im)
    n = _tex(N2, w, h, 1, 1, 5, 9)
    a[..., :3] *= (0.85 + 0.25 * n)[..., None]
    return Sprite(a), dict(funnel=(596, 230), water=560, anchor=(0.5, 560 / h))


# =========================================================== EMBARCADERO
def landing(bent=False):
    w, h = 1600, 1700
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    n = _tex(N2, w, h, 1.5, 1.5, 21, 8)
    n2 = _tex(N2, w, h, 4, 0.7, 50, 3)
    # roca: masa en diagonal
    edge = 1700 - xx * 0.95 + 120 * (_tex(N1, w, 1, 1.5, 1, 9, 9)[0][None, :] - 0.5)
    m = (yy > 1700 - (xx + 400) * 1.15 + 80 * (n - 0.5)).astype(np.float32)
    m = cv2.GaussianBlur(m, (0, 0), 2)
    rock = C(0.13, 0.125, 0.12) * (0.5 + 0.8 * n[..., None]) * (0.7 + 0.5 * n2[..., None])
    wet = smooth(1100, 1600, yy)[..., None]
    rock = rock * (1 - 0.5 * wet) + C(0.07, 0.08, 0.05) * wet * 0.6
    img = rock
    # escalones de hormigón a lo largo de la diagonal
    steps = np.zeros((h, w), np.float32)
    tread = np.zeros((h, w), np.float32)
    sx0, sy0, sx1, sy1 = 1450, 180, 380, 1500
    N = 22
    posts = []
    for i in range(N):
        t0 = i / N
        px = sx0 + (sx1 - sx0) * t0
        py = sy0 + (sy1 - sy0) * t0
        dxs = (sx1 - sx0) / N
        dys = (sy1 - sy0) / N
        pts = np.array([[px - 120, py], [px + 130, py - 40], [px + 130 + dxs, py - 40 + dys], [px - 120 + dxs, py + dys]], np.int32)
        cv2.fillConvexPoly(steps, pts, 1.0, cv2.LINE_AA)
        cv2.line(tread, (int(px - 120), int(py)), (int(px + 130), int(py - 40)), 1.0, 5, cv2.LINE_AA)
        if i % 3 == 0:
            posts.append((px + 140, py - 44))
    sc = C(0.5, 0.5, 0.48) * (0.75 + 0.35 * n[..., None])
    img = img * (1 - steps[..., None]) + sc * steps[..., None]
    img = img * (1 - tread[..., None] * 0.5)
    alpha = np.maximum(m, steps)
    a = np.dstack([np.clip(img, 0, 1), alpha]).astype(np.float32)
    # barandilla de hierro
    lay = np.zeros((h, w), np.float32)
    tops = []
    r = np.random.default_rng(4)
    for k, (px, py) in enumerate(posts):
        hgt = 170
        if bent and 2 <= k <= 5:
            lean = (k - 1) * 0.35 + r.uniform(-0.1, 0.1)
            tx, ty = px - math.sin(lean) * hgt, py - math.cos(lean) * hgt
            mx, my = px - math.sin(lean * 0.4) * hgt * 0.5, py - math.cos(lean * 0.4) * hgt * 0.5
            cv2.line(lay, (int(px), int(py)), (int(mx), int(my)), 1.0, 12, cv2.LINE_AA)
            cv2.line(lay, (int(mx), int(my)), (int(tx), int(ty)), 1.0, 12, cv2.LINE_AA)
        else:
            tx, ty = px, py - hgt
            cv2.line(lay, (int(px), int(py)), (int(tx), int(ty)), 1.0, 12, cv2.LINE_AA)
        tops.append((tx, ty))
    for k in range(len(tops) - 1):
        (ax, ay), (bx, by) = tops[k], tops[k + 1]
        if bent and 1 <= k <= 5:
            mx, my = (ax + bx) / 2 + 30, (ay + by) / 2 + 60
            cv2.line(lay, (int(ax), int(ay)), (int(mx), int(my)), 1.0, 9, cv2.LINE_AA)
            cv2.line(lay, (int(mx), int(my)), (int(bx), int(by)), 1.0, 9, cv2.LINE_AA)
        else:
            cv2.line(lay, (int(ax), int(ay)), (int(bx), int(by)), 1.0, 9, cv2.LINE_AA)
        p0, p1 = posts[k], posts[k + 1]
        if not (bent and 2 <= k <= 4):
            cv2.line(lay, (int(p0[0]), int(p0[1] - 85)), (int(p1[0]), int(p1[1] - 85)), 1.0, 7, cv2.LINE_AA)
    if bent:  # roca desplazada
        cv2.ellipse(lay, (760, 960), (120, 80), 20, 0, 360, 0.0, -1)
    iron = C(0.05, 0.05, 0.05)
    a[..., :3] = a[..., :3] * (1 - lay[..., None]) + iron * lay[..., None]
    a[..., 3] = np.maximum(a[..., 3], lay)
    if bent:
        bm = np.zeros((h, w), np.float32)
        cv2.ellipse(bm, (700, 1000), (150, 100), 15, 0, 360, 1.0, -1, cv2.LINE_AA)
        bc = C(0.2, 0.19, 0.17) * (0.6 + 0.6 * n[..., None])
        a[..., :3] = a[..., :3] * (1 - bm[..., None]) + bc * bm[..., None]
        a[..., 3] = np.maximum(a[..., 3], bm)
    return Sprite(a), dict(foot=(sx1, sy1))


# =========================================================== ISLA (cenital)
def island_top(size=1600, seed=11):
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)
    cx, cy = size / 2, size / 2
    ang = np.arctan2(yy - cy, (xx - cx) / 1.45)
    rr = np.sqrt(((xx - cx) / 1.45) ** 2 + (yy - cy) ** 2)
    nr = _noise1d(721, seed, 6, 5)
    idx = ((ang + math.pi) / (2 * math.pi) * 720).astype(int)
    R = size * 0.27 * (1 + 0.14 * nr[idx])
    m = (rr < R).astype(np.uint8)
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 6) > 0.5
    m8 = m.astype(np.uint8)
    din = cv2.distanceTransform(m8, cv2.DIST_L2, 5)
    dout = cv2.distanceTransform(1 - m8, cv2.DIST_L2, 5)
    elev = np.clip(din / 160, 0, 1) ** 0.6
    elev = cv2.GaussianBlur(elev.astype(np.float32), (0, 0), 8)
    gy, gx = np.gradient(elev * 120)
    hill = np.clip(0.75 + (-gx * 0.6 - gy * 0.8) * 0.9, 0.3, 1.4)
    n = _tex(N2, size, size, 1.2, 1.2, 4, 4)
    grass = C(0.27, 0.31, 0.19) * (0.7 + 0.45 * n[..., None])
    cliff = C(0.2, 0.19, 0.18) * (0.6 + 0.6 * n[..., None])
    cl = smooth(0, 26, din)[..., None]
    col = cliff * (1 - cl) + grass * cl
    col = col * hill[..., None]
    # recinto del faro
    lx, ly = int(cx + 90), int(cy - 70)
    lay = np.zeros((size, size, 3), np.float32)
    al = np.zeros((size, size), np.float32)

    def rect(x0, y0, x1, y1, c, a=1.0):
        al[y0:y1, x0:x1] = a
        lay[y0:y1, x0:x1] = c
    rect(lx - 95, ly - 70, lx + 120, ly + 80, C(0.45, 0.45, 0.43))
    rect(lx - 88, ly - 63, lx + 113, ly + 73, C(0.33, 0.37, 0.24))
    rect(lx - 20, ly - 45, lx + 100, ly + 5, C(0.36, 0.37, 0.39))
    rect(lx - 20, ly + 5, lx + 30, ly + 55, C(0.36, 0.37, 0.39))
    cv2.circle(lay, (lx - 45, ly - 10), 34, (0.85, 0.84, 0.8), -1, cv2.LINE_AA)
    cv2.circle(al, (lx - 45, ly - 10), 34, 1.0, -1, cv2.LINE_AA)
    cv2.circle(lay, (lx - 45, ly - 10), 17, (0.12, 0.12, 0.13), -1, cv2.LINE_AA)
    col = col * (1 - al[..., None]) + lay * al[..., None]
    # embarcaderos y caminos
    def coast_point(theta):
        for r in np.arange(size * 0.45, 0, -2):
            x, y = cx + math.cos(theta) * r * 1.45, cy + math.sin(theta) * r
            if 0 <= x < size and 0 <= y < size and m[int(y), int(x)]:
                return int(x), int(y)
        return int(cx), int(cy)
    west = coast_point(math.radians(152))
    east = coast_point(math.radians(32))
    path = np.zeros((size, size), np.float32)
    for (px, py) in (west, east):
        mid = ((px + lx) // 2, (py + ly) // 2 + 30)
        cv2.line(path, (lx - 45, ly + 30), mid, 1.0, 6, cv2.LINE_AA)
        cv2.line(path, mid, (px, py), 1.0, 6, cv2.LINE_AA)
        cv2.circle(path, (px, py), 16, 1.0, -1, cv2.LINE_AA)
    col = col * (1 - path[..., None] * 0.6) + C(0.55, 0.53, 0.48) * path[..., None] * 0.6
    land = np.dstack([np.clip(col, 0, 1), m.astype(np.float32)])
    nf = _tex(N3, size, size, 0.8, 0.8, 0, 0)
    foam_a = (1 - smooth(0, 30, dout)) * (1 - m) * (0.4 + 0.7 * nf)
    foam = np.dstack([np.full((size, size, 3), 0.85, np.float32), np.clip(foam_a, 0, 1)])
    meta = dict(lh=(lx - 45, ly - 10), west=west, east=east, size=size, dout=dout, din=din, mask=m)
    return Sprite(land.astype(np.float32)), Sprite(foam.astype(np.float32)), meta
