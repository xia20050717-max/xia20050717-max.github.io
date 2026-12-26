// ══ 桌上其他點得到的東西，和電視的插頭 ══
// 插座可以拔。沒畫面，過一下督導就來敲門。第三次他用膠帶貼起來
const PLUG=(()=>{const G=$('game'),mk=(id,l,x,y,w,h,f)=>{const b=document.createElement('button');b.className='xo';b.id='xo-'+id;b.type='button';b.setAttribute('aria-label',l);b.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;b.onclick=()=>{if(busy||rg)return;const t=f();if(t){tone(400,.05,.06);tip(t)}};G.append(b);return b},m=k=>()=>MU(k);
mk('box','接線盒',444,38,28,24,m('box'));mk('nts','牆上的便條',568,42,54,30,m('nts'));mk('out','插座',650,48,42,26,pull);mk('tvn','電視上的紙條',164,30,50,24,m('tvn'));mk('lok','右邊的抽屜',148,214,104,40,()=>{for(const i of[0,.09])tone(150,.03,.2,'square',90,i);return MU('lok')});mk('rol','滾輪',0,396,74,134,()=>{hiss(.3,.25,500);return MU('rol')});const X_=mk('off','關掉的電視',36,72,206,128,m('off'));
let at=0,kn=0;
function pull(){if(S.pl==1){on();return'插回去了。'}if((S.pn|0)>=3)return'他用膠帶貼起來了。';if(S.ph!='card')return MU('plg');S.pl=1;S.pn=(S.pn|0)+1;at=performance.now();kn=0;save();hiss(.06,.5,1800);tone(70,.12,.3,'square',40);amb('room');return'啪。電視黑了。'}
function on(){S.pl=0;save();hiss(.25,.35,2400);tone(90,.1,.2,'sine',120);const c=nowc();if(c&&X[c.id])amb(X[c.id].au)}
const knock=()=>{for(const i of[0,.22,.44]){tone(105,.07,.5,'square',60,i);hiss(.05,.4,300,i)}};
const free=()=>AR.hidden&&!busy&&!turned&&!rg&&!sel&&S.ph=='card'&&$('call').hidden&&$('bell').hidden&&$('over').hidden&&$('fax').hidden&&$('sht').hidden&&$('dw').hidden&&!$('tup')&&!document.querySelector('.dr,#tray .sp.up,dialog[open]');
CK.si(()=>{if(!S||!S.d)return;const v=S.pl==1&&/^(card|res|visit)$/.test(S.ph);G.classList.toggle('tvo',v);X_.hidden=!v;if(S.pl==1&&S.ph=='pay')S.pl=0;if(!v)return;if(!at)at=performance.now();const t=performance.now()-at,w=S.pn>1?4500:9000;if(t<w||!free())return;if(!kn){kn=performance.now();knock();tip('有人敲門。',2);return}if(performance.now()-kn>1700)boss()},250);
// 門開了一條縫，他站在走廊的燈底下
SC.knk=function(t){sky(20,34);r(62,0,116,110,84);gl(120,8,70,.6);r(56,0,6,110,150);r(178,0,6,110,150);r(184,0,3,110,6);c(196,72,3.500,3.5,190);face(120+sn(t*.7),46,33,'boss',{m:still?0:lip()*.2,look:sn(t*.4)>.6?1:0})};
const SAY=[['「電視怎麼關了？」\n他把門推開一條縫，沒有進來。\n「插回去，我等你。」'],['「又掉了？」\n「我在樓下看得到你那格是黑的。」'],['他自己開門進來，手上拿著一捲膠帶。\n「你坐，我來。」']];
function boss(){const n=Math.min(2,S.pn-1),B=$('call'),ov=view,hd=`<h2>${n==2?'':'門外　'}${nmB()}</h2>`;busy=true;at=0;$('tip').textContent='';B.hidden=false;B.innerHTML='<canvas id="cv" width="240" height="110" role="img" aria-label="督導"></canvas><div id="cb"></div>';who='boss';view={cv:$('cv'),sc:'knk',pal:'red'};t0=performance.now();
 const end=(t,d)=>{S.b=clamp(S.b+d);meters();on();$('cb').innerHTML=`${hd}<p id="ct"></p><button id="cx" hidden>繼續看稿</button>`;play($('ct'),t,'boss',()=>$('cx').hidden=false);$('cx').onclick=e=>{e.stopPropagation();B.hidden=true;B.innerHTML='';view=ov;busy=false;tip('')}};
 const O=[[['插回去','「好了，有畫面了。」\n腳步聲走了幾步，停一下，才又走。',-2],['「它自己掉的。」','「喔。」\n「那個插座很緊耶。」',-4]],[['插回去','「不要再掉了喔。」',-3],['「眼睛痛，想休息一下。」','「那你閉眼睛就好。電視要開著。」',-4]],[['讓他貼','他貼了三層，用拇指壓一壓。\n「這樣就不會掉了。」',-5]]][n];
 chat($('cb'),{head:hd,who:'boss',text:SAY[n][0],topics:[],opts:O.map((o,i)=>({id:'pl'+i,t:o[0],go:()=>end(o[1],o[2])}))})}
return{pull,on}})();
