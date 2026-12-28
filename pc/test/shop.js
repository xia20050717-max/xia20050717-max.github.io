// 樓下的店：真的滑鼠點每一樣東西，核對籃子、錢、店員、回家。node pc/test/shop.js game.html（build.py --game 的輸出）
const{chromium}=require('playwright');const[,,H]=process.argv,O='/tmp/w/shop_t.html';require('./inj.js')(H,O);(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:540}});let bad=0;p.on('pageerror',e=>{bad++;console.log('ERR',e.message,(e.stack||'').split('\n')[1])});
await p.goto('file://'+O);await p.waitForTimeout(800);p.setDefaultTimeout(2500);const E=c=>p.evaluate(c=>window.__e(c),c),ok=(t,v,x='')=>{if(!v){bad++;console.log('✗',t,x)}};
const go=async(n,x='')=>{await E(`S=window.__b(${n}+1);S.n=${n};S.ph='pay';S.buy=[];S.stock=null;S.gone=[];S.gift=0;S.dfn=0;S.m=60;AR.hidden=true;${x};pay()`);await p.waitForTimeout(250)};
const buy=()=>E('S.buy.join()'),C=(s,o)=>p.click(s,{timeout:2500,...o}).catch(e=>ok('點不到 '+s,0,e.message.split('\n').slice(0,4).join('|')));
for(const n of[0,1,2,3]){await go(n,"S.sick=1");await E("for(const k in S.stock)S.stock[k]=2;S.gone=[];S.none=[];SHOPV.up()");const I=await p.$$eval('.sl:not([hidden])',a=>a.map(e=>e.dataset.i));if(n==1){await C('#gy');await p.waitForTimeout(1700)}
 for(const i of I){await p.hover(`.sl[data-i="${i}"]`);const t=await p.innerText('#snt');ok(n+' 小紙 '+i,t.length>5,t);const o=await p.evaluate(()=>{const e=document.querySelector('#snt');return e.scrollHeight-e.clientHeight});ok(n+' 小紙太長 '+i,o<=2,o+t);await C(`.sl[data-i="${i}"]`);if(n==3&&i=='water'){await C('#snt [data-w=wmom]');ok('給媽媽',(await buy()).includes('wmom'),await buy())}else ok(n+' 放進籃子 '+i,(await buy()).split(',').includes(i),await buy())}
 for(const i of['tel','power',...(n?['yu']:[])]){await p.click('#b-'+i,{position:{x:20,y:20}}).catch(()=>ok('帳單 '+i,0));ok('帳單 '+i,(await buy()).split(',').includes(i))}
 if(n==1){await E("SHOPV.grab('food')");await p.waitForTimeout(1250);const r=await p.evaluate(()=>[...document.querySelectorAll('.arm,.arm *')].filter(e=>getComputedStyle(e).backgroundImage.length>9&&!/spi/.test(e.className)).length+'|'+new Set([...document.querySelectorAll('.arm i')].map(e=>getComputedStyle(e).backgroundImage)).size);ok('手只有一隻，手上是商品',r=='1|2',r);await p.screenshot({path:'/tmp/w/shop_full.png'})}
 await p.waitForTimeout(350);const c=await p.$$eval('#bskt .in button',a=>a.length);ok('籃子數目',c==(await buy()).split(',').filter(i=>!['rent','power','tel','yu'].includes(i)).length,c);
 await p.click('#bskt .in button >> nth=0').catch(e=>ok('放回去',0,e.message.slice(0,200)));ok('放回去',(await p.$$eval('#bskt .in button',a=>a.length))==c-1);
 for(let k=0;k<7;k++){await C('#smn');await p.waitForTimeout(60);ok('店員 '+k,(k<3)==!!(await p.$('#ssy:not([hidden])'))||k>=3)}
 const m=await E('S.m-S.buy.reduce((a,i)=>a+BUY.find(b=>b[0]==i)[2],0)');await C('#home');await p.waitForTimeout(400);ok('回家',!(await p.$('#shp'))&&Math.abs(await E('S.m')-m)<.06,await E('S.m')+' '+m)}
await go(1,'S.m=3.2');await C('.sl[data-i=lens]');await p.waitForTimeout(700);ok('錢不夠',(await p.innerText('#ssy')).includes('錢不夠')&&!(await buy()).includes('lens'));
await go(2,'S.shut=1');ok('關店',!!(await p.$('#srl')));await C('#home');
console.log(bad?bad+' 個問題':'OK');await b.close()})();
