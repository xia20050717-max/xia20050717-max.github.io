// ══ 橫版的對話：講過的話留在上面往上推、選的話寫進來、可以插話、可以不說話、有幾句只關於主角自己 ══
if(LS)(()=>{
// 只關於主角的一問：[他問的, [[你說的, 他回的], …]]。不加分也不扣分，只記住你怎麼說
const me=k=>(S.me||{})[k],ME={
 v0:()=>['他看了一眼你的椅子。「你怎麼會來做這個？」',[['「缺錢。」','「大家都缺。」他點點頭。「缺錢的人做得久。」'],['「我以為是播新聞的。」','「我以前也以為。」他把帽子戴正了一點。'],['「找不到別的。」','「嗯，老實。不過這句不要跟樓上講。」']]],
 v1:()=>['她往你後面看了一眼。「你一個人值班喔？家裡有人在等嗎？」',[['「我媽媽。」','「那好，有人煮飯。你要講謝謝，我都沒講。」'],['「算有吧。」','「有就是有啦，不要算有。」她把袋子提高一點。'],['「這個不方便講。」','「對，對不起，我職業病。客人我都會問。」']]],
 v2:()=>[(me('q_boss')?'「你上次也不太講話。」他說。\n':'')+(me('v0')==null?'「你最近有睡嗎？」':['「你說你缺錢。現在有比較不缺嗎？」','「你說你以為是播新聞的。」他看著桌上的章。「現在呢？」','「你說找不到別的。後來有再去找嗎？」'][me('v0')]),[['「還好。」','「還好就是不好。我女兒也都這樣講。」'],['「我不想講這個。」','「好，不講。」他把椅子往後挪了一點。'],['「你呢？」','「我啊，我只想膝蓋不要再腫。」']]],
 v4:()=>['他看著你拿章的那隻手。「做這幾天，你手會不會抖？」',[['「會。」','「會就好。我抖了兩年才停。」'],['「不會。」','「那你比我厲害。」他說得不像在稱讚。'],['「我沒注意。」','「嗯。今天注意一下。」']]],
 h0:()=>['她把筷子遞給你。「第一天，人家有沒有對你怎樣？」',[['「都很好。」','「很好就好。」她看了你一眼，沒有再問。'],['「督導請我吃茶葉蛋。」','「那要回請人家。」她馬上去看冰箱。「我們沒有蛋了。」'],['「我還不知道。」','「不知道也要吃飯。」']]],
 h1:()=>['「你小時候說長大要做什麼，還記得嗎？」',[['「忘記了。」','「我記得就好。你說要開公車。」'],['「妳說給我聽。」','「你說要開公車，車上只載我，還要收我錢。」'],['「反正不是做這個。」','「做什麼都好啦。」她把藥袋壓平。']]],
 h2:()=>['「你跟阿寧，今天有講話嗎？」',[['「有。」','「有就好。她都說你不接。」'],['「沒有。」','「你們兩個喔。」她把筷子又擺正了一次。'],['「我等一下打。」','「等一下是幾點？」她看了一下時鐘，沒有笑。']]],
 h3:()=>['她拉過你的手，看你的指甲。「這個紅紅的，洗不掉喔？」',[['「印泥而已。」','「用醋洗。」她說。「我們以前染布，都用醋。」'],['「習慣了。」','「這種不要習慣。」她用袖子幫你擦了兩下。'],['「妳看錯了。」','「嗯，我眼睛不好。」她穿針從來不用眼鏡。']]],
 hos:()=>['她摸了摸你的袖子。「你穿這樣，不冷喔？」',[['「不冷。」','「嘴巴跟你爸一樣硬。」'],['「有一點。」','「椅子上有我的外套，拿去。」'],['「妳自己蓋好啦。」','「我蓋很好。護士都說我最乖。」']]],
 j1:()=>['「你每天走出來，都在想什麼？」',[['「想睡覺。」','「那我講快一點。」'],['「想今天蓋的那些。」','他沒有馬上接話。「……這句，我當作沒聽到。」'],['「為什麼要跟你說？」','「對，不用說。」他看起來有點鬆了一口氣。']]],
 j2:()=>['她看著你的手。「你蓋章的時候，看不看名字？」',[['「會看。」','「那你記得住嗎？」她沒有等你回答。'],['「看了會蓋不下去。」','「我先生唸稿也是。他都看鏡頭上面一點點。」'],['「我看規定。」','「規定。」她點點頭，像聽到一個很熟的人。']]],
 j3:()=>[(me('j1')==null?'':['「你上次說，下班都在想睡覺。」','「你上次說，你在想蓋過的那些稿子。」','「你上次問我，為什麼要跟我說。」'][me('j1')]+'\n')+'「有幾句話，我沒有寫進去。」',[['「謝謝。」','「不要謝。你謝了，我就要寫。」'],['「你可以寫。」','「我知道可以。」他把杯子推遠一點。'],['「我不信。」','「嗯，你不信比較好。」']]]};
// 你什麼都沒說的時候
const QU={v0:'他等了一下。「不講話也好。這裡不用講很多話。」',v1:'她也不講話了。過了一會兒，她把袋子換到另一隻手。\n「沒關係，你不用回答。」',v2:'他沒有催你。「你不講話的時候，跟小許很像。」',v4:'樓下有車開過去。他等到車聲沒了才開口。\n「嗯。這樣也算有講。」',
 h0:'「累到不想講話喔？」她幫你把椅子拉開。「那坐就好。」',h1:'她也沒有再問，把藥袋的口摺了一次，又打開。',h2:'她看了一眼那副空的碗筷。「你不講，我就當作沒事。」',h3:'她等了很久。「好啦，我知道了。」\n你什麼都沒有說。',hos:'她閉上眼睛，手還拉著你的袖子。',
 j1:'雨很大。他笑了一下。「沒關係，我話多。」',j2:'她從鏡子裡看你，看了很久。「陳陌也是這樣不講話的。」',j3:'他低頭翻了翻那本冊子。「這個，我也不會寫。」',
 s1:'「喂？……有在聽就好。」他那邊有翻紙的聲音。',s2:'「你不講話，那個也會記。」他小聲說。',s3:'「……嗯。我也不知道要講什麼。」',s4:'「你旁邊有人嗎？」他等了一下。「我旁邊有。」'};
// 被插話，每次對話只唸一次
const CU_={boss:'「欸，我話還沒講完。……好啦，你講。」',mom:'「你先聽我講完啦。」',wife:'「啊，好，你先說。」',jiang:'他停下來，讓你先說。',mei:'她挑了一下眉毛，沒有生氣。'};
const keyOf=id=>/^v\d/.test(id)?'v'+S.n:/^hm/.test(id)?S.ph=='jy'?'j'+S.n:S.hos?'hos':'h'+S.n:/^sl/.test(id)?'s'+(S.n==4?4:Math.max(1,Math.min(3,S.sl?.c||1))):'';
const DLG='#talk,#cb,#page section.ch',play0=play,esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
// 一次講一兩句：先照段落，整段都是說話又太長的再從句號切開
const beats=t=>t.split('\n').filter(Boolean).flatMap(l=>{if(l.length<46||!/^「[^「」]*」$/.test(l))return[l];const a=l.slice(1,-1).split(/(?<=[。？！])/),o=[];let c='';for(const s of a){if(c&&(c+s).length>34){o.push(c);c=''}c+=s}o.push(c);return o.map(s=>`「${s}」`)});
let R=null,carry=null;// R：正在進行的這一段；carry：做了決定，下一段接在同一串後面
function line(t,c=''){R.log.querySelectorAll('.ln:not(.old)').forEach(e=>{if(!R.now.has(e))e.classList.add('old')});const e=document.createElement('div');e.className='ln '+c;e.textContent=t;R.log.append(e);R.now.add(e);R.L.push([t,c]);down();return e}
const down=()=>{R.log.scrollTop=R.log.scrollHeight};
function open(el,who,L){if(R)stop();const box=el.closest(DLG);el.classList.add('tlog');el.textContent='';box.style.height='';box.classList.add('tl');R={log:el,box,who,L:[],now:new Set,q:[],cur:null,t:0,at:performance.now(),end:null,cut:0};for(const[t,c]of L||[])line(t,c);R.now.clear();R.log.querySelectorAll('.ln').forEach(e=>e.classList.add('old'));box.onclick=e=>{if(!R||R.box!=box||e.target.closest('button,a')||performance.now()-R.at<250)return;flush()};return R}
function stop(){clearTimeout(R.t);R.cur=null;R.q=[];R.end=null}
const busyT=v=>R.box.classList.toggle('typ',v);
const snd=(ch,q,i)=>{const[pt]=VO[R.who]||VO.none,p=/[「」，。？！…、：\s]/.test(ch);if(q&&pt){lp.t=performance.now();if(p)lp.v=0;else if(i%2)lp.v=[2,1,2,0,1][(i+ch.charCodeAt(0))%5]}if(q&&pt&&!p)tone(pt+(ch.charCodeAt(0)%7)*pt*.045,.055,.055,'sawtooth',pt*.88);else if(!q&&i%3==0)tone(1700,.01,.012,'square')};
// 標點停得比以前久，講完一句再停一下
const wait=(ch,q)=>/[。？！]/.test(ch)?q?480:300:ch=='…'?380:/[，：]/.test(ch)?210:ch=='、'?130:q?(VO[R.who]||VO.none)[1]:28;
function next(){const r=R;if(!r)return;if(!r.q.length){busyT(false);const f=r.end;r.end=null;return f&&f()}const b=r.q.shift();if(r.late&&r.q.filter(x=>x.c!='em').length<2){const f=r.late;r.late=null;f()}if(b.me){const e=line(b.t,'me');r.now=new Set([e]);r.cur=null;r.t=setTimeout(next,still?0:420);return}
 const e=line('',b.c||''),A=document.createElement('span'),B=document.createElement('span');B.style.visibility='hidden';e.append(A,B);r.L[r.L.length-1][0]=b.t;r.cur={b,A,B,i:0,e};if(still||b.c=='em')return fin();type()}
function fin(){const c=R.cur;c.A.textContent=c.b.t;c.B.textContent='';nmT(c.b.t);R.cur=null;down();R.t=setTimeout(next,still?0:c.b.c=='em'?300:620)}
function type(){const r=R,c=r.cur;if(!c||!r.log.isConnected)return;const t=c.b.t,ch=t[c.i++],s=t.slice(0,c.i),q=s.lastIndexOf('「')>s.lastIndexOf('」')||ch=='」';c.A.textContent=s;c.B.textContent=t.slice(c.i);nmT(s);if(c.i==1)down();snd(ch,q&&ch!='」',c.i);if(c.i>=t.length)return fin();r.t=setTimeout(type,wait(ch,q))}
// 點一下：剩下的一次出來
function flush(){const r=R;if(!r||!r.cur&&!r.q.length)return;clearTimeout(r.t);if(r.cur){const c=r.cur;c.A.textContent=c.b.t;c.B.textContent='';nmT(c.b.t);r.cur=null}while(r.q.length){const b=r.q.shift();line(b.t,b.me?'me':b.c||'');nmT(b.t)}next()}
const add=t=>beats(t).map(t=>({t}));
function go(q,end){R.q=q;R.end=end;R.at=performance.now();R.now.clear();busyT(true);next()}
play=function(el,text,w,done){if(!el.closest(DLG))return play0(el,text,w,done);const L=carry==el.closest(DLG)?R.L:null;carry=null;open(el,w,L);go(add(text),done)};
chat=function(box,{head,who,text,em,topics,opts,onAsk}){carry=null;const key=keyOf(opts[0].id),left=[...topics],M=topics.length&&ME[key],sil=!(/^h/.test(key)&&!topics.length)&&QU[key];let att=M?M():null,asked=0,hush=0;
 box.innerHTML=`${typeof head=='function'?head():head}<p id="tk"></p><div class="tps"></div><p class="askq" hidden></p><div class="ops">${opts.map(o=>`<button id="${o.id}">${o.t}</button>`).join('')}</div>`;
 const T=box.querySelector('.tps'),O=box.querySelector('.ops'),K=box.querySelector('.askq'),my=open(box.querySelector('#tk'),who);
 const btn=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=e=>{e.stopPropagation();if(R!=my)return;paper();f()};T.append(b);return b};
 const draw=v=>{T.replaceChildren();if(v)v[1].forEach(([a,r],i)=>btn(a,()=>{(S.me=S.me||{})[key]=i;save();T.replaceChildren();go([{t:a,me:1},...add(r)],idle)}));else{left.forEach((q,i)=>btn(q[0],()=>{left.splice(i,1);onAsk&&onAsk();cutIn(q[0],q[1])}));if(sil&&!hush)btn('（不說話）',()=>{hush=1;const k='q_'+who;(S.me=S.me||{})[k]=(S.me[k]||0)+1;save();cutIn('……',sil)}).className='qu'}
  T.hidden=!T.children.length;down()};
 // 都講完了：先問主角那一句，再輪到追問和決定
 const idle=()=>{my.late=null;if(att){const a=att;att=null;O.classList.add('off');T.replaceChildren();return go(add(a[0]),()=>draw(a))}O.classList.remove('off');draw();const a=asked&&askF(who);K.hidden=!a;K.textContent=a||'';down()};
 // 他還沒講完就開口：句子斷在一半，回完你再把剩下的講完
 function cutIn(q,a){asked=1;const c=my.cur;let rest=my.q.splice(0);clearTimeout(my.t);if(c){const s=c.b.t.slice(0,c.i),z=c.b.t.slice(c.i),inq=s.lastIndexOf('「')>s.lastIndexOf('」');my.cur=null;
   if(inq&&c.i-s.lastIndexOf('「')>3&&z.length>5){const h=s.replace(/[，、。？！…：]+$/,'')+'——」';c.e.textContent=h;my.L[my.L.length-1][0]=h;rest.unshift({t:'「……'+z.replace(/^[，、。？！…：]+/,'')});if(!my.cut&&CU_[who]&&q!='……'){my.cut=1;a=CU_[who]+'\n'+a}}
   else if(!inq||z.length<=5)c.e.textContent=c.b.t;else{c.e.remove();my.L.pop();rest.unshift(c.b)}nmT(c.b.t)}
  O.classList.add('off');K.hidden=true;draw();go([{t:q,me:1},...add(a),...rest],idle)}
 opts.forEach(o=>$(o.id).onclick=e=>{e&&e.stopPropagation();if(R!=my)return;line(o.t,'me');carry=box;o.go(e);carry=null});
 // 快講完了才能插話，免得問到他還沒提的事
 O.classList.add('off');T.hidden=true;my.late=()=>draw();go([...add(text),...(em?[{t:em,c:'em'}]:[])],idle)};
window.TLK={ME,QU,CU_,beats,get R(){return R}}})();
