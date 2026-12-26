// 每一件的證件都蓋得到印章；稿子和證件放在層板時，墨不會落在原本的位置；通知單放上層板就留著
const{chromium}=require('playwright');require('/home/claude/m/t/inj.js')('/tmp/w/pc_game.html','/tmp/w/ik.html');(async()=>{const b=await chromium.launch(),R=[];
const open=async()=>{const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///tmp/w/ik.html');await p.waitForTimeout(700);const E=s=>p.evaluate(s=>window.__e(s),s);await E(process.env.BB);return[p,E]};
const start=(E,id,n=2)=>E(`S=__b(${n});S.d[${n}][1]='${id}';S.i=1;S.v[${n}]=1;S.cl[${n}]=1;S.ph='card';setRun();card()`);
const INK=q=>`[...document.querySelectorAll('${q} .stink')].map(c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)n+=d[i]>0;return n}).reduce((a,b)=>a+b,0)`;
const[p0,E0]=await open();const ids=(await E0("Object.keys(ALL).join()")).split(',');let k=0,ok=0;
const stamp=async(p,x,y)=>{await p.mouse.click(724,500);await p.waitForTimeout(300);await p.mouse.move(x,y);await p.mouse.down();await p.waitForTimeout(330);await p.mouse.up();await p.waitForTimeout(450)};
const more=(async()=>{const p=p0,E=E0,w=t=>p.waitForTimeout(t),drag=async(a,b)=>{await p.mouse.move(...a);await p.mouse.down();await p.mouse.move((a[0]+b[0])/2,(a[1]+b[1])/2,{steps:3});await p.mouse.move(...b,{steps:3});await p.mouse.up();await w(400)};
await start(E,'bus');await w(2500);await drag([760,150],[600,80]);await drag([850,352],[900,80]);await drag([500,140],[444,80]);console.log('放上層板',await E("['fm','id','nb'].map(k=>PARK.at(k)).join()"));
await stamp(p,754,250);console.log('蓋在空的桌上：證件的墨',await E(INK('#cardbox')),'還在層板',await E("['fm','id','nb'].map(k=>PARK.at(k)).join()"),await E("S.ph+S.i"));await p.screenshot({path:'/tmp/w/l_q1.png'});
await p.mouse.click(724,500);await w(300);const c=await p.evaluate(()=>{const r=document.querySelector('#shelf [aria-label="拿回稿子"]').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});await p.mouse.click(...c);await w(500);console.log('拿著印章，點稿子',await E("['fm','id','nb'].map(k=>PARK.at(k)).join()+' 印章'+document.querySelectorAll('#tray .up').length"));
if(!await p.$('#tray .up')){await p.mouse.click(724,500);await w(300)}await p.mouse.move(500,300);await p.mouse.down();await w(400);await p.mouse.up();await w(3500);console.log('送出以後',await E("S.ph+' '+['fm','id','nb'].map(k=>PARK.at(k)).join()"));await p.screenshot({path:'/tmp/w/l_q2.png'});
await E("S.i++;S.ph='card';card();0");await w(2600);console.log('下一件',await E("S.i+' '+['fm','id','nb'].map(k=>PARK.at(k)).join()"));await p.screenshot({path:'/tmp/w/l_q3.png'})})();
await Promise.all([more,...Array.from({length:5},async()=>{const[p,E]=await open();while(k<ids.length){const id=ids[k++];try{await start(E,id,/exam/.test(id)?0:2);await p.waitForTimeout(1700);if(await p.$('#tray .up')){await p.mouse.click(724,500);await p.waitForTimeout(250)}
const c=await p.evaluate(()=>{const e=document.querySelector('#cardbox .cd');if(!e)return null;const r=e.getBoundingClientRect();return r.width?[r.x+r.width/2,r.y+r.height*.55]:null});await E("$('call').hidden=true;0");if(!c){R.push(id+':跳過');continue}
await stamp(p,...c);const n=await E(INK('#cardbox'));n>300?ok++:R.push(`${id}:墨${n}`)}catch(e){R.push(id+':X '+e.message.slice(0,60))}}})]);
console.log('蓋得到',ok,'其他',R.join(' '));await b.close()})()
