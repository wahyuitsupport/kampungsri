
/* V316: gerak halus. Posisi asli dari kode game tidak diubah: hanya letak GAMBAR kendaraan dan warga yang dihaluskan sesaat sebelum digambar, lalu dikembalikan.
   Kendaraan baru cukup terdaftar di V306.kendaraan() atau LST307 dan otomatis ikut: belokan membulat, roda pas di aspal. */
var HALUS16=(function(){"use strict";var A={on:true,n:0},ST=new WeakMap(),T=[],HD=0,KD=[],KT=-1e9,M=new Map(),PI=Math.PI,JK=new WeakMap(),DT17=0;
var u0=upd;upd=function(dt){HD+=dt;return u0.apply(this,arguments)};
/* ---- titik terendah roda, dihitung tepat dari bentuknya (penumpang, bayangan, dan cahaya tidak dihitung) ---- */
var DS=new WeakMap(),V=new THREE.Vector3(),MI=new THREE.Matrix4(),MM=new THREE.Matrix4();
window.DASAR16=function(g){var n=performance.now(),q=DS.get(g);if(q&&(q.k>2||n<q.t))return q.b;g.updateMatrixWorld(true);MI.copy(g.matrixWorld).invert();var m=1e9,sy=g.scale.y||1;
 (function jalan(o){if(o!==g&&(o.armL||o.legL||o.isSprite||o.isLight||!o.visible&&!(o.__o&&o.__o.lc===0)))return;if(o.isMesh&&o.geometry&&o.geometry.attributes.position){var mt=Array.isArray(o.material)?o.material[0]:o.material,a=o.geometry.attributes.position;if(!(mt&&(mt.transparent||mt.opacity<1))&&!/Plane|Circle|Ring|Cone/.test(o.geometry.type)){MM.multiplyMatrices(MI,o.matrixWorld);var e=MM.elements,i,y;for(i=0;i<a.count;i++){y=e[1]*a.getX(i)+e[5]*a.getY(i)+e[9]*a.getZ(i)+e[13];if(y<m)m=y}}}for(var c=0;c<o.children.length;c++)jalan(o.children[c])})(g);
 m=m>1e8?0:m*sy;if(Math.abs(m)>.9)m=0;DS.set(g,q={b:m,k:q?q.k+1:0,t:n+(q?6000:1500)});return m};
function jenis(g,o){var j=JK.get(g);if(j)return j;j={L:1.9,t:.24,r2:0,pel:0};try{var b=VEH.filter(function(k){return k.g===g})[0];
  if(b&&b.k=="b"||g===SY10.g)j={L:1.5,t:.3,r2:0,pel:2};else if(b||V311.pelan(g,o))j={L:1.15,t:.3,r2:1,pel:1};
  else if(MT12.some(function(k){return k.g===g})||S.cr.some(function(k){return k.g===g})||KV12.some(function(k){return k.g===g})||EA.V.some(function(k){return k.g===g&&k.k=="m"}))j={L:1.3,t:.24,r2:1,pel:0};
  else if(semuaAk283().some(function(k){return k.g===g})||TPS8.truck===g)j={L:2.5,t:.26,r2:0,pel:0}}catch(e){}if(g.parent)JK.set(g,j);return j}
function dinaiki(g,o){try{if(RD12&&(RD12===o||RD12.a===o||RD12.g===g||RD12.v===o))return true;if(AB266.ride&&(AB266.ride===o||AB266.ride.a===o)||AC266.ride&&(AC266.ride===o||AC266.ride.a===o))return true;if(ABR269&&(ABR269===o||ABR269.a===o))return true}catch(e){}for(var p=pl.parent;p;p=p.parent)if(p===g)return true;return false}
function ada(x,z){for(var i=-1;i<2;i++)for(var j=-1;j<2;j++)if(LAJUR13.ada(x+i*2.4,z+j*2.4))return 1;return 0}
/* jarak menepi yang diinginkan: sepeda ke lajur sepeda, becak dan gerobak di tepi aspal, yang menyalip sedikit ke tengah */
function menepi(v,j,p,P,X,Z){var d=PTS3.dekat(p.x,p.z);if(!d||d[0]>=3.4)return null;var ux=v.ux,uz=v.uz,kx=uz,kz=-ux,r=Math.hypot(p.x,p.z-4),l=d[0]*((-d[3]*d[1]*kx+d[2]*d[1]*kz)<0?-1:1),al=Math.abs(d[2]*ux+d[3]*uz),t=0;
 if(j.pel){if(r<=10)return 0;if(al<.8)return null;if(j.pel==1){t=ada(p.x+kx*(3.8-l),p.z+kz*(3.8-l))?3.8-l:2.35-l;return Math.max(0,Math.min(6,t))}return Math.max(-.8,Math.min(1.4,1.95-l))}
 if(v.o.arah13&&d[0]<3.2)t=Math.max(-.2,Math.min(4,1.5-l));else if(al>.85&&P.some(function(w){var rx=w.g.position.x-p.x,rz=w.g.position.z-p.z,f=rx*ux+rz*uz;return w.ux*ux+w.uz*uz>.5&&f>-4.5&&f<11&&Math.abs(rx*uz-rz*ux)<2.6}))t=Math.max(-.75,Math.min(0,.85-l));
 if(window.V312&&V312.halang){var rx=X-p.x,rz=Z-p.z,f=rx*ux+rz*uz,k=rx*kx+rz*kz;if(f>-4.5&&f<8&&k>-1.3&&k<2.4)t=Math.max(-3.3,Math.min(t,k-2.35))}return t}
function sudut(a){return Math.atan2(Math.sin(a),Math.cos(a))}
function gerobak(g,v,dt){var mU=g.userData.man;if(mU&&mU.__d317){mU.position.y=DASAR16(g)+Math.abs(Math.cos(SY10.s*5.4))*.03*Math.min(1,SY10.spd/.6);for(var iU=0;iU<GPR19.length;iU++)if(GPR19[iU].p===mU)gpApply19(GPR19[iU])}var p=g.position,s=ST.get(g),fx=-Math.cos(g.rotation.y),fz=Math.sin(g.rotation.y),d=PTS3.dekat(p.x,p.z),t=0;if(!s||s.f<A.n-3)ST.set(g,s={a:0});s.f=A.n;if(d&&d[0]<3.4&&Math.hypot(p.x,p.z-4)>10&&Math.abs(d[2]*fx+d[3]*fz)>.8){var kx=fz,kz=-fx,l=d[0]*((-d[3]*d[1]*kx+d[2]*d[1]*kz)<0?-1:1);t=Math.max(-.8,Math.min(1.4,1.95-l))}s.a+=Math.max(-.35*dt,Math.min(.35*dt,t-s.a));if(Math.abs(s.a)<.004)return;T.push(g,p.x,p.z,g.rotation.y,g.rotation.z);p.x+=fz*s.a;p.z-=fx*s.a}
function mobil(g,v,dt,P,X,Z){if(g===SY10.g)return gerobak(g,v,dt);var p=g.position,o=v?v.o:null,ry=g.rotation.y,j=jenis(g,o),s=ST.get(g),n=!s;if(n)ST.set(g,s={});
 if(n||Math.hypot(p.x-s.wx,p.z-s.wz)>Math.max(2.2,dt*26)||s.f<A.n-3){s.x=p.x;s.z=p.z;s.h=ry;s.a=0;s.ak=0;s.ta=0;s.th=0;s.v=0;s.lr=0;s.w=1;s.vx=s.vz=0;s.baru=1}
 var gx=p.x-s.wx||0,gz=p.z-s.wz||0,sp;if(s.baru){gx=gz=0}s.wx=p.x;s.wz=p.z;s.f=A.n;
 if(dt>0){if(v&&!v.pl&&window.LAJUR13)LAJUR13.arah(v);sp=Math.hypot(gx,gz)/dt;s.v+=(sp-s.v)*Math.min(1,dt*6);
  var naik=dinaiki(g,o);s.w+=((naik?0:1)-s.w)*Math.min(1,dt*3);
  if(v&&!v.o.bebas&&V311.siap){var t=menepi(v,j,p,P,X,Z);if(t==null){s.th+=dt;if(s.th>.8)s.ta=j.pel==1?s.ta*(1-Math.min(1,dt*1.5)):0}else{s.th=0;s.ta=t}}else s.ta=0;
  if(s.baru){s.a=s.ta;s.baru=0;s.x=p.x+Math.cos(s.h)*s.a;s.z=p.z-Math.sin(s.h)*s.a;s.vx=s.vz=0}
  var da=(s.ta-s.a)*(1-Math.exp(-dt*1.7)),mx=(.1+Math.min(1.5,s.v*.3))*dt;s.a+=Math.max(-mx,Math.min(mx,da));if(Math.abs(s.a)<.004&&!s.ta)s.a=0;
  var qx=p.x+Math.cos(s.h)*s.a,qz=p.z-Math.sin(s.h)*s.a,om=2/j.t,xx=om*dt,ex=1/(1+xx+.48*xx*xx+.235*xx*xx*xx),cx=s.x-qx,cz=s.z-qz,tx=(s.vx+om*cx)*dt,tz=(s.vz+om*cz)*dt,x0=s.x,z0=s.z,mxX,mxZ,m;s.vx=(s.vx-om*tx)*ex;s.vz=(s.vz-om*tz)*ex;s.x=qx+(cx+tx)*ex;s.z=qz+(cz+tz)*ex;mxX=s.x-x0;mxZ=s.z-z0;m=Math.hypot(mxX,mxZ);
  var lv=m/dt,h0=s.h,maju=mxX*Math.sin(ry)+mxZ*Math.cos(ry);
  if(lv>.35&&maju>-.15*m){/* roda belakang mengikuti roda depan, jadi arah badan berputar halus sepanjang belokan */
   var bx=s.x-Math.sin(s.h)*j.L-mxX,bz=s.z-Math.cos(s.h)*j.L-mxZ,hx=s.x-bx,hz=s.z-bz;s.h=Math.atan2(hx,hz);var sl=sudut(ry-s.h);if(Math.abs(sl)>1.9)s.h+=sl*Math.min(1,dt*2);var dh=sudut(s.h-h0),mh=dt*2.7;if(Math.abs(dh)>mh)s.h=h0+(dh>0?mh:-mh)}
  else{var e=sudut(ry-s.h)*Math.min(1,dt*(lv>.35?6:2.6)),em=dt*(lv>.35?4:1.3);s.h+=Math.max(-em,Math.min(em,e))}
  var yr=sudut(s.h-h0)/dt,le=j.r2?Math.max(-.3,Math.min(.3,-yr*Math.min(9,s.v)*.045)):0;s.lr+=(le-s.lr)*Math.min(1,dt*5)}
 T.push(g,p.x,p.z,ry,g.rotation.z);
 var w=s.w;p.x+=(s.x-p.x)*w;p.z+=(s.z-p.z)*w;g.rotation.y=ry+sudut(s.h-ry)*w;if(j.r2)g.rotation.z+=s.lr*w}
/* ---- warga berjalan ---- */
function orang(g,dt){var p=g.position,s=ST.get(g),ry=g.rotation.y;if(!s||Math.hypot(p.x-s.wx,p.z-s.wz)>Math.max(1.1,dt*9)||s.f<A.n-3){ST.set(g,{x:p.x,z:p.z,vx:0,vz:0,wx:p.x,wz:p.z,h:ry,f:A.n});return}
 s.wx=p.x;s.wz=p.z;s.f=A.n;if(dt>0){var om=2/.2,xx=om*dt,ex=1/(1+xx+.48*xx*xx+.235*xx*xx*xx),cx=s.x-p.x,cz=s.z-p.z,tx=(s.vx+om*cx)*dt,tz=(s.vz+om*cz)*dt,d;s.vx=(s.vx-om*tx)*ex;s.vz=(s.vz-om*tz)*ex;s.x=p.x+(cx+tx)*ex;s.z=p.z+(cz+tz)*ex;d=sudut(ry-s.h);s.h+=Math.max(-dt*7,Math.min(dt*7,d*(1-Math.exp(-dt*9))))}
 if(Math.abs(s.x-p.x)+Math.abs(s.z-p.z)<.002&&Math.abs(sudut(ry-s.h))<.01)return;T.push(g,p.x,p.z,ry,g.rotation.z);p.x=s.x;p.z=s.z;g.rotation.y=s.h}
function pra(c){var i;DT17=0;T.length=0;if(!A.on||PTS3.ok!==1)return;var X=pl.position.x,Z=pl.position.z,dt=DT17=c===cam?Math.min(.1,HD):0,L=window.LST307||[],P=[],n=performance.now();if(c===cam){HD=0;A.n++}
 if(n-KT>350||n<KT){KT=n;KD=V306.kendaraan()}M.clear();for(i=0;i<L.length;i++){var v=L[i];M.set(v.g,v);if(v.pl&&v.g.visible&&Math.abs(v.g.position.x-X)<130&&Math.abs(v.g.position.z-Z)<130)P.push(v)}
 function satu(g){if(!g||!g.visible||g.parent!==sc||g===pl)return;var p=g.position;if(Math.abs(p.x-X)>130||Math.abs(p.z-Z)>130)return;mobil(g,M.get(g),dt,P,X,Z)}
 for(i=0;i<KD.length;i++)satu(KD[i]);for(i=0;i<L.length;i++)if(KD.indexOf(L[i].g)<0)satu(L[i].g);
 var C=PTS3.orang();for(i=0;i<C.length;i++){var g=C[i],p=g.position;if(g===pl||!g.visible||g.parent!==sc||Math.abs(p.x-X)>70||Math.abs(p.z-Z)>70||g.legL.rotation.x<-1)continue;orang(g,dt)}}
function pasca(){for(var i=0;i<T.length;i+=5){var g=T[i];g.position.x=T[i+1];g.position.z=T[i+2];g.rotation.y=T[i+3];g.rotation.z=T[i+4]}T.length=0}
/* dipanggil dari dalam R.render: sesudah pengatur lalu lintas, sebelum tinggi permukaan */
A.hd=function(c){return c===cam?Math.min(.1,HD):0};
A.sebelum=function(c){if(!A.on||!S.on)return;try{pra(c)}catch(e){errOnce("halus16",e)}try{NAIK306()}catch(e){errOnce("y306",e)}if(window.MASUK16)MASUK16.pose();if(window.PUDAR17)try{PUDAR17.pra(c,DT17)}catch(e){errOnce('pd317',e)}};
A.sesudah=function(){if(window.PUDAR17)PUDAR17.pasca();if(window.MASUK16)MASUK16.lepas();pasca()};
A.st=ST;return A})();
