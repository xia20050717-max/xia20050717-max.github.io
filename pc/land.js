// ══ 橫版：上半是電視、窗、門，下半是桌面。抬頭低頭就是整個畫面上下移 ══
var LSP=null;
if(LS)LSP=(()=>{
const G=$('game'),mk=(i,p)=>{const e=document.createElement('div');e.id=i;p.append(e);return e},W=mk('wld',G),U=mk('up',W),N=mk('dn',W);
G.prepend(W);const dr=mk('ldoor',U);U.append($('tv'),$('shelf'));const fr=mk('lfr',U);U.append($('top'));N.append($('desk'),$('tray'));
const g2=document.createElement('canvas');g2.id='glow';g2.width=320;g2.height=180;$('desk').insertBefore(g2,$('dk').nextSibling);
G.append($('ost'),$('tip'));const done=mk('done',N),mm=mk('mm',N),key=document.createElement('button');key.id='lk';G.append(key);
let up=1,seenK='',eye=0;
// ── 抬頭、低頭 ──
function look(v,quiet){v=v?1:0;if(v==up)return;if(turned||P0()||!$('over').hidden)return;up=v;G.classList.toggle('isup',!!up);if(!quiet)hiss(.16,.16,420);if(up)memo(1);else room();lab_()}
const P0=()=>document.querySelector('#tray .sp.up,#tray .sp.away'),lab_=()=>key.innerHTML=up?'<b>S</b>低頭看稿':'<b>W</b>抬頭';
key.onclick=()=>look(!up);
addEventListener('keydown',e=>{if(e.target.closest?.('input,textarea')||e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase();
 if(k=='w'||k=='arrowup')look(1);else if(k=='s'||k=='arrowdown')look(0);else if(k=='m')$('snd').click();
 else if(/^[123]$/.test(k)&&!up&&$('over').hidden){const b=$(['bk','be','bp'][k-1]);if(!b.hidden&&!b.disabled)b.click()}
 else if((k==' '||k=='enter')&&document.activeElement==document.body){const b=[$('next'),$('ok')].find(b=>b&&b.getClientRects().length);if(b){e.preventDefault();b.click()}}});
let wy=0,wt=0;addEventListener('wheel',e=>{if(e.target.closest('#ad,#over,#sht,#read,#arc,#slip.s3,#pzd'))return;const n=performance.now();if(n-wt>220)wy=0;if(n-wt<0)return;wt=n;wy+=e.deltaY;if(Math.abs(wy)>30){look(wy<0);wy=0;wt=n+380}},{passive:true});
let ed_=0;addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const y=e.clientY,t=up?y>534:y<4;if(!t||e.buttons||e.clientX>955){clearTimeout(ed_);ed_=0;return}if(!ed_)ed_=setTimeout(()=>{ed_=0;look(!up)},160)});
// ── 抬頭看過，電視上的日期和數字就抄在桌上的便條 ──
const tvs=()=>['tc','tg'].map($).filter(e=>!e.hidden&&e.dataset.k),kOf=()=>S&&S.d?[S.n,S.i,S.ph,S.rv].join():'';
function memo(now){const k=kOf();if(now)seenK=k;const L=seenK==k&&S.ph=='card'?tvs():[],h=L.map(e=>`<div class="rw" data-k="${e.dataset.k}" data-v="${e.dataset.v}">${e.innerHTML}</div>`).join('');if(mm.dataset.h!==h){mm.dataset.h=h;mm.innerHTML=h}mm.hidden=!h}
mm.onclick=e=>{const w=e.target.closest('.rw');if(w)FO.cmp(w)};
// ── 低頭的時候，門會自己變。沒有人會提起這件事 ──
function room(){if(!S||!S.d)return;const q=(S.n*7+S.i*3)%11;eye=S.n<1||S.i<2?0:q<2?1:q<4?2:q==5&&S.n>1?3:q==7&&S.n>2?4:0;dr.style.backgroundPositionX=-264*eye+'px'}
// ── 電視的光：拿當下那一格畫面，上下翻過來鋪在桌上 ──
const sm=document.createElement('canvas');sm.width=20;sm.height=10;const sx=sm.getContext('2d',{willReadFrequently:true}),BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function glow(){if(document.hidden||up||!$('over').hidden||turned)return;const c=$('scr');sx.drawImage(c,0,0,20,10);const d=sx.getImageData(0,0,20,10).data,x=g2.getContext('2d'),im=x.createImageData(320,180),D=im.data;let mx=60;for(let i=0;i<800;i+=4)mx=Math.max(mx,d[i],d[i+1],d[i+2]);const gn=1.3*Math.min(2,235/mx);
 for(let y=0;y<170;y++){const t=y/170,h=125+65*t,f=(1-t)**.85;for(let i=0;i<320;i++){const u=(i-150)/h,e=1-Math.max(0,Math.abs(u)-.72)/.42;if(e<=0)continue;const a=Math.max(0,Math.min(19,(u*.5+.5)*19|0)),b=Math.max(0,9-(t*9|0)),o=(b*20+a)*4,m=Math.max(d[o],d[o+1],d[o+2]),v=(m/255)**1.2*f*e*gn*16,z=BY[(y&3)*4+(i&3)];if(v<=z+.5)continue;const n=(y*320+i)*4,k=Math.min(1.5,215/(m+20));D[n]=d[o]*k;D[n+1]=d[o+1]*k;D[n+2]=d[o+2]*k;D[n+3]=v>z+7?190:115}}x.putImageData(im,0,0)}
setInterval(glow,120);
// ── 審完的夾子：封面蓋上結果，疊在桌子左邊 ──
function seal(C,c){C.querySelector('u')?.remove();const k=S.f[c.id],u=document.createElement('u');u.className='v'+k;u.textContent=FO.word(k);C.append(u)}
function pile(fo){const u=fo.querySelector('.C u'),i=document.createElement('i');i.className=fo.className.includes('gd')?'gd':'kr';i.style.rotate=(Math.random()*7-3.5).toFixed(1)+'deg';i.style.translate=(Math.random()*12|0)+'px '+(Math.random()*10|0)+'px';i.innerHTML='<s class="C"></s>';if(u)i.append(u);if(done.children.length>7)done.firstChild.remove();done.append(i);done.dataset.n=(+done.dataset.n||0)+1;lbl()}
const lbl=()=>done.style.setProperty('--n',`"已審 ${done.dataset.n||0} 件"`);let nt=null;
setInterval(()=>{if(!S||!S.d)return;const n=S.n+'.'+(S.rv|0);if(n!=nt){nt=n;done.innerHTML='';done.dataset.n=0;room()}done.hidden=!+done.dataset.n||S.ph!='card'&&S.ph!='res';if(up&&!turned&&$('over').hidden)seenK=kOf();memo();
 const b=!turned&&$('over').hidden&&S.ph!='end';key.hidden=!b||!!P0()||!$('fax').hidden||!$('call').hidden||!$('sht').hidden||!$('dw').hidden||!!$('tup');G.classList.toggle('solo',!$('form').hidden)},200);
G.classList.add('isup');lab_();
return{look,seal,pile,get up(){return up}}})();
