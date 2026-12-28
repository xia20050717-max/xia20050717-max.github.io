// ══ 回家：每一夜第一次到家，先站在玄關，按「進門」才是媽媽的對話。住院時直接進病房 ══
if(LS){const W=new Image();W.src='%ENTRY%';
const arrive=()=>{
 S.ph='hm';save();show('arrival','mus','<button id="homeenter">進門</button>','room');
 const cv=view.cv,b=$('homeenter'),ctx=cv.getContext('2d'),started=performance.now();
 cv.width=480;cv.height=270;cv.setAttribute('aria-label','凌晨回到家，門裡透出餐桌上的燈光');
 let entered=false;
 const go=()=>{if(entered||!b.isConnected)return;entered=true;S.ha=S.n;save();hiss(.18,.12,800);tone(120,.055,.045,'triangle',78);homeNight()};
 b.onclick=cv.onclick=go;
 view.fx=()=>{
  const z=still?1:1.026-.026*Math.min(1,(performance.now()-started)/1000);
  ctx.fillStyle='#160c16';ctx.fillRect(0,0,480,270);
  if(W.complete&&W.naturalWidth){ctx.imageSmoothingEnabled=false;ctx.drawImage(W,240-240*z,135-135*z,480*z,270*z);
   // 電費未繳：同一間屋子沒有那麼亮，保留少量窗外曙光。
   if(S.dim){ctx.fillStyle='rgba(15,11,24,.50)';ctx.fillRect(0,0,480,270)}
  }else{ctx.fillStyle='#392a29';ctx.fillRect(150,20,180,215);ctx.fillStyle='#846244';ctx.fillRect(208,65,90,155);ctx.fillStyle='#20151b';ctx.fillRect(240,72,40,125)}
 };
 view.fx();
};
 const h0=homeNight;homeNight=()=>!S.hos&&S.ha!==S.n?cut(arrive):h0()}
