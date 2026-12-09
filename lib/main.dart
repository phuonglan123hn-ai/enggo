import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:provider/provider.dart';

import 'app_config.dart';
import 'screens/onboarding_screen.dart';
import 'screens/shell.dart';
import 'services/content_repository.dart';
import 'services/progress_store.dart';
import 'services/reminder_service.dart';
import 'services/speech_service.dart';
import 'state/app_state.dart';
import 'theme/app_theme.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  try {
    final content = await const ContentRepository().load();
    final store = await ProgressStore.open();
    final reminders = ReminderService();
    try {
      await reminders.init();
    } catch (_) {
      // Nhắc học là tính năng phụ; lỗi khởi tạo không được chặn việc học.
    }
    final speech = SpeechService();
    await speech.loadRecordings();
    final state = AppState(content: content, store: store, speech: speech, reminders: reminders);
    runApp(ChangeNotifierProvider.value(value: state, child: const EngGoApp()));
  } catch (e) {
    runApp(_LoadErrorApp(error: e.toString()));
  }
}

class EngGoApp extends StatelessWidget {
  const EngGoApp({super.key});

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    return MaterialApp(
      title: AppConfig.appName,
      debugShowCheckedModeBanner: false,
      theme: buildAppTheme(Brightness.light),
      darkTheme: buildAppTheme(Brightness.dark),
      themeMode: app.themeMode,
      locale: const Locale('vi'),
      supportedLocales: const [Locale('vi'), Locale('en')],
      localizationsDelegates: GlobalMaterialLocalizations.delegates,
      // Cỡ chữ trong Cài đặt (Vừa / Lớn / Rất lớn) nhân với cỡ chữ hệ thống, áp dụng toàn app.
      builder: (context, child) {
        final mq = MediaQuery.of(context);
        final system = mq.textScaler.scale(17) / 17;
        return MediaQuery(
          data: mq.copyWith(textScaler: TextScaler.linear((system * app.fontScale).clamp(0.85, 2.2))),
          child: child!,
        );
      },
      home: app.progress.onboarded ? const AppShell() : const OnboardingFlow(),
    );
  }
}

class _LoadErrorApp extends StatelessWidget {
  const _LoadErrorApp({required this.error});
  final String error;

  @override
  Widget build(BuildContext context) => MaterialApp(
        debugShowCheckedModeBanner: false,
        home: Scaffold(
          body: SafeArea(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                const Text('Không tải được nội dung bài học',
                    style: TextStyle(fontSize: 24, fontWeight: FontWeight.w700)),
                const SizedBox(height: 12),
                const Text('Vui lòng kiểm tra lại các tệp trong assets/content (xem CONTENT_GUIDE.md).',
                    style: TextStyle(fontSize: 17, height: 1.5)),
                const SizedBox(height: 12),
                Text(error, style: const TextStyle(fontSize: 15, color: Color(0xFF334155))),
              ]),
            ),
          ),
        ),
      );
}
