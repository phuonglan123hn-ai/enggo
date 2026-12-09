import 'dart:convert';

import 'package:flutter/services.dart';

import '../app_config.dart';
import '../models/content.dart';

/// Nạp nội dung từ assets/content theo mục lục index.json.
class ContentRepository {
  const ContentRepository({AssetBundle? bundle}) : _bundle = bundle;
  final AssetBundle? _bundle;

  AssetBundle get _b => _bundle ?? rootBundle;

  Future<Map<String, dynamic>> _json(String rel) async =>
      jsonDecode(await _b.loadString('${AppConfig.contentRoot}/$rel')) as Map<String, dynamic>;

  Future<ContentBundle> load() async {
    final index = await _json('index.json');
    final units = <Unit>[];
    for (final rel in (index['units'] as List).cast<String>()) {
      units.add(Unit.fromJson(await _json(rel)));
    }
    final phrases = await _json(index['phrases'] as String? ?? 'phrases.json');
    final placement = await _json(index['placement'] as String? ?? 'placement.json');

    return ContentBundle(
      groups: (index['groups'] as List).map((g) => GroupInfo(g['id'] as String, g['title'] as String)).toList(),
      units: units,
      phraseCategories: (phrases['categories'] as List)
          .map((c) => PhraseCategory(
                c['id'] as String,
                c['title'] as String,
                (c['phrases'] as List)
                    .map((p) => Phrase(p['id'] as String, p['en'] as String, p['vi'] as String, p['note'] as String? ?? ''))
                    .toList(),
              ))
          .toList(),
      templates: (phrases['templates'] as List? ?? const [])
          .map((t) => EmailTemplate(t['id'] as String, t['title'] as String, t['subject'] as String, t['body'] as String))
          .toList(),
      placementIntro: placement['intro'] as String? ?? '',
      placement: (placement['questions'] as List)
          .map((q) => PlacementQuestion(
                q['level'] as String,
                q['question'] as String,
                (q['options'] as List).cast<String>(),
                q['answer'] as int,
              ))
          .toList(),
    );
  }
}
