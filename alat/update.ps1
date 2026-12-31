param([string]$File,[switch]$Ya)
# UPDATE GAME: pasang file HTML baru, coba di PC, lalu kirim ke web dan APK
$p = Split-Path -Parent $PSScriptRoot
$id = @('-c','user.name=wahyuitsupport','-c','user.email=55771630+wahyuitsupport@users.noreply.github.com')
function Berhenti($t) { Write-Host ''; Write-Host "BERHENTI: $t" -ForegroundColor Red; if (-not $Ya) { Read-Host 'Tekan Enter untuk menutup' | Out-Null }; exit 1 }
function Tanya($t) { if ($Ya) { return $true }; do { $j = Read-Host "$t (Y/T)" } until ($j -match '^[YyTt]$'); return ($j -match '^[Yy]$') }
function Batalkan { git -C $p checkout -q HEAD -- index.html public/js public/versi.json alat/daftar-script.txt; git -C $p clean -fdq -- public/js }

if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Berhenti 'Git belum terpasang. Jalankan: winget install --id Git.Git -e' }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Berhenti 'Node.js belum terpasang. Jalankan: winget install --id OpenJS.NodeJS.LTS -e , lalu buka lagi' }
if (-not $File) {
  Add-Type -AssemblyName System.Windows.Forms
  $d = New-Object System.Windows.Forms.OpenFileDialog
  $d.Title = 'Pilih file HTML game yang baru'; $d.Filter = 'File game (*.html)|*.html'; $d.InitialDirectory = "$HOME\Downloads"
  if ($d.ShowDialog() -ne 'OK') { Berhenti 'tidak ada file yang dipilih' }
  $File = $d.FileName
}
if (-not (Test-Path -LiteralPath $File)) { Berhenti "file tidak ditemukan: $File" }
$File = (Resolve-Path -LiteralPath $File).Path

Write-Host '1/4 Mengambil versi terakhir dari GitHub...' -ForegroundColor Cyan
git -C $p pull -q --rebase --autostash
if ($LASTEXITCODE -ne 0) { Berhenti 'gagal mengambil dari GitHub. Periksa internet.' }

Write-Host "2/4 Memasang $File" -ForegroundColor Cyan
$o = node (Join-Path $PSScriptRoot 'pasang.mjs') $File 2>&1 | ForEach-Object { "$_" }
$k = $LASTEXITCODE; $o | ForEach-Object { Write-Host "    $_" }
if ($k -ne 0) { Berhenti 'file game tidak bisa dipasang. Kirim tulisan di atas ke Claude.' }
if (($o -join ' ') -match 'PERHATIAN') { if (-not (Tanya 'Ada PERHATIAN di atas. Tetap lanjut?')) { Batalkan; Berhenti 'dibatalkan. Tidak ada yang dikirim.' } }

Write-Host '3/4 Coba dulu' -ForegroundColor Cyan
if (-not $Ya -and (Tanya 'Buka game di PC ini untuk dicoba dulu?')) {
  $s = Start-Process node -ArgumentList ('"' + (Join-Path $PSScriptRoot 'coba.mjs') + '"') -PassThru -WindowStyle Hidden
  Start-Sleep 1; Start-Process 'http://localhost:5173'
  Write-Host '    Game dibuka di browser. Coba dulu, lalu kembali ke sini.'
  $kirim = Tanya 'Sudah cocok? Kirim ke semua pemain?'
  Stop-Process -Id $s.Id -ErrorAction SilentlyContinue
} else { $kirim = Tanya 'Kirim ke semua pemain sekarang?' }
if (-not $kirim) { Batalkan; Write-Host 'Dibatalkan. Tidak ada yang dikirim, versi lama tetap jalan.' -ForegroundColor Yellow; if (-not $Ya) { Read-Host 'Tekan Enter untuk menutup' | Out-Null }; exit 0 }

$v = Get-Content -Raw (Join-Path $p 'public/versi.json') | ConvertFrom-Json
Write-Host "4/4 Mengirim $($v.versi) ke GitHub..." -ForegroundColor Cyan
git -C $p -c core.safecrlf=false add -A
git -C $p diff --cached --quiet
if ($LASTEXITCODE -eq 0) { Write-Host 'File ini sama dengan yang sudah terpasang. Tidak ada yang perlu dikirim.' -ForegroundColor Yellow; if (-not $Ya) { Read-Host 'Tekan Enter untuk menutup' | Out-Null }; exit 0 }
git -C $p $id commit -q -m "Update $($v.versi)"
git -C $p push -q
if ($LASTEXITCODE -ne 0) { Berhenti 'gagal mengirim ke GitHub. Jalankan lagi setelah internet normal.' }

if (-not $Ya) {
  Write-Host 'Menunggu web diperbarui (biasanya 1 sampai 3 menit)...'
  $ok = $false
  for ($i = 0; $i -lt 40 -and -not $ok; $i++) {
    Start-Sleep 8
    try { $r = Invoke-RestMethod -Uri ("https://kampungsri.vercel.app/versi.json?" + (Get-Random)) -TimeoutSec 10; $ok = ($r.kode -eq $v.kode) } catch { }
  }
  if ($ok) { Write-Host "SELESAI. $($v.versi) sudah aktif di web dan APK. Pemain tidak perlu pasang ulang." -ForegroundColor Green }
  else { Write-Host 'Sudah terkirim, tetapi web belum berubah. Cek lagi beberapa menit lagi.' -ForegroundColor Yellow }
  Start-Process 'https://kampungsri.vercel.app/'
  Read-Host 'Tekan Enter untuk menutup' | Out-Null
} else { Write-Host 'TERKIRIM' }
