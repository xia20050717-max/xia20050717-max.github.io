// ══ 橫版：轉頭的手感。只管「游標在哪、過了多久、畫面該轉多少」，不碰畫面，所以 node 也能直接跑（pc/test/cam.js） ══
// 做法參考 FNAF、Zork Nemesis（靠邊的深度直接決定速度，不加慣性）和 Marzipano（用經過的時間算出精確位移），程式是自己寫的。
var CAM=(()=>{
// 深度 0（剛進邊緣區）到 1（貼著螢幕邊）換成速度的比例
const CURVE={
 lin:['線性',x=>x],
 seg:['分段',x=>x<.35?x*.5:x<.75?.175+(x-.35)*.95:.555+(x-.75)*1.78],
 quad:['二次方',x=>x*x],
 mix:['混合',x=>.45*x+.55*x*x]};
// zone 邊緣區多寬（畫面寬 960）；near 從正面開始轉要靠到多近；wait 停多久才算有意思要轉（毫秒）
// max 貼邊時一秒轉幾面牆；min 剛進邊緣區的速度；up 加速的時間常數、stop 從全速停下來要多久（秒）；key 按鍵轉一面多久（毫秒）
const MODE=[
 {n:'快速型',d:'邊緣區寬，一碰就走。適合想趕快瞄一眼的人。',c:'lin',zone:190,near:44,wait:30,max:2.5,min:.2,up:.025,stop:.04,key:330},
 {n:'自然型',d:'剛靠邊很慢，越貼邊越快。',c:'mix',zone:150,near:38,wait:50,max:1.7,min:.1,up:.05,stop:.06,key:480},
 {n:'精準型',d:'最慢，想停在哪裡就停在哪裡。',c:'quad',zone:120,near:30,wait:80,max:1.05,min:.05,up:.035,stop:.03,key:620}];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
// 靈敏度 1 到 10，5 是原速
const sens=g=>2**((clamp(g,1,10)-5)/3.5);
const depth=(dist,m)=>clamp((m.zone-dist)/(m.zone-4),0,1);
const speed=(d,m,g=5,c)=>d<=0?0:Math.min(4,m.max*sens(g)*(m.min+(1-m.min)*CURVE[c||m.c][1](d)));
// 走一格：v 現在的速度，w 想要的速度（都有正負），回傳 [新速度, 這段時間走了多遠]。
// 用算式直接積分，不是一格一格逼近，所以 30 到 240 Hz 走的距離一樣。
function step(v,w,dt,m,g=5){
 if(v*w<0)v=0;                                  // 反向：不先煞車，馬上往另一邊
 if(!w){if(!v)return[0,0];const f=Math.min(4,m.max*sens(g))/m.stop,t=Math.min(dt,Math.abs(v)/f),e=v-Math.sign(v)*f*t;return[Math.abs(e)<1e-6?0:e,(v+e)/2*t]}
 const k=Math.exp(-dt/m.up);return[w+(v-w)*k,w*dt+(v-w)*m.up*(1-k)]}
return{CURVE,MODE,sens,depth,speed,step,clamp}})();
if(typeof module=='object')module.exports=CAM;
