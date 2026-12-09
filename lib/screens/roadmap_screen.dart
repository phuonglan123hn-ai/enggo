import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../models/content.dart';
import '../state/app_state.dart';
import '../theme/app_colors.dart';
import '../widgets/common.dart';
import 'home_screen.dart' show openLesson;

/// Lộ trình: các Unit theo nhóm chủ đề, sắp theo mục tiêu của người học.
/// Mọi bài đều mở sẵn — người lớn được tự chọn nội dung cần trước.
class RoadmapScreen extends StatelessWidget {
  const RoadmapScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final total = app.content.lessons.length;
    final done = app.progress.done.length;
    return Scaffold(
      appBar: AppBar(title: const Text('Lộ trình')),
      body: ListView(padding: const EdgeInsets.fromLTRB(16, 4, 16, 24), children: [
        Text('Đã hoàn thành $done/$total bài · Trình độ ${app.progress.level} · Mục tiêu: ${app.progress.goal.label}',
            style: context.tt.bodySmall!.copyWith(color: context.pal.ink2)),
        const SizedBox(height: 6),
        ClipRRect(
          borderRadius: BorderRadius.circular(99),
          child: LinearProgressIndicator(value: total == 0 ? 0 : done / total, minHeight: 8),
        ),
        for (final g in app.groupOrder) ...[
          const SizedBox(height: 22),
          Text(app.content.groupTitle(g), style: context.tt.titleLarge),
          const SizedBox(height: 10),
          for (final u in app.unitsOfGroup(g)) ...[
            _UnitCard(unit: u),
            const SizedBox(height: 10),
          ],
        ],
      ]),
    );
  }
}

class _UnitCard extends StatelessWidget {
  const _UnitCard({required this.unit});
  final Unit unit;

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final pal = context.pal;
    final next = app.nextLessonId;
    return AppCard(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          IconTile(unitIcon(unit.icon)),
          const SizedBox(width: 14),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(unit.title, style: context.tt.titleMedium),
              Text(unit.titleEn, style: context.tt.bodySmall!.copyWith(color: pal.ink2)),
            ]),
          ),
          LevelTag(unit.level),
        ]),
        if (unit.description.isNotEmpty) ...[
          const SizedBox(height: 8),
          Text(unit.description, style: context.tt.bodyMedium!.copyWith(color: pal.ink2)),
        ],
        const SizedBox(height: 6),
        for (final l in unit.lessons)
          _LessonRow(lesson: l, done: app.isDone(l.id), inProgress: app.posOf(l.id) != null, isNext: l.id == next),
      ]),
    );
  }
}

class _LessonRow extends StatelessWidget {
  const _LessonRow({required this.lesson, required this.done, required this.inProgress, required this.isNext});
  final Lesson lesson;
  final bool done, inProgress, isNext;

  @override
  Widget build(BuildContext context) {
    final pal = context.pal;
    final status = done ? 'Đã học' : (inProgress ? 'Đang học dở' : (isNext ? 'Gợi ý tiếp theo' : '${lesson.minutes} phút'));
    return InkWell(
      borderRadius: BorderRadius.circular(12),
      onTap: () => openLesson(context, lesson.id),
      child: ConstrainedBox(
        constraints: const BoxConstraints(minHeight: 60),
        child: Row(children: [
          Container(
            width: 32,
            height: 32,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: done ? BrandColors.correct : Colors.transparent,
              border: Border.all(color: done ? BrandColors.correct : (isNext || inProgress ? pal.link : pal.line), width: 2),
            ),
            child: done
                ? const Text('✓', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700))
                : Icon(inProgress ? Icons.more_horiz : Icons.play_arrow, size: 18, color: pal.link),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
              Text(lesson.title, style: context.tt.bodyLarge),
              Text(status,
                  style: context.tt.bodySmall!.copyWith(
                    color: isNext || inProgress ? pal.brassText : pal.ink2,
                    fontWeight: isNext || inProgress ? FontWeight.w600 : null,
                  )),
            ]),
          ),
          Icon(Icons.chevron_right, color: pal.ink2),
        ]),
      ),
    );
  }
}
