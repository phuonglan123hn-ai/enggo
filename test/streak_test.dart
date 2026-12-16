import 'package:enggo/services/shuffle.dart';
import 'package:enggo/services/speech_service.dart';
import 'package:enggo/services/streak.dart';
import 'package:flutter_test/flutter_test.dart';

// Lưu ý: 07/12/2026 là Thứ Hai.
DateTime d(int month, int day) => DateTime(2026, month, day, 9);

void main() {
  group('computeStreak', () {
    test('chưa học ngày nào → 0', () {
      expect(computeStreak(studiedDays: {}, restDays: {}, now: d(12, 9)).days, 0);
    });

    test('học liên tục 3 ngày', () {
      final r = computeStreak(studiedDays: {'2026-12-07', '2026-12-08', '2026-12-09'}, restDays: {}, now: d(12, 9));
      expect(r.days, 3);
      expect(r.autoRestDays, isEmpty);
    });

    test('hôm nay chưa học thì chưa làm đứt chuỗi', () {
      final r = computeStreak(studiedDays: {'2026-12-07', '2026-12-08'}, restDays: {}, now: d(12, 9));
      expect(r.days, 2);
      expect(r.autoRestDays, isEmpty);
    });

    test('bỏ lỡ 1 ngày → tự tính là ngày nghỉ, giữ chuỗi', () {
      final r = computeStreak(studiedDays: {'2026-12-07', '2026-12-09'}, restDays: {}, now: d(12, 9));
      expect(r.days, 2);
      expect(r.autoRestDays, {'2026-12-08'});
    });

    test('bỏ lỡ 3 ngày trong cùng tuần → đứt chuỗi', () {
      final r = computeStreak(studiedDays: {'2026-12-07', '2026-12-11'}, restDays: {}, now: d(12, 11));
      expect(r.days, 1);
    });

    test('hạn mức ngày nghỉ tính riêng cho từng tuần', () {
      // T7, CN tuần trước + T2 tuần này đều nghỉ: mỗi tuần không quá 2 ngày.
      final r = computeStreak(studiedDays: {'2026-12-04', '2026-12-08'}, restDays: {}, now: d(12, 8));
      expect(r.days, 2);
      expect(r.autoRestDays, {'2026-12-05', '2026-12-06', '2026-12-07'});
    });

    test('ngày nghỉ chủ động dùng chung hạn mức', () {
      final r = computeStreak(
        studiedDays: {'2026-12-06', '2026-12-10'},
        restDays: {'2026-12-07', '2026-12-08'},
        now: d(12, 10),
      );
      expect(r.days, 1); // 09/12 bỏ lỡ nhưng tuần đã hết 2 lượt nghỉ
    });

    test('restDaysInWeek chỉ đếm trong tuần hiện tại', () {
      expect(restDaysInWeek({'2026-12-06', '2026-12-07', '2026-12-13'}, d(12, 9)), 2);
    });
  });

  group('shuffledOrder', () {
    test('cố định theo hạt giống và là một hoán vị', () {
      final a = shuffledOrder(4, 'u01l1-3');
      expect(a, shuffledOrder(4, 'u01l1-3'));
      expect([...a]..sort(), [0, 1, 2, 3]);
    });

    test('không bao giờ trả về đúng thứ tự gốc', () {
      for (var i = 0; i < 200; i++) {
        final o = shuffledOrder(3, 'seed-$i');
        expect(o, isNot([0, 1, 2]));
      }
    });
  });

  test('audioKey khớp với tools/export_audio_script.ps1', () {
    expect(audioKey('introduce'), '79185236');
    expect(audioKey('  Let me introduce my colleague,   Mr. Lam. '), '6b8e7efb');
    // Giá trị băm lớn: trên web (số thực JS) phép nhân trực tiếp từng cho kết quả sai.
    expect(audioKey('Hello, nice to meet you.'), 'c8877079');
    expect(audioKey("What's the Wi-Fi password?"), 'c8f728fa');
  });

  test('compareSpeech so khớp từng từ, bỏ qua dấu câu và hoa thường', () {
    final r = compareSpeech('Could you say that again, please?', 'could you say it again please');
    expect(r.words.length, 6);
    expect(r.words.where((w) => !w.$2).map((w) => w.$1), ['that']);
    expect(r.ratio, closeTo(5 / 6, 1e-9));
  });
}
