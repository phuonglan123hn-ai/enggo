# Hướng dẫn thêm và sửa bài học

Tài liệu này dành cho người biên soạn nội dung, **không cần biết lập trình**. Toàn bộ nội dung học nằm trong thư mục `assets/content/` dưới dạng tệp JSON — một dạng văn bản có cấu trúc. Bạn chỉ cần một trình soạn thảo văn bản (khuyên dùng **Visual Studio Code**, miễn phí, tự tô màu và báo lỗi JSON).

## 1. Các tệp nội dung

| Tệp | Chứa gì |
|---|---|
| `index.json` | Mục lục: danh sách nhóm chủ đề và thứ tự các Unit |
| `units/uXX_ten.json` | Một Unit: từ vựng và các bài học |
| `phrases.json` | Mẫu câu công việc và mẫu email |
| `placement.json` | Bài test xếp trình độ |

## 2. Quy tắc JSON cần nhớ

1. Chữ luôn nằm trong **dấu ngoặc kép thẳng** `"..."` — không dùng ngoặc kép cong `“ ”`.
2. Các mục trong danh sách cách nhau bằng **dấu phẩy**; mục **cuối cùng không có dấu phẩy**.
3. Nếu trong câu cần dấu ngoặc kép, viết `\"` (ví dụ: `"What do you mean by \"lead time\"?"`).
4. Dấu nháy đơn `'` dùng bình thường: `"It's a pleasure."`
5. Lưu tệp với mã hóa **UTF-8**.

## 3. Thêm một Unit mới

1. Sao chép một tệp có sẵn, ví dụ `units/u11_directions.json`, đổi tên thành `units/u12_ten_chu_de.json`.
2. Sửa các trường ở đầu tệp:

```json
{
  "id": "u12",
  "group": "work",
  "title": "Phỏng vấn xin việc",
  "title_en": "Job Interviews",
  "level": "B1",
  "description": "Giới thiệu kinh nghiệm, trả lời câu hỏi phỏng vấn.",
  "icon": "work",
  "vocabulary": [ ... ],
  "lessons": [ ... ]
}
```

- `id`: mã duy nhất, dạng `u` + số (u12, u13…).
- `group`: một trong `daily` (Giao tiếp hằng ngày), `work` (Công việc), `travel` (Du lịch).
- `level`: `A1`, `A2` hoặc `B1`.
- `icon`: một trong `handshake, phone, restaurant, health, meeting, email, chart, partners, flight, hotel, map, work, school, home`.

3. Mở `index.json`, thêm đường dẫn tệp mới vào danh sách `units` (nhớ dấu phẩy):

```json
"units/u11_directions.json",
"units/u12_ten_chu_de.json"
```

## 4. Thêm từ vựng

Mỗi từ là một mục trong `vocabulary`:

```json
{"id": "u12v01", "word": "interview", "ipa": "/ˈɪntəvjuː/", "pos": "danh từ",
 "meaning": "buổi phỏng vấn", "example": "I have a job interview on Monday.",
 "example_vi": "Tôi có buổi phỏng vấn xin việc vào thứ Hai."}
```

- `id`: mã Unit + `v` + số thứ tự (u12v01, u12v02…). **Không được trùng.**
- `ipa`: phiên âm, đặt trong hai dấu `/ /`. Ứng dụng dùng phiên âm Anh–Anh (tra tại Cambridge hoặc Oxford Learner's Dictionaries).
- `example`: câu ví dụ trong ngữ cảnh người lớn (công việc, gia đình, du lịch). Tránh ví dụ trẻ con.

## 5. Thêm bài học

Mỗi Unit nên có 2–3 bài, mỗi bài dài **5–10 phút** (khoảng 8–10 bước). Một bài học:

```json
{
  "id": "u12l1",
  "title": "Giới thiệu kinh nghiệm",
  "minutes": 8,
  "steps": [ ...các bước... ]
}
```

### Các loại bước (`type`)

**Học từ mới** — liệt kê mã từ đã khai báo trong `vocabulary`:
```json
{"type": "vocab", "words": ["u12v01", "u12v02", "u12v03"]}
```

**Hội thoại mẫu** — mỗi câu có tiếng Anh và bản dịch:
```json
{"type": "dialogue", "title": "Phỏng vấn", "lines": [
  {"speaker": "Interviewer", "en": "Tell me about yourself.", "vi": "Hãy giới thiệu về bản thân."},
  {"speaker": "Ms. Lan", "en": "I have ten years of experience in finance.", "vi": "Tôi có mười năm kinh nghiệm trong ngành tài chính."}
]}
```

**Ngữ pháp** — giải thích ngắn bằng tiếng Việt, kèm ví dụ:
```json
{"type": "grammar", "title": "Thì hiện tại hoàn thành", "explain": "Dùng have/has + V3 để nói kinh nghiệm...",
 "examples": [{"en": "I have worked here for five years.", "vi": "Tôi đã làm ở đây năm năm."}]}
```

**Trắc nghiệm** — `answer` là **vị trí** đáp án đúng, đếm từ 0 (0 = phương án đầu tiên):
```json
{"type": "choice", "question": "Câu nào lịch sự nhất?",
 "options": ["Could you help me?", "Help me.", "You help me now."],
 "answer": 0, "explain": "'Could you...?' là cách nhờ vả lịch sự."}
```

**Điền từ** — câu phải có `___` (ba dấu gạch dưới) ở chỗ trống:
```json
{"type": "fill", "sentence": "I ___ worked here since 2015.", "options": ["have", "has", "am"],
 "answer": 0, "explain": "Chủ ngữ 'I' dùng 'have'."}
```

**Sắp xếp câu** — chỉ cần viết câu đúng (không dấu câu); ứng dụng tự xáo trộn các từ:
```json
{"type": "order", "vi": "Tôi có mười năm kinh nghiệm.", "answer": "I have ten years of experience", "explain": "..."}
```

**Nghe và chọn** — ứng dụng đọc `text`, người học chọn nghĩa đúng:
```json
{"type": "listen", "text": "Tell me about yourself.",
 "options": ["Hãy giới thiệu về bản thân.", "Hãy kể về công ty.", "Hãy nói về gia đình."], "answer": 0, "explain": "..."}
```

**Luyện nói** — người học nghe mẫu (0.85x hoặc chậm 0.6x) rồi đọc lại:
```json
{"type": "speak", "text": "I have ten years of experience in finance.", "vi": "Tôi có mười năm kinh nghiệm trong ngành tài chính."}
```

> Ứng dụng **tự xáo trộn thứ tự phương án** khi hiển thị, nên bạn có thể luôn đặt đáp án đúng ở vị trí 0 cho dễ soạn.

### Viết phần giải thích (`explain`)
- Bằng tiếng Việt, 1–2 câu, nói **vì sao** đáp án đúng.
- Giọng tôn trọng, không chê bai. Tránh: "Sai rồi!", "Dễ thế mà cũng sai". Nên: "'Rise' là động từ bất quy tắc: rise → rose → risen."

## 6. Thêm mẫu câu công việc

Trong `phrases.json`, thêm vào danh mục phù hợp (`email_open`, `email_body`, `email_close`, `meeting_open`, `meeting_close`, `opinion`, `clarify`, `numbers`):

```json
{"id": "p057", "en": "Could we move the meeting to 3 p.m.?", "vi": "Chúng ta dời cuộc họp sang 3 giờ chiều được không?", "note": ""}
```

Mẫu email dài đặt trong `templates`; xuống dòng viết là `\n`.

## 7. Kiểm tra trước khi phát hành

Mở PowerShell tại thư mục dự án và chạy:

```powershell
powershell -ExecutionPolicy Bypass -File tools\validate_content.ps1
```

Công cụ sẽ báo: lỗi cú pháp JSON, mã bị trùng, từ vựng được nhắc trong bài nhưng chưa khai báo, đáp án nằm ngoài phương án, câu điền từ thiếu `___`… Nếu thấy dòng **"Nội dung hợp lệ."** là xong.

Để cập nhật bản mẫu web sau khi sửa nội dung:

```powershell
powershell -ExecutionPolicy Bypass -File tools\build_web_content.ps1
```

## 8. Tiêu chuẩn nội dung

- Tiếng Anh tự nhiên, đúng ngữ pháp; ưu tiên câu người bản xứ thực sự dùng trong công việc.
- Ngữ cảnh người trưởng thành: công sở, gia đình, sức khỏe, du lịch, con cái.
- Mỗi bài tập trung 1 điểm ngữ pháp, không quá 14 từ mới.
- Không dùng tên, nhân vật hoặc nội dung có bản quyền của sách hay ứng dụng khác.
