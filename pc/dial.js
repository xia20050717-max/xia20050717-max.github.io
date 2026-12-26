// ══ 桌上的轉盤電話：自己撥號。號碼看電話簿，真的要把洞轉到擋片再放開 ══
// 一個人一晚只講一次。電話費沒繳，外線打不出去，內線照樣通
const DIAL=(()=>{const el=t=>AR.querySelector(t),A0=-60,TR=k=>85+27*(k-1); // k：1 到 10，10 是 0。A0 是「1」的角度，TR 是轉到擋片要幾度
let rot=0,hold=null,num='',mode='tone',tm=0,raf=0,back=0,hum=0,last=0,anim=null;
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
const DG=()=>S.dl||(S.dl={}),out=n=>n[0]=='2';
// ── 畫面 ──
function dial(){if(rg||busy)return;clearTimeout(tm);num='';rot=0;hold=anim=null;mode='tone';last=0;
 AR.innerHTML=`<div class="bgv dl"><div class="dbk"><h2>電話簿</h2>${PACK.rows()}</div><div class="dph"><div class="dpl">${[...'1234567890'].map((d,i)=>{const a=(A0-27*i)*Math.PI/180;return`<b style="left:${150+Math.cos(a)*104}px;top:${150+Math.sin(a)*104}px">${d}</b>`}).join('')}</div><canvas width="150" height="150"></canvas>${[...'1234567890'].map((d,i)=>{const a=(A0-27*i)*Math.PI/180;return`<button data-dg="${i+1}" aria-label="${d}" style="left:${150+Math.cos(a)*104}px;top:${150+Math.sin(a)*104}px"></button>`}).join('')}<i class="dstop"></i></div><p class="dno"></p><div class="dtx" aria-live="polite"></div></div><div class="arb"><button id="arx">掛上電話</button></div>`;
 AR.hidden=false;hiss(.08,.4,1200);tone(170,.08,.2,'sine',90);$('arx').onclick=off;
 for(const b of AR.querySelectorAll('[data-dg]')){b.onpointerdown=e=>{if(anim||e.button)return;b.setPointerCapture(e.pointerId);hold={k:+b.dataset.dg,a:ang(e),t:0,mv:0}};b.onpointermove=e=>{if(!hold)return;const a=ang(e);let d=a-hold.a;d=(d+540)%360-180;hold.a=a;hold.t=Math.max(0,Math.min(TR(hold.k),hold.t+d));if(hold.t>5)hold.mv=1;rot=hold.t;tick();draw()};
  b.onpointerup=b.onpointercancel=()=>{const h=hold;hold=null;if(!h)return;if(h.mv){b.dataset.mv=1;let_(h.t>=TR(h.k)-12?h.k:0)}};b.onclick=()=>{if(b.dataset.mv){delete b.dataset.mv;return}auto(+b.dataset.dg)}}
 mode='mur';el('.dtx').classList.add('mur');say(el('.dtx'),MU('tel'),'me',()=>{if(mode=='mur')mode='tone'});draw();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
const ang=e=>{const r=el('.dph canvas').getBoundingClientRect();return Math.atan2(e.clientY-r.y-r.height/2,e.clientX-r.x-r.width/2)*180/Math.PI};
const tick=()=>{const q=rot/13.5|0;if(q!=last){last=q;hiss(.012,.12,2600)}};
// 自動轉一個數字（點一下、鍵盤、手把）
const auto=k=>{if(anim||hold||mode=='ring')return;anim={k,to:TR(k),dir:1}};
// 放開：撥盤用一樣的速度轉回去，轉回幾格就響幾下
const let_=k=>{anim={k,to:0,dir:-1,p:0}};
function loop(){if(AR.hidden||!el('.dl'))return stop();raf=requestAnimationFrame(loop);const n=performance.now(),dt=Math.min(50,n-(back||n));back=n;if(rg)return off();
 if(mode=='tone'&&!num&&!anim&&n-hum>380){hum=n;tone(425,.4,.018,'sine')}
 if(!anim)return;rot+=anim.dir*dt*(anim.dir>0?.75:.42);if(anim.dir>0&&rot>=anim.to){rot=anim.to;tone(120,.03,.12,'square');const k=anim.k;let_(k)}else if(anim.dir<0){const q=anim.k&&Math.min(anim.k,Math.floor((TR(anim.k)-rot)/27+.2));if(anim.k&&q>anim.p){anim.p=q;tone(90,.02,.1,'square')}if(rot<=0){rot=0;const k=anim.k;anim=null;if(k)add(k%10)}}tick();draw()}
const stop=()=>{cancelAnimationFrame(raf);clearTimeout(tm);clearTimeout(sayT);hold=anim=null;back=0};
const off=()=>{stop();hiss(.1,.5,700);AR.hidden=true;typeof view!='undefined'&&save()};
function add(d){if(mode=='ring')return;if(mode!='tone'||!num){num='';mode='tone';clearTimeout(sayT);el('.dtx').className='dtx';el('.dtx').replaceChildren()}num+=d;const L=out(num)?5:num[0]=='1'||num[0]=='4'?3:5;show();if(num.length==L){mode='ring';const u=num;tm=setTimeout(()=>ringing(u,WHO[u]&&u!='20733'?2:1),500)}}
const show=()=>{const e=el('.dno');if(e)e.textContent=out(num)&&num.length>1?num[0]+'-'+num.slice(1):num};
function ringing(u,k){if(out(u)&&S.n&&S.st&&S.st.tel!=null&&!S.st.tel)return ans('none','「您的外線因費用逾期，暫停使用。」');if(!k)return pick_(u);tone(440,.9,.05,'sine');tone(480,.9,.04,'sine');tm=setTimeout(()=>ringing(u,k-1),1900)}
function pick_(u){const w=WHO[u];if(!w)return ans('none','「您撥的號碼是空號，請查明後再撥。」');const D=DG();if(D[u]==S.n&&u!='20733')return ans('none',u=='20417'||u=='27119'&&!S.f.ning?'響了很久。剛剛才講過，沒有人再接。':'沒有人接。');const r=w[2]();D[u]=S.n;if(r[2])(S.dn=S.dn||[]).push([w[0],r[2]]);if(u=='102')for(let i=0;i<14;i++)tm=setTimeout(()=>hiss(.02,.2,3000),i*130+(i>6?500:0));ans(r[0],r[1])}
const ans=(v,t)=>{const e=el('.dtx');if(!e)return;mode='talk';hiss(.05,.3,1500);say(e,t,v,()=>{mode='done'})};
// 撥盤：外圈有明暗，十個洞挖空，看得到下面的數字
function draw(){const cv=el('.dph canvas');if(!cv)return;const x=cv.getContext('2d'),I=x.createImageData(150,150),d=I.data,P=[[42,20,24],[114,64,40],[200,146,72],[246,220,140]],Y=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],H=[];for(let i=0;i<10;i++){const a=(A0-27*i+rot)*Math.PI/180;H.push([75+Math.cos(a)*52,75+Math.sin(a)*52])}
 for(let y=0;y<150;y++)for(let q=0;q<150;q++){const a=q+.5-75,b=y+.5-75,r=Math.hypot(a,b);if(r>70)continue;let v;if(r<25)v=r>23?.2:2.9-(a+b)*.02;else{v=1.75-(a+b)/70*.75;if(r>68)v=.1;else if(r>66)v+=.7;else if(r<27)v=.2;let hit=0;for(const h of H){const e=Math.hypot(q+.5-h[0],y+.5-h[1]);if(e<11){hit=1;break}if(e<13){v=(q-h[0]+y-h[1])>0?3:.3;break}}if(hit)continue}
  const p=P[Math.max(0,Math.min(3,Math.round(v+(Y[(y&3)*4+(q&3)]-7.5)/16)))],i=(y*150+q)*4;d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2];d[i+3]=255}
 x.putImageData(I,0,0)}
addEventListener('keydown',e=>{if(AR.hidden||!el('.dl')||e.repeat||e.metaKey||e.ctrlKey||e.altKey||!/^\d$/.test(e.key))return;e.preventDefault();e.stopImmediatePropagation();auto(+e.key||10)},true);
return{dial,WHO}})();
