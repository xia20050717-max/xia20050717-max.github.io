// ══ 橫版：設定選單。從暫停的存根和首頁都打得開 ══
var PCS=null;
if(LS)PCS=(()=>{
const K='fog-set',O={a:10,m:10,s:10,r:1,h:1,e:1,g:5,cm:1,cc:0,cp:1,cl:1,b:1},TOP={g:10,cm:2,cc:4,cp:2,cl:1};try{const v=JSON.parse(localStorage.getItem(K));for(const k in O)if(Number.isInteger(v?.[k]))O[k]=Math.max(k=='g'?1:0,Math.min(TOP[k]??10,v[k]))}catch(e){}
// 十格的音量，用平方換成實際大小，小聲那幾格才分得出來
const apply=()=>{for(const k of['a','m','s'])VOL[k]=(O[k]/10)**2;volSet()},keep_=()=>{try{localStorage.setItem(K,JSON.stringify(O))}catch(e){}};apply();
const D=document.createElement('dialog');D.id='set';D.setAttribute('aria-labelledby','seth');document.body.append(D);
const doc=(()=>{try{return window.parent.document.documentElement.ownerDocument}catch(e){return document}})(),
 full=()=>!!doc.fullscreenElement,can=()=>!!doc.fullscreenEnabled;
const KEYS=[['看窗戶、看門口','滑鼠靠左右邊緣，越靠邊越快；或 <kbd>A</kbd><kbd>D</kbd>','右搖桿左右推，或 Y'],['拿起印章','<kbd>1</kbd><kbd>2</kbd><kbd>3</kbd>或點印章','LB / X / RB'],['蓋章','按住稿子，放手才算數','按住 A，放開才算數'],['核對','點稿子一欄，再點證件同一欄','A'],['移動紙張','按住拖','按住 A，推左搖桿'],['下一件、看整段','<kbd>空白鍵</kbd>','A'],['暫停','<kbd>P</kbd>','☰'],['全部靜音','<kbd>M</kbd>',''],['移動游標','','左搖桿、十字鍵'],['捲動','滾輪','右搖桿'],['標出能點的東西','按住 <kbd>Q</kbd>',''],['放回去、回桌前','右鍵或 <kbd>Esc</kbd>','B']];
let tab=0;
const row=(k,n)=>`<div class="stv" role="group" aria-label="${n}"><span>${n}</span><button data-k="${k}" data-d="-1" aria-label="${n}小一點">−</button><i>${Array.from({length:10},(_,i)=>`<button data-k="${k}" data-v="${i+1}" class="${i<O[k]?'on':''}" aria-label="${n} ${i+1}"></button>`).join('')}</i><button data-k="${k}" data-d="1" aria-label="${n}大一點">＋</button><b>${O[k]}</b></div>`;
function draw(){const L=KEYS.filter(r=>r[1+tab]);D.innerHTML=`<div><header><b id="seth">設定</b><button id="setx">關閉</button></header><section>${row('a','全部')}${row('m','音樂')}${row('s','音效')}
<div class="stv"><span>畫面</span><button id="setf" ${can()?'':'disabled'}>${!can()?'這個視窗不能全螢幕':full()?'離開全螢幕':'全螢幕'}</button></div><div class="stv"><span>手把震動</span><button id="setr" aria-pressed="${!!O.r}">${O.r?'開':'關'}</button></div><div class="stv"><span>能點的東西描邊</span><button id="seth2" aria-pressed="${!!O.h}">${O.h?'開':'關'}</button></div><div class="stv"><span>滑鼠靠邊就轉頭</span><button id="sete" aria-pressed="${!!O.e}">${O.e?'開':'關'}</button></div><div class="stv"><span>眨眼、頭痛的畫面</span><button id="setb2" aria-pressed="${!!O.b}">${O.b?'開':'關'}</button></div>${row('g','轉頭速度')}</section>
<section><nav><button data-t="0" class="${tab?'':'on'}">鍵盤滑鼠</button><button data-t="1" class="${tab?'on':''}">手把</button></nav><dl>${L.map(r=>`<dt>${r[0]}</dt><dd>${tab&&PCS?.pad?PCS.pad.name(r[2]):r[1+tab]}</dd>`).join('')}</dl></section></div>`}
let tm=0;
// 暫停時聲音是停住的：調音量時放開半秒，聽得到現在多大聲
function hear(k){if(!ac||!on)return;const was=CK.on;ac.resume().then(()=>{const o=ac.createOscillator(),g=ac.createGain(),T=ac.currentTime;o.type='sine';o.frequency.setValueAtTime(k=='m'?330:150,T);o.frequency.exponentialRampToValueAtTime(k=='m'?328:60,T+.3);g.gain.setValueAtTime(.4,T);g.gain.exponentialRampToValueAtTime(.001,T+.35);o.connect(g).connect(k=='m'?volM:volS);o.start(T);o.stop(T+.4)}).catch(()=>{});window.clearTimeout(tm);if(was)tm=window.setTimeout(()=>{if(CK.on)ac.suspend().catch(()=>{})},450)}
D.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id=='setx')return D.close();
 if(b.dataset.t)tab=+b.dataset.t;
 else if(b.dataset.k){const k=b.dataset.k,v=b.dataset.d?O[k]+ +b.dataset.d:+b.dataset.v;O[k]=Math.max(k=='g'?1:0,Math.min(10,v));keep_();if(k!='g'){apply();hear(k)}}
 else if(b.id=='seth2'){O.h=O.h?0:1;keep_();hl_()}else if(b.id=='sete'){O.e=O.e?0:1;keep_()}else if(b.id=='setb2'){O.b=O.b?0:1;keep_()}else if(b.id=='setr'){O.r=O.r?0:1;keep_();if(O.r)PCS.pad?.rumble(.6,140)}
 else if(b.id=='setf'){flip_();return}
 const q=b.id?'#'+b.id:b.dataset.t?`[data-t="${b.dataset.t}"]`:b.dataset.d?`[data-k="${b.dataset.k}"][data-d="${b.dataset.d}"]`:`[data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]`;draw();D.querySelector(q)?.focus()};
function flip_(){try{const p=full()?doc.exitFullscreen():doc.documentElement.requestFullscreen();p?.catch(()=>{})}catch(e){}}
doc.addEventListener('fullscreenchange',()=>{if(D.open)draw()});
const open_=()=>{if(D.open)return;tab=PCS.pad?.on?1:0;draw();D.showModal();paper()};
// 存根上的「聲音：開」換成「設定」；首頁在「隔牆有耳」旁邊
$('pzs').onclick=open_;{const o=pzDress;pzDress=function(){o();$('pzs').textContent='設定'}}
{const o=title;title=function(...a){const r=o.apply(this,a);const s=$('eab')||$('eas');if(s&&!$('setb')){const b=document.createElement('button');b.id='setb';b.textContent='設定';b.onclick=()=>{init();open_()};s.after(b)}return r}}
addEventListener('keydown',e=>{const k=(e.key||'').toLowerCase();if(e.target.closest?.('input,textarea')&&!(k=='escape'&&e.target.closest('#arc'))||e.metaKey||e.ctrlKey||e.altKey)return;if(k=='p'&&!D.open)CK.on?unpause():pause();else if(k=='escape'&&!e.repeat&&!document.querySelector('dialog[open]')){e.preventDefault();back_()||pause()}});
// 滑鼠右鍵跟 Esc 一樣退一層，沒有東西可以退就不動。右鍵按下去不能算蓋章、拿紙
let mt_='';addEventListener('pointerdown',e=>{mt_=e.pointerType},true);
for(const t of['pointerdown','mousedown','pointerup','mouseup'])addEventListener(t,e=>{if(e.button==2&&e.pointerType!='touch'&&!e.target.closest?.('#ad,#adT,#adV'))e.stopImmediatePropagation()},true);
addEventListener('contextmenu',e=>{if(mt_!='mouse'||e.buttons&1||e.target.closest?.('textarea,#ad,#adT,#adV'))return;e.preventDefault();back_()});
addEventListener('click',e=>{if(e.target.closest?.('.bkd'))back_()});
// 打開的東西，點旁邊變暗的地方也放回去。按下和放開都要在旁邊，拖出來的不算。電話、報紙、索引卡佔滿畫面，不用這個；窗戶和門口點牆壁不返回
const off_=e=>{const t=e.target,A=$('arc');if(t==$('sht')||t==$('read'))return true;if(t==A)return!!A.querySelector('.bgv:not(.dl),.arp');
 if(!A.contains(t)||!t.closest('.memo')||t!=t.closest('.memo')&&t!=t.closest('.memo').firstElementChild)return false;const r=A.getBoundingClientRect(),x=(e.clientX-r.x)*960/r.width,y=(e.clientY-r.y)*540/r.height;return x<128||x>832||y<28||y>506};
let dn_=null;addEventListener('pointerdown',e=>{dn_=e.isPrimary&&!e.button&&off_(e)?[e.clientX,e.clientY]:null},true);
addEventListener('click',e=>{const d=dn_;dn_=null;if(!d||!off_(e)||Math.hypot(e.clientX-d[0],e.clientY-d[1])>8)return;e.stopPropagation();back_()},true);
// Esc 和手把的 B：先放回印章，再關掉最上面那一層
// 印章用滑鼠點一下是放回去，用鍵盤按（detail 0）卻是蓋下去，所以這裡要裝成滑鼠
const tap_=e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1})),see=e=>e&&!e.hidden&&e.getClientRects().length&&getComputedStyle(e).visibility!='hidden';
function back_(){if(D.open)return D.close(),1;if(PD.open)return unpause(),1;const h=document.querySelector('#tray .sp.up');if(h){tap_(h);return 1}
 {const x=['#hld .bk_l','#dys .op .x','.mc [data-k=no]','.mc [data-k=back]'].map(q=>AR.hidden&&document.querySelector('#dyv '+q)).find(see);if(x){x.click();return 1}}
 for(const[a,b]of[['arc','arx'],['look','dw'],['dw','dwx'],['read','rx'],['sht','shx'],['win','wx'],['bk2','bk2'],['ub','ub'],['back','back']]){const L=$(a);if(!see(L))continue;const x=a=='look'?$('dw'):$(b)||[...L.querySelectorAll('button')].filter(see).pop()||L;x.click();return 1}return 0}
const hl_=()=>$('game').classList.toggle('nohl',!O.h);hl_();
return{open:open_,keep:keep_,back:back_,tap:tap_,O,D,see,pad:null}})();
