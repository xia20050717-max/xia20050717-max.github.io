// ══ 下班後的時鐘：每一站現在幾點。只算時間，不改遊戲數值。以打卡時間往後推 ══
// 第三夜先去化妝間，再下樓；加班搭得起計程車就快 15 分鐘；上車聊兩句多 10 分，喝茶多 30 分
const AFTER=(()=>{
const T=(n=S.n)=>{const o=pm(n),mei=n==2,cab=lv(n)&&S.tx!==0,k=S.bkn===n?S.blk:0,x=k==3&&!S.blkH?10:k>3?30:0,A={out:o};
 if(mei){A.meet=o+8;A.meet2=o+38}A.walk=mei?A.meet2:o;A.coat=A.walk+4;A.shop=(mei?A.meet2+5:o+5)+1+x;A.leave=A.shop+15;
 if(n==1||n==3){A.meet=A.leave+(n==3?4:0);A.meet2=A.meet+(n==3?30:4)}const e=n==1||n==3?A.meet2:A.leave;A.home=e+(cab?10:25);A.off=A.home+30;A.film=540;return A};
let was='';
// 哪一個畫面對哪一個時間
const now=()=>{const p=S.ph,t=T(),P=$('page');if($('over').hidden||!P)return 0;if($('film'))return p=='aft'?t.film:0;if($('down'))return t.walk;
 if(p=='coat'||$('cog'))return t.coat;if(p=='jy')return t.meet;if(p=='pay')return $('hn')?t.meet2:t.shop;if(p=='hx')return t.off;if(p=='hm')return $('hn')?t.meet2:t.home;return 0};
setInterval(()=>{if(!LS||!S||!S.d||!/^(aft|pay|coat|jy|hm|hx)$/.test(S.ph)){if(was){was='';document.querySelector('.aftm')?.remove()}return}const v=now(),P=$('page');let e=P.querySelector('.aftm');if(!v){e?.remove();was='';return}const s=hhm(v);if(e&&was==s)return;was=s;if(!e){e=document.createElement('p');e.className='aftm';P.append(e)}e.textContent=s;e.setAttribute('aria-label','現在 '+s)},120);
return{T,now}})();
