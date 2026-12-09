"""Tạo file giọng đọc cho mọi câu trong audio_script.csv bằng Kokoro (AI mã nguồn mở, chạy trên máy).

Giọng nữ mặc định của EngGo: af_heart (chọn sau khi so với mẫu giọng Anh–Mỹ và nghe thử).
Cài đặt một lần (xem RECORDING_GUIDE.md mục 6):
    %USERPROFILE%\\.enggo-tts\\venv  — Python 3.12 + kokoro-onnx, soundfile, lameenc, numpy
    %USERPROFILE%\\.enggo-tts\\model — kokoro-v1.0.onnx, voices-v1.0.bin

Chạy (bỏ qua câu đã có file; thêm --force để tạo lại):
    %USERPROFILE%\\.enggo-tts\\venv\\Scripts\\python.exe tools\\generate_audio_kokoro.py --gender female
"""
import argparse, csv, json, os, sys, time
import numpy as np, lameenc
from kokoro_onnx import Kokoro

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
MODEL = os.path.expanduser(os.path.join("~", ".enggo-tts", "model"))
DEFAULT_VOICE = {"female": "af_heart:1", "male": "am_michael:1"}
LABEL = {"female": "Heart", "male": "Michael"}

p = argparse.ArgumentParser()
p.add_argument("--gender", choices=["female", "male"], default="female")
p.add_argument("--voice", help="ví dụ af_heart:0.6+af_jessica:0.4")
p.add_argument("--speed", type=float, default=0.88, help="nhịp chậm, rõ như '0.85x' — app phát nguyên tốc độ")
p.add_argument("--limit", type=int, default=0)
p.add_argument("--force", action="store_true")
a = p.parse_args()

k = Kokoro(os.path.join(MODEL, "kokoro-v1.0.onnx"), os.path.join(MODEL, "voices-v1.0.bin"))
spec = a.voice or DEFAULT_VOICE[a.gender]
style = sum(float(w) * k.get_voice_style(n) for n, w in (x.split(":") for x in spec.split("+")))

rows = list(csv.DictReader(open(os.path.join(ROOT, "audio_script.csv"), encoding="utf-8-sig")))
out_dir = os.path.join(ROOT, "assets", "audio", a.gender)
os.makedirs(out_dir, exist_ok=True)

def to_mp3(samples, sr):
    enc = lameenc.Encoder()
    enc.set_bit_rate(64); enc.set_in_sample_rate(sr); enc.set_channels(1); enc.set_quality(2)
    pad = np.zeros(int(sr * 0.12), dtype=np.float32)  # khoảng lặng ngắn đầu/cuối cho tự nhiên
    pcm = (np.clip(np.concatenate([pad, samples, pad]), -1, 1) * 32767).astype("<i2").tobytes()
    return enc.encode(pcm) + enc.flush()

done = skipped = failed = 0
t0 = time.time()
for r in rows:
    if a.limit and done >= a.limit:
        break
    path = os.path.join(out_dir, r["file"])
    if os.path.exists(path) and not a.force:
        skipped += 1
        continue
    try:
        samples, sr = k.create(r["text"], voice=style, speed=a.speed, lang="en-us")
        with open(path, "wb") as f:
            f.write(to_mp3(samples, sr))
        done += 1
        if done % 50 == 0:
            print(f"{done} câu… ({time.time() - t0:.0f}s)", flush=True)
    except Exception as e:  # một câu lỗi không làm dừng cả bộ
        failed += 1
        print(f"LỖI {r['file']}: {r['text']} — {e}", file=sys.stderr, flush=True)

# Ghi nguồn giọng để app hiển thị trung thực là giọng AI.
info = {"type": "ai", "provider": "Kokoro, mã nguồn mở Apache 2.0", "voice": spec, "label": LABEL[a.gender] if not a.voice else spec}
json.dump(info, open(os.path.join(out_dir, "voice.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(f"Xong: tạo mới {done}, đã có {skipped}, lỗi {failed}, {time.time() - t0:.0f} giây.")
