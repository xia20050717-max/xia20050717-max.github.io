#!/usr/bin/env python3
"""道具改成跟房間同一種點：一格 = 畫面 2px。用法：python3 pc/mkprops.py <GPT 原圖資料夾>
先把原圖自己的點磨平，縮到 2px 一格，再用同一套 4×4 順序重新鋪點。點的兩個顏色拉近一半，縮放時才不會糊成雜訊。
印章、資料夾是直接畫的。"""
import itertools
import math
import sys
from pathlib import Path
import numpy as np
from PIL import Image
G, A = Path(sys.argv[1]), Path(__file__).parent / 'art'
B4 = (np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) + .5) / 16

def calm(a, r, s, n=2):  # 磨平原本的點、留住邊線：只跟顏色差不多的鄰居平均
    for _ in range(n):
        S, W = np.zeros_like(a), np.zeros(a.shape[:2] + (1,))
        for dy, dx in itertools.product(range(-r, r + 1), repeat=2):
            b = np.roll(a, (dy, dx), (0, 1)); w = np.exp(-((b - a) ** 2).sum(2, keepdims=True) / (2 * s * s)); S += b * w; W += w
        a = S / W
    return a
def palette(a, n):
    q = Image.fromarray(a.clip(0, 255).astype(np.uint8)).quantize(n, method=Image.Quantize.MAXCOVERAGE, dither=0)
    return np.array(q.getpalette()[:n * 3]).reshape(-1, 3)
def dots(a, pal, soft=.5, near=90):  # 每一格挑兩個顏色調出原色；soft 越小，點越淡
    H, W = a.shape[:2]; P = np.array(pal, float); y, x = np.mgrid[0:H, 0:W]; t = B4[y % 4, x % 4].ravel(); c = a.reshape(-1, 3)
    best = np.full(len(c), 1e9); p0 = np.zeros((len(c), 3)); q0 = p0.copy(); K = np.zeros(len(c))
    for i, j in itertools.combinations_with_replacement(range(len(P)), 2):
        d = P[j] - P[i]; L = (d * d).sum()
        if L > near * near: continue
        k = np.clip(((c - P[i]) @ d) / L, 0, 1) if L else np.zeros(len(c))
        e = ((P[i] + k[:, None] * d - c) ** 2).sum(1) + L * .04; m = e < best
        best[m] = e[m]; p0[m] = P[i]; q0[m] = P[j]; K[m] = k[m]
    K = np.round(K * 4) / 4; flat = p0 + (q0 - p0) * K[:, None]; hard = np.where((t < K)[:, None], q0, p0)
    return (flat + (hard - flat) * soft).round().clip(0, 255).reshape(H, W, 3)
def fit(a, w, h, f=Image.LANCZOS): return np.asarray(Image.fromarray(a.clip(0, 255).astype(np.uint8)).resize((w, h), f)).astype(float)
def save(a, n, alpha=None, c=64):
    im = Image.fromarray(a.astype(np.uint8)); im = im.quantize(c, method=Image.Quantize.MEDIANCUT, dither=0).convert('RGB') if len(im.getcolors(1 << 20)) > c else im
    if alpha is not None: im = im.convert('RGBA'); im.putalpha(Image.fromarray(np.where(alpha, 255, 0).astype(np.uint8)))
    if n: im.save(A / (n + '.png'), optimize=True); print(n, im.size, (A / (n + '.png')).stat().st_size)
    return im

# ── 公事包：420×250 ──
s = Image.open(G / '公事包_原圖.webp').convert('RGBA'); a = np.asarray(s).astype(float); on = fit(a[..., [3, 3, 3]], 420, 250, Image.BOX)[..., 0] > 127
c = fit(calm(a[..., :3], 7, 22), 420, 250, Image.BOX)
for x0, y0, x1, y1 in ((60, 20, 360, 56), (68, 69, 352, 118), (60, 133, 358, 219)):  # 襯布：整片一個底色，只留四邊的陰影，東西和字疊上去才清楚
    y, x = np.mgrid[y0:y1, x0:x1]; k = np.clip(np.minimum.reduce([x - x0, x1 - 1 - x, (y - y0) * .8, y1 - 1 - y]) / 16, 0, 1)[..., None]
    c[y0:y1, x0:x1] = np.array((22, 22, 30)) * (1 - k) + np.array((36, 58, 50)) * k
save(dots(c, np.vstack([palette(c, 14), [(22, 22, 30), (36, 58, 50)]]), .5), 'casein', on)

# ── 綠底的三本：錢包 420×200、筆記本 360×244、電話簿 352×235 ──
def book(n, box, w, h, s, name, flat=(), top=0):
    a = np.asarray(Image.open(G / (n + '.png')).convert('RGB').crop(box)).astype(float); g = (a[..., 1] - np.maximum(a[..., 0], a[..., 2])) > 70
    a[g] = (24, 12, 16); on = fit(np.where(g, 0, 255)[..., None].repeat(3, 2).astype(float), w, h, Image.BOX)[..., 0] > 127; on[:top] = False
    c = fit(calm(fit(a, w * 5 // 4, h * 5 // 4, Image.BOX), 4, s), w, h)
    for x0, y0, x1, y1 in flat:  # 寫字的地方：每一橫排一個顏色（橫線留著），沒有點
        c[y0:y1, x0:x1] = np.median(c[y0:y1, x0:x1], 1, keepdims=True)
    q = dots(c, palette(c, 22), .5)
    for x0, y0, x1, y1 in flat: q[y0:y1, x0:x1] = c[y0:y1, x0:x1]
    save(q, name, on)
book('皮夾_直式照片', (47, 170, 1489, 855), 420, 200, 24, 'wallet', [(14, 78, 196, 92)])
book('筆記本', (48, 22, 1486, 998), 360, 244, 22, 'notebk', [(44, 42, 296, 212)], 10)
book('電話簿', (64, 45, 1472, 985), 352, 235, 22, 'telbk', [(33, 26, 163, 208), (190, 26, 319, 208)])

# ── 照片：拿起來看的 128×192，夾在錢包裡的 68×92 ──
u = np.asarray(Image.open(G / '合照.png').convert('RGB').convert('L').convert('RGB')).astype(float); gray = [(v, v, v) for v in (18, 62, 112, 164, 210, 244)]
save(dots(fit(u, 128, 192), gray, .55), 'us', c=16)
v = fit(u, 68, 102)[3:95]; save(dots(v, gray, .5), 'uss', c=16)

# ── 玄關 480×270、打卡鐘 480×270（右半邊是字，牆不鋪點） ──
e = np.asarray(Image.open(G / '玄關_原圖.webp').convert('RGB')).astype(float); e = fit(e, 480, 270)
Image.fromarray(dots(e, palette(e, 28), .5, 120).astype(np.uint8)).save(A / 'entry.webp', lossless=True, quality=100, method=6); print('entry', (A / 'entry.webp').stat().st_size)
e = np.asarray(Image.open(G / '打卡鐘_原圖.webp').convert('RGB')).astype(float).copy(); X = 214
w = e[:, X:]; pad = np.pad(w, ((20, 20), (0, 0), (0, 0)), 'edge'); w = np.stack([pad[i:i + 41].mean(0) for i in range(270)])
pad = np.pad(w, ((0, 0), (1, 2), (0, 0)), 'edge'); e[:, X:] = sum(pad[:, i:i + w.shape[1]] for i in range(4)) / 4
Image.fromarray(e.astype(np.uint8)).save(A / 'clock.webp', quality=92, method=6); print('clock', (A / 'clock.webp').stat().st_size)

# ── 印章座 46×32、放著的印章 30×20（退回修改寬 39） ──
rgb = lambda s: [tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) for h in s.split()]
WOOD = rgb('1b0f12 3a2020 5e362c 7d4c38 a5744f d5b78d'); INK = {'bk': rgb('4a0c0c 7d1410 a81c14 d23a24'), 'be': rgb('4a3408 7a5a10 9c7614 c89a2a'), 'bp': rgb('0c3434 135450 1b716a 3a9a8c')}
def put(a, x, y, pal, v):  # v 是第幾個顏色，小數的部分用淡的點
    v = min(max(v, 0), len(pal) - 1); i = min(int(v), len(pal) - 2); k = round((v - i) * 4) / 4; p, q = np.array(pal[i]), np.array(pal[i + 1])
    a[y, x, :3] = p + (q - p) * (k * .5 + (B4[y % 4, x % 4] < k) * .5); a[y, x, 3] = 255
for n, ink in INK.items():
    a = np.zeros((32, 46, 4))
    for y in range(31):
        for x in range(45):
            if x in (0, 44) or y in (0, 30): put(a, x, y, WOOD, 0)
            elif y == 1 or x == 1: put(a, x, y, WOOD, 5)
            elif y == 29 or x == 43: put(a, x, y, WOOD, 1)
            else: put(a, x, y, WOOD, 2.5 - (y > 26) * .75)
    for y in range(3, 15):  # 印泥
        for x in range(3, 42): put(a, x, y, *((WOOD, 0) if y in (3, 14) or x in (3, 41) else (ink, 1.5 + (y > 7) * .5 - (y == 4) * 1.2 - (x == 4) * .8)))
    for y in range(16, 27):  # 寫字的牌子
        for x in range(3, 42): a[y, x] = (*WOOD[0], 255) if y in (16, 26) or x in (3, 41) else (0xec, 0xdf, 0xc2, 255)
    a[2:32, 45] = a[31, 2:46] = (10, 5, 12, 150)
    Image.fromarray(a.astype(np.uint8)).save(A / f'{n}_pad.png', optimize=True)
    W = 39 if n == 'be' else 30; a = np.zeros((20, W, 4)); m = W // 2
    for y in range(8, 20):  # 木座
        for x in range(W): put(a, x, y, *((WOOD, 0) if y in (8, 19) or x in (0, W - 1) else (ink, 2.5) if y >= 17 else (WOOD, 0) if y == 16 else (WOOD, 5) if y == 9 or x == 1 else (WOOD, 3 - (y - 9) * .12 - (x > m + 1 and x < m + 8 and y > 11) * .9)))
    for y in range(13):  # 圓頭和它的脖子
        for x in range(m - 7, m + 8):
            d = math.hypot(x - m + .5, y - 5.8)
            if d < 6.4: put(a, x, y, WOOD, 0 if d > 5.4 else 4.6 - math.hypot(x - m + 2.5, y - 3.6) * .42)
            elif y > 9 and abs(x - m + .5) < 3: put(a, x, y, WOOD, 0 if abs(x - m + .5) > 2 else 2)
    Image.fromarray(a.astype(np.uint8)).save(A / f'{n}_top.png', optimize=True)

# ── 資料夾：攤開的一片 145×202，疊在右邊的 87×135。kr 牛皮紙、gd 紅色燙金；C 封面、L 裡面左邊、R 裡面右邊 ──
KR, GD = rgb('4a2c24 8a6048 b98a58 d2a468 e6c58e'), rgb('1b080a 3e0e10 641614 8a211c a83024'); GOLD = (224, 160, 106)
rn = lambda i: (math.sin(i * 127.1 + 3.7) * 43758.5) % 1
def pulp(k, p, W, H, z):  # 紙面紋理，加在明暗上。牛皮紙：雲狀深淺、長短纖維、磨白的邊和折痕；紅夾：布紋、磨掉的邊角
    R = np.random.default_rng(sum(map(ord, k + p)) + W); f = np.zeros((H, W)); y, x = np.mgrid[0:H, 0:W]
    for n, s in ((6, .13), (30, .12)) if k == 'kr' else ((8, .22),):
        c = R.normal(size=(max(2, round(H / W * n)), n)); c = (c - c.min()) / np.ptp(c) * 255
        f += (np.asarray(Image.fromarray(c.astype(np.uint8)).resize((W, H), Image.BICUBIC)) / 255 - .5) * 2 * s
    if k == 'kr':
        for i in range(round(W * H / (46 if p in 'CP' else 48))):  # 纖維：細短，大致橫著，深淺都有
            X, Y, L, t = R.uniform(0, W), R.uniform(0, H), R.integers(3, 11), R.normal(0, .3); d = R.choice([-.9, -.6, .6, .85]); b = R.normal(0, .02)
            for j in range(L):
                u, v = round(X + j * math.cos(t)), round(Y + j * math.sin(t)); t += b
                if 0 <= u < W and 0 <= v < H: f[v, u] += d
    else:
        f += np.where((x + y // 2 * 2) % 4 < 2, .13, -.13) + np.where(y % 2, .07, -.07); f += (R.random((H, W)) < .05) * R.choice([-.45, .45], (H, W))
    e = np.minimum(np.minimum(x, W - 1 - x), np.minimum(abs(y - round(H * .067)), H - 1 - y)) / z; w = R.normal(size=W * 2 + H * 2)
    r = 1.6 + np.interp((x + y * 1.7) / 6, np.arange(len(w)), np.convolve(w, np.ones(3) / 2, 'same')); f += np.where((e < r) & (R.random((H, W)) < .7), .8 if k == 'kr' else 1.1, 0)
    for i in range(3 if p != 'P' else 2):  # 用久的折痕：一條亮、旁邊一條暗
        X, Y, L, t = R.uniform(.1, .8) * W, R.uniform(.15, .9) * H, R.uniform(.12, .3) * W, R.uniform(-1.2, 1.2)
        for j in range(int(L)):
            u, v = round(X + j * math.cos(t)), round(Y + j * math.sin(t) + math.sin(j * .3) * .7)
            if 0 <= u < W and 1 <= v < H - 1: f[v, u] += .8; f[v + 1, u] -= .7
    return f
def folder(k, p, W, H):
    P, a, T, z = KR if k == 'kr' else GD, np.zeros((H, W, 4)), round(H * .067), W / 145; base = {'krC': 2.0, 'krL': 3.2, 'krR': 3.2, 'gdC': 3, 'gdL': 2, 'gdR': 2}[k + p]; F = pulp(k, p, W, H, z)
    if p == 'R':  # 右上角的標籤
        for y in range(T):
            for x in range(round(W * .5), round(W * .94)):
                if y > 3 * z or W * .5 + 2 < x < W * .94 - 3: put(a, x, y, P, base + .8 - (y == 0) * -.6)
    for y in range(T, H):
        for x in range(W):
            if p == 'C' and k == 'kr' and (W - 1 - x) + min(y - T, H - 1 - y) < 4 * z: continue
            v = base + .5 * (1 - y / H) * (1 if p != 'C' else -1)
            if p in 'CR' and x < 9 * z: v -= 1.2 if x > 6 * z or p == 'R' else .5
            if p == 'L' and x > W - 5 * z: v -= 1.4
            if y >= H - 2: v -= 1.4
            if y == T: v += .6
            put(a, x, y, P, v + F[y, x])
    ring = lambda X, Y, r, w, f: [f(x, y) for y in range(H) for x in range(W) if abs(math.hypot(x - X, y - Y) - r) < w and a[y, x, 3]]
    if k == 'kr':  # 紙漿的雜點、杯子印
        for i in range(26):
            x, y = int(rn(i) * (W - 16) + 10), int(T + 4 + rn(i + 40) * (H - T - 10)); a[y, x:x + 2, :3] = P[1] if i % 3 else P[4]
        if p == 'C': ring(W * .72, H * .81, 17 * z, .8, lambda x, y: math.atan2(y - H * .81, x - W * .72) % 6.28 > .5 and put(a, x, y, P, 1))
    elif p == 'C':  # 燙金的框和台徽：燈塔
        x0, x1, y0, y1 = round(12 * z), W - round(5 * z), T + round(5 * z), H - round(6 * z)
        for x in range(x0, x1 + 1): a[y0, x, :3] = a[y1, x, :3] = GOLD
        for y in range(y0, y1 + 1): a[y, x0, :3] = a[y, x1, :3] = GOLD
        cx, cy, r = W * .53, H * .68, 24 * z
        for y in range(H):
            for x in range(W):
                u, t = (x - cx) / r, (y - cy) / r; d = math.hypot(u, t)
                beam = -.86 < t < -.5 and .22 < abs(u) and abs(t + .68) < abs(u) * .24
                tower = d < .96 and abs(u) < .13 + max(t, -.5) * .1 + .04 and not any(b < t < b + .1 for b in (-.42, 0, .36))
                if abs(d - 1) < .045 or beam and d < 1.2 or tower: a[y, x, :3] = GOLD
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))
# 濾鏡跟雜貨店（mkshop.py 的 film、grime）同一套顏色和網點；紅夾留著紅色
RAMP = np.array([(18, 7, 18), (36, 17, 30), (62, 32, 40), (104, 60, 48), (158, 96, 62), (212, 152, 96), (240, 212, 160), (246, 234, 200)], float)
PALS = np.array([*RAMP, (120, 32, 26), (178, 52, 34), (200, 112, 44), (84, 46, 34), (134, 112, 96), (190, 172, 146)], float)
def film(im, k=.72, amp=64, hue=.62, dirt=.1, seed=0):
    a = np.asarray(im).astype(float); h, w = a.shape[:2]; y, x = np.mgrid[:h, :w]; r = np.random.default_rng(w + h + seed)
    n = np.asarray(Image.fromarray((r.random((h // 24 + 2, w // 24 + 2)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)) / 255.
    m = 1 - dirt * (n * 2 - 1).clip(0, 1) - dirt * .6 * ((y / h - .72) / .28).clip(0, 1); m *= 1 - .4 * (r.random((h, w)) < .008)  # 手漬、下緣比較髒
    c = a[..., :3] * m.clip(.4, 1)[..., None] ** np.array((.85, 1.05, 1.25)); l = c @ (.299, .587, .114)
    t = np.dstack([np.interp(l, (0, 26, 46, 76, 116, 164, 214, 240), RAMP[:, i]) for i in range(3)])
    red = ((c[..., 0] - np.maximum(c[..., 1], c[..., 2])) / 90).clip(0, 1)[..., None]; c = c + (t - c) * hue * (1 - .7 * red)
    d = (B4[y % 4, x % 4] - .5) * amp * ((l - 14) / 26).clip(0, 1) * ((236 - l) / 40).clip(0, 1); v = c + d[..., None] * np.array((1, .82, .66))
    q = PALS[((v[:, :, None] - PALS) ** 2).sum(3).argmin(2)]; return Image.fromarray(np.dstack([c + (q - c) * k, a[..., 3]]).clip(0, 255).astype(np.uint8), 'RGBA')
def keep(im, n): im.quantize(48, method=Image.Quantize.FASTOCTREE, dither=0).save(A / f'fo{n}.png', optimize=True)
for k in ('kr', 'gd'):
    for p in 'CLR': keep(film(folder(k, p, 145, 202), seed=ord(p) + ord(k[0])), k + p)
    keep(film(folder(k, 'C', 87, 135)), k + 'P')
