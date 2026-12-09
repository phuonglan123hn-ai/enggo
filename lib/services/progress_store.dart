import 'dart:convert';

import 'package:shared_preferences/shared_preferences.dart';

import '../models/progress.dart';

/// Lưu tiến độ trên thiết bị (shared_preferences).
class ProgressStore {
  ProgressStore(this._prefs);
  static const _key = 'enggo.progress.v1';
  final SharedPreferences _prefs;

  static Future<ProgressStore> open() async => ProgressStore(await SharedPreferences.getInstance());

  Progress load() {
    final raw = _prefs.getString(_key);
    if (raw == null) return Progress();
    try {
      return Progress.fromJson(jsonDecode(raw) as Map<String, dynamic>);
    } catch (_) {
      // Dữ liệu hỏng: bắt đầu lại thay vì làm treo ứng dụng.
      return Progress();
    }
  }

  Future<void> save(Progress p) => _prefs.setString(_key, jsonEncode(p.toJson()));

  Future<void> clear() => _prefs.remove(_key);
}
