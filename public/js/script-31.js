
(function(){"use strict";
var MO13=typeof MutationObserver=="undefined"?function(){return{observe:function(){}}}:MutationObserver;var bx=document.getElementById("bx");if(!bx)return;
function E(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[<>&]/g,"")}
function tema13(){try{document.body.classList.toggle("mw13",!(typeof G16!="undefined"&&G16.th=="t"))}catch(e){}}tema13();setInterval(tema13,800);
/* bank dan ATM: kartu emas, ringkasan, riwayat dua kolom */
function bank(atm){var p=bx.querySelector("#bx>p");if(!p||bx.querySelector(".at13"))return;var bal=S.bnk||0,est=Math.min(BNK10.cap,Math.floor(bal*BNK10.rate)),nm=(typeof U16!="undefined"&&U16.nm)||t16("Pemain","Player");
 var a=E("div","at13"),k=E("div","kt"),d=E("div","ds");k.appendChild(E("em","","Bank Warga"));k.appendChild(E("i"));k.appendChild(E("u","",t16("Saldo tabungan","Savings balance")));k.appendChild(E("b","",rp(bal)));k.appendChild(E("s","","<span>"+esc(nm)+"</span><span>"+(atm?t16("ATM 24 jam","24h ATM"):t16("Buku tabungan","Passbook"))+"</span>"));
 [[t16("Uang tunai","Cash"),rp(S.cash),""],[t16("Perkiraan bunga besok","Estimated interest tomorrow"),"+"+rp(est),"h"],[t16("Bunga per hari","Daily interest"),(BNK10.rate*100).toFixed(1).replace(".",",")+"% · "+t16("maks. ","max ")+rp(BNK10.cap),""]].forEach(function(r){var e=E("div","","<span>"+r[0]+"</span><b class='"+r[2]+"'>"+r[1]+"</b>");d.appendChild(e)});
 a.appendChild(k);a.appendChild(d);p.parentNode.replaceChild(a,p);
 try{var H=S.bnkH||[],rs=bx.querySelectorAll(".row"),i;for(i=0;i<rs.length;i++){var sp=rs[i].querySelector("span"),sm=sp&&sp.querySelector("small");if(sm&&H.length&&sm.innerHTML.indexOf(H[0].replace(/&/g,"&amp;"))==0){var L=E("div","rw13");H.forEach(function(h){var m=/^(.*?)\s*([+\-−]?\s*Rp\s*[\d.,]+.*)$/.exec(h),q=E("p",/tarik|withdraw/i.test(h)?"k":"");q.appendChild(E("span","",""));q.firstChild.textContent=m?m[1].replace(/·\s*$/,""):h;if(m){var b=E("b");b.textContent=m[2];q.appendChild(b)}L.appendChild(q)});sp.replaceChild(L,sm);sp.style.flex="1 1 100%";break}}}catch(e){errOnce("rw313",e)}}
function dealer(){bx.querySelectorAll(".vc.lk .vb").forEach(function(v){if(!v.firstChild)v.appendChild(E("span","kc13",t16("Beli tingkat sebelumnya dulu","Buy the previous level first")))});bx.querySelectorAll(".vc .vs").forEach(function(v){if(/✔/.test(v.textContent))v.style.display="none"})}
function rias(){bx.classList.toggle("pt13",!!bx.querySelector("canvas:not(.avm19)")&&/Peta Kampung|Village Map/.test(bx.textContent.slice(0,80)));var f=bx.firstElementChild,t=f?f.textContent:"",v=!!bx.querySelector("#bx>.vc"),b=!v&&/(ATM Warga|Bank Warga|Village ATM|Village Bank)/.test(t);bx.classList.toggle("vs13",v);if(v)dealer();if(b&&S.bankOn)bank(/ATM/.test(t))}
new MO13(function(){try{rias()}catch(e){errOnce("ria313",e)}}).observe(bx,{childList:true});
/* hiasan halaman depan mengikuti event kalender: untaian lampu dan benda khas event */
function depan(){try{var aw=document.getElementById("aw");if(!aw||!window.EV312)return;var K=EV312.kini(),T=K&&EV312.tema(K.t),k=K&&T&&!T.tenang?K.t:"",o=document.getElementById("hi13");if(o&&o._k===k)return;if(o)o.remove();if(!k)return;o=E("div");o.id="hi13";o._k=k;var w=T.w.length?T.w:[0xffd34d],hx=function(c){return"#"+("00000"+c.toString(16)).slice(-6)},IC={nt:["🎄","🎁","⭐","🔔"],tb:["🎈","🎉","🎺","✨"],im:["🏮","🧧","🏮","🐉"],"if":["🌙","⭐","🕌","🧺"],rm:["🌙","⭐","🏮","🌙"],ri:["🎈","🚩","🎈","🏆"],ns:["🚩","⭐","🚩","⭐"],ws:["🌸","🏮","🌸","🌕"],ps:["🥚","🐣","🌷","🥚"],an:["🎈","🪁","🎈","🍭"],ib:["🌹","💐","🌷","💖"],pm:["🎪","🎈","🎡","🍿"],bt:["🌺","🧣","🌺","✨"]}[T.k]||[T.i||"🎉","⭐",T.i||"🎉","✨"],n=innerWidth<700?3:6,s="<svg viewBox='0 0 "+n*100+" 60' preserveAspectRatio='none'>",i,j;for(i=0;i<n;i++)s+="<path d='M"+i*100+" -2 Q"+(i*100+50)+" 50 "+(i+1)*100+" -2' fill='none' stroke='rgba(20,6,16,.75)' stroke-width='1.6' vector-effect='non-scaling-stroke'/>";o.innerHTML=s+"</svg>";
 for(i=0;i<n;i++){for(j=1;j<8;j++){var u=j/8,x=(i+u)/n*100,y=2*u*(1-u)*52/60*100-2,b=E("s"),c=hx(w[(i+j)%w.length]);b.style.cssText="left:"+x+"%;top:"+y+"%;background:"+c+";box-shadow:0 0 .7em .12em "+c+";animation-delay:"+(-((i*7+j)%9)*.27)+"s";o.appendChild(b)}var t=E("i","",IC[i%IC.length]);t.style.cssText="left:calc("+(i+1)/n*100+"% - .6em);top:.1em;font-size:"+(i%2?2:2.4)+"em;animation-delay:"+(-i*.6)+"s";if(i<n-1)o.appendChild(t)}
 aw.appendChild(o)}catch(e){errOnce("hd313",e)}}
setTimeout(depan,300);setInterval(function(){if(document.body.classList.contains("awal12"))depan()},4000);
/* tab yang sedang dibuka berwarna emas */
(function(){var q=panel;panel=function(t){var r=q.apply(this,arguments);try{var n={0:"Harga|Price",1:"Buff",2:"Laporan|Report",3:"Pasar|Market",5:"Misi|Quest|Mission",6:"Konter|Counter",8:"Upgrade"}[t],b=bx.querySelectorAll(".row:first-child button");if(n)b.forEach(function(e){e.classList.toggle("ak13",new RegExp(n).test(e.textContent))})}catch(e){errOnce("tab313",e)}return r}})();

/* jam dan cuaca: dua baris pendek supaya tidak terpotong */
var jm=document.getElementById("jm12");
function jam(){if(!jm)return;var sp=jm.querySelector("span"),sm=sp&&sp.querySelector("small");if(!sm||sp.dataset.r)return;sp.dataset.r=1;var t=sm.textContent,m=/^([^,]+),\s*(.+)$/.exec(t);if(!m)return;var u=E("u");u.textContent=m[1];sp.insertBefore(u,sm);var w=m[2].replace(/\s*\((ramai|sepi|busy|quiet)\)/,"").split(" · ");sm.textContent=w[0]+(w[1]?" · "+(/Tutup|Closed/.test(w[1])?t16("tutup","closed"):t16("buka","open")):"");jm.title=t;
 sm.style.fontSize="";var f=.7;for(var i=0;i<5&&sp.scrollWidth>sp.clientWidth+1&&f>.5;i++){f-=.045;sm.style.fontSize=f+"em"}}
(function tunggu(){jm=document.getElementById("jm12");if(!jm)return setTimeout(tunggu,500);new MO13(function(){try{jam()}catch(e){errOnce("jam313",e)}}).observe(jm,{childList:true});jam()})();
/* foto profil tajam: kanvas mengikuti kerapatan layar */
(function(){var q=avDraw16;avDraw16=function(c,sel){c=c||document.getElementById("av16");try{if(c&&c.getBoundingClientRect){var r=c.offsetWidth||c.clientWidth,w=Math.min(512,Math.round(r*Math.min(3,Math.max(1,window.devicePixelRatio||1))*1.5));if(r>8&&w>c.width+6){c.width=w;c.height=w}var x=c.getContext("2d");if(x){x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high"}}}catch(e){}return q.call(this,c,sel)};var n=0,t=setInterval(function(){try{var a=document.getElementById("av16");if(a&&a.offsetWidth>8&&S.on){avDraw16();if(++n>2)clearInterval(t)}}catch(e){clearInterval(t)}},900)})();

/* ================= tata letak tombol: tidak ada yang saling menimpa ================= */
function el(i){return document.getElementById(i)}
function ada(e){if(!e||!(e.offsetWidth>3))return false;var c=getComputedStyle(e);return c.visibility!="hidden"&&c.display!="none"}
var P13=["left","top","right","bottom"],Zm=1;
function taruh(e,x,y){x=Math.round(x/Zm)+"px";y=Math.round(y/Zm)+"px";if(e._13===x+y&&e.style.left===x&&e.style.top===y)return;e._13=x+y;e.style.setProperty("left",x,"important");e.style.setProperty("top",y,"important");e.style.setProperty("right","auto","important");e.style.setProperty("bottom","auto","important");e.style.setProperty("transform","none")}
function lepas(e){if(e&&e._13){e._13=0;P13.forEach(function(p){e.style.removeProperty(p)});e.style.removeProperty("transform")}}
var SEMUA=["ac","rsb19","rsq19","rv19","rn10","wm-btn","wm-gear","dpt","vh9","hn10","lk306","ob","oc","vw","owp","cp","zm","olg"];
/* modul monster menata #tb sebagai kolom samping; tampilan V312 memakai satu baris */
(function(){var tb=el("tb");if(!tb)return;var st=tb.style,q=st.setProperty;try{st.setProperty=function(p){var B=document.body.classList;if((p=="position"||p=="grid-template-columns")&&B.contains("hnew")&&B.contains("h12"))return;return q.apply(st,arguments)}}catch(e){}})();
function tata(){if(!S.on)return;var B=document.body.classList;if(!B.contains("hnew")||!B.contains("h12")||B.contains("wmb")||B.contains("wmprv")){SEMUA.forEach(function(i){lepas(el(i))});return}
 Zm=+getComputedStyle(document.body).zoom||1;var W=innerWidth,H=innerHeight,hd=el("hd"),tb=el("tb");if(!ada(hd))return;
 var R=function(e){return e.getBoundingClientRect()},pendek=H<=520,tegak=W<=640&&H>W,L=Math.max(8,R(hd).left),y=R(ada(tb)?tb:hd).bottom+(pendek?9:14),sk=el("sk"),jy=el("jy"),qp=el("qp"),jmp=el("jm");
 if(ada(sk)){if(pendek)sk.style.setProperty("display","none","important");else{var sb=R(sk).bottom;if(!(Math.abs(sb-(tata.sb||0))<=10&&sb<=tata.sb))tata.sb=sb;y=Math.max(y,tata.sb+8)}}
 /* kiri: Rumah, Misi, Mundur, Lari, Monster, Gear */
 var ql=ada(qp)?R(qp):{left:W-8,bottom:140,right:W-10};if(ada(qp)&&qp.classList.contains("tt16")){var h17=el("qh16"),r17=h17&&ada(h17)?R(h17):{bottom:ql.top+48};ql={left:W-10-Math.min(ql.width,150),right:W-10,top:ql.top,bottom:r17.bottom,width:0,height:0}}var lebar=tegak?Math.max(R(hd).width,Math.min(W*.56,ql.left-L-10)):Math.max(R(hd).width+(pendek?26:0),232),kiri=(tegak?["dpt"]:[]).concat(["rsb19","rsq19"],pendek?["wm-btn","rn10","rv19"]:tegak?["rn10","wm-btn","rv19"]:["rv19","rn10","wm-btn","wm-gear"]),x=0,h=0,ga=pendek?6:9;
 if(S.talk||S.pause){window.SBK15=performance.now()+1300;return}var sb15=performance.now()<(window.SBK15||0);kiri.forEach(function(i){var e=el(i);if(!ada(e)){if(e&&e._w15&&(sb15||i=="rsb19"||i=="rsq19")){if(x&&x+e._w15>lebar+2){x=0;y+=h+ga;h=0}x+=e._w15+ga;h=Math.max(h,e._h15+(i=="rsq19"?5:0))}return}var r=R(e),w=r.width,t=r.height;if(!sb15||!e._w15){e._w15=w;e._h15=t}if(x&&x+w>lebar+2){x=0;y+=h+ga;h=0}taruh(e,L+x,y+(i=="dpt"?6:0));x+=w+ga;h=Math.max(h,t+(i=="rsq19"?5:0))});
 var bwh=y+h;document.body.classList.toggle("tg13",tegak);
 if(!tegak)lepas(el("dpt"));
 /* kanan: di bawah kartu misi */
 x=0;y=ql.bottom+9;h=0;var xl=ql.left,kn=pendek||tegak?["wm-gear"]:[];kn.concat(["ob","oc","vw","owp"]).forEach(function(i){var e=el(i);if(!ada(e))return;var r=R(e);if(x&&x+r.width>(pendek?330:200)){x=0;y+=h+8;h=0}taruh(e,ql.right-x-r.width,y);xl=Math.min(xl,ql.right-x-r.width);x+=r.width+8;h=Math.max(h,r.height)});var knb=y+h;
 /* kompas */
 var cp=el("cp");if(tegak&&ada(cp)){var cr=R(cp);taruh(cp,Math.max(L+lebar+6,ql.left-14),ada(el("ob"))?knb+9:ql.bottom+10)}else lepas(cp);
 /* kanan bawah: Lompat di pojok, Dash di sampingnya, lalu Turun, Klakson, Lampu dengan jarak yang jelas */
 if(ada(jmp)){var j=R(jmp),y2=j.top-14,xr=j.right,ds=el("wm-dash"),ac=el("ac"),jk=pendek?11:15;if(ada(ac)&&!pendek&&!tegak){var a=R(ac);if(a.right>j.left-4&&a.bottom<=j.top+4&&a.bottom>j.top-90)y2=Math.min(y2,a.top-14)}
  var v=(pendek||tegak?["ac"]:[]).concat(["vh9","hn10","lk306"]).map(el).filter(ada),zz=el("zm"),eg=el("wm-eng");if(tegak&&ada(zz))y2=Math.min(y2,R(zz).top-12);if(tegak&&ada(eg))y2=Math.min(y2,R(eg).top-12);if(!pendek&&!tegak)lepas(ac);
  if(pendek){var x2=xr;y2=j.top-10-Math.max.apply(null,[0].concat(v.map(function(e){return e.id=="vh9"&&!ada(ds)?0:R(e).height})));if(y2<knb+3)x2=xl-13;v.forEach(function(e,i){var r=R(e);if(e.id=="vh9"&&!ada(ds)){taruh(e,j.left-13-r.width,j.bottom-r.height);return}taruh(e,x2-r.width,y2);x2-=r.width+13})}
  else v.forEach(function(e){var r=R(e);taruh(e,xr-r.width,y2-r.height);y2-=r.height+jk})}
 /* deretan bawah satu baris di HP mendatar */
 var z=el("zm");if((pendek||!tegak&&W<1000)&&ada(z)&&ada(jy)){var a1=R(jy).right+8,vv=el("vh9"),b1=Math.min(ada(jmp)?R(jmp).left:W,ada(el("wm-dash"))?R(el("wm-dash")).left:W,ada(vv)&&R(vv).bottom>H-60?R(vv).left:W)-8;z.style.setProperty("width","max-content","important");z.style.setProperty("max-width",Math.round((b1-a1)/Zm)+"px","important");var zr=R(z);taruh(z,a1+Math.max(0,(b1-a1-zr.width)/2),H-zr.height-6)}else if(z&&!pendek&&!tegak&&ada(z)&&ada(el("wm-dash"))&&(z._ds==W+"x"+H||R(z).right>R(el("wm-dash")).left-6)){z._ds=W+"x"+H;var z2=R(z);taruh(z,R(el("wm-dash")).left-12-z2.width,z2.top)}else if(z&&z._13){lepas(z);z.style.removeProperty("width");z.style.removeProperty("max-width")}
 /* jendela chat selalu di dalam layar */
 var lg=el("olg");if(ada(lg)){var lr=R(lg),lx=pendek?ql.left-10-lr.width:ql.right-lr.width;taruh(lg,Math.max(8,lx),Math.max(8,Math.min(pendek?70:Math.max(knb,tegak&&ada(cp)?R(cp).bottom+18:0)+8,H-lr.height-(pendek?60:150))))}
 /* kabar angkot tidak menutup tombol */
 var tk=typeof NT12!="undefined"&&NT12;if(tk&&!tk.classList.contains("nt13"))tk.classList.add("nt13");if(tk){window.NTB14=tegak?Math.round((Math.max(bwh,knb,ada(cp)?R(cp).bottom+16:0)+10)/Zm):0}}
setInterval(function(){try{tata()}catch(e){errOnce("tata313",e)}},260);addEventListener("resize",function(){setTimeout(tata,160)});window.TATA313=tata;
})();
