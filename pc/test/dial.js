// 轉盤電話：點、拖、鍵盤都能撥；電話費沒繳時外線不通、內線通
const{chromium}=require('playwright');require('/home/claude/m/t/inj.js')('/tmp/w/pc_game.html','/tmp/w/dt.html');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///tmp/w/dt.html');await p.waitForTimeout(700);const E=s=>p.evaluate(s=>window.__e(s),s),w=t=>p.waitForTimeout(t),sh=n=>p.screenshot({path:`/tmp/w/l_c${n}.png`});await E(process.env.BB);
await E("S=__b(1);S.i=0;S.v[1]=1;S.ph='card';S.st={tel:1};setRun();card()");await w(2500);await p.click('#shelf [aria-label="電話"]');await w(400);await sh(1);
const tx=()=>E("document.querySelector('.dno').textContent+' | '+(document.querySelector('#cb.tel #ct')||document.querySelector('.dtx')).innerText.replace(/\\n/g,'/')"),key=async s=>{if(await E("CALLBOX.on")){await E("$('cx').click()");await w(300);await p.click('#shelf [aria-label="電話"]');await w(500)}for(const c of s){await p.keyboard.press(c);await w(250);while(await E("document.querySelector('.dph canvas')&&0"))await w(50);await w(+c?1200+110*c:1900)}};
// 拖著「1」轉到擋片
const r=await (await p.$('[data-dg="1"]')).boundingBox(),R=await (await p.$('.dph canvas')).boundingBox(),cx=R.x+150,cy=R.y+150;await p.mouse.move(r.x+22,r.y+22);await p.mouse.down();for(let a=-60;a<=30;a+=6)await p.mouse.move(cx+104*Math.cos(a*Math.PI/180),cy+104*Math.sin(a*Math.PI/180));await sh(2);await p.mouse.up();await w(500);console.log('拖',await tx());
await p.click('[data-dg="10"]');await w(2000);await p.click('[data-dg="2"]');await w(5800);await sh(3);console.log('打字房',await tx());
await w(1500);await key('20417');await w(6500);console.log('媽',await tx());await p.keyboard.press('Escape');await w(200);console.log('掛',await E("$('arc').hidden"));
await E("S.st={tel:0}");await p.click('#shelf [aria-label="電話"]');await w(300);await key('20417');await w(4500);console.log('欠費外線',await tx());await w(1500);await key('100');await w(6500);console.log('內線',await tx());await sh(4);
for(const n of['119','53019','53019']){await E("S.st={tel:1}");await w(900);await key(n);await w(5200);console.log(n,await tx())}
await b.close()})()
