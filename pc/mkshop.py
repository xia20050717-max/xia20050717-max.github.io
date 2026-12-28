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
def film(im, k=.5, amp=46, hue=.5):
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
save(Image.fromarray((b * f[..., None]).clip(0, 255).astype(np.uint8)), 'bg', 96)

# ── 商品：一格 46×40，貼齊底邊 ──
g = cut('商店商品', 9); g.sort(key=lambda i: i.pos[3]); g = sum((sorted(g[i:i + 4], key=lambda i: i.pos[0]) for i in range(0, 12, 4)), [])
for im, n, h in zip(g, 'bp inh slp balm water wmom food cat meat smoke guard ink'.split(), (30, 29, 22, 21, 33, 25, 30, 22, 11, 17, 33, 26)):
    i = fit(im, h); save(shade(i, 46, 40, (43 - i.width) // 2, 40 - h, 3, 0, 80), n, 32)
# ── 牆上的工具、別人的手 ──
t = sorted(cut('商店工具和紙箱', 2), key=lambda i: (i.pos[1] > 540, i.pos[0]))
for im, n, h in ((t[0], 'lens', 54), (t[1], 'tape', 38)):
    i = fit(im, h); save(shade(i, 46, 60, (42 - i.width) // 2, 0, 4, 4), n, 32)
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
save(Image.fromarray(tr, 'RGBA'), 'tray', 20)

# ── 紙：帳單一張、桌上的小紙一張。紋理只比底色深一點，字才清楚 ──
R_ = np.random.default_rng(7)
def paper(w, h):
    o = np.zeros((h, w, 3), np.uint8); o[:] = (233, 223, 198); y_, x_ = np.mgrid[:h, :w]
    for _ in range(w * h // 26):   # 紙的纖維：短短的細線
        x, y, n = R_.integers(0, w), R_.integers(0, h), R_.integers(2, 6); o[y, x:x + n] = ((224, 212, 184), (241, 232, 210))[_ % 3 == 0]
    for _ in range(w * h // 300): o[R_.integers(0, h), R_.integers(0, w)] = (204, 186, 150)
    o[:, -1] = o[-1] = (212, 196, 162); o[0] = (244, 236, 216); return o
bl = paper(43, 46); bl[14, 3:-3] = (190, 120, 96)                                       # 品名下的紅線
for y in (25, 32, 39): bl[y, 3:-3] = (205, 188, 154)                                     # 表格的橫線
bl[14:40, 30] = np.where(np.arange(26)[:, None] % 2, bl[14:40, 30], (205, 188, 154)); bl[42, 1::3] = (150, 124, 100)   # 直欄、撕線
bl[:, 21] = (bl[:, 21] * .95).astype(np.uint8); bl[:, 22] = np.minimum(bl[:, 22] * 1.03, 255).astype(np.uint8)       # 對摺過的痕跡
save(Image.fromarray(bl), 'bill', 16, 1); save(Image.fromarray(paper(108, 54)), 'pp', 12, 1)

# ── 別的客人：一個黑影，走到東西旁邊才伸手；三層貨架各一隻手臂。畫布 150×167，跟身體同一個原點 ──
DK, RM, SL, SD = (22, 12, 20), (66, 40, 50), (46, 26, 36), (32, 17, 26)
b0 = np.asarray(tint(fit(Image.fromarray(np.asarray(full[3])[:, ::-1]), 178)))[4:135]; B = np.zeros((167, 150), bool); hh, ww = b0.shape[:2]; B[36:36 + hh, :ww] = b0[..., 3] > 0
def lit(m, base, rim): o = np.zeros(m.shape + (4,), np.uint8); o[m] = (*base, 255); up = m & ~np.roll(m, 1, 0); up |= m & ~np.roll(m, -1, 1); o[up] = (*rim, 255); return o
save(Image.fromarray(lit(B, DK, RM), 'RGBA'), 'guy', 8)
hd = np.asarray(fit(t[2], 22)); cx0 = next(x for x in range(hd.shape[1]) if (hd[:, x, :3].min(1)[hd[:, x, 3] > 0] > 150).sum() > 3) - 1; hd = hd[:, cx0:]   # 從袖口的白邊開始
ch = np.where(hd[:, 1, 3] > 0)[0]; cm = int(ch.mean()); Y, X_ = np.mgrid[:167, :150]
def seg(p, q, r0, r1):
    d = np.array(q, float) - p; u = (((X_ - p[0]) * d[0] + (Y - p[1]) * d[1]) / (d @ d)).clip(0, 1); return np.hypot(X_ - p[0] - u * d[0], Y - p[1] - u * d[1]) <= r0 + (r1 - r0) * u
for n, (wx, wy, ex, ey) in enumerate(((94, 20, 92, 62), (108, 72, 95, 97), (102, 121, 92, 128))):   # 肩膀在 (75,105)
    m = seg((75, 105), (ex, ey), 10, 8) | seg((ex, ey), (wx - 1, wy + 1), 8, 6); m &= X_ < wx + 1
    o = lit(m, SL, (78, 48, 56)); o[m & ~np.roll(m, -4, 0) | m & ~np.roll(m, -2, 0)] = (*SD, 255); e = nd.binary_dilation(m) & ~m; o[e] = (14, 6, 12, 255)
    H_ = Image.new('RGBA', (150, 167)); H_.paste(Image.fromarray(hd), (wx, wy - cm)); H_ = np.asarray(H_); k = H_[..., 3] > 0; e = nd.binary_dilation(k) & ~k & ~m & (X_ > wx); o[e] = (24, 10, 16, 255); o[k] = H_[k]
    save(Image.fromarray(o, 'RGBA'), f'arm{n}', 24); print('手抓東西的位置 x =', wx + 21)
