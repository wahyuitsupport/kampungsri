
/* ===== V306: JEMBATAN PENYEBERANGAN ORANG (JPO) di 3 lokasi =====
   Pemain bisa naik. Warga, murid, dan penumpang memilih JPO atau zebra cross. Kabel dan tiang listrik ditinggikan.
   Letak: x = tengah jembatan, zc = tengah jalan, d = arah turun tangga (+1 timur, -1 barat), n/s = jarak tangga utara/selatan dari tengah jalan, y = tinggi trotoar */
var JPO306=(function(){
var A={ok:0,on:-1,cur:0,siapa:null,n:0,zb:0,L:[
 {nm:"JPO Sekolah",en:"School Footbridge",x:16.5,zc:65.7,d:1,n:5.6,s:4.8,y:.12},
 {nm:"JPO Pangkalan Angkot",en:"Angkot Depot Footbridge",x:-79.6,zc:4,d:1,n:5.4,s:5.6,y:.14},
 {nm:"JPO KOPDES",en:"KOPDES Footbridge",x:119.6,zc:4,d:1,n:4.75,s:5.6,y:.22}]};
var W=.95,SW=.65,NR=12,TR=.3,RI=.175,H=2*NR*RI,HM=H/2,F1=(NR-1)*TR,BD=1.2,PJ=2*F1+BD,EV=H+2.4,KL=1.9,V3=THREE.Vector3;
/* ---------- bentuk ---------- */
function Bak(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}
var C0=new THREE.Color();
Bak.prototype.muka=function(P,U,col,N){var k=this.p.length/3,m=P.length,a=P[1].clone().sub(P[0]),b=P[2].clone().sub(P[0]),n=a.cross(b).normalize(),j;C0.setHex(col);for(j=0;j<m;j++){var q=N?N[j]:n;this.p.push(P[j].x,P[j].y,P[j].z);this.n.push(q.x,q.y,q.z);this.u.push(U?U[j][0]:0,U?U[j][1]:0);this.c.push(C0.r,C0.g,C0.b)}for(j=1;j<m-1;j++)this.i.push(k,k+j,k+j+1)};
Bak.prototype.kotak=function(x0,y0,z0,x1,y1,z1,col,t){t=t||1;var q=[[x0,y0,z1,x1,y0,z1,x1,y1,z1,x0,y1,z1,0,1],[x1,y0,z0,x0,y0,z0,x0,y1,z0,x1,y1,z0,0,1],[x1,y0,z1,x1,y0,z0,x1,y1,z0,x1,y1,z1,2,1],[x0,y0,z0,x0,y0,z1,x0,y1,z1,x0,y1,z0,2,1],[x0,y1,z1,x1,y1,z1,x1,y1,z0,x0,y1,z0,0,2],[x0,y0,z0,x1,y0,z0,x1,y0,z1,x0,y0,z1,0,2]],s=this;q.forEach(function(f){var P=[],U=[];for(var k=0;k<4;k++){P.push(new V3(f[k*3],f[k*3+1],f[k*3+2]));U.push([f[k*3+f[12]]/t,f[k*3+f[13]]/t])}s.muka(P,U,col)})};
Bak.prototype.batang=function(a,b,w,h,col,tutup){a=new V3(a[0],a[1],a[2]);b=new V3(b[0],b[1],b[2]);var d=b.clone().sub(a).normalize(),up=Math.abs(d.y)>.98?new V3(0,0,1):new V3(0,1,0),r=up.clone().cross(d).normalize(),u=d.clone().cross(r),s=this,c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(q){return r.clone().multiplyScalar(q[0]*w/2).add(u.clone().multiplyScalar(q[1]*h/2))});
 for(var k=0;k<4;k++){var e=c[k],f=c[(k+1)%4];s.muka([a.clone().add(e),a.clone().add(f),b.clone().add(f),b.clone().add(e)].reverse(),null,col)}
 if(tutup!==0){s.muka(c.map(function(q){return b.clone().add(q)}),null,col);s.muka(c.map(function(q){return a.clone().add(q)}).reverse(),null,col)}};
Bak.prototype.tabung=function(x,z,y0,y1,r,n,col,t){for(var k=0;k<n;k++){var a=k/n*6.28319,b=(k+1)/n*6.28319,na=new V3(Math.sin(a),0,Math.cos(a)),nb=new V3(Math.sin(b),0,Math.cos(b)),R=Math.max(1,Math.round(6.283*r/(t||1)));this.muka([new V3(x+na.x*r,y0,z+na.z*r),new V3(x+nb.x*r,y0,z+nb.z*r),new V3(x+nb.x*r,y1,z+nb.z*r),new V3(x+na.x*r,y1,z+na.z*r)],[[k/n*R,y0/(t||1)],[(k+1)/n*R,y0/(t||1)],[(k+1)/n*R,y1/(t||1)],[k/n*R,y1/(t||1)]],col,[na,nb,nb,na])}};
/* atap lengkung: jalur garis tengah, sisi = arah melintang */
Bak.prototype.atap=function(L,sx,sz,hw,ri,n){var s=this,j=0;for(var k=0;k<L.length-1;k++){var a=L[k],b=L[k+1],d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),dv=new V3(b[0]-a[0],b[1]-a[1],b[2]-a[2]);for(var i=0;i<n;i++){var p=function(q,x,o){return new V3(q[0]+sx*x*hw,q[1]+ri*(1-x*x)+o,q[2]+sz*x*hw)},nn=function(x,g){var t=new V3(sx,-2*x*ri/hw,sz).cross(dv).normalize();if(t.y<0)t.negate();return g?t.negate():t},x0=-1+2*i/n,x1=-1+2*(i+1)/n,U=[[j,x0*hw],[j+d,x0*hw],[j+d,x1*hw],[j,x1*hw]];
 for(var g=0;g<2;g++){var o=g?0:.05,P=[p(a,x0,o),p(b,x0,o),p(b,x1,o),p(a,x1,o)],N=[nn(x0,g),nn(x0,g),nn(x1,g),nn(x1,g)],t=P[1].clone().sub(P[0]).cross(P[2].clone().sub(P[0])),UU=U.slice();if((t.y<0)!==!!g){P.reverse();N.reverse();UU.reverse()}s.muka(P,UU,g?0xb9b9b9:0xffffff,N)}}j+=d}};
Bak.prototype.jadi=function(m,sh){var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(this.p,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(this.n,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(this.u,2));g.setAttribute("color",new THREE.Float32BufferAttribute(this.c,3));g.setIndex(this.i);var o=new THREE.Mesh(g,m);o.castShadow=sh!==0;o.receiveShadow=true;o.__h=1;return o};
/* tekstur dan bahan bersama */
var MB=null;function bahan(){if(MB)return MB;
 ctex("jpoAtap",128,64,function(x,w,h){for(var i=0;i<w;i++){var v=.5+.5*Math.sin(i/w*6.28319*8),k=Math.round(150+80*v);x.fillStyle="rgb("+k+","+Math.round(k*.42)+","+Math.round(k*.27)+")";x.fillRect(i,0,1,h)}});
 ctex("jpoAwas",64,64,function(x,w,h){x.fillStyle="#1c1c1c";x.fillRect(0,0,w,h);x.fillStyle="#f4bb0a";for(var i=-1;i<3;i++){x.beginPath();x.moveTo(i*32,h);x.lineTo(i*32+16,h);x.lineTo(i*32+16+64,0);x.lineTo(i*32+64,0);x.fill();x.beginPath();x.moveTo(i*32-64,h);x.lineTo(i*32-48,h);x.lineTo(i*32+16,0);x.lineTo(i*32,0);x.fill()}});
 ctex("jpoKawung",128,128,function(x,w,h){x.fillStyle="#f1e6d0";x.fillRect(0,0,w,h);var s=32;for(var i=0;i<=4;i++)for(var j=0;j<=4;j++)for(var k=0;k<4;k++){var a=k*1.5708+.7854;x.save();x.translate(i*s,j*s);x.rotate(a);x.fillStyle="#a03c28";x.beginPath();x.ellipse(s*.355,0,s*.31,s*.145,0,0,7);x.fill();x.strokeStyle="#f1e6d0";x.lineWidth=2;x.beginPath();x.moveTo(s*.16,0);x.lineTo(s*.55,0);x.stroke();x.restore()}});
 var L=function(t){return new THREE.MeshLambertMaterial({map:TEX[t]})};
 MB={vc:new THREE.MeshLambertMaterial({vertexColors:true}),awas:L("jpoAwas"),kaw:L("jpoKawung"),led:new THREE.MeshBasicMaterial({color:0xfff2d8})};return MB}
/* ---------- V307: lampu malam yang lembut ----------
   Tidak menambah sumber cahaya. Terang dihitung di permukaan JPO dari jarak ke lampu atap.
   Menyala pelan 17.20-18.20, padam pelan 05.20-07.00 */
A.lt=0;var LW=new THREE.Color(0xffc988),LM0=new THREE.Color(0x77756e),LM1=new THREE.Color(0xffe9c4),UL={value:0};
function halus(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function mauLampu(h){return h<12?1-halus((h-5.33)/1.67):halus((h-17.33)/1)}
function sinari(m,j,k){var u={uJA:{value:j.la},uJB:{value:j.lb},uJL:UL,uJK:{value:k},uJW:{value:LW}};m.onBeforeCompile=function(s){for(var q in u)s.uniforms[q]=u[q];
 s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vJP;varying vec3 vJN;").replace("#include <begin_vertex>","#include <begin_vertex>\nvJP=position;vJN=normal;");
 s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vJP;varying vec3 vJN;uniform vec3 uJA;uniform vec4 uJB;uniform float uJL;uniform float uJK;uniform vec3 uJW;\nfloat jpoL(vec3 l,vec3 n){vec3 d=l-vJP;float r=length(d);return (.22+.78*max(0.,dot(n,d/max(r,.01))))/(1.+r*r*.16);}")
 .replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\nif(uJL>.001){vec3 jn=normalize(vJN);float jg=jpoL(vec3(0.,uJA.x,clamp(vJP.z,uJA.y,uJA.z)),jn);float jx=clamp(vJP.x,uJB.x,uJB.y);jg+=jpoL(vec3(jx,uJB.w,uJA.y-uJB.z),jn)+jpoL(vec3(jx,uJB.w,uJA.z+uJB.z),jn);totalEmissiveRadiance+=diffuseColor.rgb*uJW*min(jg,1.1)*uJL*uJK;}")};
 m.customProgramCacheKey=function(){return"jpo307"};return m}
/* cahaya bulat lembut di sekitar lampu */
function halo(P){var g=new THREE.BufferGeometry(),a=[];P.forEach(function(q){a.push(q[0],q[1],q[2])});g.setAttribute("position",new THREE.Float32BufferAttribute(a,3));if(!A.hm){var c=document.createElement("canvas");c.width=c.height=64;var x=c.getContext("2d"),G=x.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,"rgba(255,226,170,.85)");G.addColorStop(.3,"rgba(255,208,140,.3)");G.addColorStop(1,"rgba(255,190,110,0)");x.fillStyle=G;x.fillRect(0,0,64,64);A.hm=new THREE.PointsMaterial({map:new THREE.CanvasTexture(c),size:1.9,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})}var o=new THREE.Points(g,A.hm);o.visible=false;o.__h=1;return o}
/* bercak cahaya hangat di trotoar dan jalan */
function bercak(g,x,y,z,r){if(!A.bm)A.bm=new THREE.MeshBasicMaterial({map:LGT10,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});var m=new THREE.Mesh(new THREE.CircleGeometry(r,20),A.bm);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.renderOrder=3;m.visible=false;m.__h=1;g.add(m);return m}
function lampuMalam(dt){var t=mauLampu(S.h),d=t-A.lt,s=dt*.35;A.lt+=Math.max(-s,Math.min(s,d));var v=A.lt,M=MB;UL.value=v;M.led.color.copy(LM0).lerp(LM1,v);A.sm.forEach(function(m){m.emissive.setScalar(m.userData.k*v)});var c=cam.position;if(A.hm)A.hm.opacity=.8*v;if(A.bm)A.bm.opacity=.34*v;A.L.forEach(function(j){var on=v>.01&&Math.hypot(c.x-j.x,c.z-j.zc)<120;j.mal.forEach(function(o){o.visible=on})});
 if(A.on>=0&&v>0&&!S.torch){lan.intensity=Math.max(lan.intensity,.75*v)}}
/* warga di JPO ikut terkena cahaya: memakai salinan bahan yang terang, dikembalikan saat turun */
var TW=new Map(),SB=new Map();function salin(m){if(!m||!m.emissive||m.isMeshBasicMaterial)return m;var c=SB.get(m);if(!c){c=m.clone();c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;if(m.map)c.emissiveMap=m.map;c.userData={jw:m.color.clone().multiply(LW),e0:m.emissive.clone()};SB.set(m,c)}return c}
function terangWarga(){var v=A.lt;if(v>.02)ST.forEach(function(k,g){if(TW.has(g))return;var L=[];g.traverse(function(o){if(!o.isMesh||!o.material)return;var a=o.material,b=Array.isArray(a)?a.map(salin):salin(a);if(b!==a){L.push([o,a,b]);o.material=b}});TW.set(g,L)});
 if(TW.size)TW.forEach(function(L,g){if(v>.02&&ST.has(g))return;L.forEach(function(q){if(q[0].material===q[2])q[0].material=q[1]});TW.delete(g)});
 if(TW.size)SB.forEach(function(c){c.emissive.copy(c.userData.e0).add(C0.copy(c.userData.jw).multiplyScalar(.5*v))})}
/* seberapa terang karakter yang sedang di JPO */
A.sinar=function(){return A.ok&&A.on>=0?.8*A.lt:0};
/* papan nama ikut nama desa */
var PN=[];function papanNama(){if(!A.cv){A.cv=document.createElement("canvas");A.cv.width=1024;A.cv.height=256;A.tx=new THREE.CanvasTexture(A.cv);A.tx.anisotropy=4}
 var x=A.cv.getContext("2d"),t="JPO "+String(VN||"Sukamakmur").toUpperCase(),s=132;x.fillStyle="#0e5c3a";x.fillRect(0,0,1024,256);x.strokeStyle="#fff";x.lineWidth=7;x.strokeRect(13,13,998,230);x.fillStyle="#fff";x.textAlign="center";x.textBaseline="middle";do{x.font='800 '+s+'px "Bricolage Grotesque",system-ui,sans-serif';s-=4}while(x.measureText(t).width>930&&s>40);x.fillText(t,512,106);x.font='600 46px "Bricolage Grotesque",system-ui,sans-serif';x.fillText("JEMBATAN PENYEBERANGAN ORANG",512,200);A.nama=t;A.tx.needsUpdate=true}
var vs=vilSet;vilSet=function(){var r=vs.apply(this,arguments);try{if(A.cv)papanNama()}catch(e){}return r};
function rambu(){var c=document.createElement("canvas");c.width=256;c.height=128;var x=c.getContext("2d");x.fillStyle="#c4161c";x.beginPath();x.arc(64,64,64,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(64,64,49,0,7);x.fill();x.fillStyle="#111";x.font="800 34px system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("3,8 m",64,66);x.beginPath();x.moveTo(52,24);x.lineTo(76,24);x.lineTo(64,40);x.fill();x.beginPath();x.moveTo(52,106);x.lineTo(76,106);x.lineTo(64,90);x.fill();
 x.fillStyle="#1450a0";x.fillRect(128,0,128,128);x.strokeStyle="#fff";x.lineWidth=4;x.strokeRect(134,6,116,116);x.fillStyle="#fff";x.beginPath();x.moveTo(146,112);for(var i=0;i<5;i++){x.lineTo(146+i*18,106-i*12);x.lineTo(164+i*18,106-i*12)}x.lineTo(236,112);x.fill();x.beginPath();x.arc(186,24,8,0,7);x.fill();x.strokeStyle="#fff";x.lineCap="round";x.lineWidth=11;x.beginPath();x.moveTo(184,40);x.lineTo(182,60);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(182,60);x.lineTo(194,72);x.lineTo(192,84);x.moveTo(181,60);x.lineTo(174,76);x.lineTo(166,90);x.moveTo(184,40);x.lineTo(197,51);x.moveTo(183,40);x.lineTo(171,54);x.stroke();return new THREE.CanvasTexture(c)}
var BJ=0x1f6b73,RL=0xc9cdcf,PL_=0x7f8689,BT=0xaaa69c;
A.sm=[];function model(j){var M0=bahan(),M,g=new THREE.Group(),a=j.d>0?j.n:j.s,b=j.d>0?j.s:j.n,v=new Bak(),jr=new Bak(),aw=new Bak(),kw=new Bak(),at=new Bak(),ld=new Bak(),i,k,zA=-a-SW-.05,zB=b+SW+.05,yb=H-.14,yt=EV-.1,X=W+.07;
 j.la=new THREE.Vector3(EV-.12,-a,b);j.lb=new THREE.Vector4(W+F1+.2,W+F1+BD-.2,0,HM+2.36);M={led:M0.led,vc:sinari(M0.vc.clone(),j,.95),awas:sinari(M0.awas.clone(),j,.95),kaw:sinari(M0.kaw.clone(),j,.95)};
 function pagar(P,m){for(var i=0;i<P.length-1;i++){var p=P[i],q=P[i+1],L=Math.hypot(q[0]-p[0],q[2]-p[2]),n=Math.max(1,Math.round(L/1.3)),k,t,f=function(t,y){return[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t+y,p[2]+(q[2]-p[2])*t]};v.batang(f(0,1),f(1,1),.06,.06,RL);v.batang(f(0,.14),f(1,.14),.03,.04,RL,0);for(k=i?1:0;k<=n;k++)v.batang(f(k/n,0),f(k/n,1),.05,.05,RL);n=Math.max(2,Math.round(L/.21));for(k=1;k<n;k++)jr.batang(f(k/n,.14),f(k/n,1),.02,.02,RL,0)}}
 v.kotak(-W,H-.07,zA,W,H,zB,PL_);var np=Math.max(2,Math.round((zB-zA)/1.1));for(i=0;i<=np;i++)v.batang([-W,H-.15,zA+(zB-zA)*i/np],[W,H-.15,zA+(zB-zA)*i/np],.08,.16,BJ,0);
 /* rangka: sisi luar penuh, sisi tangga hanya di antara kedua tangga */
 var t0=-a+SW+.08,t1=b-SW-.08,nr=4,dz=(t1-t0)/nr;
 [-1,1].forEach(function(s){var x=s*X;v.batang([x,yb,s<0?zA:t0],[x,yb,s<0?zB:t1],.12,.24,BJ);v.batang([x,yt,zA],[x,yt,zB],.12,.14,BJ);for(i=0;i<=nr;i++){v.batang([x,yb,t0+i*dz],[x,yt,t0+i*dz],.1,.1,BJ);if(i<nr)v.batang([x,i%2?yt:yb+.1,t0+i*dz],[x,i%2?yb+.1:yt,t0+(i+1)*dz],.07,.07,BJ)}[zA,zB].forEach(function(z){v.batang([x,yb-.1,z],[x,yt,z],.1,.1,BJ)})});
 for(i=0;i<=nr;i++){v.batang([-X,yt+.03,t0+i*dz],[X,yt+.03,t0+i*dz],.07,.08,BJ,0);if(i<nr)ld.batang([0,yt+.04,t0+(i+.3)*dz],[0,yt+.04,t0+(i+.7)*dz],.1,.05,0xffffff)}v.batang([0,yt+.1,t0],[0,yt+.1,t1],.05,.05,BJ);
 pagar([[W-.03,H,zA+.04],[-W+.03,H,zA+.04],[-W+.03,H,zB-.04],[W-.03,H,zB-.04]]);pagar([[W-.03,H,t0],[W-.03,H,t1]]);
 [zA,zB].forEach(function(z){v.batang([-X,yb,z],[X,yb,z],.12,.24,BJ);v.batang([-X,yt,z],[X,yt,z],.12,.12,BJ)});
 at.atap([[0,EV,zA-.25],[0,EV,zB+.25]],1,0,W+.35,.38,10);[-1,1].forEach(function(s){v.batang([s*(W+.35),EV+.02,zA-.25],[s*(W+.35),EV+.02,zB+.25],.07,.1,BJ)});
 /* lisplang kawung */
 kw.kotak(-X-.1,H-.32,zA,-X-.07,H+.1,zB,0xffffff,.8);kw.kotak(X+.07,H-.32,t0,X+.1,H+.1,t1,0xffffff,.8);[zA-.09,zB+.06].forEach(function(z){kw.kotak(-X-.1,H-.32,z,X+.06,H+.1,z+.03,0xffffff,.8)});
 [-a,b].forEach(function(z,sd){
  v.kotak(-.5,-.3,z-.45,.5,.2,z+.45,BT);v.tabung(0,z,.2,H-.6,.25,14,BT);aw.tabung(0,z,.2,1.15,.256,14,0xffffff,.55);v.kotak(-.85,H-.62,z-.6,.85,H-.27,z+.6,BT);
  var z0=z-SW,z1=z+SW,LJ=[[W,H],[W+F1,HM],[W+F1+BD,HM],[W+PJ,0]];
  [[H,W],[HM,W+F1+BD]].forEach(function(q){for(k=1;k<=NR;k++){var y=q[0]-k*RI,x=q[1]+(k-1)*TR;v.kotak(x-.012,y-.02,z0,x+.012,y+RI-.04,z1,0x6c7376);if(k<NR){v.kotak(x-.01,y-.04,z0,x+TR,y,z1,PL_);aw.kotak(x+TR-.05,y-.03,z0+.02,x+TR+.01,y+.006,z1-.02,0xffffff,.55)}}aw.kotak(q[1]-.05,q[0]-.03,z0+.02,q[1]+.01,q[0]+.006,z1-.02,0xffffff,.55)});
  v.kotak(W+F1,HM-.07,z0,W+F1+BD,HM,z1,PL_);v.kotak(W+PJ-.4,-.3,z0-.1,W+PJ+.35,-.0,z1+.1,BT);
  [z0-.03,z1+.03].forEach(function(zz){for(k=0;k<3;k++)v.batang([LJ[k][0],LJ[k][1]-.1,zz],[LJ[k+1][0],LJ[k+1][1]-.1,zz],.05,.3,BJ);pagar(LJ.map(function(q){return[q[0],q[1],zz]}));
   [LJ[1],LJ[2],[W+F1+BD+F1/2,HM/2],LJ[3]].forEach(function(q){v.batang([q[0],q[1],zz],[q[0],q[1]+2.38,zz],.065,.065,BJ)});[W+F1+.12,W+F1+BD-.12].forEach(function(x){v.batang([x,-.2,zz],[x,HM-.1,zz],.1,.1,BJ)});v.batang([W+F1+.12,.4,zz],[W+F1+BD-.12,HM-.4,zz],.05,.05,BJ,0)});
  at.atap([[.4,EV-.02,z],[W,EV-.02,z],[W+F1,HM+2.38,z],[W+F1+BD,HM+2.38,z],[W+PJ+.25,2.23,z]],0,1,SW+.3,.28,8);
  [-1,1].forEach(function(s){var zz=z+s*(SW+.3),Q=[[W+.4,EV-.27],[W+F1,HM+2.4],[W+F1+BD,HM+2.4],[W+PJ+.25,2.25]];for(k=0;k<3;k++)v.batang([Q[k][0],Q[k][1],zz],[Q[k+1][0],Q[k+1][1],zz],.07,.09,BJ)});
  ld.batang([W+F1+.2,HM+2.42,z],[W+F1+BD-.2,HM+2.42,z],.1,.05,0xffffff)});
 j.mt=new THREE.MeshLambertMaterial({map:TEX.jpoAtap,vertexColors:true});sinari(j.mt,j,.8);j.at=at.jadi(j.mt);g.add(v.jadi(M.vc));j.jr=jr.jadi(M.vc,0);g.add(j.jr,aw.jadi(M.awas,0),kw.jadi(M.kaw,0),j.at,ld.jadi(M.led,0));
 /* papan nama + rambu tinggi + rambu JPO di kaki tangga */
 if(!A.rb)A.rb=rambu();var zt=(t0+t1)/2,mp=new THREE.MeshLambertMaterial({map:A.tx,emissive:0,emissiveMap:A.tx}),mr=new THREE.MeshLambertMaterial({map:A.rb,side:THREE.DoubleSide,emissive:0,emissiveMap:A.rb});mp.userData.k=.62;mr.userData.k=.4;A.sm.push(mp,mr);function kt(w,h,u0,u1,n){var G=n?new THREE.CircleGeometry(w/2,22):new THREE.PlaneGeometry(w,h),uv=G.attributes.uv;for(var i=0;i<uv.count;i++)uv.setX(i,u0+(u1-u0)*uv.getX(i));return G}
 [-1,1].forEach(function(s){var x=s*(X+.13),m=new THREE.Mesh(new THREE.PlaneGeometry(3.8,.95),mp);v=new Bak();v.kotak(Math.min(x,x+s*.05),H+.18,zt-1.97,Math.max(x,x+s*.05),H+1.21,zt+1.97,RL);g.add(v.jadi(M.vc,0));m.position.set(x+s*.056,H+.695,zt);m.rotation.y=s*Math.PI/2;m.__h=1;g.add(m);[-2.75,2.75].forEach(function(z){var r=new THREE.Mesh(kt(.72,0,0,.5,1),mr);r.position.set(x+s*.02,H-.06,zt+z);r.rotation.y=s*Math.PI/2;r.__h=1;g.add(r)})});
 [-a,b].forEach(function(z){var s=z<0?-1:1,x=W+PJ+.1,zz=z+s*(SW+.32);v=new Bak();v.batang([x,-.2,zz],[x,2.7,zz],.06,.06,RL);g.add(v.jadi(M.vc,0));var r=new THREE.Mesh(kt(.62,.62,.5,1),mr);r.position.set(x+.05,2.36,zz);r.rotation.y=Math.PI/2;r.__h=1;g.add(r)});
 var HP=[];for(i=0;i<nr;i++)HP.push([0,yt-.02,t0+(i+.5)*dz]);[-a,b].forEach(function(z){HP.push([W+F1+BD/2,HM+2.34,z])});var hl=halo(HP);g.add(hl);j.mal=[hl];
 [-a,b].forEach(function(z){j.mal.push(bercak(g,W+PJ+.5,.2,z,2.3))});j.mal.push(bercak(g,0,.12,(t0+t1)/2,4.2));
 g.position.set(j.x,j.y,j.zc);g.rotation.y=j.d>0?0:Math.PI;g.__h=1;sc.add(g);j.g=g}
/* ---------- pijakan ---------- */
/* u = jarak menuruni tangga dari tepi lantai atas, q = tangga (0 utara, 1 selatan), w = geser melintang tangga */
function lok(j,x,z){var q=z<j.zc?0:1,zs=q?j.zc+j.s:j.zc-j.n;return{e:(x-j.x)*j.d,u:(x-j.x)*j.d-W,q:q,w:z-zs,zs:zs}}
function tinggi(j,u){var t;if(u<=0)t=H;else if(u<F1)t=H-(u/TR+.5)*RI;else if(u<F1+BD)t=HM;else t=HM-((u-F1-BD)/TR+.5)*RI;return j.y+Math.max(0,t)}
function injak(j,l,m){return l.u>0?l.u<=PJ+.3&&Math.abs(l.w)<=SW+m:l.e>=-W-m&&(l.q?l.w<=SW+.1+m:l.w>=-SW-.1-m)}
function rapat(j,p,m){var l=lok(j,p.x,p.z),e=l.e,mx=W-.38,ts=Math.max(.02,SW-.36);if(e>mx){if(Math.abs(l.w)<=ts+m)p.z=l.zs+Math.max(-ts,Math.min(ts,l.w));else p.x=j.x+j.d*mx}else if(e<-mx)p.x=j.x-j.d*mx;if((p.x-j.x)*j.d<=mx+.001)p.z=Math.max(j.zc-j.n-ts,Math.min(j.zc+j.s+ts,p.z))}
var gn=gnd9;gnd9=function(x,z,y){var h=gn.apply(this,arguments);if(A.ok&&y!=null)for(var i=0;i<A.L.length;i++){var j=A.L[i];if(Math.abs(x-j.x)>11||Math.abs(z-j.zc)>8)continue;var l=lok(j,x,z);if(!injak(j,l,.1))continue;var t=tinggi(j,l.u);if(t>h&&y>t-.6)h=t}return h};
/* tubuh tangga di tanah: kotak dunia [x0,z0,x1,z1] */
function kaki(j){var a=j.x-j.d*(W+.05),b=j.x+j.d*(W+PJ);return[j.zc-j.n,j.zc+j.s].map(function(z){return[Math.min(a,b),z-SW-.08,Math.max(a,b),z+SW+.08]})}
A.area=function(x,z,m){m=m==null?.6:m;return A.L.some(function(j){return(j.K||(j.K=kaki(j))).some(function(r){return x>r[0]-m-(j.d<0?.9:0)&&x<r[2]+m+(j.d>0?.9:0)&&z>r[1]-m&&z<r[3]+m})})};
function pudar(j,on){if(j.pd===on)return;j.pd=on;j.mt.transparent=!!on;j.mt.opacity=on?.16:1;j.mt.depthWrite=!on;j.at.castShadow=!on;j.mt.needsUpdate=true}
function pemain(){var p=pl.position,i,j,l;if(S.sl)return;if(A.on>=0){j=A.L[A.on];l=lok(j,p.x,p.z);if(S.vOn||Math.abs(p.x-j.x)>12||Math.abs(p.z-j.zc)>8||(l.u>PJ+.32)||(l.u<PJ-1&&p.y<tinggi(j,l.u)-1.2)){A.on=-1;pudar(j,0)}else{rapat(j,p,.3);l=lok(j,p.x,p.z);pudar(j,l.u<PJ-1.2?1:0);if(l.u<=0&&!j.sapa){j.sapa=1;toast("🌉 "+t16(j.nm,j.en)+" · "+t16("menyeberang lebih aman","a safer way to cross"),2200)}}return}
 for(i=0;i<A.L.length;i++){j=A.L[i];if(Math.abs(p.x-j.x)>12||Math.abs(p.z-j.zc)>9)continue;l=lok(j,p.x,p.z);if(!S.vOn&&!RD12&&l.u<PJ+.15&&l.u>PJ-1&&Math.abs(l.w)<SW-.05){A.on=i;return}if(p.y>tinggi(j,l.u)-.6&&injak(j,l,0)&&!S.vOn&&l.u<PJ-1){A.on=i;return}
  if(RD12||(!S.vOn&&l.u>PJ-1&&Math.abs(l.w)<SW-.05))continue;var m=S.vOn?.9:.42;j.K.forEach(function(r){if(p.x<=r[0]-m||p.x>=r[2]+m||p.z<=r[1]-m||p.z>=r[3]+m)return;var d=[p.x-r[0]+m,r[2]+m-p.x,p.z-r[1]+m,r[3]+m-p.z];var k=d.indexOf(Math.min.apply(null,d));if(k==0)p.x=r[0]-m;else if(k==1)p.x=r[2]+m;else if(k==2)p.z=r[1]-m;else p.z=r[3]+m})}}
var p9=post9;post9=function(){if(A.ok)try{pemain()}catch(e){errOnce("jpo-pl",e)}return p9.apply(this,arguments)};
/* ---------- warga di atas jembatan ---------- */
var RT=new WeakMap(),ST=new Map(),OW=[],tw=0;function badan(o){return o&&(o.g||(o.e&&o.e.g))}
/* di JPO dan 2,5 m di sekitar kaki tangga: tidak ada yang berhenti atau mengobrol, supaya jalur tidak tertutup */
A.sepi=function(g){if(!A.ok||!g)return false;if(ST.has(g))return true;var p=g.position;return A.L.some(function(j){if(Math.abs(p.x-j.x)>14||Math.abs(p.z-j.zc)>9)return false;for(var q=0;q<2;q++){var E=ujung(j,q);if(Math.hypot(p.x-E[0],p.z-E[1])<2.5)return true}return false})};
A.jalan=function(w){if(!A.ok||!ST.has(w.g))return;if(w.st==1){w.st=0;w.t=0}if(w.bb&&!w.ask)wb(w,null)};
A.atas=function(o){var g=badan(o);return!!g&&ST.has(g)};
function warga(){var n=performance.now();if(n-tw>900||n<tw){tw=n;OW=sc.children.filter(function(g){return g.armL&&g!==pl&&g.isGroup});ST.forEach(function(v,g){if(g.parent!==sc)ST.delete(g)})}
 for(var i=0;i<OW.length;i++){var g=OW[i],p=g.position,s=ST.get(g),j,l,k;if(s===undefined){if(!g.visible)continue;for(k=0;k<A.L.length;k++){j=A.L[k];if(Math.abs(p.x-j.x)>11||Math.abs(p.z-j.zc)>8)continue;l=lok(j,p.x,p.z);if(l.u<PJ+.12&&l.u>PJ-1&&Math.abs(l.w)<SW+.1&&RT.get(g)>n){ST.set(g,k);A.n++;j.lw=(j.lw||0)+1;s=k}}if(s===undefined)continue}
  j=A.L[s];l=lok(j,p.x,p.z);if(!g.visible||l.u>PJ+.3||Math.abs(l.u>0?l.w:0)>1.3||l.e<-W-1.2||Math.abs(p.z-j.zc)>8){ST.delete(g);p.y=0;continue}
  rapat(j,p,1.3);l=lok(j,p.x,p.z);p.y=tinggi(j,l.u)}
 if(ST.size)PTS3.dbg().forEach(function(r){if(ST.has(r.g))r.o=0})}
var up=upd;upd=function(dt,ts){var r=up.apply(this,arguments);if(A.ok===1)try{lampuMalam(Math.min(.1,dt||0))}catch(e){errOnce('jpo-lp',e)}if(A.ok&&!S.pause)try{warga();terangWarga();var c=cam.position;A.L.forEach(function(j,k){if(j.pd&&A.on!==k)pudar(j,0);j.jr.visible=Math.hypot(c.x-j.x,c.z-j.zc)<48})}catch(e){errOnce("jpo-wg",e)}return r};
/* kendaraan tidak berhenti untuk orang yang sedang di atas */
var bp=blk12prep;blk12prep=function(){var r=bp.apply(this,arguments);if(A.ok&&(ST.size||A.on>=0))for(var i=BL12.length-1;i>=0;i--){var o=BL12[i].o;if(o===pl?A.on>=0&&pl.position.y>1:A.atas(o))BL12.splice(i,1)}return r};
var or=onRd12;onRd12=function(){return A.cur?false:or.apply(this,arguments)};
var wk=walkers;walkers=function(){try{return wk.apply(this,arguments)}finally{A.cur=0}};
var rs=rainStep;rainStep=function(w){return A.atas(w)?false:rs.apply(this,arguments)};
var aps=apStep;apStep=function(w){return A.atas(w)?false:aps.apply(this,arguments)};
/* yang lewat di samping JPO digambar bergeser ke tepi trotoar, tidak menembus tangga */
A.sisih=function(r,dekat){if(!A.ok||ST.has(r.g))return null;for(var i=0;i<A.L.length;i++){var j=A.L[i];for(var k=0;k<2;k++){var q=j.K[k];if(r.x<q[0]-1.3||r.x>q[2]+1.3||r.z<q[1]-.25||r.z>q[3]+.25)continue;if(RT.get(r.g)>performance.now()&&lok(j,r.x,r.z).u>PJ-.6)return null;var d=dekat(r.x,r.z);if(!d)return null;r.nx=-d[3]*d[1];r.nz=d[2]*d[1];return(k?j.s:j.n)-SW-.42-d[0]}}return null};
/* ---------- memilih jembatan atau zebra cross ---------- */
function ujung(j,q){return[j.x+j.d*(W+PJ+.75),q?j.zc+j.s:j.zc-j.n,.3]}
function lintas(j,q){var a=q?j.zc+j.s:j.zc-j.n,b=q?j.zc-j.n:j.zc+j.s;return[ujung(j,q),[j.x,a,.3],[j.x,b,.3],ujung(j,1-q)]}
function pjg(P){for(var i=1,l=0;i<P.length;i++)l+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return l}
/* sifat orang: suka jembatan 45%, pilih yang lebih dekat 35%, suka zebra cross 20% */
function sifat(o){var r=Math.random();if(!o)return r<.45?2:r<.8?1:0;if(o.jpS==null)o.jpS=r<.45?2:r<.8?1:0;return o.jpS}
A.pilih=function(r0,basah,sx,sz,tx,tz){var o=A.siapa;A.siapa=null;if(!A.ok)return r0(sx,sz,tx,tz);var g=badan(o),i,j;
 if(g&&ST.has(g)){j=A.L[ST.get(g)];var l=lok(j,sx,sz),q=tz<j.zc?0:1,E=ujung(j,q),P=[[sx,sz]],R=r0(E[0],E[1],tx,tz)||[[tx,tz]];if(l.u>0&&l.q!=q)P.push([j.x,l.zs,.3]);if(!(l.u>0&&l.q==q))P.push([j.x,q?j.zc+j.s:j.zc-j.n,.3]);P.push(E);return P.concat(R)}
 var B=r0(sx,sz,tx,tz);if(!B)return B;var bd=45,J=null,q0=0;for(i=1;i<B.length;i++)A.L.forEach(function(j){var a=B[i-1],b=B[i];if((a[1]-j.zc)*(b[1]-j.zc)>=0)return;var x=a[0]+(b[0]-a[0])*(j.zc-a[1])/(b[1]-a[1]),d=Math.abs(x-j.x-j.d*4);if(d<bd){bd=d;J=j;q0=a[1]<j.zc?0:1}});
 if(!J)return B;var paksa=o&&o.jpJ===J,liar=0;for(i=1;i<B.length;i++)liar+=basah(B[i-1],B[i]);var E0=ujung(J,q0),E1=ujung(J,1-q0),LB=pjg(B),LJ=(Math.hypot(sx-E0[0],sz-E0[1])+Math.hypot(tx-E1[0],tz-E1[1]))*1.08+12,s=sifat(o);
 if(!(paksa||(liar>3?LJ<LB+45:s==2?LJ<LB+30:s==1?LJ<LB+4:false))){A.zb++;return B}
 var a=r0(sx,sz,E0[0],E0[1]),b=r0(E1[0],E1[1],tx,tz);if(!a||!b)return B;var k=g;if(!k){var bb=1;OW.forEach(function(h){var e=Math.hypot(h.position.x-sx,h.position.z-sz);if(h.visible&&e<bb){bb=e;k=h}})}if(k)RT.set(k,performance.now()+3e5);return a.concat(lintas(J,q0),b)};
/* murid: sekitar 6 dari 10 lewat JPO Sekolah, sisanya tetap lewat zebra cross */
A.murid=function(s,a,b){var j=A.L[0];if(!A.ok||(a[1]-j.zc)*(b[1]-j.zc)>=0||Math.abs(a[0]-j.x)>45)return false;if(s.jpM==null)s.jpM=Math.random()<.6?1:0;if(!s.jpM)return false;A.siapa={g:s.g,jpS:2,jpJ:j};return true};
/* garis lurus yang menembus tangga harus memutar */
A.kena=function(x,z,tx,tz){if(!A.ok)return false;var n=Math.ceil(Math.hypot(tx-x,tz-z)/.5);if(n>400)return true;for(var k=1;k<n;k++)if(A.area(x+(tx-x)*k/n,z+(tz-z)*k/n,.12))return true;return false};
var gb=gridBuild;gridBuild=function(){var r=gb.apply(this,arguments);if(A.ok)A.L.forEach(function(j){j.K.forEach(function(q){for(var i=Math.floor((q[0]-GO)/GCW);i<=Math.ceil((q[2]-GO)/GCW);i++)for(var k=Math.floor((q[1]-GO)/GCW);k<=Math.ceil((q[3]-GO)/GCW);k++){var x=GO+i*GCW,z=GO+k*GCW;if(i>=0&&k>=0&&i<GNN&&k<GNN&&x>q[0]&&x<q[2]&&z>q[1]&&z<q[3])GRD[k*GNN+i]=1}})});return r};
/* sebagian warga keliling sengaja berjalan ke seberang lewat JPO */
var pw=planW;planW=function(w){if(A.ok&&Math.random()<.3&&!A.atas(w)){var p=w.g.position,L=A.L.slice().sort(function(a,b){return Math.hypot(a.x-p.x,a.zc-p.z)-Math.hypot(b.x-p.x,b.zc-p.z)}),u=Math.random(),j=L[u<.45?0:u<.72?1:2],q=p.z<j.zc?1:0,E=ujung(j,q);w.jpJ=j;w.q=[[E[0]+j.d*2.2,q?j.zc+4.4:j.zc-4.4]];return w.q}w.jpJ=null;return pw.apply(this,arguments)};
/* ---------- kabel dan tiang listrik ditinggikan di dekat jembatan ---------- */
function listrik(){var G=[],T=[];sc.children.forEach(function(o){if(o.isLine&&o.geometry.attributes.position.count>=8){var p=o.geometry.attributes.position,n=p.count-1;if(p.getY(0)>6&&p.getY(0)<7.5&&p.getY(n)>6)G.push({o:o,p:p,n:n,a:[p.getX(0)+o.position.x,p.getZ(0)+o.position.z],b:[p.getX(n)+o.position.x,p.getZ(n)+o.position.z]})}});
 /* kabel yang tertinggal saat tiangnya digeser (V305) disambungkan lagi ke tiangnya */
 G.forEach(function(k){function ds(e){var x=Math.abs(k.a[1]-k.b[1])<Math.abs(k.a[0]-k.b[0]);for(var i=-1;i<2;i++){var X=e[0]+(x?0:i*.6),Z=e[1]+(x?i*.6:0),t=PTS3.tuju?PTS3.tuju(X,Z,0):[X,Z];if((t[0]!==X||t[1]!==Z)&&sc.children.some(function(g){return g.isGroup&&Math.hypot(g.position.x-t[0],g.position.z-t[1])<.12&&g.children.some(function(m){return m.isMesh&&/Cylinder/.test(m.geometry.type)&&(m.geometry.parameters.height||0)>6})}))return[t[0]-X,t[1]-Z]}return[0,0]}
  var a=ds(k.a),b=ds(k.b),i,t;if(!a[0]&&!a[1]&&!b[0]&&!b[1])return;for(i=0;i<=k.n;i++){t=i/k.n;k.p.setX(i,k.p.getX(i)+a[0]+(b[0]-a[0])*t);k.p.setZ(i,k.p.getZ(i)+a[1]+(b[1]-a[1])*t)}k.a=[k.a[0]+a[0],k.a[1]+a[1]];k.b=[k.b[0]+b[0],k.b[1]+b[1]];k.p.needsUpdate=true;k.o.geometry.computeBoundingSphere();A.kb=(A.kb||0)+1});
 function dkt(P,q){return Math.abs(P[0]-q[0])<.35&&Math.abs(P[1]-q[1])<.95}
 A.L.forEach(function(j){G.forEach(function(k){if(Math.abs(k.a[1]-k.b[1])>1.5||Math.abs(k.a[1]-j.zc)>j.n+2)return;var x0=Math.min(k.a[0],k.b[0]),x1=Math.max(k.a[0],k.b[0]);if(j.x+1.3<x0||j.x-1.3>x1)return;[k.a,k.b].forEach(function(e){if(!T.some(function(t){return dkt(t,e)}))T.push([e[0],e[1]])})})});
 G.forEach(function(k){var a=T.some(function(t){return dkt(t,k.a)})?1:0,b=T.some(function(t){return dkt(t,k.b)})?1:0;if(!a&&!b)return;for(var i=0;i<=k.n;i++)k.p.setY(i,k.p.getY(i)+KL*(a+(b-a)*i/k.n));k.p.needsUpdate=true;k.o.geometry.computeBoundingSphere()});
 A.tg=[];sc.children.forEach(function(g){if(!g.isGroup||!T.some(function(t){return Math.hypot(g.position.x-t[0],g.position.z-t[1])<1}))return;var c=g.children.filter(function(m){return m.isMesh&&/Cylinder/.test(m.geometry.type)&&(m.geometry.parameters.height||0)>6})[0];if(!c)return;var h=c.geometry.parameters.height;g.children.forEach(function(m){if(m===c){m.scale.y*=(h+KL)/h;m.position.y+=KL/2}else if(m.position.y>4)m.position.y+=KL});
  var s=new THREE.Mesh(new THREE.CylinderGeometry(.165,.175,1,10),bahan().awas);s.position.y=1.3;s.__h=1;g.add(s);A.tg.push([+g.position.x.toFixed(1),+g.position.z.toFixed(1)])})}
/* lampu jalan di jalur tangga digeser keluar */
function lampu(){A.lp=[];LMP10.forEach(function(m){var g=m.parent;if(!g||g.parent!==sc)return;var x=g.position.x,z=g.position.z;if(!A.area(x,z,.45))return;for(var k=.5;k<14;k+=.5)for(var s=-1;s<2;s+=2)if(!A.area(x+k*s,z,.6)&&!cols.some(function(c){return c.r<9&&Math.hypot(c.x-x-k*s,c.z-z)<c.r+.7&&Math.hypot(c.x-x,c.z-z)>.7})){g.position.x=x+k*s;cols.forEach(function(c){if(c.r<1&&Math.hypot(c.x-x,c.z-z)<.7)c.x+=k*s});(window.LPOS||[]).forEach(function(q){if(Math.hypot(q[1]-x,q[2]-z)<.7)q[1]+=k*s});A.lp.push([x,z,k*s]);return}});try{HL16.n=-1}catch(e){}}
/* ---------- peta ---------- */
A.L.forEach(function(j){EN19[j.nm]=j.en;FRONT16[j.nm]=[j.d,0]});
function peta(){A.L.forEach(function(j){var E=ujung(j,0);POI16.push([j.nm,"🌉",j.x,j.zc]);FPN16[j.nm]=[j.x-W,j.x+W,j.zc-j.n-SW,j.zc+j.s+SW,"#1f8a96"]});if(M16.st==3)M16.st=0}
var v0=vec16;vec16=function(x,mx,mz,k){var r=v0.apply(this,arguments);if(A.ok)try{A.L.forEach(function(j){function kt(q,c,m){x.fillStyle=c;x.fillRect(mx(q[0]-m),mz(q[1]-m),(q[2]-q[0]+2*m)*k,(q[3]-q[1]+2*m)*k)}var D=[j.x-W,j.zc-j.n-SW,j.x+W,j.zc+j.s+SW];j.K.forEach(function(q){kt(q,"#fff",.45)});kt(D,"#fff",.45);j.K.forEach(function(q){kt(q,"#e0563a",0)});kt(D,"#1f8a96",0)})}catch(e){}return r};
/* lahan pemain, jalan pemain, dan rumput tidak menimpa JPO */
var ok0=rsOk19;rsOk19=function(x,z){if(A.ok&&A.area(x,z,4))return"Dekat jembatan penyeberangan";return ok0.apply(this,arguments)};
var rd0=rsRoadOk19;rsRoadOk19=function(x,z){if(A.ok&&A.area(x,z,1)){try{RS4.why=t16("Ada tangga JPO","Footbridge stairs here")}catch(e){}return false}return rd0.apply(this,arguments)};
var gr0=grBad19;grBad19=function(x,z){return(A.ok&&A.area(x,z,.2))||gr0.apply(this,arguments)};
/* ---------- pasang setelah jalan, lampu, dan pangkalan selesai dibuat ---------- */
var tp=0;function pasang(dt){tp+=dt;if(PTS3.ok!==1||!K16.on||!(DPA297.ok&&PTS3.lampu||tp>25))return;A.ok=2;A.L.forEach(function(j){j.K=kaki(j)});papanNama();A.L.forEach(model);listrik();lampu();peta();A.ok=1;GRN=-1;try{grApply19()}catch(e){}try{document.fonts.load('800 100px "Bricolage Grotesque"').then(papanNama)}catch(e){}}
var cd=cdTick12;cdTick12=function(dt){var r=cd.apply(this,arguments);if(!A.ok&&S.on)try{pasang(dt)}catch(e){A.ok=0;tp=-1e9;errOnce("jpo",e)}return r};
A.lok=lok;A.tinggi=tinggi;A.ujung=ujung;A.ST=ST;A.rapat=rapat;return A})();
