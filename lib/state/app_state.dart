import 'package:flutter/material.dart';

import '../app_config.dart';
import '../models/content.dart';
import '../models/progress.dart';
import '../services/dates.dart';
import '../services/progress_store.dart';
import '../services/reminder_service.dart';
import '../services/speech_service.dart';
import '../services/streak.dart';

const _levelRank = {'A1': 0, 'A2': 1, 'B1': 2};

/// Trạng thái chung của ứng dụng: nội dung + tiến độ + dịch vụ.
class AppState extends ChangeNotifier {
  AppState({
    required this.content,
    required this.store,
    required this.speech,
    required this.reminders,
  }) : progress = store.load() {
    speech.setGender(progress.voiceGender);
  }

  final ContentBundle content;
  final ProgressStore store;
  final SpeechService speech;
  final ReminderService reminders;
  Progress progress;

  Future<void> _commit() async {
    notifyListeners();
    await store.save(progress);
  }

  String get todayKey => ymd(DateTime.now());

  // ---------- giao diện ----------
  ThemeMode get themeMode => switch (progress.theme) {
        'light' => ThemeMode.light,
        'dark' => ThemeMode.dark,
        _ => ThemeMode.system,
      };
  double get fontScale => AppConfig.fontScales[progress.fontScaleIndex];

  // ---------- onboarding ----------
  Future<void> completeOnboarding({
    required LearningGoal goal,
    required int minutes,
    required ReminderSlot reminder,
    required String level,
    required bool tested,
  }) async {
    progress
      ..goal = goal
      ..minutesPerDay = minutes
      ..reminder = reminder
      ..level = level
      ..tested = tested
      ..onboarded = true;
    await _commit();
    await reminders.schedule(reminder);
  }

  /// Chấm bài test xếp trình độ: đúng ≥3/4 câu A1 → A2, thêm ≥3/4 câu A2 → B1.
  String scorePlacement(Map<int, int> answers) {
    int score(String lv) {
      var n = 0;
      for (var i = 0; i < content.placement.length; i++) {
        final q = content.placement[i];
        if (q.level == lv && answers[i] == q.answer) n++;
      }
      return n;
    }

    if (score('A1') < 3) return 'A1';
    return score('A2') >= 3 ? 'B1' : 'A2';
  }

  Future<void> setLevel(String level, {bool tested = true}) async {
    progress
      ..level = level
      ..tested = tested;
    await _commit();
  }

  // ---------- lộ trình ----------
  List<String> get groupOrder => progress.goal.groupOrder;

  List<Unit> unitsOfGroup(String group) => content.units.where((u) => u.group == group).toList();

  /// Thứ tự gợi ý: theo mục tiêu, nhưng Unit cao hơn trình độ hiện tại được xếp sau.
  List<String> get recommendedLessonIds => recommendedLessonIdsFor(progress.goal, progress.level);

  List<String> recommendedLessonIdsFor(LearningGoal goal, String level) {
    final units = goal.groupOrder.expand(unitsOfGroup).toList();
    final ranked = [
      for (var i = 0; i < units.length; i++)
        (units[i], (((_levelRank[units[i].level] ?? 0) - (_levelRank[level] ?? 0)).clamp(0, 9)) * 100 + i),
    ]..sort((a, b) => a.$2.compareTo(b.$2));
    return [for (final r in ranked) ...r.$1.lessons.map((l) => l.id)];
  }

  String get nextLessonId {
    final cur = progress.current;
    if (cur != null && content.lessons.containsKey(cur) && !progress.done.containsKey(cur)) return cur;
    final ids = recommendedLessonIds;
    return ids.firstWhere((id) => !progress.done.containsKey(id), orElse: () => ids.first);
  }

  bool isDone(String lessonId) => progress.done.containsKey(lessonId);
  LessonPos? posOf(String lessonId) => progress.pos[lessonId];
  int doneInUnit(Unit u) => u.lessons.where((l) => isDone(l.id)).length;

  // ---------- chuỗi ngày & mục tiêu ngày ----------
  DayLog _day(String key) => progress.days.putIfAbsent(key, DayLog.new);
  bool studiedOn(String key) => progress.days[key]?.studied ?? false;
  bool restOn(String key) => progress.rest.contains(key);
  int get todayMinutes => (progress.days[todayKey]?.secs ?? 0) ~/ 60;
  int get totalMinutes => progress.days.values.fold(0, (a, d) => a + d.secs) ~/ 60;

  int get streak {
    final r = computeStreak(
      studiedDays: progress.days.entries.where((e) => e.value.studied).map((e) => e.key).toSet(),
      restDays: progress.rest,
      now: DateTime.now(),
      maxRestPerWeek: AppConfig.maxRestDaysPerWeek,
    );
    if (r.autoRestDays.isNotEmpty) {
      progress.rest.addAll(r.autoRestDays);
      store.save(progress);
    }
    return r.days;
  }

  int get restUsedThisWeek => restDaysInWeek(progress.rest, DateTime.now());
  bool get canRestToday =>
      !studiedOn(todayKey) && !restOn(todayKey) && restUsedThisWeek < AppConfig.maxRestDaysPerWeek;

  Future<void> markRestToday() async {
    if (!canRestToday) return;
    progress.rest.add(todayKey);
    await _commit();
  }

  // ---------- bài học ----------
  Future<void> saveLessonPos(String lessonId, LessonPos pos) async {
    progress
      ..pos[lessonId] = pos
      ..current = lessonId;
    await _commit();
  }

  /// Cộng thời gian học (mỗi bước tối đa 2 phút để không tính lúc rời máy).
  void addStudySeconds(int secs) => _day(todayKey).secs += secs.clamp(0, 120);

  /// Hoàn thành bài: lưu kết quả, đưa từ mới vào lịch ôn. Trả về số từ mới được thêm.
  Future<int> completeLesson(String lessonId, LessonPos pos) async {
    final ref = content.lessons[lessonId]!;
    var added = 0;
    for (final w in ref.lesson.vocabIds) {
      if (!progress.srs.containsKey(w)) {
        progress.srs[w] = SrsCard(due: ymd(addDays(DateTime.now(), 1)));
        added++;
      }
    }
    _day(todayKey).lessons++;
    progress.rest.remove(todayKey);
    progress.done[lessonId] = LessonResult(date: todayKey, correct: pos.correct, answered: pos.answered);
    progress.pos.remove(lessonId);
    progress.current = null;
    await _commit();
    return added;
  }

  // ---------- ôn tập ----------
  List<String> get dueWordIds => progress.srs.entries
      .where((e) => content.vocab.containsKey(e.key) && e.value.due.compareTo(todayKey) <= 0)
      .map((e) => e.key)
      .toList();
  List<String> get learnedWordIds => progress.srs.keys.where(content.vocab.containsKey).toList();

  List<String> extraReviewIds([int n = 10]) {
    final ids = learnedWordIds..sort((a, b) => progress.srs[a]!.box.compareTo(progress.srs[b]!.box));
    return ids.take(n).toList();
  }

  /// Ghi nhận một thẻ: nhớ → giãn lịch; chưa nhớ → về hộp đầu, ôn lại ngày mai.
  void answerCard(String wordId, {required bool remembered}) {
    final c = progress.srs[wordId];
    if (c == null) return;
    final iv = AppConfig.srsIntervalsDays;
    c.box = remembered ? (c.box + 1).clamp(0, iv.length - 1) : 0;
    c.due = ymd(addDays(DateTime.now(), remembered ? iv[c.box] : 1));
    store.save(progress);
  }

  Future<void> finishReviewSession() async {
    _day(todayKey).reviews++;
    progress.rest.remove(todayKey);
    await _commit();
  }

  // ---------- cài đặt ----------
  Future<void> setFontScale(int i) async {
    progress.fontScaleIndex = i;
    await _commit();
  }

  Future<void> setTheme(String t) async {
    progress.theme = t;
    await _commit();
  }

  Future<void> setGoal(LearningGoal g) async {
    progress.goal = g;
    await _commit();
  }

  Future<void> setMinutes(int m) async {
    progress.minutesPerDay = m;
    await _commit();
  }

  Future<void> setVoiceRate(double r) async {
    progress.voiceRate = r;
    await _commit();
  }

  /// Đổi giọng nam/nữ. Trả về false nếu máy chưa có giọng tiếng Anh đúng giới tính đó.
  Future<bool> setVoiceGender(String g) async {
    progress.voiceGender = g;
    final ok = await speech.setGender(g);
    await _commit();
    return ok;
  }

  /// Trả về false nếu chưa được cấp quyền thông báo.
  Future<bool> setReminder(ReminderSlot s) async {
    progress.reminder = s;
    await _commit();
    return reminders.schedule(s);
  }

  Future<void> resetAll() async {
    await store.clear();
    await reminders.schedule(ReminderSlot.off);
    progress = Progress();
    await speech.setGender(progress.voiceGender);
    notifyListeners();
  }

  // ---------- âm thanh ----------
  Future<void> say(String text, {bool slow = false}) =>
      speech.speak(text, rate: slow ? AppConfig.slowVoiceRate : progress.voiceRate);
  Future<void> sayAll(List<String> lines) => speech.speakAll(lines, rate: progress.voiceRate);
}
