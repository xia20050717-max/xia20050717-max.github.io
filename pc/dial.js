// ══ 桌上的轉盤電話：自己撥號。號碼看電話簿，真的要把洞轉到擋片再放開 ══
// 一個人一晚只講一次。電話費沒繳，外線打不出去，內線照樣通
const DIAL=(()=>{const el=t=>AR.querySelector(t),A0=-60,TR=k=>80+27*(k-1); // k：1 到 10，10 是 0。A0 是「1」的角度，TR 是轉到擋片要幾度
let rot=0,hold=null,num='',mode='tone',tm=0,raf=0,back=0,hum=0,last=0,anim=null,cur='';
// 接起來說什麼：[聲音, 內容, 記進筆記本的話]，依第幾夜
const N=()=>S.n,rep=(k,a)=>a[Math.min(N(),a.length-1)];
const WHO={
 '20417':['媽','mom',()=>S.hos?['none','響了十二聲。沒有人接。']:rep(0,[['mom','「這麼晚打來，是被罵了喔？」\n「沒有就好。外套有沒有穿？」'],['mom','「你那邊有水聲。」\n她停了一下。「喔，是我這邊。」'],['mom','「阿寧說要回來吃飯，我多煮了。」\n「你不要在電話裡講那些，吃飽再講。」'],['mom','「電視我把聲音關掉了。看字就好。」\n「你在台裡，你少講兩句。」'],['mom','「你今天講話好慢。」\n「沒事。你先掛。」']])],
 '27119':['阿寧','ning',()=>S.f.ning?['none','話筒裡是忙線聲，和你自己的回音。']:rep(0,[['ning','「急診。」\n「……怎麼是你。你用公司的電話打喔？你小聲一點。」'],['ning','「我在忙。你有沒有喝水？」\n「我是說，買的那種。」'],['me','「急診您好。」不是她的聲音。\n「阿寧？她今天……你等一下喔。」\n話筒放在桌上。沒有人再拿起來。','打去，換別人接。叫我等一下。']])],
 '401':['督導室','boss',()=>rep(0,[['boss','「有事？」\n「沒事不要佔線。」'],['boss','「你桌上還有稿子吧。」'],['boss','「我也在看那一則。」\n「你看到哪裡了？」'],['none','樓上有一支電話在響。\n沒有人接，也沒有人把它按掉。'],['boss','「我知道是你。」\n「別的單位，不會打這支。」']])],
 '102':['打字房','xu',()=>rep(0,[['none','打字聲。沒有人說話。\n你喂了一聲，打字聲停了。','打字房有人接，不講話。'],['none','打字聲。這次你沒有出聲。\n打完一行，停下來，像在等你。'],['ning','「……打字房。」\n很輕。然後又是打字聲。','接過一次電話，聲音很輕。'],['none','響一聲就接了。\n打字聲比平常慢，像在抄什麼。'],['ning','「你今天……會早一點嗎。」\n你還沒有回答，她先掛了。','問我今天會不會早一點。']])],
 '100':['警衛室','xu',()=>rep(0,[['xu','「警衛室。」\n「副控室喔？我這邊看，你那間燈是關的。」'],['xu','「有人找你？沒有啊。」\n「本子上沒有。」'],['xu','「樓下那輛白車喔，有證的啦。」\n「什麼證我就沒看了。」'],['xu','「今天換我。原本那個調走了。」\n「調去哪？他沒有講，我也沒有問。」'],['xu','「你還在樓上？」\n翻紙的聲音。「本子上寫，你十點就走了。」','本子上寫，我十點就走了。']])],
 '23308':['余太太','wife',()=>['wife','麵糰摔在桌上的聲音。\n「我四點才開門。你要什麼，我先留起來。」']],
 '20733':['小許','none',()=>(S.dl||{})['20733']!=null?['none','通話中。']:['none','「您撥的號碼是空號，請查明後再撥。」']]};
// 電話簿上沒寫的：各地的緊急電話、報時、氣象、查號。欠費也打得通
Object.assign(WHO,{
 '119':['119','xu',()=>rep(0,[['xu','「119，火警還是救護？」\n「都不是？那你不要佔線喔。」'],['xu','「119。」\n「電視台喔？剛剛有人打來說沒事了。」\n「……不是你打的？」'],['xu','「119，請說地址。」\n你說了地址。\n「那邊的，我們要先問過才能去。」'],['none','「線路忙碌中，請不要掛斷。」\n「線路忙碌中，請不要掛斷。」'],['xu','「又是電視台。」\n「你們自己開窗戶，不要坐電梯。」']])],
 '110':['110','xu',()=>rep(0,[['xu','「派出所。」\n「你說看到什麼？」\n「電視沒有播啊。」'],['xu','「派出所。你姓什麼？」\n筆停了一下。「喔。好，知道了。」'],['xu','「要報案，明天帶證件過來。」\n「晚上不受理。」'],['xu','「派出所。」\n「你小聲一點，我這邊有人。」'],['none','有人接起來，沒有說話。\n背景是你桌上這台電視的聲音。']])],
 '117':['報時台','ning',()=>['ning','「下面音響，二十三點五十九分。」\n嘟。\n「下面音響，二十三點五十九分。」']],
 '166':['氣象台','ning',()=>['ning','「今晚，有霧。明天，有霧。」\n「後天，」\n錄音帶轉完了。']],
 '104':['查號台','ning',()=>['ning','「查號台您好，請問查哪裡？」\n你報了自己的名字。\n「有兩支喔，您要哪一支？」']],
 '911':['911','none',()=>['xu','「911, what is your emergency?」\n你說了電視台的名字。\n「……Where is that?」']],
 '999':['999','none',()=>['ning','「Emergency. Police, fire or ambulance?」\n你還沒開口。\n「Is someone in the room with you?」']],
 '112':['112','none',()=>['ning','對方講的話，你一句也聽不懂。\n你講的，她也聽不懂。\n誰都沒有先掛。']],
 '000':['000','none',()=>['xu','「Triple zero. You right, mate?」\n聽得到鳥叫。那邊是白天。']],
 '995':['995','none',()=>['ning','「救護車是嗎？哪一座組屋？」\n「霧港？……你等一下，我問人。」\n沒有人再回來。']],
 '111':['111','none',()=>['xu','「Ambulance, fire or police?」\n「Sorry love, 這條線好遠，你再講一次？」']]});
// 亂打的：有人接，你打錯了。同一支再打，口氣就不一樣
const WR=[['xu','「喂？找誰？」\n「沒有這個人。你打錯了。」'],['wife','「你找誰啊？」\n「打錯了啦。幾點了你知不知道。」'],['ning','「喂。」是小孩的聲音。\n「我媽媽不在。你打錯了。」'],['xu','「麵店。打烊了。」\n「不是要叫麵？那你打錯了。」'],['wife','「喂，你今天比較晚喔。」\n「……啊，不是你。打錯了吧？」'],['none','電視開得很大聲。\n「喂？喂？……沒有啦，打錯的。」'],['xu','「你打幾號？」\n「差一號啦。那家搬走很久了。」'],['wife','「找他？他還沒回來。」\n「你是哪位？……喔，打錯了。」']],
WX=[['xu','「倉庫。」\n「找誰？這裡沒有這個人，你打錯分機了。」'],['none','機器的聲音很吵。\n「聽不到！打錯了啦！」'],['ning','「檔案室，下班了。」\n「你找誰？……沒有這個人。」'],['xu','「喂。」\n「你打錯了。這支不要再打。」']],
wrong=u=>{const D=DG(),k='x'+u,n=D[k]=(D[k]|0)+1,L=u.length>3?WR:WX,v=L[[...u].reduce((a,d)=>a*7+ +d,3)%L.length];return n<2?v:n<3?[v[0]=='none'?'xu':v[0],'「又是你。」\n「就跟你說打錯了。」']:['none','響一聲，被接起來，又掛掉了。']};
const DG=()=>S.dl||(S.dl={}),out=n=>n[0]=='2';
// ── 畫面 ──
let DC=null; // 白天在家裡打：自己的號碼本和回話
function dial(day){DC=day&&day.call?day:null;if(!DC&&(rg||busy))return;clearTimeout(tm);num='';rot=0;hold=anim=null;mode='tone';last=0;
 AR.innerHTML=`<div class="bgv dl"><div class="dbk"><h2>電話簿</h2>${DC?DC.rows:PACK.rows()}</div><div class="dph"><div class="dpl">${[...'1234567890'].map((d,i)=>{const a=(A0-27*i)*Math.PI/180;return`<b style="left:${150+Math.cos(a)*97.6}px;top:${150+Math.sin(a)*97.6}px">${d}</b>`}).join('')}</div><canvas width="150" height="150"></canvas>${[...'1234567890'].map((d,i)=>{const a=(A0-27*i)*Math.PI/180;return`<button data-dg="${i+1}" aria-label="${d}" style="left:${150+Math.cos(a)*97.6}px;top:${150+Math.sin(a)*97.6}px"></button>`}).join('')}<i class="dstop"></i></div><p class="dno"></p><div class="dtx" aria-live="polite"></div><button class="hset" aria-label="把話筒放回去"></button></div><div class="arb"><button id="arx">掛上電話</button></div>`;
 AR.hidden=false;hiss(.08,.4,1200);tone(170,.08,.2,'sine',90);$('arx').onclick=el('.hset').onclick=off;
 for(const b of AR.querySelectorAll('[data-dg]')){b.onpointerdown=e=>{if(anim||e.button)return;b.setPointerCapture(e.pointerId);hold={k:+b.dataset.dg,a:ang(e),t:0,mv:0}};b.onpointermove=e=>{if(!hold)return;const a=ang(e);let d=a-hold.a;d=(d+540)%360-180;hold.a=a;hold.t=Math.max(0,Math.min(TR(hold.k),hold.t+d));if(hold.t>5)hold.mv=1;rot=hold.t;tick();draw()};
  b.onpointerup=b.onpointercancel=()=>{const h=hold;hold=null;if(!h)return;if(h.mv){b.dataset.mv=1;let_(h.t>=TR(h.k)-12?h.k:0)}};b.onclick=()=>{if(b.dataset.mv){delete b.dataset.mv;return}auto(+b.dataset.dg)}}
 mode='mur';el('.dtx').classList.add('mur');say(el('.dtx'),DC?DC.mur:MU('tel'),'me',()=>{if(mode=='mur')mode='tone'});draw();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
const ang=e=>{const r=el('.dph canvas').getBoundingClientRect();return Math.atan2(e.clientY-r.y-r.height/2,e.clientX-r.x-r.width/2)*180/Math.PI};
const tick=()=>{const q=rot/13.5|0;if(q!=last){last=q;hiss(.012,.12,2600)}};
// 自動轉一個數字（點一下、鍵盤、手把）
const auto=k=>{if(anim||hold||mode=='ring'||mode=='talk')return;anim={k,to:TR(k),dir:1}};
// 放開：撥盤用一樣的速度轉回去，轉回幾格就響幾下
const let_=k=>{anim={k,to:0,dir:-1,p:0}};
function loop(){if(AR.hidden||!el('.dl'))return stop();raf=requestAnimationFrame(loop);const n=performance.now(),dt=Math.min(50,n-(back||n));back=n;if(rg)return off();
 if(mode=='tone'&&!num&&!anim&&n-hum>380){hum=n;tone(425,.42,.075,'sine')}
 if(!anim)return;rot+=anim.dir*dt*(anim.dir>0?.75:.42);if(anim.dir>0&&rot>=anim.to){rot=anim.to;tone(120,.03,.12,'square');const k=anim.k;let_(k)}else if(anim.dir<0){const q=anim.k&&Math.min(anim.k,Math.floor((TR(anim.k)-rot)/27+.2));if(anim.k&&q>anim.p){anim.p=q;tone(90,.02,.1,'square')}if(rot<=0){rot=0;const k=anim.k;anim=null;if(k)add(k%10)}}tick();draw()}
const stop=()=>{cancelAnimationFrame(raf);clearTimeout(tm);clearTimeout(sayT);hold=anim=null;back=0};
const off=()=>{stop();CALLBOX.close();hiss(.1,.5,700);AR.hidden=true;typeof view!='undefined'&&save()};
function add(d){if(mode=='ring'||mode=='talk')return;if(mode!='tone'||!num){num='';mode='tone';clearTimeout(sayT);el('.dtx').className='dtx';el('.dtx').replaceChildren()}num+=d;const L=/^[1490]/.test(num)?3:5;show();if(num.length==L){mode='ring';const u=num;tm=setTimeout(()=>ringing(u,u!='20733'?2:1),500)}}
const show_=n=>out(n)&&n.length>1?n[0]+'-'+n.slice(1):n,show=()=>{const e=el('.dno');if(e)e.textContent=show_(num)};
// 認得的人才看得到臉，其他都是影子
const FACE={'20417':'mom','27119':'ning','401':'boss','23308':'yu'};
function ringing(u,k){cur=u;if(out(u)&&S.n&&S.st&&S.st.tel!=null&&!S.st.tel)return ans('none','「您的外線因費用逾期，暫停使用。」');if(!k)return pick_(u);tone(440,1,.16,'sine');tone(480,1,.13,'sine');tm=setTimeout(()=>ringing(u,k-1),1900)}
function pick_(u){if(DC){const r=DC.call(u)||wrong(u);return ans(r[0],r[1],r[2])}const w=WHO[u];if(!w){const r=wrong(u);return ans(r[0],r[1])}const D=DG();if(D[u]==S.n&&u!='20733')return ans('none',u=='20417'||u=='27119'&&!S.f.ning?'響了很久。剛剛才講過，沒有人再接。':'沒有人接。');const r=w[2]();D[u]=S.n;if(r[2])(S.dn=S.dn||[]).push([w[0],r[2]]);if(u=='102')for(let i=0;i<14;i++)tm=setTimeout(()=>hiss(.02,.2,3000),i*130+(i>6?500:0));ans(r[0],r[1])}
const ans=(v,t,nm)=>{if(!el('.dl'))return;mode='talk';hiss(.05,.3,1500);if(v=='none'&&/忙線|通話中|空號|忙碌中|暫停使用|掛掉了/.test(t))for(let i=0;i<4;i++)tone(480,.24,.13,'sine',480,i*.48);CALLBOX.open({host:AR,name:nm||(WHO[cur]&&!DC?WHO[cur][0]:show_(cur)),face:FACE[cur],line:v=='none',voice:v,text:t,end:off})};
// 撥盤：GPT 畫的盤面不轉（光一直從左上來），轉的是十個洞。洞挖空，看得到下面的數字
const DISC=new Image();let face_=null;DISC.onload=()=>{const c=document.createElement('canvas');c.width=c.height=150;const q=c.getContext('2d');q.drawImage(DISC,0,0);face_=q.getImageData(0,0,150,150).data;draw()};DISC.src='%DIAL%';
function draw(){const cv=el('.dph canvas');if(!cv||!face_)return;const x=cv.getContext('2d'),I=x.createImageData(150,150),d=I.data;d.set(face_);
 for(let i=0;i<10;i++){const a=(A0-27*i+rot)*Math.PI/180,X=75+Math.cos(a)*48.8,Y=75+Math.sin(a)*48.8;for(let y=Math.floor(Y-14);y<Y+14;y++)for(let q=Math.floor(X-14);q<X+14;q++){const u=q+.5-X,v=y+.5-Y,e=Math.hypot(u,v),k=(y*150+q)*4;if(e>11.6)continue;if(e<10.3)d[k+3]=0;else{const c=u+v>5?[240,206,134]:[42,20,24];d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2]}}}
 x.putImageData(I,0,0)}
addEventListener('keydown',e=>{if(AR.hidden||!el('.dl')||e.repeat||e.metaKey||e.ctrlKey||e.altKey||!/^\d$/.test(e.key))return;e.preventDefault();e.stopImmediatePropagation();auto(+e.key||10)},true);
return{dial,WHO,call:u=>{cur=u;pick_(u)}}})();
