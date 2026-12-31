
/* V309: mobil MBG masuk halaman sekolah, ganti rumah yang hilang */
var MBG309=(function(){
var A={n:0};
/* lintasan: busur kiri dari jalan ke gerbang, lalu lurus di jalan masuk sekolah */
function lintas(v){var r=Math.max(3.8,v.x9-33),a=r*Math.PI/2;return{r:r,a:a,n:a+(v.n?4.2:9.6)}}
function pos(v,u){var L=v.L9,t;if(u<=0)return[v.x9,v.z9,-Math.PI/2];if(u<L.a){t=u/L.r;return[v.x9-L.r*Math.sin(t),v.z9+L.r-L.r*Math.cos(t),-Math.PI/2+t]}return[v.x9-L.r,v.z9+L.r+(u-L.a),0]}
function orang(v,maju){var g=v.g,ry=g.rotation.y+(maju?0:Math.PI),b=null;try{b=blkAhead12(g.position.x,g.position.z,ry,5.6,1.1,v)}catch(e){}var p=pl.position,dx=p.x-g.position.x,dz=p.z-g.position.z,f=dx*Math.sin(ry)+dz*Math.cos(ry),s=Math.abs(dx*Math.cos(ry)-dz*Math.sin(ry));return!!(b&&b.f<5.2)||(f>0&&f<5&&s<1.6)}
/* jalan depan gerbang kosong dari kedua arah lajur selatan? */
function kosong(v){return!BL12.some(function(b){return b.v&&b.o!==v&&b.z>65.4&&b.z<70&&b.x>v.x9-9&&b.x<v.x9+17})}
A.masuk=function(v){var p=v.g.position;v.m9=1;v.s9=v.s;v.x9=p.x;v.z9=p.z;v.off=[0,0];v.u9=0;v.t9=0;v.L9=lintas(v);v.st="M";v.cur=1;v.dt=0};
A.keluar=function(v){vhUnpark19(v);v.st="K";v.t9=0;v.cur=0;v.sv=null};
A.jalan=function(v,dt){var g=v.g,M=v.st=="M",L=v.L9,tv;v.t9+=dt;
 if(M){tv=Math.min(2.6,.5+(L.n-v.u9)*.7);if(orang(v,1)&&v.t9<25)tv=0}
 else{tv=Math.min(2.1,.45+v.u9*.7);if(v.u9>L.a+1.2&&v.u9-tv*.5<=L.a+1.4&&v.t9<30&&!kosong(v))tv=0;if(orang(v,0)&&v.t9<40)tv=0}
 v.cur+=(tv-v.cur)*Math.min(1,dt*3);if(v.cur<.02)v.cur=0;var d=v.cur*dt;v.u9+=M?d:-d;var q=pos(v,v.u9);g.position.x=q[0];g.position.z=q[1];g.rotation.y=q[2];g.position.y=angy12(q[0],q[1]);v.x=q[0];v.z=q[1];
 if(g.wh){var w=(M?d:-d)/((v.kind=="kop"?.43:.57)*(g.vs||VHS));for(var k=0;k<g.wh.length;k++)g.wh[k].rotation.x+=w}
 if(M&&v.u9>=L.n-.05){v.st="D";v.dt=0;v.cur=0;v.rc=[q[0]-1.2,q[1]-2.8,q[0]+1.2,q[1]+2.8,2.6];RC.push(v.rc);GRN=-1;A.n++}
 if(!M&&v.u9<=.05){v.s=v.s9;v.off=[0,0];v.cur=0;v.job=null;v.m9=0;vhHome19(v);v.st="R"}};
return A})();
/* ---------- orang di jembatan digambar di dalam pagar, tepat sebelum gambar dibuat ---------- */
(function(){var T=[],v0=sc.onBeforeRender,v1=sc.onAfterRender;
sc.onBeforeRender=function(){if(v0)v0.apply(this,arguments);T.length=0;return;try{var C=PTS3.orang(),X=pl.position.x,Z=pl.position.z;for(var i=0;i<C.length;i++){var g=C[i],p=g.position,t=g.t7;if(g===pl||!g.visible||g.parent!==sc)continue;if(!JPO307.dekat(p.x,p.z)){if(t)g.t7=null;continue}if(Math.abs(p.x-X)>70||Math.abs(p.z-Z)>70)continue;var naik=p.y>.25&&g.j7>.25;if(!naik&&!t)continue;if(!t)t=g.t7={x:0,z:0};var a=naik?JPO307.dalam(p.x,p.z):[p.x,p.z];t.x+=(a[0]-p.x-t.x)*.28;t.z+=(a[1]-p.z-t.z)*.28;if(!naik&&Math.abs(t.x)+Math.abs(t.z)<.02){g.t7=null;continue}T.push(p,p.x,p.y,p.z);p.x+=t.x;p.z+=t.z;if(naik){var h=JPO307.tinggi(p.x,p.z,null,.1);if(h>.15)p.y=h}g.updateMatrixWorld(true)}}catch(e){errOnce("jb309",e)}};
sc.onAfterRender=function(){for(var i=0;i<T.length;i+=4){T[i].x=T[i+1];T[i].y=T[i+2];T[i].z=T[i+3]}T.length=0;if(v1)v1.apply(this,arguments)}})();
/* ---------- ganti rumah yang hilang karena file game lain: sekali saja, hanya untuk simpanan lama ---------- */
var GR309=(function(){var A={};
function D(){try{return V306.d()}catch(e){return null}}
A.boleh=function(){var d=D();return!!(d&&d.gr9===1&&V306.rumahS(S)===0)};
A.pakai=function(){var d=D();if(d&&d.gr9===1){d.gr9=2;toast("🏠 "+t16("Rumah pengganti sudah jadi milikmu","The replacement house is now yours"),4200)}};
A.cek=function(){var d=D();if(!d)return;if(d.gr9==null)d.gr9=(S.day>=900&&V306.rumahS(S)===0)?1:0;return A.boleh()};
A.tanya=function(){say("🏠 "+t16("Ganti rumah yang hilang","Replace your lost house"),t16("Rumah lamamu tidak ada di cadangan mana pun, jadi tidak bisa dikembalikan. Sebagai gantinya kamu boleh ambil 1 rumah gratis: rumah di Komplek yang dijual, atau bangun Rumah Sendiri tipe Sederhana atau Sedang di lahanmu.","Your old house is not in any backup, so it cannot be restored. Instead you may take 1 house for free: any Complex house for sale, or build your own Simple or Medium house on your land."),[{l:"🧭 "+t16("Antar aku ke Komplek","Take me to the Complex"),f:function(){try{go16({n:t16("Komplek","Complex"),x:88,z:60})}catch(e){}}},{l:t16("Nanti saja","Later")}])};
var t=0,k=0,cd=cdTick12;cdTick12=function(dt,ts){var r=cd.apply(this,arguments);if(k||!S.on||S.pause||S.talk||S.sl)return r;t+=dt;if(t>9){k=1;try{if(A.cek()&&D().gt9!==S.day){D().gt9=S.day;A.tanya()}}catch(e){errOnce("gr309",e)}}return r};
var ms=V306.menuSimpanan;V306.menuSimpanan=function(){var r=ms.apply(this,arguments);try{if(A.boleh()){var b=document.createElement("button");b.textContent="🏠 "+t16("Ambil 1 rumah pengganti gratis","Take 1 free replacement house");b.style.gridColumn="1/-1";b.onclick=function(){try{shut()}catch(e){}A.tanya()};$("bx").appendChild(b)}}catch(e){errOnce("gm309",e)}return r};
return A})();
