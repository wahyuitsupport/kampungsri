
/* ===== PENGENDARA SEPEDA: duduk di sadel, tangan di setang, kaki berlutut mengayuh pedal =====
   Berlaku untuk sepeda warga, sepeda komplek, sepeda santai, dan tukang becak. Rute dan kecepatan tidak diubah.
   Fitur baru: panggil SPD301.pasang(g) untuk grup sepeda yang berisi 1 orang (roda di z -.55 dan .55). */
var SPD301={L:[],n:0};
(function(){
var L1=.365,L2=.365,PR=.11,UP=new THREE.Vector3(0,1,0),MF=null;
function gabung(par,A){var P=[],N=[],C=[],I=[],v=new THREE.Vector3(),c=new THREE.Color();A.forEach(function(q){var g=q[0],a=g.attributes.position,n=g.attributes.normal,b=P.length/3;c.set(q[1]);for(var i=0;i<a.count;i++){v.fromBufferAttribute(a,i);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i);N.push(v.x,v.y,v.z);C.push(c.r,c.g,c.b)}for(i=0;i<g.index.count;i++)I.push(b+g.index.getX(i));g.dispose()});
 var r=new THREE.BufferGeometry();r.setAttribute("position",new THREE.Float32BufferAttribute(P,3));r.setAttribute("normal",new THREE.Float32BufferAttribute(N,3));r.setAttribute("color",new THREE.Float32BufferAttribute(C,3));r.setIndex(I);
 var m=new THREE.Mesh(r,MF=MF||new THREE.MeshLambertMaterial({vertexColors:true}));m.castShadow=true;par.add(m);return m}
function pipa(a,b,r,c){var A=new THREE.Vector3(a[0],a[1],a[2]),B=new THREE.Vector3(b[0],b[1],b[2]),d=B.clone().sub(A),l=d.length(),g=new THREE.CylinderGeometry(r,r,l,8);g.applyMatrix4(new THREE.Matrix4().compose(A.add(B).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(UP,d.normalize()),new THREE.Vector3(1,1,1)));return[g,c]}
function kotak(w,h,d,x,y,z,c){var g=new THREE.BoxGeometry(w,h,d);g.translate(x,y,z);return[g,c]}
function kaki(g,x,hy,hz,celana,sepatu,sol,sc_,kurus){var T=new THREE.Group(),K=new THREE.Group(),F=new THREE.Group();T.position.set(x,hy,hz);K.position.y=-L1;F.position.y=-L2;g.add(T);T.add(K);K.add(F);
 var r=kurus?.082:.112;tab(T,r*1.08,r*.95,L1,celana,0,-L1/2,0,1.07);bola(K,r*.97,celana,0,0,0,1,1,1);tab(K,r*.93,r*.8,L2,celana,0,-L2/2,0,1.07);
 bola(F,.115*sc_,sepatu,0,-.01,.05,1,.72,1.42,1.1);bola(F,.12*sc_,sol,0,-.05,.05,1.03,.3,1.45);return{T:T,K:K,F:F}}
function warna(m,d){try{return m.material.color.getHex()}catch(e){return d}}
function pasang(g,becak){if(g._spd!=null)return;var R=g.children.filter(function(c){return c.armL&&c.legL});g._spd=0;if(!R.length)return;
 var rd=R[0];if(becak)rd=R.reduce(function(a,b){return b.position.z<a.position.z?b:a});else R.slice(1).forEach(function(x){g.remove(x)});
 var s=rd.scale.x,HY=.99,HZ=becak?-.5:-.25,BB=becak?[.34,-.17]:[.34,.02],i;
 /* rangka lama diganti; warna aslinya dipakai lagi */
 var cat=0x2f7fd0,bar=g.children.filter(function(c){return c.isMesh&&c.geometry.type=="BoxGeometry"});
 if(becak)bar.forEach(function(c){var p=c.position;if(Math.abs(p.x)<.01&&p.z<.01&&(p.y>.85||p.z<-.35))g.remove(c)});
 else{if(bar[0])cat=warna(bar[0],cat);bar.forEach(function(c){g.remove(c)})}
 rd.rotation.set(.1,0,0);rd.position.set(0,HY-.66*s*Math.cos(.1),HZ-.66*s*Math.sin(.1));
 /* warna celana dan sepatu; rok panjang diganti celana supaya bisa mengayuh */
 var k0=rd.legL.children,cl=warna(k0[0],0x34384a),kurus=!!rd.fem,rok=null,sp=0xc8202e,so=0xffffff,B0=[];k0.forEach(function(m){if(m.isMesh&&m.geometry.type=="SphereGeometry")B0.push(m)});if(B0[0])sp=warna(B0[0],sp);if(B0[1])so=warna(B0[1],so);
 rd.children.forEach(function(c){if(c.isMesh&&c.material&&c.material.map===TEX.batik)rok=c});if(rok){cl=new THREE.Color(warna(rok,0x5a4a6a)).multiplyScalar(.5).getHex();kurus=false;rok.visible=false;tab(rd,.262,.25,.12,cl,0,.6,0)}
 rd.legL.visible=rd.legR.visible=false;
 var kk=[kaki(g,-.125*s,HY,HZ,cl,sp,so,s,kurus),kaki(g,.125*s,HY,HZ,cl,sp,so,s,kurus)];
 /* setang diletakkan tepat di ujung tangan */
 g.updateMatrixWorld(true);var J=[],inv=new THREE.Matrix4().copy(g.matrixWorld).invert();
 [rd.armL,rd.armR].forEach(function(a,i){var q=i?1:-1,d=new THREE.Vector3(-q*.12,-.62,.78).normalize(),h=new THREE.Vector3(q*.085,-.495,0);a.rotation.set(0,0,0);a.quaternion.setFromUnitVectors(h.clone().normalize(),d);a.updateMatrixWorld(true);J.push(h.applyMatrix4(a.matrixWorld).applyMatrix4(inv))});
 var gy=(J[0].y+J[1].y)/2-.035,gz=(J[0].z+J[1].z)/2+.155,A=[],hx=becak?0:.44,by=BB[0],bz=BB[1],hit=0x222222,pk=0xb8bcc2;
 if(becak){A.push(pipa([0,.62,HZ+.02],[0,.9,HZ],.026,0x333333),pipa([0,.62,.12],[0,gy,gz+.12],.026,0x333333),pipa([0,by,bz],[0,.62,bz],.026,0x333333),pipa([0,by,bz],[0,.36,-.6],.018,0x333333))}
 else{A.push(pipa([0,by,bz],[0,.88,-.25],.026,cat),pipa([0,by,bz],[0,.74,.45],.028,cat),pipa([0,.66,-.155],[0,.86,.425],.024,cat),pipa([0,.7,.46],[0,.95,.4],.032,cat),pipa([0,.95,.4],[0,gy,gz+.13],.02,pk));
  [-.06,.06].forEach(function(x){A.push(pipa([x,by,bz],[x,.36,-.55],.015,cat),pipa([x,.36,-.55],[x*.4,.78,-.21],.013,cat),pipa([x,.36,.55],[x,.74,.455],.018,cat))});A.push(kotak(.15,.035,.07,0,.74,.455,cat),kotak(.17,.02,.34,0,.76,-.57,hit),pipa([-.06,.36,-.6],[-.06,.76,-.68],.01,hit),pipa([.06,.36,-.6],[.06,.76,-.68],.01,hit))}
 A.push(kotak(.2,.06,.17,0,.905,HZ-.07,hit),kotak(.1,.05,.18,0,.905,HZ+.08,hit));
 J.forEach(function(j,i){var x=i?Math.abs(j.x):-Math.abs(j.x);A.push(pipa([0,gy,gz+.13],[x*.8,gy,gz+.1],.017,pk),pipa([x*.8,gy,gz+.1],[x,gy,gz-.0],.017,pk),pipa([x,gy,gz+.03],[x*1.03,gy-.005,gz-.1],.027,hit))});
 gabung(g,A);
 /* pedal */
 var E=new THREE.Group();E.position.set(0,by,bz);g.add(E);var pd=[];gabung(E,[pipa([.045,0,0],[.06,0,0],.085,0x55585e),pipa([-.075,0,0],[-.075,-PR,0],.013,pk),pipa([.075,0,0],[.075,PR,0],.013,pk)]);
 [-1,1].forEach(function(q){var m=gabung(g,[kotak(.1,.022,.1,0,0,0,hit)]);m.castShadow=false;pd.push(m)});
 var o={g:g,E:E,pd:pd,kk:kk,s:s,hy:HY,hz:HZ,by:by,bz:bz,a:Math.random()*6,x:g.position.x,z:g.position.z,wh:becak?[]:g.children.filter(function(c){return c.isGroup&&c!==E&&!c.armL&&Math.abs(Math.abs(c.position.z)-.55)<.02&&c.position.y<.4&&c.children.length>2}),r0:null};
 g._spd=1;SPD301.L.push(o);SPD301.n++;kayuh(o)}
function kayuh(o){o.E.rotation.x=o.a;[0,1].forEach(function(i){var q=i?1:-1,t=o.a+(i?0:Math.PI),py=o.by+Math.cos(t)*PR,pz=o.bz+Math.sin(t)*PR,k=o.kk[i];o.pd[i].position.set(q*.135*Math.min(1,o.s+.05),py,pz);
  var ay=py+.075*o.s+.012,az=pz-.045,dy=ay-o.hy,dz=az-o.hz,d=Math.min(L1+L2-.002,Math.hypot(dy,dz)),ph=Math.atan2(dz,-dy),A=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d)))),th=ph+A,ky=-Math.cos(th)*L1,kz=Math.sin(th)*L1,ps=Math.atan2(dz-kz,-(dy-ky));k.T.rotation.x=-th;k.K.rotation.x=th-ps;k.F.rotation.x=ps})}
var T=0;
function tick(dt){T-=dt;if(T<=0){T=1;VEH.forEach(function(v){pasang(v.g,v.k=="b")});KB8.forEach(function(v){pasang(v.g)});EA.V.forEach(function(v){if(v.g._spd==null&&v.k=="m")v.g.rd?v.g._spd=0:pasang(v.g)});KV12.forEach(function(v,i){if(v.g._spd==null){if(v.g.children.filter(function(c){return c.armL}).length==2)pasang(v.g);else v.g._spd=0}})}
 SPD301.L.forEach(function(o){var g=o.g,x=g.position.x,z=g.position.z,d=Math.hypot(x-o.x,z-o.z);o.x=x;o.z=z;if(!g.visible||d>3||Math.hypot(x-pl.position.x,z-pl.position.z)>90)return;
  if(o.wh.length){var r=o.wh[0].rotation.x;if(o.r0===r&&d>1e-4)o.wh.forEach(function(w){w.rotation.x+=d/.35});o.r0=o.wh[0].rotation.x}
  if(d>1e-4){o.a=(o.a+Math.min(d,.6)/.35*.42)%(Math.PI*2);kayuh(o)}})}
var u0=upd;upd=function(dt,ts){var r=u0.apply(this,arguments);try{tick(dt)}catch(e){errOnce("spd301",e)}return r};
SPD301.pasang=pasang;SPD301.kayuh=kayuh;
})();

