// ══ 身體：眨眼、頭痛、昏倒。只有畫面和聲音，不改錢、信任和判定 ══
// 借鑒：SCP 收容失效（眼睛閉上時東西才會動）、失憶症（不給數字、效果收斂、不處罰）、星露谷（撐太晚會倒，醒來少了一段時間）
const BODY=(()=>{
if(!LS)return{blink(){},ache(){},faint(){}};
const G=$('game'),E=document.createElement('div');E.id='eyz';E.setAttribute('aria-hidden','true');E.innerHTML='<i class="ez_b"></i><i class="ez_v"></i><i class="ez_u"></i><i class="ez_d"></i>';
const M=document.createElement('p');M.id='ezm';M.className='mut';M.setAttribute('role','status');M.hidden=true;G.append(E,M);const[B,V,U,L]=E.children;
let busy_=0,run=0,tp=0,due=0,mt=0;const wait=ms=>new Promise(r=>setTimeout(r,ms));
// 上下眼皮：0 全開，1 全閉
const lid=(v,ms)=>{for(const[e,d]of[[U,-1],[L,1]]){e.style.transition=`transform ${ms}ms ${v?'ease-in':'ease-out'}`;e.style.transform=`translateY(${d*(1-v)*104}%)`}return wait(ms)};
const line=(t,ms=2600)=>{M.innerHTML=t.replace('|','<br>');M.hidden=false;clearTimeout(mt);mt=setTimeout(()=>{M.hidden=true},ms)};
// 有多累：夜數、昨晚加班、今晚加班、審到後面
const tired=()=>S.n+(S.fk?2:0)+ovk()+(S.i>3?1:0);
// 桌前沒有別的事在發生，手上也沒有拿東西
const calm=()=>!busy&&S&&S.d&&S.ph=='card'&&!turned&&!CK.on&&!document.hidden&&$('over').hidden&&$('arc').hidden&&['fax','call','sht','dw'].every(i=>$(i).hidden)&&!$('tup')&&!$('lub')&&!document.querySelector('dialog[open],#tray .sp.up,#tray .sp.away')&&!down_&&!G.classList.contains('tvo');
let down_=0;addEventListener('pointerdown',()=>{down_=1;tp=performance.now()},true);for(const t of['pointerup','pointercancel','blur'])addEventListener(t,()=>{down_=0;tp=performance.now()},true);
const idle=()=>performance.now()-tp;
// 閉眼的那一下，層板上的照片和茶杯換了位置。一夜一次，第三夜起
const swap=()=>{const D={pic:2,cup:3},s={...D,...S.shl};if(S.n<2||S.swn===S.n||s.pic<0||s.cup<0)return;S.swn=S.n;S.shl={...S.shl,pic:s.cup,cup:s.pic};save();g.save();LSP.ledge($('lg'));g.restore()};
async function blink(f){if(busy_||still)return;busy_=1;const h=f?1:Math.min(1,tired()/6);await lid(1,70+h*90);if(!f&&h>.4)swap();await wait(30+h*150);await lid(0,110+h*190);busy_=0}
const beat=()=>{tone(62,.16,.34,'sine',40);tone(54,.14,.22,'sine',36,.24)};
async function ache(f){if(busy_)return;busy_=1;const r=++run;if(!f){S.hdn=S.n;save()}E.classList.add('ac');tone(3150,6.2,.022,'sine',3080);tone(3172,6.2,.014,'sine',3120);
 for(let i=0;i<6&&r==run;i++){beat();if(!still){V.animate([{opacity:.45},{opacity:.95,offset:.16},{opacity:.6,offset:.4},{opacity:.45}],{duration:1000});B.animate([{opacity:.6},{opacity:1,offset:.16},{opacity:.6}],{duration:1000})}if(i==1)line(['太陽穴一跳一跳的。','字有兩層。|閉一下眼睛又好了。','後腦很重，|像有人用手按著。'][S.n%3]);if(i==4&&!still){await lid(1,220);await wait(260);await lid(0,420);await wait(100)}else await wait(1000)}
 E.classList.remove('ac');busy_=0}
async function faint(f){if(busy_)return;busy_=1;run++;if(!f){S.ftd=S.n+1;save()}E.classList.add('fa','ac');const W=$('wld'),T0=on?.9:0,duck=(v,s)=>{if(bus&&ac){const t=ac.currentTime;bus.gain.cancelScheduledValues(t);bus.gain.setValueAtTime(bus.gain.value,t);bus.gain.linearRampToValueAtTime(v,t+s)}};
 tone(3150,3.4,.03,'sine',2700);beat();line('燈是不是暗了一點。',1700);await wait(900);beat();await lid(.62,520);await lid(.18,380);beat();
 const A=still?null:W.animate([{transform:'none'},{transform:'rotate(-3deg) translate(-8px,-26px)',offset:.45},{transform:'rotate(-9deg) translate(-30px,-150px) scale(1.12)'}],{duration:1500,easing:'ease-in',fill:'forwards'});
 await wait(500);await lid(1,900);tone(70,.22,.6,'sine',34);hiss(.16,.5,500);duck(.12*T0,.5);await wait(1700);
 hiss(.1,.5,420);await wait(560);hiss(.1,.6,420);await wait(560);hiss(.1,.7,420);await wait(900);hiss(.5,.35,1500);await wait(900);A?.cancel();duck(T0,1.6);
 await lid(.45,700);await lid(.85,350);await wait(260);await lid(0,1000);E.classList.remove('ac');line('臉貼在稿子上。|袖子沾到印泥。',2600);await wait(2700);line('肩膀上多了一件外套。|不是我的。',3000);E.classList.remove('fa');busy_=0;due=0}
for(const t of['keydown','keyup'])addEventListener(t,e=>{if(E.classList.contains('fa')){e.preventDefault();e.stopImmediatePropagation()}},true);
const nx=()=>performance.now()+(24-Math.min(6,tired())*2.6)*1000*(.7+Math.random()*.7);
setInterval(()=>{if(busy_||!PCS.O.b||!S||!S.d)return;if(!calm()){due=0;return}if(!due){due=nx();return}const w=tired(),n=performance.now();
 if(w>5&&S.i>2&&!S.ftd&&S.hdn===S.n&&S.hdi!==S.i&&idle()>3500)return faint();
 if(w>2&&S.i>1&&S.hdn!==S.n&&idle()>2500&&Math.random()<.02){S.hdi=S.i;return ache()}
 if(n>due&&idle()>400){due=nx();blink()}},300);
return{blink,ache,faint,tired}})();
