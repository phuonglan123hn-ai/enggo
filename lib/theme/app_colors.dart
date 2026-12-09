import 'package:flutter/material.dart';

/// Màu thương hiệu cố định.
class BrandColors {
  BrandColors._();
  static const navy = Color(0xFF1E3A8A);
  static const teal = Color(0xFF0F766E);
  static const brass = Color(0xFFD97706);
  static const correct = Color(0xFF16A34A);
  static const wrong = Color(0xFFDC2626);
  static const navyDark = Color(0xFF0B1120);
}

/// Các màu bổ sung cho từng chế độ sáng/tối (đều đạt tương phản WCAG AA cho chữ).
@immutable
class AppPalette extends ThemeExtension<AppPalette> {
  const AppPalette({
    required this.page,
    required this.band,
    required this.ink2,
    required this.line,
    required this.link,
    required this.teal,
    required this.brassText,
    required this.okBg,
    required this.badBg,
    required this.okText,
    required this.badText,
    required this.surface2,
  });

  /// Nền trang.
  final Color page;

  /// Dải màu đậm ở đầu Trang chủ.
  final Color band;

  /// Chữ phụ (xám đậm, không dùng xám nhạt).
  final Color ink2;
  final Color line;

  /// Màu chữ cho nút phụ, liên kết, mục đang chọn.
  final Color link;
  final Color teal;
  final Color brassText;
  final Color okBg;
  final Color badBg;
  final Color okText;
  final Color badText;
  final Color surface2;

  static const light = AppPalette(
    page: Color(0xFFF7F8FB),
    band: BrandColors.navy,
    ink2: Color(0xFF334155),
    line: Color(0xFFCFD6E3),
    link: BrandColors.navy,
    teal: BrandColors.teal,
    brassText: Color(0xFFB45309),
    okBg: Color(0xFFECFDF3),
    badBg: Color(0xFFFEF2F2),
    okText: Color(0xFF166534),
    badText: Color(0xFFB91C1C),
    surface2: Color(0xFFEEF2F9),
  );

  static const dark = AppPalette(
    page: BrandColors.navyDark,
    band: Color(0xFF12204A),
    ink2: Color(0xFFCBD5E1),
    line: Color(0xFF2C3A5C),
    link: Color(0xFFA5BEFF),
    teal: Color(0xFF2DD4BF),
    brassText: Color(0xFFFBBF24),
    okBg: Color(0xFF0D2A1B),
    badBg: Color(0xFF2E1416),
    okText: Color(0xFF4ADE80),
    badText: Color(0xFFFCA5A5),
    surface2: Color(0xFF1B2640),
  );

  @override
  AppPalette copyWith() => this;

  @override
  AppPalette lerp(covariant ThemeExtension<AppPalette>? other, double t) {
    if (other is! AppPalette) return this;
    Color l(Color a, Color b) => Color.lerp(a, b, t)!;
    return AppPalette(
      page: l(page, other.page),
      band: l(band, other.band),
      ink2: l(ink2, other.ink2),
      line: l(line, other.line),
      link: l(link, other.link),
      teal: l(teal, other.teal),
      brassText: l(brassText, other.brassText),
      okBg: l(okBg, other.okBg),
      badBg: l(badBg, other.badBg),
      okText: l(okText, other.okText),
      badText: l(badText, other.badText),
      surface2: l(surface2, other.surface2),
    );
  }
}

extension ThemeX on BuildContext {
  AppPalette get pal => Theme.of(this).extension<AppPalette>()!;
  TextTheme get tt => Theme.of(this).textTheme;
  ColorScheme get cs => Theme.of(this).colorScheme;
}
