"""把 GPT 畫的圖切成遊戲用的大小，放進 pc/art/。原圖在專案檔案 gpt-art/，用法：python3 pc/mkgpt.py <原圖資料夾>
錢包、筆記本、電話簿去掉綠底；門把會動的門板挖掉，另外存一張；小按鈕的「半開、全開」排成一條。"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
S, A = Path(sys.argv[1]), Path(__file__).parent / 'art'
def load(n): return Image.open(S / (n + '.png')).convert('RGB')
def key(im):  # 綠底變透明，邊緣沾到的綠色一起去掉
    a = np.asarray(im).astype(int); g = a[..., 1] - np.maximum(a[..., 0], a[..., 2])
    return Image.fromarray(np.dstack([a, np.where(g > 70, 0, 255)]).astype(np.uint8), 'RGBA')
def cells(im, w, h):  # 每一大格取中間那一點
    a = np.asarray(im); H, W = a.shape[:2]
    y = ((np.arange(h) + .5) * H / h).astype(int); x = ((np.arange(w) + .5) * W / w).astype(int)
    return Image.fromarray(a[y][:, x])
def save(im, n, c=32):
    q = im.quantize(c, method=Image.Quantize.FASTOCTREE, dither=0) if im.mode == 'RGBA' else im.quantize(c, dither=0)
    q.save(A / (n + '.png'), optimize=True); print(n, im.size, (A / (n + '.png')).stat().st_size)

# 門：480×270，跟桌面同一種大小的格子。門板 (84, 30) 到 (206, 232)
d = load('門').resize((480, 270), Image.BOX)
L, T, R, B = 84, 30, 206, 232
save(d.crop((L, T, R, B)), 'leaf')
for n, (y, a, b) in enumerate([(66, 8, 28), (67, 8, 28), (73, 4, 32), (77, 4, 30), (81, 4, 33), (85, 4, 26), (92, 4, 31), (96, 4, 20)]):  # 公告上潦草的字
    for x in range(230 + a, 230 + b):
        if (x * 7 + n * 5) % 11 > 1: d.putpixel((x, y), (92, 48, 40) if n > 1 else (52, 24, 32))
r = d.convert('RGBA'); r.paste((0, 0, 0, 0), (L, T, R, B)); save(r, 'room')
# 打開以後的大圖
save(cells(key(load('皮夾_直式照片').crop((47, 170, 1489, 855))), 240, 114), 'wallet')
save(cells(key(load('筆記本').crop((48, 22, 1486, 998))), 360, 244), 'notebk', 24)
save(cells(key(load('電話簿').crop((64, 45, 1472, 985))), 352, 235), 'telbk', 24)
save(cells(load('合照').convert('L').convert('RGB'), 256, 384), 'us', 8)
# 小按鈕：半開、全開。每格 36×44，底部對齊，照原本縮圖的大小
s = key(load('三個小按鈕')); W = Image.new('RGBA', (36 * 6, 44))
for j in range(3):
    for i in (1, 2):
        c = s.crop((i * 512, j * 341, i * 512 + 512, j * 341 + 341)); c = c.crop(c.getchannel('A').getbbox())
        k = cells(c, round(c.width / 9.3), round(c.height / 9.3)); W.paste(k, ((j * 2 + i - 1) * 36 + (36 - k.width) // 2, 44 - k.height), k)
save(W, 'open3', 48)
