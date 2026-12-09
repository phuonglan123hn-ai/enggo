# EngGo — học lại tiếng Anh cho người đi làm

EngGo là ứng dụng học tiếng Anh cho người Việt 35–55 tuổi đang học lại ở trình độ A1–B1.

- Mỗi ngày học 5–15 phút với nội dung thiết thực: giao tiếp hằng ngày, công việc và du lịch.
- Không giới hạn thời gian, không trừ "mạng", không có bảng xếp hạng.
- Giao diện và lời giải thích bằng tiếng Việt, chữ to, nút lớn.

Dự án gồm hai phần:

| Thư mục | Nội dung |
|---|---|
| `lib/`, `assets/` | Ứng dụng **Flutter** đầy đủ (Android / iOS) |
| `web_prototype/` | **Bản mẫu web** một trang, chạy ngay trên trình duyệt để xem luồng sử dụng |
| `assets/content/` | Toàn bộ nội dung bài học (JSON). Người không lập trình cũng sửa được — xem [CONTENT_GUIDE.md](CONTENT_GUIDE.md) |
| `tools/` | Công cụ kiểm tra nội dung và đóng gói nội dung cho bản mẫu web |

## Tính năng (MVP)

1. **Làm quen**:
   - Chọn mục tiêu: Giao tiếp hằng ngày, Công việc, Du lịch hoặc Học cùng con.
   - Chọn thời lượng mỗi ngày: 5, 10 hoặc 15 phút.
   - Chọn giờ nhắc học.
   - Làm bài kiểm tra xếp trình độ gồm 12 câu, không tính giờ, có lựa chọn "Tôi chưa biết".
2. **Lộ trình**:
   - 11 chủ đề (Unit), chia 3 nhóm, xếp theo mục tiêu đã chọn.
   - Unit cao hơn trình độ hiện tại được xếp sau.
   - Mọi bài đều mở sẵn, người học tự chọn bài muốn học.
3. **Bài học 5–10 phút**:
   - 8 dạng bước: từ mới, hội thoại, ngữ pháp, trắc nghiệm, điền từ, nghe chọn, sắp xếp câu và luyện nói.
   - **Tạm dừng và học tiếp đúng chỗ**, kể cả đúng từ đang xem trong bước từ vựng.
4. **Nghe**:
   - Giọng mẫu mặc định đọc ở tốc độ 0.85x.
   - Nút **Nghe chậm 0.6x**.
   - Nghe lại không giới hạn.
5. **Luyện nói**:
   - Nhận giọng nói và so khớp từng từ, đánh dấu ✓/✗.
   - Thiết bị không hỗ trợ nhận giọng nói thì người học tự đánh giá.
6. **Ôn tập**:
   - Thẻ từ ôn theo lịch giãn cách Leitner: 1, 2, 4, 7, 14, 30 và 60 ngày.
   - Mỗi thẻ có hai nút tự đánh giá: "Đã nhớ" và "Chưa nhớ".
7. **Mẫu câu công việc**:
   - 56 mẫu câu thuộc 8 nhóm: mở/đóng email, nội dung email, mở/kết thúc cuộc họp, nêu ý kiến, hỏi lại và trình bày số liệu.
   - 4 mẫu email hoàn chỉnh.
   - Mỗi câu có nút nghe và nút **sao chép**.
8. **Chuỗi ngày học và mục tiêu ngày**:
   - Thiết kế tiết chế: vòng mục tiêu phút và dải 7 ngày trong tuần.
   - **Mỗi tuần được tối đa 2 ngày nghỉ mà không mất chuỗi**, nghỉ chủ động hoặc tự động khi bỏ lỡ.
9. **Nhắc học nhẹ nhàng** vào một trong ba khung giờ: Sáng sớm 6:30, Nghỉ trưa 12:15 hoặc Buổi tối 20:30. Có thể tắt nhắc.
10. **Cài đặt**:
    - Cỡ chữ: Vừa, Lớn, Rất lớn. Cỡ chữ này nhân với cỡ chữ của hệ thống.
    - Giao diện: theo máy, sáng hoặc tối.
    - Tốc độ giọng đọc.
    - Đổi trình độ hoặc làm lại bài kiểm tra.
    - Xoá tiến độ.

## Thiết kế

- **Màu sắc**:
  - Màu chính: navy `#1E3A8A` và teal `#0F766E`. Màu nhấn: đồng `#D97706`.
  - Đúng/sai dùng `#16A34A` / `#DC2626` và **luôn kèm biểu tượng ✓/✗**, không chỉ dựa vào màu.
  - Có giao diện tối.
- **Chữ**:
  - Phông Be Vietnam Pro.
  - Cỡ chữ nội dung 17–18sp, tiêu đề 22–28sp, giãn dòng 1.5.
  - Không dùng chữ xám nhạt. Màu chữ đạt chuẩn tương phản WCAG AA.
- **Thao tác**:
  - Vùng chạm tối thiểu 56dp.
  - Mỗi màn hình có một nút hành động chính, đặt ở cuối màn hình.
  - Chuyển cảnh nhẹ nhàng. Màn hình hoàn thành bình thản, không có pháo hoa.
- **Hình ảnh**: hình minh hoạ vector tự vẽ bằng `CustomPainter`, không dùng ảnh có bản quyền.
- **Điều hướng**: thanh dưới gồm Trang chủ, Lộ trình, Ôn tập và Hồ sơ.

## Chạy bản mẫu web

Mở thẳng tệp `web_prototype/index.html` bằng trình duyệt Chrome hoặc Edge. Nếu không mở được, chạy một máy chủ tĩnh bất kỳ trong thư mục `web_prototype`.

Bản mẫu web:
- Lưu tiến độ trong `localStorage`.
- Dùng giọng đọc và nhận giọng nói có sẵn của trình duyệt.

Sau khi sửa nội dung JSON, đóng gói lại nội dung cho bản mẫu:

```powershell
powershell -ExecutionPolicy Bypass -File tools\build_web_content.ps1
```

## Cài đặt ứng dụng Flutter

> **Lưu ý:** mã nguồn Flutter được viết cẩn thận theo API của các gói phiên bản trong `pubspec.yaml`, nhưng **chưa được biên dịch thử** trên máy tạo ra dự án. Hãy chạy `flutter analyze` trước và sửa các cảnh báo nhỏ (nếu có).

Yêu cầu: Flutter 3.29 trở lên (Dart 3.7 trở lên).

```powershell
cd enggo
flutter create . --platforms android,ios --project-name enggo
flutter pub get
dart run flutter_launcher_icons
dart run flutter_native_splash:create
flutter analyze
flutter test
flutter run
```

Lệnh `flutter create .` chỉ sinh các thư mục `android/` và `ios/`. Nó **không ghi đè** `lib/`, `pubspec.yaml` hay `assets/` đã có. Nếu lệnh này tạo `test/widget_test.dart` mặc định, hãy xoá tệp đó vì nó tham chiếu `MyApp`, không có trong dự án.

### Android

Trong `android/app/src/main/AndroidManifest.xml`, thêm vào bên trong thẻ `<manifest>`:

```xml
<uses-permission android:name="android.permission.RECORD_AUDIO"/>
<uses-permission android:name="android.permission.POST_NOTIFICATIONS"/>
<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED"/>
<queries>
  <intent><action android:name="android.speech.RecognitionService"/></intent>
  <intent><action android:name="android.intent.action.TTS_SERVICE"/></intent>
</queries>
```

Thêm tiếp vào bên trong thẻ `<application>` để lời nhắc vẫn hoạt động sau khi khởi động lại máy:

```xml
<receiver android:exported="false" android:name="com.dexterous.flutterlocalnotifications.ScheduledNotificationBootReceiver">
  <intent-filter>
    <action android:name="android.intent.action.BOOT_COMPLETED"/>
    <action android:name="android.intent.action.MY_PACKAGE_REPLACED"/>
  </intent-filter>
</receiver>
<receiver android:exported="false" android:name="com.dexterous.flutterlocalnotifications.ScheduledNotificationReceiver"/>
```

Gói `flutter_local_notifications` cần bật *core library desugaring*. Sửa `android/app/build.gradle.kts`:

```kotlin
android {
    compileOptions {
        isCoreLibraryDesugaringEnabled = true
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }
    defaultConfig { minSdk = 21 }
}
dependencies {
    coreLibraryDesugaring("com.android.tools:desugar_jdk_libs:2.1.4")
}
```

### iOS

Trong `ios/Runner/Info.plist`, thêm:

```xml
<key>NSMicrophoneUsageDescription</key>
<string>EngGo dùng micro để bạn luyện nói và nghe lại phát âm.</string>
<key>NSSpeechRecognitionUsageDescription</key>
<string>EngGo nhận giọng nói để so sánh câu bạn đọc với câu mẫu.</string>
```

### Phông chữ khi không có mạng

Gói `google_fonts` tải Be Vietnam Pro trong lần chạy đầu tiên. Muốn đóng gói sẵn phông chữ để dùng khi không có mạng:

1. Tải các tệp `BeVietnamPro-Regular.ttf`, `-Medium`, `-SemiBold` và `-Bold` từ Google Fonts. Phông dùng giấy phép OFL.
2. Đặt các tệp vào `assets/google_fonts/`.
3. Mở `pubspec.yaml` và bỏ dấu `#` ở dòng `- assets/google_fonts/`.

## Cấu trúc mã nguồn

```
lib/
  main.dart                 Khởi động: nạp nội dung, tiến độ, dịch vụ; áp dụng chủ đề + cỡ chữ
  app_config.dart           Các hằng số có thể chỉnh (tốc độ đọc, số ngày nghỉ, lịch ôn, cỡ chữ)
  models/content.dart       Mô hình nội dung (Unit, Lesson, các loại bước, mẫu câu, bài kiểm tra)
  models/progress.dart      Tiến độ người học (lưu JSON trong SharedPreferences)
  services/
    content_repository.dart Đọc assets/content/*.json
    progress_store.dart     Lưu/đọc tiến độ
    streak.dart             Tính chuỗi ngày học với quy tắc 2 ngày nghỉ/tuần
    speech_service.dart     Đọc mẫu (flutter_tts) + nhận giọng nói (speech_to_text) + so khớp
    reminder_service.dart   Nhắc học hằng ngày (flutter_local_notifications)
    shuffle.dart            Xáo phương án cố định (học tiếp không bị đổi chỗ)
    dates.dart              Tiện ích ngày tháng, tên thứ tiếng Việt
  state/app_state.dart      Trạng thái chung (ChangeNotifier + provider)
  theme/                    Màu, chủ đề sáng/tối, kiểu chữ
  widgets/                  Nút, thẻ, phương án ✓/✗, nút nghe, hình minh hoạ
  screens/                  Làm quen, kiểm tra trình độ, trang chủ, lộ trình, bài học,
                            hoàn thành, ôn tập, mẫu câu, hồ sơ
assets/content/             Nội dung (xem CONTENT_GUIDE.md)
assets/icon/                Biểu tượng ứng dụng + màn hình chờ (PNG, tự vẽ)
test/streak_test.dart       Kiểm thử chuỗi ngày học, xáo phương án, so khớp giọng nói
```

## Giọng đọc người thật

Ứng dụng phát bản ghi giọng người thật (nữ hoặc nam, tuỳ lựa chọn trong Hồ sơ) cho các câu đã được thu âm. Câu chưa thu sẽ tạm đọc bằng giọng máy.

Bộ **giọng nữ** (Heart) và **giọng nam** (Michael) đều có đủ 892 câu, tạo bằng Kokoro. Đây là giọng AI mã nguồn mở chạy trên máy, nghe tự nhiên. App ghi rõ là "Giọng AI".

Các file ghi âm đặt trong `assets/audio/female/` và `assets/audio/male/`. Cách lấy danh sách câu cần thu, cách thu, đặt tên và kiểm tra file nằm trong [RECORDING_GUIDE.md](RECORDING_GUIDE.md).

## Sửa và kiểm tra nội dung

Hướng dẫn chi tiết nằm trong [CONTENT_GUIDE.md](CONTENT_GUIDE.md). Sau mỗi lần sửa, chạy bộ kiểm tra:

```powershell
powershell -ExecutionPolicy Bypass -File tools\validate_content.ps1
```

Nội dung hiện có:
- 11 Unit và 22 bài học.
- 308 từ vựng, mỗi từ có IPA, nghĩa tiếng Việt và ví dụ.
- 56 mẫu câu công việc và 4 mẫu email.
- 12 câu kiểm tra trình độ.
