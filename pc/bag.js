// ══ 畫面最下面的隨身物品：公事包、錢包、筆記本、電話簿 ══
// 桌面、門口、樓下、家裡都帶著。打開以後都用 #arc 那一層，所以 Esc 和手把的返回照樣能關
const PACK=(()=>{const el=(t,c,h)=>{const e=document.createElement(t);e.className=c;e.innerHTML=h||'';return e},B=el('div','','<button data-b="case" aria-label="公事包"></button><button data-b="wal" aria-label="錢包"></button><button data-b="note" aria-label="筆記本"></button><button data-b="tel" aria-label="電話簿"></button>');B.id='bagb';B.hidden=true;document.body.append(B);
const NS='一二三四五',yes=(a,b)=>a?[b]:[];
// 正在忙別的：拿著印章、拖著紙、聽電話、撕傳真、教學，都不能翻包包
const busy_=()=>!!(busy||sel||document.querySelector('#tray .sp.up,.dr,#tut:not([hidden]),dialog[open]')||['read','fax','call','win'].some(i=>PCS.see($(i)))||document.body.classList.contains('spin')||S.tu);
const on_=()=>S&&S.d&&view?.sc!='peek'&&/^(card|res|visit|pay|hm|hx|jy)$/.test(S.ph)&&!PCS.see($('win'))&&!PCS.see($('call'))&&!S.tu&&!PCS.see($('tup'))&&!PCS.see($('pkz'));
// 每晚領了多少，寫進薪資單
const wage=()=>{if(S.ph=='card'&&(!S.w0||S.w0[0]!=S.n))S.w0=[S.n,S.m];if(S.ph=='pay'&&S.w0&&S.w0[0]==S.n&&!(S.wg||[]).some(w=>w[0]==S.n))(S.wg=S.wg||[]).push([S.n,Math.round((S.m-S.w0[1])*100)])};
CK.si(()=>{if(!S||!S.d)return void(B.hidden=true);wage();{const h=/^(card|res|visit)$/.test(S.ph)?$('game'):document.body;if(B.parentNode!=h)h.append(B)}B.hidden=!on_();B.classList.toggle('no',busy_())},150);
B.onclick=e=>{const b=e.target.closest('button');if(b&&!busy_())open(b.dataset.b)};
B.addEventListener('pointerenter',()=>{},true);{let h='';B.addEventListener('pointerover',e=>{const k=e.target.dataset?.b||'';if(k==h||e.pointerType!='mouse')return;h=k;if(k=='case'&&!busy_()){tone(1500,.03,.05,'square',900);hiss(.05,.12,1500,.09)}});B.addEventListener('pointerleave',()=>h='')}
const put=(c,h,back)=>{AR.innerHTML=`<div class="bgv ${c}">${h}</div><div class="arb"><button id="arx">${back?'放回去':'收起來'}</button></div>`;AR.hidden=false;paper();$('arx').onclick=()=>{paper();back?back():AR.hidden=true}},say=t=>{const s=AR.querySelector('.bsay');if(s)s.textContent=t},
// 從公事包打開的紙，看完回到公事包
sub=(f,b)=>{f();const x=$('arx');x.textContent='放回去';x.onclick=()=>{paper();b()}};
const open=k=>({case:()=>bag(0),wal,note:()=>note(0),tel})[k]();
// ── 公事包：六格放買來的東西，右邊是襯布，縫線拆過 ──
const IT={water:['瓶蓋還沒轉開。','water'],bp:['媽媽的。早上一顆。','bp'],inh:['媽媽的。快用完的時候，按下去沒有聲音。','inh'],slp:['媽媽的。你比較需要。','slp'],lens:['邊緣有別人的指紋，擦不掉。','lens'],tape:['標籤是空白的。','tape']};
function bag(o){const v=S.inv||{},L=[...['water','bp','inh','slp'].filter(i=>v[i]>0).map(i=>[i,v[i]]),...['lens','tape'].filter(i=>S.own[i]).map(i=>[i,1])],P=papers();
 put('bag',`<div class="slots">${Array.from({length:6},(_,i)=>{const t=L[i];return t?`<button data-i="${t[0]}" aria-label="${nm(t[0])}">${pxSvg(t[0])}${t[1]>1?`<b>${t[1]}</b>`:''}</button>`:'<i></i>'}).join('')}</div><div class="lin${o?' op':''}"><button class="seam" aria-label="${o?'把襯布蓋回去':'襯布'}"></button>${o?`<div class="pps">${P.map((p,i)=>`<button data-p="${i}" class="${p.c}" style="--i:${i};--r:${[-3,2,-1,3,-2][i%5]}deg"><b>${p.t}</b><small>${p.s}</small></button>`).join('')}</div>`:''}</div><p class="bsay">${o?P.length?'':'空的。縫線拆過，又縫回去。':L.length?'':'還沒有買什麼。'}</p>`);
 AR.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{tone(300,.05,.05);say(nm(b.dataset.i)+'。'+IT[b.dataset.i][0])});AR.querySelector('.seam').onclick=()=>{hiss(.18,.2,900);bag(!o)};AR.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>sub(P[b.dataset.p].f,()=>bag(1)))}
const nm=i=>BUY.find(b=>b[0]==i)[1].replace(/ .*$/,'');
// 夾層：留下來的紙條、偷留的影本、江遠的本子
const papers=()=>[...yes(S.f.note=='p',{t:'前任留給你的',s:'摺了四摺',c:'nt',f:()=>slipV('抽屜最深處',val(ALL.note.b),'字很小，寫得很快。')}),...kept().map(n=>({t:`第${NS[n]}夜的紙條`,s:NT[n].lu?'日曆紙':'紙很新',c:NT[n].lu?'nt':'nw',f:()=>slipV('門縫底下',NT[n].t,NT[n].a+'\n'+NT[n].b)})),...S.kp.map((id,j)=>({t:val(ALL[id].h),s:'影本',c:'cp',f:()=>{copies(j);$('arn')?.remove()}})),...yes(S.f.nobk,{t:'K-0217',s:'江遠的本子',c:'jb',f:()=>jb(0)})];
// 本子翻頁時，「收起來」一直是放回公事包
const jb=i=>{jbook(i);const g=()=>{const x=$('arx');x.textContent='放回去';x.onclick=()=>{paper();bag(1)};for(const k of['arb0','arn'])if($(k))$(k).addEventListener('click',()=>g());if(AR.querySelector('.cv'))AR.firstChild.addEventListener('click',()=>g())};g()};
const slipV=(h,t,m)=>{AR.innerHTML=`<div class="arp slv" tabindex="-1"><header><span>${h}</span></header><p>${t}</p><p class="fin">${m}</p></div><div class="arb"><button id="arx">放回去</button></div>`;AR.hidden=false;paper()};
// ── 錢包：鈔票、薪資單、沒繳的帳單、媽媽的照片 ──
let flip_=0; // 0 妹妹、1 背面、2 媽媽、3 背面
function wal(f=0){flip_=f;const m=Math.max(0,Math.round(S.m*100)),K=Math.min(6,m/1e3|0),H=Math.min(9,m%1e3/100|0),C=m%100/10|0,t=S.st||{},G=[...yes(S.owe,['房租','昨天的 300 元，還欠著']),...yes(S.n&&S.st&&!t.power&&t.power!=null,['電費','20 元　逾期']),...yes(S.n&&S.st&&!t.tel&&t.tel!=null,['電話費','20 元　逾期，暫停通話'])],W=S.wg||[];
 put('wal',`<div class="wl"><div class="cash" aria-label="${m} 元">${'<i class="k"></i>'.repeat(K)}${'<i class="h"></i>'.repeat(H)}</div><p class="sum">${yuan(S.m)}${C?`<small>零錢 ${C*10} 元</small>`:''}</p><div class="rc">${W.map(w=>`<p><b>薪資單　第${NS[w[0]]}夜</b><span>${w[1]<0?'倒扣 '+-w[1]:'實領 '+w[1]} 元</span></p>`).join('')}${G.map(g=>`<p class="due"><b>${g[0]}</b><span>${g[1]}</span></p>`).join('')}${W.length+G.length?'':'<p><span>還沒有領過薪水。</span></p>'}</div></div><div class="wr"><button class="mph${f%2?' bk':''}" aria-label="${['妹妹的照片','照片背面','媽媽的照片','照片背面'][f]}">${f==1?'<span>「弄丟就不要回家。」\n阿寧</span>':f==3?'<span>阿寧畢業那天。\n風很大。</span><u><b>夜 12</b>單程<small>日期磨掉了</small></u>':'<canvas width="84" height="96"></canvas>'}</button>${(S.vc||{})[3]==1?'<button class="sis">阿寧的便條</button>':''}</div><p class="bsay">${['','','後面還有一張。媽。','公車票？我什麼時候搭的。'][f]}</p>`);
 AR.querySelector('.mph').onclick=()=>{hiss(.08,.15,1600);wal((flip_+1)%4)};const c=AR.querySelector('canvas');if(c)photo(c,f?'mom':'ning');const s=AR.querySelector('.sis');if(s)s.onclick=()=>sub(()=>slipV('阿寧的字','「媽的藥我先墊了，一千二。你不要跟她講是我出的。」\n「對，我知道我還欠你六千。閉嘴。」','背面還有一行，比較潦草：「水不要喝。我沒在開玩笑。」'),()=>wal(0))}
// 年輕一點的媽媽：同一張像，壓成四色的老照片
function photo(c,w){const x=c.getContext('2d'),i=GR[w];x.fillStyle='#b8b8b8';x.fillRect(0,0,84,96);if(!i.naturalWidth)return void i.addEventListener('load',()=>photo(c,w),{once:true});w=='ning'?x.drawImage(i,64,0,206,236,0,0,84,96):x.drawImage(i,60,0,220,252,0,0,84,96);const D=x.getImageData(0,0,84,96),d=D.data,P=[[42,26,24],[112,74,48],[190,146,96],[238,218,176]],Y=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(let k=0;k<84*96;k++){const a=k%84,b=k/84|0,v=d[k*4]/255*3.3-.2+(Y[(b&3)*4+(a&3)]-7.5)/16,p=P[Math.max(0,Math.min(3,Math.round(v)))];d[k*4]=p[0];d[k*4+1]=p[1];d[k*4+2]=p[2]}x.putImageData(D,0,0)}
// ── 筆記本：今天要記得、見過的人、對不上的事 ──
const who_=()=>{const f=S.f,v=S.v,P=[];const a=(n,...l)=>{const t=l.flat().filter(Boolean);t.length&&P.push([n,t])},c=n=>(S.dn||[]).filter(x=>x[0]==n).map(x=>x[1]);
 a(nmB(),v[0]&&'茶葉蛋，給了一顆。',S.kb>1&&'說他姓陸。',v[2]&&'來過第二次。',v[4]&&'今天沒帶茶葉蛋。');
 a('小許','我之前坐這個位子。',f.note&&'留了一張紙條。',S.u.d1&&'「自行離職」。');a('秋霞','每張表的「打字」都是她。還沒見過。',c('打字房'));
 a('余太太',v[1]&&'手上有麵粉。',f.bus&&'藍色便當盒，蓋子有凹痕。',f.wife&&'說送回來的不是原來那個。');a('江遠',f.jy&&'下雨，他有兩把傘。',f.nobk&&'本子給我了。');a('阿寧',c('阿寧'));a('警衛',c('警衛室'));a('陳太太',f.mei&&'化妝間。領子擦得很白。');return P},
todo=()=>{const v=S.inv||{},t=S.st||{};return[[S.owe?'房租，連昨天的，六百':'房租三百',0],['媽媽的藥：血壓、噴的',v.bp>0&&v.inh>0],['水',v.water>0],['電話費，不然阿寧打不進來',0],...yes(S.own.cat,['巷口那隻',!!((S.fed||{})[S.n])])]};
function note(k){const M=(S.mm||[]).slice(-9),T=['今天要記得','見過的人','對不上的事'],H=[()=>`<ul class="td">${todo().map(x=>`<li class="${x[1]?'ok':''}">${x[0]}</li>`).join('')}</ul>`,()=>who_().map(p=>`<h3>${p[0]}</h3><p>${p[1].join('<br>')}</p>`).join(''),()=>M.length?M.map(m=>`<div class="mm"><small>第${NS[m.n]}夜　${val(ALL[m.i].h)}</small><p><u>${m.v[0]}</u><i>？</i><u>${m.v[1]}</u></p></div>`).join(''):'<p>還沒有。</p>'];
 put('nbk',`<nav>${T.map((t,i)=>`<button data-t="${i}" aria-pressed="${i==k}">${t}</button>`).join('')}</nav><div class="pg p${k} arp">${H[k]()}</div>`);AR.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>note(+b.dataset.t))}
// ── 電話簿 ──
const TB=()=>[['媽','家裡','2-0417'],['阿寧','急診護理站','2-7119'],['督導室','四樓','分機 401'],['打字房','地下一樓','分機 102'],['警衛室','一樓','分機 100'],...yes(S.f.wife||S.v[1],['余太太','早餐店','2-3308'])];
const rows=()=>`<ul>${TB().map(t=>`<li><b>${t[0]}</b><span>${t[1]}</span><i>${t[2]}</i></li>`).join('')}</ul><p class="old">小許　<s>2-0733</s></p>`;
function tel(){put('tbk',`<h2>電話簿</h2>${rows()}`)}
return{rows,open,bag,wal,note,tel,busy:busy_}})();
