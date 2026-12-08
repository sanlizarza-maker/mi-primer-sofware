"""Motor de render: utilidades de imagen, ruido, cielo, océano, lluvia, niebla, blit de sprites."""
import math
import os
import numpy as np
import cv2

W, H = 1080, 1920
FPS = 30
HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.environ.get("FLANNAN_DATA", os.path.join(HERE, "data"))

XX, YY = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))


def C(*c):
    return np.array(c, np.float32)


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0.0, 1.0)
    return t * t * (3 - 2 * t)


def ease(x):
    x = min(max(x, 0.0), 1.0)
    return x * x * (3 - 2 * x)


def ease_io(x):
    x = min(max(x, 0.0), 1.0)
    return 0.5 - 0.5 * math.cos(math.pi * x)


def lerp(a, b, t):
    return a + (b - a) * t


# ---------------------------------------------------------------- ruido
def fbm(size, octaves, seed, base=4, persistence=0.5):
    r = np.random.default_rng(seed)
    out = np.zeros((size, size), np.float32)
    amp, tot = 1.0, 0.0
    for o in range(octaves):
        n = min(base * 2 ** o, size)
        g = r.random((n, n)).astype(np.float32)
        g3 = np.tile(g, (3, 3))
        up = cv2.resize(g3, (size * 3, size * 3), interpolation=cv2.INTER_CUBIC)[size:2 * size, size:2 * size]
        out += amp * up
        tot += amp
        amp *= persistence
    out /= tot
    out = (out - out.min()) / (out.max() - out.min())
    return out


N1 = fbm(1024, 7, 1, base=4)          # nubes / niebla
N2 = fbm(512, 6, 2, base=8, persistence=0.55)  # roca / detalle
N3 = fbm(512, 5, 3, base=16)          # espuma

_rg = np.random.default_rng(99)
GRAIN = [(_rg.standard_normal((H // 2, W // 2)).astype(np.float32)) for _ in range(6)]
VIG = None


def remap_tex(T, sx, sy, ox, oy, w=W, h=H):
    s = T.shape[0]
    mx = (np.arange(w, dtype=np.float32) / sx + ox) % s
    my = (np.arange(h, dtype=np.float32) / sy + oy) % s
    mapx = np.broadcast_to(mx[None, :], (h, w)).astype(np.float32)
    mapy = np.broadcast_to(my[:, None], (h, w)).astype(np.float32)
    return cv2.remap(T, mapx, mapy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)


# ---------------------------------------------------------------- cielo
def sky(top, hor, horizon, t=0.0, cloud=0.0, ccol=None, cdark=None, speed=8.0, light=None):
    hz = max(horizon, 1)
    y = np.clip(YY / hz, 0, 1)[..., None]
    img = top * (1 - y) + hor * y
    if cloud > 0:
        n = remap_tex(N1, 2.6, 1.1, t * speed, 40.0)
        n2 = remap_tex(N1, 1.3, 0.6, t * speed * 1.7 + 300, 500.0)
        m = smooth(0.62 - cloud * 0.45, 0.95, n)[..., None]
        d = smooth(0.4, 0.8, n2)[..., None]
        cc = ccol if ccol is not None else hor
        cd = cdark if cdark is not None else top * 0.6
        cloudc = cc * (1 - d) + cd * d
        img = img * (1 - m) + cloudc * m
    if light is not None:  # (x, y, radio, color)
        lx, ly, lr, lc = light
        g = np.exp(-((XX - lx) ** 2 + (YY - ly) ** 2) / (2 * lr * lr))[..., None]
        img = img + lc * g
    return img.astype(np.float32)


# ---------------------------------------------------------------- océano
WAVES = [
    # amp, longitud (m), dirx, dirz, fase  (direcciones no conmensurables para evitar patrones)
    (1.5, 73.0, 0.21, 1.0, 0.0),
    (1.0, 47.0, -0.43, 1.0, 1.3),
    (0.8, 31.0, 0.67, 1.0, 2.1),
    (0.55, 19.7, -0.17, 1.0, 0.7),
    (0.42, 14.3, 1.13, 0.83, 3.3),
    (0.3, 9.1, -0.91, 0.62, 4.0),
    (0.22, 6.7, 0.37, 1.0, 5.6),
    (0.15, 4.3, -0.71, 0.77, 2.7),
    (0.1, 2.9, 0.93, -0.35, 1.9),
]


def ocean(canvas, t, horizon, cam_h=10.0, f=900.0, storm=0.5, deep=C(0.02, 0.05, 0.07),
          sky_top=C(0.2, 0.25, 0.3), sky_hor=C(0.5, 0.55, 0.6), light_dir=(0.3, 0.35, 1.0),
          light_col=C(0.6, 0.6, 0.6), shin=60.0, fog=C(0.45, 0.5, 0.55), fogdist=900.0,
          foam=0.5, x_off=0.0, z_off=0.0, half=True, cx=W / 2, y_from=None):
    """Océano por trazado analítico de olas en perspectiva. Dibuja filas bajo el horizonte."""
    sc = 2 if half else 1
    w, hgt = W // sc, H // sc
    hz = horizon / sc
    y0 = int(max(0, math.floor(hz) + 1)) if y_from is None else int(y_from / sc)
    if y0 >= hgt:
        return canvas
    ys = np.arange(y0, hgt, dtype=np.float32)
    dy = np.maximum(ys - hz, 0.35)[:, None]
    ff = f / sc
    z = cam_h * ff / dy
    xs = (np.arange(w, dtype=np.float32) - cx / sc)[None, :]
    x = xs * z / ff + x_off
    zz = z + z_off
    hsum = np.zeros((len(ys), w), np.float32)
    hx = np.zeros_like(hsum)
    hz_ = np.zeros_like(hsum)
    amp_s = 0.25 + 1.6 * storm
    for amp, lam, dx, dz, ph in WAVES:
        k = 2 * math.pi / lam
        om = math.sqrt(9.8 * k)
        nrm = math.hypot(dx, dz)
        dx, dz = dx / nrm, dz / nrm
        att = np.exp(-(k * z / ff * 2.2) ** 2)  # antialias por distancia
        a = amp * amp_s * att
        arg = k * (dx * x + dz * zz) - om * t + ph
        s = np.sin(arg)
        c = np.cos(arg)
        hsum += a * s
        hx += a * k * dx * c
        hz_ += a * k * dz * c
    # normal
    nx, ny, nz = -hx, np.ones_like(hx), -hz_
    nl = np.sqrt(nx * nx + ny * ny + nz * nz)
    nx, ny, nz = nx / nl, ny / nl, nz / nl
    vx, vy, vz = x - x_off, -cam_h + hsum * 0, z
    vl = np.sqrt(vx * vx + vy * vy + vz * vz)
    vx, vy, vz = vx / vl, vy / vl, vz / vl
    d = vx * nx + vy * ny + vz * nz
    rx, ry, rz = vx - 2 * d * nx, vy - 2 * d * ny, vz - 2 * d * nz
    up = np.clip(ry, 0, 1)[..., None]
    skyc = sky_hor * (1 - up) + sky_top * up
    fres = (0.02 + 0.98 * np.clip(1 + d, 0, 1) ** 5)[..., None]
    lx, ly, lz = light_dir
    ll = math.sqrt(lx * lx + ly * ly + lz * lz)
    spec = np.clip(rx * lx / ll + ry * ly / ll + rz * lz / ll, 0, 1) ** shin
    crest = np.clip(hsum / (amp_s * 2.2), -1, 1)[..., None]
    base = deep * (1 + 0.6 * np.clip(crest, 0, 1)) + C(0.0, 0.025, 0.03) * np.clip(crest, 0, 1)
    col = base * (1 - fres) + skyc * fres + light_col * spec[..., None]
    if foam > 0:
        nn = cv2.resize(N3, (512, 512))
        mapx = np.ascontiguousarray(((x * 1.3) % 512).astype(np.float32))
        mapy = np.broadcast_to((zz * 1.3) % 512, x.shape).astype(np.float32)
        fn = cv2.remap(nn, mapx, mapy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)
        fm = smooth(0.45, 1.0, crest[..., 0] + fn * 0.55 * storm) * foam * storm
        fm *= np.exp(-z / (fogdist * 1.5))
        col = col * (1 - fm[..., None]) + C(0.82, 0.86, 0.88) * fm[..., None] * (0.55 + 0.45 * sky_hor.mean() * 2)
    fd = (1 - np.exp(-z / fogdist))[..., None]
    col = col * (1 - fd) + fog * fd
    col = col.astype(np.float32)
    if half:
        full = cv2.resize(col, (W, (hgt - y0) * 2), interpolation=cv2.INTER_LINEAR)
        canvas[y0 * 2:y0 * 2 + full.shape[0]] = full[:H - y0 * 2]
    else:
        canvas[y0:] = col
    return canvas


# ---------------------------------------------------------------- sprites
class Sprite:
    """Imagen RGBA float32 (alfa recto) con pirámide para reducciones."""

    def __init__(self, rgba):
        self.levels = [rgba.astype(np.float32)]
        while min(self.levels[-1].shape[:2]) > 64:
            l = self.levels[-1]
            self.levels.append(cv2.resize(l, (l.shape[1] // 2, l.shape[0] // 2), interpolation=cv2.INTER_AREA))

    @property
    def w(self):
        return self.levels[0].shape[1]

    @property
    def h(self):
        return self.levels[0].shape[0]


def blit(canvas, spr, x, y, scale, anchor=(0.5, 1.0), tint=None, alpha=1.0, angle=0.0,
         sy=None, mode="over", flip=False):
    if alpha <= 0.002:
        return
    sx_ = scale
    sy_ = scale if sy is None else sy
    lvl = 0
    while lvl + 1 < len(spr.levels) and max(sx_, sy_) * (2 ** (lvl + 1)) <= 1.2:
        lvl += 1
    src = spr.levels[lvl]
    f = 2 ** lvl
    h, w = src.shape[:2]
    ax, ay = anchor[0] * w, anchor[1] * h
    a = math.radians(angle)
    ssx, ssy = sx_ * f, sy_ * f
    if flip:
        ssx = -ssx
    ca, sa = math.cos(a), math.sin(a)
    M = np.array([[ca * ssx, -sa * ssy, 0], [sa * ssx, ca * ssy, 0]], np.float32)
    M[0, 2] = x - (M[0, 0] * ax + M[0, 1] * ay)
    M[1, 2] = y - (M[1, 0] * ax + M[1, 1] * ay)
    pts = M @ np.array([[0, w, w, 0], [0, 0, h, h], [1, 1, 1, 1]], np.float32)
    x0 = int(max(0, math.floor(pts[0].min())))
    x1 = int(min(W, math.ceil(pts[0].max())))
    y0 = int(max(0, math.floor(pts[1].min())))
    y1 = int(min(H, math.ceil(pts[1].max())))
    if x1 <= x0 or y1 <= y0:
        return
    M2 = M.copy()
    M2[0, 2] -= x0
    M2[1, 2] -= y0
    out = cv2.warpAffine(src, M2, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR,
                         borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
    rgb = out[..., :3]
    al = out[..., 3:4] * alpha
    if tint is not None:
        rgb = rgb * tint
    reg = canvas[y0:y1, x0:x1]
    if mode == "add":
        reg += rgb * al
    else:
        reg[:] = reg * (1 - al) + rgb * al


def glow(canvas, x, y, r, col, strength=1.0):
    x0, x1 = int(max(0, x - 3 * r)), int(min(W, x + 3 * r))
    y0, y1 = int(max(0, y - 3 * r)), int(min(H, y + 3 * r))
    if x1 <= x0 or y1 <= y0:
        return
    gx = XX[y0:y1, x0:x1] - x
    gy = YY[y0:y1, x0:x1] - y
    g = np.exp(-(gx * gx + gy * gy) / (2 * r * r))
    canvas[y0:y1, x0:x1] += col * (g * strength)[..., None]


# ---------------------------------------------------------------- atmósfera
def fog(canvas, t, amount, col, speed=20.0, y0=0, y1=H, sx=3.0, sy=1.4, seed_off=0.0):
    if amount <= 0:
        return
    n = remap_tex(N1, sx, sy, t * speed + seed_off, 200 + seed_off)
    m = smooth(0.35, 0.85, n) * amount
    prof = smooth(y0 - 200, y0 + 200, YY[:, :1]) * (1 - smooth(y1 - 200, y1 + 200, YY[:, :1]))
    m = (m * prof)[..., None]
    canvas[:] = canvas * (1 - m) + col * m


def rain(canvas, fidx, amount=1.0, angle=12.0, length=60, col=C(0.7, 0.75, 0.8), alpha=0.25, n=500):
    if amount <= 0:
        return
    r = np.random.default_rng(fidx * 7 + 3)
    lay = np.zeros((H // 2, W // 2), np.float32)
    k = int(n * amount)
    xs = r.uniform(-100, W // 2 + 100, k)
    ys = r.uniform(-60, H // 2, k)
    ls = r.uniform(0.5, 1.0, k) * length / 2
    a = math.radians(90 + angle)
    dx, dy = math.cos(a), math.sin(a)
    for i in range(k):
        cv2.line(lay, (int(xs[i]), int(ys[i])), (int(xs[i] + dx * ls[i]), int(ys[i] + dy * ls[i])),
                 float(r.uniform(0.4, 1.0)), 1, cv2.LINE_AA)
    lay = cv2.resize(lay, (W, H))
    canvas += col * (lay * alpha)[..., None]


def splash(canvas, t, x, y, size, period, seed, col=C(0.85, 0.88, 0.9), strength=1.0, dirx=0.0):
    """Estallido de espuma periódico (partículas balísticas)."""
    ph = (t / period) % 1.0
    cyc = int(t // period)
    r = np.random.default_rng(seed * 1000 + cyc)
    if ph > 0.9:
        return
    lay = np.zeros((H // 2, W // 2), np.float32)
    n = 220
    vx = r.normal(dirx, 0.5, n) * size
    vy = -r.uniform(0.6, 1.6, n) * size * 2.2
    tt = ph * 1.6
    px = (x + vx * tt) / 2
    py = (y + vy * tt + 0.5 * size * 4.0 * tt * tt) / 2
    rad = (r.uniform(4, 16, n) * size / 120 * (0.6 + tt)).astype(np.float32)
    fade = max(0.0, 1 - ph / 0.9)
    for i in range(n):
        if py[i] > y / 2 + 8:
            continue
        cv2.circle(lay, (int(px[i]), int(py[i])), max(1, int(rad[i])), float(r.uniform(0.4, 1.0)), -1, cv2.LINE_AA)
    lay = cv2.GaussianBlur(lay, (0, 0), 3 + 4 * tt)
    lay = cv2.resize(lay, (W, H))
    m = np.clip(lay * fade * strength, 0, 1)[..., None]
    canvas[:] = canvas * (1 - m) + col * m


def beam(canvas, lx, ly, phi, length, col, strength=1.0, spread=5.0):
    """Haz giratorio del faro. phi: ángulo horizontal (0 = hacia cámara)."""
    s, c = math.sin(phi), math.cos(phi)
    lay = np.zeros((H // 2, W // 2), np.float32)
    L = length * (0.15 + 0.85 * abs(s))
    dirx = 1 if s >= 0 else -1
    hw = math.radians(spread) * (1.0 + 2.0 * max(c, 0))
    p0 = (lx / 2, ly / 2)
    ang = (0 if dirx > 0 else math.pi) + math.radians(1.5)
    pa = (p0[0] + math.cos(ang - hw) * L / 2, p0[1] + math.sin(ang - hw) * L / 2)
    pb = (p0[0] + math.cos(ang + hw) * L / 2, p0[1] + math.sin(ang + hw) * L / 2)
    pts = np.array([p0, pa, pb], np.float32).astype(np.int32)
    cv2.fillConvexPoly(lay, pts, 1.0, cv2.LINE_AA)
    d = np.sqrt((XX[::2, ::2] - p0[0]) ** 2 + (YY[::2, ::2] - p0[1]) ** 2)
    lay *= np.exp(-d / (L / 2 * 0.55 + 1))
    lay = cv2.GaussianBlur(lay, (0, 0), 6)
    lay = cv2.resize(lay, (W, H))
    canvas += col * (lay * strength * (0.35 + 0.65 * abs(s)))[..., None]
    # destello cuando apunta a cámara
    fl = max(c, 0) ** 8
    if fl > 0.01:
        glow(canvas, lx, ly, 60 + 260 * fl, col, 1.2 * fl * strength)
        canvas += col * (0.25 * fl * strength)


def lightning(canvas, t, times, fidx, x=None):
    """Destello de relámpago en los instantes dados (segundos locales)."""
    best = 0.0
    for ti in times:
        d = t - ti
        if 0 <= d < 0.45:
            v = math.exp(-d * 9) + (0.6 * math.exp(-(d - 0.15) * 14) if d > 0.15 else 0)
            best = max(best, v)
    if best > 0:
        canvas[:] = canvas + C(0.55, 0.6, 0.75) * best * 0.55 * smooth(1400, 0, YY)[..., None]
    return best


# ---------------------------------------------------------------- etalonaje
def grade(img, fidx, tint=C(0.94, 1.0, 1.07), contrast=1.08, sat=0.82, vig=0.6, grain=0.035,
          exposure=1.0, lift=0.0):
    global VIG
    if VIG is None:
        d = np.sqrt(((XX - W / 2) / (W * 0.62)) ** 2 + ((YY - H / 2) / (H * 0.62)) ** 2)
        VIG = np.clip(1 - d ** 2.2, 0, 1).astype(np.float32)
    x = img * exposure
    lum = (x * C(0.3, 0.59, 0.11)).sum(-1, keepdims=True)
    x = lum + (x - lum) * sat
    x = x * tint
    x = (x - 0.18) * contrast + 0.18
    x = x * (1 - vig + vig * VIG[..., None]) + lift
    x = x / (1 + 0.35 * np.maximum(x - 0.85, 0))  # hombro suave
    g = cv2.resize(GRAIN[fidx % len(GRAIN)], (W, H), interpolation=cv2.INTER_NEAREST)
    x = x + g[..., None] * grain * (0.4 + 0.6 * np.sqrt(np.clip(lum, 0, 1)))
    return np.clip(x, 0, 1)


def shake(img, t, amp, freq=7.0):
    if amp <= 0:
        return img
    dx = amp * (math.sin(t * freq * 2.1) + 0.5 * math.sin(t * freq * 5.3 + 1))
    dy = amp * (math.cos(t * freq * 1.7) + 0.5 * math.sin(t * freq * 4.1 + 2))
    M = np.array([[1.02, 0, dx - W * 0.01], [0, 1.02, dy - H * 0.01]], np.float32)
    return cv2.warpAffine(img, M, (W, H), borderMode=cv2.BORDER_REFLECT)


def zoom_img(img, z, fx=W / 2, fy=H / 2, angle=0.0):
    M = cv2.getRotationMatrix2D((fx, fy), angle, z)
    return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
