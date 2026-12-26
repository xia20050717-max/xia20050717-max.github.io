const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1240,height:540}})).newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
await p.route('**/x.html',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync('/tmp/w/pc.html')}));await p.route('**/fonts.g*/**',r=>r.abort());await p.goto('http://x.test/x.html');await p.waitForTimeout(2500);const f=p.frames()[1],S=n=>p.screenshot({path:`/tmp/w/l_${n}.png`});
const at=async(s,dx=.5,dy=.5)=>{const e=await f.waitForSelector(s,{state:'visible',timeout:8000}),r=await e.boundingBox();return[r.x+r.width*dx,r.y+r.height*dy]},ck=async(s,...a)=>p.mouse.click(...await at(s,...a)),q=s=>f.evaluate(s),w=t=>p.waitForTimeout(t);
await ck('#ad [data-p=nw]');await ck('#ad [data-i=bus]');await w(2500);await w(800);
// 迴紋針夾著的信：點迴紋針翻面，點信翻回來，翻著的時候拿印章會自動翻回正面
const T2=()=>q("document.querySelector('.fm').classList.contains('t2')");await S('L0');await ck('.fm .pcl');await w(1500);console.log('翻到信',await T2());await S('L1');
await ck('.fm .l2',.5,.6);await w(1500);console.log('翻回稿子',!await T2());await ck('.fm .pcl');await w(1500);
await ck('#bk');await w(1500);console.log('拿印章翻回正面',!await T2());let[a,y]=await at('.fm',.7,.45);await p.mouse.move(a,y);await p.mouse.down();await w(260);await p.mouse.up();await w(1500);await S('L3');await w(5000);console.log('蓋完',await q("document.querySelector('#next').getClientRects().length"));
await ck('#ad [data-i=wife]');await w(3200);await ck('#cardbox .ph');await w(700);console.log('背面',await q("document.querySelector('#cardbox').innerText.replace(/\\n/g,' ')"));await S('L4');await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit()})
