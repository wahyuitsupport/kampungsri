
/* V317: tombol E memilih orang yang dihadapi, warga memudar halus, sungai tidak menenggelamkan badan, titik jalur terlihat di aspal, tanda panah panel misi */
(function(){"use strict";
/* ---------- tombol E: orang yang paling dekat dan dihadapi menang, sisanya bisa dipilih ---------- */
var E={L:[],i:0,t:-1e9,key:null,kt:0,n:0},pk0=pick8,nr0=near,a0=act,TT=new THREE.Vector3(),chip=null,cin=null;window.PILIH17=E;
function sembunyi(gs,f){var H=[],i;for(i=0;i<gs.length;i++)if(gs[i].visible){H.push(gs[i]);gs[i].visible=false}try{return f()}finally{for(i=0;i<H.length;i++)H[i].visible=true}}
function sibuk(){return !S.on||S.sl||S.dr||S.talk||S.pause||S.cb||S.fi||S.nt||S.pk}
function tempur(){return document.body.classList.contains('wmb')}
function asliLain(p){try{return nearC()||nearW()||!S.own&&Math.hypot(p.x-PLOT.x,p.z-PLOT.z)<5||Math.hypot(p.x-PTG.x,p.z-PTG.z)<3.5}catch(e){return 1}}
function daftar(){var p=pl.position,P=[],C=[],i,q,g,w,d,f=[Math.sin(pl.rotation.y),Math.cos(pl.rotation.y)],L=pplList14();PC14.t=performance.now();
 for(i=0;i<L.length;i++){g=L[i].p;if(L[i].n||!vis18(g,p))continue;w=wpos14(L[i]);d=Math.hypot(w[0]-p.x,w[1]-p.z);if(d<4.7)P.push({g:g,x:w[0],z:w[1],d:d})}
 if(P.length<2){if(!P.length)return C}
 P.sort(function(a,b){return a.d-b.d});if(P.length>7)P.length=7;
 var tutup=[],o=pk0(),k,ada;
 function lagi(){if(ada)return;ada=1;NP.forEach(function(n){if(tutup.indexOf(n.g)<0&&P.some(function(q){return q.g===n.g}))tutup.push(n.g)});o=sembunyi(tutup,pk0)}if(!o)lagi();
 for(k=0;k<7&&o;k++){var pem=null,o2=null;if(/^(💬 )?Ngobrol dengan warga/.test(o.t)){w=sembunyi(tutup,nearW2);if(w){pem=P.filter(function(q){return q.g===w.g&&tutup.indexOf(q.g)<0})[0];if(pem)o={t:t16('Ngobrol dengan ','Chat with ')+WNM[WK.indexOf(w)%WNM.length]+' (E)',f:o.f}}}
  if(!pem)for(i=0;i<P.length&&!pem;i++){q=P[i];if(tutup.indexOf(q.g)>=0)continue;o2=sembunyi(tutup.concat([q.g]),pk0);if(!o2||o2.t!==o.t)pem=q}
  if(!pem){C.push({o:o,g:null,s:2.1,k:"b:"+o.t});break}
  C.push({o:o,g:pem.g,p:pem});tutup.push(pem.g);o=sembunyi(tutup,pk0);if(!o)lagi()}
 /* warga utama (Bu Sri, Pak RT, dan lainnya) memakai jalur lama */
 if(!asliLain(p))NP.forEach(function(n){if(!vis18(n.g,p)||C.some(function(c){return c.g===n.g}))return;var q=P.filter(function(a){return a.g===n.g})[0];if(q&&q.d<4.5)C.push({o:{t:(n.name=="Pak Hansip"&&isNight()&&!S.torchOwned)?"Ambil obor (E)":"Bicara: "+n.name+" (E)",f:act0},g:n.g,p:q,np:n})});
 var z=Q[S.q];C.forEach(function(c){if(!c.g)return;var q=c.p,l=q.d||1,cs=((q.x-p.x)*f[0]+(q.z-p.z)*f[1])/l;c.s=q.d+(1-cs)*1.35;if(z&&z.ty=="talk"&&z.npc&&c.o.t.indexOf(z.npc)>=0)c.s-=1.1;c.k="g"+c.g.id;if(E.cur===c.k)c.s-=.4});
 C.sort(function(a,b){return a.s-b.s});return C}
function segar(){var n=performance.now();if(n-E.t<170)return;E.t=n;E.n++;if(sibuk()||tempur()){E.L=[];E.key=null;return}
 var C=[];try{C=daftar()}catch(e){errOnce("e317",e)}E.L=C;E.i=0;if(E.key){var j=C.findIndex(function(c){return c.k===E.key});if(j<0||n>E.kt)E.key=null;else E.i=j}E.cur=C[E.i]?C[E.i].k:null}
function pilih(){segar();return !sibuk()&&E.L.length?E.L[E.i]||null:null}
E.pilih=pilih;E.segar=function(){E.t=-1e9;segar()};
function lain(c){return pplList14().map(function(q){return q.p}).filter(function(g){return g!==c.g})}
pick8=function(){if(!E.ke&&tempur())return null;if(E.ke)return E.ke.np?null:E.ke.o;var c=pilih();if(!c)return pk0.apply(this,arguments);return c.o};
act=function(){if(tempur())return;E.t=-1e9;var c=sibuk()?null:pilih(),me=this,ar=arguments;if(!c)return a0.apply(me,ar);E.ke=c;try{return sembunyi(lain(c),function(){return a0.apply(me,ar)})}finally{E.ke=null;E.t=-1e9}};
$("ac").onclick=function(){act()};
E.ganti=function(){segar();if(E.L.length<2||sibuk())return false;E.i=(E.i+1)%E.L.length;E.key=E.L[E.i].k;E.cur=E.key;E.kt=performance.now()+7000;return true};
addEventListener("keydown",function(e){if(e.code!="Tab"||e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(S.on&&!sibuk()&&E.L.length>1){e.preventDefault();if(!e.repeat)E.ganti()}});
chip=document.createElement("button");chip.id="eg17";chip.type="button";document.body.appendChild(chip);chip.addEventListener("click",function(e){e.stopPropagation();E.ganti();tanda()});
cin=new THREE.Mesh(new THREE.RingGeometry(.62,.78,28),new THREE.MeshBasicMaterial({color:0xffd45e,transparent:true,opacity:.9,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));cin.rotation.x=-Math.PI/2;cin.visible=false;cin.__h=1;cin.renderOrder=5;sc.add(cin);
function muka(x,z){var y=0;try{if(PTS3.ok===1)y=PTS3.muka(x,z)||0}catch(e){}return Math.max(y,gy10b(x,z))}
function tanda(){var c=!sibuk()&&E.L.length>1?E.L[E.i]:null,ac=$("ac");if(!c||getComputedStyle(ac).display=="none"){if(chip.style.display!="none")chip.style.display="none";cin.visible=false;return}
 var h="⇄ <span>"+t16("Ganti pilihan","Switch target")+"</span> <b>"+(E.i+1)+"/"+E.L.length+"</b>"+(MOB?"":" <kbd>Tab</kbd>");if(chip._h!==h){chip._h=h;chip.innerHTML=h}chip.style.display="flex";
 var Z=+getComputedStyle(document.body).zoom||1,r=ac.getBoundingClientRect(),w=chip.getBoundingClientRect(),hal=['vh9','hn10','lk306','jm','wm-dash','zm','qp','wm-gear','jy','ob','oc','vw','rv19','rn10','wm-btn'].map(function(i){var e=$(i);if(!e||!e.offsetWidth)return null;var c=getComputedStyle(e);return c.visibility=='hidden'||c.display=='none'?null:e.getBoundingClientRect()}).filter(Boolean),x,y,U=[[r.left+r.width/2-w.width/2,r.top-w.height-8],[r.left-w.width-10,r.top+(r.height-w.height)/2],[r.right-w.width,r.bottom+8],[r.left-w.width/2,r.top-w.height-8]];for(var i=0;i<U.length;i++){x=Math.max(8,Math.min(innerWidth-w.width-8,U[i][0]));y=U[i][1];if(y>4&&y+w.height<innerHeight-4&&!hal.some(function(q){return x<q.right+3&&x+w.width>q.left-3&&y<q.bottom+3&&y+w.height>q.top-3}))break}if(i==U.length){x=Math.max(8,Math.min(innerWidth-w.width-8,U[0][0]));y=U[0][1]}chip.style.left=Math.round(x/Z)+"px";chip.style.top=Math.round(y/Z)+"px"}
function cincin(ts){var c=!sibuk()&&E.L.length>1?E.L[E.i]:null;if(!c||!c.g||!c.g.visible){cin.visible=false;return}var p=c.g.position;cin.visible=true;cin.position.set(p.x,Math.max(p.y,muka(p.x,p.z))+.05,p.z);cin.scale.setScalar(1+.07*Math.sin(ts/230))}

/* ---------- titik jalur "Ikuti": di atas permukaan jalan yang sebenarnya ---------- */
var MX=70,TD=new THREE.InstancedMesh(new THREE.CircleGeometry(.27,14).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd23a,transparent:true,opacity:.95,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),MX),M4=new THREE.Matrix4(),tp=0;TD.count=0;TD.visible=false;TD.frustumCulled=false;TD.renderOrder=5;TD.__h=1;sc.add(TD);window.TITIK17=TD;
var PJ=null,PS=null,TT=[];
trail=function(){var P=S.fwP||[],p=pl.position,i,k;for(i=0;i<TRL.length;i++)TRL[i].visible=false;
 if(P!==PJ){PJ=P;PS=[p.x,p.z];/* titik dihitung dari ujung tujuan, jadi letaknya tetap walau jalur dihitung ulang */
  var B=[[p.x,p.z]].concat(P),L=[],s=0,mau=.7;for(i=B.length-1;i>0&&L.length<900;i--){var a=B[i],b=B[i-1],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);while(mau<=s+l&&l>0){var u=(mau-s)/l;L.push([a[0]+dx*u,0,a[1]+dz*u,i]);mau+=1.4}s+=l}
  TT=L.reverse();for(i=0;i<TT.length&&i<MX+40;i++)tinggi(TT[i]);tp=0}
 var I=(S.fwI||0)+1,q=B0=P[S.fwI||0];k=0;var gx=q?q[0]-p.x:0,gz=q?q[1]-p.z:0,gl=Math.hypot(gx,gz)||1;
 for(i=0;i<TT.length&&k<MX;i++){var t=TT[i];if(t[3]<I)continue;if(t[3]==I){var dx=t[0]-p.x,dz=t[2]-p.z;if((dx*gx+dz*gz)/gl<.95)continue}if(!t[4])tinggi(t);M4.makeTranslation(t[0],t[1],t[2]);TD.setMatrixAt(k++,M4)}
 TD.count=k;TD.instanceMatrix.needsUpdate=true;TD.visible=k>0};var B0;
function tinggi(t){var y=muka(t[0],t[2]);try{y=Math.max(y,gnd9(t[0],t[2],pl.position.y+.4))}catch(e){}t[1]=y+.045;t[4]=1}

/* ---------- sungai: kaki berdiri di dasar yang dangkal, air setinggi betis ---------- */
var SG=null;function sungaiG(){var P=SUNGAI16.S17;if(!P||!P.length)return null;var G={};P.forEach(function(s,i){var a=Math.floor((s.x-9)/6),b=Math.floor((s.x+9)/6),c=Math.floor((s.z-9)/6),d=Math.floor((s.z+9)/6);for(var x=a;x<=b;x++)for(var z=c;z<=d;z++)(G[x+","+z]=G[x+","+z]||[]).push(i)});return G}
window.AIR17=function(x,z){if(!SG){if(!SUNGAI16.ok)return null;SG=sungaiG();if(!SG)return null}var L=SG[Math.floor(x/6)+","+Math.floor(z/6)];if(!L)return null;var S0=SUNGAI16.S17,b=1e9,r=null;for(var k=0;k<L.length;k++){var i=L[k],s=S0[i],t=S0[i+1];if(!t)continue;var dx=t.x-s.x,dz=t.z-s.z,q=dx*dx+dz*dz||1,u=Math.max(0,Math.min(1,((x-s.x)*dx+(z-s.z)*dz)/q)),e=Math.hypot(x-s.x-dx*u,z-s.z-dz*u);if(e<b){b=e;r={d:e/(s.w+(t.w-s.w)*u),h:s.h+(t.h-s.h)*u}}}return r&&r.d<1.95?r:null};
var gn=gnd9;gnd9=function(x,z,y){var h=gn.apply(this,arguments),a=AIR17(x,z);if(!a||h>a.h+.35)return h;if(a.h<.06&&h>.08)return h;var t,d=a.d;
 if(d<.9)t=a.h-.2;else if(d<1.18)t=a.h-.2+(d-.9)/.28*.4;else if(d<1.4)t=a.h+.2;else t=(a.h+.2)*(1-(d-1.4)/.55);return Math.max(h,Math.max(0,t))};

/* ---------- warga dan kendaraan muncul dan hilang dengan memudar ---------- */
var F={on:true,L:[],n:0,k:0};window.PUDAR17=F;var ST=new Map(),HL=[],fr=0,rb=-1e9,POOL=new Map(),FRU=new THREE.Frustum(),PM=new THREE.Matrix4(),SP=new THREE.Sphere(),lalu=0;
function bahan(m){var a=POOL.get(m);if(!a)POOL.set(m,a=[]);var c=a.pop()||m.clone();c.copy(m);c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;c.transparent=true;c._o=m.transparent?m.opacity:1;c._m=m;return c}
function bayangan(g){var G=new THREE.Group(),R=[],Mm=new Map();G.matrixAutoUpdate=false;G.__h=1;function mt(m){var c=Mm.get(m);if(!c){c=bahan(m);Mm.set(m,c)}return c}
 (function j(o){for(var i=0;i<o.children.length;i++){var c=o.children[i];if(!c.visible||c.isLight||c.isSkinnedMesh||c.isInstancedMesh)continue;if((c.isMesh||c.isSprite)&&c.material&&!(c.isMesh&&!c.geometry.attributes.position)){var k=c.isSprite?new THREE.Sprite(mt(c.material)):new THREE.Mesh(c.geometry,Array.isArray(c.material)?c.material.map(mt):mt(c.material));if(c.isSprite)k.center.copy(c.center);k.matrixAutoUpdate=false;k.renderOrder=c.renderOrder;k.frustumCulled=false;k.__h=1;k.matrix.copy(c.matrixWorld);R.push(k,c);G.add(k)}j(c)}})(g);
 G.visible=true;return{G:G,R:R,M:Mm}}
function buang(q){sc.remove(q.G);q.M.forEach(function(c,m){var a=POOL.get(m);if(a&&a.length<4)a.push(c)})}
function terang(q,k){q.M.forEach(function(c){c.opacity=c._o*k})}
function terlihat(x,y,z,r){SP.center.set(x,y+1,z);SP.radius=r||2.4;return FRU.intersectsSphere(SP)}
function boleh(){return F.on&&S.on&&!S.pause&&!S.sl&&!S.dr&&!(window.MUAT14&&MUAT14.on)&&PTS3.ok===1&&!document.body.classList.contains("bertamu")}
function kumpul(){var L=[],K=V306.kendaraan(),i,o;for(i=0;i<sc.children.length;i++){o=sc.children[i];if(o!==pl&&o.legL&&o.armL)L.push(o)}for(i=0;i<K.length;i++)if(K[i]!==VMS&&L.indexOf(K[i])<0)L.push(K[i]);return L}
F.pra=function(c,dt){if(c!==cam)return;fr++;var ok=boleh(),X=pl.position.x,Z=pl.position.z,i,g,s,p,n=performance.now(),loncat=n-lalu>25000;lalu=n;
 if(!ok||loncat){ST.clear();for(i=0;i<F.L.length;i++)buang(F.L[i]);F.L.length=0;if(!ok)return}
 PM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);FRU.setFromProjectionMatrix(PM);
 for(i=0;i<HL.length;i++){g=HL[i];s=ST.get(g);p=g.position;var v=g.visible&&g.parent===sc&&g.scale.x>.05,d=Math.max(Math.abs(p.x-X),Math.abs(p.z-Z));
  if(!s){ST.set(g,{v:v,x:p.x,y:p.y,z:p.z,vx:0,vz:0,q:null});continue}
  var mv=Math.hypot(p.x-s.x,p.z-s.z),pindah=v&&s.v&&mv>6,dl=Math.max(Math.abs(s.x-X),Math.abs(s.z-Z));
  if(s.v&&(!v||pindah)&&s.d&&F.L.length<9&&terlihat(s.x,s.y,s.z)){/* hilang: jejak terakhir memudar sambil masih melaju sedikit */
   var q=s.q;if(q){q.k0=q.k;s.q=null}else if(dl<62&&s.J){q=s.J();F.k++}if(q){q.t=0;q.a=-1;q.vx=s.vx;q.vz=s.vz;q.D=dekatAngkot(s.x,s.z)?.3:1.25;if(q.D<1)q.vx=q.vz=0;if(F.L.indexOf(q)<0){sc.add(q.G);F.L.push(q)}}}
  else if(s.q&&!v){s.q.t=99;s.q=null}
  if(v&&(!s.v||pindah)&&d<62&&F.L.length<9&&terlihat(p.x,p.y,p.z)&&!s.q){g.updateMatrixWorld(true);var b=bayangan(g);b.t=0;b.a=1;b.k0=0;b.D=.7;b.g=g;s.q=b;sc.add(b.G);F.L.push(b);F.n++}
  if(dt>0&&v&&!pindah&&mv<3){s.vx+=((p.x-s.x)/dt-s.vx)*.3;s.vz+=((p.z-s.z)/dt-s.vz)*.3}else if(!v||pindah)s.vx=s.vz=0;
  s.v=v;s.d=v&&d<62;s.x=p.x;s.y=p.y;s.z=p.z;s.J=s.d?s.J||jejak(g):null}
 if(n-rb>320||n<rb){rb=n;HL=kumpul();ST.forEach(function(v,k){if(HL.indexOf(k)<0){if(v.q)v.q.t=99;ST.delete(k)}})}
 for(i=F.L.length-1;i>=0;i--){var q=F.L[i],j;q.t+=dt;var u=Math.min(1,q.t/q.D);if(u>=1||q.t>90){if(q.g){var s2=ST.get(q.g);if(s2&&s2.q===q)s2.q=null}buang(q);F.L.splice(i,1);continue}
  if(q.a>0){q.k=u;q.g.updateMatrixWorld(true);for(j=0;j<q.R.length;j+=2)q.R[j].matrix.copy(q.R[j+1].matrixWorld);q.sem=q.g;q.g.visible=false}
  else{q.k=(q.k0==null?1:q.k0)*(1-u*u*(3-2*u));var e=1-u;q.dx=(q.dx||0)+q.vx*e*dt;q.dz=(q.dz||0)+q.vz*e*dt;q.G.matrix.makeTranslation(q.dx,0,q.dz)}
  q.G.matrixWorldNeedsUpdate=true;q.G.updateMatrixWorld(true);terang(q,q.k)}};
/* bentuk terakhir diambil dari matrixWorld yang baru saja digambar, jadi pose langkahnya tetap */
function jejak(g){return function(){var v=g.visible;g.visible=true;var b=bayangan(g);g.visible=v;return b}}
function dekatAngkot(x,z){try{return semuaAk283().some(function(a){return a.g.visible&&Math.hypot(a.g.position.x-x,a.g.position.z-z)<4.2})}catch(e){return false}}
F.pasca=function(){for(var i=0;i<F.L.length;i++){var q=F.L[i];if(q.sem){q.sem.visible=true;q.sem=null}}};

/* ---------- panel misi: tombol panah untuk menutup ---------- */
var qp=$("qp"),b=document.createElement("button");b.id="qa17";b.type="button";b.innerHTML="<i></i>";b.setAttribute("aria-label",t16("Tutup panel misi","Hide quest panel"));b.title=t16("Geser atau ketuk untuk menutup","Swipe or tap to hide");if(qp){qp.appendChild(b);b.addEventListener("click",function(e){e.stopPropagation();if(window.MISI16)MISI16(1);if(window.TATA313)TATA313()})}
var tt=0,u0=upd;upd=function(dt,ts){var r=u0.apply(this,arguments);if(!S.on)return r;try{tt+=dt;if(tt>.12){tt=0;segar();tanda();for(var k in DB10){var u=DB10[k].userData;if(!u.b17)u.b17=[u.sx,u.sy];var f=Math.max(.3,Math.min(1,cam.position.distanceTo(DB10[k].position)/13));u.sx=u.b17[0]*f;u.sy=u.b17[1]*f}if(qp&&b.parentNode!==qp)qp.appendChild(b)}cincin(ts||performance.now());if(!S.fw&&TD.visible){TD.visible=false;TD.count=0}}catch(e){errOnce("u317",e)}return r};
})();
