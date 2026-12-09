import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../services/shuffle.dart';
import '../state/app_state.dart';
import '../theme/app_colors.dart';
import '../widgets/common.dart';

/// Bài kiểm tra xếp trình độ: không giới hạn thời gian, không chấm đúng/sai từng câu
/// (để người học không áp lực). Dùng cho cả lúc bắt đầu và khi làm lại từ Hồ sơ.
class PlacementScreen extends StatefulWidget {
  const PlacementScreen({super.key, required this.onDone, this.onCancel});

  /// Trả về trình độ: 'A1' | 'A2' | 'B1'.
  final ValueChanged<String> onDone;
  final VoidCallback? onCancel;

  @override
  State<PlacementScreen> createState() => _PlacementScreenState();
}

class _PlacementScreenState extends State<PlacementScreen> {
  int _i = 0;
  final Map<int, int> _answers = {};

  @override
  Widget build(BuildContext context) {
    final app = context.read<AppState>();
    final qs = app.content.placement;
    final q = qs[_i];
    final order = shuffledOrder(q.options.length, 'placement-$_i');
    final picked = _answers[_i];

    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          tooltip: _i == 0 ? 'Quay lại' : 'Câu trước',
          icon: const Icon(Icons.arrow_back),
          onPressed: () {
            if (_i > 0) {
              setState(() => _i--);
            } else {
              widget.onCancel?.call();
            }
          },
        ),
        title: Text('Câu ${_i + 1}/${qs.length}'),
      ),
      body: Column(children: [
        LinearProgressIndicator(value: (_i + 1) / qs.length, minHeight: 6),
        Expanded(
          child: ListView(padding: const EdgeInsets.all(16), children: [
            Text('Không giới hạn thời gian. Nếu chưa chắc, bạn cứ chọn "Tôi chưa biết".',
                style: context.tt.bodySmall!.copyWith(color: context.pal.ink2)),
            const SizedBox(height: 14),
            Text(q.question, style: context.tt.titleLarge),
            const SizedBox(height: 16),
            for (final oi in order) ...[
              OptionTile(
                title: q.options[oi],
                selected: picked == oi,
                onTap: () => setState(() => _answers[_i] = oi),
              ),
              const SizedBox(height: 10),
            ],
            OptionTile(
              title: 'Tôi chưa biết',
              muted: true,
              selected: picked == -1,
              onTap: () => setState(() => _answers[_i] = -1),
            ),
          ]),
        ),
        BottomActions(children: [
          PrimaryButton(
            label: _i == qs.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo',
            onPressed: picked == null
                ? null
                : () {
                    if (_i < qs.length - 1) {
                      setState(() => _i++);
                    } else {
                      widget.onDone(app.scorePlacement(_answers));
                    }
                  },
          ),
        ]),
      ]),
    );
  }
}
