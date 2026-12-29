"""貓咪結局的反派貓：把 GPT 畫的四格（反派貓_四格_v2.png，綠底）去背、轉灰階、縮小，寫進 index.html 的 VCI 那一行。
顏色和網點由遊戲的 ink 上。用法：python3 pc/mkvcat.py <反派貓_四格_v2.png>"""
import base64, io, re, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
im = Image.open(sys.argv[1]).convert('RGB'); D = ImageDraw.Draw(im)
# 鼻子底下那塊黑：照本尊留一小顆斑，下面改成閉著的嘴，不然縮小會像張著嘴
for ox, oy in ((0, 0), (886, 0)):
    D.polygon([(x + ox, y + oy) for x, y in ((435, 169), (461, 169), (457, 186), (447, 200), (440, 207), (435, 200))], (233, 221, 214))
    D.ellipse((439 + ox, 169, 455 + ox, 182), (14, 10, 10))
    D.line([(446 + ox, 181), (445 + ox, 189)], (40, 30, 30), 4)
    D.line([(431 + ox, 193), (438 + ox, 195), (445 + ox, 189), (453 + ox, 197), (462 + ox, 197)], (40, 30, 30), 4)
a = np.asarray(im).astype(float); R, G, B = a[..., 0], a[..., 1], a[..., 2]
al = 1 - ((G - np.maximum(R, B) - 30) / 90).clip(0, 1)          # 綠得越多越透明
g = np.minimum(G, np.maximum(R, B) + 14)
l = R * .299 + g * .587 + B * .114
v = np.interp(l, (0, 24, 44, 75, 125, 170, 215, 255), (4, 8, 64, 88, 138, 178, 238, 252))
pink = (R - np.maximum(g, B) > 45) & (R > 150); pink = np.asarray(Image.fromarray((pink * 255).astype('u1')).filter(ImageFilter.MaxFilter(3))) > 0; v = np.where(pink & (al > .9), 152, v)      # 肉墊、鼻子、舌頭：四色盤的第三色，在紫紅盤裡就是粉紅
eye = (np.minimum(R, g) - B > 60) & (g > 110); v = np.where(eye, 236, v)
H = 190; out = []
for bx in ((0, 0, 887, 445), (887, 0, 1774, 445), (0, 445, 887, 887), (887, 445, 1774, 887)):
    x0, y0, x1, y1 = bx; A = al[y0:y1, x0:x1]; V = v[y0:y1, x0:x1]
    ys, xs = np.where(A > .5); A = A[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; V = V[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    k = H / 435; sz = (round(A.shape[1] * k), round(A.shape[0] * k))              # 四格同一個比例
    pa = np.asarray(Image.fromarray((V * A).astype('f4')).resize(sz, Image.BOX)); aa = np.asarray(Image.fromarray(A.astype('f4')).resize(sz, Image.BOX))
    o = np.dstack([(pa / np.maximum(aa, 1e-3)).clip(0, 255)] * 3 + [aa * 255]).astype('u1')
    b = io.BytesIO(); Image.fromarray(o, 'RGBA').save(b, 'WEBP', quality=88, method=6); out.append(b.getvalue()); print(sz, len(out[-1]))
F = Path(__file__).parent.parent / 'index.html'; s = F.read_text(encoding='utf8')
ln = 'const VCI=[' + ','.join("im0('data:image/webp;base64," + base64.b64encode(b).decode() + "')" for b in out) + '];'
s, n = re.subn(r'^const VCI=\[.*\];$', lambda _: ln, s, flags=re.M)
if not n: s = s.replace('\n// 熱血肉球砲版：', '\n// 反派貓：0 按著章、1 舉起章、2 炸毛、3 翻肚。由 pc/mkvcat.py 產生\n' + ln + '\n// 熱血肉球砲版：', 1)
F.write_text(s, encoding='utf8')
