
/* ===== Rute truk MBG & Kopdes: lewat jalan belakang, tanpa simpang 4 ===== */
(function(){
var LP={},aktif=null;
function buat(komp){var key=komp?"K":"M";if(LP[key])return LP[key];var rd=K16.rdP;if(!rd||rd.length<10||R12.length<10)return null;
 var W=rd.map(function(q){return[q.x,q.z]}),P=[];function A(a){a.forEach(function(q){P.push(q)})}
 A([[112,2.45],[140,2.45],[178,2.45]]);A(offs12(W,1.55).slice(2,-1));
 A([[-1.55,100],[-1.55,70],[-.6,65.6],[1.2,64.5],[4,64.15],[50,64.15]]);A(arcPts12(58.3,65.7,3.05,3.62,8.95,.35));
 A([[50,67.25],[30,67.25],[5,67.25],[1.2,66.3],[-.8,64.5],[-1.55,61],[-1.55,40],[-1.55,16],[-1.55,13.5],[0,12],[1.55,13.5],[1.55,16],[1.55,39],[1.55,58],[1.55,100]]);
 A(offs12(W.slice().reverse(),1.55).slice(1,-2));A([[178,5.55],[120,5.55]]);
 if(komp){var K=kurva(NPTS10).map(function(q){return[q.x,q.z]}),iA=0,bd=1e9;K.forEach(function(q,i){var d=Math.hypot(q[0]-110,q[1]-8);if(d<bd){bd=d;iA=i}});
  var sub=K.slice(iA).filter(function(q,i){return i%3==0});A([[114,5.55],[109.5,8.2]]);A(offs12(sub,1.55).slice(2,-3));A(arc12(88,44,9.6,0,Math.PI,10).slice(1));
  A([[89.3,56],[89.3,60.8],[88.1,62.8],[86.7,60.8],[86.7,56.76]]);A(arc12(88,44,9.6,Math.PI,Math.PI*2,10).slice(1));A(offs12(sub.slice().reverse(),1.55).slice(3));A([[109.5,7]])}
 else A([[117,4]]);
 var C=[0],n=P.length;for(var i=1;i<=n;i++){var a=P[i-1],b=P[i%n];C.push(C[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
 return LP[key]={P:P,C:C,T:C[n]}}
/* titik terdekat pada rute, dengan arah yang sama bila diketahui */
function cari(L,x,z,dx,dz){var best=0,bd=1e9;for(var i=0;i<L.P.length;i++){var a=L.P[i],b=L.P[(i+1)%L.P.length],ux=b[0]-a[0],uz=b[1]-a[1],l=Math.hypot(ux,uz)||1;
  var t=Math.max(0,Math.min(1,((x-a[0])*ux+(z-a[1])*uz)/(l*l))),d=Math.hypot(a[0]+ux*t-x,a[1]+uz*t-z);if(dx!=null&&(ux*dx+uz*dz)/l<0)d+=20;if(d<bd){bd=d;best=L.C[i]+l*t}}return{s:best,d:bd}}
var rpos=vhRpos19;
vhRpos19=function(s){var L=aktif||buat(false);if(!L)return rpos(s);s=((s%L.T)+L.T)%L.T;var lo=0,hi=L.P.length-1;while(lo<hi){var m=(lo+hi+1)>>1;if(L.C[m]<=s)lo=m;else hi=m-1}
 var a=L.P[lo],b=L.P[(lo+1)%L.P.length],u=(s-L.C[lo])/((L.C[lo+1]-L.C[lo])||1);return{x:a[0]+(b[0]-a[0])*u,z:a[1]+(b[1]-a[1])*u,dx:b[0]-a[0],dz:b[1]-a[1],i:lo}};
function titik(idx){var a=R12[idx],b=R12[(idx+1)%R12.length];return[a[0],a[1],b[0]-a[0],b[1]-a[1]]}
var toR=vhToRoute19;
vhToRoute19=function(v,idx,dw,after){var t=titik(idx),g=v.g.position,M0=buat(false);if(!M0)return toR.apply(this,arguments);
 var komp=(t[0]>80&&t[1]>20)||cari(M0,g.x,g.z).d>6,L=buat(komp),ry=v.g.rotation.y;v.komp=komp;
 v.s=cari(L,g.x,g.z,Math.sin(ry),Math.cos(ry)).s;var tg=cari(L,t[0],t[1],t[2],t[3]).s,fd=((tg-v.s)%L.T+L.T)%L.T;v.tgt=v.s+fd-(dw||0);v.dw=dw||0;v.after=after||null};
var ex=vhExit19;
vhExit19=function(v){ex.apply(this,arguments);var L=buat(!!v.komp);if(L){var q=R12[vhJoin19(v.slot[0]+7)];v.js=cari(L,q[0],q[1],1,0).s}};
var step=vhStep19;
vr264=function(){};
vhStep19=function(v,dt){v.keep=1;aktif=buat(!!v.komp);try{return step.apply(this,arguments)}finally{aktif=null}};
})();
