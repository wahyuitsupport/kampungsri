const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'index.html');
const backupPath = path.join(__dirname, 'index-original-backup.html');
const cssOut = path.join(__dirname, 'src', 'style.css');
const jsDir = path.join(__dirname, 'src', 'js');

if (!fs.existsSync(htmlPath)) {
  console.error('index.html tidak ditemukan!');
  process.exit(1);
}

// 1. Backup file asli
if (!fs.existsSync(backupPath)) {
  fs.copyFileSync(htmlPath, backupPath);
  console.log('Backup dibuat: index-original-backup.html');
}

let html = fs.readFileSync(htmlPath, 'utf8');

// Pastikan folder src dan src/js ada
fs.mkdirSync(path.join(__dirname, 'src'), { recursive: true });
fs.mkdirSync(jsDir, { recursive: true });

// 2. Ekstrak semua <style>...</style>
let cssParts = [];
let styleIdx = 0;
html = html.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (match, content) => {
  cssParts.push(`/* === style block ${++styleIdx} === */\n` + content.trim());
  return styleIdx === 1 ? '<link rel="stylesheet" href="./src/style.css">' : '';
});
if (cssParts.length > 0) {
  fs.writeFileSync(cssOut, cssParts.join('\n\n'), 'utf8');
  console.log(`CSS diekstrak: ${cssParts.length} blok -> src/style.css`);
}

// 3. Ekstrak semua <script> inline (tanpa atribut src)
let scriptIdx = 0;
html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (match, attrs, content) => {
  if (/\bsrc\s*=/.test(attrs)) {
    return match; // Biarkan script eksternal (CDN) tetap apa adanya
  }
  const trimmed = content.trim();
  if (!trimmed) return '';
  scriptIdx++;
  const fileName = `script-${scriptIdx}.js`;
  fs.writeFileSync(path.join(jsDir, fileName), content, 'utf8');
  console.log(`JS diekstrak -> src/js/${fileName} (${(content.length / 1024).toFixed(1)} KB)`);
  // Pertahankan atribut selain isi
  return `<script${attrs} src="./src/js/${fileName}"></script>`;
});

// 4. Simpan index.html yang sudah bersih
fs.writeFileSync(htmlPath, html, 'utf8');
console.log('Selesai! Ukuran index.html sekarang:', (html.length / 1024).toFixed(1), 'KB');
