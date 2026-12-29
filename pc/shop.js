// ══ 樓下的店：貨架就是畫面 ══
// 規則、價錢、籃子都還是 index.html 的 pay()；這裡把那一頁的按鈕搬到貨架、牆上和桌面上，再加店員和別人的手。
// 圖：pc/mkshop.py。位置是 960×540 的畫面座標；B 是東西的底邊
const SHOPV=(()=>{
const POS={bp:[102,134],inh:[238,134],slp:[374,134],balm:[510,134],water:[102,238],wmom:[102,238],food:[238,238],cat:[374,238],meat:[510,238],smoke:[122,336],guard:[298,336],ink:[474,336],lens:[668,214],tape:[902,214]},
BILL=['rent','power','tel','yu'],WALL=['lens','tape'],bill=i=>BILL.includes(i),pic=i=>`<i class="spi sp-${i}"></i>`;
let C=null,V=null,hold={},tk=0,say_=0,ln=0,LN=[],cur=null,mt=0;
const q=s=>V.querySelector(s),live=v=>V===v&&v.isConnected,wait=(ms,f)=>{const v=V;setTimeout(()=>live(v)&&f(),ms)},last=()=>S.n==3;
// 店員說的話：一晚一組，新聞造成的事他也會提；講完就只看你一眼
const RL=[['搶水','「水一直有人來搬。」'],['更多人出來買水','「水剛補過，又少了。」'],['排隊','「藥，晚上一直有人來問。」'],['急診的事','「藥？公司沒有多送。」'],['宵禁','「吃的剛剛被買走一半。」'],['不太平靜','「這幾天大家都買兩份。」'],['很安靜','「今天很閒。」']];
// 第一夜那則水的新聞：沒播，老闆照喝水龍頭的水，一夜比一夜病，第四夜沒來；播了，他自己把水收起來賣貴
const ILL=()=>S.f.water=='p'||S.shut?0:Math.min(3,S.n),HOARD=()=>S.f.water=='p'?Math.min(3,S.n):0,AWAY=()=>ILL()==3;
const NI=[,['「自己拿。」','「手癢，沒睡好。」'],['「……自己拿。」','「我坐著講。」']],NH=[,['「今天比較晚。」','「水漲了喔，先跟你講。」'],['「收音機壞了，不要問我新聞。」','「嫌貴去別家。別家沒有。」'],['「明天不一定開。」','「要什麼趁現在。」']];
const NL=[['「自己拿。」','「新來的喔。五樓那個。」'],['「今天比較晚。」','「水自己搬，我腰不好。」'],['「收音機壞了，不要問我新聞。」','「那支放大鏡，以前也有人天天來看。」'],['「明天不一定開。」','「要什麼趁現在。」']];
const lines=()=>{let N=(ILL()?NI[ILL()]:HOARD()?NH[HOARD()]:0)||NL[Math.min(3,S.n)],R=shopRules().map(r=>RL.find(x=>r[1].includes(x[0]))).filter(Boolean).map(x=>x[1]);if(S.n==1&&N[0].includes('比較晚')&&!lv(1))N=['「今天滿準時的。」',N[1]];return[...past(),...(qR()>1?['「你又來了。」']:[]),N[0],...R.slice(0,2),N[1],'「沒有別的。」']};
const pose=n=>{const m=q('#smn');if(m)m.style.backgroundPositionX=-200*n+'px'};
function talk(t){const v=V,b=q('#ssy');if(!b||S.shut)return;clearInterval(tk);clearTimeout(say_);if(!t){b.hidden=true;pose(1);say_=setTimeout(()=>live(v)&&pose(0),1600);return}
 b.hidden=false;b.setAttribute('aria-label',t);let n=0;const fin=()=>{clearInterval(tk);b.textContent=t;pose(1);say_=setTimeout(()=>{if(live(v)){b.hidden=true;pose(0)}},2600+t.length*60)};if(still)return fin();
 b.innerHTML='<span></span><s></s>';tk=setInterval(()=>{if(!live(v))return clearInterval(tk);if(++n>=t.length)return fin();b.firstChild.textContent=t.slice(0,n);b.lastChild.textContent=t.slice(n);pose(n%4<2?2:1);if(n%2)tone(150,.03,.05,'triangle')},62)}
// 一次講好幾句，中途點別的就換掉
let sq=0,ch=[],sd={},nq=0,bk=0,run=0;const says=L=>{const k=++sq,go=i=>{if(k!=sq)return;if(i>=L.length){run=0;return}run=1;talk(L[i]);wait(62*L[i].length+(i<L.length-1?900:300),()=>go(i+1))};go(0)};
const quiet=()=>q('#ssy')?.hidden&&!S.shut,once=(k,t,ms=0)=>{if(sd[k])return;wait(ms,()=>{if(sd[k]||!quiet())return;sd[k]=1;sq++;run=0;talk(t)})};
// 可以問他的事：q 問、a 他答、n 你看到的、f 接著問。他不直接講，只講他看到的
const QA=[
 [{q:'這裡開到幾點？',a:['「以前開到天亮。」','「現在看情形。」']},{q:'五樓的人常來嗎？',a:['「上一個都買兩碗麵。」'],f:{q:'一個人吃兩碗？',a:['「他說樓上還有人。」','「我沒問是誰。」']}}],
 [{q:'水怎麼賣這麼快？',a:['「有人一次搬六箱。」'],f:{q:'誰搬的？',a:['「沒問。」','「車子停後面。」']}},{q:'你也喝水龍頭的水？',a:['「電視說可以喝啊。」'],n:'他腳邊有一箱空的水瓶。'}],
 [{q:'收音機什麼時候壞的？',a:['「上禮拜。」','「修的人說沒壞。」']},{q:'那個穿夾克的是誰？',a:['「每天都來。」','「買的都不一樣。」'],f:{q:'他缺什麼？',a:['「他都先看別人買什麼。」']}}],
 [{q:'明天有開嗎？',a:['「不一定。」','「要搬貨。」'],f:{q:'搬去哪裡？',a:['「搬走。」']}},{q:'水只剩這一瓶？',a:['「倉庫還有。」','「那些不賣。」']}]];
const QI=[,[{q:'你的手怎麼了？',a:['「不知道。」','「抓一抓就紅了。」'],n:'他手邊那杯茶，顏色很深。'},{q:'水龍頭的水先不要喝。',a:['「電視又沒講。」'],f:{q:'真的不要喝。',a:['「……你怎麼知道？」']}}],
 [{q:'有去看醫生嗎？',a:['「掛號排到下禮拜。」','「叫我多喝水。」'],f:{q:'店裡不是有藥？',a:['「我就是賣藥的。」']}},{q:'那個穿夾克的是誰？',a:['「每天都來。」','「買的都不一樣。」']}]];
const QH=[,[{q:'水怎麼賣這麼快？',a:['「有人一次搬六箱。」'],f:{q:'誰搬的？',a:['「我先收起來的。」','「怕有人亂搶。」']}},{q:'你也喝水龍頭的水？',a:['「現在哪敢。」']}],
 [{q:'水又漲了？',a:['「進價漲啊。」'],f:{q:'布底下是什麼？',a:['「什麼布？」']}},...QA[2]],
 [QA[3][0],{q:'水只剩這一瓶？',a:['「後面的不賣。」'],f:{q:'要多少才賣？',a:['「下禮拜再說。」','「還會漲。」']}}]];
const qa=()=>(ILL()?QI[ILL()]:HOARD()?QH[HOARD()]:0)||QA[N_()];
const BI={q:'「你家的水，你有喝嗎？」',r:[['都用買的。',['「喔。」','「那你比我早知道。」'],'buy'],['有啊，燒開喝。',['「我也是燒開。」'],'tap']]},bq=()=>ILL()==2?BI:BK[N_()];
// 換他問你：兩種回答，記在 S.clk，隔天他會提
const BK=[{q:'「你新來的？」',r:[['今天第一天。',['「嗯，鞋子很新。」'],'new'],['來幾天了。',['「喔，那我記錯了。」'],'lie']]},{q:'「家裡有人在吃藥？」',r:[['我媽。',['「一次多拿幾天的。」','「會漲。」'],'mom'],['我自己吃的。',['「喔。」','「那你早點睡。」'],'self']]},{q:'「昨天那則，你有看過嗎？」',r:[['我只負責蓋章。',['「蓋之前總要看吧。」'],'stamp'],['哪一則？',['「沒事。」','「我沒在看電視。」'],'which']]},{q:'「明天還上班嗎？」',r:[['要。',['「那你早點下來。」','「我可能還在。」'],'yes'],['不知道。',['「那今天多買一點。」'],'no']]}];
const N_=()=>Math.min(3,S.n),clk=()=>S.clk=S.clk||{};
// 前一晚的事，他隔天先提這個
const past=()=>{const c=clk(),n=S.n,o=[];if(n&&c.ins===n-1)o.push('「今天留一點給別人。」');if(n==1&&c.a0=='lie')o.push('「你昨天是第一次來吧。」');if(n==2&&c.a1=='mom')o.push('「你媽有好一點嗎？」');if(n==2&&c.a1=='self')o.push('「你看起來不像在吃藥。」');if(n==3&&c.a2=='stamp')o.push('「蓋章的下班了。」');return o};
const open_=L=>{ch=L;if(!cur&&!mt)note(null)},opts=()=>{open_(qa().filter(x=>!sd['q'+x.q]).map(x=>({t:x.q,run:()=>answer(x)})))};
function answer(x){sd['q'+x.q]=1;nq++;if(x.n)sd.n=x.n;opts();if(x.f)open_([{t:x.f.q,run:()=>answer(x.f)},...ch]);says(x.a)}
function back(){const b=bq();if(!bk){bk=1;open_(b.r.map(([t,a,k])=>({t,run:()=>{clk()['a'+N_()]=k;bk=2;save();open_([]);says(a)}})))}says([b.q])}
const ask=()=>{if(run||AWAY())return;if($('gift'))return ln<LN.length?talk(LN[ln++]):talk('');if(ln<LN.length&&!(nq>1&&bk<2)){sq++;talk(LN[ln++]);if(bk<2&&!ch.length)opts();return}if(bk<2)return back();sq++;talk('')};
// 點蓋著的水：他過去把布拉好，然後裝傻。一夜比一夜多，他還是同一套說法
const FAKE=['','「那個喔，舊報紙。」','「還是舊報紙。」','「報紙比較多。」'],FK2=['「灰塵很多，不要摸。」','「你要買什麼？」'];let fk=0;
function cover(e){if(run)return;if(e.classList.contains('ok')){sq++;if(!sd.fake){sd.fake=1;return talk(FAKE[HOARD()])}return talk(FK2[Math.min(fk++,1)])}sd.fake=1;
 const v=V,m=q('#smn'),dx=e.classList.contains('r')?34:-34;if(!m)return;sq++;run=1;clearInterval(tk);clearTimeout(say_);q('#ssy').hidden=true;m.style.animation='none';pose(dx<0?3:1);
 const o={duration:still?1:260,easing:'steps(6)',fill:'forwards'};m.animate([{translate:'0 0'},{translate:dx+'px 0'}],o);
 wait(300,()=>{pose(0);hiss(.12,.35,1500);if(!still)e.animate([{translate:'0 0'},{translate:'0 -6px'},{translate:'0 2px'},{translate:'0 0'}],{duration:320,easing:'steps(5)'});wait(150,()=>e.classList.add('ok'))});
 wait(800,()=>{m.animate([{translate:dx+'px 0'},{translate:'0 0'}],o).onfinish=()=>{if(!live(v))return;m.getAnimations().forEach(a=>a.cancel());m.style.animation='';run=0;talk(FAKE[HOARD()])}})}
// 你拿了什麼，他隨口一句；一晚一樣只講一次
const BL={food:'「湯我另外裝。」',bp:'「管制的，等下簽名。」',inh:'「管制的，等下簽名。」',slp:'「這個不要多吃。」',balm:'「擦了先不要碰水。」',water:'「很重，拿好。」',cat:'「牠剛剛還在門口。」',meat:'「牠比較愛這個。」',smoke:'「送人的吧。」',guard:'「警衛都喝這個。」',ink:'「編輯部的？他們愛吃豆干。」',lens:'「小心拿。」',tape:'「小心拿。」'},GL=['「他都記帳。」','「又是他。」','「他今天第三趟了。」','「讓他拿。」'];
// 桌上那張小紙：滑到哪樣就寫哪樣
function note(i){const N=q('#snt');cur=i;if(!N||mt)return;V.classList.toggle('hv',!!i);if(!i){N.innerHTML=idle();N.querySelectorAll('[data-q]').forEach(e=>e.onclick=e.onkeydown=v=>{if(v.type=='click'||v.key=='Enter'||v.key==' '){v.preventDefault();paper();ch[e.dataset.q].run()}});const k=N.querySelector('u');if(k)k.onclick=()=>copies();return}
 const b=C.L.find(x=>x[0]==i);if(!b)return;const g=S.gone.includes(i),st=S.stock[i],k=st==null?null:st-C.count(i),o=C.old(i),v=C.inv(i),R=[];
 if(!g&&k!=null&&!WALL.includes(i))R.push(k?`架上剩 ${k}`:'都在盤子上了');if(v)R.push(`家裡還有 ${v} ${i=='water'?'份':'天份'}`);if(!g&&o&&o!=b[2])R.push(`昨天 ${yuan(o)}`);
 N.innerHTML=`<h2>${b[1].replace(/ (.*)$/,' <small>$1</small>')}${DR.includes(i)?'<em>管制</em>':''}</h2><p>${g?S.none.includes(i)?'架上沒有了。':'賣完了。':b[3]}</p>${R.length?`<p class="r">${R.join('　')}</p>`:''}`}
function idle(){const h=S.helped===S.n&&!S.shut,t=AWAY()?h?`桌上有一個紙袋。裡面是${S.hlp=='water'?'一瓶水':'一天份的降血壓藥'}。`:'櫃台後面沒有人。燈還開著。':S.shut?'鐵門拉到一半，架子收起來了。帳單可以從門縫塞進去。':h?`他把一個紙袋推過來，沒有看你。裡面是${S.hlp=='water'?'一瓶水':'一天份的降血壓藥'}。`:S.sick?'你的手臂上，起了一片紅疹。':S.n==0?'藥價一晚比一晚貴。錢夠的話，可以先囤。':'放到盤子上的，才不會被別人拿走。';
 return`${ch.length?ch.map((c,i)=>`<p class="q"><span role="button" tabindex="0" data-q="${i}">${c.t}</span></p>`).join(''):`<p>${sd.n||t}</p>`}${S.kp.length?`<p class="r"><u role="button" tabindex="0">夾層裡有 ${S.kp.length} 份影本</u></p>`:''}`}
// 第四夜只剩一瓶水：先拿，再決定給誰
function who4(){const N=q('#snt');if(mt)return;mt=1;N.innerHTML='<h2>最後一瓶水</h2><p class="two"><button type="button" data-w="wmom">給媽媽</button><button type="button" data-w="water">自己喝</button></p><button type="button" data-w="">先不要</button>';const done=()=>{mt=0;note(null)};
 N.querySelectorAll('button').forEach(b=>b.onclick=()=>{const i=b.dataset.w,r=i&&$('b-'+i);mt=0;if(r&&!C.h(i)){if(r.disabled)talk('「錢不夠。」');else r.click()}done()})}
// 拿太多他會攔，但可以堅持：那一樣東西今晚就不再限量（S.ins，見 index.html 的 max）
function more(i){const N=q('#snt');if(AWAY()){if(!S.ins||S.ins.n!=S.n)S.ins={n:S.n,l:[]};S.ins.l.push(i);if(C.can(i))$('b-'+i).click();return}mt=1;talk('「留一點給別人。」');N.innerHTML=`<h2>他不太想賣</h2><p>${{food:'多吃一碗，明晚多一次出錯不扣錢。',smoke:'兩條一起送，督導會記得。',guard:'警衛一個人，喝不完兩瓶。',balm:'多擦一條，紅疹退得多一點。'}[i]||'多的可以留到明天。'}</p><p class="two"><button type="button" data-w="y">堅持要買</button><button type="button" data-w="">算了</button></p>`;
 N.querySelectorAll('button').forEach(b=>b.onclick=()=>{mt=0;if(b.dataset.w){if(!S.ins||S.ins.n!=S.n)S.ins={n:S.n,l:[]};S.ins.l.push(i);clk().ins=S.n;if(C.can(i)){$('b-'+i).click();talk('「……好啦，拿去。」')}else talk(S.gone.includes(i)||S.stock[i]-C.count(i)<=0?'「沒了。」':'「錢不夠。」')}note(null)})}
function take(i,e){const g=S.gone.includes(i),r=$('b-'+i);if(S.shut)return;if(mt){mt=0;note(i)}if(last()&&isW(i)){if(g||!S.stock.water)return talk('「水沒了。」');return who4()}
 if(g)return talk('「沒了。」');if(!C.can(i)){if(C.h(i)&&(S.stock[i]==null||S.stock[i]-C.count(i)<=0||C.count(i)>=C.max(i))){if(C.count(i)>=C.max(i)&&S.stock[i]-C.count(i)>0&&!WALL.includes(i))return more(i);return r.click()}return talk('「錢不夠。」')}
 r.click();if(C.h(i)&&BL[i]){const g_=DR.includes(i)&&i!='slp'?'dr':i;once(g_,BL[i],350)}}
function mount(c){C=c;hold={};mt=0;ln=0;cur=null;ch=[];sd={};nq=bk=run=fk=0;sq++;LN=lines();clearInterval(tk);clearTimeout(say_);const P=$('page'),v=V=document.createElement('div');v.id='shp';v.className=S.shut?'shut':'';
 v.innerHTML=`<i id="sfl"></i>${S.shut?'<i id="srl"></i>':AWAY()?'<i id="snb"></i>':`<div id="scl"><button type="button" id="smn" aria-label="店員"></button></div><div id="ssy" role="status" hidden></div>`}${S.shut?'':[[],[[1,0]],[[2,0],[1,1]],[[2,0],[3,1]]][HOARD()].map(([k,r])=>`<button type="button" class="crt p${k}${r?' r ok':''}" aria-label="用布蓋著的東西"></button>`).join('')}<div id="shf"></div><i id="sgl"></i><div id="sbl"></div><i id="sbk"></i><div id="sin"></div>${S.shut?'':'<i id="slt"></i>'}<div id="snt"></div><div id="stt"></div>`;
 for(const b of c.L){const i=b[0],r=$('b-'+i);if(bill(i)){r.className='bl';r.querySelector('.nm').textContent=b[1];r.onmouseenter=r.onfocus=()=>note(i);r.onmouseleave=()=>note(null);continue}
  const s=document.createElement('div'),[x,y]=POS[i];s.className='sl'+(WALL.includes(i)?' wl':'');s.dataset.i=i;s.style.cssText=`left:${x-46}px;top:${y-(WALL.includes(i)?120:80)}px`;r.className='bi';s.append(r);const t=document.createElement('b');t.className='pt';s.append(t);r.setAttribute('aria-label',`${b[1]}，${yuan(b[2])}`);
  s.onmouseenter=()=>note(i);s.onmouseleave=()=>note(null);r.onfocus=()=>note(i);s.addEventListener('click',e=>{if(!e.isTrusted&&e.detail!=1)return;e.stopPropagation();e.preventDefault();take(i)},true);
  if(last()&&i=='wmom')s.hidden=true;v.querySelector('#shf').append(s)}
 const B=v.querySelector('#sbl');for(const i of['tel','power','rent','yu'])if($('b-'+i))B.append($('b-'+i));
 v.querySelector('#sin').append($('bskt'));if($('gift')){const g=$('gift');g.addEventListener('click',()=>wait(1500,()=>g.remove()));v.append(g)}
 q('#bskt').addEventListener('click',e=>{if(e.target.closest('button'))once(sd.rt?'rt2':'rt',sd.rt?'「放著，我來擺。」':'「不要了？」',200)},true);wait(25000,()=>once('slow','「慢慢看。」'))
 v.append($('home'));P.append(v);if(ILL()&&q('#smn'))q('#smn').classList.add('ill'+ILL());v.querySelectorAll('.crt').forEach(e=>e.onclick=()=>cover(e));if(!S.shut&&!AWAY()){q('#smn').onclick=ask;if(S.helped===S.n)wait(700,()=>talk('「剛剛那則，是你放出去的吧。」'))}
 note(null)}
function up(){if(!V||!V.isConnected)return;for(const s of V.querySelectorAll('.sl')){const i=s.dataset.i;if(hold[i])continue;const b=C.L.find(x=>x[0]==i),g=S.gone.includes(i),ic=s.querySelector('.ic'),t=s.querySelector('.pt'),st=S.stock[i];
  let n=g?0:st==null||WALL.includes(i)?+!C.h(i):st-C.count(i);if(last()&&isW(i))n=g||C.h('water')||C.h('wmom')?0:Math.min(1,S.stock.water);n=Math.max(0,Math.min(4,n));
  if(ic.dataset.n!=n){ic.dataset.n=n;ic.innerHTML=Array.from({length:n},(_,k)=>`<i class="spi sp-${last()&&isW(i)?'wmom':i}" style="left:${(n-1-k)*-15+(n-1)*7}px"></i>`).join('')}
  if(HOARD()&&isW(i)&&!g)t.innerHTML=`<s>${yuan(C.old(i))}</s>${yuan(b[2])}`;else t.textContent=g?'賣完':yuan(b[2]);s.classList.toggle('x',g);s.classList.toggle('no',!g&&!C.h(i)&&!C.can(i))}
 const bl=Math.round(BILL.reduce((a,i)=>a+(C.h(i)?C.L.find(b=>b[0]==i)[2]:0),0)*10)/10;q('#stt').innerHTML=`<p><span>盤子</span>${yuan(C.cost()-bl)}</p><p><span>帳單</span>${yuan(bl)}</p><p><span>口袋剩</span>${yuan(S.m-C.cost())}</p>`;$('home').textContent='回家';if(!mt)note(cur)}
// 有人伸手把東西拿走：手到了東西才不見
function grab(i){if(!V||!V.isConnected||S.shut||still)return;if(isW(i)&&last())i='water';const s=V.querySelector(`.sl[data-i="${i}"]`);if(!s)return;const v=V,[x,y]=POS[i],n=y<180?0:y<290?1:2,a=document.createElement('div');hold[i]=1;a.className='arm';
 // 一個客人走進來，伸手拿了就走。圖是 pc/mkshop.py 的 cust：0、1 走路，2、3、4 拿上中下層，5 拿著走；GR 是每個姿勢手抓東西的位置
 a.innerHTML='<div><b></b><u hidden></u><s></s></div>';V.append(a);const w=a.firstChild,[b,u]=w.children,HD=112,W=312,GR=[[260,20],[288,94],[262,218],[156,158]],m=x<200,[gx,gy]=GR[n],h=2*({bp:30,inh:29,slp:22,balm:21,wmom:25,food:30,cat:22,meat:11,smoke:17,ink:26}[i]||33);
 // 最左邊的東西：他走過頭再轉身拿，人才不會被切在畫面外；手對到東西的上半部，差太多就彎一點腰
 const L=x-(m?W-gx:gx),top=Math.max(82,Math.min(120,Math.round((y-h*.62-gy)/2)*2)),flip=2*HD-W,L0=m?L-flip:L,L1=m?L:L+flip,out=-W-20,pose_=k=>b.style.backgroundPositionX=-W*k+'px',put=([X,Y],B)=>{u.style.left=X-46+'px';u.style.top=B+'px'};
 let k=0,go=1;pose(3);clearTimeout(say_);const T=1000,st=setInterval(()=>{if(!live(v)||!a.isConnected)return clearInterval(st);if(!go)return;k^=1;w.style.marginTop=k*2+'px';if(go==1)pose_(k)},230);
 w.animate([{translate:out+'px 90px'},{translate:L0+'px 90px'}],{duration:T,fill:'forwards'});
 wait(T,()=>{go=0;w.style.marginTop=0;if(m)w.className='m';w.animate([{translate:L+'px '+top+'px'}],{duration:1,fill:'forwards'});pose_(n+2)});
 wait(T+260,()=>{hold[i]=0;up();u.innerHTML=pic(last()&&isW(i)?'wmom':i);put(GR[n],y-80-top);u.hidden=false;hiss(.05,.25,2600)});
 wait(T+520,()=>{w.className='m c';pose_(5);put(GR[3],GR[3][1]-80+h*.62);go=2;w.animate([{translate:L1+'px 90px'},{translate:out+'px 90px'}],{duration:500+(L1-out)*1.5,fill:'forwards'}).onfinish=()=>{if(!live(v))return;a.remove();if(q('#ssy')?.hidden)pose(0);once('grab',GL[N_()],250)}})}
return{mount,up,grab,pic,bill,talk,ILL,HOARD,AWAY}})();
