// ══ 雜貨店、醫院、報攤、港口：每樣東西都碰得到。拿、翻、拖、心裡話的框都用 home.js 那一套 ══
// back 是背景裡的東西（人站在前面會擋住），front 是前面的小東西。狀態放 S.hm，當天的放 S.dy.x
const PLACES=A=>{const T=PLT,{D,N,did,mark,say_,opts,rec,el,q,HM}=A,{H,cnt,box,jig,touch,mut,hold,panel,btns,drop,px,pap,F,BK,bag,inBag,sv}=HM,[K,B1,B2,B3,B4,R1]=HM.K,x=()=>D().x=D().x||{},own=()=>A.where('owner'),pw=()=>A.where('work'),none=()=>opts([]),open_=()=>D().t>=780&&D().t<1020;
const POS={shop:{h_case:[650,420],'#lamp':[335,34,290,20],'#plate':[330,426,200,104],'#lens':[622,94,92,120],'#tape':[856,94,92,120],'#crt':[612,314,96,80]},
 hosp:{h_case:[690,408],'#dd':[645,105,190,316],'#leak':[300,44,150,64],'#glass':[164,128,112,106],'#bench':[266,326,320,90],'#tkm':[164,236,34,36]},
 stand:{h_case:[590,430],'#road':[20,472,540,60],'#pole':[84,78,62,370],'#sign':[818,58,80,78],'#signb':[820,162,74,112],'#patch':[636,108,56,28],'#bulb':[468,144,28,28],'#rope':[288,256,28,46],'#mag0':[258,170,36,48],'#mag1':[302,170,36,48],'#mag2':[345,170,36,48],'#mag3':[600,170,36,48],'#mag4':[647,170,36,48]},
 port:{h_case:[330,436],'#mt':[246,206,82,62],'#ship':[322,86,360,250],'#fun':[543,124,50,66],'#rp':[330,338,360,46],'#sea':[244,342,84,40],'#sb':[20,350,216,46],'#box':[780,274,158,130],'#cr':[764,98,164,168]}};
for(const[i,a,b]of A.GD_=[['bp',102,134],['inh',238,134],['slp',374,134],['balm',510,134],['water',102,238],['food',238,238],['cat',374,238],['meat',510,238],['smoke',122,336],['guard',298,336],['ink',474,336]])POS.shop['#g_'+i]=[a-42,b-66,84,70];
// ── 新的小東西 ──
const buy=i=>BUY.find(b=>b[0]==i);
Object.assign(F,{g:i=>`<i class="gd_ spi sp-${i}"></i>`,
 cig:()=>px(32,44,r=>{r(5,4,22,36,K);r(7,6,18,32,B4);r(7,6,18,11,R1);r(7,19,18,2,B3);r(11,24,10,8,B2);r(13,2,3,5,B4);r(17,1,3,6,B4)},5),
 tic:()=>pap('w2 tk_','<h3>海陵港 → 對岸</h3><p>62 年 3 月 10 日　08:30</p><p class="r">普通艙　24 元</p>'),
 num:()=>pap('w2 tk_','<h3>市立醫院</h3><p>皮膚科</p><p class="r nb">121</p>'),
 ad:()=>pap('w2','<h3>找人</h3><p>男，六十二歲。</p><p>出門時穿灰色外套，說去買菸。</p><p>見過的請留話給報攤。</p>'),
 hp:()=>px(48,16,r=>{r(3,4,42,2,K);r(3,6,42,2,B3);r(3,9,40,2,K);r(3,11,38,2,B2);r(2,5,3,7,B3)},6),
 wt:()=>'<i class="gd_ spi sp-water"></i>',mag:i=>pap('w2 mg_ m'+i,`<h3>${T.mags[i][0]}</h3><p>四月號</p><p class="r">12 元</p>`),
 oldp:()=>pap('w2 np_','<h3>港邊日報</h3><p>62 年 3 月 10 日</p><p>本日印刷機檢修，只出半張。</p><hr>'),
 cp:()=>px(44,40,(r,c)=>{r(8,6,26,30,K);r(10,8,22,26,B4);r(10,8,22,2,R1);r(33,13,8,3,K);r(38,13,3,14,K);r(33,25,8,3,K);r(14,14,3,16,'#f3e7b7')},5)});
Object.assign(BK,{g:i=>pap('w2',`<h3>${buy(i)[1]}</h3><p>${buy(i)[3]}</p>`),mag:i=>pap('w2',`<p>${T.mags[i][1]}</p>`)});
// ── 誰在旁邊：拿起來的東西可以給誰 ──
const P={own:['shop','#own','老闆','owner'],biao:['shop','b_biao','阿標伯'],nurse:['hosp','m_nurse','護士'],pat:['hosp','m_pat','候診的人'],boss:['hosp','m_boss','陸督導'],ning:['hosp','m_ning','阿寧'],man:['stand','s_man','阿伯'],jac:['stand','s_jac','那個人'],biao2:['port','p_biao','阿標伯'],work:['port','p_work','工人'],wat:['port','p_wat','抽菸的人']};
const who=()=>Object.entries(P).filter(([k,[a,b]])=>a==D().at&&q(`[data-k="${b}"]`)&&(k!='own'||own())&&(!/nurse|man/.test(k)||open_())).map(([,[,b,t]])=>[b,t]);
const give=(w,i,n)=>{const k=Object.keys(P).find(k=>P[k][1]==w).replace('2',''),G=T.G[k];tone(k=='ning'?260:140,.05,.05,'triangle');return(G[i]||G['*'])[Math.min(n,1)]};
const take=(i,o={})=>{hold(i,o)};
// ── 雜貨店 ──
const slot=i=>{const s=H().sw_;return s&&s[0]==i?s[1]:s&&s[1]==i?s[0]:i};
function good(z){const i=slot(z),k='#g_'+z,L=A.GD(),j=L[(L.findIndex(g=>g[0]==z)+1)%L.length][0];hold('g',{e:i,n:buy(i)[1],no:1,own:1,b:H().sw_?[]:[['放到旁邊那格',()=>{H().sw_=[z,j,N()*1e4+D().t];sv();hiss(.05,.2,900);drop()}]],put:()=>{if(own()&&!cnt('shelf'))mut(T.shelf,box(k))}})}
function tool(i){hold('g',{e:i,n:buy(i)[1],no:1,own:1,put:()=>own()&&mut(T.tool,box('#own'))})}
function lamp(){const c=x()['tlamp']|0;const f=el('i','dc dark_');A.v.insertBefore(f,q('.dyb'));setTimeout(()=>f.remove(),still?1:520);hiss(.12,.1,5200);if(c==1&&own()){cnt('lamp');return mut('老闆拿掃把柄頂了一下。|好了。',box('#lamp'))}touch('#lamp','lamp');if(!x()['tlamp'])cnt('lamp')}
function crt(){const b=q('[data-k="#crt"] i'),c=cnt('crt');hiss(.12,.35,1500);if(b)b.classList.add('up');setTimeout(()=>b&&b.classList.remove('up'),1100);mut(own()?T.crt[Math.min(c,1)]:'下面都是水。',box('#crt'))}
function plate(){const h=H();if(!h.plt&&S.m<.1)return mut('身上沒有零錢。',box('#plate'));h.plt=!h.plt;A.pay(h.plt?.1:-.1);sv();A.hud();tone(1200,.12,.08,'sine');A.things();mut(T.plate[h.plt?0:1],box('#plate'))}
const cig=()=>{bag().push('cig');sv();say_('老闆',['「火柴送你。」'],()=>A.shut())},knob=()=>{A.shut();tone(700,.03,.08,'square');hiss(.35,.14,2600,0,'bandpass');mut(own()?T.swnob:'沙沙的。',box('b_sw'))};
const news=away=>{A.shut();hold('np0',{no:1,own:1,b:[!S.pp?.p311&&['買這份　20 元',()=>{A.pay(.2);A.own('p311');drop();A.hud();A.reader('p311')},S.m<.2]]})};
F.np0=()=>pap('w2 np_','<h3>港邊日報</h3><p>62 年 3 月 11 日</p><p>港口旅客統計</p><p>淨水場例行檢修</p><hr>');HOMET.I.np0={t:'過期報紙'};
const cup=()=>{A.shut();hold('cp',{no:1,own:1,b:[['轉個方向放',()=>{H().cupt=N()*1e4+D().t;sv();drop();mut('把手朝裡面放了。',box('b_cup'))}]]})};
// ── 醫院：號碼會跳，你第一次看到的時候是 86 ──
const ST=[0,2,5,6,9,11,13,15,18],cur=()=>x().n0?86+ST[Math.min(8,(D().t-x().n0)/30|0)]:86;
function num(){if(!x().n0){x().n0=D().t;sv();return false}const c=cur(),l=x().nl||86;x().nl=c;tone(880,.1,.05);mut(c==l?`還是 ${c}。`:c-l>1?`跳到 ${c} 了。|中間那幾號沒有人站起來。`:`跳到 ${c} 了。`,box('m_num'));return true}
function tkm(){if(inBag('num')||did('tk'))return mut(T.tk2,box('#tkm'));mark('tk');hiss(.12,.3,3000);hold('num',{x:'拿著',put:()=>{bag().push('num');sv()},put_:()=>0});mut(T.tk,[480,118,0,0])}
function bench(){say_('',['長椅是冷的。'],()=>opts([!did('bn')&&{t:'坐半個小時',m:30,run:()=>{mark('bn');say_('',[T.sit[N()-1],...inBag('num')?[`叫到 ${cur()} 號。你的是 121。`]:[]],none)}},{t:'摸一下椅子縫',run:()=>{A.shut();if(inBag('hp')||H().hp)return mut(T.crack[1],box('#bench'));H().hp=1;hold('hp',{put:()=>{H().hp=0}});mut(T.crack[0],[480,118,0,0])}}]))}
// 病房裡：床頭櫃可以放東西，隔天還在
const ward=()=>{const h=H(),C=h.cab=h.cab||[];return[{t:'看床頭櫃',run:()=>say_('',[C.length?`櫃子上有一個水壺，旁邊是你帶來的${C.map(i=>HOMET.I[i].t).join('、')}。`:'櫃子上有一個水壺，和一包衛生紙。'],()=>opts(ward()))},!did('wp')&&{t:'幫她倒水',run:()=>{mark('wp');hiss(.4,.15,2200);say_('媽媽',['「半杯就好，晚上才不用一直起來。」'],()=>opts(ward()))}},{t:'把電視轉大聲',run:()=>say_('媽媽',['「不要，隔壁在睡。」'],()=>opts(ward()))},...bag().slice(0,3).map(i=>({t:`把${HOMET.I[i].t}放在櫃子上`,run:()=>{C.push(i);bag().splice(bag().indexOf(i),1);sv();say_('媽媽',HOMET.I[i].mom[0].split('|'),()=>opts(ward()))}}))]};
// ── 報攤 ──
function mag(i){hold('mag',{e:i,n:T.mags[i][0],no:1,own:1,put:()=>{if(cnt('mag')==2)mut(T.cough,box('s_man'))}})}
function bulb(){const c=cnt('bulb');x().bl=!x().bl;tone(500,.03,.1,'square');A.things();mut(x().bl?c?'':T.bulb[0]:T.bulb[1],box('#bulb'))}
function rope(){if(x().un){x().un=0;sv();hiss(.15,.2,1200);A.things();return mut(T.rope[1],box('#rope'))}x().un=1;sv();hiss(.15,.2,1200);hold('oldp',{no:1,own:1,b:[['放回去，綁好',()=>{x().un=0;sv();drop();mut(T.rope[1],box('#rope'))}]],put:()=>mut(T.rope[2],box('s_man'))});mut(T.rope[0],[480,100,0,0])}
const AD=['<h3>搬家</h3><p>第二箱半價</p>','<h3>補習</h3><p>保證考上</p>','<h3>收舊衣</h3><p>按斤算，到府</p>'];
function pole(){const h=H(),n=h.ad|0;if(n>3)return mut(T.pole[3],box('#pole'));if(n==3){hold('ad',{x:'貼回去',put_:()=>{h.ad=4;sv()}});return}const p=panel(pap('w2 pl_ p'+n,AD[n]),'cl');btns([['撕下來',()=>{h.ad=n+1;sv();hiss(.3,.4,2800,0,'highpass');pole();mut(T.pole[n],[480,96,0,0])}],['放著',drop]])}
function sign(){const h=panel(pap('w2 sg_','<h3>市區公車</h3><p>往　海陵港</p><p>半小時一班</p><p class="wh"></p>'),'cl');btns([['斜著看',()=>{h.querySelector('.pp').classList.toggle('tilt_');hiss(.05,.1,2000);mut(T.sign,[480,96,0,0])}],['看完了',drop]])}
function road(){touch('#road','road');if(cnt('car')||still)return;const c=el('i','dc car_');A.v.insertBefore(c,q('.dyb'));tone(60,1.6,.1,'sawtooth',48);hiss(1.6,.2,600);setTimeout(()=>c.remove(),1900)}
// ── 港口 ──
function sway(){touch('#rp','rp');tone(70,.9,.12,'sawtooth',52);const s=q('.shp_');if(s&&!still)s.animate([{translate:'0 0'},{translate:'4px 1px'},{translate:'-3px 0'},{translate:'2px 1px'},{translate:'0 0'}],{duration:2600,easing:'steps(9)'})}
function sea(){hiss(.2,.2,900,.25);const c=x().tsea|0;if(N()>1&&c==1&&!H().tic){cnt('sea');H().tic=1;sv();hold('tic',{x:'丟回去',put:()=>{H().tic=0;sv()}});return mut('撈起來，是一張船票。',[480,118,0,0])}touch('#sea','sea')}
function box_(){if(pw()){const c=cnt('nob');if(c<2)return mut(T.noTouch[c],box(c?'#box':'p_work'))}tone(110,.08,.2,'square',80);tone(90,.08,.2,'square',70,.18);touch('#box','box')}
function crane(){const k=q('.hk_');if(k&&!still)k.animate([{rotate:'0deg'},{rotate:'5deg'},{rotate:'-4deg'},{rotate:'0deg'}],{duration:2200,easing:'steps(9)'});touch('#cr','cr')}
function pins(){A.shut();let n=0;const h=panel(`<div class="pinp">${pap('w3 un_','<h3>公告</h3><p>62 年 2 月 1 日</p><p>因搭船民眾眾多，本月起每日加開兩班。</p>')}${pap('w3 ov_','<h3>公告</h3><p>本港渡輪因設備檢修，自 3 月 10 日起停駛，復航日期另行公告。</p>'+[0,1,2,3].map(i=>`<button type="button" class="pin_ n${i}" aria-label="圖釘"></button>`).join(''))}</div>`,'cl');btns([['釘回去',drop]]);
 h.querySelectorAll('.pin_').forEach(b=>b.onclick=()=>{b.remove();tone(1500,.03,.08,'square');if(++n==4){hiss(.3,.3,2600);h.querySelector('.ov_').classList.add('off_');A.rec('oldn')}})}
// 值班本：他翻到哪一頁，你看哪一頁
function duty(){A.shut();let i=2;const L=[['3/7','17:00　88'],['3/8','17:00　97'],['3/9','17:00　104'],['3/10','']],V=()=>pap('w2 dk2',`<h3>${L[i][0]}</h3><p class="pn">${L[i][1]||'&nbsp;'}</p>`),h=panel(V(),'cl'),c=h.querySelector('.hc'),re=()=>{c.innerHTML=V();btns([['前一頁',()=>{i--;hiss(.1,.3,2400);re()},!i],['後一頁',()=>{i++;hiss(.1,.3,2400);re()},i==3],['還他',()=>{drop();mut('他把本子收進口袋，|拍了兩下。',box(D().at=='shop'?'b_biao':'p_biao'))}]])};A.rec('duty');re()}
// ── 給 things() 的清單 ──
const back=at=>({shop:()=>[['#lamp','日光燈',lamp],...A.GD().map(([i])=>['#g_'+i,buy(slot(i))[1].split(/ |（/)[0],()=>good(i)]),!S.own?.lens&&['#lens','牆上的工具',()=>tool('lens')],!S.own?.tape&&['#tape','牆上的工具',()=>tool('tape')],SHOPV.HOARD()&&['#crt','帆布',crt]],
 hosp:()=>[['#leak','牆上的水痕',()=>touch('#leak','leak')],['#glass','藥架',()=>touch('#glass','glass')],['#dd','雙扇門',()=>touch('#dd','dd')],['#bench','長椅',bench]],
 stand:()=>[['#road','馬路',road],['#pole','電線桿',pole],['#sign','站牌',sign],['#signb','站牌',sign],['#patch','遮雨棚的補丁',()=>open_()||N()%2==0?touch('#patch','pat_'):mut('縫得很密。',box('#patch'))]],
 port:()=>[['#mt','遠處的山',()=>touch('#mt','mt')],['#cr','吊車',crane],['#ship','渡輪',()=>touch('#ship','ship')],['#fun','煙囪',()=>touch('#fun','fun')],['#sea','水面',sea],['#rp','繫船的繩子',sway],['#box','木箱',box_],['#sb','候船亭的長椅',()=>touch('#sb','sb')]]}[at]().filter(Boolean));
const front=at=>[...({shop:()=>[!own()&&['#plate','盤子',plate]],hosp:()=>open_()?[['#tkm','號碼牌機',tkm]]:[],stand:()=>open_()?[0,1,2,3,4].map(i=>['#mag'+i,'雜誌',()=>mag(i)]).concat([['#rope','紅繩子',rope],['#bulb','燈泡',bulb]]):[],port:()=>[]}[at]().filter(Boolean)),['h_case','公事包',HM.case_]];
// 只看不點的：亮著的窗、煙、會晃的船、少掉的藥瓶、叫號燈的數字
const SEG=['1110111','0010010','1011101','1011011','0111010','1101011','1101111','1010010','1111111','1111011'];
function deco(){const V=A.v,at=D().at,h=H(),n=N(),t=n*1e4+D().t;V.querySelectorAll('.dc:not(.dark_):not(.car_)').forEach(e=>e.remove());const add=(c,p,b=q('.hs'),tag='i')=>{const e=el(tag,'dc '+c);e.style.cssText=`left:${p[0]}px;top:${p[1]}px;width:${p[2]}px;height:${p[3]}px`;V.insertBefore(e,b);return e};
 if(at=='shop'){const G=V.querySelectorAll('.gd i'),L=A.GD();if(h.sw_&&t>h.sw_[2]&&own()){delete h.sw_;sv();setTimeout(()=>A.v===V&&!q('#hld')&&!q('#dys')&&mut(T.moved,[230,150,60,60]),700)}L.forEach(([i],j)=>{const g=G[j];if(g)g.className='spi sp-'+slot(i)});
  if(h.cupt&&t>h.cupt&&q('[data-k=b_cup]')){delete h.cupt;sv();setTimeout(()=>A.v===V&&!q('#hld')&&!q('#dys')&&mut(T.cupt,box('b_cup')),700)}const c=q('[data-k=b_cup]');if(c)c.style.scale=h.cupt?'-1 1':'';
  if(h.plt&&own()){h.plt=0;A.pay(-.1);sv();setTimeout(()=>A.v===V&&!q('#hld')&&!q('#dys')&&mut(T.plback,box('#own')),900)}
  for(const i of['lens','tape'])if(!S.own?.[i])add('spi sp-'+i,POS.shop['#'+i]);const k=q('[data-k="#crt"]');if(k)k.innerHTML='<i class="crt_"></i>';if(!own()){add('tray_',POS.shop['#plate']);if(h.plt)add('coin_',[416,462,26,18])}}
 if(at=='hosp'){[[190,206],[258,206],[240,206],[206,206]].slice(0,n-1).forEach(p=>add('btl',[p[0]-1,p[1]-2,15,22]));if(open_()){const c=add('',[164,236,34,36],q('.hs'),'canvas');c.width=17;c.height=18;const g=c.getContext('2d'),r=(a,b,w,z,s)=>{g.fillStyle=s;g.fillRect(a,b,w,z)};r(1,2,15,16,'#241c18');r(2,3,13,14,'#a08a5c');r(2,3,13,2,'#d8c890');r(4,8,9,2,'#241c18');r(6,9,5,5,'#ece0b4');r(12,14,2,1,'#8e2415')}
  if(x().n0&&cur()!=86&&open_()){const c=add('',[312,112,124,60],q('.fde')||null,'canvas');c.style.zIndex=3;c.width=62;c.height=30;const g=c.getContext('2d');g.fillStyle='#1c1216';g.fillRect(3,3,56,24);g.fillStyle='#d8684c';String(cur()).padStart(3,'0').split('').forEach((d,i)=>{const X=12+i*14,s=SEG[d],R=(a,b,w,z)=>g.fillRect(X+a,5+b,w,z);s[0]=='1'&&R(1,0,8,2);s[1]=='1'&&R(0,1,2,8);s[2]=='1'&&R(8,1,2,8);s[3]=='1'&&R(1,9,8,2);s[4]=='1'&&R(0,10,2,8);s[5]=='1'&&R(8,10,2,8);s[6]=='1'&&R(1,18,8,2)})}}
 if(at=='stand'){if(x().bl)add('glow_',[401,75,162,162],q('.dyb'));if((h.ad|0)<4&&h.ad!=null||!h.ad)add('ads_ a'+(h.ad|0),[102,250,26,40]);if(x().un)add('unr',[298,256,8,46],q('.dyb'))}
 if(at=='port'){add('shp_',[318,86,366,252]);const w=[[411,244],[596,244],[499,203],[462,166]][n-1],s=add('lit_',[w[0]-318,w[1]-86,20,n==4?16:18]);q('.shp_').append(s);if(n==3)for(let i=0;i<3;i++)add('smk s'+i,[556+i*8,104-i*16,26+i*8,18+i*3]);add('hk_',[764,118,16,96])}}
return{POS,who,give,back,front,deco,cig,knob,news,cup,num,ward,pins,duty,cur}};
