"""把 GPT 畫的商店四張圖切成遊戲用的大小，補上燈光和影子，放進 pc/art/sp_*.png。
原圖在專案檔案 gpt-art/（商店空景、商店店員、商店商品、商店工具和紙箱），用法：python3 pc/mkshop.py <原圖資料夾>
整間店是 480×270 格，一格 = 畫面上 2px，跟桌面道具一樣。需要 numpy、scipy、Pillow。"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
S, A = Path(sys.argv[1]), Path(__file__).parent / 'art'
BAY = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16 + 1 / 32
def cut(n, join):  # 去綠底，拆成一樣一樣；join：隔多遠還算同一樣東西（麵的熱氣）
    a = np.asarray(Image.open(S / (n + '.png')).convert('RGB')).astype(int)
    m = a[..., 1] - np.maximum(a[..., 0], a[..., 2]) < 60
    a = np.dstack([a[..., 0], np.minimum(a[..., 1], np.maximum(a[..., 0], a[..., 2]) + 12), a[..., 2]])
    l, k = nd.label(nd.binary_dilation(m, iterations=join)); out = []
    for i in range(1, k + 1):
        b = m & (l == i)
        if b.sum() < 1500: continue
        im = Image.fromarray(np.dstack([a, b * 255]).astype(np.uint8), 'RGBA'); box = im.getbbox(); im = im.crop(box); im.pos = box; out.append(im)
    return out
def fit(im, h):  # 縮到 h 格高，邊緣不留半透明
    a = np.asarray(im).astype(float); al = a[..., 3:] / 255
    p = Image.fromarray(np.dstack([a[..., :3] * al, a[..., 3:]]).astype(np.uint8), 'RGBA').resize((max(1, round(im.width * h / im.height)), h), Image.BOX)
    q = np.asarray(p).astype(float); c = q[..., :3] / np.maximum(q[..., 3:] / 255, 1e-3)
    return Image.fromarray(np.dstack([c.clip(0, 255), (q[..., 3:] > 127) * 255]).astype(np.uint8), 'RGBA')
def shade(im, w, h, x, y, sx, sy, a=95):  # 放進 w×h 的格子，後面加一層落在牆上的影子
    m = np.zeros((h, w), bool); A_ = np.asarray(im)[..., 3] > 0; o = Image.new('RGBA', (w, h))
    s = Image.fromarray(np.dstack([np.full(A_.shape + (3,), (12, 4, 10)), A_ * a]).astype(np.uint8), 'RGBA')
    o.paste(s, (x + sx, y + sy)); o.alpha_composite(im, (x, y)); return o
# 遊戲共用的那層色調和網點：先把顏色拉向紫棕到暖黃，再用 4×4 的點在兩個色之間過渡。描邊和最亮的地方不鋪點
RAMP = np.array([(18, 7, 18), (36, 17, 30), (62, 32, 40), (104, 60, 48), (158, 96, 62), (212, 152, 96), (240, 212, 160), (246, 234, 200)], float)
PALS = np.array([*RAMP, (120, 32, 26), (178, 52, 34), (200, 112, 44), (84, 46, 34), (134, 112, 96), (190, 172, 146)], float)
def film(im, k=.72, amp=64, hue=.62):
    a = np.asarray(im.convert('RGBA')).astype(float); c = a[..., :3]; l = c @ (.299, .587, .114)
    p = np.array((0, 26, 46, 76, 116, 164, 214, 240.)); t = np.dstack([np.interp(l, p, RAMP[:, n]) for n in range(3)])
    red = ((c[..., 0] - np.maximum(c[..., 1], c[..., 2])) / 90).clip(0, 1)[..., None]; c = c + (t - c) * hue * (1 - .7 * red)   # 紅色包裝留著
    h, w = l.shape; y, x = np.mgrid[:h, :w]; d = (BAY[y % 4, x % 4] - .5) * amp * ((l - 14) / 26).clip(0, 1) * ((236 - l) / 40).clip(0, 1)
    v = c + d[..., None] * np.array((1, .82, .66)); q = PALS[((v[:, :, None] - PALS) ** 2).sum(3).argmin(2)]
    o = np.dstack([c + (q - c) * k, a[..., 3]]).clip(0, 255).astype(np.uint8); o = Image.fromarray(o, 'RGBA'); return o if im.mode == 'RGBA' else o.convert('RGB')
def save(im, n, c, plain=0):  # plain：有字的紙，不鋪點
    if not plain: im, c = film(im), max(c, 64)
    q = im.quantize(c, method=Image.Quantize.FASTOCTREE, dither=0) if im.mode == 'RGBA' else im.quantize(c, dither=0)
    q.save(A / f'sp_{n}.png', optimize=True); print(n, im.size, (A / f'sp_{n}.png').stat().st_size)

# ── 空景：蓋掉層板上的空標籤，補日光燈的明暗 ──
b = np.asarray(Image.open(S / '商店空景.png').convert('RGB')).copy()
for y in (246, 412, 582): b[y:y + 38, 470:596] = b[y:y + 38, 400:401]
b = np.asarray(Image.fromarray(b).resize((480, 270), Image.BOX)).astype(float)
yy, xx = np.mgrid[:270, :480]; dx = np.maximum(np.abs(xx - 240) - 80, 0); d = np.hypot(dx * .8, (yy - 10) * 1.05)
f = 1.12 - .68 * (d / 260).clip(0, 1) ** .85
# 下面整片是桌面，從斜上方看：木板由遠到近越來越寬，木紋順著桌子橫著走，日光燈在遠處留一塊反光
T = yy >= 206; u = ((yy - 205) / 64).clip(0, 1); q = u ** .8 * 4   # q：第幾塊木板
px = (xx - 240) / (1 + .22 * u) + 240                               # 近的地方橫向也放大一點
rng = np.random.default_rng(7); base = np.array([97, 62, 44.])
grain = nd.gaussian_filter(rng.normal(size=(90, 620)), (.7, 16)); grain /= grain.std()
gv = grain[(q * 20).astype(int).clip(0, 89), px.astype(int) + 60]
wood = base * (1 + .07 * np.where(gv > .9, 1, np.where(gv < -.8, -1.5, 0)))[..., None] * np.array([1, .95, 1.05, .97, 1])[q.astype(int).clip(0, 4)][..., None]
e = np.abs(q - np.round(q)) < .035; wood = np.where((e & (np.round(q) > 0) & (np.round(q) < 4))[..., None], base * .66, wood)
for k, X in enumerate((150, 372, 95, 300)): wood = np.where(((q.astype(int) == k) & (np.abs(px - X) < .5))[..., None], base * .7, wood)   # 木板接縫
b = np.where(T[..., None], wood, b)
f = np.where(yy >= 197, 1.05 - .3 * (np.abs(xx - 240) / 240) ** 1.7 + .3 * np.exp(-((xx - 240) / 105.) ** 2 - ((yy - 206) / 17.) ** 2), f)
for y0, y1 in ((82, 119), (130, 168), (178, 197)):   # 層板底下：越靠上面的板子越暗
    f = np.where((yy >= y0) & (yy < y1) & (xx > 8) & (xx < 297), f * (.62 + .5 * ((yy - y0) / 30).clip(0, 1)), f)
f = np.where((yy >= 197) & (yy < 206), 1.1, f); f = np.where(yy < 20, 1, f)
st = .07; t = f / st; f = (np.floor(t) + (t - np.floor(t) > BAY[yy % 4, xx % 4])) * st   # 分階，交界用點過渡
# ── 髒：水漬、油垢、鏽、刮痕、掉漆。v 是要乘上去的明暗，W_ 是磨白露出底色的地方 ──
R2 = np.random.default_rng(23); nz = lambda sy, sx: (lambda a: a / a.std())(nd.gaussian_filter(R2.normal(size=(270, 480)), (sy, sx)))
v = 1 - .2 * (nz(11, 15) - .1).clip(0, 1.6) - .13 * (nz(3, 4) - .7).clip(0, 1.5)              # 一塊一塊的汙漬
v *= 1 - .26 * (nz(26, .9) - .8).clip(0, 1.4) * ((yy > 28) & (yy < 197) & (xx > 306))           # 牆上往下流的水痕
v *= 1 - .2 * (nz(1, 26) - .9).clip(0, 1.4) * (yy < 197); W_ = np.zeros((270, 480)); RU = np.zeros((270, 480))
def drip(x, y, n, w=1, k=.55):  # 一條往下流、越流越淡的痕
    for i in range(n): v[min(269, y + i), x - w // 2:x - w // 2 + w + (i < n // 3)] *= 1 - k * (1 - i / n)
for x, y, n, w in ((333, 44, 70, 3), (337, 46, 34, 1), (449, 44, 26, 3), (452, 74, 60, 2), (322, 88, 40, 1), (466, 120, 60, 2), (312, 32, 90, 2), (398, 31, 30, 2), (416, 31, 46, 1)): drip(x, y, n, w)
for x, y in ((333, 40), (449, 40)): RU += np.exp(-((xx - x) / 5) ** 2 - ((yy - y - 12) / 16.) ** 2) * (yy > y)       # 掛鉤底下的鏽
bl_ = nz(1.2, 1.6)
for y0 in (76, 123, 172):                                                                      # 層板：灑出來乾掉的、撞凹的、磨白的
    for _ in range(9):
        x, w = R2.integers(12, 280), R2.integers(3, 12); v *= 1 - R2.uniform(.25, .5) * ((((xx - x - w / 2) / (w * .7)) ** 2 + ((yy - y0 + 1) / R2.uniform(2, 4.5)) ** 2 + .3 * bl_) < 1) * (abs(yy - y0) < 6)
        if _ % 2: drip(int(x + w // 2), y0 + 2, int(R2.integers(6, 22)), 1, .5)
    for _ in range(12): x = R2.integers(12, 290); W_[y0 - 5, x:x + R2.integers(2, 9)] = .5; v[y0 - 5 + R2.integers(0, 2), x + 12:x + 12 + R2.integers(1, 4)] *= .35
gl = (yy > 33) & (yy < 66) & (xx > 18) & (xx < 290); W_ += gl * (.1 * (nz(4, 7) - .5).clip(0, 1.5) + .1 * (yy > 58))   # 玻璃上的油和灰
for x in (30, 36, 41, 262, 268): W_ += .16 * (((xx - x) / 2.4) ** 2 + ((yy - 55 - x % 5) / 3.2) ** 2 < 1)                  # 指印
for x in (150, 324): v *= 1 - .5 * np.exp(-((xx - x) / 14.) ** 2 - ((yy - 14) / 11.) ** 2)                                  # 燈管兩頭燻黑
tb = yy >= 206
for X, Y, r, k in ((128, 232, 11, .42), (236, 262, 12, .3), (352, 218, 10, .42), (440, 252, 12, .4), (446, 216, 9, .3)):   # 杯底的圈
    h_ = np.hypot(xx - X, (yy - Y) / .55); a_ = np.arctan2(yy - Y, xx - X); v *= 1 - k * (np.abs(h_ - r) < 1.1) * (np.sin(a_ * 1.5 + X) > -.7) * tb
v *= 1 - .3 * (nz(3, 11) - .5).clip(0, 1.4) * tb; v *= 1 - .35 * ((np.abs(xx - 240) - 170) / 70).clip(0, 1) * tb
for _ in range(34):                                                                            # 桌面的刮痕
    x, y, n, s_ = R2.integers(4, 450), R2.integers(209, 268), R2.integers(5, 26), R2.choice((-.25, 0, .12, .3))
    for i in range(n):
        Y = int(y + i * s_)
        if 208 <= Y < 270 and x + i < 480: (W_.__setitem__((Y, x + i), .22) if _ % 3 else v.__setitem__((Y, x + i), v[Y, x + i] * .55))
for _ in range(26): x = R2.integers(4, 470); W_[198 + R2.integers(0, 2), x:x + R2.integers(2, 10)] = .4; v[199 + R2.integers(0, 6), x + 5:x + 5 + R2.integers(1, 6)] *= .45   # 桌沿
for _ in range(150): v[R2.integers(22, 269), R2.integers(2, 478)] *= .45                                                    # 黑點
o = b * f[..., None] * v.clip(.25, 1)[..., None] * (1 - np.array((0, .06, .12)) * (1 - v.clip(.25, 1))[..., None]); o += (np.array((196, 150, 104)) - o) * W_.clip(0, .5)[..., None]
o += (np.array((120, 52, 26)) - o) * (RU * .5)[..., None]
# ── 日光燈：原圖的燈蓋掉重畫。鐵皮燈罩、兩根吊桿、兩頭燒黑的燈管；光往下打，上面被燈罩擋住 ──
o[0:24, 148:332] = np.concatenate([o[0:24, 56:148][:, ::-1], o[0:24, 332:424][:, ::-1]], 1)   # 往兩邊鏡射，接縫才看不出來
def lamp_d(x0, x1, yc): return np.hypot(np.maximum(np.maximum(x0 - xx, xx - x1), 0), yy - yc)                              # 到燈管的距離
D = lamp_d(172, 308, 15); dn = np.where(yy > 15, 1, .3); glow = (np.exp(-D / 7) * .8 + np.exp(-D / 26) * .5) * dn + np.exp(-D / 75) * .16 * (yy > 15)
hot = o.mean(2) / 90; o += np.array((255, 186, 104)) * (glow * (.45 + .55 * hot.clip(0, 1.4)))[..., None]                       # 亮的地方多吃一點光
for y0, k in ((29, .3), (71, .26), (119, .16), (168, .1), (198, .34)):                                                       # 朝上的木頭邊緣反光，離燈越遠越弱
    o[y0:y0 + 2] += np.array((255, 206, 140)) * (k * np.exp(-((xx[0] - 240) / 120.) ** 2))[None, :, None]
rf = np.exp(-((xx - 240) / 74.) ** 4) * np.exp(-((yy - 211) / 4.5) ** 2) * (yy > 205); o += np.array((250, 190, 116)) * (rf * .42 * (1 + .5 * np.sin(yy * 2.1 + xx * .05)))[..., None]   # 桌面上的倒影
def box(x0, y0, x1, y1, c): o[y0:y1, x0:x1] = c
for x in (186, 292): box(x, 0, x + 3, 6, (44, 28, 32)); box(x, 0, x + 1, 6, (120, 84, 62))                                  # 吊桿
for y in range(5, 12):                                                                                                       # 燈罩：往下張開
    a = 164 - (y - 5) * 1; e = 316 + (y - 5) * 1; c = ((150, 112, 82), (92, 62, 54), (70, 46, 46), (60, 38, 40), (84, 56, 46), (150, 104, 66), (238, 190, 120))[y - 5]; box(a, y, e, y + 1, c); box(a - 1, y, a, y + 1, (24, 12, 20)); box(e, y, e + 1, y + 1, (24, 12, 20))
box(164, 4, 316, 5, (24, 12, 20))
for x0 in (160, 311): box(x0, 11, x0 + 9, 20, (24, 12, 20)); box(x0 + 1, 12, x0 + 8, 19, (112, 76, 58)); box(x0 + 1, 12, x0 + 8, 13, (196, 146, 96)); box(x0 + 3, 14, x0 + 4, 18, (58, 36, 38))   # 燈座
tx = np.arange(169, 311); ed_ = np.minimum(tx - 169, 310 - tx) / 13.                                                         # 兩頭發黑、發橘，中間白熱
for y, c in zip(range(12, 19), ((255, 214, 142), (255, 238, 196), (255, 250, 230), (255, 253, 240), (255, 250, 230), (255, 236, 190), (250, 204, 128))):
    t_ = ed_.clip(0, 1)[:, None]; o[y, 169:311] = np.array(c) * t_ ** .6 + np.array((132, 58, 30)) * (1 - t_ ** .6); o[y, 169:172] = o[y, 308:311] = (62, 30, 28)
save(Image.fromarray(o.clip(0, 255).astype(np.uint8)), 'bg', 96)
# 蓋在人和東西前面的光：用點鋪的暖光，燈閃的時候跟著暗
gl_ = (np.exp(-D / 11) * .34 + np.exp(-D / 60) * .3) * (yy > 19) * (yy < 197); lv = np.floor(gl_ / .055 + BAY[yy % 4, xx % 4]).clip(0, 6) * .055
gw = np.zeros((270, 480, 4), np.uint8); gw[..., :3] = (255, 190, 112); gw[..., 3] = lv * 255; save(Image.fromarray(gw, 'RGBA').crop((0, 0, 480, 197)), 'glow', 16, 1)
def grime(im, k=.22, seed=1):  # 東西和人身上的髒：小塊汙漬、幾個黑點，底下比較重；最亮的標籤也會沾到
    a = np.asarray(im).astype(float).copy(); h, w = a.shape[:2]; r = np.random.default_rng(seed + w * h); n = nd.gaussian_filter(r.normal(size=(h, w)), 1.7); n /= n.std()
    m = 1 - k * (n - .35).clip(0, 1.6) - k * .8 * ((np.arange(h) / h - .7) / .3).clip(0, 1)[:, None]; m *= 1 - .4 * (r.random((h, w)) < .012)
    a[..., :3] *= m.clip(.4, 1)[..., None] ** np.array((.85, 1.05, 1.25)); return Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')

# ── 商品：一格 46×40，貼齊底邊 ──
g = cut('商店商品', 9); g.sort(key=lambda i: i.pos[3]); g = sum((sorted(g[i:i + 4], key=lambda i: i.pos[0]) for i in range(0, 12, 4)), [])
for im, n, h in zip(g, 'bp inh slp balm water wmom food cat meat smoke guard ink'.split(), (30, 29, 22, 21, 33, 25, 30, 22, 11, 17, 33, 26)):
    i = grime(fit(im, h), .24, len(n) + h); save(shade(i, 46, 40, (43 - i.width) // 2, 40 - h, 3, 0, 80), n, 32)
# ── 牆上的工具、別人的手 ──
t = sorted(cut('商店工具和紙箱', 2), key=lambda i: (i.pos[1] > 540, i.pos[0]))
for im, n, h in ((t[0], 'lens', 54), (t[1], 'tape', 38)):
    i = grime(fit(im, h), .26, h); save(shade(i, 46, 60, (42 - i.width) // 2, 0, 4, 4), n, 32)
# ── 紙：帳單一張、桌上的小紙一張。紋理只比底色深一點，字才清楚 ──
R_ = np.random.default_rng(7)
def paper(w, h):
    o = np.zeros((h, w, 3), np.uint8); o[:] = (233, 223, 198); y_, x_ = np.mgrid[:h, :w]
    for _ in range(w * h // 26):   # 紙的纖維：短短的細線
        x, y, n = R_.integers(0, w), R_.integers(0, h), R_.integers(2, 6); o[y, x:x + n] = ((224, 212, 184), (241, 232, 210))[_ % 3 == 0]
    for _ in range(w * h // 300): o[R_.integers(0, h), R_.integers(0, w)] = (204, 186, 150)
    # 手摸過的邊、角落的汙漬、一滴一滴的茶色；中間寫字的地方留淡一點
    e = np.minimum(np.minimum(x_, w - 1 - x_), np.minimum(y_, h - 1 - y_)); n = nd.gaussian_filter(R_.normal(size=(h, w)), 2.4); n /= n.std()
    k = .3 * (1 - e / 7).clip(0, 1) * (n + 1).clip(0, 2) / 1.3 + .07 * (n - .4).clip(0, 1.5)
    X, Y = w - 9, h - 8; r_ = np.hypot(x_ - X, (y_ - Y) * 1.1); k = k + .22 * (np.abs(r_ - 9) < .8) * (n > -.8) + .08 * (r_ < 9)
    o = (o * (1 - np.dstack([k * .7, k, k * 1.35])).clip(.45, 1)).astype(np.uint8)
    o[:, -1] = o[-1] = (176, 152, 116); return o

# ── 店員：染成店裡的暖色，四個樣子對齊以後排成一條 ──
def tint(im):
    a = np.asarray(im).astype(float); l = a[..., :3].mean(2); xs = [0, 45, 100, 170, 235]; cs = [(28, 16, 20), (62, 40, 46), (120, 80, 58), (205, 160, 104), (243, 224, 180)]
    return Image.fromarray(np.dstack([np.interp(l, xs, [c[i] for c in cs]) for i in range(3)] + [a[..., 3]]).astype(np.uint8), 'RGBA')
c = sorted(cut('商店店員', 1), key=lambda i: i.pos[0])[:4]; full = []
for i in c:
    o = Image.new('RGBA', (420, 760)); o.paste(i, (210 - i.width // 2, 760 - i.height)); full.append(o)
R = np.asarray(full[1]).astype(int)[330:560, :, :].sum(2); C = Image.new('RGBA', (100 * 4, 131))
for k, o in enumerate(full):   # 用毛線背心和袖子對齊，換姿勢的時候身體才不會跳
    G = np.asarray(o).astype(int)[330:560].sum(2); s = min(range(-30, 31), key=lambda s: np.abs(np.roll(G, s, 1) - R).mean())
    o = Image.fromarray(np.roll(np.asarray(o), s, 1)); p = grime(tint(fit(o, 178)), .13, 5); box = p.crop((0, 0, p.width, 135))
    C.paste(shade(box, 100, 135, 0, 0, 6, 3).crop((0, 4, 100, 135)), (k * 100, 0))
save(C, 'man', 48)
# 沒播水的新聞，他就一直喝水龍頭的水：第二夜脖子和臉起疹子，第三夜整個人發白、站不直
for lv in (1, 2):
    a = np.asarray(C).astype(float).copy(); hh, ww = a.shape[:2]; yy_, xx_ = np.mgrid[:hh, :ww]; l_ = a[..., :3].mean(2)
    skin = (yy_ < 66) & (l_ > 135) & (a[..., 3] > 200); n = nd.gaussian_filter(np.random.default_rng(4).normal(size=(hh, 100)), 1.3); n = np.tile(n / n.std(), (1, 4))
    a[skin, :3] = a[skin, :3] * ((.97, .95, .92), (.84, .88, .84))[lv - 1]
    rash = skin & (n > (1.0, .55)[lv - 1]) & (yy_ > (30, 18)[lv - 1]); a[rash, :3] = a[rash, :3] * .3 + np.array((188, 54, 40)) * .7
    o = np.zeros_like(a); d = (0, 7)[lv - 1]; o[d:] = a[:hh - d] if d else a; save(Image.fromarray(o.astype(np.uint8), 'RGBA'), f'man{lv}', 48)
# 播了，他就把水收起來，上半部蓋一塊帆布，下面露出紙箱。左半格的帆布角翹起來（看得到瓶子），右半格拉好了；1 到 3 是疊幾箱
def pile(k, full=0):  # full：整疊蓋到底，一箱都不露
    CW, CH = 48, 24 * k + 16; out = Image.new('RGBA', (CW * 2, CH)); y_, x_ = np.mgrid[:CH, :CW]; HM = CH - 3 if full else (25, 33)[k - 1]   # HM：帆布蓋到哪裡
    for st in (0, 1):
        o = np.zeros((CH, CW, 4), np.uint8)
        for n in range(k):   # 紙箱，一箱一箱往上疊，稍微沒對齊
            x0, y1 = 5 + (n % 2), CH - 24 * n; q = (x_ >= x0) & (x_ < x0 + 37) & (y_ >= y1 - 24) & (y_ < y1); o[q] = (164, 110, 62, 255)
            o[q & (y_ == y1 - 23)] = (214, 160, 98, 255); o[q & (x_ == x0 + 1)] = (196, 142, 84, 255); o[q & (x_ > x0 + 33)] = (120, 76, 46, 255); o[q & (y_ > y1 - 4)] = (128, 82, 48, 255)
            o[q & (np.abs(x_ - x0 - 18) < 2.5)] = (190, 146, 96, 255); o[q & (np.abs(x_ - x0 - 27) < 3) & (y_ > y1 - 11) & (y_ < y1 - 5) & ((x_ + y_) % 2 == 0)] = (92, 56, 40, 255)      # 膠帶、印在箱上的字
            o[q & ((x_ == x0) | (x_ == x0 + 36) | (y_ == y1 - 24) | (y_ == y1 - 1))] = (30, 17, 22, 255)
        y0 = CH - 24 * k - 11; q = (x_ >= 6) & (x_ < 41) & (y_ >= y0 + 11) & (y_ < HM - 1); o[q] = (52, 30, 30, 255); im = Image.fromarray(o, 'RGBA')
        for n in range(4): im.alpha_composite(fit(g[4], 22), (5 + n * 9, HM - 22))                                              # 最上面那箱開著，插著水
        o = np.asarray(im).copy(); q = (x_ >= 5 + (k - 1) % 2) & (x_ < 42 + (k - 1) % 2) & (y_ >= HM - 1) & (y_ < y0 + 34); o[q] = (164, 110, 62, 255); o[q & (y_ == HM - 1)] = (214, 160, 98, 255); o[q & (x_ > 38)] = (120, 76, 46, 255)
        # 帆布：厚、硬，折起來是直的稜線；邊上縫一道，打了銅扣眼
        top = 2 + 5 * (np.abs(x_ - 23.5) / 21.5).clip(0, 1) ** 9; xl, xr = 2.6 - 1.4 * y_ / HM, 44.4 + 1.6 * y_ / HM; hem = HM + np.where(x_ < 15, 0, np.where(x_ < 31, 1.6, -.4))
        lift = 14 - .95 * (x_ - 1); hem = hem - lift.clip(0) if st == 0 else hem; m = (y_ >= top) & (x_ >= xl) & (x_ <= xr) & (y_ <= hem)
        lt = np.where(x_ < 12 - y_ * .06, 1.04, np.where(x_ < 16 + y_ * .03, .72, np.where(x_ < 30 - y_ * .05, .95, np.where(x_ < 33 + y_ * .02, .66, .84)))); lt = np.where(y_ < top + 5, 1.24, lt) - .1 * y_ / HM
        lt = np.where((y_ >= top + 5) & (y_ < top + 6), .74, lt); c = np.array((126, 128, 98)) * lt[..., None]; c[(y_ > hem - 4) & (y_ <= hem - 3)] *= .66; d_ = hem - y_
        o[m] = np.dstack([c.clip(0, 255), np.full((CH, CW), 255)]).astype(np.uint8)[m]
        for X in (8, 21, 36):
            if st == 0 and X == 8: continue
            q = m & (np.abs(x_ - X) < 1.5) & (d_ > .5) & (d_ < 3.2); o[q] = (214, 164, 88, 255); o[m & (x_ == X) & (d_ > 1) & (d_ < 2.2)] = (28, 16, 20, 255)
        e = m & ~nd.binary_erosion(m, border_value=0); o[e] = (26, 17, 20, 255)
        if st == 0:   # 翹起來的角往外折，看到比較淺的背面
            f_ = (x_ >= 1) & (x_ < 15) & (y_ <= hem + .5) & (y_ >= hem - 5.5 * ((15 - x_) / 14.) - 1); o[f_] = (176, 172, 134, 255); o[f_ & (y_ < hem - 5.5 * ((15 - x_) / 14.) )] = (70, 66, 54, 255); o[f_ & (y_ > hem - .6)] = (26, 17, 20, 255)
        sh = (o[..., 3] > 0) & (y_ > hem) & (y_ < hem + 4) & ~m; o[sh, :3] = (o[sh, :3] * .55).astype(np.uint8)                        # 帆布落在紙箱上的影子
        out.paste(grime(Image.fromarray(o, 'RGBA'), .2, 5), (st * CW, 0))
    return film(out.crop((CW, 0, CW * 2, CH)) if full else out, .5, 50, .25)
for k in (1, 2): save(pile(k), f'pile{k}', 64, 1)
for k in (1, 3): save(pile(k, 1), f'pile{k}f', 64, 1)
# 他沒來的那一夜，貼在牆上的字條（字直接畫進圖裡）
from PIL import ImageDraw, ImageFont
F_ = next((S.parent / 'id-design/src/fonts').glob('*ansui*'), None)
if F_:
    im = Image.fromarray(np.repeat(np.repeat(paper(80, 62), 2, 0), 2, 1)); dr = ImageDraw.Draw(im); ft = ImageFont.truetype(str(F_), 22)
    for k, t_ in enumerate(('今天不舒服。', '自己拿，', '錢放桌上。')): dr.text((14 + k % 2 * 3, 16 + k * 33), t_, font=ft, fill=(52, 34, 40))
    im = im.convert('RGBA').rotate(3, Image.NEAREST, expand=True); save(im, 'sicknote', 32, 1)

# ── 盤子：琺瑯托盤，從斜上方看是橢圓；東西直接放在上面 ──
W, H = 100, 52; yb, xb = np.mgrid[:H, :W]
def el(cx, cy, a, b): return ((xb + .5 - cx) / a) ** 2 + ((yb + .5 - cy) / b) ** 2 <= 1
tr = np.zeros((H, W, 4), np.uint8)
def put(m, c, al=255): tr[m] = (*c, al)
put(el(51, 29, 49, 22), (12, 4, 10), 110)                       # 落在桌上的影子
put(el(50, 26, 49, 22), (28, 16, 20)); put(el(50, 25.5, 48, 21), (112, 62, 36))   # 盤緣的厚度
put(el(50, 23.5, 48, 21), (226, 208, 170)); put(el(50, 23.5, 48, 21) & ~el(50, 24.5, 47, 20.4), (250, 236, 204))
put(el(50, 23.5, 45, 19), (150, 56, 36)); put(el(50, 23.5, 44, 18.2), (226, 208, 170))   # 紅邊
put(el(50, 24, 38, 14.5), (150, 126, 100)); put(el(50, 25, 37.6, 14), (206, 187, 150)); put(el(50, 26, 34, 11), (216, 198, 160))   # 凹下去的盤底
for x0, y0, w in ((30, 21, 9), (62, 30, 12), (45, 33, 6)): put((yb == y0) & (xb >= x0) & (xb < x0 + w), (194, 174, 138))   # 用久了的刮痕
for x0, y0 in ((8, 15), (9, 15), (88, 33), (89, 33), (89, 34)): put((yb == y0) & (xb == x0), (70, 44, 40))   # 掉漆
for x0, y0, w in ((20, 8, 5), (21, 9, 3), (71, 6, 6), (73, 7, 3), (4, 28, 3), (4, 29, 2), (60, 43, 7), (62, 42, 4), (94, 20, 3)): put((yb == y0) & (xb >= x0) & (xb < x0 + w), (62, 36, 34))   # 撞掉的琺瑯
for x0, y0 in ((22, 10), (74, 8), (5, 30), (64, 41), (93, 21)): put((yb == y0) & (abs(xb - x0) < 2), (150, 84, 44))                                                                            # 生鏽
a_ = tr.astype(float); h_ = np.hypot(xb - 58, (yb - 27) / .5); s_ = (np.abs(h_ - 13) < 1.2) & (np.sin(np.arctan2(yb - 27, xb - 58) * 2) > -.6) & (tr[..., 3] == 255); a_[s_, :3] *= (.8, .7, .58); tr = a_.astype(np.uint8)
save(grime(Image.fromarray(tr, 'RGBA'), .15, 3), 'tray', 20)

bl = paper(43, 46); bl[14, 3:-3] = (190, 120, 96)                                       # 品名下的紅線
for y in (25, 32, 39): bl[y, 3:-3] = (205, 188, 154)                                     # 表格的橫線
bl[14:40, 30] = np.where(np.arange(26)[:, None] % 2, bl[14:40, 30], (205, 188, 154)); bl[42, 1::3] = (150, 124, 100)   # 直欄、撕線
bl[:, 21] = (bl[:, 21] * .95).astype(np.uint8); bl[:, 22] = np.minimum(bl[:, 22] * 1.03, 255).astype(np.uint8)       # 對摺過的痕跡
save(Image.fromarray(bl), 'bill', 16, 1); save(Image.fromarray(paper(108, 54)), 'pp', 12, 1)

# ── 別的客人：走路兩格、伸手上中下、拿著走，排成一條；最後一格只有拿東西的那隻手，蓋在東西前面 ──
# 每格 156×172，用頭對齊。印出來的 grip 是手抓東西的位置（格），抄到 pc/shop.js 的 GR
Z, FW, FH = .36, 156, 172; cs_ = sorted(cut('商店客人', 1), key=lambda i: (i.pos[1] > 500, i.pos[0])); C = Image.new('RGBA', (FW * 7, FH)); hx = []
GP = ((0, 0), (0, 0), (1432, 50), (458, 667), (930, 842), (1306, 755))
for k, im in enumerate(cs_):
    a = np.asarray(im); hd = np.where(a[:60, :, 3].any(0) & (np.arange(a.shape[1]) < 200))[0].min(); X = 106 - hd   # 頭的左邊放在第 106 點
    o = Image.new('RGBA', (round(FW / Z), round(FH / Z))); o.paste(im, (X, 2)); q = grime(tint(fit(o, FH)), .13, 9 + k); q = q.crop((0, 0, FW, FH)); C.paste(q, (k * FW, 0))
    gx, gy = (GP[k][0] - im.pos[0] + X) * Z, (GP[k][1] - im.pos[1] + 2) * Z; print('grip', k, round(gx), round(gy), im.pos)
    if k == 5:
        h_ = np.asarray(q).copy(); x0 = round((1264 - im.pos[0] + X) * Z); y0, y1 = round((722 - im.pos[1]) * Z), round((782 - im.pos[1]) * Z); m = np.zeros(h_.shape[:2], bool); m[y0:y1, x0:round((1330 - im.pos[0] + X) * Z)] = 1; h_[~m] = 0
        C.paste(Image.fromarray(h_, 'RGBA'), (6 * FW, 0))
save(C, 'cust', 64)
