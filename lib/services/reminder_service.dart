import 'package:flutter/foundation.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:flutter_timezone/flutter_timezone.dart';
import 'package:timezone/data/latest_all.dart' as tzdata;
import 'package:timezone/timezone.dart' as tz;

import '../app_config.dart';
import '../models/progress.dart';

/// Nhắc học nhẹ nhàng: tối đa một thông báo mỗi ngày, vào khung giờ người học chọn.
class ReminderService {
  final FlutterLocalNotificationsPlugin _plugin = FlutterLocalNotificationsPlugin();
  bool _ready = false;

  /// Mỗi ngày trong tuần một lời nhắc khác nhau, giọng lịch sự, không thúc ép.
  static const messages = [
    'Dành vài phút cho tiếng Anh hôm nay nhé. Bài học đang chờ đúng chỗ bạn dừng.',
    'Một bài ngắn thôi cũng đủ giữ nhịp học. Khi nào thuận tiện, mời bạn quay lại.',
    'Hôm nay có vài từ cần ôn, chỉ mất khoảng 5 phút.',
    'Học đều mỗi ngày một chút hiệu quả hơn học dồn. Mời bạn tiếp tục bài học.',
    'Cuối tuần sắp tới rồi. Một bài học ngắn để khép lại tuần làm việc nhé?',
    'Thư thả cuối tuần: ôn lại vài mẫu câu công việc cho tuần mới.',
    'Một tuần mới bắt đầu. Bạn có thể dành 10 phút cho tiếng Anh hôm nay.',
  ];

  Future<void> init() async {
    if (_ready || kIsWeb) return;
    tzdata.initializeTimeZones();
    try {
      tz.setLocalLocation(tz.getLocation(await FlutterTimezone.getLocalTimezone()));
    } catch (_) {
      tz.setLocalLocation(tz.getLocation('Asia/Ho_Chi_Minh'));
    }
    await _plugin.initialize(const InitializationSettings(
      android: AndroidInitializationSettings('@mipmap/ic_launcher'),
      iOS: DarwinInitializationSettings(
        requestAlertPermission: false,
        requestBadgePermission: false,
        requestSoundPermission: false,
      ),
    ));
    _ready = true;
  }

  Future<bool> _requestPermission() async {
    final android = _plugin.resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>();
    if (android != null) return await android.requestNotificationsPermission() ?? false;
    final ios = _plugin.resolvePlatformSpecificImplementation<IOSFlutterLocalNotificationsPlugin>();
    if (ios != null) return await ios.requestPermissions(alert: true, badge: false, sound: false) ?? false;
    return true;
  }

  /// Đặt lại lịch nhắc theo khung giờ. Trả về false nếu người dùng không cấp quyền.
  Future<bool> schedule(ReminderSlot slot) async {
    if (kIsWeb) return false;
    await init();
    await _plugin.cancelAll();
    if (slot == ReminderSlot.off) return true;
    if (!await _requestPermission()) return false;

    const details = NotificationDetails(
      android: AndroidNotificationDetails(
        'daily_reminder',
        'Nhắc học hằng ngày',
        channelDescription: 'Một lời nhắc nhẹ nhàng mỗi ngày vào khung giờ bạn chọn',
        importance: Importance.defaultImportance,
        priority: Priority.defaultPriority,
        playSound: false,
        enableVibration: false,
      ),
      iOS: DarwinNotificationDetails(presentSound: false),
    );

    final now = tz.TZDateTime.now(tz.local);
    for (var weekday = DateTime.monday; weekday <= DateTime.sunday; weekday++) {
      var when = tz.TZDateTime(tz.local, now.year, now.month, now.day, slot.hour, slot.minute);
      while (when.weekday != weekday || !when.isAfter(now)) {
        when = when.add(const Duration(days: 1));
      }
      await _plugin.zonedSchedule(
        weekday,
        AppConfig.appName,
        messages[weekday - 1],
        when,
        details,
        androidScheduleMode: AndroidScheduleMode.inexactAllowWhileIdle,
        uiLocalNotificationDateInterpretation: UILocalNotificationDateInterpretation.absoluteTime,
        matchDateTimeComponents: DateTimeComponents.dayOfWeekAndTime,
      );
    }
    return true;
  }
}
