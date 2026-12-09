import 'dates.dart';

/// Kết quả tính chuỗi ngày học.
class StreakResult {
  const StreakResult(this.days, this.autoRestDays);

  /// Số ngày đã học trong chuỗi hiện tại (ngày nghỉ giữ chuỗi nhưng không cộng thêm).
  final int days;

  /// Những ngày bị bỏ lỡ được tự động tính là "ngày nghỉ" để giữ chuỗi.
  final Set<String> autoRestDays;
}

/// Tính chuỗi ngày học với quy tắc "ngày nghỉ":
/// - Mỗi tuần (Thứ Hai–Chủ nhật) được tối đa [maxRestPerWeek] ngày nghỉ mà không mất chuỗi.
/// - Ngày người học chủ động đánh dấu nghỉ và ngày bỏ lỡ đều dùng chung hạn mức đó.
/// - Hôm nay chưa học thì chưa làm đứt chuỗi.
StreakResult computeStreak({
  required Set<String> studiedDays,
  required Set<String> restDays,
  required DateTime now,
  int maxRestPerWeek = 2,
}) {
  if (studiedDays.isEmpty) return const StreakResult(0, {});
  final first = (studiedDays.toList()..sort()).first;
  final rest = {...restDays};
  final added = <String>{};

  int restInWeek(DateTime d) {
    final a = ymd(weekStart(d)), b = ymd(addDays(weekStart(d), 6));
    return rest.where((k) => k.compareTo(a) >= 0 && k.compareTo(b) <= 0).length;
  }

  var d = dateOnly(now);
  if (!studiedDays.contains(ymd(d))) d = addDays(d, -1);
  var count = 0;
  for (var i = 0; i < 1000; i++) {
    final k = ymd(d);
    if (k.compareTo(first) < 0) break;
    if (studiedDays.contains(k)) {
      count++;
    } else if (!rest.contains(k)) {
      if (restInWeek(d) < maxRestPerWeek) {
        rest.add(k);
        added.add(k);
      } else {
        break;
      }
    }
    d = addDays(d, -1);
  }
  return StreakResult(count, added);
}

/// Số ngày nghỉ đã dùng trong tuần chứa [d].
int restDaysInWeek(Set<String> restDays, DateTime d) {
  final a = ymd(weekStart(d)), b = ymd(addDays(weekStart(d), 6));
  return restDays.where((k) => k.compareTo(a) >= 0 && k.compareTo(b) <= 0).length;
}
