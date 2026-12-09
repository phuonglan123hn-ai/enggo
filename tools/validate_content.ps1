# Kiểm tra nội dung bài học trong assets/content.
# Cách chạy (PowerShell, tại thư mục enggo):  powershell -ExecutionPolicy Bypass -File tools\validate_content.ps1
$ErrorActionPreference = 'Stop'
$root = Join-Path $PSScriptRoot '..\assets\content'
$errors = New-Object System.Collections.Generic.List[string]
function Add-Err($msg) { $script:errors.Add($msg) }
function Read-Json($path) {
  try { return (Get-Content -Raw -Encoding UTF8 $path | ConvertFrom-Json) }
  catch { Add-Err "Lỗi cú pháp JSON trong $path : $($_.Exception.Message)"; return $null }
}

$index = Read-Json (Join-Path $root 'index.json')
if ($null -eq $index) { $errors; exit 1 }

$allIds = @{}
$vocabCount = 0; $lessonCount = 0
$validTypes = 'vocab','dialogue','grammar','choice','fill','order','listen','speak'
$validGroups = $index.groups | ForEach-Object { $_.id }

foreach ($rel in $index.units) {
  $path = Join-Path $root $rel
  if (-not (Test-Path $path)) { Add-Err "Không tìm thấy tệp Unit: $rel"; continue }
  $u = Read-Json $path
  if ($null -eq $u) { continue }
  foreach ($f in 'id','group','title','level','vocabulary','lessons') { if ($null -eq $u.$f) { Add-Err "$rel thiếu trường '$f'" } }
  if ($validGroups -notcontains $u.group) { Add-Err "$rel : group '$($u.group)' không hợp lệ (chọn: $($validGroups -join ', '))" }
  $wordIds = @{}
  foreach ($v in $u.vocabulary) {
    foreach ($f in 'id','word','ipa','meaning','example','example_vi') { if ([string]::IsNullOrWhiteSpace($v.$f)) { Add-Err "$rel : từ '$($v.id)' thiếu '$f'" } }
    if ($allIds.ContainsKey($v.id)) { Add-Err "$rel : id từ vựng bị trùng '$($v.id)'" }
    $allIds[$v.id] = $true; $wordIds[$v.id] = $true; $vocabCount++
  }
  foreach ($l in $u.lessons) {
    $lessonCount++
    if ($allIds.ContainsKey($l.id)) { Add-Err "$rel : id bài học bị trùng '$($l.id)'" }
    $allIds[$l.id] = $true
    $i = 0
    foreach ($s in $l.steps) {
      $i++; $where = "$rel > $($l.id) > bước $i ($($s.type))"
      if ($validTypes -notcontains $s.type) { Add-Err "$where : loại bước không hợp lệ" ; continue }
      switch ($s.type) {
        'vocab' { foreach ($w in $s.words) { if (-not $wordIds.ContainsKey($w)) { Add-Err "$where : không tìm thấy từ '$w' trong Unit" } } }
        { $_ -in 'choice','fill','listen' } {
          if ($null -eq $s.options -or $s.options.Count -lt 2) { Add-Err "$where : cần ít nhất 2 phương án" }
          elseif ($s.answer -lt 0 -or $s.answer -ge $s.options.Count) { Add-Err "$where : 'answer' nằm ngoài danh sách phương án" }
          if ($s.type -eq 'fill' -and $s.sentence -notmatch '___') { Add-Err "$where : câu điền từ phải có '___'" }
        }
        'order' { if ([string]::IsNullOrWhiteSpace($s.answer) -or ($s.answer -split ' ').Count -lt 3) { Add-Err "$where : câu sắp xếp cần ít nhất 3 từ" } }
        'speak' { if ([string]::IsNullOrWhiteSpace($s.text)) { Add-Err "$where : thiếu 'text'" } }
        'dialogue' { if ($null -eq $s.lines -or $s.lines.Count -lt 2) { Add-Err "$where : hội thoại cần ít nhất 2 câu" } }
      }
    }
  }
}

$ph = Read-Json (Join-Path $root $index.phrases)
$phraseCount = 0
if ($ph) { foreach ($c in $ph.categories) { foreach ($p in $c.phrases) { $phraseCount++; if ($allIds.ContainsKey($p.id)) { Add-Err "Mẫu câu trùng id '$($p.id)'" }; $allIds[$p.id] = $true } } }
$pl = Read-Json (Join-Path $root $index.placement)
if ($pl) { foreach ($q in $pl.questions) { if ($q.answer -ge $q.options.Count) { Add-Err "placement: đáp án ngoài phạm vi ở câu '$($q.question)'" } } }

Write-Output "Unit: $($index.units.Count) | Bài học: $lessonCount | Từ vựng: $vocabCount | Mẫu câu: $phraseCount | Mẫu email: $($ph.templates.Count)"
if ($errors.Count -gt 0) { Write-Output "PHÁT HIỆN $($errors.Count) LỖI:"; $errors | ForEach-Object { Write-Output " - $_" }; exit 1 }
Write-Output 'Nội dung hợp lệ.'
