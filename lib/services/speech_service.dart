import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_tts/flutter_tts.dart';
import 'package:just_audio/just_audio.dart';
import 'package:speech_to_text/speech_recognition_error.dart';
import 'package:speech_to_text/speech_recognition_result.dart';
import 'package:speech_to_text/speech_to_text.dart';

/// Đọc mẫu (text-to-speech) và nhận giọng nói (speech-to-text).
class SpeechService {
  final FlutterTts _tts = FlutterTts();
  final SpeechToText _stt = SpeechToText();
  bool _ttsReady = false;
  bool? _sttAvailable;
  int _queueToken = 0;

  void Function(String error)? _onSttError;
  VoidCallback? _onSttDone;

  /// flutter_tts: trên Android/iOS 0.5 là tốc độ bình thường; trên web là 1.0.
  double get _normalRate => kIsWeb ? 1.0 : 0.5;

  /// Giới tính giọng đọc người học chọn: 'female' (mặc định) hoặc 'male'.
  String _gender = 'female';
  String get gender => _gender;

  /// Tên giọng đang dùng (null nếu máy không cho biết danh sách giọng).
  String? voiceName;

  /// Giọng đang dùng có đúng giới tính đã chọn không.
  bool voiceMatchesGender = true;

  /// Giới hạn chờ cho các lệnh của giọng máy. Trên web, trình duyệt có thể không bao giờ
  /// trả danh sách giọng; nếu chờ mãi thì nút "Nghe" sẽ không làm gì cả.
  static const _ttsTimeout = Duration(seconds: 3);

  Future<void> _ensureTts() async {
    if (_ttsReady) return;
    _ttsReady = true;
    try {
      final gb = await _tts.isLanguageAvailable('en-GB').timeout(_ttsTimeout);
      await _tts.setLanguage(gb == true ? 'en-GB' : 'en-US').timeout(_ttsTimeout);
      await _tts.setVolume(1.0).timeout(_ttsTimeout);
      await _tts.awaitSpeakCompletion(true).timeout(_ttsTimeout);
    } catch (_) {
      // Một số thiết bị không trả lời truy vấn ngôn ngữ; vẫn thử đọc với mặc định.
    }
    await _applyVoice().timeout(_ttsTimeout, onTimeout: () {
      voiceName = null;
      voiceMatchesGender = false;
    });
  }

  /// Đổi giọng nam/nữ. Trả về false nếu không có bản ghi người thật lẫn giọng máy đúng giới tính đó.
  Future<bool> setGender(String gender) async {
    _gender = gender == 'male' ? 'male' : 'female';
    if (_ttsReady) {
      await _applyVoice();
    } else {
      await _ensureTts();
    }
    return voiceMatchesGender || recordedCount(_gender) > 0;
  }

  // ---------------- Bản ghi giọng người thật ----------------
  // File ghi âm đặt tại assets/audio/<female|male>/<mã câu>.mp3 (xem RECORDING_GUIDE.md).
  // Câu nào có bản ghi thì phát bản ghi; câu chưa thu thì dùng giọng máy cùng giới tính.

  final AudioPlayer _player = AudioPlayer();
  final Set<String> _recorded = {}; // 'female/1a2b3c4d'

  /// Đọc danh sách file ghi âm có trong ứng dụng (gọi một lần khi khởi động).
  Future<void> loadRecordings([AssetBundle? bundle]) async {
    try {
      final manifest = await AssetManifest.loadFromAssetBundle(bundle ?? rootBundle);
      final re = RegExp(r'^assets/audio/(female|male)/([0-9a-f]{8})\.(mp3|m4a|wav)$');
      final assets = manifest.listAssets();
      for (final a in assets) {
        final m = re.firstMatch(a);
        if (m != null) _recorded.add('${m[1]}/${m[2]}.${m[3]}');
      }
      // voice.json (do tools/generate_audio_azure.ps1 tạo) cho biết bộ file là giọng AI.
      for (final g in const ['female', 'male']) {
        final path = 'assets/audio/$g/voice.json';
        if (!assets.contains(path)) continue;
        final j = jsonDecode(await (bundle ?? rootBundle).loadString(path)) as Map<String, dynamic>;
        _sourceInfo[g] = (isAi: j['type'] == 'ai', label: '${j['label'] ?? j['voice'] ?? ''}', provider: '${j['provider'] ?? ''}');
      }
    } catch (_) {
      // Không đọc được danh sách: dùng giọng máy cho mọi câu.
    }
  }

  final Map<String, ({bool isAi, String label, String provider})> _sourceInfo = {};

  /// Số câu đã có file đọc sẵn (người thật hoặc AI) cho giọng [gender].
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

  /// Phát một bản ghi. Người thu âm đọc ở nhịp "0.85x" (chậm, rõ), nên tốc độ 0.85 = phát nguyên bản.
  Future<void> _playRecording(String asset, double rate) async {
    await _player.setAsset(asset);
    await _player.setSpeed((rate / 0.85).clamp(0.5, 1.5).toDouble());
    await _player.play(); // hoàn tất khi phát xong hoặc khi bị dừng
  }

  Future<void> _applyVoice() async {
    try {
      final raw = await _tts.getVoices;
      final voices = [
        for (final v in (raw as List? ?? const []))
          if (v is Map) v.map((k, val) => MapEntry(k.toString(), val?.toString() ?? '')),
      ].where((v) => (v['locale'] ?? '').toLowerCase().startsWith('en')).toList();
      if (voices.isEmpty) {
        voiceName = null;
        voiceMatchesGender = false;
        await _tts.setPitch(_gender == 'male' ? 0.9 : 1.05);
        return;
      }
      voices.sort((a, b) => voiceScore(b, _gender).compareTo(voiceScore(a, _gender)));
      final best = voices.first;
      await _tts.setVoice({'name': best['name']!, 'locale': best['locale']!});
      await _tts.setPitch(1.0); // giọng chuẩn của hệ thống tự nhiên nhất ở cao độ gốc
      voiceName = best['name'];
      voiceMatchesGender = voiceScore(best, _gender) >= 10;
    } catch (_) {
      voiceName = null;
      voiceMatchesGender = false;
    }
  }

  /// Đọc một câu với tốc độ [rate] (1.0 = bình thường, mặc định ứng dụng dùng 0.85).
  Future<void> speak(String text, {double rate = 0.85}) => speakAll([text], rate: rate);

  /// Đọc lần lượt nhiều câu (ví dụ cả đoạn hội thoại).
  Future<void> speakAll(List<String> lines, {double rate = 0.85}) async {
    final token = ++_queueToken;
    await _player.stop();
    if (_ttsReady) await _tts.stop().timeout(_ttsTimeout, onTimeout: () => null);
    for (final l in lines) {
      if (token != _queueToken) return; // Người học đã bấm nghe câu khác.
      // Ưu tiên bản ghi: phát ngay, không cần khởi động giọng máy.
      final rec = _recordingFor(l);
      if (rec != null) {
        try {
          await _playRecording(rec, rate);
          continue;
        } catch (_) {
          // File hỏng: đọc bằng giọng máy.
        }
      }
      if (token != _queueToken) return;
      await _ensureTts();
      await _tts.setSpeechRate((_normalRate * rate).clamp(0.1, 1.0).toDouble()).timeout(_ttsTimeout, onTimeout: () => null);
      await _tts.speak(l);
    }
  }

  Future<void> stop() async {
    _queueToken++;
    await _player.stop();
    if (_ttsReady) await _tts.stop().timeout(_ttsTimeout, onTimeout: () => null);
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
  var h = 0x811c9dc5;
  for (final b in utf8.encode(norm)) {
    h ^= b;
    h = (h * 0x01000193) & 0xFFFFFFFF;
  }
  return h.toRadixString(16).padLeft(8, '0');
}

final _female = RegExp(
  r'female|woman|samantha|karen|moira|tessa|serena|kate|fiona|victoria|allison|ava|susan|zoe|nicky|'
  r'aria|jenny|libby|sonia|emma|michelle|natasha|clara|hazel|zira|'
  r'-x-(sfg|tpc|tpf|iob|iog|gba|gbc|gbg)',
  caseSensitive: false,
);
final _male = RegExp(
  r'\bmale\b|daniel|alex\b|fred|arthur|oliver|aaron|rishi|gordon|tom\b|evan|nathan|'
  r'guy|ryan|thomas|christopher|eric|brian|andrew|william|george|david|mark|'
  r'-x-(iol|iom|tpd|gbb|gbd|rjs)',
  caseSensitive: false,
);

/// Chấm điểm một giọng: đúng giới tính (+20), chất lượng cao/tự nhiên (+8), giọng Anh/Mỹ chuẩn (+2).
/// iOS trả về khoá 'gender' và 'quality'; Android chỉ có tên giọng nên đoán theo tên.
int voiceScore(Map<String, String> v, String gender) {
  final name = v['name'] ?? '';
  final g = (v['gender'] ?? '').toLowerCase();
  final isFemale = g.isNotEmpty ? g.contains('female') : _female.hasMatch(name);
  final isMale = g.isNotEmpty ? (g.contains('male') && !g.contains('female')) : (!isFemale && _male.hasMatch(name));
  var s = 0;
  if (gender == 'female' ? isFemale : isMale) {
    s += 20;
  } else if (gender == 'female' ? isMale : isFemale) {
    s -= 20;
  }
  final q = v['quality'] ?? '';
  final qNum = int.tryParse(q); // Android: 400 = cao, 500 = rất cao
  final quality = '$q $name'.toLowerCase();
  if ((qNum != null && qNum >= 400) || RegExp(r'premium|enhanced|neural|natural|network').hasMatch(quality)) s += 8;
  if ((qNum != null && qNum < 300) || RegExp(r'compact|espeak').hasMatch(quality)) s -= 6;
  if ((v['network_required'] ?? '') == '1') s -= 1; // vẫn dùng được nhưng cần mạng
  if (RegExp(r'en[-_](gb|us)', caseSensitive: false).hasMatch(v['locale'] ?? '')) s += 2;
  return s;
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
