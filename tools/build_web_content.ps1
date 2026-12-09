# Gộp toàn bộ nội dung trong assets/content thành web_prototype/content.js cho bản mẫu web,
# đồng thời chép bản ghi giọng người thật (assets/audio) sang web_prototype/audio.
$ErrorActionPreference = 'Stop'
$root = Join-Path $PSScriptRoot '..\assets\content'
$audioSrc = Join-Path $PSScriptRoot '..\assets\audio'
$web = Join-Path $PSScriptRoot '..\web_prototype'
$out = Join-Path $web 'content.js'
function Get-Text($p) { [System.IO.File]::ReadAllText((Join-Path $root $p), [System.Text.Encoding]::UTF8) }

# Bản ghi âm: chỉ nhận file đặt tên đúng mã 8 ký tự hex (.mp3)
$audio = @{}
foreach ($g in 'female', 'male') {
  $dst = Join-Path $web "audio\$g"
  if (Test-Path $dst) { Get-ChildItem $dst -File | Where-Object { $_.Extension -in '.mp3', '.m4a', '.wav' } | Remove-Item -Force }
  $files = @()
  if (Test-Path (Join-Path $audioSrc $g)) {
    $files = @(Get-ChildItem (Join-Path $audioSrc $g) -File | Where-Object { $_.BaseName -match '^[0-9a-f]{8}$' -and $_.Extension -in '.mp3', '.m4a', '.wav' })
  }
  if ($files.Count) {
    New-Item -ItemType Directory -Force $dst | Out-Null
    $files | Copy-Item -Destination $dst
  }
  $audio[$g] = '[' + (($files | ForEach-Object { '"' + $_.Name + '"' }) -join ',') + ']'
  $vj = Join-Path $audioSrc "$g\voice.json"
  $audio["${g}Info"] = if (Test-Path $vj) { [System.IO.File]::ReadAllText($vj, [System.Text.Encoding]::UTF8) } else { 'null' }
}

$index = Get-Text 'index.json' | ConvertFrom-Json
$units = ($index.units | ForEach-Object { Get-Text $_ }) -join ",`n"
$js = "window.ENGGO_CONTENT = {`n""index"": " + (Get-Text 'index.json') + ",`n""units"": [`n" + $units + "`n],`n""phrases"": " + (Get-Text $index.phrases) + ",`n""placement"": " + (Get-Text $index.placement) +
  ",`n""audio"": {""female"": " + $audio.female + ", ""male"": " + $audio.male + ", ""info"": {""female"": " + $audio.femaleInfo + ", ""male"": " + $audio.maleInfo + "}}`n};`n"
[System.IO.File]::WriteAllText($out, $js, (New-Object System.Text.UTF8Encoding($false)))
Write-Output "Đã tạo $out (bản ghi: nữ $(($audio.female -split ',').Count - [int]($audio.female -eq '[]')) câu, nam $(($audio.male -split ',').Count - [int]($audio.male -eq '[]')) câu)"
