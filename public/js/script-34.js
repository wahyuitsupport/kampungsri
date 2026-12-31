
/* V314: semua pekerjaan berat (menyusun jalan, pangkalan, hiasan, menyiapkan gambar) selesai di layar muat, bukan saat main */
var MUAT14=(function(){"use strict";
var A={on:0,tahan:0,tahap:0,ms:0},el=null,W=new WeakSet(),Q=null,FL=[],f=0,t0=0,t1=0,h0=0,d0=0,n=0,sepi=0,jd=0,ls=0,pr=0,dp=0,LY=[],GT=[],KL=0;
try{R.debug.checkShaderErrors=false}catch(e){}
function daftar(){Q=[];sc.traverse(function(o){if((o.isMesh||o.isPoints||o.isSprite)&&o.frustumCulled&&!W.has(o))Q.push(o)})}
/* kirim gambar dan bentuk ke kartu grafis sedikit demi sedikit */
function hangat(k){while(Q.length&&FL.length<k){var o=Q.pop();W.add(o);if(!o.parent||!o.visible||o.layers.mask!==1)continue;o.frustumCulled=false;o.layers.enable(9);FL.push(o)}if(FL.length){sc.traverse(function(l){if(l.isLight){l.layers.enable(9);LY.push(l)}});cam.layers.set(9);KL=1}return Q.length}
/* jumlah lampu di halaman depan disamakan dengan saat main, supaya warna tidak dihitung ulang ketika masuk */
function nyala(){var n=0;sc.traverse(function(l){if(!l.isPointLight||GT.indexOf(l)>=0)return;for(var p=l;p;p=p.parent)if(!p.visible)return;n++});return n}
function ganti(){var k=Math.max(0,8-nyala());while(GT.length>k)sc.remove(GT.pop());while(GT.length<k){var l=new THREE.PointLight(0xffffff,0,1);l.position.set(0,-60,0);sc.add(l);GT.push(l)}}
A.usai=function(){for(var i=0;i<FL.length;i++){FL[i].frustumCulled=true;FL[i].layers.mask=1}FL.length=0;if(KL){KL=0;for(i=0;i<LY.length;i++)LY[i].layers.mask=1;LY.length=0;cam.layers.mask=1}};
function layar(){if(el)return;el=document.createElement("div");el.id="mu14";try{el.style.backgroundImage=document.querySelector("#aw .bg").style.backgroundImage}catch(e){}el.innerHTML="<div><em>0%</em><b></b><span></span><i><u></u></i></div>";el.querySelector("b").textContent=t16("Menyiapkan kampung","Preparing the village");document.body.appendChild(el)}
function isi(p,t){pr=Math.max(pr,Math.min(1,p));dp=pr>=1?1:Math.min(pr,dp+Math.max(.012,(pr-dp)*.3));el.querySelector("u").style.width=Math.round(3+dp*97)+"%";el.querySelector("em").textContent=Math.round(dp*100)+"%";var s=el.querySelector("span");if(s.textContent!==t)s.textContent=t}
function syarat(){var tamu=document.body.classList.contains("bertamu"),L=[PTS3.ok===1,!!DPA297.ok,M16.st>=3&&(!FOTO14()||M16.g===FOTO14.g)];if(typeof KERETA!="undefined"&&KERETA&&!KERETA.err)L.push(KERETA.ok===1);if(!tamu)L=L.concat([!!V306.siap,!!V311.siap,!!V313.siap,!!PTS3.lampu,!!DPA297.h2,!!window.PANAH13,!!EV312.key]);return L}
A.syarat=syarat;
function selesai(){A.on=0;A.tahan=0;A.usai();A.ms=Math.round(performance.now()-t0);try{if(S.day===d0)S.h=h0;PF19.t0=0;PF19.low=0;PF19.boot=0;PF19.ms=0}catch(e){}if(el){el.classList.add("ke");var q=el;setTimeout(function(){q.remove()},420)}}
/* dipanggil di awal tiap frame. false = frame ini tidak perlu digambar */
A.kerja=function(dt,ts){var now=performance.now();
 if(!S.on){/* halaman depan menutup layar: pakai waktunya untuk menyiapkan gambar */
  if(A.tahap>0)return !document.body.classList.contains("awal12")||(++jd%12==0);
  if(now<1500)return true;if(!Q){daftar();ganti();W.add(sc)}if(Q.length){hangat(MOB?70:140);return true}return !document.body.classList.contains("awal12")||(++jd%12==0)}
 if(A.tahap>=9)return true;
 try{
  if(!A.tahap){A.tahap=1;A.on=1;A.tahan=1;t0=now;f=0;h0=S.h;d0=S.day;layar();isi(.02,t16("Menata jalan dan rumah","Laying out roads and houses"));return false}
  if(++f<3)return false;
  if(now-t0>17000){A.tahap=9;selesai();return true}
  if(A.tahap==1){/* percepat susunan awal kampung */var a=performance.now(),L;do{n++;try{upd(.05,ts)}catch(e){errOnce("upd",e)}try{DPA297.frame(.05)}catch(e){}if(M16.st<3)try{mapBuild16(6)}catch(e){}L=syarat()}while(performance.now()-a<60&&n<700&&L.indexOf(false)>=0);
   var k=L.filter(Boolean).length/L.length;isi(.05+k*.5,k<.5?t16("Menata jalan dan rumah","Laying out roads and houses"):t16("Memanggil warga dan angkot","Calling villagers and angkots"));if(k==1||n>=700||now-t0>8000){A.tahap=2;Q=null;A.n=n;A.ff=Math.round(performance.now()-t0)}return false}
  try{upd(Math.min(dt,.02),ts)}catch(e){errOnce("upd",e)}
  if(A.tahap==2){if(!Q){ganti();daftar();ls=Q.length||1}var s=hangat(MOB?250:600);isi(.56+.18*(1-s/ls),t16("Menyalakan lampu dan warna","Turning on lights and colours"));if(!s){A.tahap=3;A.tahan=0;t1=now;sepi=0;Q=null}return true}
  if(A.tahap==3){/* benda diam digabung supaya ringan sejak awal */if(!window.OPT297||!OPT297.on){A.tahap=4;return true}var g=OPT297.ng;if(OPT297.antre()||g!==A.g)sepi=now;A.g=g;isi(.75+Math.min(.2,(now-t1)/2500*.2),t16("Membuka pintu warung","Opening the shop doors"));if(now-t1>900&&now-sepi>420||now-t1>4500)A.tahap=4;return true}
  if(A.tahap==4){(OPT297.box()||[]).forEach(function(o){if(o.frustumCulled&&!W.has(o)){W.add(o);o.frustumCulled=false;FL.push(o)}});if(window.FOTO15&&!document.body.classList.contains("bertamu")&&!FOTO15.langkah()){isi(.96,t16("Memotret peta dari udara","Taking the aerial map photo"));return true}isi(1,t16("Siap","Ready"));A.tahap=5;return true}
  if(++A.tahap>=8){A.tahap=9;ganti();selesai()}return true
 }catch(e){errOnce("mu314",e);A.tahap=9;selesai();return true}};
return A})();
