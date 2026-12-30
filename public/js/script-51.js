
/* Pengaturan khusus HP. Di PC modul ini langsung berhenti, jadi tidak ada yang berubah. */
(function(){"use strict";
if(typeof MOB==="undefined"||!MOB)return;
var KEY="kbs_hp2",now=0;
/* tajam 0..2, jarak 0..2 (2 = asli), sisanya 1/0 */
var PRE={ringan:{tajam:0,bayang:0,garis:0,lampu:0,hias:0,jarak:0,warga:0,f30:1},
 lancar:{tajam:1,bayang:0,garis:0,lampu:0,hias:1,jarak:1,warga:0,f30:1},
 bagus:{tajam:2,bayang:1,garis:1,lampu:1,hias:1,jarak:2,warga:1,f30:0}};
var CFG=Object.assign({m:"lancar"},PRE.lancar);
try{var s0=JSON.parse(localStorage.getItem(KEY)||"{}");if(/^(ringan|lancar|bagus|sendiri|asli)$/.test(s0.m))for(var k0 in CFG)if(typeof s0[k0]===typeof CFG[k0])CFG[k0]=s0[k0]}catch(e){}
function simpan(){try{localStorage.setItem(KEY,JSON.stringify(CFG))}catch(e){}}
function aktif(){return CFG.m!=="asli"}
function muat(){return !!(window.MUAT14&&MUAT14.on)}

/* ---- kualitas: menumpang sistem bawaan game ---- */
var tier0=pf19Tier,ratio0=pf19Ratio,name0=pf19Name;
pf19Tier=function(){return aktif()?(CFG.bayang?1:2):tier0()};
pf19Ratio=function(){return aktif()?Math.min(window.devicePixelRatio||1,[1,1.25,1.5][CFG.tajam]):ratio0()};
var NM={ringan:["Paling Ringan","Lightest"],lancar:["Lancar","Smooth"],bagus:["Bagus","Pretty"],sendiri:["Atur Sendiri","Custom"],asli:["Asli (tanpa optimasi)","Original (no optimization)"]};
pf19Name=function(){return aktif()?"HP "+t16(NM[CFG.m][0],NM[CFG.m][1]):name0()};

/* ---- lampu titik: jumlah selalu tetap supaya shader tidak dihitung ulang ---- */
var daftar=[],cadang=[],tk=-1e9,v=new THREE.Vector3();
for(var i0=0;i0<4;i0++){var l0=new THREE.PointLight(0xffffff,0,1);l0.position.set(0,-80,0);l0.userData.hp=1;sc.add(l0);cadang.push(l0)}
var add0=THREE.Object3D.prototype.add;THREE.Object3D.prototype.add=function(a){if(a&&a.isPointLight)tk=-1e9;return add0.apply(this,arguments)};
function tampak(o){for(;o;o=o.parent)if(!o.visible)return false;return true}
function pilih(K){if(now-tk>6000){tk=now;daftar=[];sc.traverse(function(o){if(o.isPointLight&&!o.userData.hp)daftar.push(o)})}
 var c=[],i;for(i=0;i<daftar.length;i++){var l=daftar[i];if(!(l.intensity>0)||!tampak(l))continue;v.setFromMatrixPosition(l.matrixWorld);var d=v.distanceToSquared(pl.position);if(d<900)c.push([l.intensity/(4+d),l])}
 c.sort(function(a,b){return b[0]-a[0]});var P=c.slice(0,K).map(function(x){return x[1]});for(i=0;P.length<K;i++)P.push(cadang[i]);return P}

/* ---- jarak pandang: benda yang sudah tertutup kabut tidak diurus sama sekali ---- */
var BD=new WeakMap(),B3=new THREE.Box3(),SP=new THREE.Sphere(),jatah=0,D=0,DW=0,cand=[],nCull=0;
function batas(){var al=Math.max(0,pl.position.y-6)*6;D=CFG.jarak===2?0:[60,85][CFG.jarak]+al;DW=CFG.warga?D:(CFG.jarak===0?34:45)+al}
function orang(q){return !!(q.legL||q.armL||q.wh)}
function ukur(q){var a={x:q.position.x,z:q.position.z,t:now+6000+Math.random()*5000,r:-1,cx:0,cz:0};BD.set(q,a);
 if(q===pl||q.isLight||q.isCamera||q.type==="Object3D"&&!q.children.length)return a;var ok=true;
 q.traverse(function(o){if(!ok)return;if(o.isLight||o.isPoints||o.isInstancedMesh||(o.isMesh||o.isSprite||o.isLine)&&!o.frustumCulled){ok=false;return}var m=o.material;if(m&&!Array.isArray(m)&&(m.fog===false||o.isSprite&&m.depthTest===false&&!orang(q)))ok=false});
 if(orang(q)){a.r=q.wh?5:2.5;a.g=1;return a}
 if(!ok)return a;B3.setFromObject(q);if(B3.isEmpty())return a;B3.getBoundingSphere(SP);
 if(!(SP.radius<32))return a;a.r=SP.radius;a.cx=SP.center.x;a.cz=SP.center.z;
 if(q.__o&&q.__o.hot){a.g=1;a.r+=Math.hypot(a.cx-a.x,a.cz-a.z);if(a.r>32)a.r=-1}return a}
function jauh(q){var a=BD.get(q),p=q.position;
 if(!a||now>a.t||!a.g&&(p.x!==a.x||p.z!==a.z)){if(!a||jatah>0){if(jatah-->-400)a=ukur(q)}}
 if(a&&a.r>=0){var o=a.g&&orang(q),lim=o?DW:D;if(lim){var dx=(a.g?p.x:a.cx)-pl.position.x,dz=(a.g?p.z:a.cz)-pl.position.z,j=lim+a.r;if(dx*dx+dz*dz>j*j){nCull++;return true}}if(o)cand.push(q)}
 else if(q===pl)cand.push(q);
 return false}

/* ---- satu orang = satu benda: potongan tubuh disatukan, tiap sendi tetap bergerak lewat "tulang" ----
   Kalau ada bagian yang berubah (muncul, hilang, ganti warna) gabungan dilepas dan orang itu digambar cara biasa dulu. */
var SK=new Map(),KM=new Map(),bisa=false,gagal=0,ID=new THREE.Matrix4(),buruk=new WeakMap(),kotak=new THREE.Group(),FR=new THREE.Frustum(),PM=new THREE.Matrix4(),OBC=THREE.Material.prototype.onBeforeCompile,tb=0,ts0=0;
try{bisa=!!R.capabilities.floatVertexTextures}catch(e){}
kotak.matrixAutoUpdate=false;
var LARANG=["normalMap","alphaMap","aoMap","lightMap","bumpMap","displacementMap","emissiveMap","specularMap","envMap","roughnessMap","metalnessMap"];
function bolehM(m){if(!m||Array.isArray(m)||m.transparent||!m.visible||m.wireframe||m.alphaTest||!/^Mesh(Toon|Lambert|Phong|Basic)Material$/.test(m.type)||m.onBeforeCompile!==OBC||!m.color)return false;for(var i=0;i<LARANG.length;i++)if(m[LARANG[i]])return false;return true}
function kunciM(m){return[m.type,m.side,m.map?m.map.uuid:0,m.gradientMap?m.gradientMap.uuid:0,m.emissive?m.emissive.getHex()+"x"+m.emissiveIntensity:0,m.specular?m.specular.getHex():0,m.shininess,m.flatShading,m.fog,m.depthTest,m.depthWrite,m.polygonOffset,m.reflectivity,m.toneMapped].join()}
function susun(root){var G={},bones=[],bi=new Map(),nodes=[],seen=new Set(),ms=[],n=0;
 (function jln(o){for(var i=0;i<o.children.length;i++){var c=o.children[i];if(!c.visible||(buruk.get(c)||0)>=3)continue;
  if(c.isMesh&&!c.isInstancedMesh&&!c.isSkinnedMesh&&!c.renderOrder&&c.layers.mask<2&&c.matrixAutoUpdate&&bolehM(c.material)&&c.geometry&&c.geometry.attributes.position&&c.geometry.attributes.normal&&!(c.geometry.morphAttributes&&c.geometry.morphAttributes.position)&&!c.geometry.attributes.position.isInterleavedBufferAttribute&&c.geometry.drawRange.start===0&&c.geometry.drawRange.count===Infinity&&(!c.material.map||c.geometry.attributes.uv))ms.push(c);
  jln(c)}})(root);
 if(ms.length<4)return null;
 ms.forEach(function(o){var rel=new THREE.Matrix4(),a=o;while(a!==root&&a.__o&&!a.__o.hot){a.updateMatrix();rel.premultiply(a.matrix);a=a.parent}
  if(!bi.has(a)){bi.set(a,bones.length);bones.push(a)}
  for(var p=o;p!==root;p=p.parent){if(seen.has(p))break;seen.add(p);nodes.push({o:p,p:p.parent,h:!!(p.__o&&p.__o.hot)})}
  var k=kunciM(o.material)+(CFG.bayang?"|"+(o.castShadow?1:0)+(o.receiveShadow?1:0):"");(G[k]=G[k]||[]).push({o:o,rel:rel,b:bi.get(a),bn:a})});
 if(bones.length>250)return null;
 var sk=new THREE.Skeleton(bones,bones.map(function(){return ID})),M=[],P=new THREE.Vector3(),NMx=new THREE.Matrix3(),W=new THREE.Matrix4();
 for(var k in G){var L=G[k],nv=0,ni=0;L.forEach(function(q){var g=q.o.geometry,c=g.attributes.position.count;nv+=c;ni+=g.index?g.index.count:c});if(nv>65000)return null;
  var m0=L[0].o.material,uv=!!m0.map,A=new Float32Array(nv*3),N=new Int16Array(nv*4),C=new Uint8Array(nv*4),U=uv?new Float32Array(nv*2):null,X=new Uint8Array(nv*4),Y=new Uint8Array(nv*4),I=new Uint16Array(ni),w=0,ii=0;
  L.forEach(function(q){var g=q.o.geometry,a=g.attributes,ps=a.position,nn=a.normal,cl=q.o.material.vertexColors&&a.color,mc=q.o.material.color,c=ps.count,s=q.bn.scale,i,st=w;NMx.getNormalMatrix(q.rel);W.multiplyMatrices(q.bn.matrixWorld,q.rel);var flip=W.determinant()<0;
   var nd=nn.normalized?(nn.array instanceof Int8Array?127:nn.array instanceof Int16Array?32767:1):1,cd=cl&&cl.normalized?(cl.array instanceof Uint16Array?65535:cl.array instanceof Float32Array?1:255):1;
   for(i=0;i<c;i++,w++){P.set(ps.getX(i),ps.getY(i),ps.getZ(i)).applyMatrix4(q.rel);A[w*3]=P.x;A[w*3+1]=P.y;A[w*3+2]=P.z;
    P.set(nn.getX(i)/nd,nn.getY(i)/nd,nn.getZ(i)/nd).applyMatrix3(NMx);P.x/=s.x*s.x||1;P.y/=s.y*s.y||1;P.z/=s.z*s.z||1;P.normalize();N[w*4]=P.x*32767;N[w*4+1]=P.y*32767;N[w*4+2]=P.z*32767;
    var r=mc.r,gg=mc.g,b=mc.b;if(cl){r*=cl.getX(i)/cd;gg*=cl.getY(i)/cd;b*=cl.getZ(i)/cd}C[w*4]=Math.min(255,Math.round(r*255));C[w*4+1]=Math.min(255,Math.round(gg*255));C[w*4+2]=Math.min(255,Math.round(b*255));C[w*4+3]=255;
    if(U){U[w*2]=a.uv.getX(i);U[w*2+1]=a.uv.getY(i)}X[w*4]=q.b;Y[w*4]=255}
   var ix=g.index,ic=ix?ix.count:c;ic-=ic%3;for(i=0;i<ic;i+=3){var a1=ix?ix.getX(i):i,a2=ix?ix.getX(i+1):i+1,a3=ix?ix.getX(i+2):i+2;I[ii++]=st+a1;I[ii++]=st+(flip?a3:a2);I[ii++]=st+(flip?a2:a3)}});
  var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(A,3));g.setAttribute("normal",new THREE.BufferAttribute(N,4,true));g.setAttribute("color",new THREE.BufferAttribute(C,4,true));if(U)g.setAttribute("uv",new THREE.BufferAttribute(U,2));g.setAttribute("skinIndex",new THREE.BufferAttribute(X,4));g.setAttribute("skinWeight",new THREE.BufferAttribute(Y,4,true));g.setIndex(new THREE.BufferAttribute(I,1));g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);
  var mk=kunciM(m0),mt=KM.get(mk);if(!mt){mt=m0.clone();mt.color.setRGB(1,1,1);mt.vertexColors=true;mt.skinning=true;KM.set(mk,mt)}
  var S1=new THREE.SkinnedMesh(g,mt);S1.matrixAutoUpdate=false;S1.frustumCulled=false;S1.castShadow=L[0].o.castShadow;S1.receiveShadow=L[0].o.receiveShadow;S1.bind(sk,ID);M.push(S1)}
 return{M:M,sk:sk,N:nodes,S:new Set(ms),L:ms.map(function(o){var c=o.material.color;return{o:o,m:o.material,g:o.geometry,v:o.geometry.attributes.position.version,r:c.r,gg:c.g,b:c.b}})}}
/* masih sama seperti saat disatukan? */
function cocok(z){var i,q,ok=true;for(i=0;i<z.N.length;i++){q=z.N[i];if(!q.o.visible){buruk.set(q.o,(buruk.get(q.o)||0)+1);ok=false}else if(q.o.parent!==q.p||!q.h&&q.o.__o&&q.o.__o.hot)ok=false}
 if(!ok)return false;for(i=0;i<z.L.length;i++){q=z.L[i];var o=q.o,m=q.m,c=m.color;if(o.material!==m||o.geometry!==q.g||q.g.attributes.position.version!==q.v||!m.visible||m.transparent)return false;if(c.r!==q.r||c.g!==q.gg||c.b!==q.b){buruk.set(o,(buruk.get(o)||0)+1);return false}}return true}
function buang(e){if(!e.z)return;e.z.M.forEach(function(m){var i=kotak.children.indexOf(m);if(i>=0)kotak.children.splice(i,1);m.geometry.dispose()});try{e.z.sk.dispose()}catch(x){}e.z=null}
function lepasSemua(){SK.forEach(buang);SK.clear()}
function pemilik(b){var p=b.root;while(p&&p.parent!==sc)p=p.parent;return p}
/* sebelum optimasi bawaan bekerja: periksa dan susun gabungan orang */
function awal(){if(!bisa||gagal>=3)return;var i,j;try{
  cam.updateMatrixWorld();PM.multiplyMatrices(cam.projectionMatrix,v4.copy(cam.matrixWorld).invert());FR.setFromProjectionMatrix(PM);
  var bangun=muat()?6:1;
  for(i=0;i<cand.length;i++){var q=cand[i],e=SK.get(q);if(!e)SK.set(q,e={z:null,t:now+(muat()?0:500+Math.random()*700),n:0,s:now});
   e.s=now;if(e.z&&!cocok(e.z)){buang(e);e.n++;e.t=now+Math.min(8000,700*Math.pow(1.6,e.n));e.b=now}else if(e.n&&now-(e.b||0)>30000){e.n--;e.b=now}
   SP.center.copy(q.position);SP.center.y+=1.2;SP.radius=q.wh?7:3.6;e.l=FR.intersectsSphere(SP);
   if(!e.z&&now>e.t&&bangun>0&&e.l){bangun--;e.z=susun(q);if(e.z)e.z.M.forEach(function(m){m.parent=kotak;m.visible=false;kotak.children.push(m)});else e.t=now+15000}}
 }catch(x){rusak(x)}}
function rusak(x){gagal++;lepasSemua();try{errOnce("hpsatu",x)}catch(y){}}
/* dipanggil dari dalam optimasi bawaan, tepat sebelum menggambar */
function akhir(lay,BT){var i,j,klaim=new Map();
 if(bisa&&gagal<3)try{
  for(i=0;i<cand.length;i++){var q=cand[i],e=SK.get(q);if(!e||!e.z)continue;var dk=CFG.bayang&&q.position.distanceToSquared(pl.position)<900;e.f=now;
   for(j=0;j<e.z.M.length;j++)e.z.M[j].visible=e.l||dk;
   for(j=0;j<e.z.L.length;j++){var o=e.z.L[j].o;if(o.layers.mask===1){lay.push(o);o.layers.mask=0}}klaim.set(q,e.z)}
  if(now-ts0>4000){ts0=now;SK.forEach(function(e,q){if(q.parent!==sc||now-e.s>45000){buang(e);SK.delete(q)}})}
  SK.forEach(function(e){if(e.z&&e.f!==now)for(var j=0;j<e.z.M.length;j++)e.z.M[j].visible=false})
 }catch(x){rusak(x);klaim.clear()}
 BT.forEach(function(b){if(!b.M.visible)return;
  if(b.root===sc){if(D&&b.rad<32){var c=b.G.boundingSphere.center,dx=c.x-pl.position.x,dz=c.z-pl.position.z,j=D+b.rad;if(dx*dx+dz*dz>j*j){b.M.visible=false;nCull++}}return}
  var z=klaim.size&&klaim.get(pemilik(b));if(!z)return;if(b.hz!==z||b.hl!==b.live){b.hz=z;b.hl=b.live;b.ho=b.R.every(function(r){return r.b!==b||z.S.has(r.o)})}if(b.ho)b.M.visible=false});
 if(!CFG.hias)try{MALAM16.G().children.forEach(function(o){if(o.isPoints&&o.layers.mask===1){lay.push(o);o.layers.mask=0}})}catch(e){}
 sc.children.push(kotak);A.klaim=klaim.size}
var v4=new THREE.Matrix4(),tf=0;
var A=window.HPJ={cfg:CFG,klaim:0,nt:350,
 siap:function(){return aktif()},
 jauh:jauh,awal:function(){awal();cand.length=0},akhir:akhir,
 /* kunci 30 FPS: gerak lebih rata dan HP tidak cepat panas */
 lewat:function(ts){if(!aktif()||!CFG.f30||muat())return false;if(ts-tf<29)return true;tf=ts;return false},
 stat:function(){var m=0;SK.forEach(function(e){if(e.z)m+=e.z.M.length});return{orang:A.klaim,mesh:m,cull:nC2,gagal:gagal,bahan:KM.size}},
 set:function(o){for(var k in o)CFG[k]=o[k];terapkan()}},nC2=0;

var render0=R.render;
R.render=function(s,c){if(s!==sc||!aktif())return render0.apply(this,arguments);
 now=performance.now();jatah=25;nCull=0;batas();
 var P=pilih(CFG.lampu?4:2),mati=[],F=null,ut=c===cam;
 function saring(l){if(P.indexOf(l)<0){mati.push(l,l.layers.mask);l.layers.mask=0}}
 daftar.forEach(saring);cadang.forEach(saring);
 if(ut&&D&&sc.fog){F=[sc.fog.near,sc.fog.far];sc.fog.far=Math.min(F[1],D+4);sc.fog.near=Math.min(F[0],D*.5)}
 kotak.parent=sc;
 try{return render0.apply(this,arguments)}finally{if(ut){var i=sc.children.lastIndexOf(kotak);if(i>=0)sc.children.splice(i,1)}if(F){sc.fog.near=F[0];sc.fog.far=F[1]}for(i=0;i<mati.length;i+=2)mati[i].layers.mask=mati[i+1];nC2=nCull}};

var bayang0=CFG.bayang;
function terapkan(){
 try{var g=!aktif()||!!CFG.garis;if(INK.visible!==g){INK.visible=g;lepasSemua()}}catch(e){}
 if(!aktif()||bayang0!==CFG.bayang)lepasSemua();bayang0=CFG.bayang;
 PF19.tier=aktif()?2:0;PF19.low=0;pf19Apply();pf19Show()}
terapkan();

/* ---- tombol: Menu > Pengaturan > Tampilan ---- */
var ui0=pf19UI;
pf19UI=function(el,bt,wide){ui0.apply(this,arguments);var T=[];
 function baris(tulis,f){var r=el("div","");r.className="row";r.style.gridColumn="1/-1";var b=bt("",function(){f();simpan();terapkan();segar()},r,true);b.style.width="100%";T.push([b,tulis])}
 function saklar(id,ic,n){baris(function(){return ic+" "+n+": "+(CFG[id]?t16("NYALA ✅","ON ✅"):t16("MATI ⛔","OFF ⛔"))},function(){CFG[id]=CFG[id]?0:1;CFG.m="sendiri"})}
 function pilihan(id,ic,n,L){baris(function(){return ic+" "+n+": "+L[CFG[id]]},function(){CFG[id]=(CFG[id]+1)%L.length;CFG.m="sendiri"})}
 wide(el("p","<b>📱 "+t16("Pengaturan HP","Phone settings")+"</b>"));
 baris(function(){return"🚀 "+t16("Mode HP: ","Phone mode: ")+t16(NM[CFG.m][0],NM[CFG.m][1])},function(){var L=["ringan","lancar","bagus","asli"];CFG.m=L[(L.indexOf(CFG.m)+1)%4];if(PRE[CFG.m])Object.assign(CFG,PRE[CFG.m])});
 wide(el("p","<small>"+t16("Pilih mode di atas, atau nyalakan dan matikan satu per satu di bawah ini.","Pick a mode above, or switch each item on and off below.")+"</small>"));
 pilihan("tajam","🔍",t16("Ketajaman","Sharpness"),[t16("Hemat","Saver"),t16("Sedang","Medium"),t16("Tajam","Sharp")]);
 pilihan("jarak","🔭",t16("Jarak pandang","View distance"),[t16("Dekat","Near"),t16("Sedang","Medium"),t16("Jauh","Far")]);
 saklar("warga","👥",t16("Warga dan kendaraan jauh","Distant people and vehicles"));
 saklar("bayang","🌗",t16("Bayangan","Shadows"));
 saklar("garis","✏️",t16("Garis tepi karakter","Character outlines"));
 saklar("lampu","💡",t16("Cahaya lampu tambahan","Extra light sources"));
 saklar("hias","🎄",t16("Lampu hias kelap-kelip","Twinkling lights"));
 saklar("f30","⏱️",t16("Kunci 30 FPS (lebih stabil, tidak cepat panas)","Lock 30 FPS (steadier, cooler phone)"));
 function segar(){T.forEach(function(q,i){q[0].textContent=q[1]();q[0].disabled=i>0&&!aktif();q[0].style.opacity=q[0].disabled?.45:1})}segar()};
})();

document.body.classList.add('v318-ready');


document.documentElement.classList.add('v318-ready');

