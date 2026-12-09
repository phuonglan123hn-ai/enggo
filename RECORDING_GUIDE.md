# Hướng dẫn thu âm giọng người thật cho EngGo

EngGo phát **bản ghi giọng người thật** cho mọi câu đã được thu âm. Câu nào chưa có bản ghi, ứng dụng tạm đọc bằng giọng máy cùng giới tính. Nhờ vậy có thể thu dần từng phần, không cần thu xong hết mới phát hành.

Người học chọn **Giọng nữ** hoặc **Giọng nam** trong mục Hồ sơ. Mỗi giọng cần một bộ bản ghi riêng.

## 1. Lấy danh sách câu cần thu

```powershell
powershell -ExecutionPolicy Bypass -File tools\export_audio_script.ps1
```

Lệnh này tạo tệp `audio_script.csv`, mở được bằng Excel. Tệp có khoảng 890 câu, gồm từ vựng, câu ví dụ, hội thoại, câu ngữ pháp, bài nghe, luyện nói và mẫu câu công việc. Mỗi dòng có ba cột:

| Cột | Ý nghĩa |
|---|---|
| `file` | Tên file cần lưu, ví dụ `79185236.mp3` |
| `text` | Câu cần đọc, **đọc đúng từng chữ** |
| `where` | Câu nằm ở đâu, ví dụ "u02 hội thoại (Receptionist)", để người đọc chọn giọng điệu phù hợp |

Tên file được tính tự động từ nội dung câu. Nếu sửa một câu trong JSON, câu đó sẽ có tên file mới và cần thu lại. Bản ghi cũ sẽ hiện là "file thừa" khi chạy lệnh kiểm tra ở mục 4.

## 2. Người đọc và quyền sử dụng giọng

- **Cần một người nữ và một người nam** có phát âm chuẩn, giọng ấm và rõ, ví dụ người bản ngữ Anh–Mỹ/Anh–Anh hoặc giáo viên phát âm tốt. Có thể thuê qua trung tâm lồng tiếng, studio thu âm hoặc các nền tảng như Voices.com, Fiverr, Upwork.
- **Bắt buộc có thoả thuận bằng văn bản**, trong đó người đọc đồng ý cho ứng dụng dùng giọng của họ: phạm vi sử dụng, thời hạn và thù lao.
- **Không dùng** giọng lấy từ phim, video, podcast hay bản ghi của người khác khi chưa được phép.
- **Không nhân bản giọng** của một người khi họ không đồng ý.
- Tham khảo chi phí: khoảng 890 câu ngắn tương đương 60–90 phút thu cho mỗi giọng.

## 3. Cách thu

- **Nhịp đọc:**
  - Đọc **chậm, rõ hơn nói chuyện bình thường một chút**, tương đương "0.85x".
  - Ứng dụng phát bản ghi nguyên tốc độ ở chế độ thường. Nút "Nghe chậm" phát chậm lại khoảng 0.7 lần và giữ nguyên cao độ.
- **Giọng điệu:**
  - Tự nhiên, thân thiện, chuyên nghiệp. Không đọc kiểu "dạy trẻ em".
  - Câu hỏi lên giọng tự nhiên.
  - Hội thoại đọc như đang nói thật với người đối diện.
- **Từ vựng đơn lẻ:**
  - Đọc một lần, rõ ràng, giọng hạ ở cuối.
  - Không đọc lặp lại, không đánh vần.
- **Môi trường:**
  - Phòng yên tĩnh, không vang.
  - Micro cách miệng 15–20 cm.
  - Giữ cùng một âm lượng và vị trí suốt buổi thu.
- **Mỗi file một câu:**
  - Cắt bỏ khoảng lặng thừa, chỉ chừa khoảng 0.2 giây ở đầu và cuối.
  - Không để lại tiếng thở mạnh hay tiếng lật giấy.

### Định dạng file

| Thông số | Khuyến nghị |
|---|---|
| Định dạng | **MP3** (khuyên dùng), chấp nhận cả M4A hoặc WAV |
| Kênh | Mono |
| Tần số lấy mẫu | 44.1 kHz |
| Bitrate MP3 | 64–96 kbps (nhẹ, đủ rõ cho giọng nói) |
| Âm lượng | Chuẩn hoá đều khoảng −16 LUFS, đỉnh không quá −1 dB |

File WAV nặng gấp khoảng 10 lần MP3, nên đổi sang MP3 trước khi phát hành. Có thể đổi hàng loạt bằng Audacity: *Tools → Macros* (chuẩn hoá âm lượng, cắt lặng rồi xuất MP3).

## 4. Đặt file vào ứng dụng

```
assets/audio/female/79185236.mp3   ← giọng nữ
assets/audio/male/79185236.mp3     ← giọng nam (cùng tên file, khác thư mục)
```

Chạy lệnh kiểm tra để xem đã thu bao nhiêu câu, còn thiếu câu nào, có file thừa hay file lỗi không:

```powershell
powershell -ExecutionPolicy Bypass -File tools\check_audio.ps1
```

Danh sách câu còn thiếu được xuất ra `audio_missing_female.csv` và `audio_missing_male.csv` để gửi tiếp cho người thu.

Sau đó:

- **Ứng dụng điện thoại:** chạy lại `flutter run` hoặc build lại. Ứng dụng tự nhận các file mới.
- **Bản mẫu web:** chạy lệnh dưới đây. Lệnh này chép bản ghi sang `web_prototype/audio/` và cập nhật danh sách.

  ```powershell
  powershell -ExecutionPolicy Bypass -File tools\build_web_content.ps1
  ```

## 5. Dùng giọng AI có sẵn, giống một mẫu giọng (Microsoft Azure Neural)

Cách này tạo đủ 892 file bằng một **giọng AI có sẵn** của Microsoft, được chọn sao cho nghe gần giống mẫu giọng bạn có. Cách này **không sao chép** giọng của người trong mẫu. Sau này vẫn có thể thay dần bằng bản ghi người thật: chỉ cần ghi đè file cùng tên.

### Bước 1. Chọn giọng giống mẫu

1. Mở `tools\voice_picker.html` bằng **Microsoft Edge**. Edge có sẵn các giọng "Online (Natural)", chính là giọng Azure Neural.

   ```powershell
   Start-Process msedge "$PWD\tools\voice_picker.html"
   ```

2. Chọn file mẫu giọng của bạn để nghe. File chỉ phát trên máy bạn, không gửi đi đâu.
3. Gõ đúng câu có trong mẫu vào ô so sánh.
4. Bấm **Nghe** ở từng giọng nữ: Jenny, Aria, Ava, Emma, Michelle, Ana…
5. Bấm **Chọn giọng này** ở giọng giống nhất. Trang sẽ hiện tên Azure của giọng đó, ví dụ `en-US-JennyNeural`.

### Bước 2. Lấy key Azure (miễn phí)

1. Vào https://portal.azure.com và tạo tài nguyên **Speech**. Chọn gói **Free F0**: 500.000 ký tự mỗi tháng, trong khi cả bộ 892 câu chỉ khoảng 35.000 ký tự.
2. Mở mục **Keys and Endpoint**, lấy **Key 1** và **Location/Region**, ví dụ `southeastasia`.
3. Trong cửa sổ PowerShell sẽ chạy lệnh, đặt hai biến môi trường. **Không** ghi key vào file nào trong dự án.

   ```powershell
   $env:AZURE_SPEECH_KEY = '<Key 1>'
   $env:AZURE_SPEECH_REGION = 'southeastasia'
   ```

### Bước 3. Tạo file

Chạy thử 5 câu, nghe lại trong `assets\audio\female\`:

```powershell
powershell -ExecutionPolicy Bypass -File tools\generate_audio_azure.ps1 -Voice en-US-JennyNeural -Gender female -Limit 5
```

Nếu ưng, chạy toàn bộ. Lệnh mất khoảng 5–10 phút. Câu nào đã có file sẽ được bỏ qua, nên nếu bị ngắt giữa chừng thì cứ chạy lại.

```powershell
powershell -ExecutionPolicy Bypass -File tools\generate_audio_azure.ps1 -Voice en-US-JennyNeural -Gender female
```

Script tự đọc ở nhịp chậm, rõ (`-Rate '-12%'`). Muốn nhanh hơn thì dùng `-Rate '-5%'` kèm `-Force` để tạo lại.

Script cũng ghi file `voice.json`. Nhờ file này, ứng dụng hiển thị trung thực là **"Giọng AI tự nhiên"** chứ không ghi "giọng người thật". Khi dùng giọng AI trong ứng dụng thương mại, hãy đọc điều khoản sử dụng của Microsoft Azure Speech.

Cuối cùng, chạy `tools\check_audio.ps1` và `tools\build_web_content.ps1` như ở mục 4.

## 6. Giọng AI chạy trên máy, không cần tài khoản (Kokoro) — đang dùng cho giọng nữ

Bộ giọng nữ hiện tại của EngGo được tạo bằng **Kokoro**, một mô hình đọc AI mã nguồn mở (giấy phép Apache 2.0, được dùng thương mại).

- Chạy hoàn toàn trên máy, **không cần Azure, tài khoản hay key**.
- Giọng nữ là **`af_heart`**, giọng có chất lượng cao nhất của Kokoro. Giọng này được chọn bằng cách so cao độ và ngữ điệu với mẫu giọng Anh–Mỹ của dự án, rồi nghe thử để chốt.
- `voice.json` ghi nguồn là giọng AI, nên ứng dụng hiển thị trung thực là "Giọng AI tự nhiên".

### Cài đặt (đã cài trên máy phát triển)

```powershell
winget install --id Python.Python.3.12 -e --scope user
```

```powershell
& "$env:LOCALAPPDATA\Programs\Python\Python312\python.exe" -m venv "$env:USERPROFILE\.enggo-tts\venv"
```

```powershell
& "$env:USERPROFILE\.enggo-tts\venv\Scripts\python.exe" -m pip install kokoro-onnx soundfile lameenc numpy
```

Tải hai tệp mô hình từ https://github.com/thewh1teagle/kokoro-onnx/releases (mục `model-files-v1.0`) vào thư mục `%USERPROFILE%\.enggo-tts\model\`:
- `kokoro-v1.0.onnx` (~310 MB)
- `voices-v1.0.bin` (~27 MB)

### Tạo file

Mỗi câu mất khoảng 1 giây. Câu nào đã có file thì được bỏ qua. Thêm `--force` để tạo lại toàn bộ.

```powershell
& "$env:USERPROFILE\.enggo-tts\venv\Scripts\python.exe" tools\generate_audio_kokoro.py --gender female
```

- **Sau khi sửa nội dung JSON:** chạy lại lệnh trên. Chỉ những câu mới hoặc đã đổi được tạo thêm. Sau đó chạy `tools\check_audio.ps1` để tìm và xoá các file thừa.
- **Giọng nam:** thêm `--gender male`. Giọng nam đang dùng là `am_michael`, chọn sau khi nghe thử. Có thể đổi bằng `--voice "am_michael:0.6+am_fenrir:0.4"`.
- **Muốn đọc nhanh hoặc chậm hơn:** đổi `--speed`, mặc định là 0.88.
