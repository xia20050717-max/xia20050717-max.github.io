// ══ 隔天的結果：蓋章後只講當晚的事，隔天才發生的事留到下一夜開場那一頁 ══
const NEXT=(()=>{
const WK='日一二三四五六',ONE={'dove.e':1,'apple.e':1},CUT={'list.p':1};
// 港曆62年4月1日是星期二；第一夜打卡是前一天（3月31日，星期一）晚上
const wd=n=>'星期'+WK[(1+n)%7],date=n=>`港曆62年${n?'4月'+n:'3月31'}日　${wd(n)}`;
// 那一頁本身就是隔天，「隔天」兩個字拿掉；接在別句後面的改成「今天」
const now=t=>t.replace(/^隔天的/,'今天的').replace(/^隔天，?/,'').replace(/隔天/g,'今天');
// 一段結果拆成 [當晚看得到的, 隔天才知道的]
function split(id,k,t){t=String(t||'');const i=t.indexOf('隔天');if(ONE[id+'.'+k])return['',now(t)];if(i<0)return[t,''];return CUT[id+'.'+k]?[t.slice(0,i),now(t.slice(i))]:['',now(t)]}
const TN={p:'排進今晚的節目。',k:'今晚不會播。',e:'照改過的樣子播。'};
// 蓋章時：隔天的先收起來，回傳當晚要印在單子上的
function keep(c,k,t,lt='',ex=''){const[a,b]=split(c.id,k,t),L=[b,lt].filter(Boolean).join('<br>');if(!S.nx||S.nx.n!=S.n)S.nx={n:S.n,t:{}};if(L)S.nx.t[c.id]=nmF(L);else delete S.nx.t[c.id];
 const r=(a+ex).replace(/^(<br>)+/,'');return r||(L&&(!X[c.id].w||/s-(tel|ear)/.test($('form').className))?TN[k]||'':'')}
const list=n=>S.nx&&S.nx.n==n-1?S.d[n-1].filter(i=>S.nx.t[i]&&S.f[i]):[];
function page(){const n=S.n,L=list(n),V={p:'播出',k:'駁回',e:'改寫'};S.ph='intro';save();
 show('city',['','nit','pur','mus','tea'][n],`<h1>今天</h1><div class="nxd${L.length>6?" tight":""}"><div class="logs"><header><b>昨晚那幾則</b><span>${date(n).slice(5)}　晚上</span></header><ol>${L.map((i,j)=>`<li class="${S.f[i]}" style="--i:${j}"><button type="button" aria-expanded="false"><span>${val(ALL[i].h)}</span><b>${V[S.f[i]]||''}</b></button><p hidden>${S.nx.t[i].replace(/(<br>\s*)+/g,'<br>')}</p></li>`).join('')}</ol></div></div><button class="go" id="go">繼續</button>`,'wind');
 const B=[...$('page').querySelectorAll('.nxd li')],q=[],set=(e,v)=>{e.querySelector('p').hidden=!v;e.firstElementChild.setAttribute('aria-expanded',!!v)};
 // 一次最多攤開三則，放不下就少一則；再點別的，最早攤開的那則收起來
 const ol=$('page').querySelector('.nxd ol'),open=e=>{q.push(e);set(e,1);while(q.length>3||q.length>1&&ol.scrollHeight>330)set(q.shift(),0)};
 B.forEach(e=>e.firstElementChild.onclick=()=>{paper();const i=q.indexOf(e);if(i>=0){q.splice(i,1);set(e,0)}else open(e)});
 [...B].sort((a,b)=>core.has(L[B.indexOf(b)])-core.has(L[B.indexOf(a)])).forEach(e=>{if(q.length>2)return;q.push(e);set(e,1);if(q.length>1&&ol.scrollHeight>330)set(q.pop(),0)});
 $('go').onclick=()=>{paper();S.nx.ok=1;save();intro()}}
const o=intro;intro=function(){if(LS&&S.n&&S.n<5&&!(S.nx&&S.nx.ok)&&list(S.n).length&&S.dy&&S.dy.n==S.n&&S.dy.done)return page();o()};
// 開場寫上日期和星期幾
const sh=show;show=function(sc,pal,h,...a){if(LS&&S&&S.d&&S.ph=='intro'&&S.n<5&&h.startsWith('<h1>'))h=h.includes('<header><b>播出紀錄</b>')?h.replace(/(<b>播出紀錄<\/b><span>)[^<]*/,`$1${date(S.n).slice(5)}　中午`):h.includes('class="nxd')?h:h.replace('</h1>',`</h1><div class="nxw">${date(S.n)}　晚上</div>`);return sh(sc,pal,h,...a)};
return{keep,split,date,wd,list}})();
