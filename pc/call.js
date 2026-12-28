// ══ 電話的對話框：每一通都一樣大、一樣位置，固定占畫面下半部（960×270）。左邊是人，中間是話，右邊是按鈕 ══
// 打進來的電話本來就寫在 #call 裡，加上 class="tel" 就套用（樣式在 land.css）。自己撥出去的、早上阿寧那通，用這裡的 open 借同一個框
if(LS)globalThis.CALLBOX=(()=>{
let o=null;
const wave=t=>{for(let i=0;i<26;i++){const a=Math.abs(sn(i*.8+t*8)*sn(t*2+i*.3))*(lip()>0?8:.6);r(82+i*3,116-a,2,a*2+1,235)}},
 room=()=>{sky(24,60);gl(170,20,90,.35);for(let i=0;i<9;i++)r(i*36,0,2,135,40)};
// 認得的人：臉放大，手拿話筒
SC.call=t=>{room();const q=sn(t*9)*sn(t*2.1);face(120+sn(t*.7),58,40,who,{m:still?0:lip()*.2,look:sn(t*.4)>.6?1:0,blink:who!='boss'&&t%4<.13});wave(t)};
// 不認得的人：只有影子；沒有人說話：空的
SC.shade=t=>{room();const y=still?0:sn(t*.8);p(12,62,135,70,110,98,98,142,98,170,110,178,135);r(110,80+y,20,24,12);c(120,64+y,21,27,12);wave(t)};
SC.line=t=>{room();wave(t)};
function open({host,name,face:f,line,voice,text,end}){close();const B=$('call');o={B,at:B.parentNode,nx:B.nextSibling,view,t0,who};
 host.append(B);B.innerHTML=`<canvas id="cv" width="240" height="135" role="img" aria-label="${f||!line?'電話那頭的人':'電話那頭沒有人'}"></canvas><div id="cb" class="tel"><h2></h2><p id="ct"></p><button id="cx" hidden>掛上電話</button></div>`;B.querySelector('h2').textContent=name;B.hidden=false;
 if(f)who=f;view={cv:$('cv'),sc:line&&(!f||voice=='none')?'line':f?'call':'shade',pal:f=='boss'?'red':f?'mus':'nit'};t0=performance.now();nmSet('#cb h2',0);
 play($('ct'),text,voice,()=>{const x=$('cx');if(x)x.hidden=false});$('cx').onclick=e=>{e.stopPropagation();hiss(.12,.6,700);close();end&&end()}}
function close(){if(!o)return;const{B,at,nx,view:v,t0:t,who:w}=o;o=null;B.hidden=true;B.innerHTML='';at.insertBefore(B,nx);view=v;t0=t;who=w}
return{open,close,get on(){return!!o}}})();
