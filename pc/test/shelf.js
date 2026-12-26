// 層板：拖去空格、交換、放電視上、電話不能放電視上、點一下還是點一下；紙放上去才縮小，點一下和拖下來都回得來；重開還在
const{chromium}=require('playwright');require('/home/claude/m/t/inj.js')('/tmp/w/pc_game.html','/tmp/w/sf.html');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///tmp/w/sf.html');await p.waitForTimeout(700);const E=s=>p.evaluate(s=>window.__e(s),s),w=t=>p.waitForTimeout(t),sh=n=>p.screenshot({path:`/tmp/w/l_s${n}.png`});await E(process.env.BB);
await E("S=__b(2);S.d[2][1]='bus';S.i=1;S.v[2]=1;S.cl[2]=1;S.ph='card';setRun();card()");await w(2800);
const C=async s=>{const r=await p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2,r.width]},s);return r},P=()=>E("JSON.stringify(S.shl||0)"),B=n=>`#shelf [aria-label="${n}"]`;
const drag=async(a,x,y,shot)=>{const[cx,cy]=Array.isArray(a)?a:await C(a);await p.mouse.move(cx,cy);await p.mouse.down();await p.mouse.move((cx+x)/2,(cy+y)/2,{steps:3});await p.mouse.move(x,y,{steps:3});await w(120);if(shot)await sh(shot);await p.mouse.up();await w(350)};
await p.click(B('茶杯'));await w(200);console.log('點杯子',await E("$('tip').innerText"),await P());
await drag(B('電話'),682,90);console.log('電話到第五格',await P());
await drag(B('時鐘'),682,90);console.log('時鐘換電話',await P());
await drag(B('照片'),70,40,1);console.log('相框上電視',await P());
await drag(B('電話'),130,40);console.log('電話上電視（不行）',await P());
await drag([500,140],444,80,2);console.log('稿子上層板',await E("document.querySelectorAll('.mini').length+' '+PARK.at('fm')"));
await drag([760,150],130,40);console.log('證件上電視',await E("PARK.at('id')"));await drag([850,352],900,80);console.log('通知',await E("PARK.at('nb')"));await p.mouse.move(600,300);await w(300);await sh(3);
let r=await C(B('拿回證件'));await p.mouse.click(r[0],r[1]);await w(400);console.log('點證件',await E("PARK.at('id')+' '+document.querySelectorAll('.mini').length"));
await drag(B('拿回通知'),800,300);console.log('通知拖下來',await C('#nb'));
await p.mouse.move(...(await C(B('收音機'))).slice(0,2));await w(400);await sh(4);await p.keyboard.down('q');await w(400);await sh(5);await p.keyboard.up('q');
await p.click('#bk');await w(500);console.log('拿印章',await E("document.querySelectorAll('.mini').length"),await C('.fm'));await b.close()})()
