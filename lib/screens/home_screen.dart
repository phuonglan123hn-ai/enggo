import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../app_config.dart';
import '../services/dates.dart';
import '../state/app_state.dart';
import '../theme/app_colors.dart';
import '../widgets/common.dart';
import 'lesson_screen.dart';
import 'phrases_screen.dart';

String _greeting() {
  final h = DateTime.now().hour;
  if (h < 11) return 'Chào buổi sáng';
  if (h < 14) return 'Chào buổi trưa';
  if (h < 18) return 'Chào buổi chiều';
  return 'Chào buổi tối';
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key, required this.onOpenTab});
  final ValueChanged<int> onOpenTab;

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final pal = context.pal;
    final id = app.nextLessonId;
    final ref = app.content.lessons[id]!;
    final pos = app.posOf(id);
    final n = ref.lesson.steps.length;
    final due = app.dueWordIds.length;
    final learned = app.learnedWordIds.length;
    final today = app.todayKey;

    return ListView(padding: EdgeInsets.zero, children: [
      const _HeaderBand(),
      Padding(
        padding: const EdgeInsets.all(16),
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          AppCard(
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              Text(
                pos != null ? 'Bạn đang học dở' : (app.isDone(id) ? 'Ôn lại bài học' : 'Bài học tiếp theo'),
                style: context.tt.bodySmall!.copyWith(color: pal.ink2),
              ),
              const SizedBox(height: 8),
              Row(children: [
                IconTile(unitIcon(ref.unit.icon)),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text(ref.lesson.title, style: context.tt.titleMedium),
                    Text('${ref.unit.title} · ${ref.lesson.minutes} phút',
                        style: context.tt.bodySmall!.copyWith(color: pal.ink2)),
                  ]),
                ),
              ]),
              if (pos != null) ...[
                const SizedBox(height: 14),
                ClipRRect(
                  borderRadius: BorderRadius.circular(99),
                  child: LinearProgressIndicator(value: pos.step / n, minHeight: 8),
                ),
                const SizedBox(height: 6),
                Text('Đã xong ${pos.step}/$n phần · sẽ tiếp tục đúng chỗ đã dừng',
                    style: context.tt.bodySmall!.copyWith(color: pal.ink2)),
              ],
              const SizedBox(height: 16),
              PrimaryButton(
                label: pos != null ? 'Học tiếp' : 'Bắt đầu bài học',
                onPressed: () => openLesson(context, id),
              ),
            ]),
          ),
          const SizedBox(height: 12),
          _NavRow(
            icon: Icons.style_outlined,
            title: 'Ôn tập từ vựng',
            subtitle: due > 0
                ? '$due từ đến hạn ôn hôm nay'
                : learned > 0
                    ? 'Hôm nay chưa có từ đến hạn'
                    : 'Từ mới sẽ xuất hiện sau bài học đầu tiên',
            onTap: () => onOpenTab(2),
          ),
          const SizedBox(height: 12),
          _NavRow(
            icon: Icons.business_center_outlined,
            title: 'Mẫu câu công việc',
            subtitle: 'Email, họp, hỏi lại, trình bày số liệu',
            onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const PhrasesScreen())),
          ),
          const SizedBox(height: 12),
          AppCard(
            child: Row(children: [
              IconTile(Icons.pause_circle_outline, color: pal.brassText),
              const SizedBox(width: 14),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('Ngày nghỉ', style: context.tt.titleMedium),
                  Text(
                    app.restOn(today)
                        ? 'Hôm nay là ngày nghỉ. Chuỗi ngày học vẫn được giữ.'
                        : 'Đã dùng ${app.restUsedThisWeek}/${AppConfig.maxRestDaysPerWeek} ngày nghỉ tuần này. Nghỉ không làm mất chuỗi ngày học.',
                    style: context.tt.bodySmall!.copyWith(color: pal.ink2),
                  ),
                ]),
              ),
            ]),
          ),
          if (app.canRestToday)
            TextButton(onPressed: () => _confirmRest(context, app), child: const Text('Hôm nay tôi nghỉ')),
        ]),
      ),
    ]);
  }

  Future<void> _confirmRest(BuildContext context, AppState app) async {
    final yes = await showModalBottomSheet<bool>(
      context: context,
      showDragHandle: true,
      builder: (ctx) => SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
          child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Text('Đánh dấu hôm nay là ngày nghỉ?', style: ctx.tt.titleLarge),
            const SizedBox(height: 8),
            Text(
              'Chuỗi ngày học vẫn được giữ. Mỗi tuần bạn có tối đa ${AppConfig.maxRestDaysPerWeek} ngày nghỉ '
              '(đã dùng ${app.restUsedThisWeek}).',
              style: ctx.tt.bodyMedium!.copyWith(color: ctx.pal.ink2),
            ),
            const SizedBox(height: 16),
            PrimaryButton(label: 'Nghỉ hôm nay', icon: Icons.check, onPressed: () => Navigator.pop(ctx, true)),
            const SizedBox(height: 10),
            SecondaryButton(label: 'Để sau', onPressed: () => Navigator.pop(ctx, false)),
          ]),
        ),
      ),
    );
    if (yes == true) {
      await app.markRestToday();
      if (context.mounted) showInfo(context, 'Chúc bạn một ngày thư thả.');
    }
  }
}

void openLesson(BuildContext context, String lessonId) =>
    Navigator.of(context).push(MaterialPageRoute(builder: (_) => LessonScreen(lessonId: lessonId)));

class _HeaderBand extends StatelessWidget {
  const _HeaderBand();

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final pal = context.pal;
    const soft = Color(0xFFD6DEF5);
    final now = DateTime.now();
    final goal = app.progress.minutesPerDay;
    final mins = app.todayMinutes;
    final ws = weekStart(now);

    return Container(
      color: pal.band,
      padding: EdgeInsets.fromLTRB(16, MediaQuery.paddingOf(context).top + 18, 16, 22),
      child: Column(children: [
        Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(friendlyDate(now), style: context.tt.bodySmall!.copyWith(color: soft)),
              Text(_greeting(), style: context.tt.headlineSmall!.copyWith(color: Colors.white)),
              const SizedBox(height: 6),
              Row(children: [
                const Icon(Icons.local_fire_department_outlined, color: Color(0xFFFCD34D), size: 24),
                const SizedBox(width: 6),
                Text('${app.streak} ngày', style: context.tt.titleMedium!.copyWith(color: Colors.white)),
                const SizedBox(width: 6),
                Text('liên tiếp', style: context.tt.bodySmall!.copyWith(color: soft)),
              ]),
            ]),
          ),
          Semantics(
            label: 'Hôm nay $mins trên $goal phút',
            child: SizedBox(
              width: 88,
              height: 88,
              child: Stack(fit: StackFit.expand, children: [
                CircularProgressIndicator(
                  value: (mins / goal).clamp(0.0, 1.0),
                  strokeWidth: 8,
                  backgroundColor: Colors.white24,
                  valueColor: const AlwaysStoppedAnimation(Color(0xFF5EEAD4)),
                ),
                Center(
                  child: Column(mainAxisSize: MainAxisSize.min, children: [
                    Text('$mins', style: context.tt.titleMedium!.copyWith(color: Colors.white, height: 1)),
                    Text('/$goal phút', style: context.tt.labelMedium!.copyWith(color: soft)),
                  ]),
                ),
              ]),
            ),
          ),
        ]),
        const SizedBox(height: 16),
        Row(children: [
          for (var i = 0; i < 7; i++)
            Expanded(child: _DayDot(day: addDays(ws, i), label: weekdayShort[i], isToday: ymd(addDays(ws, i)) == app.todayKey)),
        ]),
      ]),
    );
  }
}

class _DayDot extends StatelessWidget {
  const _DayDot({required this.day, required this.label, required this.isToday});
  final DateTime day;
  final String label;
  final bool isToday;

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final k = ymd(day);
    final studied = app.studiedOn(k), rest = app.restOn(k);
    return Semantics(
      label: '${friendlyDate(day)}: ${studied ? 'đã học' : rest ? 'ngày nghỉ' : 'chưa học'}',
      child: Column(children: [
        Container(
          width: 36,
          height: 36,
          alignment: Alignment.center,
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            color: studied ? BrandColors.teal : Colors.transparent,
            border: Border.all(
              color: studied ? const Color(0xFF5EEAD4) : (rest ? BrandColors.brass : Colors.white38),
              width: 2,
            ),
            boxShadow: isToday ? const [BoxShadow(color: Colors.white, spreadRadius: 2.5)] : null,
          ),
          child: Text(
            studied ? '✓' : (rest ? 'N' : '${day.day}'),
            style: TextStyle(
              color: rest && !studied ? const Color(0xFFFCD34D) : Colors.white,
              fontWeight: FontWeight.w700,
              fontSize: 13,
            ),
          ),
        ),
        const SizedBox(height: 6),
        Text(label, style: context.tt.labelMedium!.copyWith(color: const Color(0xFFD6DEF5))),
      ]),
    );
  }
}

class _NavRow extends StatelessWidget {
  const _NavRow({required this.icon, required this.title, required this.subtitle, required this.onTap});
  final IconData icon;
  final String title, subtitle;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => AppCard(
        onTap: onTap,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        child: Row(children: [
          IconTile(icon),
          const SizedBox(width: 14),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(title, style: context.tt.titleMedium),
              Text(subtitle, style: context.tt.bodySmall!.copyWith(color: context.pal.ink2)),
            ]),
          ),
          Icon(Icons.chevron_right, color: context.pal.ink2),
        ]),
      );
}
