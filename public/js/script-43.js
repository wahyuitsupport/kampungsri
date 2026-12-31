
/* ===== Optimasi render: benda yang diam digabung jadi sedikit perintah gambar =====
   Benda asli tidak diubah atau dihapus. Gabungan hanya masuk ke scene selama render, jadi kode game tidak pernah melihatnya.
   Bila benda bergerak, disembunyikan, atau ganti warna, ia otomatis keluar dari gabungan. OPT297.on=false = cara lama. */
var OPT297=(function(){
var A={on:true,nl:0,ng:0,nv:0,pre:pre,post:post,stat:stat},N=[],vi=0,F=0,now=0,box=new THREE.Group(),GU=new Map(),BT=new Set(),byKey=new Map(),MR=new Map(),ML=[],mi=0,KM=new Map(),
 pend=new Map(),work=[],hid=[],lay=[],busy=false,started=false,ids=1,CELL=30,T0=0,lastScan=0;
var OBC=THREE.Material.prototype.onBeforeCompile,ORB=THREE.Object3D.prototype.onBeforeRender,ORA=THREE.Object3D.prototype.onAfterRender;
var P0=THREE.Object3D.prototype,oAdd=P0.add,oRem=P0.remove,oClr=P0.clear;
box.matrixAutoUpdate=false;
function gambar(o){return o.isMesh||o.isSprite||o.isLight||o.isLine||o.isPoints||o.isCamera||o.__l?1:0}
function naik(o,d){for(var p=o;p&&p.__o;p=p.parent)p.__o.lc+=d}
function simpanT(r){var o=r.o,p=o.position,q=o.quaternion,s=o.scale;r.a=p.x;r.b1=p.y;r.c=p.z;r.d=q._x;r.e=q._y;r.f=q._z;r.g=q._w;r.h=s.x;r.i=s.y;r.j=s.z}
function beda(r){var o=r.o,p=o.position,q=o.quaternion,s=o.scale;return p.x!==r.a||p.y!==r.b1||p.z!==r.c||q._x!==r.d||q._y!==r.e||q._z!==r.f||q._w!==r.g||s.x!==r.h||s.y!==r.i||s.z!==r.j}
function lacak(o){var r={o:o,id:ids++,lc:gambar(o),hot:!o.visible||!o.matrixAutoUpdate,t:now,k:0,ch:0,b:null,vs:0,ic:0,nb:0,s:-1,x:0,mat:o.material,geo:o.geometry,pv:0,cs:o.castShadow,rs:o.receiveShadow};
 simpanT(r);if(o.isMesh){r.pv=versi(o.geometry);GU.set(o.geometry,(GU.get(o.geometry)||0)+1)}o.__o=r;N.push(r);
 if(o.armL||o.legL||o.wh||o.rotation.order!="XYZ"){r.hot=true;["armL","armR","legL","legR","hd","door"].forEach(function(k){var c=o[k];if(c&&c.isObject3D)c.__h=1});if(Array.isArray(o.wh))o.wh.forEach(function(c){if(c&&c.isObject3D)c.__h=1})}
 if(o.__h)r.hot=true;
 for(var i=0;i<o.children.length;i++)r.lc+=lacak(o.children[i]).lc;return r}
function lupa(o){var r=o.__o;if(r){if(r.b)lepas(r);if(o.isMesh)GU.set(r.geo,(GU.get(r.geo)||1)-1);r.x=1;o.__o=null}for(var i=0;i<o.children.length;i++)lupa(o.children[i])}
function keluar(p,c){if(c.__o){lepasBawah(c);var l=c.__o.lc;naik(p,-l);lupa(c)}}
P0.add=function(){var r=oAdd.apply(this,arguments);if(started&&this.__o)for(var i=0;i<arguments.length;i++){var c=arguments[i];if(c&&c.isObject3D&&c.parent===this&&!c.__o){var q=lacak(c);naik(this,q.lc)}}return r};
P0.remove=function(){if(started&&this.__o)for(var i=0;i<arguments.length;i++){var c=arguments[i];if(c&&c.parent===this&&c.__o)keluar(this,c)}return oRem.apply(this,arguments)};
P0.clear=function(){if(started&&this.__o)for(var i=0;i<this.children.length;i++)keluar(this,this.children[i]);return oClr.apply(this,arguments)};
function versi(g){var a=g&&g.attributes&&g.attributes.position;return a?(a.version||0):0}
/* ---- bahan ---- */
var FLD=["emissiveIntensity","opacity","transparent","side","shadowSide","visible","alphaTest","depthWrite","depthTest","fog","wireframe","roughness","metalness","shininess","reflectivity","flatShading","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","blending","vertexColors","toneMapped","dithering"],
 TEX=["map","emissiveMap","normalMap","bumpMap","alphaMap","roughnessMap","metalnessMap","specularMap","envMap","lightMap","aoMap","displacementMap","gradientMap"],
 UVT=TEX.filter(function(k){return k!="gradientMap"&&k!="envMap"});
function kunci(m){var s=m.type;for(var i=0;i<FLD.length;i++){var v=m[FLD[i]];s+="|"+(v===undefined?"":v)}s+="|"+(m.emissive?m.emissive.getHex():"")+"|"+(m.specular?m.specular.getHex():"");for(i=0;i<TEX.length;i++)if(m[TEX[i]])s+="|"+TEX[i]+m[TEX[i]].uuid;return s}
function bahan(m){var r=MR.get(m);if(r)return r;var ok=/^Mesh(Lambert|Phong|Standard|Basic|Toon)Material$/.test(m.type)&&m.onBeforeCompile===OBC&&!m.aoMap&&!m.lightMap&&!m.displacementMap&&!m.customProgramCacheKey_;
 var tex=false;for(var i=0;i<UVT.length;i++)if(m[UVT[i]])tex=true;r={m:m,ok:ok,tex:tex,hot:false,key:ok?kunci(m):"",r:0,g:0,b:0,u:new Set(),n:ML.length};if(m.color){r.r=m.color.r;r.g=m.color.g;r.b=m.color.b}MR.set(m,r);ML.push(r);return r}
function cekBahan(r){var m=r.m;if(!r.ok||r.u.size==0)return;var c=m.color,k;if((c&&(c.r!==r.r||c.g!==r.g||c.b!==r.b))||(((F>>3)+r.n&3)===0&&(k=kunci(m))!==r.key)){r.hot=true;segar(r);Array.from(r.u).forEach(function(q){lepas(q);q.t=now})}}
function segar(r){var m=r.m;r.key=kunci(m);r.tex=false;for(var i=0;i<UVT.length;i++)if(m[UVT[i]])r.tex=true;if(m.color){r.r=m.color.r;r.g=m.color.g;r.b=m.color.b}}
/* ---- layak digabung? ---- */
function layak(r){var o=r.o,g=o.geometry,m=o.material;if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!m||Array.isArray(m)||!g||!g.attributes)return null;
 if(o.renderOrder!==0||o.onBeforeRender!==ORB||o.onAfterRender!==ORA||o.customDepthMaterial||o.layers.mask!==1||!o.frustumCulled)return null;
 var a=g.attributes,p=a.position;if(!p||p.count<3||p.count>12000||p.isInterleavedBufferAttribute&&!p.getX||!a.normal||g.morphAttributes&&g.morphAttributes.position)return null;
 var d=g.drawRange;if(d.start!==0||(d.count!==Infinity&&d.count<(g.index?g.index.count:p.count)))return null;
 var b=bahan(m);if(!b.ok)return null;if(m.transparent||!m.visible||m.wireframe)return null;if(b.tex&&!a.uv)return null;if(m.vertexColors&&!a.color)return null;return b}
function akar(o){var p=o.parent;while(p&&p!==sc){var r=p.__o;if(!r)return null;if(r.hot)return p;p=p.parent}return p===sc?sc:null}
var M1=new THREE.Matrix4(),NM=new THREE.Matrix3(),V=new THREE.Vector3();
function matRel(o,root,out){o.updateMatrix();out.copy(o.matrix);var p=o.parent;while(p!==root){p.updateMatrix();out.premultiply(p.matrix);p=p.parent}if(root===sc){sc.updateMatrix();out.premultiply(sc.matrix)}return out}
function calon(r){var b=layak(r);if(!b){r.no=now;return}var o=r.o,root=akar(o);if(!root)return;if(root!==sc&&root.__o.s<F-20)return;
 var own=b.hot||b.tex,k=(root===sc?"S":root.__o.id)+"#"+(own?"u"+b.m.uuid:b.key)+"#"+(o.castShadow?1:0)+(o.receiveShadow?1:0);
 if(root===sc){matRel(o,root,M1);var bs=o.geometry.boundingSphere;if(!bs){o.geometry.computeBoundingSphere();bs=o.geometry.boundingSphere}V.copy(bs.center).applyMatrix4(M1);k+="#"+Math.floor(V.x/CELL)+","+Math.floor(V.z/CELL)}
 var q=pend.get(k);if(!q)pend.set(k,q={k:k,root:root,own:own,L:[]});q.L.push(r)}
/* ---- buat gabungan ---- */
function gabung(q){var L=q.L.filter(function(r){return!r.x&&!r.b&&!r.hot&&!beda(r)&&r.o.visible&&akar(r.o)===q.root&&r.o.material===r.mat&&r.o.geometry===r.geo});
 var old=byKey.get(q.k);if(old&&old.size&&L.length){var kecil=[];old.forEach(function(b){if(b.nv<6000)kecil.push(b)});if(kecil.length>=3||(L.length<2&&kecil.length))kecil.forEach(function(b){b.R.slice().forEach(function(r){if(r.b===b){lepas(r);L.push(r)}})})}
 if(L.length<2)return;
 var i=0;while(i<L.length){var nv=0,ni=0,j=i;while(j<L.length){var g=L[j].o.geometry,c=g.attributes.position.count,e=g.index?g.index.count:c;if(nv&&nv+c>16000)break;nv+=c;ni+=e;j++}satu(q,L.slice(i,j),nv,ni);i=j;if(L.length-i>1&&performance.now()-now>9){work.push({k:q.k,root:q.root,own:q.own,L:L.slice(i)});return}}}
function satu(q,L,nv,ni){if(L.length<2)return;A.ng++;A.nv+=nv;var m0=L[0].o.material,mr0=bahan(m0),uv=q.own&&mr0.tex,vc=q.own?!!m0.vertexColors:true;
 var P=new Float32Array(nv*3),Nn=new Int16Array(nv*4),C=vc?new Uint8Array(nv*4):null,U=uv?new Float32Array(nv*2):null,I=new Uint16Array(ni),v=0,ii=0,b={key:q.k,root:q.root,R:L,n:L.length,live:L.length,nv:nv};
 for(var a=0;a<L.length;a++){var r=L[a],o=r.o,g=o.geometry,at=g.attributes,p=at.position,n=at.normal||(g.computeVertexNormals(),at.normal),cl=at.color,u=at.uv,mm=o.material,mr=bahan(mm),e;matRel(o,q.root,M1);NM.getNormalMatrix(M1);e=M1.elements;var f=NM.elements,cnt=p.count;
  var cr=mr.r,cg=mr.g,cb=mr.b,ucl=mm.vertexColors&&cl;
  for(var k=0;k<cnt;k++){var x=p.getX(k),y=p.getY(k),z=p.getZ(k),w=v+k;P[w*3]=e[0]*x+e[4]*y+e[8]*z+e[12];P[w*3+1]=e[1]*x+e[5]*y+e[9]*z+e[13];P[w*3+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
   x=n.getX(k);y=n.getY(k);z=n.getZ(k);if(n.normalized){var nd=n.array instanceof Int8Array?127:n.array instanceof Int16Array?32767:1;x/=nd;y/=nd;z/=nd}
   var X=f[0]*x+f[3]*y+f[6]*z,Y=f[1]*x+f[4]*y+f[7]*z,Z=f[2]*x+f[5]*y+f[8]*z,l=Math.sqrt(X*X+Y*Y+Z*Z)||1;Nn[w*4]=X/l*32767;Nn[w*4+1]=Y/l*32767;Nn[w*4+2]=Z/l*32767;
   if(C){var R1=1,G1=1,B1=1;if(ucl){R1=cl.getX(k);G1=cl.getY(k);B1=cl.getZ(k);if(cl.normalized){var cd=cl.array instanceof Uint8Array||cl.array instanceof Uint8ClampedArray?255:cl.array instanceof Uint16Array?65535:1;R1/=cd;G1/=cd;B1/=cd}}
    if(!q.own){R1*=cr;G1*=cg;B1*=cb}C[w*4]=Math.min(255,Math.round(R1*255));C[w*4+1]=Math.min(255,Math.round(G1*255));C[w*4+2]=Math.min(255,Math.round(B1*255));C[w*4+3]=255}
   if(U){U[w*2]=u.getX(k);U[w*2+1]=u.getY(k)}}
  var ix=g.index,ic=ix?ix.count:cnt,flip=M1.determinant()<0;r.is=ii;ic-=ic%3;
  for(k=0;k<ic;k+=3){var A1=ix?ix.getX(k):k,A2=ix?ix.getX(k+1):k+1,A3=ix?ix.getX(k+2):k+2;I[ii++]=v+A1;I[ii++]=v+(flip?A3:A2);I[ii++]=v+(flip?A2:A3)}
  r.ic=ii-r.is;r.b=b;v+=cnt;naik(o,-1);if(GU.get(g)===1&&r.k<1)g.dispose();if(!q.own)mr.u.add(r)}
 var G=new THREE.BufferGeometry();G.setAttribute("position",new THREE.BufferAttribute(P,3));G.setAttribute("normal",new THREE.BufferAttribute(Nn,4,true));if(C)G.setAttribute("color",new THREE.BufferAttribute(C,4,true));if(U)G.setAttribute("uv",new THREE.BufferAttribute(U,2));G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();
 var mat;if(q.own)mat=m0;else{mat=KM.get(mr0.key);if(!mat){mat=m0.clone();if(mat.color)mat.color.setRGB(1,1,1);mat.vertexColors=true;KM.set(mr0.key,mat)}}
 var M=new THREE.Mesh(G,mat);M.castShadow=L[0].o.castShadow;M.receiveShadow=L[0].o.receiveShadow;M.matrixAutoUpdate=false;if(q.root!==sc)M.matrixWorld=q.root.matrixWorld;b.M=M;b.G=G;b.rad=G.boundingSphere.radius;
 box.children.push(M);M.parent=box;BT.add(b);var s=byKey.get(q.k);if(!s)byKey.set(q.k,s=new Set());s.add(b);var rr=q.root.__o;if(rr.nb++===0&&q.root!==sc)naik(q.root,1)}
function lepas(r){var b=r.b;if(!b)return;A.nl++;r.b=null;naik(r.o,1);var mr=MR.get(r.mat);if(mr)mr.u.delete(r);
 if(--b.live<=0){buang(b);return}
 var ix=b.G.index;ix.array.fill(0,r.is,r.is+r.ic);ix.needsUpdate=true;
 if(b.live<b.n*.45&&!b.bk){b.bk=1;b.R.slice().forEach(function(q){if(q.b===b){lepas(q);q.t=Math.min(q.t,now-tunggu(q)+200)}})}}
function buang(b){var i=box.children.indexOf(b.M);if(i>=0)box.children.splice(i,1);b.G.dispose();BT.delete(b);var s=byKey.get(b.key);if(s){s.delete(b);if(!s.size)byKey.delete(b.key)}var rr=b.root.__o;if(rr&&--rr.nb===0&&b.root!==sc)naik(b.root,-1)}
function lepasBawah(o){var r=o.__o;if(r&&r.b)lepas(r);for(var i=0;i<o.children.length;i++)lepasBawah(o.children[i])}
/* anak yang gabungannya milik leluhur di atas o */
function lepasAtas(o){var r=o.__o;if(r&&r.b&&!didalam(r.b.root,o))lepas(r);for(var i=0;i<o.children.length;i++){var c=o.children[i],q=c.__o;if(q&&q.hot&&!q.b)continue;lepasAtas(c)}}
function didalam(a,o){for(var p=a;p;p=p.parent)if(p===o)return true;return false}
function tunggu(r){return(window.MUAT14&&MUAT14.on?350:1800)*Math.pow(3,Math.min(5,r.k))}
/* ---- pemeriksaan bergilir ---- */
function cek(r){if(r.x)return;var o=r.o;
 if(!r.hot){
  if(!o.visible||!o.matrixAutoUpdate){r.hot=true;lepasAtas(o);return}
  if(beda(r)){simpanT(r);r.t=now;r.ch++;if(r.b||r.lc===0||r.ch>=3||r.sb){r.hot=true;lepasAtas(o)}return}
  if(!r.sb&&now-r.t>1800){r.sb=1}}
 if(!o.isMesh)return;
 if(o.material!==r.mat||o.geometry!==r.geo||o.castShadow!==r.cs||o.receiveShadow!==r.rs||versi(o.geometry)!==r.pv){r.cs=o.castShadow;r.rs=o.receiveShadow;if(r.b){lepas(r);r.k++}if(r.geo!==o.geometry){GU.set(r.geo,(GU.get(r.geo)||1)-1);GU.set(o.geometry,(GU.get(o.geometry)||0)+1)}r.mat=o.material;r.geo=o.geometry;r.pv=versi(o.geometry);r.t=now;return}
 if(!r.b&&!r.hot&&now-r.t>tunggu(r)&&!(r.no&&now-r.no<20000))calon(r)}
function kerja(){now=performance.now();if(window.MUAT14&&MUAT14.tahan)return;if(!started){if(!S.on)return;sc.traverse(function(o){if(o.isLight&&o.target)o.target.__l=1});started=true;lacak(sc);T0=now;return}
 var MU=window.MUAT14&&MUAT14.on,n=Math.max(300,Math.ceil(N.length/(MU?3:14))),L=N.length;for(var i=0;i<n&&L;i++){if(vi>=N.length){vi=0;putar();break}cek(N[vi++])}
 var m=Math.ceil(ML.length/8);for(i=0;i<m&&ML.length;i++){mi=(mi+1)%ML.length;cekBahan(ML[mi])}
 if(work.length){var t=performance.now(),mx=MU?45:now-T0<15000?5:2.5;while(work.length&&performance.now()-t<mx)gabung(work.pop())}}
function putar(){/* satu putaran selesai: jadwalkan gabungan baru, bersihkan catatan benda yang sudah dihapus */
 var j=0;for(var i=0;i<N.length;i++)if(!N[i].x)N[j++]=N[i];N.length=j;
 if(!work.length&&now-lastScan>(window.MUAT14&&MUAT14.on?60:700)){lastScan=now;pend.forEach(function(q){if(q.L.length>1||byKey.has(q.k))work.push(q)});work.sort(function(a,b){return a.L.length-b.L.length})}pend.clear()}
/* ---- sebelum dan sesudah render ---- */
var JH=null,KC15=null,FF15=0,V15=new THREE.Vector3();
function jauh(o){var e=o.matrixWorld.elements,R,x,z,y;if(o.isSprite){R=Math.max(Math.abs(e[0])+Math.abs(e[1])+Math.abs(e[2]),Math.abs(e[4])+Math.abs(e[5])+Math.abs(e[6]))*.6;x=e[12];y=e[13];z=e[14]}else{if(!o.frustumCulled||o.isInstancedMesh||o.isSkinnedMesh)return false;var g=o.geometry,b=g&&g.boundingSphere;if(!b)return false;var c=b.center;x=e[0]*c.x+e[4]*c.y+e[8]*c.z+e[12];y=e[1]*c.x+e[5]*c.y+e[9]*c.z+e[13];z=e[2]*c.x+e[6]*c.y+e[10]*c.z+e[14];R=b.radius*Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]))}
 x-=KC15.x;y-=KC15.y;z-=KC15.z;var d=Math.sqrt(x*x+y*y+z*z)-R;if(d<24||!(R>=0))return false;if(R/d<.0021)return true;if(d>26&&o.material&&o.material.side===1)return true;return d>FF15&&R<9&&!Array.isArray(o.material)&&o.material.fog!==false}
function jalan(o,kotor){var r=o.__o;if(!r||r.hot||kotor||!r.sb||r.wm!==1){if(o.matrixAutoUpdate)o.updateMatrix();if(o.parent===null)o.matrixWorld.copy(o.matrix);else o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix);o.matrixWorldNeedsUpdate=false;kotor=kotor||!r||r.hot;if(r)r.wm=kotor?0:(r.sb?1:0)}
 if(r){r.s=F;if(r.b||KC15&&(o.isMesh||o.isSprite)&&o.layers.mask===1&&jauh(o)){lay.push(o);o.layers.mask=0}}
 var c=o.children;for(var i=0;i<c.length;i++){var q=c[i];if(!q.visible)continue;if(JH&&o===sc&&JH(q)){hid.push(q);q.visible=false;continue}var y=q.__o;if(y&&y.lc===0){hid.push(q);q.visible=false;continue}if(q.isCamera){q.updateMatrixWorld(true);continue}jalan(q,kotor)}}
function pre(c){if(busy)return false;busy=true;F++;if(A.on&&c===cam)try{kerja()}catch(e){A.err=String(e&&e.stack||e);mati()}
 if(!A.on||!started){busy=false;return false}
 KC15=c===cam?c.position:null;JH=KC15&&window.HPJ&&HPJ.siap()?HPJ.jauh:null;if(JH)HPJ.awal();FF15=sc.fog&&sc.fog.far?sc.fog.far*1.4:1e9;jalan(sc,false);var cp=c.position,L=box.children;BT.forEach(function(b){var v=true;if(b.root!==sc){v=b.root.__o&&b.root.__o.s===F;if(v&&b.rad<2.5){var e=b.root.matrixWorld.elements,dx=e[12]-cp.x,dz=e[14]-cp.z,d=Math.sqrt(dx*dx+dz*dz);if(d>25&&b.rad/d<.0028)v=false}}if(v&&KC15&&b.rad<9&&jauh(b.M))v=false;b.M.visible=v;if(v&&KC15&&b.rad<.6){if(b.c6==null)b.c6=b.M.castShadow;if(b.c6){var m6=b.root===sc?null:b.root.matrixWorld.elements,s6=b.G.boundingSphere.center,x6=(m6?m6[12]:s6.x)-pl.position.x,z6=(m6?m6[14]:s6.z)-pl.position.z;b.M.castShadow=x6*x6+z6*z6<(b.rad<.3?100:400)}}});
 if(c===cam){var hm=(typeof MOB!="undefined"&&MOB)||(typeof pf19Tier=="function"&&pf19Tier()>0),fn=performance.now();if(A.fl){A.fd=(A.fd||16)+(Math.min(120,fn-A.fl)-(A.fd||16))*.04;A.f0=Math.min((A.f0||17)+.0004,Math.max(6,A.fd));if(A.fd>A.f0*1.14+.4){A.hm=1;A.ht=fn}else if(A.hm&&A.fd<A.f0*1.04+.3&&fn-A.ht>10000)A.hm=0}A.fl=fn;if(A.hm)hm=true;if(hm){R.shadowMap.autoUpdate=false;if(F&1)R.shadowMap.needsUpdate=true;A.sh=1}else if(A.sh){A.sh=0;R.shadowMap.autoUpdate=true}}
 if(JH)HPJ.akhir(lay,BT);sc.children.push(box);return true}
function post(){if(!busy)return;var i=sc.children.lastIndexOf(box);if(i>=0)sc.children.splice(i,1);for(i=0;i<hid.length;i++)hid[i].visible=true;for(i=0;i<lay.length;i++)lay[i].layers.mask=1;hid.length=0;lay.length=0;busy=false}
function mati(){A.on=false;R.shadowMap.autoUpdate=true;try{console.warn("optimasi dimatikan",A.err)}catch(e){}}
function stat(){var h=0,b=0;N.forEach(function(r){if(r.hot)h++;if(r.b)b++});return{node:N.length,hot:h,baked:b,batch:BT.size,mats:ML.length,mhot:ML.filter(function(m){return m.hot}).length,work:work.length,err:A.err}}
/* ketukan layar: posisi benda di dalam gabungan yang bergerak disegarkan dulu */
["intersectObject","intersectObjects"].forEach(function(k){var f=THREE.Raycaster.prototype[k];THREE.Raycaster.prototype[k]=function(a){try{(Array.isArray(a)?a:[a]).forEach(function(o){if(o&&o!==sc)o.updateWorldMatrix(true,true)})}catch(e){}return f.apply(this,arguments)}});
A.box=function(){return box.children};A.antre=function(){return work.length};A.src=function(M){var q;BT.forEach(function(b){if(b.M===M)q=b});return q?q.R.map(function(r){return r.o}):[]};
return A})();
