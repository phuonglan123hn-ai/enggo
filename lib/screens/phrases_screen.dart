import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../models/content.dart';
import '../state/app_state.dart';
import '../theme/app_colors.dart';
import '../widgets/common.dart';

/// Mẫu câu công việc: email, họp, hỏi lại, trình bày số liệu… mỗi câu có nút nghe và sao chép.
class PhrasesScreen extends StatefulWidget {
  const PhrasesScreen({super.key});
  @override
  State<PhrasesScreen> createState() => _PhrasesScreenState();
}

class _PhrasesScreenState extends State<PhrasesScreen> {
  /// Chỉ số danh mục; -1 = mẫu email hoàn chỉnh.
  int _cat = 0;

  @override
  Widget build(BuildContext context) {
    final content = context.read<AppState>().content;
    final cats = content.phraseCategories;
    return Scaffold(
      appBar: AppBar(title: const Text('Mẫu câu công việc')),
      body: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        SizedBox(
          height: 64,
          child: ListView(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
            children: [
              for (var i = 0; i < cats.length; i++) _chip(cats[i].title, i),
              _chip('Mẫu email', -1),
            ],
          ),
        ),
        Expanded(
          child: _cat == -1
              ? ListView(padding: const EdgeInsets.fromLTRB(16, 8, 16, 24), children: [
                  for (final t in content.templates) ...[_TemplateCard(t), const SizedBox(height: 12)],
                ])
              : ListView(padding: const EdgeInsets.fromLTRB(16, 8, 16, 24), children: [
                  for (final p in cats[_cat].phrases) ...[_PhraseCard(p), const SizedBox(height: 10)],
                ]),
        ),
      ]),
    );
  }

  Widget _chip(String label, int i) => Padding(
        padding: const EdgeInsets.only(right: 8),
        child: ChoiceChip(
          label: Text(label),
          selected: _cat == i,
          showCheckmark: true,
          onSelected: (_) => setState(() => _cat = i),
          materialTapTargetSize: MaterialTapTargetSize.padded,
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 10),
        ),
      );
}

class _PhraseCard extends StatelessWidget {
  const _PhraseCard(this.p);
  final Phrase p;

  @override
  Widget build(BuildContext context) {
    final pal = context.pal;
    return AppCard(
      padding: const EdgeInsets.fromLTRB(16, 12, 6, 12),
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            SelectableText(p.en, style: context.tt.bodyLarge!.copyWith(fontWeight: FontWeight.w600)),
            const SizedBox(height: 2),
            Text(p.vi, style: context.tt.bodyMedium!.copyWith(color: pal.ink2)),
            if (p.note.isNotEmpty) ...[
              const SizedBox(height: 4),
              Text('Lưu ý: ${p.note}', style: context.tt.bodySmall!.copyWith(color: pal.brassText)),
            ],
          ]),
        ),
        Column(children: [
          SpeakIconButton(p.en),
          IconButton(
            tooltip: 'Sao chép câu',
            color: pal.link,
            onPressed: () => copyToClipboard(context, p.en),
            icon: const Icon(Icons.copy_outlined),
          ),
        ]),
      ]),
    );
  }
}

class _TemplateCard extends StatelessWidget {
  const _TemplateCard(this.t);
  final EmailTemplate t;

  @override
  Widget build(BuildContext context) {
    final pal = context.pal;
    return AppCard(
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Text(t.title, style: context.tt.titleMedium),
        const SizedBox(height: 10),
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(color: pal.surface2, borderRadius: BorderRadius.circular(12)),
          child: SelectableText.rich(
            TextSpan(children: [
              TextSpan(text: 'Subject: ${t.subject}\n\n', style: const TextStyle(fontWeight: FontWeight.w700)),
              TextSpan(text: t.body),
            ]),
            style: context.tt.bodyMedium,
          ),
        ),
        const SizedBox(height: 12),
        SecondaryButton(label: 'Sao chép cả email', icon: Icons.copy_outlined, onPressed: () => copyToClipboard(context, t.fullText)),
      ]),
    );
  }
}
