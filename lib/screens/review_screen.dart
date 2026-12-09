import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../state/app_state.dart';
import '../theme/app_colors.dart';
import '../widgets/common.dart';
import '../widgets/illustrations.dart';
import 'phrases_screen.dart';

/// Ôn tập: thẻ từ vựng theo lịch giãn cách (Leitner) và lối vào Mẫu câu công việc.
class ReviewScreen extends StatelessWidget {
  const ReviewScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final pal = context.pal;
    final due = app.dueWordIds;
    final learned = app.learnedWordIds;

    return Scaffold(
      appBar: AppBar(title: const Text('Ôn tập')),
      body: ListView(padding: const EdgeInsets.fromLTRB(16, 4, 16, 24), children: [
        AppCard(
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Text('Thẻ từ vựng', style: context.tt.titleLarge),
            const SizedBox(height: 6),
            Text(
              learned.isEmpty
                  ? 'Từ mới trong mỗi bài học sẽ được đưa vào đây để ôn theo lịch: 1, 2, 4, 7, 14, 30 ngày…'
                  : due.isNotEmpty
                      ? 'Hôm nay có ${due.length} từ đến hạn ôn. Mất khoảng ${(due.length * 10 / 60).ceil()} phút.'
                      : 'Bạn đã ôn hết từ đến hạn. Có thể ôn thêm nếu muốn.',
              style: context.tt.bodyMedium!.copyWith(color: pal.ink2),
            ),
            const SizedBox(height: 6),
            Text('Đã học ${learned.length} từ', style: context.tt.bodySmall!.copyWith(color: pal.ink2)),
            const SizedBox(height: 14),
            if (due.isNotEmpty)
              PrimaryButton(label: 'Ôn ${due.length} từ', onPressed: () => _open(context, due))
            else if (learned.isNotEmpty)
              SecondaryButton(
                label: 'Ôn thêm ${app.extraReviewIds().length} từ',
                icon: Icons.replay,
                onPressed: () => _open(context, app.extraReviewIds()),
              ),
          ]),
        ),
        const SizedBox(height: 12),
        AppCard(
          onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const PhrasesScreen())),
          child: Row(children: [
            const IconTile(Icons.business_center_outlined),
            const SizedBox(width: 14),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('Mẫu câu công việc', style: context.tt.titleMedium),
                Text('${app.content.phraseCount} mẫu câu · ${app.content.templates.length} mẫu email',
                    style: context.tt.bodySmall!.copyWith(color: pal.ink2)),
              ]),
            ),
            Icon(Icons.chevron_right, color: pal.ink2),
          ]),
        ),
      ]),
    );
  }

  void _open(BuildContext context, List<String> ids) =>
      Navigator.of(context).push(MaterialPageRoute(builder: (_) => FlashcardSession(wordIds: ids)));
}

/// Một phiên ôn thẻ: xem từ → lật xem nghĩa → tự đánh giá "Đã nhớ" / "Chưa nhớ".
class FlashcardSession extends StatefulWidget {
  const FlashcardSession({super.key, required this.wordIds});
  final List<String> wordIds;
  @override
  State<FlashcardSession> createState() => _FlashcardSessionState();
}

class _FlashcardSessionState extends State<FlashcardSession> {
  late final AppState app = context.read<AppState>();
  late final List<String> _queue = List.of(widget.wordIds);
  final Stopwatch _watch = Stopwatch()..start();
  int _i = 0;
  bool _revealed = false;
  int _remembered = 0;
  bool _finished = false;

  void _tick() {
    app.addStudySeconds(_watch.elapsed.inSeconds);
    _watch
      ..reset()
      ..start();
  }

  Future<void> _answer(bool remembered) async {
    _tick();
    app.answerCard(_queue[_i], remembered: remembered);
    if (remembered) _remembered++;
    if (_i < _queue.length - 1) {
      setState(() {
        _i++;
        _revealed = false;
      });
    } else {
      await app.finishReviewSession();
      if (mounted) setState(() => _finished = true);
    }
  }

  @override
  void dispose() {
    app.speech.stop();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (_finished) return _done();
    final w = app.content.vocab[_queue[_i]]!;
    final pal = context.pal;
    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          tooltip: 'Dừng ôn tập',
          icon: const Icon(Icons.close),
          onPressed: () {
            if (_i > 0) app.finishReviewSession();
            Navigator.of(context).pop();
          },
        ),
        title: Text('Thẻ ${_i + 1}/${_queue.length}'),
      ),
      body: Column(children: [
        LinearProgressIndicator(value: (_i + 1) / _queue.length, minHeight: 6),
        Expanded(
          child: ListView(padding: const EdgeInsets.all(16), children: [
            AppCard(
              padding: const EdgeInsets.all(22),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(w.word, style: context.tt.headlineMedium),
                Text(w.ipa, style: context.tt.bodyMedium!.copyWith(color: pal.ink2)),
                const SizedBox(height: 14),
                AudioButtons(w.word),
                AnimatedSize(
                  duration: const Duration(milliseconds: 200),
                  child: !_revealed
                      ? const SizedBox(width: double.infinity)
                      : Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          const Divider(height: 32),
                          Text(w.meaning, style: context.tt.titleLarge!.copyWith(color: pal.teal)),
                          if (w.example.isNotEmpty) ...[
                            const SizedBox(height: 10),
                            Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                              Expanded(child: Text(w.example, style: context.tt.bodyLarge)),
                              SpeakIconButton(w.example),
                            ]),
                            Text(w.exampleVi, style: context.tt.bodyMedium!.copyWith(color: pal.ink2)),
                          ],
                        ]),
                ),
              ]),
            ),
            const SizedBox(height: 12),
            if (!_revealed)
              Text('Hãy thử nhớ nghĩa của từ trước khi xem.',
                  textAlign: TextAlign.center, style: context.tt.bodyMedium!.copyWith(color: pal.ink2)),
          ]),
        ),
        BottomActions(
          children: !_revealed
              ? [PrimaryButton(label: 'Xem nghĩa', icon: Icons.visibility_outlined, onPressed: () => setState(() => _revealed = true))]
              : [
                  Row(children: [
                    Expanded(
                      child: SecondaryButton(label: 'Chưa nhớ', icon: Icons.replay, onPressed: () => _answer(false)),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: FilledButton.icon(
                        onPressed: () => _answer(true),
                        icon: const Icon(Icons.check),
                        label: const Text('Đã nhớ'),
                      ),
                    ),
                  ]),
                ],
        ),
      ]),
    );
  }

  Widget _done() => Scaffold(
        body: SafeArea(
          child: Column(children: [
            Expanded(
              child: ListView(padding: const EdgeInsets.fromLTRB(20, 48, 20, 20), children: [
                const Center(child: CompletionEmblem(size: 96)),
                const SizedBox(height: 22),
                Text('Đã ôn xong', textAlign: TextAlign.center, style: context.tt.headlineSmall),
                const SizedBox(height: 8),
                Text(
                  'Bạn nhớ $_remembered/${_queue.length} từ. Những từ chưa nhớ sẽ quay lại vào ngày mai.',
                  textAlign: TextAlign.center,
                  style: context.tt.bodyLarge!.copyWith(color: context.pal.ink2),
                ),
              ]),
            ),
            BottomActions(children: [PrimaryButton(label: 'Xong', onPressed: () => Navigator.of(context).pop())]),
          ]),
        ),
      );
}
