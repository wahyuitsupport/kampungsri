
/* V312: event kampung otomatis sepanjang tahun. Tema dipilih dari kalender (evAt19), termasuk panggung, umbul-umbul, NPC, misi, kembang api, dan banner halaman depan */
var EV312={on:0,ji:0};
(function(){"use strict";
var A=EV312,SX=116.5,SZ=98;
/* tema: c = warna latar banner, w = warna hias, ani = gerak banner, api = kembang api malam, tenang = hanya banner */
var TM=[
[/Tahun Baru \d|Malam Tahun Baru|Menyambut Tahun Baru/,{k:"tb",c:["#3b1a86","#b0267e"],w:[0xffcf3a,0xe23d7c,0x5b4be0,0x35c7e0],ani:"api",api:1,i:"🎺",it:["Terompet","Trumpet"],aj:["Pesta kembang api tiap malam. Ambil terompet dan rayakan di Lapangan Event.","Fireworks every night. Grab a trumpet and celebrate at the Event Field."],img:1}],
[/^Natal|Hari Natal/,{k:"nt",c:["#1f9a63","#07402c"],w:[0xd8332c,0x1f8a4c,0xffd34d],ani:"salju",i:"🎁",it:["Kado","Gift"],aj:["Pohon dan lampu Natal di seluruh kampung. Temui Om Santa di Taman Bermain untuk hadiah.","Trees and lights all over the village. Meet Santa at the Playground for gifts."],luar:1}],
[/HUT RI/,{k:"ri",c:["#d0202c","#8c0f1d"],w:[0xd8232a,0xffffff],ani:"kertas",api:1,i:"🚩",it:["Bendera kecil","Small flag"],aj:["Semarak kemerdekaan. Kumpulkan bendera dan pasang di Lapangan Event.","Independence spirit. Collect flags and put them up at the Event Field."],img:1}],
[/Imlek/,{k:"im",c:["#c21d1d","#7a0a12"],w:[0xe02b20,0xffc62b],ani:"api",api:1,i:"🏮",it:["Lampion","Lantern"],aj:["Kampung dihias lampion. Kumpulkan lampion untuk panggung.","The village is dressed with lanterns. Collect lanterns for the stage."]}],
[/Idul Fitri/,{k:"if",c:["#0f8a5f","#0a4a5c"],w:[0x2fae6e,0xffd76a,0xffffff],ani:"bintang",api:1,i:"🧺",it:["Ketupat","Ketupat"],aj:["Selamat Idul Fitri, mohon maaf lahir dan batin. Bantu bagikan ketupat ke warga.","Eid Mubarak. Help share ketupat with the villagers."],img:1}],
[/Ramadan/,{k:"rm",c:["#1d4e89","#0c2347"],w:[0x2fae6e,0xffd76a,0x3b7dd8],ani:"bintang",i:"🥤",it:["Takjil","Iftar snack"],aj:["Suasana Ramadan di kampung. Bantu siapkan takjil untuk berbuka bersama.","Ramadan in the village. Help prepare snacks for breaking the fast."]}],
[/Idul Adha/,{k:"ia",c:["#2c7a4b","#5a3d1c"],w:[0x2fae6e,0xf0e0b0],ani:"bintang",i:"📦",it:["Bungkusan daging","Meat parcel"],aj:["Selamat Idul Adha. Bantu bagikan bungkusan ke warga.","Happy Eid al-Adha. Help share parcels with the villagers."]}],
[/Nyepi|Wafat Yesus|Jumat Agung/,{k:"tn",c:["#33415e","#1a2236"],w:[],ani:"bintang",tenang:1}],
[/Paskah/,{k:"ps",c:["#f08fb0","#7f6fd6"],w:[0xf7a6c4,0xa8e0a0,0xffe58a,0x9fc4ff],ani:"kertas",i:"🥚",it:["Telur hias","Painted egg"],aj:["Cari telur hias yang tersebar di kampung.","Find the painted eggs around the village."]}],
[/Waisak/,{k:"ws",c:["#e0913a","#7b3f98"],w:[0xffd76a,0xf0a0c0,0xffffff],ani:"lentera",i:"🌸",it:["Teratai","Lotus"],aj:["Malam lentera yang teduh di Lapangan Event.","A calm lantern night at the Event Field."]}],
[/Muharram|Maulid|Isra|Santri|Kenaikan/,{k:"ag",c:["#157a6e","#123a5c"],w:[0x2fae6e,0xffd76a,0xffffff],ani:"bintang",i:"🎁",it:["Bingkisan","Gift parcel"],aj:["Kampung berkumpul bersama. Bantu bagikan bingkisan.","The village gathers together. Help share gift parcels."]}],
[/Kartini|Batik/,{k:"bt",c:["#8a4b1f","#4a2412"],w:[0xc98a3a,0x6b3a1c,0xf0e0b0],ani:"kertas",i:"🧣",it:["Kain batik","Batik cloth"],aj:["Hari berbusana daerah. Kumpulkan kain batik untuk pameran.","Traditional dress day. Collect batik cloth for the show."]}],
[/Hari Ibu/,{k:"ib",c:["#e5568c","#8d2b7a"],w:[0xf78fb3,0xffffff,0xffd76a],ani:"kertas",i:"💐",it:["Bunga","Flowers"],aj:["Kumpulkan bunga untuk Bu Sri dan semua ibu di kampung.","Collect flowers for Bu Sri and every mother in the village."],img:1}],
[/Guru|Pendidikan/,{k:"gr",c:["#2f7fd6","#1b3f8f"],w:[0x3b8fe0,0xffd34d,0xffffff],ani:"kertas",i:"📚",it:["Buku","Book"],aj:["Terima kasih untuk guru. Kumpulkan buku untuk sekolah.","Thank you, teachers. Collect books for the school."]}],
[/Anak Nasional/,{k:"an",c:["#ff8a3c","#e0457b"],w:[0xff6a6a,0x5ec8ff,0xffe14d,0x7ee08a],ani:"kertas",i:"🎈",it:["Balon","Balloon"],aj:["Hari bermain untuk anak kampung. Kumpulkan balon.","A day of play for the kids. Collect balloons."],img:1}],
[/Buruh/,{k:"br",c:["#d0562c","#7a2416"],w:[0xe0562c,0xffd34d],ani:"kertas",i:"🧰",it:["Kotak alat","Toolbox"],aj:["Terima kasih untuk semua pekerja. Bantu kumpulkan kotak alat.","Thank you to all workers. Help collect toolboxes."]}],
[/Pancasila|Pemuda|Pahlawan|Kebangkitan/,{k:"ns",c:["#c22a2f","#5a1530"],w:[0xd8232a,0xffffff,0xffd34d],ani:"kertas",i:"🚩",it:["Bendera kecil","Small flag"],aj:["Hari bersejarah. Kumpulkan bendera untuk upacara kampung.","A historic day. Collect flags for the village ceremony."]}],
[/Pasar Malam|Akhir Pekan|Weekend/,{k:"pm",c:["#7a2bbf","#d8562c"],w:[0xff6a3c,0xffd34d,0x9b5bff,0x35c7e0],ani:"kertas",i:"🎫",it:["Tiket","Ticket"],aj:["Akhir pekan ramai di Lapangan Event. Kumpulkan tiket dan tukar hadiah.","A lively weekend at the Event Field. Collect tickets for a prize."],img:1}]];
A.tema=function(t){for(var i=0;i<TM.length;i++)if(TM[i][0].test(t))return TM[i][1];return TM[TM.length-1][1]};
/* akhir pekan tanpa hari besar: Pasar Malam Kampung, jadi selalu ada event tiap minggu */
var ea=evAt19;evAt19=function(n){var R=ea.apply(this,arguments);try{var h=n.getDay();if(!R.length&&(h===6||h===0))R.push({e:"🎪",t:t16("Akhir Pekan Ceria","Cheerful Weekend"),d:t16("Akhir pekan ramai di Lapangan Event.","A lively weekend at the Event Field."),p:4,pm:1})}catch(e){}return R};
A.kini=function(){var n=null;try{n=evNow19()}catch(e){}if(n)return n;try{var x=evNext19(2);if(x)return{e:x.e,t:x.t,d:"",k:x.k,id:x.t}}catch(e){}return null};
/* tanggal terakhir event yang sama, untuk label banner */
A.sampai=function(t){try{var n=new Date(),k=0;for(;k<32;k++){var d=new Date(n.getFullYear(),n.getMonth(),n.getDate()+k+1,12);var K=A.tema(t).k;if(!evAt19(d).some(function(e){return e.t===t||K=="tb"&&A.tema(e.t).k===K}))break}var u=new Date(n.getFullYear(),n.getMonth(),n.getDate()+k);return u.toLocaleDateString(t16("id-ID","en-GB"),{day:"numeric",month:"short"})}catch(e){return""}};
/* ---------- dunia ---------- */
var G=null,TK=[],KS=null,tw=0,NL=[];
var TITIK=[[-24,-2.9],[-9.3,22],[9.4,40],[38,-2.9],[62,11],[-40,10.8],[9.4,-24],[92,-2.9],[104,-3],[22,58.8]];
function tulis(teks,sub,T){var c=document.createElement("canvas");c.width=1024;c.height=256;var x=c.getContext("2d"),g=x.createLinearGradient(0,0,1024,256);g.addColorStop(0,T.c[0]);g.addColorStop(1,T.c[1]);x.fillStyle=g;x.fillRect(0,0,1024,256);x.strokeStyle="rgba(255,255,255,.8)";x.lineWidth=8;x.strokeRect(12,12,1000,232);x.textAlign="center";x.textBaseline="middle";x.fillStyle="#fff";var f=104;do{x.font="900 "+f+"px KbsTeks,system-ui,Arial,sans-serif";f-=4}while(x.measureText(teks).width>930&&f>30);x.shadowColor="rgba(0,0,0,.45)";x.shadowOffsetY=6;x.fillText(teks,512,108);x.shadowOffsetY=0;x.shadowColor="transparent";x.font="700 44px KbsTeks,system-ui,Arial,sans-serif";x.fillStyle="#ffe7a3";x.fillText(sub,512,200);var t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function bangun(E,T){G=new THREE.Group();var K=V307.rakit(),w=T.w,i,x;
 /* panggung */
 K.kotak(7,.6,4,0x8a5a34,SX,.3,SZ);K.kotak(7.2,.1,4.2,0xb98552,SX,.64,SZ);for(i=0;i<9;i++)K.kotak(.05,.02,4.1,0x8f6236,SX-3.2+i*.8,.7,SZ);
 K.kotak(1.8,.2,.5,0x9a6a3c,SX,.1,SZ-2.75);K.kotak(1.8,.4,.5,0x9a6a3c,SX,.2,SZ-2.3);
 [[-3.4,-1.9],[3.4,-1.9],[-3.4,1.9],[3.4,1.9]].forEach(function(q){K.kotak(.16,3.6,.16,0x5a5f66,SX+q[0],2.4,SZ+q[1])});
 for(i=0;i<8;i++)K.kotak(.92,.08,4.5,w[i%w.length],SX-3.22+i*.92,4.24,SZ);K.kotak(7.4,.3,.08,w[0],SX,4.1,SZ-2.24);
 [-1,1].forEach(function(s){K.kotak(.75,1.5,.6,0x24272b,SX+s*4.3,.75,SZ-1.4);K.tabung(.2,.2,.05,14,0x565c63,SX+s*4.3,1.05,SZ-1.72,Math.PI/2);K.tabung(.26,.26,.05,14,0x565c63,SX+s*4.3,.5,SZ-1.72,Math.PI/2)});
 K.tabung(.03,.03,1.25,8,0x9aa1a6,SX+.9,1.3,SZ-1);K.tabung(.07,.05,.16,10,0x24272b,SX+.9,1.98,SZ-1);
 /* meja panitia */
 K.kotak(1.9,.08,.8,0xf3efe4,SX-5.6,.86,SZ-3.4);K.kotak(1.9,.75,.06,w[0],SX-5.6,.46,SZ-3.78);
 /* bendera segitiga di tali */
 var B=[];function tali(ax,ay,az,bx,by,bz,n){for(var i=0;i<n;i++){var u=(i+.5)/n,s=Math.sin(u*Math.PI)*.55;B.push([ax+(bx-ax)*u,ay+(by-ay)*u-s,az+(bz-az)*u,Math.atan2(bx-ax,bz-az),w[i%w.length]])}}
 var tg=[[SX-7.5,SZ-7],[SX+7.5,SZ-7]];tg.forEach(function(q){K.tabung(.06,.08,4.2,8,0x8a8f95,q[0],2.1,q[1]);cols.push(q.c={x:q[0],z:q[1],r:.15});});
 tali(SX-3.4,4.3,SZ-2.2,tg[0][0],4.1,tg[0][1],9);tali(SX+3.4,4.3,SZ-2.2,tg[1][0],4.1,tg[1][1],9);tali(tg[0][0],4.1,tg[0][1],tg[1][0],4.1,tg[1][1],16);
 /* umbul-umbul di tepi jalan utama */
 var U=[];TITIK.forEach(function(q){if(!V311.terbuka(q[0],q[1],.25)||V311.MASUK.some(function(r){return q[0]>r[0]&&q[0]<r[2]&&q[1]>r[1]&&q[1]<r[3]}))return;U.push(q);K.tabung(.035,.045,3.7,8,0xd9d2c0,q[0],1.85,q[1]);K.kotak(.26,.12,.26,0xa9aba6,q[0],.05,q[1])});
 var P=[],C=[],I=[],cl=new THREE.Color();function seg(p,h){var k=P.length/3;cl.set(h);p.forEach(function(v){P.push(v[0],v[1],v[2]);C.push(cl.r,cl.g,cl.b)});for(var j=1;j<p.length-1;j++)I.push(k,k+j,k+j+1)}
 B.forEach(function(b){var sx=Math.sin(b[3])*.2,sz=Math.cos(b[3])*.2;seg([[b[0]-sx,b[1],b[2]-sz],[b[0]+sx,b[1],b[2]+sz],[b[0],b[1]-.48,b[2]]],b[4])});
 U.forEach(function(q,n){for(var j=0;j<6;j++){var y1=3.65-j*.42,y0=y1-.42,a=.62-j*.085,b=.62-(j+1)*.085;seg([[q[0],y0,q[1]],[q[0]+b,y0-.05,q[1]],[q[0]+a,y1-.05,q[1]],[q[0],y1,q[1]]],w[(n+j)%w.length])}});
 var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setAttribute("color",new THREE.Float32BufferAttribute(C,3));g.setIndex(I);G.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));
 var m=K.jadi();m.castShadow=m.receiveShadow=true;G.add(m);
 var bn=new THREE.Mesh(new THREE.PlaneGeometry(6.4,1.6),new THREE.MeshBasicMaterial({map:tulis(E.t,t16("Lapangan Event Kampung","Village Event Field"),T),side:THREE.DoubleSide}));bn.position.set(SX,2.75,SZ+1.78);bn.rotation.y=Math.PI;G.add(bn);
 /* bohlam gantung */
 var L=[];for(i=0;i<16;i++)L.push([SX-3.5+i*.466,3.86+(i%2)*.06,SZ-2.3]);var LG=new THREE.BufferGeometry(),lp=[],li=[],lc=[];L.forEach(function(q,n){var b=new THREE.SphereGeometry(.075,7,5),p=b.attributes.position,k=lp.length/3;cl.set(w[n%w.length]).lerp(new THREE.Color(0xffffff),.35);for(var j=0;j<p.count;j++){lp.push(p.getX(j)+q[0],p.getY(j)+q[1],p.getZ(j)+q[2]);lc.push(cl.r,cl.g,cl.b)}for(j=0;j<b.index.count;j++)li.push(k+b.index.array[j])});LG.setAttribute("position",new THREE.Float32BufferAttribute(lp,3));LG.setAttribute("color",new THREE.Float32BufferAttribute(lc,3));LG.setIndex(li);G.add(new THREE.Mesh(LG,new THREE.MeshBasicMaterial({vertexColors:true})));
 if(typeof LGT10!="undefined"&&LGT10){A.gl=new THREE.MeshBasicMaterial({map:LGT10,color:0xffd9a0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});[[SX,.74,SZ,8],[SX,.1,SZ-5,14],[SX-5.6,.1,SZ-4.4,7]].forEach(function(q){var p=new THREE.Mesh(new THREE.PlaneGeometry(q[3],q[3]),A.gl);p.rotation.x=-Math.PI/2;p.position.set(q[0],q[1],q[2]);p.renderOrder=3;G.add(p)})}
 sc.add(G);A.rc=[[SX-3.6,SZ-2.1,SX+3.6,SZ+2.1,.7],[SX-6.6,SZ-3.85,SX-4.6,SZ-2.95,1]];A.rc.forEach(function(r){RC.push(r)});A.tg=tg;GRN=-1;
 A.poi=["Lapangan Event","🎪",SX,SZ-6];try{EN19["Lapangan Event"]="Event Field";POI16.push(A.poi);if(M16.st==3)M16.st=0}catch(e){}
 if(!A.np){A.np=V306.orang("panitia",t16("Kak Tari · Panitia Event","Kak Tari · Event Crew"),"ibu",SX-5.6,SZ-2.4,Math.PI,6,24,panitia)}A.np.g.visible=true;tiketPasang()}
function bongkar(){if(!G)return;sc.remove(G);G=null;A.rc.forEach(function(r){var i=RC.indexOf(r);if(i>=0)RC.splice(i,1)});A.tg.forEach(function(q){var i=cols.indexOf(q.c);if(i>=0)cols.splice(i,1)});var p=POI16.indexOf(A.poi);if(p>=0)POI16.splice(p,1);tiketLepas();if(A.np){A.np.g.visible=false;A.np.h0=25;A.np.h1=26}GRN=-1}
/* ---------- misi harian: kumpulkan 5 benda event ---------- */
var CL=[[-27,-1.2],[20,8.6],[-8.6,33],[36,66],[52,-1.2],[88,9.6],[-46,-1.2],[8.6,52],[104,64],[74,-1.2]];
function D(){var d=V306.d();if(!d.ev)d.ev={d:0,k:"",on:0,L:[],n:0};return d.ev}
function tutup(){S.talk=0;document.body.classList.remove("talk")}
function lima(){var s=S.day%CL.length,o=[];for(var i=0;i<5;i++)o.push(CL[(s+i*3)%CL.length]);return o}
function spr(e){var c=document.createElement("canvas");c.width=c.height=96;var x=c.getContext("2d");x.fillStyle="rgba(255,255,255,.92)";x.beginPath();x.arc(48,48,44,0,7);x.fill();x.lineWidth=6;x.strokeStyle="#ffb52e";x.stroke();x.font="54px system-ui,'Segoe UI Emoji','Noto Color Emoji',sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(e,48,52);var s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(.85,.85,1);return s}
function tiketLepas(){TK.forEach(function(t){sc.remove(t.s)});TK=[]}
function tiketPasang(){tiketLepas();var d=D();if(!d.on||!A.T||!A.T.i)return;lima().forEach(function(q,i){if(d.L.indexOf(i)>=0)return;var s=spr(A.T.i),y=1.35;s.position.set(q[0],y,q[1]);sc.add(s);TK.push({s:s,i:i,x:q[0],z:q[1]})})}
function panitia(){var d=D(),T=A.T,E=A.E,b=[],tx;if(!T)return;var nm=t16(T.it[0],T.it[1]),hd=40000+Math.min(40,(S.lvx||1))*500;
 if(d.d===S.day)tx=t16("Hadiah hari ini sudah kamu ambil. Besok ada lagi, datang ya!","You already took today's prize. Come back tomorrow!");
 else if(d.on&&d.L.length>=5){tx=t16("Lengkap! Panggung jadi makin meriah. Ini hadiahmu.","Complete! The stage looks even better. Here is your prize.");b.push({l:"🎁 "+t16("Ambil hadiah ","Take prize ")+rp(hd),f:function(){S.cash+=hd;d.d=S.day;d.on=0;d.L=[];d.n=(d.n||0)+1;try{addXp16(20,E.t,"event")}catch(e){}hud();simpan();tiketLepas();toast("🎁 +"+rp(hd)+" · +20 EXP",2600);if(T.api)A.pesta=6;tutup()}})}
 else if(d.on)tx=nm+" "+d.L.length+"/5. "+t16("Ikuti tanda bulat yang melayang di tepi jalan, lalu kembali ke sini.","Look for the floating round signs along the road, then come back here.");
 else{tx=E.t+"! "+t16(T.aj[0],T.aj[1]);b.push({l:T.i+" "+t16("Ikut kumpulkan 5 ","Collect 5 ")+nm,s:rp(hd)+" · 20 EXP",f:function(){d.on=1;d.L=[];simpan();tiketPasang();toast(T.i+" "+t16("Cari 5 ","Find 5 ")+nm+t16(" di tepi jalan kampung"," along the village roads"),3200);tutup()}})}
 b.push({l:t16("Pamit dulu","Goodbye"),f:tutup});say("Kak Tari · "+t16("Panitia Event","Event Crew"),tx,b)}
/* ---------- kembang api ---------- */
var FN=420,FP=null,FV=[],fi=0,ft=1;
function bulat(){var c=document.createElement('canvas');c.width=c.height=32;var x=c.getContext('2d'),g=x.createRadialGradient(16,16,1,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.35,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)}
function apiInit(){var g=new THREE.BufferGeometry(),p=new Float32Array(FN*3).fill(-999),c=new Float32Array(FN*3);g.setAttribute("position",new THREE.BufferAttribute(p,3));g.setAttribute("color",new THREE.BufferAttribute(c,3));for(var i=0;i<FN;i++)FV.push({l:0});FP=new THREE.Points(g,new THREE.PointsMaterial({size:.8,map:bulat(),vertexColors:true,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));FP.frustumCulled=false;FP.visible=false;sc.add(FP)}
function ledak(x,y,z,h){var cl=new THREE.Color(h),n=70,s=5+Math.random()*3.5;for(var i=0;i<n;i++){var u=Math.random()*2-1,a=Math.random()*6.283,r=Math.sqrt(1-u*u),v=s*(.75+Math.random()*.3),q=FV[fi];q.x=x;q.y=y;q.z=z;q.vx=r*Math.cos(a)*v;q.vy=u*v;q.vz=r*Math.sin(a)*v;q.l=q.m=1.5+Math.random()*.7;q.r=cl.r;q.g=cl.g;q.b=cl.b;fi=(fi+1)%FN}}
function api(dt){var malam=S.h>=19||S.h<.8,mau=A.T&&A.T.api&&!A.E.k&&malam&&S.w!="hujan"||A.pesta>0;if(!FP){if(!mau)return;apiInit()}if(A.pesta>0)A.pesta-=dt;
 if(mau){ft-=dt;if(ft<=0){var ramai=A.pesta>0||S.h>23.7||S.h<.3;ft=ramai?.35:1.6+Math.random()*2.6;var p=pl.position,dekat=Math.hypot(p.x-SX,p.z-SZ)<70,a=Math.random()*6.283,r=24+Math.random()*22,X=dekat?SX+(Math.random()-.5)*26:p.x+Math.cos(a)*r,Z=dekat?SZ+8+Math.random()*14:p.z+Math.sin(a)*r;ledak(X,17+Math.random()*9,Z,A.T&&A.T.w.length?A.T.w[Math.random()*A.T.w.length|0]:0xffcf3a)}}
 var P=FP.geometry.attributes.position.array,C=FP.geometry.attributes.color.array,n=0;for(var i=0;i<FN;i++){var q=FV[i];if(!(q.l>0)){if(P[i*3+1]>-900)P[i*3+1]=-999;continue}n++;q.l-=dt;q.vy-=3.2*dt;var k=1-.9*dt;q.vx*=k;q.vy*=k;q.vz*=k;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;var f=Math.max(0,q.l/q.m);f=f*(Math.random()<.12?.4:1);P[i*3]=q.x;P[i*3+1]=q.l>0?q.y:-999;P[i*3+2]=q.z;C[i*3]=q.r*f;C[i*3+1]=q.g*f;C[i*3+2]=q.b*f}FP.visible=n>0;if(n){FP.geometry.attributes.position.needsUpdate=true;FP.geometry.attributes.color.needsUpdate=true}}
/* hitung mundur malam tahun baru: memakai jam HP atau PC pemain */
var hm=null,hx=-1;function mundur(){var n=new Date();if(!(n.getMonth()==11&&n.getDate()==31&&n.getHours()==23&&n.getMinutes()==59&&n.getSeconds()>=50)){if(hm&&!(n.getMonth()==0&&n.getDate()==1&&n.getMinutes()==0&&n.getSeconds()<8)){hm.remove();hm=null}if(n.getMonth()==0&&n.getDate()==1&&n.getHours()==0&&n.getMinutes()==0&&hx!=0&&n.getSeconds()<8){hx=0;teks(t16("Selamat Tahun Baru ","Happy New Year ")+n.getFullYear()+"!");A.pesta=45;var d=D();if(d.y!==n.getFullYear()){d.y=n.getFullYear();S.cash+=100000;hud();simpan();toast("🎆 "+t16("Hadiah tahun baru ","New year gift ")+rp(100000),4000)}}return}var s=60-n.getSeconds();if(s!==hx){hx=s;teks(s)}}
function teks(t){if(!hm){hm=document.createElement("div");hm.style.cssText="position:fixed;left:50%;top:32%;transform:translate(-50%,-50%);z-index:70;font:900 min(18vw,150px)/1 KbsTeks,system-ui,sans-serif;color:#ffe27a;text-align:center;text-shadow:0 6px 0 #8a2b6a,0 14px 30px rgba(0,0,0,.6);pointer-events:none;width:96vw";document.body.appendChild(hm)}hm.style.fontSize=String(t).length>3?"min(9vw,78px)":"";hm.textContent=t}
/* ---------- tiap frame ---------- */
function atur(){var E=A.kini(),T=E&&A.tema(E.t),mau=!!(T&&!T.tenang&&!T.luar),k=E?E.t+(mau?1:0):"";if(k===A.key)return;A.key=k;bongkar();A.E=E;A.T=T;if(mau){if(A.np){A.np.h0=6;A.np.h1=24}var d=D();if(d.k!==T.k){d.k=T.k;d.on=0;d.L=[]}bangun(E,T);setTimeout(function(){if(S.on)toast(E.e+" "+E.t+" · "+t16("panggung di Lapangan Event, komplek","stage at the Event Field, housing complex"),5200)},6500)}}
var t0=2,cd=cdTick12;cdTick12=function(dt,ts){var r=cd.apply(this,arguments);if(!S.on||!V311.siap||!DPA297.ok||!V306.orang||document.body.classList.contains("bertamu"))return r;
 t0-=dt;if(t0<=0){t0=.5;tw+=.5;try{if(!A.key||tw>20){tw=0;atur()}}catch(e){errOnce("ev312",e);A.key=A.key||"x"}try{mundur()}catch(e){}if(A.gl)A.gl.opacity=isNight()||S.h<5.5?.5:0;if(G){var sb17=!!(window.WM&&WM.v38&&WM.v38.SV.war.length);G.visible=!sb17;if(sb17!==!!A.sb17){A.sb17=sb17;var gs17=sb17?5000:-5000;(A.rc||[]).forEach(function(r){r[0]+=gs17;r[2]+=gs17});(A.tg||[]).forEach(function(q){if(q.c)q.c.x+=gs17});GRN=-1}}
  var d=G&&V306.d().ev;if(d&&d.on&&d.hr!==S.day){d.hr=S.day;d.L=[];tiketPasang()}}
 var p=pl.position,n=performance.now()/500;for(var i=TK.length-1;i>=0;i--){var t=TK[i];t.s.position.y=1.35+Math.sin(n+i)*.12;if(Math.hypot(p.x-t.x,p.z-t.z)<2.1){sc.remove(t.s);TK.splice(i,1);var e=D();e.L.push(t.i);simpan();toast(A.T.i+" "+t16(A.T.it[0],A.T.it[1])+" "+e.L.length+"/5"+(e.L.length>=5?" · "+t16("kembali ke Kak Tari","return to Kak Tari"):""),2200)}}
 try{api(Math.min(dt,.05))}catch(e){errOnce("api312",e)}return r};
A.atur=atur;A.titik=TITIK;A.CL=CL;
})();
