"""Las 21 tomas del documental. Cada toma devuelve (imagen float32, lista de rótulos)."""
import math
import numpy as np
import cv2

from engine import (W, H, C, XX, YY, smooth, ease, ease_io, lerp, sky, ocean, blit, glow, fog, rain,
                    splash, beam, lightning, shake, zoom_img, Sprite)
import assets as A
import mapgeo as M

# ------------------------------------------------------------- recursos (una sola vez)
LH, LHm = A.lighthouse()
ISL, ISLm = A.island_side()
DOOR, DOORm = A.door_scene()
LENS, LENSm = A.lens_room()
DESK, DESKm = A.desk_room()
WIN, WINm = A.window_room()
SHIP, SHIPm = A.ship()
LAND, LANDm = A.landing(False)
LANDB, LANDBm = A.landing(True)
ITOP, IFOAM, ITOPm = A.island_top()

COOL = C(0.55, 0.65, 0.8)
WARM = C(1.0, 0.72, 0.4)
DUCAT, DUCATm = A.lit_person("ducat", 1500, [(9, 0, WARM * 0.9, 7), (-7, -3, COOL * 0.5, 5)])
MARSH, MARSHm = A.lit_person("marshall", 1500, [(10, 2, WARM, 8)])
MCART, MCARTm = A.lit_person("mcarthur", 1700, [(-7, 3, COOL * 0.8, 7), (7, 3, COOL * 0.8, 7)])
MOORE, MOOREm = A.lit_person("moore", 900, [(-5, 2, COOL * 0.35, 4), (5, 2, COOL * 0.35, 4)])
CAPT, CAPTm = A.lit_person("captain", 1500, [(-8, 0, COOL * 0.55, 6)])
INSP, INSPm = A.lit_person("inspector", 700, [(-5, 0, COOL * 0.4, 4)])
INSP2, _ = A.lit_person("sailor", 680, [(-5, 0, COOL * 0.4, 4)])

NIGHT = C(0.2, 0.25, 0.36)
DUSK = C(0.55, 0.6, 0.68)
DAY = C(0.78, 0.8, 0.84)


def L(text, x, y, size=44, kind="label", **kw):
    d = dict(text=text, x=x, y=y, size=size, kind=kind)
    d.update(kw)
    return d


# ------------------------------------------------------------- ayudas de composición
def island_lh(cv, x, y, s, tint, light=0.0, lh_scale=0.3, foam_y=None, t=0.0):
    """Isla de perfil con el faro encima; (x, y) = meseta. Devuelve posición de la linterna."""
    px, py = ISLm["plateau"]
    blit(cv, ISL, x, y, s, anchor=(px / ISLm["w"], py / ISLm["h"]), tint=tint)
    ls = s * lh_scale
    blit(cv, LH, x, y + 6 * s, ls, anchor=LHm["anchor"], tint=tint)
    lx = x + (LHm["lantern"][0] - 500) * ls
    ly = y + 6 * s - (1650 - LHm["lantern"][1]) * ls
    if light > 0:
        glow(cv, lx, ly, 22 * ls / 0.3 + 6, WARM, 0.9 * light)
        glow(cv, lx, ly, 90 * ls / 0.3 + 20, WARM, 0.25 * light)
    return lx, ly


def base_foam(cv, y, x0, x1, t, amt=0.7, col=C(0.8, 0.84, 0.86)):
    y0, y1 = int(max(0, y - 40)), int(min(H, y + 50))
    if y1 <= y0:
        return
    from engine import N3, remap_tex
    n = remap_tex(N3, 1.5, 0.6, t * 30, 0, w=W, h=y1 - y0)
    yy = YY[y0:y1] - y
    band = np.exp(-(yy / 22) ** 2) * smooth(0.3, 0.8, n) * amt
    band *= ((XX[y0:y1] > x0) & (XX[y0:y1] < x1))
    reg = cv[y0:y1]
    reg[:] = reg * (1 - band[..., None]) + col * band[..., None]


# ============================================================= ESCENA 1
def s1_wide(t, d, fi):
    z = lerp(1.0, 1.22, ease_io(t / d))
    hz = 1010
    cv = sky(C(0.1, 0.13, 0.17), C(0.4, 0.45, 0.5), hz, t, cloud=0.85, ccol=C(0.32, 0.36, 0.4), cdark=C(0.08, 0.1, 0.12))
    ocean(cv, t, hz, cam_h=16, storm=0.75, deep=C(0.02, 0.045, 0.06), sky_top=C(0.12, 0.15, 0.2),
          sky_hor=C(0.4, 0.45, 0.5), fog=C(0.38, 0.43, 0.48), fogdist=700, light_col=C(0.3, 0.32, 0.35), z_off=t * 2)
    lx, ly = island_lh(cv, 560, 1300, 0.9, DUSK, light=0.9, lh_scale=0.36)
    yb = 1300 + (1000 - ISLm["plateau"][1]) * 0.9 - 70
    base_foam(cv, yb, 0, W, t, 0.8)
    splash(cv, t, 300, yb, 150, 1.5, 1, strength=0.9, dirx=-0.3)
    splash(cv, t + 0.7, 880, yb, 170, 1.7, 2, strength=0.9, dirx=0.3)
    fog(cv, t, 0.55, C(0.45, 0.5, 0.55), speed=25, y0=700, y1=1500)
    fog(cv, t, 0.3, C(0.5, 0.55, 0.6), speed=45, sx=1.6, sy=0.8, seed_off=300)
    rain(cv, fi, 0.5, angle=15, alpha=0.18)
    cv = zoom_img(cv, z, lx, ly + 500)
    return cv, []


def door_frame(cv, t, open_ang, z, fx=W / 2, fy=1150):
    blit(cv, DOOR, W / 2, H / 2, 1.0, anchor=(0.5, 0.5))
    ox, oy, dw, dh = DOORm["opening"]
    ox -= (DOOR.w - W) / 2
    oy -= (DOOR.h - H) / 2
    a = math.radians(open_ang)
    fx_ = ox + dw * math.cos(a)
    sh = 0.1 * math.sin(a)
    A.draw_door(cv, DOORm["panel"], [(ox, oy), (fx_, oy + dh * sh * 0.6), (fx_, oy + dh - dh * sh * 0.4), (ox, oy + dh)])
    return cv


def s1_door(t, d, fi):
    cv = np.zeros((H, W, 3), np.float32)
    door_frame(cv, t, 62 + 3 * math.sin(t * 2.5), 1)
    fog(cv, t, 0.35, C(0.5, 0.55, 0.6), speed=60, sx=2, sy=1, seed_off=100)
    rain(cv, fi, 0.6, angle=18, alpha=0.2)
    cv = cv * DUSK * 0.95
    cv = zoom_img(cv, lerp(1.0, 1.16, ease_io(t / d)), W / 2, 1250)
    return cv, []


# ============================================================= ESCENA 2: MAPA
MAP_D = 6.2


def s2_map(t, d, fi):
    p = ease_io(t / MAP_D)
    pz = ease_io(min(1, t / MAP_D * 1.05)) ** 1.15
    R = math.exp(lerp(math.log(470), math.log(120000), pz))
    pc = ease_io(min(1, t / 4.2))
    lon0 = lerp(6.0, -7.3, pc) + lerp(0, 0.0, p)
    lat0 = lerp(47.0, 58.265, pc)
    cv = M.render_map(lon0, lat0, R, t, highlight=smooth(1.0, 3.0, t))
    labs = []

    def at(lon, lat):
        q, c = M.pt(lon, lat, lon0, lat0, R, W / 2, H / 2)
        return q, c

    def fade(a, b, c_, d_):
        return float(smooth(a, b, R) * (1 - smooth(c_, d_, R)))

    q, c = at(12, 50)
    if c > 0:
        labs.append(L("EUROPA", q[0], q[1], 64, "map", alpha=fade(0, 1, 1200, 2000)))
    q, c = at(-1.8, 53.2)
    labs.append(L("REINO UNIDO", q[0], q[1], 52, "map", alpha=fade(900, 1800, 7000, 12000)))
    q, c = at(-4.0, 57.0)
    labs.append(L("ESCOCIA", q[0], q[1], 58, "map", alpha=fade(3500, 6000, 30000, 50000)))
    q, c = at(-6.55, 58.18)
    labs.append(L("ISLA DE LEWIS", q[0] + 40, q[1] + 120, 46, "map", alpha=fade(22000, 40000, 1e9, 2e9)))
    fq, _ = at(*M.FLANNAN_CENTER)
    a_f = fade(15000, 30000, 1e9, 2e9)
    if a_f > 0:
        pulse = 0.5 + 0.5 * math.sin(t * 6)
        r = 26 + 14 * pulse
        cv2.circle(cv, (int(fq[0]), int(fq[1])), int(r), (0.9 * a_f, 0.25 * a_f, 0.2 * a_f), 3, cv2.LINE_AA)
        labs.append(L("ISLAS FLANNAN", fq[0], fq[1] - 95, 46, "map", alpha=a_f, accent=True))
    if R > 50000:
        a_d = float(smooth(50000, 100000, R))
        gq, _ = at(-7.03, 58.24)
        n = 18
        for i in range(n):
            if i % 2:
                continue
            u0, u1 = i / n, (i + 1) / n
            p0 = fq + (gq - fq) * u0
            p1 = fq + (gq - fq) * u1
            cv2.line(cv, (int(p0[0]), int(p0[1]) + 40), (int(p1[0]), int(p1[1]) + 40),
                     (0.95 * a_d, 0.95 * a_d, 0.9 * a_d), 3, cv2.LINE_AA)
        mid = (fq + gq) / 2
        labs.append(L("≈ 32 km", mid[0], mid[1] + 100, 54, "map", alpha=a_d))
        labs.append(L("EILEAN MÒR", fq[0], fq[1] + 70, 34, "map", alpha=a_d * 0.9))
    return cv, labs


def s2_aerial(t, d, fi, night=False, tint=None, labels=True, ch=None):
    hz = -300
    cam_h = ch if ch is not None else lerp(800, 690, ease_io(t / d))
    day = not night
    if day:
        cv = np.zeros((H, W, 3), np.float32)
        ocean(cv, t, hz, cam_h=cam_h, f=900, storm=0.55, deep=C(0.03, 0.07, 0.085), sky_top=C(0.55, 0.6, 0.65),
              sky_hor=C(0.62, 0.66, 0.7), fog=C(0.5, 0.55, 0.6), fogdist=4000, light_col=C(0.2, 0.2, 0.2),
              foam=0.0, half=True)
    else:
        cv = np.zeros((H, W, 3), np.float32)
        ocean(cv, t, hz, cam_h=cam_h, f=900, storm=0.95, deep=C(0.008, 0.016, 0.025), sky_top=C(0.03, 0.04, 0.06),
              sky_hor=C(0.05, 0.06, 0.08), fog=C(0.03, 0.04, 0.05), fogdist=5000, light_col=C(0.1, 0.1, 0.12),
              foam=0.0, half=True)
    yc = 900
    s = (yc - hz) / cam_h * 0.4
    tt = tint if tint is not None else (C(0.95, 0.95, 0.97) if day else C(0.3, 0.35, 0.46))
    pulse = 0.75 + 0.25 * math.sin(t * 2.2)
    blit(cv, IFOAM, W / 2, yc, s, anchor=(0.5, 0.5), sy=s * 0.8, alpha=pulse, tint=tt * 1.05)
    blit(cv, ITOP, W / 2, yc, s, anchor=(0.5, 0.5), sy=s * 0.8, tint=tt)
    lhx = W / 2 + (ITOPm["lh"][0] - 800) * s
    lhy = yc + (ITOPm["lh"][1] - 800) * s * 0.8
    labs = []
    if night:
        glow(cv, lhx, lhy, 30, WARM, 1.2)
        glow(cv, lhx, lhy, 120, WARM, 0.25)
        ang = t * 2.0
        lay = np.zeros((H // 2, W // 2), np.float32)
        for k in (0, math.pi):
            a = ang + k
            p1 = (lhx / 2 + math.cos(a - 0.08) * 900, lhy / 2 + math.sin(a - 0.08) * 720)
            p2 = (lhx / 2 + math.cos(a + 0.08) * 900, lhy / 2 + math.sin(a + 0.08) * 720)
            cv2.fillConvexPoly(lay, np.array([(lhx / 2, lhy / 2), p1, p2], np.int32), 0.5, cv2.LINE_AA)
        lay = cv2.GaussianBlur(lay, (0, 0), 8)
        cv += WARM * cv2.resize(lay, (W, H))[..., None] * 0.35
    fog(cv, t, 0.35 if day else 0.25, C(0.6, 0.63, 0.66) if day else C(0.05, 0.06, 0.08), speed=40, sx=4, sy=4)
    if labels:
        labs.append(L("EILEAN MÒR · 1900", W / 2, 330, 50, "map", alpha=float(smooth(0.2, 0.7, t))))
    return cv, labs


# ============================================================= ESCENA 3: LOS FAREROS
def s3_lens(t, d, fi):
    cv = np.zeros((H, W, 3), np.float32)
    pan = lerp(30, -30, ease_io(t / d))
    blit(cv, LENS, W / 2 + pan, H / 2, 1.0, anchor=(0.5, 0.5), tint=C(0.95, 0.97, 1.0))
    cx, cy, R = LENSm["lens"]
    cx = cx - (LENS.w - W) / 2 + pan
    cy = cy - (LENS.h - H) / 2
    for k in range(3):
        a = t * 0.6 + k * 2.1
        glow(cv, cx + math.cos(a) * R * 0.55, cy + math.sin(a) * R * 0.4, 18, C(0.8, 0.85, 0.9), 0.35)
    glow(cv, cx, cy, 120, C(0.5, 0.55, 0.6), 0.15)
    fx = 860 + pan * 1.8
    fy = 1960
    sc = 1.0
    blit(cv, DUCAT, fx, fy, sc, anchor=(0.5, 1.0))
    sh = (fx - DUCATm["w"] / 2 * sc + DUCATm["shoulder"][0] * sc - 10, fy - 1500 * sc + DUCATm["shoulder"][1] * sc)
    a = t * 3.2
    hand = (cx + 180 + math.cos(a) * 90, cy - 40 + math.sin(a) * 70)
    A.draw_arm(cv, sh, hand, 290, 270, 62, C(0.035, 0.04, 0.05), bend=-1)
    cv2.circle(cv, (int(hand[0]), int(hand[1])), 34, (0.55, 0.53, 0.48), -1, cv2.LINE_AA)
    fog(cv, t, 0.08, C(0.5, 0.55, 0.6), speed=10)
    return cv, [L("James Ducat", 80, 260, 62, "name", sub="farero principal")]


def s3_desk(t, d, fi):
    cv = np.zeros((H, W, 3), np.float32)
    z = lerp(1.0, 1.08, ease_io(t / d))
    blit(cv, DESK, W / 2, H / 2, 1.0, anchor=(0.5, 0.5))
    ox, oy = (DESK.w - W) / 2, (DESK.h - H) / 2
    pcx, pcy = DESKm["pend"][0] - ox, DESKm["pend"][1] - oy
    ang = 0.25 * math.sin(t * math.pi * 2 / 2.0)
    ex, ey = pcx + math.sin(ang) * 280, pcy + math.cos(ang) * 280
    cv2.line(cv, (int(pcx), int(pcy)), (int(ex), int(ey)), (0.35, 0.28, 0.12), 4, cv2.LINE_AA)
    cv2.circle(cv, (int(ex), int(ey)), 26, (0.55, 0.42, 0.18), -1, cv2.LINE_AA)
    # manecillas del reloj
    ccx, ccy = DESKm["clock"][0] - ox, DESKm["clock"][1] - oy
    for L_, a_, w_ in ((70, 2.2, 6), (95, -0.9, 4)):
        cv2.line(cv, (int(ccx), int(ccy)), (int(ccx + math.cos(a_) * L_), int(ccy + math.sin(a_) * L_)), (0.05, 0.05, 0.05), w_, cv2.LINE_AA)
    # luz cálida de la lámpara
    lx, ly = DESKm["lamp"][0] - ox, DESKm["lamp"][1] - oy
    fl = 1 + 0.05 * math.sin(t * 13) + 0.03 * math.sin(t * 31)
    d2 = ((XX - lx) ** 2 + (YY - ly) ** 2) / (900 ** 2)
    light = (0.35 + 0.9 * np.exp(-d2 * 1.6) * fl)[..., None]
    cv = cv * (C(0.45, 0.5, 0.6) * 0.6 + WARM * light * 0.8)
    # lámpara de aceite
    cv2.rectangle(cv, (int(lx - 40), int(ly + 40)), (int(lx + 40), int(ly + 120)), (0.45, 0.32, 0.12), -1, cv2.LINE_AA)
    cv2.ellipse(cv, (int(lx), int(ly - 20)), (34, 70), 0, 0, 360, (0.5, 0.45, 0.35), -1, cv2.LINE_AA)
    glow(cv, lx, ly - 25, 16, C(1.0, 0.85, 0.5), 1.4 * fl)
    glow(cv, lx, ly - 25, 80, WARM, 0.35 * fl)
    # Thomas Marshall inclinado sobre el registro
    lean = 16 + 1.5 * math.sin(t * 1.3)
    fx, fy = 760, 1500
    blit(cv, MARSH, fx, fy, 1.0, anchor=(0.5, 0.45), angle=-lean)
    hand = (470 + 30 * math.sin(t * 5), 1545 + 8 * math.sin(t * 9))
    lr = math.radians(lean)
    sh = (fx - 375 * math.sin(lr) - 10, fy - 375 * math.cos(lr) + 25)
    A.draw_arm(cv, sh, hand, 300, 280, 58, C(0.04, 0.035, 0.03), bend=1)
    cv = zoom_img(cv, z, 600, 1300)
    return cv, [L("Thomas Marshall", 80, 260, 62, "name", sub="ayudante")]


def s3_window(t, d, fi):
    cv = sky(C(0.42, 0.47, 0.53), C(0.62, 0.66, 0.7), 820, t, cloud=0.7, ccol=C(0.55, 0.58, 0.62), cdark=C(0.3, 0.33, 0.37))
    ocean(cv, t, 820, cam_h=40, storm=0.6, deep=C(0.05, 0.08, 0.1), sky_top=C(0.45, 0.5, 0.55), sky_hor=C(0.62, 0.66, 0.7),
          fog=C(0.6, 0.64, 0.68), fogdist=1500, light_col=C(0.2, 0.2, 0.2))
    # gotas en el cristal
    r = np.random.default_rng(5)
    lay = np.zeros((H // 2, W // 2), np.float32)
    for i in range(160):
        x = r.uniform(110, 470)
        y = (r.uniform(150, 720) + t * r.uniform(0, 60) * (r.random() < 0.3)) % 720
        cv2.circle(lay, (int(x), int(y)), int(r.uniform(1, 4)), 1.0, -1, cv2.LINE_AA)
    cv += C(0.3, 0.32, 0.35) * cv2.resize(lay, (W, H))[..., None] * 0.6
    blit(cv, WIN, W / 2, H / 2, 1.0, anchor=(0.5, 0.5))
    br = 1 + 0.006 * math.sin(t * 1.8)
    blit(cv, MCART, 470 + 8 * math.sin(t * 0.7), 2420, 1.0 * br, anchor=(0.5, 1.0))
    cv = zoom_img(cv, lerp(1.06, 1.0, ease_io(t / d)), 540, 900)
    return cv, [L("Donald MacArthur", 80, 260, 62, "name", sub="farero suplente")]


# ============================================================= ESCENA 4: TORMENTA
def s4_waves(t, d, fi):
    hz = 640
    cv = sky(C(0.04, 0.05, 0.07), C(0.16, 0.19, 0.22), hz, t, cloud=1.0, ccol=C(0.14, 0.16, 0.19), cdark=C(0.02, 0.03, 0.04), speed=30)
    ocean(cv, t, hz, cam_h=4.5, storm=1.0, deep=C(0.01, 0.025, 0.035), sky_top=C(0.06, 0.08, 0.1),
          sky_hor=C(0.16, 0.19, 0.22), fog=C(0.14, 0.17, 0.2), fogdist=420, light_col=C(0.15, 0.16, 0.18), foam=1.0, z_off=t * 6)
    blit(cv, ISL, 1150, 1450, 1.15, anchor=(0.62, 0.35), tint=C(0.35, 0.38, 0.45))
    splash(cv, t, 760, 1500, 330, 1.25, 11, strength=1.0, dirx=-0.6)
    splash(cv, t + 0.5, 980, 1580, 260, 1.4, 12, strength=0.9, dirx=-0.2)
    rain(cv, fi, 1.0, angle=22, length=90, alpha=0.3, n=700)
    lightning(cv, t, [0.9, 2.6], fi)
    fog(cv, t, 0.25, C(0.2, 0.22, 0.26), speed=80, sx=1.5, sy=0.8)
    cv = shake(cv, t, 5)
    return cv, []


def s4_beam(t, d, fi):
    hz = 1080
    cv = sky(C(0.01, 0.015, 0.025), C(0.05, 0.06, 0.08), hz, t, cloud=0.9, ccol=C(0.06, 0.07, 0.09), cdark=C(0.0, 0.0, 0.01), speed=20)
    ocean(cv, t, hz, cam_h=20, storm=0.9, deep=C(0.004, 0.01, 0.016), sky_top=C(0.02, 0.025, 0.035),
          sky_hor=C(0.05, 0.06, 0.08), fog=C(0.04, 0.05, 0.065), fogdist=900, light_col=C(0.5, 0.4, 0.25), foam=0.6,
          light_dir=(0.0, 0.25, 1.0), shin=30)
    z = lerp(1.0, 1.12, ease_io(t / d))
    lx, ly = island_lh(cv, 540, 1200, 0.55, NIGHT * 0.9, light=1.4, lh_scale=0.34)
    yb = 1200 + (1000 - ISLm["plateau"][1]) * 0.55 - 40
    base_foam(cv, yb, 0, W, t, 0.5, col=C(0.3, 0.33, 0.38))
    splash(cv, t, 330, yb, 120, 1.6, 21, col=C(0.35, 0.38, 0.42), strength=0.8)
    phi = t * 1.9 + 0.6
    beam(cv, lx, ly, phi, 2200, WARM, 1.0)
    rain(cv, fi, 0.9, angle=20, alpha=0.22)
    lightning(cv, t, [2.9], fi)
    cv = zoom_img(cv, z, lx, ly + 300)
    return cv, []


def s4_landing(t, d, fi):
    hz = 520
    cv = sky(C(0.03, 0.04, 0.06), C(0.12, 0.14, 0.17), hz, t, cloud=1.0, ccol=C(0.1, 0.12, 0.14), cdark=C(0.02, 0.02, 0.03), speed=35)
    ocean(cv, t, hz, cam_h=9, storm=1.0, deep=C(0.01, 0.022, 0.03), sky_top=C(0.05, 0.06, 0.08), sky_hor=C(0.12, 0.14, 0.17),
          fog=C(0.1, 0.12, 0.15), fogdist=400, light_col=C(0.1, 0.1, 0.12), foam=1.0)
    blit(cv, LAND, 560 + lerp(20, -20, t / d), 1800, 1.15, anchor=(0.45, 0.85), tint=C(0.42, 0.46, 0.55))
    surge = 0.5 + 0.5 * math.sin(t * 2.1)
    splash(cv, t, 420, 1650, 300, 1.15, 31, strength=1.0, dirx=0.5)
    splash(cv, t + 0.6, 200, 1500, 260, 1.3, 32, strength=0.9, dirx=0.7)
    base_foam(cv, 1700 - 140 * surge, 0, W, t, 0.9, col=C(0.6, 0.64, 0.68))
    rain(cv, fi, 1.0, angle=25, length=80, alpha=0.28, n=650)
    lightning(cv, t, [1.6], fi)
    cv = shake(cv, t, 4)
    return cv, []


# ============================================================= ESCENA 5: EL DESCUBRIMIENTO
def overcast_sea(t, hz, storm=0.5, cam_h=12):
    cv = sky(C(0.36, 0.4, 0.45), C(0.62, 0.65, 0.68), hz, t, cloud=0.8, ccol=C(0.55, 0.58, 0.62), cdark=C(0.28, 0.31, 0.35))
    ocean(cv, t, hz, cam_h=cam_h, storm=storm, deep=C(0.03, 0.06, 0.075), sky_top=C(0.42, 0.46, 0.5),
          sky_hor=C(0.62, 0.65, 0.68), fog=C(0.58, 0.61, 0.64), fogdist=1100, light_col=C(0.2, 0.2, 0.2), foam=0.5)
    return cv


def smoke(cv, t, x, y, s, n=26):
    for i in range(n):
        age = ((t * 0.8 + i / n) % 1.0)
        px = x + age * 380 * s + math.sin(i * 3.1 + t) * 20 * s
        py = y - age * 260 * s
        r = (20 + age * 90) * s
        glow(cv, px, py, r, C(0.12, 0.12, 0.13), -0.5 * (1 - age))


def s5_ship(t, d, fi):
    hz = 1000
    cv = overcast_sea(t, hz, 0.55, 14)
    island_lh(cv, 210, 950, 0.16, C(0.7, 0.73, 0.78), lh_scale=0.32)
    fog(cv, t, 0.35, C(0.6, 0.63, 0.66), speed=15, y0=850, y1=1100)
    sx = lerp(760, 640, t / d)
    sy = 1240
    bob = 1.6 * math.sin(t * 1.7)
    smoke(cv, t, sx + 40, sy - 420 * 0.62 + 30, 0.62)
    blit(cv, SHIP, sx, sy + 6 * math.sin(t * 1.3), 0.62, anchor=SHIPm["anchor"], angle=bob, tint=C(0.85, 0.87, 0.9), flip=True)
    base_foam(cv, sy + 8, sx - 420, sx + 420, t, 0.6)
    cv = zoom_img(cv, lerp(1.0, 1.06, t / d), 540, 1100)
    return cv, [L("26 · XII · 1900", W / 2, 360, 70, "date")]


def s5_deck(t, d, fi):
    hz = 1050
    cv = overcast_sea(t, hz, 0.5, 10)
    island_lh(cv, 640, 760, 0.42, C(0.62, 0.66, 0.72), lh_scale=0.3)
    yb = 760 + (1000 - ISLm["plateau"][1]) * 0.42 - 60
    base_foam(cv, yb, 200, W, t, 0.6)
    splash(cv, t, 520, yb, 70, 1.8, 41, strength=0.6)
    fog(cv, t, 0.25, C(0.6, 0.63, 0.66), speed=15, y0=500, y1=1200)
    # bengala
    if 1.7 < t < 3.4:
        u = t - 1.7
        fx, fy = 700 + u * 60, 1000 - u * 520 + 90 * u * u
        glow(cv, fx, fy, 14, C(1.0, 0.3, 0.2), 2.0)
        glow(cv, fx, fy, 70, C(1.0, 0.3, 0.2), 0.4)
    # borda del barco
    cv[1640:1700] = C(0.06, 0.05, 0.045)
    cv[1700:] = C(0.09, 0.08, 0.07)
    for x in range(40, W, 180):
        cv[1700:, x:x + 30] = C(0.04, 0.035, 0.03)
    blit(cv, CAPT, 230, 2150, 1.0, anchor=(0.5, 1.0), flip=True)
    cv = zoom_img(cv, 1.03, 540, 960, angle=1.2 * math.sin(t * 1.4))
    return cv, []


def s5_climb(t, d, fi):
    cv = sky(C(0.4, 0.44, 0.49), C(0.62, 0.65, 0.68), 700, t, cloud=0.8, ccol=C(0.55, 0.58, 0.62), cdark=C(0.3, 0.33, 0.37))
    # ladera
    from engine import N2, remap_tex
    n = remap_tex(N2, 1.2, 1.2, 10, 10)
    slope = YY > 780 + 0.18 * np.abs(XX - 560)
    g = C(0.25, 0.28, 0.18) * (0.65 + 0.5 * n[..., None])
    cv = np.where(slope[..., None], g, cv)
    # escalinata hacia el faro
    for i in range(30):
        u = i / 30
        y = lerp(1920, 800, u ** 0.7)
        hw = lerp(330, 40, u ** 0.7)
        cv2.line(cv, (int(540 - hw), int(y)), (int(540 + hw), int(y)), (0.42, 0.42, 0.4), max(1, int(14 * (1 - u))), cv2.LINE_AA)
    blit(cv, LH, 545, 830, 0.32, anchor=LHm["anchor"], tint=C(0.72, 0.75, 0.8))
    u = ease(t / d)
    fy = lerp(2050, 1560, u)
    sc = lerp(1.25, 0.95, u)
    bob = abs(math.sin(t * 5.5)) * 12
    blit(cv, MOORE, 520, fy - bob, sc, anchor=(0.5, 1.0))
    fog(cv, t, 0.3, C(0.6, 0.63, 0.66), speed=30, y0=600, y1=1200)
    rain(cv, fi, 0.4, angle=10, alpha=0.15)
    return cv, []


def s5_door(t, d, fi):
    cv = np.zeros((H, W, 3), np.float32)
    ang = lerp(4, 78, ease(smooth(0.25, 1.4, t)))
    door_frame(cv, t, ang, 1)
    cv = cv * C(0.72, 0.76, 0.82)
    # sombra de Joseph Moore proyectada en la puerta
    if t > 0.1:
        sh = np.exp(-(((XX - 520) / 230) ** 2 + ((YY - 1500) / 600) ** 2) ** 2)
        cv *= (1 - 0.35 * sh)[..., None]
    cv = zoom_img(cv, lerp(1.0, 1.2, ease_io(t / d)), W / 2, 1150)
    return cv, []


# ============================================================= ESCENA 6: LA INVESTIGACIÓN
def s6_cliff(t, d, fi):
    hz = 820
    cv = overcast_sea(t, hz, 0.7, 30)
    blit(cv, ISL, 0, 1300, 1.6, anchor=(0.3, ISLm["plateau"][1] / ISLm["h"]), tint=C(0.62, 0.66, 0.72), flip=True)
    yb = 1300 + (1000 - ISLm["plateau"][1]) * 1.6
    splash(cv, t, 700, 1850, 240, 1.6, 51, strength=0.8, dirx=-0.3)
    blit(cv, INSP, 330 + 10 * math.sin(t * 0.4), 1315, 1.0, anchor=(0.5, 1.0), flip=True)
    blit(cv, INSP2, 470, 1312, 1.0, anchor=(0.5, 1.0), flip=True)
    A.draw_arm(cv, (470 + 6, 1312 - 680 + 136), (650, 1312 - 600 + 40 * math.sin(t)), 120, 110, 30, C(0.04, 0.045, 0.05), bend=1)
    fog(cv, t, 0.3, C(0.6, 0.63, 0.66), speed=25)
    rain(cv, fi, 0.3, angle=14, alpha=0.12)
    cv = zoom_img(cv, lerp(1.0, 1.1, ease_io(t / d)), 420, 1200)
    return cv, [L("Robert Muirhead", 80, 260, 58, "name", sub="superintendente")]


def s6_rail(t, d, fi):
    hz = 380
    cv = overcast_sea(t, hz, 0.8, 10)
    pan = lerp(0, -120, ease_io(t / d))
    blit(cv, LANDB, 540 + pan, 1380, 1.55, anchor=(0.45, 0.55), tint=C(0.6, 0.64, 0.7))
    splash(cv, t, 250, 1900, 280, 1.9, 61, strength=0.7, dirx=0.5)
    rain(cv, fi, 0.3, alpha=0.12)
    return cv, []


def s6_map(t, d, fi):
    # mapa 3D esquemático de Eilean Mòr con perspectiva
    size = ITOPm["size"]
    base = np.zeros((size, size, 3), np.float32)
    dout = ITOPm["dout"]
    sea = C(0.03, 0.08, 0.12) + C(0.05, 0.1, 0.12) * np.exp(-dout / 120)[..., None]
    contour = (np.abs((dout % 70) - 35) > 33.2) & (dout > 10)
    sea = np.where(contour[..., None], sea + C(0.08, 0.14, 0.17), sea)
    base[:] = sea
    lv = ITOP.levels[0]
    al = lv[..., 3:4]
    base = base * (1 - al) + lv[..., :3] * al
    # sombra 3D
    sh = cv2.GaussianBlur(np.roll(np.roll(al[..., 0], 14, 0), 10, 1), (0, 0), 10)
    base *= (1 - 0.5 * sh * (1 - al[..., 0]))[..., None]
    rot = lerp(-8, 6, ease_io(t / d))
    zoom = lerp(0.95, 1.12, ease_io(t / d))
    tilt = 0.32
    src = np.float32([[0, 0], [size, 0], [size, size], [0, size]])
    cxs, cys = W / 2, 980
    half = size / 2 * zoom * 0.62
    ca, sa = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    pts = []
    for (u, v) in [(-1, -1), (1, -1), (1, 1), (-1, 1)]:
        x, y = u * half, v * half
        x, y = x * ca - y * sa, x * sa + y * ca
        depth = 1 + tilt * (y / half)
        pts.append((cxs + x * depth * 1.0, cys + y * (1 - tilt * 0.6) * depth))
    dst = np.float32(pts)
    Hm = cv2.getPerspectiveTransform(src, dst)
    cv = cv2.warpPerspective(base, Hm, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT,
                             borderValue=(0.03, 0.08, 0.12))
    g = (YY / H)[..., None]
    outside = (cv.sum(-1, keepdims=True) == 0)

    def P(q):
        v = Hm @ np.array([q[0], q[1], 1.0])
        return v[0] / v[2], v[1] / v[2]
    labs = []
    wx, wy = P(ITOPm["west"])
    ex, ey = P(ITOPm["east"])
    lx, ly = P(ITOPm["lh"])
    pulse = 0.5 + 0.5 * math.sin(t * 5)
    a1 = float(smooth(0.3, 0.9, t))
    for rr in (24 + 30 * pulse, 18):
        cv2.circle(cv, (int(wx), int(wy)), int(rr), (0.95 * a1, 0.22 * a1, 0.18 * a1), 4, cv2.LINE_AA)
    cv2.circle(cv, (int(ex), int(ey)), 14, (0.85, 0.85, 0.8), 3, cv2.LINE_AA)
    glow(cv, lx, ly, 24, WARM, 0.8)
    labs.append(L("FARO", lx + 10, ly - 80, 40, "map"))
    labs.append(L("EMBARCADERO OESTE", wx + 10, wy + 90, 40, "map", accent=True, alpha=a1))
    labs.append(L("EMBARCADERO ESTE", ex - 20, ey + 80, 34, "map", alpha=float(smooth(0.8, 1.4, t))))
    labs.append(L("EILEAN MÒR · ESQUEMA APROXIMADO", W / 2, 300, 36, "map", alpha=0.85))
    return cv, labs


# ============================================================= ESCENA 7: EL FINAL
def s7_close(t, d, fi):
    hz = 1250
    cv = sky(C(0.01, 0.012, 0.02), C(0.05, 0.06, 0.08), hz, t, cloud=1.0, ccol=C(0.06, 0.07, 0.09), cdark=C(0.0, 0.0, 0.01), speed=25)
    s = lerp(1.25, 1.0, ease_io(t / d))
    x, y = 540, 1650
    blit(cv, LH, x, y, s, anchor=LHm["anchor"], tint=NIGHT * 0.9)
    lx = x
    ly = y - (1650 - LHm["lantern"][1]) * s
    glow(cv, lx, ly, 40 * s, WARM, 1.6)
    glow(cv, lx, ly, 200 * s, WARM, 0.3)
    beam(cv, lx, ly, t * 1.7 + 2.0, 2600, WARM, 1.1, spread=4)
    rain(cv, fi, 1.0, angle=20, length=90, alpha=0.28, n=650)
    lightning(cv, t, [1.2], fi)
    fog(cv, t, 0.25, C(0.05, 0.06, 0.08), speed=50)
    return cv, []


def s7_mid(t, d, fi):
    hz = 1150
    cv = sky(C(0.01, 0.012, 0.02), C(0.05, 0.06, 0.08), hz, t, cloud=1.0, ccol=C(0.06, 0.07, 0.09), cdark=C(0.0, 0.0, 0.01), speed=25)
    ocean(cv, t, hz, cam_h=22, storm=1.0, deep=C(0.004, 0.01, 0.016), sky_top=C(0.02, 0.025, 0.035),
          sky_hor=C(0.05, 0.06, 0.08), fog=C(0.04, 0.05, 0.065), fogdist=900, light_col=C(0.5, 0.4, 0.25), foam=0.7,
          light_dir=(0.0, 0.25, 1.0), shin=30)
    s = lerp(0.7, 0.45, ease_io(t / d))
    lx, ly = island_lh(cv, 540, 1150 - 120 * s, s, NIGHT * 0.85, light=1.4, lh_scale=0.32)
    yb = 1150 - 120 * s + (1000 - ISLm["plateau"][1]) * s - 50
    base_foam(cv, yb, 0, W, t, 0.5, col=C(0.3, 0.33, 0.38))
    splash(cv, t, 300, yb, 140, 1.7, 71, col=C(0.32, 0.35, 0.4), strength=0.8)
    splash(cv, t + 0.8, 800, yb, 140, 1.9, 72, col=C(0.32, 0.35, 0.4), strength=0.8)
    beam(cv, lx, ly, t * 1.7 + 0.5, 2300, WARM, 1.0)
    rain(cv, fi, 0.9, angle=20, alpha=0.24)
    lightning(cv, t, [3.4], fi)
    return cv, []


def s7_wide(t, d, fi):
    return s2_aerial(t, d, fi, night=True, labels=False, ch=lerp(640, 1050, ease_io(t / d)))


# ============================================================= LÍNEA DE TIEMPO
TIMELINE = [
    (0.0, 2.7, s1_wide),
    (2.7, 5.0, s1_door),
    (5.0, 11.2, s2_map),
    (11.2, 13.0, s2_aerial),
    (13.0, 16.0, s3_lens),
    (16.0, 19.0, s3_desk),
    (19.0, 22.0, s3_window),
    (22.0, 25.5, s4_waves),
    (25.5, 29.0, s4_beam),
    (29.0, 32.0, s4_landing),
    (32.0, 35.5, s5_ship),
    (35.5, 39.0, s5_deck),
    (39.0, 41.2, s5_climb),
    (41.2, 43.0, s5_door),
    (43.0, 46.5, s6_cliff),
    (46.5, 50.0, s6_rail),
    (50.0, 55.0, s6_map),
    (55.0, 59.0, s7_close),
    (59.0, 63.3, s7_mid),
    (63.3, 68.0, s7_wide),
]
DURATION = 68.0

# rótulos principales (texto grande)
TITLES = [
    (0.4, 4.9, "TRES HOMBRES\nDESAPARECIERON\nDE ESTE FARO"),
    (55.6, 58.6, "TRES HOMBRES."),
    (58.8, 61.6, "UN FARO."),
    (61.8, 64.8, "NINGUNA RESPUESTA\nDEFINITIVA."),
    (65.0, 68.0, "¿QUÉ CREES\nQUE OCURRIÓ?"),
]

# subtítulos en español
SUBS = [
    (5.3, 8.4, "Islas Flannan, Escocia. Diciembre de 1900."),
    (8.6, 11.1, "A unos 32 km al oeste de la isla de Lewis."),
    (11.3, 12.95, "En Eilean Mòr, un faro encendido apenas un año antes."),
    (13.2, 15.9, "Tres fareros vigilaban la luz."),
    (16.1, 18.9, "Turnos, registros, mantenimiento: la rutina del faro."),
    (19.1, 21.9, "Aislados en mitad del Atlántico."),
    (22.2, 25.3, "Diciembre de 1900: fuertes temporales azotan la zona."),
    (25.6, 28.9, "15 de diciembre: un barco que pasa de noche no ve la luz del faro."),
    (29.1, 31.9, "Nadie sabe con certeza qué ocurrió después."),
    (32.2, 35.3, "26 de diciembre: llega el barco de relevo Hesperus."),
    (35.6, 37.2, "Nadie espera en el embarcadero."),
    (37.3, 38.95, "Sirena. Bengala. Ninguna respuesta."),
    (39.1, 41.1, "Joseph Moore, el farero de relevo, sube hasta el faro."),
    (41.3, 42.95, "Está vacío. El reloj, parado."),
    (43.2, 46.4, "Se abre una investigación oficial."),
    (46.7, 49.9, "Embarcadero oeste: barandillas retorcidas y una roca de más de una tonelada desplazada."),
    (50.2, 52.5, "Faltaban dos impermeables. El tercero seguía en el faro."),
    (52.6, 54.95, "Hipótesis más aceptada: una ola enorme. Nunca se confirmó."),
]

# rótulo de recreación
RECREATION = [(13.0, 55.0)]
