#!/usr/bin/env python3
"""把 index.html（唯一的遊戲本體）做成電腦橫版（手機直拿還是直版）。
用法：python3 pc/build.py 輸出.html          後台版，多一個測試面板
      python3 pc/build.py 輸出.html --play   正式版，給玩家玩，沒有測試面板
遊戲內容、文字、規則一律改 index.html；這裡只放橫版排版、面板和兩者的接點。"""
import base64, re, sys
from pathlib import Path
D = Path(__file__).parent
PLAY = '--play' in sys.argv
s = (D.parent / 'index.html').read_text(encoding='utf8')

def sub(a, b, n=1):
    global s
    if s.count(a) != n:
        sys.exit(f'接點對不上（找到 {s.count(a)} 個）：{a[:80]}')
    s = s.replace(a, b)

art = {p.stem: 'data:image/png;base64,' + base64.b64encode(p.read_bytes()).decode() for p in (D / 'art').glob('*.png')}
art |= {p.stem: 'data:image/webp;base64,' + base64.b64encode(p.read_bytes()).decode() for p in (D / 'art').glob('*.webp') if not p.stem.startswith('day')}
art['mem'] = 'data:font/woff2;base64,' + base64.b64encode((D / 'art/mem.woff2').read_bytes()).decode()
day = '{' + ','.join(f'{p.stem[3:]}:"data:image/webp;base64,' + base64.b64encode(p.read_bytes()).decode() + '"' for p in sorted((D / 'art').glob('day*.webp'))) + '}'
dz = {k: v for k, v in __import__('json').loads((D / 'art/dz.json').read_text()).items()}
css = re.sub(r'%(\w+)%', lambda m: art[m[1]], (D / 'land.css').read_text(encoding='utf8') + (D / 'shop.css').read_text(encoding='utf8') + (D / 'mem.css').read_text(encoding='utf8') + (D / 'day.css').read_text(encoding='utf8')) + (D / 'set.css').read_text(encoding='utf8') + '#dyv{' + ''.join(f'--{k}:url({art["dz_" + k]});' for k in dz) + '}'

# ── 後台版自己的存檔，不和正式版混在一起 ──
if not PLAY:
    for k in ('run', 'pf', 'loop', 'mem'):
        s = s.replace(f"'fog-{k}'", f"'fogb-{k}'")

# ── 頁首：不當成手機程式安裝 ──
s = re.sub(r'<link rel="(manifest|apple-touch-icon|icon)"[^>]*>\n|<meta name="(apple-)?mobile[^>]*>\n|<meta name="apple-mobile[^>]*>\n', '', s)
if not PLAY:
    sub('<title>今晚沒有壞消息</title>', '<title>今晚沒有壞消息（後台）</title>')

pre = '''<script>var LS=document.documentElement.classList.contains('ls'),LSA=%s;
if(LS){Object.defineProperty(window,'innerWidth',{get:()=>960});Object.defineProperty(window,'innerHeight',{get:()=>540})}</script>
''' % ('{' + ','.join(f'{k}:"{v}"' for k, v in art.items() if k[:2] in ('bk', 'be', 'bp')) + '}')
sub('<style>\n:root{', pre + '<style>\n:root{') if s.count('<style>\n:root{') == 1 else sub('</title>', '</title>\n' + pre)
sub('</head>', ('' if PLAY else '<style>\n' + (D / 'panel.css').read_text(encoding='utf8') + '</style>\n') + '<style id="lscss">\n' + css + '</style>\n</head>')

# ── 橫版接點 ──
sub("$('game').append(wB)", "(LS?$('up'):$('game')).append(wB)")
sub("const[y,h,x]=wTop(),w=Math.max(30,x-3)", "const[y,h,x]=LS?[52,329]:wTop(),w=LS?161:Math.max(30,x-3)")
sub("const k=.72,W=", "const k=LS?.5:.72,W=")
sub('<div class="sc dk">${desk()}</div>', '<div class="sc ${LS?\'a4\':\'dk\'}">${LS?form():desk()}</div>')
# 附的信件、名單：用迴紋針夾在稿子上
sub(" q('.ftb').textContent=S.rv?", " if(LS)LSP.letter(q('.l2'),q('.fm'));q('.ftb').textContent=S.rv?")
sub("const L=lt(c)||c.id=='list';sheet(", "const L=!LS&&(lt(c)||c.id=='list');sheet(")
# 附在稿子上的信：用迴紋針夾著，點信、點迴紋針都會翻面
sub("q('.L').onclick=e=>{if(e.target.closest('.ear')){", "q('.L').onclick=e=>{if(e.target.closest('.ear')||LS&&e.target.closest('.l2')&&!e.target.closest('.zm')){")
# 不是新聞的事：耳機、便箋、紙條、帶子，不用審稿的方式出現
sub("stake();tuX=0;tuLoop();", "stake();if(LS)LSP.ev(c);tuX=0;tuLoop();")
sub("if(busy||S.ph!='card')return;const c=nowc(),x=X[c.id];if(k=='e'", "if(busy||S.ph!='card')return;if(LS&&$('evo')&&k!='x')return $('evo').click();const c=nowc(),x=X[c.id];if(k=='e'")
sub("if(c.id=='boss'&&k!='x')return;", "if((c.id=='boss'||LS&&/^(mic|nine)$/.test(c.id))&&k!='x')return;")
sub("""[data-k="${k}"],#tv [data-k="${k}"]`""", """[data-k="${k}"],#tv [data-k="${k}"]`""")
sub("ghost.src=ART[i].top", "ghost.src=LS?LSA[i+'_gh']:ART[i].top")
sub("m.src=ART[i][w]", "m.src=LS?LSA[i+'_top']:ART[i][w]")
sub("place=(x,y)=>{", "place=(x,y)=>{if(LS){P.ghost.style.left=x+P.off.x+'px';P.ghost.style.top=y+P.off.y-48+'px';return}")
sub("done=1;op=0;cur='';cls();setTimeout(()=>$('rlr').className='',200)", "if(LS)LSP.pile(fo);done=1;op=0;cur='';cls();setTimeout(()=>$('rlr').className='',200)")
sub("await an(q('.C'),ry(-90,0),150,4);$('pile').className='';await wait(190);", "await an(q('.C'),ry(-90,0),LS?300:150,4);$('pile').className='';await wait(LS?420:190);")
# 電視：木殼以外的四個角和腳邊不塗黑
sub("if(a**5+b**5>=.97)return false;", "if(LS&&(y<8&&(x<16-1.33*y||x>=224+1.33*y)||y>=H-4&&!(x>=14&&x<40||x>=200&&x<226)))return false;if(a**5+b**5>=.97)return false;")
# 鑰匙放平在台子上，不掛在正中間
sub(" r(120,Y+3,2,3,200);if(S.f.key!='gone'){c(121", " if(LS){if(S.f.key!='gone'){p(8,120,Y-1,135,Y-1,135,Y+2,121,Y+2);for(const[o,v]of[[1,8],[0,235]]){c(123.5,Y-2+o,3.6,2.4,v);r(126,Y-3+o,9,2,v);r(130,Y-1+o,1.6,2,v);r(133,Y-1+o,1.6,2,v)}c(123.5,Y-2,1.5,1,30)}}else{r(120,Y+3,2,3,200)}if(!LS&&S.f.key!='gone'){c(121")
# 轉頭：窗戶、桌子、門口接成一圈，見 land.js 的 spin
sub("function pan(to,done){const B", "function pan(to,done){if(LS){const B=document.body,U=$('turn');U.classList.remove('up','ta','pk');B.classList.add('pan');return LSP.spin(1,to,U,()=>{B.classList.remove('pan');B.classList.toggle('turn',!!to);if(to)U.classList.add('up');done()})}const B")
sub(" lastF=-1e4;set(to?0:1);const go=n=>", " lastF=-1e4;if(LS){set(1);WL.style.transform='';return LSP.spin(-1,to,D,()=>{B.classList.remove('panl');PB.style.opacity='';done()})}set(to?0:1);const go=n=>")
# 貓眼：從門板推進去，看完退回門前
sub("$('pk').onclick=()=>cut(()=>{", "$('pk').onclick=()=>(LS?LSP.peek:cut)(()=>{")
sub("'<h2>貓眼</h2><p id=\"tk\"></p><button id=\"op\">開門</button>'", "'<h2>貓眼</h2><p id=\"tk\"></p>'+(LS?'<button id=\"ub\">退後一步</button>':'<button id=\"op\">開門</button>')")
sub("$('op').onclick=()=>cut(open,170)}", "if(LS)$('ub').onclick=()=>LSP.unpeek(atDoor);else $('op').onclick=()=>cut(open,170)}")
# 門上的貓眼和門把直接點，沒有按鈕；沒有人來的時候也可以走過去看
sub("function peek(t){const w=VIS[S.n].who,", "function peek(t){const w=LS&&S.ph!='visit'?'idle':VIS[S.n].who,")
sub(" if(w=='none'){const a=t%7;", " if(w=='idle');else if(w=='none'){const a=t%7;")
# 門口那面牆換成 GPT 畫的圖，見 land.js 的 room
sub("burst>n?260:22)}\nlet burst=0", "burst>n?260:22);if(LS)LSP.room(still?3:(n-t0)/1000+1)}\nlet burst=0")
# 層板的畫布跟整個畫面一樣寬
sub("oc.width=360;oc.height=720;", "oc.width=480;oc.height=720;")
# 長層板上的東西自己排：擺得亂一點，不照儀表台那一排
sub("function ledge(){const cv=$('lg');if(!DK.ok)return;", "function ledge(){const cv=$('lg');if(!DK.ok)return;if(LS)return LSP.ledge(cv);")
# 電視斜著放：機殼照沒斜的尺寸畫，斜的部分交給 CSS
sub("function tvArt(){const cv=$('box'),T=$('tv').getBoundingClientRect(),G=$('glass').getBoundingClientRect(),K=", "function tvArt(){const cv=$('box'),[T,G]=['tv','glass'].map((i,n)=>{const e=$(i);if(!LS)return e.getBoundingClientRect();const l=n?e.offsetLeft:0,t=n?e.offsetTop:0,w=e.offsetWidth,h=e.offsetHeight;return{left:l,top:t,x:l,y:t,width:w,height:h,right:l+w,bottom:t+h}}),K=")
# 橫版的貓眼用自己的鏡片
sub("/*PEEK*/", "if(LS)return LSP.lens(w,t);")
# 換頁：舊的那頁直接淡成新的，中間不全黑
sub("/*CUT*/", "if(LS&&LSP.fade(()=>{cs=2;try{while(cq.length)cq.shift()()}finally{$('page').inert=false}},()=>cs=0))return;")
# 教學放在左邊固定的一欄
sub("B.hidden=true;$('desk').append(B);", "B.hidden=true;(LS?$('game'):$('desk')).append(B);")
sub("const tuNb=(h,k)=>{", "const tuNb=(h,k)=>{if(LS)h=0;")
# 傳真：紙一有聲音就看得到，聲音晚多少（藍牙耳機）畫面就跟著晚多少
sub("let h=0,n=0;\n const fin=", "const lag=LS&&ac?Math.min(400,1e3*(ac.outputLatency||ac.baseLatency||0)):0;let h=LS?38:0,n=0;if(LS)for(const a of[0,.17,.34,.5,.67,.84,1.05,1.45,1.75])setTimeout(()=>F.hidden||faxArt(a*100|0),a*1e3+lag);\n const fin=")
sub("h+=n%9==0?0:H>240?17:10;faxArt(n);if(n%9)hiss(.07,.2,n%2?2300:1700,0,'bandpass');else tone(70,.09,.2,'sine',50);P.style.height=Math.min(h,mx)+'px';P.firstElementChild.style.translate=`${n%2?.8:-.8}px 0`;", "h+=n%9==0?0:H>240?17:10;if(n%9)hiss(.07,.2,n%2?2300:1700,0,'bandpass');else tone(70,.09,.2,'sine',50);{const N=n,Z=h,f=()=>{faxArt(N);P.style.height=Math.min(Z,mx)+'px';P.firstElementChild.style.translate=`${N%2?.8:-.8}px 0`};lag>12?setTimeout(f,lag):f()}")
# 證件有套子：印泥沾在套子外面，套子的邊也會沾到
sub("if(C)L.push([$('cardbox'),surf(C,C,'card')]);", "if(C){const v=LS&&$('cardbox').querySelector('.cd:not(.nu) .sv');L.push([$('cardbox'),v?surf(v,v,'card'):surf(C,C,'card')])}")
sub("if(o.ink)B.querySelector('.cd').append(...o.ink[back?1:0])}", "if(o.ink)(LS&&B.querySelector('.cd:not(.nu) .sv')||B.querySelector('.cd')).append(...o.ink[back?1:0])}")
# 放在層板上的紙不在桌上，墨不會落在它原本的位置
sub("const top_=(X,Y)=>{for(const s of P.S){", "const top_=(X,Y)=>{for(const s of P.S){if(LS&&s.host.closest('.mini'))continue;")
# 拖東西去抽屜：放到電視下面那個抽屜上
# 蓋章震桌子的時候，左下角的滾輪不跟著動
sub("dn(T,1,330);", "dn(T,1,330);if(LS)dn($('rlr'),-1,330);")
sub("const onDr=e=>{", "const onDr=e=>{if(LS)return LSP.slot(e);")
# 點欄位時手稍微晃一下，不要變成拖走整張稿子
sub("if(!mv.far){if(Math.hypot(x,y)<8)return;mv.far=1;", "if(!mv.far){if(Math.hypot(x,y)<(LS?16:8))return;mv.far=1;")
# 桌上的電話：沒在響的時候，拿起來自己撥
sub("()=>rg?rg(1):MU('tel')", "()=>rg?rg(1):LS&&!PACK.busy()?DIAL.dial():MU('tel')")
sub("if(r0)return;tone(400,.05,.08);tip(x)", "if(r0||x==null)return;tone(400,.05,.08);tip(x)")
# 前情提要：不放「跳過」鈕，空白鍵（手機點一下）把這頁的字全部跑完
sub("""${i<PRO.length-1?'<button id="ps">跳過</button>':''}`,m);say($('tk'),t,'none');""", """${!LS&&i<PRO.length-1?'<button id="ps">跳過</button>':''}`,m);if(LS)$('page').querySelector('section').classList.add('pro');say($('tk'),t,'none');""")
sub("if(i<PRO.length-1)$('ps').onclick=intro", "if($('ps'))$('ps').onclick=intro")
# 稿子寫成新聞稿：標籤小框、欄名改成標題／稿文
sub(".split('|').map(t=>`<p>${t}</p>`).join('');", ".split('|').map(t=>`<p>${t.replace(/^([^｜<]{1,12})｜/,'<b class=\"sb\">$1</b>')}</p>`).join('');")
sub('<div class="fr"><b>主旨</b>', '<div class="fr"><b>標題</b>')
sub('<div class="fr x"><b>內容</b>', '<div class="fr x"><b>稿文</b>')
# 電視畫面是假的，被抓到以後才算資料不符，見 fake.js
sub("return wrong(c)?['k','資料前後不符']", "return wrong(c)||LS&&LOOK.got(c)?['k','資料前後不符']")
# 本子收在公事包的夾層，抽屜裡就不放了
sub("const bkd=()=>S.n>3&&S.f.nobk;", "const bkd=()=>0;")
sub("S.pk.length||S.n>3&&S.f.nobk?", "S.pk.length?")
# 拖過邊界越來越重，放手彈回；拖上層板就變小張放著，見 park.js
sub("set(mv.el,mv.ox+X,mv.oy+Y)}", "if(LS)return PARK.move(mv,e,x,y,X,Y);set(mv.el,mv.ox+X,mv.oy+Y)}")
sub("mv.r=(mv.el==fo?q('.C'):mv.el).getBoundingClientRect();", "mv.r=(mv.el==fo?q('.C'):mv.el).getBoundingClientRect();if(LS)PARK.grab(mv,pos(mv.el));")
sub("mvT=performance.now();m.el.classList.remove('dr');", "mvT=performance.now();m.el.classList.remove('dr');if(LS&&PARK.land(m,e))return;")
sub("function home(){let m=0;", "function home(){let m=0;if(LS)PARK.all();")
# 紙往左碰到電視的木台就停，不會鑽到電視底下；木台前面的桌面還是可以放
sub("X=Math.max(t.left-r.left-r.width*.5,", "X=Math.max((LS?r.top+y<272?278:4:t.left-r.width*.5)-r.left,")
sub("const u=z.far&&e.type=='pointerup'?onDr(e):0;", "const u=z.far&&e.type=='pointerup'?onDr(e):0;if(LS&&!u&&I.offsetLeft<278&&I.offsetTop<272)put(278,I.offsetTop);")
sub("dg.el.dataset.x=Math.max(-W,", "dg.el.dataset.x=Math.max(LS?-60:-W,")
# 點調淡、字底下不鋪點，見 dots.js
sub("c=P[v<62?0:v<125?1:v<192?2:3];d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255}q.putImageData(D,0,0);", "c=LS?0:P[v<62?0:v<125?1:v<192?2:3];if(LS){V[j]+=(mv?(Math.random()-.5)*gr:0);continue}d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255}if(LS)DOTS.lay(d,PXW,PXH,P,(i,x,y)=>V[y*PXW+x]);q.putImageData(D,0,0);")
sub("r(56,46,64,3,60);r(56,51,40,3,60);g.restore();", "r(56,46,64,3,60);r(56,51,40,3,60);g.restore();if(LS)DOTS.O.flat=[[58,26,118,39]];")
sub("(x<14-(y-16)*.24||x>226+(y-16)*.24)))}", "(x<14-(y-16)*.24||x>226+(y-16)*.24)));if(LS)DOTS.O.flat=[]}")
# 摸魚的手在印章上面
sub("cv.setAttribute('aria-hidden','true');$('desk').append(cv);if(ID.kind", "cv.setAttribute('aria-hidden','true');(LS?$('game'):$('desk')).append(cv);if(ID.kind")
# 紙最多往上拖到長層板前緣，不會蓋到電話、收音機那一排
sub("Y=Math.max(t.top-r.top+(mv.el==fo?-8:1),", "Y=Math.max(LS?122-r.top:t.top-r.top+(mv.el==fo?-8:1),")
sub("Math.max($('shelf').getBoundingClientRect().top-T.getBoundingClientRect().top-10,Math.min(T.clientHeight-I", "Math.max(LS?122:$('shelf').getBoundingClientRect().top-T.getBoundingClientRect().top-10,Math.min(T.clientHeight-I")
sub("dg.el.dataset.y=Math.max(-H,", "dg.el.dataset.y=Math.max(LS?-14:-H,")
sub("const tuUp=L=>{", "const tuUp=L=>{if(LS)return;")
sub("function tuMeet(id){", "function tuMeet(id){if(LS){S.tu[id]=2;save();return LSP.meet(TU[id])}")
sub("if(S.ph=='res'||S.hit||z==1){", "if(LS||S.ph=='res'||S.hit||z==1){")
sub("/*ADMIN*/", '' if PLAY else (D / 'panel.js').read_text(encoding='utf8').replace('/*LOG*/', (D / 'log.js').read_text(encoding='utf8')))
i = s.rindex('hot?.ready?hot.ready')
s = s[:i] + ''.join((D / f).read_text(encoding='utf8') + '\n' for f in ('cam.js', 'dots.js', 'land.js', 'talk.js', 'call.js', 'set.js', 'bag.js', 'dial.js', 'plug.js', 'park.js', 'fake.js', 'news.js', 'story.js', 'divert.js', 'next.js', 'punch.js', 'entry.js', 'shop.js', 'daytext.js', 'homet.js', 'home.js', 'placet.js', 'place.js', 'day.js', 'after.js', 'body.js', 'pad.js', 'mem.js')).replace('%DAY%', day).replace('%DZ%', __import__('json').dumps(dz)).replace('%ROOM%', art['room']).replace('%LEAF%', art['leaf']).replace('%DIAL%', art['dial']).replace('%CLOCK%', art['clock']).replace('%ENTRY%', art['entry']) + s[i:]
sub("if(navigator.vibrate)navigator.vibrate(70);", "if(LS)PCS.pad.rumble(1,110);else if(navigator.vibrate)navigator.vibrate(70);")
# 樓下的店：按鈕搬到貨架和桌面上，見 shop.js
sub("if(add)fly(i)};up();", "if(add)fly(i)};if(LS)SHOPV.mount({L,cost,count,can,max,inv,old,h});up();")
sub("e.disabled=off?true:b[0]=='rent'?broke:!h(b[0])&&!can(b[0])}};", "e.disabled=off?true:b[0]=='rent'?broke:!h(b[0])&&!can(b[0])}if(LS)SHOPV.up()};")
sub("tone(990,.3,.08,'sine',0,.16);up()}", "tone(990,.3,.08,'sine',0,.16);if(LS)SHOPV.grab(b[0]);up()}")
sub("box.innerHTML=S.buy.map(i=>", "box.innerHTML=S.buy.filter(i=>!LS||!SHOPV.bill(i)).map(i=>")
sub('<span class="pxi">${pxSvg(i)}</span>', '<span class="pxi">${LS?SHOPV.pic(i):pxSvg(i)}</span>')
sub("f.innerHTML=pxSvg(id)", "f.innerHTML=LS?SHOPV.pic(id):pxSvg(id)")
for a, b in __import__('json').loads((D / 'hooks.json').read_text(encoding='utf8')):
    sub(a, b)

# 白天：補查過的稿子，結果不一樣，見 day.js
sub('R=fatePick(c,k,R);', 'R=fatePick(c,k,R);if(LS)R=DAY.fate(c,k,R);')
# 第四天清晨那一段：還沒睡，傍晚才上班
sub('{t:\'你睡到傍晚起來，準備出門。她坐在玄關穿鞋的地方，擋住門。', '{t:\'她坐在玄關穿鞋的地方，沒有讓開。')
sub('等她睡著，你提著鞋子下樓，三樓的燈還是壞的。', '等她睡了，你把鞋子放回門口，鞋尖朝外。')
sub("「我又不是別人的媽。」她站起來讓你過，順手把你的領子翻好。", "「我又不是別人的媽。」她站起來讓你進門，順手把你的領子翻好。")
# 印章：附的信也是一張紙；資料夾左半邊剪掉以後露出來的是桌面
sub("surf(q('.L'),q('.L'),'dir'),", "...(LS?[...fo.querySelectorAll('.L .l2')].filter(e=>e.offsetWidth).map(e=>surf(e,e,'letter')):[surf(q('.L'),q('.L'),'dir')]),")
# 電視跟木台上不蓋章，墨也不會沾上去
sub("if(!held||P)return;if(!$('sht').hidden||!$('dw').hidden)return drop(1);", "if(!held||P)return;if(!$('sht').hidden||!$('dw').hidden)return drop(1);if(LS&&LSP.onTV(x,y))return;")
sub("const put=(x,y,a)=>{const t=top_(...world(x,y));if(!t)return;", "const put=(x,y,a)=>{const W_=world(x,y);if(LS&&LSP.onTV(...W_))return;const t=top_(...W_);if(!t)return;")
# 桌上的印子屬於桌面：不跟著震，出批示條、收稿子的時候也還在
sub("s.name=='desk'?s.host.prepend(c):s.host.append(c)", "s.name=='desk'?LS?T.before(c):s.host.prepend(c):s.host.append(c)")
sub("const b=T.querySelector('.stink.k-desk.base')", "const b=(LS?T.parentNode:T).querySelector('.stink.k-desk.base')")
sub("for(const e of T.querySelectorAll('.stink'))e.remove()", "for(const e of(LS?T.parentNode:T).querySelectorAll('.stink'))e.remove()")

if '--game' in sys.argv:            # 只要遊戲那一頁（測試用）
    s = s.replace('<html lang="zh-Hant">', '<html lang="zh-Hant" class="ls">')
    Path(sys.argv[1]).write_text(s, encoding='utf8'); sys.exit()
# ── 外框：電腦上把 960×540 的畫面放大到整個視窗；直的視窗也是橫版，縮到同寬 ──
w = (D / 'frame.html').read_text(encoding='utf8')
if PLAY:
    w = w.replace('（後台）', '').replace('side=300', 'side=0').replace('。橫的視窗在右邊多留一條放測試選單；直的視窗縮到同寬，測試選單放在下面', '')
    # 放上網站：保留原本的圖示、加到主畫面的設定；手機直拿的時候提醒轉橫
    head = ''.join(m[0] for m in re.finditer(r'<(?:link rel="(?:manifest|apple-touch-icon|icon)"|meta name="(?:apple-mobile|mobile-web|theme-color))[^>]*>\n', (D.parent / 'index.html').read_text(encoding='utf8')))
    w = w.replace('<title>', head + '<title>', 1)
    w = w.replace('<i id="sa"></i>', '<i id="sa"></i><style>#rt{display:none}@media(orientation:portrait) and (pointer:coarse){#rt{display:block;position:fixed;left:0;right:0;bottom:12%;text-align:center;color:#e6c566;font:700 17px/1.6 "Noto Serif TC",serif}}</style><p id="rt">把手機轉成橫的，畫面比較大。</p>', 1)
Path(sys.argv[1]).write_text(w.replace('%GAME%', s.replace('</script', '<\\/script').replace('<!--', '<\\!--')), encoding='utf8')
