# Xuất danh sách mọi câu tiếng Anh mà ứng dụng đọc, để thu âm giọng người thật.
# Kết quả: audio_script.csv (mở bằng Excel) — mỗi dòng là một file cần thu.
#   file  : tên file ghi âm (đặt vào assets/audio/female/ hoặc assets/audio/male/)
#   text  : câu cần đọc
#   where : câu này xuất hiện ở đâu (để người thu âm hiểu ngữ cảnh)
# Tên file được tính từ nội dung câu (FNV-1a), nên sửa câu trong JSON thì cần thu lại câu đó.
$ErrorActionPreference = 'Stop'
$root = Join-Path $PSScriptRoot '..\assets\content'
$out = Join-Path $PSScriptRoot '..\audio_script.csv'
function Get-Json($p) { [System.IO.File]::ReadAllText((Join-Path $root $p), [System.Text.Encoding]::UTF8) | ConvertFrom-Json }

function Get-AudioKey([string]$text) {
  $norm = ($text.Trim() -replace '\s+', ' ')
  [uint64]$h = 2166136261
  foreach ($b in [System.Text.Encoding]::UTF8.GetBytes($norm)) {
    $h = $h -bxor $b
    $h = ($h * 16777619) % 4294967296
  }
  return ('{0:x8}' -f $h)
}

$items = [ordered]@{}
function Add-Line([string]$text, [string]$where) {
  if ([string]::IsNullOrWhiteSpace($text)) { return }
  $k = Get-AudioKey $text
  if (-not $items.Contains($k)) { $items[$k] = [pscustomobject]@{ file = "$k.mp3"; text = ($text.Trim() -replace '\s+', ' '); where = $where } }
}

$index = Get-Json 'index.json'
foreach ($uf in $index.units) {
  $u = Get-Json $uf
  foreach ($v in $u.vocabulary) {
    Add-Line $v.word "$($u.id) từ vựng"
    Add-Line $v.example "$($u.id) ví dụ của '$($v.word)'"
  }
  foreach ($l in $u.lessons) {
    foreach ($s in $l.steps) {
      switch ($s.type) {
        'dialogue' { foreach ($ln in $s.lines) { Add-Line $ln.en "$($l.id) hội thoại ($($ln.speaker))" } }
        'grammar'  { foreach ($e in $s.examples) { Add-Line $e.en "$($l.id) ngữ pháp" } }
        'listen'   { Add-Line $s.text "$($l.id) bài nghe" }
        'order'    { Add-Line $s.answer "$($l.id) sắp xếp câu" }
        'speak'    { Add-Line $s.text "$($l.id) luyện nói" }
      }
    }
  }
}
$ph = Get-Json $index.phrases
foreach ($c in $ph.categories) { foreach ($p in $c.phrases) { Add-Line $p.en "Mẫu câu: $($c.title)" } }
# Câu đọc thử khi đổi giọng trong Hồ sơ
Add-Line 'Hello, nice to meet you.' 'Đọc thử giọng'

$items.Values | Export-Csv -Path $out -NoTypeInformation -Encoding UTF8
Write-Output "Đã xuất $($items.Count) câu vào $out"
