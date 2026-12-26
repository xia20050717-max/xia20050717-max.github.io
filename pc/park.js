// ══ 拖紙的手感 ══
// 過了邊界還拉得動一點，越拉越重，放手彈回來。拖上層板就縮成小張放著，點一下或拖下來變回原樣
const PARK=(()=>{const T=$('tbl'),G=$('game'),rub=d=>Math.sign(d)*30*(1-1/(Math.abs(d)/70+1)),set=(e,x,y)=>{e.style.setProperty('--x',x+'px');e.style.setProperty('--y',y+'px')},ret=new WeakMap(),can=e=>e.matches('.fm,#cardbox,#nb');
const small=(e,on)=>{if(on){e.style.setProperty('--ms',Math.min(60/e.offsetHeight,84/e.offsetWidth).toFixed(3));if(!e.classList.contains('mini'))hiss(.04,.15,2200)}e.classList.toggle('mini',!!on);T.classList.toggle('shl',!!T.querySelector('.mini'))};
const ease=(e,x,y)=>{e.classList.add('bk0');set(e,x,y);window.setTimeout(()=>e.classList.remove('bk0'),260)};
function grab(m,p){m.p0=p;if(!can(m.el))return;if(m.el.classList.contains('mini')){const r=m.r,cx=r.x+r.width/2,cy=r.y+r.height/2,w=m.el.offsetWidth,h=m.el.offsetHeight;m.was=1;m.r=new DOMRect(cx-w/2,cy-h/2,w,h);m.dx=m.x-cx;m.dy=m.y-cy}else ret.set(m.el,p)}
function move(m,e,x,y,X,Y){const c=can(m.el),r=m.r;m.up=c&&e.clientY<104&&e.clientX>320;if(c)small(m.el,m.up);
 if(m.up){m.hx=m.ox+e.clientX-r.x-r.width/2;m.hy=m.oy+e.clientY-r.y-r.height/2;return set(m.el,m.hx,m.hy)}
 m.hx=m.ox+X;m.hy=m.oy+Y;const a=m.hx+rub(x-X),b=m.hy+rub(y-Y);if(c)set(m.el,a,b);else{m.el.style.setProperty('--fx',a+'px');m.el.style.setProperty('--fy',b+'px')}}
// 放手。回傳 1：已經放好了，後面的規則不用再跑
function land(m,e){if(!can(m.el)){m.el.style.setProperty('--fx',m.hx+'px');m.el.style.setProperty('--fy',m.hy+'px');return 0}
 if(m.up&&e.type=='pointerup'){const r=m.r,k=+m.el.style.getPropertyValue('--ms'),w=m.el.offsetWidth*k/2,h=m.el.offsetHeight*k/2,X=Math.max(346+w,Math.min(944-w,e.clientX));ease(m.el,m.ox+X-r.x-r.width/2,m.oy+110-h-r.y-r.height/2);tone(200,.04,.1);return 1}
 small(m.el,0);if(m.up){const p=ret.get(m.el)||[0,0];ease(m.el,p[0],p[1]);return 1}ease(m.el,m.hx,m.hy);return 0}
const back=e=>{small(e,0);const p=ret.get(e)||[0,0];ease(e,p[0],p[1]);hiss(.05,.2,1500)},all=()=>{for(const e of T.querySelectorAll('.mini'))small(e,0)};
// 小張：點一下拿回桌上，不會點到上面的欄位
let dn=null;T.addEventListener('pointerdown',e=>{const m=e.target.closest('.mini');dn=m&&[m,e.clientX,e.clientY]},true);
T.addEventListener('click',e=>{const m=e.target.closest('.mini');if(!m)return;e.stopPropagation();e.preventDefault();if(dn&&dn[0]==m&&Math.hypot(e.clientX-dn[1],e.clientY-dn[2])<9)back(m)},true);
// 拿起印章、換下一件的時候，都先回到桌上
CK.si(()=>{const L=T.querySelectorAll('.mini:not(.dr)');if(L.length&&(!S||S.ph!='card'||document.querySelector('#tray .sp.up')))L.forEach(back);T.classList.toggle('shl',!!T.querySelector('.mini'))},120);
return{grab,move,land,all,back}})();
