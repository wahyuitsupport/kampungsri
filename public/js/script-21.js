
/* ===== V307: pangkalan hidup. Warung kopi dengan misi, warga menunggu angkot pagi, petugas berkeliling ===== */
(function(){
function p7(){var d=V306.d();d.wk=d.wk||{s:0,v:{}};return d.wk}
function shut7(){S.talk=0;document.body.classList.remove("talk")}
/* ---------- Warung Kopi Sopir: Mang Oleh ---------- */
var AN=[["jaya","Pak Jaya"],["udin","Bang Udin"],["yanti","Bu Yanti"]],RC7=[["Kopi hitam tanpa gula","Black coffee, no sugar",0],["Kopi susu manis","Sweet milk coffee",1],["Kopi jahe hangat","Warm ginger coffee",2],["Teh tawar panas","Hot plain tea",3]],PIL=[["☕ Kopi saja","☕ Coffee only"],["☕🥛 Kopi + susu + gula","☕🥛 Coffee + milk + sugar"],["☕🫚 Kopi + jahe","☕🫚 Coffee + ginger"],["🍵 Teh","🍵 Tea"]];
var MO=[{k:"antar",t:["Antar kopi ke Pak Jaya, Bang Udin, dan Bu Yanti","Deliver coffee to Pak Jaya, Bang Udin and Bu Yanti"],n:3,r:45000,x:10},{k:"bahan",t:["Bawakan 2 kopi dan 2 gula untuk warung","Bring 2 coffee and 2 sugar for the stall"],n:1,r:40000,x:10},{k:"racik",t:["Racik 5 pesanan sopir dengan benar","Prepare 5 drivers' orders correctly"],n:5,r:75000,x:16}];
function misi(){var d=p7();if(!d.on)return null;if(d.s<3)return MO[d.s];return d.hd===S.day?null:d.hr===S.day?MO[S.day%2?0:2]:null}
function jml(){var n=0;for(var k in p7().v)n++;return n}
function selesai(m){var d=p7();S.cash+=m.r;try{addXp16(m.x,t16(m.t[0],m.t[1]))}catch(e){}toast("☕ "+t16("Misi Warung Kopi selesai! +","Coffee stall quest done! +")+rp(m.r),3400);if(d.s<3)d.s++;else d.hd=S.day;d.v={};hud();simpan()}
function tandai(k){var d=p7(),m=misi();if(!m||d.v[k])return;d.v[k]=1;toast("☕ "+jml()+"/"+m.n+" · "+t16(m.t[0],m.t[1]),1900);if(jml()>=m.n)selesai(m);else simpan()}
V307.misiKopi=function(){var m=misi(),d=p7();return!d.on?t16("Temui Mang Oleh di Warung Kopi pangkalan","Meet Mang Oleh at the depot coffee stall"):m?t16(m.t[0],m.t[1])+" · "+jml()+"/"+m.n:t16("Misi kopi hari ini selesai","Today's coffee quest is done")};
var so=null;function racik(){var q=RC7[(Math.random()*4)|0];if(so===q)q=RC7[(q[2]+1)%4];so=q;say(t16("Sopir pangkalan","Depot driver"),"“"+t16(q[0],q[1])+t16(", ya!",", please!")+"” ("+jml()+"/5)",PIL.map(function(a,i){return{l:t16(a[0],a[1]),f:function(){if(i===q[2]){tandai("r"+Date.now());if(misi()&&misi().k=="racik"&&jml()>0)setTimeout(racik,350)}else{toast("😅 "+t16("Salah racik, coba lagi","Wrong mix, try again"),1500);setTimeout(racik,350)}}}}).concat([{l:t16("Istirahat dulu","Take a break")}]))}
function oleh(){var d=p7(),m=misi(),b=[],t;try{V306.kenal&&V306.kenal("oleh")}catch(e){}
 if(!d.on){t=t16("Warung kopi saya rame kalau pagi, tapi saya sendirian. Mau bantu? Ada upahnya.","My stall is busy in the morning and I'm alone. Want to help? It pays.");b.push({l:"📋 "+t16("Siap bantu, Mang","I'll help, Mang"),f:function(){d.on=1;d.v={};simpan();oleh()}})}
 else if(!m&&d.s>=3&&d.hd!==S.day){t=t16("Hari ini butuh bantuan lagi, bisa?","I need a hand again today, can you?");b.push({l:"📋 "+t16("Ambil tugas hari ini","Take today's task"),f:function(){d.hr=S.day;d.v={};simpan();oleh()}})}
 else t=m?t16("Tugasnya: ","Your task: ")+t16(m.t[0],m.t[1])+" ("+jml()+"/"+m.n+")":t16("Tugas hari ini sudah beres. Duduk dulu, ngopi.","Today's work is done. Sit down, have a coffee.");
 if(m&&m.k=="bahan")b.push({l:"🧺 "+t16("Serahkan 2 kopi + 2 gula","Hand over 2 coffee + 2 sugar")+" ("+(S.inv.kopi||0)+"/2, "+(S.inv.gula||0)+"/2)",f:function(){if((S.inv.kopi||0)<2||(S.inv.gula||0)<2)return toast(t16("Bahannya kurang. Beli dulu di Pasar.","Not enough supplies. Buy some at the Market."),2400);S.inv.kopi-=2;S.inv.gula-=2;try{syncStockMenus()}catch(e){}tandai("b")}});
 if(m&&m.k=="racik")b.push({l:"☕ "+t16("Mulai racik kopi","Start making coffee"),f:function(){setTimeout(racik,200)}});
 b.push({l:"☕ "+t16("Beli kopi hitam","Buy a black coffee")+" · "+rp(5000),f:function(){if(S.cash<5000)return toast(t16("Uangmu kurang","Not enough money"),1600);S.cash-=5000;hud();toast("☕ "+t16("Sruput... segar lagi!","Sip... refreshed!"),2000);try{if(p7().xk!==S.day){p7().xk=S.day;addXp16(3,t16("Ngopi di pangkalan","Coffee at the depot"))}}catch(e){}}},{l:t16("Pamit dulu","Goodbye")});say("Mang Oleh",t,b)}
/* ---------- petugas pangkalan bergerak dan menyapa ---------- */
var JL={jaya:[[-63.2,25.6],[-69.5,17.2],[-74.6,16.6],[-86,15.6],[-79,17.4],[-66,22]],yanti:[[-58.4,25.4],[-56.6,24.4],[-60.6,24.8]],udin:[[-96.2,24],[-89,27.4],[-79.4,27.2],[-73,27.2],[-83,16.6]],oleh:[[-79.9,12.75],[-78.8,12.75],[-77.7,12.75]]},AM={jaya:[0,4],yanti:[0,1,2],udin:[0,1,2],oleh:[0,1,2]};
var SA={jaya:[["Selamat datang di pangkalan!","Welcome to the depot!"],["Angkot aman semua?","All angkots good?"],["Halamannya bersih, bagus","Nice clean yard"]],yanti:[["Mau naik jalur apa, Kak?","Which line today?"],["Jalur B lewat Jalan Pasar sekarang","Line B now uses Market Road"],["Hati-hati menyeberang ya","Mind the crossing"]],udin:[["Rem sudah saya cek","Brakes are checked"],["Ban angkot aman","Tyres are fine"],["Sebentar lagi berangkat","Leaving soon"]],oleh:[["Kopi, kopi! Masih panas!","Coffee! Still hot!"],["Ngopi dulu, Bos","Have a coffee, boss"],["Gorengan baru matang","Fresh fritters"]]};
function orang(dt,ts){if(!V306.NP)return;var X=pl.position.x,Z=pl.position.z,sibuk=DPA297.L.some(function(s){return s.st=="masuk"||s.st=="keluar"&&s.d<40});
 V306.NP.forEach(function(n){var W=JL[n.id];if(!W||!n.g.visible)return;var g=n.g,o=n.o7;if(!o)o=n.o7={i:0,t:2+Math.random()*4,nm:n.nm};var d=dist8(X,Z,n.x,n.z);if(d>70)return;if(o.bb){o.bt-=dt;if(o.bt<=0){wb(o,null)}}o.g=g;
  if(d<6.5&&!o.bb&&!(o.sp>ts)&&!S.talk){o.sp=ts+26000+Math.random()*14000;var s=SA[n.id][(Math.random()*3)|0];wb(o,"💬 "+t16(s[0],s[1]));o.bt=3.6;o.lm=1.4}
  var j=0;if(o.lm>0)o.lm-=dt;
  if(d<2.9||o.lm>0){n.ry=Math.atan2(X-n.x,Z-n.z)}
  else if(o.t>0){o.t-=dt;if(n.id=="oleh")n.ry=0}
  else{var q=W[o.i],dx=q[0]-n.x,dz=q[1]-n.z,l=Math.hypot(dx,dz);if(l<.12){o.t=3+Math.random()*8;var A=sibuk?AM[n.id]:null,k=A?A[(Math.random()*A.length)|0]:(Math.random()*W.length)|0;o.i=k}
   else if(BL12.some(function(b){return b.v&&Math.hypot(b.x-n.x-dx/l*2.5,b.z-n.z-dz/l*2.5)<3.2}))n.ry=Math.atan2(dx,dz);
   else{j=1;var v=Math.min(l,dt*(n.id=="oleh"?.6:1.15));n.x+=dx/l*v;n.z+=dz/l*v;n.ry=Math.atan2(dx,dz)}}
  n.c.x=n.x;n.c.z=n.z;g.position.x=n.x;g.position.z=n.z;g.position.y=inR(n.x,n.z)?Math.max(.11,V308.lantai(n.x,n.z)):0;var a=n.ry-g.rotation.y;g.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*7);if(d<40){anim(g,ts/1000*1.3+n.x*.01,j);if(o.lm>0)g.armR.rotation.x=-2.5+Math.sin(ts/90)*.35}n.dg7=1})}
/* ---------- warga menunggu angkot di Ruang Tunggu, pagi 04.36 sampai angkot terakhir berangkat ---------- */
var L=[],tm=0,KS=[[-84.55,12.98],[-85.75,12.98],[-86.95,12.98],[-83.6,14.5],[-88,14.6],[-86.3,14.9]];
function berangkat(s){return s.k=="A"?s.t0:s.n.slice(1)=="1"?5.3:5.75}
function ambilWarga(s){var p=null,i;if(s.k=="A"){for(i=0;i<PX12.length&&!p;i++)if(!PX12[i].busy&&PX12[i].st==0)p=PX12[i];if(p)p.busy=1}else{for(i=0;i<s.AB.pool.length&&!p;i++)if(!s.AB.pool[i].st)p=s.AB.pool[i];if(p)p.st=9}return p}
function lepasWarga(q){var p=q.p;try{if(p.e.bb)wb(p.e,null)}catch(e){}try{duduk307(p.e.g,0)}catch(e){}p.e.g.visible=false;p.st=0;if(q.s.k=="A")p.busy=0;var i=L.indexOf(q);if(i>=0)L.splice(i,1)}
function tujuan(s){var a=[],i;if(s.k=="A"){for(i=0;i<SP12.length;i++)if(i!=4&&!/Pangkalan/.test(SP12[i].nm))a.push(i);i=a[(Math.random()*a.length)|0];return[i,DN12[i]]}s.AB.S.forEach(function(b,k){if(!(b.open&&!b.open()))a.push(k)});i=a[(Math.random()*a.length)|0];return[i,s.AB.S[i].nm]}
function datang(){var h=S.h,C=DPA297.L.filter(function(s){var b=berangkat(s);return s.st=="parkir"&&h>=b-.75&&h<b-.06&&L.filter(function(q){return q.s===s}).length<2});if(!C.length||L.length>=6)return;var s=C[(Math.random()*C.length)|0],k=-1,i;for(i=0;i<KS.length&&k<0;i++)if(!L.some(function(q){return q.k===i}))k=i;if(k<0)return;var p=ambilWarga(s);if(!p)return;var t=tujuan(s),dk=dist8(pl.position.x,pl.position.z,-60,8.3)<16,x0=dk?-103:-58+Math.random()*4;
 var q={p:p,s:s,k:k,d:t[0],nm:t[1],m:"jalan",i:1,P:[[x0,8.25],[-89.7,8.3],[-91.2,9.6],[-91.2,14.95],[KS[k][0],14.95],KS[k]]},e=p.e;L.push(q);e.x=q.P[0][0];e.z=q.P[0][1];e.ph=Math.random()*6;try{eaFade19(e.g,1)}catch(x){}
 /* sudah lewat waktunya atau pemain jauh: langsung duduk */
 if(dist8(pl.position.x,pl.position.z,-86,13)>90){e.x=KS[k][0];e.z=KS[k][1];q.i=q.P.length}}
function langkah(q,dt,X,Z){var e=q.p.e,g=e.g,dx=X-e.x,dz=Z-e.z,l=Math.hypot(dx,dz);if(l<.1)return true;var v=Math.min(l,1.5*dt);if(BL12.some(function(b){return b.v&&Math.hypot(b.x-e.x-dx/l*2,b.z-e.z-dz/l*2)<2.6})&&(q.ts=(q.ts||0)+dt)<9)v=0;else if(v)q.ts=Math.max(0,(q.ts||0)-dt*.2);e.x+=dx/l*v;e.z+=dz/l*v;e.ph+=dt;g.rotation.y+=ang11a(g.rotation.y,Math.atan2(dx,dz))*Math.min(1,dt*8);g.position.set(e.x,inR(e.x,e.z)?Math.max(.11,V308.lantai(e.x,e.z)):0,e.z);anim(g,e.ph*1.6,v?1:0);return false}
function inR(x,z){return x>DPA297.x0&&x<DPA297.x1&&z>10.4&&z<DPA297.z1}
function tunggu(dt,ts){var h=S.h;tm-=dt;if(tm<=0){tm=2.2+Math.random()*2.5;if(h>4.4&&h<7.2&&S.w!="hujan")datang()}
 for(var i=L.length-1;i>=0;i--){var q=L[i],s=q.s,e=q.p.e,g=e.g,dk=dist8(pl.position.x,pl.position.z,e.x,e.z);g.visible=dk<110&&q.m!="naik2";if(e.bb){e.bt-=dt;if(e.bt<=0)wb(e,null)}
  if(q.m!="naik2"&&(s.st=="jalan"||s.st=="pulang"||h>8||h<4)){lepasWarga(q);continue}
  if(q.m=="jalan"){if(q.i>=q.P.length){q.m="tunggu"}else if(langkah(q,dt,q.P[q.i][0],q.P[q.i][1]))q.i++}
  else if(q.m=="tunggu"){var dd=q.k<3;if(g.visible){g.position.set(KS[q.k][0],Math.max(.11,V308.lantai(KS[q.k][0],KS[q.k][1])),KS[q.k][1]);g.rotation.y=0;anim(g,ts/1000+e.ph,0);if(dd){g.t7=.62;g.l7=.25;duduk307(g,1)}if(!e.bb&&dk<13&&Math.random()<dt*.14){wb(e,"🚌 "+t16("Jalur ","Line ")+s.k+" · "+t16("mau ke ","to ")+q.nm);e.bt=3.6}}
   if(s.st=="parkir"&&s.sopir==2&&!s.sp&&h>=berangkat(s)-.12){q.m="naik";q.i=0;q.nt=0;try{duduk307(g,0)}catch(x){}g.t7=g.l7=0;var r=s.rumah;q.N=[[KS[q.k][0],15.1],[r[0]+1.62,25.5],[r[0]+1.62,r[1]+.45]]}}
  else if(q.m=="naik"){q.nt+=dt;if(q.i>=q.N.length||q.nt>40){q.m="naik2";g.visible=false;if(e.bb)wb(e,null)}else if(langkah(q,dt,q.N[q.i][0],q.N[q.i][1]))q.i++}}}
window.PINTU308=function(s){return L.some(function(q){return q.s===s&&q.m=="naik"&&(q.i>=2||q.nt>8)})};
/* angkot menunggu penumpangnya naik dulu */
window.TUNGGU307=function(s){return L.some(function(q){return q.s===s&&(q.m=="naik"||q.m=="tunggu"&&S.h>=berangkat(s)-.12&&(q.lb=(q.lb||0)+.05)<30)})};
window.NAIK307=function(s){L.filter(function(q){return q.s===s&&q.m=="naik2"}).forEach(function(q){var p=q.p,a=s.a;L.splice(L.indexOf(q),1);p.dest=q.d;if(s.k=="A"){p.st=4;p.veh=a;p.nb=0;p.slot=-1;p.sit=0;a.pax.push(p)}else{try{addRider12(a.g,a.pax.length);p.mesh=a.g.children[a.g.children.length-1]}catch(e){p.mesh=null}p.st=2;p.ba=null;a.pax.push(p)}V307.naik=(V307.naik||0)+1})};
V307.tunggu=L;
/* warga di halaman dilihat kendaraan */
var bp=blk12prep;blk12prep=function(){bp.apply(this,arguments);for(var i=0;i<L.length;i++)if(L[i].m!="naik2"&&L[i].m!="tunggu")BL12.push({x:L[i].p.e.x,z:L[i].p.e.z,r:.4,v:0,o:L[i].p});if(V306.NP)V306.NP.forEach(function(n){if(n.id=="jaya"||n.id=="udin")if(n.g.visible)BL12.push({x:n.x,z:n.z,r:.4,v:0,o:n})})};
/* lampu kecil di bawah atap ruang tunggu dan warung kopi */
var LK=null;function lampu(){var n=S.h>=17.8||S.h<6?1:0;if(!LK){LK=new THREE.MeshBasicMaterial({color:0x8a8a80});LK.n=0;[[-86.8,2.62,13.2,1.1,.07,.14],[-85,2.62,13.2,1.1,.07,.14],[-78.8,2.55,13.3,.9,.07,.14]].forEach(function(p){var m=new THREE.Mesh(new THREE.BoxGeometry(p[3],p[4],p[5]),LK);m.position.set(p[0],p[1],p[2]);sc.add(m)})}if(n!==LK.n){LK.n=n;LK.color.setHex(n?0xfff0c4:0x8a8a80)}}
/* warga keliling sesekali memakai jembatan penyeberangan */
var pw=planW;planW=function(w){if(JPO307.ok&&Math.random()<.2){var g=w.g.position,b=JPO307.L[Math.random()<.5?0:1],q=w.q=[],sd=g.z<4?-1:1,za=sd<0?-.3:8.3,zb=sd<0?8.3:-.3,x=b.X+(Math.random()-.5)*16;q.push([x,za],[b.X+(Math.random()-.5)*20,zb]);return q}return pw.apply(this,arguments)};
var siap=0,cd=cdTick12;cdTick12=function(dt,ts){var r=cd.apply(this,arguments);if(!S.on||S.pause)return r;try{if(!siap){if(V306.NP&&V306.NP.length&&JPO307.ok){siap=1;V306.NP.forEach(function(n){if(JL[n.id]){n.c.soft=true;if(n.id=="oleh"){n.x=-78.8;n.z=12.75;n.f=oleh;n.g.position.set(n.x,.11,n.z)}else{var f=n.f;n.f=function(){var m=misi(),k=n.id;if(m&&m.k=="antar"&&!p7().v[k]){return say(n.nm.split(" · ")[0],t16("Wah, kopi dari Mang Oleh! Pas banget.","Oh, coffee from Mang Oleh! Perfect timing."),[{l:"☕ "+t16("Berikan kopi","Give the coffee"),f:function(){tandai(k)}},{l:t16("Bicara","Talk"),f:f}])}return f.apply(this,arguments)}}}});GRN=-1}return r}
 orang(dt,ts);tunggu(dt,ts);lampu()}catch(e){errOnce("pk7",e)}return r};
})();
