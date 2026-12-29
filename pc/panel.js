// ══ 後台：跳關、未看新聞 ══
{const el=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild},NT=['第一夜','第二夜','第三夜','第四夜','第五夜'];
const T=el(`<button id="adT" aria-label="打開後台"><span>後台</span></button>`),B=el(`<div id="ad" role="dialog" aria-label="後台" hidden><header><b>後台</b><button id="adX">關閉</button></header><nav><button data-p="lv">關卡</button><button data-p="nw">新聞</button><button data-p="st">數值</button><button data-p="cam">轉頭</button><button data-p="up">更新</button></nav><div id="adB"></div></div>`);
(LS?document.documentElement:document.body).append(T,B);const $a=i=>B.querySelector('#'+i);let page='lv',flt='all',night=0,find='';
const night0=id=>CORE.findIndex(a=>a.includes(id)),ids=()=>[...CORE.flat(),...POOL,...__dv.slice(1).flatMap(p=>p.slice(0,2))].filter(i=>ALL[i]&&X[i]),un=()=>ids().filter(i=>!seen[i]),put=()=>{try{localStorage.setItem('fog-seen',JSON.stringify(seen))}catch(e){}};
function clean(){if(LS)LSP.halt();for(const i of tms)CK.ct(i);tms.clear();tvK=null;hush();kill();init();for(const e of document.querySelectorAll('#desk>*'))for(const a of e.getAnimations())if(!a.animationName)a.cancel();
 for(const i of['fax','call','read','bell'])$(i).hidden=true;$('fax').className='';document.querySelectorAll('.stk').forEach(e=>e.remove());document.body.className='';$('turn').classList.remove('up','ta','pk');for(const i of['game','wall','turn'])$(i).style.transform='';
 idWake();$('win')?.remove();$('wwl')?.remove();PB.style.opacity='';if(wB)wB.style.visibility='';luOff();$('lu')?.remove();$('talk').innerHTML=$('call').innerHTML='';$('page').innerHTML='';$('over').hidden=AR.hidden=true;$('game').inert=false;turned=false;opened=0;arr=0;busy=false;sel=null;ed=false;burst=0}
// 做一份走到第 n 夜的存檔：前面幾晚都當作播了，不讓電話、敲門、傳真插隊
function base(n){const s=fresh();s.n=n;s.m=[8,8,9,10,2][n]||8;s.t=40;for(let k=0;k<n;k++)for(const i of s.d[k])s.f[i]=ALL[i].dark?'p':'k';s.f.note='p';if(n)s.f.exam='p';delete s.tu;s.kb=2;s.nt={1:'b',2:'b',3:'b',rep:'no'};if(!n)delete s.f.note;for(let k=0;k<5;k++){s.v[k]=s.u[k]=s.u['d'+k]=s.cl[k]=1}s.wk={st:9};if(n)s.dy={n,done:1};return s}
function go(f){if(!LS)close();clean();f();save()}
function news(id){let n=night0(id);if(n<0)n=night;go(()=>{S=base(n);if(!S.d[n].includes(id)){const j=S.d[n].findIndex(i=>!core.has(i));S.d[n].splice(j<0?0:j,1,id)}if(id=='tape')S.f.note='p';setRun();S.i=Math.max(0,deck().findIndex(c=>c.id==id));S.ph='card';card()})}
const bad=()=>{for(const i of['bus','wife','er'])S.f[i]='k';S.son='k'};
const wat=(n,c)=>()=>{S=base(n);setRun();S.i=1;S.c=Math.max(5,c);S.ph='card';card();later(()=>{S.ws=null;wsUp();S.ws.v=c>80?0:c>45?2:c>20?3:4;wOpen()},900)},lz=(n,k)=>()=>{S=base(n);setRun();S.i=1;S.ph='card';card();later(()=>{const s=slD();s.c=s.tot=k;s.zz=k==1?1:0;slTalk(k)},900)};
const fish=(n,k,d)=>()=>{S=base(n);setRun();S.i=1;S.ph='card';card();later(()=>{ID.t=[0,46,91,151][k];idShow(k,d)},1100)};
const dayGo=(n,at,t,x)=>()=>{S=base(n);S.i=0;setRun();S.dy={n,t,at,x:{},log:1};x&&x();DAY.start()};
const spots=n=>[...n?[['白天：起床',dayGo(n,'home',720)],['白天：地圖',()=>{dayGo(n,'home',780)();DAY.map()}],['白天：雜貨店',dayGo(n,'shop',840)],['白天：醫院',dayGo(n,'hosp',840)],['白天：報攤',dayGo(n,'stand',840)],['白天：海陵港',dayGo(n,'port',n==1||n==4?930:960)]]:[],['打卡上班',()=>{S=base(n);S.i=0;punch(0)}],['開場',()=>{S=base(n);S.i=0;delete S.u['d'+n];delete S.dy;delete S.u[n];delete S.v[n];delete S.cl[n];intro()}],['第一件新聞',()=>{S=base(n);S.ph='card';card()}],['退稿複審、加班',()=>{S=base(n);setRun();S.i=n==4?deck().length-1:deck().length;const q=S.d[n].filter(i=>RV[i]).slice(0,2);S.rt=q.length?q:['water','bus'];S.r=0;flow()}],['有人敲門',()=>{S=base(n);setRun();S.i=Math.min(VIS[n].at,deck().length-1);delete S.v[n];if(!n)S.kb=0;visit()}],n<4&&['門口的貓',()=>{S=base(n);setRun();S.own.cat=1;S.i=Math.min(VIS[n].at,deck().length-1);delete S.v[n];visit();later(()=>$('bell').click(),500)}],
 CALL[n]&&['電話響',()=>{S=base(n);if(!n)S.kb=0;S.i=1;S.ph='card';card();phone()}],URG[n]&&n<4&&['急件傳真',()=>{S=base(n);setRun();S.i=Math.min(URG[n].at,deck().length-1);S.ph='card';delete S.u[n];card()}],
 ...n<4?[['隔天早上短片',()=>{S=base(n+1);S.n=n;S.i=deck().length;morn()}],['下班、薪資單、商店',()=>{S=base(n+1);S.n=n;S.i=deck().length;pay()}],['商店：錢不夠',()=>{S=base(n+1);S.n=n;S.m=1.2;S.i=deck().length;pay()}],['回家：沒買藥',()=>{S=base(n+1);S.n=n;S.medn=0;S.st={me:0,hand:0,tel:0,rent:true};homeNight()}],...[1,2,3,4].map(k=>['黑衣人：第'+'一二三四'[k-1]+'次',()=>{S=base(n+1);S.n=n;S.i=deck().length;S.df=4;S.dfn=1;S.blk=k-1;S.bkn=-1;coatMan(pay)}]),['房租沒繳的隔天',()=>{S=base(n+1);S.owe=3;S.st={rent:false};S.i=0;for(const k of['u','v','cl'])delete S[k][n+1];intro()}]]:[],JY[n]&&[JY[n].who=='mei'?'陳太太・化妝間':n==1?'江遠・樓下':'江遠・酒吧',()=>{S=base(n+1);S.n=n;S.f.report='p';S.f.jy=S.f.mei='p';jiang()}],(n==2||n==3)&&['壓下後・開場',()=>{S=base(n);S.i=0;bad();for(const k of['u','v','cl'])delete S[k][n];intro()}],n==3&&['第四十二人',()=>{S=base(3);bad();setRun();S.i=Math.max(0,deck().findIndex(c=>c.id=='ning2'));S.ph='card';card()}],(n==2||n==3)&&['壓下後・回家',()=>{S=base(n+1);bad();S.n=n;homeNight()}],n==0&&['新手教學',()=>{try{localStorage.removeItem('fog-tut')}catch(e){}S=fresh();intro()}],n>0&&n<4&&['門縫紙條',()=>{S=base(n);S.nt={};setRun();S.i=deck().length-1;S.ph='card';card()}],n==4&&['檢舉單',()=>{S=base(4);S.nt={1:'k',2:'k',3:'k'};S.i=0;S.ph='card';card()}],n>1&&['停電紅點',()=>{S=base(n);S.f.grid='k';S.i=1;S.ph='card';card();ltPlan(2,1)}],n>2&&['便條紙不見了',()=>{S=base(n);S.f.grid='k';S.eye=1;S.cov=[n-1,n-2,0,1];S.i=0;intro()}],n<4&&['回家',()=>{S=base(n+1);S.n=n;homeNight()}],n>0&&n<4&&['醫院',()=>{S=base(n+1);S.n=n;S.hos=1;homeNight()}],['窗外：平靜',wat(n,85)],['窗外：警車',wat(n,50)],['窗外：抗議',wat(n,30)],['窗外：失序',wat(n,0)],['摸魚一：轉筆',fish(n,1,'pen')],['摸魚一：敲桌',fish(n,1,'tap')],['摸魚二：喝茶',fish(n,2,'tea')],['摸魚二：玩印章',fish(n,2,'st')],['摸魚二：看窗外',fish(n,2,'gz')],['摸魚三：趴著',fish(n,3,'zz')],['怠工電話一',lz(n,1)],['怠工電話二',lz(n,2)],['怠工電話三',lz(n,3)]].filter(Boolean);
// ══ 後台：這次更新，一次看完 ══
const UPN=id=>{const n=night0(id);return n<0?1:n};
function upC(id,k,o={}){const n=o.n??UPN(id);S=base(n);if(!S.d[n].includes(id)){const j=S.d[n].findIndex(i=>!core.has(i));S.d[n].splice(j<0?0:j,1,id)}setRun();S.i=Math.max(0,deck().findIndex(c=>c.id==id));MX.key='';S.u.lb=n>2&&!o.lb?1:0;if(k){S.f[id]=k;S.ph='res';S.fa=1;S.fl=o.ad?{[id]:o.ad}:{};S.res=nmF(val(ALL[id][k][3]));S.af='';S.can=0;S.slip=''}else S.ph='card';card()}
const upH=(n,f)=>{upC(['water','er','report','ning2','street'][n]=='report'?'ning':['water','er','report','ning2','street'][n],0,{n});setTimeout(()=>{MX.cur&&mxStop(0);hum()},1300);f&&setTimeout(f,6200)};
function upQ(r){S=base(1);S.qr=r;S.i=Math.max(0,S.d[1].indexOf('wife'));if(r>3){LP.qx=LP.qx||{};LP.qx.wife=LP.qx.wife||[3,'k']}S.ph='card';setRun();card()}
const UPS=[['壓下稿子之後',0],
['第一次壓稿：便當廣告','第一次一定播完整版，讓玩家認得這首歌。播完接回城市夜景。',()=>upC('water','k',{ad:'lunch*'}),20],
['壓稿：城市夜景','有人死亡或失蹤的新聞，固定只播夜景，不插廣告。',()=>upC('bus','k',{ad:'city'}),9],
['壓稿：洗衣粉','江遠說他賣的那支。',()=>upC('crime','k',{ad:'wash'}),9],
['壓稿：晚安茶','房子的燈一戶一戶熄掉。',()=>upC('er','k',{ad:'tea'}),9.5],
['壓稿：淨水器','水的新聞被壓下，接著就播這支。',()=>upC('water','k',{ad:'filter'}),9],
['壓稿：照相館','隨機出現。',()=>upC('lotto','k',{ad:'photo'}),9.5],
['壓稿：門鎖','白色廂型車的新聞被壓下，接著播這支。最後兩聲是敲門。',()=>upC('van','k',{ad:'lock'}),9],
['壓稿：電視機','隨機出現。',()=>upC('library','k',{ad:'tvset'}),9],
['秋霞記得每一輪',0],
['第二輪','「打字」那格多了鉛筆記號，稿子上有一句話。',()=>upQ(2),9],
['第三輪','記號多一筆，換一句話。',()=>upQ(3),9],
['第四輪','她寫出你上一輪蓋了什麼。',()=>upQ(4),9],
['主角哼歌',0],
['摸魚時哼便當歌','停下來約二十秒，有一半機會會哼。一碰螢幕就停，收音機也會先讓開。',()=>upH(1),14],
['哼到一半，電話響了','哼歌馬上斷掉，收音機也安靜。',()=>upH(1,()=>phone()),13],
['哼到一半，督導來了','門鈴一響就停。過一陣子才敢再哼。',()=>upH(0,()=>{delete S.v[0];S.kb=0;visit()}),13],
['便當歌停播',0],
['第四夜：節目異動通知','做到第三件時傳來。只說換帶子，不說理由。',()=>{upC('ning2',0,{n:3,lb:1});setTimeout(()=>{S.u.lb||lbFax()},1500)},14],
['停播以後，哼一半停住','之後便當廣告也不會再出現。',()=>upH(3),10],
['禁歌和媽媽歌',0],
['有一首歌不能再播','唱針落下，沒有聲音，然後是主角自己在哼。',()=>upC('song'),24],
['改稿之後：便當歌','紙上不說是哪一首，一聽就知道。',()=>upC('song','e'),18],
['媽媽歌：原稿','新寫的原創歌，像老唱片，會跳針。',()=>upC('mama'),15],
['媽媽歌：播出','完整播一次。',()=>upC('mama','p'),22],
['媽媽歌：壓下','全部安靜。連收音機也停。',()=>upC('mama','k'),8],
['媽媽歌：改稿','紙上只說站哨的人哭了。為什麼哭，聽前奏就懂。',()=>upC('mama','e'),31],
['其他場景',0],
['罐頭工廠：播出','紙上不寫他們在唱歌，只聽得到。',()=>upC('can','p'),20],
['遮光窗簾','字幕寫「輕快的音樂」時，真的有音樂。',()=>upC('blind'),10],
['陳陌在廣告時間問你','隔著玻璃，聽得到外面在播廣告。',()=>upC('mic'),14],
['給我九秒：切進廣告','洗衣粉連播四次，一次比一次怪。切回來，椅子是空的。',()=>upC('nine','k'),21],
['陳太太說起歌廳','問她「妳不用這樣」的時候，歌才會慢慢出來。這裡直接放給你聽。',()=>{S=base(3);S.n=2;S.f.report='p';S.f.jy='p';jiang();setTimeout(()=>mxPlay('cabaret',{lv:4,vol:.34,fi:2.5,scope:'jy'}),1500)},22],
['結局：有人在哼','文字拿掉了，只留下哼聲。',()=>{S=base(4);S.i=deck().length-1;for(const i of S.d[4])S.f[i]='p';S.f.mama='p';end('dawn')},21],
['關掉聲音的人',0],
['罐頭工廠：電視下面的小字','只有按掉喇叭時才會出現。',()=>{MX.mt=1;upC('can','p')},9],
['結局：畫面下面的小字','一樣，只有沒開聲音才會出現。',()=>{MX.mt=1;S=base(4);S.i=deck().length-1;for(const i of S.d[4])S.f[i]='p';end('dawn')},10]];
const UPL=UPS.filter(u=>u[1]);let upI=-1,upA=1,upT=0;const UB=el('<div id="adV" role="group" aria-label="這次更新" hidden><div><b></b><span></span></div><p></p><i><u></u></i><nav><button data-v="b">上一個</button><button data-v="a"></button><button data-v="n">下一個</button><button data-v="x">結束</button></nav></div>');document.body.append(UB);
function upGo(i){CK.ct(upT);upI=i;const u=UPL[i];UB.hidden=false;UB.querySelector('b').textContent=u[0];UB.querySelector('span').textContent=`${i+1}／${UPL.length}`;UB.querySelector('p').textContent=u[1];UB.querySelector('[data-v=b]').disabled=!i;UB.querySelector('[data-v=n]').disabled=i==UPL.length-1;close();clean();MX.mt=0;$('mxh')?.remove();u[2]();upN()}
function upN(){CK.ct(upT);const b=UB.querySelector('u'),s=UPL[upI][3];UB.querySelector('[data-v=a]').textContent=upA?'暫停':'自動播放';b.style.transition='none';b.style.width='0';if(!upA)return;void b.offsetWidth;b.style.transition=`width ${s}s linear`;b.style.width='100%';upT=CK.st(()=>upI<UPL.length-1?upGo(upI+1):upX(1),s*1e3)}
function upX(o){CK.ct(upT);UB.hidden=true;MX.mt=0;mxStop(.2);if(o){page='up';open()}}
UB.querySelectorAll('button').forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(v=='b')upGo(upI-1);else if(v=='n')upGo(upI+1);else if(v=='a'){upA=!upA;upN()}else upX(1)});
function drawUp(){B.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p==page));B.querySelector('[data-p=nw]').textContent=`新聞（${un().length}）`;const D=$a('adB'),m=UPL.reduce((a,u)=>a+u[3],0)/60;let j=-1;D.innerHTML=`<button id="adU">從頭看到尾（約 ${Math.round(m)} 分鐘）</button>`+UPS.map(u=>u[1]?`<button class="adE" data-u="${++j}"><b>${u[0]}</b><small>${u[1]}</small></button>`:`<h2>${u[0]}</h2>`).join('');$a('adU').onclick=()=>{upA=1;upGo(0)};D.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{upA=0;upGo(+b.dataset.u)})}
// 後台：洗窗工人，每一段直接跳
const wkSet=(rd,o,then)=>go(()=>{S=base(1);S.rd=rd;S.wk={n:1,i:1,t:0,st:1,...o};setRun();S.i=1;S.ph='card';card();then&&setTimeout(then,1500)}),
wkNews=(st,k,b)=>go(()=>{S=base(2);S.rd=2;S.wk={n:1,i:1,t:0,st,fn:2};S.rel={boss:b||0};S.f.jy='p';S.d[2].splice(1,0,'fall');setRun();S.i=deck().findIndex(c=>c.id=='fall');if(k){S.f.fall=k;S.ph='res';S.res=nmF(ALL.fall[k][3]);S.af='';S.can=0;S.slip=''}else S.ph='card';card()}),
wkDay=k=>go(()=>{S=base(3);S.rd=2;S.wk={n:1,st:'x',fn:2};S.f.fall=k;S.i=0;delete S.u.d3;intro()});
const WKS=[['新：窗外有動靜','左邊的三角形會閃。自己按，看轉過去的動畫。',()=>wkSet(2,{})],['第一輪：他平安擦完','他會對你點頭，什麼事都沒有。',()=>wkSet(1,{},wOpen)],['第二輪：第一次遇到，慌到不行','開窗和不開，兩條路都走一次看看。',()=>wkSet(2,{},wOpen)],['第三輪：知道會發生，拚命想救','選項變成伸手拉他、叫他往上爬。',()=>wkSet(3,{},wOpen)],['第四輪：很安靜','這次看懂他在說什麼。',()=>wkSet(4,{},wOpen)],['第五輪：只想要更早一點','還救不了，但他已經不慌了。',()=>wkSet(5,{},wOpen)],['第二輪：一直不理他','敲窗聲越來越急，約二十秒後停。之後再轉頭看。',()=>wkSet(2,{t:28})],
['新聞：你開了窗',"陸督導站在你這邊時的樣子。",()=>wkNews('o',0,2)],['新聞：你沒有開','陸督導不站在你這邊。',()=>wkNews('x',0,-2)],['播出以後','陸督導幫你。',()=>wkNews('o','p',2)],['壓下以後','督導室把稿子留著。',()=>wkNews('x','k',-1)],['改稿以後','錯變成死掉的人的。',()=>wkNews('x','e')],['改稿的隔天','公司發了一張獎狀。',()=>wkDay('e')],['壓下的隔天','寄回來的影本。',()=>wkDay('k')]];
{const o=drawUp;drawUp=function(){o();const D=$a('adB'),h=document.createElement('div');h.innerHTML=`<h2 style="margin-top:0">洗窗工人</h2>${WKS.map((w,i)=>`<button class="adE" data-w="${i}"><b>${w[0]}</b><small>${w[1]}</small></button>`).join('')}<h2>現在是第 ${LP.n+1} 輪</h2><div class="adG"><button data-l="0">改成第一輪</button><button data-l="1">改成第二輪</button><button data-l="2">改成第三輪</button><button data-l="3">改成第四輪</button></div><h2>之前的更新</h2>`;D.prepend(h);h.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>WKS[b.dataset.w][2]());h.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{LP.n=+b.dataset.l;lpPut();draw();D.scrollTop=0})}}
/*LOG*/
const ST=[['b','上級',100],['c','城市',100],['t','知情',100],['h','家人',100],['m','錢（百元）',60]];
function drawSt(){const D=$a('adB'),on=S&&S.d;D.innerHTML=on?`<p>拉一下就改，馬上算數。</p>`+ST.map(([k,n,x])=>`<label class="adS"><span>${n}</span><input type="range" min="0" max="${x}" value="${S[k]}" data-k="${k}"><b>${S[k]}</b></label>`).join('')+`<h2>現在是第 ${LP.n+1} 輪</h2><div class="adG">${[0,1,2,3].map(i=>`<button data-l="${i}" aria-pressed="${LP.n==i}">第${'一二三四'[i]}輪</button>`).join('')}</div><h2>商店買過的東西</h2><div class="adG">${['cat','lens'].map(i=>`<button data-w="${i}" aria-pressed="${!!S.own[i]}">${({cat:'門口的貓',lens:'放大鏡'})[i]}</button>`).join('')}</div>`:'<p>先從「關卡」跳進遊戲，這裡才有數值可以改。</p>';
 D.querySelectorAll('input').forEach(i=>i.oninput=()=>{S[i.dataset.k]=+i.value;i.nextSibling.textContent=i.value;meters();save()});D.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{LP.n=+b.dataset.l;lpPut();draw()});D.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{S.own[b.dataset.w]=S.own[b.dataset.w]?0:1;save();draw()})}
// ══ 後台：轉頭手感。三種模式、曲線、透視、分層，選了馬上算數，也會記住 ══
let camT=0;function drawCam(){const D=$a('adB'),O=PCS.O,g=(k,L)=>`<div class="adN" role="group">${L.map((t,i)=>`<button data-c="${k}" data-v="${i}" aria-pressed="${O[k]==i}">${t}</button>`).join('')}</div>`;
 D.innerHTML=`<button id="adU">到桌前試轉</button>${CAM.MODE.map((m,i)=>`<button class="adE adC" data-c="cm" data-v="${i}" aria-pressed="${O.cm==i}"><b>${m.n}</b><small>${m.d}</small></button>`).join('')}<canvas id="camG" width="560" height="220" role="img" aria-label="速度曲線：越靠邊越快"></canvas><p id="camL"></p><h2>速度曲線</h2>${g('cc',['照模式','線性','分段','二次方','混合'])}<h2>透視</h2>${g('cp',['平移','輕微','明顯'])}<h2>分層視差</h2>${g('cl',['關','開'])}<label class="adS"><span>靈敏度</span><input type="range" min="1" max="10" value="${O.g}"><b>${O.g}</b></label>`;
 $a('adU').onclick=jC('wife');D.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{O[b.dataset.c]=+b.dataset.v;if(b.dataset.c=='cm')O.cc=0;PCS.keep();const y=D.scrollTop;drawCam();D.scrollTop=y});
 D.querySelector('input').oninput=e=>{O.g=+e.target.value;e.target.nextSibling.textContent=O.g;PCS.keep()};
 window.clearInterval(camT);camT=window.setInterval(camLive,66);camLive()}
function camLive(){const c=$a('camG');if(!c){window.clearInterval(camT);return}if(B.hidden)return;const O=PCS.O,m=CAM.MODE[O.cm],k=[m.c,'lin','seg','quad','mix'][O.cc],x=c.getContext('2d'),L=LSP.cam(),top=CAM.speed(1,m,O.g,k),X=d=>12+d*536,Y=v=>204-v/top*190;
 x.fillStyle='#0b060b';x.fillRect(0,0,560,220);x.lineWidth=2;for(const n of Object.keys(CAM.CURVE)){x.strokeStyle=n==k?'#e6c566':'#8a7280';x.lineWidth=n==k?5:2;x.beginPath();for(let i=0;i<=40;i++)x.lineTo(X(i/40),Y(CAM.speed(i/40||1e-6,m,O.g,n)));x.stroke()}
 if(L.d){x.fillStyle='#fff3d6';x.fillRect(X(L.d)-6,Y(CAM.speed(L.d,m,O.g,k))-6,12,12)}
 $a('camL').textContent=`左邊是剛進邊緣區，右邊是貼著邊。現在用${CAM.CURVE[k][0]}，邊緣區 ${m.zone}，${Math.abs(L.q)<.005?'正對桌子':`往${L.q<0?'窗戶':'門口'} ${Math.round(Math.abs(L.q)*100)}%${L.on&&!L.v?'，停住':''}`}`}
function draw(){if(page=='cam'){B.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p==page));return drawCam()}if(page=='up')return drawUp();if(page=='st'){B.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p==page));return drawSt()}B.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p==page));B.querySelector('[data-p=nw]').textContent=`新聞（${un().length}）`;const D=$a('adB');
 const nb=`<div class="adN" role="group" aria-label="第幾夜">${NT.map((t,i)=>`<button data-n="${i}" aria-pressed="${i==night}">${t}</button>`).join('')}</div>`;
 if(page=='lv'){const L=spots(night),K=S.d?base(night):null,dk=CORE[night];D.innerHTML=`${nb}<div class="adG">${L.map((x,i)=>`<button data-s="${i}">${x[0]}</button>`).join('')}</div><h2>這一夜固定會出現的新聞</h2>${dk.map(row).join('')}<h2>結局怎麼走到</h2>${Object.keys(E).map(k=>`<button class="adE" data-e="${k}"><b>${E[k][0]}${got[k]?'<i>走過</i>':''}</b><small>${HOW[k]}</small></button>`).join('')}<h2>其他</h2><div class="adG"><button data-o="home">首頁</button><button data-o="pro">前情提要</button><button data-o="true">這些是真的</button><button data-o="pf">個人檔案</button><button data-o="pfx">清空個人檔案</button></div>`;
  D.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>go(L[b.dataset.s][1]));D.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>go(()=>{S=base(4);S.i=deck().length-1;for(const i of S.d[4])S.f[i]='p';b.dataset.e=='failed'?examFail():end(b.dataset.e)}));
  D.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{close();clean();if(LS&&b.dataset.o!='pfx')B.hidden=false;({home:title,pro:()=>{S=fresh();pro(0)},true:()=>reveal(null,title),pf:pfile,pfx:()=>{PF={};try{localStorage.removeItem('fog-pf')}catch(e){}pfile()}})[b.dataset.o]()})}
 else{const F={new:un(),all:ids(),tw:ids().filter(i=>TRUE[i]?.pl=='台灣'),re:ids().filter(i=>TRUE[i])},A=F[flt];D.innerHTML=`<button id="adU" ${un().length?'':'disabled'}>${un().length?'看下一則沒看過的':'全部都看過了'}</button><div class="adN">${[['new','沒看過'],['all','全部'],['tw','台灣'],['re','真實事件']].map(([k,t])=>`<button data-f="${k}" aria-pressed="${k==flt}">${t} ${F[k].length}</button>`).join('')}</div><input id="adF" type="search" placeholder="找標題" aria-label="找標題" value="${find.replace(/"/g,'')}"><div id="adL">${A.filter(hitF).map(row).join('')||'<p>這裡沒有新聞。</p>'}</div><div class="adG"><button id="adA">全部標成看過</button><button id="adZ">全部標成沒看過</button></div>`;
  $a('adU').onclick=()=>{const u=un();if(u.length)news(u[0])};$a('adF').oninput=e=>{find=e.target.value.trim();$a('adL').innerHTML=A.filter(hitF).map(row).join('')||'<p>找不到。</p>';rows(D)};D.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{flt=b.dataset.f;draw();D.scrollTop=0});$a('adA').onclick=()=>{for(const i of ids())seen[i]=seen[i]||1;put();draw()};$a('adZ').onclick=()=>{for(const i of ids())delete seen[i];put();draw()}}
 D.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{night=+b.dataset.n;draw()});rows(D)}
const hitF=i=>{const h=typeof ALL[i].h=='function'?ALL[i].h({}):ALL[i].h;return!find||(h+i).includes(find)};
function rows(D){D.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>news(b.dataset.i));D.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const i=b.dataset.m,y=D.scrollTop;if(seen[i])delete seen[i];else seen[i]=1;put();draw();D.scrollTop=y})}
function row(i){const n=night0(i),h=typeof ALL[i].h=='function'?ALL[i].h({}):ALL[i].h;return`<div class="adR${seen[i]?'':' nw'}"><button data-i="${i}"><b>${h}</b><small>${n<0?'隨機出現':NT[n]}${TRUE[i]?'・真實事件・'+TRUE[i].pl:''}</small></button><button data-m="${i}" aria-label="${seen[i]?'改成沒看過':'標成看過'}">${seen[i]?'看過':'沒看過'}</button></div>`}
const open=()=>{if(S&&S.ph!='end')night=S.n||0;draw();B.hidden=false;side()},close=()=>{if(!LS)B.hidden=true},side=()=>{if(LS){T.hidden=!B.hidden;try{parent.postMessage({side:B.hidden?26:300},'*')}catch(e){}}};T.onclick=open;$a('adX').onclick=()=>{B.hidden=true;side()};B.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{page=b.dataset.p;draw();$a('adB').scrollTop=0});window.setTimeout(()=>{trk=1;open();if(LS&&matchMedia('(pointer:coarse) and (max-height:600px)').matches){B.hidden=true;side()}},400)}