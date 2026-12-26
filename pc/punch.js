// ══ 打卡：整頁的打卡鐘。卡片自己飛進插卡口，印上時間、彈回來，停一下就接下一個畫面 ══
{const W=new Image();W.src='%CLOCK%';
const clock=(cv,k)=>{cv.width=480;cv.height=270;const q=cv.getContext('2d');q.imageSmoothingEnabled=false;return t=>{if(!W.naturalWidth)return;q.globalAlpha=1;q.drawImage(W,0,0,5,270,0,0,20,270);q.save();q.translate(20,0);q.drawImage(W,0,0,480,270);
 const b=(X,Y,w,h,c)=>{q.fillStyle=c;q.fillRect(Math.round(X),Math.round(Y),w,h)},T=((k?pout(S.n):PIN[S.n])||'04:05').split(':'),m=+T[1]+t/60,h=+T[0]%12+m/60;
 // 指針
 const H=(a,l,w,c,s=0)=>{const X=Math.sin(a),Y=-Math.cos(a);for(let d=s;d<=l;d+=.5)b(150+X*d-w/2+.5,76+Y*d-w/2+.5,w,w,c)};
 H(h*.5236,20,3,'#2c161c');H(m*.10472,30,2,'#2c161c');H((still?0:t|0)*.10472,32,1,'#b3200f',-7);b(148,74,4,4,'#2c161c');
 // 打完以後，鐘的燈亮一下；你的卡也只有現在不在架子上
 const u=pT?performance.now()-pT:-1,on=u>PNT[0];b(178,174,4,4,on?'#ffd98a':t%1.6<.8?'#b3200f':'#5a1712');b(179,174,1,1,on?'#fff0bb':'#edab78');
 if(on&&u<PNT[0]+110){q.globalAlpha=.3;b(106,146,88,54,'#ffe9b4');q.globalAlpha=1}
 q.restore();q.globalAlpha=.13;b(235,0,245,270,'#130c19');q.globalAlpha=1;
 // 天快亮了，燈光比較冷
 if(k){q.globalAlpha=.2;b(0,0,480,270,'#2c3470');q.globalAlpha=1}}};
if(LS){PNT[0]=620;PNT[1]=2350;
 punchFx=()=>{const c=document.querySelector('.pcd');if(!c||still)return;$('page').classList.add('fly');const G=$('page').getBoundingClientRect(),z=G.width/960,r=c.getBoundingClientRect(),s=.52,w=r.width/z,h=r.height/z,X=340-((r.x-G.x)/z+w/2),Y=v=>v-((r.y-G.y)/z+h/2),at=(v,cut)=>({transform:`translate(${X}px,${Y(v)}px) rotate(0deg) scale(${s})`,clipPath:`inset(0 0 ${cut}% 0)`}),y0=312-h*s/2,dn=h*s*.45;
  c.animate([{transform:'none',clipPath:'inset(0 0 0% 0)',easing:'steps(9)'},{...at(y0,0),offset:.3,easing:'steps(3)'},{...at(y0+dn,45),offset:.44},{...at(y0+dn+3,48),offset:.47},{...at(y0+dn,45),offset:.56,easing:'steps(3)'},{...at(y0,0),offset:.68,easing:'steps(9)'},{transform:'none',clipPath:'inset(0 0 0% 0)'}],{duration:1380})};
 punchUI=k=>{const P=$('page'),b=$('pun'),c=P.querySelector('.pcd'),s=document.createElement('button');P.classList.add('pun');P.classList.toggle('out',!!k);view.fx=clock(view.cv,k);view.cv.setAttribute('aria-label','打卡鐘和卡片架');s.className='slo';s.setAttribute('aria-label','把卡片插進打卡鐘');s.onclick=c.onclick=()=>{if(!b.disabled)b.click()};const n=c.querySelector('.pn');if(n){n.classList.add('punch-rule');c.after(n)}P.append(s);view.fx(1)};
 const s0=show;show=(...a)=>{$('page').classList.remove('pun','fly','out');s0(...a)}}
}
