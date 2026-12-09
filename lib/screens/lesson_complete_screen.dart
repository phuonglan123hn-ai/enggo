import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../models/progress.dart';
import '../state/app_state.dart';
import '../theme/app_colors.dart';
import '../widgets/common.dart';
import '../widgets/illustrations.dart';

/// Màn hình hoàn thành bài: bình thản, rõ ràng, không pháo hoa.
class LessonCompleteScreen extends StatelessWidget {
  const LessonCompleteScreen({super.key, required this.lessonId, required this.result, required this.newWords});
  final String lessonId;
  final LessonPos result;
  final int newWords;

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final ref = app.content.lessons[lessonId]!;
    final mins = (result.secs / 60).ceil().clamp(1, 999);
    final goal = app.progress.minutesPerDay;
    final today = app.todayMinutes;

    return Scaffold(
      body: SafeArea(
        child: Column(children: [
          Expanded(
            child: ListView(padding: const EdgeInsets.fromLTRB(20, 40, 20, 20), children: [
              const Center(child: CompletionEmblem(size: 104)),
              const SizedBox(height: 24),
              Text('Bạn đã hoàn thành bài học', textAlign: TextAlign.center, style: context.tt.headlineSmall),
              const SizedBox(height: 6),
              Text(ref.lesson.title,
                  textAlign: TextAlign.center, style: context.tt.bodyLarge!.copyWith(color: context.pal.ink2)),
              const SizedBox(height: 28),
              Row(children: [
                Expanded(child: _Stat(value: result.answered == 0 ? '—' : '${result.correct}/${result.answered}', label: 'Câu trả lời đúng')),
                const SizedBox(width: 10),
                Expanded(child: _Stat(value: '$newWords', label: 'Từ vào lịch ôn')),
                const SizedBox(width: 10),
                Expanded(child: _Stat(value: '$mins', label: 'Phút học')),
              ]),
              const SizedBox(height: 20),
              AppCard(
                child: Row(children: [
                  IconTile(Icons.flag_outlined, color: context.pal.teal),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Text(
                      today >= goal
                          ? 'Bạn đã đạt mục tiêu $goal phút hôm nay. Chuỗi ngày học: ${app.streak} ngày.'
                          : 'Hôm nay: $today/$goal phút. Chuỗi ngày học: ${app.streak} ngày.',
                      style: context.tt.bodyMedium,
                    ),
                  ),
                ]),
              ),
              if (newWords > 0) ...[
                const SizedBox(height: 12),
                Text('Các từ mới sẽ xuất hiện trong mục Ôn tập từ ngày mai.',
                    textAlign: TextAlign.center, style: context.tt.bodySmall!.copyWith(color: context.pal.ink2)),
              ],
            ]),
          ),
          BottomActions(children: [
            PrimaryButton(label: 'Về trang chủ', icon: Icons.home_outlined, onPressed: () => Navigator.of(context).pop()),
          ]),
        ]),
      ),
    );
  }
}

class _Stat extends StatelessWidget {
  const _Stat({required this.value, required this.label});
  final String value, label;
  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 8),
        decoration: BoxDecoration(
          color: context.pal.surface2,
          borderRadius: BorderRadius.circular(14),
        ),
        child: Column(children: [
          Text(value, style: context.tt.headlineSmall!.copyWith(color: context.pal.link)),
          const SizedBox(height: 2),
          Text(label, textAlign: TextAlign.center, style: context.tt.bodySmall),
        ]),
      );
}
