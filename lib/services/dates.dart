/// Tiện ích ngày tháng theo giờ địa phương (không dùng UTC để tránh lệch ngày).
library;

String _2(int n) => n.toString().padLeft(2, '0');

/// Khóa ngày dạng YYYY-MM-DD.
String ymd(DateTime d) => '${d.year}-${_2(d.month)}-${_2(d.day)}';

DateTime dateOnly(DateTime d) => DateTime(d.year, d.month, d.day);

DateTime addDays(DateTime d, int n) => DateTime(d.year, d.month, d.day + n);

/// Thứ Hai của tuần chứa ngày [d].
DateTime weekStart(DateTime d) => addDays(d, -(d.weekday - DateTime.monday));

const weekdayShort = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const weekdayLong = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];

String friendlyDate(DateTime d) => '${weekdayLong[d.weekday - 1]}, ${d.day}/${d.month}';
