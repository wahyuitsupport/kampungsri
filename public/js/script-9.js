
/* ===== WARGA DI TROTOAR: jalan kaki lewat trotoar, menyeberang di zebra cross ===== */
var TRT303={n:0};
(function(){
var B=null,key="";
function dizebra(x,z,k){k=k||0;var i;
 try{for(i=0;i<ZB19.L.length;i++){var q=ZB19.L[i],dx=x-q.x,dz=z-q.z;if(q.d6){if(Math.abs(dx*q.tx+dz*q.tz)<q.h+.55-k&&Math.abs(dx*q.tz-dz*q.tx)<3.7)return true}else if(Math.abs(q.z-4)<2.9?Math.abs(dx)<1.9-k&&Math.abs(dz)<3.6:Math.hypot(dx,dz)<2.6)return true}}catch(e){}return false}
/* bagian jalan aspal lurus: [jenis, garis tengah] */
function ruas(x,z,m){m=m||0;if(Math.abs(z-4)<3.3+m&&x>-105&&x<100)return 1;if(Math.abs(x)<3.3+m&&z>-98&&z<94)return 2;if(Math.abs(z-65.7)<3.3+m&&x>3.1&&x<52)return 3;if(Math.abs(z-4)<3.3+m&&x>114&&x<174)return 1;if(PTS3.ok===1&&PTS3.baru(x,z,3.3+m))return 4;return 0}
var AK15=null,AS15="",AT15=0;function aspalK(x,z){var n=performance.now();if(n-AT15>500){AT15=n;var s=ZB19.L.length+":"+ZBX12.length+":"+PTS3.ok+":"+Math.round(ZB19.L.reduce(function(a,q){return a+q.x*3+q.z*7},0)*10);if(s!==AS15){AS15=s;AK15=new Uint8Array(1360*1080)}}var i=Math.round((x+130)*4),j=Math.round((z+120)*4);if(i<0||j<0||i>=1360||j>=1080)return ruas(x,z)&&!dizebra(x,z);var k=j*1360+i,v=AK15[k];if(!v)v=AK15[k]=ruas(i/4-130,j/4-120)&&!dizebra(i/4-130,j/4-120)?2:1;return v==2}
/* geser titik dari aspal ke trotoar terdekat */
function geser(x,z){for(var k=0;k<2;k++){if(dizebra(x,z))return[x,z];var r=ruas(x,z);if(!r)break;if(r==1)z=z<4?-.2:8.2;else if(r==2)x=x<0?-4.2:4.2;else if(r==4){var tp=PTS3.tepi(x,z,4.2);x=tp[0];z=tp[1]}else z=z<65.7?61.5:69.9}return[x,z]}
var PK14=null,PB14="";function peta(){rdBuild16();var k=GRN+":"+ZB19.L.length+":"+ZBX12.length+":"+PTS3.ok;if(B&&key===k)return B;key=k;var s=Math.round(ZB19.L.reduce(function(a,q){return a+q.x*3+q.z*7},0)*10)+":"+ZB19.L.length+":"+ZBX12.length+":"+PTS3.ok+":"+GNN,j,i,id,q;if(!PK14||PB14!==s){PB14=s;PK14=new Uint8Array(GNN*GNN);for(j=0;j<GNN;j++)for(i=0;i<GNN;i++){var x=GO+i*GCW,z=GO+j*GCW;PK14[j*GNN+i]=dizebra(x,z,.75)?1:ruas(x,z)?2:ruas(x,z,2.4)?3:0}}B=new Uint8Array(GNN*GNN);for(id=0;id<B.length;id++){q=PK14[id];B[id]=q==1?1:(q==2||RDC16[id])?2:q==3?1:0}return B}
var g0=null,pr=null,cl=null;
function cari(sx,sz,tx,tz){if(!GRD||GRN!=RC.length+cols.length)gridBuild();var P=peta(),N=GNN*GNN,s=gFree(gCell(sx,sz)),t=gFree(gCell(tx,tz)),H=[];if(!g0){g0=new Float32Array(N);pr=new Int32Array(N);cl=new Uint8Array(N)}g0.fill(1e9);pr.fill(-1);cl.fill(0);
 function hp(i){return Math.hypot(i%GNN-t[0],(i/GNN|0)-t[1])*.9}
 function push(i,f){H.push([f,i]);var k=H.length-1;while(k>0){var p=(k-1)>>1;if(H[p][0]<=H[k][0])break;var x=H[p];H[p]=H[k];H[k]=x;k=p}}
 function pop(){var a=H[0],l=H.pop();if(H.length){H[0]=l;var k=0;for(;;){var b=2*k+1,c=b+1,m=k;if(b<H.length&&H[b][0]<H[m][0])m=b;if(c<H.length&&H[c][0]<H[m][0])m=c;if(m==k)break;var x=H[m];H[m]=H[k];H[k]=x;k=m}}return a}
 var si=s[1]*GNN+s[0],ti=t[1]*GNN+t[0],it=0,ok=false;g0[si]=0;push(si,hp(si));
 while(H.length&&it++<60000){var i=pop()[1];if(cl[i])continue;cl[i]=1;if(i==ti){ok=true;break}var x=i%GNN,z=i/GNN|0;for(var dz=-1;dz<=1;dz++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dz)continue;var nx=x+dx,nz=z+dz;if(nx<0||nz<0||nx>=GNN||nz>=GNN)continue;var ni=nz*GNN+nx;if(GRD[ni]||cl[ni])continue;if(dx&&dz&&(GRD[z*GNN+nx]||GRD[nz*GNN+x]))continue;var ng=g0[i]+(dx&&dz?1.414:1)*(P[ni]==2?13:P[ni]==1?.9:1.05);if(ng<g0[ni]){g0[ni]=ng;pr[ni]=i;push(ni,ng+hp(ni))}}}
 if(!ok)return null;var A=[],k=ti;while(k>=0){A.push([GO+(k%GNN)*GCW,GO+(k/GNN|0)*GCW]);k=pr[k]}A.reverse();return A}
/* jumlah langkah di aspal sepanjang garis lurus */
function basah(a,b){var d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(d/.4)),c=0;for(var k=0;k<=n;k++)if(aspalK(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n))c++;return c}
function rute(sx,sz,tx,tz){return JPO306.pilih(rute0,basah,sx,sz,tx,tz)}
function rute0(sx,sz,tx,tz){var A=cari(sx,sz,tx,tz);if(!A)return null;TRT303.n++;TRT303.raw=A.slice();A[0]=[sx,sz];A.push([tx,tz]);var i,O=[A[0]],a=0;for(i=1;i<A.length-1;i++)if(!basah([A[i][0],A[i][1]],[A[i][0],A[i][1]])||0){}
 while(a<A.length-1){var b=Math.min(A.length-1,a+40);while(b>a+1){if(gLos(A[a],A[b])){var w=0;for(i=a;i<b;i++)w+=basah(A[i],A[i+1]);if(basah(A[a],A[b])<=w*.8)break}b--}O.push(A[b]);a=b}return O}
TRT303.rute=rute;TRT303.geser=geser;TRT303.basah=basah;
/* 1. semua warga yang memakai pencari jalan (bukan pemain, bukan kendaraan) */
var gp=gPath;gPath=function(sx,sz,tx,tz){var p=pl.position;if(S.vOn||(typeof GPV16!="undefined"&&GPV16)||Math.hypot(p.x-sx,p.z-sz)<.05){return gp(sx,sz,tx,tz)}var R=null;try{R=rute(sx,sz,tx,tz)}catch(e){errOnce("trt1",e)}if(!R)return gp(sx,sz,tx,tz);gPath.ok=true;gPath.raw=TRT303.raw;return R};gPath.ok=true;gPath.raw=[];
/* 2. rute sekali jalan per orang, dihitung bergiliran (maks 1 per 0,12 detik) */
var jd=0;
function lewat303(o,x,z,tx,tz){var r=o.r303;if(!r||Math.hypot(r.t[0]-tx,r.t[1]-tz)>.6){if(!JPO306.atas(o)&&basah([x,z],[tx,tz])<2&&!JPO306.kena(x,z,tx,tz)){o.r303=null;return[tx,tz,1]}var n=performance.now();if(n<jd){return null}jd=n+120;JPO306.siapa=o;var R=rute(x,z,tx,tz);r=o.r303={t:[tx,tz],p:R||[[x,z],[tx,tz]],i:1}}
 while(r.i<r.p.length-1&&Math.hypot(r.p[r.i][0]-x,r.p[r.i][1]-z)<(r.p[r.i][2]||.75))r.i++;var q=r.p[r.i];return[q[0],q[1],r.i>=r.p.length-1?1:0]}
/* warga yang berkeliling */
zbTarget12=function(w,g){JPO306.cur=JPO306.atas(w)?1:0;var x=g.position.x,z=g.position.z,q=lewat303(w,x,z,w.tx,w.tz);return q||[x+Math.sin(g.rotation.y)*.01,z+Math.cos(g.rotation.y)*.01,0]};
/* penumpang jalur A */
var pt=paxTick12;paxTick12=function(dt,ts){var B0=[],i,p,q;try{for(i=0;i<PL12.length;i++){p=PL12[i];if((p.st==1||p.st==2)&&!p.sit&&!p.wp&&p.tx!=null&&aspalK(p.tx,p.tz)){q=geser(p.tx,p.tz);p.tx=q[0];p.tz=q[1];if(p.st==2)p.st=1}
  if((p.st==1&&!p.wp)||p.st==5){q=lewat303(p,p.e.x,p.e.z,p.tx,p.tz);if(!q)q=[p.e.x,p.e.z+.31,0];if(!q[2]){B0.push([p,p.tx,p.tz,p.st]);p.tx=q[0];p.tz=q[1]}}else p.r303=null}}catch(e){errOnce("trt2",e)}
 var r=pt.apply(this,arguments);B0.forEach(function(b){var p=b[0];if(p.st==b[3]||p.st==0||p.st==2){if(p.st!=b[3]){p.st=b[3];if(p.r303)p.r303.i=Math.min(p.r303.p.length-1,p.r303.i+1);p.e.g.visible=true}p.tx=b[1];p.tz=b[2]}});return r};
/* penumpang jalur B/C: titik tunggu dan jalan pulang di trotoar */
var cd=cdTick12;cdTick12=function(dt,ts){var r=cd.apply(this,arguments);try{if(S.on)[AB266,AC266].forEach(function(A){A.pool.forEach(function(p){if(p.st==1&&p.tx!=null&&aspalK(p.tx,p.tz)){var q=geser(p.tx,p.tz);p.tx=q[0];p.tz=q[1];p.arr=0}
  else if(p.st==3&&!p.shopGo&&!(p.dl>0)&&p.fo==null&&aspalK(p.e.x,p.e.z)){var S0=A.S[p.stop];if(S0&&S0.nx!=null){p.e.x+=S0.nx*1.5*dt;p.e.z+=S0.nz*1.5*dt;p.e.g.position.set(p.e.x,0,p.e.z)}}})})}catch(e){errOnce("trt3",e)}return r};
/* jamaah masjid menyeberang tepat di zebra cross simpang */
var cd2=cdTick12;cdTick12=function(){try{JM8.forEach(function(j){var q=j.q;if(!q||!q.length||q._z303)return;var O=[],x=j.g.position.x,z=j.g.position.z;q.forEach(function(w){if(x*w[0]<0&&Math.abs(x)>2.6&&Math.abs(w[0])>2.6&&z>6.4&&z<9.4&&w[1]>6.4&&w[1]<9.4){var a=x<0?-1:1;O.push([a*4.2,9.5],[-a*4.2,9.5])}O.push(w);x=w[0];z=w[1]});O._z303=1;j.q=O})}catch(e){errOnce("trt5",e)}return cd2.apply(this,arguments)};
/* murid berangkat dan pulang sekolah */
var sp=stPath11;stPath11=function(s,mode){var P=sp.apply(this,arguments);if(mode=="rec"||!S.on)return P;try{var O=[],awal=mode=="out"?4:0,i,k;P.forEach(function(q){var g=geser(q[0],q[1]);q[0]=g[0];q[1]=g[1]});
 for(i=0;i<P.length;i++){if(i>awal&&(basah(P[i-1],P[i])>=2||JPO306.murid(s,P[i-1],P[i]))){var R=rute(P[i-1][0],P[i-1][1],P[i][0],P[i][1]);if(R)for(k=1;k<R.length-1;k++)O.push([R[k][0],R[k][1]])}O.push(P[i])}return O}catch(e){errOnce("trt4",e);return P}};
})();

