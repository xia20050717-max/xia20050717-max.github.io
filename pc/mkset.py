#!/usr/bin/env python3
"""畫 pc/art/set.png：電視的頂面、墊高的台子、兩個抽屜和影子。480×270，一格 = 畫面 2px。
整張桌子用同一個角度：從前上方斜著看，沒有消失點。所以平放的紙照原樣，立著的東西看得到頂面和正面，影子都往下、往右。
電視和台子一起往右轉一點，螢幕朝著坐在中間的人：先照正的畫，最後每一直排往上推，跟 CSS 的 skewY 同一個角度。"""
import warnings
from pathlib import Path
from PIL import Image
warnings.simplefilter('ignore')
A = Path(__file__).parent / 'art'
up = Image.open(A / 'up.png').convert('RGBA')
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

L, R, T, F, B = 0, 168, 40, 184, 208  # 台子：左、右、後緣、前緣、落地
for y in range(T, F):
    n = (y - T) // 13
    for x in range(L, R):
        g = (rn(y * 3 + (x + n * 37) // 23) - .5) * .5
        v = 2.35 + g + .35 * (y - T) / (F - T)
        if (y - T) % 13 == 0: v = .8
        if x == R - 1: v = 3.4
        if y > 155: v -= max(0, 1.7 - (y - 156) * .22)        # 電視在台子上的影子
        elif x > 162: v -= max(0, 1.5 - (x - 163) * .3)
        tone(x, y, v)
for x in range(L, R):  # 前緣亮邊、正面
    tone(x, F, 4); tone(x, F + 1, 3)
    for y in range(F + 2, B): tone(x, y, .75 + (rn(y * 5 + x // 19) - .5) * .4)
im.paste(up.crop((136, 223, 238, 246)), (14, F + 1))
im.paste(up.crop((290, 224, 342, 246)), (115, F + 2))
# 電視的頂面和左側面：機身往左後方退。正面由遊戲畫，左上角在 (15, 58)，寬 148、高 98
X0, Y0, W, H, DX, DY = 15, 58, 148, 98, 11, 20
for k in range(DY + 1):  # 頂面：一排一排往後退
    y, o = Y0 - k, round(DX * k / DY)
    for x in range(X0 - o, X0 + W - o):
        u = x - X0 + o
        v = 2.0 + (rn(k * 7 + u // 31) - .5) * .6 - k * .03
        if k == DY or u == 0: v = 3.2
        if u == W - 1: v = .8
        if k < 2: v = 4 - k
        if 9 <= k <= 14 and 46 <= u <= 94 and u % 4 < 2: v = .2
        tone(x, y, v)
        if 104 <= u < 128 and 5 <= k <= 16:  # 節目表折起來壓在電視上
            px[x, y] = P[0] + (255,) if k == 5 else ((0xec, 0xdf, 0xc2) if k % 4 or u < 107 or u > 124 else (0x8d, 0x7a, 0x5c)) + (255,)
for o in range(1, DX + 1):  # 左側面：背光，留三道散熱縫
    x, d = X0 - o, round(DY * o / DX)
    for y in range(Y0 - d + 1, Y0 + H - d):
        v = 1.0 - o * .03 + (rn(y // 9 + 5) - .5) * .3
        if o == DX: v = 1.9
        if 3 <= o <= 8 and 40 <= y - Y0 + d <= 64 and (y + d) % 6 < 2: v = 0
        tone(x, y, v)
for y in range(T, B + 9):  # 整組落在桌上的影子
    for x in range(L, R + 9):
        d = max(x - R, 0) + max(y - B, 0)
        if (x >= R or y >= B) and x > L + 4 and y > T + 6: shade(x, y, .95 - d * .09)
out = Image.new('RGBA', im.size)
for x in range(480):  # 斜 6 度
    out.paste(im.crop((x, 0, x + 1, 270)), (x, -round(x * .1051)))
out.save(A / 'set.png')
