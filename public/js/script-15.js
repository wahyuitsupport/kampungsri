
/* ===== V306: dasar bersama. S.d306 = data tersimpan (pendapatan angkot, pajak, misi pangkalan, lampu) ===== */
var V306={};
(function(){
["rs19","kh","khq","khi","hlt","zeb","gdel","cf19","d306"].forEach(function(k){try{if(FD.indexOf(k)<0)FD.push(k)}catch(e){}});
V306.d=function(){var d=S.d306=S.d306||{};d.ak=d.ak||{};d.pj=d.pj||{};d.pk=d.pk||{};return d};
/* ---------- simpanan aman: cadangan bergilir, tab lama tidak boleh menimpa, pulihkan dari menu ---------- */
var BK="kbs_cad306_",terakhir=0,saya=null,beku=0;
function baca1(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function rumah(d){var n=0;try{n+=((d.rs19&&d.rs19.L)||[]).length}catch(e){}try{for(var k in(d.kh||{}))if(d.kh[k]>0&&+k<100)n++}catch(e){}return n}
V306.rumah=rumah;rumah=function(d){var n=V306.rumah(d);try{n+=d.d306.rw.L.length}catch(e){}return n};V306.rumahS=rumah;
function cadang(paksa){var d=baca1(KEY);if(!d||!d.at)return;var i,L=[];for(i=0;i<4;i++)L.push(baca1(BK+i));var baru=0;L.forEach(function(q){if(q&&q.at>baru)baru=q.at});if(!paksa&&Date.now()-baru<20*36e5)return;
 /* yang paling banyak rumahnya tidak ikut terhapus */
 var mx=-1,sim=-1;L.forEach(function(q,k){if(q&&rumah(q)>mx){mx=rumah(q);sim=k}});var t=-1,ta=1e18;L.forEach(function(q,k){if(!q){if(ta>-1){ta=-1;t=k}return}if(k===sim&&mx>rumah(d))return;if(q.at<ta){ta=q.at;t=k}});if(t<0)return;try{localStorage.setItem(BK+t,JSON.stringify(d))}catch(e){}}
var sim0=simpan;simpan=function(){if(beku)return;try{var k=baca1(KEY);if(saya&&k&&k.at&&k.at>saya+1500){beku=1;toast("⚠️ "+t16("Game juga terbuka di tab lain. Tab ini berhenti menyimpan supaya simpananmu tidak tertimpa.","The game is open in another tab. This tab stops saving so your save is not overwritten."),7000);return}}catch(e){}
 var r=sim0.apply(this,arguments);try{var q=baca1(KEY);if(q&&q.at)saya=q.at}catch(e){}return r};
try{cadang(false)}catch(e){}
V306.daftarSimpanan=function(){var o=[],ada={};function tambah(n,d){if(!d||!d.version||d.cash==null)return;var k=d.at+"_"+d.cash;if(ada[k])return;ada[k]=1;o.push({n:n,d:d})}
 try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k===KEY)continue;if(k.indexOf(KEY)==0||k.indexOf(BK)==0)tambah(k,baca1(k))}}catch(e){}try{tambah("sesi",JSON.parse(sessionStorage.getItem(KEY)))}catch(e){}
 return o.sort(function(a,b){return(b.d.at||0)-(a.d.at||0)})};
V306.pulihkan=function(d){try{cadang(true);localStorage.setItem(KEY,JSON.stringify(d))}catch(e){return toast("⚠️ "+t16("Browser menolak menyimpan","Browser refused to save"),3000)}beku=1;try{S.on=0}catch(e){}toast("✅ "+t16("Simpanan dipulihkan, memuat ulang…","Save restored, reloading…"),2500);setTimeout(function(){location.reload()},900)};
/* ambil rumahnya saja dari simpanan lain, progres sekarang tetap */
V306.ambilRumah=function(d){var n=0,s=rsS19();((d.rs19&&d.rs19.L)||[]).forEach(function(L){if(s.L.length>=RS_MAX)return;var c=JSON.parse(JSON.stringify(L));if(s.L.some(function(q){return Math.hypot(q.x-c.x,q.z-c.z)<9}))return;c.id=++s.n;s.L.push(c);n++;try{if(c.st==0)rsLand19(c);else if(c.st==1){rsSite19(c);rsKarto19(c)}else rsHouse19(c)}catch(e){errOnce("ar306",e)}
  if(d.kh&&L.id!=null)for(var k in d.kh)if(+k===100+L.id&&S.kh)S.kh[100+c.id]=d.kh[k]});for(var k in(d.kh||{}))if(+k<100&&d.kh[k]>0&&!((S.kh||{})[k]>0)){S.kh=S.kh||{};S.kh[k]=d.kh[k];n++;try{KH19.forEach(function(h){if(h.i==k)khBuild19(h)})}catch(e){}}
 simpan();toast(n?"🏠 "+n+t16(" rumah dikembalikan"," house(s) restored"):t16("Tidak ada rumah yang bisa diambil","No house could be restored"),3200)};
function tgl(t){try{return new Date(t).toLocaleString(G16.lang=="en"?"en-GB":"id-ID",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch(e){return""}}
V306.menuSimpanan=function(){cp16("🛟 "+t16("Pulihkan simpanan","Restore a save"),function(el,bt){var d=el("div","");d.className="row";d.style.gridColumn="1/-1";bt("◀ "+t16("Pengaturan","Settings"),function(){set16()},d);
 var L=V306.daftarSimpanan();function p(h){var q=el("p",h);q.style.gridColumn="1/-1";return q}
 p("<small>"+t16("Cadangan dibuat otomatis sekali sehari di browser ini. Simpanan dari browser atau file game lain tidak terlihat di sini, pakai Ekspor di sana lalu Impor di sini.","Backups are made automatically once a day in this browser. Saves from another browser or game file are not visible here; use Export there and Import here.")+"</small>");
 if(!L.length)p(t16("Belum ada cadangan di browser ini.","No backup in this browser yet."));
 L.slice(0,8).forEach(function(q){var r=el("div","<b>"+tgl(q.d.at)+"</b><br><small>"+t16("Hari ","Day ")+(q.d.day||1)+" · Lv "+(q.d.lvx||1)+" · "+rp(q.d.cash||0)+" · 🏠 "+rumah(q.d)+"</small>");r.className="row";r.style.gridColumn="1/-1";var y=0,b=bt(t16("Pakai semua","Use all"),function(){if(!y){y=1;b.textContent=t16("Yakin? Ketuk lagi","Sure? Tap again");return}V306.pulihkan(q.d)},r);if(rumah(q.d))bt("🏠 "+t16("Ambil rumah saja","Take houses only"),function(){V306.ambilRumah(q.d)},r,true)})})};
setInterval(function(){try{if(S.on&&!beku)cadang(false)}catch(e){}},6e5);
/* ---------- rute di lajur jalan yang sebenarnya ---------- */
function dij(a,b){var N=JLR.siapkan(),n=N.length,G=new Float32Array(n).fill(1e9),F=new Int32Array(n).fill(-1),H=[[0,a]];G[a]=0;while(H.length){var k=0,i;for(i=1;i<H.length;i++)if(H[i][0]<H[k][0])k=i;var e=H.splice(k,1)[0],u=e[1];if(u===b)break;if(e[0]>G[u]+.001)continue;for(i=0;i<N[u].e.length;i++){var w=N[u].e[i],g=e[0]+w[1];if(g<G[w[0]]){G[w[0]]=g;F[w[0]]=u;H.push([g,w[0]])}}}if(G[b]>1e8)return null;var P=[];for(k=b;k>=0;k=F[k])P.unshift(k);return P}
function simpul(x,z,dx,dz){var N=JLR.siapkan(),b=-1,bd=1e9;for(var i=0;i<N.length;i++){var q=N[i],d=Math.hypot(q.x-x,q.z-z);if(dx!=null&&q.dx*dx+q.dz*dz<.5)d+=20;if(d<bd){bd=d;b=i}}return b}
/* W: [x,z,arahx,arahz]; hasil garis halus. tutup=1 kembali ke awal */
V306.rute=function(W,tutup){var N=JLR.siapkan(),I=W.map(function(w){return simpul(w[0],w[1],w[2],w[3])}),A=[],i;if(tutup)I.push(I[0]);for(i=1;i<I.length;i++){var p=dij(I[i-1],I[i]);if(!p)return null;A=A.concat(i>1?p.slice(1):p)}
 var P=[];A.forEach(function(k,j){var y=N[k];if(j){var x=N[A[j-1]],cr=x.dx*y.dz-x.dz*y.dx;if(Math.abs(cr)>.35){var ex=y.x-x.x,ez=y.z-x.z,tm=(ex*y.dz-ez*y.dx)/cr;if(tm>.3&&tm<12){var px=x.x+x.dx*tm,pz=x.z+x.dz*tm;P.push([(px*3+(x.x+y.x)/2)/4,(pz*3+(x.z+y.z)/2)/4])}}}P.push([y.x,y.z])});
 for(var u=0;u<2;u++){var B=[P[0]];for(i=0;i<P.length-1;i++){var a=P[i],b=P[i+1];B.push([.75*a[0]+.25*b[0],.75*a[1]+.25*b[1]],[.25*a[0]+.75*b[0],.25*a[1]+.75*b[1]])}B.push(P[P.length-1]);P=B}
 var O=[P[0]];P.forEach(function(p){var l=O[O.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>1)O.push(p)});return O};
/* putaran keliling kampung lewat semua jalan baru */
var LP=null;V306.putaran=function(){if(LP)return LP;LP=[];[
 [[20,2.45,1,0],[38,24,0,1],[20,67.25,-1,0],[-1.55,40,0,-1]],                              /* Jalan Pasar - Sekolah */
 [[-1.55,-20,0,-1],[50,-30,1,0],[87.7,-10,0,1],[60,5.55,-1,0]],                                /* Jalan Bank - Sungai */
 [[130,2.45,1,0],[183,22,0,1],[135,43,-1,0],[62,24,0,-1],[-50,5.55,-1,0],[-50,2.45,1,0]],  /* Jalan Komplek Timur - barat */
 [[130,2.45,1,0],[125,136,-1,0],[-35,104,0,-1],[-1.55,50,0,-1]],                           /* belakang sekolah - Jalan Lingkar */
 [[1.55,40,0,1],[20,64.15,1,0],[41,40,0,-1],[-30,5.55,-1,0],[-30,2.45,1,0]]                /* Sekolah - Jalan Pasar - barat */
 ].forEach(function(W){try{var P=V306.rute(W,1);if(P&&P.length>40)LP.push(P);else console.warn("putaran306 gagal",JSON.stringify(W[1]))}catch(e){errOnce("pt306",e)}});return LP};
V306.pilihAwal=function(P,a,b){var p=pl.position,L=[];for(var i=0;i<P.length;i+=3){var d=Math.hypot(P[i][0]-p.x,P[i][1]-p.z);if(d>a&&d<b&&!BL12.some(function(q){return Math.hypot(q.x-P[i][0],q.z-P[i][1])<9}))L.push(i)}return L.length?L[(Math.random()*L.length)|0]:-1};
})();
/* ===== kendaraan warga berkeliling lewat semua jalan ===== */
(function(){
var siap=0;
/* sepeda dan becak: ikut putaran jalan, tidak hanya jalan utama */
var v0=vehicles;vehicles=function(dt,ts){var R=siap?V306.putaran():[];VEH.forEach(function(v){if(!v.act||!v.P6)return;var l=LP12.get(v.g);if(l&&v.m6&&Math.hypot(l[0]-v.m6[0],l[1]-v.m6[1])>.0005){v.x=l[0];v.z=l[1]}v.s6=[v.x,v.z];v.dir=1;v.x=0;v.end=1e9});
 var s=VEH.map(function(v){return v.act});v0(dt,ts);
 VEH.forEach(function(v,i){if(!v.act){v.P6=null;return}var g=v.g;
  if(!s[i]&&R.length&&Math.random()<.8){var P=R[(Math.random()*R.length)|0],k=V306.pilihAwal(P,55,130);if(k>=0){v.P6=P;v.i6=(k+1)%P.length;v.n6=0;v.d6=0;v.s6=[P[k][0],P[k][1]];g.rotation.y=Math.atan2(P[v.i6][0]-P[k][0],P[v.i6][1]-P[k][1]);v.x=P[k][0];v.z=P[k][1];g.position.set(v.x,0,v.z);v.m6=null;LP12.delete(g);return}}
  if(!v.P6)return;var Q=v.P6,x=v.s6[0],z=v.s6[1],T=Q[v.i6],dx=T[0]-x,dz=T[1]-z,d=Math.hypot(dx,dz)||1,st=v.sp*dt;if(d<1){v.i6=(v.i6+1)%Q.length;v.n6++}
  x+=dx/d*st;z+=dz/d*st;v.d6=(v.o6&&Math.hypot(x-v.o6[0],z-v.o6[1])<.6)?(v.d6||0)+dt:0;if(!v.d6)v.o6=[x,z];v.x=x;v.z=z;v.m6=[x,z];g.position.x=x;g.position.z=z;var a=Math.atan2(dx,dz)-g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));g.rotation.y+=a*Math.min(1,dt*4);
  var pd=Math.hypot(pl.position.x-x,pl.position.z-z);if((v.n6>420||v.d6>25||S.h>=17)&&pd>70||pd>210){v.act=0;v.P6=null;g.visible=false;v.wt=6+Math.random()*16}})};
/* motor warga: tambah putaran ke daftar rute */
var kt=kvTick12;kvTick12=function(dt){var b=KV12.map(function(k){return k.on});KV12.forEach(function(k){if(k.on&&k.d>1&&k.i>=KVP12[k.d].length-1&&Math.hypot(pl.position.x-k.x,pl.position.z-k.z)<110)k.i=1});var r=kt.apply(this,arguments);if(siap)KV12.forEach(function(k,i){if(k.on&&!b[i]&&k.d>1){var P=KVP12[k.d],j=V306.pilihAwal(P,60,170);if(j<0){k.on=0;return}k.i=j+1;k.x=P[j][0];k.z=P[j][1];var q=P[Math.min(P.length-1,j+1)];k.ry=Math.atan2(q[0]-k.x,q[1]-k.z)}});return r};
/* tukang sayur: tiap hari jalurnya berbeda */
var sy0=syRoute10;syRoute10=function(){var R=siap?V306.putaran():[];if(R.length<3)return sy0.apply(this,arguments);var P=R[[0,2,4,1][(S.day||0)%4]%R.length].map(function(q){return[q[0],q[1]]}),c=0;SY10.pts=P;SY10.cum=[0];for(var i=1;i<=P.length;i++){var a=P[i-1],b=P[i%P.length];c+=Math.hypot(b[0]-a[0],b[1]-a[1]);SY10.cum.push(c)}SY10.L=c;SY10.h6=S.day};
/* kurir: sesekali datang lewat Jalan Pasar */
var dp=dispatch;dispatch=function(o){var r=dp.apply(this,arguments);try{if(siap&&Math.random()<.5){var c=S.cr[S.cr.length-1],P=V306.rute([[20,64.15,1,0],[41,40,0,-1],[30,5.55,-1,0]]);if(P&&c&&c.i==1){c.p=P.concat(RT.slice(2));c.g.position.set(P[0][0],0,P[0][1]);c.g.rotation.y=Math.PI/2}}}catch(e){errOnce("kr306",e)}return r};
/* satpam keliling: bergantian lewat jalan baru, di trotoar */
var RR=[[[10.5,9.5],[-7,-.2],[-38,-.2],[-7,8.2],[10.5,9.5]],
 [[10.5,9.5],[30,8.2],[42.3,30],[40,61.5],[4.2,61.5],[4.2,20],[10.5,9.5]],
 [[10.5,9.5],[4.2,60],[4.2,98],[4.2,112],[-20,129.5],[-39.2,104],[-22,82.4],[-4.2,70],[-4.2,12],[10.5,9.5]],
 [[10.5,9.5],[-7,8.2],[-48,8.4],[-102,8.4],[-48,-.2],[-7,-.2],[10.5,9.5]],
 [[10.5,9.5],[60,-.2],[81.6,-10],[50,-34.5],[8,-43],[4.2,-20],[10.5,9.5]]],ke=0;
var r7=ronda7;ronda7=function(dt,ts){var on=RND.on,b;if(!on&&siap&&V306.rnd!==ke){V306.rnd=ke;try{var W=RR[ke%RR.length],P=[];for(b=1;b<W.length;b++){var q=null;try{q=TRT303.rute(W[b-1][0],W[b-1][1],W[b][0],W[b][1])}catch(e){}P=P.concat(q||[W[b-1],W[b]])}if(P.length>3){RNR.length=0;P.forEach(function(p){RNR.push([p[0],p[1]])})}}catch(e){errOnce("rd306",e)}}var r=r7.apply(this,arguments);if(on&&!RND.on)ke++;return r};
var t=0,c=cdTick12;cdTick12=function(dt,ts){var r=c.apply(this,arguments);if(!siap&&S.on){t+=dt;if(t>4&&PTS3.ok===1&&AB266.ok&&AC266.ok){try{V306.putaran().forEach(function(P){KVP12.push(P.concat([P[0]]))});siap=1;V306.siap=1;syRoute10()}catch(e){siap=1;errOnce("sp306",e)}}}
 if(siap&&SY10.h6!==S.day&&!SY10.on)try{syRoute10()}catch(e){}return r};
})();
