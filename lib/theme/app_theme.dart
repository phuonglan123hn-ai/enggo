import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'app_colors.dart';

/// Chủ đề giao diện: Be Vietnam Pro, chữ nội dung 17–18, tiêu đề 22–28, giãn dòng 1.5,
/// nút bấm cao tối thiểu 56 dp.
ThemeData buildAppTheme(Brightness brightness) {
  final dark = brightness == Brightness.dark;
  final pal = dark ? AppPalette.dark : AppPalette.light;

  final scheme = dark
      ? ColorScheme.dark(
          primary: const Color(0xFF3F63D8),
          onPrimary: Colors.white,
          secondary: pal.teal,
          onSecondary: const Color(0xFF042F2E),
          tertiary: const Color(0xFFF59E0B),
          onTertiary: const Color(0xFF1C1003),
          error: const Color(0xFFF87171),
          onError: const Color(0xFF1F0505),
          surface: const Color(0xFF131C2E),
          onSurface: const Color(0xFFF1F5F9),
          outline: pal.line,
          surfaceContainerHighest: pal.surface2,
        )
      : ColorScheme.light(
          primary: BrandColors.navy,
          onPrimary: Colors.white,
          secondary: BrandColors.teal,
          onSecondary: Colors.white,
          tertiary: BrandColors.brass,
          onTertiary: Colors.white,
          error: BrandColors.wrong,
          onError: Colors.white,
          surface: Colors.white,
          onSurface: const Color(0xFF0F172A),
          outline: pal.line,
          surfaceContainerHighest: pal.surface2,
        );

  final base = ThemeData(useMaterial3: true, colorScheme: scheme, brightness: brightness);
  TextStyle f(double size, FontWeight w, double h) =>
      GoogleFonts.beVietnamPro(fontSize: size, fontWeight: w, height: h, letterSpacing: 0);

  final text = GoogleFonts.beVietnamProTextTheme(base.textTheme)
      .copyWith(
        headlineMedium: f(28, FontWeight.w700, 1.25),
        headlineSmall: f(24, FontWeight.w700, 1.25),
        titleLarge: f(22, FontWeight.w700, 1.3),
        titleMedium: f(18, FontWeight.w600, 1.4),
        bodyLarge: f(18, FontWeight.w400, 1.5),
        bodyMedium: f(17, FontWeight.w400, 1.5),
        bodySmall: f(15, FontWeight.w400, 1.45),
        labelLarge: f(17, FontWeight.w600, 1.2),
        labelMedium: f(14, FontWeight.w500, 1.2),
      )
      .apply(bodyColor: scheme.onSurface, displayColor: scheme.onSurface);

  final shape = RoundedRectangleBorder(borderRadius: BorderRadius.circular(14));

  return base.copyWith(
    textTheme: text,
    scaffoldBackgroundColor: pal.page,
    extensions: [pal],
    appBarTheme: AppBarTheme(
      backgroundColor: pal.page,
      foregroundColor: scheme.onSurface,
      elevation: 0,
      scrolledUnderElevation: 0,
      titleTextStyle: text.titleLarge,
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        minimumSize: const Size.fromHeight(56),
        shape: shape,
        textStyle: text.labelLarge,
        backgroundColor: scheme.primary,
        foregroundColor: scheme.onPrimary,
        disabledBackgroundColor: scheme.primary.withValues(alpha: 0.4),
        disabledForegroundColor: Colors.white.withValues(alpha: 0.85),
      ),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: OutlinedButton.styleFrom(
        minimumSize: const Size(56, 56),
        shape: shape,
        side: BorderSide(color: pal.line, width: 1.5),
        foregroundColor: pal.link,
        textStyle: text.labelLarge,
        padding: const EdgeInsets.symmetric(horizontal: 16),
      ),
    ),
    textButtonTheme: TextButtonThemeData(
      style: TextButton.styleFrom(
        minimumSize: const Size(56, 56),
        foregroundColor: pal.link,
        textStyle: text.labelLarge,
      ),
    ),
    iconButtonTheme: IconButtonThemeData(
      style: IconButton.styleFrom(minimumSize: const Size(56, 56), foregroundColor: scheme.onSurface),
    ),
    navigationBarTheme: NavigationBarThemeData(
      height: 76,
      backgroundColor: scheme.surface,
      surfaceTintColor: Colors.transparent,
      indicatorColor: scheme.primary.withValues(alpha: 0.14),
      labelTextStyle: WidgetStateProperty.resolveWith((s) {
        final sel = s.contains(WidgetState.selected);
        return text.labelMedium!.copyWith(
          fontWeight: sel ? FontWeight.w700 : FontWeight.w500,
          color: sel ? pal.link : pal.ink2,
        );
      }),
      iconTheme: WidgetStateProperty.resolveWith((s) {
        final sel = s.contains(WidgetState.selected);
        return IconThemeData(color: sel ? pal.link : pal.ink2, size: 26);
      }),
    ),
    dividerTheme: DividerThemeData(color: pal.line, space: 1, thickness: 1),
    snackBarTheme: SnackBarThemeData(
      behavior: SnackBarBehavior.floating,
      backgroundColor: dark ? const Color(0xFFF1F5F9) : const Color(0xFF0F172A),
      contentTextStyle: text.bodyMedium!.copyWith(color: dark ? const Color(0xFF0F172A) : Colors.white),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
    ),
    progressIndicatorTheme: ProgressIndicatorThemeData(color: pal.teal, linearTrackColor: pal.surface2),
    pageTransitionsTheme: const PageTransitionsTheme(builders: {
      TargetPlatform.android: FadeUpwardsPageTransitionsBuilder(),
    }),
    dialogTheme: DialogThemeData(
      backgroundColor: scheme.surface,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
      titleTextStyle: text.titleLarge,
      contentTextStyle: text.bodyMedium!.copyWith(color: pal.ink2),
    ),
  );
}
