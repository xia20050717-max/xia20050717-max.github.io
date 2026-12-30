// 隔天的結果的驗收：node next.js 內頁.html [截圖資料夾]
const{chromium}=require('playwright'),out='/tmp/w/next_t.html',D=process.argv[3];require('./inj.js')(process.argv[2],out);
(async()=>{const b=await chromium.launch();let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n,v?'':x)};
const open=async()=>{const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>{bad++;console.log('ERR',e.message)});await p.goto('file://'+out);await p.waitForTimeout(500);p.E=c=>p.evaluate(c=>window.__e(c),c);return p};
const S1=n=>`S=__b(${n});S.v[${n}]=1;Object.assign(S.u,{ex:1,lb:1,['d'+${n}]:1,${n}:1});setRun();`;
await Promise.all([
// 每一則、每一種處理：單子上不能有「隔天」，也不能整張空白
(async()=>{const p=await open();const r=JSON.parse(await p.E(`(()=>{const B=[],T=[];for(const id in ALL)for(const k of ['k','e','p']){const c=ALL[id];if(!c[k]||c[k][3]==null||['exam','last','note'].includes(id))continue;${S1(2)}S.d[2][1]=id;delete S.f[id];S.i=deck().findIndex(x=>x.id==id);if(S.i<0)continue;S.ph='card';card(1);S.f[id]=k;const t=NEXT.keep(c,k,val(c[k][3]),'','');const L=(S.nx.t[id]||'');T.push(id+'.'+k+'\\t'+t+'\\t'+L);if(/隔天/.test(t+L))B.push(id+k+' 隔天');if(!t&&!L)B.push(id+k+' 空的');if(!t&&!X[id].w)B.push(id+k+' 單子空白')}return JSON.stringify({B,T})})()`));require('fs').writeFileSync('/tmp/w/next.txt',r.T.join('\n'));ok('單子上沒有「隔天」，每一則都有著落（'+r.T.length+'）',!r.B.length,r.B.join('、'))})(),
// 真的蓋一次章
(async()=>{const p=await open();await p.E(S1(1)+`S.i=2;S.d[1][2]='taxi';delete S.f.taxi;S.ph='card';card();0`);await p.waitForTimeout(600);await p.E(`pick('p');0`);await p.waitForTimeout(4000);const t=await p.evaluate(()=>document.querySelector('#slip').innerText);if(D)await p.screenshot({path:D+'/nx_slip.png'});ok('蓋章後單子只有當晚的事',!/隔天|追究/.test(t)&&/督導室|工資/.test(t),t);ok('隔天的事有收起來',/追究/.test(await p.E('S.nx.t.taxi')))})(),
// 開場：每一夜都裝得下，沒有出界
...[1,2,3,4].map(n=>(async()=>{const p=await open();const r=[];for(const k of['p','k','e']){await p.E(S1(n)+`const D0=S.d[${n-1}].filter(i=>ALL[i]&&ALL[i]['${k}']&&!['exam','note'].includes(i));S.nx=null;S.n=${n-1};for(const i of D0){S.f[i]='${k}';S.i=0;NEXT.keep(ALL[i],'${k}',val(ALL[i]['${k}'][3]))}S.n=${n};S.call='';S.dy={n:${n},t:1080,at:'home',x:{},log:1,done:1};intro();0`);await p.waitForTimeout(1500);
 r.push(await p.evaluate(()=>{const L=document.querySelector('.nxd .logs');if(!L)return'沒有這一頁';const q=L.getBoundingClientRect(),g=document.querySelector('#go').getBoundingClientRect(),ol=L.querySelector('ol');return q.top<0||q.bottom>g.top||ol.scrollHeight>331?`出界 ${q.top|0}-${q.bottom|0} ${ol.scrollHeight}/${ol.clientHeight}`:''}));
 if(D)await p.screenshot({path:`${D}/nx_${n}${k}.png`})}
 ok(`第 ${n+1} 夜開場裝得下`,!r.some(x=>x),r.join(' | '));
 await p.click('#go');await p.waitForTimeout(1200);const t=await p.evaluate(()=>document.querySelector('#page').innerText);if(D)await p.screenshot({path:`${D}/nx_${n}in.png`});ok(`第 ${n+1} 夜開場有日期`,t.includes(`4月${n}日`)&&t.includes('星期'+'二三四五'[n-1])&&!t.includes('昨晚那幾則'),t)})()),
(async()=>{const p=await open();await p.E(`S=__b(0);S.v[0]=1;S.ph='intro';intro();0`);await p.waitForTimeout(1000);const t=await p.evaluate(()=>document.querySelector('#page').innerText);if(D)await p.screenshot({path:D+'/nx_0in.png'});ok('第一夜是 3 月 31 日，星期一',/3月31日　星期一/.test(t),t);
 await p.E(S1(1)+`S.d[0].forEach((i,k)=>S.f[i]='p');S.dy=null;intro();0`);await p.waitForTimeout(1000);const u=await p.evaluate(()=>document.querySelector('#page').innerText);if(D)await p.screenshot({path:D+'/nx_noon.png'});ok('中午的播出紀錄有日期',/4月1日　星期二　中午/.test(u),u);
 await p.E(`DAY.start?DAY.start():0`);})()]);
await b.close();console.log(bad?bad+' 項沒過':'全部通過');process.exit(bad?1:0)})();
