// 轉頭：靠邊開始、停住不回正、反向、點牆轉正、鍵盤反悔、不該轉的時候。用法：python3 pc/build.py /tmp/w/pc_game.html --game && node pc/test/turn.js
const{chromium}=require('playwright');require('./inj.js')('/tmp/w/pc_game.html','/tmp/w/turn.html');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1260,height:540}});let bad=0;p.on('pageerror',e=>{bad++;console.log('ERR',e.message)});await p.goto('file:///tmp/w/turn.html');await p.waitForTimeout(1200);
const E=s=>p.evaluate(s=>{const v=window.__e(s);return typeof v=='object'?JSON.parse(JSON.stringify(v)):typeof v=='function'?0:v},s),w=n=>p.waitForTimeout(n),S=n=>p.screenshot({path:`/tmp/w/l_${n}.png`,clip:{x:0,y:0,width:960,height:540}}),at=(x,y,n=4)=>p.mouse.move(x,y,{steps:n});
const st=()=>E("({...LSP.cam(),turned,win:!!$('win'),door:!!$('bk2'),inert:$('game').inert,g:$('game').style.transform,cls:document.body.className,tr:$('tray').style.translate})");
const ok=(n,t,x)=>{if(!t)bad++;console.log(t?'✓':'✗',n,t?'':JSON.stringify(x))};
// 等到條件成立（畫面在這台機器上跑得慢，不看秒數）
const till=async(f,ms=9000)=>{const t=Date.now();let s;do{s=await st();if(f(s))return s;await w(16)}while(Date.now()-t<ms);return s};
const desk=s=>!s.on&&!s.turned&&!s.inert&&!s.g&&!s.tr&&!/spin|pan/.test(s.cls),win=s=>!s.on&&s.win&&s.turned&&!/spin|pan/.test(s.cls),door=s=>!s.on&&s.door&&s.turned&&!/spin|pan/.test(s.cls);
const go=async(n,f)=>{const s=await till(f);ok(n,f(s),s)},mid=async()=>{await at(480,30);await at(956,95);const s=await till(s=>s.q>.3);await at(480,30);return s};
for(const m of[1,0,2]){console.log('── '+(await E(`CAM.MODE[PCS.O.cm=${m}].n`)));await E("S=__b(0);S.d[0][1]='bus';S.i=1;S.ph='card';setRun();card()");await w(1500);
await at(480,30);await at(4,60);await go('左緣停著，轉到窗',win);if(m==1)await S('q1');
await at(480,30);await at(957,200);await go('右緣，回桌前',desk);await w(500);ok('滑鼠還在右緣，停在桌前',desk(await st()));
await mid();await w(250);let a=await st();await w(600);let c=await st();ok('轉到一半離開，停住不回正',a.on&&c.on&&a.q==c.q&&!c.v&&a.q>.1,[a,c]);if(m==1)await S('q2');
await at(4,95);await go('半路往左，回桌前',desk);
await mid();await at(4,95,1);const v=[];for(let i=0;i<4;i++){v.push((await st()).v);await w(30)}ok('快速反向，馬上往回',v.slice(1).every(x=>x<=0),v);await go('  回桌前',desk);
await mid();await w(150);await p.mouse.click(200,30);await go('半路點桌面，轉正到桌面',desk);
await mid();await w(150);a=await st();await p.mouse.click(925,30);await go('半路點門那邊，轉正到門',door);await p.keyboard.press('a');await go('按 A，回桌前',desk)}
await E('PCS.O.cm=1');
await p.keyboard.press('a');await till(s=>s.q<-.2);await p.keyboard.press('d');await go('按 A 到一半改按 D，往回',desk);
await p.keyboard.press('a');await go('按 A，到窗',win);await p.keyboard.press('d');await go('按 D，回桌前',desk);
await at(480,30);await p.mouse.click(945,288);await go('點三角形，到門',door);await p.mouse.click(15,288);await go('點三角形，回桌前',desk);
const no=async n=>{await w(700);const s=await st();ok(n,desk(s),s)};
await at(480,30);await at(920,480);await no('停在准播上，不轉');
await at(480,30);await at(1100,200,12);await no('滑過右緣去按測試選單，不轉');
await at(480,30);await p.keyboard.press('1');await w(300);await at(956,200);await no('拿著印章靠邊，不轉');await p.keyboard.press('Escape');await w(400);await at(957,204);await no('放回印章，滑鼠還在邊上，不轉');
await at(480,30);await at(560,150);await p.mouse.down();await at(4,300);await no('拖著紙靠邊，不轉');await p.mouse.up();await at(5,303);await no('放手以後還在邊上，不轉');
await at(480,30);await E('PCS.open()');await at(957,95);await no('開著設定，不轉');await E('PCS.D.close()');
await at(480,30);await E('PCS.O.e=0');await at(957,95);await no('關掉靠邊轉頭，不轉');await E('PCS.O.e=1');
await mid();await E("clean();card()").catch(()=>E("LSP.halt();turned=false"));await w(200);ok('半路被測試選單跳走，鏡頭歸零',!(await st()).on);
await E("$('win')?.remove();$('talk').innerHTML='';$('game').inert=false;turned=false;document.body.className='';S=__b(0);S.i=1;S.ph='card';setRun();card()");await w(1500);
await at(480,30);await E("LSP.stick(0)");await E("LSP.stick(-1)");await go('右搖桿往左，到窗',win);await E("LSP.stick(0)");await E("LSP.stick(.5)");await till(s=>s.q>-.6);await E("LSP.stick(0)");await w(200);a=await st();await w(300);c=await st();ok('放開右搖桿，停住',c.on&&a.q==c.q,[a,c]);await E("LSP.stick(1)");await go('再往右，回桌前',desk);await E("LSP.stick(0)");
const cd=await p.context().newCDPSession(p),T=(type,q)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:q}),sw=async(a,z,y,sh)=>{await T('touchStart',[{x:a,y}]);for(let i=1;i<9;i++){await T('touchMove',[{x:a+(z-a)*i/8,y}]);await w(30)}await T('touchEnd',[])};
await sw(8,300,60);await go('手指左緣往內滑，到窗',win);await sw(952,700,200);await go('手指右緣往內滑，回桌前',desk);await sw(8,40,60);await go('只滑一點點，回桌前',desk);await sw(952,740,95);await go('手指右緣往內滑，到門',door);await sw(8,240,200);await go('手指左緣往內滑，回桌前',desk);
console.log(bad?`${bad} 項不對`:'全部通過');await b.close();process.exit(bad?1:0)})()
