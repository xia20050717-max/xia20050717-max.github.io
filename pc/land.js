// ══ 橫版：上半是電視、窗、門，下半是桌面。抬頭低頭就是整個畫面上下移 ══
var LSP=null;
if(LS)LSP=(()=>{
// 稿子整張攤在桌上，不用再放大
Object.assign(LU[0],{t:'「先整張讀完。小許第一天也是只看標題。」',g:()=>[],c:'',b:'讀完了'});LU[1].c='點稿子的「離開人數」，再點右上角小螢幕的「門口人數」';
const G=$('game'),mk=(i,p)=>{const e=document.createElement('div');e.id=i;p.append(e);return e},W=mk('wld',G),U=mk('up',W),N=mk('dn',W);
G.prepend(W);U.append($('tv'),$('shelf'));const fr=mk('lfr',U);U.append($('top'));N.append($('desk'),$('tray'));
const g2=document.createElement('canvas');g2.id='glow';g2.width=320;g2.height=180;$('desk').insertBefore(g2,$('dk').nextSibling);
G.append($('ost'),$('tip'));const done=mk('done',N),stv=mk('stv',N),mm=mk('mm',stv),key=document.createElement('button');key.id='lk';G.append(key);
let up=1;
// ── 抬頭、低頭 ──
function look(v,quiet){v=v?1:0;if(v==up)return;if(turned||P0()||!$('over').hidden)return;up=v;G.classList.toggle('isup',!!up);if(!quiet)hiss(.16,.16,420);if(up)memo();lab_()}
const P0=()=>document.querySelector('#tray .sp.up,#tray .sp.away'),lab_=()=>key.innerHTML=up?'<b>S</b>低頭看稿':'<b>W</b>抬頭';
key.onclick=()=>look(!up);
// 對話打到一半：空白鍵、Enter 或點畫面任何地方，整段一次出來；已經整段了就翻下一頁。選項不會被按到
const skip=()=>{const b=[...document.querySelectorAll('#talk,#page section,#cb')].find(b=>b.getClientRects().length&&(b.classList.contains('typ')||b.querySelector('.nx')));if(b)b.dispatchEvent(new MouseEvent('click',{bubbles:true}));return!!b};
addEventListener('click',e=>{if(e.isTrusted&&!e.target.closest('button,a,input,dialog,[role=button],#talk,#page section,#cb'))skip()});
addEventListener('keydown',e=>{if(e.target.closest?.('input,textarea')||e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase();
 if(k=='w'||k=='arrowup')look(1);else if(k=='s'||k=='arrowdown')look(0);else if(k=='m')$('snd').click();
 else if(/^[123]$/.test(k)&&!up&&$('over').hidden){const b=$(['bk','be','bp'][k-1]);if(!b.hidden&&!b.disabled)b.click()}
 else if((k==' '||k=='enter')&&!e.repeat&&skip())e.preventDefault();else if((k==' '||k=='enter')&&document.activeElement==document.body){const b=[$('next'),$('ok')].find(b=>b&&b.getClientRects().length);if(b){e.preventDefault();b.click()}}});
// 滑一下就換：觸控板和手機「往下滑」的方向，每台設定不一樣，所以上下都算。一次滑動只換一次，手停下來才算下一次
let wy=0,wt=0,wl=0;const slide=dy=>{const n=window.performance.now();if(n-wt>170){wy=0;wl=0}wt=n;if(wl)return;wy+=dy;if(Math.abs(wy)>22){wl=1;look(!up)}};
addEventListener('wheel',e=>{if(!e.target.closest('#ad,#adT,#over,#sht,#read,#arc,#slip.s3,#dw,#talk,#call,dialog'))slide(e.deltaY*(e.deltaMode?20:1))},{passive:true});
addEventListener('message',e=>{if(e.source==window.parent&&e.data&&typeof e.data.slide=='number')slide(e.data.slide)});
// 手指：抬頭時哪裡滑都行；低頭時要從空的桌面滑，才不會跟拖紙張打架
let tq=null;addEventListener('pointerdown',e=>{tq=e.pointerType!='mouse'&&e.pointerId!=77&&e.isPrimary&&!e.target.closest('#ad,#adT,#over,#sht,#read,#arc,#slip,#dw,#fax,#turn,#call,#talk,#tray,#stpad,dialog')&&(up||!e.target.closest('#cardbox,.fm,#ltr,#nb,#mm,#item,.C,button'))?[e.clientX,e.clientY]:null},true);
addEventListener('pointermove',e=>{if(!tq)return;const y=e.clientY-tq[1];if(Math.abs(y)>34&&Math.abs(y)>1.3*Math.abs(e.clientX-tq[0])){tq=null;look(!up)}},true);
addEventListener('pointerup',()=>tq=null,true);
// 抬頭時看得到一截稿子，點它也會低頭
N.addEventListener('click',e=>{if(up&&!turned){e.stopPropagation();e.preventDefault();look(0)}},true);
let ed_=0;addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const y=e.clientY,t=up?y>512:y<4;if(!t||e.buttons||e.clientX>955){clearTimeout(ed_);ed_=0;return}if(!ed_)ed_=setTimeout(()=>{ed_=0;look(!up)},160)});
// ── 嵌在桌面的小螢幕：跟電視播同一個畫面，下面是同樣的日期和數字；點畫面就抬頭看大的 ──
const sb_=document.createElement('button'),sc_=document.createElement('canvas');sb_.id='stb';sb_.type='button';sb_.setAttribute('aria-label','抬頭看電視');sb_.append(sc_);stv.prepend(sb_);sb_.onclick=()=>look(1);
setInterval(()=>{if(document.hidden||up||turned||!$('over').hidden)return;const s=$('scr');if(sc_.width!=s.width||sc_.height!=s.height){sc_.width=s.width;sc_.height=s.height}sc_.getContext('2d').drawImage(s,0,0)},80);
const tvs=()=>['tc','tg'].map($).filter(e=>!e.hidden&&e.dataset.k),kOf=()=>S&&S.d?[S.n,S.i,S.ph,S.rv].join():'';
function memo(){const L=S&&S.ph=='card'?tvs():[],h=L.map(e=>`<div class="rw" data-k="${e.dataset.k}" data-v="${e.dataset.v}">${e.innerHTML}</div>`).join('');if(mm.dataset.h!==h){mm.dataset.h=h;mm.innerHTML=h}mm.hidden=!h}
mm.onclick=e=>{const w=e.target.closest('.rw');if(w)FO.cmp(w)};
// ── 電視的光：拿當下那一格畫面，上下翻過來鋪在桌上 ──
const sm=document.createElement('canvas');sm.width=20;sm.height=10;const sx=sm.getContext('2d',{willReadFrequently:true}),BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function glow(){if(document.hidden||up||!$('over').hidden||turned)return;const c=$('scr');sx.drawImage(c,0,0,20,10);const d=sx.getImageData(0,0,20,10).data,x=g2.getContext('2d'),im=x.createImageData(320,180),D=im.data;let mx=60;for(let i=0;i<800;i+=4)mx=Math.max(mx,d[i],d[i+1],d[i+2]);// 螢幕下半是黑的（例如一排人影），整片玻璃還是會發光，所以底下墊一層平均的顏色
 let ar=0,ag=0,ab=0,aw=1;for(let i=0;i<800;i+=4){const w=Math.max(d[i],d[i+1],d[i+2]);ar+=d[i]*w;ag+=d[i+1]*w;ab+=d[i+2]*w;aw+=w}ar/=aw;ag/=aw;ab/=aw;for(let i=0;i<800;i+=4){d[i]=Math.max(d[i],ar*.62);d[i+1]=Math.max(d[i+1],ag*.62);d[i+2]=Math.max(d[i+2],ab*.62)}const gn=1.3*Math.min(2,235/mx);
 for(let y=0;y<170;y++){const t=y/170,h=125+65*t,f=(1-t)**.85;for(let i=0;i<320;i++){const u=(i-150)/h,e=1-Math.max(0,Math.abs(u)-.72)/.42;if(e<=0)continue;const a=Math.max(0,Math.min(19,(u*.5+.5)*19|0)),b=Math.max(0,9-(t*9|0)),o=(b*20+a)*4,m=Math.max(d[o],d[o+1],d[o+2]),v=(m/255)**1.2*f*e*gn*16,z=BY[(y&3)*4+(i&3)];if(v<=z+.5)continue;const n=(y*320+i)*4,k=Math.min(1.5,215/(m+20));D[n]=d[o]*k;D[n+1]=d[o+1]*k;D[n+2]=d[o+2]*k;D[n+3]=v>z+7?190:115}}x.putImageData(im,0,0)}
setInterval(glow,120);
// ── 轉頭：先抬起頭才轉，轉回來再低回去 ──
let wd=0;function head(){wd=!up;if(up)return 0;up=1;G.classList.add('isup');memo();lab_();return 0}
function back(){if(wd){wd=0;up=0;G.classList.remove('isup');lab_()}return 0}
// ── 貓眼：鏡頭從門板推進去，推到洞口跟鏡片一樣大，再換成外面的畫面 ──
let pz=null,pzb=0;// 倍率照等比放大，看起來才是用同樣的速度湊過去，不會一開頭就衝到底
const Z=Array.from({length:25},(_,i)=>{const t=i/24;return{transform:`translate(${9*t}px,${107*t}px) scale(${21**t})`}}),wait=ms=>new Promise(r=>window.setTimeout(r,ms));
// 推近、退回的時候按鈕先不能按，不然會同時開門又看貓眼
const lock=()=>{for(const b of $('talk').querySelectorAll('button'))b.disabled=true};
async function peek(f){if(pzb)return;if(still)return f();pzb=1;lock();const d=$('dr');pz?.remove();pz=document.createElement('canvas');pz.id='pkz';pz.width=Math.round(d.width*961/560);pz.height=d.height;{const x=pz.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(sd,d.width,0,pz.width-d.width,pz.height);x.drawImage(d,0,0)}$('turn').append(pz);
 await pz.animate(Z,{duration:1300,easing:'cubic-bezier(.45,.05,.55,.95)',fill:'forwards'}).finished;f();await wait(160);await pz.animate([{opacity:1},{opacity:0}],{duration:360,easing:'steps(6)'}).finished;pz.style.visibility='hidden';pzb=0}
async function unpeek(f){if(pzb)return;if(!pz||still)return f();pzb=1;lock();pz.style.visibility='';await pz.animate([{opacity:0},{opacity:1}],{duration:240,easing:'steps(5)'}).finished;$('turn').classList.remove('pk');sd.style.visibility='hidden';
 await pz.animate([...Z].reverse(),{duration:1000,easing:'cubic-bezier(.35,.1,.3,1)',fill:'forwards'}).finished;f();await wait(130);sd.style.visibility='';pz.remove();pz=null;pzb=0}
// 貓眼的鏡片：中間鼓起來、臉很大，越靠邊擠得越扁、越糊、越暗。湊過去先是黑的，再慢慢看清楚；眼睛會跟著滑鼠偏一點
let eyx=0,eyy=0,ex=0,ey=0;addEventListener('pointermove',e=>{eyx=e.clientX/960-.3;eyy=e.clientY/540-.5},{passive:true});
function lens(w,t){const W=360,H=390,im=g.getImageData(0,0,W,H),d=im.data,s=new Uint8Array(W*H);for(let i=0;i<s.length;i++)s[i]=d[i*4];
 const mv=still?0:1,cx=W/2,cy=H/2,Q=W*.485,N=w=='none';ex+=(eyx*mv-ex)*.12;ey+=(eyy*mv-ey)*.12;
 const X0=cx+ex*26+Math.sin(t*.9)*1.6*mv,Y0=H*(N?.56:w=='yu'?.36:.34)+ey*18+Math.sin(t*1.3)*2*mv,op=still?1:Math.min(1,Math.max(0,(t-1.15)/.75)),A=op*op*(3-2*op);
 const at=(x,y)=>{x=Math.max(0,Math.min(W-1.01,x));y=Math.max(0,Math.min(H-1.01,y));const a=x|0,b=y|0,u=x-a,v=y-b,i=b*W+a;return(s[i]*(1-u)+s[i+1]*u)*(1-v)+(s[i+W]*(1-u)+s[i+W+1]*u)*v};
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){const a=(x-cx)/Q,b=(y-cy)/Q,e=Math.hypot(a,b);let v;
  if(e<1){const f=(N?.72:.5)+(N?.36:.62)*e**2.2,sx=X0+a*f*Q,sy=Y0+b*f*Q*1.08;v=at(sx,sy);if(e>.62){const k=(e-.62)*13;v=(v*2+at(sx+a*k,sy+b*k)+at(sx-a*k,sy-b*k)+at(sx-b*k,sy+a*k)+at(sx+b*k,sy-a*k))/6}
   v*=1-.92*e**5;if(e>.8&&e<.875&&a<-.1&&b<-.1)v+=46*(1-Math.abs(e-.8375)/.0375);if(e>.9&&e<.93&&a>.3&&b>.3)v+=30;
   if(A<1){const o=e-A*1.12;v*=o<0?1:Math.max(0,1-o*9)}}
  else v=e<1.03?(120-(x+y-cx-cy)*.4)*(.25+.75*A):0;
  d[i*4]=d[i*4+1]=d[i*4+2]=v}g.putImageData(im,0,0)}
// ── 換頁：短短的交叉淡化。瀏覽器不支援就照舊 ──
function fade(run,end){if(!document.startViewTransition||document.hidden)return 0;let ran=0;const go=()=>{if(!ran){ran=1;run()}},pic=async()=>{go();const s=view.sc,k=s.startsWith?.('pic:')&&BIG[s.slice(4)];if(k&&k.decode)await Promise.race([k.decode().catch(()=>0),wait(500)]);end()};
 let v;try{v=document.startViewTransition(pic)}catch(e){return 0}v.ready.catch(()=>0);v.finished.catch(()=>0);return 1}
// ── 已經選了哪一項：抬頭低頭都看得到，點一下取消 ──
const pick=document.createElement('button');pick.id='pick';pick.hidden=true;G.append(pick);pick.onclick=()=>{if(sel)FO.cmp(sel)};
function picked(){let h='';if(sel&&S.ph=='card'&&$('over').hidden&&!turned){if(!sel.isConnected){const{k,v}=sel.dataset,m=[...document.querySelectorAll('#mm .rw,#fo .fm [data-k],#cardbox .cb [data-k],#tv .fd')].find(e=>e.dataset.k==k&&e.dataset.v==v);if(m){sel=m;m.classList.add('on')}}
  const n=sel.querySelector('span');h=(n?n.textContent+'　':'')+sel.dataset.v}if(pick.dataset.h!==h){pick.dataset.h=h;pick.textContent=h?`已選　${h}`:'';pick.hidden=!h}}
CK.si(picked,100);
// 門的右邊接著同一面牆：拿門那張圖最右邊一條壁紙往右鋪，越遠越暗
const sd=document.createElement('canvas');sd.id='dside';sd.width=172;sd.height=260;$('turn').append(sd);
function side(){if(!turned)return;const d=$('dr');if(!d||!d.width)return;const w=d.width,h=d.height,k=7*w/240|0,x=sd.getContext('2d');if(sd.height!=h)sd.height=h;x.imageSmoothingEnabled=false;for(let i=0;i<sd.width;i+=k)x.drawImage(d,w-k,0,k,h,i,0,k,h);for(let y=0;y<h;y++)for(let i=40;i<sd.width;i++)if(BY[(y&3)*4+(i&3)]<(i-40)/9){x.fillStyle='#160c16';x.fillRect(i,y,1,1)}}
setInterval(side,160);
// ── 抽屜：拖照片或錢的時候，從桌子上緣拉出來一截 ──
const sl=mk('slot',N);sl.hidden=true;addEventListener('pointerdown',e=>{if(e.target.closest('.pk,#item'))sl.hidden=false},true);for(const k of['pointerup','pointercancel'])addEventListener(k,()=>window.setTimeout(()=>{sl.hidden=true;sl.className=''},260));
function slot(e){const r=sl.getBoundingClientRect(),i=!sl.hidden&&e.clientY<r.bottom+6&&e.clientX>r.left-12&&e.clientX<r.right+12;sl.className=i?'on':'';return i?1:0}
// ── 認出照片上的人：用鉛筆把照片圈起來，旁邊的廢紙寫一句。不擋路，也不用按「記住了」 ──
function meet(L){$('wom')?.remove();const p=$('cardbox').querySelector('.ph'),a=p&&p.getBoundingClientRect(),c=$('cardbox').getBoundingClientRect(),D=mk('wom',N);D.innerHTML=`<b>${L.n}</b><small>${L.r}</small><p>${L.p}</p>`;D.onclick=()=>D.remove();D.dataset.k=kOf();
 if(a){const s=document.createElement('div');s.id='wor';s.style.cssText=`left:${a.x-c.x-9}px;top:${a.y-c.y-8}px;width:${a.width+18}px;height:${a.height+16}px`;s.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="1" d="M58 4C22 0 3 22 4 52C5 84 28 97 54 96C84 95 98 72 96 44C94 18 74 5 40 7"/></svg>';$('wor')?.remove();$('cardbox').append(s)}hiss(.3,.07,2300);hiss(.22,.06,2000,.45)}
// ── 夾在後面的信件：從審查表後面拿出來，自己一張紙 ──
const lq=document.createElement('div');lq.id='ltr';lq.hidden=true;lq.setAttribute('role','button');lq.tabIndex=0;lq.setAttribute('aria-label','拿起夾帶的信來讀');$('fo').insertBefore(lq,$('cardbox'));lq.addEventListener('keydown',e=>{if(e.key=='Enter')lq.click()});
function letter(l,f){lq.hidden=!l;lq.className='';if(!l){lq.innerHTML='';return}l.remove();l.querySelector('.zm')?.remove();lq.className=f.classList.contains('hb')?'hb':'';lq.innerHTML=l.innerHTML;f.classList.remove('h2')}
// ── 審完的夾子疊在桌子左邊 ──
function pile(fo){const i=document.createElement('i');i.className=fo.className.includes('gd')?'gd':'kr';i.style.rotate=(Math.random()*7-3.5).toFixed(1)+'deg';i.style.translate=(Math.random()*12|0)+'px '+(Math.random()*10|0)+'px';i.innerHTML='<s class="C"></s>';if(done.children.length>7)done.firstChild.remove();done.append(i);done.dataset.n=(+done.dataset.n||0)+1;lbl()}
const lbl=()=>done.style.setProperty('--n',`"已審 ${done.dataset.n||0} 件"`);let nt=null;
setInterval(()=>{if(!S||!S.d)return;const n=S.n+'.'+(S.rv|0);if(n!=nt){nt=n;done.innerHTML='';done.dataset.n=0}done.hidden=!+done.dataset.n||S.ph!='card'&&S.ph!='res';memo();{const w=$('wom');if(w&&(w.dataset.k!=kOf()||S.ph!='card')){w.remove();$('wor')?.remove()}}
 const b=!turned&&$('over').hidden&&S.ph!='end';key.hidden=!b||!!P0()||!$('fax').hidden||!$('call').hidden||!$('sht').hidden||!$('dw').hidden||!!$('tup');G.classList.toggle('solo',!$('form').hidden)},200);
G.classList.add('isup');lab_();
return{peek,unpeek,lens,fade,look,pile,letter,head,back,slot,meet,get up(){return up}}})();
// ── 前情提要：昨晚的播出紀錄，今天發生的事，阿寧的電話。每夜一張圖（GPT 畫的灰階圖，這裡上四色網點） ──
{const o=intro,WD={p:'播出',k:'駁回',e:'改寫'},INK=['','pur','mus','tea','red'],D=270;let seen=-1,ph=0;
 const IM={},SRC=%DAY%;for(const k in SRC){IM[k]=new Image();IM[k].src=SRC[k]}
 const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5),px={};
 const gray=n=>{if(px[n])return px[n];if(!IM[n].complete||!IM[n].naturalWidth)return null;const c=document.createElement('canvas');c.width=c.height=D;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(IM[n],0,0,D,D);const d=x.getImageData(0,0,D,D).data,a=px[n]=new Float32Array(D*D);const f=(r,g)=>{x.filter=`blur(${r}px)`;x.drawImage(IM[n],0,0,D,D);return g(x.getImageData(0,0,D,D).data)},B=f(5,e=>Float32Array.from({length:D*D},(_,i)=>e[i*4]));
  // 壓掉底黑，把輪廓提出來，暗處的貓才看得見
  for(let i=0;i<a.length;i++){const v=Math.max(0,d[i*4]-15)/240+(d[i*4]-B[i])/255*.8;a[i]=Math.max(0,Math.min(1,Math.pow(Math.max(0,v),.66)*1.1))}return a};
 // 會動的地方：[左, 上, 右, 下, 種類]，單位是整張圖的比例；1 積水 2 蒸氣 3 雨 4 電話的光
 const MOVE={1:[[.17,.86,.8,1,1]],2:[[.33,.46,.47,.6,2],[.3,.84,.95,1,1]],3:[[.17,.02,.4,.35,3],[.19,.53,.3,.62,4]],4:[]},mk={};
 const mask=n=>{if(mk[n])return mk[n];const m=mk[n]=new Uint8Array(D*D);for(const[l,u,r,b,k]of MOVE[n])for(let y=u*D|0;y<b*D;y++)m.fill(k,y*D+(l*D|0),y*D+Math.min(D,r*D|0));return m};
 const paint=(n,cv)=>{const x=cv.getContext('2d'),im=x.createImageData(D,D),q=im.data.fill(255),C=PAL[INK[n]],M=mask(n);return t=>{const a=gray(n);if(!a)return;
  const dip=!still&&Math.sin(t*2.1)+Math.sin(t*5.7)>1.86?.74:1,gl=.86+.14*Math.sin(t*4),rt=Math.floor(t*90);
  for(let y=0,i=0;y<D;y++){const wv=Math.round(Math.sin(y*.6+t*2.4)*2);for(let X=0;X<D;X++,i++){let v=a[i];const k=still?0:M[i];
   if(k==1)v=a[y*D+Math.max(0,Math.min(D-1,X+wv))];
   else if(k==2)v+=.16*Math.sin(X*.37+y*.21+t*3.2)*Math.min(1,v*2);
   else if(k==3){if(v<.45&&(X*7+X*X%11*5+D*4-(y-rt)%D)%53<4)v+=.2}
   else if(k==4)v*=gl;
   if(v>.12)v*=dip;const m=Math.round(v*3+BY[(y&3)*4+(X&3)]*.95+(still?0:(Math.random()-.5)*.07)),c=C[m<0?0:m>3?3:m],o=i*4;q[o]=c[0];q[o+1]=c[1];q[o+2]=c[2]}}
  x.putImageData(im,0,0)}};
 const rc=recap;recap=()=>LS?'':rc();
 // ph：0 今天發生的事，1 接阿寧的電話
 intro=function(){
  const n=S.n,L=n?S.d[n-1].filter(i=>WD[S.f[i]]&&i!='note'):[];
  if(LS&&L.length&&seen!=n){seen=n;ph=0;setRun();S.ph='intro';save();
   show('city',['','nit','pur','mus','tea'][n],`<h1>昨晚</h1><div class="logs"><header><b>播出紀錄</b><span>${['','第一夜','第二夜','第三夜','第四夜'][n]}</span></header><ol>${L.map((i,k)=>`<li class="${S.f[i]}" style="--i:${k}"><time>${k+1}</time><span>${val(ALL[i].h)}</span><b>${WD[S.f[i]]}</b></li>`).join('')}</ol><footer>窗外還有 ${S.l} 扇燈</footer></div><button class="go" id="go">繼續</button>`,'wind');
   $('go').onclick=()=>{paper();intro()};return}
  if(LS&&n&&n<4&&!ph&&S.call){S.hold=S.call;S.call=''}
  if(ph&&S.hold){S.call=S.hold;S.hold=''}
  o()};
 const sh=show;show=function(sc,pal,h,...a){const d=LS&&S&&S.ph=='intro'&&S.n&&!h.includes('"logs"');if(!d)return sh(sc,pal,h,...a);
  if(ph){const b=document.createElement('div');b.innerHTML=h;for(const e of[...b.children])if(!/^(H1|BUTTON)$/.test(e.tagName)&&e.id!='tk'&&!e.classList.contains('pcs'))e.remove();sh(sc,pal,b.innerHTML,...a);ph=0;seen=-1;return}
  sh('city',pal,h,...a);const cv=view.cv;cv.width=cv.height=D;view.fx=paint(S.n,cv);cv.setAttribute('aria-label',['','快空了的水架','蛋餅攤旁的三張空椅子','床邊的電話和貓','桌上兩個茶杯和打卡鐘'][S.n]);
  $('page').querySelector('section').classList.add('day');
  if(!S.hold){seen=-1;return}
  $('page').querySelector('.pcs')?.remove();
  queueMicrotask(()=>{const g=$('go');g.textContent='接阿寧的電話';g.onclick=()=>{paper();ph=1;intro()}})}}
