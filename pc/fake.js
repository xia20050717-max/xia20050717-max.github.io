// ══ 電視上的畫面不一定是真的 ══
// 稿子、證件、電視上的字全部對得上，怪的地方只在畫面裡。點電視上怪怪的地方，就算抓到不符。
// X[id].odd：{at(x,y) 點到的是不是破綻（畫面座標 240×135），v:[兩個對不上的東西], m:心裡那句, c:[圈起來的中心與半徑]}
const LOOK=(()=>{const V=$('scr'),R=document.createElement('canvas');R.id='ring';$('glass').append(R);
const got=c=>{const o=X[c.id]&&X[c.id].odd;return!!o&&(S.hit&&(S.hs||[]).includes(o.m)||S.rv&&((S.rh||{})[c.id]||[]).includes(o.m))};
// 防波堤：太陽在左後方。路燈的影子往右，人的影子卻往左
const LP=[34,92,150,208],WK_=[[70,108,1],[121,99,.86],[133,102,.9],[186,112,1.05]];
SC.pier=t=>{sky(150,232);gl(30,30,70,.75);c(30,30,7,7,255);r(0,56,240,20,105);for(let i=0;i<16;i++){const u=(rn(i)*240+t*(3+rn(i+9)*3))%250-8;r(u,58+rn(i+3)*15,9+rn(i+5)*9,1,165)}
 r(150,50,54,6,70);r(162,44,9,7,70);p(180,50,186,36,188,50);
 p(196,0,76,240,76,240,135,0,135);r(0,76,240,2,235);r(0,79,240,1,120);for(let i=0;i<9;i++)ln(168,1,i*34-20,80,i*46-62,135);
 for(const x of LP)p(92,x,81,x+3,81,x+38,99,x+33,99);
 for(const[x,y,k]of WK_){const s=sn(t*2.1+x)*1.2*k;p(84,x-3*k,y,x+4*k,y,x-24*k,y+15*k,x-32*k,y+15*k);c(x-31*k,y+16*k,4*k,2.6*k,84)}
 for(const x of LP){r(x,38,3,43,40);r(x-5,37,13,3,40);r(x-4,40,4,2,250)}
 for(const[x,y,k]of WK_){const s=sn(t*2.1+x)*1.6*k;p(26,x-4*k,y-17*k,x+4*k,y-17*k,x+5*k,y-7*k,x-5*k,y-7*k);c(x,y-21*k,3.4*k,3.8*k,26);p(26,x-4*k,y-8*k,x,y-8*k,x-1*k-s,y,x-4*k-s,y);p(26,x,y-8*k,x+4*k,y-8*k,x+4*k+s,y,x+1*k+s,y)}};
ALL.pier=AD('pier','市政組','北岸防波堤步道開放','','北岸步道，人潮不斷',[3,-5,6,'隔天很多人帶小孩去走。走到一半沒有路了，大家在那邊站了一下，又走回來。'],[-4,1,3,'隔天市政組又送來同一捲。這次每個人都換了外套。'],[4,-3,4,'隔天遊覽車停在路口。司機問了三個人，都說沒看過那條步道。']);
FULL.pier='一、北岸防波堤步道全長 600 公尺，今日{清晨開放}。|二、第一批民眾十多人，{從頭走到尾}。|三、市政組提醒，風大的日子先不要去。';
X.pier={m:'影像',sc:'pier',pal:'bon',au:'wind',w:['市政組','G-0231'],fx:['步道全長','len','600 公尺'],tg:['現場標示','len','600 公尺'],x:'',v:['「這邊，往這邊走。」','「慢慢走，不要看這裡。」','（浪的聲音）'],
 odd:{at:(x,y)=>WK_.some(([a,b,k])=>x>a-38*k&&x<a+9*k&&y>b-26*k&&y<b+21*k)||LP.some(a=>x>a-3&&x<a+41&&y>78&&y<103),v:['路燈的影子往右','人的影子往左'],m:'路燈的影子往右，人的往左。',c:[107,102,46,24]}};
TH.pier='媽腳不好，那邊應該走得動吧。';LEAD.pier='北岸防波堤，今天清晨。';ABOUT.pier='北岸的步道';RV.pier=['天天開放','有說有笑'];
AFT.pier={p:['pier','nit','wind','有人半夜開車去北岸看。車燈照過去，只有海。'],k:['pier','bon','wind','北岸的工地圍起來了。圍板上印著那條步道的照片。'],e:['pier','nit','wind','旅行社把北岸從行程表上劃掉，改去看花鐘。']};
if(!POOL.includes('pier'))POOL.push('pier');
// ── 點電視 ──
const SO=['沒看出什麼。','應該沒什麼吧。','看不清楚。','再看一次好了。'];let n=0,rt=0;
function ring(x,y,a,b,keep){R.width=240;R.height=135;const q=R.getContext('2d');q.clearRect(0,0,240,135);q.strokeStyle='#e0402c';q.lineWidth=2.4;q.beginPath();for(let i=0;i<=44;i++){const w=i/40*6.283-1.9,k=1+Math.sin(i*1.7)*.025+i*.0012;q.lineTo(x+Math.cos(w)*a*k,y+Math.sin(w)*b*k)}q.stroke();R.classList.toggle('keep',!!keep);R.hidden=false;window.clearTimeout(rt);if(!keep)rt=window.setTimeout(()=>R.hidden=true,700)}
R.hidden=true;
$('glass').addEventListener('click',e=>{if(!LS||!S||S.ph!='card'||busy||S.pl||turned||S.tu||!$('fax').hidden||!$('call').hidden||document.querySelector('#tray .sp.up'))return;const co=nowc();if(!co||!X[co.id])return;
 const w=V.offsetWidth,h=V.offsetHeight,k=Math.max(w/240,h/135),x=(e.offsetX-w/2)/k+120,y=(e.offsetY-h/2)/k+67.5,o=X[co.id].odd;
 if(!o||!o.at(x,y)){if(o&&got(co))return;ring(x,y,11,9);tone(420,.03,.05,'square');return tip(SO[n++%SO.length])}
 if(!got(co)){if(!S.hit||!S.hs)S.hs=[];S.hs.push(o.m);S.hit=S.hs.length;S.hm=o.m;(S.mm=S.mm||[]).push({i:co.id,n:S.n,v:o.v});save();burst=performance.now()+200;tone(160,.12,.16,'square',90);hiss(.1,.3,900)}
 ring(...o.c,1);tip(o.m,1)});
// 換下一件、蓋完章，圈就擦掉；讀檔回來還在
CK.si(()=>{const co=S&&S.d&&S.ph=='card'&&nowc(),o=co&&X[co.id]&&X[co.id].odd,on=!!o&&got(co);if(on&&R.hidden)ring(...o.c,1);if(!on&&R.classList.contains('keep')){R.hidden=true;R.classList.remove('keep')}},200);
return{got}})();
