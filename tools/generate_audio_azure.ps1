# Tạo file giọng đọc cho mọi câu trong audio_script.csv bằng Microsoft Azure Neural TTS (giọng AI).
#
# Chuẩn bị (một lần):
#   1. Tạo tài nguyên "Speech" trên https://portal.azure.com (gói Free F0: 500.000 ký tự/tháng — đủ cho cả 892 câu).
#   2. Lấy Key và Region (ví dụ southeastasia) ở mục "Keys and Endpoint".
#   3. Đặt vào biến môi trường của cửa sổ PowerShell (KHÔNG ghi key vào file trong dự án):
#        $env:AZURE_SPEECH_KEY = '<key của bạn>'
#        $env:AZURE_SPEECH_REGION = 'southeastasia'
#
# Chạy thử 5 câu:
#   powershell -ExecutionPolicy Bypass -File tools\generate_audio_azure.ps1 -Voice en-US-JennyNeural -Gender female -Limit 5
# Chạy toàn bộ (bỏ qua câu đã có file, chạy lại an toàn nếu bị ngắt giữa chừng):
#   powershell -ExecutionPolicy Bypass -File tools\generate_audio_azure.ps1 -Voice en-US-JennyNeural -Gender female
param(
  [Parameter(Mandatory = $true)][string]$Voice,
  [ValidateSet('female', 'male')][string]$Gender = 'female',
  # Nhịp "chậm, rõ" tương đương 0.85x — app phát file nguyên tốc độ ở chế độ thường.
  [string]$Rate = '-12%',
  [int]$Limit = 0,
  [switch]$Force
)
$ErrorActionPreference = 'Stop'
$key = $env:AZURE_SPEECH_KEY; $region = $env:AZURE_SPEECH_REGION
# Cho phép lưu key một lần ở cấp tài khoản Windows (không nằm trong dự án):
#   [Environment]::SetEnvironmentVariable('AZURE_SPEECH_KEY', '<key>', 'User')
if (-not $key) { $key = [Environment]::GetEnvironmentVariable('AZURE_SPEECH_KEY', 'User') }
if (-not $region) { $region = [Environment]::GetEnvironmentVariable('AZURE_SPEECH_REGION', 'User') }
if (-not $key -or -not $region) {
  Write-Output 'Chưa có $env:AZURE_SPEECH_KEY hoặc $env:AZURE_SPEECH_REGION. Xem hướng dẫn ở đầu file này.'
  exit 1
}
$base = Join-Path $PSScriptRoot '..'
& (Join-Path $PSScriptRoot 'export_audio_script.ps1') | Out-Null
$rows = @(Import-Csv (Join-Path $base 'audio_script.csv') -Encoding UTF8)
$dir = Join-Path $base "assets\audio\$Gender"
New-Item -ItemType Directory -Force $dir | Out-Null

$uri = "https://$region.tts.speech.microsoft.com/cognitiveservices/v1"
$headers = @{
  'Ocp-Apim-Subscription-Key' = $key
  'X-Microsoft-OutputFormat'  = 'audio-24khz-48kbitrate-mono-mp3'
  'User-Agent'                = 'EngGo-content-tool'
}
$lang = ($Voice -split '-')[0..1] -join '-'
$done = 0; $skipped = 0; $failed = 0; $chars = 0

foreach ($r in $rows) {
  if ($Limit -gt 0 -and $done -ge $Limit) { break }
  $out = Join-Path $dir $r.file
  if ((Test-Path $out) -and -not $Force) { $skipped++; continue }
  $text = [System.Security.SecurityElement]::Escape($r.text)
  $ssml = "<speak version='1.0' xml:lang='$lang'><voice name='$Voice'><prosody rate='$Rate'>$text</prosody></voice></speak>"
  $body = [System.Text.Encoding]::UTF8.GetBytes($ssml)
  $ok = $false
  for ($try = 1; $try -le 4 -and -not $ok; $try++) {
    try {
      Invoke-WebRequest -Uri $uri -Method Post -Headers $headers -ContentType 'application/ssml+xml' -Body $body -OutFile $out -UseBasicParsing | Out-Null
      $ok = (Get-Item $out).Length -gt 1000
    } catch {
      $code = $_.Exception.Response.StatusCode.value__
      if ($code -eq 401) { Write-Output 'Key hoặc Region không đúng (lỗi 401).'; exit 1 }
      if ($code -eq 400) { Write-Output "Tên giọng '$Voice' không hợp lệ hoặc câu lỗi (400): $($r.text)"; break }
      Start-Sleep -Seconds (2 * $try)   # 429 / lỗi mạng: chờ rồi thử lại
    }
  }
  if ($ok) { $done++; $chars += $r.text.Length; Write-Output ("[{0}] {1}" -f $done, $r.text) }
  else { $failed++; if (Test-Path $out) { Remove-Item $out -Force } }
  Start-Sleep -Milliseconds 150
}

# Ghi nguồn giọng để app hiển thị trung thực "Giọng AI" thay vì "Giọng người thật".
$label = ($Voice -replace '^[a-z]{2}-[A-Z]{2}-', '' -replace 'Neural$', '' -replace 'Multilingual$', '')
$info = [ordered]@{ type = 'ai'; provider = 'Microsoft Azure Neural TTS'; voice = $Voice; label = $label }
[System.IO.File]::WriteAllText((Join-Path $dir 'voice.json'), ($info | ConvertTo-Json), (New-Object System.Text.UTF8Encoding($false)))

Write-Output ''
Write-Output "Xong: tạo mới $done, đã có sẵn $skipped, lỗi $failed. Đã dùng khoảng $chars ký tự."
Write-Output 'Tiếp theo: chạy tools\check_audio.ps1, rồi tools\build_web_content.ps1 để cập nhật bản mẫu web.'
