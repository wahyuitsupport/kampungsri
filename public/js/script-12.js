
/* ===== Lahan kampung diperluas: barat, timur, dan kiri-kanan gunung ===== */
var LHN=(function(){
var A={B:{x0:-355,x1:455,z0:-278,z1:150},ok:0,T:[],SW:[],BS:[],C:[]},B=A.B,OLD=[-114,200,-112,172],GX0=-111,GX1=196,GZ0=-109,GZ1=150,H=new Map(),CS=70;
var sd=20261224;function rnd(){sd=(sd*1664525+1013904223)>>>0;return sd/4294967296}
function gunung(x,z){return z<-96&&x>-92&&x<104}
function lereng(x,z){if(!gunung(x,z))return false;for(var i=-1;i<2;i++)for(var j=-1;j<2;j++)if(hgt10(x+i*3,z+j*3)>.05||rd10(x+i*3,z+j*3)>20)return true;return Math.abs(x+30)<8&&z>-125}
function lama(x,z){return x>OLD[0]&&x<OLD[1]&&z>OLD[2]&&z<OLD[3]}
var RV=null;function sungai(x,z){if(!RV){try{RV=kurva(NRV10)}catch(e){RV=[]}}for(var i=0;i<RV.length;i+=3){var a=RV[i].x-x,b=RV[i].z-z;if(a*a+b*b<100)return true}return false}
/* ---- letak (sama setiap kali game dibuka) ---- */
function atur(){
 [[-160,-34],[-200,-34],[-160,42],[-200,42],[-240,42],[-150,116],[-270,-70],[-310,-70],[-300,110],[-180,-170],[246,40],[286,40],[326,40],[246,96],[286,96],[360,-6],[400,-6],[300,-130],[340,-130],[404,110],[180,-210]].forEach(function(q){A.SW.push({x:q[0],z:q[1],w:34,d:26})});
 function sawah(x,z,m){return A.SW.some(function(s){return Math.abs(x-s.x)<s.w/2+m&&Math.abs(z-s.z)<s.d/2+m})}
 function kosong(x,z,m){return!lama(x,z)&&!lereng(x,z)&&!sawah(x,z,m)&&!sungai(x,z)&&!(Math.abs(z-4)<5&&x<-100&&x>-135)}
 var g=[];for(var i=0;i<16;i++)g.push([B.x0+rnd()*(B.x1-B.x0),B.z0+rnd()*(B.z1-B.z0),18+rnd()*26]);
 for(var x=B.x0-20;x<B.x1+20;x+=15)for(var z=B.z0-15;z<B.z1+14;z+=15){var px=x+rnd()*13,pz=z+rnd()*13,r=rnd(),s=.8+rnd()*.75,w=rnd(),dk=g.some(function(q){return Math.hypot(px-q[0],pz-q[1])<q[2]});if(r<(dk?.95:.4)&&kosong(px,pz,3))A.T.push({x:px,z:pz,s:s,k:w,r:rnd()*6.28})}
 for(i=0;i<1500;i++){x=B.x0+rnd()*(B.x1-B.x0);z=B.z0+rnd()*(B.z1-B.z0);w=rnd();r=rnd();if(kosong(x,z,1.5))A.BS.push({x:x,z:z,k:w,s:.6+r*.7})}
 A.T.forEach(function(t){var k=Math.floor(t.x/12)+","+Math.floor(t.z/12),L=H.get(k);if(!L)H.set(k,L=[]);L.push(t)})}
/* ---- bentuk 3D, satu mesh per petak ---- */
var ICO=new THREE.IcosahedronGeometry(1,(typeof MOB!="undefined"&&MOB)?0:1),IP=ICO.attributes.position,c1=new THREE.Color(),c2=new THREE.Color();
function bola(D,x,y,z,r,ry,ca,cb){c1.setHex(ca);c2.setHex(cb);for(var i=0;i<IP.count;i++){var a=IP.getX(i),b=IP.getY(i),c=IP.getZ(i),l=Math.sqrt(a*a+b*b+c*c)||1;a/=l;b/=l;c/=l;var j=1+.1*Math.sin(a*7+x)*Math.cos(c*6+z);D.p.push(x+a*r*j,y+b*ry*j,z+c*r*j);D.n.push(a,b,c);var t=(b+1)/2;D.c.push(c1.r+(c2.r-c1.r)*t,c1.g+(c2.g-c1.g)*t,c1.b+(c2.b-c1.b)*t)}}
function tri(D,P,n,h){c1.setHex(h);D.p.push.apply(D.p,P);for(var i=0;i<3;i++){D.n.push(n[0],n[1],n[2]);D.c.push(c1.r,c1.g,c1.b)}}
function batang(D,x,z,r,h,col){for(var i=0;i<6;i++){var a=i/6*6.2832,b=(i+1)/6*6.2832,x1=Math.cos(a),z1=Math.sin(a),x2=Math.cos(b),z2=Math.sin(b),n=[(x1+x2)/2,0,(z1+z2)/2],t=r*.62;tri(D,[x+x1*r,0,z+z1*r,x+x1*t,h,z+z1*t,x+x2*r,0,z+z2*r],n,col);tri(D,[x+x2*r,0,z+z2*r,x+x1*t,h,z+z1*t,x+x2*t,h,z+z2*t],n,col)}}
function helai(D,x,z,h,w,a,col){var c=Math.cos(a)*w,s=Math.sin(a)*w;dua(D,[x-c,0,z-s,x+c,0,z+s,x+s*1.5,h,z-c*1.5],col)}
function dua(D,P,col){tri(D,P,[0,1,0],col);tri(D,[P[0],P[1],P[2],P[6],P[7],P[8],P[3],P[4],P[5]],[0,1,0],col)}
var HJ=[[0x2c6a2a,0x5fae3c],[0x2f7434,0x6dbb45],[0x3a7a2c,0x86c24a],[0x27622f,0x4f9f42]];
function pohon(D,t){var s=t.s,q=HJ[Math.floor(t.k*3.99)],h=2.3*s,a=t.r;batang(D,t.x,t.z,.26*s,h+.6*s,0x6b4a2b);bola(D,t.x,h+1.5*s,t.z,1.75*s,1.5*s,q[0],q[1]);
 for(var i=0;i<3;i++){var b=a+i*2.1;bola(D,t.x+Math.cos(b)*1.15*s,h+.75*s+i*.22*s,t.z+Math.sin(b)*1.15*s,1.15*s,1*s,q[0],q[1])}}
function semak(D,b){var s=b.s;if(b.k<.3){bola(D,b.x,.32*s,b.z,.75*s,.55*s,0x2f7434,0x74bd48);bola(D,b.x+.6*s,.25*s,b.z+.2,.5*s,.42*s,0x2c6a2a,0x5fae3c)}
 else{var f=b.k>.82?[0xffe27a,0xffffff,0xff9ec4,0xb48cff][Math.floor(b.s*40)%4]:0;for(var i=0;i<5;i++){var a=i*1.257+b.k*9,x=b.x+Math.cos(a)*.35,z=b.z+Math.sin(a)*.35;helai(D,x,z,.5+.35*((i*7+b.s*10)%1),.08,a,i%2?0x5aa83f:0x7ac552);if(f)bola1(D,x,.55,z,.09,f)}}}
function bola1(D,x,y,z,r,h){dua(D,[x-r,y,z,x+r,y,z,x,y+r*1.6,z],h);dua(D,[x,y,z-r,x,y,z+r,x,y+r*1.6,z],h)}
function kotakS(D,x0,z0,x1,z1,h,col){var n=[0,1,0];tri(D,[x0,h,z0,x0,h,z1,x1,h,z0],n,col);tri(D,[x1,h,z0,x0,h,z1,x1,h,z1],n,col);[[x0,z0,x1,z0,0,-1],[x1,z1,x0,z1,0,1],[x0,z1,x0,z0,-1,0],[x1,z0,x1,z1,1,0]].forEach(function(q){tri(D,[q[0],0,q[1],q[0],h,q[1],q[2],0,q[3]],[q[4],0,q[5]],col);tri(D,[q[2],0,q[3],q[0],h,q[1],q[2],h,q[3]],[q[4],0,q[5]],col)})}
function sawah3(D,s){var x0=s.x-s.w/2,x1=s.x+s.w/2,z0=s.z-s.d/2,z1=s.z+s.d/2,n=[0,1,0];tri(D,[x0,.05,z0,x0,.05,z1,x1,.05,z0],n,0x6f8f78);tri(D,[x1,.05,z0,x0,.05,z1,x1,.05,z1],n,0x6f8f78);
 kotakS(D,x0-.6,z0-.6,x1+.6,z0,.24,0x8a6a42);kotakS(D,x0-.6,z1,x1+.6,z1+.6,.24,0x8a6a42);kotakS(D,x0-.6,z0,x0,z1,.24,0x8a6a42);kotakS(D,x1,z0,x1+.6,z1,.24,0x8a6a42);
 var tua=(Math.abs(s.x*7+s.z)%3)<1,st=(typeof MOB!="undefined"&&MOB)?1.9:1.45;for(var x=x0+.9;x<x1-.5;x+=st)for(var z=z0+.9;z<z1-.5;z+=st)for(var i=0;i<3;i++)helai(D,x+Math.sin(i*2+z)*.12,z+Math.cos(i*2+x)*.12,.62+.12*Math.sin(x*3+z*5),.13,i*1.05+x,tua?(i?0xd8b84a:0xb9a83e):(i?0x86c94a:0x5fae3c))}
function petak(){var M=new Map();function ambil(x,z){var a=Math.floor(x/CS),b=Math.floor(z/CS),k=a+","+b,q=M.get(k);if(!q)M.set(k,q={x:(a+.5)*CS,z:(b+.5)*CS,T:[],B:[],S:[],m:null});return q}
 A.T.forEach(function(t){ambil(t.x,t.z).T.push(t)});A.BS.forEach(function(t){ambil(t.x,t.z).B.push(t)});A.SW.forEach(function(t){ambil(t.x,t.z).S.push(t)});M.forEach(function(q){A.C.push(q)})}
var GR=new THREE.Group();
var MT=new THREE.MeshLambertMaterial({vertexColors:true});
var KJ=null;
function bangunP(q){if(!KJ||KJ.q!==q)KJ={q:q,D:{p:[],n:[],c:[]},i:0,L:q.S.map(function(s){return[sawah3,s]}).concat(q.T.map(function(t){return[pohon,t]}),q.B.map(function(b){return[semak,b]}))};
 var D=KJ.D,t0=performance.now();while(KJ.i<KJ.L.length){var e=KJ.L[KJ.i++];e[0](D,e[1]);if(performance.now()-t0>2)return}KJ=null;
 var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(D.p,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(D.n,3));g.setAttribute("color",new THREE.Float32BufferAttribute(D.c,3));
 var m=new THREE.Mesh(g,MT);m.castShadow=true;m.receiveShadow=true;m.__h=1;GR.add(m);q.m=m}
function tanah(){[[-520,-170,-440,310],[260,620,-440,310],[-170,260,-440,-170],[-170,260,170,310]].forEach(function(r){var w=r[1]-r[0],d=r[3]-r[2],t=TEX.rumput.clone();t.needsUpdate=true;t.repeat.set(w/5,d/5);var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:t,color:0xbccdaa}));m.rotation.x=-Math.PI/2;m.position.set((r[0]+r[1])/2,0,(r[2]+r[3])/2);m.receiveShadow=true;sc.add(m)})}
/* tanah gunung memakai tekstur rumput yang sama; bagian datarnya dibuang supaya rumput kampung yang terlihat */
function rumputGunung(){var m=null;sc.children.forEach(function(o){if(o.isMesh&&o.geometry.attributes.color&&o.geometry.attributes.position.count===MGN10*MGN10&&o.material.polygonOffset)m=o});if(!m)return;
 var g=m.geometry,p=g.attributes.position,c=g.attributes.color,ix=g.index.array,uv=new Float32Array(p.count*2),I=[],i,w,k,r,gg,b;
 for(i=0;i<p.count;i++){uv[i*2]=p.getX(i)/5;uv[i*2+1]=-p.getZ(i)/5;r=c.getX(i);gg=c.getY(i);b=c.getZ(i);w=Math.max(0,Math.min(1,(gg-r+.02)/.2));c.setXYZ(i,r/.42*(1-w)+.737*w,gg/.577*(1-w)+.804*w,b/.235*(1-w)+.667*w)}
 function jl(q){return rd10(p.getX(q),p.getZ(q))>25}
 for(i=0;i<ix.length;i+=3)if(p.getY(ix[i])>.03||p.getY(ix[i+1])>.03||p.getY(ix[i+2])>.03||jl(ix[i])||jl(ix[i+1])||jl(ix[i+2]))I.push(ix[i],ix[i+1],ix[i+2]);
 g.setAttribute("uv",new THREE.BufferAttribute(uv,2));g.setIndex(I);c.needsUpdate=true;var t=TEX.rumput.clone();t.needsUpdate=true;t.repeat.set(1,1);m.material.map=t;m.material.needsUpdate=true;A.gn=m;
 try{var D={pos:[],col:[],idx:[]};var n0=sc.children.length;TNH13(kurva([[-30.6,-96.8],[-30,-98],[-28.6,-101.5],[-26.8,-105],[-24.5,-107.5],[-22.4,-109.6]]),4.2);sc.children.slice(n0).forEach(function(jm){if(!jm.isMesh)return;var q=jm.geometry.attributes.position;for(i=0;i<q.count;i++)q.setY(i,q.getY(i)+Math.max(0,hgt10(q.getX(i),q.getZ(i)))+.09);q.needsUpdate=true;jm.geometry.computeBoundingSphere();jm.material=jm.material.clone();jm.material.polygonOffset=true;jm.material.polygonOffsetFactor=jm.material.polygonOffsetUnits=-6})}catch(e){}}
/* petak dibuat saat pemain mendekat, paling banyak satu per putaran, dan disembunyikan di balik kabut */
var tk=0;function tick(){if(KJ){bangunP(KJ.q);return}var p=pl.position,n=performance.now();if(n-tk<200)return;tk=n;var mk=null,md=1e9;A.C.forEach(function(q){var d=Math.max(0,Math.hypot(q.x-p.x,q.z-p.z)-50);if(q.m)q.m.visible=d<150;else if(d<175&&d<md){md=d;mk=q}});if(mk)bangunP(mk)}
/* ---- batas jalan dan pohon ---- */
A.batas=function(p){var a=Math.floor(p.x/12),b=Math.floor(p.z/12);if(!lama(p.x,p.z))for(var i=-1;i<2;i++)for(var j=-1;j<2;j++){var L=H.get((a+i)+","+(b+j));if(L)for(var k=0;k<L.length;k++){var t=L[k],dx=p.x-t.x,dz=p.z-t.z,d=Math.hypot(dx,dz),r=.3*t.s+.5;if(d<r&&d>0){p.x=t.x+dx/d*r;p.z=t.z+dz/d*r}}}
 p.x=Math.max(B.x0,Math.min(B.x1,p.x));p.z=Math.max(B.z0,Math.min(B.z1,p.z))};
/* ---- jalan otomatis ke lahan baru ---- */
function dlm(x,z){return x>=GX0&&x<=GX1&&z>=GZ0&&z<=GZ1||gunung(x,z)}
function jepit(x,z){return[Math.max(GX0+1,Math.min(GX1-1,x)),Math.max(GZ0+1,Math.min(GZ1-1,z))]}
function lurus(ax,az,bx,bz){var n=Math.ceil(Math.hypot(bx-ax,bz-az)/4);for(var i=1;i<n;i++)if(dlm(ax+(bx-ax)*i/n,az+(bz-az)*i/n))return false;return true}
var gp0=gPath;gPath=function(sx,sz,tx,tz){var a=dlm(sx,sz),b=dlm(tx,tz);if(a&&b)return gp0.apply(this,arguments);
 if(!a&&!b&&lurus(sx,sz,tx,tz)){gPath.ok=true;gPath.raw=[[sx,sz],[tx,tz]];return[[sx,sz],[tx,tz]]}
 var s=a?[sx,sz]:jepit(sx,sz),t=b?[tx,tz]:jepit(tx,tz),P=gp0.call(this,s[0],s[1],t[0],t[1]).slice();if(!a)P.unshift([sx,sz]);if(!b)P.push([tx,tz]);return P};
for(var kk in gp0)gPath[kk]=gp0[kk];
var go0=goPt16;goPt16=function(x,z,q){if(dlm(x,z)||x<B.x0||x>B.x1||z<B.z0||z>B.z1)return go0.apply(this,arguments);
 var t={x:x,z:z};A.batas(t);var d=Math.round(Math.hypot(t.x-pl.position.x,t.z-pl.position.z));try{shut()}catch(e){}S.mt16={x:t.x,z:t.z,n:t16("Titik di peta","Map point")};S.tp=S.mt16;try{fwOn()}catch(e){}if(q)return true;toast("🚶 "+t16("Menuju titik di peta","Heading to map point")+" · "+d+" m",2800)};
/* ---- peta ---- */
var v0=vec16;vec16=function(x,mx,mz,k){v0.apply(this,arguments);x.save();
 A.SW.forEach(function(s){var X=mx(s.x-s.w/2),Z=mz(s.z-s.d/2),w=s.w*k,h=s.d*k;x.fillStyle=(Math.abs(s.x*7+s.z)%3)<1?"#d3b654":"#8fcf5a";x.fillRect(X,Z,w,h);x.strokeStyle="#8a6a42";x.lineWidth=Math.max(1,.9*k);x.strokeRect(X,Z,w,h);x.strokeStyle="rgba(60,90,40,.35)";x.lineWidth=Math.max(.6,.3*k);x.beginPath();for(var i=1;i<8;i++){x.moveTo(X+2,Z+h*i/8);x.lineTo(X+w-2,Z+h*i/8)}x.stroke()});
 x.fillStyle="rgba(20,50,20,.3)";x.beginPath();A.T.forEach(function(t){var a=mx(t.x+.7),b=mz(t.z+.8),r=2.3*t.s*k;x.moveTo(a+r,b);x.arc(a,b,r,0,6.3)});x.fill();
 ["#3d7f34","#4a9440"].forEach(function(c,j){x.fillStyle=c;x.beginPath();A.T.forEach(function(t,i){if(i%2!==j)return;var a=mx(t.x),b=mz(t.z),r=2.1*t.s*k;x.moveTo(a+r,b);x.arc(a,b,r,0,6.3)});x.fill()});x.restore()};
var t0=trl10tick();function trl10tick(){try{sc.add(GR);atur();petak();tanah();rumputGunung();M16.B.x0=-364;M16.B.x1=464;var u=upd;upd=function(){var r=u.apply(this,arguments);try{tick()}catch(e){errOnce("lahan",e)}return r};A.ok=1}catch(e){A.err=String(e&&e.stack||e);try{errOnce("lahan",e)}catch(x){}}return 0}
return A})();
