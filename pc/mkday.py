"""白天的美術（GPT 原圖）：縮成 480×270 格、套每個地方的色階和網點，切出可以點的東西，人物去綠背、上色。
用法：python3 pc/mkday.py 原圖資料夾（9_自宅.png … 16_小東西.png）。輸出 pc/art/dz_*.png 和 dz.json。
座標都是 960×540。"""
import json, sys
from scipy import ndimage as nd
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
A = Path(__file__).parent / 'art'
S = Path(sys.argv[1]); BOX = {}
BAY = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16 + 1 / 32
R_ = lambda *a: np.array(a, float)
# 濾鏡跟雜貨店（mkshop.py 的 film）同一套：同樣的紫褐到暖黃八階、同樣的網點強度。每個地方只在中間幾階偏一點點顏色，最暗和最亮完全一樣
TK = .45  # 醫院偏一點綠、港口偏一點灰紫；0 就跟店裡完全同色
SHOP = R_((18, 7, 18), (36, 17, 30), (62, 32, 40), (104, 60, 48), (158, 96, 62), (212, 152, 96), (240, 212, 160), (246, 234, 200))
TINT = {'home': (0, SHOP), 'stand': (0, SHOP), 'map': (.25, R_((18, 7, 18), (60, 36, 36), (104, 70, 54), (146, 104, 70), (184, 144, 96), (210, 176, 124), (236, 210, 160), (246, 234, 200))),
 'hosp': (TK, R_((18, 7, 18), (26, 28, 26), (44, 54, 42), (78, 92, 66), (128, 134, 94), (182, 178, 126), (232, 218, 166), (246, 234, 200))),
 'port': (TK, R_((18, 7, 18), (28, 26, 42), (50, 50, 70), (84, 86, 102), (132, 130, 130), (184, 174, 154), (232, 214, 174), (246, 234, 200)))}
RAMP = {k: SHOP + (v - SHOP) * t for k, (t, v) in TINT.items()}
ACC = R_((120, 32, 26), (178, 52, 34), (200, 112, 44), (84, 46, 34), (134, 112, 96), (190, 172, 146))
def film(im, ramp, k=.72, amp=64, hue=.62):
    a = np.asarray(im.convert('RGBA')).astype(float); c = a[..., :3]; l = c @ (.299, .587, .114); R = RAMP[ramp]
    p = np.array((0, 26, 46, 76, 116, 164, 214, 240.)); t = np.dstack([np.interp(l, p, R[:, n]) for n in range(3)])
    red = ((c[..., 0] - np.maximum(c[..., 1], c[..., 2]) - 30) / 90).clip(0, 1)[..., None]; c = c + (t - c) * hue * (1 - .7 * red)
    h, w = l.shape; y, x = np.mgrid[:h, :w]; d = (BAY[y % 4, x % 4] - .5) * amp * ((l - 14) / 26).clip(0, 1) * ((236 - l) / 40).clip(0, 1)
    v = c + d[..., None] * np.array((1, .82, .66)); P = np.vstack([R, ACC]); q = P[((v[:, :, None] - P) ** 2).sum(3).argmin(2)]
    return Image.fromarray(np.dstack([c + (q - c) * k, a[..., 3]]).clip(0, 255).astype(np.uint8), 'RGBA')
# 光：(x, y, 橫、直半徑, 最亮, 最暗)，一階一階往外暗，交界用點過渡，跟店裡的日光燈一樣
Y_, X_ = np.mgrid[:270, :480]
LIT = {'home': (250, 90, 330, 230, 1.06, .5), 'hosp': (240, 40, 380, 270, 1.0, .5), 'stand': (240, 90, 340, 240, .98, .5), 'port': (270, 90, 380, 260, .98, .5)}
def light(a, n):
    if n not in LIT: return a * np.array((.92, .9, .86))
    x, y, rx, ry, hi, lo = LIT[n]; f = hi - (hi - lo) * np.hypot((X_ - x) / rx, (Y_ - y) / ry).clip(0, 1) ** 1.3; t = f / .07; f = (np.floor(t) + (t - np.floor(t) > BAY[Y_ % 4, X_ % 4])) * .07
    r = np.random.default_rng(len(n)); g = nd.gaussian_filter(r.normal(size=(270, 480)), (9, 7)); g /= g.std(); f = f * (1 - .1 * (g - .8).clip(0, 1.6)) * (1 - .3 * (r.random((270, 480)) < .006)); return a * f[..., None]
def grime(im, k=.2, seed=1):
    a = np.asarray(im).astype(float).copy(); h, w = a.shape[:2]; r = np.random.default_rng(seed + w * h); n = nd.gaussian_filter(r.normal(size=(h, w)), 1.7); n /= n.std()
    m = 1 - k * (n - .35).clip(0, 1.6) - k * .8 * ((np.arange(h) / h - .7) / .3).clip(0, 1)[:, None]; m *= 1 - .4 * (r.random((h, w)) < .012); a[..., :3] *= m.clip(.4, 1)[..., None] ** np.array((.85, 1.05, 1.25)); return Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')
def put(im, n, c=96): q = im.quantize(c, method=Image.Quantize.FASTOCTREE, dither=0) if im.mode == 'RGBA' else im.quantize(256, method=Image.Quantize.MAXCOVERAGE, dither=0); q.save(A / f'dz_{n}.png', optimize=True)
def scene(src, n, polys, pre=None, only=None):
    im = Image.open(S / src).convert('RGB').resize((480, 270), Image.LANCZOS)
    if pre: pre(im)
    im = film(Image.fromarray(light(np.asarray(im).astype(float), n).clip(0, 255).astype(np.uint8)), n, *((.5, 40) if n == 'map' else ())).convert('RGB')
    if only:   # 同一張圖拿掉某樣東西，只留那一塊，拿走以後蓋上去
        for k, b in only.items(): put(im.crop([v // 2 for v in b]).convert('RGBA'), k, 128); BOX[k] = [b[0], b[1], b[2] - b[0], b[3] - b[1]]
        return
    put(im, n); im = Image.open(A / f'dz_{n}.png').convert('RGBA')
    for k, p in polys.items():   # 東西是從同一張圖切下來的，疊回去看不出來，滑過去才亮
        m = Image.new('L', (480, 270)); ImageDraw.Draw(m).polygon([(x / 2, y / 2) for x, y in zip(p[::2], p[1::2])], 255); o = im.copy(); o.putalpha(m); b = m.getbbox(); put(o.crop(b), k, 128); BOX[k] = [b[0] * 2, b[1] * 2, (b[2] - b[0]) * 2, (b[3] - b[1]) * 2]
def key(src, box):
    a = np.asarray(Image.open(S / src).convert('RGB').crop(box)).astype(float); mx = np.maximum(a[..., 0], a[..., 2]); al = 1 - ((a[..., 1] - mx - 20) / 110).clip(0, 1); a[..., 1] = np.minimum(a[..., 1], mx + 4)
    al[al < .1] = 0; im = Image.fromarray(np.dstack([a, al * 255]).astype(np.uint8), 'RGBA'); return im.crop(im.getchannel('A').point(lambda v: 255 * (v > 128)).getbbox())
def fit(im, h):   # h：畫面上的高度
    h = h // 2; w = round(im.width * h / im.height); a = np.asarray(im).astype(float); al = a[..., 3:] / 255; f = lambda v: np.asarray(Image.fromarray(v.astype(np.float32)).resize((w, h), Image.BOX))
    m = f(al[..., 0]); q = np.dstack([f(a[..., i] * al[..., 0]) for i in range(3)]) / np.maximum(m, 1e-3)[..., None]; return Image.fromarray(np.dstack([q.clip(0, 255), (m > .5) * 255]).astype(np.uint8), 'RGBA')
def who(im, n, ramp, h, x, base, hue=.9, k=.9):   # x：左邊，base：腳底（或被桌面切掉的地方）
    im = fit(im, h); a = np.asarray(im).astype(float); a[..., :3] = (a[..., :3] * k).clip(0, 255); im = film(grime(Image.fromarray(a.astype(np.uint8), 'RGBA')), ramp, hue=hue); put(im, n, 64); BOX[n] = [x, base - im.height * 2, im.width * 2, im.height * 2]; print(n, BOX[n])

scene('9_自宅.png', 'home', dict(
 h_tv=(30,166,85,163,70,118,76,116,97,158,122,126,127,129,102,163,155,163,158,250,33,253), h_rad=(162,203,237,203,238,250,163,250), h_tel=(245,216,262,210,290,210,304,220,303,236,301,252,250,252,248,236),
 h_mail=(824,232,845,232,845,221,884,219,888,232,907,234,905,263,824,263), h_case=(665,396,694,392,700,383,728,383,732,392,758,397,758,457,666,457), h_bed=(642,318,655,312,786,312,793,376,642,376),
 h_bill=(323,177,337,157,348,157,360,170,362,238,323,238), h_f1=(379,369,392,361,430,360,444,368,436,378,412,380,392,380), h_f2=(446,369,456,362,486,361,496,368,488,377,456,377), h_f3=(500,349,543,349,541,365,533,378,512,378,502,365), h_f4=(412,379,424,374,446,376,450,381,442,397,420,398), h_cup=(548,355,567,355,565,385,551,385),
 h_pic=(112,72,196,72,196,139,112,139), h_cal=(238,82,309,82,309,176,238,176), h_lace=(150,252,244,252,240,264,214,266,198,272,180,268,160,264), h_cur1=(354,56,414,56,406,130,408,244,358,246), h_cur2=(586,56,642,56,642,246,590,246,592,130),
 h_plant=(524,176,552,170,582,178,572,208,568,234,538,234,536,208), h_coat=(690,146,730,146,736,246,690,246), h_pil=(643,320,656,314,682,314,676,372,643,366), h_door=(790,62,936,62,936,404,790,404),
 **{f'h_d{i}': (x, y, x + w, y, x + w, y + h, x, y + h) for i, (x, y, w, h) in enumerate(((31, 264, 90, 50), (124, 264, 86, 50), (212, 264, 85, 50), (31, 318, 90, 60), (124, 318, 86, 60), (212, 318, 85, 60)))}))
def bare(im):   # 相片、信拿走以後的牆和門：左右兩邊的顏色接過去，釘子留著
    a = np.asarray(im).astype(float).copy(); r = np.random.default_rng(3)
    for x0, y0, x1, y1 in ((54, 34, 100, 72), (420, 107, 446, 117)):
        L, G = a[y0:y1, x0 - 4:x0 - 1].mean((0, 1)), a[y0:y1, x1 + 1:x1 + 4].mean((0, 1)); t = np.linspace(0, 1, x1 - x0)[None, :, None]; a[y0:y1, x0:x1] = L + (G - L) * t + r.normal(size=(y1 - y0, x1 - x0, 1)) * 3
    a[41:66, 59:95] *= 1.1; a[34:37, 77:79] = 40; a[118:126, 417:448] = (34, 20, 24); im.paste(Image.fromarray(a.clip(0, 255).astype(np.uint8)))
scene('9_自宅.png', 'home', {}, bare, dict(h_nopic=(108, 68, 200, 144), h_nomail=(824, 214, 908, 264), h_ctile=(362, 56, 404, 246)))
x = Image.open(S / '9_自宅.png').convert('RGB').crop((194, 125, 342, 243)).resize((168, 134), Image.LANCZOS); x.paste(x.crop((118, 90, 168, 134)).transpose(Image.FLIP_LEFT_RIGHT), (0, 90)); put(film(x, 'home'), 'x_pic', 64); BOX['x_pic'] = [0, 0, 336, 268]   # 相片拿到眼前
def red(im): d = ImageDraw.Draw(im); d.line((16, 146, 63, 92), (176, 48, 38), 2)
scene('12_海陵港.png', 'port', dict(p_time=(24,157,134,157,135,299,24,299), p_note=(146,171,217,171,217,279,146,279), p_seat=(120,408,290,408,294,438,282,481,262,481,260,442,150,442,148,481,128,481,118,438)), red)
scene('10_市立醫院.png', 'hosp', dict(m_nis=(461,132,594,132,594,304,461,304), m_ward=(862,140,949,111,949,499,864,428)))
scene('11_報攤.png', 'stand', dict(s_new=(257,263,275,257,335,257,358,264,359,300,253,300), s_old=(589,268,596,236,706,234,713,268,713,301,589,301)))
scene('13_市區地圖.png', 'map', {})
# 叫號燈亮著的時候
n = Image.new('RGBA', (62, 30)); d = ImageDraw.Draw(n); d.rectangle((3, 3, 58, 26), (30, 16, 18, 255)); SEG = ((1, 0, 7, 1), (8, 1, 9, 8), (8, 10, 9, 17), (1, 17, 7, 18), (0, 10, 1, 17), (0, 1, 1, 8), (1, 8, 7, 9))
for i, g in enumerate(('1111110', '1111111', '1011111')):
    for on, (a, b, c, e) in zip(g, SEG):
        if on == '1': d.rectangle((13 + i * 13 + a, 6 + b, 13 + i * 13 + c, 6 + e), (255, 104, 62, 255))
put(n, 'm_num', 16); BOX['m_num'] = [312, 112, 124, 60]
P = lambda *b: key('14_坐著的人.png', b); Q = lambda *b: key('15_站著的人.png', b); O = lambda *b: key('16_小東西.png', b)
who(P(20, 60, 425, 497), 'h_mom', 'home', 156, 372, 364)
who(P(430, 60, 850, 887), 'p_biao', 'port', 176, 122, 430); who(P(430, 60, 850, 610), 'b_biao', 'home', 196, 540, 396, k=.86)
who(P(870, 60, 1290, 887), 'm_pat', 'hosp', 210, 440, 450); who(P(1295, 60, 1774, 887), 'm_boss', 'hosp', 216, 318, 452)
who(Q(200, 0, 420, 530), 'm_ning', 'hosp', 252, 596, 452); who(Q(1040, 590, 1340, 990), 'm_nurse', 'hosp', 146, 40, 270)
who(Q(600, 0, 900, 530), 'p_work', 'port', 246, 660, 446); who(Q(1060, 0, 1290, 530), 'p_wat', 'port', 250, 552, 456)
who(Q(180, 535, 430, 1040), 's_jac', 'stand', 256, 124, 450); who(Q(550, 600, 940, 1010), 's_man', 'stand', 164, 398, 308)
R = lambda *b: tuple(int(v * 1.086) for v in b)
who(O(*R(590, 40, 1125, 590)), 'h_sw', 'home', 82, 700, 326, .62); who(O(*R(590, 40, 1125, 590)), 'b_sw', 'home', 104, 0, 104, .62)
who(O(*R(20, 90, 580, 620)), 'b_news', 'home', 96, 0, 96, .62)
cup, bk = O(*R(1145, 190, 1555, 590)), O(*R(1555, 140, 1990, 600)).rotate(68, Image.BICUBIC, True); bk = bk.crop(bk.getbbox()); bk = bk.resize((430, int(bk.height * 430 / bk.width))); cup = cup.resize((230, int(cup.height * 230 / cup.width)))
t = Image.new('RGBA', (440, cup.height + bk.height)); t.alpha_composite(bk, (5, cup.height - 60)); t.alpha_composite(cup, (120, 20)); who(t.crop(t.getbbox()), 'b_cup', 'home', 88, 0, 88, .62)
json.dump(BOX, open(A / 'dz.json', 'w')); print(len(BOX))
