param([switch]$Ya)
# KEMBALIKAN VERSI: membatalkan kiriman terakhir. Simpanan pemain tidak tersentuh.
$p = Split-Path -Parent $PSScriptRoot
$id = @('-c','user.name=wahyuitsupport','-c','user.email=55771630+wahyuitsupport@users.noreply.github.com')
function Tutup { if (-not $Ya) { Read-Host 'Tekan Enter untuk menutup' | Out-Null } }
git -C $p pull -q --rebase --autostash
if ($LASTEXITCODE -ne 0) { Write-Host 'BERHENTI: gagal mengambil dari GitHub' -ForegroundColor Red; Tutup; exit 1 }
Write-Host 'Kiriman terakhir (paling atas = yang akan dibatalkan):' -ForegroundColor Cyan
git -C $p --no-pager log -4 --format='  %cd  %s' --date=format:'%d-%m %H:%M'
if (-not $Ya) { do { $j = Read-Host 'Batalkan yang paling atas dan kembali ke versi sebelumnya? (Y/T)' } until ($j -match '^[YyTt]$'); if ($j -match '^[Tt]$') { exit 0 } }
git -C $p $id revert --no-edit HEAD
if ($LASTEXITCODE -ne 0) { git -C $p revert --abort; Write-Host 'BERHENTI: tidak bisa dibatalkan otomatis. Kirim tulisan di atas ke Claude.' -ForegroundColor Red; Tutup; exit 1 }
git -C $p push -q
if ($LASTEXITCODE -eq 0) { Write-Host 'SELESAI. Versi sebelumnya aktif lagi dalam 1 sampai 3 menit.' -ForegroundColor Green } else { Write-Host 'BERHENTI: gagal mengirim ke GitHub' -ForegroundColor Red }
Tutup
