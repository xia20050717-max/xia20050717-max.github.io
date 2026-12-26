// 拖過邊界變重再彈回；拖上層板縮小；點一下回原位；拿印章自動回桌上
const{chromium}=require('playwright');require('/home/claude/m/t/inj.js')('/tmp/w/pc_game.html','/tmp/w/pk.html');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///tmp/w/pk.html');await p.waitForTimeout(700);const E=s=>p.evaluate(s=>window.__e(s),s),w=t=>p.waitForTimeout(t);await E(process.env.BB);
await E("S=__b(2);S.d[2][1]='bus';S.i=1;S.ph='card';setRun();card()");await w(2800);
const R=s=>p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.x,r.y,r.width,r.height].map(Math.round).join()},s),G={'.fm':[420,140],'#cardbox':[760,150],'#nb':[800,440]};
for(const s in G){const[x,y]=G[s],a=await R(s);await p.mouse.move(x,y);await p.mouse.down();const top=+a.split(',')[1];await p.mouse.move(x,y-20);await p.mouse.move(x,Math.max(106,y-(top-122)-28),{steps:4});await w(80);const o=await R(s);await p.mouse.up();await w(400);const c=await R(s);
const q=c.split(',').map(Number),gx=q[0]+q[2]*(x-+a.split(',')[0])/+a.split(',')[2],gy=q[1]+(y-top);await p.mouse.move(gx,gy);await p.mouse.down();await p.mouse.move(gx,gy-30);await p.mouse.move({'.fm':400,'#cardbox':700,'#nb':860}[s],70,{steps:5});await p.mouse.up();await w(400);console.log(s,'原',a,'| 拉過頭',o,'| 放手',c,'| 層板',await R(s))}
await p.screenshot({path:'/tmp/w/l_v1.png'});
let r=(await R('#cardbox')).split(',').map(Number);await p.mouse.click(r[0]+r[2]/2,r[1]+r[3]/2);await w(400);console.log('點一下 證件',await R('#cardbox'));
r=(await R('#nb')).split(',').map(Number);await p.mouse.move(r[0]+r[2]/2,r[1]+r[3]/2);await p.mouse.down();await p.mouse.move(800,300,{steps:6});await p.mouse.up();await w(400);console.log('拖下來 通知',await R('#nb'));
await p.click('#bk');await w(700);console.log('拿印章 稿子',await R('.fm'),await E("document.querySelectorAll('.mini').length"));await p.screenshot({path:'/tmp/w/l_v2.png'});await b.close()})()
