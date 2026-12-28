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
def save(im, n, c):
    q = im.quantize(c, method=Image.Quantize.FASTOCTREE, dither=0) if im.mode == 'RGBA' else im.quantize(c, dither=0)
    q.save(A / f'sp_{n}.png', optimize=True); print(n, im.size, (A / f'sp_{n}.png').stat().st_size)

# ── 空景：蓋掉層板上的空標籤，補日光燈的明暗 ──
b = np.asarray(Image.open(S / '商店空景.png').convert('RGB')).copy()
for y in (246, 412, 582): b[y:y + 38, 470:596] = b[y:y + 38, 400:401]
b = np.asarray(Image.fromarray(b).resize((480, 270), Image.BOX)).astype(float)
yy, xx = np.mgrid[:270, :480]; dx = np.maximum(np.abs(xx - 240) - 80, 0); d = np.hypot(dx * .8, (yy - 10) * 1.05)
f = 1.16 - .5 * (d / 260).clip(0, 1) ** .9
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
save(Image.fromarray((b * f[..., None]).clip(0, 255).astype(np.uint8)), 'bg', 96)

# ── 商品：一格 46×40，貼齊底邊 ──
g = cut('商店商品', 9); g.sort(key=lambda i: i.pos[3]); g = sum((sorted(g[i:i + 4], key=lambda i: i.pos[0]) for i in range(0, 12, 4)), [])
for im, n, h in zip(g, 'bp inh slp balm water wmom food cat meat smoke guard ink'.split(), (30, 29, 22, 21, 33, 25, 30, 22, 11, 17, 33, 26)):
    i = fit(im, h); save(shade(i, 46, 40, (43 - i.width) // 2, 40 - h, 3, 0, 80), n, 32)
# ── 牆上的工具、別人的手 ──
t = sorted(cut('商店工具和紙箱', 2), key=lambda i: (i.pos[1] > 540, i.pos[0]))
for im, n, h in ((t[0], 'lens', 54), (t[1], 'tape', 38)):
    i = fit(im, h); save(shade(i, 46, 60, (42 - i.width) // 2, 0, 4, 4), n, 32)
# 手：袖子往左接長到 300 格，加幾道衣褶，整隻描一圈深邊，伸到哪一格都不會斷
h = fit(t[2], 24); a = np.asarray(h); L = 300 - 2 - h.width; o = np.zeros((26, 300, 4), np.uint8); o[1:25, 1 + L:299] = a
col = a[:, 3:4]; col = np.where(col[..., 3:] > 0, col, 0); o[1:25, :1 + L] = col
ys = np.where(col[:, 0, 3] > 0)[0]; hi, lo = a[ys[len(ys) // 3], 3, :3], a[ys[-2], 3, :3]
for y in ys: o[1 + y, :1 + L, :3] = hi if y < ys[0] + len(ys) * .55 else lo
for x0 in range(6, L - 8, 37):
    for k in range(7): o[1 + ys[0] + 2 + k, x0 + k // 2 * (1 if x0 % 2 else -1) + 3, :3] = lo
m = o[..., 3] > 0; e = nd.binary_dilation(m, iterations=1) & ~m; o[e] = (24, 10, 16, 255)
save(Image.fromarray(o, 'RGBA'), 'arm', 24)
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
    o = Image.fromarray(np.roll(np.asarray(o), s, 1)); p = tint(fit(o, 178)); box = p.crop((0, 0, p.width, 135))
    C.paste(shade(box, 100, 135, 0, 0, 6, 3).crop((0, 4, 100, 135)), (k * 100, 0))
save(C, 'man', 48)

# ── 籃子：從斜上方看，看得到開口；分成後面和前面兩張，東西夾在中間 ──
W, H = 100, 52; yb, xb = np.mgrid[:H, :W]
D_, M_, L_, K_ = (110, 70, 34), (158, 106, 46), (214, 160, 78), (28, 16, 20)
def pic(): return np.zeros((H, W, 4), np.uint8)
def put(a, m, c): a[m] = (*c, 255)
lx = lambda y: 9 - 7 * y / 17.                       # 開口左右邊：遠窄近寬
inn = (yb < 18) & (xb >= lx(yb)) & (xb <= W - 1 - lx(yb))
bk = pic(); put(bk, inn, K_); m = (yb >= 1) & (yb < 18) & (xb > lx(yb)) & (xb < W - 1 - lx(yb)); put(bk, m, (58, 34, 24))
put(bk, m & (yb < 4), M_); put(bk, m & (yb == 1), L_); put(bk, m & (yb >= 4) & ((xb + yb // 3 * 3) % 6 < 1), (78, 48, 30))
for w in (0, 1): put(bk, m & ((xb < lx(yb) + 4) | (xb > W - 5 - lx(yb))), M_)
fr = pic(); sx = 1 + 5 * ((yb - 15) / 33.).clip(0, 1); wl = (yb >= 15) & (yb < 48) & (xb >= sx) & (xb <= W - 1 - sx); put(fr, wl, K_)
m = (yb >= 16) & (yb < 47) & (xb > sx) & (xb < W - 1 - sx); r_ = (yb - 21) // 4; v = ((xb // 4 + r_) % 2 == 0)
put(fr, m, D_); put(fr, m & v, M_); put(fr, m & v & ((yb - 21) % 4 == 0), (186, 130, 58)); put(fr, m & ((yb - 21) % 4 == 3), (74, 44, 26)); put(fr, m & (yb > 40) & v, (132, 86, 40))
put(fr, m & (yb < 20), M_); put(fr, m & (yb < 18), L_); put(fr, m & (yb == 20), K_)
sh = (yb >= 47) & (yb < 51) & (xb > 4) & (xb < W - 4) & (fr[..., 3] == 0); fr[sh] = (12, 4, 10, 110)
save(Image.fromarray(bk, 'RGBA'), 'bk', 16); save(Image.fromarray(fr, 'RGBA'), 'fr', 16)
