// ══ 橫版：手把。左搖桿推一隻手當游標，A 就是滑鼠左鍵，所以滑鼠能做的事手把都能做 ══
if(LS)PCS.pad=(()=>{
const W=window,H=document.createElement('div');H.id='hand';H.popover='manual';H.innerHTML='<i></i>';document.body.append(H);
let x=480,y=300,on=false,ps=false,was=[],dn=null,ov=null,last=0,vx=0,rep=0,wh=0,top_=null,lk=0;
const ID_=77,PSN={A:'✕',B:'○',X:'□',Y:'△',LB:'L1',RB:'R1','☰':'OPTIONS'},name=s=>ps?s.replace(/☰|\b(LB|RB|[ABXY])\b/g,k=>PSN[k]):s;
const at=()=>document.elementFromPoint(x,y)||document.body;
const fire=(el,type,o={})=>el.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,composed:true,pointerId:ID_,pointerType:'touch',isPrimary:true,clientX:x,clientY:y,button:type=='pointermove'?-1:0,buttons:dn?1:0,...o}));
// 三個印章左上角的按鈕名字
const tg_=[['bk','LB',2],['be','X',108],['bp','RB',214]].map(([i,n,l])=>{const e=document.createElement('span');e.className='padk';e.style.left=l+'px';$('tray').append(e);return[e,n,i]});
function show(){if(on)return;on=true;document.documentElement.classList.add('padon');for(const[e,n]of tg_)e.textContent=name(n);raise();if(PCS.D.open)PCS.D.querySelector('[data-t="1"]')?.click()}
function hide(){if(!on)return;on=false;up_(1);document.documentElement.classList.remove('padon');try{H.hidePopover()}catch(e){}}
// 對話框打開時，手要重新排到最上面
function raise(){const t=[...document.querySelectorAll('dialog[open]')].map(e=>e.id).join()+on;if(t==top_)return;top_=t;if(!on)return;try{H.hidePopover();H.showPopover()}catch(e){}}
const put=()=>{x=Math.max(2,Math.min(955,x));y=Math.max(2,Math.min(536,y));H.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`};
function move(){put();const t=dn?dn.el:at();fire(t,'pointermove');const h=dn?null:hot_(at());if(h!=ov){ov?.classList.remove('hov');ov=h;ov?.classList.add('hov');H.classList.toggle('on',!!h)}}
function down_(){if(dn)return;const el=at();dn={el,x,y};H.classList.add('dn');fire(el,'pointerdown');el.closest?.('button,[tabindex]')?.focus?.({preventScroll:true})}
function up_(cancel){if(!dn)return;const d=dn;dn=null;H.classList.remove('dn');fire(d.el.isConnected?d.el:document.body,cancel?'pointercancel':'pointerup');if(cancel||!d.el.isConnected)return;let t=at();while(t&&!t.contains(d.el))t=t.parentElement;if(!t||t==document.body||t==document.documentElement)return;t.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,composed:true,detail:1,clientX:x,clientY:y}))}
// ── 點得到的東西：十字鍵在它們之間跳，游標靠近時會慢下來 ──
const Q='button,a[href],[role=button],input,textarea,[tabindex="0"],.fm [data-k],#cardbox [data-k],#mm .rw,#tv [data-k],#cardbox .pk,#ltr,#ctb',hot_=e=>e&&e.closest&&e.closest(Q);
function spots(){const R=[];for(const e of document.querySelectorAll(Q)){if(e.disabled||e.closest('#ad,#adT'))continue;const r=e.getBoundingClientRect(),a=r.x+r.width/2,b=r.y+r.height/2;if(!r.width||a<0||a>960||b<0||b>540)continue;const h=document.elementFromPoint(a,b);if(h&&(e==h||e.contains(h)||hot_(h)==e))R.push([a,b,e])}return R}
function jump(dx,dy){let best=null,bs=1e9;for(const[a,b]of spots()){const u=a-x,v=b-y,f=u*dx+v*dy,s=Math.abs(u*dy)+Math.abs(v*dx);if(f<6||s>f*2.2+30)continue;const c=f+s*2;if(c<bs){bs=c;best=[a,b]}}if(best){[x,y]=best;move()}else if(dy&&!dn&&!document.querySelector('dialog[open]'))LSP.look(dy<0)}
// ── 右搖桿：捲得動就捲，捲不動就是抬頭低頭 ──
const scr=()=>{const ok=e=>e&&e.scrollHeight>e.clientHeight+3&&/auto|scroll/.test(getComputedStyle(e).overflowY);for(let e=at();e;e=e.parentElement)if(ok(e))return e;return[...document.querySelectorAll('#over .bd,#rp,#rx,#talk,#slip,#set section,.arp')].find(e=>PCS.see(e)&&ok(e))};
function stamp_(id){const b=$(id);if(dn||$('over').hidden===false||document.querySelector('dialog[open]')||turned||!b||b.hidden||b.disabled||!PCS.see(b))return;if(LSP.up){LSP.look(0);return}const f=document.querySelector('#fo .fm');PCS.tap(b);
 window.setTimeout(()=>{if(b.classList.contains('up')&&f){const r=f.getBoundingClientRect();x=r.x+r.width*.55;y=Math.min(r.y+r.height*.62,430);move()}},60)}
function press(i){if(i==0)down_();else if(i==1){if(dn)up_(1);else PCS.back()}else if(i==2)stamp_('be');else if(i==4)stamp_('bk');else if(i==5)stamp_('bp');else if(i==3){if(!dn&&!document.querySelector('dialog[open]'))LSP.look(!LSP.up)}else if(i==9){up_(1);if(PCS.D.open)PCS.D.close();else if(CK.on)unpause();else if(!PB.hidden)pause();else PCS.open()}else if(i>11&&i<16)dpad(i)}
const dpad=i=>jump(i==14?-1:i==15?1:0,i==12?-1:i==13?1:0);
function rumble(p,ms){if(!on||!PCS.O.r)return;const g=pick_();g?.vibrationActuator?.playEffect?.('dual-rumble',{duration:ms,strongMagnitude:p,weakMagnitude:p*.6}).catch(()=>{})}
let cur=-1;const pick_=()=>{let L=[];try{L=[...navigator.getGamepads()].filter(g=>g&&g.connected&&g.mapping=='standard')}catch(e){}const act=L.find(g=>g.index!=cur&&g.buttons.some(b=>b.pressed));if(act)cur=act.index;return L.find(g=>g.index==cur)||L[0]};
const dz=(a,b)=>{const m=Math.hypot(a,b);if(m<.18)return[0,0];const k=Math.min(1,(m-.18)/.78)**1.7/m;return[a*k,b*k]};
function tick(t){W.requestAnimationFrame(tick);const dt=Math.min(50,t-last);last=t;const G=pick_();if(!G||document.hidden){if(was.length){was=[];up_(1)}return}
 ps=/054c|sony|dualsense|dualshock|playstation/i.test(G.id);const B=G.buttons.map(b=>b.pressed),[ax,ay]=dz(G.axes[0]||0,G.axes[1]||0),[,ry]=dz(0,G.axes[3]||0);
 if(ax||ay||ry||B.some((b,i)=>b&&!was[i])){if(!on){show();put()}}
 if(!on){was=B;return}raise();
 if(ax||ay){const v=(!dn&&hot_(at())?.3:.62)*dt;x+=ax*v;y+=ay*v;move()}
 B.forEach((b,i)=>{if(b&&!was[i]){press(i);if(i>11)rep=t+380}else if(!b&&was[i]&&i==0)up_()});
 for(let i=12;i<16;i++)if(B[i]&&was[i]&&t>rep){rep=t+140;dpad(i)}
 if(ry){const s=scr();if(s)s.scrollTop+=ry*dt*.7;else if(Math.abs(ry)>.5&&!lk&&!dn){lk=1;LSP.look(ry<0)}}else lk=0;
 was=B;const k=$('lk')?.firstChild;if(k&&k.textContent!=name('Y'))k.textContent=name('Y')}
W.requestAnimationFrame(tick);
// 一碰滑鼠就換回滑鼠
addEventListener('pointermove',e=>{if(on&&e.isTrusted&&e.pointerType=='mouse'&&Math.hypot(e.movementX,e.movementY)>2){hide();const k=$('lk')?.firstChild;if(k)k.textContent=LSP.up?'S':'W'}},true);
addEventListener('blur',()=>up_(1));
return{rumble,name,get on(){return on}}})();
