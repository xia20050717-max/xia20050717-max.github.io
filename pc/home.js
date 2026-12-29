// ══ 家裡：每樣東西都碰得到。點：東西先動一下，出一句心裡話。拿起來：到眼前，可以翻面。拖：給媽媽、放進公事包、澆花 ══
// 看、拿、翻、拖都不花時間。狀態放在 S.hm，當天碰過幾次放在 S.dy.x
const HOMES=A=>{const T=HOMET,{D,N,did,mark,say_,opts,hear,el,q,save_:sv}=A,H=()=>S.hm=S.hm||{bag:[]},bag=()=>H().bag=H().bag||[],inBag=i=>bag().includes(i)||(H().cab||[]).includes(i),mom=()=>A.at('mom')=='home',cnt=k=>{const x=D().x=D().x||{},c=x['t'+k]|0;x['t'+k]=c+1;sv();return c};
// ── 心裡話：兩行高，在東西正上方，放不下就放下面。不擋點擊 ──
let mt=0;function mut(t,p){const V=A.v;clearTimeout(mt);V.querySelectorAll('.mut').forEach(e=>e.remove());if(!t)return;const e=el('div','mut',t.replace('|','<br>'));e.setAttribute('role','status');V.append(e);const[x,y,w,h]=p||[480,300,0,0],W=e.offsetWidth,G=e.offsetHeight;e.style.left=Math.max(10,Math.min(950-W,x+w/2-W/2))+'px';e.style.top=(y-G-8<37?Math.min(y+h+8,470-G):y-G-8)+'px';mt=setTimeout(()=>e.remove(),2200+t.length*110)}
const box=k=>{const b=q(`[data-k="${k}"]`);return b?[b.offsetLeft,b.offsetTop,b.offsetWidth,b.offsetHeight]:A.Z[k]};
const jig=(k,c='jg')=>{const b=q(`[data-k="${k}"]`);if(!b)return;b.classList.remove(c);void b.offsetWidth;b.classList.add(c)};
// 同一天：第一次、第二次……講完就安靜
const touch=(k,id)=>{const L=T.L[id],c=cnt(id),t=c?(L.s||[])[c-1]:L.d[N()-1];jig(k);mut(t,box(k))};
const momSay=t=>{mut(t,box('h_mom'));t.split('|').forEach((_,i)=>tone(210,.05,.05,'triangle',190,i*.35))};
// ── 小東西：2px 一點，之後換成 GPT 的圖 ──
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],px=(w,h,f,k=4)=>{const z=k/2,c=document.createElement('canvas');c.width=w*z;c.height=h*z;const g=c.getContext('2d');f((x,y,a,b,s)=>{g.fillStyle=s;g.fillRect(Math.round(x*z),Math.round(y*z),Math.round(a*z),Math.round(b*z))},(x,y,r,s)=>{g.fillStyle=s;r=r*z;for(let j=-r;j<=r;j++){const n=Math.round(Math.sqrt(r*r-j*j));g.fillRect(Math.round(x*z)-n,Math.round(y*z+j),n*2+1,1)}});
 const I=g.getImageData(0,0,c.width,c.height),d=I.data;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const i=(y*c.width+x)*4;if(!d[i+3])continue;const l=Math.round((1.16-.42*(y/c.height)-.12*(x/c.width)+(BY[y%4*4+x%4]/16-.5)*.26)*7)/7;for(let q=0;q<3;q++)d[i+q]=Math.min(250,d[i+q]*l)}g.putImageData(I,0,0);return`<img alt="" draggable="false" src="${c.toDataURL()}" style="width:${w*k}px;height:${h*k}px">`};
const K='#24111e',B1='#683c30',B2='#9e603e',B3='#d49860',B4='#f0d4a0',R1='#8e2415';
const ART_={
 sew:()=>px(64,40,(r,c)=>{r(2,8,60,30,K);r(4,10,56,26,B2);r(4,10,56,3,B3);r(7,15,50,18,K);[[14,B4],[26,R1],[38,'#1a1016']].forEach(([x,s])=>{r(x-5,18,11,3,B3);r(x-4,21,9,8,s);r(x-5,29,11,2,B3)});r(47,18,1,12,B4);r(50,18,1,12,B4);r(53,20,1,10,B4)}),
 bat:()=>px(56,40,r=>{for(const[x,y]of[[6,6],[30,10]]){r(x+6,y-3,6,4,K);r(x,y,18,28,K);r(x+7,y-2,4,3,B4);r(x+2,y+2,14,8,B3);r(x+2,y+10,14,16,R1);r(x+3,y+3,2,22,'#ffffff44')}}),
 band:()=>px(56,40,(r,c)=>{for(const[x,y,s]of[[18,16,10],[30,20,12],[24,24,9],[38,17,8],[33,27,7]])for(let a=0;a<80;a++){const t=a/80*6.283;r(Math.round(x+Math.cos(t)*s),Math.round(y+Math.sin(t)*s*.7),2,2,a%9<7?B3:B2)}}),
 toy:()=>px(64,40,(r,c)=>{r(4,8,38,22,K);r(6,10,34,18,B4);r(9,13,14,2,B1);r(9,18,28,1,B3);r(9,22,28,1,B3);r(20,5,6,5,K);r(21,6,4,2,B3);c(52,28,8,K);c(52,28,6,'#5c7a78');r(48,24,3,2,B4);r(51,28,4,3,R1)}),
 cup:e=>px(28,40,r=>{r(3,2,22,36,K);r(5,4,18,32,B1);if(!e){r(5,11,18,25,'#8b8f80');r(5,11,18,1,B4)}r(7,5,2,28,'#f0d4a088')},5),
 bp:()=>px(44,40,r=>{r(4,6,36,32,K);r(6,8,32,28,B4);r(6,8,32,7,R1);r(10,19,24,2,B1);r(10,24,18,1,B2);r(10,28,20,1,B2)}),
 k2:()=>px(40,40,(r,c)=>{c(20,20,16,K);c(20,20,14,B3);c(20,20,11,B2);r(17,13,8,2,B4);r(17,13,2,7,B4);r(17,19,7,2,B4);r(23,20,2,6,B4);r(16,26,7,2,B4)}),
 k3:()=>px(48,28,r=>{r(2,6,10,16,B3);r(36,6,10,16,B3);r(10,4,28,20,K);r(12,6,24,16,B4);r(16,6,4,16,'#5c7a78');r(27,6,4,16,'#5c7a78')},5),
 k4:()=>px(48,16,r=>{r(2,3,42,10,K);r(4,5,38,6,R1);r(4,5,38,1,B3);r(10,1,26,3,K);r(11,2,24,1,B3)},6)};
const pap=(c,h)=>`<div class="pp ${c}">${h}</div>`,F={
 pic:()=>'<div class="xpic"></div>',
 pill:()=>pap('w2','<h3>市立醫院　內服藥</h3><p>一日一次，早飯後</p><p>血壓</p><p class="r">28 日份</p>'),
 book:()=>pap('w2 dk_','<h3>活期存款</h3><p>霧港市第二信用合作社</p>'),
 rec:()=>pap('w2','<h3>郵局收據</h3><p>包裹一件　4 元</p><p>品名：毛襪</p><p class="r">62 年 2 月 11 日</p>'),
 np:()=>pap('w2 np_','<h3>霧港日報</h3><p>港曆 62 年</p><hr><hr><hr>'),
 k1:()=>pap('w2 tk_','<h3>夜 12</h3><p>10 元　當日有效</p>'),
 m1:()=>pap('ev_','<p>自來水費通知</p><p class="r">本戶</p>'),m2:()=>pap('ev_','<p>管理室</p><p class="r">各住戶</p>'),m3:()=>pap('ev_','<i class="stm"></i><p class="r">四樓之二　收</p>')},
 BK={pill:()=>pap('w2',`<p class="pn">${'正'.repeat(4)}${N()>2?'正':'丁'}</p>`),book:()=>pap('w2','<p>59.8.02　提　120</p><p>59.8.30　提　120</p><p>59.9.27　提　120</p><p class="r">餘　14</p>'),toy:()=>'<div class="tgb"><p>二年　班</p><p class="pn">名字洗到看不見了</p></div>',np:()=>pap('w2 np_','<h3>分類廣告</h3><hr><hr><hr><hr>'),m1:()=>pap('ev_','<p class="pn">信封口沒有黏。</p>'),m2:()=>pap('ev_','<p class="pn">一張紙對折，沒有黏。</p>')};
const face=(i,o)=>(F[i]||ART_[i]||ART_.cup)(o),back=(i,o)=>BK[i]?BK[i](o):T.I[i].b?pap(i[0]=='m'?'ev_':i=='pic'?'w3':'w2',T.I[i].b):'';
// ── 拿到眼前 ──
let cur=null;const drop=()=>{const h=q('#hld');cur=null;if(h)h.remove();A.v.classList.remove('hd');A.things()};
function panel(html,cls=''){cur=null;q('#hld')?.remove();mut('');const V=A.v,h=el('div',cls,`<div class="hs_"></div><div class="hc">${html}</div><div class="hb"></div>`);h.id='hld';V.append(h);V.classList.add('hd');V.querySelectorAll('.hs').forEach(b=>b.disabled=true);h.querySelector('.hs_').onclick=()=>btns_.x();return h}
let btns_={};function btns(L){const b=q('#hld .hb');b.innerHTML='';btns_.x=L.at(-1)[1];for(const[t,f,off]of L.filter(Boolean)){const e=el('button',f==btns_.x?'bk_l':'',t);e.disabled=!!off;e.onclick=()=>{tone(360,.04,.05);f()};b.append(e)}}
function hold(i,o={}){const I=T.I[i.split(':')[0]],k=i.split(':')[0];paper();let side=0;const h=panel(face(k,o.e),'it'),c=h.querySelector('.hc');cur=i;c.setAttribute('aria-label',o.n||I.t);
 const who=()=>D().at=='home'?mom()?[['h_mom','媽媽']]:[]:PLC?PLC.who():[];const flip=()=>{if(!back(k,o.e))return;side^=1;hiss(.06,.2,2600);c.innerHTML=side?back(k,o.e):face(k,o.e);if(!still)c.animate([{scale:'0 1'},{scale:'1 1'}],{duration:150,easing:'steps(5)'})};
 const put=()=>{hiss(.05,.2,900);const a=o.put;drop();a&&a()},give=w=>{if(w&&w!='h_mom'){const n=cnt('g'+w+k),t=PLC.give(w,k,n);drop();return mut(t,box(w))}const n=cnt('g'+k);momSay(I.mom[Math.min(n,1)]);if(o.give){const g=o.give;drop();momSay(I.mom[Math.min(n,1)]);g()}},pack=()=>{if(!inBag(i))bag().push(i);sv();tone(150,.08,.14,'triangle',80);const a=o.put_;drop();jig('h_case');mut('放進公事包了。',box('h_case'));a&&a()};
 const re=()=>btns([back(k,o.e)&&['翻面',flip],...(o.b||[]),...(o.own?[]:who().map(([w,t])=>['拿給'+t,()=>give(w)])),!o.no&&!inBag(i)&&['放進公事包',pack],[o.x||'放回去',put]]);re();
 // 拖：變小跟著手走，經過收得下的東西就亮框
 let g=null;c.onpointerdown=e=>{if(e.button)return;c.setPointerCapture(e.pointerId);const r=A.v.getBoundingClientRect();g={x:e.clientX,y:e.clientY,s:r.width/960,r,m:0,on:null}};
 c.onpointermove=e=>{if(!g)return;const x=e.clientX-g.x,y=e.clientY-g.y;if(!g.m&&Math.hypot(x,y)<6*g.s)return;if(!g.m){g.m=1;h.classList.add('dg')}c.style.translate=`${x/g.s}px ${y/g.s}px`;const X=(e.clientX-g.r.x)/g.s,Y=(e.clientY-g.r.y)/g.s;g.on=null;for(const t of[...(o.own?[]:who().map(x=>x[0])),!o.no&&!inBag(i)&&'h_case',o.pour&&'h_plant']){if(!t)continue;const b=q(`[data-k="${t}"]`);if(!b)continue;const[a,d,w,H]=box(t),y_=X>a-14&&X<a+w+14&&Y>d-14&&Y<d+H+14;b.classList.toggle('tg',y_&&!g.on);if(y_&&!g.on)g.on=t}};
 c.onpointerup=c.onpointercancel=e=>{if(!g)return;const G=g;g=null;h.classList.remove('dg');c.style.translate='';A.v.querySelectorAll('.tg').forEach(b=>b.classList.remove('tg'));if(!G.m)return e.type=='pointerup'&&flip();if(G.on=='h_case')pack();else if(G.on=='h_plant')o.pour();else if(G.on)give(G.on)};
 h.querySelector('.hb button')?.focus({preventScroll:true});return h}
addEventListener('keydown',e=>{if(e.key=='Escape'&&A.v&&A.v.isConnected&&q('#hld')&&AR.hidden){e.preventDefault();e.stopImmediatePropagation();btns_.x()}},true);
// ── 各樣東西 ──
const gone=i=>inBag(i),news=()=>(S.d[N()-1]||[]).find(i=>S.f[i]=='p'&&X[i]&&X[i].w);
function tv(){const h=H(),c=cnt('tv');if(!h.tv){h.tv=1;h.ch=0;sv();tone(60,.12,.12,'square');hiss(.3,.12,3000);const i=news();A.things();return mut(i&&c%3==0?`在重播昨晚的：|${A.cl(ALL[i].h).slice(0,20)}`:T.tv.on[N()-1],box('h_tv'))}
 if(!h.hit){h.hit=1;sv();tone(80,.08,.3,'square',50);jig('h_tv');jmp=performance.now();return mut(T.tv.hit[N()-1],box('h_tv'))}h.tv=0;h.hit=0;sv();tone(60,.1,.1,'square');A.things();mut(T.tv.off,box('h_tv'))}
function knob(){const h=H();tone(700,.03,.08,'square');if(!h.tv)return mut('沒開，轉了也沒用。',box('h_tv'));h.ch=((h.ch|0)+1)%4;sv();hiss(.2,.15,3000);mut(h.ch?T.tv.ch[h.ch-1]:'轉回新聞了。',box('h_tv'))}
let jmp=0;function screen(cv){const g=cv.getContext('2d'),w=36,h=32,V=A.v;const f=()=>{const t=performance.now()/1e3,c=H().ch|0,d=performance.now()-jmp<700?Math.sin(t*50)*5|0:0,r=(x,y,a,b,s)=>{g.fillStyle=s;g.fillRect(x+d,y,a,b)};g.fillStyle='#1a1016';g.fillRect(0,0,w,h);
 if(c==0){r(-6,0,48,32,B1);r(4,4,10,8,B2);r(14,8,9,10,B4);r(14,6,9,4,K);r(9,18,19,14,K);r(17,18,3,6,B4);r(18,19,1,8,R1);r(0,26,36,6,B3);r(3,28,(t*6|0)%28+2,2,K);if((t*5|0)%2)r(17,15,3,1,R1)}
 else if(c==1)for(let i=0;i<260;i++)r(Math.random()*w|0,Math.random()*h|0,1,1,Math.random()>.5?B4:B1);
 else if(c==2)for(let y=0;y<h;y++)r(0,y,w,1,((y+(t*9|0))%6)<3?B2:K);
 else{for(let i=0;i<6;i++)r(i*6,0,6,22,[B4,B3,'#5c7a78',B2,R1,B1][i]);for(let i=0;i<6;i++)r(i*6,22,6,10,i%2?B4:K)}r(0,(t*14|0)%h,w,1,'#ffffff33')};f();if(still)return;const k=setInterval(()=>{if(A.v!==V||!cv.isConnected)return clearInterval(k);f()},110)}
// 收音機：拉指針找台。短波：先把天線拉長
function radio(){const at=T.rad.at[N()],h=panel(`<div class="tun"><b>AM</b><input type="range" min="0" max="100" value="${H().rf??48}" aria-label="調頻率"><p class="tx" role="status">${T.rad.no}</p></div>`,'rd'),r=h.querySelector('input'),x=h.querySelector('.tx');let on=0,tm=0;const go=()=>{H().rf=+r.value;const ok=Math.abs(r.value-at)<4;hiss(.12,ok?.03:.14,2600,0,'bandpass');if(ok==on)return;on=ok;clearTimeout(tm);x.textContent=ok?'……':T.rad.no;if(ok)tm=setTimeout(()=>{if(on&&x.isConnected){x.textContent=A.R[N()];tone(330,.5,.03,'triangle',392)}},420)};r.oninput=go;go();btns([['關掉',()=>{sv();drop();tone(1200,.05,.06,'sine',900,.35);mut(T.rad.off,box('h_rad'))}]])}
function short_(run){const h=panel(`<div class="tun sw"><i class="ant"></i><b>SW</b><label>天線<input type="range" min="0" max="100" value="${H().an|0}" aria-label="拉天線"></label><p class="tx" role="status"></p></div>`,'rd'),r=h.querySelector('input'),x=h.querySelector('.tx');const go=()=>{const v=H().an=+r.value;h.querySelector('.ant').style.width=60+v*2.4+'px';x.textContent=v>69?T.swa.hi.replace('|',''):T.swa.lo;hiss(.1,v>69?.05:.16,2600,0,'bandpass');btns([!did('sw')&&['慢慢轉短波　半小時',()=>{sv();drop();run()},v<70],['關掉',()=>{sv();drop()}]])};r.oninput=go;go()}
// 抽屜：六個，右下角那個卡住
const DR=['pill','sew','book','bat','band','toy'];function drawer(n){const k='h_d'+n,h=H(),i=DR[n];if(n==5&&!h.d5){const c=cnt('d5');tone(90,.06,.2,'square',60);hiss(.1,.3,700);jig(k,'pl');if(c<2)return mut(T.stuck[c],box(k));h.d5=1;sv();mut(T.stuck[2],box(k))}
 hiss(.16,.25,800);const b=q(`[data-k="${k}"]`),d=el('i','dc hol');d.style.cssText=`left:${b.offsetLeft+4}px;top:${b.offsetTop+3}px;width:${b.offsetWidth-10}px;height:20px`;b.before(d);b.classList.add('op_');V_().querySelectorAll('.hs').forEach(e=>e.disabled=true);
 setTimeout(()=>{if(!b.isConnected)return;if(gone(i)){const c=cnt('e'+n);A.things();return mut(T.L.empty[Math.min(1,c)],box(k))}hold(i,{put:()=>hiss(.12,.25,700)})},still?0:380)}
const V_=()=>A.v;
function pic(){hold('pic',{put:()=>{H().tilt=N()*1e4+D().t;sv();A.things()},put_:()=>0})}
function cal(){let m=0;const O=[[4,[8,22]],[5,[6,20]],[6,[3,17]]],V=()=>{const[M,C]=O[m];return`<div class="calx"><h3>62 年 ${M} 月</h3><div>${[...Array(M==5?31:30)].map((_,i)=>`<span class="${C.includes(i+1)?'c':''}${M==4&&i+1<N()?' p':''}">${i+1}</span>`).join('')}</div></div>`},h=panel(V(),'cl'),c=h.querySelector('.hc');const re=()=>btns([['往前翻',()=>go(-1),!m],['往後翻',()=>go(1),m==2],['放回去',()=>{m&&hiss(.1,.2,2200);drop()}]]),go=d=>{m+=d;hiss(.1,.3,2400);c.innerHTML=V();re();if(m==1&&!did('cal')){mark('cal');mut(T.cal,[480,96,0,0])}};re()}
function coat(){const n=N(),k='k'+n,h=H();if(h['p'+n])return touch('h_coat','coat');jig('h_coat');hiss(.15,.2,1500);h['p'+n]=1;sv();hold(k,{x:n==2?'收進錢包':n==1||n==4?'丟掉':'放回去',put:n==2?()=>{A.pay(-.05);sv();A.hud()}:0});mut(T.pocket[n],[480,118,0,0])}
function mail(){const n=N(),h=H(),k='m'+n;jig('h_mail');if(n==4)return h.ml4?mut('空的。',box('h_mail')):(h.ml4=1,A.rec('mail4'),hold('band',{n:'橡皮筋',put:sv}),mut('空的。|只有一條橡皮筋。',[480,118,0,0]));if(gone(k))return mut('空的。',box('h_mail'));
 if(n==3)A.rec('mail3');const op={1:['水費單，下個月才要繳。','還夾一張搬家公司的傳單，第二箱半價。'],2:['四月起，搬走的住戶請先到一樓登記，由管理室代為清運。'],3:['一張照片，四個人站在海邊。','背面沒有寫字。']}[n];
 const open=()=>{hiss(.25,.35,3000);if(n!=3)A.rec('mail'+n);h['op'+n]=1;sv();const c=q('#hld .hc');c.classList.add('no');c.innerHTML=pap('w3',op.map(t=>`<p>${t}</p>`).join(''));btns([['放回去',()=>{c.classList.remove('no');if(n==3)h.seal=N();sv();up()}]])},up=()=>hold(k,{b:[[h['op'+n]?'再看一次':'拆開',open]],x:'放回去',put:sv});up();if(n==3)mut('放錯了，是四樓的。|四樓信箱上，名字撕掉了。',[480,118,0,0])}
// 帳單：一張一張翻，沒繳的在前面，繳過的蓋收訖
function bills(){const st=S.st||{},P=[S.dim&&['電費',.2,()=>{S.dim=0;if(S.st)S.st.power=true},'燈閃了一下，亮了。'],st.tel===false&&['電話費',.2,()=>S.st.tel=true,'話筒裡有聲音了。'],S.owe&&['房租　補昨天的',S.owe,()=>S.owe=0,'房東數了兩次，說謝謝。'],['水費　61 年 12 月',.3,0]].filter(Boolean);let j=0;const paid=P.map(p=>!p[2]);jig('h_bill');const V=()=>pap('w2 bl',`<h3>${P[j][0]}</h3><p class="r">${yuan(P[j][1])}</p>${paid[j]?'<em>收訖</em>':'<p>逾期未繳</p>'}<small>${j+1}／${P.length}</small>`),h=panel(V(),'cl'),c=h.querySelector('.hc'),re=()=>{c.innerHTML=V();btns([P.length>1&&['下一張',()=>{j=(j+1)%P.length;hiss(.08,.3,2600);re()}],!paid[j]&&[`拿去繳　${yuan(P[j][1])}`,()=>{A.pay(P[j][1]);P[j][2]();paid[j]=1;sv();A.hud();tone(120,.08,.3,'triangle',60);re();mut(P[j][3],[480,118,0,0])},S.m<P[j][1]],['夾回去',drop]])};re();if(P.length==1)mut('都繳了。|這張是去年的，忘了丟。',[480,118,0,0])}
const wet=()=>S.f.water=='p'?'b':'t';function cup(){const x=D().x;if(x.cup)return mut(T.cup.empty,box('h_cup'));const e=t=>()=>{mark('cup');sv();drop();mut(t,box('h_cup'))},w=()=>{mark('cup');drop();water()};hold('cup',{no:1,pour:w,b:[['喝掉',()=>{hiss(.2,.12,600);e(T.cup.drink)()}],['倒掉',()=>{hiss(.3,.25,1800);e(T.cup.pour)()}],!H().cur&&['澆花',w]].filter(Boolean),give:()=>0})}
function water(){const h=H();h.pl=h.pl||{};h.pl[N()]=wet();sv();hiss(.4,.2,2200);jig('h_plant');mut(T.plant.w,box('h_plant'))}
const grow=()=>Object.entries(H().pl||{}).reduce((a,[d,k])=>a+(+d<N()?k=='b'?1:-1:0),0);
function plant(){const c=cnt('plant'),g=grow();jig('h_plant');mut((H().pl||{})[N()]?T.plant.wet:c?'':g<0?T.plant.bad:g>0?T.plant.good:T.plant.d[N()-1],box('h_plant'))}
function win(){const c=cnt('win'),h=H();if(!h.win){h.win=1;sv();hiss(.3,.3,900);hiss(1.4,.08,700,.3);if(c)return A.things();A.things();return mut(T.L.win.d[N()-1],box('#win'))}if(!did('opp')){mark('opp');sv();return mut(T.L.opp.d[N()-1],box('#win'))}h.win=0;sv();hiss(.25,.3,700);A.things()}
function curt(k){const h=H();h.cur=h.cur?0:1;sv();hiss(.35,.25,2000);A.things();if(h.cur||!did('tcur'))touch(k,'cur')}
function lace(){const c=cnt('lace');jig('h_lace');hiss(.08,.12,2800);if(gone('rec'))return mut('下面什麼都沒有了。',box('h_lace'));if(!c)mut(T.L.lace.d[N()-1],box('h_lace'));else hold('rec',{})}
function case_(){const L=[...bag(),...Object.keys(S.pp||{}).length?['np']:[],...(S.inv||{}).bp>0?['bp']:[],...(S.inv||{}).water>0?['wt']:[]];jig('h_case');tone(500,.03,.1,'square');if(!L.length)return A.index();const h=panel(`<div class="csx"><h3>公事包</h3><div></div></div>`,'cl'),b=h.querySelector('.csx div');for(const i of L){const e=el('button','',`${face(i.split(':')[0])}<b>${T.I[i].t}</b>`);e.onclick=()=>['np','bp','wt'].includes(i)?hold(i,{no:1,x:'放回去'}):hold(i,{x:'放回去',b:D().at!='home'||T.I[i].p?[]:[['放回原位',()=>{bag().splice(bag().indexOf(i),1);sv();drop();hiss(.08,.2,900);mut('放回原來的地方了。',box('h_case'))}]]});b.append(e)}btns([['索引卡',()=>{drop();A.index()}],['扣上',drop]])}
function bed(){say_('',[did('nap')?'被子還是溫的。':'再睡兩個小時，晚上比較不會看錯。'],()=>opts([!did('nap')&&{t:'躺一下',m:120,run:A.nap},!did('fold')&&{t:'把被子折好',run:()=>{mark('fold');sv();A.shut();jig('h_bed');hiss(.3,.15,1200);mut(T.bed.fold,box('h_bed'))}}]))}
// 門：先從門孔看一眼，再決定要不要出門
function door(){const n=N(),h=panel(`<div class="eye">${px(80,80,(r,c)=>{r(0,0,80,80,K);r(0,0,80,50,B1);r(0,50,80,30,'#3e2028');r(26,14,28,40,K);r(28,16,24,38,B2);r(30,19,20,14,B1);r(30,36,20,14,B1);r(48,34,2,4,B4);if(n<4)r(36,22,8,4,B4);for(let i=0;i<5;i++)r(62-i*2,30+i*6,20,4,i%2?B1:B2);r(60,8,2,46,K);c(14,8,5,B4);if(n==2){r(8,44,18,14,K);r(10,46,14,10,B3);r(12,36,14,10,K);r(14,38,10,7,B2);r(15,46,2,10,B1)}if(n==3){for(let i=0;i<9;i++)r(12+i*2,54+(i%3),2,1,B4)}},3.5)}</div>`,'ey');hiss(.06,.2,900);btns([['出門',()=>{drop();A.map()}],['退後一步',drop]]);mut(T.door[n-1],[480,100,0,0])}
function phone(){const n=N();DIAL.dial({mur:T.tel[n-1],rows:`<ul><li><b>阿寧</b><span>急診護理站</span><i>2-7119</i></li><li><b>市立醫院</b><span>掛號</span><i>2-7000</i></li><li><b>電視台</b><span>總機</span><i>2-0400</i></li></ul>`,call:u=>u=='27119'?n==2&&A.er()?['ning','她同事接的，說她在忙。\n沒有說忙什麼。','阿寧']:[n<3?'ning':'none',A.TEL[n].replace(/」「/g,'」\n「'),'阿寧']:u=='27000'?['ning',T.hosp[n-1].replace('|','\n'),'市立醫院']:u=='20400'?['xu',T.stn[n-1].replace('|','\n'),'電視台']:u=='20417'?['none','通話中。']:null})}
function eatDish(k){const n=N(),can=mom()&&D().t<840&&!did('eat');if(!mom()&&!did('eat'))return A.lunchAlone();if(!can){jig(k);return touch(k,k.slice(2))}say_('媽媽',['「來吃，飯要冷了。」'],()=>opts([{t:'坐下來一起吃',m:30,run:A.lunch}]))}
// 吃飯的時候再夾一樣
const more=()=>{const n=N();return did('dish')?[]:[['f1',`夾${['煎蛋','豆干','魚','炒菜'][n-1]}`],['f2','夾青菜'],['f3','盛湯']].map(([k,t])=>({t,run:()=>{mark('dish');hear('','媽媽',[T.dish[k][n-1]])}}))};
function momTap(){const h=H(),t=A.momAsk;if(h.seal&&!h.sl){h.sl=1;sv();return momSay(T.I.m3.seal)}if(gone('pic')&&!h.pa){h.pa=1;sv();return momSay(T.I.pic.gone)}if(did('fold')&&!did('fm')){mark('fm');sv();return momSay(T.bed.mom)}t()}
// ── 給 things() 的清單，還有只看不點的部分 ──
function list(){const n=N(),h=H(),L=[['h_cur1','窗簾',()=>curt('h_cur1')],['h_cur2','窗簾',()=>curt('h_cur2')]],f=['煎蛋','豆干','魚','炒菜'][n-1];if(!h.cur)L.push(['#win','窗戶',win],['h_plant','盆栽',plant]);if(mom())L.push(['h_mom','媽媽',momTap]);
 if(!gone('pic'))L.push(['h_pic','相片',pic]);L.push(['h_cal','月曆',cal],['h_tv','電視',tv],['#knb','電視旋鈕',knob],['h_lace','蕾絲布',lace],['h_rad','收音機',radio],['h_tel','電話',phone],...DR.map((_,i)=>['h_d'+i,'抽屜',()=>drawer(i)]),['h_bill','帳單',bills]);
 L.push(['h_f1',f,()=>eatDish('h_f1')],['h_f2','青菜',()=>eatDish('h_f2')],['h_f3','湯',()=>eatDish('h_f3')],['h_f4','飯',()=>eatDish('h_f4')],['h_cup','水杯',cup],['h_coat','外套',coat],['h_door','門',door],['h_mail','信箱',mail],['h_bed','床',bed],['h_pil','枕頭',()=>touch('h_pil','pil')],S.sw&&['h_sw','短波收音機',()=>short_(A.sw)],['h_case','公事包',case_]);return L}
function deco(){const V=A.v,h=H(),g=k=>q(`[data-k="${k}"]`),Z=A.Z;V.querySelectorAll('.dc').forEach(e=>e.remove());const add=(c,p,x='',b=q('.hs'))=>{const e=el(x=='cv'?'canvas':'i','dc '+c);e.style.left=p[0]+'px';e.style.top=p[1]+'px';e.style.width=p[2]+'px';e.style.height=p[3]+'px';V.insertBefore(e,b);return e};
 const p=g('h_pic');if(h.tilt&&mom()&&h.tilt<N()*1e4+D().t&&p){h.tilt=0;sv();setTimeout(()=>{if(A.v===V&&!q('#dys')&&!q('#hld'))mut(T.I.pic.fix,box('h_pic'))},700)}
 if(!p||h.tilt)add('np1',Z.h_nopic);if(p)p.style.rotate=h.tilt?'-5deg':'';if(N()==4||gone('m'+N()))add('nm1',Z.h_nomail,'',g('h_mail'));
 if(N()==4||gone('m'+N())){const m=g('h_mail');if(m)m.style.backgroundImage='none'}
 if(h.tv){const c=add('scr',[50,176,70,66],'cv',q('.dyb'));c.width=36;c.height=32;screen(c)}
 if(h.win&&!h.cur)add('wno',[446,72,8,154]);if(h.cur){add('drk',[0,36,960,504],'',q('.dyb'));const a=g('h_cur1'),b=g('h_cur2');for(const[e,x]of[[a,354],[b,498]])if(e){e.classList.add('shutc');e.style.left=x+'px'}}
 const pl=g('h_plant'),w=grow();if(pl){pl.classList.toggle('dry',w<0);pl.classList.toggle('tal',w>0)}}
let PLC=null;return{list,deco,more,mut,hold,use:p=>PLC=p,H,cnt,box,jig,touch,panel,btns,drop,px,pap,F,BK,bag,inBag,case_,sv,K:[K,B1,B2,B3,B4,R1],get held(){return cur}}};
