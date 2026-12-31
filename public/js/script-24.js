
/* V312: penjaga anti macet angkot, turun dekat jalur B dan C, parkiran warung, meja Pak Surya, gerbang komplek */
var V312={halang:0};
(function(){"use strict";
var A=V312,V3=THREE.Vector3;
/* ---------- 1. penjaga anti macet: angkot yang diam terlalu lama (bukan karena lampu merah) dimajukan pelan sepanjang rutenya ---------- */
var W=new Map(),LM=[];
function jalur(a){for(var i=0;i<ABL269.length;i++)if(ABL269[i].V.indexOf(a)>=0)return ABL269[i];return null}
function dps(a){for(var i=0;i<DPA297.L.length;i++)if(DPA297.L[i].a===a)return DPA297.L[i];return null}
function merah(a){var sx=Math.sin(a.ry),sz=Math.cos(a.ry);if(Math.abs(a.x)<5.2&&Math.abs(a.z-4)<5.2)return false;for(var d=0;d<5.5;d+=1.3){var k=lengan307(a.x+sx*d,a.z+sz*d);if(k=="R"||k=="Y")return (a.x*sx+(a.z-4)*sz)<0}return false}
function depan(a,j){var sx=Math.sin(a.ry),sz=Math.cos(a.ry),r=0;(window.LST307||[]).forEach(function(v){if(v.g===a.g||v.o===a||v.g===pl||!v.g.visible)return;var rx=v.x-a.x,rz=v.z-a.z,f=rx*sx+rz*sz;if(f<.6||f>j||Math.abs(rx*sz-rz*sx)>1.9)return;if(v.ux*sx+v.uz*sz<.5)return;var w=W.get(v.g);if(w&&(w.f>0||w.t>70))return;r=1});return r}
function pemain(a){if(RD12||(AB266.ride)||(AC266.ride)||pl.visible===false)return false;var sx=Math.sin(a.ry),sz=Math.cos(a.ry),rx=pl.position.x-a.x,rz=pl.position.z-a.z,f=rx*sx+rz*sz;return f>0&&f<9&&Math.abs(rx*sz-rz*sx)<2.1}
function maju(a,m){var s=dps(a);if(s&&s.st!="jalan"){var T=s.T[s.tr],L=T.C[T.C.length-1];s.d=Math.min(L,s.d+m);s.px=null;s.bl=0;return}
 var J=jalur(a);if(J){if(!a.dt278)a.s+=m;return}
 var P=route12(),n=P.length;for(var k=0;k<4&&m>0;k++){var q=P[a.i%n],dx=q[0]-a.x,dz=q[1]-a.z,d=Math.hypot(dx,dz);if(d<=m){a.x=q[0];a.z=q[1];a.i=(a.i+1)%n;m-=d}else{a.x+=dx/d*m;a.z+=dz/d*m;a.ry=Math.atan2(dx,dz);a.ux=dx/d;a.uz=dz/d;m=0}}a.bw=0;a.lm=2}
function awas(dt){A.halang=0;var p=pl.position,d=PTS3.dekat(p.x,p.z);if(d&&d[0]<3.3&&pl.visible!==false&&!RD12&&!AB266.ride&&!AC266.ride)A.halang=1;
 semuaAk283().forEach(function(a){var s=dps(a);if((s&&(s.st=="parkir"||s.st=="masuk"))||(!a.on&&!(s&&s.st!="jalan"))){W.delete(a.g);a.bebas=0;return}jaga(a,a,dt,24,maju)});
 EA.V.forEach(function(v){if(!v.act){W.delete(v.g);v.bebas=0;return}var g=v.g,q={g:g,x:g.position.x,z:g.position.z,ry:g.rotation.y,mode:0};jaga(q,v,dt,12,function(q,m){v.s+=v.dir*m})})}
function jaga(a,o,dt,lama,maju){var w=W.get(a.g);if(!w){W.set(a.g,{x:a.x,z:a.z,t:0,f:0,m1:0});return}
  if(w.f>0){if(merah(a)||a.mode==1||depan(a,o===a?6.5:3.6)){w.f=0;o.bebas=0;w.x=a.x;w.z=a.z;w.t=0;return}var mau=2.8*dt,ku=w.px==null?0:Math.hypot(a.x-w.px,a.z-w.pz);if(ku<mau)maju(a,mau-ku);w.px=a.x;w.pz=a.z;w.f-=mau;if(w.f<=0){o.bebas=0;w.x=a.x;w.z=a.z;w.t=0;A.lepas=(A.lepas||0)+1}return}
  if(Math.hypot(a.x-w.x,a.z-w.z)>.5){w.x=a.x;w.z=a.z;w.t=0;w.m1=0;return}
  if(a.mode==1){w.m1+=dt;if(w.m1>45&&!(RD12&&RD12.a===a)){a.w=0;w.m1=0}return}
  if(merah(a)){w.t=Math.min(w.t,2);return}
  w.t+=dt;var pm=pemain(a);if(w.t>(pm?4.5:lama)&&(!depan(a,o===a?8.5:4.6)||w.t>110)){w.f=pm?15:11;w.px=null;o.bebas=1;if(o.dt278&&w.t>60)o.dt278=null}}
A.W=W;
/* ---------- 2. jalur B dan C: turun di titik terdekat tujuan bila rutenya masih memutar jauh ---------- */
A.dekatAB=function(L,a,dest){try{var S1=L.S[dest],n=L.L;if(!S1||!n)return null;var sisa=((S1.s-a.s)%n+n)%n,b=null;for(var m=24;m<sisa-150;m+=2.5){var q=V311.titikAB(L,(a.s+m)%n);if(!q)return null;var d=Math.hypot(q[0]-S1.x,q[1]-S1.z);if(d<21&&Math.hypot(q[0],q[1]-4)>11&&!V306.zebra.some(function(z){return Math.hypot(z.x-q[0],z.z-q[1])<4})&&(!b||(d<b.d-1&&m-b.m<30)))b={m:m,d:d,sisa:sisa-m};else if(b&&m-b.m>30)break}return b}catch(e){errOnce("dk312",e);return null}};
var K2=null,kt=0;function turunAB(dt){var L=ABL269.filter(function(q){return q.ride})[0];if(!L){K2=null;return}var r=L.ride,a=r.a,n=L.L;if(r.dest==null)return;if(K2&&K2.r!==r)K2=null;kt-=dt;if(!K2&&kt<=0){kt=.8;var q=A.dekatAB(L,a,r.dest);if(q&&q.m<40)K2={r:r,s:(a.s+q.m)%n,d:q.d,sisa:q.sisa,t:0}}
 if(!K2)return;K2.t+=dt;var sd=((K2.s-a.s)%n+n)%n;if(sd>n/2)sd=0;if(sd<26&&!K2.on){K2.on=1;toast("🚏 "+t16("Turun di sini saja, ","Getting off here, ")+L.S[r.dest].nm+t16(" tinggal "," is only ")+Math.round(K2.d)+t16(" m jalan kaki. Angkot masih memutar "," m on foot. The angkot still loops ")+Math.round(K2.sisa)+" m.",5200)}
 if(a.v>Math.sqrt(5*sd)+.4)a.v=Math.sqrt(5*sd)+.4;if(K2.on&&sd<1.2){a.pax=a.pax.filter(function(p){return!p.ply});K2=null;L.ride=null;ABR269=0;a.mode=1;a.w=2.5;a.v=0;var q2=V311.titikAB(L,(a.s%n+n)%n)||[a.x,a.z,Math.sin(a.ry),Math.cos(a.ry)];pl.visible=true;pl.position.set(q2[0]+q2[3]*4.7,0,q2[1]-q2[2]*4.7);S.talk=0;try{simpan()}catch(e){}try{turun288(a)}catch(e){}}else if(K2&&K2.t>70)K2=null}
/* ---------- 3. benda baru ---------- */
var NYL=[],GT=null;
function dunia(){var K=V307.rakit();
 /* jalan masuk ke parkiran Warung Kita: dari trotoar sampai petak parkir */
 K.kotak(3.4,.06,5.6,0x8d8f92,17.4,.03,-3.4);[[-1.62],[1.62]].forEach(function(q){K.kotak(.1,.07,5.6,0xe9e6da,17.4+q[0],.036,-3.4)});
 [-1.7,-3.4].forEach(function(z,i){K.kotak(.16,.075,.9,0xe9e6da,17.4,.038,z-.1);K.kotak(.5,.075,.16,0xe9e6da,17.24,.038,z-.5,.78);K.kotak(.5,.075,.16,0xe9e6da,17.56,.038,z-.5,-.78)});
 /* meja kerja Pak Surya dengan denah kampung */
 K.kotak(1.5,.07,.8,0x9a6a3c,22.3,.92,-4.15);[[-.65,-.3],[.65,-.3],[-.65,.3],[.65,.3]].forEach(function(q){K.kotak(.08,.9,.08,0x6e4726,22.3+q[0],.45,-4.15+q[1])});K.kotak(1.1,.02,.6,0xeef3f8,22.3,.965,-4.15);
 [[-.3,-.1,0xc94b3a],[.1,.12,0x3f8fd8],[.35,-.14,0x4aa45a],[-.1,.16,0xe0a437]].forEach(function(q){K.kotak(.14,.1,.12,q[2],22.3+q[0],1.02,-4.15+q[1])});K.kotak(.9,.012,.05,0x9aa1a6,22.3,.98,-4.12,.3);
 RC.push([21.5,-4.6,23.1,-3.72,1]);
 /* lampu di atas tembok komplek yang baru */
 var T=[];function deret(x0,z0,x1,z1,n){for(var i=0;i<n;i++){var u=(i+.5)/n;T.push([x0+(x1-x0)*u,z0+(z1-z0)*u,Math.abs(x1-x0)>1?0:1])}}deret(104,112,126,112,3);deret(126,112,126,81.4,4);deret(126,75.6,126,53.4,3);T.push([126,81.4,2],[126,75.6,2]);
 var y0=(V311.tt||2.4)+.12,gb=new THREE.BufferGeometry(),GP=[],GU=[],GI=[];
 T.forEach(function(t){var x=t[0],z=t[1],y=t[2]==2?y0+.42:y0;K.kotak(.12,.34,.12,0x2f3439,x,y+.17,z);K.kotak(.46,.07,.46,0x2f3439,x,y+.76,z);[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]].forEach(function(q){K.kotak(.04,.4,.04,0x2f3439,x+q[0],y+.54,z+q[1])});
  var b=new THREE.BoxGeometry(.28,.36,.28),p=b.attributes.position,k=GP.length/3;for(var i=0;i<p.count;i++)GP.push(p.getX(i)+x,p.getY(i)+y+.54,p.getZ(i)+z);for(i=0;i<b.index.count;i++)GI.push(k+b.index.array[i])});
 gb.setAttribute("position",new THREE.Float32BufferAttribute(GP,3));gb.setIndex(GI);var ml=new THREE.MeshBasicMaterial({color:0xd8d2bd}),ma=new THREE.Mesh(gb,ml);sc.add(ma);NYL.push(function(n){ml.color.setHex(n?0xffdf9a:0xd8d2bd)});
 /* cahaya di tanah dan di muka tembok */
 if(typeof LGT10!="undefined"&&LGT10){var P=[],U=[],I=[];function lbr(q){var k=P.length/3;q.forEach(function(v){P.push(v[0],v[1],v[2])});U.push(0,0,1,0,1,1,0,1);I.push(k,k+1,k+2,k,k+2,k+3)}
  T.forEach(function(t){var x=t[0],z=t[1],r=4.2;lbr([[x-r,.09,z+r],[x+r,.09,z+r],[x+r,.09,z-r],[x-r,.09,z-r]]);if(t[2]==2)return;[-.25,.25].forEach(function(o){if(t[2])lbr([[x+o,-1.6,z-3],[x+o,-1.6,z+3],[x+o,4.4,z+3],[x+o,4.4,z-3]]);else lbr([[x-3,-1.6,z+o],[x+3,-1.6,z+o],[x+3,4.4,z+o],[x-3,4.4,z+o]])})});
  var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(U,2));g.setIndex(I);var mg=new THREE.MeshBasicMaterial({map:LGT10,color:0xffcf8a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),mm=new THREE.Mesh(g,mg);mm.renderOrder=3;mm.visible=false;sc.add(mm);NYL.push(function(n){mg.opacity=n?.42:0;mm.visible=!!n})}
 /* pos jaga kecil di dalam gerbang */
 K.kotak(1.9,.12,1.9,0xb7b09c,123.6,.06,72.9);K.kotak(1.7,.95,.1,0x2f6f55,123.6,.6,72.1);K.kotak(1.7,.95,.1,0x2f6f55,123.6,.6,73.7);K.kotak(.1,.95,1.6,0x2f6f55,122.8,.6,72.9);[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].forEach(function(q){K.kotak(.12,2.2,.12,0xf2efe6,123.6+q[0],1.2,72.9+q[1])});K.kotak(2.3,.14,2.3,0xb5533c,123.6,2.36,72.9);K.kotak(1.9,.14,1.9,0x9c4632,123.6,2.5,72.9);
 RC.push([122.7,71.95,124.5,73.85,2.6]);
 /* tiang lampu di pintu masuk KOPDES dan MBG digeser ke pulau pohon di samping pintu */
 [[146.5,-1.7,148.9],[160,-1.7,157.9]].forEach(function(q){sc.children.forEach(function(g){if(g.isGroup&&g.children.length<6&&Math.hypot(g.position.x-q[0],g.position.z-q[1])<.3){g.position.x=q[2];g.updateMatrixWorld(true)}});cols.forEach(function(c){if(c.r==.3&&Math.hypot(c.x-q[0],c.z-q[1])<.3)c.x=q[2]});LPOS.forEach(function(p){if(Math.hypot(p[1]-q[0],p[2]-q[1])<.3)p[1]=q[2]})});
 /* alas beton di kaki semua tiang: menutup beda tinggi antara trotoar dan rumput, jadi kaki tiang tidak tampak melayang atau terpotong */
 function alas(x,z,r){var t=Math.max(PTS3.muka(x,z),PTS3.muka(x+r,z),PTS3.muka(x-r,z),PTS3.muka(x,z+r),PTS3.muka(x,z-r));K.tabung(r*.9,r,t+.34,8,0xa3a59f,x,(t+.34)/2-.2,z);K.tabung(r*.62,r*.72,.07,8,0x5d6166,x,t+.17,z)}
 LPOS.forEach(function(p){if(p[3])return;if(p[0]=="L"){var x=p[1],z=p[2],r=.62,t=Math.max(PTS3.muka(x+.5,z),PTS3.muka(x-.5,z),PTS3.muka(x,z+.5),PTS3.muka(x,z-.5),PTS3.muka(x,z));K.kotak(1.06,t+.3,1.06,0xa3a59f,x,(t+.3)/2-.2,z)}else alas(p[1],p[2],p[0]=="T"?.36:.32)});
 try{CCS.forEach(function(c){alas(c[1][0],c[1][2],.3)})}catch(e){}
 [130.1,149.9,156.8,179.8].forEach(function(x){K.kotak(1.02,.46,1.7,0xa3a59f,x,.14,-1.9)});
 var m=K.jadi();m.castShadow=m.receiveShadow=true;sc.add(m);
 /* gerbang geser */
 var G=V307.rakit(),n=5.9;G.kotak(.09,.1,n,0x23463a,0,.22,0);G.kotak(.09,.1,n,0x23463a,0,1.95,0);G.kotak(.07,.08,n,0x23463a,0,1.1,0);for(var i=0;i<=15;i++)G.kotak(.055,1.85,.055,0x2f6f55,0,1.05,-n/2+n*i/15);for(i=0;i<=5;i++)G.kotak(.075,.2,.075,0xd9a62a,0,2.1,-n/2+n*i/5);[-2.3,2.3].forEach(function(z){G.tabung(.13,.13,.08,10,0x3a3f44,0,.13,z,0,Math.PI/2)});
 var gm=G.jadi();gm.castShadow=true;gm.position.set(125.62,0,78.5);sc.add(gm);GT={g:gm,b:0,t:0};
 var rl=V307.rakit();rl.kotak(.16,.05,12,0x6a6f74,125.62,.035,75.5);sc.add(rl.jadi());
 cols.push({x:123.6,z:72.9,r:.9,h:2});GRN=-1;try{GRD=null}catch(e){}
 V306.orang("gerbang",t16("Pak Bowo · Satpam Gerbang","Pak Bowo · Gate Guard"),"bapak",124.2,75,Math.PI/2,5,23,satpam)}
function dekatGt(){var p=pl.position;function d(x,z){return Math.abs(x-125.8)<5.2&&Math.abs(z-78.5)<5}if(d(p.x,p.z))return 1;try{if(WK.some(function(w){return w.g&&w.g.visible&&d(w.g.position.x,w.g.position.z)}))return 1;if((window.LST307||[]).some(function(v){return v.g.visible&&d(v.x,v.z)}))return 1;if(CLS12.some(function(c){return c.g.visible&&d(c.x,c.z)}))return 1}catch(e){}return 0}
function gerbang(dt){if(!GT)return;GT.t-=dt;if(GT.t<=0){GT.t=.25;var b=dekatGt();if(b&&!GT.k&&Math.hypot(pl.position.x-125.8,pl.position.z-78.5)<7)toast("🚪 "+t16("Gerbang komplek terbuka","The complex gate opens"),1400);GT.k=b}GT.b+=((GT.k?1:0)-GT.b)*Math.min(1,dt*3.4);GT.g.position.z=78.5-GT.b*5.75}
/* misi harian satpam: periksa lampu tembok */
var CP=[[124.4,110.2],[124.4,92],[124.4,66],[108,110.2]];
function DG(){var d=V306.d();if(!d.gb)d.gb={d:0,on:0,L:[]};return d.gb}
function tutup(){S.talk=0;document.body.classList.remove("talk")}
function satpam(){var d=DG(),b=[],tx;if(d.d===S.day)tx=t16("Terima kasih bantuannya hari ini. Tembok dan gerbang aman. Besok datang lagi ya.","Thanks for the help today. The wall and gate are safe. Come back tomorrow.");
 else if(d.on&&d.L.length>=CP.length){tx=t16("Semua lampu tembok menyala bagus. Ini uang lelahnya.","All the wall lamps work well. Here is your pay.");b.push({l:"💰 "+t16("Terima","Accept")+" "+rp(30000),f:function(){S.cash+=30000;d.d=S.day;d.on=0;d.L=[];try{addXp16(12,t16("Ronda tembok komplek","Complex wall patrol"),"job")}catch(e){}hud();simpan();toast("💰 +"+rp(30000),2000);tutup()}})}
 else if(d.on)tx=t16("Lampu yang sudah diperiksa: ","Lamps checked: ")+d.L.length+"/"+CP.length+". "+t16("Jalan menyusuri tembok di sisi dalam, ya.","Walk along the inner side of the wall.");
 else{tx=t16("Gerbang ini terbuka sendiri kalau ada orang lewat, lalu menutup lagi supaya komplek aman. Mau bantu periksa 4 lampu tembok?","This gate opens by itself when someone passes and closes again to keep the complex safe. Can you check 4 wall lamps?");b.push({l:"🔦 "+t16("Bantu periksa","Help check"),s:rp(30000)+" · 12 EXP",f:function(){d.on=1;d.L=[];simpan();toast("🔦 "+t16("Susuri tembok komplek, periksa 4 lampu","Follow the wall and check 4 lamps"),2600);tutup()}})}
 b.push({l:t16("Pamit dulu","Goodbye"),f:tutup});say((window.JAGA13||"Pak Bowo")+" · "+t16("Satpam Gerbang","Gate Guard"),tx,b)}
function cekLampu(){var d=V306.d().gb;if(!d||!d.on)return;CP.forEach(function(c,i){if(d.L.indexOf(i)<0&&Math.hypot(pl.position.x-c[0],pl.position.z-c[1])<4.2){d.L.push(i);simpan();toast("💡 "+t16("Lampu tembok diperiksa ","Wall lamp checked ")+d.L.length+"/"+CP.length+(d.L.length>=CP.length?" · "+t16("lapor ke Pak Bowo","report to Pak Bowo"):""),2200)}})}
/* ---------- 4. dompet dan tombol tidak menimpa panel yang terbuka ---------- */
(function(){if(typeof MutationObserver=="undefined")return;var s=document.createElement("style");s.textContent="body.buka12 #dpt,body.buka12 #kiri,body.buka12 #zm,body.buka12 #cp,body.buka12 #qp,body.buka12 #stk10,body.buka12 #ts12,body.buka12 #mm16,body.buka12 #jy,body.buka12 #jm,body.buka12 #ac,body.buka12 #ob,body.buka12 #ak12n,body.buka12 #tkn,body.buka12 #evn,body.buka12 #bn10,body.buka12 #kb,body.buka12 #rn10,body.buka12 #rv19,body.buka12 #vh9,body.buka12 .hud19,body.buka12 #rsb19{visibility:hidden!important}body.buka12 #ts{top:auto!important;bottom:calc(env(safe-area-inset-bottom,0px) + 14px)!important;pointer-events:none!important}";document.head.appendChild(s);
 function cek(){var t=false;["pn","iv9","cc"].forEach(function(i){var e=document.getElementById(i);if(e&&e.style.display&&e.style.display!="none")t=true});document.body.classList.toggle("buka12",t)}
 var o=new MutationObserver(cek);["pn","iv9","cc"].forEach(function(i){var e=document.getElementById(i);if(e)o.observe(e,{attributes:true,attributeFilter:["style"]})});A.cek=cek})();
/* ---------- tiap frame ---------- */
var ok=0,tn=0,mn=-1,cd=cdTick12;cdTick12=function(dt,ts){var r=cd.apply(this,arguments);if(!S.on||!DPA297.ok)return r;
 if(!ok&&V311.siap&&V306.orang){ok=1;try{dunia()}catch(e){errOnce("dn312",e)}}
 try{awas(Math.min(dt,.05))}catch(e){errOnce("aw312",e)}try{turunAB(dt)}catch(e){errOnce("tr312",e)}try{gerbang(dt)}catch(e){}
 tn-=dt;if(tn<=0){tn=.7;try{cekLampu()}catch(e){}var n=isNight()||S.h<6?1:0;if(n!==mn){mn=n;NYL.forEach(function(f){f(n)})}}return r};
})();
