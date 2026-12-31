
/* V320: efek VIP dan promo di dalam game. Status VIP, hadiah, dan masa berlaku selalu dari server (topup.js); di sini hanya diterapkan. */
var VIP20=window.VIP20=(function(){"use strict";var A={D:{t:0},CAT:{tb:[0x6d2fe0,"Tahun Baru","New Year",0],im:[0xd31c1c,"Imlek","Lunar New Year",98],lb:[0x12a05c,"Lebaran","Eid",245],ri:[0xe02530,"Merdeka","Independence",100],nt:[0x17804a,"Natal","Christmas",232]}},K="kbs_vip20",sl=0;
var EF=[null,{s:5,x:5},{s:10,x:10,o:20},{s:15,x:15,o:35,t:10},{s:20,x:20,o:50,t:15}],WR=["","#e59a5a","#cfdcec","#ffcf3f","#b59cff"];A.EF=EF;A.WR=WR;
try{var j=JSON.parse(localStorage.getItem(K)||"null");if(j&&j.D){A.D=j.D;sl=+j.sl||0}}catch(e){}
function kini(){return Date.now()+sl}function hidup(s){return s&&s>kini()}
A.tingkat=function(){return A.D.t&&hidup(A.D.ts)?A.D.t:0};
A.pembeli=function(){return hidup(A.D.ps)?+A.D.p||0:0};A.exp=function(){return hidup(A.D.xs)?+A.D.x||1:1};A.sisa=function(s){return Math.max(0,(s||0)-kini())};
/* dipanggil topup.js setiap kali data server diterima. null = belum masuk akun */
A.setel=function(q){if(!q){A.D={t:0};sl=0;try{localStorage.removeItem(K)}catch(e){}return}
 var D={t:q.vip?q.vip.tingkat:0,ts:q.vip?Date.parse(q.vip.sampai):0,p:0,ps:0,x:1,xs:0,m:q.motor||[]};sl=Date.parse(q.waktu)-Date.now()||0;
 (q.efek||[]).forEach(function(f){var a=Date.parse(f.pembeli_sampai)||0,b=Date.parse(f.exp_sampai)||0;if(a>D.ps){D.ps=a;D.p=+f.pembeli||0}if(b>D.xs){D.xs=b;D.x=Math.min(3,+f.exp||1)}});
 A.D=D;/* motor yang sudah dibayar kembali walau ganti perangkat atau hadiahnya terputus di tengah jalan */try{if(D.m.length&&S.on&&!tamu()&&(+S.veh||0)<11){S.veh=11;if(!S.ed20)S.ed20=D.m[D.m.length-1];VM9[11]=null;simpan()}}catch(e){}try{localStorage.setItem(K,JSON.stringify({D:D,sl:sl}))}catch(e){}};
var tamu=function(){try{return document.body.classList.contains("bertamu")}catch(e){return false}};
var v0=val;val=function(k){var v=v0.apply(this,arguments);if(tamu())return v;var e=EF[A.tingkat()],a=e&&e[k]||0;if(k=="s")a+=A.pembeli();return a?k=="o"?Math.max(v,Math.min(85,v+a)):v+a:v};
var x0=addXp16;addXp16=function(n){var r=[].slice.call(arguments);if(n>0&&!tamu()){var e=EF[A.tingkat()],m=(1+(e?e.x/100:0))*A.exp();if(m>1)r[0]=Math.max(1,Math.round(n*m))}return x0.apply(this,r)};
/* mahkota kecil di kiri nama */
var n0=nickText17;nickText17=function(c,nm,x,y){n0.apply(this,arguments);var t=tamu()?0:A.tingkat();if(!t)return;var w=c.measureText(nm).width/2+17;c.save();c.translate(x-w,y-2);c.scale(.36,.36);c.beginPath();c.moveTo(-26,-12);c.lineTo(-13,2);c.lineTo(0,-22);c.lineTo(13,2);c.lineTo(26,-12);c.lineTo(20,22);c.lineTo(-20,22);c.closePath();c.lineWidth=9;c.lineJoin="round";c.strokeStyle="#0a0f1f";c.stroke();c.fillStyle=WR[t];c.fill();c.restore()};
/* motor edisi: Sport Naked dengan cat khusus */
A.cat=function(){return S.ed20&&A.CAT[S.ed20]?A.CAT[S.ed20][0]:0};
A.pakai=function(k){S.ed20=S.ed20==k?"":k;try{VM9[11]=null}catch(e){}simpan();toast(S.ed20?"🏍️ "+t16("Cat edisi dipasang. Naik dengan tombol V atau 🚲","Edition paint applied. Ride with V or 🚲"):"🏍️ "+t16("Cat motor kembali biasa","Bike paint back to normal"),2600)};
var BHN=["telur","beras","sayur","kopi","gula"];
/* isi hadiah yang sudah ditandai server */
A.beri=function(o){var L=[];if(o.bahan){BHN.forEach(function(k){S.inv[k]=(S.inv[k]||0)+(+o.bahan)});L.push("🧺 "+BHN.length+" "+t16("bahan","ingredients")+" ×"+o.bahan)}
 if(o.motor&&A.CAT[o.motor]){S.veh=Math.max(+S.veh||0,11);S.ed20=o.motor;S.vOn=0;try{VM9[11]=null;veh9Ensure()}catch(e){}L.push("🏍️ Motor Naked "+t16(A.CAT[o.motor][1],A.CAT[o.motor][2]))}
 if(o.pembeli)L.push("☕ "+t16("Pembeli","Customers")+" +"+o.pembeli.persen+"% · "+Math.round(o.pembeli.jam/24)+" "+t16("hari","days"));if(o.exp)L.push("⭐ EXP ×"+o.exp.x+" · "+o.exp.menit+" "+t16("menit","minutes"));
 try{hud();syncStockMenus()}catch(e){}simpan();return L};
/* Mbak Rara, petugas layanan berlian di samping Bank Warga, dengan misi harian */
try{WARGA15.L.push({id:"rara20",nm:"Mbak Rara",pr:["Layanan Berlian dan VIP","Diamond and VIP service"],k:"ibu",p:[67.3,-3.3],h:[7,21],ic:"📣",rp:60000,t:["Tempel 5 selebaran promo warga","Put up 5 village promo flyers"],c:["Bantu aku tempel selebaran di lima tempat ramai ya. Kalau mau lihat Promo Spesial atau VIP, tekan tombol di bawah.","Please put up flyers at five busy places. To see Special Promos or VIP, use the button below."],P:[[60.5,-3],[27,-3.4],[24,7.5],[-23.6,-3],[6.6,54]]});
 var s0=say;say=function(nm){var r=[].slice.call(arguments);try{if(nm=="Mbak Rara"||String(nm).indexOf("Mbak Rara")==0){for(var i=1;i<r.length;i++)if(Array.isArray(r[i])){r[i]=[{l:"🎁 "+t16("Promo Spesial","Special Promos"),f:function(){A.buka("promo")}},{l:"👑 "+t16("Paket VIP","VIP Packages"),f:function(){A.buka("vip")}}].concat(r[i]);break}}}catch(e){}return s0.apply(this,r)}}catch(e){errOnce("vip20",e)}
A.buka=function(h){S.talk=0;document.body.classList.remove("talk");if(window.KBS_BERLIAN)KBS_BERLIAN.buka(h)};
/* kereta-desa.js menambah catatannya ke versi paling atas. Isinya milik V319, jadi V320 disisihkan sebentar */
try{if(CL19[0].v=="V320b"&&document.readyState=="loading"){var c20=CL19.splice(0,2);document.addEventListener("DOMContentLoaded",function(){CL19.unshift(c20[0],c20[1])})}}catch(e){}
return A})();
