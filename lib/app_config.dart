/// Cấu hình chung. Đổi tên ứng dụng tại [AppConfig.appName].
class AppConfig {
  AppConfig._();

  /// Tên hiển thị của ứng dụng (tên tạm).
  static const String appName = 'EngGo';

  /// Thư mục chứa nội dung bài học.
  static const String contentRoot = 'assets/content';

  /// Tốc độ giọng mẫu mặc định và tốc độ "nghe chậm" (1.0 = tốc độ thường).
  static const double defaultVoiceRate = 0.85;
  static const double slowVoiceRate = 0.6;

  /// Số "ngày nghỉ" tối đa mỗi tuần mà không mất chuỗi ngày học.
  static const int maxRestDaysPerWeek = 2;

  /// Khoảng cách ôn tập (ngày) theo từng hộp của thẻ ghi nhớ.
  static const List<int> srsIntervalsDays = [1, 2, 4, 7, 14, 30, 60];

  /// Tỉ lệ cỡ chữ: Vừa / Lớn / Rất lớn.
  static const List<double> fontScales = [1.0, 1.15, 1.3];
  static const List<String> fontScaleLabels = ['Vừa', 'Lớn', 'Rất lớn'];
}
