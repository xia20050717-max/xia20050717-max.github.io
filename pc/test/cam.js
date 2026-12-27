// 轉頭的算式：不同更新頻率走的距離一樣、停得乾脆、反向沒有延遲。用法：node pc/test/cam.js
const C=require('../cam.js');let bad=0;const ok=(n,v,t)=>{if(!t)bad++;console.log(t?'✓':'✗',n,v)};
for(const m of C.MODE)for(const g of[1,5,10]){
 // 0.3 秒貼邊、0.2 秒放開、0.2 秒反向，各種更新頻率（含忽快忽慢）
 const run=hz=>{let v=0,q=0,t=0,i=0;while(t<.7-1e-9){const f=hz||[45,144,90,200][i++%4],nx=[.3,.5,.7].find(x=>x>t+1e-9),dt=Math.min(1/f,nx-t),w=t<.3-1e-9?C.speed(1,m,g):t<.5-1e-9?0:-C.speed(.6,m,g);const[a,x]=C.step(v,w,dt,m,g);v=a;q+=x;t+=dt}return q};
 const L=[30,60,144,240,0].map(run);ok(`${m.n} 靈敏度${g} 30/60/144/240/不穩定 Hz`,L.map(x=>x.toFixed(4)).join(' '),Math.max(...L)-Math.min(...L)<1e-6);
 let v=C.speed(1,m,g),q=0,t=0;while(v){const[a,x]=C.step(v,0,1/240,m,g);v=a;q+=x;t+=1/240}ok('  放開後滑行',`${(t*1e3).toFixed(0)}ms ${(q*100).toFixed(1)}%`,t<=.07&&q<.13);
 const[a,x]=C.step(C.speed(1,m,g),-C.speed(1,m,g),1/60,m,g);ok('  反向第一格就往回',(x*100).toFixed(2)+'%',x<0&&a<0)}
for(const c in C.CURVE){const f=C.CURVE[c][1];let p=-1,mono=1;for(let i=0;i<=100;i++){const y=f(i/100);if(y<p)mono=0;p=y}ok('曲線 '+C.CURVE[c][0]+' 越靠邊越快、頭尾是 0 和 1',[f(0),f(1)].map(x=>x.toFixed(3)).join(),mono&&Math.abs(f(0))<1e-9&&Math.abs(f(1)-1)<.002)}
process.exit(bad?1:0)
