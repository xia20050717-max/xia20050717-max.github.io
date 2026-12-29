// ══ 畫面最下面的隨身物品：公事包、錢包、筆記本、電話簿 ══
// 桌面、門口、樓下、家裡都帶著。打開以後都用 #arc 那一層，所以 Esc 和手把的返回照樣能關
const PACK=(()=>{const el=(t,c,h)=>{const e=document.createElement(t);e.className=c;e.innerHTML=h||'';return e},B=el('div','','<button data-b="case" aria-label="公事包"></button><button data-b="wal" aria-label="錢包"></button><button data-b="note" aria-label="筆記本"></button><button data-b="tel" aria-label="電話簿"></button>');B.id='bagb';B.hidden=true;document.body.append(B);
const NS='一二三四五',yes=(a,b)=>a?[b]:[];
// 正在忙別的：拿著印章、拖著紙、聽電話、撕傳真、教學，都不能翻包包
const busy_=()=>!!(busy||sel||document.querySelector('#tray .sp.up,.dr,#tut:not([hidden]),dialog[open]')||['read','fax','call','win'].some(i=>PCS.see($(i)))||document.body.classList.contains('spin')||S.tu);
const on_=()=>S&&S.d&&!['peek','arrival'].includes(view?.sc)&&/^(card|res|visit)$/.test(S.ph)&&$('over').hidden&&!PCS.see($('win'))&&!PCS.see($('call'))&&!S.tu&&!PCS.see($('tup'))&&!PCS.see($('pkz'));
// 每晚領了多少，寫進薪資單
const wage=()=>{if(S.ph=='card'&&(!S.w0||S.w0[0]!=S.n))S.w0=[S.n,S.m];if(S.ph=='pay'&&S.w0&&S.w0[0]==S.n&&!(S.wg||[]).some(w=>w[0]==S.n))(S.wg=S.wg||[]).push([S.n,Math.round((S.m-S.w0[1])*100)])};
CK.si(()=>{if(!S||!S.d)return void(B.hidden=true);wage();if(B.parentNode!=$('game'))$('game').append(B);B.hidden=!on_();B.classList.toggle('no',busy_())},150);
B.onclick=e=>{const b=e.target.closest('button');if(b&&!busy_())open(b.dataset.b)};
B.addEventListener('pointerenter',()=>{},true);{let h='';B.addEventListener('pointerover',e=>{const k=e.target.dataset?.b||'';if(k==h||e.pointerType!='mouse')return;h=k;if(k=='case'&&!busy_()){tone(1500,.03,.05,'square',900);hiss(.05,.12,1500,.09)}});B.addEventListener('pointerleave',()=>h='')}
const put=(c,h,back)=>{AR.innerHTML=`<div class="bgv ${c}">${h}</div><div class="arb"><button id="arx">${back?'放回去':'收起來'}</button></div>`;AR.hidden=false;paper();$('arx').onclick=()=>{paper();back?back():AR.hidden=true}},say=t=>{const s=AR.querySelector('.bsay');if(s)s.textContent=t},
// 從公事包打開的紙，看完回到公事包
sub=(f,b)=>{f();const x=$('arx');x.textContent='放回去';x.onclick=()=>{paper();b()}};
const open=k=>({case:()=>{heap=null;bag(0)},wal,note:()=>note(0),tel})[k]();
// ── 公事包：買來的東西隨便丟在裡面，右邊是襯布，縫線拆過 ──
const IT={water:['瓶蓋還沒轉開。','water'],bp:['媽媽的。早上一顆。','bp'],inh:['媽媽的。快用完的時候，按下去沒有聲音。','inh'],slp:['媽媽的。你比較需要。','slp'],lens:['邊緣有別人的指紋，擦不掉。','lens'],tape:['標籤是空白的。','tape'],pic:['層板上那張。','pic'],clk:['還在走。','clk']};
// 每次打開都亂成一堆，位置不一樣；可以用手撥開。heap 記住這一次的位置
let heap=null;
// 橫版的公事包是一長條，直版是方的：各自的格子
const TS=()=>LS?{n:10,c:5,x:64,dx:115,jx:10,y:45,dy:80,jy:5,r:30}:{n:9,c:3,x:58,dx:81,jx:13,y:60,dy:102,jy:13,r:48};
function toss(L){const g=TS(),cell=[...Array(g.n).keys()].sort(()=>Math.random()-.5),R=n=>(Math.random()*2-1)*n,big=L.flatMap(t=>Array(Math.min(3,t[1])).fill(t[0])).slice(0,9);return[...big.sort(()=>Math.random()-.5).map((i,k)=>[i,1,g.x+cell[k]%g.c*g.dx+R(g.jx),g.y+(cell[k]/g.c|0)*g.dy+R(g.jy),R(g.r)])]}
function stir(H){let d=null,z=20;H.onpointerdown=e=>{const b=e.target.closest('[data-k]');if(!b)return;const t=heap[b.dataset.k];d={b,t,x:e.clientX-t[2],y:e.clientY-t[3],X:e.clientX,Y:e.clientY,m:0,s:H.getBoundingClientRect().width/H.offsetWidth||1};b.style.zIndex=++z;b.setPointerCapture(e.pointerId)};
 H.onpointermove=e=>{if(!d)return;const dx=(e.clientX-d.X)/d.s,dy=(e.clientY-d.Y)/d.s;if(!d.m&&Math.hypot(dx,dy)<5)return;if(!d.m){d.m=1;d.x=d.t[2];d.y=d.t[3];hiss(.05,.1,1100,.09)}d.t[2]=Math.max(44,Math.min(H.offsetWidth-44,d.x+dx));d.t[3]=Math.max(44,Math.min(H.offsetHeight-44,d.y+dy));d.b.style.left=d.t[2]+'px';d.b.style.top=d.t[3]+'px'};
 H.onpointerup=H.onpointercancel=e=>{if(d?.m){H.dataset.m=1;setTimeout(()=>delete H.dataset.m,0)}d=null}}
function bag(o){const v=S.inv||{},L=[...['water','bp','inh','slp'].filter(i=>v[i]>0).map(i=>[i,v[i]]),...['lens','tape'].filter(i=>S.own[i]).map(i=>[i,1]),...PARK.inBag().map(i=>[i,1])],P=papers();
 put('bag',`<div class="slots">${(heap=heap||toss(L)).map((t,k)=>{const a=`data-k="${k}" style="left:${t[2]}px;top:${t[3]}px;rotate:${t[4]}deg"`;return t[1]?`<button data-i="${t[0]}" ${a} aria-label="${nm(t[0])}">${PARK.inBag().includes(t[0])?`<canvas class="shf" width="72" height="72" data-s="${t[0]}"></canvas>`:LS?DOTS.svg(t[0]):pxSvg(t[0])}</button>`:`<i class="jk ${t[0]}" ${a}></i>`}).join('')}</div><div class="lin${o?' op':''}"><button class="seam" aria-label="${o?'把襯布蓋回去':'襯布'}"></button>${o?`<div class="pps">${P.map((p,i)=>`<button data-p="${i}" class="${p.c}" style="--i:${i};--r:${[-3,2,-1,3,-2][i%5]}deg"><b>${p.t}</b><small>${p.s}</small></button>`).join('')}</div>`:''}</div><p class="bsay">${o?P.length?'':'空的。縫線拆過，又縫回去。':L.length?'':'還沒有買什麼。'}</p>`);
 stir(AR.querySelector('.slots'));
 // 一鍵整理：照格子排好、擺正
 if(L.length){const t=el('button','tidy','整理');t.type='button';t.onclick=()=>{const g=TS(),order=[...L.map(l=>l[0])];heap=[...heap].sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0])).map((t,k)=>[t[0],1,g.x+k%g.c*g.dx,g.y+(k/g.c|0)*g.dy,0]);paper();bag(o)};AR.querySelector('.arb').prepend(t)}
 DAY.bagBtn(AR.querySelector('.arb'));
AR.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(b.parentNode.dataset.m)return;tone(300,.05,.05);const i=b.dataset.i;say(nm(i)+'。'+IT[i][0]);if(PARK.inBag().includes(i)&&/^(card|res)$/.test(S.ph)&&!turned){const t=el('button','bk_','放回層板');t.onclick=()=>{PARK.unstow(i);heap=heap.filter(h=>h[0]!=i);bag(o)};AR.querySelector('.bsay').append(t)}});AR.querySelectorAll('.shf').forEach(c=>PARK.art(c.getContext('2d'),c.dataset.s));AR.querySelector('.seam').onclick=()=>{hiss(.18,.2,900);bag(!o)};AR.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>sub(P[b.dataset.p].f,()=>bag(1)))}
const nm=i=>i=='pic'?'相框':i=='clk'?'時鐘':BUY.find(b=>b[0]==i)[1].replace(/ .*$/,'');
// 夾層：留下來的紙條、偷留的影本、江遠的本子
const papers=()=>[...yes(S.f.note=='p',{t:'前任留給你的',s:'摺了四摺',c:'nt',f:()=>slipV('抽屜最深處',val(ALL.note.b),'字很小，寫得很快。')}),...kept().map(n=>({t:`第${NS[n]}夜的紙條`,s:NT[n].lu?'日曆紙':'紙很新',c:NT[n].lu?'nt':'nw',f:()=>slipV('門縫底下',NT[n].t,NT[n].a+'\n'+NT[n].b)})),...S.kp.map((id,j)=>({t:val(ALL[id].h),s:'影本',c:'cp',f:()=>{copies(j);$('arn')?.remove()}})),...yes(S.f.nobk,{t:'K-0217',s:'江遠的本子',c:'jb',f:()=>jb(0)})];
// 本子翻頁時，「收起來」一直是放回公事包
const jb=i=>{jbook(i);const g=()=>{const x=$('arx');x.textContent='放回去';x.onclick=()=>{paper();bag(1)};for(const k of['arb0','arn'])if($(k))$(k).addEventListener('click',()=>g());if(AR.querySelector('.cv'))AR.firstChild.addEventListener('click',()=>g())};g()};
const slipV=(h,t,m)=>{AR.innerHTML=`<div class="arp slv" tabindex="-1"><header><span>${h}</span></header><p>${t}</p><p class="fin">${m}</p></div><div class="arb"><button id="arx">放回去</button></div>`;AR.hidden=false;paper()};
// ── 錢包：鈔票、薪資單、沒繳的帳單、媽媽的照片 ──
// f：0 照片還夾著、1 我和妹妹、2 背面、3 媽媽、4 背面
function wal(f=0){const m=Math.max(0,Math.round(S.m*100)),K=Math.min(6,m/1e3|0),H=Math.min(9,m%1e3/100|0),C=m%100/10|0,t=S.st||{},G=[...yes(S.owe,['房租','昨天的 300 元，還欠著']),...yes(S.n&&S.st&&!t.power&&t.power!=null,['電費','20 元　逾期']),...yes(S.n&&S.st&&!t.tel&&t.tel!=null,['電話費','20 元　逾期，暫停通話'])],W=S.wg||[];
 put('wal gp_',`<div class="wl"><div class="cash" aria-label="${m} 元">${'<i class="k"></i>'.repeat(K)}${'<i class="h"></i>'.repeat(H)}</div><p class="sum">${yuan(S.m)}${C?`<small>零錢 ${C*10} 元</small>`:''}</p><div class="rc">${W.map(w=>`<p><b>薪資單　第${NS[w[0]]}夜</b><span>${w[1]<0?'倒扣 '+-w[1]:'實領 '+w[1]} 元</span></p>`).join('')}${G.map(g=>`<p class="due"><b>${g[0]}</b><span>${g[1]}</span></p>`).join('')}${W.length+G.length?'':'<p><span>還沒有領過薪水。</span></p>'}</div></div><button class="pwn" aria-label="照片"></button>${(S.vc||{})[3]==1?'<button class="sis">阿寧的便條</button>':''}${f?`<button class="mph${f%2?'':' bk'}${f>2?' mo':''}" aria-label="${['','你和妹妹','照片背面','媽媽的照片','照片背面'][f]}">${['','<i></i>','<span>「弄丟就不要回家。」\n阿寧</span>','<canvas width="128" height="146"></canvas>','<span>阿寧畢業那天。\n風很大。</span><u><b>夜 12</b>單程<small>日期磨掉了</small></u>'][f]}</button>`:''}<p class="bsay">${['','','','後面還有一張。媽。','公車票？我什麼時候搭的。'][f]}</p>`);
 AR.querySelector('.pwn').onclick=()=>{hiss(.08,.15,1600);wal(1)};const M=AR.querySelector('.mph');if(M)M.onclick=()=>{hiss(.08,.15,1600);wal((f+1)%5)};const c=AR.querySelector('canvas');if(c)photo(c,'mom');const s=AR.querySelector('.sis');if(s)s.onclick=()=>sub(()=>slipV('阿寧的字','「媽的藥我先墊了，一千二。你不要跟她講是我出的。」\n「對，我知道我還欠你六千。閉嘴。」','背面還有一行，比較潦草：「水不要喝。我沒在開玩笑。」'),()=>wal(0))}
// 年輕一點的媽媽：同一張像，壓成四色的老照片
function photo(c,w){const x=c.getContext('2d'),i=GR[w];x.fillStyle='#b8b8b8';x.fillRect(0,0,128,146);if(!i.naturalWidth)return void i.addEventListener('load',()=>photo(c,w),{once:true});x.drawImage(i,60,0,220,252,0,0,128,146);const D=x.getImageData(0,0,128,146),d=D.data,P=[[42,26,24],[112,74,48],[190,146,96],[238,218,176]],Y=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(let k=0;k<128*146;k++){const a=k%128,b=k/128|0,v=d[k*4]/255*3.3-.2+(Y[(b&3)*4+(a&3)]-7.5)/16,p=P[Math.max(0,Math.min(3,Math.round(v)))];d[k*4]=p[0];d[k*4+1]=p[1];d[k*4+2]=p[2]}x.putImageData(D,0,0)}
// ── 筆記本：今天要記得、見過的人、對不上的事 ──
const who_=()=>{const f=S.f,v=S.v,P=[];const a=(n,...l)=>{const t=l.flat().filter(Boolean);t.length&&P.push([n,t])},c=n=>(S.dn||[]).filter(x=>x[0]==n).map(x=>x[1]);
 a(nmB(),v[0]&&'茶葉蛋，給了一顆。',S.kb>1&&'說他姓陸。',v[2]&&'來過第二次。',v[4]&&'今天沒帶茶葉蛋。');
 a('小許','我之前坐這個位子。',f.note&&'留了一張紙條。',S.u.d1&&'「自行離職」。');a('秋霞','每張表的「打字」都是她。還沒見過。',c('打字房'));
 a('余太太',v[1]&&'手上有麵粉。',f.bus&&'藍色便當盒，蓋子有凹痕。',f.wife&&'說送回來的不是原來那個。');a('江遠',f.jy&&'下雨，他有兩把傘。',f.nobk&&'本子給我了。');a('阿寧',c('阿寧'));a('警衛',c('警衛室'));a('陳太太',f.mei&&'化妝間。領子擦得很白。');return P},
todo=()=>{const v=S.inv||{},t=S.st||{};return[[S.owe?'房租，連昨天的，六百':'房租三百',0],['媽媽的藥：血壓、噴的',v.bp>0&&v.inh>0],['水',v.water>0],['電話費，不然阿寧打不進來',0],...yes(S.own.cat,['巷口那隻',!!((S.fed||{})[S.n])])]};
function note(n,dir){const M=(S.mm||[]).slice(-9),T=['今天要記得','見過的人','對不上的事'],H=[()=>`<ul class="td">${todo().map(x=>`<li class="${x[1]?'ok':''}">${x[0]}</li>`).join('')}</ul>`,()=>who_().map(p=>`<h3>${p[0]}</h3><p>${p[1].join('<br>')}</p>`).join(''),()=>M.length?M.map(m=>`<div class="mm"><small>第${NS[m.n]}夜　${val(ALL[m.i].h)}</small><p><u>${m.v[0]}</u><i>？</i><u>${m.v[1]}</u></p></div>`).join(''):'<p>還沒有。</p>'];
 put('nbk gp_ sd_',`<div class="pg">${T.map((t,i)=>`<div class="fl p${i}"><h2>${t}</h2>${H[i]()}</div>`).join('')}</div><button class="prv" aria-label="翻回上一頁"></button><button class="nxt" aria-label="翻到下一頁"></button><small class="no"></small>`);
 // 一段寫不下就自己接到下一頁
 const F=[...AR.querySelectorAll('.fl')],P=F.flatMap((f,i)=>Array.from({length:Math.max(1,Math.ceil((f.scrollWidth+22)/(f.offsetWidth+22)-.05))},(_,k)=>[i,k]));n=(n%P.length+P.length)%P.length;
 F.forEach((f,i)=>{f.style.visibility=i==P[n][0]?'':'hidden';if(i==P[n][0])f.style.translate=`${-P[n][1]*(f.offsetWidth+22)}px 0`});
 AR.querySelector('.no').textContent=`${n+1} / ${P.length}`;const B=AR.querySelector('.nbk'),prv=B.querySelector('.prv');prv.hidden=!n;
 const to=d=>{if(d<0&&!n)return;hiss(.09,.14,2400);note(n+d,d)};B.querySelector('.nxt').onclick=()=>to(1);prv.onclick=()=>to(-1);
 // 也可以直接往旁邊撥
 let x0=null;B.onpointerdown=e=>x0=e.clientX;B.onpointerup=e=>{if(x0!=null&&Math.abs(e.clientX-x0)>50)to(e.clientX<x0?1:-1);x0=null};
 if(dir&&!still)B.querySelector('.pg').animate([{clipPath:dir>0?'inset(0 100% 0 0)':'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0)'}],{duration:220,easing:'steps(7)'})}
// ── 電話簿 ──
const TB=()=>[['媽','家裡','2-0417'],['阿寧','急診護理站','2-7119'],['督導室','四樓','分機 401'],['打字房','地下一樓','分機 102'],['警衛室','一樓','分機 100'],...yes(S.f.wife||S.v[1],['余太太','早餐店','2-3308'])];
const rows=()=>`<ul>${TB().map(t=>`<li><b>${t[0]}</b><span>${t[1]}</span><i>${t[2]}</i></li>`).join('')}</ul><p class="old">小許　<s>2-0733</s></p>`;
const pageOf=L=>`<ul>${L.map(t=>`<li><b>${t[0]}</b><span>${t[1]}</span><i>${t[2].replace('分機 ','')}</i></li>`).join('')}</ul>`;
function tel(){const L=TB(),out=t=>t[2][0]=='2';put('tbk gp_ sd_',`<section><h2>外線</h2>${pageOf(L.filter(out))}<p class="old">小許　<s>2-0733</s></p></section><section><h2>台內分機</h2>${pageOf(L.filter(t=>!out(t)))}</section>`)}
return{rows,open,bag,wal,note,tel,busy:busy_}})();
