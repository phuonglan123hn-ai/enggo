import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';

import '../state/app_state.dart';
import '../theme/app_colors.dart';

/// Nút hành động chính: nhãn chữ rõ ràng kèm biểu tượng, cao 56 dp.
class PrimaryButton extends StatelessWidget {
  const PrimaryButton({super.key, required this.label, this.icon = Icons.arrow_forward, this.onPressed});
  final String label;
  final IconData? icon;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) => FilledButton(
        onPressed: onPressed,
        child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
          Flexible(child: Text(label, textAlign: TextAlign.center)),
          if (icon != null) ...[const SizedBox(width: 10), Icon(icon, size: 22)],
        ]),
      );
}

class SecondaryButton extends StatelessWidget {
  const SecondaryButton({super.key, required this.label, this.icon, this.onPressed});
  final String label;
  final IconData? icon;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) => OutlinedButton(
        style: OutlinedButton.styleFrom(minimumSize: const Size.fromHeight(56), foregroundColor: context.cs.onSurface),
        onPressed: onPressed,
        child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
          if (icon != null) ...[Icon(icon, size: 22), const SizedBox(width: 10)],
          Flexible(child: Text(label, textAlign: TextAlign.center)),
        ]),
      );
}

/// Vùng nút cố định ở cuối màn hình.
class BottomActions extends StatelessWidget {
  const BottomActions({super.key, required this.children});
  final List<Widget> children;

  @override
  Widget build(BuildContext context) => DecoratedBox(
        decoration: BoxDecoration(
          color: context.cs.surface,
          border: Border(top: BorderSide(color: context.pal.line)),
        ),
        child: SafeArea(
          top: false,
          child: Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 12),
            child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              for (var i = 0; i < children.length; i++) ...[if (i > 0) const SizedBox(height: 10), children[i]],
            ]),
          ),
        ),
      );
}

class AppCard extends StatelessWidget {
  const AppCard({super.key, required this.child, this.padding = const EdgeInsets.all(18), this.onTap});
  final Widget child;
  final EdgeInsetsGeometry padding;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final box = Ink(
      decoration: BoxDecoration(
        color: context.cs.surface,
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: context.pal.line),
      ),
      child: Padding(padding: padding, child: child),
    );
    return Material(
      type: MaterialType.transparency,
      child: onTap == null ? box : InkWell(borderRadius: BorderRadius.circular(18), onTap: onTap, child: box),
    );
  }
}

/// Nhãn nhỏ phía trên tiêu đề bước.
class StepLabel extends StatelessWidget {
  const StepLabel(this.text, {super.key});
  final String text;
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(bottom: 6),
        child: Text(text, style: context.tt.labelMedium!.copyWith(color: context.pal.teal, fontWeight: FontWeight.w700)),
      );
}

class LevelTag extends StatelessWidget {
  const LevelTag(this.level, {super.key});
  final String level;
  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
        decoration: BoxDecoration(
          color: context.pal.teal.withValues(alpha: 0.14),
          borderRadius: BorderRadius.circular(99),
        ),
        child: Text(level, style: context.tt.labelMedium!.copyWith(color: context.pal.teal, fontWeight: FontWeight.w700)),
      );
}

/// Ô vuông bo góc chứa biểu tượng chủ đề.
class IconTile extends StatelessWidget {
  const IconTile(this.icon, {super.key, this.color, this.size = 48});
  final IconData icon;
  final Color? color;
  final double size;
  @override
  Widget build(BuildContext context) => Container(
        width: size,
        height: size,
        decoration: BoxDecoration(
          color: context.cs.primary.withValues(alpha: 0.10),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Icon(icon, color: color ?? context.pal.link, size: size * 0.52),
      );
}

const unitIcons = <String, IconData>{
  'handshake': Icons.handshake_outlined,
  'phone': Icons.call_outlined,
  'restaurant': Icons.restaurant_outlined,
  'health': Icons.monitor_heart_outlined,
  'meeting': Icons.groups_outlined,
  'email': Icons.mail_outline,
  'chart': Icons.bar_chart_outlined,
  'partners': Icons.business_center_outlined,
  'flight': Icons.flight_outlined,
  'hotel': Icons.hotel_outlined,
  'map': Icons.place_outlined,
  'work': Icons.work_outline,
  'school': Icons.school_outlined,
  'home': Icons.home_outlined,
};
IconData unitIcon(String key) => unitIcons[key] ?? Icons.menu_book_outlined;

enum OptionMark { none, correct, wrong }

/// Một phương án lựa chọn. Đúng/sai luôn có biểu tượng ✓/✗, không chỉ dựa vào màu.
class OptionTile extends StatelessWidget {
  const OptionTile({
    super.key,
    required this.title,
    this.subtitle,
    this.leading,
    this.selected = false,
    this.mark = OptionMark.none,
    this.onTap,
    this.muted = false,
  });
  final String title;
  final String? subtitle;
  final IconData? leading;
  final bool selected, muted;
  final OptionMark mark;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final pal = context.pal, cs = context.cs;
    final (border, bg) = switch (mark) {
      OptionMark.correct => (BrandColors.correct, pal.okBg),
      OptionMark.wrong => (BrandColors.wrong, pal.badBg),
      OptionMark.none => selected
          ? (cs.primary, Color.alphaBlend(cs.primary.withValues(alpha: 0.08), cs.surface))
          : (pal.line, cs.surface),
    };
    return Semantics(
      selected: selected,
      button: true,
      label: mark == OptionMark.correct
          ? 'Đáp án đúng'
          : mark == OptionMark.wrong
              ? 'Lựa chọn chưa đúng'
              : null,
      child: Material(
        color: bg,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(14),
          side: BorderSide(color: border, width: selected || mark != OptionMark.none ? 2 : 1.5),
        ),
        child: InkWell(
          borderRadius: BorderRadius.circular(14),
          onTap: onTap,
          child: ConstrainedBox(
            constraints: const BoxConstraints(minHeight: 64),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              child: Row(children: [
                if (leading != null) ...[IconTile(leading!, size: 44), const SizedBox(width: 14)],
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text(title,
                        style: context.tt.bodyLarge!.copyWith(
                          fontWeight: subtitle != null ? FontWeight.w600 : FontWeight.w500,
                          color: muted ? pal.ink2 : null,
                        )),
                    if (subtitle != null) Text(subtitle!, style: context.tt.bodySmall!.copyWith(color: pal.ink2)),
                  ]),
                ),
                if (mark != OptionMark.none) MarkBadge(correct: mark == OptionMark.correct),
                if (mark == OptionMark.none && selected && leading != null) const MarkBadge(correct: true),
              ]),
            ),
          ),
        ),
      ),
    );
  }
}

class MarkBadge extends StatelessWidget {
  const MarkBadge({super.key, required this.correct});
  final bool correct;
  @override
  Widget build(BuildContext context) => Container(
        width: 30,
        height: 30,
        alignment: Alignment.center,
        decoration: BoxDecoration(color: correct ? BrandColors.correct : BrandColors.wrong, shape: BoxShape.circle),
        child: Text(correct ? '✓' : '✗',
            style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 16, height: 1)),
      );
}

/// Khung phản hồi sau khi kiểm tra đáp án.
class FeedbackPanel extends StatelessWidget {
  const FeedbackPanel({super.key, required this.correct, this.answer, this.explain});
  final bool correct;
  final String? answer, explain;

  @override
  Widget build(BuildContext context) {
    final pal = context.pal;
    return Semantics(
      liveRegion: true,
      child: Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(
          color: correct ? pal.okBg : pal.badBg,
          borderRadius: BorderRadius.circular(14),
          border: Border.all(color: correct ? BrandColors.correct : BrandColors.wrong, width: 1.5),
        ),
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          MarkBadge(correct: correct),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(correct ? 'Chính xác' : 'Chưa đúng',
                  style: context.tt.titleMedium!.copyWith(color: correct ? pal.okText : pal.badText)),
              if (!correct && answer != null)
                Text.rich(TextSpan(children: [
                  const TextSpan(text: 'Đáp án: '),
                  TextSpan(text: answer, style: const TextStyle(fontWeight: FontWeight.w700)),
                ])),
              if (explain != null && explain!.isNotEmpty)
                Padding(
                  padding: const EdgeInsets.only(top: 2),
                  child: Text(explain!, style: context.tt.bodyMedium!.copyWith(color: pal.ink2)),
                ),
            ]),
          ),
        ]),
      ),
    );
  }
}

/// Hai nút nghe: tốc độ mặc định (0.85x) và chậm (0.6x). Nghe lại không giới hạn.
class AudioButtons extends StatelessWidget {
  const AudioButtons(this.text, {super.key, this.label = 'Nghe'});
  final String text, label;

  @override
  Widget build(BuildContext context) {
    final app = context.read<AppState>();
    return Wrap(spacing: 10, runSpacing: 10, children: [
      OutlinedButton.icon(
        onPressed: () => app.say(text),
        icon: const Icon(Icons.volume_up_outlined),
        label: Text(label),
      ),
      OutlinedButton.icon(
        onPressed: () => app.say(text, slow: true),
        icon: const Icon(Icons.slow_motion_video_outlined),
        label: const Text('Nghe chậm 0.6x'),
      ),
    ]);
  }
}

class SpeakIconButton extends StatelessWidget {
  const SpeakIconButton(this.text, {super.key});
  final String text;
  @override
  Widget build(BuildContext context) => IconButton(
        tooltip: 'Nghe câu này',
        color: context.pal.link,
        onPressed: () => context.read<AppState>().say(text),
        icon: const Icon(Icons.volume_up_outlined),
      );
}

/// Nhóm lựa chọn dạng nút (cài đặt), mỗi nút cao 56 dp.
class ChoiceButtons<T> extends StatelessWidget {
  const ChoiceButtons({super.key, required this.items, required this.value, required this.onChanged});
  final List<(T, String)> items;
  final T value;
  final ValueChanged<T> onChanged;

  @override
  Widget build(BuildContext context) {
    final pal = context.pal, cs = context.cs;
    return Wrap(spacing: 8, runSpacing: 8, children: [
      for (final (v, label) in items)
        Semantics(
          selected: v == value,
          button: true,
          child: Material(
            color: v == value ? cs.primary : pal.surface2,
            borderRadius: BorderRadius.circular(12),
            child: InkWell(
              borderRadius: BorderRadius.circular(12),
              onTap: () => onChanged(v),
              child: ConstrainedBox(
                constraints: const BoxConstraints(minHeight: 56, minWidth: 72),
                child: Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 16),
                  child: Center(
                    widthFactor: 1,
                    child: Text(label,
                        style: context.tt.labelLarge!.copyWith(color: v == value ? cs.onPrimary : cs.onSurface)),
                  ),
                ),
              ),
            ),
          ),
        ),
    ]);
  }
}

Future<void> copyToClipboard(BuildContext context, String text) async {
  await Clipboard.setData(ClipboardData(text: text));
  if (context.mounted) {
    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(const SnackBar(content: Text('Đã sao chép vào bộ nhớ tạm.')));
  }
}

void showInfo(BuildContext context, String message) {
  ScaffoldMessenger.of(context)
    ..hideCurrentSnackBar()
    ..showSnackBar(SnackBar(content: Text(message)));
}
