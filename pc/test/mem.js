// 回憶錄：真的滑鼠翻書、撕頁、畫鉛筆、寫字，核對回到上班的時候。node pc/test/mem.js game.html（build.py --game 的輸出）[截圖資料夾]
const{chromium}=require('playwright');const[,,H,D='/tmp/w']=process.argv,O=D+'/mem_t.html';require('./inj.js')(H,O);(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:540}});let bad=0,n=0;p.on('pageerror',e=>{bad++;console.log('ERR',e.message,(e.stack||'').split('\n')[1])});p.setDefaultTimeout(3000);
await p.goto('file://'+O);await p.waitForTimeout(700);const E=c=>p.evaluate(c=>window.__e(c),c),ok=(t,v,x='')=>{if(!v){bad++;console.log('✗',t,x)}},w=t=>p.waitForTimeout(t),sh=async()=>p.screenshot({path:`${D}/mem${n++}.png`});
const g=()=>E('MEMO.M.g||0'),tug=async(d,t)=>{await p.mouse.move(650,300);await p.mouse.down();await p.mouse.move(650+d,300,{steps:6});await w(t);const v=await g();if(n==2||n==3)await sh();await p.mouse.up();await w(60);return v};
let first=1;const rip=async()=>{if(first){first=0;ok('輕拉不裂',(await tug(50,700))==0);ok('甩一下撕不掉',(await tug(290,60))<.1&&(await E('MEMO.M.r'))==0);const a=await tug(290,2200);ok('第一次卡住',a==.36,a);await p.click('#arx');await w(200);await p.click('#mem');await w(300);ok('裂開的留著',(await g())==.36)}else await tug(290,1500);await tug(290,1500);await tug(290,1500);await w(1300)};
const desk=async()=>{await w(300);await p.click('#pun');await p.waitForFunction(()=>!document.querySelector('#mem').hidden,null,{timeout:9000});await w(300)};
// 第二夜從打卡開始，先蓋兩件，再翻書
await E("S=__b(1);S.pc=[];S.f.bus='k';punch(0)");await desk();const m0=await E('S.m');
for(let r=0;r<=6;r++){await E("for(const[j,i]of deck().filter(c=>X[c.id].w).slice(0,3).entries())S.f[i.id]=(j+"+r+")%2?'p':'k';S.i=1;S.m+=3;S.ph='card';card()");await w(r?250:2600);if(!r)await sh();
 ok('稿子上有書',await p.isVisible('#mem'));await p.click('#mem');await w(300);ok('打開 '+r,await p.isVisible('.memo'));
 const over=await p.$$eval('.mp',a=>a.map(e=>[e.scrollHeight-e.clientHeight,Math.max(0,...[...e.querySelectorAll('p:not(.mg)')].map(x=>x.scrollWidth-x.clientWidth))]).flat());ok('字超出 '+r,over.every(x=>x<=1),over);
 if(r==4){await p.click('#mpn');const W=await p.$$('.w[data-w]');const s=new Set;for(const x of W){const t=await x.getAttribute('data-w');if(s.has(t)||s.size>2)continue;s.add(t);await x.click()}ok('畫了三個',(await E('MEMO.M.mk.length'))==3,await E('MEMO.M.mk.join()'));await p.mouse.move(400,440);await sh();await p.mouse.click(400,440);ok('放下鉛筆',!(await p.$('.memo.hold')))}
 else if(r==6){await w(9900);await p.fill('#mme','我今天也有看到');await sh()}else await sh();
 if(r==5){await p.click('#mpv');await w(300);await sh();await p.click('#mnx');await w(300)}
 if(r==6)break;await rip();ok('回到打卡 '+r,(await E('S.ph'))=='pin'&&(await E('S.m'))==m0&&(await E('S.i'))==0&&!(await E("S.d[1].some(i=>S.f[i])")),await E('JSON.stringify([S.ph,S.m,S.i,S.n])'));if(r==0){await w(900);await sh();ok('作弊者',await E('!!PF.cheat'))}await desk()}
await p.keyboard.press('Enter');await w(300);ok('闔上',await E('AR.hidden')&&(await E('MEMO.M.me'))=='我今天也有看到');
await E("S.i=deck().findIndex(c=>X[c.id].w);delete S.f[deck()[S.i].id];S.u.d1=1;S.v[1]=1;S.ph='card';card()");await w(3000);ok('話在稿子上',(await p.innerText('.fm')).includes('我今天也有看到'),await E('JSON.stringify(MEMO.M.used||0)+S.i+S.ph'));ok('鉛筆線在稿子上',(await p.$$('.fm .mw')).length>1);await sh();
// 死掉以後
await E("MEMO.set({r:1,mk:[],log:{},hi:0});S.m=5;end('fired')");await w(900);await sh();ok('結局有書',await p.isVisible('.mend'));const lp=await E('LP.n');await p.click('.mend');await w(300);await sh();await rip();ok('死掉回得去',(await E('S.ph'))=='pin'&&(await E('S.m'))==m0&&(await E('LP.n'))==lp-(await E('+!!S.x')),await E('JSON.stringify([S.ph,S.m,LP.n])')+lp);ok('結局還在',await E('!!got.fired'));
await E("end('dawn')");await w(900);ok('走完的結局沒有書',!(await p.$('.mend')));
// 新的一輪：書又是滿的
await E("S=__b(2);S.i=1;S.ph='card';card()");await w(600);ok('補記位置',await p.isVisible('#mem')&&(await E('MEMO.M.r'))==0);await p.click('#mem');await p.keyboard.press('Escape');await w(200);ok('Esc 闔上',await E('AR.hidden'));
console.log(bad?bad+' 個問題':'OK');await b.close()})().catch(e=>{console.log(e.message.slice(0,600));process.exit(1)});
