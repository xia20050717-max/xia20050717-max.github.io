// ══ 網點：大色塊的點調淡，字底下不鋪點，道具的點跟房間一樣大（一格 2px） ══
// 每個色盤先算好一張表：亮度 0 到 255 × 16 種點的位置。K 是點有多濃：1 是整格換色，0 沒有點
const DOTS=(()=>{const T=new WeakMap(),C=[31,93,158,223];
const tab=(P,K)=>{let m=T.get(P);if(!m)T.set(P,m={});if(m[K])return m[K];const t=m[K]=new Uint8ClampedArray(256*16*3);
 for(let v=0;v<256;v++){let j=0;while(j<2&&v>C[j+1])j++;const u=Math.max(0,Math.min(1,(v-C[j])/(C[j+1]-C[j])));for(let b=0;b<16;b++){const w=v+(b-7.5)*5.2,h=P[w<62?0:w<125?1:w<192?2:3];for(let c=0;c<3;c++)t[(v*16+b)*3+c]=(P[j][c]+(P[j+1][c]-P[j][c])*u)*(1-K)+h[c]*K}}return t};
const O={K:.6,flat:[]};
const lay=(d,w,h,P,val,K=O.K)=>{const t=tab(P,K),f=O.flat.length?tab(P,0):t;for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const v=val(i,x,y);if(v==null)continue;const q=f!=t&&O.flat.some(r=>x>=r[0]&&y>=r[1]&&x<r[2]&&y<r[3])?f:t,k=((v<0?0:v>255?255:v|0)*16+B4[(y&3)*4+(x&3)])*3;d[i]=q[k];d[i+1]=q[k+1];d[i+2]=q[k+2];d[i+3]=255}};
// 主畫面的片名直接寫在圖上：那一塊不鋪點
const title=cv=>{const h=cv==view.cv&&document.querySelector('#page h1 .en')?.parentNode;if(!h)return[];const r=h.getBoundingClientRect(),c=cv.getBoundingClientRect(),k=Math.max(c.width/cv.width,c.height/cv.height)||1,X=x=>(x-c.x-c.width/2)/k+cv.width/2,Y=y=>(y-c.y-c.height/2)/k+cv.height/2;return[[X(r.left)-3,Y(r.top)-3,X(r.right)+3,Y(r.bottom)+3]]};
if(LS){
 ink=(cv,pal,dim=1,gr=0)=>{const w=cv.width,h=cv.height,im=g.getImageData(0,0,w,h),d=im.data,small=cv.id=='scr'&&!$('game').classList.contains('tvo');
  if(w==360&&gr&&!still)twk(w,h,3,90,(x,y)=>{for(let a=0;a<3;a++)for(let b=0;b<3;b++){const i=((y+a)*w+x+b)*4;d[i]=Math.max(0,Math.min(255,d[i]+(d[i]<100?66:-52)))}});
  const f=O.flat;if(!f.length)O.flat=title(cv);lay(d,w,h,PAL[pal],i=>d[i]*dim+(gr?(Math.random()-.5)*gr:0),small?.35:O.K);O.flat=f;cv.getContext('2d').putImageData(im,0,0)};
 inkA=(cv,w,h,pal,dim,Z)=>{const im=g.getImageData(0,0,w,h),d=im.data,P=PAL[pal],t=tab(P,O.K),e=tab(P,0);
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const b=B4[(y&3)*4+(x&3)];if(d[i+3]>127){const v=d[i]*dim,k=((v>255?255:v|0)*16+b)*3,q=d[i]<8?e:t;d[i]=q[k];d[i+1]=q[k+1];d[i+2]=q[k+2];d[i+3]=255}else if(Z&&Z[i+3]>127&&b<11){d[i]=P[0][0];d[i+1]=P[0][1];d[i+2]=P[0][2];d[i+3]=255}else d[i+3]=0}
  cv.width=w;cv.height=h;cv.getContext('2d').putImageData(im,0,0);g.fillStyle='#030303';g.fillRect(0,0,w,h)};
 // 電視外殼：照原本的 240 格畫好，縮成 2px 一格再上色
 const pix0=pix;pix=(cv,pal,hole)=>{if(cv.id!='box')return pix0(cv,pal,hole);const W=cv.width,H=cv.height,w=Math.round(cv.offsetWidth/2),h=Math.round(cv.offsetHeight/2);if(!w||!h)return pix0(cv,pal,hole);
  const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(oc,0,0,W,H,0,0,w,h);g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.drawImage(c,0,0);g.restore();
  cv.width=w;cv.height=h;pix0(cv,pal,hole&&((x,y)=>hole((x+.5)*W/w|0,(y+.5)*H/h|0)))};
}
// 16 格的小圖放大一倍、斜邊補平，變成 2px 一格（公事包裡的東西用）
const twice=a=>{const n=Math.sqrt(a.length),o=[],A=(x,y)=>x<0||y<0||x>=n||y>=n?'.':a[y*n+x];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const p=A(x,y),u=A(x,y-1),r=A(x+1,y),l=A(x-1,y),d=A(x,y+1),k=(y*2)*n*2+x*2;o[k]=l==u&&l!=d&&u!=r?u:p;o[k+1]=u==r&&u!=l&&r!=d?r:p;o[k+n*2]=d==l&&d!=r&&l!=u?l:p;o[k+n*2+1]=r==d&&r!=u&&d!=l?d:p}return o.join('')};
const svg=k=>{const s=twice(PX[k]);let r='';for(let y=0;y<32;y++)for(let x=0;x<32;){const c=s[y*32+x];let w=1;while(x+w<32&&s[y*32+x+w]==c)w++;if(c!='.')r+=`<rect class="p${c}" x="${x}" y="${y}" width="${w}" height="1"/>`;x+=w}return`<svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`};
return{O,lay,svg}})();
