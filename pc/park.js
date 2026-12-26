// ══ 層板和電視上方的位子 ══
// 層板八格、電視上方兩格。電話、相框、杯子、收音機、時鐘可以自己拖著擺，那一格有東西就交換。
// 稿子、證件、通知拖上去放開，才變成層板畫風的小紙；點一下或拖下來就回到桌上。
// 座標：畫布一格是畫面兩點，從左上角算起
const PARK=(()=>{const T=$('tbl'),H=$('shelf'),SL=[183,222,262,301,341,380,420,459,33,65],TV=8,IT={tel:['電話',41,28,43],pic:['照片',35,26,41],cup:['茶杯',48,20,43],rad:['收音機',45,37,45],clk:['時鐘',29,29,43]},DEF={tel:0,pic:2,cup:3,rad:5,clk:6},PP={fm:['稿子',22,29,'.fm'],id:['證件',19,26,'#cardbox'],nb:['通知',30,20,'#nb']},pk={},col={},ret={};let hd=[90,60,50];
const rub=d=>Math.sign(d)*30*(1-1/(Math.abs(d)/70+1)),set=(e,x,y)=>{e.style.setProperty('--x',x+'px');e.style.setProperty('--y',y+'px')},kOfEl=e=>Object.keys(PP).find(k=>e.matches(PP[k][3])),elOf=k=>T.querySelector(PP[k][3]);
// 擺好的位置存在 S.shl（-1 是收進公事包）。S.sl 是摸魚的紀錄，不能共用；舊存檔混在一起的搬過來
const slots=()=>{const o=S.sl;if(o&&'tel'in o){S.shl=S.shl||{};for(const k in DEF){S.shl[k]=o[k];delete o[k]}if(!('tot'in o))delete S.sl}return{...DEF,...S.shl}};
const at=k=>k in pk?pk[k]:slots()[k],keys=()=>[...Object.keys(IT),...Object.keys(pk)],who=s=>keys().find(k=>at(k)==s),big=k=>k=='tel'||k=='rad',ok=(k,s)=>s<TV||!big(k); // 電話、收音機有電線，又太大，不放電視上
// 那一格的腳踩在哪裡：電視上面是斜的，第七格底下壓著一疊舊稿
const base=(k,s)=>s>=TV?(s==TV?33:30):(s==6?45:12+(IT[k]?IT[k][3]:44+(s&1)));
let held=null,aim=-1,sig='';
const spot=k=>held&&held.k==k?[held.x,held.y]:at(k)<0?[-200,20]:[SL[at(k)],base(k,at(k))];
const putAt=(k,s)=>{if(k in pk){pk[k]=s;if(k=='nb'){S.nbp=[S.n,s];save()}}else S.shl={...slots(),[k]:s}};
const redraw=()=>{g.save();LSP.ledge($('lg'));g.restore()};
// 滑鼠在哪一格上面；太遠就是沒有
function near(k,X,Y,free){const tv=X<290,c=SL.map((x,s)=>[Math.abs(x*2-X),s]).filter(([,s])=>ok(k,s)&&(s>=TV)==tv&&(!free||who(s)==null||who(s)==k));if(!c.length||Y>(tv?84:128))return-1;return c.sort((a,b)=>a[0]-b[0])[0][1]}
// 按鈕跟著東西走
const btn={};for(const k in IT)btn[k]=H.querySelector(`[aria-label="${IT[k][0]}"]`);
for(const k in PP){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','拿回'+PP[k][0]);b.hidden=true;b.onclick=()=>back(k);H.append(b);btn[k]=b}
function place(){const s=JSON.stringify([slots(),pk,held,H.offsetLeft]);if(s==sig)return;sig=s;for(const k in btn){const b=btn[k],d=IT[k]||PP[k];if(b.hidden=PP[k]?!(k in pk):at(k)<0)continue;const[x,y]=spot(k),q=(n,v)=>b.style.setProperty(n,v+'px','important');q('left',(x-d[1]/2)*2-326);q('top',Math.max(0,(y-d[2])*2)-24);q('width',d[1]*2);q('height',Math.min(y,d[2])*2+4)}}
// ── 拖東西 ──
let dn=null,moved=0;
H.addEventListener('pointerdown',e=>{const b=e.target.closest('button'),k=Object.keys(btn).find(k=>btn[k]==b);moved=0;if(!k||e.button||rg||busy||S.ph!='card'&&S.ph!='res')return;const[x,y]=spot(k);dn={k,id:e.pointerId,x:e.clientX,y:e.clientY,dx:x-e.clientX/2,dy:y-e.clientY/2};b.setPointerCapture(e.pointerId)});
H.addEventListener('pointermove',e=>{if(!dn||e.pointerId!=dn.id)return;if(!held){if(Math.hypot(e.clientX-dn.x,e.clientY-dn.y)<7)return;moved=1;hiss(.04,.15,1800)}held={k:dn.k,x:e.clientX/2+dn.dx,y:e.clientY/2+dn.dy-2};aim=near(dn.k,e.clientX,e.clientY,dn.k in pk);hot(e);float(e);redraw()});
const up=e=>{if(!dn||e.pointerId!=dn.id)return;const k=dn.k;dn=null;if(!held)return;const s=aim,from=at(k),bag=e.type=='pointerup'&&over(e);held=null;aim=-1;hot();float();
 if(bag)stow(k);else if(s<0&&k in pk&&e.type=='pointerup'&&e.clientY>128)down(k,e.clientX,e.clientY);
 else if(s>=0&&e.type=='pointerup'){const o=who(s);if(o==null||o==k)putAt(k,s);else if(ok(o,from)){putAt(o,from);putAt(k,s)}tone(170,.04,.12);if(IT[k])save()}
 redraw()};
H.addEventListener('pointerup',up);H.addEventListener('pointercancel',up);
H.addEventListener('click',e=>{if(moved){moved=0;e.stopPropagation();e.preventDefault()}},true);
// ── 拖到公事包上：放得進去就收著，放不進去會說原因 ──
const CB=()=>document.querySelector('#bagb [data-b=case]'),over=e=>{const b=CB();if(!b||b.closest('[hidden]'))return false;const r=b.getBoundingClientRect();return r.width>0&&e.clientX>r.x-8&&e.clientX<r.right+8&&e.clientY>r.y-34},hot=e=>CB()?.classList.toggle('hov',!!e&&over(e));
const WHY={tel:['線還接在牆上。','拔掉就打不通了。'],rad:['比公事包還寬。','關不起來。'],cup:['裡面還有半杯。','會漏得到處都是。'],fm:['原稿帶出去，警衛會翻包包。','少一張，明天就查到我了。'],id:['人家還在等這張。','這是別人的證件。'],nb:['上面寫不能帶出去。','樓上每天會來數。']},IN={pic:'帶著好了。',clk:'這是我自己帶來的。'};
let no=0;
function stow(k){let t;if(k=='pic'&&S.f.ning=='k')t='碎玻璃會刮到東西。';else if(IN[k]){putAt(k,-1);save();hiss(.12,.25,900);tone(120,.05,.12);return tip(IN[k])}else t=WHY[k][no++%2];tone(110,.06,.14,'square',400);tip(t)}
const inBag=()=>S&&S.d?Object.keys(IN).filter(k=>slots()[k]<0):[];
// 從公事包拿出來：原本的格子空著就放回原位，不然找最近的空格
function unstow(k){const f=[DEF[k],...SL.keys()].find(s=>who(s)==null);putAt(k,f);save();hiss(.08,.2,1500);redraw()}
// 離開層板以後，東西跟著滑鼠走（層板的畫布只有上面一條）
const fl=document.createElement('canvas');fl.id='flt';fl.width=fl.height=72;fl.hidden=true;document.body.append(fl);
// 跟層板同一套顏色
const tint=(x,k)=>{const im=x.getImageData(0,0,72,72),d=im.data,P=PAL[S.dim?'nit':'mus'];for(let i=0;i<d.length;i+=4){if(d[i+3]<128){d[i+3]=0;continue}const n=i/4,v=d[i]*(S.dim?.7:1)+(d[i]<8?0:(B4[(n/72&3)*4+(n%72&3)]-7.5)*5.2),q=P[v<62?0:v<125?1:v<192?2:3];d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];d[i+3]=255}x.putImageData(im,0,0);if(k=='pic')LSP.frameIn(x,36,62)};
const PIC={pic:'photo',cup:'mug',rad:'radio',clk:'clock'};
function art(x,k){x.clearRect(0,0,72,72);if(PIC[k]){const i=DK[PIC[k]];if(i)x.drawImage(i,36-(i.width>>1),62-i.height);tint(x,k)}else if(k=='tel'){x.save();x.translate(-36,62-LGY);phoneArt(x,DK);x.restore();tint(x,k)}else{const h=held;held={k,x:36,y:60};paper(x,k,new Uint8Array(72*72),72);held=h}}
function float(e){if(fl.hidden=!e||e.clientY<118||!held)return;art(fl.getContext('2d'),held.k);fl.style.left=held.x*2-72+'px';fl.style.top=held.y*2-124+'px'}
// ── 紙 ──
const ease=(e,x,y)=>{e.classList.add('bk0');set(e,x,y);window.setTimeout(()=>e.classList.remove('bk0'),260)};
const bgOf=(e,x)=>{const c=e&&(getComputedStyle(e,x).backgroundColor.match(/[\d.]+/g)||[]).map(Number);return c&&c.length>2&&c[3]!==0?c.slice(0,3):null};
function tone_(k){const e=elOf(k),f=e.querySelector('.cf');col[k]=(k=='fm'?bgOf(e,'::before'):k=='id'?bgOf(f):0)||bgOf(e)||[226,212,178];if(k=='id')hd=f&&bgOf(f.querySelector('header'))||col.id.map(v=>v*.5);return e}
function park(k,s){const e=tone_(k);pk[k]=s;e.classList.add('mini');if(k=='nb'){S.nbp=[S.n,s];save()}hiss(.05,.2,2200);tone(200,.04,.1);redraw()}
function free(k){if(k=='nb'&&S.nbp){delete S.nbp;save()}delete pk[k];const e=elOf(k);if(e)e.classList.remove('mini');return e}
function back(k){const e=free(k),p=ret[k]||[0,0];if(e)ease(e,p[0],p[1]);hiss(.05,.2,1500);redraw()}
// 拖下來放在滑鼠那裡，不超出桌面
function down(k,X,Y){const e=free(k);if(!e)return;const r=e.getBoundingClientRect(),p=ret[k]||[0,0],x=Math.max(272,Math.min(956-r.width,X-r.width/2)),y=Math.max(124,Math.min(Math.max(124,536-r.height),Y-r.height/2));set(e,p[0]+x-r.x,p[1]+y-r.y);hiss(.05,.2,1500)}
function grab(m,p){m.p0=p;m.k=kOfEl(m.el);if(m.k)ret[m.k]=p}
function move(m,e,x,y,X,Y){m.hx=m.ox+X;m.hy=m.oy+Y;const a=m.hx+rub(x-X),b=m.hy+rub(y-Y);if(!m.k){m.el.style.setProperty('--fx',a+'px');m.el.style.setProperty('--fy',b+'px');return}
 hot(e);set(m.el,a,b);const s=e.clientY<124?near(m.k,e.clientX,e.clientY,1):-1;peek(m,s,e);if(s!=aim||s>=0&&!held){aim=s;held=s>=0?{k:'',x:0,y:0,ghost:1}:null;redraw()}}
// 滑鼠一過層板的邊緣，手上那張就變成小的跟著走，放開才擺上去
function peek(m,s,e){const on=s>=0;m.el.classList.toggle('peek_',on);if(!on){if(m.pk_){fl.hidden=true;m.pk_=0}return}if(!m.pk_){tone_(m.k);art(fl.getContext('2d'),m.k);m.pk_=1;hiss(.04,.12,2200)}fl.hidden=false;fl.style.left=e.clientX-72+'px';fl.style.top=e.clientY-94+'px'}
// 放手。回傳 1：已經放好了，後面的規則不用再跑
function land(m,e){const s=aim;hot();if(m.pk_){fl.hidden=true;m.pk_=0}m.el.classList.remove('peek_');if(m.k&&s<0&&e.type=='pointerup'&&over(e)){set(m.el,m.hx,m.hy);stow(m.k);ease(m.el,ret[m.k][0],ret[m.k][1]);return 1}if(held&&held.ghost){held=null;aim=-1;redraw()}if(!m.k){m.el.style.setProperty('--fx',m.hx+'px');m.el.style.setProperty('--fy',m.hy+'px');return 0}
 if(s>=0&&e.type=='pointerup'){set(m.el,ret[m.k][0],ret[m.k][1]);park(m.k,s);return 1}
 ease(m.el,m.hx,m.hy);return 0}
// 送出的時候，稿子和證件一起收走。通知單放上去就一直留著，換下一件也是；隔天晚上會有新的一張
const all=()=>{for(const k in pk)if(k!='nb')free(k)};
CK.si(()=>{for(const k in pk){const e=elOf(k);if(k=='nb'&&S&&S.nbp&&S.nbp[0]==S.n){e&&e.classList.add('mini');continue}if(!e||!e.classList.contains('mini')){delete pk[k];redraw()}else if(!S||S.ph!='card')back(k)}
 // 重開遊戲，通知單還在原來那一格
 const e=S&&S.nbp&&S.nbp[0]==S.n&&!('nb'in pk)&&S.ph=='card'&&elOf('nb');if(e&&!e.hidden&&e.offsetWidth){col.nb=bgOf(e)||[226,212,178];pk.nb=S.nbp[1];ret.nb=[0,0];e.classList.add('mini');redraw()}},120);
// ── 畫 ──
const rgb_=(c,m)=>`rgb(${c.map(v=>Math.min(255,v*m)|0).join()})`;
// 小紙：只留紙的顏色和潦草的字。稍微往後靠，右下角翹起來
function paper(x,k,m,W){const[X,Y]=spot(k),[,w0,h0]=PP[k],w=w0-3,h=h0-2,q=S.dim?.55:1,c=col[k],a=Math.round(X-w/2),b=Math.round(Y)-h,R=n=>{const v=sn(n*12.9+S.i*7.7+k.charCodeAt(0))*43758.5;return v-Math.floor(v)},lean=k=='id'?-.07:.09;
 const dot=(i,j,s)=>{const X_=a+i+Math.round((h-j)*lean),Y_=b+j;if(X_<0||Y_<0||X_>=W)return;x.fillStyle=s;x.fillRect(X_,Y_,1,1);m[Y_*W+X_]=1},O='#1b0f15',ink=rgb_([74,40,48],q),red=rgb_([176,52,38],q);
 for(let i=1;i<w+4;i++){x.fillStyle='#0a050c';x.fillRect(a+i,b+h+(i>w?0:1),1,1)}
 for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){const e=i<0||j<0||i==w||j==h,f=i+j>w+h-5;if(e&&f||f&&i+j>w+h-3)continue;dot(i,j,e?O:rgb_(c,q*(f?1.2:j==0||i==0?1.12:j>h-3||i==w-1?.74:(i+j&1)&&R(i*31+j)>.7?.92:1)))}
 const line=(j,i0,i1,s,n)=>{for(let i=i0;i<i1;i++)if(R(n+i*.37)>.2)dot(i,j+(R(n*3+i)>.8?1:0),s)};
 if(k=='id'){for(let i=0;i<w;i++)for(let j=0;j<3;j++)dot(i,j,rgb_(hd,q));for(let i=2;i<8;i++)for(let j=5;j<13;j++)dot(i,j,i>3&&i<6&&j>6&&j<10||j>10?ink:rgb_(c,q*1.15));for(let n=0;n<3;n++)line(6+n*3,10,w-2-(R(n)*3|0),ink,n+1);for(let n=0;n<3;n++)line(16+n*3,2,w-2-(R(n+5)*5|0),ink,n+9)}
 else{line(2,w*.22|0,w*.8|0,k=='nb'?red:ink,1);if(k=='fm')line(3,w*.3|0,w*.7|0,ink,2);for(let j=6,n=3;j<h-(k=='fm'?6:2);j+=3,n++)line(j,2,w-2-(R(n)*w*.35|0),ink,n);if(k=='fm')for(const[i,j]of[[3,0],[4,0],[5,0],[6,0],[3,1],[6,1],[3,2],[4,2],[5,2],[6,2]])dot(i,h-5+j,red)}}
const papers=(x,m,W)=>{for(const k in pk)if(col[k])paper(x,k,m,W)};
// 電線：順著幾個點走，墊在所有東西後面
function cord(x,P,c){const q=[P[0],...P,P[P.length-1]],L=[];for(let i=0;i<P.length-1;i++){const[a,b,d,e]=q.slice(i,i+4);for(let k=0;k<60;k++){const t=k/60,f=j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t**3);L.push([Math.round(f(0)),Math.round(f(1))])}}
 x.globalCompositeOperation='destination-over';x.fillStyle=c;for(const[a,b]of L)x.fillRect(a,b,1,1);x.fillStyle='#0a050c';for(const[a,b]of L)x.fillRect(a,b+1,2,1);x.globalCompositeOperation='source-over'}
function cords(x){const go=(k,w,ex,ey,c)=>{const[X,Y]=spot(k),d=X<ex?1:-1,sx=X+w*d,far=Math.abs(ex-X)>w+12;cord(x,far?[[sx,Y-3],[sx+7*d,Y-1],[(sx+ex)/2,Math.min(54,Y)],[ex-5*d,48],[ex+4*d,40],[ex,ey]]:[[X-w*d,Y-4],[X-(w+7)*d,Y-5],[X-(w+3)*d,Y-14],[ex-3*d,ey+9],[ex,ey]],c)};go('tel',16,229,27,S.dim?'#6b4e30':'#d0985c');go('rad',18,339,31,S.dim?'#4a3228':'#8a5e45')}
// 拖著東西的時候，每一格畫一道底線，要放的那一格亮起來
function marks(x){if(!held)return;const k=held.k;SL.forEach((X,s)=>{if(k&&!ok(k,s)||!k&&who(s)!=null)return;const y=base(k||'fm',s)+1,on=s==aim;x.fillStyle=on?'#ffe2ad':'#8d6345';for(let i=-14;i<=14;i++){if(!on&&(i+15)%4>1)continue;x.fillRect(X+i,y-(s>=TV?Math.round(i*.1):0),1,on?2:1)}if(on)for(const d of[-15,15])for(let j=0;j<6;j++)x.fillRect(X+d,y+1-j,1,1)})}
return{inBag,unstow,art,grab,move,land,all,spot,place,papers,cords,marks,get held(){return held},at}})();
