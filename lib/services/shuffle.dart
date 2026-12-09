/// Xáo trộn cố định theo "hạt giống": cùng một câu hỏi luôn có cùng thứ tự phương án,
/// nên khi người học thoát ra và học tiếp, màn hình không bị đổi chỗ.
library;

int _fnv1a(String s) {
  var h = 0x811c9dc5;
  for (final c in s.codeUnits) {
    h ^= c;
    h = (h * 0x01000193) & 0xFFFFFFFF;
  }
  return h;
}

/// Trả về hoán vị của 0..n-1.
List<int> shuffledOrder(int n, String seed) {
  final idx = List<int>.generate(n, (i) => i);
  var x = _fnv1a(seed);
  for (var i = n - 1; i > 0; i--) {
    x = (x * 1103515245 + 12345) & 0x7FFFFFFF;
    final j = x % (i + 1);
    final t = idx[i];
    idx[i] = idx[j];
    idx[j] = t;
  }
  // Với bài sắp xếp câu, tránh trường hợp thứ tự xáo trùng với đáp án.
  if (n > 1 && List.generate(n, (i) => i).every((i) => idx[i] == i)) {
    idx.add(idx.removeAt(0));
  }
  return idx;
}
