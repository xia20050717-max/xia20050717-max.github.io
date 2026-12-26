// 轉頭：滑鼠靠邊、偷瞄一半、鍵盤、誤轉。用法：BB="$B" node turn.js
const{chromium}=require('playwright');require('/home/claude/m/t/inj.js')('/tmp/w/pc_game.html','/tmp/w/turn.html');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///tmp/w/turn.html');await p.waitForTimeout(900);
const E=s=>p.evaluate(s=>{const v=window.__e(s);return typeof v=='string'?v:0},s),w=n=>p.waitForTimeout(n),S=n=>p.screenshot({path:`/tmp/w/l_${n}.png`}),st=async n=>console.log(n,await E("[turned,!!$('win'),document.body.className,view.sc,$('game').inert,$('game').style.transform].join(' | ')")),at=(x,y)=>p.mouse.move(x,y,{steps:4});
await E(process.env.BB);await E("S=__b(0);S.d[0][1]='bus';S.i=1;S.ph='card';setRun();card()");await w(2600);
await at(480,30);await at(4,60);await w(5000);await st('左緣停著 → 窗');await S('q1');
await at(480,200);await w(300);await at(957,200);await w(2500);await st('右緣 → 回桌前');
await at(480,30);await w(200);await at(957,95);await w(5000);await st('右緣 → 門');await S('q2');await at(480,30);await at(3,200);await w(2500);await st('左緣 → 回桌前');
await at(480,30);await w(100);await at(920,480);await w(900);await st('停在准播上，不該轉');
await at(480,30);await p.keyboard.press('a');await w(2500);await st('A → 窗');await p.keyboard.press('d');await w(2500);await st('D → 桌');
await p.mouse.click(945,288);await w(2500);await st('點三角形 → 門');await p.keyboard.press('a');await w(2500);await st('A → 桌');
// 偷瞄：用 0.25 的進度放手
await at(480,30);await w(100);await at(4,60);for(let i=0;i<60;i++){await w(15);if(await p.evaluate(()=>/spin/.test(document.body.className)))break}await at(480,30);await w(2000);await st('偷瞄就離開 → 桌');
// 拿著印章、拖著紙靠邊，不該轉
await at(480,30);await p.keyboard.press('1');await w(300);await at(956,200);await w(900);await st('拿著印章靠邊');await p.keyboard.press('Escape');await w(400);
await at(700,160);await p.mouse.down();await at(4,300);await w(900);await st('拖著紙靠邊');await p.mouse.up();await w(300);
// 手把右搖桿
await at(480,30);await E("LSP.stick(-1)");await w(2500);await E("LSP.stick(0)");await st('右搖桿往左 → 窗');await E("LSP.stick(1)");await w(2500);await E("LSP.stick(0)");await st('右搖桿往右 → 桌');
// 手指從邊緣滑
const cd=await p.context().newCDPSession(p),T=(type,q)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:q}),sw=async(a,z,y)=>{await T('touchStart',[{x:a,y}]);for(let i=1;i<9;i++){await T('touchMove',[{x:a+(z-a)*i/8,y}]);await w(30)}await w(300);if(y==201)await S('q3');await T('touchEnd',[]);await w(2500)};
await sw(8,300,60);await st('左緣往內滑 → 窗');await sw(952,700,200);await st('右緣往內滑 → 桌');await sw(8,40,60);await st('只滑一點點 → 桌');await sw(952,740,95);await st('右緣往內滑 → 門');await sw(8,200,200);await st('左緣往內滑 → 桌');
await b.close()})()
