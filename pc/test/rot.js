// 手機：直拿和橫拿都是橫版。點、拖印章、滑動、測試選單的位置對不對。用法：node rot.js pc.html
const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:393,height:720},hasTouch:true,isMobile:true}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**/x.html',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync(process.argv[2]||'/tmp/w/pc.html')}));await p.route('**/fonts.g*/**',r=>r.abort());await p.goto('http://x.test/x.html');await p.waitForTimeout(2500);
const f=p.frames()[1],cd=await c.newCDPSession(p),w=n=>p.waitForTimeout(n),T=(type,pts)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:pts}),shot=n=>p.screenshot({path:`/tmp/w/l_${n}.png`});
// 遊戲裡的位置換成螢幕位置
const M=async(x,y)=>p.evaluate(([x,y])=>{const F=document.querySelector('iframe'),m=new DOMMatrix(getComputedStyle(F).transform).transformPoint(new DOMPoint(x,y));return{x:F.offsetLeft+m.x,y:F.offsetTop+m.y}},[x,y]),mid=s=>f.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},s),tap=async s=>{const q=await M(...await mid(s));await T('touchStart',[q]);await T('touchEnd',[]);await w(700)},
drag=async(A,B)=>{const a=await M(...A),z=await M(...B);await T('touchStart',[a]);for(let i=1;i<9;i++){await T('touchMove',[{x:a.x+(z.x-a.x)*i/8,y:a.y+(z.y-a.y)*i/8}]);await w(25)}await w(250);await T('touchEnd',[]);await w(900)};
console.log('外框',await p.evaluate(()=>document.querySelector('iframe').style.cssText),await f.evaluate(()=>document.documentElement.className));await shot('r1');
console.log('選單在下面',await f.evaluate(()=>!document.querySelector('#ad').hidden&&Math.round(document.querySelector('#ad').getBoundingClientRect().top)));await tap('#ad [data-p=nw]');await f.evaluate(()=>document.querySelector('#ad [data-i=bus]').click());await w(2800);await shot('r2');
await shot('r3');
await drag(await mid('#bp'),[480,330]);await w(1800);console.log('蓋章後',await f.evaluate(()=>document.querySelector('#med').textContent));await shot('r4');
await p.setViewportSize({width:844,height:390});await w(500);await shot('r5');console.log('橫拿',await p.evaluate(()=>document.querySelector('iframe').style.cssText));await f.evaluate(()=>{});await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,300));process.exit()})
