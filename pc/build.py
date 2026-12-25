#!/usr/bin/env python3
"""把 index.html（唯一的遊戲本體）做成後台版：電腦是橫版，手機還是直版，都多一個測試面板。
用法：python3 pc/build.py 輸出.html
遊戲內容、文字、規則一律改 index.html；這裡只放橫版排版、面板和兩者的接點。"""
import base64, re, sys
from pathlib import Path
D = Path(__file__).parent
s = (D.parent / 'index.html').read_text(encoding='utf8')

def sub(a, b, n=1):
    global s
    if s.count(a) != n:
        sys.exit(f'接點對不上（找到 {s.count(a)} 個）：{a[:80]}')
    s = s.replace(a, b)

art = {p.stem: 'data:image/png;base64,' + base64.b64encode(p.read_bytes()).decode() for p in (D / 'art').glob('*.png')}
css = re.sub(r'%(\w+)%', lambda m: art[m[1]], (D / 'land.css').read_text(encoding='utf8'))

# ── 後台版自己的存檔，不和正式版混在一起 ──
for k in ('run', 'pf', 'loop'):
    s = s.replace(f"'fog-{k}'", f"'fogb-{k}'")

# ── 頁首：不當成手機程式安裝 ──
s = re.sub(r'<link rel="(manifest|apple-touch-icon|icon)"[^>]*>\n|<meta name="(apple-)?mobile[^>]*>\n|<meta name="apple-mobile[^>]*>\n', '', s)
sub('<title>今晚沒有壞消息</title>', '<title>今晚沒有壞消息（後台）</title>')

pre = '''<script>var LS=document.documentElement.classList.contains('ls'),LSA=%s;
if(LS){Object.defineProperty(window,'innerWidth',{get:()=>960});Object.defineProperty(window,'innerHeight',{get:()=>540})}</script>
''' % ('{' + ','.join(f'{k}:"{v}"' for k, v in art.items() if k[:2] in ('bk', 'be', 'bp')) + '}')
sub('<style>\n:root{', pre + '<style>\n:root{') if s.count('<style>\n:root{') == 1 else sub('</title>', '</title>\n' + pre)
sub('</head>', '<style>\n' + (D / 'panel.css').read_text(encoding='utf8') + '</style>\n<style id="lscss">\n' + css + '</style>\n</head>')

# ── 橫版接點 ──
sub("$('game').append(wB)", "(LS?$('up'):$('game')).append(wB)")
sub("const[y,h,x]=wTop(),w=Math.max(30,x-3)", "const[y,h,x]=LS?[52,329]:wTop(),w=LS?161:Math.max(30,x-3)")
sub("const k=.72,W=", "const k=LS?.5:.72,W=")
sub('<div class="sc dk">${desk()}</div>', '<div class="sc ${LS?\'a4\':\'dk\'}">${LS?form():desk()}</div>')
sub("read(q('.fm').classList.contains('t2'))", "read(LS?!!e.target.closest('.l2'):q('.fm').classList.contains('t2'))")
sub("""[data-k="${k}"],#tv [data-k="${k}"]`""", """[data-k="${k}"],#tv [data-k="${k}"],#mm [data-k="${k}"]`""")
sub("ghost.src=ART[i].top", "ghost.src=LS?LSA[i+'_gh']:ART[i].top")
sub("m.src=ART[i][w]", "m.src=LS?LSA[i+'_top']:ART[i][w]")
sub("place=(x,y)=>{", "place=(x,y)=>{if(LS){P.ghost.style.left=x+P.off.x+'px';P.ghost.style.top=y+P.off.y-48+'px';return}")
sub("done=1;op=0;cur='';cls();setTimeout(()=>$('rlr').className='',200)", "if(LS)LSP.pile(fo);done=1;op=0;cur='';cls();setTimeout(()=>$('rlr').className='',200)")
sub("await an(q('.C'),ry(-90,0),150,4);$('pile').className='';await wait(190);", "if(LS)LSP.seal(q('.C'),c);await an(q('.C'),ry(-90,0),LS?300:150,4);$('pile').className='';await wait(LS?700:190);")
sub("/*ADMIN*/", (D / 'panel.js').read_text(encoding='utf8'))
i = s.rindex('hot?.ready?hot.ready')
s = s[:i] + (D / 'land.js').read_text(encoding='utf8') + '\n' + s[i:]
for a, b in __import__('json').loads((D / 'hooks.json').read_text(encoding='utf8')):
    sub(a, b)

if '--game' in sys.argv:            # 只要遊戲那一頁（測試用）
    s = s.replace('<html lang="zh-Hant">', '<html lang="zh-Hant" class="ls">')
    Path(sys.argv[1]).write_text(s, encoding='utf8'); sys.exit()
# ── 外框：電腦上把 960×540 的畫面放大到整個視窗；手機直接用直版 ──
w = (D / 'frame.html').read_text(encoding='utf8')
Path(sys.argv[1]).write_text(w.replace('%GAME%', s.replace('</script', '<\\/script').replace('<!--', '<\\!--')), encoding='utf8')
