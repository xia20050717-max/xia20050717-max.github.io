const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1240,height:540}})).newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await p.route('**/x.html',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('/tmp/w/pc.html')}));await p.route('**/fonts.g*/**',r=>r.abort());await p.goto('http://x.test/x.html');await p.waitForTimeout(2500);const f=p.frames()[1],S=n=>p.screenshot({path:`/tmp/w/l_${n}.png`});
const at=async(s,dx=.5,dy=.5)=>{const e=await f.waitForSelector(s,{state:'visible',timeout:8000}),r=await e.boundingBox();return[r.x+r.width*dx,r.y+r.height*dy]},ck=async(s,...a)=>p.mouse.click(...await at(s,...a)),q=s=>f.evaluate(s),w=t=>p.waitForTimeout(t),up=()=>q("document.querySelector('#game').classList.contains('isup')");
const held=()=>q("document.querySelector('#tray .sp.on,#tray .sp.held,#tray .sp[aria-pressed=true]')?.id||''");
await ck('#ad [data-p=nw]');await ck('#ad [data-i=bus]');await w(2500);if(!await up())await p.keyboard.press('w');await w(700);
await ck('#shelf [aria-label="時鐘"]');await w(400);console.log('時鐘:',await q("document.querySelector('#tip')?.innerText||document.querySelector('#mind')?.innerText"));await S('k0');
// 一次長的慣性滑動只換一次
await p.mouse.move(400,300);for(let i=0;i<14;i++){await p.mouse.wheel(0,40-i*2);await w(25)}await w(600);console.log('滑一次 抬頭=',await up());await w(300);
await S('k1');await ck('#bk');await w(250);console.log('拿起:',await q("[...document.querySelectorAll('#tray .sp')].map(b=>b.id+':'+b.className).join(' ')"));
const n0=await q("document.querySelectorAll('.stink').length");await ck('#bp');await w(500);console.log('按另一顆後:',await q("[...document.querySelectorAll('#tray .sp')].map(b=>b.id+':'+b.className).join(' ')"),'印子多了',await q("document.querySelectorAll('.stink').length")-n0);await S('k2');
// 蓋在證件套的邊上
const[a,y]=await at('#cardbox .sv',.02,.62);await p.mouse.move(a,y);await p.mouse.down();await w(300);await p.mouse.up();await w(900);await S('k3');console.log('套子上的印子:',await q("document.querySelectorAll('#cardbox .sv canvas').length"));
await ck('#bk');await w(250);const[x2,y2]=await at('.fm',.55,.5);await p.mouse.move(x2,y2);await p.mouse.down();await w(260);await p.mouse.up();
for(let i=0;i<9;i++){await w(500);if(i%2)await S('c'+(i>>1))}await w(1500);await S('k5');console.log('封面印:',await q("document.querySelectorAll('#done u,.C u').length"));await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit()})
