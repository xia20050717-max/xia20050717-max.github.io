// ══ 回憶錄：桌上那本不是你帶來的書。每一次打上班卡記一次位置；撕掉一頁，就回到那個時候 ══
// 書自己的紀錄不在 S 裡，回頭也不會跟著退。r＝這一輪撕掉幾頁（六頁就沒了）、log[第幾夜]＝撕掉以前蓋過的章、
// mk＝用鉛筆畫過的詞、me＝最後一頁寫的話。mk、me、hi 換新的一輪也留著
var MEMO=null;if(LS)MEMO=(()=>{const K=LPK.replace('loop','mem'),MAX=6,NEED=3,DEAD=/^(tea|fired|riot|sick|evict)$/;
let M={r:0,log:{},mk:[],me:''};try{M=Object.assign(M,JSON.parse(localStorage.getItem(K)))}catch(e){}
const put=()=>{try{localStorage.setItem(K,JSON.stringify(M))}catch(e){}};
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e},esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
// 每一則在書裡怎麼叫：都是標題裡有的字，用鉛筆畫了才對得到稿子
const NAME={ferry:'渡輪',exam:'許先生',water:'水龍頭',bus:'末班車',wife:'便當盒',grid:'便當',ning:'隔夜水',ning2:'員工合照',list:'牛皮紙袋',street:'臨時停車',crime:'報案櫃檯',sars:'口罩',dove:'飼料',er:'棉被',train:'輕軌',curfew:'關窗',letter:'單子',van:'九戶',power:'用電',nanfang:'快炒',crowd:'水桶',blind:'窗簾',books:'租書店',white:'A4 紙',plant:'淨水廠',apple:'蛋餅',whistle:'本子',milk:'空罐',april:'大樓廣播',tanker:'貨車',dome:'窗',pillar:'操場',sheep:'鴨子',library:'書架',plate:'表格',raid:'搬家公司',song:'第 7 號',port:'玻璃行',can:'醬菜廠',cams:'五十二分鐘',plaque:'木牌',mers:'孔雀',mama:'一首歌',mag:'週刊',rice:'肥皂',census:'普查',lift:'電梯',night:'三十個人',rain:'撐傘',lotto:'頭獎',dog:'十七號',coats:'口袋',booth:'電話線',pier:'步道',drink:'手搖飲',diva:'歌后',star:'影帝',pair:'金童玉女',idol:'女星',goose:'鵝',stew:'滷肉',rob:'搶匪',lamp:'電線桿',fruit:'橘子',taxi:'擦撞',fish:'魚',rope:'拔河',hippo:'河馬',wig:'天王',bunz:'肉包',parrot:'鸚鵡',groom:'新郎'};
const V={p:'准播',k:'駁回',e:'退回修改'},opp=v=>v=='p'?'k':'p';
// ── 記下位置 ──
const fit=()=>{if(!S.rid)S.rid=Math.random().toString(36).slice(2,9);if(M.rid!=S.rid)M={...M,rid:S.rid,r:0,g:0,log:{},snap:null,sn:-1,sec:0,left:0}};
function snap(clean){fit();const c=JSON.parse(JSON.stringify(S));c.ph='pin';
 if(clean){for(const i of c.d[c.n]||[])if(i!='exam')delete c.f[i];c.i=c.n?0:1;c.rt=[];c.rv=c.hit=0;c.res='';if(c.pc)c.pc[c.n]=null}
 M.snap=JSON.stringify(c);M.sn=S.n;put()}
{const p0=punch;punch=k=>{if(!k&&S&&S.d&&S.d!==LEG)snap();p0(k)}}
// 走到這一夜的稿子卻沒有記過（舊存檔、後台跳關），就補記一次
const late_=()=>{if(S.d!==LEG&&/^(card|res)$/.test(S.ph)&&!S.tu&&(S.n||S.i)&&(M.rid!=S.rid||M.sn!=S.n||!M.snap))snap(1)};
const ready=()=>!!(M.snap&&S.rid&&M.rid==S.rid),over=()=>S.ph=='end',nn=()=>over()?M.sn:S.n;
// ── 畫 ──
const box=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
function book(cv,spread){const c=cv.getContext('2d'),n=MAX-M.r;c.clearRect(0,0,480,270);
 box(c,70,22,342,230,'#0008');box(c,62,14,352,236,'#160a0c');box(c,64,16,348,232,'#5b2023');box(c,64,16,348,2,'#8a3a35');box(c,64,244,348,4,'#3d1418');
 box(c,72,22,166,224,'#cdb88c');box(c,70,24,2,220,'#a58f66');box(c,75,23,163,221,'#f1e2bd');box(c,242,23,163,221,n?'#e9d8b0':'#a08763');
 for(let i=0;i<n;i++)box(c,405+i,23+i,1,221-i,i%2?'#a58f66':'#e3d2a8');
 box(c,238,18,4,228,'#1d0d0f');box(c,232,23,6,221,'#d9c79c');box(c,242,23,5,221,'#cfbb8f');
 if(spread)for(let i=0;i<M.r;i++)for(let y=23;y<244;y+=2){const w=2+((y*7+i*13)%11>>2)+i%3;box(c,242+i*2,y,w,2,i%2?'#e6d5ab':'#fbf1d4');box(c,242+i*2+w,y,1,2,'#a58f66')}}
function shut(cv){const c=cv.getContext('2d'),h=2+(MAX-M.r)*2,Y=50-h,T=Y-34;c.clearRect(0,0,88,64);
 const q=(f,...a)=>{c.fillStyle=f;for(let y=0;y<64;y++)for(let x=0;x<88;x++){let s=0;for(let i=0;i<a.length;i+=2){const j=(i+2)%a.length;if(a[i+1]>y!=a[j+1]>y&&x<(a[j]-a[i])*(y-a[i+1])/(a[j+1]-a[i+1])+a[i])s^=1}if(s)c.fillRect(x,y,1,1)}};
 q('#0006',18,Y+h+4,84,Y+h,88,Y+h+5,24,Y+h+10);q('#160a0c',10,T+1,70,T-3,82,Y,20,Y+5);q('#160a0c',18,Y+2,82,Y-2,82,Y+h+2,20,Y+h+6);q('#cdb88c',21,Y+5,80,Y+1,80,Y+h,21,Y+h+4);for(let i=1;i<h;i+=2)q('#8d7650',21,Y+5+i,80,Y+1+i,80,Y+2+i,21,Y+6+i);
 q('#5b2023',12,T+2,69,T-1,80,Y-1,21,Y+3);q('#8a3a35',12,T+2,69,T-1,69,T+1,13,T+4);q('#3d1418',12,T+2,16,T+2,25,Y+3,21,Y+3);q('#d9c08a',33,T+10,57,T+8,60,T+18,36,T+20);q('#7c6a4c',37,T+13,54,T+12,55,T+13,37,T+14)}
function pencil(cv){const c=cv.getContext('2d');for(let i=0;i<30;i++){const x=20-i*.42|0,y=8+i,f=i<4?'#b5655a':i<6?'#c9b27a':i<23?'#c39951':i<28?'#ead2a0':'#2a2422',w=i<23?6:Math.max(1,6-(i-22)*.8|0);box(c,x-1,y,w+2,1,'#160a0c');box(c,x+(6-w>>1),y,w,1,f);if(i>5&&i<23)box(c,x+4,y,2,1,'#7d5a2a')}}
const line=()=>'<svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4.5Q22 2.6 48 4.2T100 3.2"/></svg>';
// ── 寫 ──
const p=(s,c='')=>`<p class="${c}">${s}</p>`,pc=s=>p(s,"mpc"),date=n=>p(`4 月 ${n+1} 日`,'d'),
W=w=>`<span class="w" data-w="${w}">${w}${M.mk.includes(w)?line():''}</span>`,item=([i,v])=>p(`${W(NAME[i])}那則，${V[v]}。`),
done=(s,n)=>(s.d[n]||[]).filter(i=>NAME[i]&&V[s.f[i]]).map(i=>[i,s.f[i]]),off=n=>p(clk(n)+'下班。');
// 封面裡、第一天
const front=()=>[`<p class="ti">回憶錄</p>${p('姓名　＿＿＿＿＿＿','nm')}${M.r>4?'<p class="mpc mg" style="left:112px;top:268px">這裡一直是空的。</p>':''}`,
 date(0)+p(M.r>3?`<span class="w">第一天${line()}</span>。`:'第一天。')+p(M.r>2?'椅子剛剛好。':'椅子有點低。')+p('杯子是前一個人的。')+(M.r>1?p('還是溫的。'):'')];
const past=n=>date(n)+done(S,n).slice(0,8).map(item).join('')+off(n);
// 左頁：撕掉以前的那幾次。撕越多，跟你記得的越不一樣
function left(){const n=nn(),A=(M.log[n]||[]).slice(-2),r=M.r;let L=[];
 if(A.length)A.forEach((a,k)=>{const c=a.v.slice(0,3);if(!c.length)return L.push(p('還沒開始看。'));L.push(...c.map((x,j)=>item(r>1&&!k&&!j?[x[0],opp(x[1])]:x)),p(r>1&&!k?'三點就下班了。':a.dead?'先寫到這裡。':'做到一半。'))});
 else if(n){const c=done(S,n-1).slice(0,r>2?3:7);L.push(...c.map(item));if(r>1&&c[0])L.push(item([c[0][0],opp(c[0][1])]));L.push(off(n-1))}
 else if(!r)return'';
 const T=[];if(r>2)T.push(p('今天沒有去上班。'),p('媽問怎麼沒去，電話打過了。'));if(r>3)T.push(p('有人請我喝茶。我說不用。'));if(r>4)T.push(p('一切正常。'));
 L=L.slice(0,11-T.length);return date(A.length||!n?n:n-1)+L.concat(T).join('')+(r>4?'<p class="mpc mg" style="right:12px;top:100px">這兩行對不齊。</p>':'')}
// 右頁：今天
function right(){const n=nn(),r=M.r;if(r>=MAX)return'<p style="height:128px"></p><p class="mpc">我發現你可以看到</p><p class="mpc" id="mz2" hidden>是不是還有其他人在看</p><p></p><p class="mpc" id="mz3" hidden>換你寫。</p><p id="mz4" hidden><input id="mme" maxlength="14" autocomplete="off" spellcheck="false" aria-label="寫在這裡"></p>';
 const c=done(S,n),q=c.slice(r>4?-3:-6);let h=date(n)+(q.length?q.map(item).join(''):p('還沒開始看。'));if(over())h+=p('先寫到這裡。');
 if(r==4&&q.length)h+=p('這些我都看過了。');if(r>4){if(n<4)h+=p('')+date(n+1)+p('同上。');h+=p('')+pc(M.left?'上次你看到一半就關掉了。':`前一頁你看了 ${Math.max(1,M.sec|0)} 秒。`)}return h}
// 前面幾夜兩夜一張，最後一張是「撕掉的那幾次｜今天」
function sheets(){const n=nn(),P=[],L=(M.log[n]||[]).length?n:n-1;for(let k=0;k<L;k+=2)P.push([past(k),k+1<L?past(k+1):'']);return[front(),...P,0]}
// ── 打開 ──
const PULL=60,GRIP=[.36,.7];let pull=()=>{};let at=0,hold=0,t0=0,x0=null,dx=0,tearing=0,thT=0,run=0;const Q=s=>AR.querySelector(s);
const think=(s,ms=4500)=>{const t=Q('#mth');CK.ct(thT);if(!t)return;t.hidden=!s;t.textContent=s;if(s)thT=CK.st(()=>t.hidden=true,ms)},soon=(f,ms)=>{const n=run;CK.st(()=>n==run&&!AR.hidden&&Q('.memo')&&f(),ms)};
const flip=()=>hiss(.13,.25,2400),scratch=()=>hiss(.2,.16,4200,0,'highpass'),rip_=()=>{for(let i=0;i<7;i++)hiss(.09,.35,1500+Math.random()*2200,i*.045)};
function open(){fit();run++;tearing=hold=0;x0=null;at=sheets().length-1;const pen=M.r==4||M.r==5;
 AR.innerHTML=`<div class="memo"><canvas width="480" height="270" aria-hidden="true"></canvas><div class="mp" id="mL"></div><i id="mU" hidden></i><div class="mp" id="mR" tabindex="0" role="group" aria-label="今天這一頁，往右拉可以撕下來"></div><button id="mpv">往前翻</button><button id="mnx">往後翻</button><button id="arx">放回去</button>${pen?'<button id="mpn" aria-label="鉛筆"><canvas width="28" height="56"></canvas></button><canvas id="mcu" width="28" height="56" hidden></canvas>':''}<p id="mth" role="status" hidden></p></div>`;
 AR.hidden=false;t0=performance.now();M.open=1;put();
 $('arx').onclick=()=>{if(tearing)return;if(hold)return lay_();shutUp()};$('mpv').onclick=()=>{lay_();at--;page(-1)};$('mnx').onclick=()=>{lay_();at++;page(1)};
 const R=$('mR'),can=()=>at==sheets().length-1&&M.r<MAX&&ready();
 // 裝訂線很緊：要往右拉住不放才會慢慢裂開，卡住兩次，每次都要放手重抓。裂開的地方留著，闔上再翻開也一樣
 let raf=0,snag=0,lt=0,sn_=0;const stop=()=>{cancelAnimationFrame(raf);raf=0};
 pull=()=>{const g=M.g||0,q=x0==null||snag?0:Math.max(0,dx),b=9*(1-Math.exp(-q/110)),k=g*442,j=x0!=null&&!snag&&q>PULL&&!still?Math.random()*1.4-.7:0;$('mU').hidden=!(g||q)||at<sheets().length-1;$('mU').style.left=R.style.left;$('mU').style.width=R.style.width;R.style.transform=g||q?`translateX(${b*(.15+g)+j}px) rotate(${g*5+b*.09}deg)`:'';
  R.style.clipPath=g?`polygon(${Array.from({length:24},(_,i)=>`${i*19.2<k?3+i*37%9:0}px ${i*19.2}px`).join()},0 100%,100% 100%,100% 0)`:''};
 const step=n=>{if(x0==null||tearing||AR.hidden)return stop();const d=Math.min(50,n-lt);lt=n;if(dx>PULL&&!snag){const o=M.g||0,e=o<GRIP[0]?GRIP[0]:o<GRIP[1]?GRIP[1]:1;M.g=Math.min(e,o+d/1e3*Math.min(1,(dx-PULL)/110)*.3);if((M.g*26|0)!=(o*26|0))hiss(.05,.13,1300+Math.random()*700);if(M.g>=1)return tear();if(M.g==e){snag=1;sn_++;thunk();think(sn_>1||M.hi?'':'裝訂線卡住了。再抓一次。')}}pull();raf=requestAnimationFrame(step)};
 R.onpointerdown=e=>{if(hold||tearing||e.target.id=='mme')return;if(!can()){if(at==sheets().length-1&&M.r>=MAX)think('這是最後一頁。');return}x0=e.clientX;dx=snag=0;R.setPointerCapture(e.pointerId);lt=performance.now();stop();raf=requestAnimationFrame(step)};
 R.onpointermove=e=>{if(x0!=null)dx=e.clientX-x0};
 R.onpointerup=R.onpointercancel=()=>{if(x0==null)return;const d=dx;x0=null;dx=0;stop();if(tearing)return;put();pull();if(!snag)think(d<8?'往右拉。':d<PULL+40&&!M.hi?'很緊。':'')};
 // 鍵盤：按一次 Enter 拉到下一個卡住的地方
 R.onkeydown=e=>{if(e.target!=R||e.key!='Enter'||e.repeat||!can()||tearing)return;const g=M.g||0;if(g>=GRIP[1])return tear();M.g=g<GRIP[0]?GRIP[0]:GRIP[1];put();thunk();pull()};
 if(pen){pencil(Q('#mpn canvas'));pencil($('mcu'));$('mpn').onclick=e=>{e.stopPropagation();if(hold)return lay_();hold=1;Q('.memo').classList.add('hold');$('mcu').hidden=false;mov(e);think('')};
  Q('.memo').onpointermove=mov;Q('.memo').addEventListener('click',e=>{if(!hold||e.target.closest('#mpn'))return;const w=e.target.closest('.w[data-w]');if(!w)return lay_();if(M.mk.includes(w.dataset.w))return;M.mk.push(w.dataset.w);put();scratch();for(const x of AR.querySelectorAll('.w[data-w]'))if(x.dataset.w==w.dataset.w)x.insertAdjacentHTML('beforeend',line())})}
 page(0);flip();
 if(!M.hi&&can()){soon(()=>x0==null&&!M.g&&think('這一頁的邊邊翹起來了。'),1800);soon(()=>x0==null&&!M.g&&think('抓著右邊那頁，往右拉住。',9000),8000)}else if(M.r==4&&!M.mk.length)soon(()=>think('這枝鉛筆不是我的。'),2200)}
const mov=e=>{if(!hold)return;const c=$('mcu');c.style.left=e.clientX-18+'px';c.style.top=e.clientY-76+'px'},lay_=()=>{hold=0;Q('.memo')?.classList.remove('hold');if($('mcu'))$('mcu').hidden=true};
function page(d){const P=sheets(),z=at==P.length-1,end=M.r>=MAX,a=z?[end?`<div class="fd_">${left()}</div>`:left(),right()]:P[at],L=$('mL'),R=$('mR');book(Q('.memo>canvas'),z);
 L.innerHTML=a[0];R.innerHTML=a[1];R.style.cssText=z?`left:${484+M.r*4}px;width:${326-M.r*4}px${end?';background:#c9b083':''}`:'';R.classList.toggle('t',z&&!end&&ready());$('mpv').hidden=!at;$('mnx').hidden=z;$('mU').hidden=true;if(z&&!end)pull();
 if(d){flip();if(!still)(d>0?R:L).animate([{clipPath:d>0?'inset(0 100% 0 0)':'inset(0 0 0 100%)'},{clipPath:'inset(0)'}],{duration:240,easing:'steps(7)'})}
 if(z&&end)last()}
function last(){const s=(i,ms)=>soon(()=>{const e=$(i);if(!e||!e.hidden)return;e.hidden=false;scratch();if(i=='mz4'){$('mme').value=M.me;$('mme').focus({preventScroll:true})}},ms);s('mz2',4500);
 if(M.mk.length>=NEED){s('mz3',9000);s('mz4',9600);const I=$('mme');I.oninput=()=>{M.me=I.value;put()};I.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter'&&!e.isComposing){e.preventDefault();shutUp()}else if(e.key=='Escape'){e.preventDefault();shutUp()}}}}
function shutUp(){run++;lay_();M.me=(M.me||'').trim();M.open=0;put();flip();AR.hidden=true;AR.innerHTML='';desk()}
// ── 撕下來：書裡多一筆，其他的都回到打上班卡的時候 ──
function tear(){if(tearing)return;tearing=1;run++;lay_();rip_();const R=$('mR'),n=M.sn,dead=over();x0=null;
 (M.log[n]=M.log[n]||[]).push({v:done(S,n),dead:dead?1:0});M.sec=Math.round((performance.now()-t0)/1e3);M.r++;M.g=0;M.hi=1;M.open=0;put();
 if(dead&&M.lp){LP=JSON.parse(M.lp);lpPut()}const o=JSON.parse(M.snap);try{localStorage.setItem(LPK.replace('loop','run'),M.snap)}catch(e){}
 const go=()=>{AR.innerHTML='';hmF=()=>{S=mig(o);S.ph='pin';save();resume();pf('cheat',1500)};goHome()};
 if(still)return go();R.animate([{transform:R.style.transform||'none'},{transform:'translate(420px,190px) rotate(38deg)'}],{duration:520,easing:'ease-in',fill:'forwards'}).onfinish=go}
// ── 桌上的書 ──
const B=el('button','','<canvas width="88" height="64"></canvas>');B.id='mem';B.type='button';B.setAttribute('aria-label','桌上的一本書');B.hidden=true;$('game').append(B);let dr=-1;
const desk=()=>{if(dr!=M.r){dr=M.r;shut(B.firstChild)}};
B.onclick=()=>{if(!PACK.busy()&&!rg)open()};let hov=0;B.onpointerenter=()=>{if(M.hi||hov==S.n+1||PACK.busy())return;hov=S.n+1;tip(S.n?'又在這裡。':'這本不是我帶來的。')};
// ── 稿子上：書裡畫過的詞，底下也有鉛筆線；最後一頁寫的話，會有一則稿子用到 ──
function mark(f){for(const w of M.mk.slice(-8)){const T=document.createTreeWalker(f,4);while(T.nextNode()){const t=T.currentNode,i=t.data.indexOf(w);if(i<0||t.parentNode.closest('.mw,.tt,.no,.fn,var,del,b'))continue;const g=document.createRange();g.setStart(t,i);g.setEnd(t,i+w.length);const s=el('span','mw');g.surroundContents(s);s.insertAdjacentHTML('beforeend',line());break}}}
function quote(f){const c=nowc(),k=S.rid+c.id,B_=f.querySelector('.fr.x>div');if(!B_||S.rv||c.id=='exam'||!X[c.id]?.w)return;const U=M.used;if(U?U.k!=k:!M.me||AR.hidden==false)return;
 const q=el('p','mq');q.innerHTML=`<span class="mw">「${esc(U?U.t:M.me)}」${line()}</span>`;B_.append(q);
 // 稿文寫滿了，就寫在最下面那行小字上
 if(B_.scrollHeight>B_.clientHeight+2){q.remove();const F=f.querySelector('.fn');if(!F)return;F.innerHTML=F.textContent.replace(/。[^。]*。$/,'。')+q.innerHTML}if(!U){M.used={k,t:M.me};M.me='';put()}}
CK.si(()=>{if(!S||!S.d)return void(B.hidden=true);late_();const v=ready()&&!S.tu&&/^(card|res)$/.test(S.ph)&&$('over').hidden&&M.sn==S.n;B.hidden=!v;if(!v)return;desk();
 const f=document.querySelector('#fo .fm .sc.a4');if(f&&!f.dataset.mem&&!S.dim&&f.querySelector('h3')){f.dataset.mem=1;if(M.used&&!M.used.k.startsWith(S.rid)){M.used=null;put()}quote(f);mark(f)}},120);
// ── 走到這幾種結局，還可以翻開它 ──
{const e0=end;end=k=>{if(S.ph!='end'&&!S.lpd){M.lp=JSON.stringify(LP);put()}e0(k)};
const s0=show;show=(a,b,h,...z)=>{s0(a,b,h,...z);if(S?.ph!='end'||!h.includes('id="again"')||!DEAD.test(S.e)||!ready())return;const g=$('again'),x=el('button','mend','<canvas width="88" height="64"></canvas><span>回憶錄</span>');x.type='button';shut(x.firstChild);x.onclick=()=>{init();open()};g.before(x)}}
// 開著書就離開，書會記得
if(M.open){M.left=1;M.open=0;put()}
return{open,snap,word:i=>NAME[i],get M(){return M},set(o){Object.assign(M,o);put();dr=-1}}})();
