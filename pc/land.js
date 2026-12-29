// ══ 橫版：一頁就是整張桌子。電視擺在左邊，稿子在中間，證件和印章在右邊；窗戶和門要轉頭才看得到 ══
var LSP=null;
if(LS)LSP=(()=>{
// 稿子整張攤在桌上，不用再放大
Object.assign(LU[0],{t:'「先整張讀完。小許第一天也是只看標題。」',g:()=>[],c:'',b:'讀完了'});LU[1].c='點稿子的「離開人數」，再點左邊電視上的「門口人數」';
const G=$('game'),mk=(i,p)=>{const e=document.createElement('div');e.id=i;p.append(e);return e},W=mk('wld',G),U=mk('up',W),N=mk('dn',W);
G.prepend(W);U.append($('tv'),$('shelf'));mk('rig',U);U.prepend($('rig'));const fr=mk('lfr',U);U.append($('top'));N.append($('desk'),$('tray'));
const g2=document.createElement('canvas');g2.id='glow';g2.width=480;g2.height=270;$('desk').insertBefore(g2,$('dk').nextSibling);
G.append($('ost'),$('tip'));const done=mk('done',N),key=document.createElement('button');key.id='lk';key.type='button';key.setAttribute('aria-label','轉頭看窗戶');key.onclick=()=>key_(-1);G.append(key);
// ── 轉頭看窗戶，再按一次回到桌前 ──
const win_=()=>{const x=$('wx');if(x){if(!x.disabled&&getComputedStyle(x).visibility!='hidden')x.click()}else if(!noTurn())wOpen()};
// 現在能不能轉頭。按的當下就重算，剛轉回來馬上再按也不會漏掉
const noTurn=()=>turned||!$('over').hidden||!/^(card|res)$/.test(S.ph)||!!P0()||!$('fax').hidden||!$('call').hidden||!$('sht').hidden||!$('dw').hidden||!!$('tup')||!!$('lub');
const P0=()=>document.querySelector('#tray .sp.up,#tray .sp.away');
// 對話打到一半：空白鍵、Enter 或點畫面任何地方，整段一次出來；已經整段了就翻下一頁。選項不會被按到
const skip=()=>{const b=[...document.querySelectorAll('#talk,#page section,#cb')].find(b=>b.getClientRects().length&&(b.classList.contains('typ')||b.querySelector('.nx')));if(b)b.dispatchEvent(new MouseEvent('click',{bubbles:true}));return!!b};
addEventListener('click',e=>{if(e.isTrusted&&!e.target.closest('button,a,input,dialog,[role=button],#talk,#page section,#cb'))skip()});
addEventListener('keydown',e=>{if(e.target.closest?.('input,textarea')||e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase();
 if(/^(a|d|arrowleft|arrowright)$/.test(k)){if(!e.repeat)key_(/^a(rrowleft)?$/.test(k)?-1:1)}else if(k=='m')$('snd').click();
 else if(/^[123]$/.test(k)&&$('over').hidden){const b=$(['bk','be','bp'][k-1]);if(!b.hidden&&!b.disabled)b.click()}
 else if((k==' '||k=='enter')&&!e.repeat&&skip())e.preventDefault();else if((k==' '||k=='enter')&&document.activeElement==document.body){const b=[$('next'),$('ok')].find(b=>b&&b.getClientRects().length);if(b){e.preventDefault();b.click()}}});
// ── 電視的散射光：從螢幕的位置照到木台與桌面，顏色跟著當下的畫面，用網點鋪 ──
const sm=document.createElement('canvas');sm.width=20;sm.height=10;const sx=sm.getContext('2d',{willReadFrequently:true}),BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const rig=$('rig'),rgL=document.createElement('canvas');rgL.id='rigGlow';rgL.width=150;rgL.height=185;rig.append(rgL);
Object.assign(rgL.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',imageRendering:'pixelated',opacity:'.46',maskImage:getComputedStyle(rig).backgroundImage,maskSize:'100% 100%',maskRepeat:'no-repeat'});
const gx=g2.getContext('2d'),rx=rgL.getContext('2d'),light=gx.createImageData(480,270),D=light.data;
const clampL=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));let lastLight=null;
function glow(){
 const off=document.hidden||!$('over').hidden||turned||G.classList.contains('tvo')||(typeof S!=='undefined'&&S?.pl===1);
 if(off){if(lastLight){gx.clearRect(0,0,480,270);rx.clearRect(0,0,150,185);lastLight=null}return}
 const sr=$('glass').getBoundingClientRect(),gr=G.getBoundingClientRect();
 if(!sr.width||!sr.height||!gr.width||!gr.height)return;
 const x0=(sr.left-gr.left)/gr.width*320,x1=(sr.right-gr.left)/gr.width*320,y1=(sr.bottom-gr.top)/gr.height*180,cx=(x0+x1)*.5;
 sx.drawImage($('scr'),0,0,20,10);const d=sx.getImageData(0,0,20,10).data;
 let ar=0,ag=0,ab=0,aw=0,lum=0;
 const cols=Array.from({length:20},()=>[0,0,0,0]);
 for(let n=0;n<200;n++){const i=n*4,r=d[i],g=d[i+1],b=d[i+2],v=Math.max(r,g,b),w=v/255;lum+=w;ar+=r*w;ag+=g*w;ab+=b*w;aw+=w;const c=cols[n%20];c[0]+=r*w;c[1]+=g*w;c[2]+=b*w;c[3]+=w}
 const L=lum/200,A=aw?[ar/aw,ag/aw,ab/aw]:[0,0,0],target=[...A,L];lastLight=lastLight?lastLight.map((v,i)=>v*.5+target[i]*.5):target;
 D.fill(0);const [R,GG,B,energy]=lastLight,sourceW=Math.max(1,x1-x0),start=y1-3;
 // 一格 2px，跟桌面的點同樣大。算光還是用 320×180 的座標（x、y）
 for(let Y=0;Y<270;Y++){const y=(Y+.5)/1.5,dy=y-start,forward=dy>=0?Math.exp(-Math.pow(dy/83,1.5)):Math.exp(dy/10)*.16;if(energy*forward*1.9<.02)continue;for(let X=0;X<480;X++){
  // 螢幕朝向前方略偏右，越遠越寬；層板以上只保留弱漏光。
  const x=(X+.5)/1.5,spread=sourceW*.57+Math.max(0,dy)*.85,axis=cx+Math.max(0,dy)*.65;
  const lateral=(x-axis)/spread;
  const side=Math.exp(-lateral*lateral*1.65),floor=clampL((y-38)/12),fall=forward*side*(.08+.92*floor);
  // 木台遮光，桌面在台腳之外才逐漸受光。
  const shadow=1-.52*Math.exp(-Math.pow((x-cx+4)/28,2))*clampL(1-Math.abs(y-96)/35);
  const a=clampL(energy*fall*shadow*1.9),v=a*16,z=BY[(Y&3)*4+(X&3)],on=v>z+.35;
  if(v<.35)continue;
  const ci=clampL(Math.round((x-axis)/spread*9+9.5),0,19),c=cols[ci],k=c[3]&&dy>=0?.24*Math.exp(-dy/50):0;
  const i=(Y*480+X)*4;D[i]=clampL((R*(1-k)+(c[3]?c[0]/c[3]:R)*k)*1.12,0,255);D[i+1]=clampL((GG*(1-k)+(c[3]?c[1]/c[3]:GG)*k)*1.12,0,255);D[i+2]=clampL((B*(1-k)+(c[3]?c[2]/c[3]:B)*k)*1.12,0,255);{const q=Math.min(160,70+v*5),m=q*Math.min(1,v/16);D[i+3]=m+((on?q:0)-m)*.45}  // 點只留四成五，其餘是均勻的光
 }}
 gx.putImageData(light,0,0);
 // 同一光場弱反射在木台表面，原始素材的透明處不會顯示光。
 rx.clearRect(0,0,150,185);rx.drawImage(g2,0,0,150,185,0,0,150,185);
}
setInterval(glow,120);
// ── 貓眼：鏡頭從門板推進去，推到洞口跟鏡片一樣大，再換成外面的畫面 ──
let pz=null,pzb=0;// 倍率照等比放大，看起來才是用同樣的速度湊過去，不會一開頭就衝到底
const Z=Array.from({length:25},(_,i)=>{const t=i/24;return{transform:`translate(${-t}px,${84*t}px) scale(${21**t})`}}),wait=ms=>new Promise(r=>window.setTimeout(r,ms));
// 推近、退回的時候按鈕先不能按，不然會同時開門又看貓眼
const lock=()=>{for(const b of $('talk').querySelectorAll('button'))b.disabled=true};
async function peek(f){if(pzb)return;if(still)return f();pzb=1;lock();pz?.remove();pz=document.createElement('canvas');pz.id='pkz';pz.width=960;pz.height=540;pz.getContext('2d').drawImage(rn,0,0);$('turn').append(pz);
 await pz.animate(Z,{duration:1300,easing:'cubic-bezier(.45,.05,.55,.95)',fill:'forwards'}).finished;f();const u=$('ub');u.disabled=true;await wait(90);const M=grain(FINE,130);await pz.animate([{opacity:1},{opacity:0}],{duration:200,easing:'steps(4)'}).finished;pz.style.visibility='hidden';await M;u.disabled=false;pzb=0}
async function unpeek(f){if(pzb)return;if(!pz||still)return f();pzb=1;lock();await grain([...FINE].reverse(),70,1);pz.style.visibility='';await pz.animate([{opacity:0},{opacity:1}],{duration:160,easing:'steps(4)'}).finished;mz.hidden=true;$('turn').classList.remove('pk');
 await pz.animate([...Z].reverse(),{duration:1000,easing:'cubic-bezier(.35,.1,.3,1)',fill:'forwards'}).finished;f();await wait(130);pz.remove();pz=null;pzb=0}
// 門板推到最近的時候一格有 48px，鏡片就從一樣粗的格子開始，一段一段變細；退回來時倒過來
const FINE=[48,32,20,12,7,4],mz=document.createElement('canvas'),mt=document.createElement('canvas');mz.id='mzk';mz.width=554;mz.height=600;mz.hidden=true;$('turn').append(mz);
function grain(L,ms,keep){return new Promise(ok=>{const d=$('dr'),x=mz.getContext('2d'),q=mt.getContext('2d'),s0=performance.now();mz.hidden=false;const go=()=>{const i=(performance.now()-s0)/ms|0;if(i>=L.length||!$('turn').classList.contains('pk')){if(!keep)mz.hidden=true;return ok()}
 const b=L[i],w=Math.ceil(554/b),h=Math.ceil(600/b);mt.width=w;mt.height=h;q.imageSmoothingQuality='high';q.drawImage(d,0,0,w,h);x.imageSmoothingEnabled=false;x.clearRect(0,0,554,600);x.drawImage(mt,0,0,w*b,h*b);requestAnimationFrame(go)};go()})}
// ── 轉頭：窗戶、桌子、門口是三面牆，人坐在中間。速度怎麼算在 cam.js，這裡管開始、停住、轉到哪一面。
// 滑鼠靠邊就轉，越靠邊越快；離開邊緣就停在那個角度，不會自己轉回來。停在半路時點哪面牆，就轉正到哪面牆。
// 鍵盤、三角形一次轉到底；手指從邊緣往內滑，畫面跟著手指走；手把推右搖桿，放開就停 ──
const RD=Math.PI/180,SNAP=.045;let T=null,Q=0,HOLD='',FREE=0,mX=480,mY=270,armed=1,dwell=0,wheel_=-1e4,ST=0,sArm=1,fin_=null,MUTE=0;
{const h=hiss;hiss=function(...a){if(!MUTE)return h(...a)}}
const md=()=>CAM.MODE[PCS?.O.cm??1],cv_=()=>[,'lin','seg','quad','mix'][PCS?.O.cc||0],gain=()=>PCS?.O.g??5;
// 透視：每面牆差幾度。0 是平移，沒有透視
const WALL_=()=>[0,36,60][PCS?.O.cp??1];
const face=(e,o,a,s,h)=>{const d=480/Math.tan(h*RD);e.style.transformOrigin=o;e.style.transform=Math.abs(a)>2*h-.3?'translate(-4000px,0)':`scale(${s.toFixed(4)}) perspective(${d.toFixed(1)}px) translateZ(${d.toFixed(1)}px) rotateY(${a.toFixed(3)}deg) translateZ(${-d.toFixed(1)}px)`};
// 分層：近的東西（印章、公事包）轉的時候多移一點，遠的（層板、電視）少移一點。正對桌子時都是 0，點的位置不會跑掉
const LAY=[['tray',16],['bagb',22],['shelf',-7],['lfr',-7],['rig',-7],['tv',-7],['top',-7]];
const lay=v=>{for(const[i,k]of LAY){const e=$(i);if(e)e.style.translate=v?`${(v*k).toFixed(2)}px 0`:''}};
// 轉到牆角時牆比較遠，上下會露出黑邊，所以中途往前靠一點
const aim=q=>{const P=WALL_(),o=T.dir<0?'500px 290px':'480px 270px';lay(PCS?.O.cl?-T.dir*Math.sin(q*Math.PI/2):0);
 if(!P){G.style.transform=`translate3d(${(-T.dir*960*q).toFixed(2)}px,0,0)`;T.el.style.transform=`translate3d(${(T.dir*960*(1-q)).toFixed(2)}px,0,0)`;return}
 const h=P/2,y=T.dir*P*q,s=Math.cos((h-Math.abs(y))*RD)/Math.cos(h*RD);face(G,'480px 270px',y,s,h);face(T.el,o,y-T.dir*P,s,h)};
// 兩面牆的接縫現在在畫面的哪裡
const seam=()=>{const P=WALL_(),h=P/2,q=T.q;if(!P)return 480+T.dir*(480-960*q);return 480+T.dir*480*Math.tan((h-P*q)*RD)/Math.tan(h*RD)};
const zone=w=>mX>960||mX<0?0:mX<w?-1:mX>960-w?1:0,dist=()=>Math.min(mX,960-mX);
function spin(dir,to,el,fin){T={dir,to,el,fin,free:FREE,src:to?HOLD:'',q:to?0:Q,v:0,goal:to?1:0,t:performance.now()};run_()}
function run_(){const t=T;HOLD='';t.a=t.q;t.t0=t.t;t.D=md().key;document.body.classList.add('spin');if(t.dir<0)t.el.style.clipPath='inset(0 20px)';
 if(still||t.q==t.goal&&!t.src)return end_();aim(t.q);requestAnimationFrame(n=>T==t&&turn_(n))}
// 畫面被別的地方收走（回首頁、測試選單跳關），鏡頭直接歸零
function halt(){if(!T)return;const t=T;T=null;Q=0;tidy(t)}
function tidy(t){document.body.classList.remove('spin');for(const e of[G,t.el])e.style.transform=e.style.transformOrigin='';t.el.style.clipPath='';lay(0)}
function end_(){const t=T;Q=t.goal;T=null;armed=0;sArm=0;tidy(t);t.fin();if(t.to&&!Q){MUTE=t.back;try{(t.dir<0?$('wx'):$('bk2'))?.click()}finally{MUTE=0}}}
const settle=(g,D)=>{T.src='';T.goal=g;T.a=T.q;T.v=0;T.t0=performance.now();T.D=Math.max(110,(D||md().key)*Math.abs(g-T.q))};
// 手上有東西、暫停、開著設定的時候，鏡頭不動
const quiet=()=>!!P0()||CK.on||!!document.querySelector('.hold,.drag,dialog[open]');
function turn_(n){const t=T,m=md(),dt=Math.min(.1,Math.max(0,(n-t.t)/1e3));t.t=n;
 if(!turned||!t.el.isConnected)return halt();
 if(t.src=='drag'){t.q=CAM.clamp(fin_?fin_.w?1-fin_.d/420:fin_.d/420:0,0,1);aim(t.q)}
 else if(t.src){let d=0,z=0;if(!quiet()){if(t.src=='pad'){z=Math.sign(ST);d=CAM.clamp((Math.abs(ST)-.2)/.75,0,1)}else if(z=zone(m.zone))d=CAM.depth(dist(),m)}
  const w=z*t.dir*CAM.speed(d,m,gain(),cv_()),[v,x]=CAM.step(t.v,w,dt,m,gain());t.v=v;live.d=d;
  if(x){t.q=CAM.clamp(t.q+x,0,1);if(t.q==1||t.q==0){t.goal=t.q;return end_()}aim(t.q)}
  // 停下來時離正面只差一點點，就順手轉正，不然桌面會歪一兩度
  if(!v&&!w&&(t.q<SNAP||t.q>1-SNAP))settle(t.q<.5?0:1)}
 else{const k=Math.min(1,Math.max(0,(n-t.t0)/t.D));t.q=t.a+(t.goal-t.a)*(1-(1-k)**2);if(k>=1){t.q=t.goal;return end_()}aim(t.q)}
 live.q=t.dir*t.q;live.v=t.src?t.dir*t.v:0;requestAnimationFrame(n=>T==t&&turn_(n))}
// 給測試面板看的即時數字
const live={d:0,v:0,q:0},cam=()=>{if(!T){live.q=Q&&$('win')?-1:Q&&$('bk2')?1:0;live.v=0;live.d=zone(md().zone)?CAM.depth(dist(),md()):0}return{...live,zone:md().zone,on:!!T}};
// 手上拿著印章、拖著紙、正在核對，或滑鼠停在點得到的東西上，都不轉
const calm=()=>AR.hidden&&!T&&!quiet();
const over_=()=>{const e=document.elementFromPoint(mX,mY);return!!e&&!e.closest('#lk,#dk2,#wx,#bk2')&&!!e.closest('button,a,input,[role=button],[data-k],.sp,.fm,#cardbox,#ad,#adT')};
// 從窗邊或門口轉回來：窗戶先不收，轉到底正對桌子才收，所以半路可以再轉回去看
const can_=x=>x&&!x.disabled&&getComputedStyle(x).visibility!='hidden';
function back_(src){const w=$('win'),x=w?$('wx'):$('bk2');if(!turned||T||pzb||!can_(x))return;const B=document.body,U=$('turn');hiss(.35,.4,320);
 if(w){B.classList.add('panl');PB.style.opacity=0}else{U.classList.remove('up');B.classList.add('pan')}
 T={dir:w?-1:1,to:1,el:w||U,free:1,back:1,src,q:1,v:0,goal:src&&!still?1:0,t:performance.now(),fin(){if(w){B.classList.remove('panl');PB.style.opacity=''}else{B.classList.remove('pan');if(Q)U.classList.add('up')}}};run_()}
function go_(z,src){if($('win')){if(z>0)back_(src)}else if($('bk2')){if(z<0)back_(src)}else if(!turned){HOLD=src;FREE=1;try{z<0?win_():door_()}finally{HOLD='';FREE=0}}}
// 鍵盤：轉到一半再按反方向，馬上往回轉
function key_(z){if(T){const g=z==T.dir?1:0;if(T.free&&T.src!='drag'&&(T.src||T.goal!=g))settle(g)}else if(!pzb)go_($('win')?1:z,'')}
const off_=()=>{window.clearTimeout(dwell);dwell=0},near=()=>zone(md().near);let since=0;
const try_=()=>{off_();const z=near(),n=performance.now();if(!z||!armed||still||!PCS?.O.e)return;
 if(calm()&&!over_()&&n-wheel_>300)go_(z,'mouse');
 // 桌上正在忙（稿子剛滑進來、剛捲過），滑鼠還停在邊上，就再等一下下
 if(T)armed=0;else if(n-since<1200)dwell=window.setTimeout(try_,60)};
const edge=()=>{if(T)return off_();if(!near()){armed=1;return off_()}if(dwell||!armed||still||!PCS?.O.e)return;since=performance.now();dwell=window.setTimeout(try_,md().wait)};
addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||!e.isTrusted)return;mX=e.clientX;mY=e.clientY;if(T&&T.src=='pad'&&Math.abs(ST)<.2)T.src='mouse';
 // 拖著紙、拿著章靠到邊，放手以後也不會馬上轉，要先離開邊緣一次
 if(e.buttons||P0()){off_();if(near())armed=0;return}edge()},{passive:true,capture:true});
// 左下角的返回鍵就在邊緣裡面：按完以後滑鼠還停在那裡，不能馬上轉去看窗戶
addEventListener('click',e=>{if(e.isTrusted&&near()){off_();armed=0}},{capture:true});
addEventListener('wheel',()=>{wheel_=performance.now();off_()},{passive:true,capture:true});
// 滑鼠離開視窗、切到別的程式，就停住
const gone=()=>{off_();mX=480;armed=1};document.documentElement.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse')gone()});addEventListener('blur',gone);
// 視窗比較寬時，左右會有黑邊；滑鼠停在黑邊上也算靠邊
try{const f=window.frameElement,d=f&&window.parent.document;if(d){d.addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||e.buttons||e.target==f)return;const r=f.getBoundingClientRect();if(e.clientX<=r.left+1)mX=0;else if(e.clientX>=r.right-1&&innerWidth<=962)mX=959;else return;mY=270;edge()},{passive:true});d.documentElement.addEventListener('pointerleave',gone)}}catch(e){}
// 停在半路的時候點一下：轉正到點的那面牆。這一下只管轉頭，不會順便按到東西
let eat=0;addEventListener('pointerdown',e=>{eat=0;if(T&&T.src&&T.src!='drag'&&!e.target.closest?.('#ad,#adT,#adV,dialog')){settle((e.clientX-seam())*T.dir>0?1:0);eat=1;e.stopImmediatePropagation();return}
 if(e.pointerType=='touch'&&e.isTrusted&&e.isPrimary){mX=e.clientX;mY=e.clientY;const z=zone(48);fin_=z&&calm()&&!over_()?{z,x:mX,d:0,id:e.pointerId,on:0}:null}},{capture:true});
addEventListener('click',e=>{if(!eat)return;eat=0;e.stopImmediatePropagation();e.preventDefault()},{capture:true});
addEventListener('pointermove',e=>{if(!fin_||e.pointerId!=fin_.id)return;const f=fin_,d=(f.x-e.clientX)*f.z;f.up=d>f.d+.5||d>=f.d&&f.up;f.d=d;if(!f.on&&d>14){f.on=1;f.w=$('win')||$('bk2')?1:0;go_(f.z,'drag')}},{passive:true,capture:true});
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{if(!fin_||e.pointerId!=fin_.id)return;if(T&&T.src=='drag'){const f=fin_,q=f.w?1-T.q:T.q,g=q>.5||q>.12&&f.up;settle(f.w?+!g:+g)}fin_=null},{passive:true,capture:true});
const stick=v=>{ST=v;if(Math.abs(v)<.2)sArm=1;else if(T){if(T.src=='mouse')T.src='pad'}else if(sArm&&Math.abs(v)>.3&&calm()){sArm=0;go_(Math.sign(v),still?'':'pad')}};
// ── 沒有人按鈴也可以走到門口，從貓眼看走廊 ──
const dk=document.createElement('button');dk.id='dk2';dk.type='button';dk.setAttribute('aria-label','轉頭看門口');dk.onclick=()=>key_(1);G.append(dk);
// 滑鼠靠近左右邊緣才浮出三角形；手上拿著東西的時候不出來
addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;const f=!e.buttons&&!P0()&&!document.querySelector('.hold,.drag');G.classList.toggle('eL',f&&e.clientX<64);G.classList.toggle('eR',f&&e.clientX>896)},{passive:true});document.documentElement.addEventListener('pointerleave',()=>G.classList.remove('eL','eR'));
function door_(){if(busy||sel||noTurn())return;init();const v=view,a=cur;turned=true;opened=0;$('game').inert=true;hiss(1.3,.3,420);t0=performance.now()-1000;
 const at=()=>{view={cv:$('dr'),sc:'door',pal:'_d'};$('talk').innerHTML='<h2>門</h2><p>走廊沒有聲音。</p><button id="pk">看貓眼</button><button id="op" class="shut">門鎖著</button><button id="bk2">回桌前</button><button class="bkd">回桌前</button>';$('op').onclick=()=>{for(const i of[0,.13])tone(150,.05,.3,'square',90,i);$('op').animate([{translate:'0 0'},{translate:'0 3px'},{translate:'0 0'}],{duration:180,iterations:2,easing:'steps(2)'})};
  $('pk').onclick=()=>peek(()=>{hiss(.12,.3,900);view={cv:$('dr'),sc:'peek',pal:HUE.none};t0=performance.now()-1000;$('turn').classList.add('pk');$('turn').style.setProperty('--pit',`rgb(${PAL[HUE.none][0]})`);$('talk').innerHTML='<h2>貓眼</h2><p>沒有人。日光燈閃了一下。</p><button id="ub">退後一步</button>';$('ub').onclick=()=>unpeek(at)});
  $('bk2').onclick=()=>{if(pzb)return;lock();hiss(.35,.4,320);amb(a);pan(0,()=>{turned=false;view=v;$('talk').innerHTML='';$('game').inert=false;tuLoop()})}};
 at();pan(1,()=>{})}
// 貓眼的鏡片：中間鼓起來、臉很大，越靠邊擠得越扁、越糊、越暗。眼睛會跟著滑鼠偏一點
let eyx=0,eyy=0,ex=0,ey=0;addEventListener('pointermove',e=>{eyx=e.clientX/960-.3;eyy=e.clientY/540-.5},{passive:true});
function lens(w,t){const W=360,H=390,im=g.getImageData(0,0,W,H),d=im.data,s=new Uint8Array(W*H);for(let i=0;i<s.length;i++)s[i]=d[i*4];
 const mv=still?0:1,cx=W/2,cy=H/2,Q=W*.485,N=/none|idle/.test(w);ex+=(eyx*mv-ex)*.12;ey+=(eyy*mv-ey)*.12;
 const X0=cx+ex*26+Math.sin(t*.9)*1.6*mv,Y0=H*(N?.56:w=='yu'?.36:.34)+ey*18+Math.sin(t*1.3)*2*mv,op=still?1:Math.min(1,Math.max(0,(t-1)/.3)),A=op*op*(3-2*op);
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
// ── 已經選了哪一項，點一下取消 ──
const pkB=document.createElement('button');pkB.id='pick';pkB.hidden=true;G.append(pkB);pkB.onclick=()=>{if(sel)FO.cmp(sel)};
function picked(){let h='';if(sel&&S.ph=='card'&&$('over').hidden&&!turned){if(!sel.isConnected){const{k,v}=sel.dataset,m=[...document.querySelectorAll('#fo .fm [data-k],#cardbox .cb [data-k],#tv .fd')].find(e=>e.dataset.k==k&&e.dataset.v==v);if(m){sel=m;m.classList.add('on')}}
  const n=sel.querySelector('span');h=(n?n.textContent+'　':'')+sel.dataset.v}if(pkB.dataset.h!==h){pkB.dataset.h=h;pkB.textContent=h?`已選　${h}`:'';pkB.hidden=!h}}
CK.si(picked,100);
// ── 門口那面牆：牆和門框一張圖，門板另外一張，開門時往左邊的鉸鏈收。走廊和站在外面的人照原本的畫，從門洞看出去；
// 走進來的人、貓、門縫底下的紙條畫在最前面 ──
const rn=document.createElement('canvas'),rt=document.createElement('canvas'),pic_=u=>{const i=new Image();i.src=u;return i},ROOM=pic_('%ROOM%'),LEAF=pic_('%LEAF%');rn.id='drn';rn.width=960;rn.height=540;$('dr').after(rn);
// 門外的光跟桌面同一組顏色：紫棕的暗部、檯燈的暖色。來的人不同，只偏一點點；貓睡在屋裡，開門不會變色
Object.assign(PAL,{hal:['#1d0c1a','#5b3032','#b57a50','#f3dcb2'].map(rgb),hab:['#1c0a18','#692a2c','#b8654a','#f2d6b0'].map(rgb),han:['#170c20','#46325a','#94788a','#ecdac4'].map(rgb),cat:['#1f0e1b','#66382f','#bd8455','#f0d8ae'].map(rgb)});Object.assign(HUE,{wife:'hal',boss:'hab',none:'han'});
function room(t){if(!turned||!/^(door|slit)$/.test(view.sc)||!ROOM.naturalWidth||!LEAF.naturalWidth)return;const x=rn.getContext('2d'),o=opened?Math.max(0,Math.min(1,(performance.now()-opened)/1100))**1.6:0,W=Math.round(122*(1-o*.82));x.imageSmoothingEnabled=false;x.clearRect(0,0,960,540);
 for(let i=0;i<W;i++){const u=i/W,a=Math.round(o*14*u)*2,b=Math.round(o*8*u)*2;x.drawImage(LEAF,Math.floor(u*122),0,1,202,168+i*2,60+a,2,404-a-b)}
 if(o>.02){x.fillStyle='#12060e';x.fillRect(168+W*2,60+Math.round(o*14)*2,4,404-Math.round(o*22)*2)}x.drawImage(ROOM,0,0,960,540);
 const cat=own('cat'),fr=VIS[S.n].who!='none'&&walkin()>=.34,sl=view.sc=='slit';if(!cat&&!fr&&!sl)return;
 const lay=(f,pal)=>{g.save();blank(360,390);g.scale(1.5,1.5);f();g.restore();inkA(rt,360,390,pal,1);x.drawImage(rt,0,-29,560,607)};if(cat)lay(()=>{g.translate(12,17);doorCat(t)},'cat');if(sl||fr)lay(()=>{if(sl)SC.slip(t);if(fr)caller(t)},view.pal)}
// ── 抽屜：拖照片或錢的時候，電視下面那個抽屜會亮框 ──
const sl=mk('slot',N);sl.hidden=true;addEventListener('pointerdown',e=>{if(e.target.closest('.pk,#item'))sl.hidden=false},true);for(const k of['pointerup','pointercancel'])addEventListener(k,()=>window.setTimeout(()=>{sl.hidden=true;sl.className=''},260));
function slot(e){const r=sl.getBoundingClientRect(),i=!sl.hidden&&e.clientY<r.bottom+6&&e.clientX>r.left-12&&e.clientX<r.right+12;sl.className=i?'on':'';return i?1:0}
const kOf=()=>S&&S.d?[S.n,S.i,S.ph,S.rv].join():'';
// ── 認出照片上的人：用鉛筆把照片圈起來，旁邊的廢紙寫一句。不擋路，也不用按「記住了」 ──
function meet(L){$('wom')?.remove();const p=$('cardbox').querySelector('.ph'),a=p&&p.getBoundingClientRect(),c=$('cardbox').getBoundingClientRect(),D=mk('wom',N);D.innerHTML=`<b>${L.n}</b><small>${L.r}</small><p>${L.p}</p>`;D.onclick=()=>D.remove();D.dataset.k=kOf();
 if(a){const s=document.createElement('div');s.id='wor';s.style.cssText=`left:${a.x-c.x-9}px;top:${a.y-c.y-8}px;width:${a.width+18}px;height:${a.height+16}px`;s.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="1" d="M58 4C22 0 3 22 4 52C5 84 28 97 54 96C84 95 98 72 96 44C94 18 74 5 40 7"/></svg>';$('wor')?.remove();$('cardbox').append(s)}hiss(.3,.07,2300);hiss(.22,.06,2000,.45)}
// ── 附在稿子上的信：迴紋針夾在左上角，信從左邊露出一截。點迴紋針或信就翻面 ──
function letter(l,f){if(!l)return;if(c_()!='list')l.querySelector('.zm')?.remove();const b=document.createElement('button');b.className='ear pcl';b.setAttribute('aria-label','翻到夾著的那張紙');
 b.innerHTML='<svg viewBox="0 0 14 30" shape-rendering="crispEdges"><path d="M3 9V24H4V26H6V27H9V26H11V24H12V5H11V3H9V2H6V3H5V5H4V20H5V22H9V20H10V9" fill="none" stroke="#1f1216" stroke-width="3"/><path d="M3 9V24H4V26H6V27H9V26H11V24H12V5H11V3H9V2H6V3H5V5H4V20H5V22H9V20H10V9" fill="none" stroke="#c9cfd2" stroke-width="1.2"/></svg>';f.append(b)}
const c_=()=>nowc().id;
// ── 不是新聞的事 ──
// 耳機：陳陌直接跟你說話，走對話框。紙條、便箋、帶子：東西躺在桌上，自己拿起來看。明天的新聞：電視自己跳出來
let evT=0;const EV={note:['抽屜裡有一張摺好的紙。','拿起紙條'],report:['桌上多了一張便箋。','拿起便箋'],tape:['櫃子裡真的有一捲帶子。','拿起帶子'],tomorrow:['電視自己跳出幾行字。','看電視上的字']};
const EVA={
 note(g,r){r(2,6,58,34,'#1f1216');r(4,8,54,30,'#e9dcc0');r(4,8,27,30,'#d9caa8');r(30,8,1,30,'#a08c68');r(4,22,54,1,'#b9a680');r(36,13,16,1,'#8b7a5c');r(36,16,12,1,'#8b7a5c');r(47,29,7,5,'#c8b48c')},
 report(g,r){r(4,6,54,36,'#1f1216');r(6,8,50,32,'#f0d56a');r(6,8,50,3,'#d9b948');for(let i=0;i<4;i++)r(12,17+i*5,[36,32,38,18][i],1,'#7a5c22');r(28,3,8,8,'#1f1216');r(29,4,6,6,'#a5190c');r(30,5,2,2,'#e2887a')},
 tape(g,r){r(2,6,60,36,'#0a0509');r(4,8,56,32,'#2a2430');r(4,8,56,1,'#5a5064');r(8,11,48,11,'#ecdfc2');r(11,14,34,1,'#3a2a2c');r(11,18,24,1,'#3a2a2c');r(14,25,36,11,'#141018');for(const x of[19,41]){r(x-3,27,7,7,'#ecdfc2');r(x-1,29,3,3,'#141018')}},
 tomorrow(){}};
function ev(c){clearTimeout(evT);$('evo')?.remove();G.classList.remove('evw');if(X[c.id].w||/^(last|boss)$/.test(c.id))return;
 if(/^(mic|nine)$/.test(c.id)){G.classList.add('evw');evT=window.setTimeout(()=>ear(c,S.ph=='res'),600);return}// 晚一點才開口：敲門、停電要先發生
 if(S.ph!='card'||S.evo==c.id+S.n)return;G.classList.add('evw');const[t,l]=EV[c.id],b=document.createElement('button');b.id='evo';b.className='e-'+c.id;b.setAttribute('aria-label',l);const q=document.createElement('canvas');q.width=64;q.height=46;const g=q.getContext('2d');EVA[c.id](g,(x,y,w,h,v)=>{g.fillStyle=v;g.fillRect(x,y,w,h)});b.append(q);$('desk').append(b);tip(t,2);
 b.onclick=()=>{if(busy)return;S.evo=c.id+S.n;save();b.remove();G.classList.remove('evw');paper();const m=mind(c);if(still||m.includes('<'))$('tip').innerHTML=m;else say($('tip'),m,'me');if(!still)$('form').animate([{transform:'scale(.24)'},{transform:'none'}],{duration:240,easing:'steps(6)'})}}
function ear(c,done){const id=c.id,B=$('call');if(nowc()?.id!=id||S.ph!=(done?'res':'card'))return;
 if(!AR.hidden||!B.hidden||busy||turned||!$('bell').hidden||!$('over').hidden||!$('fax').hidden||$('tup')||rg){evT=window.setTimeout(()=>ear(c,done),500);return}
 const ov=view,x=X[id],nm=id=='nine'&&S.f.report=='p'?'新主播':'陳陌',hd=`<h2>耳機裡　${nm}</h2>`;busy=true;$('tip').textContent='';hiss(.12,.4,2600);tone(880,.03,.06,'square');B.hidden=false;B.innerHTML='<canvas id="cv" width="240" height="135" role="img" aria-label="'+nm+'坐在主播台"></canvas><div id="cb"></div>';view={cv:$('cv'),sc:x.sc,pal:x.pal};nmSet('#cb h2',0);
 const res=()=>{$('cb').innerHTML=`${hd}<p id="ct"></p><button id="cx" hidden>拿下耳機</button>`;play($('ct'),S.res.replace(/<br>/g,'\n'),'chen',()=>$('cx').hidden=false);$('cx').onclick=e=>{e.stopPropagation();hiss(.1,.5,900);B.hidden=true;B.innerHTML='';view=ov;busy=false;G.classList.remove('evw');next2()}};
 if(done)return res();
 chat($('cb'),{head:hd,who:'chen',text:(id=='mic'?'廣告時間。陳陌坐在鏡頭前，沒有轉頭。\n':'')+val(c.b),topics:[],opts:['k','p'].map((k,i)=>({id:'ev'+i,t:c.l[i],go:()=>{busy=false;pick(k);busy=true;S.ph='res';save();meters();res()}}))})}
// ── 審完的夾子疊在桌子左邊 ──
function pile(fo){const i=document.createElement('i');i.className=fo.className.includes('gd')?'gd':'kr';i.style.rotate=(Math.random()*7-3.5).toFixed(1)+'deg';i.style.translate=(Math.random()*12|0)+'px '+(Math.random()*10|0)+'px';i.innerHTML='<s class="C"></s>';if(done.children.length>7)done.firstChild.remove();done.append(i);done.dataset.n=(+done.dataset.n||0)+1;lbl()}
const lbl=()=>done.style.setProperty('--n',`"已審 ${done.dataset.n||0} 件"`);let nt=null;
setInterval(()=>{if(!S||!S.d)return;const n=S.n+'.'+(S.rv|0);if(n!=nt){nt=n;done.innerHTML='';done.dataset.n=0}done.hidden=!+done.dataset.n||S.ph!='card'&&S.ph!='res';{const w=$('wom');if(w&&(w.dataset.k!=kOf()||S.ph!='card')){w.remove();$('wor')?.remove()}}
 const b=!turned&&$('over').hidden&&S.ph!='end';key.hidden=noTurn();dk.hidden=key.hidden;if(wB)key.classList.toggle('nw',wB.classList.contains('nw')||!$('wka').hidden);G.classList.toggle('solo',!$('form').hidden)},200);
// ── 長層板：電話、相框、杯子、收音機、時鐘。位置和前後都不一樣，跟 set.png 裡的紙、書和電線對齊 ──
// 相框裡：左邊是你，背光，臉看不清楚；右邊是阿寧，戴護士帽，她那一半顏色比較淡
const PHC={a:'#4a3316',b:'#17110a',c:'#8a6326',d:'#6b4a1c',e:'#33220f',A:'#d9c08a',B:'#ab8a50',C:'#f1dfae',D:'#fff6dc',E:'#c9ad74',F:'#8d6f3c'},PH=['aaaaaaaaaaaaaaAAAAAAAAAAAAA','aaaaabbbbaaaaaAAAADDDDDAAAA','aaaabbbbbbaaaaAAAADDEDDAAAA','aaabbbbbbbbaaaAAABBBBBBBAAA','aaabbccccbbaaaAABBCCCCCBBAA','aaabcccdddbaaaAABCCCCCCCBAA','aaabccdddebaaaAABCFCCCFCBAA','aaaaccdddeaaaaAABCCCCCCCBAA','aaaaccdddeaaaaAABBCCFCCBBAA','aaaaacddeaaaaaAABBBCCCBBBAA','aaaaaacdaaaaaaAAABACCCABAAA','aaaeeecdeeeaaaAAAADDCDDAAAA','aaeeeeeceeeeaaAAADDDDDDDAAA','aeeeeeeeeeeeeaADDDDDDDDDDAA','aeeeeeeeeeeeeeEDDDDEDDDDDDA','eeeeeeeeeeeeeeEDDDDEDDDDDDA'];
const MUG=[[-13,0],[0,-2],[-22,2],[12,0],[-6,3]];
// 東西擺在哪一格由 PARK 決定。畫布 480×66，跟整個畫面同一套座標，電視上方也畫得到
// 相框裡的人
function frameIn(x,a,b){x.globalAlpha=S.dim?.55:1;PH.forEach((r_,j)=>[...r_].forEach((q,i)=>{x.fillStyle=PHC[q];x.fillRect(a-12+i,b-20+j,1,1)}));x.globalAlpha=1}
function ledge(cv){if(typeof PARK=='undefined')return;PARK.place();const t=performance.now()/1000,dn=S.f.ning=='k',w=480,h=66,at=k=>PARK.spot(k).map(Math.round),[px,py]=at('pic'),[tx,ty]=at('tel'),[ux,uy]=at('cup'),[rx,ry]=at('rad'),[kx,ky]=at('clk'),put=(k,a,y,q=0)=>{const i=DK[k];g.save();g.translate(Math.round(a+i.width/2),y);if(q)g.rotate(q);g.drawImage(i,-Math.round(i.width/2),-i.height);g.restore()},s=(x,y,l,b=2)=>p(0,x+2,y-3,x+l,y-3,x+l+6,y-1,x+l+3,y+b-1,x+4,y+b-1),M=MUG.slice(0,S.n+1).map((m,i)=>[ux+m[0],uy+m[1],i]).sort((a,b)=>a[1]-b[1]);
 blank(w,h);s(tx-18,ty,34);s(px-14,py,30);for(const m of M)s(m[0],m[1],10,1);s(rx-19,ry,38);s(kx-14,ky,22);const Z=g.getImageData(0,0,w,h).data;blank(w,h);
 // 鑰匙：一直壓在第七格那疊舊稿底下，只露出一截
 if(S.f.key!='gone'){c(401.5,51,3.8,2.8,8);r(404,49.5,7,3.5,8);c(401.5,50.5,2.8,1.9,200);c(401.5,50.5,1.2,.8,8);r(404,50,7,1.6,200)}
 if(S.pl==1){r(328,28,7,8,205);r(330,30,1,3,8);r(332,30,1,3,8);p(8,321,50,331,48,333,52,323,54);p(150,322,50.5,330,49,331.500,51,323.500,53)}
 const D={pic(){if(dn){g.save();g.translate(px-109,py-LGY);const Y=LGY;p(8,96,Y-8,122,Y-8,127,Y,91,Y);p(92,97,Y-7,121,Y-7,125,Y-2,93,Y-2);r(92,Y-2,34,1.5,210);p(20,107,Y-6,111,Y-6,113,Y-3,105,Y-3);g.restore()}else put('photo',px-15,py)},
 tel(){g.save();g.translate(tx-72,ty-LGY);phoneArt(g,DK);g.restore()},
 // 茶杯：每晚多一杯，隨手放；最新那杯在冒煙
 cup(){for(const[x,y,i]of M){put('mug',x,y);if(i==S.n)for(let k=0;k<2;k++){const u=(t*.3+k*.5)%1;c(x+5+sn(u*6)*2,y-15-u*11,.8+u*1.4,.8+u*1.4,190-u*90)}}},
 rad(){put('radio',rx-19,ry);r(rx-2,ry-17,13,5,mus?235:44);r(rx-1+Math.round((sn(t*.2)*.5+.5)*10),ry-17,1,5,mus?20:110)},
 clk(){put('clock',kx-13,ky,.05);const m=(S.i+.2)/9*6.28,H=S.i/9*3,x=kx,y=ky-13.5,hand=(a,l,b)=>{for(let i=0;i<=l;i+=.5)r(Math.round(x+Math.cos(a)*i-b/2),Math.round(y+sn(a)*i-b/2),b,b,10)};hand(H-2.1,4,2);hand(m-1.57,7,1)}},hk=PARK.held&&PARK.held.k;
 for(const k of Object.keys(D).sort((a,b)=>(a==hk)-(b==hk)||PARK.spot(a)[1]-PARK.spot(b)[1]))D[k]();
 const O=g.getImageData(0,0,w,h).data,m=new Uint8Array(w*h);for(let i=0;i<m.length;i++)m[i]=+(O[i*4]!=Z[i*4]||O[i*4+3]!=Z[i*4+3]);
 inkA(cv,w,h,'mus',S.dim?.7:1,Z);const x=cv.getContext('2d');if(!dn)frameIn(x,px,py);PARK.cords(x);PARK.papers(x,m,w);lift(cv,m);PARK.marks(x)}
// ── 滑鼠移過去的東西：台子上的畫在同一張畫布裡，描邊要自己算 ──
let all=false;const HL=[255,226,173];
// m：這一格有沒有東西（跟只畫影子的底圖不一樣的地方），所以暗的底座、下緣也算在輪廓裡
function lift(cv,m){if(G.classList.contains('nohl'))return;const L=[...document.querySelectorAll('#shelf button:not(#dwb)')].filter(b=>all||b.matches('.hov,:focus-visible')||matchMedia('(hover:hover)').matches&&b.matches(':hover'));if(!L.length)return;const x=cv.getContext('2d'),w=cv.width,h=cv.height,k=w/cv.offsetWidth,im=x.getImageData(0,0,w,h),d=im.data;
 for(const b of L){const a=Math.max(1,Math.round((b.offsetLeft+326)*k)),e=Math.min(w-1,Math.round((b.offsetLeft+326+b.offsetWidth)*k)),u=Math.max(1,Math.round((b.offsetTop+24)*k)),v=Math.min(h-1,Math.round((b.offsetTop+24+b.offsetHeight)*k)),on=(X,Y)=>X>=a&&X<e&&Y>=u&&Y<v&&m[Y*w+X];
  for(let Y=u-1;Y<=v;Y++)for(let X=a-1;X<=e;X++){const i=(Y*w+X)*4;if(on(X,Y)){for(let n=0;n<3;n++)d[i+n]=Math.min(255,d[i+n]*1.18+10)}else if(on(X-1,Y)||on(X+1,Y)||on(X,Y-1)||on(X,Y+1)){d[i]=HL[0];d[i+1]=HL[1];d[i+2]=HL[2];d[i+3]=255}}}
 x.putImageData(im,0,0)}
// 按住 Q：這一頁能點的全部描邊。藏著的線索不算
const all_=v=>{all=v;G.classList.toggle('all',v)};
addEventListener('keydown',e=>{if(e.key.toLowerCase()=='q'&&!e.repeat&&!e.target.closest?.('input,textarea'))all_(true)});addEventListener('keyup',e=>{if(e.key.toLowerCase()=='q')all_(false)});addEventListener('blur',()=>all_(false));
// ── 電視跟木台擋著的地方蓋不到章 ──
let tvm=null;const rimg=pic_(getComputedStyle($('rig')).backgroundImage.slice(5,-2));
function onTV(x,y){if(!tvm){if(!rimg.complete||!rimg.naturalWidth)return false;const c=document.createElement('canvas');c.width=300;c.height=370;const q=c.getContext('2d',{willReadFrequently:true});q.imageSmoothingEnabled=false;q.drawImage(rimg,0,0,300,370);const d=q.getImageData(0,0,300,370).data;tvm=new Uint8Array(300*370);
  // 螢幕那一塊在圖裡是空的：同一直行最上面到最下面之間都算
  for(let X=0;X<300;X++){let a=-1,b=-1;for(let Y=0;Y<370;Y++)if(d[(Y*300+X)*4+3]>128){if(a<0)a=Y;b=Y}for(let Y=a;a>=0&&Y<=b;Y++)tvm[Y*300+X]=1}}
 x=Math.floor(x);y=Math.floor(y);return x>=0&&y>=0&&x<300&&y<370&&!!tvm[y*300+x]}
// ── 手上拿著印章：滑鼠換成一顆小印章 ──
const INK={bk:'#a5190c',be:'#96580a',bp:'#1d5f58'},CUR={};
const cur_=id=>{if(!CUR[id]){const c=document.createElement('canvas');c.width=c.height=32;const q=c.getContext('2d'),r=(x,y,w,h,v)=>{q.fillStyle=v;q.fillRect(x,y,w,h)};r(10,1,12,10,'#12090f');r(12,3,8,6,'#8a5a34');r(13,3,3,2,'#c99a62');r(12,10,8,10,'#12090f');r(14,10,4,9,'#6a4128');r(5,18,22,10,'#12090f');r(7,20,18,4,'#8a5a34');r(7,20,18,1,'#c99a62');r(7,24,18,3,INK[id]);CUR[id]=`url(${c.toDataURL()}) 16 28, crosshair`}return CUR[id]};
new MutationObserver(()=>{const b=document.querySelector('#tray .sp.up'),H=document.documentElement;if(b)H.style.setProperty('--stc',cur_(b.id));H.classList.toggle('stamping',!!b)}).observe($('tray'),{subtree:true,attributes:true,attributeFilter:['class']});
// ── 退件的次數用完了還去按 ──
const SPENT=['退稿單撕完了。','抽屜裡也沒有多的。','再退，他大概會自己上來。','今天只能播，或不播。'];let spn=0;
function spent(){const b=$('be');if(!S||S.ph!='card'||S.r>0||S.rv||b.hidden||!b.disabled||busy||turned||nowc().l||!$('over').hidden)return;hiss(.04,.12,900);tip(SPENT[spn++%SPENT.length],2)}
addEventListener('pointerdown',e=>{const r=$('be').getBoundingClientRect();if(r.width&&e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom&&!document.querySelector('#arc:not([hidden]),dialog[open]'))spent()},true);
addEventListener('keydown',e=>{if(e.key=='2'&&!e.repeat)spent()});
VO.chen=[132,56];return{onTV,spent,room,ledge,frameIn,spin,halt,cam,stick,peek,unpeek,lens,fade,pile,letter,ev,slot,meet,win:()=>key_(T?T.src?T.q>.5?-T.dir:T.dir:T.goal?-T.dir:T.dir:-1)}})();
// ── 前情提要：昨晚的播出紀錄，今天發生的事，阿寧的電話。每夜一張圖（GPT 畫的灰階圖，這裡上四色網點） ──
{const o=intro,WD={p:'播出',k:'駁回',e:'改寫'},INK=['','pur','mus','tea','red'],D=270;let seen=-1;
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
 intro=function(){
  const n=S.n,L=n?S.d[n-1].filter(i=>WD[S.f[i]]&&i!='note'):[];
  if(LS&&L.length&&seen!=n&&!(S.dy&&S.dy.n==n&&S.dy.done)){seen=n;setRun();S.ph='intro';save();
   show('city',['','nit','pur','mus','tea'][n],`<h1>昨晚</h1><div class="logs"><header><b>播出紀錄</b><span>${['','第一夜','第二夜','第三夜','第四夜'][n]}</span></header><ol>${L.map((i,k)=>`<li class="${S.f[i]}" style="--i:${k}"><time>${k+1}</time><span>${val(ALL[i].h)}</span><b>${WD[S.f[i]]}</b></li>`).join('')}</ol><footer>窗外還有 ${S.l} 扇燈</footer></div><button class="go" id="go">繼續</button>`,'wind');
   $('go').onclick=()=>{paper();intro()};return}
  if(LS&&n&&S.call){S.hold=S.call;S.call=''}
  o()};
 const sh=show;show=function(sc,pal,h,...a){const d=LS&&S&&S.ph=='intro'&&S.n&&!h.includes('"logs"');if(!d)return sh(sc,pal,h,...a);
  sh('city',pal,h,...a);const cv=view.cv;cv.width=cv.height=D;view.fx=paint(S.n,cv);cv.setAttribute('aria-label',['','快空了的水架','蛋餅攤旁的三張空椅子','床邊的電話和貓','桌上兩個茶杯和打卡鐘'][S.n]);
  $('page').querySelector('section').classList.add('day');
  if(!S.hold){seen=-1;return}
  $('page').querySelector('.pcs')?.remove();
  // 電話框疊在這一頁上面；掛掉以後同一顆鈕變回去打卡
  queueMicrotask(()=>{const g=$('go'),t=g.textContent,f=g.onclick,n=S.n,x=S.hold;g.textContent='接阿寧的電話';g.onclick=()=>{paper();g.hidden=true;
   // 第三夜早上那通沒有人跟你講話，第四夜早上打來的不是她
   CALLBOX.open({host:$('over'),name:n<4?'阿寧':'阿寧的手機',face:n<4&&!x.startsWith('電話接通了，沒有人')?'ning':'',line:n<4,voice:'ning',text:x,end:()=>{S.call=x;S.hold='';seen=-1;g.hidden=false;g.textContent=t;g.onclick=f;save()}})}})}}
