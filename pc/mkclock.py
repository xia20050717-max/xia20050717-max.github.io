"""打卡鐘那面牆，480×270，畫好存成 pc/art/clock.png。用法：python3 pc/mkclock.py
牆、木頭、黃銅的顏色跟桌面、門口、電話同一組；指針、燈、玩家那張卡由 pc/punch.js 畫。"""
from pathlib import Path
import numpy as np
from PIL import Image
H, W = 270, 480
y, x = np.mgrid[0:H, 0:W].astype(float)
B4 = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]])
D = B4[y.astype(int) % 4, x.astype(int) % 4] / 16 - .47
WALL = [(24, 10, 26), (36, 19, 36), (53, 29, 45), (74, 42, 46), (104, 60, 48)]
WOOD = [(29, 11, 28), (49, 22, 34), (77, 37, 39), (108, 54, 45), (138, 71, 51), (176, 100, 60), (212, 156, 98)]
BRASS = [(42, 20, 24), (88, 46, 32), (140, 84, 40), (192, 134, 58), (232, 190, 104), (250, 230, 170)]
PAPER = [(120, 84, 66), (184, 150, 112), (222, 196, 150), (243, 226, 190), (252, 240, 212)]
a = np.zeros((H, W, 3), int)
def put(m, v, ramp):
    q = np.clip(np.floor(v + D + .5), 0, len(ramp) - 1).astype(int); a[m] = np.array(ramp)[q][m]
def box(l, t, r, b): return (x >= l) & (x < r) & (y >= t) & (y < b)
def flat(m, c): a[m] = c
lamp = np.exp(-(((x - 150) / 120) ** 2 + ((y - 30) / 130) ** 2))
# 牆板
bd = (x - 20) % 38; g = np.sin(x * .9 + np.sin(y * .05 + (x - 20) // 38) * 2.2) * .13
v = 1.15 + 2.3 * lamp - .5 * y / H + .35 * np.exp(-((x - 360) / 150) ** 2) + g
put(x >= 0, np.where(bd == 0, v - 1, np.where(bd == 1, v + .45, v)), WALL)
def shadow(m, dx, dy):
    s = np.roll(m, (dy, dx), (0, 1)) & ~m; a[s & ((x + y) % 2 == 0)] = WALL[0]
grain = lambda k: np.sin(y * .7 + np.sin(x * .06 + k) * 3) * .22
def wood(l, t, r, b, v, e=2):  # 一塊木頭：上、左亮邊，下、右暗邊
    m = box(l, t, r, b); put(m, v + 1.1 * lamp + grain(l), WOOD)
    put(box(l, t, r, t + 1), np.full((H, W), v + 2.4), WOOD); put(box(l, t, l + 1, b), np.full((H, W), v + 1.5), WOOD)
    flat(box(l, b - e, r, b) | box(r - e, t, r, b), WOOD[1]); return m
# 卡片架：三排十四列，剛好四十二格
R = box(6, 22, 80, 248); shadow(R, 5, 5); wood(6, 22, 80, 248, 2.0)
rng = np.random.default_rng(42)
for j in range(14):
    for i in range(3):
        l, t = 11 + i * 22, 27 + j * 15.5; t = int(t)
        flat(box(l, t, l + 20, t + 14), WOOD[0])
        if (i, j) != (1, 8):  # 這格是玩家的，由遊戲畫
            h = int(rng.integers(0, 3)); s = int(rng.integers(0, 2)); put(box(l + 2 + s, t + 1 + h, l + 17 + s, t + 9), 1.9 + .8 * lamp + rng.random() * .5, PAPER)
            flat(box(l + 4 + s, t + 3 + h, l + 13 + s, t + 4 + h), (120, 84, 66))
        put(box(l, t + 8, l + 20, t + 14), 2.4 + 1.2 * lamp, WOOD); flat(box(l, t + 8, l + 20, t + 9), WOOD[5])
# 鐘：木殼
C = box(92, 20, 208, 238) | box(86, 12, 214, 22) | box(88, 236, 212, 246); shadow(C, 7, 7)
wood(92, 20, 208, 238, 2.3); wood(86, 12, 214, 22, 3.0); wood(88, 236, 212, 246, 2.6)
wood(98, 28, 202, 124, 1.7); r = np.hypot(x + .5 - 150, y + .5 - 76)
flat(r < 45, WOOD[0]); lt = -((x - 150) + (y - 76)) / 45
put(r < 44, 2.7 + lt * 1.2, BRASS); flat((r < 39.5), BRASS[0]); put(r < 38.5, 3.1 + lt * .5, PAPER)
for i in range(60):
    t = i * np.pi / 30; k = i % 5 == 0; q = i % 15 == 0
    for d in np.arange(30 if q else 32 if k else 35, 36, .5):
        X, Y = 150 + np.sin(t) * d, 76 - np.cos(t) * d
        if k or d > 34.5: flat(np.hypot(x + .5 - X, y + .5 - Y) < (1.3 if q else .8 if k else .55), (44, 22, 28))
# 插卡口：黃銅面板，上面一條黑縫
wood(98, 130, 202, 230, 1.5); m = box(106, 146, 194, 200); flat(box(105, 145, 195, 201), WOOD[0]); put(m, 2.5 - (x - 150) / 60 - (y - 170) / 70, BRASS)
flat(box(106, 146, 194, 147), BRASS[5]); flat(box(114, 152, 186, 160), WOOD[0]); flat(box(114, 160, 186, 161), BRASS[5])
flat(box(120, 172, 168, 190), BRASS[0]); put(box(121, 173, 167, 189), np.full((H, W), 1.4), BRASS)
for i in range(4): flat(box(125, 176 + i * 3, 163, 177 + i * 3), BRASS[0])
for X, Y in ((109, 149), (190, 149), (109, 196), (190, 196)): flat(box(X, Y, X + 2, Y + 2), BRASS[0])
# 下面的抽屜和鑰匙孔
wood(108, 206, 192, 226, 2.2); flat(np.hypot(x - 150, y - 216) < 3, BRASS[3]); flat(box(149, 215, 151, 219), BRASS[0])
Image.fromarray(a.astype(np.uint8)).quantize(32, dither=0).save(Path(__file__).parent / 'art' / 'clock.png', optimize=True)
