// ══ 白天：地圖、時間、五個地點、報紙、索引卡 ══
// 起床 12:00，18:00 前到電視台簽到。時間只在三種時候走：確認出發、做完花時間的事、自己選擇等。看字、看地圖、翻資料都不走
const DAY=(()=>{const T=DAYT,{HM,DUE,PL,FARE,route,where,EV,REL,twin,PP}=T,Z=%DZ%,q=s=>V&&V.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);e.className=c;if(t=='button')e.type='button';e.innerHTML=h||'';return e};
let V=null,tk=0,pick_=null,by='',zoom=1,pan_=[0,0],adv=null;
const D=()=>S.dy,N=()=>S.dy.n,ev=()=>S.ev=S.ev||{},pay_=m=>S.m=Math.round((S.m-m)*10)/10,did=k=>!!(D().x||{})[k],mark=k=>{(D().x=D().x||{})[k]=1},here=p=>where(p,N(),D().t)==D().at,name=p=>PL[p].n;
const fast=a=>{const r=route(a,'tv');return r?r.length>1&&S.m>=FARE?r[1]:r[0]:0};
// ── 開始、結束 ──
const need=()=>LS&&S&&S.d&&S.n>0&&S.n<5&&!(S.dy&&S.dy.n==S.n&&S.dy.done);
function start(){if(!S.dy||S.dy.n!=S.n)S.dy={n:S.n,t:720,at:'home',x:{}};S.dy.log=1;S.ph='day';save();scene()}
{const o=intro;intro=function(){if(!need())return o();if(S.dy&&S.dy.n==S.n&&S.dy.log)return start();S.dy={n:S.n,t:720,at:'home',x:{},log:1};o();if(!$('page').querySelector('.logs'))start()};
 const r=resume;resume=function(){if(S.ph=='day'){pzV(1);return start()}r()}}
// ── 外框：上面一條是日期、鐘、現金、上班時間 ──
function mount(c,amb_){clearInterval(tk);adv=null;show('stairs','mus','',amb_);V=el('div',c);V.id='dyv';V.innerHTML='<div id="dyh"></div>';$('page').append(V);hud()}
function hud(){const d=D(),h=q('#dyh');if(!h)return;const a=(d.t%720)/2,m=d.t%60*6,late=d.t>=DUE;h.innerHTML=`<b>港曆 62 年 4 月 ${d.n} 日</b><span class="ck"><i style="rotate:${a}deg"></i><i class="m" style="rotate:${m}deg"></i></span><b class="tm">${HM(d.t)}</b><span>${name(d.at)}</span><span class="r">現金 ${yuan(S.m)}</span><span class="r${late?' bad':''}">18:00 前到電視台</span>`}
const spend=m=>{D().t+=m;save();hud()},left=m=>D().t+m+fast(D().at)>DUE,lateTag=m=>left(m)?`<em>會超過六點，才到得了電視台</em>`:'';
function toast(t){V.querySelectorAll('.dyt').forEach(e=>e.remove());const e=el('div','dyt',t);e.setAttribute('role','status');V.append(e);later(()=>e.remove(),2600)}
const bagBtns=()=>`<div class="dyb"><button type="button" data-a="ix">索引卡${Object.keys(ev()).length?`<small>${Object.keys(ev()).length}</small>`:''}</button><button type="button" data-a="np">報紙</button><button type="button" data-a="map">看地圖</button></div>`;
const bar=()=>{q('.dyb')?.remove();V.insertAdjacentHTML('beforeend',bagBtns());V.querySelectorAll('.dyb button').forEach(b=>b.onclick=()=>{if(b.dataset.a=='ix')return index();if(b.dataset.a=='np')return reader();cut(map)})};
// ── 地圖 ──
function map(){const d=D();mount('map','wind');pick_=null;by='';const w=el('div','mpw',`<div class="mp"><svg viewBox="0 0 960 540" aria-hidden="true"></svg>${Object.keys(PL).map(k=>`<button type="button" class="pin${k==d.at?' at':''}${k=='tv'?' tv':''}" data-p="${k}" style="left:${PL[k].x}px;top:${PL[k].y}px"><i></i><b>${name(k)}</b></button>`).join('')}</div>`);
 V.prepend(w);V.append(el('div','mz','<button type="button" data-z="1" aria-label="放大">＋</button><button type="button" data-z="-1" aria-label="縮小">－</button>'),el('div','mc'));
 w.querySelectorAll('.pin').forEach(b=>b.onclick=()=>{if(!w.dataset.m)choose(b.dataset.p)});V.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>setZ(zoom+.4*b.dataset.z));
 w.onwheel=e=>{e.preventDefault();setZ(zoom-Math.sign(e.deltaY)*.2)};let g=null;w.onpointerdown=e=>g={x:e.clientX,y:e.clientY,p:[...pan_],m:0,s:w.getBoundingClientRect().width/w.offsetWidth||1};w.onpointermove=e=>{if(!g)return;const x=(e.clientX-g.x)/g.s,y=(e.clientY-g.y)/g.s;if(!g.m&&Math.hypot(x,y)<6)return;g.m=1;pan_=[g.p[0]+x,g.p[1]+y];setZ(zoom)};w.onpointerup=w.onpointerleave=()=>{if(g&&g.m){w.dataset.m=1;setTimeout(()=>delete w.dataset.m,0)}g=null};
 setZ(zoom);card_()}
function setZ(z){zoom=Math.max(1,Math.min(2.2,z));const W=646,H=504;pan_=[Math.min(0,Math.max(W-W*zoom,pan_[0])),Math.min(0,Math.max(H-H*zoom,pan_[1]))];const m=q('.mp');if(m){m.style.transform=`translate(${pan_[0]}px,${pan_[1]}px) scale(${zoom})`;m.style.setProperty('--k',1/zoom)}const b=V.querySelectorAll('.mz button');b[0].disabled=zoom>=2.2;b[1].disabled=zoom<=1}
function choose(k){pick_=k==D().at?null:k;const r=pick_&&route(D().at,k);by=r?r.length>1&&S.m>=FARE?'bus':'walk':'';tone(420,.04,.05);card_()}
const trip=()=>{const r=route(D().at,pick_);return by=='bus'?r[1]:r[0]};
// 右邊那張紙：先看要多久、多少錢，按「前往」才算數
function card_(){const d=D(),c=q('.mc'),P=pick_&&PL[pick_];V.querySelectorAll('.pin').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p==pick_));const a=PL[d.at];q('.mp svg').innerHTML=P?`<path d="M${a.x} ${a.y}L${P.x} ${P.y}"/>`:'';
 if(!P){c.innerHTML=`<h2>要去哪裡</h2><div class="ls_">${Object.keys(PL).map(k=>{const r=route(d.at,k);return`<button type="button" data-p="${k}"${k==d.at?' disabled':''}><b>${name(k)}</b><span>${k==d.at?'現在在這裡':`${r[r.length-1]} 分`}</span></button>`}).join('')}</div><div class="ft"><button type="button" class="b2" data-k="back">回${name(d.at)}</button><button type="button" class="b1" data-p="tv">前往電視台</button></div>`}
 else{const r=route(d.at,pick_),m=trip(),t=d.t+m,tv=pick_=='tv',end=tv?t:t+(()=>{const x=route(pick_,'tv');return x.length>1&&S.m-(by=='bus'?FARE:0)>=FARE?x[1]:x[0]})(),o=P.o,shut=o&&(t<o[0]?`到的時候還沒開，${HM(o[0])} 才開。`:t>=o[1]?'到的時候已經收了。':'');
  c.innerHTML=`<h2>${P.n}</h2><p>${P.h}</p><div class="wy">${r.map((x,i)=>`<button type="button" data-w="${i?'bus':'walk'}" aria-pressed="${(i?'bus':'walk')==by}"${i&&S.m<FARE?' disabled':''}><b>${i?'公車':'走路'}</b><span>${x} 分　${i?yuan(FARE):'不用錢'}</span></button>`).join('')}</div><p class="ar"><span>到的時候</span><b>${HM(t)}</b></p><p class="ar"><span>剩下現金</span><b>${yuan(Math.round((S.m-(by=='bus'?FARE:0))*10)/10)}</b></p>${shut?`<p class="nt">${shut}</p>`:''}${end>DUE?`<p class="nt bad">${tv?`會遲到 ${end-DUE} 分鐘。扣 50 元，督導會記。`:`再趕回電視台是 ${HM(end)}，會遲到。扣 50 元，督導會記。`}</p>`:tv&&t<DUE?`<p class="nt">早 ${DUE-t} 分鐘。到了就不再出門。</p>`:''}<div class="ft"><button type="button" class="b2" data-k="no">取消</button><button type="button" class="b1" data-k="go">${tv?'前往電視台':'前往'}</button></div>`}
 c.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>choose(b.dataset.p));c.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{by=b.dataset.w;tone(420,.04,.05);card_()});
 const k=s=>c.querySelector(`[data-k=${s}]`);if(k('back'))k('back').onclick=()=>cut(scene);if(k('no'))k('no').onclick=()=>choose(d.at);if(k('go'))k('go').onclick=e=>{e.currentTarget.disabled=true;go_()}}
function go_(){const d=D(),to=pick_,m=trip();if(by=='bus')pay_(FARE);d.t+=m;d.at=to;save();by=='bus'?(hiss(.7,.3,500),tone(70,.8,.12,'sawtooth',55)):[0,.28,.56,.84].forEach(a=>hiss(.05,.25,700,a));cut(to=='tv'?station:scene,420)}
// ── 電視台：簽到，等到打卡 ──
function station(){const d=D(),L=d.t-DUE,n=N();mount('stn','hum');if(L>0&&!d.fine){d.fine=1;S.m=Math.max(0,S.m);pay_(Math.min(S.m,.5));S.b=Math.max(1,S.b-4)}d.at='tv';save();hud();
 const p=el('div','sgn',`<h1>管理室</h1><p>${L>0?`簽到簿上已經寫好你的名字，後面是「${HM(d.t)}」。旁邊蓋了一個小小的「遲」。扣 50 元。`:`你在簽到簿上寫了名字，${HM(d.t)}。${L<-60?'警衛抬頭看了一下鐘。':'前面一格是空的。'}`}</p><p>${T.SLEEP[n]}</p><button type="button" class="b1" id="dyq">${n==4?'下樓打卡':'起床'}</button>`);V.append(p);q('#dyq').onclick=()=>{paper();d.done=1;S.ph='intro';save();cut(intro)}}
// ── 對話框 ──
function box(){let b=q('#dys');if(!b){b=el('div','','<b class="nm"></b><p></p><div class="op"></div>');b.id='dys';V.append(b)}V.classList.add('tk');return b}
const shut=()=>{clearInterval(tk);adv=null;q('#dys')?.remove();V.classList.remove('tk');things()};
const VOI={媽媽:210,阿寧:260,老闆:120,阿標伯:105,陸督導:115,護士:240};
// 一句一句出來，點一下或空白鍵：先跑完這句，再按就下一句
function say_(who,L,then){const b=box(),P=b.querySelector('p'),O=b.querySelector('.op'),v=V;b.querySelector('.nm').textContent=who;b.querySelector('.nm').hidden=!who;let i=0;V.querySelectorAll('.hs').forEach(e=>e.disabled=true);
 const line=()=>{O.innerHTML='';b.classList.remove('mor');const t=L[i],w=/^[「『]/.test(t);let n=0;clearInterval(tk);const fin=()=>{clearInterval(tk);P.textContent=t;if(i<L.length-1){b.classList.add('mor');adv=()=>{i++;line()}}else{adv=null;then()}};if(still)return fin();P.innerHTML='<span></span><s></s>';adv=fin;tk=setInterval(()=>{if(V!==v||!v.isConnected)return clearInterval(tk);if(++n>=t.length)return fin();P.firstChild.textContent=t.slice(0,n);P.lastChild.textContent=t.slice(n);if(w&&n%2)tone(VOI[who]||150,.03,.045,'triangle')},38)};b.onclick=e=>{if(!e.target.closest('button')&&adv)adv()};line()}
addEventListener('keydown',e=>{if(!V||!V.isConnected||!q('#dys')||!AR.hidden||e.target.closest?.('button,input'))return;if((e.key==' '||e.key=='Enter')&&adv){e.preventDefault();adv()}});
// 選項：m 要花幾分鐘、c 要多少錢（百元）。都寫在鈕上，按了才扣
function opts(L){const O=q('#dys .op');if(!O)return;O.innerHTML='';for(const o of[...L.filter(Boolean),{t:'離開',run:shut,x:1}]){const b=el('button',o.x?'x':'',`<b>${o.t}</b>${o.m||o.c?`<span>${[o.m&&o.m+' 分',o.c&&yuan(o.c)].filter(Boolean).join('　')}</span>`:''}${o.m?lateTag(o.m):''}`);b.disabled=!!(o.c&&S.m<o.c);b.onclick=()=>{tone(360,.04,.05);if(o.c)pay_(o.c);if(o.m){spend(o.m);hiss(.3,.12,900)}hud();o.run()};O.append(b)}}
// 記到索引卡上
function add(i,more={}){if(ev()[i])return;ev()[i]={n:N(),t:D().t,...more};save();toast('寫進索引卡：'+EV[i].t);hiss(.12,.25,2400);bar()}
const keep=(i,t,back,more)=>ev()[i]?null:{t,run:()=>{add(i,more);back()}};
// 問答：一題一題，問過就不見。ev 是可以記下來的那一句
function ask(who,Q,o=[]){const again=()=>opts([...Q.filter(x=>!did('q'+x.q)).map(x=>({t:x.q,run:()=>{mark('q'+x.q);say_(who,x.a,()=>x.ev&&!ev()[x.ev]?opts([keep(x.ev,'記下來',again,{g:name(D().at)}),{t:'問別的',run:again}]):again())}})),...o]);again()}
// ── 場景：[圖名, 名稱, 動作, 位置]。沒有位置就用 dz.json 的 ──
const R=()=>S.f&&N(),SC_={
home(){const n=R(),mom=where('mom',n,D().t),L=[];const eat=D().t<840&&!did('eat');
 if(mom=='home')L.push(['h_mom','媽媽',()=>eat?say_('媽媽',['「來吃，飯要冷了。」'],()=>opts([{t:'坐下來一起吃',m:40,run:lunch}])):say_('媽媽',[did('eat')?'「你去躺一下，臉色不好。」':'「你晚上幾點出門？我先把湯留起來。」'],()=>opts([]))]);
 L.push(['h_food','午餐',()=>did('eat')?say_('',['碗已經洗好了。'],()=>opts([])):mom=='home'&&eat?say_('',['兩菜一湯。湯用的是買來的水。'],()=>opts([{t:'坐下來一起吃',m:40,run:lunch}])):say_('',[S.hos?'冰箱裡有上次剩的飯。':'她把飯蓋在鍋子裡。'],()=>opts([{t:'熱一熱，自己吃',m:20,run:()=>{mark('eat');say_('',['你站著吃完了。'],()=>opts([]))}}]))]);
 L.push(['h_tv','電視',()=>{const i=(S.d[n-1]||[]).find(i=>S.f[i]=='p'&&X[i]&&X[i].w);say_('',[i?`午間新聞在重播昨晚的：「${T.cl(ALL[i].h)}」。`:'午間新聞一直在播天氣。','主播換了領帶，稿子沒有換。'],()=>opts([]))}],
 ['h_rad','收音機',()=>S.sw?radio2():say_('',[T.RADIO[n]],()=>opts([]))],['h_tel','電話',()=>say_('',S.st&&S.st.tel===false?['話筒裡沒有聲音。電話費還沒繳。']:['你撥了阿寧的號碼。',n==2&&hn()?'她同事接的，說她在忙。沒有說忙什麼。':T.TEL[n]],()=>opts([]))],
 ['h_mail','信箱',()=>say_('',[T.MAIL[n]],()=>opts([]))],['h_case','公事包',()=>index()],
 ['h_bed','床',()=>did('nap')?say_('',['被子還是溫的。'],()=>opts([])):say_('',['再睡兩個小時，晚上比較不會看錯。'],()=>opts([{t:'躺一下',m:120,run:()=>{mark('nap');if(S.r<2)S.r=2;else S.full=(S.full||0)+1;save();say_('',['你沒有設鬧鐘，還是準時醒了。','今晚第一次出錯，應該還看得出來。'].slice(0,2),()=>opts([]))}}]))],['h_bill','帳單',bills]);return L},
shop(){const n=R(),L=[],away=where('owner',n,D().t)!='shop',b=where('biao',n,D().t)=='shop';
 if(!away)L.push(['#own','老闆',()=>say_('老闆',[SHOPV.ILL()?'「……你坐，我坐著講。」':D().t<780?'「這麼早。」':'「自己看。」'],()=>ask('老闆',T.OWN[n],[!did('sit')&&{t:'坐一下，陪他顧店',m:30,run:()=>{mark('sit');say_('',sit(n),()=>opts([]))}}]))]);
 else L.push(['#own','字條',()=>say_('',['櫃台上壓著一張紙：「今天不開，要的自己拿，錢放盤子。」'],()=>opts([]))]);
 if(b)L.push(['b_biao','阿標伯',()=>biao()]);else L.push(['b_cup','搪瓷杯',()=>cup()]);
 L.unshift(['#shelf','貨架',()=>say_(away?'':'老闆',away?['架上貼著價錢，跟昨天晚上一樣。']:['「那些傍晚才賣，現在在點貨。」','「點不完的。」'],()=>opts([]))]);L.push(['b_news','過期報紙',()=>say_(away?'':'老闆',S.pp?.p311?['你已經有一份了。']:[away?'一疊過期報紙，用繩子綁著。最上面那份是三月十一日的。':'「過期的，一份二十。包蛋不用錢。」'],()=>opts([!S.pp?.p311&&{t:'買三月十一日那份',c:.2,run:()=>{own_('p311');reader('p311');shut()}}]))]);
 if(!S.sw&&!away)L.push(['b_sw','短波收音機',()=>say_('老闆',['「四百五。二手的，聲音還可以。」','「晚上比較清楚，白天也收得到一點。」'],()=>opts([{t:'買下來',c:4.5,run:()=>{S.sw=1;save();say_('老闆',['「不要開太大聲。」'],shut)}}]))]);return L},
hosp(){const n=R(),t=D().t,open=t>=780&&t<1020,L=[['m_nis','海報',()=>say_('',['「手不聽話嗎？讓它再學一次。」NIS 神經輔助系統，本院復健科每週三門診。','畫裡的人戴著帽子，耳朵後面有一條線。','最底下一行很小：本市自行研發，港曆 50 年核准使用。衛教字第 062 號。'],()=>opts([keep('n50','把那行抄下來',shut)]))]],vis=t>=840&&t<990;
 if(open)L.push(['m_nurse','領藥窗口',nurse],['m_pat','候診的人',()=>say_('',['他旁邊的椅子是空的。'],()=>opts([!did('pat')&&{t:'坐下來一起等',m:30,run:()=>{mark('pat');say_('',T.PAT,()=>opts([]))}}]))]);
 else L.push(['m_nurse','領藥窗口',()=>say_('',[t<780?'窗口拉著簾子。牌子寫一點開始。':'窗口關了。裡面還有人在算錢。'],()=>opts([])),'off']);
 L.push(['#num','叫號燈',()=>say_('',open?['皮膚科，86 號。下面貼了一張新的紙：「皮膚科今日加診至晚上八點」。']:['燈是暗的。'],()=>opts([open&&keep('derm','抄下來',shut,{d:`62年4月${n}日`})]))]);
 if(where('ning',n,t)=='hosp')L.push(['m_ning','阿寧',()=>did('ning')?say_('阿寧',['「快回去，你晚上還要上班。」'],()=>opts([])):say_('阿寧',['「你怎麼在這裡？」'],()=>opts([{t:'陪她坐一下',m:20,run:()=>{mark('ning');clampH(2);say_('阿寧',T.NING[n],()=>opts([]))}}]))]);
 if(where('boss',n,t)=='hosp')L.push(['m_boss','陸督導',()=>did('boss')?say_('陸督導',['「晚上見。」'],()=>opts([])):say_('陸督導',T.BOSS,()=>{mark('boss');save();opts([])})]);
 L.push(['m_ward','病房',()=>!S.hos?say_('',['門上貼著探病時間：14:00–16:30。裡面的電視開著，聽不清楚在講什麼。'],()=>opts([])):!vis?say_('護士',[t<840?'「兩點才可以進去喔。」':'「今天時間過了，明天再來。」'],()=>opts([])):did('vis')?say_('媽媽',['「你去上班啦，我這邊有電視。」'],()=>opts([])):say_('',['她的床在靠走廊那邊。'],()=>opts([{t:'進去陪她',m:60,run:()=>{mark('vis');clampH(6);rel('mom',1);save();say_('媽媽',T.VISIT[n-1],()=>opts([]))}}]))]);return L},
stand(){const n=R(),t=D().t;if(t<780||t>=1020)return[['s_man','報攤',()=>say_('',[t<780?'鐵架還沒打開。阿伯在旁邊吃麵。':'報紙都收進去了，剩下幾條紅色的繩子。'],()=>opts([])),'off']];
 const L=[['s_man','報攤阿伯',()=>say_('阿伯',T.MAN[n],()=>opts([{t:'看有什麼報紙',run:stall}]))],['s_new','今天的報紙',stall],['s_old','舊報紙',stall]];if(where('jac',n,t)=='stand')L.push(['s_jac','穿夾克的人',()=>say_('',T.JAC[n],()=>opts([]))]);return L},
port(){const n=R(),t=D().t,L=[['p_time','班次表',()=>say_('',['往對岸，每日二班，08:30、17:00。有人用紅筆從左下角劃到右上角。','17:00 那一格，紙被手指摸得有點亮。'],()=>opts([]))],['p_note','公告',()=>say_('',['「本港渡輪因設備檢修，自港曆 62 年 3 月 10 日起停駛，復航日期另行公告。海港告字第 014 號。」','「另行公告」下面，有人用原子筆畫了一條線。'],()=>opts([keep('stop','抄下來',shut)]))]];
 if(where('biao',n,t)=='port')L.push(['p_biao','阿標伯',()=>biao()]);if(where('work',n,t)=='port')L.push(['p_work','碼頭工人',()=>say_('工人',T.WORK[n],()=>opts([]))]);
 if(where('wat',n,t)=='port')L.push(['p_wat','抽菸的人',()=>did('wat')?say_('',['他點了第二根，沒有抽。'],()=>opts([])):say_('',T.WAT[0],()=>opts([{t:'陪他站一下',m:30,run:()=>{mark('wat');say_('',T.WAT[1],()=>opts([keep('wk','記下來',shut)]))}}]))]);
 L.push(['p_seat','長椅',()=>say_('',['椅子是乾的。'],()=>opts([{t:'坐半個小時',m:30,run:()=>{const f=!did('seat');mark('seat');say_('',[f?T.SEAT[n]:'海還是那個海。'],()=>opts([]))}}]))]);return L}};
const sit=n=>[['有個小姐來買鹽，問有沒有大包的。老闆說大包的賣完了，她買了四小包。'],['兩個穿一樣制服的人來買菸，付錢的時候都沒有講話。','老闆等他們走遠了才找錢給下一個。'],['一個阿姨拿空瓶來退。老闆說現在不收瓶子了，還是把錢給她。'],['半個小時，沒有人進來。','老闆把同一排罐頭擺了兩次。']][n-1];
function lunch(){mark('eat');clampH(3);meters();const n=N();say_('媽媽',T.LUNCH[n],()=>opts([]))}
function bills(){const st=S.st||{},L=[];if(S.dim)L.push({t:'繳電費',c:.2,run:()=>{S.dim=0;if(S.st)S.st.power=true;save();say_('',['你把錢放進信封，投到一樓的箱子。燈閃了一下，亮了。'],bills2)}});if(st.tel===false)L.push({t:'繳電話費',c:.2,run:()=>{S.st.tel=true;save();say_('',['你把錢投到一樓的箱子。過了一會，話筒裡有聲音了。'],bills2)}});if(S.owe)L.push({t:'補上昨天的房租',c:S.owe,run:()=>{S.owe=0;save();say_('',['房東數了兩次，說謝謝。'],bills2)}});
 say_('',[L.length?'還有沒繳的，用磁鐵壓著。':'都繳了。最下面那張是去年的，忘了丟。'],()=>opts(L))}
const bills2=()=>opts([{t:'看還有什麼',run:bills}]);
function radio2(){say_('',['黑色那台是家裡的。旁邊那台是雜貨店買的，天線要往窗戶拉。'],()=>opts([{t:'聽家裡那台',run:()=>say_('',[T.RADIO[N()]],()=>opts([]))},!did('sw')&&{t:'慢慢轉短波',m:30,run:()=>{mark('sw');hiss(1.6,.25,2600,0,'bandpass');tone(1400,1.2,.03,'sine',300);say_('',ev().sw?['今天只有海浪一樣的雜音，還有那首老歌的尾巴。']:T.SWAVE,()=>opts([keep('sw','記下來',shut)]))}}]))}
function biao(){const n=N(),B=T.BIAO;const talk=()=>say_('阿標伯',B.o[n],()=>ask('阿標伯',B.q));if(did('biao'))return ask_(B);say_('',['他把帽子拿起來，放在膝蓋上，挪了一個位子給你。'],()=>opts([{t:'坐下來聊',m:30,run:()=>{mark('biao');talk()}}]))}
const ask_=B=>say_('阿標伯',['「你坐啊。」'],()=>ask('阿標伯',B.q));
// 沒遇到阿標伯，桌角的杯子跟本子還在
function cup(){const n=N(),L=T.CUP(n);say_('',n>=3?[...L,'杯子下面壓著一本小冊子，封面寫「值班」。']:L,()=>opts([{t:'翻開本子',run:()=>say_('',['字很小，一天一行，只有時間跟人數。','最後一行：「3/9　17:00　104」。下面都是空白的。'],()=>opts([keep('duty','抄下來',shut),{t:'放回去',run:shut}]))}]))}
function nurse(){const n=N(),P=Math.round(DRUG.bp[Math.min(3,n)]*6)/10,on=where('ning',n,D().t)=='hosp';say_('護士',[T.NURSE[n]],()=>ask('護士',[{q:'阿寧今天有上班嗎？',a:on?['「有啊，她剛剛還在這裡。」']:n==2?['「在裡面。她昨天也在裡面。」','「你要留話嗎？我不一定碰得到她。」']:['「班表上沒有她。」','她又翻了一頁，「也沒有寫請假。」']},{q:'探病幾點可以進去？',a:['「兩點到四點半。帶一個人就好。」']}],
 [!S.hos&&!did('med')&&{t:'排隊領媽媽的血壓藥',m:60,c:P,run:()=>{mark('med');S.inv=S.inv||{};S.inv.bp=(S.inv.bp||0)+1;save();say_('護士',['「一天份。明天要再來排。」','比樓下便宜。你坐了一個小時，前面還有四十幾個人。'],()=>opts([]))}},S.hos&&!did('fee')&&{t:'繳住院費，換靠窗的床',c:1,run:()=>{mark('fee');clampH(3);save();say_('護士',['「好，等一下幫她搬。」','「她昨天有在問窗戶外面是哪裡。」'],()=>opts([]))}}]))}
const POS={'#own':[704,150,170,190],'#num':[318,96,116,56],'#shelf':[20,56,540,330],b_cup:[540,372],b_news:[60,436],b_sw:[176,420],b_biao:[560,238]};
// 畫面上的人和東西都是一顆鈕，看得到就點得到
function things(){if(!V||!V.classList.contains('scn'))return;V.querySelectorAll('.hs').forEach(e=>e.remove());const at=D().at,L=SC_[at]();for(const[k,t,f,o]of L){const z=Z[k],p=POS[k]||z,b=el('button','hs'+(k[0]=='#'?' zone':'')+(o=='off'?' off':''),`<b>${t}</b>`),w=z?z[2]:p[2],h=z?z[3]:p[3];b.dataset.k=k;b.setAttribute('aria-label',t);b.style.cssText=`left:${p[0]}px;top:${p[1]}px;width:${w}px;height:${h}px;${z?`background-image:var(--${k})`:''}`;if(p[1]<70)b.classList.add('lo');b.onclick=()=>{tone(300,.04,.05);f()};V.insertBefore(b,q('.dyb')||null)}hud()}
function scene(){const d=D();if(d.at=='tv')return station();mount('scn s-'+d.at+(d.at=='shop'&&where('owner',d.n,d.t)!='shop'?' away':'')+(d.at=='shop'&&SHOPV.ILL()?' ill'+SHOPV.ILL():''),{home:'room',shop:'room',hosp:'hum',stand:'crowd',port:'wind'}[d.at]);if(d.at=='shop')V.prepend(goods());bar();things();if(d.t>=DUE)toast('六點了。')}
const GD=[['bp',102,134],['inh',238,134],['slp',374,134],['balm',510,134],['water',102,238],['food',238,238],['cat',374,238],['meat',510,238],['smoke',122,336],['guard',298,336],['ink',474,336]];
function goods(){medT();const g=el('div','gd');g.innerHTML=GD.map(([i,x,y])=>{const b=BUY.find(a=>a[0]==i),pr=i=='water'?wtPr(D().n):b[2];return`<i class="spi sp-${i}" style="left:${x-46}px;top:${y-80}px"></i><b style="left:${x}px;top:${y+7}px">${yuan(pr)}</b>`}).join('');return g}
// ── 報紙 ──
const own_=i=>{(S.pp=S.pp||{})[i]=1;save()},PG=i=>i.startsWith('now')?PP.now(+i.slice(3)):PP[i],today=()=>'now'+N();
function stall(){const L=[today(),'p41','p42'],b=box();clearInterval(tk);adv=null;V.querySelectorAll('.hs').forEach(e=>e.disabled=true);b.querySelector('.nm').textContent='報攤';b.querySelector('.nm').hidden=false;b.querySelector('p').textContent='日期用粉筆寫在木板上，擦過很多次。';
 opts(L.map(i=>{const g=PG(i),h=S.pp?.[i];return{t:`${g.n}　${g.d}`,c:h?0:g.p,run:()=>{if(!h){own_(i);paper()}reader(i);stall()}}}));}
// 兩份並排。點一段，用紅筆畫線；有用的那幾段會寫進索引卡
let rd=[null,null];function reader(i){const O=Object.keys(S.pp||{}).sort((a,b)=>{const k=x=>x[0]=='n'?1e3+ +x.slice(3):+x.slice(1).padEnd(3,0);return k(a)-k(b)});if(i){if(rd[0]!=i&&rd[1]!=i)rd=rd[0]&&S.pp[rd[0]]?[rd[0],i]:[i,null]}rd=rd.map(x=>x&&S.pp&&S.pp[x]?x:null);if(!rd[0]){rd[0]=rd[1]||O[O.length-1]||null;if(rd[1]==rd[0])rd[1]=null}
 const pg=(x,s)=>{if(!x)return`<div class="np no"><p>${O.length?'點上面的日期，放到這裡比對。':'還沒有報紙。報攤跟雜貨店有賣。'}</p></div>`;const g=PG(x);return`<div class="np" data-s="${s}"><header><h2>${g.n}</h2><p>港曆 ${g.d}<span>${g.v}</span></p></header>${g.c.map((c,k)=>`<article role="button" tabindex="0" data-x="${x}" data-c="${k}" class="${(S.pu||{})[x+k]?'on':''}${k?'':' hd'}"><h3>${c[0]}</h3><p><u>${c[1]}</u></p></article>`).join('')}${g.k?`<p class="gap">第二版今日提早截稿。</p>`:''}</div>`};
 AR.innerHTML=`<div class="rdr"><nav>${O.map(x=>`<button type="button" data-o="${x}" aria-pressed="${rd.includes(x)}">${PG(x).d}</button>`).join('')}</nav><div class="two">${pg(rd[0],0)}${pg(rd[1],1)}</div><p class="hint">點一段可以畫線。</p></div><div class="arb"><button id="arx">收起來</button></div>`;AR.hidden=false;paper();$('arx').onclick=()=>{paper();AR.hidden=true;AR.innerHTML=''};
 AR.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const x=b.dataset.o,j=rd.indexOf(x);if(j>=0){if(rd[1-j]){rd[j]=null;if(!j)rd=[rd[1],null]}}else if(!rd[1])rd[1]=x;else rd=[rd[1],x];reader()});
 AR.querySelectorAll('article').forEach(a=>a.onclick=a.onkeydown=e=>{if(e.type=='keydown'&&e.key!='Enter'&&e.key!=' ')return;e.preventDefault();const k=a.dataset.x+a.dataset.c,U=S.pu=S.pu||{},id=PG(a.dataset.x).c[a.dataset.c][2];if(U[k]){delete U[k];a.classList.remove('on')}else{U[k]=1;a.classList.add('on');hiss(.18,.3,2800);if(id&&!ev()[id]){ev()[id]={n:S.n,g:a.dataset.x=='p311'?'雜貨店':'報攤'};AR.querySelector('.hint').textContent='寫進索引卡：'+EV[id].t;if(V?.isConnected&&q('.dyb'))bar()}}save()})}
// ── 索引卡：公事包夾層裡的一盒卡片 ──
let fnd='',flt=0,cur=null;
const onDesk_=()=>S.ph=='card'&&!S.rv&&!$('over').hidden==false&&nowc()&&X[nowc().id]&&X[nowc().id].w,info=i=>({...EV[i],...Object.fromEntries(Object.entries(ev()[i]).filter(([k])=>k=='g'||k=='d'))}),links=id=>((S.evl||{})[id]||[]),ttl=id=>T.cl(ALL[id].h);
const canHold=()=>{if(!onDesk_())return 0;const c=nowc(),L=deck();return!core.has(c.id)&&S.n<4&&!(S.dfr||{})[c.id]&&S.i<L.length-1&&!S.hit};
function index(){const c=onDesk_()?nowc():null,A=Object.keys(ev()).filter(i=>EV[i]),hit=i=>{const e=info(i),t=twin(i).length;return(!fnd||[e.t,e.d,e.s,e.g,e.c,e.no,e.v].join(' ').includes(fnd))&&(!flt||(flt==1?!t:t))};
 AR.innerHTML=`<div class="ixb"><div class="il"><div class="is"><input type="search" id="ixf" placeholder="找姓名、日期、編號" aria-label="找姓名、日期、編號" value="${fnd.replace(/"/g,'')}"><nav>${['全部','未查證','有佐證'].map((t,i)=>`<button type="button" data-f="${i}" aria-pressed="${i==flt}">${t}</button>`).join('')}</nav></div><div class="ic_"></div></div><div class="ir"></div></div><div class="arb"><button id="arx">收起來</button></div>`;
 AR.hidden=false;paper();$('arx').onclick=()=>{paper();AR.hidden=true;AR.innerHTML=''};
 const list=()=>{const L=A.filter(hit);if(!L.includes(cur))cur=L[0]||null;AR.querySelector('.ic_').innerHTML=L.map(i=>{const e=info(i);return`<button type="button" data-i="${i}" aria-pressed="${i==cur}"><b>${e.t}</b><span>${e.d||''}</span><small>${e.s}${c&&links(c.id).includes(i)?'<em>夾上去了</em>':''}</small></button>`}).join('')||`<p>${A.length?'沒有這張。':'盒子是空的。<br>看到想留的，再抄下來。'}</p>`;AR.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{cur=b.dataset.i;tone(380,.03,.04);list()});side()};
 const side=()=>{const R_=AR.querySelector('.ir'),e=cur&&info(cur),W=cur?twin(cur):[],LK=cur?Object.keys(S.evl||{}).filter(k=>links(k).includes(cur)):[];
  R_.innerHTML=`${e?`<div class="cdx"><h2>${e.t}</h2><dl>${[['日期',e.d||'沒有寫'],['來源',e.s],['哪裡拿到',e.g||'—'],['版本',e.v],e.no&&['編號',e.no],['可以確認',e.c]].filter(Boolean).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><p class="sta ${W.length?'ok':''}">${W.length?'已取得獨立佐證':'未查證'}</p>${W.length?`<p class="tw">${W.map(j=>`${EV[j].s}：${EV[j].c}`).join('<br>')}</p>`:''}${LK.length?`<p class="tw">夾在：${LK.map(ttl).join('、')}</p>`:''}</div>`:''}${c?`<div class="dsk"><p>桌上這一則<b>${ttl(c.id)}</b></p>${e?`<button type="button" id="ixl">${links(c.id).includes(cur)?'拿下來':'夾到這一則'}</button>`:''}${canHold()?'<button type="button" id="ixh">先放旁邊，最後再審</button>':''}${links(c.id).length?`<small>夾了 ${links(c.id).length} 張。退回修改時，記者會照著去問。</small>`:''}</div>`:''}`;
  if($('ixl'))$('ixl').onclick=()=>{S.evl=S.evl||{};const L=links(c.id);S.evl[c.id]=L.includes(cur)?L.filter(x=>x!=cur):[...L,cur];hiss(.06,.3,3200);tone(900,.04,.06,'square');save();list()};if($('ixh'))$('ixh').onclick=hold};
 $('ixf').oninput=e=>{fnd=e.target.value.trim();list()};AR.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{flt=+b.dataset.f;AR.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x==b));list()});list()}
// 暫緩：這一則換到今晚最後，一則只能放一次
function hold(){const c=nowc(),L=S.d[S.n];(S.dfr=S.dfr||{})[c.id]=1;L.splice(L.indexOf(c.id),1);L.push(c.id);AR.hidden=true;AR.innerHTML='';save();sweep(flow)}
// ── 接到退回修改 ──
const strong=id=>links(id).filter(i=>(REL[id]||[]).includes(i));
{const s=sendBack;sendBack=function(c){const L=links(c.id);if(L.length){(S.ask=S.ask||{})[c.id]=[...L];if(L.includes('biao')&&c.id=='ferry')(S.evs=S.evs||{}).biao=1}s(c)};
 const r=rvText;rvText=function(c){const t=r(c),L=(S.ask||{})[c.id];if(!L||!L.length)return t;const ok=L.filter(i=>(REL[c.id]||[]).includes(i)&&EV[i].a),K=Object.fromEntries(ok.map(i=>[i,1])),g=[...ok].sort((a,b)=>!twin(a,K).length-!twin(b,K).length).slice(0,2),w=L.length-ok.length;
 // 紙上放得下兩條：先放有兩個來源的
 return t+(g.length?`|補查｜<ins>${g.map(i=>EV[i].a).join('')}</ins>${w?`另 ${w} 張對不上。`:''}`:'|附註｜附來的資料對不上，還你。')}}
// 補查過的稿子，照改稿播出去：知情多一點，上面的人不太高興
function fate(c,k,R){const L=((S.ask||{})[c.id]||[]).filter(i=>(REL[c.id]||[]).includes(i)&&EV[i].a);if(!S.rv||k!='e'||!L.length)return R;const two=L.some(i=>twin(i,Object.fromEntries(L.map(x=>[x,1]))).length);return[R[0]-(two?4:3),R[1]-1,R[2]+(two?7:4),(c.id=='ferry'?'隔天港務公司打來，問稿子最後那一行是誰加的。':'稿子最後多了一行。有人把那一行剪下來，貼在公布欄。')+(two?'<br><br>記者說，兩邊都問到了，寫的時候手沒有抖。':'')]}
const bagBtn=a=>{const b=el('button','ixo','索引卡');b.onclick=()=>{index();const x=$('arx'),f=()=>{paper();PACK.open('case')};x.textContent='放回去';x.onclick=f};a.prepend(b);if(Object.keys(S.pp||{}).length){const p=el('button','ixo','報紙');p.onclick=()=>reader();b.after(p)}};
return{start,map,scene,index,reader,station,bagBtn,fate,hold,canHold,add,need,get v(){return V}}})();
