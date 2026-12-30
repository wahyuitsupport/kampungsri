
/* ===== V307: jembatan penyeberangan, langit malam, zebra rapi, daftar lokasi ===== */
var V307={};
/* satu mesh dari banyak kotak/tabung/prisma berwarna: hemat gambar per frame */
V307.rakit=function(){var P=[],N=[],C=[],I=[],v=new THREE.Vector3(),c=new THREE.Color(),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),S1=new THREE.Vector3(1,1,1),K={};
 function pas(g,col,x,y,z,ry,rx,rz){M.compose(new THREE.Vector3(x,y,z),Q.setFromEuler(E.set(rx||0,ry||0,rz||0)),S1);var a=g.attributes.position,n=g.attributes.normal,b=P.length/3,i;c.set(col);for(i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(M);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyQuaternion(Q);N.push(v.x,v.y,v.z);C.push(c.r,c.g,c.b)}if(g.index)for(i=0;i<g.index.count;i++)I.push(b+g.index.getX(i));else for(i=0;i<a.count;i++)I.push(b+i);g.dispose()}
 K.kotak=function(w,h,d,col,x,y,z,ry,rx,rz){pas(new THREE.BoxGeometry(w,h,d),col,x,y,z,ry,rx,rz);return K};
 K.tabung=function(r0,r1,h,s,col,x,y,z,rx,rz){pas(new THREE.CylinderGeometry(r0,r1,h,s),col,x,y,z,0,rx,rz);return K};
 /* atap pelana: lebar w (x), dalam d (z), tinggi h, punggung sejajar x */
 K.pelana=function(w,d,h,col,x,y,z,ry){var a=w/2,b=d/2,g=new THREE.BufferGeometry(),p=[-a,0,b,a,0,b,a,h,0,-a,h,0,a,0,-b,-a,0,-b,-a,h,0,a,h,0,-a,0,-b,-a,0,b,-a,h,0,a,0,b,a,0,-b,a,h,0,-a,0,-b,a,0,-b,a,0,b,-a,0,b];g.setAttribute("position",new THREE.Float32BufferAttribute(p,3));g.setIndex([0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,11,12,13,14,15,16,14,16,17]);g.computeVertexNormals();pas(g,col,x,y,z,ry);return K};
 /* atap limas (joglo): bawah w x d, atas w2 x d2 */
 K.limas=function(w,d,w2,d2,h,col,x,y,z){var a=w/2,b=d/2,e=w2/2,f=d2/2,V=[[-a,0,-b],[a,0,-b],[a,0,b],[-a,0,b],[-e,h,-f],[e,h,-f],[e,h,f],[-e,h,f]],p=[],ix=[];[[3,2,6,7],[1,0,4,5],[0,3,7,4],[2,1,5,6],[7,6,5,4],[0,1,2,3]].forEach(function(q){var s=p.length/3;q.forEach(function(k){p.push(V[k][0],V[k][1],V[k][2])});ix.push(s,s+1,s+2,s,s+2,s+3)});var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();pas(g,col,x,y,z);return K};
 K.jadi=function(mat){var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(N,3));g.setAttribute("color",new THREE.Float32BufferAttribute(C,3));g.setIndex(I);var m=new THREE.Mesh(g,mat||V307.mat||(V307.mat=new THREE.MeshLambertMaterial({vertexColors:true})));m.castShadow=true;m.receiveShadow=true;return m};
 return K};
/* ---------- jembatan penyeberangan orang ----------
 X: tengah dek, s: arah tangga (+1 timur, -1 barat), z0/z1: tengah tangga utara/selatan, w0/w1: lebar tangga */
var JPO307=(function(){/* jembatan lama diganti JPO306 (paket JPO). Ini hanya penghubung untuk modul lain */
var A={ok:0,H:4.6,n:0,L:[{n:"JPO Pangkalan Angkot",X:-79.6,z0:-1.4,z1:9.6},{n:"JPO KOPDES",X:119.6,z0:-.75,z1:9.6}]};
A.tinggi=A.warga=function(){return 0};A.lewat=function(){return null};A.dekat=function(){return false};A.dalam=function(x,z){return[x,z]};A.jaga=function(){};A.di=function(){return false};A.pasang=function(){A.ok=1};
return A})();
(function(){
var q=blk12prep;blk12prep=function(){q.apply(this,arguments);if(!JPO307.ok)return;for(var i=BL12.length-1;i>=0;i--){var o=BL12[i].o;if(BL12[i].v||!o)continue;if(o===pl){if(pl.position.y>1.3&&JPO307.di())BL12.splice(i,1)}else{var g=o.g||o.e&&o.e.g;if(g&&JPO307.warga(g,BL12[i].x,BL12[i].z)>1.3)BL12.splice(i,1)}}};
/* ---------- langit malam: bintang dan bulan lembut ---------- */
var LG=null;function langit(){var g=new THREE.Group(),n=(typeof MOB!="undefined"&&MOB)?260:420,P=[],C=[],i;for(i=0;i<n;i++){var a=Math.random()*6.283,e=.10+Math.pow(Math.random(),.8)*1.25,r=330,k=.45+Math.random()*.55,w=Math.random();P.push(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r);C.push(k*(w<.2?1:.88),k*.93,k*(w>.7?1:.86))}
 function bulat(st){var c=document.createElement("canvas");c.width=c.height=128;var x=c.getContext("2d"),d=x.createRadialGradient(64,64,0,64,64,64);st.forEach(function(s){d.addColorStop(s[0],s[1])});x.fillStyle=d;x.fillRect(0,0,128,128);return c}
 var bg=new THREE.BufferGeometry();bg.setAttribute("position",new THREE.Float32BufferAttribute(P,3));bg.setAttribute("color",new THREE.Float32BufferAttribute(C,3));
 var ms=new THREE.PointsMaterial({size:3.1,map:new THREE.CanvasTexture(bulat([[0,"rgba(255,255,255,1)"],[.25,"rgba(255,255,255,.75)"],[1,"rgba(255,255,255,0)"]])),transparent:true,opacity:0,depthWrite:false,vertexColors:true,fog:false,blending:THREE.AdditiveBlending});
 var s=new THREE.Points(bg,ms);s.frustumCulled=false;g.add(s);
 var ch=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(bulat([[0,"rgba(214,226,255,.55)"],[.22,"rgba(196,212,255,.28)"],[.6,"rgba(170,190,240,.08)"],[1,"rgba(160,180,240,0)"]])),transparent:true,opacity:0,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));ch.scale.set(120,120,1);g.add(ch);
 var c2=bulat([[0,"rgba(255,253,240,1)"],[.86,"rgba(246,240,214,1)"],[.95,"rgba(240,232,200,.7)"],[1,"rgba(240,232,200,0)"]]),x=c2.getContext("2d");x.globalCompositeOperation="source-atop";[[46,46,13,.16],[78,58,9,.13],[58,84,16,.14],[86,86,7,.12],[36,72,6,.12],[70,32,6,.1]].forEach(function(k){x.fillStyle="rgba(150,140,120,"+k[3]+")";x.beginPath();x.arc(k[0],k[1],k[2],0,7);x.fill()});
 var bl=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c2),transparent:true,opacity:0,depthWrite:false,fog:false}));bl.scale.set(26,26,1);g.add(bl);
 g.children.forEach(function(o){o.renderOrder=-5});g.visible=false;sc.add(g);LG={g:g,s:s,b:bl,h:ch,o:0}}
function malam(dt){if(!LG)langit();var h=S.h,t=h>=18.3?Math.min(1,(h-18.3)/1.2):h<4.6?1:h<5.6?1-(h-4.6):0;if(S.w=="hujan")t=0;LG.o+=(t-LG.o)*Math.min(1,dt*.8);var o=LG.o;LG.g.visible=o>.01;if(!LG.g.visible)return;var c=cam.position;LG.g.position.set(c.x,0,c.z);LG.s.rotation.y+=dt*.0012;LG.s.material.opacity=o*.8;
 var j=((h-18+24)%24)/12,a=Math.PI*(.12+.76*j),e=.22+Math.sin(Math.PI*j)*.55;LG.b.position.set(-Math.cos(a)*Math.cos(e)*300,Math.sin(e)*300,-Math.sin(a)*Math.cos(e)*300);LG.h.position.copy(LG.b.position).multiplyScalar(1.01);LG.b.material.opacity=o*.92;LG.h.material.opacity=o*.8}
V307.langit=function(){return LG};
/* ---------- zebra buatan pemain yang bertumpuk dengan zebra desa disembunyikan ---------- */
function zebraRapi(){for(var i=ZB19.L.length-1;i>=0;i--){var z=ZB19.L[i];if(z.d6||z.c7)continue;z.c7=1;if(V306.zebra.some(function(k){return Math.hypot(k.x-z.x,k.z-z.z)<8})||JPO307.L.some(function(k){return Math.abs(k.X-z.x)<9&&Math.abs(z.z-4)<6})){if(z.g)z.g.visible=false;ZB19.L.splice(i,1);V307.zbh=(V307.zbh||0)+1}}}
/* ---------- daftar lokasi: tidak dobel ---------- */
var e0=ents16;ents16=function(){var a=e0.apply(this,arguments),o=[],K={};a.forEach(function(s){var h=/halte/i.test(s.n),k=h?"h"+Math.round(s.x/4)+","+Math.round(s.z/4):s.n+Math.round(s.x/6)+","+Math.round(s.z/6);if(K[k])return;if(h&&o.some(function(q){return/halte/i.test(q.n)&&Math.hypot(q.x-s.x,q.z-s.z)<3.5}))return;K[k]=1;o.push(s)});return o};
[["Jalan Pasar","🛣️",41,32],["Jalan Bank","🛣️",86.6,-13],["Jalan Komplek Timur","🛣️",138,42.5],["Jalan Lingkar Sekolah","🛣️",-34,108],["Bundaran KOPDES","🔄",107,4.3],["Lereng Gunung","⛰️",-31,-97]].forEach(function(p){if(!POI16.some(function(q){return q[0]==p[0]}))POI16.push(p)});
/* ---------- sekali setelah dunia siap, lalu ringan ---------- */
var t=0,cd=cdTick12;cdTick12=function(dt,ts){var r=cd.apply(this,arguments);if(!S.on)return r;try{JPO307.jaga()}catch(e){errOnce("jg307",e)}try{malam(dt)}catch(e){errOnce("mlm307",e)}t+=dt;if(t<.5)return r;t=0;
 if(!JPO307.ok&&PTS3.ok===1&&PTS3.lampu&&DPA297.ok&&V306.semak!=null)try{JPO307.pasang()}catch(e){errOnce("jpo307",e)}
 if(JPO307.ok)try{zebraRapi()}catch(e){errOnce("zr307",e)}
 return r};
})();
