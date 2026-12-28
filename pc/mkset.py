#!/usr/bin/env python3
"""畫 pc/art/set.png：牆、長層板和上面的雜物、電線、桌面、電視的頂面、墊高的台子、兩個抽屜和影子。480×270，一格 = 畫面 2px。
整張桌子用同一個角度：從前上方斜著看，沒有消失點。所以平放的紙照原樣，立著的東西看得到頂面和正面，影子都往下、往右。
台子是完整的長方體，跟電視平行。兩個一起往右轉一點，螢幕朝著坐在中間的人：先照正的畫，再每一直排往上推，跟 CSS 的 skewY 同一個角度。"""
import math
import warnings
from pathlib import Path
from PIL import Image
warnings.simplefilter('ignore')
A = Path(__file__).parent / 'art'
im = Image.new('RGBA', (480, 270)); px = im.load()
BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
P = [(0x16, 0x0c, 0x16), (0x3a, 0x20, 0x22), (0x5e, 0x36, 0x2c), (0x93, 0x60, 0x3f), (0xd9, 0xac, 0x72)]
rn = lambda i: (__import__('math').sin(i * 127.1 + 3.7) * 43758.5) % 1

SOFT = .5  # 點有多濃：1 是整格換色，0 是沒有點。大色塊的點太濃，畫面縮放以後會糊成雜訊

def tone(x, y, v, k=None):  # v 0 到 4，中間用網點
    n = len(P) - 1; u = max(0, min(n, round(v * 4) / 4)); i = min(int(u), n - 1); u -= i
    h = max(0, min(n, round(v + (BY[(y & 3) * 4 + (x & 3)] - 7.5) / 16))); k = SOFT if k is None else k
    px[x, y] = tuple(round((a + (b - a) * u) * (1 - k) + c * k) for a, b, c in zip(P[i], P[i + 1], P[h])) + (255,)

def shade(x, y, k):  # 影子：k 越大越濃，只鋪網點
    if 0 <= x < 480 and 0 <= y < 270 and not px[x, y][3] and BY[(y & 3) * 4 + (x & 3)] < k * 16:
        px[x, y] = (0x0a, 0x05, 0x0c, 255)

# 台子和電視用同一個方向：正面、左側面、頂面三個面，都是完整的長方形。(SX, F) 是正面的左上角，往後退 (SD, SH)
SX, SW, F, B, SD, SH = 14, 116, 112, 138, 13, 22
R = SX + SW
for k in range(SH, 0, -1):  # 頂面：一排一排往後退
    y, o = F - k, round(SD * k / SH)
    for u in range(SW):
        v = 2.5 + (rn(k // 7 * 5 + u // 27) - .5) * .5 - k * .02
        if k % 7 == 0: v = 1.1
        if u == 0 or u == SW - 1 or k == SH: v = 3.3
        if k < 7: v -= max(0, 1.6 - (6 - k) * .35)          # 電視底下的影子
        tone(SX - o + u, y, v)
for o in range(1, SD + 1):  # 左側面：背光
    x, d = SX - o, round(SH * o / SD)
    for y in range(F - d, B - d):
        v = .85 - o * .02 + (rn((y + d) // 11 + 3) - .5) * .3
        if y == F - d: v = 3.2
        elif o == SD: v = 1.8
        elif y >= B - d - 2: v = .1
        tone(x, y, v)
for x in range(SX, R):  # 正面：上緣和左邊的稜線最亮，四邊有框
    tone(x, F, 4); tone(x, F + 1, 3)
    for y in range(F + 2, B):
        v = .8 + (rn(y * 5 + x // 19) - .5) * .4
        if x == SX: v = 3.4
        elif x < SX + 4 or x >= R - 4 or y >= B - 4: v = 1.8 + (rn(y // 7 + x) - .5) * .3
        if x == R - 1 or y == B - 1: v = .1
        tone(x, y, v)

def drawer(x0, x1, y0, y1, out=0):  # 一個抽屜的面板；out 是拉出來多少
    if out:
        for x in range(x0, x1):
            for y in range(y0, y0 + out): tone(x, y, 0 if y < y0 + out - 1 else .4)
        y0 += out
    for x in range(x0, x1):
        for y in range(y0, y1):
            v = 1.35 + (rn(y * 9 + x // 27) - .5) * .5
            if y == y0 or x == x0: v = 2.8
            if y == y1 - 1 or x == x1 - 1: v = .1
            tone(x, y, v)
    c, m = (x0 + x1) // 2, (y0 + y1) // 2
    for x in range(c - 12, c + 12):  # 把手和它的影子
        for y in range(m - 2, m + 1): px[x, y] = (P[4] if y == m - 2 else P[3]) + (255,)
        px[x, m + 1] = P[0] + (255,)
drawer(18, 71, F + 4, B - 4, 3)  # 左邊沒關好，右邊鎖著
drawer(73, 126, F + 4, B - 4)
for x, h in ((22, 3), (34, 4), (42, 2)):  # 左邊那個沒關好，夾著一疊紙
    for u in range(x, x + 24):
        for y in range(F + 7 - h, F + 7):
            if u % 11 or y > F + 4: px[u, y] = ((0xec, 0xdf, 0xc2) if y > F + 7 - h else (0xc9, 0xb4, 0x8c)) + (255,)
for x in range(112, 117):  # 鎖孔
    for y in range(F + 6, F + 11):
        if (x - 114) ** 2 + (y - F - 8) ** 2 < 7: px[x, y] = (P[4] if (x, y) != (114, F + 8) and (x, y) != (114, F + 9) else P[0]) + (255,)
for y in range(F - 8, B + 9):  # 台子落在桌上的影子
    for x in range(SX - 6, R + 9):
        if x >= R or y >= B: shade(x, y, .95 - (max(x - R, 0) + max(y - B, 0)) * .09)
# 電視的頂面和左側面：機身往左後方退。正面由遊戲畫，左上角在 (18, 40)，寬 106、高 66
X0, Y0, W, H, DX, DY = 18, 40, 106, 66, 9, 15
for k in range(DY + 1):  # 頂面：一排一排往後退
    y, o = Y0 - k, round(DX * k / DY)
    for x in range(X0 - o, X0 + W - o):
        u = x - X0 + o
        v = 2.0 + (rn(k * 7 + u // 31) - .5) * .6 - k * .03
        if k == DY or u == 0: v = 3.2
        if u == W - 1: v = .8
        if k < 2: v = 4 - k
        if 7 <= k <= 11 and 30 <= u <= 62 and u % 4 < 2: v = .2
        tone(x, y, v)
        if 72 <= u < 92 and 4 <= k <= 13:  # 節目表折起來壓在電視上
            px[x, y] = P[0] + (255,) if k == 4 else ((0xec, 0xdf, 0xc2) if k % 4 or u < 75 or u > 88 else (0x8d, 0x7a, 0x5c)) + (255,)
for o in range(1, DX + 1):  # 左側面：背光，留三道散熱縫
    x, d = X0 - o, round(DY * o / DX)
    for y in range(Y0 - d + 1, Y0 + H - d):
        v = 1.0 - o * .03 + (rn(y // 9 + 5) - .5) * .3
        if o == DX: v = 1.9
        if 3 <= o <= 7 and 26 <= y - Y0 + d <= 44 and (y + d) % 6 < 2: v = 0
        tone(x, y, v)
rig = Image.new('RGBA', im.size)
for x in range(480):  # 電視和台子一起斜 6 度，轉向坐著的人
    rig.paste(im.crop((x, 0, x + 1, 270)), (x, -round(x * .1051)))

# ── 牆、層板、桌面 ──
im = Image.new('RGBA', (480, 270)); px = im.load()
P = [(0x14, 0x0a, 0x16), (0x24, 0x13, 0x24), (0x34, 0x1e, 0x31)]
P2 = [(0x16, 0x0b, 0x12), (0x30, 0x18, 0x1c), (0x4a, 0x26, 0x22), (0x6e, 0x3c, 0x2a), (0xc0, 0x78, 0x42)]
SB, ST, SE, SF = 46, 56, 58, 64      # 層板：後緣、前緣、前緣亮邊下、正面下
WALL, EDGE = 64, 266                 # 桌面從哪裡開始、桌子前緣
for y in range(WALL + 1):
    for x in range(480):  # 上面那一條有字（上級、城市、知情、家人），不鋪點
        tone(x, y, .75 + (rn(y // 3 + x // 40) - .5) * .25 * (y > 20) - max(0, (x - 380) / 260), SOFT * max(0, min(1, (y - 18) / 12)))
P = P2
for y in range(WALL, 270):
    for x in range(480):
        n = y // 2
        v = 1.25 + (rn(n * 3 + (x + int(rn(n) * 90)) // (30 + n % 5 * 11)) - .5) * .85 + .25 * (y - WALL) / 200
        if y < WALL + 12: v -= (WALL + 12 - y) * .09     # 層板底下的影子
        if y == EDGE: v = 4
        if y == EDGE + 1: v = 3
        if y > EDGE + 1: v = .5
        tone(x, y, v)
S0 = 127
for y in range(SB, SF + 1):
    for x in range(S0 + max(0, 8 - (y - SB)) if y < ST else S0, 480):
        if y < ST: v = 2.0 + (rn(y * 5 + x // 34) - .5) * .7 + (.3 if y > ST - 3 else 0) - (.9 if y < SB + 2 else 0)
        elif y <= SE - 1: v = 4 if y == ST else 3.2
        else: v = .9 + (rn(y * 3 + x // 50) - .5) * .4
        tone(x, y, v)

PAPER = [(0x6b, 0x55, 0x40), (0xb8, 0xa0, 0x78), (0xec, 0xdf, 0xc2)]
def dot(x, y, c):
    x, y = round(x), round(y)
    if 0 <= x < 480 and 0 <= y < 270: px[x, y] = c + (255,)
def cord(pts, hi=(0x8a, 0x5e, 0x45), n=90):  # 電線：順著幾個點走的平滑曲線，底下有影子
    q = [pts[0]] + pts + [pts[-1]]; L_ = []
    for i in range(len(pts) - 1):
        a, b, c, d = q[i:i + 4]
        for k in range(n):
            t = k / n
            L_.append(tuple(.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3) for j in (0, 1)))
    for x, y in L_: dot(x, y + 1, (0x0a, 0x05, 0x0c)); dot(x + 1, y + 1, (0x0a, 0x05, 0x0c))
    for x, y in L_: dot(x, y, hi)
def quad(x, y, w, h, sk, face, edge, side=0):  # 平放的紙或本子：往右上斜一點，前面看得到厚度
    for r_ in range(h):
        o = round((h - r_) * sk)
        for c_ in range(w): dot(x + o + c_, y + r_, edge if r_ in (0,) or c_ in (0, w - 1) else face)
    for r_ in range(side):
        for c_ in range(w): dot(x + c_, y + h + r_, edge if r_ % 2 else face)
    for c_ in range(w): dot(x + c_ + 1, y + h + side, (0x0a, 0x05, 0x0c))
def box(x, y, w, h, holes):  # 牆上的接線盒、插座
    for a in range(w):
        for b in range(h): dot(x + a, y + b, PAPER[2] if b == 0 else PAPER[1] if a < w - 1 and b < h - 1 else PAPER[0])
    for a in range(w + 1): dot(x + a + 1, y + h, (0x0a, 0x05, 0x0c))
    for a, b in holes: dot(x + a, y + b, (0x16, 0x0c, 0x16)); dot(x + a, y + b + 1, (0x16, 0x0c, 0x16))

# 牆上：電話的接線盒、插座、兩張釘歪的紙條
box(225, 21, 9, 8, [(4, 5)])
box(327, 26, 15, 10, [(3, 3), (5, 3), (10, 3), (12, 3)])
quad(284, 23, 11, 12, .1, PAPER[1], PAPER[0]); quad(293, 26, 13, 11, -.12, PAPER[2], PAPER[1])
for a, b in ((285, 27), (285, 30), (296, 30), (296, 33)):
    for c in range(7): dot(a + c, b, PAPER[0])
# 層板上的雜物：電話底下壓著的紙、撕下來的便條、一疊舊稿、鉛筆
quad(178, 50, 34, 8, .5, PAPER[2], PAPER[1]); quad(262, 48, 22, 7, -.3, PAPER[1], PAPER[0])
quad(404, 44, 46, 7, .3, PAPER[1], PAPER[0], 4); quad(408, 42, 41, 6, -.2, (0xc8, 0x92, 0x3a), (0x6b, 0x4a, 0x1c), 3); quad(405, 39, 44, 6, .25, PAPER[2], PAPER[1], 2)
quad(311, 50, 20, 7, -.4, PAPER[2], PAPER[1])
for k in range(20):  # 斜放的鉛筆
    dot(316 + k, 55 - k * .25, (0xc8, 0x92, 0x3a) if k < 17 else PAPER[2]); dot(316 + k, 56 - k * .25, (0x6b, 0x4a, 0x1c))
for a in range(-3, 4):  # 揉掉的紙團
    for b in range(-3, 3):
        if a * a + b * b < 11: dot(300 + a, 52 + b, PAPER[2] if a + b < 0 else PAPER[1] if a + b < 3 else PAPER[0])
# 電線：電視的插頭插在插座上。電話和收音機會被搬來搬去，它們的線在 park.js 畫
cord([(123, 37), (150, 49), (215, 41), (262, 44), (300, 41), (322, 40), (331, 31)], (0x7a, 0x55, 0x48))
for a, b in ((329, 28), (337, 28)):  # 插頭
    for u in range(5):
        for w in range(4): dot(a + u, b + w, (0x3a, 0x20, 0x22) if w else (0x8a, 0x5e, 0x45))
# 桌面：杯子印、迴紋針、橡皮擦屑
for r_, X, Y in ((9, 128, 232), (8, 140, 238), (9, 462, 78)):
    for a in range(120):
        t = a / 120 * 6.283
        if rn(a // 9 + X) > .25: dot(X + math.cos(t) * r_, Y + math.sin(t) * r_ * .8, (0x1c, 0x0d, 0x12))
for X, Y in ((30, 246), (44, 254), (150, 200)):
    for a, b in ((0, 0), (1, 0), (2, 0), (3, 0), (4, 1), (3, 2), (2, 2), (1, 2), (0, 1), (5, 2), (4, 3), (3, 3)): dot(X + a, Y + b, (0xb8, 0xa0, 0x78))
im.save(A / 'set.png')
rig.crop((0, 0, 150, 185)).save(A / 'rig.png')      # 電視的外殼和台子自己一層：審完的稿子從它底下送走

# ── 描邊：不是自己一張圖的東西（畫在牆上、電視和台子上的），照它的外形描一圈，滑過去才出現 ──
hl = Image.new('RGBA', (480, 270))
def ring(pts, tilt=0):
    m = {(x, y - round(x * .1051) * tilt) for x, y in pts}
    for x, y in m:
        for a, b in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if (a, b) not in m and 0 <= a < 480 and 0 <= b < 270: hl.putpixel((a, b), (0xff, 0xe2, 0xad, 255))
area = lambda x, y, w, h: {(a, b) for a in range(x, x + w) for b in range(y, y + h)}
flat = lambda x, y, w, h, sk: {(x + round((h - r_) * sk) + c_, y + r_) for r_ in range(h) for c_ in range(w)}
ring(area(225, 21, 9, 8)); ring(area(327, 26, 15, 10))                      # 接線盒、插座
ring(flat(284, 23, 11, 12, .1) | flat(293, 26, 13, 11, -.12))               # 牆上的便條
ring({(X0 - round(DX * k / DY) + u, Y0 - k) for k in range(4, 14) for u in range(72, 92)}, 1)  # 電視上的紙條
ring(area(18, F + 4, 53, B - F - 8), 1); ring(area(73, F + 4, 53, B - F - 8), 1)              # 左右兩個抽屜
ring(area(0, 197, 36, 68))                                                  # 滾輪
hl.save(A / 'hl.png')

# ── 滾輪：電視台子前面的輸送滾輪，只在左下角露一小截，96×68，左右可以接起來。一根滾輪 12px ──
im = Image.new('RGBA', (96, 68)); px = im.load()
P = [(0x14, 0x0a, 0x12), (0x3c, 0x2c, 0x40), (0x6b, 0x55, 0x6e), (0x93, 0x7c, 0x8c), (0xe0, 0xcf, 0xb4)]
for y in range(68):
    for x in range(96):
        u = x % 12
        if y < 8 or y >= 56:                          # 上下兩條鐵軌，下面那條看得到正面
            k = y if y < 8 else y - 56
            v = 3.2 if k == 0 else 1.5 if k < 6 else .2
            if y >= 63: v = .7
            if u in (5, 6) and k in (2, 3): v = 4 if (u, k) == (5, 2) else 0
        else:                                         # 圓的滾輪：左上亮、右邊暗，中間留縫
            v = [0, 1.4, 2.6, 3.3, 3.0, 2.3, 1.8, 1.3, .9, .4, 0, 0][u] - (.9 if y < 11 else 0)
            if rn(x // 12 * 7 + y // 9) > .86 and u in (3, 4): v = 4
        tone(x, y, v)
im.save(A / 'conv.png')

# ── 畫面最下面的隨身物品：公事包（關著、打開一點、打開）、錢包、筆記本、電話簿。都立在桌子前緣，看得到頂面和正面 ──
K0 = (0x12, 0x09, 0x10)
LEA = [(0x24, 0x12, 0x14), (0x4a, 0x26, 0x1c), (0x72, 0x40, 0x28), (0xa0, 0x62, 0x38), (0xd8, 0x9c, 0x5e)]
GRN = [(0x12, 0x1e, 0x1a), (0x22, 0x36, 0x2f), (0x31, 0x46, 0x3e), (0x4c, 0x68, 0x5a), (0x86, 0xa4, 0x8c)]
RED_ = [(0x26, 0x0c, 0x10), (0x4e, 0x16, 0x18), (0x7c, 0x22, 0x20), (0xa8, 0x3a, 0x2c), (0xde, 0x74, 0x50)]
GOLD = [(0x5c, 0x3a, 0x14), (0xc8, 0x92, 0x3a), (0xf6, 0xe3, 0xae)]
im = Image.new('RGBA', (66 * 3 + 24 * 3, 44)); px = im.load()
def put(x, y, c):
    if 0 <= x < im.width and 0 <= y < 44: px[x, y] = c + (255,)
def fill(x0, y0, x1, y1, pal, v, edge=1):  # 一塊面：網點、左上亮、右下暗
    for y in range(y0, y1):
        for x in range(x0, x1):
            u = v + (rn(y * 5 + x // 9) - .5) * .4
            if edge and (y == y0 or x == x0): u = v + 1.2
            if edge and (x == x1 - 1 or y == y1 - 1): u = v - 1
            u += (BY[(y & 3) * 4 + (x & 3)] - 7.5) / 16
            put(x, y, pal[max(0, min(4, round(u)))])
def outline(x0, x1):  # 外面描一圈暗邊，離開背景看得清楚
    on = {(x, y) for x in range(x0, x1) for y in range(44) if px[x, y][3]}
    for x, y in on:
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            if (x + a, y + b) not in on and x0 <= x + a < x1: put(x + a, y + b, K0)
for f in range(3):
    o = f * 66 + 4; up = (0, 7, 13)[f]
    if f:  # 蓋子往後掀，看得到裡面的襯布
        fill(o + 2, 18 - up, o + 56, 19, LEA, 1.6)
        fill(o + 5, 20 - up, o + 53, 19, GRN, 1.4, 0)
        for y in range(18, 24):
            for x in range(o + 1, o + 57): put(x, y, K0)
        for a, b, w, pal in ((7, 5 if f == 1 else 8, 13, PAPER), (23, 3 if f == 1 else 6, 9, None), (36, 4 if f == 1 else 7, 14, PAPER)):  # 露出一點裡面的東西
            for y in range(23 - b, 24):
                for x in range(o + a, o + a + w):
                    c = GRN[2] if pal is None else PAPER[2] if (y + a) % 3 else PAPER[1]
                    if x == o + a or y == 23 - b: c = GRN[4] if pal is None else PAPER[2]
                    put(x, y, c)
    else:
        fill(o + 1, 14, o + 57, 20, LEA, 2.9)               # 頂面
        for y in range(4, 15):  # 提把
            for x in range(20, 39):
                d = ((x - 29) / 9.5) ** 2 + ((y - 14) / 10) ** 2
                if .55 < d < 1.05: put(o + x, y, LEA[3] if d > .85 and x + y < 36 else LEA[1])
    top = 24 if f else 20
    fill(o, top, o + 58, 44, LEA, 1.5)                      # 正面
    if not f:
        fill(o + 2, 19, o + 56, 31, LEA, 2.2)               # 蓋下來的前片
        for x in range(o + 4, o + 54, 2): put(x, 29, LEA[4])
    else:  # 提把倒在前面
        for x in range(19, 40):
            for y in (31, 32, 33):
                if x in (19, 20, 38, 39) or y > 31: put(o + x, y + 1, LEA[3] if y == 32 else LEA[0])
    for a in (10, 43):  # 兩個釦子
        y0 = 28 if not f else 34
        for y in range(y0, y0 + (7 if not f else 5)):
            for x in range(a, a + 6): put(o + x, y, GOLD[2] if y == y0 or x == a else GOLD[0] if x == a + 5 else GOLD[1])
        put(o + a + 2, y0 + 3, K0); put(o + a + 3, y0 + 3, K0)
    for x in (2, 55):  # 邊角磨白
        put(o + x, 42, LEA[4]); put(o + x, 41, LEA[4])
    outline(f * 66, f * 66 + 66)
b = 66 * 3
fill(b + 2, 24, b + 21, 27, LEA, 3); fill(b + 2, 27, b + 21, 44, LEA, 2.2)          # 錢包：露出兩張鈔票
for x in range(b + 5, b + 18):
    for y in range(20, 25): put(x, y, (0x9a, 0xb0, 0x88) if y > 20 else (0xcf, 0xdc, 0xb4))
for x in range(b + 9, b + 15):
    for y in range(31, 36): put(x, y, GOLD[2] if y == 31 else GOLD[1])
for x in range(b + 4, b + 20, 2): put(x, 29, LEA[4])
outline(b, b + 24); b += 24
fill(b + 2, 19, b + 21, 23, [PAPER[0]] * 2 + [PAPER[1]] * 2 + [PAPER[2]], 3); fill(b + 2, 22, b + 21, 44, GRN, 2.1)       # 筆記本：線圈、插一支鉛筆
for x in range(b + 4, b + 20, 3):
    for y in range(17, 24): put(x, y, (0xc9, 0xc4, 0xcc) if y < 21 else (0x6b, 0x60, 0x74))
fill(b + 6, 28, b + 17, 35, [PAPER[1]] * 3 + [PAPER[2]] * 2, 3)
for k in range(17): put(b + 19 + k // 9, 14 + k, GOLD[1] if k > 3 else PAPER[2] if k else K0)
outline(b, b + 24); b += 24
fill(b + 2, 20, b + 22, 25, [PAPER[0]] * 2 + [PAPER[1]] * 2 + [PAPER[2]], 3); fill(b + 2, 24, b + 22, 44, RED_, 2.1)      # 電話簿：右邊有索引
for k in range(4):
    for y in range(26 + k * 4, 29 + k * 4):
        for x in range(b + 19, b + 23): put(x, y, PAPER[2] if k % 2 else GOLD[1])
for x in range(b + 7, b + 15):  # 封面的聽筒
    put(x, 31, PAPER[2])
    if x < b + 9 or x > b + 12: put(x, 32, PAPER[2]); put(x, 33, PAPER[2])
outline(b, b + 24)
im.save(A / 'bag.png')
