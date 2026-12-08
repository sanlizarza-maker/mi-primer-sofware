"""Globo / mapa 3D con datos reales de Natural Earth (proyección ortográfica + relieve sombreado)."""
import json
import math
import os
import numpy as np
import cv2

from engine import W, H, DATA, C, smooth, XX, YY, N2

R_EARTH_KM = 6371.0


def _load(fname, bbox=None):
    d = json.load(open(os.path.join(DATA, fname)))
    rings = []
    for ft in d["features"]:
        g = ft["geometry"]
        if g is None:
            continue
        polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
        name = ft["properties"].get("ADMIN") or ft["properties"].get("NAME") or ""
        for p in polys:
            ring = np.array(p[0], np.float64)
            if bbox is not None:
                x0, y0, x1, y1 = bbox
                if ring[:, 0].max() < x0 or ring[:, 0].min() > x1 or ring[:, 1].max() < y0 or ring[:, 1].min() > y1:
                    continue
            rings.append((name, ring))
    return rings


WORLD = _load("ne_50m_admin_0_countries.geojson")
SCOT = _load("ne_10m_land.geojson", bbox=(-14, 54, 3, 62))
# Islas Flannan: no están en Natural Earth; contornos aproximados dibujados a mano (lon, lat)
FLANNAN_CENTER = (-7.5885, 58.2880)


def _blob(lon, lat, rx_km, ry_km, seed, n=48):
    r = np.random.default_rng(seed)
    a = np.linspace(0, 2 * math.pi, n, endpoint=False)
    k = 1 + 0.18 * np.sin(a * 3 + r.uniform(0, 6)) + 0.1 * np.sin(a * 5 + r.uniform(0, 6))
    dx = np.cos(a) * rx_km * k / (111.32 * math.cos(math.radians(lat)))
    dy = np.sin(a) * ry_km * k / 110.57
    return np.stack([lon + dx, lat + dy], 1)


FLANNAN = [
    _blob(-7.5885, 58.2880, 0.42, 0.25, 1),   # Eilean Mòr
    _blob(-7.5960, 58.2900, 0.22, 0.12, 2),   # Eilean Tighe
    _blob(-7.6390, 58.2920, 0.18, 0.10, 3),   # Soray
    _blob(-7.6270, 58.2830, 0.14, 0.08, 4),
    _blob(-7.6540, 58.2700, 0.16, 0.08, 5),   # Eilean a' Ghobha
    _blob(-7.5730, 58.2940, 0.10, 0.06, 6),
    _blob(-7.5800, 58.2710, 0.12, 0.07, 7),
]

_ALL_W = np.concatenate([r for _, r in WORLD])
_IDX_W = np.cumsum([0] + [len(r) for _, r in WORLD])
_ALL_S = np.concatenate([r for _, r in SCOT])
_IDX_S = np.cumsum([0] + [len(r) for _, r in SCOT])


def project(lonlat, lon0, lat0, R, cx, cy):
    lam = np.radians(lonlat[:, 0] - lon0)
    phi = np.radians(lonlat[:, 1])
    p0 = math.radians(lat0)
    cosc = math.sin(p0) * np.sin(phi) + math.cos(p0) * np.cos(phi) * np.cos(lam)
    x = R * np.cos(phi) * np.sin(lam)
    y = R * (math.cos(p0) * np.sin(phi) - math.sin(p0) * np.cos(phi) * np.cos(lam))
    hidden = cosc < 0
    if hidden.any():
        nrm = np.sqrt(x[hidden] ** 2 + y[hidden] ** 2) + 1e-9
        x[hidden] = x[hidden] / nrm * R
        y[hidden] = y[hidden] / nrm * R
    return np.stack([cx + x, cy - y], 1), cosc


def pt(lon, lat, lon0, lat0, R, cx, cy):
    p, c = project(np.array([[lon, lat]]), lon0, lat0, R, cx, cy)
    return p[0], c[0]


def render_map(lon0, lat0, R, t, highlight=0.0, cx=W / 2, cy=H / 2, night=0.0):
    """Devuelve imagen float32 HxWx3 del globo/mapa con relieve."""
    S = 2  # se dibuja a mitad de resolución para la máscara y se escala
    img = np.zeros((H, W, 3), np.float32)
    # fondo espacial / océano
    disc = None
    if R < 3000:
        d = np.sqrt((XX - cx) ** 2 + (YY - cy) ** 2)
        disc = (d < R).astype(np.float32)
        space = C(0.01, 0.012, 0.02)
        r = np.random.default_rng(3)
        img[:] = space
        stars = r.random((H, W)) > 0.9993
        img[stars] = C(0.7, 0.75, 0.8)
        atm = np.exp(-np.maximum(d - R, 0) / 28) * (d >= R)
        img += C(0.18, 0.35, 0.6)[None, None] * atm[..., None] * 0.8
        z = np.sqrt(np.clip(1 - (d / R) ** 2, 0, 1))
        oc = C(0.02, 0.07, 0.13) * (0.45 + 0.75 * z[..., None]) + C(0.1, 0.2, 0.3) * (1 - z[..., None]) ** 3 * 0.6
        img = img * (1 - disc[..., None]) + oc * disc[..., None]
    else:
        g = (YY / H)[..., None]
        img[:] = C(0.025, 0.075, 0.12) * (1 - g) + C(0.015, 0.05, 0.09) * g
    # ondulación sutil del océano
    wv = 0.5 + 0.5 * np.sin(XX * 0.02 + YY * 0.013 + t * 1.5) * np.sin(YY * 0.017 - t * 1.1)
    img *= (0.95 + 0.08 * wv)[..., None]
    if disc is not None:
        pass

    # máscara de tierra
    land = np.zeros((H // S, W // S), np.uint8)
    hi = np.zeros((H // S, W // S), np.uint8)
    pw, _ = project(_ALL_W, lon0, lat0, R, cx, cy)
    pw = pw / S
    use_detail = R > 9000
    for i, (name, _) in enumerate(WORLD):
        seg = pw[_IDX_W[i]:_IDX_W[i + 1]]
        if use_detail and name == "United Kingdom":
            continue
        if seg[:, 0].max() < -50 or seg[:, 0].min() > W / S + 50 or seg[:, 1].max() < -50 or seg[:, 1].min() > H / S + 50:
            continue
        pts = np.round(seg * 4).astype(np.int32)
        cv2.fillPoly(land, [pts], 255, cv2.LINE_AA, shift=2)
        if name == "United Kingdom":
            cv2.fillPoly(hi, [pts], 255, cv2.LINE_AA, shift=2)
    if use_detail:
        ps, _ = project(_ALL_S, lon0, lat0, R, cx, cy)
        ps = ps / S
        for i in range(len(SCOT)):
            seg = ps[_IDX_S[i]:_IDX_S[i + 1]]
            if seg[:, 0].max() < -50 or seg[:, 0].min() > W / S + 50 or seg[:, 1].max() < -50 or seg[:, 1].min() > H / S + 50:
                continue
            pts = np.round(seg * 4).astype(np.int32)
            cv2.fillPoly(land, [pts], 255, cv2.LINE_AA, shift=2)
            mid = seg.mean(0)
            cv2.fillPoly(hi, [pts], 255, cv2.LINE_AA, shift=2)
        if R > 30000:
            for ring in FLANNAN:
                p, _ = project(ring, lon0, lat0, R, cx, cy)
                pts = np.round(p / S * 4).astype(np.int32)
                cv2.fillPoly(land, [pts], 255, cv2.LINE_AA, shift=2)
                cv2.fillPoly(hi, [pts], 255, cv2.LINE_AA, shift=2)
    lm = cv2.resize(land, (W, H), interpolation=cv2.INTER_LINEAR).astype(np.float32) / 255
    hm = cv2.resize(hi, (W, H), interpolation=cv2.INTER_LINEAR).astype(np.float32) / 255
    # relieve: transformada de distancia -> elevación -> sombreado
    dist = cv2.distanceTransform((land > 127).astype(np.uint8), cv2.DIST_L2, 5)
    # coordenadas geográficas aproximadas por píxel (para ruido de relieve fijo al terreno)
    hx = (np.arange(W // S, dtype=np.float32) * S - cx)
    hy = (np.arange(H // S, dtype=np.float32) * S - cy)
    lon_px = lon0 + np.degrees(hx / (R * math.cos(math.radians(lat0))))
    lat_px = lat0 - np.degrees(hy / R)
    e = np.zeros((H // S, W // S), np.float32)
    amp = 1.0
    for deg, a in ((2.5, 0.5), (0.6, 0.3), (0.12, 0.2), (0.025, 0.12)):
        mx = np.broadcast_to(((lon_px / deg * 64) % 512)[None, :], e.shape).astype(np.float32)
        my = np.broadcast_to(((lat_px / deg * 110) % 512)[:, None], e.shape).astype(np.float32)
        e += a * cv2.remap(N2, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)
    dist = cv2.distanceTransform((land > 127).astype(np.uint8), cv2.DIST_L2, 5)
    coast = smooth(0, 6, dist)
    elev = coast * np.clip(e - 0.35, 0, 1) * 1.6
    elev = cv2.GaussianBlur(elev, (0, 0), 0.8)
    gy, gx = np.gradient(elev)
    k = 9.0 * min(1.0, max(0.3, R / 4000))
    shade = np.clip(1.0 + (-gx - gy * 1.2) * k, 0.4, 1.7)
    elev = cv2.resize(elev, (W, H))
    shade = cv2.resize(shade.astype(np.float32), (W, H))
    low = C(0.11, 0.15, 0.09)
    mid = C(0.2, 0.21, 0.14)
    high = C(0.38, 0.36, 0.3)
    ev = np.clip(elev, 0, 1)[..., None]
    lc = np.where(ev < 0.4, low + (mid - low) * (ev / 0.4), mid + (high - mid) * ((ev - 0.4) / 0.6))
    lc = lc * shade[..., None]
    lc = lc * (1 - hm[..., None] * highlight) + (lc * 1.15 + C(0.05, 0.05, 0.03)) * hm[..., None] * highlight
    # sombra proyectada (extrusión 3D)
    shadow = cv2.GaussianBlur(np.roll(np.roll(lm, 6, 0), 5, 1), (0, 0), 5)
    img = img * (1 - 0.55 * shadow[..., None] * (1 - lm[..., None]))
    # costa: aguas someras
    shallow = cv2.GaussianBlur(lm, (0, 0), 7) * (1 - lm)
    img = img + C(0.05, 0.12, 0.14) * shallow[..., None]
    img = img * (1 - lm[..., None]) + lc * lm[..., None]
    # contorno de costa
    edge = np.clip(lm - cv2.erode(lm, np.ones((3, 3), np.uint8)), 0, 1)
    img += C(0.25, 0.3, 0.28) * edge[..., None] * 0.6
    if disc is not None:
        img = img * (0.25 + 0.75 * disc[..., None]) if R < 0 else img
    if night > 0:
        img *= (1 - night * 0.5)
    return img
