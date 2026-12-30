
/* ===== Angkot B/C menghindari macet lewat lajur jalan sungguhan (bukan halaman) ===== */
var JLR=(function(){
var A={cari:cari,n:0,ms:0,N:null},N=null,RB=[[107,4.3,10],[0,102.3,10],[88,44,13],[58.3,65.7,10]];
function lajur(P,own,tutup){var D=[],i,acc=9;for(i=0;i<P.length;i++){var q=P[i];if(i){acc+=Math.hypot(q[0]-P[i-1][0],q[1]-P[i-1][1])}if(acc>=2.4||own){D.push([q[0],q[1],i]);acc=0}}
 var a=N.length;D.forEach(function(q,i){var p=D[Math.max(0,i-1)],n=D[Math.min(D.length-1,i+1)],dx=n[0]-p[0],dz=n[1]-p[1],l=Math.hypot(dx,dz)||1;N.push({x:q[0],z:q[1],dx:dx/l,dz:dz/l,L:own||null,i:q[2],e:[],zn:jmZone265(q[0],q[1])})});
 for(i=a;i<N.length-1;i++){var d=Math.hypot(N[i+1].x-N[i].x,N[i+1].z-N[i].z);if(d<14)N[i].e.push([i+1,d])}if(tutup&&N.length-a>2){d=Math.hypot(N[a].x-N[N.length-1].x,N[a].z-N[N.length-1].z);if(d<14)N[N.length-1].e.push([a,d])}}
function balik(P){var S=[],i,seg=[];for(i=1;i<P.length-1;i++){var dx=P[i+1][0]-P[i-1][0],dz=P[i+1][1]-P[i-1][1],l=Math.hypot(dx,dz)||1,x=P[i][0]-dz/l*3.1,z=P[i][1]+dx/l*3.1;
  if(RB.some(function(r){return Math.hypot(x-r[0],z-r[1])<r[2]})||(Math.abs(x)<7&&z>-4&&z<12)){if(seg.length>3)S.push(seg);seg=[]}else seg.push([x,z])}if(seg.length>3)S.push(seg);return S.map(function(s){return s.reverse()})}
function bangun(){N=[];var R=route12().map(function(q){return q.x!=null?[q.x,q.z]:[q[0],q[1]]});lajur(R,null,true);
 ABL269.forEach(function(L){if(!L.P)return;lajur(L.P,L,true)});ABL269.forEach(function(L){if(L.P)balik(L.P).forEach(function(s){lajur(s,null,false)})});
 var UJ=[];try{PTS3.lajur().forEach(function(s){var a0=N.length;lajur(s,null,false);UJ.push([a0,N.length-1])})}catch(e){}
 var H=new Map(),i,j,c=9;N.forEach(function(n,i){var k=Math.floor(n.x/c)+","+Math.floor(n.z/c),q=H.get(k);if(!q)H.set(k,q=[]);q.push(i)});
 for(i=0;i<N.length;i++){var u=N[i],a=Math.floor(u.x/c),b=Math.floor(u.z/c);for(var p=-1;p<2;p++)for(var r=-1;r<2;r++){var Q=H.get((a+p)+","+(b+r));if(Q)for(j=0;j<Q.length;j++){var w=N[Q[j]],dx=w.x-u.x,dz=w.z-u.z,d=Math.hypot(dx,dz);if(d<1.2||d>9||Q[j]===i)continue;var f=(dx*u.dx+dz*u.dz)/d,g=(dx*w.dx+dz*w.dz)/d,h=u.dx*w.dx+u.dz*w.dz;if(f>.55&&g>.55&&h>-.15&&!keluarJ((u.x+w.x)/2,(u.z+w.z)/2))u.e.push([Q[j],d+4])}}}
 /* ujung jalan pintas boleh belok lebih tajam ke lajur jalan utama */
 function sambung(u,w,v){var dx=N[w].x-N[u].x,dz=N[w].z-N[u].z,d=Math.hypot(dx,dz);if(d<2.2||d>11)return;var f=(dx*N[u].dx+dz*N[u].dz)/d,g=(dx*N[w].dx+dz*N[w].dz)/d,h=N[u].dx*N[w].dx+N[u].dz*N[w].dz;if(f>.2&&g>.12&&h>-.6)N[u].e.push([w,d+6])}
 UJ.forEach(function(q){for(var w=0;w<N.length;w++){if(w<q[0]||w>q[1]){sambung(q[1],w);sambung(w,q[0])}}});
 A.N=N}
A.siapkan=function(){if(!N)bangun();return N};
function keluarJ(x,z){try{if(RB.some(function(r){return Math.hypot(x-r[0],z-r[1])<r[2]}))return false;var d=PTS3.dekat(x,z);return!d||d[0]>2.35}catch(e){return false}}
function macet(n){return n.zn>=0&&jmBad265(n.zn)}
function cari(a,AB,at){var t0=performance.now();if(!N)bangun();var s=a.s,k,q,j0=-1,j1=-1;if(JM265.badAt(a.x,a.z))return null;
 for(k=6;k<=340;k+=4){q=at(s+k);var m=JM265.badAt(q.x,q.z);if(j0<0){if(m)j0=k;else if(k>110)return null}else if(!m){if(j1<0)j1=k;else if(k-j1>=10)break}else j1=-1}
 if(j0<0||j1<0)return null;
 var n=N.length,L=AB.L,i,st=-1,bd=1e9,ds=new Float32Array(n).fill(-1);for(i=0;i<n;i++)if(N[i].L===AB){var d=((AB.C[N[i].i]-s)%L+L)%L;ds[i]=d;if(d>1&&d<bd){bd=d;st=i}}if(st<0)return null;
 var G=new Float32Array(n).fill(1e9),F=new Int32Array(n).fill(-1),HP=[[0,st]],best=null,bv=1e9;G[st]=0;
 function dorong(e){var c=HP.length;HP.push(e);while(c>0){var p=(c-1)>>1;if(HP[p][0]<=e[0])break;HP[c]=HP[p];c=p}HP[c]=e}
 function ambil(){var r=HP[0],e=HP.pop(),m=HP.length;if(m){var c=0;for(;;){var l=2*c+1;if(l>=m)break;if(l+1<m&&HP[l+1][0]<HP[l][0])l++;if(HP[l][0]>=e[0])break;HP[c]=HP[l];c=l}HP[c]=e}return r}
 while(HP.length){var e=ambil(),u=e[1];if(e[0]>G[u]+.001)continue;if(e[0]>520||e[0]-120>bv)break;
  if(ds[u]>=j1+4&&ds[u]<=j1+175){var v=e[0]-ds[u];if(v<bv&&!dekat(a,N[u])){bv=v;best=u}}
  for(i=0;i<N[u].e.length;i++){var w=N[u].e[i],g=e[0]+w[1];if(g<G[w[0]]&&!macet(N[w[0]])){G[w[0]]=g;F[w[0]]=u;dorong([g,w[0]])}}}
 A.n++;A.ms=performance.now()-t0;if(best==null||G[best]-ds[best]>300)return null;
 var P=[],u2=best;while(u2>=0){var y2=N[u2],u3=F[u2];P.unshift([y2.x,y2.z]);if(u3>=0){var x2=N[u3],cr=x2.dx*y2.dz-x2.dz*y2.dx;/* belok: lewat titik temu kedua lajur supaya tidak memotong sudut */if(Math.abs(cr)>.35){var ex=y2.x-x2.x,ez=y2.z-x2.z,tm=(ex*y2.dz-ez*y2.dx)/cr;if(tm>.3&&tm<12){var px=x2.x+x2.dx*tm,pz=x2.z+x2.dz*tm;P.unshift([(px*3+(x2.x+y2.x)/2)/4,(pz*3+(x2.z+y2.z)/2)/4])}}}u2=u3}P.unshift([a.x,a.z]);if(P.length<4)return null;
 var B=[P[0]];for(i=0;i<P.length-1;i++){var x=P[i],y=P[i+1];B.push([.75*x[0]+.25*y[0],.75*x[1]+.25*y[1]],[.25*x[0]+.75*y[0],.25*x[1]+.75*y[1]])}B.push(P[P.length-1]);
 return{P:B,C:ap278Cum(B),i:0,s2:s+ds[best],t:0,mx:G[best]/2.6+75,q:{x:a.x,z:a.z,tx:a.ux,tz:a.uz}}}
function dekat(a,n){return ABL269.some(function(L){return L.V.some(function(b){return b!==a&&b.on&&Math.hypot(b.x-n.x,b.z-n.z)<10})})}
/* dipanggil tiap frame dari angkot yang sedang berjalan: belok sebelum terjebak */
A.siap=function(a,dt,naik,jam,buat){if(naik||a.fd272)return false;a.jk=(a.jk==null?Math.random()*2:a.jk)-dt;if(a.jk>0)return false;a.jk=1.5;if(!jam(a))return false;a.jk=5;return buat(a)};
return A})();
