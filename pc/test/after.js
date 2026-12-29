// 下班後的順序和時間：node after.js 內頁.html [截圖資料夾]
const{chromium}=require('playwright');require('./inj.js')(process.argv[2],'/tmp/w/after_t.html');const dir=process.argv[3];
(async()=>{const b=await chromium.launch();let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n,v?'':x)};
await Promise.all([0,1,2,3].map(async n=>{const p=await b.newPage({viewport:{width:960,height:540},reducedMotion:'reduce'});p.on('pageerror',e=>{bad++;console.log('ERR',n,e.message)});await p.goto('file:///tmp/w/after_t.html');await p.waitForTimeout(600);const E=c=>p.evaluate(c=>window.__e(c),c);
await E(`S=base(${n+1});S.n=${n};S.i=deck().length;S.ph='pout';S.shut=0;setRun();aft();0`);const L=[];let last='';
for(let i=0;i<420;i++){const r=await E(`(()=>{const v=e=>e&&!e.hidden&&e.getClientRects().length&&!e.disabled&&getComputedStyle(e).visibility!='hidden',q=s=>[...document.querySelectorAll('#page '+s)].filter(v);const st=$('film')?'film':$('down')?'stairs':S.ph,t=document.querySelector('.aftm')?.textContent||'';if(S.n!=${n})return{st:'done'};const x=$('homeenter')||$('sk')||$('down')||$('hn')||q('[id^=hm]')[0]||$('cog')||$('co0')||$('home')||q('[role=button],#page button')[0]||q('button,[data-q],u,.tp')[0];if(!t)return{st,t};if(window.__w)return{st,t};return{st,t,go:x&&v(x)?(window.__x=x,1):''}})()`);
if(r.st=='done')break;if(r.t){const k=r.st+' '+r.t;if(k!=last){last=k;L.push(k);if(dir){await p.waitForTimeout(500);await p.screenshot({path:`${dir}/af_${n}_${L.length}.png`})}await p.waitForTimeout(200)}else if(r.go)await E('window.__x.click();0')}await p.waitForTimeout(130)}
const s=L.map(x=>x.split(' ')[0]).filter((x,i,a)=>x!=a[i-1]).join('>'),t=L.map(x=>x.split(' ')[1]);console.log(n+1,L.join(' | '));
ok(`第 ${n+1} 夜的順序`,s==['stairs>pay>hm>hx>film','stairs>pay>jy>hm>hx>film','jy>pay>stairs>pay>hm>hx>film','stairs>pay>jy>hm>hx>film'][n],s);ok('　時間只往前走',t.every((x,i)=>!i||x>=t[i-1]),t.join())}));
await b.close();process.exit(bad?1:0)})()
