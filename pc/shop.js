// ══ 樓下的店：貨架就是畫面 ══
// 規則、價錢、籃子都還是 index.html 的 pay()；這裡把那一頁的按鈕搬到貨架、牆上和桌面上，再加店員和別人的手。
// 圖：pc/mkshop.py。位置是 960×540 的畫面座標；B 是東西的底邊
const SHOPV=(()=>{
const POS={bp:[102,134],inh:[238,134],slp:[374,134],balm:[510,134],water:[102,238],wmom:[102,238],food:[238,238],cat:[374,238],meat:[510,238],smoke:[122,336],guard:[298,336],ink:[474,336],lens:[668,214],tape:[902,214]},
BILL=['rent','power','tel','yu'],WALL=['lens','tape'],bill=i=>BILL.includes(i),pic=i=>`<i class="spi sp-${i}"></i>`;
let C=null,V=null,hold={},tk=0,say_=0,ln=0,LN=[],cur=null,mt=0;
const q=s=>V.querySelector(s),live=v=>V===v&&v.isConnected,wait=(ms,f)=>{const v=V;setTimeout(()=>live(v)&&f(),ms)},last=()=>S.n==3;
// 店員說的話：一晚一組，新聞造成的事他也會提；講完就只看你一眼
const RL=[['搶水','「水一直有人來搬。」'],['更多人出來買水','「水剛補過，又少了。」'],['排隊','「藥一早就有人來排。」'],['急診的事','「藥？公司沒有多送。」'],['宵禁','「吃的下午就被買走了。」'],['不太平靜','「這幾天大家都買兩份。」'],['很安靜','「今天很閒。」']];
const NL=[['「自己拿。」','「新來的喔。五樓那個。」'],['「今天比較晚。」','「水自己搬，我腰不好。」'],['「收音機壞了，不要問我新聞。」','「那支放大鏡，以前也有人天天來看。」'],['「明天不一定開。」','「要什麼趁現在。」']];
const lines=()=>{const N=NL[Math.min(3,S.n)],R=shopRules().map(r=>RL.find(x=>r[1].includes(x[0]))).filter(Boolean).map(x=>x[1]);return[...(qR()>1?['「你又來了。」']:[]),N[0],...R.slice(0,2),N[1],'「沒有別的。」']};
const pose=n=>{const m=q('#smn');if(m)m.style.backgroundPositionX=-200*n+'px'};
function talk(t){const v=V,b=q('#ssy');if(!b||S.shut)return;clearInterval(tk);clearTimeout(say_);if(!t){b.hidden=true;pose(1);say_=setTimeout(()=>live(v)&&pose(0),1600);return}
 b.hidden=false;b.setAttribute('aria-label',t);let n=0;const fin=()=>{clearInterval(tk);b.textContent=t;pose(1);say_=setTimeout(()=>{if(live(v)){b.hidden=true;pose(0)}},2600+t.length*60)};if(still)return fin();
 b.innerHTML='<span></span><s></s>';tk=setInterval(()=>{if(!live(v))return clearInterval(tk);if(++n>=t.length)return fin();b.firstChild.textContent=t.slice(0,n);b.lastChild.textContent=t.slice(n);pose(n%4<2?2:1);if(n%2)tone(150,.03,.05,'triangle')},62)}
const ask=()=>{if(ln<LN.length)talk(LN[ln++]);else talk('')};
// 桌上那張小紙：滑到哪樣就寫哪樣
function note(i){const N=q('#snt');cur=i;if(!N||mt)return;V.classList.toggle('hv',!!i);if(!i){N.innerHTML=idle();const k=N.querySelector('u');if(k)k.onclick=()=>copies();return}
 const b=C.L.find(x=>x[0]==i);if(!b)return;const g=S.gone.includes(i),st=S.stock[i],k=st==null?null:st-C.count(i),o=C.old(i),v=C.inv(i),R=[];
 if(!g&&k!=null&&!WALL.includes(i))R.push(k?`架上剩 ${k}`:'都在盤子上了');if(v)R.push(`家裡還有 ${v} ${i=='water'?'份':'天份'}`);if(!g&&o&&o!=b[2])R.push(`昨天 ${yuan(o)}`);
 N.innerHTML=`<h2>${b[1].replace(/ (.*)$/,' <small>$1</small>')}${DR.includes(i)?'<em>管制</em>':''}</h2><p>${g?S.none.includes(i)?'架上沒有了。':'賣完了。':b[3]}</p>${R.length?`<p class="r">${R.join('　')}</p>`:''}`}
function idle(){const h=S.helped===S.n&&!S.shut,t=S.shut?'鐵門拉到一半，架子收起來了。帳單可以從門縫塞進去。':h?`他把一個紙袋推過來，沒有看你。裡面是${S.hlp=='water'?'一瓶水':'一天份的降血壓藥'}。`:S.sick?'你的手臂上，起了一片紅疹。':S.n==0?'藥價一晚比一晚貴。錢夠的話，可以先囤。':'放到盤子上的，才不會被別人拿走。';
 return`<p>${t}</p>${S.kp.length?`<p class="r"><u role="button" tabindex="0">夾層裡有 ${S.kp.length} 份影本</u></p>`:''}`}
// 第四夜只剩一瓶水：先拿，再決定給誰
function who4(){const N=q('#snt');if(mt)return;mt=1;N.innerHTML='<h2>最後一瓶水</h2><p class="two"><button type="button" data-w="wmom">給媽媽</button><button type="button" data-w="water">自己喝</button></p><button type="button" data-w="">先不要</button>';const done=()=>{mt=0;note(null)};
 N.querySelectorAll('button').forEach(b=>b.onclick=()=>{const i=b.dataset.w,r=i&&$('b-'+i);mt=0;if(r&&!C.h(i)){if(r.disabled)talk('「錢不夠。」');else r.click()}done()})}
// 拿太多他會攔，但可以堅持：那一樣東西今晚就不再限量（S.ins，見 index.html 的 max）
function more(i){const N=q('#snt');mt=1;talk('「留一點給別人。」');N.innerHTML=`<h2>他不太想賣</h2><p>${{food:'多吃一碗，明晚多一次出錯不扣錢。',smoke:'兩條一起送，督導會記得。',guard:'警衛一個人，喝不完兩瓶。',balm:'多擦一條，紅疹退得多一點。'}[i]||'多的可以留到明天。'}</p><p class="two"><button type="button" data-w="y">堅持要買</button><button type="button" data-w="">算了</button></p>`;
 N.querySelectorAll('button').forEach(b=>b.onclick=()=>{mt=0;if(b.dataset.w){if(!S.ins||S.ins.n!=S.n)S.ins={n:S.n,l:[]};S.ins.l.push(i);if(C.can(i)){$('b-'+i).click();talk('「……好啦，拿去。」')}else talk(S.gone.includes(i)||S.stock[i]-C.count(i)<=0?'「沒了。」':'「錢不夠。」')}note(null)})}
function take(i,e){const g=S.gone.includes(i),r=$('b-'+i);if(S.shut)return;if(mt){mt=0;note(i)}if(last()&&isW(i)){if(g||!S.stock.water)return talk('「水沒了。」');return who4()}
 if(g)return talk('「沒了。」');if(!C.can(i)){if(C.h(i)&&(S.stock[i]==null||S.stock[i]-C.count(i)<=0||C.count(i)>=C.max(i))){if(C.count(i)>=C.max(i)&&S.stock[i]-C.count(i)>0&&!WALL.includes(i))return more(i);return r.click()}return talk('「錢不夠。」')}
 r.click();if(WALL.includes(i))talk('「小心拿。」')}
function mount(c){C=c;hold={};mt=0;ln=0;cur=null;LN=lines();clearInterval(tk);clearTimeout(say_);const P=$('page'),v=V=document.createElement('div');v.id='shp';v.className=S.shut?'shut':'';
 v.innerHTML=`<i id="sfl"></i>${S.shut?'<i id="srl"></i>':`<div id="scl"><button type="button" id="smn" aria-label="店員"></button></div><div id="ssy" role="status" hidden></div>`}<div id="shf"></div><i id="sgl"></i><div id="sbl"></div><i id="sbk"></i><div id="sin"></div><div id="snt"></div><div id="stt"></div>`;
 for(const b of c.L){const i=b[0],r=$('b-'+i);if(bill(i)){r.className='bl';r.querySelector('.nm').textContent=b[1];r.onmouseenter=r.onfocus=()=>note(i);r.onmouseleave=()=>note(null);continue}
  const s=document.createElement('div'),[x,y]=POS[i];s.className='sl'+(WALL.includes(i)?' wl':'');s.dataset.i=i;s.style.cssText=`left:${x-46}px;top:${y-(WALL.includes(i)?120:80)}px`;r.className='bi';s.append(r);const t=document.createElement('b');t.className='pt';s.append(t);r.setAttribute('aria-label',`${b[1]}，${yuan(b[2])}`);
  s.onmouseenter=()=>note(i);s.onmouseleave=()=>note(null);r.onfocus=()=>note(i);s.addEventListener('click',e=>{if(!e.isTrusted&&e.detail!=1)return;e.stopPropagation();e.preventDefault();take(i)},true);
  if(last()&&i=='wmom')s.hidden=true;v.querySelector('#shf').append(s)}
 const B=v.querySelector('#sbl');for(const i of['tel','power','rent','yu'])if($('b-'+i))B.append($('b-'+i));
 v.querySelector('#sin').append($('bskt'));if($('gift')){const g=$('gift');g.addEventListener('click',()=>wait(1500,()=>g.remove()));v.append(g)}
 v.append($('home'));P.append(v);if(!S.shut){q('#smn').onclick=ask;if(S.helped===S.n)wait(700,()=>talk('「剛剛那則，是你放出去的吧。」'))}
 note(null)}
function up(){if(!V||!V.isConnected)return;for(const s of V.querySelectorAll('.sl')){const i=s.dataset.i;if(hold[i])continue;const b=C.L.find(x=>x[0]==i),g=S.gone.includes(i),ic=s.querySelector('.ic'),t=s.querySelector('.pt'),st=S.stock[i];
  let n=g?0:st==null||WALL.includes(i)?+!C.h(i):st-C.count(i);if(last()&&isW(i))n=g||C.h('water')||C.h('wmom')?0:Math.min(1,S.stock.water);n=Math.max(0,Math.min(4,n));
  if(ic.dataset.n!=n){ic.dataset.n=n;ic.innerHTML=Array.from({length:n},(_,k)=>`<i class="spi sp-${last()&&isW(i)?'wmom':i}" style="left:${(n-1-k)*-15+(n-1)*7}px"></i>`).join('')}
  t.textContent=g?'賣完':yuan(b[2]);s.classList.toggle('x',g);s.classList.toggle('no',!g&&!C.h(i)&&!C.can(i))}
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
 wait(T+520,()=>{w.className='m c';pose_(5);put(GR[3],GR[3][1]-80+h*.62);go=2;w.animate([{translate:L1+'px 90px'},{translate:out+'px 90px'}],{duration:500+(L1-out)*1.5,fill:'forwards'}).onfinish=()=>{if(!live(v))return;a.remove();if(q('#ssy')?.hidden)pose(0)}})}
return{mount,up,grab,pic,bill,talk}})();
