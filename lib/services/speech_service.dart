import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:just_audio/just_audio.dart';
import 'package:speech_to_text/speech_recognition_error.dart';
import 'package:speech_to_text/speech_recognition_result.dart';
import 'package:speech_to_text/speech_to_text.dart';

/// Giọng đọc mẫu (chỉ phát file đọc sẵn, không dùng giọng máy) và nhận giọng nói (speech-to-text).
///
/// Mỗi câu tiếng Anh trong bài học có một file MP3 đọc sẵn bằng giọng AI tự nhiên (Kokoro),
/// đặt tại `assets/audio/<female|male>/<audioKey>.mp3`. Câu nào thiếu file thì không phát gì:
/// giọng máy của trình duyệt/điện thoại nghe không chuẩn, không phù hợp để học phát âm.
/// Thêm hoặc sửa câu trong nội dung → chạy lại tools/generate_audio_kokoro.py.
class SpeechService {
  final SpeechToText _stt = SpeechToText();
  bool? _sttAvailable;
  int _queueToken = 0;

  void Function(String error)? _onSttError;
  VoidCallback? _onSttDone;

  /// Giới tính giọng đọc người học chọn: 'female' (mặc định) hoặc 'male'.
  String _gender = 'female';
  String get gender => _gender;

  /// Đổi giọng nam/nữ.
  void setGender(String gender) => _gender = gender == 'male' ? 'male' : 'female';

  final AudioPlayer _player = AudioPlayer();
  final Set<String> _recorded = {}; // 'female/1a2b3c4d.mp3'

  /// Đọc danh sách file đọc sẵn có trong ứng dụng (gọi một lần khi khởi động).
  Future<void> loadRecordings([AssetBundle? bundle]) async {
    try {
      final manifest = await AssetManifest.loadFromAssetBundle(bundle ?? rootBundle);
      final re = RegExp(r'^assets/audio/(female|male)/([0-9a-f]{8})\.(mp3|m4a|wav)$');
      final assets = manifest.listAssets();
      for (final a in assets) {
        final m = re.firstMatch(a);
        if (m != null) _recorded.add('${m[1]}/${m[2]}.${m[3]}');
      }
      // voice.json (do tools/generate_audio_kokoro.py tạo) cho biết nguồn giọng để hiển thị.
      for (final g in const ['female', 'male']) {
        final path = 'assets/audio/$g/voice.json';
        if (!assets.contains(path)) continue;
        final j = jsonDecode(await (bundle ?? rootBundle).loadString(path)) as Map<String, dynamic>;
        _sourceInfo[g] = (isAi: j['type'] == 'ai', label: '${j['label'] ?? j['voice'] ?? ''}', provider: '${j['provider'] ?? ''}');
      }
    } catch (e) {
      debugPrint('Không đọc được danh sách file giọng đọc: $e');
    }
  }

  final Map<String, ({bool isAi, String label, String provider})> _sourceInfo = {};

  /// Số câu đã có file đọc sẵn cho giọng [gender].
  int recordedCount(String gender) => _recorded.where((k) => k.startsWith('$gender/')).length;

  /// Mô tả nguồn của bộ file đọc sẵn, để hiển thị trung thực cho người học.
  String recordedSourceText(String gender) {
    final n = recordedCount(gender);
    final info = _sourceInfo[gender];
    if (info != null && info.isAi) {
      return 'Giọng AI tự nhiên ${info.label} (${info.provider}): $n câu.';
    }
    return 'Giọng người thật: $n câu đã thu âm.';
  }

  String? _recordingFor(String text) {
    final key = audioKey(text);
    for (final ext in const ['mp3', 'm4a', 'wav']) {
      final k = '$_gender/$key.$ext';
      if (_recorded.contains(k)) return 'assets/audio/$k';
    }
    return null;
  }

  /// Phát một file. Giọng được tạo ở nhịp "0.85x" (chậm, rõ), nên tốc độ 0.85 = phát nguyên bản.
  Future<void> _playRecording(String asset, double rate) async {
    await _player.setAsset(asset);
    await _player.setSpeed((rate / 0.85).clamp(0.5, 1.5).toDouble());
    await _player.play(); // hoàn tất khi phát xong hoặc khi bị dừng
  }

  /// Đọc một câu với tốc độ [rate] (mặc định ứng dụng dùng 0.85).
  Future<void> speak(String text, {double rate = 0.85}) => speakAll([text], rate: rate);

  /// Đọc lần lượt nhiều câu (ví dụ cả đoạn hội thoại).
  Future<void> speakAll(List<String> lines, {double rate = 0.85}) async {
    final token = ++_queueToken;
    await _player.stop();
    for (final l in lines) {
      if (token != _queueToken) return; // Người học đã bấm nghe câu khác.
      final rec = _recordingFor(l);
      if (rec == null) {
        debugPrint('Chưa có file giọng đọc ($_gender) cho câu: "$l" — chạy tools/generate_audio_kokoro.py');
        continue;
      }
      try {
        await _playRecording(rec, rate);
      } catch (e) {
        debugPrint('Không phát được $rec: $e');
      }
    }
  }

  Future<void> stop() async {
    _queueToken++;
    await _player.stop();
  }

  /// Có thể nhận giọng nói trên thiết bị này không (đồng thời xin quyền micro).
  Future<bool> recognizerAvailable() async {
    if (_sttAvailable != null) return _sttAvailable!;
    try {
      _sttAvailable = await _stt.initialize(
        onError: (SpeechRecognitionError e) => _onSttError?.call(e.errorMsg),
        onStatus: (s) {
          if (s == SpeechToText.doneStatus || s == SpeechToText.notListeningStatus) _onSttDone?.call();
        },
      );
    } catch (_) {
      _sttAvailable = false;
    }
    return _sttAvailable!;
  }

  /// Nghe người học đọc một câu tiếng Anh.
  Future<bool> listen({
    required void Function(String words, bool isFinal) onResult,
    required void Function(String error) onError,
    required VoidCallback onDone,
  }) async {
    if (!await recognizerAvailable()) return false;
    await stop();
    _onSttError = onError;
    _onSttDone = onDone;
    await _stt.listen(
      onResult: (SpeechRecognitionResult r) => onResult(r.recognizedWords, r.finalResult),
      localeId: 'en_US',
      listenFor: const Duration(seconds: 15),
      pauseFor: const Duration(seconds: 3),
      listenOptions: SpeechListenOptions(partialResults: false, cancelOnError: true),
    );
    return true;
  }

  Future<void> stopListening() => _stt.stop();
}

/// Mã file ghi âm của một câu: FNV-1a 32-bit trên câu đã chuẩn hoá khoảng trắng (UTF-8), dạng 8 ký tự hex.
/// Phải khớp với tools/export_audio_script.ps1 và bản mẫu web.
String audioKey(String text) {
  final norm = text.trim().replaceAll(RegExp(r'\s+'), ' ');
  // Trên web, số của Dart là số thực JavaScript, chỉ chính xác tới 2^53: phép nhân
  // h * 0x01000193 trực tiếp bị sai số → tên file sai → không phát được giọng đọc.
  // Tách số nguyên tố 0x01000193 = 2^24 + 0x193 để mọi phép tính đều < 2^53 (đúng cả web lẫn máy).
  var h = 0x811c9dc5;
  for (final b in utf8.encode(norm)) {
    h = (h ^ b) % 0x100000000;
    h = ((h % 0x100) * 0x1000000 + h * 0x193) % 0x100000000;
  }
  return h.toRadixString(16).padLeft(8, '0');
}

/// So khớp câu nói với câu mẫu: trả về tỉ lệ từ khớp và danh sách từ của câu mẫu kèm trạng thái.
({double ratio, List<(String, bool)> words}) compareSpeech(String target, String heard) {
  List<String> norm(String s) =>
      s.toLowerCase().replaceAll(RegExp(r"[^a-z0-9' ]"), ' ').split(RegExp(r'\s+')).where((w) => w.isNotEmpty).toList();
  final t = norm(target);
  final h = norm(heard).toSet();
  final marked = [for (final w in t) (w, h.contains(w))];
  final hits = marked.where((m) => m.$2).length;
  return (ratio: t.isEmpty ? 0 : hits / t.length, words: marked);
}
