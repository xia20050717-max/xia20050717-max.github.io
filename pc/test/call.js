// 每一種電話的框都要在同一個位置、同一個大小；按鈕要看得到、字要捲得到、掛掉以後畫面要復原
// 用法：BB 同 dial.js；先 python3 pc/build.py /tmp/w/pc_game.html --game
const{chromium}=require('playwright');require('./inj.js')('/tmp/w/pc_game.html','/tmp/w/cl.html');
const on=(n,s)=>`S=__b(${n});S.kb=2;S.i=2;S.ph='card';S.st={tel:1};setRun();card();${s}`,L=[];
for(let n=0;n<5;n++)L.push([`來電 ${n}`,on(n,'phone();rg(1)')]);
for(const k of[1,2,3])L.push([`查勤 ${k}`,on(1,`S.sl={n:1,c:${k},tot:${k}};slTalk(${k})`)]);
L.push(['查勤 末夜',on(4,'S.sl={n:4,c:1,tot:1};slTalk(1)')],['上級來電',"S=__b(4);S.kb=2;setRun();S.i=S.d[4].indexOf('boss');S.ph='card';card();bossTalk(0)"],
 ['拔插頭',on(1,"S.pt=9;window.__pl=1")]);
for(let n=1;n<5;n++)for(const h of[0,1])L.push([`早上 ${n}${h?' 醫院':''}`,`S=__b(${n});S.f.ning=${h}?'k':'p';S.call=val(TEL[${n-1}]);S.ph='intro';intro();const g=$('go');if(!/阿寧/.test(g.textContent))g.click()`]);
for(let n=0;n<5;n++)for(const u of['20417','27119','401','102','100','23308'])L.push([`撥 ${n} ${u}`,on(n,`DIAL.dial()`)]);
for(const u of['20733','119','110','117','166','104','911','999','112','000','995','111','53019','777'])L.push([`撥 1 ${u}`,on(1,`DIAL.dial()`)]);
(async()=>{const b=await chromium.launch(),bad=[],box=new Set;let ok=0;
await Promise.all([0,1,2,3].map(async z=>{const x=await b.newContext({viewport:{width:960,height:540},reducedMotion:'reduce'});for(let i=z;i<L.length;i+=4){const[k,s]=L[i],p=await x.newPage();p.on('pageerror',e=>bad.push(k+' ERR '+e.message));await p.goto('file:///tmp/w/cl.html');await p.waitForTimeout(250);const E=c=>p.evaluate(c=>window.__e(c),c),w=t=>p.waitForTimeout(t);
if(k=='拔插頭'){await E(on(1,'0'));await w(2600);for(let j=0;j<8&&!await E('!!rg');j++){await p.click('#xo-out').catch(()=>{});await w(250)}for(let j=0;j<20&&!await E('!!rg');j++)await w(250);await E('rg(1);0')}else await E(s+';0');
if(k[0]=='早'){await w(300);await E("$('go').click();0")}
if(k[0]=='撥'){await w(200);await E(`DIAL.call('${k.split(' ')[2]}');0`)}
for(let j=0;j<60&&!await E("!!document.querySelector('#cb.tel')");j++)await w(150);
let done=0,opt=0;for(let j=0;j<40;j++){await w(120);const r=await E(`(()=>{const e=$('cb');if(!e||!e.offsetWidth)return{no:1};const q=a=>{const r=a.getBoundingClientRect();return[r.x,r.y,r.width,r.height].map(Math.round).join()},v=[...e.querySelectorAll('button')].filter(a=>a.offsetWidth&&!a.closest('.off')),l=e.querySelector('.tlog'),B=e.getBoundingClientRect();
 const out=v.filter(a=>{const r=a.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return r.y<B.y||r.bottom>B.bottom+.5||a.scrollWidth>a.clientWidth+1||!(t==a||a.contains(t))}).map(a=>a.textContent);
 return{b:q(e)+' / '+q($('cv')),out,log:l&&l.clientHeight,over:l&&l.scrollHeight-l.clientHeight,cx:!!$('cx')&&!$('cx').hidden,ops:v.filter(a=>a.closest('.ops')).length}})()`);
 if(r.no){bad.push(k+' 沒有框');break}box.add(r.b);if(r.out.length)bad.push(k+' 按鈕超出：'+r.out);if(r.log<120)bad.push(k+' 字太擠 '+r.log);if(process.env.V&&r.over>0&&!opt)console.log(k,'要捲',r.over);if(r.cx){done=1;break}if(r.ops&&opt++<1){if(process.env.V)await p.screenshot({path:'/tmp/w/op_'+i+'.png'});await E("document.querySelector('#cb .ops button').click();0")}}
if(!done)bad.push(k+' 掛不掉');else{await p.click('#cx');await w(200);const e=await E("[$('call').hidden,$('call').parentNode.id,document.querySelectorAll('#call').length,k_].join()".replace('k_',"$('arc').hidden"));if(e!='true,game,1,true'){const h=await E("($('cb')||{}).innerText||''");if(!/^耳機裡|^門外/.test(h))bad.push(k+' 掛掉後 '+e+' '+h.slice(0,60));else console.log(k,'掛掉後接著',h.slice(0,8))};if(k[0]=='早'){const t=await E("$('go').textContent+$('go').hidden+S.ph");if(!/^(去打卡|開始審件)false/.test(t))bad.push(k+' '+t);await p.click('#go');await w(300);if(await E("S.ph")=='intro')bad.push(k+' 走不下去')}ok++}
await p.close()}}));console.log('框的位置',[...box]);console.log('通過',ok,'/',L.length);console.log(bad.join('\n')||'沒有問題');await b.close()})()
