
/* V313: burung berbentuk wajar: badan ramping, ekor kipas, sayap dua ruas yang mengepak lentur, sayap terlipat saat hinggap */
var BURUNG13=(function(){"use strict";var G=[],W=[
 {a:0x8b94a3,b:0xc9ced6,s:0x565e6c,u:0x2f3540,p:0x7b5b86,k:0xd89a4a},   /* merpati */
 {a:0x8a5c36,b:0xeadcc4,s:0x6b4425,u:0x3d2716,p:0x5c3a1e,k:0x4a4038},   /* pipit */
 {a:0x2c3550,b:0xf0ede4,s:0x222a42,u:0x141a2b,p:0x7a3324,k:0x2a2a2a},  /* walet */
 {a:0x4b3422,b:0x7d5f42,s:0x3b2817,u:0x1a110a,p:0xe9dfc9,k:0xe0b030,w:1.36},   /* elang */
 {a:0xf3f3ef,b:0xffffff,s:0xe9ebec,u:0xcfd6db,p:0xf3f3ef,k:0xe8a93a,w:1.05}];  /* kuntul */
function bangun(j){if(G[j])return G[j];var C=W[j],c=new THREE.Color(),c2=new THREE.Color();
 function buat(){return{p:[],c:[],i:[]}}
 function jadi(o){var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(o.p,3));g.setAttribute("color",new THREE.Float32BufferAttribute(o.c,3));g.setIndex(o.i);g.computeVertexNormals();return g}
 var B=buat(),i,k,n=10,R=[[-.62,.03,.02],[-.5,.085,.02],[-.3,.155,0],[-.05,.205,-.01],[.16,.195,0],[.32,.145,.035],[.41,.105,.07],[.5,.118,.1],[.6,.1,.105],[.675,.045,.095],[.69,.005,.093]];
 R.forEach(function(q,m){for(k=0;k<=n;k++){var a=k/n*Math.PI*2,y=Math.sin(a);B.p.push(Math.cos(a)*q[1]*.94,q[2]+y*q[1],q[0]);c.setHex(q[0]>.3&&q[0]<.44?C.p:C.a);c2.setHex(C.b);c.lerp(c2,y<-.15?Math.min(1,(-.15-y)*2.2):0);B.c.push(c.r,c.g,c.b)}});
 for(i=0;i<R.length-1;i++)for(k=0;k<n;k++){var q=i*(n+1)+k;B.i.push(q,q+n+1,q+1,q+1,q+n+1,q+n+2)}
 function rata(o,P,h){var b=o.p.length/3;P.forEach(function(v){o.p.push(v[0],v[1],v[2]);c.setHex(v[3]!=null?v[3]:h);o.c.push(c.r,c.g,c.b)});for(var m=1;m<P.length-1;m++)o.i.push(b,b+m,b+m+1)}
 rata(B,[[.032,.1,.66],[0,.125,.67],[-.032,.1,.66],[0,.085,.8]],C.k);rata(B,[[.032,.1,.66],[-.032,.1,.66],[0,.078,.66],[0,.085,.8]],C.k);
 [-1,1].forEach(function(s){rata(B,[[s*.088,.135,.6],[s*.094,.118,.575],[s*.094,.118,.61]],0x101010)});
 var L=j==2?[[0,-.86],[.09,-1.08],[.15,-1.04],[.12,-.6]]:[[0,-1.02],[.09,-1.03],[.17,-.99],[.075,-.55]];
 rata(B,[[0,.03,-.5,C.a],[L[3][0],.028,L[3][1]+.08,C.a],[L[2][0],.02,L[2][1],C.u],[L[1][0],.02,L[1][1],C.u],[L[0][0],.02,L[0][1],C.u],[-L[1][0],.02,L[1][1],C.u],[-L[2][0],.02,L[2][1],C.u],[-L[3][0],.028,L[3][1]+.08,C.a]]);
 /* sayap dalam dan luar */
 var D=buat(),U=buat(),z=j==2?1.12:1,cw=C.w||1;
 [[0,.62,.22,-.05],[0,.62,-.05,-.27]].forEach(function(b,m){for(var s=0;s<4;s++){var x0=s*.15*z,x1=(s+1)*.15*z,f=function(x){return Math.sin(x/.6/z*Math.PI)*.05};rata(D,[[x0,.012,b[2]+(m?0:f(x0)),m?C.s:C.a],[x1,.012,b[2]+(m?0:f(x1)),m?C.s:C.a],[x1,m?0:.018,b[3]-(m?(s%2?.0:.025):0),m?C.u:C.s],[x0,m?0:.018,b[3],m?C.u:C.s]])}});
 var T=[[0,.22,-.27],[.16,.2,-.3],[.32,.13,-.33],[.48,.03,-.35],[.62,-.09,-.34],[.74,-.24,-.32]];for(i=0;i<T.length-1;i++){var t0=T[i],t1=T[i+1],s0=j==2?1.25:1;rata(U,[[t0[0]*s0,.012,t0[1],C.s],[t1[0]*s0,.008,t1[1],C.s],[t1[0]*s0-.012,0,t1[2]-.035,C.u],[t0[0]*s0+.045,0,t0[2]-.045,C.u],[t0[0]*s0,.006,t0[2]+.03,C.u]])}
 /* sayap terlipat */
 var F=buat();[-1,1].forEach(function(s){for(var m=0;m<5;m++){var a=m/5,b=(m+1)/5,h=function(u){return .15*Math.sin(Math.min(1,u*1.15+.12)*Math.PI)},zz=function(u){return .26-u*1.0},o=function(u){return s*(.2*Math.sqrt(Math.max(0,1-u*u*.93))+.012)};rata(F,[[o(a),.1+h(a)*.45,zz(a),C.a],[o(b),.1+h(b)*.45-b*.03,zz(b),b>.6?C.u:C.s],[o(b)*1.03,.04-h(b)*.55,zz(b),b>.6?C.u:C.s],[o(a)*1.03,.04-h(a)*.55,zz(a),C.s]])}});
 if(cw!=1)[D,U].forEach(function(o){for(var m=2;m<o.p.length;m+=3)o.p[m]*=o.p[m]<0?cw:1.05});if(j==3){for(i=0;i<3;i++){var xa=.34+i*.085,za=-.3*cw-.02;rata(U,[[xa,.004,-.1,C.s],[xa+.06,.004,-.14,C.s],[xa+.2+i*.03,.03,za-.16+i*.07,C.u],[xa+.13+i*.03,.03,za-.17+i*.07,C.u]])}}return G[j]={b:jadi(B),l:jadi(D),u:jadi(U),f:jadi(F)}}
var X={L:[],geo:bangun};
X.buat=function(g,m,i,mt,jj){var j=jj!=null?jj:[0,1,0,2,1][i%5],q=bangun(j),sk=[.27,.19,.2,1,1][j];m.scale.setScalar(sk*(.95+(i%3)*.05));m.add(new THREE.Mesh(q.b,mt));function sy(s){var w=new THREE.Group(),e=new THREE.Group();w.position.set(s*.13,.075,.03);w.add(new THREE.Mesh(q.l,mt));e.position.set(.6*(j==2?1.12:1),0,0);e.add(new THREE.Mesh(q.u,mt));w.add(e);w.e=e;var r=new THREE.Group();r.scale.x=s;r.add(w);w.position.x=.13;w.s=s;m.add(r);return w}
 var a=sy(1),b=sy(-1),f=new THREE.Mesh(q.f,mt);f.visible=false;m.add(f);g._wl=a;g._wr=b;g._f=f;g._m=m;X.L.push(g)};
/* burung langit: elang dan kawanan kuntul */
var MT=null;X.langit=function(j,sz){if(!MT)MT=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});var g=new THREE.Group(),m=new THREE.Group();g.add(m);X.buat(g,m,0,MT,j);m.scale.setScalar(sz);g.visible=false;sc.add(g);return{g:g,wl:g._wl,wr:g._wr,ph:Math.random()*6.28,b13:1}};
if(typeof skFrame18=="function"){var sk=skFrame18;skFrame18=function(){var r=sk.apply(this,arguments);try{var f=function(b){if(!b.b13||!b.g.visible)return;var a=b.wl.rotation.z,v=a-(b.a0==null?a:b.a0);b.a0=a;b.wr.rotation.z=a;b.e=(b.e||0)+(Math.max(-.5,Math.min(.45,-v*4.5-.05))-(b.e||0))*.25;b.wl.e.rotation.z=b.wr.e.rotation.z=b.e;b.wl.rotation.y=b.wr.rotation.y=-.1};SK18.b.forEach(f);SK18.fl.forEach(function(q){q.m.forEach(f)})}catch(e){errOnce("sk313",e)}return r}}
var kb=kbFrame16;kbFrame16=function(dt,tt){kb.apply(this,arguments);try{for(var i=0;i<KBD16.b.length;i++){var b=KBD16.b[i],g=b.g;if(!g.visible||!g._f)continue;var h=b.st==2;if(g._f.visible!==h){g._f.visible=h;b.wl.visible=b.wr.visible=!h}if(h)continue;var a=b.wl.rotation.z,v=(a-(g._a||0))/Math.max(.008,dt);g._a=a;b.wr.rotation.z=a;var e=Math.max(-.75,Math.min(.55,-v*.055-.08));g._e=(g._e||0)+(e-(g._e||0))*Math.min(1,dt*16);b.wl.e.rotation.z=b.wr.e.rotation.z=g._e;b.wl.rotation.y=b.wr.rotation.y=-.12-Math.abs(g._e)*.22;g._m.position.y=-a*.05}}catch(e){errOnce("br313",e)}};
return X})();
