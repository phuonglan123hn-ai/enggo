import 'package:flutter/material.dart';

import '../theme/app_colors.dart';

/// Minh họa vector phong cách người lớn: bàn làm việc với máy tính, sổ tay, tách cà phê.
class DeskIllustration extends StatelessWidget {
  const DeskIllustration({super.key});
  @override
  Widget build(BuildContext context) => Semantics(
        label: 'Bàn làm việc với máy tính, sổ tay và tách cà phê',
        image: true,
        child: AspectRatio(aspectRatio: 360 / 230, child: CustomPaint(painter: _DeskPainter())),
      );
}

class _DeskPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(size.width / 360, size.height / 230);
    final p = Paint();
    void rect(double x, double y, double w, double h, Color c, [double r = 0]) {
      p.color = c;
      canvas.drawRRect(RRect.fromRectAndRadius(Rect.fromLTWH(x, y, w, h), Radius.circular(r)), p);
    }

    rect(0, 0, 360, 230, BrandColors.navy);
    p.color = const Color(0xFF24449A);
    canvas.drawCircle(const Offset(292, 56), 70, p);
    p.color = const Color(0xFF2A4CA6);
    canvas.drawCircle(const Offset(292, 56), 44, p);
    rect(0, 176, 360, 54, const Color(0xFF162E6E));
    rect(0, 172, 360, 8, BrandColors.teal);

    // Máy tính xách tay.
    rect(64, 58, 170, 108, const Color(0xFF0B1838), 10);
    rect(72, 66, 154, 92, const Color(0xFFF7F8FB), 5);
    rect(84, 80, 78, 9, BrandColors.navy, 4.5);
    rect(84, 96, 120, 7, const Color(0xFFCBD5E1), 3.5);
    rect(84, 109, 104, 7, const Color(0xFFCBD5E1), 3.5);
    rect(84, 126, 62, 20, BrandColors.teal, 10);
    rect(152, 126, 56, 20, const Color(0xFFE2E8F0), 10);
    p.color = const Color(0xFFC7D2FE);
    canvas.drawPath(Path()..moveTo(50, 166)..lineTo(248, 166)..lineTo(258, 176)..lineTo(40, 176)..close(), p);
    rect(40, 176, 218, 4, const Color(0xFF94A3B8));

    // Sổ tay.
    canvas.save();
    canvas.translate(290, 160);
    canvas.rotate(-0.14);
    canvas.translate(-290, -160);
    rect(252, 138, 78, 30, const Color(0xFFF7F8FB), 4);
    rect(252, 138, 78, 6, BrandColors.brass);
    final line = Paint()
      ..color = const Color(0xFF94A3B8)
      ..strokeWidth = 3
      ..strokeCap = StrokeCap.round;
    canvas.drawLine(const Offset(262, 152), const Offset(318, 152), line);
    canvas.drawLine(const Offset(262, 160), const Offset(302, 160), line);
    canvas.restore();

    // Tách cà phê.
    rect(208, 140, 30, 34, BrandColors.brass, 6);
    rect(208, 140, 12, 34, const Color(0xFFB45309), 6);
    final handle = Paint()
      ..color = BrandColors.brass
      ..style = PaintingStyle.stroke
      ..strokeWidth = 4;
    canvas.drawArc(const Rect.fromLTWH(232, 148, 12, 12), -1.57, 3.14, false, handle);
    final steam = Paint()
      ..color = const Color(0xB3E0E7FF)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2.5
      ..strokeCap = StrokeCap.round;
    for (final x in [216.0, 226.0]) {
      canvas.drawPath(
          Path()
            ..moveTo(x, 130)
            ..quadraticBezierTo(x - 5, 124, x, 120)
            ..quadraticBezierTo(x + 5, 116, x, 112),
          steam);
    }

    // Bong bóng lời thoại.
    rect(246, 40, 74, 40, const Color(0xFFF7F8FB), 12);
    p.color = const Color(0xFFF7F8FB);
    canvas.drawPath(Path()..moveTo(262, 79)..lineTo(256, 92)..lineTo(274, 79)..close(), p);
    final tp = TextPainter(
      text: const TextSpan(
          text: 'Hello', style: TextStyle(color: BrandColors.navy, fontSize: 17, fontWeight: FontWeight.w700)),
      textDirection: TextDirection.ltr,
    )..layout();
    tp.paint(canvas, Offset(283 - tp.width / 2, 60 - tp.height / 2));
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

/// Biểu tượng hoàn thành điềm tĩnh (không pháo hoa).
class CompletionEmblem extends StatelessWidget {
  const CompletionEmblem({super.key, this.size = 96});
  final double size;
  @override
  Widget build(BuildContext context) => SizedBox(
        width: size,
        height: size,
        child: CustomPaint(painter: _EmblemPainter(context.pal.teal)),
      );
}

class _EmblemPainter extends CustomPainter {
  _EmblemPainter(this.color);
  final Color color;
  @override
  void paint(Canvas canvas, Size s) {
    final c = s.center(Offset.zero), r = s.width / 2;
    canvas.drawCircle(
        c,
        r - 2,
        Paint()
          ..color = color.withValues(alpha: 0.25)
          ..style = PaintingStyle.stroke
          ..strokeWidth = 4);
    canvas.drawCircle(c, r * 0.75, Paint()..color = BrandColors.teal);
    final k = s.width / 96;
    canvas.drawPath(
      Path()
        ..moveTo(33 * k, 49 * k)
        ..lineTo(43 * k, 59 * k)
        ..lineTo(63 * k, 37 * k),
      Paint()
        ..color = Colors.white
        ..style = PaintingStyle.stroke
        ..strokeWidth = 6 * k
        ..strokeCap = StrokeCap.round
        ..strokeJoin = StrokeJoin.round,
    );
  }

  @override
  bool shouldRepaint(covariant _EmblemPainter old) => old.color != color;
}
