
/* ===== V305: setelah angkot selesai beroperasi, warga yang masih menunggu di halte pulang ===== */
var PLG305={n:0};
(function(){
var t=0,E=null;
function tutup(){return S.h>=21||S.h<4.9}
function rumah(x,z,k){try{if(!E||!E.length)E=ents16().filter(function(e){return/^Rumah/.test(e.n)})}catch(e){E=[]}var L=E.map(function(e){return[Math.hypot(e.x-x,e.z-z),e]}).filter(function(q){return q[0]>7&&q[0]<75}).sort(function(a,b){return a[0]-b[0]});if(!L.length)return null;var h=L[k%Math.min(4,L.length)][1],a=null;try{a=approach16(h)}catch(e){}return a||h}
function bilang(e){try{wb(e,"🌙 "+t16("Angkotnya sudah habis, pulang dulu ya","No more angkots tonight, heading home"));e.bt=3;setTimeout(function(){try{wb(e,null)}catch(x){}},6000)}catch(x){}}
function cek(){if(!tutup())return;var k=0;
 ABL269.forEach(function(B){if(!B.pool||B.V.some(function(a){return a.on}))return;B.pool.forEach(function(p){if(p.st!=1&&p.st!=4)return;var S0=B.S[p.stop],i=S0?S0.q.indexOf(p):-1;if(i>=0)S0.q.splice(i,1);PLG305.n++;
   if(!S0||Math.hypot(pl.position.x-p.e.x,pl.position.z-p.e.z)>90){p.st=0;p.e.g.visible=false;try{wb(p.e,null)}catch(e){}return}
   p.st=3;p.ba=null;p.arr=0;p.wp=null;p.fo=null;p.shopGo=0;p.wd=k%2?1:-1;p.t=-1.2*k;p.dl=0;k++;p.e.g.visible=true;try{eaFade19(p.e.g,1)}catch(e){}bilang(p.e)})});
 if(AK12.some(function(a){return a.on&&!a.ret}))return;
 PL12.forEach(function(p){if(p.sf||(p.st!=1&&p.st!=2))return;var e=p.e,h;if(p.slot>=0&&SP12[p.stop]){SP12[p.stop].occ[p.slot]=0;p.slot=-1}PLG305.n++;p.sit=0;p.wp=null;p.veh=null;p.r303=null;
  h=rumah(e.x,e.z,k++);if(!h){h={x:SP12[p.stop].dr[0],z:SP12[p.stop].dr[1]}}p.st=5;p.adl=0;p.tx=h.x;p.tz=h.z;e.g.visible=true;bilang(e)})}
var c=cdTick12;cdTick12=function(dt,ts){var r=c.apply(this,arguments);if(S.on&&!S.pause){t+=dt;if(t>1){t=0;try{cek()}catch(e){errOnce("plg305",e)}}}return r};
})();
