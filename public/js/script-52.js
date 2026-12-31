
/* ===== Kampung Bu Sri ONLINE: akun, teman, kunjungan, chat ===== */
(function(){
"use strict";
var SRV=window.KBS_SERVER||{},URL_=String(SRV.url||"").trim().replace(/\/+$/,""),ANON=String(SRV.kunci||"").trim(); /* diisi di blok <script id="server-online"> */
var MAKS=10,ANGGARAN=65; /* pesan/detik seluruh ruang (paket gratis: 100) */
var SS=Storage.prototype.setItem,SR=Storage.prototype.removeItem,kunci=false;
function ssSet(k,v){try{SS.call(sessionStorage,k,v)}catch(e){}}
function ssDel(k){try{SR.call(sessionStorage,k)}catch(e){}}
var VIS=null;try{VIS=JSON.parse(sessionStorage.getItem("kbs_visit")||"null")}catch(e){}
/* Saat bertamu atau memulihkan cadangan, simpanan milik sendiri TIDAK boleh tertimpa. */
function gembok(k){return kunci&&(k===KEY||/^kbs_/.test(k))}
Storage.prototype.setItem=function(k,v){if(gembok(k))return;return SS.call(this,k,v)};
Storage.prototype.removeItem=function(k){if(gembok(k))return;return SR.call(this,k)};
if(VIS){kunci=true;var diam=function(){};["taskCheck","addXp16","panel","cp10","vehOn","ivToggle9","buyUp","halteUp12","tpsPanel10","posMenu","castFish","tt17Menu","nick17Menu","nickUnlock17","donasi17","chk17"].forEach(function(n){window[n]=diam});
 /* gedung, TPS, halte, dan beras tidak bisa diketuk */
 [typeof CLK10!="undefined"&&CLK10,typeof SACK8!="undefined"&&SACK8,typeof GB10!="undefined"&&GB10].forEach(function(a){if(a){a.length=0;a.push=function(){return 0}}});
 var angkot=function(){return S.sl||S.talk||S.pause?null:ridePick12(pl.position)};
 window.pick8=angkot;window.act=function(){var o=S.on&&angkot();if(o)o.f()};
 var tarif=window.fare12;window.fare12=function(a,d){var r=tarif(a,d);r.f=0;r.base=0;return r}; /* tamu naik gratis */try{if(window.WM){var lo=lokal()||{};WM.guest={own:{lvx:+lo.lvx||1,job:(lo.wm&&lo.wm.job)||null,jx:(lo.wm&&lo.wm.jx)||null,look:WM.lookOf?WM.lookOf(lo.wm,+lo.lvx||1):"",name:U16.nm,av:window.AV16?AV16.sel:"p0"}}}}catch(e){} /* modul World Monster: tamu memakai data SENDIRI (level/job) dan hanya boleh bertarung lewat undangan party; hadiah disimpan terpisah, tidak menyentuh simpanan */document.body.classList.add("bertamu")}

var sb=null,aku=null,teman=[],ruang=null,ruangId=null,joinedAt=0,lain={},konflik=null,cadanganOk=false,vilUp="",mengecek=false,menyambung=false;

/* ---------- tampilan ---------- */
var css=document.createElement("style");css.textContent=
"#ob,#oc,#vw{position:fixed;z-index:55;right:10px;padding:9px 13px;border:0;border-radius:12px;background:var(--surf);color:var(--ink);font:800 13px system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.25);cursor:pointer}"+
"#ob{top:calc(env(safe-area-inset-top,0px) + 250px)}body.wmpause #ob,body.wmpause #oc,body.wmpause #vw{display:none!important}#vw{display:none}#vw b{color:#e0364a;margin-left:3px}#vw.on b{color:#1a9a4a}#ob.kmini .tx,#oc.kmini .tx{display:none}#ob.kmini,#oc.kmini{padding:7px 9px}#oc{top:calc(env(safe-area-inset-top,0px) + 294px);display:none}"+
"#om{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(6,10,14,.6);padding:12px}"+
"#om .k{width:min(440px,100%);max-height:88dvh;overflow:auto;background:var(--surf);color:var(--ink);border-radius:18px;padding:16px;user-select:text;-webkit-user-select:text}"+
"#om .pf{display:flex;align-items:center;gap:10px;padding:10px;border-radius:14px;background:linear-gradient(135deg,#0f5e6b,#2a8a7a);color:#fff;margin:6px 0 8px}#om .pf .if b{font-size:16px}#om .pf small,#om .fc small{display:block;opacity:.85;font-size:12px}#om .if{flex:1;min-width:0}#om .if b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
"#om .av{flex:none;width:40px;height:40px;border-radius:50%;background:#e8efe9;color:#0f5e6b;font:900 18px/40px system-ui;text-align:center;border:3px solid #9aa;position:relative}#om .av.on{border-color:#3ddc6a}#om .av.pic{background:none;overflow:hidden;padding:0}#om .pf .av{border-color:#fff}"+
"#om .tb{display:flex;gap:4px;margin:4px 0 8px}#om .tb button{flex:1;margin:0;padding:8px 2px;font-size:12px;background:rgba(128,128,128,.25);color:inherit}#om .tb button.on{background:#0f5e6b;color:#fff}#om .tb button.ping{outline:2px solid #e0482b}"+
"#om .fc{display:flex;align-items:center;gap:10px;padding:9px;margin:6px 0;border:1px solid rgba(128,128,128,.35);border-radius:14px;background:rgba(128,128,128,.08)}#om .fc .ac{display:flex;gap:4px;flex:none}#om .fc .ac button{margin:0;padding:8px 10px}#om .hint{opacity:.75;font-size:13px;padding:8px 2px}@media(max-width:420px){#om .fc{flex-wrap:wrap}#om .fc .ac{flex:1 1 100%;justify-content:flex-end}}"+
"#om h3{margin:12px 0 6px;font-size:14px}#om input,#om select,#olg input{width:100%;padding:10px;margin:4px 0;border-radius:10px;border:1px solid #999;font:15px system-ui;background:#fff;color:#111}"+
"#om button,#olg button,#ov button{padding:8px 12px;margin:3px 3px 0 0;border:0;border-radius:10px;background:#0f5e6b;color:#fff;font:700 13px system-ui;cursor:pointer}"+
"#om button.s{background:#777}#om button.m{background:#c0453c}#om .r{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:8px;margin:5px 0;border:1px solid rgba(128,128,128,.35);border-radius:12px}#om .r span{flex:1 1 130px;font-weight:700}#om .e{color:#c0453c;font-weight:700;min-height:1.2em}"+
"#om .k{width:min(560px,100%)!important;padding:0!important;border-radius:26px!important;overflow:hidden auto!important;background:linear-gradient(180deg,#fffaf0,#f4e8d2)!important;color:#3a1f2f!important;border:3px solid #ffd987;box-shadow:0 0 0 4px #5a2645,0 24px 60px rgba(0,0,0,.5);font-family:BG12,KbsTeks,system-ui,sans-serif}#om{z-index:100000!important;background:rgba(20,6,16,.72)!important;}"+
"#om .h16{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:12px;padding:15px 16px 14px 20px;color:#fff;background:radial-gradient(120% 160% at 0 0,#a34a7b,#6d2b53 55%,#4a1b39)}#om .h16 b{flex:1;font-size:21px;line-height:1.15}#om .h16 b small{display:block;font:600 12.5px/1.35 system-ui,sans-serif;color:#f6d3e4;margin-top:2px}#om .h16 .x16{width:44px;height:44px;margin:0;padding:0;border-radius:14px;font-size:18px;background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}"+
"#om .i16{padding:16px 20px 22px}#om .i16>button,#om .fc .ac button,#om .r button{min-height:42px}#om button{border-radius:14px!important;font-family:inherit!important;background:linear-gradient(180deg,#1fae9b,#0f7d72)!important;box-shadow:0 3px 0 #0a5b53}#om button:active{transform:translateY(2px);box-shadow:0 1px 0 #0a5b53}#om button:focus-visible{outline:3px solid #ffb52e;outline-offset:2px}#om button.s{background:linear-gradient(180deg,#fff,#efe2cb)!important;color:#5a2645!important;box-shadow:0 3px 0 #d3bd97!important}#om button.m{background:linear-gradient(180deg,#e85d5d,#c23a43)!important;box-shadow:0 3px 0 #8f2530!important}#om .h16 button{background:rgba(255,255,255,.16)!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)!important;color:#fff!important}"+
"#om .g16{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:2px 0 14px}#om .g16 div{padding:11px 8px;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 1.5px #ecd9b6;text-align:center;font:700 12.5px/1.3 system-ui,sans-serif;color:#6a4257}#om .g16 i{display:block;font-style:normal;font-size:24px;margin-bottom:4px}"+
"#om .s16{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:5px;border-radius:18px;background:#ead9bd;margin-bottom:14px}#om .s16 button{margin:0;min-height:44px;background:none!important;color:#7a5468!important;box-shadow:none!important;font-size:14.5px}#om .s16 button.on{background:#fff!important;color:#6d2b53!important;box-shadow:0 2px 6px rgba(90,38,69,.22)!important}"+
"#om .f16{display:block;margin:0 0 12px;font:700 13px system-ui,sans-serif;color:#6d2b53}#om .f16 small{font-weight:600;color:#92707f}#om .f16 span.w16{position:relative;display:block;margin-top:5px}#om .f16 input{margin:0!important;min-height:50px;padding:12px 14px 12px 44px!important;border-radius:15px!important;border:2px solid #e2cda6!important;font-size:16px!important;background:#fff!important;color:#2f1a27!important}#om .f16 input:focus{outline:0;border-color:#1fae9b!important;box-shadow:0 0 0 4px rgba(31,174,155,.2)}#om .f16 em{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-style:normal;font-size:18px;pointer-events:none}#om .f16 .lh16{position:absolute;right:6px;top:6px;min-height:38px;margin:0;padding:0 12px;font-size:12px}"+
"#om .u16{width:100%;min-height:54px!important;margin:4px 0 0!important;font-size:17px!important;background:linear-gradient(180deg,#ffb52e,#f0851c)!important;color:#3d1a06!important;box-shadow:0 4px 0 #b65a0c!important}#om .u16[disabled]{opacity:.65}#om .e:empty{display:none}#om .e{margin:0 0 12px;padding:11px 14px;border-radius:14px;background:#ffe3df;color:#9c2430!important;font:700 13.5px/1.4 system-ui,sans-serif}#om .n16{margin:12px 2px 0;font:600 12.5px/1.45 system-ui,sans-serif;color:#7c5b6b;text-align:center}"+
"#om .p16{display:flex;align-items:center;gap:12px;width:100%;margin:14px 0 0!important;text-align:left;padding:12px 14px!important}#om .p16 span{font-size:22px}#om .tb{gap:6px!important;padding:5px;border-radius:18px;background:#ead9bd}#om .tb button{background:none!important;color:#7a5468!important;box-shadow:none!important;min-height:44px;font-size:13px!important}#om .tb button.on{background:#fff!important;color:#6d2b53!important;box-shadow:0 2px 6px rgba(90,38,69,.22)!important}"+
"#om .pf{border-radius:20px!important;padding:14px!important;background:linear-gradient(120deg,#1fae9b,#0f6d78)!important}#om .pf .av{width:54px!important;height:54px!important;line-height:50px!important}#om .fc{background:#fff!important;border:1.5px solid #ecd9b6!important;border-radius:18px!important;padding:12px!important}#om .r{background:#fff;border-color:#ecd9b6!important;border-radius:16px!important}#om h3{font-size:16px!important;color:#6d2b53}#om .hint{opacity:1!important;color:#7c5b6b;line-height:1.5}@media(max-width:420px){#om .i16{padding:14px 14px 20px}#om .h16 b{font-size:18px}}@media(prefers-reduced-motion:reduce){#om *{transition:none!important}}"+
"#olg{position:fixed;z-index:14;right:10px;width:min(270px,78vw);display:none;background:rgba(14,22,32,.9);color:#fff;border-radius:14px;padding:8px}"+
"#obl{position:fixed;inset:0;z-index:5;pointer-events:none;overflow:hidden}.obl{position:absolute;left:0;top:0;max-width:min(230px,62vw);width:max-content;padding:7px 12px;border-radius:16px;background:linear-gradient(180deg,#fff,#f1f6ff);color:#17253a;font:600 13px/1.35 system-ui,sans-serif;box-shadow:0 6px 18px rgba(8,20,40,.32);border:1px solid rgba(255,255,255,.9);word-break:break-word;text-align:center;transition:opacity .35s}"+
".obl:after{content:'';position:absolute;left:50%;bottom:-6px;margin-left:-6px;border:6px solid transparent;border-bottom:0;border-top-color:#f1f6ff}.obl.me{background:linear-gradient(135deg,#19a974,#0f7f8f);color:#fff;border-color:rgba(255,255,255,.5)}.obl.me:after{border-top-color:#13917f}"+
"#olg .l{max-height:22dvh;overflow:auto;font:600 13px system-ui;margin-bottom:4px;word-break:break-word}#olg .f{display:flex;gap:4px}#olg .f input{margin:0;min-width:0}"+
"#ov{position:fixed;z-index:13;left:10px;top:150px;display:none;background:#1f4b2a;color:#fff;border-radius:14px;padding:6px 8px 9px 14px;font:700 13px system-ui;max-width:calc(100vw - 120px);white-space:normal}"+
"body.bertamu #ov{display:block}body.bertamu #hd{pointer-events:none}"+
"#oa{position:fixed;z-index:13;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 90px);display:none;padding:11px 15px;border:0;border-radius:14px;background:var(--kun);color:#1d2b3a;font:800 14px system-ui,sans-serif;box-shadow:0 3px 12px rgba(0,0,0,.3)}"+
"body.bertamu #tb,body.bertamu #qp,body.bertamu #ac,body.bertamu #iv9b,body.bertamu #vh9,body.bertamu #ivbt,body.bertamu #lh,body.bertamu #cp,body.bertamu #saveExit,body.bertamu #tkn,body.bertamu #evn,body.bertamu #ln10,body.bertamu #stk10,body.bertamu #wm-btn,body.bertamu #wm-eng{display:none!important}";
document.head.appendChild(css);
function E(tag,txt,cls){var e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e}
function tombol(txt,fn,cls){var b=E("button",txt,cls);b.type="button";b.onclick=fn;return b}
var ob=tombol("👥 Teman",function(){buka()});ob.id="ob";ob.style.display="none";setInterval(function(){var on=!!(S.on||VIS||document.body.classList.contains("awal12"));if(on===!(ob.style.display==="none"))return;ob.style.display=on?"":"none"},400);
var vw=tombol("",function(){if(!aku){try{toast("👁 Masuk dulu lewat tombol Teman agar pengunjung bisa datang ke kampungmu",3600)}catch(e){}return}var n=Object.keys(lain).map(function(k){return lain[k].nama}).filter(Boolean);try{toast(n.length?"👁 Sedang berkunjung: "+n.join(", "):"👁 Belum ada pengunjung di kampungmu",3200)}catch(e){}});vw.id="vw";
var oc=tombol("💬 Chat",function(){lg.style.display=lg.style.display=="block"?"none":"block";oc.textContent="💬 Chat"});oc.id="oc";
ob.innerHTML="<span>👥</span><span class='tx'> Teman</span>";
var om=E("div");om.id="om";var ok=E("div",null,"k"),ok16=ok,simpanF=null;om.appendChild(ok);function T16o(a,b){try{return t16(a,b)}catch(e){return a}}
var lg=E("div");lg.id="olg";var lgl=E("div",null,"l"),lgf=E("div",null,"f"),lgi=E("input");lgi.maxLength=100;lgi.placeholder="Tulis pesan…";
lgf.appendChild(lgi);lgf.appendChild(tombol("Kirim",function(){kirimChat(lgi.value)}));lg.appendChild(lgl);lg.appendChild(lgf);
["👋","😂","❤️","👍","🙏","🎉"].forEach(function(x){lg.appendChild(tombol(x,function(){kirimChat(x)}))});
var ov=E("div");ov.id="ov";
var oa=tombol("",function(){window.act()});oa.id="oa";document.body.appendChild(oa);
if(VIS)setInterval(function(){var o=S.on&&!S.talk&&!S.pause&&ridePick12(pl.position);oa.style.display=o?"block":"none";if(o&&oa.textContent!==o.t)oa.textContent=o.t},300);
var ketEl=null;function ketTamu(off){if(ketEl)ketEl.textContent=off?"⚪ offline  ":""}
if(VIS){ov.appendChild(E("span","🏡 Kampung "+VIS.nama+"  "));ketEl=E("span");ov.appendChild(ketEl);ketTamu(VIS.off);ov.appendChild(tombol("Pulang",pulang))}
[ob,oc,vw,om,lg,ov].forEach(function(e){document.body.appendChild(e)});
[om,lg].forEach(function(e){["keydown","keyup"].forEach(function(t){e.addEventListener(t,function(ev){ev.stopPropagation()})})});
lgi.addEventListener("keydown",function(e){if(e.key=="Enter")kirimChat(lgi.value)});
function pesan(t){try{toast(t,3000)}catch(e){}}
function buka(msg){om.style.display="flex";for(var k in K)K[k]=0;gambar(msg);if(aku)muatTeman().then(function(){if(om.style.display!="none"&&!(document.activeElement&&om.contains(document.activeElement)&&document.activeElement.tagName=="INPUT"))gambar(msg)})}
function tutup(){om.style.display="none"}
function galat(e){var m=(e&&e.message)||String(e);
 if(/Invalid login/i.test(m))return"Email atau password salah.";
 if(/already registered/i.test(m))return"Email sudah terdaftar. Tekan Masuk.";
 if(/at least 6/i.test(m))return"Password minimal 6 karakter.";
 if(/does not exist|schema cache|PGRST20/i.test(m))return"Database belum disiapkan (jalankan kbs_database.sql).";
 if(/postMessage|cloned|DataClone/i.test(m))return"Jendela pratinjau memblokir koneksi ke server. Buka game lewat alamat websitenya.";if(/fetch|network/i.test(m))return"Tidak ada koneksi internet. Bila game dibuka di jendela pratinjau, buka lewat alamat websitenya.";return m}

var MD16="masuk";function gambar(msg){var ok=ok16;ok.textContent="";var atas=E("div",null,"h16"),jd=E("b",aku?T16o("Teman & Kunjungan","Friends & Visits"):T16o("Main bareng teman","Play with friends"));jd.appendChild(E("small",aku?T16o("Lihat siapa yang online dan kunjungi kampungnya","See who is online and visit their village"):T16o("Satu akun untuk teman, kunjungan, dan cadangan data","One account for friends, visits and backups")));atas.appendChild(jd);var tx=tombol("✕",tutup,"x16");tx.setAttribute("aria-label","Tutup");atas.appendChild(tx);ok.appendChild(atas);var isi16=E("div",null,"i16");ok.appendChild(isi16);ok=isi16;
 var err=E("div",msg||"","e");ok.appendChild(err);var prk=function(){if(window.WM&&WM.open&&S.on&&!VIS){var p=tombol("",function(){tutup();WM.open("lb")},"s p16");p.appendChild(E("span","🏆"));p.appendChild(document.createTextNode(T16o("Peringkat semua pemain","All player rankings")));ok.appendChild(p)}};
 if(!sb){err.textContent="Fitur online tidak bisa dimuat. Periksa internet lalu muat ulang.";prk();return}
 if(!aku){
  var baru=MD16=="daftar",gr=E("div",null,"g16");[["🏡",T16o("Kunjungi kampung teman","Visit friends' villages")],["💬",T16o("Chat dan lawan monster bareng","Chat and fight monsters together")],["☁️",T16o("Data aman saat ganti HP","Data is safe on a new phone")]].forEach(function(x){var d=E("div");d.appendChild(E("i",x[0]));d.appendChild(document.createTextNode(x[1]));gr.appendChild(d)});ok.appendChild(gr);
  var tab=E("div",null,"s16");[["masuk",T16o("Masuk","Sign in")],["daftar",T16o("Daftar akun baru","Create account")]].forEach(function(x){var b=tombol(x[1],function(){simpanF=[em.value,pw.value,nm.value];MD16=x[0];gambar()});if(MD16==x[0])b.className="on";tab.appendChild(b)});ok.appendChild(tab);
  function kolom(l,ik,inp,ket){var w=E("label",l+" ","f16");if(ket)w.appendChild(E("small",ket));var q=E("span",null,"w16");q.appendChild(E("em",ik));q.appendChild(inp);w.appendChild(q);ok.appendChild(w);return q}
  var em=E("input");em.type="email";em.autocomplete="email";em.placeholder="nama@email.com";var pw=E("input");pw.type="password";pw.autocomplete=baru?"new-password":"current-password";pw.placeholder=T16o("Minimal 6 karakter","At least 6 characters");
  var nm=E("input");nm.maxLength=14;nm.placeholder=T16o("Contoh: Wanz","Example: Wanz");if(simpanF){em.value=simpanF[0];pw.value=simpanF[1];nm.value=simpanF[2]}else if(baru&&U16.nm&&U16.nm!="Pemain")nm.value=U16.nm;
  if(baru)kolom(T16o("Nama di game","Name in game"),"🙂",nm,T16o("maksimal 14 huruf","up to 14 letters"));kolom("Email","✉️",em);var kp=kolom("Password","🔒",pw,baru?T16o("minimal 6 karakter","at least 6 characters"):""),lh=tombol(T16o("Lihat","Show"),function(){var p=pw.type=="password";pw.type=p?"text":"password";lh.textContent=p?T16o("Tutup","Hide"):T16o("Lihat","Show")},"s lh16");kp.appendChild(lh);
  var jalan=function(daftar){return async function(){err.textContent="Menghubungkan…";try{
    if(daftar&&!nm.value.trim()){err.textContent="Isi nama di game dulu.";return}
    var a={email:em.value.trim(),password:pw.value};
    var r=daftar?await sb.auth.signUp(a):await sb.auth.signInWithPassword(a);if(r.error)throw r.error;
    if(!r.data.session){err.textContent="Akun dibuat tapi belum aktif. Matikan 'Confirm email' di Supabase, hapus user ini, lalu daftar lagi.";return}
    await masukSukses(daftar?nm.value:null);buka()}catch(e){err.textContent=galat(e)}}};
  var ut=tombol(baru?T16o("Buat akun dan masuk","Create account"):T16o("Masuk","Sign in"),function(){simpanF=[em.value,pw.value,nm.value];jalan(baru)()},"u16");ok.appendChild(ut);[em,pw,nm].forEach(function(x){x.addEventListener("keydown",function(e){if(e.key=="Enter")ut.click()})});ok.appendChild(E("div",baru?T16o("Sudah punya akun? Pilih Masuk di atas.","Already have an account? Choose Sign in above."):T16o("Belum punya akun? Pilih Daftar akun baru di atas.","No account yet? Choose Create account above."),"n16"));prk();return}
 simpanF=null;MD16="masuk";var lo=lokal()||{},hd=E("div",null,"pf"),av=avEl((window.AV16&&AV16.sel),"av",(aku.nama||"?").charAt(0).toUpperCase()),inf=E("div",null,"if");inf.appendChild(E("b",aku.nama));inf.appendChild(E("small",infoBaris(+lo.lvx||S.lvx||1,lo.wm&&lo.wm.job)));inf.appendChild(E("small","ID: "+aku.kode));hd.appendChild(av);hd.appendChild(inf);
 hd.appendChild(tombol("📋 Salin ID",function(){try{navigator.clipboard.writeText(aku.kode);err.textContent="ID disalin."}catch(e){}},"s"));ok.appendChild(hd);
 if(!VIS&&!konflik){var ks=E("div",(function(){if(!akhirOk)return"☁️ Menyambungkan…";if(Date.now()-akhirOk>30000)return"⚠️ Sedang offline. Progres dikirim otomatis saat internet kembali.";return"☁️ Sinkron otomatis aktif. Progres sama di semua perangkat dengan akun ini."})());ks.style.cssText="margin:2px 0 10px;font:700 13px system-ui,sans-serif;color:#0b6b5e;text-align:center";ok.appendChild(ks)}
 if(konflik){var kr=E("div",null,"r"),lk=lokal(),ringkas=function(d){return"Level "+(d.lvx||1)+" · hari "+(d.day||1)};
  kr.appendChild(E("span","⚠️ Kamu memulai dari awal di perangkat ini, tapi progres online masih ada. Mau pakai yang mana?"));
  kr.appendChild(tombol("☁️ Online: "+ringkas(konflik.data)+" ("+new Date(konflik.v).toLocaleString("id-ID",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})+")",pulihkan));
  kr.appendChild(tombol("📱 Perangkat ini: "+(lk?ringkas(lk):"mulai dari awal"),pakaiLokal,"m"));ok.appendChild(kr)}
 var nt=function(j){return teman.filter(function(t){return t.jenis==j}).length};
 var TT=[["teman","👥 Teman",nt("teman")],["masuk","📨 Masuk",nt("masuk")],["tambah","➕ Tambah",0],["lain","⚙️ Lainnya",0]];
 if(!window._tabT)window._tabT="teman";if(window._tabT=="teman"&&!nt("teman")&&nt("masuk"))window._tabT="masuk";
 var tb=E("div",null,"tb");TT.forEach(function(x){var bt=E("button",x[1]+(x[2]?" ("+x[2]+")":""));if(window._tabT==x[0])bt.className="on";if(x[0]=="masuk"&&x[2])bt.className+=" ping";bt.onclick=function(){window._tabT=x[0];gambar()};tb.appendChild(bt)});ok.appendChild(tb);
 var aksi=function(t,a,tanya){return async function(){if(tanya&&!confirm(tanya))return;var x=await sb.rpc("atur_teman",{p_id:t.id,p_aksi:a});if(!x.error&&(a=="hapus"||a=="blokir"))siar("kick",{ke:t.id});await muatTeman();gambar(x.error?galat(x.error):"")}};
 var kartu=function(t,tombolList,sub){var c=E("div",null,"fc"),f=INFO[t.id]||{},d=avEl(f.av,"av"+(t.jenis=="teman"&&t.online?" on":""),(t.nama||"?").charAt(0).toUpperCase(),f.avi);var i2=E("div",null,"if");i2.appendChild(E("b",t.nama));if(t.jenis=="teman"&&f.lv)i2.appendChild(E("small",infoBaris(f.lv,f.job)));i2.appendChild(E("small",sub||t.kode));c.appendChild(d);c.appendChild(i2);var ac=E("div",null,"ac");tombolList.forEach(function(x){ac.appendChild(x)});c.appendChild(ac);return c};
 var T=window._tabT;
 if(T=="tambah"){ok.appendChild(E("div","Masukkan ID teman (minta ke temanmu, bentuknya SRI-XXXXXX).","hint"));var id=E("input");id.placeholder="ID teman, contoh SRI-1A2B3C";ok.appendChild(id);
  ok.appendChild(tombol("Kirim permintaan",async function(){if(!id.value.trim())return;var r=await sb.rpc("minta_teman",{p_kode:id.value});await muatTeman();gambar(r.error?galat(r.error):r.data)}))}
 else if(T=="lain"){[["keluar","Menunggu diterima"],["blokir","Diblokir"]].forEach(function(g){var l=teman.filter(function(t){return t.jenis==g[0]});ok.appendChild(E("h3",g[1]+" ("+l.length+")"));if(!l.length)ok.appendChild(E("div","Kosong.","hint"));
   l.forEach(function(t){ok.appendChild(kartu(t,[g[0]=="keluar"?tombol("Batalkan",aksi(t,"hapus"),"s"):tombol("Buka blokir",aksi(t,"buka"),"s")]))})});
  ok.appendChild(E("h3","Koneksi"));ok.appendChild(E("div","Sambungan langsung antar teman membuat gerakan lebih mulus dan menghemat kuota server. Alamat IP-mu terlihat oleh teman yang bermain bersamamu.","hint"));ok.appendChild(tombol("🔗 Sambungan langsung: "+(P2.on?"AKTIF":"MATI"),function(){P2.on=!P2.on;try{SS.call(localStorage,"kbs_p2p",P2.on?"1":"0")}catch(e){}gambar()},"s"));
  ok.appendChild(tombol("Keluar akun",async function(){if(S.on&&!VIS)try{simpan()}catch(e){}await cadangkan();keluarRuang();await sb.auth.signOut();aku=null;teman=[];konflik=null;cadanganOk=false;vilUp="";sesi=awanN=0;akhirVil=0;if(VIS)return pulang();gambar()},"m"))}
 else if(T=="masuk"){var lm=teman.filter(function(t){return t.jenis=="masuk"});if(!lm.length)ok.appendChild(E("div","Tidak ada permintaan pertemanan.","hint"));
  lm.forEach(function(t){ok.appendChild(kartu(t,[tombol("✔ Terima",aksi(t,"terima")),tombol("✖ Tolak",aksi(t,"tolak"),"s")]))})}
 else{var lt=teman.filter(function(t){return t.jenis=="teman"});lt.sort(function(x,y){return (y.online?1:0)-(x.online?1:0)});if(!lt.length)ok.appendChild(E("div","Belum ada teman. Buka tab ➕ Tambah lalu kirim ID kamu ke temanmu.","hint"));
  lt.forEach(function(t){var bs=[];if(!VIS||VIS.id!=t.id)bs.push(tombol(t.online?"🏡 Kunjungi":"🏡 Lihat kampung",function(){kunjungi(t)}));bs.push(tombol("🗑",aksi(t,"hapus","Hapus "+t.nama+" dari teman?"),"s"));bs.push(tombol("🚫",aksi(t,"blokir","Blokir "+t.nama+"?"),"m"));ok.appendChild(kartu(t,bs,(t.online?"🟢 online":"⚪ offline")+" · "+t.kode))})}
 prk()}
var INFO={};
function jobNama(j){try{var o=WM.CFG.jobs[j];return o?o.n:null}catch(e){return null}}
async function muatInfo(){var now=Date.now(),ids=teman.filter(function(t){return t.jenis=="teman"&&(!INFO[t.id]||now-INFO[t.id].t>120000)}).slice(0,24);
 await Promise.all(ids.map(async function(t){try{var r=await sb.from("villages").select("data").eq("owner",t.id).maybeSingle(),d=r&&r.data&&r.data.data;INFO[t.id]=d?{t:now,lv:+d.lvx||1,job:d.wmj||null,av:d.avs||null,avi:(d.avi&&AVI.test(d.avi))?d.avi:null}:{t:now}}catch(e){INFO[t.id]={t:now}}}))}
async function muatTeman(){var r=await sb.rpc("daftar_teman");if(r.error)return false;teman=r.data||[];try{await Promise.race([muatInfo(),new Promise(function(z){setTimeout(z,3500)})])}catch(e){}return true}
function avEl(sel,kelas,huruf,img){var d=E("div",null,kelas);if(img&&AVI.test(img)){var im=document.createElement("img");im.alt="";im.style.cssText="width:100%;height:100%;border-radius:50%;display:block;object-fit:cover";im.src=img;d.appendChild(im);d.className+=" pic";return d}if(sel&&window.avDraw16){try{var c=document.createElement("canvas");c.width=c.height=96;c.style.cssText="width:100%;height:100%;border-radius:50%;display:block";avDraw16(c,sel);d.appendChild(c);d.className+=" pic";return d}catch(e){}}d.textContent=huruf;return d}
function infoBaris(lv,job){return "⭐ Lv "+(lv||"?")+" · 🎭 "+(job?(jobNama(job)||job):"Belum punya job")}
async function masukSukses(nama){if(nama&&nama.trim())pakaiNama(nama);var r=await sb.rpc("profil_saya",{p_nama:U16.nm!="Pemain"?U16.nm:nama});if(r.error)throw r.error;aku=r.data;if(U16.nm=="Pemain"&&aku.nama!="Pemain")pakaiNama(aku.nama);await sb.realtime.setAuth();var ss=await sb.auth.getSession();token=(ss.data.session&&ss.data.session.access_token)||"";if(!VIS){if(S.on)try{simpan()}catch(e){}try{var ql=JSON.parse(localStorage.getItem("kbs_sync"));akunLain=!!(ql&&ql.u&&ql.u!=uid()&&ql.v)}catch(e){}lainMati=false;lainCek=0;await Promise.race([sinkronLain(),new Promise(function(z){setTimeout(z,4000)})]);await sinkron()}await muatTeman()}

/* ---------- cadangan & tampilan kampung ---------- */
function pakaiNama(n){U16.nm=String(n).trim().slice(0,14);try{localStorage.setItem("kbs_pname",U16.nm)}catch(e){}}
function lokal(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
/* SINKRON ANTAR PERANGKAT. kbs_sync mencatat versi online terakhir yang dipegang perangkat ini:
   u=akun, v=waktu versi online (ms), s=sidik simpanan saat itu, pv/ps=kiriman yang balasannya belum diterima.
   Online berubah & lokal tidak -> ambil online. Lokal berubah & online tidak -> kirim. Dua-duanya berubah -> dipilih OTOMATIS (lihat pilih()).
   j=versi-versi sebelumnya, ikut dikirim sebagai data._jejak: bila kiriman terakhir saat game ditutup ada di jejak, berarti sudah diterima.
   Kiriman bersyarat versi (updated_at), jadi perangkat yang ketinggalan tidak bisa menimpa progres baru. */
function urut_(v){if(Array.isArray(v))return v.map(urut_);if(v&&typeof v=="object"){var o={};Object.keys(v).sort().forEach(function(k){if(k!="at"&&k!="dunia"&&k!="h"&&k!="_jejak"&&k!="_alat")o[k]=urut_(v[k])});return o}return v}
function sidikDari(d){var t=JSON.stringify(urut_(d)),a=5381,b=52711;for(var i=0;i<t.length;i++){var c=t.charCodeAt(i);a=(a*33^c)>>>0;b=(b*31+c)>>>0}return a.toString(36)+b.toString(36)+t.length}
function meta(){try{var m=JSON.parse(localStorage.getItem("kbs_sync"));if(m&&m.u==uid())return m}catch(e){}return{u:uid(),v:0,s:""}}
function setMeta(m){try{SS.call(localStorage,"kbs_sync",JSON.stringify(m))}catch(e){}}
function simpanLama(d){try{SS.call(localStorage,"kbs_lama",JSON.stringify(d))}catch(e){}}
var akunLain=false;
async function cekCadangan(){cadanganOk=false;akunLain=false;try{var q=JSON.parse(localStorage.getItem("kbs_sync"));akunLain=!!(q&&q.u&&q.u!=uid()&&q.v)}catch(e){}var r=await sb.from("saves").select("data,updated_at").eq("owner",uid()).maybeSingle();if(r.error)return;akhirOk=akhirCek=Date.now();
 var l=lokal(),m=meta();awanWm=r.data&&r.data.data&&r.data.data.wm||null;if(!r.data){awanN=0;konflik=null;setMeta({u:uid(),v:0,s:""});cadanganOk=true;return}
 var c={data:r.data.data,v:Date.parse(r.data.updated_at)},sc_=sidikDari(c.data),sl=l?sidikDari(l):"";
 var jj=(Array.isArray(c.data._jejak)?c.data._jejak:[]).filter(function(z){return z!=c.v}).concat(c.v);c.j=jj.slice(-30);delete c.data._jejak;var al=c.data._alat||{};delete c.data._alat;c.n=+al.n||0;c.id=al.id;awanN=c.n;if(m.pv&&jj.indexOf(m.pv)>=0)m={u:m.u,v:m.pv,s:m.ps};
 if(l&&S.on&&sesi&&m.v!=c.v&&c.id!=ALAT&&c.n>sesi&&sc_==sl){konflik=c;return ambilOnline()}
 if(l&&(m.v==c.v||sc_==sl)){konflik=null;setMeta({u:uid(),v:c.v,s:sc_,j:c.j});cadanganOk=true;return}
 konflik=c;if(!l){if(!m.v)ambilOnline();return} /* simpanan kosong padahal pernah sinkron = pemain memilih main ulang: satu-satunya keadaan yang ditanyakan */
 if((m.v&&m.s==sl)||!pilih(l,c))return ambilOnline();
 /* perangkat ini lebih maju: pakai yang di sini, versi online disimpan sebagai cadangan */
 simpanLama(c.data);setMeta({u:uid(),v:c.v,s:"",j:c.j});if(sesi)sesi=Math.max(sesi,c.n+1);konflik=null;cadanganOk=true}
/* SIAPA YANG DIPAKAI bila dua perangkat sama-sama berubah. true = perangkat ini.
   Level lebih tinggi selalu menang. Level sama: yang terakhir mulai main menang; bila perangkat ini lama terputus dari internet, EXP dibandingkan. */
var ALAT=Math.random().toString(36).slice(2,10),sesi=0,awanN=0,akhirOk=0,akhirCek=0,akhirKirim=0,akhirVil=0;
function pilih(l,c){var o=c.data,a=(+l.lvx||1)-(+o.lvx||1),b=(+l.xpx||0)-(+o.xpx||0);if(akunLain)return false;if(a)return a>0;
 if(S.on&&sesi){if(c.id==ALAT||c.n<sesi)return true;return Date.now()-akhirOk>60000&&b>0}
 return b?b>0:(+l.at||0)>(+o.at||0)}
function ambilOnline(){var c=konflik,l=lokal();if(!c)return;if(l)simpanLama(l);var sc_=sidikDari(c.data);
 /* brankas monster: data monster setempat hanya dipertahankan bila jauh lebih lengkap (aturan game); selain itu brankas ikut versi online */
 try{var lw=l&&l.wm,cw=c.data.wm;if(lw&&skorWm(cw)<skorWm(lw)*.5)c.data.wm=lw;else if(cw){var bk=localStorage.getItem("kbs_wmv_cur");if(bk)SS.call(localStorage,"kbs_wmv_old",bk);SS.call(localStorage,"kbs_wmv_cur",JSON.stringify({t:Date.now(),wm:cw}))}}catch(e){}
 try{SS.call(localStorage,KEY,JSON.stringify(c.data))}catch(e){return gambar("Gagal menyimpan. Ruang penyimpanan penuh.")}
 setMeta({u:uid(),v:c.v,s:sc_,j:c.j});
 /* Di layar awal dan baru saja memuat ulang: cukup ganti simpanannya (dibaca saat tombol main ditekan). Tanpa ini layar awal berputar terus bila perangkat lain sedang bermain. */
 var tb=+sessionStorage.getItem("kbs_muat")||0;if(!S.on&&(Date.now()-tb<600000||(l&&(l.gender||"M")==(c.data.gender||"M")))){konflik=null;cadanganOk=true;window.KBS_MEM=null;if(!l||l.lvx!=c.data.lvx)pesan("☁️ Progres terbaru dimuat (Level "+(c.data.lvx||1)+")");return}
 ssSet("kbs_muat",String(Date.now()));kunci=true;ssSet("kbs_baru",(S.on?"☁️ Akunmu dimainkan di perangkat lain. ":"☁️ ")+"Progres terbaru dimuat (Level "+(c.data.lvx||1)+")");location.reload()}
function pulihkan(){if(konflik&&confirm("Pakai progres online? Progres di perangkat ini akan diganti.")){ssDel("kbs_muat");ambilOnline()}}
async function pakaiLokal(){if(!konflik||!confirm("Pakai progres perangkat ini? Progres online akan diganti."))return;simpanLama(konflik.data);setMeta({u:uid(),v:konflik.v,s:"",j:konflik.j});konflik=null;cadanganOk=true;await cadangkan();gambar(konflik?"Progres online baru saja berubah lagi. Pilih ulang.":meta().s?"Progres online sudah diperbarui.":"Oke, progres perangkat ini dipakai. Progres terkirim setelah kamu mulai main.")}
/* Cek dulu, lalu kirim. Dipanggil saat masuk, saat game dibuka lagi, dan saat kiriman ditolak. */
function tabBeku(){return!!(window.WM&&WM.vault&&WM.vault.st&&WM.vault.st.frz)}
async function sinkron(){if(VIS||!aku||mengecek||kunci||tabBeku())return;mengecek=true;var ada=!!konflik;try{await cekCadangan();if(!kunci&&cadanganOk)await cadangkan()}catch(e){console.warn("sinkron",e)}mengecek=false;
 if(konflik&&!kunci&&!ada)buka()}
var awanWm=null,awanLw=false;
/* avatar yang dikirim ke pemain lain: preset "p3" atau kode foto "@1a2b3c4d5e" (foto diambil lewat foto_ambil) */
var AVK=/^(p\d{1,2}|@[0-9a-f]{10})$/;function avLain(a){a=String(a||"p0");return AVK.test(a)?a:"p0"}function avKu(){try{return window.WM&&WM.avOut?avLain(WM.avOut()):window.AV16?avLain(AV16.sel):"p0"}catch(e){return"p0"}}
var AVI=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]{20,24000}$/;
function untukTamu(d){var v=JSON.parse(JSON.stringify(d));v.wmj=(d.wm&&d.wm.job)||null;v.avs=(window.AV16&&/^p\d+$/.test(AV16.sel))?AV16.sel:"p0";try{if(window.AV16&&AV16.sel=="img"){var im=localStorage.getItem("kbs_avimg");if(im&&AVI.test(im))v.avi=im}}catch(e){}["dunia","at","cash","cashD","bnk","bnkH","bnkA","bnkD","bnkW","hist","last","led","wm"].forEach(function(k){delete v[k]});v.cash=0;v.hist=[];return v}
function skorWm(w){if(!w||typeof w!="object")return 0;if(window.WM&&WM.vault)return WM.vault.prog(w);var n=(w.job?50:0)+((w.gr&&w.gr.bag)?w.gr.bag.length*20:0)+Object.keys(w.sk||{}).length*10;for(var k in(w.bag||{}))n+=Math.min(50,w.bag[k]|0);return n+((w.st&&w.st.kills)||0)}
var mengirim=false,susul=false,klaim=false;
/* sebelum game dimulai, simpanan boleh dikirim asal data monsternya tidak jauh lebih sedikit daripada isi brankas */
function bolehKirim(d){if(!(window.WM&&WM.vault))return true;if(WM.vault.ok())return true;if(S.on||tabBeku())return false;try{var b=WM.vault.read("cur");return !b||skorWm(d.wm)>=skorWm(b.wm)*.5}catch(e){return false}}
function cap(){return{n:S.on&&sesi?sesi:awanN,id:ALAT}}
function selesaiKirim(){mengirim=false;if(susul){susul=false;setTimeout(function(){if(document.hidden)kirimAkhir();else cadangkan()},0)}}
async function cadangkan(){if(VIS||!aku||!cadanganOk||mengirim||kunci)return;var d=lokal();if(!d||!bolehKirim(d))return;if(!S.on)sesi=0;else if(!sesi){sesi=awanN+1;klaim=true}if(awanWm&&skorWm(d.wm)<skorWm(awanWm)*.5&&!awanLw){if(WM.vault&&WM.vault.fromCloud(awanWm)){d=lokal()}else{d.wm=awanWm}}awanWm=d.wm||awanWm;var id=uid(),s=sidikDari(d),m=meta(),tolak=false;mengirim=true;
 try{if(s!=m.s||klaim){var v=Math.max(Date.now(),(m.v||0)+1),t=new Date(v).toISOString(),j=(m.j||[]).concat(v).slice(-30),al=cap(),kd=Object.assign({},d,{_jejak:j,_alat:al}),x={data:kd,updated_at:t};setMeta({u:id,v:m.v,s:m.s,j:m.j,pv:v,ps:s});
   var a=m.v?await sb.from("saves").update(x).eq("owner",id).eq("updated_at",new Date(m.v).toISOString()).select("updated_at"):await sb.from("saves").insert({owner:id,data:kd,updated_at:t}).select("updated_at");
   if(!a.error&&a.data&&a.data.length){setMeta({u:id,v:v,s:s,j:j});awanN=al.n;klaim=false;akhirOk=akhirKirim=Date.now()}else if(!a.error||a.error.code=="23505"){tolak=true;cadanganOk=false}}
  selesaiKirim();if(!tolak&&vilUp!=s&&meta().s==s&&Date.now()-akhirVil>30000){akhirVil=Date.now();var b=await sb.from("villages").upsert({owner:id,data:untukTamu(d),updated_at:new Date().toISOString()});if(!b.error)vilUp=s}
 }catch(e){if(mengirim)selesaiKirim()}if(tolak&&!mengecek){await sinkron()}else if(tolak){await cekCadangan()}}
/* Game ditutup / pindah aplikasi: kirim sekali lagi dengan keepalive (batas browser 64 KB). */
function kirimAkhir(){if(VIS||!aku||!token||kunci||!cadanganOk)return;if(mengirim){susul=true;return}if(S.on)try{simpan()}catch(e){}
 var d=lokal(),m=meta();if(!d||!m.v||!bolehKirim(d))return;var s=sidikDari(d);if(s==m.s)return;var v=Math.max(Date.now(),m.v+1),al=cap(),j=(m.j||[]).concat(v).slice(-30),isi=JSON.stringify({data:Object.assign({},d,{_jejak:j,_alat:al}),updated_at:new Date(v).toISOString()});
 if(new Blob([isi]).size>60000){cadangkan();return}
 mengirim=true;setMeta({u:m.u,v:m.v,s:m.s,j:m.j,pv:v,ps:s});
 fetch(URL_+"/rest/v1/saves?owner=eq."+m.u+"&updated_at=eq."+encodeURIComponent(new Date(m.v).toISOString())+"&select=updated_at",{method:"PATCH",keepalive:true,headers:{apikey:ANON,Authorization:"Bearer "+token,"Content-Type":"application/json",Prefer:"return=representation"},body:isi})
 .then(function(r){return r.ok?r.json():null}).then(function(r){if(r&&r.length)setMeta({u:m.u,v:v,s:s,j:j});else if(r)cadanganOk=false;selesaiKirim()},selesaiKirim)}
document.addEventListener("visibilitychange",function(){if(document.hidden)kirimAkhir();else sinkron()});
addEventListener("pagehide",kirimAkhir);addEventListener("online",function(){sinkron()});
/* Tombol mulai: samakan dulu dengan server (maks. 4 dtk), lalu game mulai sendiri. */
var tahan=0,lolos=false,nunggu=false;document.addEventListener("click",function(ev){var b=$("go");if(VIS||!b||!b.contains(ev.target)||lolos)return;
 if(konflik){ev.stopImmediatePropagation();ev.preventDefault();return buka("Pilih dulu progres yang mau dipakai.")}
 if(!(Date.now()<tahan)&&(!aku||Date.now()-akhirCek<3000))return;
 ev.stopImmediatePropagation();ev.preventDefault();if(nunggu)return;nunggu=true;pesan("☁️ Menyamakan progres…");
 (async function(){var t0=Date.now(),jeda=function(n){return new Promise(function(z){setTimeout(z,n)})};while((Date.now()<tahan||mengecek)&&Date.now()-t0<6000)await jeda(100);
  if(aku&&!konflik&&Date.now()-akhirCek>3000)await Promise.race([sinkron(),jeda(4000)]);nunggu=false;if(kunci||konflik)return;lolos=true;try{b.click()}finally{lolos=false}})()},true);
/* DATA LAIN IKUT AKUN: foto profil, nama, karakter, bahasa, suara, penanda peta, dan lainnya (tabel data_lain).
   Tiap data punya waktu ubah sendiri; yang terakhir diubah menang. Kualitas grafis dan ukuran tampilan sengaja tetap per perangkat. */
var LAIN=["kbs_avimg","kbs_avsel","kbs_pname","kbs_gender19","kbs_glock19","kbs17_don","kbs19_seen","kbs_azan","kbs_cerita19","kbs_evp18","kbs_fs19","kbs_lampu","kbs_mzoom","kbs_pin16","kbs_qp16","kbs_set16","kbs_snd","kbs_snd19","kbs_snd2","kbs_snd3","kbs_tsnd19"],lainMati=false,lainSibuk=false,lainCek=0;
function kunciLain(){return LAIN.concat("kbs_avk_"+URL_.replace(/^https?:..|[.].*$/g,"")+uid())}
function sidikT(t){var a=5381;for(var i=0;i<t.length;i++)a=(a*33^t.charCodeAt(i))>>>0;return a.toString(36)+t.length}
function metaLain(){try{var m=JSON.parse(localStorage.getItem("kbs_lain"));if(m&&m.u==uid())return m}catch(e){}return{u:uid(),k:{}}}
function pasangLain(k,v){try{if(k=="kbs_avimg"){var im=new Image();im.onload=function(){AV16.img=im;try{avDraw16()}catch(e){}if(om.style.display!="none"&&aku&&!(document.activeElement&&/INPUT/.test(document.activeElement.tagName)))gambar()};im.src=v}
  else if(k=="kbs_avsel"){AV16.sel=v;avDraw16()}
  else if(k=="kbs_pname"&&v)U16.nm=v;
  else if(k=="kbs_gender19"&&!S.on&&window.G19!==undefined){G19.g=v=="F"?"F":"M";G19.sw=0}
  else if(k=="kbs_glock19"&&!S.on)G19.lk=v=="1"?1:0}catch(e){}}
async function sinkronLain(){if(VIS||!aku||lainMati||lainSibuk||kunci||tabBeku())return;lainSibuk=true;
 try{var id=uid(),m=metaLain(),baru=!Object.keys(m.k).length,ubah=false,n=Date.now(),L={};
  kunciLain().forEach(function(k){var v=localStorage.getItem(k);if(v==null)return;var h=sidikT(v),q=m.k[k];L[k]={v:v,h:h,t:q?(q.h==h?q.t:n):0};if(!q||q.h!=h)ubah=true});
  if(!ubah&&n-lainCek<15000){lainSibuk=false;return}
  var r=await sb.from("data_lain").select("isi,updated_at").eq("owner",id).maybeSingle();
  if(r.error){if(/does not exist|schema cache|could not find/i.test(r.error.message||"")){lainMati=true;console.warn("data_lain belum dipasang di server (jalankan 5_data_lain.sql)")}lainSibuk=false;return}
  if(id!=uid()||kunci){lainSibuk=false;return}
  lainCek=n;var o=(r.data&&r.data.isi)||{},kirim=!r.data,lain=akunLain;
  kunciLain().forEach(function(k){var a=L[k],b=o[k];if(b&&typeof b.v!="string")b=null;
   var fotoSini=a&&b&&!a.t&&k=="kbs_avsel"&&a.v=="img"&&b.v!="img"&&!lain;
   if(b&&(!a||lain||(+b.t||0)>a.t||(!a.t&&!fotoSini&&b.v!=a.v))){if(!a||a.v!=b.v){try{SS.call(localStorage,k,b.v)}catch(e){return}pasangLain(k,b.v)}m.k[k]={h:sidikT(b.v),t:+b.t||1}}
   else if(a){if(lain&&r.data&&!b&&/^kbs_av/.test(k)){SR.call(localStorage,k);delete m.k[k];if(k=="kbs_avsel")pasangLain(k,"p0");return}
    var t=a.t||(fotoSini?n:1);m.k[k]={h:a.h,t:t};if(!b||b.v!=a.v){o[k]={v:a.v,t:t};kirim=true}}});
  if(kirim){var w=await sb.from("data_lain").upsert({owner:id,isi:o,updated_at:new Date().toISOString()});if(w.error){lainSibuk=false;return}}
  try{SS.call(localStorage,"kbs_lain",JSON.stringify(m))}catch(e){}
 }catch(e){console.warn("data lain",e)}lainSibuk=false}
setInterval(function(){if(!document.hidden)sinkronLain()},4000);

/* HAMPIR LANGSUNG: kirim tiap 6 dtk dan seketika saat naik level; cek perubahan dari perangkat lain tiap 6 dtk (hanya membaca waktu versi). */
var lvAkhir=0,ngintip=false;
setInterval(function(){if(VIS||!aku||document.hidden||kunci||tabBeku())return;if(S.on&&!sesi&&cadanganOk){sesi=awanN+1;klaim=true}var naik=S.on&&lvAkhir&&S.lvx>lvAkhir;lvAkhir=S.on?S.lvx||1:0;if(naik){try{simpan()}catch(e){}cadangkan()}},1000);
setInterval(async function(){if(VIS||!aku||document.hidden||kunci||konflik||tabBeku()||ngintip||mengecek)return;if(!cadanganOk)return sinkron();
 if(!mengirim){ngintip=true;try{var r=await sb.from("saves").select("updated_at").eq("owner",uid()).maybeSingle(),m=meta();
   if(!r.error){akhirOk=akhirCek=Date.now();if(r.data&&!mengirim){var v=Date.parse(r.data.updated_at);if(v!=m.v&&v!=m.pv){ngintip=false;return sinkron()}}}}catch(e){}ngintip=false}
 if(S.on)try{simpan()}catch(e){}cadangkan()},6000);

try{var lvb=sessionStorage.getItem("kbs_baru");if(lvb){ssDel("kbs_baru");setTimeout(function(){pesan(lvb)},1200)}}catch(e){}

/* ---------- berkunjung ---------- */
async function kunjungi(t){gambar("Mengecek "+t.nama+"…");await muatTeman();var tt=teman.find(function(x){return x.id==t.id});if(!tt)return gambar(t.nama+" bukan teman Anda lagi.");var r=await sb.from("villages").select("data").eq("owner",t.id).maybeSingle();
 if(r.error||!r.data)return gambar(r.error?galat(r.error):t.nama+" belum menyimpan kampungnya. Minta dia main sebentar dalam keadaan sudah masuk akun.");
 try{if(S.on&&!VIS){simpan();await cadangkan()}}catch(e){}
 ssSet("kbs_visit",JSON.stringify({id:t.id,nama:t.nama,off:!tt.online}));if(!sessionStorage.getItem("kbs_visit"))return gambar("Browser memblokir penyimpanan sementara.");location.reload()}
function pulang(){ssDel("kbs_visit");try{keluarRuang()}catch(e){}setTimeout(function(){location.reload()},250)}
async function siapkanTamu(){var go=$("go"),p=$("st").querySelector("p");go.disabled=true;go.textContent="Menghubungkan…";$("vnw").style.display="none";
 Array.prototype.forEach.call($("st").querySelectorAll("button.sec"),function(b){b.style.display="none"});
 p.textContent="Bertamu ke kampung "+VIS.nama+". Simpanan kampung Anda sendiri tidak berubah.";
 var r=aku?await sb.from("villages").select("data").eq("owner",VIS.id).maybeSingle():{};
 if(!r.data){p.textContent="Tidak bisa masuk ke kampung "+VIS.nama+".";go.disabled=false;go.textContent="Pulang";go.onclick=function(e){e.stopImmediatePropagation();pulang()};return}
 var d=r.data.data,milik=lokal()||{};["cash","inv","lvx","xpx","title16","gender","shoes","senOwned","torchOwned","torch","umb","tt17"].forEach(function(k){if(milik[k]!==undefined)d[k]=milik[k];else delete d[k]});
 if(d.cash===undefined)d.cash=0;if(d.lvx===undefined){d.lvx=1;d.xpx=0}if(!d.inv)d.inv={};window.baca=function(){return d};go.disabled=false;go.textContent="Masuk ke kampung "+VIS.nama;
 go.addEventListener("click",function(){try{if(S.vn)vilSet(S.vn);pl.position.set(Math.random()*3-1.5,0,10+Math.random()*2);pesan("👋 Selamat datang di kampung "+VIS.nama)}catch(e){}})}

/* ---------- ruang bersama ---------- */
var BUB=E("div");BUB.id="obl";document.body.appendChild(BUB);
var vv=new THREE.Vector3();
/* Tag nama/level/title: sama persis dengan milik game, dipakai juga untuk teman. */
function buatTag(g){var cv=document.createElement("canvas");cv.width=640;cv.height=250;var tx=new THREE.CanvasTexture(cv);tx.minFilter=THREE.LinearFilter;tx.generateMipmaps=false;
 var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false}));sp.scale.set(3.3,1.29,1);sp.position.set(0,2.85,0);sp.renderOrder=20;g.add(sp);return{sp:sp,cx:cv.getContext("2d"),tx:tx,key:null,st:null,ft:0,judul:false}}
/* Digambar dengan fungsi milik game (ntDraw17) memakai data teman, jadi title & warna nick sama persis. */
function gambarTag(o,now){if(now-o.tag.ft<66)return;var dt=Math.min(.1,(now-o.tag.ft)/1000);o.tag.ft=now;
 var lama={cx:NT17.cx,key:NT17.key,st:NT17.st,sp:NT17.sp,tx:NT17.tx},n=U16.nm,l=S.lvx,t=S.tt17;
 try{NT17.cx=o.tag.cx;NT17.key=o.tag.key;NT17.st=o.tag.st;NT17.sp=o.tag.sp;NT17.tx=o.tag.tx;U16.nm=o.nama;S.lvx=o.lvl;S.tt17=o.tt?JSON.parse(o.tt):null;o.tag.judul=!!eqDef17();ntDraw17(now/1000,dt);o.tag.key=NT17.key;o.tag.st=NT17.st}catch(e){console.warn("tag",e)}
 finally{Object.assign(NT17,lama);U16.nm=n;S.lvx=l;S.tt17=t}}
/* Saat kamera dekat, tag mengecil di dunia 3D sehingga ukurannya di layar tidak membesar. */
function skala(g){var px=Math.max(175,Math.min(260,innerHeight*.29));return Math.max(.15,Math.min(1,px*cam.position.distanceTo(g.position)*1.1547/(3.3*innerHeight)))}
function ukurTag(sp,g,judul){var k=skala(g);sp.scale.set(3.3*k,1.29*k,1);sp.position.y=2.3+(judul?.55:.2)*k;return k}
var render0=R.render.bind(R);
R.render=function(a,c){if(a===sc&&c===cam){if(VIS)tiruWarga();if(NT17.sp)ukurTag(NT17.sp,pl,!!eqDef17());for(var k in lain)ukurTag(lain[k].tag.sp,lain[k].g,lain[k].tag.judul);try{wmUkur()}catch(e){}}return render0(a,c)};
function gelembung(o,t){if(o.b)o.b.remove();o.b=E("div",t,"obl"+(o===akuB?" me":""));BUB.appendChild(o.b);o.bt=performance.now()+Math.min(7000,3500+t.length*50)}
function hapusGelembung(o){if(o.b){o.b.remove();o.b=null}}
function taruh(o,g,now){if(!o.b)return;if(now>o.bt){hapusGelembung(o);return}
 var k=skala(g);vv.set(g.position.x,g.position.y+2.3+1.12*k,g.position.z).project(cam);
 if(!g.visible||vv.z>1||Math.abs(vv.x)>1.1||Math.abs(vv.y)>1.2){o.b.style.display="none";return}o.b.style.display="block";
 var x=(vv.x+1)/2*innerWidth,y=(1-vv.y)/2*innerHeight;o.b.style.transform="translate("+Math.round(x)+"px,"+Math.round(y-8)+"px) translate(-50%,-100%)";o.b.style.opacity=o.bt-now<350?0:1}
/* Karakter teman dibuat dengan resep yang sama dengan karakter pemain di game. */
function karakter(f){var g=person(0xe9a800,0x222222,0,f?{hero:1,f:1}:{hero:1});g.userData.pemain=1;return g}
/* ---------- warga, angkot, jam & cuaca mengikuti pemilik kampung ---------- */
var AWAL=(window.KBS_ORANG||[]).length,kunciW=[],hit_={},dunia_=null,waktuDunia=0,lr=0;
function daftarOrang(){var L=window.KBS_ORANG||[];while(kunciW.length<L.length){var i=kunciW.length,k;if(i<AWAL)k="#"+i;else{hit_[L[i][1]]=(hit_[L[i][1]]||0)+1;k=L[i][1]+"|"+hit_[L[i][1]]}kunciW.push(k)}return L}
function ikutan(g){return g!==pl&&g.parent===sc&&!g.userData.pemain}
function sederhana(o){var r={};for(var k in o){var v=o[k],t=typeof v;if(t=="number"||t=="boolean"||t=="string")r[k]=v;else if(Array.isArray(v)&&k=="pts")r[k]=v}return r}
function potret(){var L=daftarOrang(),w=[],f=function(n){return +n.toFixed(2)};
 for(var i=0;i<L.length;i++){var g=L[i][0];if(!ikutan(g)||!g.visible)continue;w.push([kunciW[i],f(g.position.x),f(g.position.y),f(g.position.z),f(g.rotation.y),f(g.legL.rotation.x),f(g.armL.rotation.x),f(g.armR.rotation.x)])}
 return{w:w,o:[f(pl.position.x),f(pl.position.z)],h:S.h,c:S.w,d:S.day,ev:S.ev||null,a:AK12.map(sederhana),s:sederhana(AK11)}}
function pakaiDunia(p){if(!VIS||p.id!==VIS.id||!Array.isArray(p.w))return;var m={};p.w.forEach(function(x){m[x[0]]=x});dunia_={m:m,o:p.o};waktuDunia=performance.now();
 var beda=Math.abs(p.h-S.h);if(beda>.05)S.h=p.h;S.w=p.c;S.wl=999;S.day=p.d;S.ev=p.ev;
 p.a.forEach(function(x,i){var a=AK12[i];if(a&&!(RD12&&RD12.a===a))Object.assign(a,x)});Object.assign(AK11,p.s)}
function tiruWarga(){var now=performance.now(),dt=Math.min(.1,(now-lr)/1000||0);lr=now;if(!dunia_||now-waktuDunia>4000)return;var L=daftarOrang(),k=Math.min(1,dt*9);
 for(var i=0;i<L.length;i++){var g=L[i][0];if(!ikutan(g))continue;var x=dunia_.m[kunciW[i]];
  if(!x){if(Math.hypot(g.position.x-dunia_.o[0],g.position.z-dunia_.o[1])<60)g.visible=false;continue}
  var u=g.userData.tiru;if(!u||Math.hypot(u[0]-x[1],u[2]-x[3])>6)u=g.userData.tiru=[x[1],x[2],x[3],x[4]];
  u[0]+=(x[1]-u[0])*k;u[1]+=(x[2]-u[1])*k;u[2]+=(x[3]-u[2])*k;u[3]+=Math.atan2(Math.sin(x[4]-u[3]),Math.cos(x[4]-u[3]))*k;
  g.visible=true;g.position.set(u[0],u[1],u[2]);g.rotation.y=u[3];g.legL.rotation.x=x[5];g.legR.rotation.x=-x[5];g.armL.rotation.x=x[6];g.armR.rotation.x=x[7]}}
var kirimW=0;setInterval(function(){if(VIS||!ruang||!joinedAt||ruangId!==uid())return;var n=Object.keys(lain).length,now=performance.now();if(!n||now-kirimW<Math.max(250,n*120))return;kirimW=now;siar("w",potret())},60);
function bersih(m){return{nama:String(m.nama||"Pemain").slice(0,14),lvl:Math.max(1,Math.min(100,m.lvl|0||1)),tt:typeof m.tt=="string"&&m.tt.length<1500?m.tt:"",lk:typeof m.lk=="string"&&m.lk.length<900?m.lk:"",gender:m.gender=="F"?"F":"M"}}
function tambah(id,m){var d=bersih(m),g=karakter(d.gender=="F"),o={g:g,tag:null,buf:[],off:null,delay:180,b:null,bt:0,gerak:0,x:0,z:0};o.tag=buatTag(g);Object.assign(o,d);g.visible=false;lain[id]=o}
function perbarui(o,m){var d=bersih(m);if(d.gender!=o.gender){o.g.remove(o.tag.sp);buang(o.g);o.g=karakter(d.gender=="F");o.g.add(o.tag.sp);o.g.visible=false;o.buf=[]}Object.assign(o,d)}
function buang(g){try{WM.mateClear&&WM.mateClear(g)}catch(e){}sc.remove(g)}
function hapus(id){var o=lain[id];if(!o)return;hapusGelembung(o);buang(o.g);o.tag.tx.dispose();o.tag.sp.material.dispose();delete lain[id]}
function uid(){return aku?aku.id:null}
function keluarRuang(){joinedAt=0;if(ruang){var r=ruang;ruang=null;sb.removeChannel(r)}ruangId=null;Object.keys(lain).forEach(hapus);hapusGelembung(akuB);oc.style.display="none";lg.style.display="none"}
function siar(ev,p){if(!ruang||!joinedAt)return;p.id=uid();ruang.send({type:"broadcast",event:ev,payload:p})}
var macet=0;var kirim={x:1e9,y:0,z:0,ry:0,t:0},paksa=0,jejakSaya="";
function judulSaya(){var t=T17();return JSON.stringify({sp:t.sp,eq:t.eq,don:t.don,seen:{0:1},cu:t.cu,nk:t.nk})}
function dataSaya(masuk){return{nama:U16.nm,lvl:S.lvx||1,tt:judulSaya(),gender:S.gender=="F"?"F":"M",lk:tampilSaya(),masuk:masuk}}
function tampilSaya(){try{return window.WM&&WM.look&&S.on?WM.look():""}catch(e){return""}}
/* ---------- SAMBUNGAN LANGSUNG ANTAR TEMAN (WebRTC) ----------
   Pesan yang sering (posisi, dunia, battle) dikirim langsung antar perangkat, tidak lewat Supabase, jadi tidak memakai kuota.
   Hanya dengan orang yang sudah berteman (alamat IP terlihat oleh teman itu). Bila gagal atau ada peserta yang belum tersambung, otomatis lewat Supabase seperti biasa. */
var P2={on:true,lewat:0,hemat:0};try{P2.on=localStorage.getItem("kbs_p2p")!=="0"}catch(e){}window.KBSP2=P2;
function langsung(ch,cepat,orang){if(!window.RTCPeerConnection)return ch;var pc={},hd={},tutup=0,on0=ch.on.bind(ch),send0=ch.send.bind(ch);
 function kawan(id){return teman.some(function(t){return t.id==id&&t.jenis=="teman"})}
 function putus(id){var q=pc[id];if(q&&q.st!="mati"){q.st="mati";q.at=Date.now();try{q.p.close()}catch(e){}}}
 function sinyal(ke,k,d){send0({type:"broadcast",event:"rtc",payload:{id:uid(),ke:ke,k:k,d:d}})}
 function buat(id,n){var p=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]}),q=pc[id]={p:p,st:"sambung",at:Date.now(),n:n||0,dc:null};
  p.onconnectionstatechange=function(){if(pc[id]===q&&/failed|closed|disconnected/.test(p.connectionState))putus(id)};return q}
 function pasang(id,q,dc){q.dc=dc;dc.onopen=function(){q.st="ok"};dc.onclose=function(){if(pc[id]===q)putus(id)};
  dc.onmessage=function(e){try{if(typeof e.data!="string"||e.data.length>60000||!kawan(id))return;var m=JSON.parse(e.data);if(!m||cepat.indexOf(m.e)<0||!m.p||typeof m.p!="object")return;
   if("id" in m.p)m.p.id=id;if("from" in m.p)m.p.from=id;(hd[m.e]||[]).forEach(function(f){f({type:"broadcast",event:m.e,payload:m.p})})}catch(x){}}}
 function lengkap(p){return new Promise(function(ok){if(p.iceGatheringState=="complete")return ok();var t=setTimeout(ok,2500);p.addEventListener("icegatheringstatechange",function(){if(p.iceGatheringState=="complete"){clearTimeout(t);ok()}})})}
 async function tawar(id,n){var q=buat(id,n);try{pasang(id,q,q.p.createDataChannel("k",{ordered:true}));await q.p.setLocalDescription(await q.p.createOffer());await lengkap(q.p);if(pc[id]===q)sinyal(id,"o",q.p.localDescription.sdp)}catch(e){putus(id)}}
 on0("broadcast",{event:"rtc"},async function(m){var p=m.payload;if(!P2.on||tutup||!p||p.ke!==uid()||typeof p.d!="string"||p.d.length>20000||!kawan(p.id))return;
  try{if(p.k=="o"&&p.id<uid()){putus(p.id);var q=buat(p.id);q.p.ondatachannel=function(e){pasang(p.id,q,e.channel)};await q.p.setRemoteDescription({type:"offer",sdp:p.d});await q.p.setLocalDescription(await q.p.createAnswer());await lengkap(q.p);sinyal(p.id,"a",q.p.localDescription.sdp)}
   else if(p.k=="a"&&pc[p.id]&&pc[p.id].p.signalingState=="have-local-offer")await pc[p.id].p.setRemoteDescription({type:"answer",sdp:p.d})}catch(e){putus(p.id)}});
 function semuaOk(){var o=orang();return o.length>0&&o.every(function(id){var q=pc[id];return q&&q.st=="ok"&&q.dc&&q.dc.readyState=="open"})?o:null}
 var tm=setInterval(function(){if(tutup)return;var o=orang();Object.keys(pc).forEach(function(id){if(o.indexOf(id)<0){putus(id);delete pc[id]}});if(!P2.on)return;
  o.forEach(function(id){if(!(uid()<id)||!kawan(id))return;var q=pc[id];if(!q)tawar(id,0);else if((q.st=="mati"||(q.st=="sambung"&&Date.now()-q.at>15000))&&q.n<3&&Date.now()-q.at>12000){var n=q.n+1;putus(id);tawar(id,n)}})},1500);
 ch.on=function(t,f,cb){if(t=="broadcast"&&f&&f.event)(hd[f.event]=hd[f.event]||[]).push(cb);return on0(t,f,cb)};
 ch.send=function(m){var p=m.payload||{};
  if(m.type=="broadcast"&&P2.on&&cepat.indexOf(m.event)>=0&&p.e!="hi"&&(!p.t||/^wm_(pos|state|hit|fx)$/.test(p.t))){var o=semuaOk();if(o){var s=JSON.stringify({e:m.event,p:p});if(s.length<60000){try{o.forEach(function(id){pc[id].dc.send(s)});P2.hemat++;return Promise.resolve("ok")}catch(e){}}}}
  P2.lewat++;return send0(m)};
 ch.p2pOk=function(){return !!semuaOk()};ch.p2pTutup=function(){tutup=1;clearInterval(tm);Object.keys(pc).forEach(putus)};return ch}
function hadir(ch){return function(){try{return Object.keys(ch.presenceState()).filter(function(k){return k!==uid()})}catch(e){return[]}}}
var hapusAsli=null;
function pasangTutup(){if(hapusAsli||!sb)return;hapusAsli=sb.removeChannel.bind(sb);sb.removeChannel=function(c){try{if(c&&c.p2pTutup)c.p2pTutup()}catch(e){}return hapusAsli(c)}}
function gabung(id){keluarRuang();pasangTutup();ruangId=id;joinedAt=0;var saya=Date.now();
 var ch=sb.channel("kampung:"+id,{config:{private:true,presence:{key:uid()},broadcast:{self:false}}});ruang=ch;langsung(ch,["p","w"],hadir(ch));
 ch.on("presence",{event:"sync"},function(){if(ch!==ruang)return;var s=ch.presenceState(),ids=Object.keys(s);
   var akhir=function(k){return s[k][s[k].length-1]};
   var urut=ids.slice().sort(function(a,b){var x=a==id?0:s[a][0].masuk,y=b==id?0:s[b][0].masuk;return x-y});
   if(urut.indexOf(uid())>=MAKS){keluarRuang();ssDel("kbs_visit");alert("Kampung sedang penuh ("+MAKS+" orang).");location.reload();return}
   ids.forEach(function(k){if(k==uid())return;if(!lain[k]){tambah(k,akhir(k));catat("➡️ "+lain[k].nama+" datang");paksa=performance.now()+200+Math.random()*600}else perbarui(lain[k],akhir(k))});
   Object.keys(lain).forEach(function(k){if(!s[k]){catat("⬅️ "+lain[k].nama+" pergi");hapus(k)}});
   var ada=VIS||Object.keys(lain).length;oc.style.display=ada?"block":"none";if(!ada)lg.style.display="none"});
 ch.on("broadcast",{event:"p"},function(m){var p=m.payload,o=lain[p.id];if(!o||![p.x,p.y,p.z,p.r,p.s,p.j].every(Number.isFinite))return;var now=performance.now();
   var off=now-p.s;if(o.off==null||off<o.off||off-o.off>4000)o.off=off;else o.off+=(off-o.off)*.02;
   var j=Math.max(60,Math.min(2000,p.j));o.delay+=(Math.min(1800,j*1.5+90)-o.delay)*.3;
   var b=o.buf,l=b[b.length-1];if(l&&p.s<=l.s)return;
   if(l&&p.s-l.s>j*2+150)b.push({s:p.s-j,x:l.x,y:l.y,z:l.z,r:l.r});
   b.push({s:p.s,x:p.x,y:p.y,z:p.z,r:p.r});if(b.length>40)b.shift();
   if(l&&Math.hypot(p.x-l.x,p.z-l.z)>.05)o.gerak=now;
   if(!o.g.visible&&p.v!==0){o.g.position.set(p.x,p.y,p.z);o.g.rotation.y=p.r;b.splice(0,b.length-1)}o.g.visible=p.v!==0});
 ch.on("broadcast",{event:"w"},function(m){try{pakaiDunia(m.payload)}catch(e){console.warn("dunia",e)}});
 ch.on("broadcast",{event:"c"},function(m){var p=m.payload,o=lain[p.id];if(!o)return;var t=String(p.t).slice(0,100);gelembung(o,t);catat(o.nama+": "+t)});
 ch.on("broadcast",{event:"kick"},function(m){if(m.payload.id==id&&m.payload.ke==uid()&&VIS){keluarRuang();alert("Anda dikeluarkan dari kampung ini.");pulang()}});
 ch.subscribe(async function(st,err){if(ch!==ruang)return;if(st=="SUBSCRIBED"){joinedAt=saya;jejakSaya=JSON.stringify(dataSaya(saya));await ch.track(dataSaya(saya));kirim.x=1e9}
   else if(st=="CHANNEL_ERROR"){joinedAt=0;console.warn("ruang",err);if(!menyambung){menyambung=true;pesan("⚠️ Koneksi kampung terputus, mencoba lagi…")}setTimeout(function(){menyambung=false;if(ch===ruang)keluarRuang()},8000)}})}
var token="";
var pergi_=0;function detak(){if(!aku||pergi_)return;sb.rpc("profil_saya",{p_nama:U16.nm!="Pemain"?U16.nm:null}).then(function(r){if(r.data)aku=r.data})}
/* Saat game ditutup, langsung tandai offline (butuh fungsi keluar_online di database). */
addEventListener("pagehide",function(){pergi_=1;setTimeout(function(){pergi_=0},6000);if(!aku||!token)return;try{fetch(URL_+"/rest/v1/rpc/keluar_online",{method:"POST",keepalive:true,headers:{apikey:ANON,Authorization:"Bearer "+token,"Content-Type":"application/json"},body:"{}"})}catch(e){}});
addEventListener("pageshow",function(){pergi_=0;detak()});document.addEventListener("visibilitychange",function(){if(!document.hidden)detak()});addEventListener("online",detak);
function tandaTeman(){return teman.map(function(t){return t.id+t.jenis+t.online}).join()}
var sibuk=false,hilang=0,putaran=0;
setInterval(async function(){if(!aku||sibuk)return;sibuk=true;putaran++;
 try{var buka_=om.style.display!="none";if(buka_||(VIS&&putaran%2==0)||putaran%6==0){var sblm=tandaTeman(),masuk=teman.filter(function(t){return t.jenis=="masuk"}).length;
   if(await muatTeman()){
    if(buka_&&tandaTeman()!==sblm&&!(om.contains(document.activeElement)&&/INPUT/.test(document.activeElement.tagName)))gambar();
    if(!buka_&&teman.filter(function(t){return t.jenis=="masuk"}).length>masuk)pesan("👥 Ada permintaan pertemanan baru");
    if(VIS){var p=teman.find(function(t){return t.id==VIS.id&&t.jenis=="teman"});hilang=p?0:hilang+1;if(p)ketTamu(!p.online);
     if(hilang==2){pesan(VIS.nama+" bukan teman lagi. Kembali ke kampung Anda…");setTimeout(pulang,2500)}}}}}
 finally{sibuk=false}},5000);
function catat(t){var d=E("div",t);lgl.appendChild(d);while(lgl.children.length>40)lgl.firstChild.remove();lgl.scrollTop=1e6;if(lg.style.display!="block"&&t.indexOf(": ")>0){oc.textContent="💬 Chat •"}}
var akuB={b:null,bt:0},lastChat=0;
function kirimChat(t){t=String(t).trim().slice(0,100);if(!t||!ruang||!joinedAt)return;if(Date.now()-lastChat<1200)return pesan("Pelan-pelan ya 🙂");lastChat=Date.now();siar("c",{t:t});gelembung(akuB,t);catat("Saya: "+t);lgi.value=""}

/* posisi: makin sepi ruang, makin sering dikirim */
setInterval(function(){if(!ruang||!joinedAt)return;var n=Object.keys(lain).length+1;if(n<2)return;var now=performance.now(),p=pl.position,r=pl.rotation.y;
 var bergerak=1;for(var k in lain)if(now-lain[k].gerak<1500)bergerak++;var jeda=Math.max(80,n*bergerak*1000/ANGGARAN);
 var tampak=pl.visible?1:0;var ubah=tampak!==kirim.v||Math.hypot(p.x-kirim.x,p.z-kirim.z)>.03||Math.abs(p.y-kirim.y)>.05||Math.abs(r-kirim.ry)>.08;
 if((paksa&&now>paksa)||(ubah&&now-kirim.t>=jeda-12)){paksa=0;kirim={x:p.x,y:p.y,z:p.z,ry:r,t:now,v:tampak};siar("p",{x:+p.x.toFixed(2),y:+p.y.toFixed(2),z:+p.z.toFixed(2),r:+r.toFixed(2),s:Math.round(now),j:Math.round(jeda),v:tampak})}},20);
var lf=0;(function frame(ts){requestAnimationFrame(frame);lf=ts;var now=performance.now();
 for(var k in lain){var o=lain[k],g=o.g,b=o.buf,jalan=false;
  if(b.length){var t=now-o.off-o.delay;while(b.length>2&&b[1].s<=t)b.shift();var A=b[0],Z=b[1]||b[0],u=Z.s>A.s?Math.max(0,Math.min(1,(t-A.s)/(Z.s-A.s))):1;
   g.position.set(A.x+(Z.x-A.x)*u,A.y+(Z.y-A.y)*u,A.z+(Z.z-A.z)*u);g.rotation.y=A.r+Math.atan2(Math.sin(Z.r-A.r),Math.cos(Z.r-A.r))*u;
   jalan=t<Z.s&&Math.hypot(Z.x-A.x,Z.z-A.z)>.05}
  try{anim(g,ts/1000,jalan);if(WM.mateLook)WM.mateLook(g,o.lk,Math.min(.1,(now-(o.lf||now))/1000),ts,false)}catch(e){}o.lf=now;gambarTag(o,now);taruh(o,g,now)}
 taruh(akuB,pl,now);try{wmFrame(ts,now)}catch(e){}
 if(VIS){S.rep=0}})(0);

/* sambung/putus ruang mengikuti keadaan permainan */
setInterval(function(){if(!sb||!aku)return;if(ruang&&!joinedAt){if(!macet)macet=Date.now();else if(Date.now()-macet>15000){macet=0;keluarRuang()}}else macet=0;
 var mau=S.on?(VIS?VIS.id:uid()):null;if(mau!==ruangId){if(mau)gabung(mau);else keluarRuang()}
 if(ruang&&joinedAt){var j=JSON.stringify(dataSaya(joinedAt));if(j!==jejakSaya){jejakSaya=j;ruang.track(dataSaya(joinedAt))}}},1000);
setInterval(function(){var q=$("qp"),b=q?q.getBoundingClientRect():null,y=b&&b.height?Math.round(b.bottom)+8:150;if(!ob._13&&ob.style.top!==y+"px")ob.style.top=y+"px";if(VIS){var h=$("hd").getBoundingClientRect();ov.style.top=Math.round(h.bottom+8)+"px"}if(!oc._13)oc.style.top=(y+88)+"px";if(!vw._13)vw.style.top=(y+132)+"px";if(!lg._13)lg.style.top=(y+132)+"px";var vn=(!VIS&&ruangId&&ruangId===uid())?Object.keys(lain).length:0,show=!VIS&&!!S.on,h2="👁 <span class='tx'>View Watch</span> <b>"+vn+"</b>";if(vw.dataset.h!==h2){vw.dataset.h=h2;vw.innerHTML=h2}vw.className=vn?"on":"";vw.style.display=(show&&lg.style.display!=="block")?"block":"none"},500);
var hit=0;setInterval(detak,20000);

/* ---------- World Monster online: party, battle bersama, ranking teman, waktu server ---------- */
/* Memakai antarmuka WM.net milik modul monster. Tanpa kbs_party.sql di database, semuanya otomatis kembali ke mode SOLO. */
var net=window.WM&&WM.net,WMN={inbox:null,ok:false,pch:null,pok:false,leader:null,lSeen:0,tJoin:0,ros:{},info:{},dik:{},joinAt:{},tm:{},seen:{},tPos:0,tSt:0,tWkt:0,tSkor:0,retry:0,s0:0,lx:0,lz:0,ly:0,lt:0};
var owp=tombol("",function(){if(confirm("Keluar dari party?")){wmKeluarParty(true);pesan("Kamu keluar dari party")}});owp.id="owp";document.body.appendChild(owp);
var c2=document.createElement("style");c2.textContent="#owp{position:fixed;z-index:13;left:10px;display:none;padding:8px 12px;border:0;border-radius:12px;background:#6a5acd;color:#fff;font:800 13px system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.3);cursor:pointer}#owp .kx{display:none}";document.head.appendChild(c2);owp.title="Keluar dari party";
function wmPT(){return window.WM&&WM.party}
function wmSaya(){return{uid:uid(),name:U16.nm,lv:(VIS&&window.WM&&WM.guest?WM.guest.own.lvx:S.lvx)||1,av:avKu(),g:S.gender=="F"?"F":"M"}}
function wmKirimKe(ch,t,d){var p={};for(var k in d)p[k]=d[k];p.t=t;p.from=uid();ch.send({type:"broadcast",event:"m",payload:p})}
function wmCatat(p){if(!p.from)return;var o=WMN.info[p.from]||(WMN.info[p.from]={});if(p.name)o.name=String(p.name).slice(0,14);if(p.lv)o.lv=p.lv|0;if(p.av)o.av=avLain(p.av);if(typeof p.tt=="string"&&p.tt.length<1500)o.tt=p.tt;if(p.g)o.g=p.g=="F"?"F":"M"}
function wmAktif(){var P=wmPT();return !!P&&(WMN.leader?WMN.pok:(P.members.length>0&&WMN.ok&&!VIS))}
function wmCh(){return WMN.leader?WMN.pch:WMN.inbox}
function wmChip(){var P=wmPT();if(!P)return;var a=wmAktif();owp.style.display=a?"block":"none";if(a){var h='👥 <span class="tx">Party </span>'+(1+P.members.length)+'<span class="tx"> · Keluar</span><span class="kx"> ✕</span>';if(owp.dataset.h!==h){owp.dataset.h=h;owp.innerHTML=h}}}
/* kotak surat pribadi: undangan masuk lewat sini; juga ruang party bila saya ketua */
function wmBukaInbox(){var ch=sb.channel("wm:"+uid(),{config:{private:true,presence:{key:uid()},broadcast:{self:false}}});WMN.inbox=ch;WMN.ok=false;pasangTutup();langsung(ch,["m"],hadir(ch));
 ch.on("broadcast",{event:"m"},function(m){try{wmTerima(m.payload,ch)}catch(e){console.warn("wm",e)}});
 ch.on("presence",{event:"sync"},function(){try{wmPresensi(ch)}catch(e){}});
 ch.subscribe(function(st){if(ch!==WMN.inbox)return;if(st=="SUBSCRIBED"){WMN.ok=true;ch.track(wmSaya())}
  else if(st=="CHANNEL_ERROR"||st=="TIMED_OUT"){WMN.ok=false;WMN.retry=Date.now()+60000;console.warn("wm inbox",st);setTimeout(function(){if(ch===WMN.inbox)wmTutupInbox()},3000)}})}
function wmTutupInbox(){wmKeluarParty(true);var c=WMN.inbox;WMN.inbox=null;WMN.ok=false;if(c){setTimeout(function(){try{sb.removeChannel(c)}catch(e){}},400)}}
function wmBuatTm(u){var i=WMN.info[u];if(!i)return null;var g=karakter(i.g=="F"),o={g:g,tag:buatTag(g),nama:i.name||"Teman",lvl:i.lv||1,tt:i.tt||"",x:0,z:0,y:0,r:0,dx:0,dz:0,mv:0,t:0,baru:1};g.visible=false;WMN.tm[u]=o;return o}
function wmBuangTm(u){var o=WMN.tm[u];if(!o)return;buang(o.g);o.tag.tx.dispose();o.tag.sp.material.dispose();delete WMN.tm[u]}
function wmKeluarParty(kabari){var P=wmPT();
 if(WMN.leader){var c=WMN.pch;if(kabari&&WMN.pok&&c){try{wmKirimKe(c,"wm_leave",{})}catch(e){}}WMN.pch=null;WMN.pok=false;WMN.leader=null;if(c)setTimeout(function(){try{sb.removeChannel(c)}catch(e){}},400)}
 else if(P&&P.members.length&&kabari&&WMN.ok){try{wmKirimKe(WMN.inbox,"wm_disband",{})}catch(e){}}
 if(P){P.members=[];P.leader=null}WMN.ros={};WMN.dik={};Object.keys(WMN.tm).forEach(wmBuangTm);wmChip()}
function wmGabung(l,cb){if(WMN.leader===l&&WMN.pok){cb(WMN.pch);return}
 wmKeluarParty(true);var P=wmPT();P.leader=l;WMN.leader=l;WMN.ros={};WMN.ros[l]=1;WMN.pok=false;WMN.lSeen=0;
 var ch=sb.channel("wm:"+l,{config:{private:true,presence:{key:uid()},broadcast:{self:false}}});WMN.pch=ch;langsung(ch,["m"],hadir(ch));
 ch.on("broadcast",{event:"m"},function(m){try{wmTerima(m.payload,ch)}catch(e){console.warn("wm",e)}});
 ch.on("presence",{event:"sync"},function(){try{wmPresensi(ch)}catch(e){}});
 ch.subscribe(function(st){if(ch!==WMN.pch)return;if(st=="SUBSCRIBED"){WMN.pok=true;WMN.tJoin=Date.now();ch.track(wmSaya());cb(ch);wmChip()}
  else if(st=="CHANNEL_ERROR"||st=="TIMED_OUT"){pesan("⚠️ Gagal bergabung ke party");wmKeluarParty(false)}})}
function wmTemp(to,t,d){var ch=sb.channel("wm:"+to,{config:{private:true,broadcast:{self:false}}}),beres=false;
 ch.subscribe(function(st){if(beres)return;if(st=="SUBSCRIBED"){beres=true;try{wmKirimKe(ch,t,d)}catch(e){}setTimeout(function(){try{sb.removeChannel(ch)}catch(e){}},1500)}
  else if(st=="CHANNEL_ERROR"||st=="TIMED_OUT"){beres=true;try{sb.removeChannel(ch)}catch(e){}pesan("⚠️ Undangan gagal dikirim")}})}
/* roster dibagikan ketua supaya semua anggota tahu siapa saja yang sah */
function wmRoster(){var P=wmPT();if(!P||WMN.leader||!WMN.ok||!P.members.length)return;var me=wmSaya();me.tt=judulSaya();var L=[me];
 P.members.forEach(function(m){var i=WMN.info[m.uid]||{};L.push({uid:m.uid,name:m.name,lv:m.lv,av:m.av,g:i.g,tt:i.tt})});wmKirimKe(WMN.inbox,"wm_roster",{list:L});wmChip()}
function wmPresensi(ch){var s=ch.presenceState(),keys=Object.keys(s),P=wmPT();if(!P)return;
 if(ch===WMN.pch&&WMN.leader){if(keys.indexOf(WMN.leader)>=0)WMN.lSeen=1;else if(WMN.lSeen&&Date.now()-WMN.tJoin>3000){pesan("👥 Ketua party keluar. Party bubar.");wmKeluarParty(false)}}
 else if(ch===WMN.inbox&&!WMN.leader){var ubah=false;P.members.slice().forEach(function(m){if(keys.indexOf(m.uid)<0&&Date.now()-(WMN.joinAt[m.uid]||0)>4000){net.onMessage({t:"wm_leave",from:m.uid});pesan("👥 "+m.name+" keluar dari party");wmBuangTm(m.uid);ubah=true}});if(ubah)wmRoster()}}
function wmTerima(p,ch){if(!p||typeof p.t!="string"||!p.from||p.from===uid()||!net)return;var t=p.t,P=wmPT();wmCatat(p);
 if(t=="wm_invite"){if(ch===WMN.inbox&&p.from.length==36)net.onMessage(p);return}
 if(ch===WMN.inbox&&!WMN.leader){ /* saya ketua */
  if(t=="wm_accept"){var dk=WMN.dik[p.from];if(!dk||Date.now()-dk>600000)return;WMN.joinAt[p.from]=Date.now();net.onMessage(p);wmRoster();return}
  if(!P.members.some(function(m){return m.uid==p.from}))return;
  if(t=="wm_leave"){net.onMessage(p);wmBuangTm(p.from);wmRoster();return}
 }else if(ch===WMN.pch&&WMN.leader){ /* saya anggota */
  if(t=="wm_roster"){if(p.from!==WMN.leader||!Array.isArray(p.list))return;var lama={};P.members.forEach(function(m){lama[m.uid]=m});WMN.ros={};P.members=[];
   p.list.slice(0,6).forEach(function(x){if(!x||typeof x.uid!="string"||x.uid===uid())return;WMN.ros[x.uid]=1;
    var nm=String(x.name||"Teman").slice(0,14),lv=(x.lv|0)||1,av=avLain(x.av);
    WMN.info[x.uid]={name:nm,lv:lv,av:av,g:x.g=="F"?"F":"M",tt:typeof x.tt=="string"&&x.tt.length<1500?x.tt:""};
    P.members.push({uid:x.uid,name:nm,lv:lv,av:av,dmg:lama[x.uid]?lama[x.uid].dmg:0})});
   P.leader=WMN.leader;wmChip();return}
  if(t=="wm_disband"){if(p.from===WMN.leader){pesan("👥 Ketua membubarkan party");wmKeluarParty(false)}return}
  if(!WMN.ros[p.from])return;
  if(t=="wm_leave"){net.onMessage(p);delete WMN.ros[p.from];wmBuangTm(p.from);return}
 }else return;
 if(t=="wm_hit"){if(typeof p.d!="number"||!(p.d>=0)||p.d>2e6)return;net.onMessage(p);if(typeof p.k=="string"&&p.k.length<9&&WM.isAtk&&WM.isAtk(p.k)){var oa=WMN.tm[p.from],ma=wmMon(p.mon);if(oa&&ma&&oa.g.visible&&performance.now()-(oa.fa0||0)>200&&performance.now()-(oa.fx0||0)>350){oa.fa0=performance.now();WM.mateFx(oa.g,p.k,ma,p)}}}
 else if(t=="wm_state")wmState(p);else if(t=="wm_pos")wmPos(p);else if(t=="wm_fx")wmFx(p)}
/* efek skill & dash teman party: dimainkan di avatarnya. Batas per pengirim: rentetan 8, lalu 5 per detik. */
function wmMon(id){var b=WM.get();if(b)return b.id===id?b.m:null;var m=typeof id=="string"&&WM.mons&&Object.prototype.hasOwnProperty.call(WM.mons,id)?WM.mons[id]:null;return m&&m.vis&&!m.dead?m:null}
function wmFx(p){if(!WM.mateFx||typeof p.s!="string"||p.s.length>8)return;var m=wmMon(p.mon);if(!m||![p.dx,p.dz,p.y,p.r].every(Number.isFinite)||Math.hypot(p.dx,p.dz)>80)return;
 var n=performance.now(),q=WMN.fxq||(WMN.fxq={}),k=q[p.from]||(q[p.from]={v:8,t:n});k.v=Math.min(8,k.v+(n-k.t)/1000*5);k.t=n;if(k.v<1)return;k.v--;var o;p.mv=0;wmPos(p);o=WMN.tm[p.from];if(!o)return;o.fx0=n;
 if(!o.g.visible){o.x=m.x+o.dx;o.z=m.z+o.dz;o.baru=0;o.g.position.set(o.x,o.y,o.z);o.g.visible=true}o.g.rotation.y=o.r;WM.mateFx(o.g,p.s,m,p)}
function wmState(p){var b=WM.get(),d=WM.CFG.mon[p.mon];if(!d||!Number.isFinite(p.hp))return;
 if(b&&b.m.id==p.mon){var dd=b.m.hp-p.hp;if(dd>b.m.max*.08)net.onMessage({t:"wm_hit",from:p.from,mon:p.mon,d:dd})} /* menyusul HP bila ada pesan hilang / baru bergabung */
 else if(!b){var k=p.from+p.mon,n=Date.now();if(!WMN.seen[k]||n-WMN.seen[k]>90000){WMN.seen[k]=n;var i=WMN.info[p.from]||{};pesan("👥 "+(i.name||"Temanmu")+" sedang melawan "+d.n+". Susul ke sana!")}}}
function wmPos(p){var bm=wmMon(p.mon);if(!bm||![p.dx,p.dz,p.y,p.r].every(Number.isFinite))return;var o=WMN.tm[p.from]||wmBuatTm(p.from);if(!o)return;
 if(typeof p.lk=="string"&&p.lk.length<900)o.lk=p.lk;o.dx=p.dx;o.dz=p.dz;o.y=p.y;o.r=p.r;o.mv=p.mv?1:0;o.t=performance.now();if(o.baru){o.baru=0;o.x=bm.x+p.dx;o.z=bm.z+p.dz}o.mon=p.mon}
function wmFrame(ts,now){var a=window.WM&&WM.get&&wmAktif(),dt=Math.min(.1,(now-(WMN.fr||now))/1000);WMN.fr=now;
 for(var k in WMN.tm){var o=WMN.tm[k],g=o.g,m=a?wmMon(o.mon):null;if(!m||now-o.t>3000){g.visible=false;o.baru=1;if(WM.mateLook&&g.userData.lk)WM.mateLook(g,o.lk,dt,ts,false);continue}
  var tx=m.x+o.dx,tz=m.z+o.dz;o.x+=(tx-o.x)*.25;o.z+=(tz-o.z)*.25;g.visible=true;g.position.set(o.x,o.y,o.z);g.rotation.y=o.r;
  try{anim(g,ts/1000,o.mv);if(WM.mateLook)WM.mateLook(g,o.lk,dt,ts,true);if(WM.matePose)WM.matePose(g,dt)}catch(e){}gambarTag(o,now)}}
function wmLk(n){var l=tampilSaya();if(l!==WMN.lk0||n-(WMN.lkT||0)>8000){WMN.lk0=l;WMN.lkT=n;return l||undefined}return undefined}
function wmUkur(){for(var k in WMN.tm){var o=WMN.tm[k];if(o.g.visible)ukurTag(o.tag.sp,o.g,o.tag.judul)}}
/* adapter jaringan untuk modul monster */
if(net){
 net.send=function(t,d,to){try{var e={};for(var k in (d||{}))e[k]=d[k];e.name=e.name||U16.nm;e.lv=e.lv||S.lvx||1;
  if(VIS&&t=="wm_invite")return;if(!WMN.ok&&!(t=="wm_accept"))return;
  if(t=="wm_invite"&&to){if(WMN.leader)return pesan("Keluar dari party kamu dulu untuk mengundang");WMN.dik[to]=Date.now();wmTemp(to,t,e);var tf=teman.find(function(x){return x.id==to});pesan("👥 Undangan dikirim"+(tf?" ke "+tf.nama:""));return}
  if(t=="wm_accept"&&to){e.tt=judulSaya();e.g=S.gender=="F"?"F":"M";e.av=avKu();wmGabung(to,function(ch){wmKirimKe(ch,t,e)});return}
  if(t=="wm_hit"){if(!wmAktif())return;var h=WMN.hq;if(h&&h.mon!==e.mon){wmHq();h=null}if(!h){h=WMN.hq={mon:e.mon,d:0,k:0};setTimeout(wmHq,220)}h.d+=e.d;if(e.k&&WM.isAtk&&WM.isAtk(e.k))h.k=e.k;return}
  if(t=="wm_fx"){delete e.name;delete e.lv;WMN.tPos=Date.now()}
  if(wmAktif())wmKirimKe(wmCh(),t,e)}catch(err){console.warn("wm net",err)}};
 function wmHq(){var h=WMN.hq;WMN.hq=null;if(h&&wmAktif())try{var q={mon:h.mon,d:Math.min(2e6,Math.round(h.d))};if(h.k)q.k=h.k;wmKirimKe(wmCh(),"wm_hit",q)}catch(e){}}
 net.posNow=function(){WMN.tPos=0;WMN.lx=1e9};
 net.listPeople=function(){return teman.filter(function(t){return t.jenis=="teman"&&t.online}).map(function(t){var l=lain[t.id];return{uid:t.id,name:t.nama,lv:l?l.lvl:"?"}})};
 net.submit=function(st){if(!aku||VIS||!st)return;var n=Date.now();if(n-WMN.tSkor<8000)return;WMN.tSkor=n;
  sb.from("wm_scores").upsert({owner:uid(),nama:U16.nm,lv:S.lvx||1,av:avKu(),st:JSON.parse(JSON.stringify(st)),updated_at:new Date().toISOString()}).then(function(r){if(r&&r.error)console.warn("skor",r.error.message)})};
 net.fetchBoard=function(cat,cb){if(!aku||VIS)return cb(null);
  sb.from("wm_scores").select("owner,nama,lv,av,st").then(function(r){if(!r||r.error||!r.data)return cb(null);
   var k=Math.floor((WM.now()+WM.CFG.tzMs)/864e5),wk=Math.floor((k-4)/7),rows=[];
   r.data.forEach(function(x){var st=(x.owner==uid()&&S.wm&&S.wm.st)?S.wm.st:x.st;if(!st)return;
    var v=cat=="bat"?st.best:cat=="dy"?(st.dy&&st.dy.k===k?st.dy.d:0):cat=="wk"?(st.wk&&st.wk.k===wk?st.wk.d:0):st.kills;v=+v||0;
    rows.push({name:x.nama,lv:x.lv,av:avLain(x.av),dmg:st.tot||0,kills:st.kills||0,contrib:st.contrib||0,v:v})});
   rows.sort(function(a,b){return b.v-a.v});cb(rows.filter(function(x){return x.v>0}).slice(0,30))},function(){cb(null)})};
 /* waktu server, status koneksi, siaran posisi/HP selama battle */
 setInterval(function(){try{var want=!!(sb&&aku&&S.on&&window.WM);
  if(!want){if(WMN.inbox)wmTutupInbox();net.ready=false;return}
  if(!WMN.inbox&&Date.now()>WMN.retry)wmBukaInbox();
  net.ready=!!WMN.ok;wmChip();var n=Date.now();
  if(n-WMN.tWkt>600000){WMN.tWkt=n;sb.rpc("waktu_server").then(function(r){var v=r&&!r.error?+r.data:0;if(v>1.6e12&&v<4e12)WM.setServerTime(v)})}
  if(!WMN.s0&&S.wm&&S.wm.st&&S.wm.st.tot>0&&WMN.ok){WMN.s0=1;net.submit(S.wm.st)}
 }catch(e){}},1000);
 setInterval(function(){try{var b=WM.get();if(!b||b.pvp||!wmAktif())return;var ch=wmCh(),n=Date.now(),p=pl.position,m=b.m;
  var gerak=Math.hypot(p.x-WMN.lx,p.z-WMN.lz)>.05||Math.abs(p.y-WMN.ly)>.05;
  if(n-WMN.tPos>=350&&(gerak||n-WMN.tPos>2000)){WMN.tPos=n;WMN.lx=p.x;WMN.lz=p.z;WMN.ly=p.y;
   wmKirimKe(ch,"wm_pos",{mon:b.id,dx:+(p.x-m.x).toFixed(2),dz:+(p.z-m.z).toFixed(2),y:+p.y.toFixed(2),r:+pl.rotation.y.toFixed(2),mv:gerak?1:0,lk:wmLk(n)})}
  if(n-WMN.tSt>=2000){WMN.tSt=n;wmKirimKe(ch,"wm_state",{mon:b.id,hp:Math.round(m.hp)})}
 }catch(e){}},120);
 setInterval(function(){var h=$("hd");if(h&&!owp._13)owp.style.top=Math.round(h.getBoundingClientRect().bottom+8)+"px"},1000);
}

/* ---------- ARENA PVP ONLINE & PERINGKAT SEMUA PEMAIN (butuh kbs_arena.sql) ---------- */
if(net&&window.WM&&WM.pv)(function(){
 var PV={cari:0,room:null,ch:null,kirim:null,sent:"",sentAt:0,cekAt:0,off:"",sib:0};
 var BELUM="Belum aktif di server: pemilik game perlu menjalankan kbs_arena.sql di Supabase.";
 function gal(e){var m=(e&&e.message)||String(e||"");if(/does not exist|schema cache|PGRST20|could not find/i.test(m)){PV.off=BELUM;return BELUM}if(/postMessage|cloned|DataClone/i.test(m))return"Jendela pratinjau memblokir koneksi ke server. Buka game lewat alamat websitenya.";if(/fetch|network/i.test(m))return"Tidak ada koneksi internet. Bila game dibuka di jendela pratinjau, buka lewat alamat websitenya.";return m}
 function rpc(n,a,cb0){var sdh=0,tw=setTimeout(function(){if(!sdh){sdh=1;cb0(null,"Server tidak menjawab. Coba lagi sebentar.")}},12000),cb=function(d,e){if(sdh)return;sdh=1;clearTimeout(tw);cb0(d,e)};try{sb.rpc(n,a||{}).then(function(r){if(r&&r.error)cb(null,gal(r.error));else cb(r?r.data:null,"")},function(e){cb(null,gal(e))})}catch(e){cb(null,gal(e))}}
 function baru(n,a,cb0){var sdh=0,tw=setTimeout(function(){cb(null,"Server tidak menjawab. Coba lagi sebentar.")},12000);function cb(d,e){if(sdh)return;sdh=1;clearTimeout(tw);cb0(d,e)}if(!sb)return cb(null,"Tidak ada koneksi internet");
  function er(e){var m=(e&&e.message)||String(e||"");return/does not exist|schema cache|PGRST20|could not find/i.test(m)?"Belum aktif di server: pemilik game perlu menjalankan kbs_arena.sql versi 4.":/postMessage|cloned|DataClone/i.test(m)?"Jendela pratinjau memblokir koneksi ke server. Buka game lewat alamat websitenya.":/fetch|network/i.test(m)?"Tidak terhubung ke server. Bila game dibuka di jendela pratinjau, buka lewat alamat websitenya.":m}
  try{sb.rpc(n,a||{}).then(function(r){r&&r.error?cb(null,er(r.error)):cb(r?r.data:null,"")},function(e){cb(null,er(e))})}catch(e){cb(null,er(e))}}
 function bersihB(d){if(!d||!(+d.max>0))return null;return{max:+d.max,hp:Math.max(0,+d.hp||0),n:+d.n||0,me:+d.me||0,peserta:+d.peserta||0,rank:d.rank==null?0:+d.rank||0,klaim:!!d.klaim,top:(d.top||[]).slice(0,10).map(function(q){return{n:String(q.n||"Pemain").slice(0,14),av:AVK.test(q.av)?q.av:"p0",lv:+q.lv||1,dmg:+q.dmg||0,saya:!!q.saya}})}}
 function siap(){return !!(sb&&aku&&!VIS&&S.on&&!PV.off)}
 function lepas(ms){var c=PV.ch;PV.ch=null;PV.room=null;if(c)setTimeout(function(){try{sb.removeChannel(c)}catch(e){}},ms||0)}
 /* masuk ruang duel: tukar data petarung sampai dua-duanya siap, lalu mulai */
 function masuk(i){if(PV.room||!i||!i.room)return;PV.cari=0;PV.kirim=null;net.pvFound();PV.room=i.room;var ch=sb.channel("arena:"+i.room,{config:{private:true,broadcast:{self:false}}}),lawan=null,jalan=0,t0=Date.now(),me=WM.pv.me();PV.ch=ch;pasangTutup();langsung(ch,["p"],function(){return[i.id]});WM.pv.msg("Lawan ditemukan: "+i.n+". Menyiapkan arena…");
  function kirim(o){if(PV.ch!==ch&&!jalan)return;var p={};for(var k in o)p[k]=o[k];p.from=uid();ch.send({type:"broadcast",event:"p",payload:p})}
  function sapa(){kirim({e:"hi",f:me,g:lawan?1:0})}
  function mulaiDuel(){if(jalan)return;jalan=1;sapa();clearInterval(tm);WM.pv.msg("");
   var ada=WM.pv.start(lawan,{role:i.role,p2p:function(){return !!(ch.p2pOk&&ch.p2pOk())},send:kirim,end:function(r){lapor(i.room,r,0)},bye:function(selesai){if(!selesai)kirim({e:"q"});if(!selesai)lapor(i.room,0,0);lepas(1500)}});
   if(!ada){kirim({e:"q"});lapor(i.room,0,0);lepas(1500)}}
  ch.on("broadcast",{event:"p"},function(m){try{var p=m.payload;if(!p||p.from!==i.id)return;if(p.e=="hi"){if(!lawan&&p.f&&typeof p.f=="object"){lawan=p.f;sapa()}if(lawan&&p.g)mulaiDuel();else if(jalan)sapa();return}if(jalan)WM.pv.recv(p);else if(p.e=="q"){batal("Lawan membatalkan duel.")}}catch(e){console.warn("arena",e)}});
  function batal(t){clearInterval(tm);if(PV.ch===ch)lepas(300);WM.pv.msg(t)}
  var tm=setInterval(function(){if(PV.ch!==ch){clearInterval(tm);return}if(Date.now()-t0>20000)return batal("Lawan tidak merespons. Coba cari lagi.");if(ch.__ok)sapa()},700);
  ch.subscribe(function(st){if(PV.ch!==ch)return;if(st=="SUBSCRIBED"){ch.__ok=1;sapa()}else if(st=="CHANNEL_ERROR"||st=="TIMED_OUT")batal("Gagal masuk arena. Coba lagi.")})}
 function lapor(room,r,n){rpc("arena_hasil",{p_ruang:room,p_hasil:r},function(d,er){if(er||!d){if(n<6)setTimeout(function(){lapor(room,r,n+1)},5000);else WM.pv.rating("🏅 Rating: hasil gagal dikirim ("+(er||"?")+")");return}
   if(d.status=="tunggu"&&n<8){WM.pv.rating("🏅 Rating: menunggu laporan lawan…");setTimeout(function(){lapor(room,r,n+1)},n?6000:2500);return}
   WM.pv.rating(d.status=="selesai"?"🏅 Rating "+(d.delta>0?"+":"")+d.delta+" → "+d.rating:"🏅 Rating tidak berubah",d.rating,d.menang,d.kalah)})}
 net.pv={ready:siap,signed:function(){return !!aku&&!VIS},why:function(){return VIS?"Arena online tidak tersedia saat bertamu.":PV.off?"⚠️ "+PV.off:!sb?"Tidak ada koneksi ke server. Periksa internet lalu muat ulang.":!aku?"Login dulu lewat tombol 👥 Teman untuk melawan pemain lain secara realtime.":"Menghubungkan…"},
  online:function(cb){rpc("arena_online",{},function(d,er){if(er)WM.pv.msg(er);cb((Array.isArray(d)?d:[]).slice(0,30).map(bersihP))})},
  find:function(){PV.cari=Date.now();PV.sib=0},stop:function(){PV.cari=0;rpc("arena_cari",{p_stop:true},function(){})},
  challenge:function(q){rpc("arena_tantang",{p_ke:q.id},function(d,er){if(er||!d||d.galat)return WM.pv.msg((d&&d.galat)||er||"Gagal");PV.kirim=d;PV.kAt=Date.now()})},
  answer:function(q,ya){rpc("arena_jawab",{p_ruang:q.room,p_ya:!!ya},function(d,er){if(!ya)return;if(er||!d||d.galat)return WM.pv.msg((d&&d.galat)||er||"Gagal");masuk(d)})},
  botRoll:function(l,cb){rpc("arena_bot_acak",{p_lvl:l},function(d){cb(d&&d.tiket?d:null)})},
  botStart:function(t){rpc("arena_bot_mulai",{p_tiket:t},function(){})},
  botDone:function(t,m,cb){var n=0;(function coba(){rpc("arena_bot_selesai",{p_tiket:t,p_menang:!!m},function(d,er){if(d&&d.poin!=null){WM.pv.po(d);return cb("🏅 Poin peringkat "+(d.delta>0?"+":"")+d.delta+" → "+d.poin+(d.catatan?" ("+d.catatan+")":""))}if(d&&d.galat)return cb("🏅 "+d.galat);if(++n<4)setTimeout(coba,3000);else cb("🏅 Poin gagal dikirim: "+(er||"?"))})})()},
  rank:function(c,cb){if(!sb)return cb(null,"Tidak ada koneksi ke server.");rpc("peringkat_lihat",{p_jenis:c},function(d,er){cb(er?null:(d||[]).map(function(r){return{urut:+r.urut||0,n:String(r.n||"Pemain").slice(0,14),av:AVK.test(r.av)?r.av:"p0",job:String(r.job||"").slice(0,24),lv:+r.lv||1,v:+r.v||0,ket:String(r.ket||"").slice(0,60),saya:!!r.saya,on:!!r.aktif,luar:!!r.luar}}),er)})},
  /* tambahan versi 4 (Boss Kampung & Musim). Bila SQL-nya belum dijalankan, hanya bagian ini yang mati, arena tetap jalan */
  season:function(cb){baru("musim_lihat",{},function(d,er){if(er||!d)return cb(null,er);var S_=function(q){return{bulan:/^\d{4}-\d\d$/.test(q.bulan)?q.bulan:"",jenis:q.jenis=="pvp"?"pvp":"bot",urut:Math.max(1,Math.min(10,+q.urut||1))}};cb({juara:(d.juara||[]).slice(0,30).map(function(q){var o=S_(q);o.n=String(q.n||"Pemain").slice(0,14);o.av=AVK.test(q.av)?q.av:"p0";o.v=+q.v||0;o.saya=!!q.saya;return o}).filter(function(o){return o.bulan}),gelar:(d.gelar||[]).slice(0,60).map(S_).filter(function(o){return o.bulan})},"")})},
  boss:{get:function(cb){baru("bossk_lihat",{},function(d,er){cb(bersihB(d),er)})},hit:function(n,cb){var k=0;(function coba(){baru("bossk_serang",{p_dmg:Math.max(0,Math.round(+n||0))},function(d,er){if(!d&&/internet|menjawab|terhubung/.test(er||"")&&++k<3)return setTimeout(coba,2500);cb(bersihB(d),er)})})()},
   claim:function(cb){baru("bossk_klaim",{},function(d,er){cb(Array.isArray(d)?d.slice(0,14).map(function(q){return{rank:Math.max(1,+q.rank||1),persen:+q.persen||0,mati:!!q.mati}}):null,er)})}},
  rankSend:function(paksa){if(!siap())return;var d=WM.pv.rank();if(!d.nama)return;var j=JSON.stringify(d);if(!paksa&&j===PV.sent)return;PV.sent=j;PV.sentAt=Date.now();rpc("peringkat_kirim",{p:d},function(r){if(r)WM.pv.sync(r);else PV.sent=""})}};
 /* duel offline yang belum tercatat server dititipkan setelah login */
 function titip(){if(PV.ttp||!WM.pv.queue)return;var q=WM.pv.queue();if(!q.q.length)return;PV.ttp=1;sb.rpc("arena_bot_titip",{p:q}).then(function(r){PV.ttp=r&&r.error?2:0;var d=r&&r.data;if(d&&d.poin!=null){WM.pv.queued(d,q.q.length);if(d.delta>0)toast("🏅 "+d.delta+" poin duel offline masuk peringkat")}},function(){PV.ttp=0})}
 /* foto profil unggahan: dikecilkan 64x64, dikirim sekali, bisa dimatikan */
 net.photos=function(k,cb){if(!sb||!aku)return cb([]);sb.rpc("foto_ambil",{p_kode:k}).then(function(r){cb(r&&Array.isArray(r.data)?r.data:[])},function(){cb([])})};
 net.pv.photoSync=function(){if(!siap()||PV.fbz||!WM.data)return;var pv=(WM.data()||{}).pv||{},ada=window.AV16&&AV16.sel=="img"&&AV16.img&&!pv.nofoto,d=null,k="kbs_avk_"+URL_.replace(/^https?:..|[.].*$/g,"")+uid(),old={};try{old=JSON.parse(localStorage.getItem(k))||{}}catch(e){}
  if(ada){try{var c=document.createElement("canvas"),im=AV16.img,m=Math.min(im.width,im.height);c.width=c.height=64;c.getContext("2d").drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,64,64);d=c.toDataURL("image/jpeg",.82)}catch(e){}if(!d||d.length>12000)return}
  var h=0,s=d||"";for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;
  if(old.h===h&&(old.k||!d)){WM.avMe(old.k||"");return}
  if(!d&&!old.k){WM.avMe("");return}
  PV.fbz=1;sb.rpc("foto_simpan",{p_data:d}).then(function(r){PV.fbz=0;if(!r||r.error){PV.fbz=r&&/does not exist|schema cache|could not find/i.test(r.error&&r.error.message||"")?1:0;return}var kd=/^[0-9a-f]{10}$/.test(r.data)?r.data:"";if(d&&!kd)return;try{localStorage.setItem(k,JSON.stringify({h:h,k:kd}))}catch(e){}WM.avMe(kd);if(d&&!old.k)toast("🖼️ Foto profilmu kini tampil di arena & peringkat. Bisa dimatikan di tab Ranking.");net.pv.rankSend(true)},function(){PV.fbz=0})};
 function bersihP(q){return{id:String(q.id||""),room:q.room,n:String(q.n||"Pemain").slice(0,14),av:AVK.test(q.av)?q.av:"p0",lv:+q.lv||1,pow:+q.pow||0,rt:+q.rt||1000}}
 setInterval(function(){try{if(!siap()){return}var n=Date.now(),sibuk=!!WM.get()||!!PV.room;
  if(!sibuk&&n-(PV.fAt||0)>20000){PV.fAt=n;net.pv.photoSync();titip()}
  if(n-PV.sentAt>60000)net.pv.rankSend();
  if(PV.cari&&!sibuk&&!PV.sib&&n-(PV.cAt||0)>=2800){PV.cAt=n;PV.sib=1;rpc("arena_cari",{p_stop:false},function(d,er){PV.sib=0;if(er){PV.cari=0;net.pvFound();return WM.pv.msg(er)}if(d&&d.room){if(PV.cari)masuk(d);else lapor(d.room,0,0)}})}
  if(PV.cari&&n-PV.cari>180000){net.pv.stop();net.pvFound();WM.pv.msg("Belum ada lawan. Coba lagi nanti atau latihan melawan bot.")}
  var buka=document.getElementById("wm-pn").classList.contains("on"),k=PV.kirim;
  if(!sibuk&&n-PV.cekAt>=(k?2500:buka?5000:15000)){PV.cekAt=n;rpc("arena_cek",{p_ruang:k?k.room:null},function(d,er){if(er||!d)return;if(!WM.get()&&!PV.room)WM.pv.incoming((d.masuk||[]).filter(Boolean).map(bersihP));
   if(k&&PV.kirim===k){if(d.status=="main")masuk(k);else if(d.status=="batal"){PV.kirim=null;WM.pv.msg(k.n+" menolak tantangan.")}else if(Date.now()-PV.kAt>50000){PV.kirim=null;WM.pv.msg(k.n+" tidak menjawab.");rpc("arena_jawab",{p_ruang:k.room,p_ya:false},function(){})}}})}
 }catch(e){}},1000);
 setTimeout(function(){PV.sentAt=Date.now()-52000},0);
})();

/* jembatan untuk modul lain (topup.js): hanya baca akun & memanggil server */
window.KBS_NET={url:URL_,kunci:ANON,tamu:!!VIS,siap:function(){return !!sb},uid:uid,token:async function(){try{var s=await sb.auth.getSession();return(s.data.session&&s.data.session.access_token)||""}catch(e){return token}},rpc:function(n,a){return sb?sb.rpc(n,a||{}):Promise.resolve({error:{message:"network"}})},login:function(m){buka(m)}};
(async function mulai(){
 var kOk=/^(https:\/\/|http:\/\/127\.0\.0\.1)/.test(URL_)&&(/^sb_publishable_/.test(ANON)||/^eyJ/.test(ANON));try{if(/^eyJ/.test(ANON)&&JSON.parse(atob(ANON.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))).role!="anon")kOk=false}catch(e){kOk=false}
 if(!kOk)console.error("Online mati: isi url dan kunci publishable di server.js (jangan pakai secret / service_role).");
 if(!window.supabase||!kOk){if(VIS)siapkanTamu();return}
 sb=window.supabase.createClient(URL_,ANON,{global:{fetch:function(u,o){if(o&&o.headers&&typeof o.headers.forEach=="function"&&!Array.isArray(o.headers)){var h={};o.headers.forEach(function(v,k){h[k]=v});o=Object.assign({},o,{headers:h})}return window.fetch(u,o)}},realtime:{params:{eventsPerSecond:30}}});sb.auth.onAuthStateChange&&sb.auth.onAuthStateChange(function(ev,se){token=(se&&se.access_token)||""});
 try{var s=await sb.auth.getSession();if(s.data.session){tahan=Date.now()+6000;await masukSukses(null)}}catch(e){console.warn("online",e)}tahan=0;
 if(VIS)siapkanTamu();
})();
})();
