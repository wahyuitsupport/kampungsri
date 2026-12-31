
/* ===== LALU LINTAS: angkot selalu di jalan, tidak saling kunci, info macet hanya untuk antrean nyata ===== */
var LLN302={kunci:0};
(function(){
function kini(){return S.day*24+S.h}
function jarakPl(a){return Math.hypot(pl.position.x-a.x,pl.position.z-a.z)}
/* 1. "jalur alternatif" lama (memotong lewat halaman dan warung) dimatikan langsung di abMkDet278; pindah posisi abSkip272 hanya bila jauh dari pemain. */
/* 2. angkot B/C yang berhenti tetap dihitung kendaraan (dulu dianggap pejalan kaki, sehingga kendaraan lain menunggu di zebra) */
var bp=blk12prep;blk12prep=function(){var r=bp.apply(this,arguments);for(var i=0;i<BL12.length;i++){var b=BL12[i];if(!b.v&&(AB266.V.indexOf(b.o)>=0||AC266.V.indexOf(b.o)>=0))b.v=1}
 try{if(SY10.on&&SY10.g&&SY10.g.visible&&!BL12.some(function(b){return b.o===SY10}))BL12.push({x:SY10.g.position.x,z:SY10.g.position.z,r:.8,v:1,o:SY10})}catch(e){}return r};
/* 3. motor warga hanya menyalip di jalan lurus dan lajur lawan kosong */
function lurus(x,z){return Math.abs(z-4)<4&&Math.abs(x)>14&&x<92&&x>-97||Math.abs(x)<4&&z>16&&z<86}
LLN302.pelan=function(o){return pelan(o)};LLN302.boleh=function(o,x,z,ry){if(!lurus(x,z))return false;var fx=Math.sin(ry),fz=Math.cos(ry);return !BL12.some(function(b){if(b.o===o)return false;var rx=b.x-x,rz=b.z-z,f=rx*fx+rz*fz,l=rx*fz-rz*fx;return f>-7&&f<50&&l<-1.2&&l>-4.8})};
var ea=eaAvoid19;eaAvoid19=function(v,dt){var g=v.g,p=g.position;if(v.ov){if(!lurus(p.x,p.z))v.ov=0}else if((v.bw||0)>4.4&&!LLN302.boleh(v,p.x,p.z,g.rotation.y))v.bw=4.3;return ea.apply(this,arguments)};
/* angkot B/C: menyalip tukang sayur, sepeda, dan becak lewat sisi tengah jalan (dulu tidak bisa menyalip) */
function pelan(o){return o===SY10||VEH.indexOf(o)>=0||(o&&o.g&&o.g._spd)}
var ba=blkAhead12;blkAhead12=function(x,z,ry,L,Wd,self){if(self&&self.lb302&&Math.abs(self.lo)>.4&&x===self.x&&z===self.z){x+=Math.cos(ry)*self.lo;z-=Math.sin(ry)*self.lo}return ba.call(this,x,z,ry,L,Wd,self)};
function salip(dt){[AB266,AC266].forEach(function(A){A.V.forEach(function(a){if(!a.on||!a.g.visible){a.lo=0;a.lb302=0;return}
 var fx=Math.sin(a.ry),fz=Math.cos(a.ry),ln=lurus(a.x,a.z)&&(Math.abs(fx)>.97||Math.abs(fz)>.97),T=a.sl302;
 if(T){var g=T.g,f=(g.position.x-a.x)*fx+(g.position.z-a.z)*fz;if(!g.visible||f<-5.5||f>16||!ln||a.mode!=0){a.sl302=null;a.st302=0}}
 else if(ln&&a.mode==0){var b=null;BL12.forEach(function(q){if(q.o===a||!pelan(q.o))return;var rx=q.x-a.x,rz=q.z-a.z,f=rx*fx+rz*fz;if(f>1&&f<11&&Math.abs(rx*fz-rz*fx)<1.6)b=q.o});a.st302=b?(a.st302||0)+dt:0;if(b&&a.st302>1.2&&LLN302.boleh(a,a.x,a.z,a.ry))a.sl302=b}
 var tg=a.sl302?-3.1:0;a.lo=(a.lo||0)+(tg-(a.lo||0))*Math.min(1,dt*1.7);if(!tg&&Math.abs(a.lo)<.04)a.lo=0;a.lb302=1;if(a.lo){a.g.position.x=a.x+Math.cos(a.ry)*a.lo;a.g.position.z=a.z-Math.sin(a.ry)*a.lo}})})}
var cd=cdTick12;cdTick12=function(dt,ts){var r=cd.apply(this,arguments);try{if(S.on)salip(dt)}catch(e){errOnce("salip302",e)}return r};
/* 4. dua kendaraan atau lebih yang saling menunggu: satu dipersilakan jalan dulu */
function semua(){var L=[];function t(o,k){if(o&&o.g&&o.g.visible&&o.g.parent)L.push({o:o,k:k,x:o.g.position.x,z:o.g.position.z,ry:o.g.rotation.y})}
 AK12.forEach(function(a){if(a.on)t(a,"a")});AB266.V.forEach(function(a){if(a.on)t(a,"a")});AC266.V.forEach(function(a){if(a.on)t(a,"a")});EA.V.forEach(function(v){if(v.act)t(v,"e")});VH.L.forEach(function(v){if(v.st!="P"&&v.st!="A")t(v,"v")});return L}
function berhenti(o){return o.mode==1||o.mode==2||o.hold>0||o.sv}
function tunggu(o){return o.lm&&performance.now()-o.lm<3000}
var TT=0,D=new WeakMap();
function pantau(dt){TT+=dt;if(TT<.5)return;var st=TT;TT=0;var L=semua(),m=new Map();
 L.forEach(function(v){var q=D.get(v.o);if(!q)D.set(v.o,q={x:v.x,z:v.z,t:0});if(Math.hypot(v.x-q.x,v.z-q.z)>.35||berhenti(v.o)||tunggu(v.o)||sibuk282()){q.x=v.x;q.z=v.z;q.t=0}else q.t+=st;v.t=q.t;v.o.dm302=q.t});
 L.forEach(function(v){if(v.t<3)return;var fx=Math.sin(v.ry),fz=Math.cos(v.ry),b=null,bf=10;L.forEach(function(w){if(w===v)return;var rx=w.x-v.x,rz=w.z-v.z,f=rx*fx+rz*fz,l=Math.abs(rx*fz-rz*fx);if(f>-.8&&f<bf&&l<2.4){b=w;bf=f}});m.set(v,b)});
 L.forEach(function(v){if(v.t<4)return;var w=v,C=[v],i;for(i=0;i<8;i++){w=m.get(w);if(!w||w.t<3)return;if(w===v)break;if(C.indexOf(w)>=0)return;C.push(w)}if(w!==v)return;
  var p=C.reduce(function(a,b){return b.t>a.t+.4||(Math.abs(b.t-a.t)<=.4&&b.o.g.id<a.o.g.id)?b:a});if(p.o.lw302>performance.now())return;p.o.vhI=kini()+4.5/90;p.o.lw302=performance.now()+4500;if(AK12.indexOf(p.o)>=0)p.o.gh=4;p.o.bw=Math.max(p.o.bw||0,p.k=="a"?14.5:0);LLN302.kunci++})}
/* 5. info macet: minimal 3 kendaraan antre 12 detik, atau 2 kendaraan 30 detik. Lampu merah, giliran, halte, dan zebra tidak dihitung. */
jmTick265=function(dt){pantau(dt);JM265.ts+=dt;if(JM265.ts<2)return;var step=JM265.ts;JM265.ts=0;JM265.tn+=step;var n=[],lama=[],i;for(i=0;i<JZ265.length;i++){n.push(0);lama.push(0)}
 semua().forEach(function(v){var t=v.o.dm302||0;if(t>=12){var z=jmZone265(v.x,v.z);if(z>=0){n[z]++;if(t>=30)lama[z]++}}if(v.k=="e"&&t>=34&&jarakPl(v)>60){v.o.act=0;v.o.g.visible=false;v.o.wt=30;D.delete(v.o)}});
 for(i=0;i<JZ265.length;i++){var s=JM265.st[i]||(JM265.st[i]={on:0,t:0,n:0,last:-999});if(n[i]>=3||lama[i]>=2){s.t=JM265.tn;s.n=n[i];if(!s.on){s.on=1;if(JM265.tn-s.last>120&&JM265.tn-JM265.last>6&&S.on){s.last=JM265.last=JM265.tn;try{toast("🚦 "+t16("Macet di ","Traffic jam at ")+t16(JZ265[i][0],JZ265[i][1])+" · "+n[i]+" "+t16("kendaraan antre","vehicles queued"),3200)}catch(e){}}}}else if(s.on&&JM265.tn-s.t>4)s.on=0}
 jmChip265()};
/* 6. pilihan lampu 2 arah / 4 arah di Pengaturan */
var hs=hudSet19;hudSet19=function(el,bt,wide){hs.apply(this,arguments);try{var n=+localStorage.getItem("kbs_lampu")==4?4:2;wide(el("p","<b>🚦 "+t16("Lampu merah simpang 4","Junction traffic lights")+"</b><br><small>"+t16("Sekarang: ","Now: ")+n+t16(" arah. Game dimuat ulang saat diganti, progres disimpan dulu."," phases. The game saves and reloads when changed.")+"</small>"));var r=el("div","");r.className="row";r.style.gridColumn="1/-1";
 [2,4].forEach(function(k){bt((k==n?"✅ ":"")+k+t16(" arah"," phases"),function(){if(k==n)return;try{simpan();localStorage.setItem("kbs_lampu",k)}catch(e){}location.reload()},r,true)})}catch(e){errOnce("lampu302",e)}};
})();

