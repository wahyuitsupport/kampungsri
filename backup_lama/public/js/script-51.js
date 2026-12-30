
/* ==== PATCH: Pesanan Warga lewat SMS (V319) ==== */
(function(){
"use strict";
if(window.SMS||typeof FD==="undefined"||typeof IN==="undefined")return;

/* ---------- barang tambahan: id, ikon, nama, modal, isi sekali beli, harga jual ---------- */
var BARU=[["tepung","🌾","Tepung",5000,5,7000],["garam","🧂","Garam",2000,5,3000],["tomat","🍅","Tomat",1000,10,2000],["santan","🥥","Santan",3000,5,4500],["terasi","🦐","Terasi",1000,10,2000],["airm","💧","Air mineral",2000,12,3000],["galon","🚰","Galon isi ulang",5000,2,7000],["sirup","🍾","Sirup",15000,2,19000],["biskuit","🍪","Biskuit",6000,5,8000],["kerupuk","🍥","Kerupuk",3000,5,4500],["gas","🔥","Gas 3 kg",18000,1,22000],["sabun","🧼","Sabun mandi",3000,5,4500],["sampo","🧴","Sampo",1000,10,2000],["odol","🦷","Pasta gigi",7000,3,9500],["deterjen","🧺","Deterjen",5000,5,7000],["sabuncuci","🧽","Sabun cuci piring",4000,5,6000],["popok","👶","Popok",2000,10,3000],["nyamuk","🦟","Obat nyamuk",4000,5,6000],["lilin","🕯️","Lilin",1000,10,2000],["korek","📦","Korek api",1000,10,2000]];
var JUAL={};
BARU.forEach(function(b){if(IN.some(function(i){return i[0]==b[0]}))return;var i=b.slice(0,5);i[5]=b[3];IN.push(i);JUAL[b[0]]=b[5];S.inv[b[0]]=S.inv[b[0]]||0;S.pm[b[0]]=b[4]*6});
function item(k){return IN.find(function(i){return i[0]==k})}
function harga1(k){var i=item(k);if(JUAL[k])return Math.round(JUAL[k]*i[3]/i[5]/500)*500||JUAL[k];return Math.max(1000,Math.round(i[3]*2.2/500)*500)}
var syncAsli=syncStockMenus;
syncStockMenus=function(){syncAsli();OD.forEach(function(o){if(o.rawKey&&JUAL[o.rawKey])o.p=harga1(o.rawKey)})};

var KAT=[["Semua"],["Sembako","beras telur gula minyak tepung garam kecap santan terasi mie gas"],["Lauk & sayur","ayam daging ikan sayur tempe tahu sosis keju tomat cabai bawang"],["Minuman","kopi teh es susu boba airm galon sirup"],["Jajanan","ciki permen cokelat roti biskuit kerupuk"],["Rumah tangga","sabun sampo odol deterjen sabuncuci popok nyamuk lilin korek"]];
var NAMA=["Bu Abc","Pak RT","Bu Ningsih","Bu Rina","Pak Darto","Bu Wati","Mbak Sari","Pak Umar","Bu Lastri","Mas Joko","Bu Dewi","Pak Hendra","Bu Yanti","Teh Lilis","Pak Slamet","Bu Marni","Mas Agus","Bu Tini","Pak Wawan","Kak Putri"];
var KURIR=["Andi","Budi","Citra"];
var WX=11.5,WZ=-8;

/* ---------- buff permanen dari upgrade ---------- */
UP.sm=["Papan Nomor HP",60000,function(l){return"SMS Ramai +"+10*l+"%"}];
UP.rk=["Rak Stok",70000,function(l){return"Borongan +"+10*l+"% (jumlah pesanan SMS)"}];
V.sm=function(l){return 10*l};V.rk=function(l){return 10*l};
var fo=UP.o[2];UP.o[2]=function(l){return fo(l)+" · kurir SMS −"+5*l+"%"};
try{UIC10.sm="📱";UIC10.rk="🗄️"}catch(e){}
["sm","rk","tk"].forEach(function(k){UG[k]=new THREE.Group();UG[k].visible=false;sc.add(UG[k])});
var vizAsli=viz;viz=function(k){if(k=="sm"||k=="rk"||k=="tk")return;return vizAsli.apply(this,arguments)};
function bSms(){return 10*lv("sm")}function bBorong(){return 10*lv("rk")}function bKurir(){return 5*lv("o")}
/* tukang: dasar 2, tiap level Mess Tukang +1, paling banyak 10. Sengaja tidak ikut daftar perlengkapan lama */
var MAXTK=8;
Object.defineProperty(UP,"tk",{enumerable:false,configurable:true,value:["Mess Tukang",50000,function(l){return"Tukang "+(2+l)+" orang"}]});
V.tk=function(l){return l};
function maxTukang(){return 2+Math.min(MAXTK,lv("tk"))}
var beliAsli=buyUp;
buyUp=function(k){if(S.job[k]||(k=="tk"&&lv(k)>=MAXTK)||lv(k)>=10)return;var j=S.job;
 if(Object.keys(j).length>=maxTukang())return toast("👷 Semua "+maxTukang()+" tukang sedang sibuk");
 var r;S.job={};try{r=beliAsli.apply(this,arguments)}finally{for(var x in S.job)j[x]=S.job[x];S.job=j;simpan()}return r};
/* menu lama membatasi 2 tukang: selama digambar, daftar pekerjaan disembunyikan dari hitungan */
var lagiGambar=false;
function denganTukang(f,ini,a){if(lagiGambar)return f.apply(ini,a);var j=S.job,n=Object.keys(j).length,sembunyi=n<maxTukang()?Object.keys(j):[],r;lagiGambar=true;
 sembunyi.forEach(function(k){Object.defineProperty(j,k,{enumerable:false,configurable:true,writable:true,value:j[k]})});
 try{r=f.apply(ini,a)}finally{sembunyi.forEach(function(k){if(k in j)Object.defineProperty(j,k,{enumerable:true,configurable:true,writable:true,value:j[k]})});lagiGambar=false}
 return r}
function tulisTukang(el){if(!el)return;var n=Object.keys(S.job).length,w=document.createTreeWalker(el,4),t;while(t=w.nextNode()){if(/Tukang bekerja/.test(t.nodeValue)){var x=t.nodeValue.replace(/Tukang bekerja \d+\/\d+/,"Tukang bekerja "+n+"/"+maxTukang());if(/Tukang bekerja\s*$/.test(t.nodeValue)){var b=t.parentNode.querySelector("b");if(b&&/^\d+\/\d+$/.test(b.textContent))b.textContent=n+"/"+maxTukang()}else if(x!=t.nodeValue)t.nodeValue=x}}}
if(typeof upCards10=="function"){var kartuLama=upCards10;upCards10=function(){var r=denganTukang(kartuLama,this,arguments);try{tulisTukang($("bx"))}catch(e){}return r}}
function biayaKurir(o){return Math.round(o.ongkir*(100-bKurir())/100)}

/* ---------- data tersimpan ---------- */
function baru(){return{hari:-1,jadwal:[],list:[],seq:0,baru:0,lap:{masuk:[],kurir:[],tolak:0,hangus:0}}}
S.sms=baru();FD.push("sms");
function D(){if(!S.sms||!S.sms.list)S.sms=baru();return S.sms}
function cari(id){return D().list.find(function(o){return o.id==id})}
function buang(o){var l=D().list,n=l.indexOf(o);if(n>=0)l.splice(n,1);hapusAktor(o.id)}

/* ---------- tujuan ---------- */
function tempat(){var a=[];try{poiAll16().forEach(function(p){if(!/gunung|warung kita/i.test(p[0]))a.push({n:p[0],x:p[2],z:p[3]})})}catch(e){}
 ZN.forEach(function(q){if(/^rumah /.test(q.n))a.push({n:q.n.replace(/^r/,"R"),x:(q.x0+q.x1)/2,z:(q.z0+q.z1)/2})});return a}
function pilihTujuan(){var a=tempat();for(var n=0;n<6;n++){var t=a[Math.random()*a.length|0],g=null;try{g=approach16({n:t.n,x:t.x,z:t.z})}catch(e){}if(g)return{n:t.n,x:+g.x.toFixed(1),z:+g.z.toFixed(1),d:Math.round(Math.hypot(t.x-WX,t.z-WZ))}}
 return{n:"Balai Desa",x:27,z:-6,d:16}}
function ongkir(d){return Math.max(1,Math.ceil(d/100))*5000}

/* ---------- membuat pesanan ---------- */
function acak(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function buatPesanan(){var sms=D(),punya=IN.filter(function(i){return S.inv[i[0]]>0}),isi={},borong=Math.random()<.12,n=borong?1:acak(1,3);
 for(var x=0;x<n;x++){var pool=punya.length&&Math.random()<.8?punya:IN,i=pool[Math.random()*pool.length|0],q=borong?10:acak(1,i[3]>=10000?2:4);isi[i[0]]=Math.max(1,Math.round(q*(1+bBorong()/100)))}
 var dipakai=sms.list.map(function(o){return o.nama}),nm=NAMA.filter(function(s){return dipakai.indexOf(s)<0});nm=nm.length?nm[Math.random()*nm.length|0]:"Warga";
 var t=pilihTujuan(),o={id:++sms.seq,nama:nm,minta:isi,isi:{},t:t,ongkir:ongkir(t.d),barang:0,st:"baru",mode:"",borong:borong,jam:S.h};
 for(var k in isi)o.barang+=isi[k]*harga1(k);sms.list.push(o);sms.baru++;return o}
function sapa(){return S.gender=="F"?"Bu":"Pak"}
function fem(n){return/^(Bu|Teh|Mbak|Ibu|Neng)\b|Putri/.test(n)}
var WJ={},WR=null;
function orang(o){return person(BAJU[o.id%BAJU.length],[0x2e1d15,0x4a2c1a,0x1d1a18][o.id%3],0,{f:fem(o.nama)})}
function wajah(o){var k=o.nama+"|"+o.id%BAJU.length+o.id%3;if(WJ[k]!=null)return WJ[k];var u="";try{if(!WR){var c=document.createElement("canvas"),r=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(112,112,false);r.outputEncoding=R.outputEncoding;var s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xffffff,0xc8b8a0,.7));var d=new THREE.DirectionalLight(0xffffff,.32);d.position.set(2,3,4);s.add(d);WR={r:r,s:s,k:new THREE.PerspectiveCamera(26,1,.1,40)}}
  var g=orang(o);WR.s.add(g);var y=new THREE.Box3().setFromObject(g).max.y-.5;WR.k.position.set(0,y,3.2);WR.k.lookAt(0,y,0);WR.r.render(WR.s,WR.k);u=WR.r.domElement.toDataURL("image/png");WR.s.remove(g)}catch(e){console.warn(e)}return WJ[k]=u}
function av(o,z){var f=fem(o.nama),u=wajah(o);return"<span class='sms-av' style='width:"+z+"px;height:"+z+"px;background:"+(f?"#fbdcea":"#d8e8fb")+"'>"+(u?"<img src='"+u+"' alt=''>":"")+"<i style='background:"+(f?"#e0569a":"#2a8be6")+"' title='"+(f?"Perempuan":"Laki-laki")+"'>"+(f?"♀":"♂")+"</i></span>"}
function kalimat(o){return Object.keys(o.minta).map(function(k){return item(k)[2].toLowerCase()+" "+o.minta[k]}).join(", ")}
function ikon(o){return Object.keys(o.minta).map(function(k){return item(k)[1]+"×"+o.minta[k]}).join(" ")}
function kembalikan(o){for(var k in o.isi){S.inv[k]+=o.isi[k]}o.isi={}}

/* ---------- jadwal harian ---------- */
function hariBaru(){var sms=D(),r=Math.random(),n=r<.25?acak(2,3):r<.75?acak(4,6):acak(7,9);n=Math.round(n*(1+bSms()/100));
 sms.list.slice().forEach(function(o){if(o.st!="kurir"&&o.st!="antri"){kembalikan(o);sms.lap.hangus++;buang(o)}});
 sms.hari=S.day;sms.lap={masuk:[],kurir:[],tolak:0,hangus:0};sms.ramai=r<.25?"Hari sepi":r<.75?"Hari biasa":"Hari ramai";
 var a=Math.max(7,S.h),j=[a+.05];for(var x=1;x<n;x++)j.push(a+Math.random()*Math.max(.1,16-a));sms.jadwal=j.sort(function(p,q){return p-q})}
function jadwal(){var sms=D();
 if(S.h>=7&&S.h<17){if(sms.hari!==S.day)hariBaru();if(sms.jadwal.length&&S.h>=sms.jadwal[0]){sms.jadwal.shift();var o=buatPesanan();notif(o);segar();simpan()}}
 else{var h=0;sms.list.slice().forEach(function(o){if(o.st=="baru"||o.st=="kemas"||o.st=="bag"){kembalikan(o);sms.lap.hangus++;buang(o);h++}});sms.jadwal=[];if(h){sms.baru=0;toast("⌛ "+h+" pesanan SMS hangus, barang kembali ke stok",4200);hud();segar();simpan()}}}

/* ---------- uang ---------- */
function bayar(o){var t=o.barang+o.ongkir,m=0;for(var k in o.minta)m+=o.minta[k]*item(k)[3];
 S.cash+=t;S.led.n++;S.led.jual+=t;S.led.modal+=m;D().lap.masuk.push([o.nama,t,o.mode,o.t.d,o.ongkir]);try{addXp16(expSms(o),"Antar pesanan SMS "+o.nama+(o.mode=="kurir"?" (kurir)":""),"serve")}catch(e){console.warn("SMS",e)}hud();simpan();return t}
function expSms(o){return o.mode=="kurir"?2:5}

/* ---------- aktor 3D ---------- */
var AKT={},KR=[null,null,null],serah=null;
var BAJU=[0xd9577a,0x2f7fd0,0x7a4fb0,0x2f9f5f,0xe08a2a,0x555b6a];
function plastik(){var g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:0xf4f7fa}),a=new THREE.Mesh(new THREE.SphereGeometry(.24,12,9),m),t=new THREE.Mesh(new THREE.TorusGeometry(.1,.022,6,14,Math.PI),m);a.scale.set(1,1.1,.8);t.position.y=.26;g.add(a);g.add(t);return g}
function penunggu(o){var g=orang(o);g.position.set(o.t.x,0,o.t.z);var l=lab("📱 "+o.nama,.55,"#0f5e6b");l.position.set(0,3.4,0);g.add(l);sc.add(g);return AKT[o.id]=g}
function usaiKamera(ms,f){setTimeout(function g(){if(KAM)setTimeout(g,300);else f()},ms)}
function hapusAktor(id){if(AKT[id]){sc.remove(AKT[id]);delete AKT[id]}}
function hadap(g,x,z){g.rotation.y=Math.atan2(x-g.position.x,z-g.position.z)}
function animSerah(a,b,selesai){var bag=plastik();sc.add(bag);return{a:a,b:b,bag:bag,t:0,selesai:selesai}}
function langkahSerah(s,dt){s.t+=dt;var u=Math.min(1,s.t/1.6),A=s.a.position,B=s.b.position;hadap(s.a,B.x,B.z);hadap(s.b,A.x,A.z);
 s.a.armR.rotation.x=s.a.armL.rotation.x=s.b.armR.rotation.x=s.b.armL.rotation.x=-1.25;
 var dx=B.x-A.x,dz=B.z-A.z,L=Math.hypot(dx,dz)||1,v=.55/L+(1-1.1/L)*Math.max(0,(u-.25)/.6);v=Math.max(0,Math.min(1,v));s.bag.position.set(A.x+dx*v,1.2+Math.sin(u*Math.PI)*.15,A.z+dz*v);
 if(u<1)return false;sc.remove(s.bag);s.a.armR.rotation.x=s.a.armL.rotation.x=s.b.armR.rotation.x=s.b.armL.rotation.x=0;s.selesai();return true}
function serahkan(id){var o=cari(id);if(!o||o.st!="bag"||serah)return;var w=AKT[id]||penunggu(o);
 if(S.vOn)vehOn(false);naik=false;var mm=motor();if(mm.rd)mm.rd.visible=false;var ax=pl.position.x,az=pl.position.z,dx=w.position.x-ax,dz=w.position.z-az,L=Math.hypot(dx,dz)||1;var ux=dx/L,uz=dz/L,px=w.position.x-ux*1.7,pz=w.position.z-uz*1.7;mm.position.set(px-ux*1.5,0,pz-uz*1.5-.3);mm.rotation.y=Math.atan2(ux,uz);sc.add(mm);kamera({x:px+ux*.85,z:pz+uz*.85,dx:ux,dz:uz,pemain:{x:px,z:pz,ry:Math.atan2(ux,uz)},motor:mm,tetap:[mm,w],t:5,lama:5});
 serah=animSerah(pl,w,function(){serah=null;var t=bayar(o);popSerah(o,t);usaiKamera(3500,function(){sc.remove(mm);siapNaik()});toast("🤩 "+o.nama+": Makasih, sudah ditunggu! +"+rp(t),3600);var l=lab("+"+rp(t),.7,"#2f7d46");l.position.set(0,4.2,0);w.add(l);o.st="selesai";var l2=D().list;l2.splice(l2.indexOf(o),1);usaiKamera(3500,function(){hapusAktor(id)});segar()})}

/* ---------- sudut kamera samping (seperti gambar konsep) ---------- */
var KAM=null;
function bebas(x,z){return!cols.some(function(c){return Math.hypot(c.x-x,c.z-z)<(c.r||.5)+.6})}
/* o: {x,z,dx,dz (arah kiri ke kanan), pemain:{x,z,ry}, motor, tetap:[objek], t} */
function kamera(o){var nx=-o.dz,nz=o.dx;if(o.depan){nx=0;nz=o.depan}else if(!bebas(o.x+nx*4.6,o.z+nz*4.6)&&bebas(o.x-nx*4.6,o.z-nz*4.6)){nx=-nx;nz=-nz}
 o.nx=nx;o.nz=nz;o.spr=[];sc.traverse(function(q){if(q.isSprite&&q.visible)o.spr.push(q)});KAM=o;document.body.classList.add("sms-sinema")}
function selesaiKamera(){KAM=null;document.body.classList.remove("sms-sinema");POP.style.display="none";popT=0}
function sorot(dt){if(!KAM)return;var o=KAM;o.t-=dt;if(o.t<=0||terbuka||S.pause)return selesaiKamera();
 var rx=o.nz,rz=-o.nx,g=innerWidth>innerHeight?1.25:0,lx=o.x+rx*g,lz=o.z+rz*g,cx=lx+o.nx*5.2,cz=lz+o.nz*5.2;
 var tutupi=[],vx=o.x-cx,vz=o.z-cz,L2=vx*vx+vz*vz,tetap=o.tetap.concat([pl,serah&&serah.bag]);
 var W3=new THREE.Vector3();sc.traverseVisible(function(q){if(q===sc||!q.isGroup)return;for(var z=q;z;z=z.parent)if(tetap.indexOf(z)>=0)return;var p=q.getWorldPosition(W3);if(Math.hypot(p.x,p.z)<.01)return;var u=((p.x-cx)*vx+(p.z-cz)*vz)/L2;if(u<-.1||u>.9)return;if(Math.hypot(p.x-cx-vx*u,p.z-cz-vz*u)<2.8)tutupi.push(q)});
 var lama=[pl.position.x,pl.position.z,pl.rotation.y,pl.armL.rotation.x,pl.armR.rotation.x],ml=o.motor?o.motor.rotation.y:0;
 sc.traverseVisible(function(q){if(q.isSprite)tutupi.push(q)});o.spr.concat(tutupi).forEach(function(q){q.visible=false});
 pl.position.x=o.pemain.x;pl.position.z=o.pemain.z;pl.rotation.y=o.pemain.ry;pl.armL.rotation.x=pl.armR.rotation.x=-1.25;if(o.motor&&o.putar!=null)o.motor.rotation.y=o.putar;
 var dekat=cam.near;cam.near=2.7;cam.updateProjectionMatrix();cam.position.set(cx,2.4,cz);cam.lookAt(lx,1.2,lz);R.render(sc,cam);cam.near=dekat;cam.updateProjectionMatrix();
 pl.position.x=lama[0];pl.position.z=lama[1];pl.rotation.y=lama[2];pl.armL.rotation.x=lama[3];pl.armR.rotation.x=lama[4];if(o.motor)o.motor.rotation.y=ml;
 o.spr.concat(tutupi).forEach(function(q){q.visible=true})}
window.addEventListener("pointerdown",function(){if(KAM&&KAM.t<KAM.lama-.6)selesaiKamera()},true);

/* ---------- kurir ---------- */
var BASE={x:7+OX,z:-1.5};
function jalur(ax,az,bx,bz){var p;try{p=gPath(ax,az,bx,bz)}catch(e){}if(!p||!p.length)p=[[bx,bz]];return p.concat([[bx,bz]])}
var TUNGGU=40,MUAT=4,PARK=[null,null,null],PKL=null;
/* pangkalan kurir di lahan kosong belakang warung; keluar lewat jalan samping (x=KLR) ke jalan raya */
var SLOT=[[8.3,-14.6],[10.5,-14.6],[12.7,-14.6]],ZL=-12.9,KLR=1.2,TBR=[[],[],[]];
function parkir(n){return{x:SLOT[n][0],z:SLOT[n][1]}}
function halang(x,z,r){var c={x:x,z:z,r:r};cols.push(c);return c}
function bangunPangkalan(){var g=new THREE.Group(),kayu=0x7a5230;
 function k(w,h,d,c,x,y,z){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);m.receiveShadow=true;g.add(m);return m}
 /* lantai x 6.6..14.4: di sebelah barat parkiran pemain (x 15.7), tidak bertumpuk */
 k(7.8,.08,5.6,0xb9b3a6,10.5,.04,-14.8);k(1.9,.05,1.5,0x8d8a84,5.65,.025,ZL);
 [6.95,14.05].forEach(function(x){[-17.3,-15.9].forEach(function(z){k(.16,2.5,.16,kayu,x,1.25,z);halang(x,z,.2)})});
 for(var i=0;i<10;i++)k(.72,.12,2,i%2?0xf6efe0:0xd2493a,7.26+i*.72,2.56,-16.6);
 k(4.2,.14,.5,kayu,10.5,.55,-16.9);k(.14,.5,.4,kayu,8.7,.27,-16.9);k(.14,.5,.4,kayu,12.3,.27,-16.9);
 for(var x=8.6;x<=12.5;x+=.55)halang(x,-16.9,.3);
 var l=lab("🛵 PANGKALAN KURIR WARUNG",.62,"#b02a20");l.position.set(10.5,3.3,-16.6);g.add(l);
 SLOT.forEach(function(p,n){TBR[n]=[[0,.35,.5],[0,-.4,.5],[-.85,.1,.35]].map(function(a){var c=halang(p[0]+a[0],p[1]+a[1],a[2]);c.asal=c.x;return c})});
 sc.add(g);return g}
/* A* khusus kurir: hanya lewat jalan raya, keluar jalan cuma di ujung dekat tujuan */
var RJ={};
function ruteJalan(ax,az,bx,bz){var kk=[ax,az,bx,bz].map(function(v){return v.toFixed(0)}).join();if(RJ[kk])return RJ[kk].slice();
 if(!GRD||GRN!=RC.length+cols.length){gridBuild();RJ={}}rdBuild16();var RD=RDC16,N=GNN,s=gFree(gCell(ax,az)),t=gFree(gCell(bx,bz)),si=s[1]*N+s[0],ti=t[1]*N+t[0];
 var g=new Float32Array(N*N).fill(1e9),par=new Int32Array(N*N).fill(-1),cl=new Uint8Array(N*N),H=[];
 function hp(i){return Math.hypot(i%N-t[0],(i/N|0)-t[1])}
 function push(i,f){H.push([f,i]);var k=H.length-1;while(k>0){var p=(k-1)>>1;if(H[p][0]<=H[k][0])break;var x=H[p];H[p]=H[k];H[k]=x;k=p}}
 function pop(){var a=H[0],l=H.pop();if(H.length){H[0]=l;var k=0;for(;;){var b=2*k+1,c=b+1,m=k;if(b<H.length&&H[b][0]<H[m][0])m=b;if(c<H.length&&H[c][0]<H[m][0])m=c;if(m==k)break;var x=H[m];H[m]=H[k];H[k]=x;k=m}}return a}
 function biayaSel(i){if(!RD[i])return 16;return RD[i-1]&&RD[i+1]&&RD[i-N]&&RD[i+N]?1:1.7}
 g[si]=0;push(si,hp(si));var ok=false,it=0;
 while(H.length&&it++<70000){var i=pop()[1];if(cl[i])continue;cl[i]=1;if(i==ti){ok=true;break}var x=i%N,z=i/N|0;
  for(var dz=-1;dz<=1;dz++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dz)continue;var nx=x+dx,nz=z+dz;if(nx<1||nz<1||nx>=N-1||nz>=N-1)continue;var ni=nz*N+nx;if(GRD[ni]||cl[ni])continue;if(dx&&dz&&(GRD[z*N+nx]||GRD[nz*N+x]))continue;
   var ng=g[i]+(dx&&dz?1.414:1)*biayaSel(ni);if(ng<g[ni]){g[ni]=ng;par[ni]=i;push(ni,ng+hp(ni))}}}
 if(!ok)return[[ax,az],[bx,bz]];
 var A=[],c=ti;while(c>=0){A.push([GO+(c%N)*GCW,GO+(c/N|0)*GCW,!!RD[c]]);c=par[c]}A.reverse();
 function lurusAman(p,q){if(!gLos(p,q))return false;var d=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(d/.6);if(p[2]&&q[2])for(var k=0;k<=n;k++){var w=gCell(p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n);if(!RD[w[1]*N+w[0]])return false}else return false;return true}
 var O=[A[0]],a=0;while(a<A.length-1){var b=Math.min(A.length-1,a+14);while(b>a+1&&!lurusAman(A[a],A[b]))b--;O.push(A[b]);a=b}
 var P=[O[0]];for(var m=1;m<O.length-1;m++){var u=O[m-1],v=O[m],w=O[m+1],l1=Math.hypot(v[0]-u[0],v[1]-u[1]),l2=Math.hypot(w[0]-v[0],w[1]-v[1]),r1=Math.min(.45,1/(l1||1)),r2=Math.min(.45,1/(l2||1));
  P.push([v[0]+(u[0]-v[0])*r1,v[1]+(u[1]-v[1])*r1],[v[0]+(w[0]-v[0])*r2,v[1]+(w[1]-v[1])*r2])}
 P.push(O[O.length-1]);P=P.map(function(p){return[p[0],p[1]]});RJ[kk]=P;return P.slice()}
function diPangkalan(p){return p.x>3&&p.x<15&&p.z<-11.8&&p.z>-18.5}
function keluarPangkalan(p){return[[p.x,ZL],[KLR,ZL]]}
function siagaViz(){if(!PKL&&S.on&&S.own)PKL=bangunPangkalan();var on=S.on&&S.own&&S.h>=7&&S.h<18;for(var n=0;n<3;n++){if(!PARK[n]&&on){var m=motor(),p=parkir(n);m.position.set(p.x,0,p.z);var l=lab("🛵 "+KURIR[n],.36,"#0f5e6b");l.position.set(0,2.5+n%2*.6,0);m.add(l);var o=person(0xc8202e,[0x2e1d15,0x4a2c1a,0x1d1a18][n],0,{role:"kurir",noBag:1});o.position.set(-.85,0,.1);m.add(o);if(m.rd)m.rd.visible=false;sc.add(m);PARK[n]=m}if(PARK[n])PARK[n].visible=on&&!KR[n];var ada=KR[n]?KR[n].fase=="tunggu"||KR[n].fase=="jemput":on;TBR[n].forEach(function(c){c.x=ada?c.asal:999})}}
function muatan(K){return K.ids.map(cari).filter(function(o){return o&&o.mode=="kurir"&&(o.st=="kemas"||o.st=="antri"||o.st=="kurir")})}
function panggil(o){var n=-1,i;for(i=0;i<3;i++){var K=KR[i];if(K&&(K.fase=="datang"||K.fase=="tunggu")&&K.ids.length<MUAT){n=i;break}}
 if(n<0)for(i=0;i<3;i++)if(!KR[i]){mulaiKurir(i);n=i;break}
 if(n<0)return false;KR[n].ids.push(o.id);KR[n].w=TUNGGU;KR[n].lama=0;o.k=n;return true}
function tugaskan(){if(S.h<8||S.h>=18)return;D().list.filter(function(o){return o.mode=="kurir"&&(o.st=="kemas"||o.st=="antri"||o.st=="kurir")&&!KR.some(function(K){return K&&K.ids.indexOf(o.id)>=0})}).sort(function(a,b){return a.t.d-b.t.d}).forEach(function(o){if(o.st=="kurir")o.st="antri";panggil(o)})}
function mulaiKurir(n){var m=motor(),p=parkir(n);m.position.set(p.x,0,p.z);var l=lab("🛵 "+KURIR[n],.5,"#e08a00");l.position.set(0,3.9,0);m.add(l);sc.add(m);KR[n]={n:n,id:0,ids:[],m:m,fase:"tunggu",P:[],i:0,w:TUNGGU,lama:0,p:null,s:null,bag:null}}
function jalan(K,dt,sp){var m=K.m.position,w=K.P[K.i];if(!w)return true;var dx=w[0]-m.x,dz=w[1]-m.z,d=Math.hypot(dx,dz),s=sp*dt;
 while(d<=s){m.x=w[0];m.z=w[1];s-=d;w=K.P[++K.i];if(!w)return true;dx=w[0]-m.x;dz=w[1]-m.z;d=Math.hypot(dx,dz)}
 m.x+=dx/d*s;m.z+=dz/d*s;var sudut=Math.atan2(dx,dz)-K.m.rotation.y;sudut=Math.atan2(Math.sin(sudut),Math.cos(sudut));K.m.rotation.y+=sudut*Math.min(1,dt*10);(K.m.wh||[]).forEach(function(r){r.rotation.x+=sp*dt/.36});return false}
function pulang(K){keluar(K);K.ids=[];K.id=0;var m=K.m.position,p=parkir(K.n);
 if(diPangkalan(m)&&Math.abs(m.x-p.x)<.5&&Math.abs(m.z-p.z)<.5){sc.remove(K.m);KR[K.n]=null;segar();return}
 K.fase="pulang";K.P=ruteJalan(m.x,m.z,KLR,ZL).concat([[p.x,ZL],[p.x,p.z]]);K.i=0}
function tujuan(K){keluar(K);var o=null;while(K.ids.length&&!(o=cari(K.ids[0])))K.ids.shift();if(!o)return pulang(K);K.id=o.id;if(!AKT[o.id])penunggu(o);K.fase="antar";var m=K.m.position,awal=[];
 if(diPangkalan(m))awal=keluarPangkalan(m);var dr=awal.length?awal[awal.length-1]:[m.x,m.z];K.P=awal.concat(ruteJalan(dr[0],dr[1],o.t.x,o.t.z));K.i=0}
function berangkat(n){var K=KR[n];if(!K||K.fase!="tunggu")return;var siap=muatan(K).filter(function(o){return o.st=="antri"}).sort(function(a,b){return a.t.d-b.t.d});
 if(!siap.length)return toast("Ikat dulu plastiknya, baru "+KURIR[n]+" bisa berangkat");
 siap.forEach(function(o){o.st="kurir"});K.ids=siap.map(function(o){return o.id});K.id=K.ids[0];K.fase="jemput";K.w=3.5;var m=K.m.position;K.bag=plastik();K.bag.position.set(m.x-1.05,1.2,m.z+.1);sc.add(K.bag);simpan();popKurir(n,siap);
 if(!serah&&!terbuka&&!S.talk&&Math.hypot(pl.position.x-m.x,pl.position.z-m.z)<12)kamera({x:m.x-.5,z:m.z,dx:1,dz:0,depan:-1,pemain:{x:m.x-1.7,z:m.z,ry:Math.PI/2},motor:K.m,putar:-Math.PI/2.4,tetap:[K.m,K.bag],t:3.5,lama:3.5});segar()}
function langkahKurir(n,dt){var K=KR[n];if(!K)return;
 if(K.fase=="datang"){if(jalan(K,dt,5)){K.fase="tunggu";toast("🛵 "+KURIR[n]+" menunggu di pangkalan, siapkan plastiknya",3600);segar()}}
 else if(K.fase=="tunggu"){var isi=muatan(K),belum=isi.filter(function(o){return o.st=="kemas"}),siap=isi.filter(function(o){return o.st=="antri"});K.ids=isi.map(function(o){return o.id});
   if(!isi.length)return pulang(K);
   if(belum.length){K.lama+=dt;K.w=TUNGGU;if(K.lama>180||S.h>=16){belum.forEach(function(o){o.mode=""});toast("🛵 "+KURIR[n]+" tidak bisa menunggu lagi. Pesanan yang belum diikat bisa diantar sendiri",4200);K.lama=0;simpan()}}
   else{K.w-=dt;if(K.w<=0||S.h>=16||siap.length>=MUAT)berangkat(n)}}
 else if(K.fase=="jemput"){K.w-=dt;if(K.w<=0){sc.remove(K.bag);K.bag=null;tujuan(K)}}
 else if(K.fase=="antar"){var o=cari(K.id);if(!o){K.ids.shift();return tujuan(K)}if(jalan(K,dt,9)){K.fase="serah";if(K.m.rd)K.m.rd.visible=false;var k=person(0xc8202e,0x2e1d15,0,{role:"kurir",noBag:1}),w=AKT[o.id]||penunggu(o),p=K.m.position;
   var dx=p.x-w.position.x,dz=p.z-w.position.z,L=Math.hypot(dx,dz)||1;k.position.set(w.position.x+(dx/L||1)*1.5,0,w.position.z+dz/L*1.5);sc.add(k);K.p=k;
   K.s=animSerah(k,w,function(){var t=bayar(o);toast("✅ Kurir "+KURIR[n]+" sudah mengantar ke "+o.nama+". +"+rp(t),3800);o.st="selesai";var l=D().list;l.splice(l.indexOf(o),1);var id=o.id;setTimeout(function(){hapusAktor(id)},3000);K.ids.shift();simpan();segar()})}}
 else if(K.fase=="serah"){if(!K.s||langkahSerah(K.s,dt)){K.s=null;tujuan(K)}}
 else if(K.fase=="pulang"){if(jalan(K,dt,11)){sc.remove(K.m);KR[n]=null;segar()}}}
function keluar(K){if(K.bag){sc.remove(K.bag);K.bag=null}if(K.p){sc.remove(K.p);K.p=null}if(K.s){sc.remove(K.s.bag);K.s=null}if(K.m.rd)K.m.rd.visible=true}
/* kamera mengikuti kurir: kamera game dipinjam saat render (tidak menggambar dua kali), gerakan dihaluskan */
var IKUT=null,CM=null;
function lihat(n){if(!KR[n])return;tutup();IKUT=n;CM=null;document.body.classList.add("sms-sinema","sms-ikut")}
function berhentiIkut(keMenu){if(IKUT==null)return;IKUT=null;CM=null;document.body.classList.remove("sms-sinema","sms-ikut");POP.style.display="none";popT=0;if(keMenu===true)buka("lacak")}
function ikuti(){if(IKUT==null)return;if(!KR[IKUT]){toast("🛵 "+KURIR[IKUT]+" sudah kembali ke pangkalan");return berhentiIkut(true)}if(terbuka||S.pause)return berhentiIkut();
 var t=statusKurir(IKUT)[0];if(popT<=.3||popK!="ikut"||POP._t!==t){POP._t=t;pop("<div class='sms-pc' style='text-align:center;font-weight:800'>👁 Mengikuti "+KURIR[IKUT]+"<br><small style='color:#5d6b78'>"+t+"</small></div>",1,"ikut")}}
function renderIkut(sn,k){var m=KR[IKUT].m.position,a=KR[IKUT].m.rotation.y,now=performance.now();
 if(!CM)CM={a:a,x:m.x,z:m.z,t:now};var dt=Math.min(.25,(now-CM.t)/1000);CM.t=now;var d=Math.atan2(Math.sin(a-CM.a),Math.cos(a-CM.a));CM.a+=d*(1-Math.exp(-dt*2.5));var f=1-Math.exp(-dt*9);CM.x+=(m.x-CM.x)*f;CM.z+=(m.z-CM.z)*f;
 var p=k.position.clone(),q=k.quaternion.clone(),dekat=k.near;k.near=4;k.updateProjectionMatrix();k.position.set(CM.x-Math.sin(CM.a)*7,8.5,CM.z-Math.cos(CM.a)*7);k.lookAt(CM.x,.6,CM.z);k.updateMatrixWorld();
 try{return renderAsli.call(R,sn,k)}finally{k.position.copy(p);k.quaternion.copy(q);k.near=dekat;k.updateProjectionMatrix();k.updateMatrixWorld()}}
function statusKurir(n){var K=KR[n];if(!K)return["Siaga di pangkalan",-1];var o=cari(K.id),s=["datang","tunggu","jemput","antar","serah","pulang"].indexOf(K.fase);return[["Dipanggil","Menunggu di pangkalan","Mengambil plastik","Di jalan","Menyerahkan","Pulang"][s]+(o&&s>=3?" → "+o.nama:""),s]}

/* ---------- aksi ---------- */
function pilih(id,mode){var o=cari(id);if(!o||(o.st!="baru"&&o.st!="kemas"))return;
 if(mode=="kurir"){if(S.h>=16)return toast("🛵 Kurir hanya menerima pesanan sampai jam 16.00");if(S.cash<biayaKurir(o))return toast("Uangmu belum cukup untuk kurir ("+rp(biayaKurir(o))+")")}
 o.mode=mode;o.st="kemas";if(mode=="kurir"){tugaskan();if(S.h>=8)toast("🛵 Kurir dipanggil dan akan menunggu plastikmu")}V_={tab:"kemas",id:id,kat:0,cari:""};BD.scrollTop=0;simpan();gambar()}
function ambilAlih(id){var o=cari(id);if(!o||o.mode!="kurir")return;if(o.st=="kurir")return toast("Kurir sudah berangkat membawa pesanan "+o.nama);
 if(o.st=="antri"){var f=o.fee||0;S.cash+=f;S.led.kirim-=f;var l=D().lap.kurir;for(var i=l.length-1;i>=0;i--)if(l[i][0]==o.nama&&l[i][1]==f){l.splice(i,1);break}o.fee=0;o.mode="sendiri";o.st="bag";penunggu(o);siapNaik();V_={tab:"bag"};toast("🛍️ Diantar sendiri. Ongkir kurir "+rp(f)+" dikembalikan",3600)}
 else{o.mode="sendiri";V_={tab:"kemas",id:id,kat:0,cari:""};toast("Oke, pesanan "+o.nama+" kamu antar sendiri")}
 BD.scrollTop=0;hud();simpan();gambar()}
/* antar sendiri: langsung naik kendaraan sendiri (belum punya: dipinjami motor warung) */
var naik=false;
function siapNaik(){naik=true}
function urusNaik(){var sms=D(),bawa=sms.list.some(function(o){return o.st=="bag"});
 if(sms.pinjam&&!bawa&&!serah&&!KAM&&Math.hypot(pl.position.x-WX,pl.position.z-WZ)<14){if(S.veh==4){vehOn(false);S.veh=0;S.vOn=0;veh9Ensure();toast("🛵 Motor warung sudah diparkir lagi")}sms.pinjam=0;naik=false;simpan()}
 if(!naik||S.pause||serah||KAM)return;if(!bawa&&!sms.pinjam){naik=false;return}
 if(!S.veh){S.veh=4;sms.pinjam=1;simpan();toast("🛵 Kamu belum punya kendaraan, pakai motor warung dulu",3600)}
 if(S.vOn){naik=false;return}if(!(S.zn||S.in||S.sl||S.dr||insideWarung()))vehOn(true)}
function tolak(id){var o=cari(id);if(!o||(o.st!="baru"&&o.st!="kemas"))return;kembalikan(o);D().lap.tolak++;buang(o);hud();simpan();gambar()}
function masuk(id,k){var o=cari(id);if(!o||o.st!="kemas")return;if(!o.minta[k])return toast(item(k)[2]+" tidak dipesan "+o.nama);if((o.isi[k]||0)>=o.minta[k])return toast(item(k)[2]+" sudah cukup");if(!(S.inv[k]>0))return toast("Stok "+item(k)[2]+" habis. Beli di pasar atau tolak pesanan");S.inv[k]--;o.isi[k]=(o.isi[k]||0)+1;hud();simpan();gambar()}
function keluarkan(id,k){var o=cari(id);if(!o||o.st!="kemas"||!o.isi[k])return;o.isi[k]--;S.inv[k]++;if(!o.isi[k])delete o.isi[k];hud();simpan();gambar()}
function lengkap(o){return Object.keys(o.minta).every(function(k){return(o.isi[k]||0)>=o.minta[k]})}
function ikat(id){var o=cari(id);if(!o||o.st!="kemas"||!lengkap(o))return;
 if(o.mode=="kurir"){var f=biayaKurir(o);if(S.h>=16)return toast("Sudah lewat jam kurir, antar sendiri ya");if(S.cash<f)return toast("Uangmu belum cukup ("+rp(f)+")");S.cash-=f;S.led.kirim+=f;o.fee=f;D().lap.kurir.push([o.nama,f,bKurir()]);o.st="antri";toast(S.h<8?"🛵 Kurir akan datang jam 08.00. Biaya "+rp(f):"🛵 Plastik dititip ke kurir. Biaya "+rp(f));tugaskan();V_={tab:D().list.some(function(q){return q.st=="baru"||q.st=="kemas"})?"pesan":"lacak"}}
 else{o.st="bag";penunggu(o);siapNaik();toast("🛍️ Plastik masuk bag motor");V_={tab:"bag"}}
 hud();simpan();gambar()}
function arahkan(id){var o=cari(id);if(!o)return;tutup();siapNaik();urusNaik();try{go16({n:o.nama+" · "+o.t.n,x:o.t.x,z:o.t.z})}catch(e){toast("Jalan sendiri ke "+o.t.n)}}

/* ---------- tampilan (sama dengan gambar konsep) ---------- */
function svg(d,z){return"<svg class='sms-ic' width='"+(z||16)+"' height='"+(z||16)+"' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'>"+d+"</svg>"}
var IC={hp:"<rect x='6' y='2' width='12' height='20' rx='3'/><path d='M11 18h2'/>",pesan:"<path d='M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5A8 8 0 1 1 21 12z'/>",lacak:"<circle cx='5.5' cy='17' r='3'/><circle cx='18.5' cy='17' r='3'/><path d='M8.5 17H15l-2-7H9m4 0h3l2.5 7M15 6h3'/>",lap:"<path d='M5 21V11m7 10V4m7 17v-7'/>",beli:"<path d='M3 4h2l2.5 11h10l2.5-8H6'/><circle cx='9' cy='20' r='1.3'/><circle cx='17' cy='20' r='1.3'/>",pin:"<path d='M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z'/><circle cx='12' cy='9.5' r='2.4'/>"};
var css=document.createElement("style");
css.textContent=[
"#sms-btn{position:fixed;z-index:5;display:none;width:45px;height:42px;border-radius:13px;background:#2f9f5f;color:#fff;border:2px solid #fff;padding:0;font:800 10px/1.1 system-ui;box-shadow:0 0 0 4px #f2bd2f}#sms-btn i{display:block;font-style:normal;font-size:19px}#sms-btn u{position:absolute;right:-7px;top:-9px;background:#e0362c;border-radius:99px;padding:0 6px;font-size:11px;text-decoration:none}",
"#sms-nt,#sms-ov,#sms-pop,.sms-s{font:13px/1.3 'Bricolage Grotesque',system-ui,sans-serif;color:#1d2b3a;text-align:left}",
"#sms-ov{position:fixed;inset:0;z-index:9000;background:rgba(10,18,24,.55);display:none;align-items:center;justify-content:center}",
"#sms-bx,.sms-s .sms-in0{background:#fffdf7;border-radius:18px;box-shadow:0 6px 24px rgba(0,0,0,.4);overflow:hidden}#sms-bx{position:relative;width:790px;max-width:calc(100vw - 12px);max-height:calc(100vh - 10px);display:flex;flex-direction:column}",
".sms-aw{flex:none;height:10px;background:repeating-linear-gradient(90deg,#d2493a 0 22px,#f6efe0 22px 44px)}#sms-bd{overflow:auto;padding:12px 16px 14px}",
"#sms-x{position:absolute;right:8px;top:14px;width:24px;height:24px;border-radius:99px;border:0;background:#eee8da;color:#1d2b3a;font:800 12px system-ui;padding:0;cursor:pointer;z-index:2}",
".sms-s h2{font-size:17px;margin:0;color:#1d2b3a}.sms-s small{color:#5d6b78;display:block;font-size:11.5px}.sms-s b{color:inherit}",
".sms-card{border:2px solid #e3dccb;border-radius:13px;padding:8px 10px;margin-top:8px;background:#fff}",
".sms-row{display:flex;justify-content:space-between;align-items:center;gap:8px}.sms-cols{display:flex;gap:12px;align-items:stretch}.sms-cols>div{flex:1;min-width:0}",
".sms-btns{display:flex;gap:5px;margin-top:8px}.sms-s button.sms-b,#sms-nt button.sms-b{flex:1;display:block;margin:0;text-align:center;border:0;border-radius:10px;padding:8px 3px;font:800 12px/1.3 'Bricolage Grotesque',system-ui,sans-serif;color:#fff;background:#0f5e6b;white-space:nowrap;box-shadow:none;text-shadow:none;cursor:pointer;min-height:0}",
".sms-s button.sms-b.g,#sms-nt button.sms-b.g{background:#2f9f5f}.sms-s button.sms-b.r{background:#c8372d}.sms-s button.sms-b.o{background:#e9a800;color:#1d2b3a}#sms-nt button.sms-b.n{background:#8a949d}.sms-s button.sms-b:disabled{opacity:.5}",
".sms-tag{display:inline-block;border-radius:99px;padding:2px 8px;font-size:10.5px;font-weight:800;background:#fde8b0;color:#1d2b3a;white-space:nowrap}",
".sms-s button.sms-tag{border:0;margin:0;cursor:pointer;font-family:inherit;box-shadow:none;min-height:0;text-shadow:none;line-height:1.3}.sms-s .sms-tag.on{background:#0f5e6b;color:#fff}.sms-tabs{display:flex;gap:6px;margin-bottom:2px;padding-right:30px;flex-wrap:wrap}.sms-s .sms-tabs .sms-tag{font-size:12px;padding:4px 12px}",
".sms-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:6px;max-height:196px;overflow:auto;align-content:start}",
".sms-s button.sms-t{margin:0;min-width:0;min-height:0;border:2px solid #e3dccb;border-radius:12px;text-align:center;padding:3px 1px;background:#fff;color:#1d2b3a;font:700 10px/1.25 'Bricolage Grotesque',system-ui,sans-serif;box-shadow:none;text-shadow:none;touch-action:pan-y;user-select:none;cursor:pointer}.sms-t i{font-style:normal;font-size:20px;display:block;pointer-events:none}.sms-t small{font-size:9.5px!important}.sms-s button.sms-t.on{border-color:#e9a800;background:#fff3cf}",
"#sms-bag{position:relative;height:196px;width:190px;margin:0 auto}#sms-bag svg{display:block}.sms-isi{position:absolute;left:22px;top:72px;width:146px;height:112px;overflow:hidden;display:flex;flex-wrap:wrap;justify-content:center;align-content:center}.sms-s .sms-isi button{border:0;background:none;padding:0 1px;margin:0;font-size:25px;line-height:32px;box-shadow:none;min-height:0;cursor:pointer}",
"#sms-q{width:110px;border:0;border-radius:99px;background:#eee8da;color:#1d2b3a;font:800 10.5px system-ui;padding:3px 9px}",
".sms-chip{display:inline-block;border:1.5px solid #e3dccb;background:#fff;border-radius:8px;padding:2px 6px;margin:2px;font-size:10px;font-weight:700}",
".sms-gh{position:fixed;z-index:9001;font-size:34px;pointer-events:none;transform:translate(-50%,-50%)}",
"#sms-nt{position:fixed;z-index:8000;left:calc(50% - 167px);top:95px;width:330px;max-width:94vw;background:#fffdf7;border-radius:16px;padding:11px;box-shadow:0 6px 24px rgba(0,0,0,.45);border-left:8px solid #2f9f5f;display:none}#sms-nt small{color:#5d6b78}",
"#sms-pop{position:fixed;z-index:8500;right:16px;top:60px;width:290px;max-width:80vw;display:none;pointer-events:none}.sms-pc{background:#fffdf7;border-radius:16px;padding:11px 13px;box-shadow:0 4px 14px rgba(0,0,0,.35);margin-bottom:8px}.sms-pc .sms-row{padding:1px 0}",
"#sms-sr{position:fixed;z-index:11;left:50%;bottom:150px;transform:translateX(-50%);display:none;background:#e9a800;color:#1d2b3a;border:2px solid #fff;border-radius:14px;padding:12px 18px;font:800 15px system-ui}",
"#bx #sms-up .sms-in h2{color:#1d2b3a!important;-webkit-text-fill-color:#1d2b3a!important;background:none!important}#bx #sms-up .sms-card b{color:#1d2b3a!important;-webkit-text-fill-color:#1d2b3a!important}#bx #sms-up .sms-card small{color:#5d6b78!important;-webkit-text-fill-color:#5d6b78!important;opacity:1!important}#bx #sms-up .sms-card .sms-baru{color:#2f9f5f!important;-webkit-text-fill-color:#2f9f5f!important;opacity:1!important}",
"#bx>#sms-up{display:block!important;grid-column:1/-1!important;width:100%;flex:0 0 100%;box-sizing:border-box;margin:0 0 10px}#sms-up h2,#sms-up b{color:#1d2b3a!important;text-shadow:none!important}#sms-up small{color:#5d6b78!important}#sms-up .sms-baru,#sms-up .sms-baru b{color:#2f9f5f!important}#sms-up .sms-cols>div{min-width:180px}",
"body.sms-sinema>*:not(#cv):not(#sms-pop):not(#sms-kbl){visibility:hidden!important}#sms-kbl{position:fixed;left:14px;top:14px;z-index:9500;display:none;margin:0;border:2px solid #fff;border-radius:99px;padding:11px 20px;background:#0c6b6b;color:#fff;font:800 15px system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.45);cursor:pointer}body.sms-ikut #sms-kbl{display:block}",
"#sms-dummy{}#sms-up .sms-in{padding:12px 16px 14px}#sms-up .sms-bar{height:8px;border-radius:9px;background:#eee8da;margin:6px 0}#sms-up .sms-bar i{display:block;height:8px;border-radius:9px;background:#2f9f5f}",
"@media(max-width:700px){.sms-cols{flex-wrap:wrap}.sms-cols>div{flex:1 1 220px}.sms-grid{grid-template-columns:repeat(4,1fr)}}"
].join("");
document.head.appendChild(css);

/* ---- tampilan modern ---- */
css.textContent+=[
"#sms-btn{width:auto;border:0;background:none;box-shadow:none;padding:0;overflow:visible;cursor:pointer}#sms-btn svg{display:block;width:100%;height:100%;filter:drop-shadow(0 3px 3px rgba(0,0,0,.45))}#sms-btn u{position:absolute;right:-8px;top:-6px;min-width:12px;background:#ff4d3d;color:#fff;border:2px solid #fff;border-radius:99px;padding:0 3px;font:800 11px/15px system-ui;text-decoration:none}",
"#sms-ov{background:rgba(8,20,28,.6);backdrop-filter:blur(5px)}",
"#sms-bx,.sms-s .sms-in0{background:#f4f6f3;border-radius:24px;box-shadow:0 18px 50px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.5) inset}",
".sms-aw{height:12px;background:repeating-linear-gradient(90deg,#e4564a 0 28px,#fff3e6 28px 56px);-webkit-mask:radial-gradient(14px 12px at 50% 0,#000 98%,#0000) 0 0/28px 100%;mask:radial-gradient(14px 12px at 50% 0,#000 98%,#0000) 0 0/28px 100%}",
"#sms-hd{flex:none;display:flex;align-items:center;gap:10px;padding:5px 14px 9px;background:#fff;border-bottom:1px solid #e4e9e5}#sms-hd .lg{width:34px;height:34px;border-radius:11px;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(145deg,#2cc48a,#0c7a78)}#sms-hd .jd{flex:1;min-width:0}#sms-hd b{display:block;font-size:15px;line-height:1.15}#sms-hd small{font-size:11px}",
".sms-ic{vertical-align:-3px;flex:none}",
".sms-s #sms-hd button{display:flex;align-items:center;gap:5px;margin:0;min-height:0;border:0;border-radius:99px;box-shadow:none;text-shadow:none;cursor:pointer;font:800 12px 'Bricolage Grotesque',system-ui,sans-serif}.sms-s #sms-beli{padding:8px 14px;color:#fff;background:linear-gradient(135deg,#ffab2e,#f0701f)}#sms-hd #sms-x{position:static;width:30px;height:30px;justify-content:center;background:#eef1ee;color:#1d2b3a}",
"#sms-bd{padding:11px 14px 14px}.sms-s h2{font-size:16px}",
".sms-card{border:0;border-radius:18px;padding:11px 12px;background:#fff;box-shadow:0 1px 2px rgba(16,40,50,.08),0 4px 14px rgba(16,40,50,.07)}",
".sms-tabs{display:flex;gap:4px;padding:4px;background:#e6ebe7;border-radius:99px;flex-wrap:nowrap}.sms-s .sms-tabs .sms-tag{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;background:transparent;color:#52636b;font-size:12px;padding:7px 10px;border-radius:99px}.sms-s .sms-tabs .sms-tag.on{background:#fff;color:#0c6b6b;box-shadow:0 2px 8px rgba(16,40,50,.15)}",
".sms-s button.sms-b,#sms-nt button.sms-b{border-radius:12px;padding:9px 4px;background:#0c6b6b}.sms-s button.sms-b.g,#sms-nt button.sms-b.g{background:linear-gradient(135deg,#27b876,#10865f);box-shadow:0 4px 10px rgba(22,140,95,.3)}.sms-s button.sms-b.o{background:#fff1cc;color:#8a5a00}.sms-s button.sms-b.r{background:#fde5e2;color:#c0392b;flex:.55}#sms-nt button.sms-b.n{background:#e8ece9;color:#44545c}.sms-s button.sms-b:disabled{box-shadow:none}",
".sms-tag{background:#eef1ee}.sms-s .sms-tag.on{background:#0c6b6b}",
".sms-av{flex:none;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 14px 'Bricolage Grotesque',system-ui,sans-serif;color:#fff}",
".sms-bub{margin:8px 0;background:#eaf6f0;border-radius:4px 14px 14px 14px;padding:7px 10px;min-height:34px}",
".sms-pill{display:inline-block;background:#f0f3f1;border-radius:99px;padding:3px 8px;margin:0 3px 3px 0;font-weight:800;font-size:11.5px}",
".sms-kosong{text-align:center;padding:22px 10px}.sms-kosong .sms-ic{color:#9bb3ab}",
".sms-grid{gap:6px}.sms-s button.sms-t{border:0;border-radius:14px;box-shadow:0 1px 3px rgba(16,40,50,.13)}.sms-s button.sms-t.on{background:#fff6da;box-shadow:0 0 0 2px #f2a900 inset}",
"#sms-q{background:#fff;box-shadow:0 1px 3px rgba(16,40,50,.13);padding:6px 11px}",
"#sms-nt{border:0;border-radius:22px;background:rgba(255,255,255,.97);box-shadow:0 12px 34px rgba(0,0,0,.45);padding:12px}.sms-pc{border-radius:20px;box-shadow:0 10px 28px rgba(0,0,0,.35)}"
].join("");
function tombolHp(n){return"<svg viewBox='0 0 40 64' preserveAspectRatio='xMidYMid meet'><rect x='2' y='1' width='36' height='62' rx='9' fill='#17232d' stroke='#fff' stroke-width='2'/><rect x='5' y='7' width='30' height='48' rx='4' fill='#1fae7a'/><rect x='14' y='3' width='12' height='2.6' rx='1.3' fill='#5b6b76'/><circle cx='20' cy='59' r='2' fill='#5b6b76'/><path d='M10 17h20a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H19l-6 6v-6h-3a3 3 0 0 1-3-3V20a3 3 0 0 1 3-3z' fill='#fff'/><circle cx='13.5' cy='26' r='2' fill='#1fae7a'/><circle cx='20' cy='26' r='2' fill='#1fae7a'/><circle cx='26.5' cy='26' r='2' fill='#1fae7a'/><text x='20' y='51' font-family='system-ui' font-weight='800' font-size='10' fill='#fff' text-anchor='middle'>SMS</text></svg>"+(n?"<u>"+n+"</u>":"")}
var balik=null;
function belanja(){balik={v:V_,t:Date.now()};tutup();try{shop(1,0)}catch(e){balik=null;toast("Buka lewat tombol Belanja")}}
function cekBalik(){if(!balik||Date.now()-balik.t<600)return;if($("pn").style.display=="flex")return;var v=balik.v;balik=null;buka();V_=v;gambar()}
css.textContent+=[
"#sms-ov{background:none;backdrop-filter:none;pointer-events:none;inset:auto}#sms-bx{pointer-events:auto}",
".sms-av{position:relative;overflow:visible;padding:0}.sms-av img{display:block;width:100%;height:100%;border-radius:50%}.sms-av i{position:absolute;right:-3px;bottom:-3px;width:15px;height:15px;border-radius:50%;border:1.5px solid #fff;color:#fff;font:800 10px/15px system-ui;font-style:normal;text-align:center}",
".sms-s button.sms-kb{margin:0;min-height:0;border:0;border-radius:99px;padding:7px 13px;background:#fff;color:#0c6b6b;font:800 12px 'Bricolage Grotesque',system-ui,sans-serif;box-shadow:0 1px 4px rgba(16,40,50,.2);text-shadow:none;cursor:pointer}",
".sms-tunggu{margin-top:7px;background:#fff1cc;color:#8a5a00;border-radius:11px;padding:5px 10px;font-weight:800;font-size:11.5px}",
".sempit .sms-grid{grid-template-columns:repeat(5,1fr)}.sempit .sms-cols{flex-wrap:nowrap}.sempit .sms-cols>div{flex-basis:0}.sempit #sms-hd small{font-size:10px}.sempit .sms-tabs .sms-tag{padding:6px 4px!important;gap:4px}",
"#jb10{position:fixed!important;z-index:3;left:50%!important;right:auto!important;top:auto!important;transform:translateX(-50%)!important;margin:0!important;min-width:0!important;width:max-content;max-width:min(470px,calc(100vw - 260px));flex-direction:row!important;flex-wrap:wrap;justify-content:center;align-items:flex-end!important;gap:5px!important}#jb10 .jr{width:150px;box-sizing:border-box;padding:3px 9px 5px!important;border-radius:10px!important;font-size:10px!important;line-height:1.25}#jb10 .jr b{font-size:10.5px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#jb10 .jr em{font-size:9.5px!important}#jb10 .jr u{margin-top:2px!important;height:4px!important}#jb10 .jr:nth-child(n+5){display:none}@media(max-width:899px){#jb10{left:36%!important}#jb10 .jr{width:142px;padding:3px 7px 5px!important}#jb10 .jr b{font-size:10px!important}}"
].join("");
/* notif bangunan di bawah tengah: sisi kanan (bawah Misi) dipakai tombol Teman & View Watch saat online */
function geserNotif(){var j=document.getElementById("jb10");if(!j)return;if(j.parentNode!==document.body)document.body.appendChild(j);var z=$("zm"),r=z&&z.getBoundingClientRect(),b=r&&r.height&&r.top>innerHeight*.65?innerHeight-r.top+6:10;j.style.setProperty("bottom",Math.round(b)+"px","important")}
/* cahaya siang diredam sedikit supaya warna warga tidak pucat */
var TERANG=1.02,renderAsli=R.render;
R.render=function(sn,k){if(sn!==sc)return renderAsli.apply(this,arguments);var ik=IKUT!=null&&k===cam&&KR[IKUT],a=hemi.intensity,b=sun.intensity,f=a+b>TERANG?TERANG/(a+b):1;hemi.intensity=a*f;sun.intensity=b*f;try{return ik?renderIkut(sn,k):renderAsli.apply(this,arguments)}finally{hemi.intensity=a;sun.intensity=b}};
css.textContent+=[
".pendek .sms-pk>div:last-child{flex:0 0 150px!important}.pendek .sms-pk #sms-bag{width:150px;height:150px}.pendek .sms-pk #sms-bag svg{width:150px;height:154px}.pendek .sms-pk .sms-isi{left:17px;top:56px;width:116px;height:90px}.pendek .sms-pk .sms-isi button{font-size:19px;line-height:24px}.pendek .sms-pk .sms-grid{max-height:150px}.pendek .sms-pk .sms-btns{margin-top:6px}.pendek .sms-tunggu{margin-top:4px;padding:3px 9px;font-size:10.5px}.pendek #sms-hd{padding:3px 12px 5px}.pendek #sms-bd{padding:7px 12px 9px}.pendek .sms-pk h2{font-size:14px}"
].join("");
function el(id,tag){var e=document.createElement(tag||"div");e.id=id;document.body.appendChild(e);return e}
var KBL=el("sms-kbl","button");KBL.textContent="‹ Kembali";KBL.onclick=function(){berhentiIkut(true)};var BTN=el("sms-btn","button"),NT=el("sms-nt"),OV=el("sms-ov"),SR=el("sms-sr","button"),POP=el("sms-pop");
OV.innerHTML="<div id='sms-bx' class='sms-s'><div class='sms-aw'></div><div id='sms-hd'><span class='lg'>"+svg(IC.hp,19)+"</span><div class='jd'><b>SMS Warung</b><small id='sms-sub'></small></div><button id='sms-beli' data-a='b'>"+svg(IC.beli,15)+"Belanja stok</button><button id='sms-x' data-a='x' aria-label='Tutup'>✕</button></div><div id='sms-bd'></div></div>";
var BX=OV.querySelector("#sms-bx"),BD=OV.querySelector("#sms-bd"),V_={tab:"pesan"},terbuka=false,ntT=0,srId=0,popT=0,popK="";
["pointerdown","touchstart","wheel","click"].forEach(function(n){[OV,NT,BTN,SR].forEach(function(e){e.addEventListener(n,function(v){v.stopPropagation()},{passive:true})})});
var PC=!(window.matchMedia&&matchMedia("(pointer:coarse)").matches);
function skala(){var W=innerWidth,H=innerHeight,r=0,b=0;["hp","kl","ph","mn16","sms-btn"].forEach(function(i){var e=$(i),q=e&&e.getBoundingClientRect();if(q&&q.width>0){r=Math.max(r,q.right);b=Math.max(b,q.bottom)}});
 var A={x:0,y:b?b+6:0,w:W,h:H-(b?b+6:0)},B={x:r?r+10:0,y:0,w:W-(r?r+10:0),h:H},nilai=function(q){return Math.min(q.w/640,q.h/400)},q=r>W*.65?A:nilai(B)>=nilai(A)?B:A;
 /* sekitar 55% lebar layar; di HP tidak diperkecil sampai susah dibaca */
 var z=Math.max(.8,Math.min(1.2,W*.52/620,H*.8/430)),w=Math.min(W<900?600:640,Math.floor((q.w-12)/z));
 OV.style.left=q.x+"px";OV.style.top=q.y+"px";OV.style.width=q.w+"px";OV.style.height=q.h+"px";BX.style.zoom=z;BX.style.width=w+"px";BX.style.maxWidth="none";BX.style.maxHeight=Math.floor(Math.min(q.h-8,Math.max(318,H*.82))/z)+"px";BX.classList.toggle("sempit",w<700);BX.classList.toggle("pendek",Math.min(q.h,H*.86)/z<470)}
window.addEventListener("resize",skala);
function buka(tab){terbuka=true;V_={tab:tab||"pesan"};D().baru=0;NT.style.display="none";for(var k in K)K[k]=0;OV.style.display="flex";tempatTombol();skala();gambar()}
function tutup(){terbuka=false;OV.style.display="none"}
BTN.onclick=function(){terbuka?tutup():buka()};
document.addEventListener("pointerdown",function(e){if(terbuka&&e.target.closest&&e.target.closest("#tb"))tutup()},true);SR.onclick=function(){serahkan(srId)};
function IK(k){return{kecap:"🍶",odol:"🦷"}[k]||item(k)[1]}
function ikonT(n){return/rumah/i.test(n)?"🏠":/masjid/i.test(n)?"🕌":/komplek/i.test(n)?"🏘️":/sekolah/i.test(n)?"🏫":/pasar/i.test(n)?"🧺":"🏢"}
function ikon(o){return Object.keys(o.minta).map(function(k){return IK(k)+"×"+o.minta[k]}).join(" ")}
function row(a,b,c){return"<div class='sms-row'"+(c?" style='color:"+c+"'":"")+"><span style='color:#1d2b3a'>"+a+"</span><b>"+b+"</b></div>"}
var HIJAU="#2f9f5f",MERAH="#c8372d";
function btn(t,a,c,dis){return"<button class='sms-b "+(c||"")+"' data-a='"+a+"'"+(dis?" disabled":"")+">"+t+"</button>"}
function tag(t,c,fg){return"<span class='sms-tag' style='background:"+c+";color:"+(fg||"#fff")+"'>"+t+"</span>"}
function notif(o){var j=String(S.h|0).padStart(2,"0")+":"+String((S.h%1*60)|0).padStart(2,"0");
 NT.innerHTML="<div class='sms-row'><div class='sms-row'>"+av(o,34)+"<b>💬 SMS baru · "+o.nama+"</b></div><small>"+j+"</small></div><div style='margin:5px 0'>“"+sapa()+", pesan "+kalimat(o)+" ya. Antar ke "+(/rumah/i.test(o.t.n)?"rumah saya ("+o.t.n+")":o.t.n)+".”</div><div class='sms-btns'><button class='sms-b g'>📨 Buka SMS"+(PC?" [Enter]":"")+"</button><button class='sms-b n'>Nanti"+(PC?" [Esc]":"")+"</button></div>";
 var b=NT.querySelectorAll("button");b[0].onclick=function(){buka()};b[1].onclick=function(){NT.style.display="none"};NT.style.display=terbuka?"none":"block";ntT=8}
function segar(){if(terbuka&&V_.tab!="kemas")gambar()}
function tabs(a){var n=D().list.filter(function(o){return o.st=="bag"}).length;
 return"<div class='sms-tabs'>"+[["pesan","Pesanan"],["lacak","Lacak kurir"],["lap","Laporan"]].map(function(t){return"<button class='sms-tag"+(a==t[0]?" on":"")+"' data-a='tab:"+t[0]+"'>"+svg(IC[t[0]],15)+t[1]+"</button>"}).join("")+(n?"<button class='sms-tag' data-a='tab:bag'>👜 Bag motor "+n+"</button>":"")+"</div>"}
function warna(n){var h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%360;return"hsl("+h+",48%,44%)"}
function kartu(o){var q=kalimat(o),hu=o.nama.replace(/^(Bu|Pak|Teh|Mas|Mbak|Kang|Mang)\s+/,"").charAt(0);return"<div class='sms-card'><div class='sms-row' style='justify-content:flex-start'>"+av(o,44)+"<div style='flex:1;min-width:0'><b style='font-size:14px'>"+o.nama+"</b><small style='white-space:nowrap;overflow:hidden;text-overflow:ellipsis'>"+svg(IC.pin,11)+" "+o.t.n+" · "+o.t.d+" m</small></div>"+(o.mode=="kurir"&&o.st=="kemas"?"<span class='sms-tag' style='background:#fff1cc'>kurir menunggu</span>":o.borong?"<span class='sms-tag'>📦</span>":"")+"</div><div class='sms-bub'>"+q.charAt(0).toUpperCase()+q.slice(1)+" ya "+sapa()+"</div><div style='min-height:26px'>"+Object.keys(o.minta).map(function(k){return"<span class='sms-pill'>"+IK(k)+" ×"+o.minta[k]+"</span>"}).join("")+"</div><div class='sms-row' style='margin-top:4px'><small>Barang <b style='color:#1d2b3a'>"+rp(o.barang)+"</b></small><small>Ongkir <b style='color:#10865f'>"+rp(o.ongkir)+"</b></small></div><div class='sms-btns'>"+btn("Antar sendiri","s:"+o.id,"g")+"</div><div class='sms-btns'>"+btn("Kurir −"+rp(biayaKurir(o)),"k:"+o.id,"o")+btn("Tolak","t:"+o.id,"r")+"</div></div>"}
function langkah(names,now){return"<div style='display:flex;gap:3px;margin-top:6px'>"+names.map(function(n,i){return"<div style='flex:1;text-align:center;font-size:10px;font-weight:700;padding:4px 0;border-radius:6px;background:"+(i<now?"#cdeed9":i==now?"#e9a800":"#eee8da")+"'>"+n+"</div>"}).join("")+"</div>"}
function isiKemas(o){var list=[],kat=KAT[V_.kat],ids=kat[1]?kat[1].split(" "):null;
 list=IN.filter(function(i){return(!ids||ids.indexOf(i[0])>=0)&&i[2].toLowerCase().indexOf(V_.cari)>=0});list.sort(function(a,b){return(o.minta[b[0]]?1:0)-(o.minta[a[0]]?1:0)});
 var kurang=0,next=null;Object.keys(o.minta).forEach(function(k){var s=o.minta[k]-(o.isi[k]||0);if(s>0){kurang+=s;next=next||k}});
 var semua=[];Object.keys(o.isi).forEach(function(k){for(var n=0;n<o.isi[k];n++)semua.push(k)});
 var isi=semua.length<=12?semua.map(function(k){return"<button data-a='m:"+k+"' title='keluarkan'>"+IK(k)+"</button>"}).join(""):Object.keys(o.isi).map(function(k){return"<button data-a='m:"+k+"' title='keluarkan'>"+IK(k)+"<span style='font-size:12px'>×"+o.isi[k]+"</span></button>"}).join("");
 var kw=o.mode=="kurir"&&KR[o.k]&&KR[o.k].ids.indexOf(o.id)>=0?"<div class='sms-tunggu'>🛵 "+KURIR[o.k]+(KR[o.k].fase=="datang"?" sedang menuju warung":" menunggu di pangkalan")+". Bisa bawa sampai "+MUAT+" pesanan. <button class='sms-kb' data-a='ss:"+o.id+"'>Antar sendiri saja</button></div>":"";
 return"<div class='sms-row' style='justify-content:flex-start;flex-wrap:wrap'><button class='sms-kb' data-a='tab:pesan'>‹ Kembali</button>"+av(o,34)+"<h2 style='flex:1'>Pesanan "+o.nama+"</h2><span>"+Object.keys(o.minta).map(function(k){var a=o.isi[k]||0,ok=a>=o.minta[k];return"<span class='sms-tag'"+(ok?" style='background:#cdeed9'":"")+">"+(ok?"✔ ":"")+item(k)[2]+" "+a+"/"+o.minta[k]+"</span>"}).join(" ")+"</span><b>Total "+rp(o.barang)+"</b></div>"+kw
 +"<div class='sms-row' style='margin-top:7px'><span>"+KAT.map(function(c,n){return"<button class='sms-tag"+(n==V_.kat?" on":"")+"' data-a='c:"+n+"'>"+c[0]+"</button>"}).join(" ")+"</span><input id='sms-q' placeholder='🔍 Cari barang' value='"+V_.cari.replace(/[^a-z0-9 ]/g,"")+"'></div>"
 +"<div class='sms-cols sms-pk'><div style='flex:3'><div class='sms-grid' id='sms-grid'>"+list.map(function(i){return"<button class='sms-t"+(o.minta[i[0]]&&(o.isi[i[0]]||0)<o.minta[i[0]]?" on":"")+"' data-i='"+i[0]+"'><i>"+IK(i[0])+"</i>"+i[2]+"<small>stok "+(S.inv[i[0]]||0)+"</small></button>"}).join("")+"</div></div>"
 +"<div style='flex:1'><div id='sms-bag'><svg width='190' height='196' viewBox='0 0 190 196'><path d='M62 70 C62 14 128 14 128 70' fill='none' stroke='#7fa7c4' stroke-width='9'/><path d='M26 60 L164 60 L184 186 Q95 204 6 186 Z' fill='#dcecf8' stroke='#7fa7c4' stroke-width='3'/></svg><div class='sms-isi'>"+isi+"</div>"+(next?"<div style='position:absolute;left:0;top:4px;font-size:28px;pointer-events:none'>"+IK(next)+(PC?"🖱️":"👆")+"</div>":"")+"</div><div class='sms-btns'>"+btn(kurang?"Ikat (kurang "+kurang+")":"Ikat plastik","i","g",kurang>0)+"</div></div></div>"}
function isiBag(){var sms=D(),n=0,baris=[],dapat=[];
 function kart(nm,d,st,c,aksi){n++;return"<div class='sms-card' style='border-color:"+c+"'><div class='sms-row'><b>"+"①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳".charAt(n-1)+" "+nm+"</b>"+tag(st,c)+"</div><div class='sms-row'><small>"+d+"</small><b>"+aksi+"</b></div></div>"}
 sms.lap.masuk.forEach(function(x){baris.push([x[3]||0,function(){return kart(x[0],(x[3]||0)+" m · sudah diserahkan","SELESAI",HIJAU,"👜 Kosong")}]);if(x[2]=="sendiri")dapat.push([x[0],x[4]||0])});
 sms.list.forEach(function(o){if(o.st=="bag")baris.push([o.t.d,function(){return kart(o.nama,o.t.d+" m · "+ikon(o),"DIANTAR","#e9a800","<button class='sms-tag' data-a='a:"+o.id+"'>🧭 Arahkan</button>")}]);else if(o.st=="kurir"||o.st=="antri")baris.push([o.t.d,function(){return kart(o.nama,o.t.d+" m · "+ikon(o),"KURIR",MERAH,"−"+rp(o.fee||biayaKurir(o)))}])});
 baris.sort(function(a,b){return a[0]-b[0]});var t=sms.list.filter(function(o){return o.st=="bag"}).length;
 return"<div class='sms-row' style='padding-right:30px'><h2>🛵 Bag Motor · "+t+" terisi</h2><small>Dekat dulu, baru jauh</small></div><div class='sms-cols'><div>"+(baris.map(function(b){return b[1]()}).join("")||"<div class='sms-card'>Bag kosong.</div>")+"</div><div><div class='sms-card'><b>Ongkir yang Anda dapat</b>"+(dapat.map(function(x){return row(x[0],"+"+rp(x[1]),HIJAU)}).join("")||row("Belum ada",rp(0)))+"<small>Antar sendiri: ongkir jadi milik warung.</small></div><div class='sms-btns'>"+btn("◀ Kembali ke pesanan","tab:pesan")+"</div></div></div>"}
var PETA="",petaJadi=false;
function petaGambar(){if(!petaJadi){try{for(var i=0;i<40&&M16.st!==3;i++)mapBuild16(30);if(M16.st===3){petaJadi=true;M16.v.toBlob(function(b){PETA=URL.createObjectURL(b);if(terbuka&&V_.tab=="lacak")gambar()})}}catch(e){console.warn(e)}}return PETA}
function petaSvg(){var semua=tempat(),W=340,H=270,WARNA=["#e8641a","#2563c9","#8e3fb0"],x0=WX,x1=WX,z0=WZ,z1=WZ;
 function muat(x,z){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
 KR.forEach(function(K){if(!K)return;muat(K.m.position.x,K.m.position.z);muatan(K).forEach(function(o){muat(o.t.x,o.t.z)});K.P.slice(K.i).forEach(function(p){muat(p[0],p[1])})});
 /* diperbesar ke area yang sedang dilewati kurir */
 var sx=Math.max(80,(x1-x0)*1.25),sz=Math.max(64,(z1-z0)*1.3),k=Math.min(W/sx,H/sz),cx=(x0+x1)/2,cz=(z0+z1)/2,X=function(x){return(W/2+(x-cx)*k).toFixed(1)},Z=function(z){return(H/2+(z-cz)*k).toFixed(1)};
 var h="<svg width='100%' viewBox='0 0 "+W+" "+H+"' style='display:block'>",img=petaGambar();if(img){var B=M16.B;h+="<image href='"+img+"' x='"+X(B.x0)+"' y='"+Z(B.z0)+"' width='"+((B.x1-B.x0)*k).toFixed(1)+"' height='"+((B.z1-B.z0)*k).toFixed(1)+"' preserveAspectRatio='none'/>"}var label=[[+X(WX),+Z(WZ)]];KR.forEach(function(K){if(K)muatan(K).forEach(function(o){label.push([+X(o.t.x),+Z(o.t.z)])})});
 semua.forEach(function(t){var px=+X(t.x),pz=+Z(t.z);if(px<6||px>W-6||pz<6||pz>H-6||/^Rumah( warga)? \d+$/.test(t.n))return;h+="<circle cx='"+px+"' cy='"+pz+"' r='2.8' fill='#fff' stroke='#0f5f6a' stroke-width='1.2'/>";
  if(px>40&&px<W-40&&label.every(function(q){return Math.abs(q[0]-px)>62||Math.abs(q[1]-pz)>17})){label.push([px,pz]);h+="<text x='"+px+"' y='"+(pz+11)+"' font-size='8.5' font-weight='800' text-anchor='middle' fill='#1d2b3a' stroke='#fff' stroke-width='2.6' paint-order='stroke'>"+(t.n.length>16?t.n.slice(0,15)+"…":t.n)+"</text>"}});
 function teks(x,z,n,c){return"<text x='"+Math.max(34,Math.min(W-34,+X(x)))+"' y='"+(Z(z)-9)+"' font-size='10' font-weight='800' text-anchor='middle' fill='"+c+"' stroke='#fff' stroke-width='3' paint-order='stroke'>"+n+"</text>"}
 KR.forEach(function(K,n){if(!K)return;var m=K.m.position,p=X(m.x)+","+Z(m.z);for(var i=K.i;i<K.P.length;i++)p+=" "+X(K.P[i][0])+","+Z(K.P[i][1]);h+="<polyline points='"+p+"' fill='none' stroke='"+WARNA[n]+"' stroke-width='3' stroke-dasharray='6 4' stroke-linejoin='round'/>";
  muatan(K).forEach(function(o){h+="<circle cx='"+X(o.t.x)+"' cy='"+Z(o.t.z)+"' r='5' fill='#fff' stroke='"+WARNA[n]+"' stroke-width='3'/>"+teks(o.t.x,o.t.z,o.nama,"#1d2b3a")})});
 h+="<rect x='"+(X(WX)-7)+"' y='"+(Z(WZ)-7)+"' width='14' height='14' rx='4' fill='#d2493a' stroke='#fff' stroke-width='2'/>"+teks(WX,WZ,"Warung","#d2493a");
 KR.forEach(function(K,n){if(!K)return;var m=K.m.position;h+="<circle cx='"+X(m.x)+"' cy='"+Z(m.z)+"' r='8' fill='"+WARNA[n]+"' stroke='#fff' stroke-width='2'/><text x='"+X(m.x)+"' y='"+(+Z(m.z)+3.5)+"' font-size='10' font-weight='800' text-anchor='middle' fill='#fff'>"+KURIR[n].charAt(0)+"</text>"});return h+"</svg>"}
function sisaDetik(Kk,sp){var m=Kk.m.position,x=m.x,z=m.z,d=0;for(var i=Kk.i;i<Kk.P.length;i++){d+=Math.hypot(Kk.P[i][0]-x,Kk.P[i][1]-z);x=Kk.P[i][0];z=Kk.P[i][1]}return Math.max(1,Math.round(d/sp))}
function kartuKurir(n){var K=KR[n];if(!K)return"<div class='sms-card'><div class='sms-row'><b>🛵 "+KURIR[n]+"</b>"+tag("SIAGA",HIJAU)+"</div><small>Di pangkalan belakang warung, siap dipanggil</small></div>";
 var st=statusKurir(n),isi=muatan(K),siap=isi.filter(function(o){return o.st=="antri"}).length,belum=isi.filter(function(o){return o.st=="kemas"}).length;
 var ket=K.fase=="tunggu"?(belum?"menunggu "+belum+" plastik diikat":"berangkat "+Math.ceil(Math.max(0,K.w))+" dtk"):K.fase=="antar"?"tiba ±"+sisaDetik(K,9)+" dtk":K.fase=="pulang"?"pulang":K.fase=="serah"?"di tujuan":"bersiap";
 var urut=K.fase=="tunggu"||K.fase=="datang"?isi.slice().sort(function(a,b){return a.t.d-b.t.d}):isi;
 return"<div class='sms-card' style='box-shadow:0 0 0 2px #f2a900 inset'><div class='sms-row'><b>🛵 "+KURIR[n]+"</b><span class='sms-tag'>"+ket+"</span></div><small>"+st[0]+(K.fase!="pulang"?" · bawa "+isi.length+"/"+MUAT+" pesanan":"")+"</small>"
 +urut.map(function(o,i){return"<div class='sms-row' style='margin-top:5px'><div class='sms-row' style='justify-content:flex-start'>"+av(o,26)+"<span><b>"+(i+1)+". "+o.nama+"</b><small>"+o.t.n+" · "+o.t.d+" m</small></span></div>"+(o.st=="kemas"?"<button class='sms-tag' style='background:#fff1cc' data-a='s2:"+o.id+"'>Ambil barang ›</button> <button class='sms-tag' data-a='ss:"+o.id+"'>Antar sendiri</button>":"<span><span class='sms-tag' style='background:#cdeed9'>"+(o.st=="antri"?"siap":"diantar")+"</span>"+(o.st=="antri"?" <button class='sms-tag' data-a='ss:"+o.id+"'>Antar sendiri</button>":"")+"</span>")+"</div>"}).join("")
 +langkah(["Dipanggil","Tunggu","Muat","Jalan","Serah","Pulang"],st[1])
 +"<div class='sms-btns'>"+(K.fase=="tunggu"?btn("Berangkat sekarang","g:"+n,"g",!siap):"")+btn("👁 Lihat di jalan","v:"+n,"o")+"</div></div>"}
function isiLacak(){var sms=D(),antre=sms.list.filter(function(o){return o.mode=="kurir"&&(o.st=="antri"||o.st=="kemas")&&!KR.some(function(K){return K&&K.ids.indexOf(o.id)>=0})});
 return tabs("lacak")+"<div class='sms-row' style='justify-content:flex-start;margin-top:7px'><button class='sms-kb' data-a='tab:pesan'>‹ Kembali</button><b>Posisi kurir</b></div><div class='sms-cols'><div style='flex:1'>"+[0,1,2].map(kartuKurir).join("")+(antre.length?"<small>Antre: "+antre.map(function(o){return o.nama}).join(", ")+"</small>":"")+"</div><div style='flex:1.2'><div id='sms-peta' style='margin-top:8px;background:#4c7f3c;border-radius:16px;overflow:hidden'>"+petaSvg()+"</div><small style='text-align:center'>Peta kampung · garis putus = jalur kurir di jalan raya</small><div class='sms-btns'>"+btn("📍 Daftar tujuan antar","tab:tujuan")+"</div></div></div>"}
function isiLap(){var p=D().lap,sum=function(a){return a.reduce(function(s,x){return s+x[1]},0)},masuk=sum(p.masuk),keluar=sum(p.kurir),net=masuk-keluar;
 return tabs("lap")+"<div class='sms-cols'><div><div class='sms-card'><b>Pemasukan</b>"+p.masuk.map(function(x){return row(x[0]+" · "+(x[2]=="kurir"?"kurir":"antar sendiri"),"+"+rp(x[1]),HIJAU)}).join("")+row("Total pendapatan","+"+rp(masuk),HIJAU)+"</div></div><div><div class='sms-card'><b>Pengeluaran</b>"+(p.kurir.map(function(x){return row("Ongkir kurir "+x[0]+(x[2]?" (diskon "+x[2]+"%)":""),"−"+rp(x[1]),MERAH)}).join("")||row("Belum ada",rp(0)))+"</div><div class='sms-card'>"+row(net<0?"Uang berkurang":"Uang bertambah",rp(Math.abs(net)))+row("Saldo",rp(Math.max(0,S.cash-net)).replace("Rp ","")+" → "+rp(S.cash).replace("Rp ",""))+row("Ditolak · Hangus",p.tolak+" · "+p.hangus)+"</div></div></div>"}
function isiTujuan(){var a=tempat().filter(function(t){return!/^Rumah( warga)? \d+$/.test(t.n)}).map(function(t){var d=Math.round(Math.hypot(t.x-WX,t.z-WZ));return[d,t.n,ongkir(d)]}).sort(function(x,y){return x[0]-y[0]});
 var g={};a.forEach(function(x){(g[x[2]]=g[x[2]]||[]).push(x[1])});
 return"<div class='sms-row' style='padding-right:30px'><h2>📍 Daftar tujuan</h2><small>Rumah warga ikut diacak sesuai jaraknya</small></div>"+Object.keys(g).sort(function(x,y){return x-y}).map(function(f){var b=f/5000;return"<div class='sms-card'><b>"+(b==1?"Sampai 100 m":((b-1)*100+1)+"–"+b*100+" m")+" · ongkir "+rp(+f)+"</b><div>"+g[f].map(function(n){return"<span class='sms-chip'>"+n+"</span>"}).join("")+"</div></div>"}).join("")+"<div class='sms-btns'>"+btn("◀ Kembali","tab:lacak")+"</div>"}
function gambar(){if(!terbuka)return;var sms=D(),y=BD.scrollTop,gr=document.getElementById("sms-grid"),gy=gr?gr.scrollTop:0,h,o;
 if(V_.tab=="kemas"){o=cari(V_.id);if(!o){V_={tab:"pesan"};return gambar()}h=isiKemas(o)}
 else if(V_.tab=="bag")h=isiBag();else if(V_.tab=="lacak")h=isiLacak();else if(V_.tab=="lap")h=isiLap();else if(V_.tab=="tujuan")h=isiTujuan();
 else{var l=sms.list.filter(function(o){return o.st=="baru"||o.st=="kemas"});h=tabs("pesan")+(l.length?"<div style='display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:0 10px'>"+l.map(kartu).join("")+"</div>":"<div class='sms-card sms-kosong'>"+svg(IC.pesan,38)+"<b style='display:block;margin-top:6px;font-size:14px'>Belum ada pesanan baru</b><small>SMS warga masuk antara jam 07.00 dan 17.00.</small></div>")}
 BD.innerHTML=h;var sub=document.getElementById("sms-sub");sub.textContent="Jam "+String(S.h|0).padStart(2,"0")+":"+String((S.h%1*60)|0).padStart(2,"0")+" · antar 07.00–17.00 · Saldo "+rp(S.cash);BD.scrollTop=y;var g2=document.getElementById("sms-grid");if(g2)g2.scrollTop=gy}
function aksi(a){var p=a.split(":"),n=+p[1];
 if(p[0]=="x")return tutup();if(p[0]=="g")return berangkat(n);if(p[0]=="v")return lihat(n);if(p[0]=="s2"){V_={tab:"kemas",id:n,kat:0,cari:""};BD.scrollTop=0;return gambar()}if(p[0]=="b")return belanja();if(p[0]=="tab"){V_={tab:p[1]};BD.scrollTop=0;return gambar()}if(p[0]=="s")return pilih(n,"sendiri");if(p[0]=="k")return pilih(n,"kurir");if(p[0]=="t")return tolak(n);if(p[0]=="a")return arahkan(n);if(p[0]=="ss")return ambilAlih(n);
 if(p[0]=="c"){V_.kat=n;return gambar()}if(p[0]=="m")return keluarkan(V_.id,p[1]);if(p[0]=="i")return ikat(V_.id)}
BX.addEventListener("click",function(e){var b=e.target.closest("button[data-a]");if(b&&!b.disabled)aksi(b.getAttribute("data-a"))});
BD.addEventListener("input",function(e){if(e.target.id!="sms-q")return;V_.cari=e.target.value.toLowerCase();var p=e.target.selectionStart;gambar();var q=document.getElementById("sms-q");q.focus();q.setSelectionRange(p,p)});
/* ketuk = masuk 1, geser ke plastik = masuk 1, klik kanan = keluarkan */
var tarik=null;
BD.addEventListener("pointerdown",function(e){var t=e.target.closest(".sms-t");if(!t||e.button>0)return;tarik={k:t.dataset.i,x:e.clientX,y:e.clientY,g:null}});
window.addEventListener("pointermove",function(e){if(!tarik)return;if(!tarik.g){if(Math.hypot(e.clientX-tarik.x,e.clientY-tarik.y)<10)return;tarik.g=document.createElement("div");tarik.g.className="sms-gh";tarik.g.textContent=IK(tarik.k);document.body.appendChild(tarik.g)}tarik.g.style.left=e.clientX+"px";tarik.g.style.top=e.clientY+"px"},true);
window.addEventListener("pointerup",function(e){if(!tarik)return;var t=tarik;tarik=null;if(t.g){t.g.remove();var b=document.getElementById("sms-bag");if(!b)return;var r=b.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return}masuk(V_.id,t.k)},true);
window.addEventListener("pointercancel",function(){if(tarik){if(tarik.g)tarik.g.remove();tarik=null}},true);
BD.addEventListener("contextmenu",function(e){var t=e.target.closest(".sms-t");if(t){e.preventDefault();keluarkan(V_.id,t.dataset.i)}});
window.addEventListener("keydown",function(e){if(!S.on)return;if(IKUT!=null&&e.key=="Escape"){e.stopPropagation();return berhentiIkut(true)}if(terbuka){if(e.key=="Escape"){if(V_.tab=="kemas"){V_={tab:"pesan"};gambar()}else tutup()}e.stopPropagation()}else if(NT.style.display=="block"){if(e.key=="Enter"){e.preventDefault();buka()}else if(e.key=="Escape")NT.style.display="none"}},true);

/* ---------- kartu di atas permainan ---------- */
function pop(html,detik,jenis){POP.innerHTML=html;POP.style.zoom=Math.max(.85,Math.min(1.15,innerWidth/1100,innerHeight/600));POP.style.display="block";popT=detik;popK=jenis}
function popSerah(o,t){pop("<div class='sms-pc' style='text-align:center;font-weight:800'>“Makasih "+sapa()+", sudah ditunggu dari tadi!” 🤩</div><div style='text-align:center;font-size:30px;font-weight:800;color:#ffd23a;text-shadow:0 2px 6px #000;margin-bottom:8px'>+"+rp(t)+" 💰</div><div class='sms-pc'>"+row("Barang ("+ikon(o)+")",rp(o.barang))+row("Ongkir "+o.t.d+" m",rp(o.ongkir))+row("EXP","+"+expSms(o))+"<div style='border-top:2px solid #e3dccb;margin-top:5px;padding-top:5px'>"+row("<b>Masuk Pendapatan</b>",rp(t),HIJAU)+"</div></div>",5,"serah")}
function popKurir(n,siap){var bayarK=0,ongk=0;siap.forEach(function(o){bayarK+=o.fee||0;ongk+=o.ongkir});
 pop("<div class='sms-pc'><b>🛵 "+KURIR[n]+" berangkat bawa "+siap.length+" pesanan</b>"+siap.map(function(o,i){return"<div class='sms-row' style='justify-content:flex-start;margin-top:5px'>"+av(o,28)+"<span><b>"+(i+1)+". "+o.nama+"</b><div style='color:#5d6b78;font-size:11px'>"+ikon(o)+" · "+o.t.d+" m</div></span></div>"}).join("")
 +"<div style='margin-top:8px;border-top:2px solid #e3dccb;padding-top:5px'>"+row("Ongkir pesanan",rp(ongk))+(ongk>bayarK?row("Diskon langganan","+"+rp(ongk-bayarK),HIJAU):"")+row("Dibayar ke kurir","−"+rp(bayarK),MERAH)+"</div></div>",4.5,"kurir")}

/* ---------- menu Buff & Upgrade milik game ---------- */
css.textContent+=[
"#bx #sms-up .up-wrap{border-radius:22px;overflow:hidden;background:#f4f6f3;box-shadow:0 8px 24px rgba(0,0,0,.35);font-family:'Bricolage Grotesque',system-ui,sans-serif;text-align:left}",
"#bx #sms-up .up-hd{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:7px 14px 0}#bx #sms-up .up-hd b{font-size:15px;color:#1d2b3a!important;-webkit-text-fill-color:#1d2b3a!important}",
"#bx #sms-up .up-tk{display:inline-flex;align-items:center;gap:5px;background:#fff;border-radius:99px;padding:4px 11px;font:800 11px 'Bricolage Grotesque',system-ui;color:#0c6b6b;box-shadow:0 1px 3px rgba(16,40,50,.14)}",
"#bx #sms-up .up-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(172px,1fr));gap:9px;padding:9px 12px 12px}",
"#bx #sms-up .up-c{display:flex;flex-direction:column;gap:8px;background:#fff;border-radius:18px;padding:11px;box-shadow:0 1px 2px rgba(16,40,50,.08),0 4px 14px rgba(16,40,50,.09);color:#1d2b3a}",
"#bx #sms-up .up-top{display:flex;gap:9px;align-items:center}#bx #sms-up .up-ic{flex:none;width:38px;height:38px;border-radius:13px;display:flex;align-items:center;justify-content:center;color:#fff}",
"#bx #sms-up .up-nm{flex:1;min-width:0;font:800 13.5px/1.2 'Bricolage Grotesque',system-ui;color:#1d2b3a}#bx #sms-up .up-nm em{display:block;font:600 10.5px/1.3 'Bricolage Grotesque',system-ui;font-style:normal;color:#6a7882}",
"#bx #sms-up .up-pip{display:flex;gap:2px}#bx #sms-up .up-pip i{flex:1;height:6px;border-radius:9px;background:#e6ebe7}#bx #sms-up .up-pip i.on{background:#22a573}",
"#bx #sms-up .up-ef{display:flex;align-items:center;justify-content:space-between;background:#eaf6f0;border-radius:12px;padding:6px 10px;font:700 10.5px/1.3 'Bricolage Grotesque',system-ui;color:#52636b}#bx #sms-up .up-ef strong{display:block;font-size:15px;color:#10865f}#bx #sms-up .up-ef span:last-child{text-align:right}",
"#bx #sms-up .up-dur{display:flex;align-items:center;justify-content:center;gap:5px;font:800 11.5px 'Bricolage Grotesque',system-ui;color:#8a5a00;background:#fff1cc;border-radius:10px;padding:5px}",
"#bx #sms-up .up-jalan{height:8px;border-radius:9px;background:#f0e6c8;overflow:hidden}#bx #sms-up .up-jalan i{display:block;height:8px;background:#f2a900}",
"#bx #sms-up button.up-btn{width:100%;margin:0!important;min-height:0!important;border:0!important;border-radius:12px!important;padding:10px 4px!important;font:800 12.5px 'Bricolage Grotesque',system-ui!important;cursor:pointer;color:#fff!important;-webkit-text-fill-color:#fff!important;background:linear-gradient(135deg,#27b876,#10865f)!important;box-shadow:0 4px 10px rgba(22,140,95,.3)!important;text-shadow:none!important;opacity:1!important}",
"#bx #sms-up button.up-btn:disabled{background:#e8ece9!important;color:#7b878e!important;-webkit-text-fill-color:#7b878e!important;box-shadow:none!important;cursor:default}",
"html body #pn #bx #sms-up button.up-btn:disabled{background:#e8ece9!important;color:#6f7c83!important;-webkit-text-fill-color:#6f7c83!important;border:0!important;box-shadow:none!important;text-shadow:none!important;opacity:1!important;filter:none!important}",
"@media(max-height:520px){#bx #sms-up .sms-aw{height:8px}#bx #sms-up .up-hd{padding:2px 12px 0}#bx #sms-up .up-hd b{font-size:13px}#bx #sms-up .up-tk{padding:2px 9px}#bx #sms-up .up-grid{gap:7px;padding:5px 8px 8px}#bx #sms-up .up-c{gap:4px;padding:7px;border-radius:14px}#bx #sms-up .up-ic{width:28px;height:28px;border-radius:9px}#bx #sms-up .up-nm{font-size:12px}#bx #sms-up .up-nm em,#bx #sms-up .up-pip{display:none}#bx #sms-up .up-ef{padding:2px 8px;font-size:10px}#bx #sms-up .up-ef strong{display:inline;margin-left:4px;font-size:12px}#bx #sms-up .up-dur{padding:2px;font-size:10.5px}#bx #sms-up .up-jalan,#bx #sms-up .up-jalan i{height:4px}html body #pn #bx #sms-up button.up-btn{padding:6px 2px!important;font-size:11.5px!important}}"
].join("");
var UPSMS=[["sm",IC.hp,"linear-gradient(145deg,#4aa3ff,#2563c9)","Upgrade baru","SMS Ramai","+",10],
 ["rk","<path d='M4 3v18M20 3v18M4 9h16M4 17h16M8 9V5h4v4m1 8v-5h4v5'/>","linear-gradient(145deg,#ffab2e,#e8641a)","Upgrade baru","Borongan","+",10],
 ["o",IC.lacak,"linear-gradient(145deg,#2cc48a,#0c7a78)","Upgrade lama + efek SMS","Diskon kurir SMS","−",5],
 ["tk","<path d='M3 18h18M5 18a7 7 0 0 1 14 0M10 11V7h4v4'/>","linear-gradient(145deg,#b27bff,#7a3fc4)","Bangun lebih banyak sekaligus","Tukang","",1]];
function puncak(k){return k=="tk"?MAXTK:10}
function nilaiUp(u,l){return u[0]=="tk"?(2+l)+" orang":u[5]+l*u[6]+"%"}
var JAM="<circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/>";
function kemajuan(k){return Math.max(0,Math.min(100,100*(1-Math.max(0,S.job[k]-Date.now())/(DUR[lv(k)]*60000))))}
function kartuUp(u){var k=u[0],l=lv(k),j=S.job[k],h,M=puncak(k),sibuk=Object.keys(S.job).length>=maxTukang(),pip="";for(var i=0;i<M;i++)pip+="<i"+(i<l?" class='on'":"")+"></i>";
 h="<div class='up-c'><div class='up-top'><span class='up-ic' style='background:"+u[2]+"'>"+svg(u[1],21)+"</span><div class='up-nm'>"+UP[k][0]+"<em>"+u[3]+"</em></div><span class='sms-tag'>Lv "+l+"/"+M+"</span></div><div class='up-pip'>"+pip+"</div>"
 +"<div class='up-ef'><span>"+u[4]+"<strong>"+nilaiUp(u,l)+"</strong></span>"+(l<M?"<span>Lv "+(l+1)+"<strong>"+nilaiUp(u,l+1)+"</strong></span>":"<span>Level<strong>MAKS</strong></span>")+"</div>";
 if(j)h+="<div class='up-dur'>"+svg(JAM,13)+"<span data-sisa='"+k+"'>Dikerjakan · sisa "+sisa(k)+"</span></div><div class='up-jalan'><i data-bar='"+k+"' style='width:"+kemajuan(k)+"%'></i></div>";
 else if(l<M)h+="<div class='up-dur'>"+svg(JAM,13)+"Lama pengerjaan "+DUR[l]+" menit</div>";
 var t=l>=M?"✔ Level maksimal":j?"🔨 Sedang dikerjakan":sibuk?"Semua tukang sedang sibuk":S.cash<biaya(k)?"Uang kurang "+rp(biaya(k)-S.cash):"Upgrade · "+rp(biaya(k));
 return h+"<button class='up-btn' data-a='u:"+k+"'"+(l>=M||j||sibuk||S.cash<biaya(k)?" disabled style='margin-top:auto!important;background:#e8ece9!important;color:#6f7c83!important;-webkit-text-fill-color:#6f7c83!important;border:0!important;box-shadow:none!important;text-shadow:none!important;opacity:1!important;filter:none!important'":" style='margin-top:auto!important'")+">"+t+"</button></div>"}
function kunciUp(){return UPSMS.map(function(u){var k=u[0];return lv(k)+(S.job[k]?"j":"")+(S.cash>=biaya(k)?"c":"")}).join()+Object.keys(S.job).length+"/"+maxTukang()}
function isiUp(){return"<div class='up-wrap'><div class='sms-aw'></div><div class='up-hd'><b>Upgrade SMS & Tukang</b><span class='up-tk'>👷 Tukang bebas "+Math.max(0,maxTukang()-Object.keys(S.job).length)+"/"+maxTukang()+"</span></div><div class='up-grid'>"+UPSMS.map(kartuUp).join("")+"</div></div>"}
function segarUp(){var u=document.getElementById("sms-up");if(!u||!u.offsetParent)return;if(u._k!=kunciUp()){u._k=kunciUp();u.innerHTML=isiUp();return}
 UPSMS.forEach(function(x){var k=x[0];if(!S.job[k])return;var a=u.querySelector("[data-sisa='"+k+"']"),b=u.querySelector("[data-bar='"+k+"']");if(a)a.textContent="Dikerjakan · sisa "+sisa(k);if(b)b.style.width=kemajuan(k)+"%"})}

setInterval(function(){try{segarUp()}catch(e){}},500);
var panelAsli=panel;
panel=function(t){var r=denganTukang(panelAsli,this,arguments);try{var bx=$("bx");tulisTukang(bx);
 if(t==1){var d=bx.querySelector(".bd10");if(d&&!bx.querySelector("#sms-bf")){var c=function(i,n,v,k,f){var l=lv(k);return"<div class='bc"+(l?" on":"")+"'><i>"+i+"</i><span><b>"+n+"</b><em>"+v+"</em><small>"+UP[k][0]+" Lv "+l+(l<puncak(k)?" · Lv "+(l+1)+": "+f(l+1):" · maksimal")+"</small></span></div>"};
  d.insertAdjacentHTML("afterbegin","<div id='sms-bf'><div class='bh'><b>📱 Buff SMS & Tukang · Permanen</b><small>Dari upgrade warung, tidak ada batas waktu</small></div><div class='bg' style='grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:12px'>"+c("📲","SMS Ramai","+"+bSms()+"%","sm",function(l){return"+"+10*l+"%"})+c("📦","Borongan","+"+bBorong()+"%","rk",function(l){return"+"+10*l+"%"})+c("🛵","Diskon kurir SMS","−"+bKurir()+"%","o",function(l){return"−"+5*l+"%"})+c("👷","Tukang",maxTukang()+" orang","tk",function(l){return(2+l)+" orang"})+"</div></div>")}}
 if(t==8&&!bx.querySelector("#sms-up")){var u=document.createElement("div");u.id="sms-up";u.innerHTML=isiUp();u._k=kunciUp();
  u.addEventListener("click",function(e){var b=e.target.closest("button[data-a]");if(!b||b.disabled)return;buyUp(b.getAttribute("data-a").slice(2));panel(8)});
  bx.insertBefore(u,bx.children[1]||null)}
 }catch(e){console.warn(e)}return r};

/* menu Level & EXP: daftar cara dapat EXP ditulis ulang sesuai hitungan asli game */
function infoEXP(){var bx=$("bx"),h=Array.prototype.find.call(bx.querySelectorAll("h5"),function(e){return/Cara dapat EXP|How to earn EXP/.test(e.textContent)});if(!h||bx.querySelector(".sms-exp"))return;
 var lama=h.nextElementSibling,L=Math.max(1,+S.lvx||1),xc=function(r){return xpCash16(r)};
 var G=[["🏪 Warung dan harian",[["🛒","Melayani pembeli","tiap pembeli yang membayar","+2"],["📱","Antar pesanan SMS","antar sendiri +5, lewat kurir +2","+5"],["👋","Menyapa warga","sekali per orang tiap 90 detik","+2"],["📅","Absen harian","sekali sehari","+15"],["🐟","Dapat ikan","tiap tangkapan","+3"],["🤝","Membantu warga","beli, tukar, antar surat","+8"],["💸","Warga bayar utang","cicil separuh +6","+12"],["🍱","Sumbang bahan MBG","target 30 tercapai +20","+6"],["🏛️","Bayar pajak desa","kalau kena denda +8","+20"],["☕","Ngopi di pangkalan","sekali sehari","+3"],["😴","Tidur di rumah sendiri","sekali sehari","+15"]]],
 ["📜 Misi dan tugas",[["🎯","Misi utama","misi ke-1 +30, ke-2 +35, terus naik 5","30+"],["🔁","Misi berulang, tugas malam, target jual, tugas Lutfan","ikut hadiah uang: Rp 10rb +"+xc(1e4)+", Rp 50rb +"+xc(5e4)+", Rp 200rb +"+xc(2e5),"10–130"],["💎","Misi spesial","biasa 22, ★ 48, ⭐ 90, ditambah bonus kesulitan","22–150"],["🧑‍🍳","Tugas harian warga","20 + 7 × levelmu, sekarang +"+(20+L*7),"+"+(20+L*7)],["🧱","Ronda, danau, mobil cadangan","tiap tugas selesai","12–14"],["🎉","Tugas event","tiap tugas selesai","+20"]]],
 ["🏗️ Upgrade dan bangun",[["🏗️","Upgrade warung, TPS, halte, perlengkapan, tukang","Lv 1–2 +10, lalu naik 5 tiap level","10–50"],["👗","Upgrade Toko Baju","20 + 10 × level","30+"],["🏠","Beli rumah komplek","naik level: 20 + 12 × level","+20"],["🛋️","Interior rumah","10 + 6 × level","16+"],["🏞️","Rumah sendiri","beli lahan +25, mulai +20, jadi +60","20–60"],["🛣️","Bangun jalan atau pagar","naik level: 10 + 5 × level","+15"],["🏘️","Rumah warga dan bundaran","tiap selesai","+20"],["🌳","Pohon, tiang, zebra cross, halte","pohon 3, tiang 4, zebra 4, halte 6","3–6"]]],
 ["⚔️ Lainnya",[["🐉","World Monster dan Arena","sesuai monster, quest, atau lawan","beragam"],["🎄","Misi Natal, Warung Kopi, Angkot, Toko Baju","angkanya tertulis di tiap misi","beragam"]]]];
 var d=document.createElement("div");d.className="sms-exp";d.style.gridColumn="1/-1";
 var ex=d;
 ex.innerHTML="<div class='ca311' style='margin-bottom:6px'><i>📊</i><span>Angka di bawah sama dengan hitungan game<small>Level naik makin berat, dan setelah Lv 10 kebutuhan EXP naik lebih curam</small></span></div>"
  +G.map(function(g){return"<h5>"+g[0]+"</h5><div class='gr311 ga'>"+g[1].map(function(a){return"<div class='ca311'><i>"+a[0]+"</i><span>"+a[1]+"<small>"+a[2]+"</small></span><em>"+a[3]+"</em></div>"}).join("")+"</div>"}).join("");
 h.parentNode.insertBefore(d,h.nextSibling);if(lama&&lama!==d)lama.remove()}
new MutationObserver(function(){try{infoEXP()}catch(e){console.warn("SMS",e)}}).observe($("bx"),{childList:true,subtree:true});

/* peta kurir diperbarui sendiri; ditahan saat tombol sedang ditekan */
var tahan=false;
window.addEventListener("pointerdown",function(){tahan=true},true);["pointerup","pointercancel"].forEach(function(n){window.addEventListener(n,function(){setTimeout(function(){tahan=false},150)},true)});
/* hanya bagian yang berubah yang diganti, tombol tidak ikut dibuat ulang */
function selaraskan(a,b){if(a.nodeType!=b.nodeType||a.nodeName!=b.nodeName)return a.replaceWith(b.cloneNode(true));
 if(a.nodeType==3){if(a.nodeValue!=b.nodeValue)a.nodeValue=b.nodeValue;return}
 if(a.nodeName=="IMG"){if(a.getAttribute("src")!=b.getAttribute("src"))a.setAttribute("src",b.getAttribute("src"));return}
 Array.from(a.attributes).forEach(function(t){if(!b.hasAttribute(t.name))a.removeAttribute(t.name)});Array.from(b.attributes).forEach(function(t){if(a.getAttribute(t.name)!=t.value)a.setAttribute(t.name,t.value)});
 var x=Array.from(a.childNodes),y=Array.from(b.childNodes);for(var i=0;i<y.length;i++){if(x[i])selaraskan(x[i],y[i]);else a.appendChild(y[i].cloneNode(true))}for(var j=y.length;j<x.length;j++)x[j].remove()}
setInterval(function(){try{if(!terbuka||V_.tab!="lacak"||tahan)return;var baru=BD.cloneNode(false);baru.innerHTML=isiLacak();selaraskan(BD,baru)}catch(e){console.warn(e)}},600);
/* ---------- putaran ---------- */
var lalu=0,lambat=0,dtK=0;
function tempatTombol(){var h=$("hp"),r=h&&h.getBoundingClientRect(),pn=$("pn");var tampil=S.on&&S.own&&r&&r.width>0&&pn.style.display!="flex"&&!S.talk;BTN.style.display=tampil?"block":"none";if(!tampil)return;
 BTN.style.left=(r.right+8)+"px";BTN.style.top=r.top+"px";var th=Math.max(40,r.height);BTN.style.width=Math.round(th*.64)+"px";BTN.style.height=th+"px";
 var n=D().list.filter(function(o){return o.st=="baru"||o.st=="kemas"||o.st=="bag"}).length;if(BTN._n!==n){BTN._n=n;BTN.innerHTML=tombolHp(n)}}
function tick(dt){if(!S.on||!S.own)return;jadwal();tugaskan();
 if(!S.pause){for(var n=0;n<3;n++)langkahKurir(n,dtK||dt);if(serah)langkahSerah(serah,dt)}
 var dekat=0;urusNaik();
 D().list.forEach(function(o){if(o.st!="bag")return;var w=AKT[o.id]||penunggu(o);if(!(serah&&serah.b===w)){var d=Math.hypot(pl.position.x-w.position.x,pl.position.z-w.position.z);if(d<3.6&&!dekat)dekat=o.id;if(d<10)hadap(w,pl.position.x,pl.position.z)}});
 srId=dekat;SR.style.display=dekat&&!serah&&!terbuka&&!S.talk?"block":"none";if(dekat){var o=cari(dekat);SR.textContent="🛍️ Serahkan pesanan "+o.nama}}
function putar(ts){requestAnimationFrame(putar);var dt=Math.max(0,Math.min(.05,(ts-lalu)/1000||0));dtK=Math.max(0,Math.min(.2,(ts-lalu)/1000||0));lalu=ts;try{tick(dt);dtK=0;sorot(dt);ikuti();cekBalik();siagaViz();geserNotif();if(terbuka&&$("pn").style.display=="flex")tutup();if(popT>0){popT-=dt;if(popT<=0||terbuka)POP.style.display="none"}tempatTombol();lambat+=dt;if(ntT>0){ntT-=dt;if(ntT<=0)NT.style.display="none"}if(lambat>.4){lambat=0;if(terbuka)skala();}}catch(e){if(!putar.e){putar.e=1;console.error("SMS",e)}}}
new MutationObserver(function(){tempatTombol()}).observe($("pn"),{attributes:true,attributeFilter:["style"]});
requestAnimationFrame(putar);
window.SMS={rute:ruteJalan,tempat:tempat,kam:function(){return KAM},tick:tick,buka:buka,tutup:tutup,buat:function(){var o=buatPesanan();notif(o);segar();return o},data:D,pilih:pilih,masuk:masuk,ikat:ikat,serahkan:serahkan,tolak:tolak,kurir:function(){return KR},berangkat:berangkat,lihat:lihat,tombol:tempatTombol,harga:harga1};
})();
