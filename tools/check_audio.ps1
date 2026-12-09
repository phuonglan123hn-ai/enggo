# Kiểm tra bản ghi giọng người thật trong assets/audio/female và assets/audio/male:
#  - đã thu bao nhiêu câu / còn thiếu bao nhiêu (xuất danh sách thiếu ra audio_missing_<giọng>.csv)
#  - file thừa (tên không khớp câu nào — thường do câu trong JSON đã bị sửa)
#  - file quá nhỏ (có thể bị lỗi) hoặc quá lớn
$ErrorActionPreference = 'Stop'
$base = Join-Path $PSScriptRoot '..'
& (Join-Path $PSScriptRoot 'export_audio_script.ps1') | Out-Null
$script = Import-Csv (Join-Path $base 'audio_script.csv') -Encoding UTF8
$need = @{}; foreach ($r in $script) { $need[$r.file.Substring(0, 8)] = $r }

foreach ($g in 'female', 'male') {
  $label = if ($g -eq 'female') { 'Giọng nữ' } else { 'Giọng nam' }
  $dir = Join-Path $base "assets\audio\$g"
  $files = @(); if (Test-Path $dir) { $files = @(Get-ChildItem $dir -File | Where-Object { $_.Extension -in '.mp3', '.m4a', '.wav' }) }
  $have = @{}; foreach ($f in $files) { $have[$f.BaseName] = $f }
  $missing = @($script | Where-Object { -not $have.ContainsKey($_.file.Substring(0, 8)) })
  $extra = @($files | Where-Object { -not $need.ContainsKey($_.BaseName) })
  $small = @($files | Where-Object { $_.Length -lt 3000 })
  $big = @($files | Where-Object { $_.Length -gt 1500000 })
  Write-Output ("{0}: đã thu {1}/{2} câu, còn thiếu {3}." -f $label, ($files.Count - $extra.Count), $script.Count, $missing.Count)
  if ($missing.Count) {
    $out = Join-Path $base "audio_missing_$g.csv"
    $missing | Export-Csv $out -NoTypeInformation -Encoding UTF8
    Write-Output "   Danh sách câu còn thiếu: $out"
  }
  foreach ($f in $extra) { Write-Output "   File thừa (không khớp câu nào): $($f.Name)" }
  foreach ($f in $small) { Write-Output "   File quá nhỏ, có thể lỗi: $($f.Name) ($($f.Length) byte)" }
  foreach ($f in $big) { Write-Output "   File quá lớn, nên nén MP3 64–96 kbps: $($f.Name)" }
}
