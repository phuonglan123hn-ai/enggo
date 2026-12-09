import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../app_config.dart';
import '../models/progress.dart';
import '../state/app_state.dart';
import '../theme/app_colors.dart';
import '../widgets/common.dart';
import 'onboarding_screen.dart' show levelDescriptions;
import 'placement_screen.dart';

/// Hồ sơ: thống kê, trình độ, mục tiêu và các cài đặt hiển thị / âm thanh / nhắc học.
class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final p = app.progress;
    final pal = context.pal;

    return Scaffold(
      appBar: AppBar(title: const Text('Hồ sơ')),
      body: ListView(padding: const EdgeInsets.fromLTRB(16, 4, 16, 32), children: [
        Row(children: [
          Expanded(child: _Stat(value: '${app.streak}', label: 'Ngày liên tiếp')),
          const SizedBox(width: 10),
          Expanded(child: _Stat(value: '${p.done.length}', label: 'Bài đã học')),
          const SizedBox(width: 10),
          Expanded(child: _Stat(value: '${app.learnedWordIds.length}', label: 'Từ đã học')),
        ]),
        const SizedBox(height: 10),
        Text('Tổng thời gian học: ${app.totalMinutes} phút', style: context.tt.bodySmall!.copyWith(color: pal.ink2)),

        _Section('Trình độ'),
        AppCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(children: [
              LevelTag(p.level),
              const SizedBox(width: 10),
              Expanded(
                child: Text(p.tested ? 'Theo bài kiểm tra' : 'Tự chọn',
                    style: context.tt.bodySmall!.copyWith(color: pal.ink2)),
              ),
            ]),
            const SizedBox(height: 8),
            Text(levelDescriptions[p.level] ?? '', style: context.tt.bodyMedium),
            const SizedBox(height: 12),
            ChoiceButtons<String>(
              items: const [('A1', 'A1'), ('A2', 'A2'), ('B1', 'B1')],
              value: p.level,
              onChanged: (v) => app.setLevel(v, tested: false),
            ),
            const SizedBox(height: 8),
            TextButton.icon(
              onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                builder: (ctx) => PlacementScreen(
                  onCancel: () => Navigator.of(ctx).pop(),
                  onDone: (lv) {
                    app.setLevel(lv);
                    Navigator.of(ctx).pop();
                    showInfo(context, 'Trình độ gợi ý: $lv. Lộ trình đã được cập nhật.');
                  },
                ),
              )),
              icon: const Icon(Icons.quiz_outlined),
              label: const Text('Làm lại bài kiểm tra trình độ'),
            ),
          ]),
        ),

        _Section('Mục tiêu học'),
        AppCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Mục đích', style: context.tt.titleMedium),
            const SizedBox(height: 8),
            ChoiceButtons<LearningGoal>(
              items: [for (final g in LearningGoal.values) (g, g.label)],
              value: p.goal,
              onChanged: app.setGoal,
            ),
            const SizedBox(height: 16),
            Text('Thời gian mỗi ngày', style: context.tt.titleMedium),
            const SizedBox(height: 8),
            ChoiceButtons<int>(
              items: const [(5, '5 phút'), (10, '10 phút'), (15, '15 phút')],
              value: p.minutesPerDay,
              onChanged: app.setMinutes,
            ),
          ]),
        ),

        _Section('Nhắc học'),
        AppCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            ChoiceButtons<ReminderSlot>(
              items: [
                for (final s in ReminderSlot.values) (s, s == ReminderSlot.off ? s.label : '${s.label} (${s.timeText})'),
              ],
              value: p.reminder,
              onChanged: (s) async {
                final ok = await app.setReminder(s);
                if (!context.mounted) return;
                showInfo(
                  context,
                  s == ReminderSlot.off
                      ? 'Đã tắt nhắc học.'
                      : ok
                          ? 'Sẽ nhắc bạn lúc ${s.timeText} mỗi ngày.'
                          : 'Chưa được cấp quyền thông báo. Bạn có thể bật trong Cài đặt của điện thoại.',
                );
              },
            ),
            const SizedBox(height: 10),
            Text('Mỗi tuần có tối đa ${AppConfig.maxRestDaysPerWeek} ngày nghỉ mà không mất chuỗi ngày học. '
                'Ngày bạn không học sẽ tự được tính là ngày nghỉ nếu còn lượt.',
                style: context.tt.bodySmall!.copyWith(color: pal.ink2)),
          ]),
        ),

        _Section('Hiển thị'),
        AppCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Cỡ chữ', style: context.tt.titleMedium),
            const SizedBox(height: 8),
            ChoiceButtons<int>(
              items: [for (var i = 0; i < AppConfig.fontScaleLabels.length; i++) (i, AppConfig.fontScaleLabels[i])],
              value: p.fontScaleIndex,
              onChanged: app.setFontScale,
            ),
            const SizedBox(height: 8),
            Text('Xem trước: Could you say that again, please?', style: context.tt.bodyLarge),
            const SizedBox(height: 16),
            Text('Giao diện', style: context.tt.titleMedium),
            const SizedBox(height: 8),
            ChoiceButtons<String>(
              items: const [('system', 'Theo máy'), ('light', 'Sáng'), ('dark', 'Tối')],
              value: p.theme,
              onChanged: app.setTheme,
            ),
          ]),
        ),

        _Section('Âm thanh'),
        AppCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('Giọng đọc mẫu', style: context.tt.titleMedium),
            const SizedBox(height: 8),
            ChoiceButtons<String>(
              items: const [('female', 'Giọng nữ'), ('male', 'Giọng nam')],
              value: p.voiceGender,
              onChanged: (g) async {
                final ok = await app.setVoiceGender(g);
                await app.say('Hello, nice to meet you.');
                if (!ok && context.mounted) {
                  showInfo(
                    context,
                    'Điện thoại chưa có ${g == 'male' ? 'giọng nam' : 'giọng nữ'} tiếng Anh. '
                    'Bạn có thể tải thêm trong Cài đặt > Chuyển văn bản thành giọng nói (Android) '
                    'hoặc Trợ năng > Nội dung được đọc > Giọng nói (iPhone).',
                  );
                }
              },
            ),
            const SizedBox(height: 6),
            Text(
              app.speech.recordedCount(p.voiceGender) > 0
                  ? app.speech.recordedSourceText(p.voiceGender) +
                      (app.speech.voiceName != null ? ' Câu chưa có file dùng giọng máy ${app.speech.voiceName}.' : '')
                  : app.speech.voiceName != null
                      ? 'Đang dùng giọng máy: ${app.speech.voiceName}'
                      : 'Đang dùng giọng máy của điện thoại.',
              style: context.tt.bodySmall!.copyWith(color: pal.ink2),
            ),
            const SizedBox(height: 6),
            Text('Mẹo: giọng chất lượng cao ("Nâng cao", "Premium", "Natural") nghe tự nhiên hơn — tải trong cài đặt giọng nói của máy, ứng dụng sẽ tự chọn.',
                style: context.tt.bodySmall!.copyWith(color: pal.ink2)),
            const SizedBox(height: 16),
            Text('Tốc độ giọng đọc mặc định', style: context.tt.titleMedium),
            const SizedBox(height: 8),
            ChoiceButtons<double>(
              items: const [(0.7, '0.7x'), (0.85, '0.85x'), (1.0, '1x')],
              value: p.voiceRate,
              onChanged: (r) {
                app.setVoiceRate(r);
                app.say('Nice to meet you.');
              },
            ),
            const SizedBox(height: 8),
            Text('Nút "Nghe chậm" luôn đọc ở tốc độ ${AppConfig.slowVoiceRate}x.',
                style: context.tt.bodySmall!.copyWith(color: pal.ink2)),
          ]),
        ),

        _Section('Dữ liệu'),
        SecondaryButton(
          label: 'Xoá tiến độ và bắt đầu lại',
          icon: Icons.delete_outline,
          onPressed: () => _confirmReset(context, app),
        ),
        const SizedBox(height: 20),
        Center(
          child: Text('${AppConfig.appName} · Nội dung: ${app.content.units.length} chủ đề, '
              '${app.content.vocab.length} từ, ${app.content.phraseCount} mẫu câu',
              textAlign: TextAlign.center, style: context.tt.bodySmall!.copyWith(color: pal.ink2)),
        ),
      ]),
    );
  }

  Future<void> _confirmReset(BuildContext context, AppState app) async {
    final yes = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Xoá toàn bộ tiến độ?'),
        content: const Text('Bài đã học, lịch ôn tập, chuỗi ngày học và cài đặt sẽ bị xoá. Không thể hoàn tác.'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Giữ lại')),
          TextButton(
            onPressed: () => Navigator.pop(ctx, true),
            style: TextButton.styleFrom(foregroundColor: BrandColors.wrong),
            child: const Text('Xoá'),
          ),
        ],
      ),
    );
    if (yes == true) await app.resetAll();
  }
}

class _Section extends StatelessWidget {
  const _Section(this.title);
  final String title;
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.fromLTRB(4, 24, 4, 10),
        child: Text(title, style: context.tt.titleLarge),
      );
}

class _Stat extends StatelessWidget {
  const _Stat({required this.value, required this.label});
  final String value, label;
  @override
  Widget build(BuildContext context) => AppCard(
        padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 8),
        child: Column(children: [
          Text(value, style: context.tt.headlineSmall!.copyWith(color: context.pal.link)),
          Text(label, textAlign: TextAlign.center, style: context.tt.bodySmall),
        ]),
      );
}
