/// Mô hình nội dung, đọc từ assets/content/*.json (xem CONTENT_GUIDE.md).
library;

List<String> _strings(dynamic v) => (v as List? ?? const []).map((e) => e.toString()).toList();

class VocabItem {
  const VocabItem({
    required this.id,
    required this.word,
    required this.ipa,
    required this.pos,
    required this.meaning,
    required this.example,
    required this.exampleVi,
  });
  final String id, word, ipa, pos, meaning, example, exampleVi;

  factory VocabItem.fromJson(Map<String, dynamic> j) => VocabItem(
        id: j['id'] as String,
        word: j['word'] as String,
        ipa: j['ipa'] as String? ?? '',
        pos: j['pos'] as String? ?? '',
        meaning: j['meaning'] as String,
        example: j['example'] as String? ?? '',
        exampleVi: j['example_vi'] as String? ?? '',
      );
}

class DialogueLine {
  const DialogueLine(this.speaker, this.en, this.vi);
  final String speaker, en, vi;
}

class Example {
  const Example(this.en, this.vi);
  final String en, vi;
}

/// Một bước trong bài học.
sealed class LessonStep {
  const LessonStep();

  /// Bước có chấm đúng/sai hay không.
  bool get isGraded => false;

  static LessonStep? tryParse(Map<String, dynamic> j) {
    final explain = j['explain'] as String? ?? '';
    switch (j['type']) {
      case 'vocab':
        return VocabStep(_strings(j['words']));
      case 'dialogue':
        return DialogueStep(
          j['title'] as String? ?? '',
          (j['lines'] as List)
              .map((l) => DialogueLine(l['speaker'] as String? ?? '', l['en'] as String, l['vi'] as String? ?? ''))
              .toList(),
        );
      case 'grammar':
        return GrammarStep(
          j['title'] as String? ?? '',
          j['explain'] as String? ?? '',
          (j['examples'] as List? ?? const []).map((e) => Example(e['en'] as String, e['vi'] as String? ?? '')).toList(),
        );
      case 'choice':
        return ChoiceStep(j['question'] as String, _strings(j['options']), j['answer'] as int, explain);
      case 'fill':
        return FillStep(j['sentence'] as String, _strings(j['options']), j['answer'] as int, explain);
      case 'listen':
        return ListenStep(j['text'] as String, _strings(j['options']), j['answer'] as int, explain);
      case 'order':
        return OrderStep(j['vi'] as String? ?? '', j['answer'] as String, explain);
      case 'speak':
        return SpeakStep(j['text'] as String, j['vi'] as String? ?? '');
      default:
        return null; // Bỏ qua loại bước chưa hỗ trợ thay vì làm hỏng cả bài.
    }
  }
}

class VocabStep extends LessonStep {
  const VocabStep(this.wordIds);
  final List<String> wordIds;
}

class DialogueStep extends LessonStep {
  const DialogueStep(this.title, this.lines);
  final String title;
  final List<DialogueLine> lines;
}

class GrammarStep extends LessonStep {
  const GrammarStep(this.title, this.explain, this.examples);
  final String title, explain;
  final List<Example> examples;
}

/// Bước có các phương án lựa chọn (trắc nghiệm, điền từ, nghe chọn).
sealed class OptionsStep extends LessonStep {
  const OptionsStep(this.options, this.answer, this.explain);
  final List<String> options;
  final int answer;
  final String explain;
  @override
  bool get isGraded => true;
}

class ChoiceStep extends OptionsStep {
  const ChoiceStep(this.question, super.options, super.answer, super.explain);
  final String question;
}

class FillStep extends OptionsStep {
  const FillStep(this.sentence, super.options, super.answer, super.explain);
  final String sentence;
}

class ListenStep extends OptionsStep {
  const ListenStep(this.text, super.options, super.answer, super.explain);
  final String text;
}

class OrderStep extends LessonStep {
  const OrderStep(this.vi, this.answer, this.explain);
  final String vi, answer, explain;
  List<String> get words => answer.split(' ').where((w) => w.isNotEmpty).toList();
  @override
  bool get isGraded => true;
}

class SpeakStep extends LessonStep {
  const SpeakStep(this.text, this.vi);
  final String text, vi;
}

class Lesson {
  const Lesson({required this.id, required this.title, required this.minutes, required this.steps});
  final String id, title;
  final int minutes;
  final List<LessonStep> steps;

  factory Lesson.fromJson(Map<String, dynamic> j) => Lesson(
        id: j['id'] as String,
        title: j['title'] as String,
        minutes: j['minutes'] as int? ?? 7,
        steps: (j['steps'] as List).map((s) => LessonStep.tryParse(s as Map<String, dynamic>)).whereType<LessonStep>().toList(),
      );

  List<String> get vocabIds => steps.whereType<VocabStep>().expand((s) => s.wordIds).toList();
}

class Unit {
  const Unit({
    required this.id,
    required this.group,
    required this.title,
    required this.titleEn,
    required this.level,
    required this.description,
    required this.icon,
    required this.vocabulary,
    required this.lessons,
  });
  final String id, group, title, titleEn, level, description, icon;
  final List<VocabItem> vocabulary;
  final List<Lesson> lessons;

  factory Unit.fromJson(Map<String, dynamic> j) => Unit(
        id: j['id'] as String,
        group: j['group'] as String,
        title: j['title'] as String,
        titleEn: j['title_en'] as String? ?? '',
        level: j['level'] as String? ?? 'A1',
        description: j['description'] as String? ?? '',
        icon: j['icon'] as String? ?? 'book',
        vocabulary: (j['vocabulary'] as List).map((v) => VocabItem.fromJson(v as Map<String, dynamic>)).toList(),
        lessons: (j['lessons'] as List).map((l) => Lesson.fromJson(l as Map<String, dynamic>)).toList(),
      );
}

class GroupInfo {
  const GroupInfo(this.id, this.title);
  final String id, title;
}

class Phrase {
  const Phrase(this.id, this.en, this.vi, this.note);
  final String id, en, vi, note;
}

class PhraseCategory {
  const PhraseCategory(this.id, this.title, this.phrases);
  final String id, title;
  final List<Phrase> phrases;
}

class EmailTemplate {
  const EmailTemplate(this.id, this.title, this.subject, this.body);
  final String id, title, subject, body;
  String get fullText => 'Subject: $subject\n\n$body';
}

class PlacementQuestion {
  const PlacementQuestion(this.level, this.question, this.options, this.answer);
  final String level, question;
  final List<String> options;
  final int answer;
}

class LessonRef {
  const LessonRef(this.unit, this.lesson, this.index);
  final Unit unit;
  final Lesson lesson;
  final int index;
}

/// Toàn bộ nội dung đã nạp.
class ContentBundle {
  ContentBundle({
    required this.groups,
    required this.units,
    required this.phraseCategories,
    required this.templates,
    required this.placementIntro,
    required this.placement,
  }) {
    for (final u in units) {
      for (final v in u.vocabulary) {
        vocab[v.id] = v;
      }
      for (var i = 0; i < u.lessons.length; i++) {
        lessons[u.lessons[i].id] = LessonRef(u, u.lessons[i], i);
      }
    }
  }

  final List<GroupInfo> groups;
  final List<Unit> units;
  final List<PhraseCategory> phraseCategories;
  final List<EmailTemplate> templates;
  final String placementIntro;
  final List<PlacementQuestion> placement;
  final Map<String, VocabItem> vocab = {};
  final Map<String, LessonRef> lessons = {};

  String groupTitle(String id) => groups.firstWhere((g) => g.id == id, orElse: () => GroupInfo(id, id)).title;
  int get phraseCount => phraseCategories.fold(0, (a, c) => a + c.phrases.length);
}
