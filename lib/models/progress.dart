/// Tiến độ người học, lưu dạng JSON trên thiết bị.
library;

enum LearningGoal {
  daily('Giao tiếp hằng ngày', 'Chào hỏi, gọi điện, mua sắm, khám bệnh'),
  work('Tiếng Anh công việc', 'Họp, email, thuyết trình, gặp đối tác'),
  travel('Du lịch', 'Sân bay, khách sạn, hỏi đường'),
  kids('Học cùng con', 'Nền tảng vững để đồng hành cùng con học');

  const LearningGoal(this.label, this.hint);
  final String label, hint;

  /// Thứ tự nhóm chủ đề ưu tiên theo mục tiêu.
  List<String> get groupOrder => switch (this) {
        LearningGoal.daily => const ['daily', 'work', 'travel'],
        LearningGoal.work => const ['work', 'daily', 'travel'],
        LearningGoal.travel => const ['travel', 'daily', 'work'],
        LearningGoal.kids => const ['daily', 'travel', 'work'],
      };
}

enum ReminderSlot {
  morning('Sáng sớm', 6, 30),
  noon('Nghỉ trưa', 12, 15),
  evening('Buổi tối', 20, 30),
  off('Không nhắc', 0, 0);

  const ReminderSlot(this.label, this.hour, this.minute);
  final String label;
  final int hour, minute;
  String get timeText => this == off ? 'Tắt' : '$hour:${minute.toString().padLeft(2, '0')}';
}

T _enumByName<T extends Enum>(List<T> values, Object? name, T fallback) {
  for (final v in values) {
    if (v.name == name) return v;
  }
  return fallback;
}

class DayLog {
  DayLog({this.secs = 0, this.lessons = 0, this.reviews = 0});
  int secs, lessons, reviews;
  bool get studied => lessons > 0 || reviews > 0;
  Map<String, dynamic> toJson() => {'secs': secs, 'lessons': lessons, 'reviews': reviews};
  factory DayLog.fromJson(Map<String, dynamic> j) =>
      DayLog(secs: j['secs'] as int? ?? 0, lessons: j['lessons'] as int? ?? 0, reviews: j['reviews'] as int? ?? 0);
}

/// Vị trí đang học dở trong một bài (để học tiếp đúng chỗ).
class LessonPos {
  LessonPos({this.step = 0, this.sub = 0, this.correct = 0, this.answered = 0, this.secs = 0});
  int step, sub, correct, answered, secs;
  Map<String, dynamic> toJson() => {'step': step, 'sub': sub, 'correct': correct, 'answered': answered, 'secs': secs};
  factory LessonPos.fromJson(Map<String, dynamic> j) => LessonPos(
        step: j['step'] as int? ?? 0,
        sub: j['sub'] as int? ?? 0,
        correct: j['correct'] as int? ?? 0,
        answered: j['answered'] as int? ?? 0,
        secs: j['secs'] as int? ?? 0,
      );
}

class LessonResult {
  LessonResult({required this.date, required this.correct, required this.answered});
  final String date;
  final int correct, answered;
  Map<String, dynamic> toJson() => {'date': date, 'correct': correct, 'answered': answered};
  factory LessonResult.fromJson(Map<String, dynamic> j) =>
      LessonResult(date: j['date'] as String, correct: j['correct'] as int? ?? 0, answered: j['answered'] as int? ?? 0);
}

/// Thẻ ôn tập (hệ thống hộp Leitner).
class SrsCard {
  SrsCard({this.box = 0, required this.due});
  int box;
  String due;
  Map<String, dynamic> toJson() => {'box': box, 'due': due};
  factory SrsCard.fromJson(Map<String, dynamic> j) => SrsCard(box: j['box'] as int? ?? 0, due: j['due'] as String);
}

class Progress {
  bool onboarded = false;
  LearningGoal goal = LearningGoal.daily;
  int minutesPerDay = 10;
  ReminderSlot reminder = ReminderSlot.evening;
  String level = 'A1';
  bool tested = false;

  /// 0 = Vừa, 1 = Lớn, 2 = Rất lớn.
  int fontScaleIndex = 0;

  /// 'system' | 'light' | 'dark'
  String theme = 'system';
  double voiceRate = 0.85;

  /// 'female' (mặc định) | 'male'
  String voiceGender = 'female';

  Map<String, DayLog> days = {};
  Set<String> rest = {};
  Map<String, LessonResult> done = {};
  Map<String, LessonPos> pos = {};
  Map<String, SrsCard> srs = {};
  String? current;

  Map<String, dynamic> toJson() => {
        'v': 1,
        'onboarded': onboarded,
        'goal': goal.name,
        'minutesPerDay': minutesPerDay,
        'reminder': reminder.name,
        'level': level,
        'tested': tested,
        'fontScaleIndex': fontScaleIndex,
        'theme': theme,
        'voiceRate': voiceRate,
        'voiceGender': voiceGender,
        'days': days.map((k, v) => MapEntry(k, v.toJson())),
        'rest': rest.toList(),
        'done': done.map((k, v) => MapEntry(k, v.toJson())),
        'pos': pos.map((k, v) => MapEntry(k, v.toJson())),
        'srs': srs.map((k, v) => MapEntry(k, v.toJson())),
        'current': current,
      };

  static Progress fromJson(Map<String, dynamic> j) {
    Map<String, T> m<T>(String key, T Function(Map<String, dynamic>) f) =>
        (j[key] as Map<String, dynamic>? ?? const {}).map((k, v) => MapEntry(k, f(v as Map<String, dynamic>)));
    return Progress()
      ..onboarded = j['onboarded'] as bool? ?? false
      ..goal = _enumByName(LearningGoal.values, j['goal'], LearningGoal.daily)
      ..minutesPerDay = j['minutesPerDay'] as int? ?? 10
      ..reminder = _enumByName(ReminderSlot.values, j['reminder'], ReminderSlot.evening)
      ..level = j['level'] as String? ?? 'A1'
      ..tested = j['tested'] as bool? ?? false
      ..fontScaleIndex = (j['fontScaleIndex'] as int? ?? 0).clamp(0, 2)
      ..theme = j['theme'] as String? ?? 'system'
      ..voiceRate = (j['voiceRate'] as num? ?? 0.85).toDouble()
      ..voiceGender = j['voiceGender'] == 'male' ? 'male' : 'female'
      ..days = m('days', DayLog.fromJson)
      ..rest = (j['rest'] as List? ?? const []).map((e) => e.toString()).toSet()
      ..done = m('done', LessonResult.fromJson)
      ..pos = m('pos', LessonPos.fromJson)
      ..srs = m('srs', SrsCard.fromJson)
      ..current = j['current'] as String?;
  }
}
