import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../app_config.dart';
import '../models/progress.dart';
import '../state/app_state.dart';
import '../theme/app_colors.dart';
import '../widgets/common.dart';
import '../widgets/illustrations.dart';
import 'placement_screen.dart';

const levelDescriptions = {
  'A1': 'Bắt đầu từ nền tảng: câu ngắn, từ vựng thông dụng, nghe chậm và rõ.',
  'A2': 'Bạn đã có nền tảng. Ta sẽ luyện các tình huống quen thuộc ở nơi làm việc và cuộc sống.',
  'B1': 'Bạn giao tiếp được cơ bản. Lộ trình tập trung vào diễn đạt tự nhiên và chuyên nghiệp hơn.',
};

/// Luồng làm quen: chào mừng → mục tiêu → thời gian mỗi ngày → giờ nhắc → kiểm tra trình độ → kết quả.
class OnboardingFlow extends StatefulWidget {
  const OnboardingFlow({super.key});
  @override
  State<OnboardingFlow> createState() => _OnboardingFlowState();
}

class _OnboardingFlowState extends State<OnboardingFlow> {
  int _page = 0;
  LearningGoal? _goal;
  int _minutes = 10;
  ReminderSlot _reminder = ReminderSlot.evening;
  String _level = 'A1';
  bool _tested = false;

  void _go(int p) => setState(() => _page = p);

  @override
  Widget build(BuildContext context) {
    if (_page == 5) {
      return PlacementScreen(
        onCancel: () => _go(4),
        onDone: (lv) => setState(() {
          _level = lv;
          _tested = true;
          _page = 6;
        }),
      );
    }
    return PopScope(
      canPop: _page == 0,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop && _page > 0) _go(_page == 6 ? 4 : _page - 1);
      },
      child: Scaffold(
        appBar: _page == 0
            ? null
            : AppBar(
                leading: IconButton(
                  tooltip: 'Quay lại',
                  icon: const Icon(Icons.arrow_back),
                  onPressed: () => _go(_page == 6 ? 4 : _page - 1),
                ),
                title: _page <= 4 ? Text('Bước $_page/4') : null,
              ),
        body: SafeArea(
          top: _page == 0,
          bottom: false,
          child: AnimatedSwitcher(
            duration: const Duration(milliseconds: 220),
            child: KeyedSubtree(key: ValueKey(_page), child: _body()),
          ),
        ),
      ),
    );
  }

  Widget _body() => switch (_page) {
        0 => _welcome(),
        1 => _goalPage(),
        2 => _minutesPage(),
        3 => _reminderPage(),
        4 => _testIntro(),
        _ => _result(),
      };

  Widget _layout({required String title, String? subtitle, required List<Widget> children, required Widget action}) {
    return Column(children: [
      Expanded(
        child: ListView(padding: const EdgeInsets.fromLTRB(16, 8, 16, 16), children: [
          Text(title, style: context.tt.headlineSmall),
          if (subtitle != null) ...[
            const SizedBox(height: 6),
            Text(subtitle, style: context.tt.bodyMedium!.copyWith(color: context.pal.ink2)),
          ],
          const SizedBox(height: 18),
          ...children,
        ]),
      ),
      BottomActions(children: [action]),
    ]);
  }

  Widget _welcome() => Column(children: [
        Expanded(
          child: ListView(padding: const EdgeInsets.all(20), children: [
            const SizedBox(height: 12),
            const AspectRatio(aspectRatio: 360 / 230, child: DeskIllustration()),
            const SizedBox(height: 24),
            Text('Chào mừng đến với ${AppConfig.appName}', style: context.tt.headlineMedium),
            const SizedBox(height: 10),
            Text(
              'Học lại tiếng Anh theo nhịp của bạn: mỗi ngày 5–15 phút, nội dung thiết thực cho công việc, '
              'cuộc sống và du lịch. Không giới hạn thời gian, không trừ điểm.',
              style: context.tt.bodyLarge!.copyWith(color: context.pal.ink2),
            ),
          ]),
        ),
        BottomActions(children: [PrimaryButton(label: 'Bắt đầu', onPressed: () => _go(1))]),
      ]);

  Widget _goalPage() => _layout(
        title: 'Bạn học tiếng Anh để làm gì?',
        subtitle: 'Lộ trình sẽ ưu tiên chủ đề phù hợp. Bạn có thể đổi lại trong Hồ sơ.',
        children: [
          for (final (g, icon) in const [
            (LearningGoal.daily, Icons.chat_bubble_outline),
            (LearningGoal.work, Icons.work_outline),
            (LearningGoal.travel, Icons.flight_outlined),
            (LearningGoal.kids, Icons.family_restroom_outlined),
          ]) ...[
            OptionTile(
              title: g.label,
              subtitle: g.hint,
              leading: icon,
              selected: _goal == g,
              onTap: () => setState(() => _goal = g),
            ),
            const SizedBox(height: 10),
          ],
        ],
        action: PrimaryButton(label: 'Tiếp tục', onPressed: _goal == null ? null : () => _go(2)),
      );

  Widget _minutesPage() => _layout(
        title: 'Mỗi ngày bạn dành bao nhiêu phút?',
        subtitle: 'Đều đặn quan trọng hơn học nhiều. Mỗi bài học dài 5–10 phút.',
        children: [
          for (final (m, hint) in const [
            (5, 'Nhẹ nhàng — khoảng một bài ngắn'),
            (10, 'Vừa phải — một bài học và ôn từ'),
            (15, 'Chăm chỉ — hai bài hoặc học kỹ hơn'),
          ]) ...[
            OptionTile(
              title: '$m phút mỗi ngày',
              subtitle: hint,
              leading: Icons.schedule_outlined,
              selected: _minutes == m,
              onTap: () => setState(() => _minutes = m),
            ),
            const SizedBox(height: 10),
          ],
        ],
        action: PrimaryButton(label: 'Tiếp tục', onPressed: () => _go(3)),
      );

  Widget _reminderPage() => _layout(
        title: 'Bạn muốn được nhắc học lúc nào?',
        subtitle: 'Một lời nhắc nhẹ mỗi ngày. Có thể đổi hoặc tắt bất cứ lúc nào.',
        children: [
          for (final (s, icon) in const [
            (ReminderSlot.morning, Icons.wb_twilight_outlined),
            (ReminderSlot.noon, Icons.wb_sunny_outlined),
            (ReminderSlot.evening, Icons.nights_stay_outlined),
            (ReminderSlot.off, Icons.notifications_off_outlined),
          ]) ...[
            OptionTile(
              title: s.label,
              subtitle: s == ReminderSlot.off ? 'Tôi sẽ tự mở ứng dụng' : 'Khoảng ${s.timeText}',
              leading: icon,
              selected: _reminder == s,
              onTap: () => setState(() => _reminder = s),
            ),
            const SizedBox(height: 10),
          ],
        ],
        action: PrimaryButton(label: 'Tiếp tục', onPressed: () => _go(4)),
      );

  Widget _testIntro() {
    final app = context.read<AppState>();
    return _layout(
      title: 'Kiểm tra trình độ nhanh',
      subtitle: app.content.placementIntro,
      children: [
        AppCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            for (final t in [
              '${app.content.placement.length} câu trắc nghiệm, khoảng 3–4 phút',
              'Không tính giờ, không có câu bẫy',
              'Chưa biết thì chọn "Tôi chưa biết" — hoàn toàn bình thường',
            ])
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 4),
                child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Icon(Icons.check_circle_outline, color: context.pal.teal),
                  const SizedBox(width: 10),
                  Expanded(child: Text(t, style: context.tt.bodyMedium)),
                ]),
              ),
          ]),
        ),
        const SizedBox(height: 12),
        TextButton(
          onPressed: () => setState(() {
            _level = 'A1';
            _tested = false;
            _page = 6;
          }),
          child: const Text('Bỏ qua, tôi muốn bắt đầu từ đầu (A1)'),
        ),
      ],
      action: PrimaryButton(label: 'Làm bài kiểm tra', onPressed: () => _go(5)),
    );
  }

  Widget _result() {
    final app = context.read<AppState>();
    final firstIds = app.recommendedLessonIdsFor(_goal ?? LearningGoal.daily, _level).take(3);
    return _layout(
      title: _tested ? 'Trình độ gợi ý của bạn' : 'Bạn sẽ bắt đầu từ nền tảng',
      children: [
        Row(children: [
          Container(
            width: 72,
            height: 72,
            alignment: Alignment.center,
            decoration: BoxDecoration(color: context.pal.band, borderRadius: BorderRadius.circular(18)),
            child: Text(_level, style: context.tt.headlineSmall!.copyWith(color: Colors.white)),
          ),
          const SizedBox(width: 16),
          Expanded(child: Text(levelDescriptions[_level]!, style: context.tt.bodyLarge)),
        ]),
        const SizedBox(height: 22),
        Text('Những bài đầu tiên dành cho bạn', style: context.tt.titleMedium),
        const SizedBox(height: 10),
        for (final id in firstIds) ...[
          AppCard(
            padding: const EdgeInsets.all(14),
            child: Row(children: [
              IconTile(unitIcon(app.content.lessons[id]!.unit.icon), size: 44),
              const SizedBox(width: 12),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(app.content.lessons[id]!.lesson.title, style: context.tt.bodyLarge!.copyWith(fontWeight: FontWeight.w600)),
                  Text(app.content.lessons[id]!.unit.title, style: context.tt.bodySmall!.copyWith(color: context.pal.ink2)),
                ]),
              ),
            ]),
          ),
          const SizedBox(height: 8),
        ],
        const SizedBox(height: 6),
        Text('Bạn có thể làm lại bài kiểm tra hoặc tự chọn trình độ trong Hồ sơ.',
            style: context.tt.bodySmall!.copyWith(color: context.pal.ink2)),
      ],
      action: PrimaryButton(
        label: 'Vào trang chủ',
        onPressed: () => app.completeOnboarding(
          goal: _goal ?? LearningGoal.daily,
          minutes: _minutes,
          reminder: _reminder,
          level: _level,
          tested: _tested,
        ),
      ),
    );
  }
}
