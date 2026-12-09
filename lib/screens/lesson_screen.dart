import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../models/content.dart';
import '../models/progress.dart';
import '../services/shuffle.dart';
import '../services/speech_service.dart';
import '../state/app_state.dart';
import '../theme/app_colors.dart';
import '../widgets/common.dart';
import 'lesson_complete_screen.dart';

/// Màn hình học một bài. Không giới hạn thời gian, không trừ "mạng".
/// Thoát giữa chừng sẽ lưu đúng vị trí (bước và từ đang xem) để học tiếp.
class LessonScreen extends StatefulWidget {
  const LessonScreen({super.key, required this.lessonId});
  final String lessonId;
  @override
  State<LessonScreen> createState() => _LessonScreenState();
}

class _LessonScreenState extends State<LessonScreen> {
  late final AppState app = context.read<AppState>();
  late final LessonRef ref = app.content.lessons[widget.lessonId]!;
  late final List<LessonStep> steps = ref.lesson.steps;
  late LessonPos pos;
  final Stopwatch _watch = Stopwatch()..start();
  bool _finishing = false;

  // Trạng thái của bước hiện tại
  int? _picked; // chỉ số gốc của phương án đã chọn
  bool _checked = false;
  List<int> _orderPicked = []; // chỉ số các từ đã chọn (bài sắp xếp)
  bool _showVi = false;

  @override
  void initState() {
    super.initState();
    final saved = app.posOf(widget.lessonId);
    pos = saved == null
        ? LessonPos()
        : LessonPos(step: saved.step, sub: saved.sub, correct: saved.correct, answered: saved.answered, secs: saved.secs);
    if (pos.step >= steps.length) pos.step = steps.length - 1;
  }

  @override
  void dispose() {
    app.speech.stop();
    super.dispose();
  }

  LessonStep get step => steps[pos.step];

  void _tick() {
    final s = _watch.elapsed.inSeconds;
    _watch
      ..reset()
      ..start();
    app.addStudySeconds(s);
    pos.secs += s.clamp(0, 120);
  }

  Future<void> _saveAndLeave() async {
    if (_finishing) return;
    _tick();
    await app.saveLessonPos(widget.lessonId, pos);
  }

  Future<void> _next() async {
    _tick();
    app.speech.stop();
    final s = step;
    if (s is VocabStep && pos.sub < s.wordIds.length - 1) {
      setState(() => pos.sub++);
      await app.saveLessonPos(widget.lessonId, pos);
      return;
    }
    if (pos.step >= steps.length - 1) {
      _finishing = true;
      final result = LessonPos(correct: pos.correct, answered: pos.answered, secs: pos.secs);
      final added = await app.completeLesson(widget.lessonId, result);
      if (!mounted) return;
      Navigator.of(context).pushReplacement(MaterialPageRoute(
        builder: (_) => LessonCompleteScreen(lessonId: widget.lessonId, result: result, newWords: added),
      ));
      return;
    }
    setState(() {
      pos.step++;
      pos.sub = 0;
      _picked = null;
      _checked = false;
      _orderPicked = [];
      _showVi = false;
    });
    await app.saveLessonPos(widget.lessonId, pos);
  }

  void _check(bool correct) {
    setState(() {
      _checked = true;
      pos.answered++;
      if (correct) pos.correct++;
    });
  }

  @override
  Widget build(BuildContext context) {
    final total = steps.length;
    return PopScope(
      onPopInvokedWithResult: (didPop, _) {
        if (didPop) _saveAndLeave();
      },
      child: Scaffold(
        appBar: AppBar(
          leading: IconButton(
            tooltip: 'Tạm dừng và lưu',
            icon: const Icon(Icons.close),
            onPressed: () {
              showInfo(context, 'Đã lưu. Lần sau bạn sẽ học tiếp đúng chỗ này.');
              Navigator.of(context).maybePop();
            },
          ),
          title: Text(ref.lesson.title, overflow: TextOverflow.ellipsis),
        ),
        body: Column(children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 4),
            child: Row(children: [
              Expanded(
                child: ClipRRect(
                  borderRadius: BorderRadius.circular(99),
                  child: LinearProgressIndicator(value: (pos.step + 1) / total, minHeight: 8),
                ),
              ),
              const SizedBox(width: 12),
              Text('${pos.step + 1}/$total', style: context.tt.labelLarge),
            ]),
          ),
          Expanded(
            child: AnimatedSwitcher(
              duration: const Duration(milliseconds: 200),
              child: ListView(
                key: ValueKey('${pos.step}-${pos.sub}'),
                padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
                children: _stepBody(),
              ),
            ),
          ),
          BottomActions(children: [_primaryAction()]),
        ]),
      ),
    );
  }

  // ---------------- Nút chính (mỗi màn hình chỉ một hành động chính) ----------------
  Widget _primaryAction() {
    final s = step;
    final last = pos.step == steps.length - 1;
    final continueLabel = last ? 'Hoàn thành bài học' : 'Tiếp tục';
    switch (s) {
      case VocabStep(:final wordIds):
        return PrimaryButton(
          label: pos.sub < wordIds.length - 1 ? 'Từ tiếp theo' : continueLabel,
          onPressed: _next,
        );
      case OptionsStep(:final answer):
        if (!_checked) {
          return PrimaryButton(
            label: 'Kiểm tra',
            icon: Icons.check,
            onPressed: _picked == null ? null : () => _check(_picked == answer),
          );
        }
        return PrimaryButton(label: continueLabel, onPressed: _next);
      case OrderStep o:
        if (!_checked) {
          return PrimaryButton(
            label: 'Kiểm tra',
            icon: Icons.check,
            onPressed: _orderPicked.length < o.words.length ? null : () => _check(_orderText(o) == _normOrder(o.answer)),
          );
        }
        return PrimaryButton(label: continueLabel, onPressed: _next);
      default:
        return PrimaryButton(label: continueLabel, onPressed: _next);
    }
  }

  List<Widget> _stepBody() => switch (step) {
        VocabStep s => _vocab(s),
        DialogueStep s => _dialogue(s),
        GrammarStep s => _grammar(s),
        ChoiceStep s => _options(s, label: 'Chọn đáp án', prompt: Text(s.question, style: context.tt.titleLarge)),
        FillStep s => _options(s, label: 'Điền vào chỗ trống', prompt: _fillSentence(s)),
        ListenStep s => _options(
            s,
            label: 'Nghe và chọn',
            prompt: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('Bạn nghe thấy câu nào?', style: context.tt.titleLarge),
              const SizedBox(height: 12),
              AudioButtons(s.text, label: 'Nghe câu'),
              if (_checked) ...[
                const SizedBox(height: 12),
                Text('“${s.text}”', style: context.tt.bodyLarge!.copyWith(fontStyle: FontStyle.italic)),
              ],
            ]),
          ),
        OrderStep s => _order(s),
        SpeakStep s => [_SpeakPractice(key: ValueKey('speak-${pos.step}'), step: s)],
      };

  // ---------------- Từ vựng ----------------
  List<Widget> _vocab(VocabStep s) {
    final w = app.content.vocab[s.wordIds[pos.sub]];
    if (w == null) return [const Text('Không tìm thấy từ này trong nội dung.')];
    return [
      StepLabel('Từ mới ${pos.sub + 1}/${s.wordIds.length}'),
      AppCard(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(w.word, style: context.tt.headlineMedium),
                const SizedBox(height: 2),
                Text('${w.ipa}${w.pos.isEmpty ? '' : '  ·  ${w.pos}'}',
                    style: context.tt.bodyMedium!.copyWith(color: context.pal.ink2)),
              ]),
            ),
          ]),
          const SizedBox(height: 10),
          Text(w.meaning, style: context.tt.titleMedium!.copyWith(color: context.pal.teal)),
          const SizedBox(height: 14),
          AudioButtons(w.word),
          if (w.example.isNotEmpty) ...[
            const Divider(height: 32),
            Text('Ví dụ', style: context.tt.labelMedium!.copyWith(color: context.pal.ink2)),
            const SizedBox(height: 4),
            Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Expanded(child: Text(w.example, style: context.tt.bodyLarge)),
              SpeakIconButton(w.example),
            ]),
            Text(w.exampleVi, style: context.tt.bodyMedium!.copyWith(color: context.pal.ink2)),
          ],
        ]),
      ),
    ];
  }

  // ---------------- Hội thoại ----------------
  List<Widget> _dialogue(DialogueStep s) => [
        const StepLabel('Hội thoại mẫu'),
        if (s.title.isNotEmpty) Text(s.title, style: context.tt.titleLarge),
        const SizedBox(height: 12),
        Wrap(spacing: 10, runSpacing: 10, children: [
          FilledButton.tonalIcon(
            onPressed: () => app.sayAll([for (final l in s.lines) l.en]),
            icon: const Icon(Icons.play_arrow),
            label: const Text('Nghe cả đoạn'),
          ),
          OutlinedButton.icon(
            onPressed: () => setState(() => _showVi = !_showVi),
            icon: Icon(_showVi ? Icons.visibility_off_outlined : Icons.translate),
            label: Text(_showVi ? 'Ẩn bản dịch' : 'Hiện bản dịch'),
          ),
        ]),
        const SizedBox(height: 14),
        for (var i = 0; i < s.lines.length; i++) ...[
          _Bubble(line: s.lines[i], right: i.isOdd, showVi: _showVi),
          const SizedBox(height: 10),
        ],
      ];

  // ---------------- Ngữ pháp ----------------
  List<Widget> _grammar(GrammarStep s) => [
        const StepLabel('Ghi nhớ cấu trúc'),
        Text(s.title, style: context.tt.titleLarge),
        const SizedBox(height: 10),
        Text(s.explain, style: context.tt.bodyLarge),
        const SizedBox(height: 16),
        for (final e in s.examples) ...[
          AppCard(
            padding: const EdgeInsets.fromLTRB(16, 10, 6, 10),
            child: Row(children: [
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(e.en, style: context.tt.bodyLarge!.copyWith(fontWeight: FontWeight.w600)),
                  Text(e.vi, style: context.tt.bodyMedium!.copyWith(color: context.pal.ink2)),
                ]),
              ),
              SpeakIconButton(e.en),
            ]),
          ),
          const SizedBox(height: 8),
        ],
      ];

  // ---------------- Trắc nghiệm / điền từ / nghe chọn ----------------
  Widget _fillSentence(FillStep s) {
    final parts = s.sentence.split('___');
    final fill = _picked == null ? '______' : s.options[_picked!];
    return Text.rich(
      TextSpan(children: [
        TextSpan(text: parts.first),
        TextSpan(
          text: fill,
          style: TextStyle(
            fontWeight: FontWeight.w700,
            color: context.pal.link,
            decoration: TextDecoration.underline,
          ),
        ),
        if (parts.length > 1) TextSpan(text: parts.sublist(1).join('___')),
      ]),
      style: context.tt.titleLarge,
    );
  }

  List<Widget> _options(OptionsStep s, {required String label, required Widget prompt}) {
    final order = shuffledOrder(s.options.length, '${widget.lessonId}-${pos.step}');
    return [
      StepLabel(label),
      prompt,
      const SizedBox(height: 18),
      for (final oi in order) ...[
        OptionTile(
          title: s.options[oi],
          selected: _picked == oi,
          mark: !_checked
              ? OptionMark.none
              : oi == s.answer
                  ? OptionMark.correct
                  : oi == _picked
                      ? OptionMark.wrong
                      : OptionMark.none,
          onTap: _checked ? null : () => setState(() => _picked = oi),
        ),
        const SizedBox(height: 10),
      ],
      if (_checked) ...[
        const SizedBox(height: 6),
        FeedbackPanel(correct: _picked == s.answer, answer: s.options[s.answer], explain: s.explain),
      ],
    ];
  }

  // ---------------- Sắp xếp câu ----------------
  String _normOrder(String s) => s.toLowerCase().replaceAll(RegExp(r'[^a-z0-9\s]'), '').replaceAll(RegExp(r'\s+'), ' ').trim();
  String _orderText(OrderStep s) => _normOrder(_orderPicked.map((i) => s.words[i]).join(' '));

  List<Widget> _order(OrderStep s) {
    final words = s.words;
    final order = shuffledOrder(words.length, '${widget.lessonId}-${pos.step}');
    final correct = _checked && _orderText(s) == _normOrder(s.answer);
    return [
      const StepLabel('Sắp xếp thành câu'),
      Text(s.vi, style: context.tt.titleLarge),
      const SizedBox(height: 14),
      Container(
        constraints: const BoxConstraints(minHeight: 120),
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: context.pal.surface2,
          borderRadius: BorderRadius.circular(14),
          border: Border.all(
            color: !_checked ? context.pal.line : (correct ? BrandColors.correct : BrandColors.wrong),
            width: _checked ? 2 : 1,
          ),
        ),
        child: _orderPicked.isEmpty
            ? Text('Chạm vào các từ bên dưới theo đúng thứ tự.',
                style: context.tt.bodyMedium!.copyWith(color: context.pal.ink2))
            : Wrap(spacing: 8, runSpacing: 8, children: [
                for (final i in _orderPicked)
                  _WordChip(
                    text: words[i],
                    onTap: _checked ? null : () => setState(() => _orderPicked.remove(i)),
                  ),
              ]),
      ),
      const SizedBox(height: 16),
      Wrap(spacing: 8, runSpacing: 8, children: [
        for (final i in order)
          _WordChip(
            text: words[i],
            used: _orderPicked.contains(i),
            onTap: _checked || _orderPicked.contains(i) ? null : () => setState(() => _orderPicked.add(i)),
          ),
      ]),
      if (!_checked && _orderPicked.isNotEmpty)
        Align(
          alignment: Alignment.centerLeft,
          child: TextButton.icon(
            onPressed: () => setState(() => _orderPicked = []),
            icon: const Icon(Icons.restart_alt),
            label: const Text('Làm lại'),
          ),
        ),
      if (_checked) ...[
        const SizedBox(height: 16),
        FeedbackPanel(correct: correct, answer: s.answer, explain: s.explain),
        const SizedBox(height: 8),
        AudioButtons(s.answer, label: 'Nghe câu đúng'),
      ],
    ];
  }
}

class _WordChip extends StatelessWidget {
  const _WordChip({required this.text, this.onTap, this.used = false});
  final String text;
  final VoidCallback? onTap;
  final bool used;

  @override
  Widget build(BuildContext context) {
    final pal = context.pal;
    return Semantics(
      button: !used,
      label: used ? '$text (đã dùng)' : text,
      child: Material(
        color: used ? Colors.transparent : context.cs.surface,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: used ? pal.line : pal.link, width: 1.5),
        ),
        child: InkWell(
          borderRadius: BorderRadius.circular(12),
          onTap: onTap,
          child: ConstrainedBox(
            constraints: const BoxConstraints(minHeight: 56, minWidth: 56),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Center(
                widthFactor: 1,
                child: Opacity(
                  opacity: used ? 0 : 1, // giữ chỗ để các từ không nhảy vị trí
                  child: Text(text, style: context.tt.bodyLarge!.copyWith(fontWeight: FontWeight.w600)),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _Bubble extends StatelessWidget {
  const _Bubble({required this.line, required this.right, required this.showVi});
  final DialogueLine line;
  final bool right, showVi;

  @override
  Widget build(BuildContext context) {
    final pal = context.pal;
    return Align(
      alignment: right ? Alignment.centerRight : Alignment.centerLeft,
      child: ConstrainedBox(
        constraints: BoxConstraints(maxWidth: MediaQuery.sizeOf(context).width * 0.86),
        child: Container(
          padding: const EdgeInsets.fromLTRB(14, 10, 4, 10),
          decoration: BoxDecoration(
            color: right ? Color.alphaBlend(pal.teal.withValues(alpha: 0.10), context.cs.surface) : pal.surface2,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: pal.line),
          ),
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                if (line.speaker.isNotEmpty)
                  Text(line.speaker, style: context.tt.labelMedium!.copyWith(color: pal.teal, fontWeight: FontWeight.w700)),
                Text(line.en, style: context.tt.bodyLarge),
                if (showVi && line.vi.isNotEmpty)
                  Text(line.vi, style: context.tt.bodyMedium!.copyWith(color: pal.ink2)),
              ]),
            ),
            SpeakIconButton(line.en),
          ]),
        ),
      ),
    );
  }
}

/// Luyện nói: nghe mẫu (0.85x / 0.6x, nghe lại không giới hạn) rồi tự đọc.
/// Có nhận giọng nói thì so khớp từng từ; không có thì người học tự đánh giá.
class _SpeakPractice extends StatefulWidget {
  const _SpeakPractice({super.key, required this.step});
  final SpeakStep step;
  @override
  State<_SpeakPractice> createState() => _SpeakPracticeState();
}

class _SpeakPracticeState extends State<_SpeakPractice> {
  late final AppState app = context.read<AppState>();
  bool? _available;
  bool _listening = false;
  bool _selfChecked = false;
  ({double ratio, List<(String, bool)> words})? _result;
  String? _error;

  @override
  void initState() {
    super.initState();
    app.speech.recognizerAvailable().then((v) {
      if (mounted) setState(() => _available = v);
    });
  }

  @override
  void dispose() {
    if (_listening) app.speech.stopListening();
    super.dispose();
  }

  Future<void> _start() async {
    setState(() {
      _listening = true;
      _error = null;
      _result = null;
    });
    final ok = await app.speech.listen(
      onResult: (words, isFinal) {
        if (!mounted || !isFinal) return;
        setState(() {
          _result = compareSpeech(widget.step.text, words);
          _listening = false;
        });
      },
      onError: (e) {
        if (mounted) {
          setState(() {
            _listening = false;
            _error = 'Chưa nghe rõ. Bạn thử lại ở nơi yên tĩnh hơn nhé.';
          });
        }
      },
      onDone: () {
        if (mounted) setState(() => _listening = false);
      },
    );
    if (!ok && mounted) {
      setState(() {
        _listening = false;
        _available = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final s = widget.step;
    final pal = context.pal;
    final r = _result;
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      const StepLabel('Luyện nói'),
      Text('Nghe mẫu, sau đó đọc to câu sau:', style: context.tt.bodyMedium!.copyWith(color: pal.ink2)),
      const SizedBox(height: 10),
      AppCard(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          if (r == null)
            Text(s.text, style: context.tt.headlineSmall)
          else
            Wrap(spacing: 6, runSpacing: 4, children: [
              for (final (w, ok) in r.words)
                Text('${ok ? '✓' : '✗'} $w',
                    style: context.tt.titleLarge!.copyWith(color: ok ? pal.okText : pal.badText)),
            ]),
          if (s.vi.isNotEmpty) ...[
            const SizedBox(height: 6),
            Text(s.vi, style: context.tt.bodyMedium!.copyWith(color: pal.ink2)),
          ],
          const SizedBox(height: 14),
          AudioButtons(s.text, label: 'Nghe mẫu'),
        ]),
      ),
      const SizedBox(height: 18),
      if (_available == null)
        const Center(child: CircularProgressIndicator())
      else if (_available!) ...[
        SizedBox(
          height: 64,
          child: FilledButton.tonalIcon(
            onPressed: _listening ? () => app.speech.stopListening() : _start,
            icon: Icon(_listening ? Icons.stop_circle_outlined : Icons.mic_none, size: 28),
            label: Text(_listening ? 'Đang nghe… bấm để dừng' : (r == null ? 'Bấm và đọc to' : 'Đọc lại')),
          ),
        ),
        if (_error != null) ...[
          const SizedBox(height: 10),
          Text(_error!, style: context.tt.bodyMedium!.copyWith(color: pal.badText)),
        ],
        if (r != null) ...[
          const SizedBox(height: 12),
          _SpeechFeedback(ratio: r.ratio),
        ],
      ] else ...[
        Text('Thiết bị chưa hỗ trợ nhận giọng nói (hoặc chưa cấp quyền micro). Bạn hãy đọc to và tự đánh giá.',
            style: context.tt.bodyMedium!.copyWith(color: pal.ink2)),
        const SizedBox(height: 10),
        if (!_selfChecked)
          SecondaryButton(
            label: 'Tôi đã đọc xong',
            icon: Icons.record_voice_over_outlined,
            onPressed: () => setState(() => _selfChecked = true),
          )
        else
          Text('Rất tốt. Đọc thêm một lần với tốc độ chậm sẽ giúp bạn nhớ lâu hơn.',
              style: context.tt.bodyMedium!.copyWith(color: pal.okText)),
      ],
    ]);
  }
}

class _SpeechFeedback extends StatelessWidget {
  const _SpeechFeedback({required this.ratio});
  final double ratio;
  @override
  Widget build(BuildContext context) {
    final pct = (ratio * 100).round();
    final good = ratio >= 0.8;
    final msg = good
        ? 'Rất tốt — máy nhận ra $pct% số từ.'
        : ratio >= 0.5
            ? 'Khá tốt — máy nhận ra $pct% số từ. Nghe chậm rồi đọc lại các từ có dấu ✗.'
            : 'Máy mới nhận ra $pct% số từ. Hãy nghe chậm 0.6x và đọc lại từng cụm.';
    return Semantics(
      liveRegion: true,
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        MarkBadge(correct: good),
        const SizedBox(width: 10),
        Expanded(child: Text(msg, style: context.tt.bodyMedium)),
      ]),
    );
  }
}
