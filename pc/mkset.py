#!/usr/bin/env python3
"""畫 pc/art/set.png：牆、長層板和上面的雜物、電線、桌面、電視的頂面、墊高的台子、兩個抽屜和影子。480×270，一格 = 畫面 2px。
整張桌子用同一個角度：從前上方斜著看，沒有消失點。所以平放的紙照原樣，立著的東西看得到頂面和正面，影子都往下、往右。
台子是方正的木箱，跟桌子平行。只有電視在台子上往右轉一點，螢幕朝著坐在中間的人：先照正的畫，再每一直排往上推，跟 CSS 的 skewY 同一個角度。"""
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

def tone(x, y, v):  # v 0 到 4，中間用網點
    v += (BY[(y & 3) * 4 + (x & 3)] - 7.5) / 16
    px[x, y] = P[max(0, min(4, round(v)))] + (255,)

def shade(x, y, k):  # 影子：k 越大越濃，只鋪網點
    if 0 <= x < 480 and 0 <= y < 270 and not px[x, y][3] and BY[(y & 3) * 4 + (x & 3)] < k * 16:
        px[x, y] = (0x0a, 0x05, 0x0c, 255)

L, R, T, F, B = 1, 124, 76, 111, 152  # 台子：方正的木箱，左、右、後緣、前緣、落地。跟桌子平行，不斜
base = lambda x: 106 - x * .1051      # 電視底邊在台子上的位置
for y in range(T, F):
    n = (y - T) // 12
    for x in range(L, R):
        v = 2.35 + (rn(y * 3 + (x + n * 37) // 23) - .5) * .5 + .35 * (y - T) / (F - T)
        if (y - T) % 12 == 0: v = .9
        if x in (L, R - 1): v = 3.4
        d = y - base(x) if x < 119 else (x - 118) * 1.4      # 電視在台子上的影子
        if d > 0: v -= max(0, 1.8 - d * .3)
        tone(x, y, v)
for x in range(L, R):  # 前緣亮邊、正面；兩側和底下留一圈框，看得出是一個箱子
    tone(x, F, 4); tone(x, F + 1, 3)
    for y in range(F + 2, B):
        v = .8 + (rn(y * 5 + x // 19) - .5) * .4
        if x == L: v = 2.4
        elif x < L + 4 or x >= R - 4 or y >= B - 4: v = 1.7 + (rn(y // 7 + x) - .5) * .3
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
drawer(6, 119, F + 4, F + 20, 3)
drawer(6, 119, F + 21, B - 5)
for x, h in ((16, 3), (32, 4), (48, 2), (52, 2)):  # 上面那個沒關好，夾著一疊紙
    for u in range(x, x + 24 if x < 50 else x + 8):
        for y in range(F + 7 - h, F + 7):
            if u % 11 or y > F + 4: px[u, y] = ((0xec, 0xdf, 0xc2) if y > F + 7 - h else (0xc9, 0xb4, 0x8c)) + (255,)
for x in range(103, 108):  # 鎖孔
    for y in range(F + 23, F + 28):
        if (x - 105) ** 2 + (y - F - 25) ** 2 < 7: px[x, y] = (P[4] if (x, y) != (105, F + 25) and (x, y) != (105, F + 26) else P[0]) + (255,)
for y in range(T + 14, B + 9):  # 台子落在桌上的影子
    for x in range(L + 5, R + 9):
        if x >= R or y >= B: shade(x, y, .95 - (max(x - R, 0) + max(y - B, 0)) * .09)
stand = im
im = Image.new('RGBA', (480, 270)); px = im.load()
# 電視的頂面和左側面：機身往左後方退。正面由遊戲畫，左上角在 (13, 40)，寬 106、高 66
X0, Y0, W, H, DX, DY = 13, 40, 106, 66, 9, 15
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
tv = Image.new('RGBA', im.size)
for x in range(480):  # 只有電視斜 6 度，轉向坐著的人；台子是正的
    tv.paste(im.crop((x, 0, x + 1, 270)), (x, -round(x * .1051)))
rig = Image.alpha_composite(stand, tv)

# ── 牆、層板、桌面 ──
im = Image.new('RGBA', (480, 270)); px = im.load()
P = [(0x14, 0x0a, 0x16), (0x24, 0x13, 0x24), (0x34, 0x1e, 0x31)]
P2 = [(0x16, 0x0b, 0x12), (0x30, 0x18, 0x1c), (0x4a, 0x26, 0x22), (0x6e, 0x3c, 0x2a), (0xc0, 0x78, 0x42)]
SB, ST, SE, SF = 46, 56, 58, 64      # 層板：後緣、前緣、前緣亮邊下、正面下
WALL, EDGE = 64, 266                 # 桌面從哪裡開始、桌子前緣
for y in range(WALL + 1):
    for x in range(480): tone(x, y, .75 + (rn(y // 3 + x // 40) - .5) * .25 - max(0, (x - 380) / 260))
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
# 電線：電話接到牆上的接線盒；收音機和電視的插頭都插在插座上，電視那條垂得比較低
cord([(118, 37), (150, 49), (215, 41), (262, 44), (300, 41), (322, 40), (331, 31)], (0x7a, 0x55, 0x48))
cord([(216, 52), (226, 54), (233, 50), (226, 46), (223, 40), (229, 34), (229, 27)], (0xd0, 0x98, 0x5c))
cord([(392, 49), (380, 53), (366, 50), (352, 53), (344, 45), (339, 31)], (0x8a, 0x5e, 0x45))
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
