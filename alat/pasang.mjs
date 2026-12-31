// PASANG VERSI GAME BARU
// pakai:  node alat/pasang.mjs game_baru.html
// Menerima game satu file (tanpa online maupun yang sudah online), lalu:
//  1. memasang alat/online.js  2. memasang perubahan tampilan  3. memecah ke index.html + public/js/script-N.js
// Tidak menyentuh: public/server.js, public/css/tampilan.css, android/, src/
import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path'; import {fileURLToPath} from 'node:url'
const akar=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),f=process.argv[2]
const stop=t=>{console.error('\nBERHENTI: '+t+'\nTidak ada file yang diubah.');process.exit(1)}
if(!f||!fs.existsSync(f))stop('file game tidak ditemukan. Contoh: node alat/pasang.mjs game_baru.html')
let s=fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n'); const hit=(t,a)=>t.split(a).length-1
if(s.length<1e6||!s.includes('id="wm-module"'))stop('ini bukan file game satu file yang utuh ('+f+').')
// 1. online
const js=fs.readFileSync(path.join(akar,'alat/online.js'),'utf8').trimEnd()
const blok='<script src="server.js"></script>\n<script crossorigin="anonymous" src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js"></script>\n<script id="online">\n'+js+'\n</script>\n'
const k='/* ===== Kampung Bu Sri ONLINE'
if(s.includes(k)){
  if(hit(s,k)!==1)stop('fitur online terpasang dobel di file ini.')
  const i=s.indexOf(k);let a=s.lastIndexOf('<script crossorigin',i);if(a<0||i-a>500||!s.slice(a,i).includes('supabase-js'))stop('susunan bagian online berubah.')
  const a0=s.lastIndexOf('<script src="server.js"></script>',a);if(a0>=0&&a-a0<80)a=a0
  s=s.slice(0,a)+blok+s.slice(s.indexOf('</script>',i)+9).replace(/^\n+/,'')
}else{
  const t='g.scale.set(o.sc[0],o.sc[1],o.sc[2]);\n sc.add(g);return g}';if(hit(s,t)!==1)stop('fungsi person() di game berubah.')
  s=s.replace(t,()=>t.replace('return g}','(window.KBS_ORANG=window.KBS_ORANG||[]).push([g,JSON.stringify([shirt,hair,hatC,o])]);return g}'))
  const m='<script id="topup-berlian">',i=s.includes(m)?s.indexOf(m):s.lastIndexOf('</body>');s=s.slice(0,i)+blok+s.slice(i)
}
// 2. perubahan tampilan
const lewat=[]
function tambal(nama,cari,ganti){const n=(s.match(cari)||[]).length;if(n!==1){lewat.push(nama+' (pola ditemukan '+n+'x)');return}s=s.replace(cari,ganti)}
tambal('HUD tetap tampil saat menu Teman dibuka',/var skip=\{rsb19:1,[^}]*\}/g,q=>q.includes('om:1')?q:q.replace('}',',om:1}'))
tambal('tombol Suara dan Teman kembali ke tempatnya setelah halaman depan',/if\(v\)isi\(\)\}(?=if\(v\)\{if\(\+\+tk%9==0\)isi\(\);letakTombol\(\)\}\})/g,()=>'if(v){isi()}else{["ob","u19snd"].forEach(function(i){var b=document.getElementById(i);if(b&&b.parentNode!==document.body)document.body.appendChild(b)})}}')
tambal('tombol Suara dan Teman sejajar di halaman depan',/function letakTombol\(\)\{var at=aw\.querySelector\("\.at \.kc"\)\.getBoundingClientRect\(\)[^\n]*?ltk\.textContent=t\}\}/g,()=>'function letakTombol(){var at=aw.querySelector(".at");if(!at)return;["ob","u19snd"].forEach(function(i){var b=document.getElementById(i);if(b&&b.parentNode!==at)at.insertBefore(b,at.firstChild)})}')
const kode=crypto.createHash('sha1').update(s).digest('hex').slice(0,10),versi=(s.match(/VER19="([^"]+)"/)||[])[1]||'?'
const cek=`<script id="cek-versi">/* versi baru: halaman depan memuat ulang sendiri; saat bermain hanya diberi tahu */
(function(){var V="${kode}",b=0,w=0;async function cek(){if(b||document.hidden)return;try{var j=await(await fetch("versi.json?"+Date.now(),{cache:"no-store"})).json();if(!j.kode||j.kode==V)return;var o=document.getElementById("om");if(typeof S!="undefined"&&!S.on){if(o&&o.style.display=="flex")return;if(sessionStorage.getItem("kbs_versi")==j.kode)return;sessionStorage.setItem("kbs_versi",j.kode);b=1;location.reload()}else if(!w){w=1;toast("🆕 Versi baru sudah ada. Simpan & keluar, nanti game memuat versi baru sendiri.",6000)}}catch(e){}}setInterval(cek,60000);setTimeout(cek,8000);document.addEventListener("visibilitychange",cek)})()</script>
`
const akhir=cek+'<link rel="stylesheet" href="./css/tampilan.css">\n<script id="layar-penuh">document.addEventListener("pointerdown",function(){var e=document.documentElement;if(!document.fullscreenElement&&e.requestFullscreen)e.requestFullscreen().catch(function(){})},{once:true})</script>\n'
{const i=s.lastIndexOf('</body>');if(i<0)stop('penutup </body> tidak ada.');s=s.slice(0,i)+akhir+s.slice(i)}
// 3. pecah
const berkas=[];let n=0 // cek-versi dan layar-penuh tetap di index.html
const html=s.replace(/<script((?:\s[^>]*)?)>([\s\S]*?)<\/script>/g,(m,a,b)=>{if(/\ssrc=/.test(a)||b.length<400||/id="cek-versi"/.test(a)||(/\stype=/.test(a)&&!/javascript/.test(a)))return m;n++;berkas.push([n,b,a]);return'<script'+a+' src="./js/script-'+n+'.js"></script>'})
if(n<20)stop('hanya '+n+' bagian script yang ditemukan, seharusnya puluhan.')
for(const[i,b]of berkas){try{new Function(b)}catch(e){stop('script-'+i+' rusak: '+e.message)}}
const dj=path.join(akar,'public/js');fs.mkdirSync(dj,{recursive:true})
for(const[i,b]of berkas)fs.writeFileSync(path.join(dj,'script-'+i+'.js'),b)
for(const q of fs.readdirSync(dj)){const m=q.match(/^script-(\d+)\.js$/);if(m&&+m[1]>n)fs.writeFileSync(path.join(dj,q),'')}
fs.writeFileSync(path.join(akar,'index.html'),html)
fs.writeFileSync(path.join(akar,'alat/daftar-script.txt'),berkas.map(([i,b,a])=>'script-'+i+'.js  '+((a.match(/id="([^"]+)"/)||[])[1]||'-')+'  '+Math.round(b.length/1024)+' KB').join('\n')+'\n')
fs.writeFileSync(path.join(akar,'public/versi.json'),JSON.stringify({versi,kode})+'\n')
const sv=path.join(akar,'public/server.js');console.log('Selesai: '+n+' script, versi '+versi)
if(!fs.existsSync(sv)||!/kunci:\s*"sb_publishable_/.test(fs.readFileSync(sv,'utf8')))console.log('PERHATIAN: public/server.js belum ada atau kuncinya belum diisi.')
if(lewat.length)console.log('PERHATIAN: tidak terpasang karena kode game berubah:\n - '+lewat.join('\n - '))
