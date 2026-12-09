window.ENGGO_CONTENT = {
"index": {
  "version": 1,
  "groups": [
    {"id": "daily", "title": "Giao tiếp hằng ngày", "goal": "daily"},
    {"id": "work", "title": "Công việc", "goal": "work"},
    {"id": "travel", "title": "Du lịch", "goal": "travel"}
  ],
  "units": [
    "units/u01_greetings.json",
    "units/u02_phone.json",
    "units/u03_dining_shopping.json",
    "units/u04_health.json",
    "units/u05_meetings.json",
    "units/u06_emails.json",
    "units/u07_reports.json",
    "units/u08_partners.json",
    "units/u09_airport.json",
    "units/u10_hotel.json",
    "units/u11_directions.json"
  ],
  "phrases": "phrases.json",
  "placement": "placement.json"
}
,
"units": [
{
  "id": "u01",
  "group": "daily",
  "title": "Chào hỏi và giới thiệu bản thân",
  "title_en": "Greetings & Introductions",
  "level": "A1",
  "description": "Chào hỏi lịch sự, giới thiệu tên, nghề nghiệp, gia đình và sở thích.",
  "icon": "handshake",
  "vocabulary": [
    {"id": "u01v01", "word": "introduce", "ipa": "/ˌɪntrəˈdjuːs/", "pos": "động từ", "meaning": "giới thiệu", "example": "Let me introduce my colleague, Mr. Lam.", "example_vi": "Để tôi giới thiệu đồng nghiệp của tôi, anh Lâm."},
    {"id": "u01v02", "word": "colleague", "ipa": "/ˈkɒliːɡ/", "pos": "danh từ", "meaning": "đồng nghiệp", "example": "My colleagues and I have lunch together on Fridays.", "example_vi": "Tôi và các đồng nghiệp ăn trưa cùng nhau vào thứ Sáu."},
    {"id": "u01v03", "word": "pleasure", "ipa": "/ˈpleʒə(r)/", "pos": "danh từ", "meaning": "niềm vinh hạnh, niềm vui", "example": "It's a pleasure to meet you.", "example_vi": "Rất hân hạnh được gặp anh/chị."},
    {"id": "u01v04", "word": "surname", "ipa": "/ˈsɜːneɪm/", "pos": "danh từ", "meaning": "họ", "example": "My surname is Nguyen, and my first name is Hoa.", "example_vi": "Họ của tôi là Nguyễn, tên là Hoa."},
    {"id": "u01v05", "word": "first name", "ipa": "/ˈfɜːst neɪm/", "pos": "danh từ", "meaning": "tên (gọi)", "example": "Please call me by my first name, Minh.", "example_vi": "Cứ gọi tôi bằng tên, Minh."},
    {"id": "u01v06", "word": "occupation", "ipa": "/ˌɒkjuˈpeɪʃn/", "pos": "danh từ", "meaning": "nghề nghiệp", "example": "Please write your occupation on the form.", "example_vi": "Vui lòng ghi nghề nghiệp của bạn vào mẫu đơn."},
    {"id": "u01v07", "word": "company", "ipa": "/ˈkʌmpəni/", "pos": "danh từ", "meaning": "công ty", "example": "I have worked for this company for fifteen years.", "example_vi": "Tôi đã làm việc cho công ty này mười lăm năm."},
    {"id": "u01v08", "word": "department", "ipa": "/dɪˈpɑːtmənt/", "pos": "danh từ", "meaning": "phòng, ban", "example": "She works in the finance department.", "example_vi": "Chị ấy làm ở phòng tài chính."},
    {"id": "u01v09", "word": "manager", "ipa": "/ˈmænɪdʒə(r)/", "pos": "danh từ", "meaning": "người quản lý, trưởng phòng", "example": "I'm the sales manager for the northern region.", "example_vi": "Tôi là trưởng phòng kinh doanh khu vực phía Bắc."},
    {"id": "u01v10", "word": "accountant", "ipa": "/əˈkaʊntənt/", "pos": "danh từ", "meaning": "kế toán viên", "example": "My wife is an accountant at a bank.", "example_vi": "Vợ tôi là kế toán ở một ngân hàng."},
    {"id": "u01v11", "word": "engineer", "ipa": "/ˌendʒɪˈnɪə(r)/", "pos": "danh từ", "meaning": "kỹ sư", "example": "He has been a civil engineer for twenty years.", "example_vi": "Anh ấy làm kỹ sư xây dựng đã hai mươi năm."},
    {"id": "u01v12", "word": "hometown", "ipa": "/ˈhəʊmtaʊn/", "pos": "danh từ", "meaning": "quê nhà", "example": "My hometown is a small city near the sea.", "example_vi": "Quê tôi là một thành phố nhỏ gần biển."},
    {"id": "u01v13", "word": "married", "ipa": "/ˈmærid/", "pos": "tính từ", "meaning": "đã kết hôn", "example": "I'm married with two children.", "example_vi": "Tôi đã lập gia đình và có hai con."},
    {"id": "u01v14", "word": "retire", "ipa": "/rɪˈtaɪə(r)/", "pos": "động từ", "meaning": "nghỉ hưu", "example": "My father retired last year.", "example_vi": "Bố tôi đã nghỉ hưu năm ngoái."},
    {"id": "u01v15", "word": "hobby", "ipa": "/ˈhɒbi/", "pos": "danh từ", "meaning": "sở thích", "example": "My hobby is gardening at the weekend.", "example_vi": "Sở thích của tôi là làm vườn vào cuối tuần."},
    {"id": "u01v16", "word": "neighbour", "ipa": "/ˈneɪbə(r)/", "pos": "danh từ", "meaning": "hàng xóm", "example": "Our new neighbours are very friendly.", "example_vi": "Hàng xóm mới của chúng tôi rất thân thiện."},
    {"id": "u01v17", "word": "nice", "ipa": "/naɪs/", "pos": "tính từ", "meaning": "tốt, dễ chịu", "example": "Nice to meet you, too.", "example_vi": "Tôi cũng rất vui được gặp anh/chị."},
    {"id": "u01v18", "word": "nationality", "ipa": "/ˌnæʃəˈnæləti/", "pos": "danh từ", "meaning": "quốc tịch", "example": "What nationality is your business partner?", "example_vi": "Đối tác của anh mang quốc tịch nước nào?"},
    {"id": "u01v19", "word": "business card", "ipa": "/ˈbɪznəs kɑːd/", "pos": "danh từ", "meaning": "danh thiếp", "example": "Here is my business card.", "example_vi": "Đây là danh thiếp của tôi."},
    {"id": "u01v20", "word": "experience", "ipa": "/ɪkˈspɪəriəns/", "pos": "danh từ", "meaning": "kinh nghiệm", "example": "I have ten years of experience in logistics.", "example_vi": "Tôi có mười năm kinh nghiệm trong ngành hậu cần."},
    {"id": "u01v21", "word": "responsible", "ipa": "/rɪˈspɒnsəbl/", "pos": "tính từ", "meaning": "chịu trách nhiệm", "example": "I'm responsible for training new staff.", "example_vi": "Tôi chịu trách nhiệm đào tạo nhân viên mới."},
    {"id": "u01v22", "word": "currently", "ipa": "/ˈkʌrəntli/", "pos": "trạng từ", "meaning": "hiện tại, hiện nay", "example": "I'm currently working on a new project.", "example_vi": "Hiện tôi đang làm một dự án mới."},
    {"id": "u01v23", "word": "originally", "ipa": "/əˈrɪdʒənəli/", "pos": "trạng từ", "meaning": "vốn dĩ, gốc là", "example": "I live in Hanoi, but I'm originally from Hue.", "example_vi": "Tôi sống ở Hà Nội nhưng quê gốc ở Huế."},
    {"id": "u01v24", "word": "family", "ipa": "/ˈfæməli/", "pos": "danh từ", "meaning": "gia đình", "example": "I like spending Sunday with my family.", "example_vi": "Tôi thích dành ngày Chủ nhật cho gia đình."},
    {"id": "u01v25", "word": "grandchild", "ipa": "/ˈɡræntʃaɪld/", "pos": "danh từ", "meaning": "cháu (của ông bà)", "example": "My first grandchild was born in May.", "example_vi": "Đứa cháu đầu tiên của tôi chào đời vào tháng Năm."},
    {"id": "u01v26", "word": "recently", "ipa": "/ˈriːsntli/", "pos": "trạng từ", "meaning": "gần đây", "example": "I recently started learning English again.", "example_vi": "Gần đây tôi bắt đầu học lại tiếng Anh."},
    {"id": "u01v27", "word": "weekend", "ipa": "/ˌwiːkˈend/", "pos": "danh từ", "meaning": "cuối tuần", "example": "What do you usually do at the weekend?", "example_vi": "Anh/chị thường làm gì vào cuối tuần?"},
    {"id": "u01v28", "word": "remember", "ipa": "/rɪˈmembə(r)/", "pos": "động từ", "meaning": "nhớ", "example": "Sorry, I don't remember your name.", "example_vi": "Xin lỗi, tôi không nhớ tên anh/chị."}
  ],
  "lessons": [
    {
      "id": "u01l1",
      "title": "Rất vui được gặp anh/chị",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u01v01", "u01v02", "u01v03", "u01v04", "u01v05", "u01v06", "u01v07", "u01v08", "u01v09", "u01v10", "u01v11", "u01v17", "u01v19", "u01v28"]},
        {"type": "dialogue", "title": "Gặp đối tác lần đầu", "lines": [
          {"speaker": "Mr. Hai", "en": "Good morning. I'm Hai, the sales manager.", "vi": "Chào buổi sáng. Tôi là Hải, trưởng phòng kinh doanh."},
          {"speaker": "Ms. Clark", "en": "Good morning. I'm Sarah Clark. It's a pleasure to meet you.", "vi": "Chào buổi sáng. Tôi là Sarah Clark. Rất hân hạnh được gặp anh."},
          {"speaker": "Mr. Hai", "en": "Nice to meet you, too. Here is my business card.", "vi": "Tôi cũng rất vui được gặp chị. Đây là danh thiếp của tôi."},
          {"speaker": "Ms. Clark", "en": "Thank you. Which department are you in?", "vi": "Cảm ơn anh. Anh làm ở phòng nào?"},
          {"speaker": "Mr. Hai", "en": "I'm in the sales department. Let me introduce my colleague, Ms. Thu.", "vi": "Tôi ở phòng kinh doanh. Để tôi giới thiệu đồng nghiệp của tôi, chị Thu."}
        ]},
        {"type": "grammar", "title": "Động từ to be: am / is / are", "explain": "Dùng 'am' với I, 'is' với he/she/it và một người, 'are' với you/we/they. Khi nói nghề nghiệp, thêm 'a' hoặc 'an' trước nghề: 'an' đứng trước nguyên âm (an engineer, an accountant).", "examples": [
          {"en": "I am an engineer.", "vi": "Tôi là kỹ sư."},
          {"en": "She is a manager.", "vi": "Chị ấy là quản lý."},
          {"en": "They are my colleagues.", "vi": "Họ là đồng nghiệp của tôi."}
        ]},
        {"type": "fill", "sentence": "I ___ an accountant.", "options": ["am", "is", "are"], "answer": 0, "explain": "Chủ ngữ 'I' luôn đi với 'am'."},
        {"type": "fill", "sentence": "My husband is ___ engineer.", "options": ["a", "an", "the"], "answer": 1, "explain": "'Engineer' bắt đầu bằng nguyên âm /e/, nên dùng 'an'."},
        {"type": "choice", "question": "Đối tác nói: \"It's a pleasure to meet you.\" Bạn đáp lại thế nào cho lịch sự?", "options": ["Nice to meet you, too.", "Yes, it is.", "Me too pleasure."], "answer": 0, "explain": "Cách đáp tự nhiên là 'Nice to meet you, too.' (Tôi cũng rất vui được gặp anh/chị)."},
        {"type": "order", "vi": "Để tôi giới thiệu đồng nghiệp của tôi.", "answer": "Let me introduce my colleague", "explain": "Cấu trúc: Let me + động từ nguyên mẫu + tân ngữ."},
        {"type": "listen", "text": "Here is my business card.", "options": ["Đây là danh thiếp của tôi.", "Đây là thẻ ngân hàng của tôi.", "Tôi để quên danh thiếp."], "answer": 0, "explain": "'Business card' nghĩa là danh thiếp."},
        {"type": "speak", "text": "Good morning. It's a pleasure to meet you.", "vi": "Chào buổi sáng. Rất hân hạnh được gặp anh/chị."}
      ]
    },
    {
      "id": "u01l2",
      "title": "Nói về bản thân và gia đình",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u01v12", "u01v13", "u01v14", "u01v15", "u01v16", "u01v18", "u01v20", "u01v21", "u01v22", "u01v23", "u01v24", "u01v25", "u01v26", "u01v27"]},
        {"type": "dialogue", "title": "Trò chuyện giờ nghỉ giải lao", "lines": [
          {"speaker": "David", "en": "Where are you from, Lan?", "vi": "Chị Lan quê ở đâu?"},
          {"speaker": "Lan", "en": "I live in Hanoi, but I'm originally from Hue.", "vi": "Tôi sống ở Hà Nội, nhưng quê gốc ở Huế."},
          {"speaker": "David", "en": "Are you married?", "vi": "Chị đã lập gia đình chưa?"},
          {"speaker": "Lan", "en": "Yes, I'm married with two children. My son is at university.", "vi": "Rồi, tôi đã lập gia đình và có hai con. Con trai tôi đang học đại học."},
          {"speaker": "David", "en": "What do you do at the weekend?", "vi": "Cuối tuần chị thường làm gì?"},
          {"speaker": "Lan", "en": "I enjoy gardening, and I recently started learning English again.", "vi": "Tôi thích làm vườn, và gần đây tôi bắt đầu học lại tiếng Anh."}
        ]},
        {"type": "grammar", "title": "Thì hiện tại đơn cho thói quen", "explain": "Dùng hiện tại đơn để nói việc thường làm. Với he/she/it, thêm -s hoặc -es vào động từ (work → works, watch → watches). Sau 'enjoy' và 'like', động từ thường thêm -ing.", "examples": [
          {"en": "I work in a bank.", "vi": "Tôi làm ở ngân hàng."},
          {"en": "My wife teaches maths.", "vi": "Vợ tôi dạy toán."},
          {"en": "We enjoy walking in the park.", "vi": "Chúng tôi thích đi bộ trong công viên."}
        ]},
        {"type": "fill", "sentence": "My father ___ in a hospital.", "options": ["work", "works", "working"], "answer": 1, "explain": "Chủ ngữ là 'my father' (he), nên động từ thêm -s: works."},
        {"type": "fill", "sentence": "I enjoy ___ with my grandchildren.", "options": ["play", "plays", "playing"], "answer": 2, "explain": "Sau 'enjoy', động từ dùng dạng -ing."},
        {"type": "choice", "question": "\"I'm originally from Hue\" nghĩa là gì?", "options": ["Tôi gốc người Huế.", "Tôi vừa đi Huế về.", "Tôi muốn đến Huế."], "answer": 0, "explain": "'Originally from' dùng để nói quê gốc."},
        {"type": "order", "vi": "Tôi chịu trách nhiệm đào tạo nhân viên mới.", "answer": "I am responsible for training new staff", "explain": "Cấu trúc: be responsible for + V-ing."},
        {"type": "listen", "text": "I'm married with two children.", "options": ["Tôi đã lập gia đình và có hai con.", "Tôi có hai người anh em.", "Tôi chưa lập gia đình."], "answer": 0, "explain": "'Married with two children' = đã có gia đình và hai con."},
        {"type": "speak", "text": "I live in Hanoi, but I'm originally from Hue.", "vi": "Tôi sống ở Hà Nội, nhưng quê gốc ở Huế."}
      ]
    }
  ]
}
,
{
  "id": "u02",
  "group": "daily",
  "title": "Gọi điện thoại",
  "title_en": "Phone Calls",
  "level": "A2",
  "description": "Gọi và nghe điện thoại, để lại lời nhắn, xin nhắc lại khi nghe không rõ.",
  "icon": "phone",
  "vocabulary": [
    {"id": "u02v01", "word": "call back", "ipa": "/kɔːl ˈbæk/", "pos": "cụm động từ", "meaning": "gọi lại", "example": "Could you call me back after lunch?", "example_vi": "Anh/chị có thể gọi lại cho tôi sau bữa trưa không?"},
    {"id": "u02v02", "word": "hold on", "ipa": "/həʊld ˈɒn/", "pos": "cụm động từ", "meaning": "chờ máy, đợi một chút", "example": "Hold on a moment, please.", "example_vi": "Xin vui lòng chờ máy một lát."},
    {"id": "u02v03", "word": "put through", "ipa": "/pʊt ˈθruː/", "pos": "cụm động từ", "meaning": "nối máy", "example": "I'll put you through to the manager.", "example_vi": "Tôi sẽ nối máy cho anh/chị gặp trưởng phòng."},
    {"id": "u02v04", "word": "extension", "ipa": "/ɪkˈstenʃn/", "pos": "danh từ", "meaning": "số máy lẻ", "example": "Please call extension 205.", "example_vi": "Vui lòng gọi số máy lẻ 205."},
    {"id": "u02v05", "word": "message", "ipa": "/ˈmesɪdʒ/", "pos": "danh từ", "meaning": "lời nhắn, tin nhắn", "example": "Can I leave a message for Mr. Tuan?", "example_vi": "Tôi có thể để lại lời nhắn cho anh Tuấn không?"},
    {"id": "u02v06", "word": "voicemail", "ipa": "/ˈvɔɪsmeɪl/", "pos": "danh từ", "meaning": "hộp thư thoại", "example": "I left a voicemail this morning.", "example_vi": "Sáng nay tôi đã để lại tin nhắn thoại."},
    {"id": "u02v07", "word": "available", "ipa": "/əˈveɪləbl/", "pos": "tính từ", "meaning": "rảnh, có thể nghe máy", "example": "Is Ms. Lee available now?", "example_vi": "Bà Lee có rảnh nghe máy bây giờ không?"},
    {"id": "u02v08", "word": "busy", "ipa": "/ˈbɪzi/", "pos": "tính từ", "meaning": "bận", "example": "I'm afraid he's busy at the moment.", "example_vi": "Tôi e là anh ấy đang bận."},
    {"id": "u02v09", "word": "speak up", "ipa": "/spiːk ˈʌp/", "pos": "cụm động từ", "meaning": "nói to hơn", "example": "Could you speak up a little, please?", "example_vi": "Anh/chị có thể nói to hơn một chút được không?"},
    {"id": "u02v10", "word": "repeat", "ipa": "/rɪˈpiːt/", "pos": "động từ", "meaning": "nhắc lại", "example": "Sorry, could you repeat that?", "example_vi": "Xin lỗi, anh/chị nhắc lại được không?"},
    {"id": "u02v11", "word": "spell", "ipa": "/spel/", "pos": "động từ", "meaning": "đánh vần", "example": "Could you spell your surname, please?", "example_vi": "Anh/chị đánh vần họ của mình được không?"},
    {"id": "u02v12", "word": "connection", "ipa": "/kəˈnekʃn/", "pos": "danh từ", "meaning": "kết nối, đường truyền", "example": "The connection is very bad today.", "example_vi": "Đường truyền hôm nay rất kém."},
    {"id": "u02v13", "word": "signal", "ipa": "/ˈsɪɡnəl/", "pos": "danh từ", "meaning": "sóng (điện thoại)", "example": "I'm in the lift, so the signal is weak.", "example_vi": "Tôi đang ở trong thang máy nên sóng yếu."},
    {"id": "u02v14", "word": "hang up", "ipa": "/hæŋ ˈʌp/", "pos": "cụm động từ", "meaning": "cúp máy", "example": "Please don't hang up. I'll check for you.", "example_vi": "Xin đừng cúp máy. Tôi sẽ kiểm tra giúp anh/chị."},
    {"id": "u02v15", "word": "missed call", "ipa": "/ˌmɪst ˈkɔːl/", "pos": "danh từ", "meaning": "cuộc gọi nhỡ", "example": "I have three missed calls from my daughter.", "example_vi": "Tôi có ba cuộc gọi nhỡ từ con gái."},
    {"id": "u02v16", "word": "mobile number", "ipa": "/ˈməʊbaɪl ˈnʌmbə(r)/", "pos": "danh từ", "meaning": "số điện thoại di động", "example": "Can I have your mobile number?", "example_vi": "Cho tôi xin số di động của anh/chị nhé?"},
    {"id": "u02v17", "word": "reception", "ipa": "/rɪˈsepʃn/", "pos": "danh từ", "meaning": "quầy lễ tân", "example": "Please call reception if you need anything.", "example_vi": "Vui lòng gọi lễ tân nếu cần gì."},
    {"id": "u02v18", "word": "appointment", "ipa": "/əˈpɔɪntmənt/", "pos": "danh từ", "meaning": "cuộc hẹn", "example": "I'd like to make an appointment for Thursday.", "example_vi": "Tôi muốn đặt một cuộc hẹn vào thứ Năm."},
    {"id": "u02v19", "word": "confirm", "ipa": "/kənˈfɜːm/", "pos": "động từ", "meaning": "xác nhận", "example": "I'm calling to confirm our meeting tomorrow.", "example_vi": "Tôi gọi để xác nhận cuộc họp ngày mai."},
    {"id": "u02v20", "word": "reschedule", "ipa": "/ˌriːˈʃedjuːl/", "pos": "động từ", "meaning": "dời lịch, sắp xếp lại lịch", "example": "Can we reschedule the call to Friday?", "example_vi": "Chúng ta dời cuộc gọi sang thứ Sáu được không?"},
    {"id": "u02v21", "word": "urgent", "ipa": "/ˈɜːdʒənt/", "pos": "tính từ", "meaning": "khẩn cấp, gấp", "example": "It's quite urgent, so please call me today.", "example_vi": "Việc khá gấp, nên vui lòng gọi tôi trong hôm nay."},
    {"id": "u02v22", "word": "regarding", "ipa": "/rɪˈɡɑːdɪŋ/", "pos": "giới từ", "meaning": "về việc, liên quan đến", "example": "I'm calling regarding your order.", "example_vi": "Tôi gọi về đơn hàng của anh/chị."},
    {"id": "u02v23", "word": "cut off", "ipa": "/kʌt ˈɒf/", "pos": "cụm động từ", "meaning": "(cuộc gọi) bị ngắt", "example": "Sorry, we got cut off.", "example_vi": "Xin lỗi, cuộc gọi vừa bị ngắt."},
    {"id": "u02v24", "word": "caller", "ipa": "/ˈkɔːlə(r)/", "pos": "danh từ", "meaning": "người gọi đến", "example": "The caller didn't leave a name.", "example_vi": "Người gọi không để lại tên."},
    {"id": "u02v25", "word": "dial", "ipa": "/ˈdaɪəl/", "pos": "động từ", "meaning": "bấm số, quay số", "example": "Dial 0 for an outside line.", "example_vi": "Bấm số 0 để gọi ra ngoài."},
    {"id": "u02v26", "word": "on behalf of", "ipa": "/ɒn bɪˈhɑːf əv/", "pos": "cụm giới từ", "meaning": "thay mặt cho", "example": "I'm calling on behalf of Mr. Dung.", "example_vi": "Tôi gọi thay mặt cho anh Dũng."},
    {"id": "u02v27", "word": "slowly", "ipa": "/ˈsləʊli/", "pos": "trạng từ", "meaning": "chậm, chậm rãi", "example": "Could you speak more slowly, please?", "example_vi": "Anh/chị có thể nói chậm hơn được không?"},
    {"id": "u02v28", "word": "landline", "ipa": "/ˈlændlaɪn/", "pos": "danh từ", "meaning": "điện thoại bàn", "example": "You can reach me on my landline at the office.", "example_vi": "Anh/chị có thể gọi số máy bàn ở văn phòng của tôi."}
  ],
  "lessons": [
    {
      "id": "u02l1",
      "title": "Gọi đến văn phòng",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u02v01", "u02v02", "u02v03", "u02v04", "u02v05", "u02v06", "u02v07", "u02v08", "u02v14", "u02v17", "u02v22", "u02v24", "u02v26", "u02v28"]},
        {"type": "dialogue", "title": "Gọi gặp trưởng phòng", "lines": [
          {"speaker": "Receptionist", "en": "Good afternoon, Delta Trading. How can I help you?", "vi": "Chào buổi chiều, Công ty Delta Trading xin nghe. Tôi có thể giúp gì ạ?"},
          {"speaker": "Mr. Binh", "en": "Hello. Could I speak to Ms. Parker, please?", "vi": "Xin chào. Cho tôi nói chuyện với bà Parker được không?"},
          {"speaker": "Receptionist", "en": "May I ask who's calling?", "vi": "Xin hỏi ai đang gọi ạ?"},
          {"speaker": "Mr. Binh", "en": "This is Binh from Sao Viet Company. I'm calling regarding our contract.", "vi": "Tôi là Bình ở Công ty Sao Việt. Tôi gọi về hợp đồng của chúng tôi."},
          {"speaker": "Receptionist", "en": "Hold on, please. I'm sorry, she's busy at the moment. Would you like to leave a message?", "vi": "Xin chờ máy. Rất tiếc, bà ấy đang bận. Anh có muốn để lại lời nhắn không?"},
          {"speaker": "Mr. Binh", "en": "Yes. Could you ask her to call me back this afternoon?", "vi": "Có. Chị nhắn bà ấy gọi lại cho tôi chiều nay được không?"}
        ]},
        {"type": "grammar", "title": "Đề nghị lịch sự với Could I / Could you", "explain": "'Could I...?' dùng để xin phép, 'Could you...?' dùng để nhờ người khác. Cả hai lịch sự hơn 'Can'. Thêm 'please' ở cuối câu để thêm phần nhã nhặn.", "examples": [
          {"en": "Could I speak to Mr. Nam, please?", "vi": "Cho tôi nói chuyện với anh Nam được không ạ?"},
          {"en": "Could you call me back later?", "vi": "Anh/chị gọi lại cho tôi sau được không?"}
        ]},
        {"type": "choice", "question": "Bạn muốn nhờ lễ tân nối máy cho người khác. Câu nào lịch sự nhất?", "options": ["Could you put me through to Mr. Long, please?", "Give me Mr. Long.", "I want Mr. Long now."], "answer": 0, "explain": "'Could you... please?' là cách nhờ vả lịch sự, phù hợp trong công việc."},
        {"type": "fill", "sentence": "I'm calling ___ your invoice.", "options": ["regarding", "regard", "regards"], "answer": 0, "explain": "'Regarding' (về việc) đứng trước danh từ nói lý do cuộc gọi."},
        {"type": "order", "vi": "Tôi có thể để lại lời nhắn không?", "answer": "Can I leave a message", "explain": "Cụm cố định: leave a message (để lại lời nhắn)."},
        {"type": "listen", "text": "Hold on, please. I'll put you through.", "options": ["Xin chờ máy, tôi sẽ nối máy cho anh/chị.", "Xin cúp máy và gọi lại sau.", "Số máy này không đúng."], "answer": 0, "explain": "'Hold on' = chờ máy, 'put through' = nối máy."},
        {"type": "speak", "text": "Could I speak to Ms. Parker, please?", "vi": "Cho tôi nói chuyện với bà Parker được không ạ?"}
      ]
    },
    {
      "id": "u02l2",
      "title": "Khi nghe không rõ",
      "minutes": 7,
      "steps": [
        {"type": "vocab", "words": ["u02v09", "u02v10", "u02v11", "u02v12", "u02v13", "u02v15", "u02v16", "u02v18", "u02v19", "u02v20", "u02v21", "u02v23", "u02v25", "u02v27"]},
        {"type": "dialogue", "title": "Đường truyền kém", "lines": [
          {"speaker": "Ms. Wong", "en": "Hi, Thanh. I'm calling to confirm our appointment on Thursday.", "vi": "Chào anh Thành. Tôi gọi để xác nhận cuộc hẹn hôm thứ Năm."},
          {"speaker": "Mr. Thanh", "en": "Sorry, the connection is bad. Could you speak up a little?", "vi": "Xin lỗi, đường truyền kém quá. Chị nói to hơn một chút được không?"},
          {"speaker": "Ms. Wong", "en": "Of course. Our appointment on Thursday at ten.", "vi": "Được. Cuộc hẹn hôm thứ Năm lúc mười giờ."},
          {"speaker": "Mr. Thanh", "en": "I'm afraid I need to reschedule. Is Friday possible?", "vi": "Tôi e là phải dời lịch. Thứ Sáu có được không?"},
          {"speaker": "Ms. Wong", "en": "Friday is fine. Could you send me your mobile number?", "vi": "Thứ Sáu được. Anh gửi tôi số di động nhé?"},
          {"speaker": "Mr. Thanh", "en": "Sure. I'll text it to you right after this call.", "vi": "Chắc chắn rồi. Tôi sẽ nhắn ngay sau cuộc gọi này."}
        ]},
        {"type": "grammar", "title": "Dùng 'I'll' để hứa hoặc quyết định ngay", "explain": "'I'll' (= I will) dùng khi bạn quyết định hoặc hứa làm gì ngay lúc nói. Rất hay dùng khi kết thúc cuộc gọi.", "examples": [
          {"en": "I'll call you back in ten minutes.", "vi": "Tôi sẽ gọi lại cho anh/chị sau mười phút."},
          {"en": "I'll send you the details by email.", "vi": "Tôi sẽ gửi chi tiết qua email."}
        ]},
        {"type": "choice", "question": "Bạn không nghe rõ đối phương nói gì. Bạn nên nói:", "options": ["Sorry, could you repeat that, please?", "What? Again!", "You speak bad."], "answer": 0, "explain": "Hỏi lại lịch sự bằng 'Sorry, could you repeat that, please?' là hoàn toàn bình thường, kể cả với người bản xứ."},
        {"type": "fill", "sentence": "Don't worry. I ___ call you back this afternoon.", "options": ["'ll", "am", "did"], "answer": 0, "explain": "Hứa làm gì đó: dùng 'I'll' + động từ nguyên mẫu."},
        {"type": "order", "vi": "Anh/chị có thể nói chậm hơn được không?", "answer": "Could you speak more slowly please", "explain": "'More slowly' = chậm hơn. 'Please' có thể đặt ở cuối câu."},
        {"type": "listen", "text": "Sorry, we got cut off.", "options": ["Xin lỗi, cuộc gọi vừa bị ngắt.", "Xin lỗi, tôi đang bận.", "Xin lỗi, tôi gọi nhầm số."], "answer": 0, "explain": "'Get cut off' = cuộc gọi bị ngắt giữa chừng."},
        {"type": "speak", "text": "Sorry, the connection is bad. Could you speak up a little?", "vi": "Xin lỗi, đường truyền kém. Anh/chị nói to hơn một chút được không?"}
      ]
    }
  ]
}
,
{
  "id": "u03",
  "group": "daily",
  "title": "Nhà hàng và mua sắm",
  "title_en": "Restaurants & Shopping",
  "level": "A1",
  "description": "Đặt bàn, gọi món, thanh toán, hỏi giá, đổi trả hàng.",
  "icon": "restaurant",
  "vocabulary": [
    {"id": "u03v01", "word": "reservation", "ipa": "/ˌrezəˈveɪʃn/", "pos": "danh từ", "meaning": "sự đặt trước (bàn, phòng)", "example": "I have a reservation for four at seven o'clock.", "example_vi": "Tôi đã đặt bàn cho bốn người lúc bảy giờ."},
    {"id": "u03v02", "word": "menu", "ipa": "/ˈmenjuː/", "pos": "danh từ", "meaning": "thực đơn", "example": "Could we see the menu, please?", "example_vi": "Cho chúng tôi xem thực đơn được không?"},
    {"id": "u03v03", "word": "order", "ipa": "/ˈɔːdə(r)/", "pos": "động từ", "meaning": "gọi món, đặt hàng", "example": "Are you ready to order?", "example_vi": "Quý khách đã sẵn sàng gọi món chưa?"},
    {"id": "u03v04", "word": "starter", "ipa": "/ˈstɑːtə(r)/", "pos": "danh từ", "meaning": "món khai vị", "example": "I'll have the soup as a starter.", "example_vi": "Tôi gọi món súp làm khai vị."},
    {"id": "u03v05", "word": "main course", "ipa": "/ˌmeɪn ˈkɔːs/", "pos": "danh từ", "meaning": "món chính", "example": "For the main course, I'd like the grilled fish.", "example_vi": "Món chính, tôi muốn gọi cá nướng."},
    {"id": "u03v06", "word": "dessert", "ipa": "/dɪˈzɜːt/", "pos": "danh từ", "meaning": "món tráng miệng", "example": "We don't have room for dessert, thank you.", "example_vi": "Chúng tôi no rồi, không dùng tráng miệng, cảm ơn."},
    {"id": "u03v07", "word": "vegetarian", "ipa": "/ˌvedʒəˈteəriən/", "pos": "tính từ", "meaning": "ăn chay, món chay", "example": "Do you have any vegetarian dishes?", "example_vi": "Nhà hàng có món chay nào không?"},
    {"id": "u03v08", "word": "allergic", "ipa": "/əˈlɜːdʒɪk/", "pos": "tính từ", "meaning": "bị dị ứng", "example": "I'm allergic to peanuts.", "example_vi": "Tôi bị dị ứng đậu phộng."},
    {"id": "u03v09", "word": "spicy", "ipa": "/ˈspaɪsi/", "pos": "tính từ", "meaning": "cay", "example": "Is this dish very spicy?", "example_vi": "Món này có cay lắm không?"},
    {"id": "u03v10", "word": "bill", "ipa": "/bɪl/", "pos": "danh từ", "meaning": "hóa đơn (thanh toán)", "example": "Could we have the bill, please?", "example_vi": "Cho chúng tôi xin hóa đơn."},
    {"id": "u03v11", "word": "tip", "ipa": "/tɪp/", "pos": "danh từ", "meaning": "tiền boa", "example": "Is the tip included in the bill?", "example_vi": "Tiền boa đã tính trong hóa đơn chưa?"},
    {"id": "u03v12", "word": "receipt", "ipa": "/rɪˈsiːt/", "pos": "danh từ", "meaning": "biên lai", "example": "Can I have a receipt for my company?", "example_vi": "Cho tôi xin biên lai để nộp cho công ty."},
    {"id": "u03v13", "word": "recommend", "ipa": "/ˌrekəˈmend/", "pos": "động từ", "meaning": "gợi ý, giới thiệu", "example": "What do you recommend?", "example_vi": "Anh/chị gợi ý món gì?"},
    {"id": "u03v14", "word": "portion", "ipa": "/ˈpɔːʃn/", "pos": "danh từ", "meaning": "suất, khẩu phần", "example": "The portions here are quite large.", "example_vi": "Suất ăn ở đây khá nhiều."},
    {"id": "u03v15", "word": "takeaway", "ipa": "/ˈteɪkəweɪ/", "pos": "danh từ", "meaning": "đồ ăn mang về", "example": "Can I get this as a takeaway?", "example_vi": "Tôi lấy món này mang về được không?"},
    {"id": "u03v16", "word": "price", "ipa": "/praɪs/", "pos": "danh từ", "meaning": "giá", "example": "The price includes tax.", "example_vi": "Giá đã bao gồm thuế."},
    {"id": "u03v17", "word": "discount", "ipa": "/ˈdɪskaʊnt/", "pos": "danh từ", "meaning": "giảm giá", "example": "Is there a discount if I buy two?", "example_vi": "Mua hai cái có được giảm giá không?"},
    {"id": "u03v18", "word": "size", "ipa": "/saɪz/", "pos": "danh từ", "meaning": "cỡ, kích cỡ", "example": "Do you have this shirt in a larger size?", "example_vi": "Áo này có cỡ lớn hơn không?"},
    {"id": "u03v19", "word": "try on", "ipa": "/traɪ ˈɒn/", "pos": "cụm động từ", "meaning": "mặc thử", "example": "Can I try on this jacket?", "example_vi": "Tôi mặc thử áo khoác này được không?"},
    {"id": "u03v20", "word": "fitting room", "ipa": "/ˈfɪtɪŋ ruːm/", "pos": "danh từ", "meaning": "phòng thử đồ", "example": "The fitting rooms are at the back.", "example_vi": "Phòng thử đồ ở phía sau."},
    {"id": "u03v21", "word": "cash", "ipa": "/kæʃ/", "pos": "danh từ", "meaning": "tiền mặt", "example": "Do you accept cash?", "example_vi": "Cửa hàng có nhận tiền mặt không?"},
    {"id": "u03v22", "word": "credit card", "ipa": "/ˈkredɪt kɑːd/", "pos": "danh từ", "meaning": "thẻ tín dụng", "example": "Can I pay by credit card?", "example_vi": "Tôi trả bằng thẻ tín dụng được không?"},
    {"id": "u03v23", "word": "refund", "ipa": "/ˈriːfʌnd/", "pos": "danh từ", "meaning": "sự hoàn tiền", "example": "I'd like a refund, please.", "example_vi": "Tôi muốn được hoàn tiền."},
    {"id": "u03v24", "word": "exchange", "ipa": "/ɪksˈtʃeɪndʒ/", "pos": "động từ", "meaning": "đổi (hàng)", "example": "Can I exchange these shoes for a smaller pair?", "example_vi": "Tôi đổi đôi giày này lấy đôi nhỏ hơn được không?"},
    {"id": "u03v25", "word": "expensive", "ipa": "/ɪkˈspensɪv/", "pos": "tính từ", "meaning": "đắt", "example": "It's a bit too expensive for me.", "example_vi": "Cái này hơi đắt so với tôi."},
    {"id": "u03v26", "word": "affordable", "ipa": "/əˈfɔːdəbl/", "pos": "tính từ", "meaning": "giá phải chăng", "example": "This restaurant is good and affordable.", "example_vi": "Nhà hàng này ngon mà giá phải chăng."},
    {"id": "u03v27", "word": "cashier", "ipa": "/kæˈʃɪə(r)/", "pos": "danh từ", "meaning": "thu ngân", "example": "Please pay at the cashier.", "example_vi": "Vui lòng thanh toán ở quầy thu ngân."},
    {"id": "u03v28", "word": "queue", "ipa": "/kjuː/", "pos": "danh từ, động từ", "meaning": "hàng (người) chờ; xếp hàng", "example": "Excuse me, is this the queue for the cashier?", "example_vi": "Xin lỗi, đây có phải hàng chờ thanh toán không?"}
  ],
  "lessons": [
    {
      "id": "u03l1",
      "title": "Gọi món tại nhà hàng",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u03v01", "u03v02", "u03v03", "u03v04", "u03v05", "u03v06", "u03v07", "u03v08", "u03v09", "u03v10", "u03v11", "u03v12", "u03v13", "u03v14"]},
        {"type": "dialogue", "title": "Bữa tối với khách", "lines": [
          {"speaker": "Waiter", "en": "Good evening. Do you have a reservation?", "vi": "Chào buổi tối. Quý khách đã đặt bàn chưa ạ?"},
          {"speaker": "Mrs. Mai", "en": "Yes, a table for three under the name Mai.", "vi": "Rồi, bàn ba người tên Mai."},
          {"speaker": "Waiter", "en": "Here is the menu. Are you ready to order?", "vi": "Thực đơn đây ạ. Quý khách gọi món luôn chứ?"},
          {"speaker": "Mrs. Mai", "en": "What do you recommend? Nothing too spicy, please.", "vi": "Anh gợi ý món gì? Đừng cay quá nhé."},
          {"speaker": "Waiter", "en": "The grilled salmon is very popular.", "vi": "Món cá hồi nướng được nhiều khách chọn lắm ạ."},
          {"speaker": "Mrs. Mai", "en": "I'd like the salmon, please. And my friend is allergic to seafood.", "vi": "Cho tôi cá hồi. Còn bạn tôi bị dị ứng hải sản."}
        ]},
        {"type": "grammar", "title": "Gọi món với I'd like / I'll have", "explain": "'I'd like...' (= I would like) là cách gọi món hoặc yêu cầu lịch sự. 'I'll have...' cũng rất tự nhiên khi gọi món. Tránh nói 'I want...' vì nghe hơi cộc.", "examples": [
          {"en": "I'd like a glass of water, please.", "vi": "Cho tôi một ly nước."},
          {"en": "I'll have the chicken salad.", "vi": "Tôi gọi món salad gà."}
        ]},
        {"type": "choice", "question": "Cách gọi món nào lịch sự nhất?", "options": ["I'd like the beef soup, please.", "Give me beef soup.", "I want beef soup now."], "answer": 0, "explain": "'I'd like... please' vừa lịch sự vừa tự nhiên."},
        {"type": "fill", "sentence": "Could we have the ___, please? We'd like to pay.", "options": ["bill", "menu", "starter"], "answer": 0, "explain": "Muốn thanh toán thì xin 'the bill' (hóa đơn)."},
        {"type": "order", "vi": "Tôi bị dị ứng đậu phộng.", "answer": "I am allergic to peanuts", "explain": "Cấu trúc: be allergic to + thứ gây dị ứng."},
        {"type": "listen", "text": "Are you ready to order?", "options": ["Quý khách sẵn sàng gọi món chưa?", "Quý khách đã đặt bàn chưa?", "Quý khách muốn thanh toán chưa?"], "answer": 0, "explain": "'Ready to order' = sẵn sàng gọi món."},
        {"type": "speak", "text": "What do you recommend?", "vi": "Anh/chị gợi ý món gì?"}
      ]
    },
    {
      "id": "u03l2",
      "title": "Mua sắm và thanh toán",
      "minutes": 7,
      "steps": [
        {"type": "vocab", "words": ["u03v15", "u03v16", "u03v17", "u03v18", "u03v19", "u03v20", "u03v21", "u03v22", "u03v23", "u03v24", "u03v25", "u03v26", "u03v27", "u03v28"]},
        {"type": "dialogue", "title": "Mua áo khoác", "lines": [
          {"speaker": "Mr. Quang", "en": "Excuse me, how much is this jacket?", "vi": "Xin lỗi, áo khoác này giá bao nhiêu?"},
          {"speaker": "Assistant", "en": "It's eighty dollars, but there's a twenty percent discount today.", "vi": "Tám mươi đô, nhưng hôm nay được giảm hai mươi phần trăm."},
          {"speaker": "Mr. Quang", "en": "Can I try it on? Do you have it in a larger size?", "vi": "Tôi mặc thử được không? Có cỡ lớn hơn không?"},
          {"speaker": "Assistant", "en": "Sure. Here's a large. The fitting room is over there.", "vi": "Dạ có. Đây là cỡ L. Phòng thử đồ ở đằng kia."},
          {"speaker": "Mr. Quang", "en": "It fits well. Can I pay by credit card?", "vi": "Vừa lắm. Tôi trả bằng thẻ tín dụng được không?"},
          {"speaker": "Assistant", "en": "Of course. Please keep your receipt in case you want to exchange it.", "vi": "Dạ được. Anh giữ biên lai phòng khi muốn đổi hàng nhé."}
        ]},
        {"type": "grammar", "title": "Hỏi giá: How much is / How much are", "explain": "Dùng 'How much is this/that...?' cho một món đồ, 'How much are these/those...?' cho nhiều món (hoặc đồ đi theo đôi như giày, quần).", "examples": [
          {"en": "How much is this bag?", "vi": "Cái túi này giá bao nhiêu?"},
          {"en": "How much are these shoes?", "vi": "Đôi giày này giá bao nhiêu?"}
        ]},
        {"type": "fill", "sentence": "How much ___ these trousers?", "options": ["is", "are", "am"], "answer": 1, "explain": "'Trousers' (quần dài) luôn ở dạng số nhiều, nên dùng 'are'."},
        {"type": "choice", "question": "Bạn muốn đổi sang cỡ nhỏ hơn. Bạn nói:", "options": ["Can I exchange this for a smaller size?", "I refund this small.", "This is size no."], "answer": 0, "explain": "'Exchange A for B' = đổi A lấy B."},
        {"type": "order", "vi": "Tôi mặc thử cái áo khoác này được không?", "answer": "Can I try on this jacket", "explain": "'Try on' = mặc thử. Cũng có thể nói 'Can I try this jacket on?'"},
        {"type": "listen", "text": "There's a twenty percent discount today.", "options": ["Hôm nay giảm giá hai mươi phần trăm.", "Hôm nay tăng giá hai mươi phần trăm.", "Hôm nay cửa hàng đóng cửa."], "answer": 0, "explain": "'Discount' = giảm giá."},
        {"type": "speak", "text": "Excuse me, how much is this jacket?", "vi": "Xin lỗi, áo khoác này giá bao nhiêu?"}
      ]
    }
  ]
}
,
{
  "id": "u04",
  "group": "daily",
  "title": "Sức khỏe và khám bệnh",
  "title_en": "Health & Seeing a Doctor",
  "level": "A2",
  "description": "Mô tả triệu chứng, hiểu lời khuyên của bác sĩ, mua thuốc ở hiệu thuốc.",
  "icon": "health",
  "vocabulary": [
    {"id": "u04v01", "word": "headache", "ipa": "/ˈhedeɪk/", "pos": "danh từ", "meaning": "đau đầu", "example": "I've had a headache since this morning.", "example_vi": "Tôi bị đau đầu từ sáng nay."},
    {"id": "u04v02", "word": "fever", "ipa": "/ˈfiːvə(r)/", "pos": "danh từ", "meaning": "sốt", "example": "My son has a high fever.", "example_vi": "Con trai tôi bị sốt cao."},
    {"id": "u04v03", "word": "cough", "ipa": "/kɒf/", "pos": "danh từ, động từ", "meaning": "ho", "example": "I have a dry cough at night.", "example_vi": "Tôi bị ho khan vào ban đêm."},
    {"id": "u04v04", "word": "sore throat", "ipa": "/ˌsɔː ˈθrəʊt/", "pos": "danh từ", "meaning": "đau họng", "example": "I have a sore throat and a runny nose.", "example_vi": "Tôi bị đau họng và sổ mũi."},
    {"id": "u04v05", "word": "stomachache", "ipa": "/ˈstʌməkeɪk/", "pos": "danh từ", "meaning": "đau bụng", "example": "I've had a stomachache after dinner.", "example_vi": "Tôi bị đau bụng sau bữa tối."},
    {"id": "u04v06", "word": "dizzy", "ipa": "/ˈdɪzi/", "pos": "tính từ", "meaning": "chóng mặt", "example": "I feel dizzy when I stand up quickly.", "example_vi": "Tôi thấy chóng mặt khi đứng dậy nhanh."},
    {"id": "u04v07", "word": "blood pressure", "ipa": "/ˈblʌd preʃə(r)/", "pos": "danh từ", "meaning": "huyết áp", "example": "The nurse will check your blood pressure.", "example_vi": "Y tá sẽ đo huyết áp cho anh/chị."},
    {"id": "u04v08", "word": "prescription", "ipa": "/prɪˈskrɪpʃn/", "pos": "danh từ", "meaning": "đơn thuốc", "example": "You need a prescription for this medicine.", "example_vi": "Thuốc này cần có đơn của bác sĩ."},
    {"id": "u04v09", "word": "pharmacy", "ipa": "/ˈfɑːməsi/", "pos": "danh từ", "meaning": "hiệu thuốc", "example": "Is there a pharmacy near the hotel?", "example_vi": "Gần khách sạn có hiệu thuốc nào không?"},
    {"id": "u04v10", "word": "symptom", "ipa": "/ˈsɪmptəm/", "pos": "danh từ", "meaning": "triệu chứng", "example": "What are your symptoms?", "example_vi": "Anh/chị có những triệu chứng gì?"},
    {"id": "u04v11", "word": "pain", "ipa": "/peɪn/", "pos": "danh từ", "meaning": "cơn đau", "example": "I have a sharp pain in my knee.", "example_vi": "Tôi bị đau nhói ở đầu gối."},
    {"id": "u04v12", "word": "medicine", "ipa": "/ˈmedsn/", "pos": "danh từ", "meaning": "thuốc", "example": "Take this medicine after meals.", "example_vi": "Uống thuốc này sau bữa ăn."},
    {"id": "u04v13", "word": "tablet", "ipa": "/ˈtæblət/", "pos": "danh từ", "meaning": "viên thuốc", "example": "Take two tablets twice a day.", "example_vi": "Uống hai viên, ngày hai lần."},
    {"id": "u04v14", "word": "side effect", "ipa": "/ˈsaɪd ɪfekt/", "pos": "danh từ", "meaning": "tác dụng phụ", "example": "Does this medicine have any side effects?", "example_vi": "Thuốc này có tác dụng phụ gì không?"},
    {"id": "u04v15", "word": "check-up", "ipa": "/ˈtʃek ʌp/", "pos": "danh từ", "meaning": "khám sức khỏe định kỳ", "example": "I have a check-up every year.", "example_vi": "Năm nào tôi cũng đi khám sức khỏe định kỳ."},
    {"id": "u04v16", "word": "insurance", "ipa": "/ɪnˈʃʊərəns/", "pos": "danh từ", "meaning": "bảo hiểm", "example": "Does my travel insurance cover this?", "example_vi": "Bảo hiểm du lịch của tôi có chi trả khoản này không?"},
    {"id": "u04v17", "word": "emergency", "ipa": "/iˈmɜːdʒənsi/", "pos": "danh từ", "meaning": "tình huống khẩn cấp, cấp cứu", "example": "In an emergency, call 115.", "example_vi": "Trường hợp khẩn cấp, hãy gọi 115."},
    {"id": "u04v18", "word": "injection", "ipa": "/ɪnˈdʒekʃn/", "pos": "danh từ", "meaning": "mũi tiêm", "example": "The doctor gave me an injection.", "example_vi": "Bác sĩ đã tiêm cho tôi một mũi."},
    {"id": "u04v19", "word": "diabetes", "ipa": "/ˌdaɪəˈbiːtiːz/", "pos": "danh từ", "meaning": "bệnh tiểu đường", "example": "My mother has diabetes, so she avoids sugar.", "example_vi": "Mẹ tôi bị tiểu đường nên bà kiêng đường."},
    {"id": "u04v20", "word": "cholesterol", "ipa": "/kəˈlestərɒl/", "pos": "danh từ", "meaning": "mỡ máu (cholesterol)", "example": "My cholesterol is a little high.", "example_vi": "Mỡ máu của tôi hơi cao."},
    {"id": "u04v21", "word": "back pain", "ipa": "/ˈbæk peɪn/", "pos": "danh từ", "meaning": "đau lưng", "example": "Sitting all day gives me back pain.", "example_vi": "Ngồi cả ngày khiến tôi bị đau lưng."},
    {"id": "u04v22", "word": "rest", "ipa": "/rest/", "pos": "danh từ, động từ", "meaning": "nghỉ ngơi", "example": "You should get plenty of rest.", "example_vi": "Anh/chị nên nghỉ ngơi nhiều."},
    {"id": "u04v23", "word": "recover", "ipa": "/rɪˈkʌvə(r)/", "pos": "động từ", "meaning": "hồi phục", "example": "You'll recover in a few days.", "example_vi": "Vài ngày nữa anh/chị sẽ hồi phục."},
    {"id": "u04v24", "word": "swollen", "ipa": "/ˈswəʊlən/", "pos": "tính từ", "meaning": "bị sưng", "example": "My ankle is swollen.", "example_vi": "Mắt cá chân tôi bị sưng."},
    {"id": "u04v25", "word": "nurse", "ipa": "/nɜːs/", "pos": "danh từ", "meaning": "y tá", "example": "The nurse will call your name.", "example_vi": "Y tá sẽ gọi tên anh/chị."},
    {"id": "u04v26", "word": "specialist", "ipa": "/ˈspeʃəlɪst/", "pos": "danh từ", "meaning": "bác sĩ chuyên khoa", "example": "I'd like to see a heart specialist.", "example_vi": "Tôi muốn gặp bác sĩ chuyên khoa tim."},
    {"id": "u04v27", "word": "dosage", "ipa": "/ˈdəʊsɪdʒ/", "pos": "danh từ", "meaning": "liều lượng", "example": "Please don't change the dosage yourself.", "example_vi": "Vui lòng không tự ý thay đổi liều lượng."},
    {"id": "u04v28", "word": "exercise", "ipa": "/ˈeksəsaɪz/", "pos": "danh từ, động từ", "meaning": "tập thể dục", "example": "Try to exercise for thirty minutes a day.", "example_vi": "Hãy cố gắng tập thể dục ba mươi phút mỗi ngày."}
  ],
  "lessons": [
    {
      "id": "u04l1",
      "title": "Mô tả triệu chứng",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u04v01", "u04v02", "u04v03", "u04v04", "u04v05", "u04v06", "u04v07", "u04v10", "u04v11", "u04v15", "u04v21", "u04v24", "u04v25", "u04v26"]},
        {"type": "dialogue", "title": "Tại phòng khám", "lines": [
          {"speaker": "Doctor", "en": "Good morning. What seems to be the problem?", "vi": "Chào anh. Anh thấy không khỏe ở đâu?"},
          {"speaker": "Mr. Phuc", "en": "I have a sore throat and a bad cough.", "vi": "Tôi bị đau họng và ho nhiều."},
          {"speaker": "Doctor", "en": "How long have you had these symptoms?", "vi": "Anh bị những triệu chứng này bao lâu rồi?"},
          {"speaker": "Mr. Phuc", "en": "I've had them for three days. I also feel a bit dizzy.", "vi": "Tôi bị ba ngày rồi. Tôi cũng thấy hơi chóng mặt."},
          {"speaker": "Doctor", "en": "Let me check your blood pressure and temperature.", "vi": "Để tôi đo huyết áp và nhiệt độ cho anh."}
        ]},
        {"type": "grammar", "title": "Nói về bệnh và thời gian bị bệnh", "explain": "Dùng 'I have a/an + bệnh' để nói đang bị gì (I have a headache). Để nói bị bao lâu rồi, dùng 'I've had it for + khoảng thời gian' hoặc 'since + mốc thời gian'.", "examples": [
          {"en": "I have a fever.", "vi": "Tôi bị sốt."},
          {"en": "I've had a cough for a week.", "vi": "Tôi bị ho một tuần nay."},
          {"en": "I've had back pain since Monday.", "vi": "Tôi bị đau lưng từ thứ Hai."}
        ]},
        {"type": "fill", "sentence": "I've had this headache ___ three days.", "options": ["for", "since", "from"], "answer": 0, "explain": "'For' đi với khoảng thời gian (three days); 'since' đi với mốc thời gian (since Monday)."},
        {"type": "choice", "question": "\"What seems to be the problem?\" bác sĩ hỏi gì?", "options": ["Anh/chị thấy không khỏe ở đâu?", "Anh/chị có bảo hiểm không?", "Anh/chị muốn gặp ai?"], "answer": 0, "explain": "Đây là câu hỏi quen thuộc của bác sĩ để hỏi về tình trạng bệnh."},
        {"type": "order", "vi": "Tôi thấy chóng mặt khi đứng dậy.", "answer": "I feel dizzy when I stand up", "explain": "'Feel + tính từ' để mô tả cảm giác: feel dizzy, feel tired."},
        {"type": "listen", "text": "My ankle is swollen.", "options": ["Mắt cá chân tôi bị sưng.", "Tôi bị đau họng.", "Tôi bị sốt cao."], "answer": 0, "explain": "'Ankle' = mắt cá chân, 'swollen' = bị sưng."},
        {"type": "speak", "text": "I have a sore throat and a bad cough.", "vi": "Tôi bị đau họng và ho nhiều."}
      ]
    },
    {
      "id": "u04l2",
      "title": "Lời khuyên và mua thuốc",
      "minutes": 7,
      "steps": [
        {"type": "vocab", "words": ["u04v08", "u04v09", "u04v12", "u04v13", "u04v14", "u04v16", "u04v17", "u04v18", "u04v19", "u04v20", "u04v22", "u04v23", "u04v27", "u04v28"]},
        {"type": "dialogue", "title": "Tại hiệu thuốc", "lines": [
          {"speaker": "Pharmacist", "en": "Hello. Do you have a prescription?", "vi": "Xin chào. Chị có đơn thuốc không?"},
          {"speaker": "Mrs. Hanh", "en": "Yes, here it is. How should I take this medicine?", "vi": "Có, đây ạ. Tôi nên uống thuốc này thế nào?"},
          {"speaker": "Pharmacist", "en": "Take one tablet three times a day, after meals.", "vi": "Uống một viên, ngày ba lần, sau bữa ăn."},
          {"speaker": "Mrs. Hanh", "en": "Does it have any side effects?", "vi": "Thuốc có tác dụng phụ gì không?"},
          {"speaker": "Pharmacist", "en": "It may make you sleepy, so you shouldn't drive after taking it.", "vi": "Thuốc có thể gây buồn ngủ, nên chị không nên lái xe sau khi uống."},
          {"speaker": "Mrs. Hanh", "en": "I see. Thank you for your advice.", "vi": "Tôi hiểu rồi. Cảm ơn lời khuyên của anh."}
        ]},
        {"type": "grammar", "title": "Lời khuyên với should / shouldn't", "explain": "'Should' + động từ nguyên mẫu = nên làm gì. 'Shouldn't' = không nên. Động từ sau 'should' không thêm -s, kể cả với he/she.", "examples": [
          {"en": "You should drink more water.", "vi": "Anh/chị nên uống nhiều nước hơn."},
          {"en": "He shouldn't eat too much salt.", "vi": "Anh ấy không nên ăn quá mặn."}
        ]},
        {"type": "fill", "sentence": "You ___ get plenty of rest.", "options": ["should", "shoulds", "should to"], "answer": 0, "explain": "'Should' luôn giữ nguyên và theo sau là động từ nguyên mẫu không 'to'."},
        {"type": "choice", "question": "\"Take two tablets twice a day\" nghĩa là:", "options": ["Uống hai viên, ngày hai lần.", "Uống một viên, ngày hai lần.", "Uống hai viên một lần duy nhất."], "answer": 0, "explain": "'Twice a day' = ngày hai lần."},
        {"type": "order", "vi": "Thuốc này có tác dụng phụ gì không?", "answer": "Does this medicine have any side effects", "explain": "Câu hỏi với 'Does' + chủ ngữ + have + any..."},
        {"type": "listen", "text": "You shouldn't drive after taking this medicine.", "options": ["Không nên lái xe sau khi uống thuốc này.", "Nên uống thuốc trước khi lái xe.", "Thuốc này giúp lái xe tỉnh táo."], "answer": 0, "explain": "'Shouldn't' = không nên."},
        {"type": "speak", "text": "How should I take this medicine?", "vi": "Tôi nên uống thuốc này thế nào?"}
      ]
    }
  ]
}
,
{
  "id": "u05",
  "group": "work",
  "title": "Họp và trao đổi ý kiến",
  "title_en": "Meetings & Opinions",
  "level": "A2",
  "description": "Mở đầu và điều phối cuộc họp, nêu ý kiến, đồng ý và phản đối một cách lịch sự.",
  "icon": "meeting",
  "vocabulary": [
    {"id": "u05v01", "word": "agenda", "ipa": "/əˈdʒendə/", "pos": "danh từ", "meaning": "chương trình họp", "example": "There are three items on today's agenda.", "example_vi": "Chương trình họp hôm nay có ba nội dung."},
    {"id": "u05v02", "word": "attend", "ipa": "/əˈtend/", "pos": "động từ", "meaning": "tham dự", "example": "Ten people will attend the meeting.", "example_vi": "Sẽ có mười người tham dự cuộc họp."},
    {"id": "u05v03", "word": "chair", "ipa": "/tʃeə(r)/", "pos": "động từ", "meaning": "chủ trì (cuộc họp)", "example": "Ms. Ha will chair the meeting today.", "example_vi": "Hôm nay chị Hà sẽ chủ trì cuộc họp."},
    {"id": "u05v04", "word": "opinion", "ipa": "/əˈpɪnjən/", "pos": "danh từ", "meaning": "ý kiến, quan điểm", "example": "In my opinion, we need more time.", "example_vi": "Theo tôi, chúng ta cần thêm thời gian."},
    {"id": "u05v05", "word": "agree", "ipa": "/əˈɡriː/", "pos": "động từ", "meaning": "đồng ý", "example": "I completely agree with you.", "example_vi": "Tôi hoàn toàn đồng ý với anh/chị."},
    {"id": "u05v06", "word": "disagree", "ipa": "/ˌdɪsəˈɡriː/", "pos": "động từ", "meaning": "không đồng ý", "example": "I'm afraid I disagree with that idea.", "example_vi": "Tôi e là tôi không đồng ý với ý đó."},
    {"id": "u05v07", "word": "suggest", "ipa": "/səˈdʒest/", "pos": "động từ", "meaning": "đề xuất, gợi ý", "example": "I suggest we start with the budget.", "example_vi": "Tôi đề xuất chúng ta bắt đầu với ngân sách."},
    {"id": "u05v08", "word": "point", "ipa": "/pɔɪnt/", "pos": "danh từ", "meaning": "ý, luận điểm", "example": "That's a good point.", "example_vi": "Ý đó hay đấy."},
    {"id": "u05v09", "word": "clarify", "ipa": "/ˈklærəfaɪ/", "pos": "động từ", "meaning": "làm rõ", "example": "Could you clarify what you mean?", "example_vi": "Anh/chị có thể làm rõ ý mình không?"},
    {"id": "u05v10", "word": "summarise", "ipa": "/ˈsʌməraɪz/", "pos": "động từ", "meaning": "tóm tắt", "example": "Let me summarise the main points.", "example_vi": "Để tôi tóm tắt các ý chính."},
    {"id": "u05v11", "word": "decision", "ipa": "/dɪˈsɪʒn/", "pos": "danh từ", "meaning": "quyết định", "example": "We need to make a decision today.", "example_vi": "Chúng ta cần ra quyết định trong hôm nay."},
    {"id": "u05v12", "word": "deadline", "ipa": "/ˈdedlaɪn/", "pos": "danh từ", "meaning": "hạn chót", "example": "The deadline for the report is Friday.", "example_vi": "Hạn nộp báo cáo là thứ Sáu."},
    {"id": "u05v13", "word": "action item", "ipa": "/ˈækʃn ˌaɪtəm/", "pos": "danh từ", "meaning": "đầu việc cần làm (sau họp)", "example": "Let's go through the action items.", "example_vi": "Chúng ta cùng điểm lại các đầu việc cần làm."},
    {"id": "u05v14", "word": "follow up", "ipa": "/ˌfɒləʊ ˈʌp/", "pos": "cụm động từ", "meaning": "theo dõi, xử lý tiếp", "example": "I'll follow up with the supplier tomorrow.", "example_vi": "Ngày mai tôi sẽ liên hệ tiếp với nhà cung cấp."},
    {"id": "u05v15", "word": "proposal", "ipa": "/prəˈpəʊzl/", "pos": "danh từ", "meaning": "đề xuất, bản đề xuất", "example": "We discussed the new proposal.", "example_vi": "Chúng tôi đã thảo luận bản đề xuất mới."},
    {"id": "u05v16", "word": "concern", "ipa": "/kənˈsɜːn/", "pos": "danh từ", "meaning": "mối lo ngại", "example": "My main concern is the cost.", "example_vi": "Điều tôi lo ngại nhất là chi phí."},
    {"id": "u05v17", "word": "priority", "ipa": "/praɪˈɒrəti/", "pos": "danh từ", "meaning": "ưu tiên", "example": "Customer safety is our top priority.", "example_vi": "An toàn của khách hàng là ưu tiên hàng đầu."},
    {"id": "u05v18", "word": "minutes", "ipa": "/ˈmɪnɪts/", "pos": "danh từ", "meaning": "biên bản cuộc họp", "example": "Who is taking the minutes today?", "example_vi": "Hôm nay ai ghi biên bản?"},
    {"id": "u05v19", "word": "participant", "ipa": "/pɑːˈtɪsɪpənt/", "pos": "danh từ", "meaning": "người tham dự", "example": "All participants received the agenda.", "example_vi": "Tất cả người tham dự đã nhận chương trình họp."},
    {"id": "u05v20", "word": "brainstorm", "ipa": "/ˈbreɪnstɔːm/", "pos": "động từ", "meaning": "cùng động não, góp ý tưởng", "example": "Let's brainstorm some ideas for the event.", "example_vi": "Hãy cùng đưa ra ý tưởng cho sự kiện."},
    {"id": "u05v21", "word": "consensus", "ipa": "/kənˈsensəs/", "pos": "danh từ", "meaning": "sự đồng thuận", "example": "We reached a consensus after a long discussion.", "example_vi": "Sau một hồi thảo luận, chúng tôi đã đạt được đồng thuận."},
    {"id": "u05v22", "word": "postpone", "ipa": "/pəˈspəʊn/", "pos": "động từ", "meaning": "hoãn lại", "example": "The meeting has been postponed until next week.", "example_vi": "Cuộc họp đã được hoãn sang tuần sau."},
    {"id": "u05v23", "word": "interrupt", "ipa": "/ˌɪntəˈrʌpt/", "pos": "động từ", "meaning": "ngắt lời", "example": "Sorry to interrupt, but may I add something?", "example_vi": "Xin lỗi đã ngắt lời, tôi có thể bổ sung một chút không?"},
    {"id": "u05v24", "word": "on track", "ipa": "/ɒn ˈtræk/", "pos": "cụm từ", "meaning": "đúng tiến độ", "example": "The project is on track.", "example_vi": "Dự án đang đúng tiến độ."},
    {"id": "u05v25", "word": "update", "ipa": "/ˈʌpdeɪt/", "pos": "danh từ", "meaning": "thông tin cập nhật", "example": "Can you give us a quick update?", "example_vi": "Anh/chị cập nhật nhanh cho mọi người được không?"},
    {"id": "u05v26", "word": "objective", "ipa": "/əbˈdʒektɪv/", "pos": "danh từ", "meaning": "mục tiêu", "example": "The objective of this meeting is to agree on a plan.", "example_vi": "Mục tiêu của cuộc họp này là thống nhất kế hoạch."},
    {"id": "u05v27", "word": "feedback", "ipa": "/ˈfiːdbæk/", "pos": "danh từ", "meaning": "ý kiến phản hồi", "example": "Thank you for your feedback.", "example_vi": "Cảm ơn ý kiến phản hồi của anh/chị."},
    {"id": "u05v28", "word": "assign", "ipa": "/əˈsaɪn/", "pos": "động từ", "meaning": "giao (việc)", "example": "I'll assign this task to Minh.", "example_vi": "Tôi sẽ giao việc này cho Minh."}
  ],
  "lessons": [
    {
      "id": "u05l1",
      "title": "Mở đầu và nêu ý kiến",
      "minutes": 9,
      "steps": [
        {"type": "vocab", "words": ["u05v01", "u05v02", "u05v03", "u05v04", "u05v05", "u05v06", "u05v07", "u05v08", "u05v15", "u05v16", "u05v19", "u05v23", "u05v26", "u05v27"]},
        {"type": "dialogue", "title": "Họp phòng hằng tuần", "lines": [
          {"speaker": "Ms. Ha", "en": "Good morning, everyone. Shall we get started? The objective today is to agree on the marketing plan.", "vi": "Chào buổi sáng mọi người. Chúng ta bắt đầu nhé? Mục tiêu hôm nay là thống nhất kế hoạch marketing."},
          {"speaker": "Ms. Ha", "en": "Tom, what's your opinion on the new proposal?", "vi": "Tom, anh nghĩ sao về bản đề xuất mới?"},
          {"speaker": "Tom", "en": "I think it's a good idea, but my main concern is the cost.", "vi": "Tôi nghĩ đó là ý tưởng tốt, nhưng điều tôi lo nhất là chi phí."},
          {"speaker": "Mr. Duc", "en": "Sorry to interrupt. I agree with Tom. Maybe we could start with a smaller budget.", "vi": "Xin lỗi đã ngắt lời. Tôi đồng ý với Tom. Có lẽ ta nên bắt đầu với ngân sách nhỏ hơn."},
          {"speaker": "Ms. Ha", "en": "That's a good point. Does anyone disagree?", "vi": "Ý đó hay. Có ai không đồng ý không?"}
        ]},
        {"type": "grammar", "title": "Nêu ý kiến lịch sự", "explain": "Để nêu ý kiến: 'I think...', 'In my opinion,...'. Để đồng ý: 'I agree with you', 'That's a good point'. Để phản đối nhẹ nhàng, thêm từ làm mềm: 'I'm not sure I agree', 'I see your point, but...'. Người nói tiếng Anh trong công việc hiếm khi nói thẳng 'You are wrong'.", "examples": [
          {"en": "In my opinion, we should wait.", "vi": "Theo tôi, chúng ta nên chờ."},
          {"en": "I see your point, but the deadline is very close.", "vi": "Tôi hiểu ý anh/chị, nhưng hạn chót đã rất gần."},
          {"en": "I'm not sure I agree with that.", "vi": "Tôi không chắc là mình đồng ý với điều đó."}
        ]},
        {"type": "choice", "question": "Bạn không đồng ý với sếp nhưng muốn giữ lịch sự. Bạn nói:", "options": ["I see your point, but I have a concern about the cost.", "You are wrong.", "No, that's bad."], "answer": 0, "explain": "'I see your point, but...' ghi nhận ý người khác trước khi nêu quan điểm, rất lịch sự."},
        {"type": "fill", "sentence": "I completely ___ with you.", "options": ["agree", "am agree", "agreeing"], "answer": 0, "explain": "'Agree' là động từ, không dùng 'am agree'. Nói: I agree with you."},
        {"type": "order", "vi": "Theo tôi, chúng ta cần thêm thời gian.", "answer": "In my opinion we need more time", "explain": "'In my opinion' đặt ở đầu câu, thường có dấu phẩy sau đó."},
        {"type": "listen", "text": "Sorry to interrupt, but may I add something?", "options": ["Xin lỗi đã ngắt lời, tôi bổ sung một chút được không?", "Xin lỗi, tôi phải về sớm.", "Xin lỗi, tôi không đồng ý."], "answer": 0, "explain": "Câu này giúp bạn xin phát biểu lịch sự giữa cuộc họp."},
        {"type": "speak", "text": "That's a good point, but my main concern is the cost.", "vi": "Ý đó hay, nhưng điều tôi lo nhất là chi phí."}
      ]
    },
    {
      "id": "u05l2",
      "title": "Làm rõ và kết thúc cuộc họp",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u05v09", "u05v10", "u05v11", "u05v12", "u05v13", "u05v14", "u05v17", "u05v18", "u05v20", "u05v21", "u05v22", "u05v24", "u05v25", "u05v28"]},
        {"type": "dialogue", "title": "Chốt việc cuối buổi họp", "lines": [
          {"speaker": "Ms. Ha", "en": "We're almost out of time. Let me summarise what we've decided.", "vi": "Chúng ta sắp hết giờ. Để tôi tóm tắt những gì đã quyết định."},
          {"speaker": "Mr. Duc", "en": "Sorry, could you clarify the deadline for the report?", "vi": "Xin lỗi, chị làm rõ giúp hạn chót của báo cáo được không?"},
          {"speaker": "Ms. Ha", "en": "Of course. The deadline is next Friday. Duc, I'll assign the report to you.", "vi": "Được. Hạn chót là thứ Sáu tuần sau. Đức, tôi giao báo cáo cho anh."},
          {"speaker": "Mr. Duc", "en": "No problem. I'll follow up with the sales team.", "vi": "Không vấn đề gì. Tôi sẽ trao đổi tiếp với nhóm bán hàng."},
          {"speaker": "Ms. Ha", "en": "Great. Lan will send the minutes this afternoon. Thank you all for coming.", "vi": "Tốt. Chiều nay Lan sẽ gửi biên bản. Cảm ơn mọi người đã tham dự."}
        ]},
        {"type": "grammar", "title": "Đề xuất với Let's / Shall we / Could you", "explain": "'Let's + động từ' = chúng ta hãy... 'Shall we + động từ?' = chúng ta... nhé? 'Could you + động từ?' = nhờ ai đó làm gì. Đây là ba cấu trúc rất hay dùng để điều phối cuộc họp.", "examples": [
          {"en": "Let's move on to the next item.", "vi": "Chúng ta chuyển sang nội dung tiếp theo."},
          {"en": "Shall we take a short break?", "vi": "Chúng ta nghỉ giải lao một chút nhé?"},
          {"en": "Could you send me the minutes?", "vi": "Anh/chị gửi tôi biên bản họp được không?"}
        ]},
        {"type": "fill", "sentence": "Let's ___ on to the next item.", "options": ["move", "moving", "to move"], "answer": 0, "explain": "Sau 'Let's' là động từ nguyên mẫu không 'to'."},
        {"type": "choice", "question": "\"The project is on track\" nghĩa là:", "options": ["Dự án đang đúng tiến độ.", "Dự án bị chậm.", "Dự án đã bị hủy."], "answer": 0, "explain": "'On track' = đúng kế hoạch, đúng tiến độ."},
        {"type": "order", "vi": "Để tôi tóm tắt các ý chính.", "answer": "Let me summarise the main points", "explain": "'Let me + động từ' = để tôi làm gì đó."},
        {"type": "listen", "text": "The meeting has been postponed until next week.", "options": ["Cuộc họp đã được hoãn sang tuần sau.", "Cuộc họp sẽ diễn ra sớm hơn.", "Cuộc họp đã kết thúc."], "answer": 0, "explain": "'Postpone' = hoãn lại."},
        {"type": "speak", "text": "Sorry, could you clarify the deadline?", "vi": "Xin lỗi, anh/chị làm rõ giúp hạn chót được không?"}
      ]
    }
  ]
}
,
{
  "id": "u06",
  "group": "work",
  "title": "Viết email",
  "title_en": "Writing Emails",
  "level": "A2",
  "description": "Mở đầu, trình bày yêu cầu, gửi tệp đính kèm và kết thúc email công việc.",
  "icon": "email",
  "vocabulary": [
    {"id": "u06v01", "word": "subject line", "ipa": "/ˈsʌbdʒɪkt laɪn/", "pos": "danh từ", "meaning": "dòng tiêu đề email", "example": "Write a clear subject line.", "example_vi": "Hãy viết dòng tiêu đề rõ ràng."},
    {"id": "u06v02", "word": "attachment", "ipa": "/əˈtætʃmənt/", "pos": "danh từ", "meaning": "tệp đính kèm", "example": "I can't open the attachment.", "example_vi": "Tôi không mở được tệp đính kèm."},
    {"id": "u06v03", "word": "attach", "ipa": "/əˈtætʃ/", "pos": "động từ", "meaning": "đính kèm", "example": "I have attached the contract.", "example_vi": "Tôi đã đính kèm hợp đồng."},
    {"id": "u06v04", "word": "forward", "ipa": "/ˈfɔːwəd/", "pos": "động từ", "meaning": "chuyển tiếp", "example": "Could you forward this email to the team?", "example_vi": "Anh/chị chuyển tiếp email này cho cả nhóm được không?"},
    {"id": "u06v05", "word": "reply", "ipa": "/rɪˈplaɪ/", "pos": "động từ, danh từ", "meaning": "trả lời, hồi đáp", "example": "Thank you for your quick reply.", "example_vi": "Cảm ơn anh/chị đã phản hồi nhanh."},
    {"id": "u06v06", "word": "recipient", "ipa": "/rɪˈsɪpiənt/", "pos": "danh từ", "meaning": "người nhận", "example": "Check the recipients before you send.", "example_vi": "Kiểm tra người nhận trước khi gửi."},
    {"id": "u06v07", "word": "copy in", "ipa": "/ˈkɒpi ɪn/", "pos": "cụm động từ", "meaning": "cc (gửi đồng thời) cho ai", "example": "I've copied in my manager.", "example_vi": "Tôi đã cc cho quản lý của tôi."},
    {"id": "u06v08", "word": "regards", "ipa": "/rɪˈɡɑːdz/", "pos": "danh từ", "meaning": "lời chào (cuối thư)", "example": "Best regards, Hoang", "example_vi": "Trân trọng, Hoàng"},
    {"id": "u06v09", "word": "sincerely", "ipa": "/sɪnˈsɪəli/", "pos": "trạng từ", "meaning": "trân trọng (cuối thư trang trọng)", "example": "Yours sincerely, Nguyen Van An", "example_vi": "Trân trọng, Nguyễn Văn An"},
    {"id": "u06v10", "word": "enquiry", "ipa": "/ɪnˈkwaɪəri/", "pos": "danh từ", "meaning": "yêu cầu thông tin, thắc mắc", "example": "Thank you for your enquiry about our services.", "example_vi": "Cảm ơn anh/chị đã quan tâm hỏi về dịch vụ của chúng tôi."},
    {"id": "u06v11", "word": "request", "ipa": "/rɪˈkwest/", "pos": "danh từ, động từ", "meaning": "yêu cầu, đề nghị", "example": "I'm writing to request a price list.", "example_vi": "Tôi viết thư này để xin bảng giá."},
    {"id": "u06v12", "word": "apologise", "ipa": "/əˈpɒlədʒaɪz/", "pos": "động từ", "meaning": "xin lỗi", "example": "We apologise for the delay.", "example_vi": "Chúng tôi xin lỗi vì sự chậm trễ."},
    {"id": "u06v13", "word": "inconvenience", "ipa": "/ˌɪnkənˈviːniəns/", "pos": "danh từ", "meaning": "sự bất tiện", "example": "Sorry for any inconvenience.", "example_vi": "Xin lỗi vì mọi bất tiện."},
    {"id": "u06v14", "word": "appreciate", "ipa": "/əˈpriːʃieɪt/", "pos": "động từ", "meaning": "đánh giá cao, cảm kích", "example": "I really appreciate your help.", "example_vi": "Tôi rất cảm kích sự giúp đỡ của anh/chị."},
    {"id": "u06v15", "word": "reminder", "ipa": "/rɪˈmaɪndə(r)/", "pos": "danh từ", "meaning": "lời nhắc", "example": "This is a friendly reminder about tomorrow's meeting.", "example_vi": "Xin nhắc nhẹ về cuộc họp ngày mai."},
    {"id": "u06v16", "word": "draft", "ipa": "/drɑːft/", "pos": "danh từ", "meaning": "bản nháp", "example": "Please see the first draft of the report.", "example_vi": "Mời xem bản nháp đầu tiên của báo cáo."},
    {"id": "u06v17", "word": "invoice", "ipa": "/ˈɪnvɔɪs/", "pos": "danh từ", "meaning": "hóa đơn (thương mại)", "example": "Please find the invoice attached.", "example_vi": "Hóa đơn được đính kèm trong email."},
    {"id": "u06v18", "word": "quotation", "ipa": "/kwəʊˈteɪʃn/", "pos": "danh từ", "meaning": "bảng báo giá", "example": "Could you send us a quotation for 500 units?", "example_vi": "Anh/chị gửi chúng tôi báo giá cho 500 sản phẩm được không?"},
    {"id": "u06v19", "word": "schedule", "ipa": "/ˈʃedjuːl/", "pos": "danh từ", "meaning": "lịch trình", "example": "I'll check my schedule and get back to you.", "example_vi": "Tôi sẽ xem lịch và phản hồi anh/chị."},
    {"id": "u06v20", "word": "promptly", "ipa": "/ˈprɒmptli/", "pos": "trạng từ", "meaning": "nhanh chóng, kịp thời", "example": "Thank you for replying so promptly.", "example_vi": "Cảm ơn anh/chị đã trả lời nhanh như vậy."},
    {"id": "u06v21", "word": "kindly", "ipa": "/ˈkaɪndli/", "pos": "trạng từ", "meaning": "vui lòng (trang trọng)", "example": "Kindly confirm receipt of this email.", "example_vi": "Vui lòng xác nhận đã nhận được email này."},
    {"id": "u06v22", "word": "further", "ipa": "/ˈfɜːðə(r)/", "pos": "tính từ", "meaning": "thêm, bổ sung", "example": "Please contact me if you need further information.", "example_vi": "Vui lòng liên hệ tôi nếu cần thêm thông tin."},
    {"id": "u06v23", "word": "assistance", "ipa": "/əˈsɪstəns/", "pos": "danh từ", "meaning": "sự hỗ trợ", "example": "Thank you for your assistance.", "example_vi": "Cảm ơn sự hỗ trợ của anh/chị."},
    {"id": "u06v24", "word": "acknowledge", "ipa": "/əkˈnɒlɪdʒ/", "pos": "động từ", "meaning": "xác nhận (đã nhận)", "example": "Please acknowledge receipt of the documents.", "example_vi": "Vui lòng xác nhận đã nhận được tài liệu."},
    {"id": "u06v25", "word": "in advance", "ipa": "/ɪn ədˈvɑːns/", "pos": "cụm từ", "meaning": "trước", "example": "Thank you in advance for your help.", "example_vi": "Xin cảm ơn trước sự giúp đỡ của anh/chị."},
    {"id": "u06v26", "word": "signature", "ipa": "/ˈsɪɡnətʃə(r)/", "pos": "danh từ", "meaning": "chữ ký", "example": "Please add your phone number to your email signature.", "example_vi": "Hãy thêm số điện thoại vào chữ ký email."},
    {"id": "u06v27", "word": "out of office", "ipa": "/ˌaʊt əv ˈɒfɪs/", "pos": "cụm từ", "meaning": "vắng mặt (không ở văn phòng)", "example": "I'm out of office until Monday.", "example_vi": "Tôi vắng mặt đến thứ Hai."},
    {"id": "u06v28", "word": "approve", "ipa": "/əˈpruːv/", "pos": "động từ", "meaning": "phê duyệt", "example": "The director has approved the budget.", "example_vi": "Giám đốc đã phê duyệt ngân sách."}
  ],
  "lessons": [
    {
      "id": "u06l1",
      "title": "Mở đầu và nêu mục đích",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u06v01", "u06v05", "u06v06", "u06v07", "u06v08", "u06v09", "u06v10", "u06v11", "u06v14", "u06v18", "u06v19", "u06v22", "u06v25", "u06v26"]},
        {"type": "dialogue", "title": "Email xin báo giá", "lines": [
          {"speaker": "Email", "en": "Subject: Request for quotation – office chairs", "vi": "Tiêu đề: Đề nghị báo giá – ghế văn phòng"},
          {"speaker": "Email", "en": "Dear Mr. Brown,", "vi": "Kính gửi ông Brown,"},
          {"speaker": "Email", "en": "I am writing to request a quotation for 50 office chairs.", "vi": "Tôi viết thư này để đề nghị báo giá cho 50 chiếc ghế văn phòng."},
          {"speaker": "Email", "en": "We would also appreciate some information about delivery times.", "vi": "Chúng tôi cũng rất mong nhận được thông tin về thời gian giao hàng."},
          {"speaker": "Email", "en": "Thank you in advance for your help.", "vi": "Xin cảm ơn trước sự giúp đỡ của ông."},
          {"speaker": "Email", "en": "Best regards, Tran Thi Lan", "vi": "Trân trọng, Trần Thị Lan"}
        ]},
        {"type": "grammar", "title": "Cấu trúc email công việc", "explain": "Một email ngắn gồm: lời chào (Dear + tên), câu nêu mục đích (I am writing to + động từ), nội dung chính, lời kết (Thank you / I look forward to hearing from you) và ký tên (Best regards). Trong email trang trọng, nên viết đầy đủ 'I am' thay vì 'I'm'.", "examples": [
          {"en": "I am writing to confirm our meeting on Monday.", "vi": "Tôi viết thư này để xác nhận cuộc họp vào thứ Hai."},
          {"en": "I am writing regarding your order.", "vi": "Tôi viết thư về đơn hàng của anh/chị."},
          {"en": "I look forward to hearing from you.", "vi": "Mong sớm nhận được phản hồi của anh/chị."}
        ]},
        {"type": "fill", "sentence": "I am writing ___ request a price list.", "options": ["to", "for", "with"], "answer": 0, "explain": "Cấu trúc nêu mục đích: I am writing to + động từ nguyên mẫu."},
        {"type": "choice", "question": "Lời kết nào phù hợp cho email công việc thông thường?", "options": ["Best regards,", "Love,", "Bye bye,"], "answer": 0, "explain": "'Best regards' lịch sự và phổ biến nhất trong email công việc."},
        {"type": "order", "vi": "Mong sớm nhận được phản hồi của anh/chị.", "answer": "I look forward to hearing from you", "explain": "Sau 'look forward to', động từ dùng dạng -ing: hearing."},
        {"type": "listen", "text": "Thank you in advance for your help.", "options": ["Xin cảm ơn trước sự giúp đỡ của anh/chị.", "Cảm ơn vì đã giúp tôi hôm qua.", "Tôi sẽ giúp anh/chị sau."], "answer": 0, "explain": "'In advance' = trước (cảm ơn trước khi được giúp)."},
        {"type": "speak", "text": "I am writing to request a quotation.", "vi": "Tôi viết thư này để đề nghị báo giá."}
      ]
    },
    {
      "id": "u06l2",
      "title": "Đính kèm, xin lỗi và nhắc việc",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u06v02", "u06v03", "u06v04", "u06v12", "u06v13", "u06v15", "u06v16", "u06v17", "u06v20", "u06v21", "u06v23", "u06v24", "u06v27", "u06v28"]},
        {"type": "dialogue", "title": "Email gửi hóa đơn và xin lỗi", "lines": [
          {"speaker": "Email", "en": "Dear Ms. Taylor,", "vi": "Kính gửi bà Taylor,"},
          {"speaker": "Email", "en": "Please find attached the invoice for your recent order.", "vi": "Xin gửi kèm hóa đơn cho đơn hàng gần đây của bà."},
          {"speaker": "Email", "en": "We apologise for the delay and for any inconvenience this may have caused.", "vi": "Chúng tôi xin lỗi vì sự chậm trễ và mọi bất tiện có thể đã gây ra."},
          {"speaker": "Email", "en": "I would be grateful if you could confirm receipt.", "vi": "Tôi rất cảm ơn nếu bà có thể xác nhận đã nhận được."},
          {"speaker": "Email", "en": "Please let me know if you need any further assistance.", "vi": "Vui lòng cho tôi biết nếu bà cần hỗ trợ thêm."},
          {"speaker": "Email", "en": "Kind regards, Pham Minh Tuan", "vi": "Trân trọng, Phạm Minh Tuấn"}
        ]},
        {"type": "grammar", "title": "Nhờ vả trang trọng trong email", "explain": "'Please find attached...' = xin gửi kèm... 'I would be grateful if you could + động từ' = tôi rất cảm ơn nếu anh/chị có thể... Cấu trúc này lịch sự hơn 'Please + động từ', phù hợp khi viết cho khách hàng hoặc cấp trên.", "examples": [
          {"en": "Please find attached the meeting agenda.", "vi": "Xin gửi kèm chương trình họp."},
          {"en": "I would be grateful if you could reply by Friday.", "vi": "Tôi rất cảm ơn nếu anh/chị có thể trả lời trước thứ Sáu."}
        ]},
        {"type": "fill", "sentence": "I would be grateful if you ___ send me the report.", "options": ["could", "can to", "will to"], "answer": 0, "explain": "Cấu trúc cố định: I would be grateful if you could + động từ nguyên mẫu."},
        {"type": "choice", "question": "Bạn đi công tác và cài thư trả lời tự động. Câu nào phù hợp?", "options": ["I am out of office until 15 March.", "I am not in the office forever.", "Office is out of me."], "answer": 0, "explain": "'Out of office until + ngày' là câu chuẩn cho thư trả lời tự động."},
        {"type": "order", "vi": "Chúng tôi xin lỗi vì sự chậm trễ.", "answer": "We apologise for the delay", "explain": "'Apologise for + danh từ' = xin lỗi vì điều gì."},
        {"type": "listen", "text": "Please find attached the invoice.", "options": ["Xin gửi kèm hóa đơn.", "Vui lòng thanh toán hóa đơn.", "Hóa đơn đã bị mất."], "answer": 0, "explain": "'Please find attached' là câu mở đầu quen thuộc khi gửi tệp."},
        {"type": "speak", "text": "Please let me know if you need any further assistance.", "vi": "Vui lòng cho tôi biết nếu anh/chị cần hỗ trợ thêm."}
      ]
    }
  ]
}
,
{
  "id": "u07",
  "group": "work",
  "title": "Trình bày số liệu và báo cáo",
  "title_en": "Presenting Figures & Reports",
  "level": "B1",
  "description": "Mô tả xu hướng tăng giảm, so sánh số liệu, đọc biểu đồ và trình bày ngắn gọn.",
  "icon": "chart",
  "vocabulary": [
    {"id": "u07v01", "word": "increase", "ipa": "/ɪnˈkriːs/", "pos": "động từ", "meaning": "tăng", "example": "Sales increased by ten percent this year.", "example_vi": "Doanh số năm nay tăng mười phần trăm."},
    {"id": "u07v02", "word": "decrease", "ipa": "/dɪˈkriːs/", "pos": "động từ", "meaning": "giảm", "example": "Costs decreased slightly in March.", "example_vi": "Chi phí giảm nhẹ trong tháng Ba."},
    {"id": "u07v03", "word": "rise", "ipa": "/raɪz/", "pos": "động từ, danh từ", "meaning": "tăng lên; sự tăng", "example": "Prices rose sharply last quarter.", "example_vi": "Giá tăng mạnh trong quý trước."},
    {"id": "u07v04", "word": "fall", "ipa": "/fɔːl/", "pos": "động từ, danh từ", "meaning": "giảm xuống; sự sụt giảm", "example": "Online orders fell to 2,000 in July.", "example_vi": "Đơn hàng trực tuyến giảm xuống còn 2.000 trong tháng Bảy."},
    {"id": "u07v05", "word": "remain stable", "ipa": "/rɪˈmeɪn ˈsteɪbl/", "pos": "cụm động từ", "meaning": "giữ ổn định", "example": "The number of customers remained stable.", "example_vi": "Số lượng khách hàng giữ ổn định."},
    {"id": "u07v06", "word": "percent", "ipa": "/pəˈsent/", "pos": "danh từ", "meaning": "phần trăm", "example": "Eighty percent of our clients are in Asia.", "example_vi": "Tám mươi phần trăm khách hàng của chúng tôi ở châu Á."},
    {"id": "u07v07", "word": "percentage", "ipa": "/pəˈsentɪdʒ/", "pos": "danh từ", "meaning": "tỷ lệ phần trăm", "example": "A small percentage of orders were returned.", "example_vi": "Một tỷ lệ nhỏ đơn hàng bị trả lại."},
    {"id": "u07v08", "word": "revenue", "ipa": "/ˈrevənjuː/", "pos": "danh từ", "meaning": "doanh thu", "example": "Our revenue reached five million dollars.", "example_vi": "Doanh thu của chúng tôi đạt năm triệu đô la."},
    {"id": "u07v09", "word": "profit", "ipa": "/ˈprɒfɪt/", "pos": "danh từ", "meaning": "lợi nhuận", "example": "Profit was lower than expected.", "example_vi": "Lợi nhuận thấp hơn dự kiến."},
    {"id": "u07v10", "word": "cost", "ipa": "/kɒst/", "pos": "danh từ", "meaning": "chi phí", "example": "We need to reduce our operating costs.", "example_vi": "Chúng ta cần giảm chi phí vận hành."},
    {"id": "u07v11", "word": "budget", "ipa": "/ˈbʌdʒɪt/", "pos": "danh từ", "meaning": "ngân sách", "example": "The project is within budget.", "example_vi": "Dự án nằm trong ngân sách."},
    {"id": "u07v12", "word": "quarter", "ipa": "/ˈkwɔːtə(r)/", "pos": "danh từ", "meaning": "quý (ba tháng)", "example": "Sales were strong in the second quarter.", "example_vi": "Doanh số quý hai rất tốt."},
    {"id": "u07v13", "word": "annual", "ipa": "/ˈænjuəl/", "pos": "tính từ", "meaning": "hằng năm", "example": "The annual report will be published in April.", "example_vi": "Báo cáo thường niên sẽ được công bố vào tháng Tư."},
    {"id": "u07v14", "word": "figure", "ipa": "/ˈfɪɡə(r)/", "pos": "danh từ", "meaning": "con số, số liệu", "example": "Let's look at the sales figures.", "example_vi": "Chúng ta cùng xem số liệu bán hàng."},
    {"id": "u07v15", "word": "chart", "ipa": "/tʃɑːt/", "pos": "danh từ", "meaning": "biểu đồ", "example": "This chart shows our market share.", "example_vi": "Biểu đồ này thể hiện thị phần của chúng ta."},
    {"id": "u07v16", "word": "graph", "ipa": "/ɡrɑːf/", "pos": "danh từ", "meaning": "đồ thị", "example": "As you can see from the graph, sales went up.", "example_vi": "Như quý vị thấy trên đồ thị, doanh số đã tăng."},
    {"id": "u07v17", "word": "trend", "ipa": "/trend/", "pos": "danh từ", "meaning": "xu hướng", "example": "There is a clear upward trend.", "example_vi": "Có một xu hướng tăng rõ rệt."},
    {"id": "u07v18", "word": "significant", "ipa": "/sɪɡˈnɪfɪkənt/", "pos": "tính từ", "meaning": "đáng kể", "example": "There was a significant drop in sales.", "example_vi": "Doanh số đã giảm đáng kể."},
    {"id": "u07v19", "word": "slightly", "ipa": "/ˈslaɪtli/", "pos": "trạng từ", "meaning": "nhẹ, một chút", "example": "Profit rose slightly in May.", "example_vi": "Lợi nhuận tăng nhẹ trong tháng Năm."},
    {"id": "u07v20", "word": "sharply", "ipa": "/ˈʃɑːpli/", "pos": "trạng từ", "meaning": "mạnh, đột ngột", "example": "The price of oil fell sharply.", "example_vi": "Giá dầu giảm mạnh."},
    {"id": "u07v21", "word": "compared with", "ipa": "/kəmˈpeəd wɪð/", "pos": "cụm giới từ", "meaning": "so với", "example": "Compared with last year, costs are lower.", "example_vi": "So với năm ngoái, chi phí thấp hơn."},
    {"id": "u07v22", "word": "forecast", "ipa": "/ˈfɔːkɑːst/", "pos": "danh từ", "meaning": "dự báo", "example": "Our forecast for next year is positive.", "example_vi": "Dự báo của chúng tôi cho năm tới là khả quan."},
    {"id": "u07v23", "word": "target", "ipa": "/ˈtɑːɡɪt/", "pos": "danh từ", "meaning": "chỉ tiêu, mục tiêu", "example": "We met our sales target in June.", "example_vi": "Chúng tôi đã đạt chỉ tiêu doanh số tháng Sáu."},
    {"id": "u07v24", "word": "approximately", "ipa": "/əˈprɒksɪmətli/", "pos": "trạng từ", "meaning": "khoảng, xấp xỉ", "example": "Approximately 300 people visited our stand.", "example_vi": "Khoảng 300 người đã ghé gian hàng của chúng tôi."},
    {"id": "u07v25", "word": "million", "ipa": "/ˈmɪljən/", "pos": "số từ", "meaning": "triệu", "example": "The company has 1.5 million customers.", "example_vi": "Công ty có 1,5 triệu khách hàng."},
    {"id": "u07v26", "word": "billion", "ipa": "/ˈbɪljən/", "pos": "số từ", "meaning": "tỷ", "example": "The project cost two billion dong.", "example_vi": "Dự án tốn hai tỷ đồng."},
    {"id": "u07v27", "word": "peak", "ipa": "/piːk/", "pos": "danh từ, động từ", "meaning": "đỉnh; đạt đỉnh", "example": "Sales peaked in December.", "example_vi": "Doanh số đạt đỉnh vào tháng Mười Hai."},
    {"id": "u07v28", "word": "overview", "ipa": "/ˈəʊvəvjuː/", "pos": "danh từ", "meaning": "tổng quan", "example": "Let me give you a brief overview.", "example_vi": "Để tôi trình bày tổng quan ngắn gọn."}
  ],
  "lessons": [
    {
      "id": "u07l1",
      "title": "Mô tả xu hướng tăng giảm",
      "minutes": 9,
      "steps": [
        {"type": "vocab", "words": ["u07v01", "u07v02", "u07v03", "u07v04", "u07v05", "u07v06", "u07v07", "u07v12", "u07v14", "u07v17", "u07v18", "u07v19", "u07v20", "u07v27"]},
        {"type": "dialogue", "title": "Báo cáo doanh số quý", "lines": [
          {"speaker": "Ms. Thu", "en": "Let's look at the sales figures for the third quarter.", "vi": "Chúng ta cùng xem số liệu bán hàng quý ba."},
          {"speaker": "Ms. Thu", "en": "In July, sales increased slightly to 1.2 million dollars.", "vi": "Tháng Bảy, doanh số tăng nhẹ lên 1,2 triệu đô la."},
          {"speaker": "Ms. Thu", "en": "In August, they rose sharply and peaked at 1.8 million.", "vi": "Tháng Tám, doanh số tăng mạnh và đạt đỉnh 1,8 triệu."},
          {"speaker": "Ms. Thu", "en": "However, in September they fell by fifteen percent.", "vi": "Tuy nhiên, tháng Chín doanh số giảm mười lăm phần trăm."},
          {"speaker": "Mr. Kim", "en": "What caused the fall in September?", "vi": "Nguyên nhân nào khiến doanh số tháng Chín giảm?"},
          {"speaker": "Ms. Thu", "en": "Mainly the rainy season. Overall, the trend is still positive.", "vi": "Chủ yếu do mùa mưa. Nhìn chung, xu hướng vẫn tích cực."}
        ]},
        {"type": "grammar", "title": "Động từ + trạng từ mô tả mức độ", "explain": "Kết hợp động từ chỉ xu hướng (increase, rise, decrease, fall) với trạng từ chỉ mức độ: slightly (nhẹ), steadily (đều đặn), significantly (đáng kể), sharply (mạnh). Khi nói về quá khứ, dùng dạng quá khứ: rise → rose, fall → fell, increase → increased.", "examples": [
          {"en": "Sales rose steadily throughout the year.", "vi": "Doanh số tăng đều suốt cả năm."},
          {"en": "Costs fell significantly in April.", "vi": "Chi phí giảm đáng kể trong tháng Tư."}
        ]},
        {"type": "fill", "sentence": "Last month, prices ___ sharply.", "options": ["rose", "rise", "rised"], "answer": 0, "explain": "'Rise' là động từ bất quy tắc: rise → rose → risen."},
        {"type": "choice", "question": "\"Sales increased slightly\" nghĩa là:", "options": ["Doanh số tăng nhẹ.", "Doanh số tăng mạnh.", "Doanh số giảm nhẹ."], "answer": 0, "explain": "'Slightly' = nhẹ, một chút."},
        {"type": "order", "vi": "Doanh số đạt đỉnh vào tháng Mười Hai.", "answer": "Sales peaked in December", "explain": "'Peak' dùng như động từ: đạt mức cao nhất."},
        {"type": "listen", "text": "In September, sales fell by fifteen percent.", "options": ["Tháng Chín, doanh số giảm 15%.", "Tháng Chín, doanh số tăng 15%.", "Tháng Chín, doanh số giảm 50%."], "answer": 0, "explain": "Chú ý phân biệt 'fifteen' (15) và 'fifty' (50): fifteen nhấn âm cuối /ˌfɪfˈtiːn/."},
        {"type": "speak", "text": "Sales rose sharply and peaked in August.", "vi": "Doanh số tăng mạnh và đạt đỉnh vào tháng Tám."}
      ]
    },
    {
      "id": "u07l2",
      "title": "So sánh và đọc số liệu",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u07v08", "u07v09", "u07v10", "u07v11", "u07v13", "u07v15", "u07v16", "u07v21", "u07v22", "u07v23", "u07v24", "u07v25", "u07v26", "u07v28"]},
        {"type": "dialogue", "title": "Trình bày báo cáo năm", "lines": [
          {"speaker": "Mr. Long", "en": "Good afternoon. Let me give you a brief overview of our annual results.", "vi": "Chào buổi chiều. Tôi xin trình bày tổng quan ngắn về kết quả cả năm."},
          {"speaker": "Mr. Long", "en": "As you can see from this chart, revenue rose from 40 to 46 billion dong.", "vi": "Như quý vị thấy trên biểu đồ, doanh thu tăng từ 40 lên 46 tỷ đồng."},
          {"speaker": "Mr. Long", "en": "Compared with last year, our costs are approximately five percent lower.", "vi": "So với năm ngoái, chi phí của chúng ta thấp hơn khoảng năm phần trăm."},
          {"speaker": "Mr. Long", "en": "As a result, we met our profit target.", "vi": "Nhờ đó, chúng ta đã đạt chỉ tiêu lợi nhuận."},
          {"speaker": "Mr. Long", "en": "Our forecast for next year is growth of around eight percent.", "vi": "Dự báo năm tới tăng trưởng khoảng tám phần trăm."}
        ]},
        {"type": "grammar", "title": "Giới từ với số liệu: from, to, by, at", "explain": "'From A to B' = từ A lên/xuống B. 'By + mức chênh lệch' = tăng/giảm bao nhiêu. 'At + con số' = ở mức. Ví dụ: tăng từ 40 lên 46 tỷ là tăng 'by 6 billion'. Lưu ý: số thập phân trong tiếng Anh dùng dấu chấm (1.5), đọc là 'one point five'.", "examples": [
          {"en": "Revenue rose from 40 to 46 billion.", "vi": "Doanh thu tăng từ 40 lên 46 tỷ."},
          {"en": "Revenue rose by 6 billion.", "vi": "Doanh thu tăng thêm 6 tỷ."},
          {"en": "Sales peaked at 1.8 million.", "vi": "Doanh số đạt đỉnh ở mức 1,8 triệu."}
        ]},
        {"type": "fill", "sentence": "Costs decreased ___ 15% to 10%.", "options": ["from", "by", "at"], "answer": 0, "explain": "'From A to B' mô tả thay đổi từ mức này sang mức khác: chi phí giảm từ 15% xuống 10%."},
        {"type": "fill", "sentence": "Revenue rose ___ 6 billion dong.", "options": ["by", "at", "from"], "answer": 0, "explain": "'By + con số' cho biết mức chênh lệch: tăng thêm 6 tỷ đồng."},
        {"type": "choice", "question": "Đọc số \"2.5 million\" thế nào?", "options": ["two point five million", "two comma five million", "two and five millions"], "answer": 0, "explain": "Dấu chấm thập phân đọc là 'point'. 'Million' sau con số không thêm -s."},
        {"type": "order", "vi": "So với năm ngoái, chi phí thấp hơn.", "answer": "Compared with last year costs are lower", "explain": "'Compared with + mốc so sánh' thường đứng đầu câu."},
        {"type": "listen", "text": "We met our profit target.", "options": ["Chúng ta đã đạt chỉ tiêu lợi nhuận.", "Chúng ta đã gặp đối tác về lợi nhuận.", "Chúng ta chưa đạt chỉ tiêu."], "answer": 0, "explain": "'Meet a target' = đạt chỉ tiêu (không phải 'gặp')."},
        {"type": "speak", "text": "Let me give you a brief overview of our results.", "vi": "Để tôi trình bày tổng quan ngắn gọn về kết quả."}
      ]
    }
  ]
}
,
{
  "id": "u08",
  "group": "work",
  "title": "Gặp gỡ đối tác",
  "title_en": "Meeting Business Partners",
  "level": "B1",
  "description": "Đón tiếp đối tác, trò chuyện xã giao, giới thiệu công ty và bàn về hợp tác.",
  "icon": "partners",
  "vocabulary": [
    {"id": "u08v01", "word": "partner", "ipa": "/ˈpɑːtnə(r)/", "pos": "danh từ", "meaning": "đối tác", "example": "They have been our partner for ten years.", "example_vi": "Họ là đối tác của chúng tôi đã mười năm."},
    {"id": "u08v02", "word": "client", "ipa": "/ˈklaɪənt/", "pos": "danh từ", "meaning": "khách hàng (doanh nghiệp, dịch vụ)", "example": "We are meeting an important client today.", "example_vi": "Hôm nay chúng tôi gặp một khách hàng quan trọng."},
    {"id": "u08v03", "word": "negotiate", "ipa": "/nɪˈɡəʊʃieɪt/", "pos": "động từ", "meaning": "đàm phán", "example": "We need to negotiate the price.", "example_vi": "Chúng ta cần đàm phán về giá."},
    {"id": "u08v04", "word": "contract", "ipa": "/ˈkɒntrækt/", "pos": "danh từ", "meaning": "hợp đồng", "example": "The contract will be ready next week.", "example_vi": "Hợp đồng sẽ sẵn sàng vào tuần tới."},
    {"id": "u08v05", "word": "deal", "ipa": "/diːl/", "pos": "danh từ", "meaning": "thỏa thuận, thương vụ", "example": "I think we have a deal.", "example_vi": "Tôi nghĩ chúng ta đã đạt thỏa thuận."},
    {"id": "u08v06", "word": "terms", "ipa": "/tɜːmz/", "pos": "danh từ (số nhiều)", "meaning": "điều khoản", "example": "Let's discuss the terms of the agreement.", "example_vi": "Chúng ta cùng bàn các điều khoản của thỏa thuận."},
    {"id": "u08v07", "word": "cooperation", "ipa": "/kəʊˌɒpəˈreɪʃn/", "pos": "danh từ", "meaning": "sự hợp tác", "example": "Thank you for your cooperation.", "example_vi": "Cảm ơn sự hợp tác của quý vị."},
    {"id": "u08v08", "word": "long-term", "ipa": "/ˌlɒŋ ˈtɜːm/", "pos": "tính từ", "meaning": "lâu dài", "example": "We hope to build a long-term relationship.", "example_vi": "Chúng tôi mong xây dựng mối quan hệ lâu dài."},
    {"id": "u08v09", "word": "welcome", "ipa": "/ˈwelkəm/", "pos": "động từ", "meaning": "chào đón", "example": "Welcome to Vietnam. We're glad you could come.", "example_vi": "Chào mừng đến Việt Nam. Chúng tôi rất vui vì anh/chị đã đến."},
    {"id": "u08v10", "word": "visit", "ipa": "/ˈvɪzɪt/", "pos": "danh từ, động từ", "meaning": "chuyến thăm; đến thăm", "example": "Is this your first visit to Hanoi?", "example_vi": "Đây có phải lần đầu anh/chị đến Hà Nội không?"},
    {"id": "u08v11", "word": "host", "ipa": "/həʊst/", "pos": "động từ", "meaning": "tiếp đón, đăng cai", "example": "We will host a dinner for our guests.", "example_vi": "Chúng tôi sẽ tổ chức bữa tối đón khách."},
    {"id": "u08v12", "word": "represent", "ipa": "/ˌreprɪˈzent/", "pos": "động từ", "meaning": "đại diện", "example": "I represent the export department.", "example_vi": "Tôi đại diện cho phòng xuất khẩu."},
    {"id": "u08v13", "word": "supplier", "ipa": "/səˈplaɪə(r)/", "pos": "danh từ", "meaning": "nhà cung cấp", "example": "We are looking for a reliable supplier.", "example_vi": "Chúng tôi đang tìm một nhà cung cấp đáng tin cậy."},
    {"id": "u08v14", "word": "product", "ipa": "/ˈprɒdʌkt/", "pos": "danh từ", "meaning": "sản phẩm", "example": "Our main product is coffee.", "example_vi": "Sản phẩm chính của chúng tôi là cà phê."},
    {"id": "u08v15", "word": "service", "ipa": "/ˈsɜːvɪs/", "pos": "danh từ", "meaning": "dịch vụ", "example": "We provide logistics services.", "example_vi": "Chúng tôi cung cấp dịch vụ hậu cần."},
    {"id": "u08v16", "word": "benefit", "ipa": "/ˈbenɪfɪt/", "pos": "danh từ", "meaning": "lợi ích", "example": "This plan has clear benefits for both sides.", "example_vi": "Kế hoạch này có lợi ích rõ ràng cho cả hai bên."},
    {"id": "u08v17", "word": "opportunity", "ipa": "/ˌɒpəˈtjuːnəti/", "pos": "danh từ", "meaning": "cơ hội", "example": "Thank you for this opportunity.", "example_vi": "Cảm ơn quý vị đã cho chúng tôi cơ hội này."},
    {"id": "u08v18", "word": "mutual", "ipa": "/ˈmjuːtʃuəl/", "pos": "tính từ", "meaning": "chung, hai bên cùng", "example": "This is for our mutual benefit.", "example_vi": "Điều này vì lợi ích chung của hai bên."},
    {"id": "u08v19", "word": "trust", "ipa": "/trʌst/", "pos": "danh từ", "meaning": "sự tin tưởng", "example": "Trust is important in business.", "example_vi": "Sự tin tưởng rất quan trọng trong kinh doanh."},
    {"id": "u08v20", "word": "delivery", "ipa": "/dɪˈlɪvəri/", "pos": "danh từ", "meaning": "việc giao hàng", "example": "Delivery takes about two weeks.", "example_vi": "Việc giao hàng mất khoảng hai tuần."},
    {"id": "u08v21", "word": "payment terms", "ipa": "/ˈpeɪmənt tɜːmz/", "pos": "danh từ", "meaning": "điều khoản thanh toán", "example": "Our payment terms are thirty days.", "example_vi": "Điều khoản thanh toán của chúng tôi là ba mươi ngày."},
    {"id": "u08v22", "word": "sign", "ipa": "/saɪn/", "pos": "động từ", "meaning": "ký", "example": "We are ready to sign the contract.", "example_vi": "Chúng tôi sẵn sàng ký hợp đồng."},
    {"id": "u08v23", "word": "small talk", "ipa": "/ˈsmɔːl tɔːk/", "pos": "danh từ", "meaning": "trò chuyện xã giao", "example": "Small talk helps people relax before a meeting.", "example_vi": "Trò chuyện xã giao giúp mọi người thoải mái trước cuộc họp."},
    {"id": "u08v24", "word": "impressive", "ipa": "/ɪmˈpresɪv/", "pos": "tính từ", "meaning": "ấn tượng", "example": "Your factory is very impressive.", "example_vi": "Nhà máy của anh/chị rất ấn tượng."},
    {"id": "u08v25", "word": "expand", "ipa": "/ɪkˈspænd/", "pos": "động từ", "meaning": "mở rộng", "example": "We plan to expand into Japan.", "example_vi": "Chúng tôi dự định mở rộng sang Nhật Bản."},
    {"id": "u08v26", "word": "market", "ipa": "/ˈmɑːkɪt/", "pos": "danh từ", "meaning": "thị trường", "example": "The European market is very competitive.", "example_vi": "Thị trường châu Âu rất cạnh tranh."},
    {"id": "u08v27", "word": "competitive", "ipa": "/kəmˈpetətɪv/", "pos": "tính từ", "meaning": "cạnh tranh", "example": "We offer competitive prices.", "example_vi": "Chúng tôi đưa ra mức giá cạnh tranh."},
    {"id": "u08v28", "word": "relationship", "ipa": "/rɪˈleɪʃnʃɪp/", "pos": "danh từ", "meaning": "mối quan hệ", "example": "We value our relationship with you.", "example_vi": "Chúng tôi trân trọng mối quan hệ với quý vị."}
  ],
  "lessons": [
    {
      "id": "u08l1",
      "title": "Đón tiếp và trò chuyện xã giao",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u08v01", "u08v02", "u08v09", "u08v10", "u08v11", "u08v12", "u08v14", "u08v15", "u08v19", "u08v23", "u08v24", "u08v25", "u08v26", "u08v28"]},
        {"type": "dialogue", "title": "Đón đối tác tại văn phòng", "lines": [
          {"speaker": "Mr. Son", "en": "Welcome to our office, Mr. Tanaka. How was your flight?", "vi": "Chào mừng ông đến văn phòng chúng tôi, ông Tanaka. Chuyến bay của ông thế nào?"},
          {"speaker": "Mr. Tanaka", "en": "It was fine, thank you. A little long, but comfortable.", "vi": "Ổn, cảm ơn anh. Hơi dài nhưng thoải mái."},
          {"speaker": "Mr. Son", "en": "Is this your first visit to Vietnam?", "vi": "Đây có phải lần đầu ông đến Việt Nam không?"},
          {"speaker": "Mr. Tanaka", "en": "No, it's my third. I really enjoy the food here.", "vi": "Không, đây là lần thứ ba. Tôi rất thích đồ ăn ở đây."},
          {"speaker": "Mr. Son", "en": "I'm glad to hear that. Let me show you around before the meeting.", "vi": "Rất vui khi nghe vậy. Để tôi đưa ông đi tham quan trước cuộc họp."},
          {"speaker": "Mr. Tanaka", "en": "Thank you. Your new office is very impressive.", "vi": "Cảm ơn anh. Văn phòng mới của các anh rất ấn tượng."}
        ]},
        {"type": "grammar", "title": "Câu hỏi xã giao thường gặp", "explain": "Trước khi vào việc, người nước ngoài thường trò chuyện vài phút. Câu hỏi an toàn: chuyến đi (How was your flight?), lần đến thăm (Is this your first visit?), thời tiết, đồ ăn. Tránh hỏi tuổi, thu nhập, tôn giáo hay tình trạng hôn nhân khi mới gặp.", "examples": [
          {"en": "How was your trip?", "vi": "Chuyến đi của anh/chị thế nào?"},
          {"en": "Are you enjoying your stay?", "vi": "Anh/chị ở đây có thoải mái không?"},
          {"en": "Have you tried any Vietnamese food?", "vi": "Anh/chị đã thử món Việt nào chưa?"}
        ]},
        {"type": "choice", "question": "Câu hỏi xã giao nào phù hợp khi mới gặp đối tác?", "options": ["How was your flight?", "How much do you earn?", "How old are you?"], "answer": 0, "explain": "Hỏi về chuyến bay là chủ đề an toàn. Hỏi thu nhập hay tuổi dễ gây khó chịu."},
        {"type": "fill", "sentence": "Is this your first ___ to Vietnam?", "options": ["visit", "visiting", "visitor"], "answer": 0, "explain": "'First visit to + nơi chốn' = lần đầu đến thăm."},
        {"type": "order", "vi": "Để tôi đưa anh/chị đi tham quan.", "answer": "Let me show you around", "explain": "'Show someone around' = dẫn ai đi tham quan một nơi."},
        {"type": "listen", "text": "Your new office is very impressive.", "options": ["Văn phòng mới của anh/chị rất ấn tượng.", "Văn phòng mới hơi nhỏ.", "Văn phòng mới ở rất xa."], "answer": 0, "explain": "'Impressive' = ấn tượng."},
        {"type": "speak", "text": "Welcome to our office. How was your flight?", "vi": "Chào mừng đến văn phòng chúng tôi. Chuyến bay của anh/chị thế nào?"}
      ]
    },
    {
      "id": "u08l2",
      "title": "Bàn về hợp tác",
      "minutes": 9,
      "steps": [
        {"type": "vocab", "words": ["u08v03", "u08v04", "u08v05", "u08v06", "u08v07", "u08v08", "u08v13", "u08v16", "u08v17", "u08v18", "u08v20", "u08v21", "u08v22", "u08v27"]},
        {"type": "dialogue", "title": "Đàm phán điều khoản", "lines": [
          {"speaker": "Ms. Green", "en": "Thank you for this opportunity. We are looking for a long-term supplier.", "vi": "Cảm ơn anh đã cho chúng tôi cơ hội này. Chúng tôi đang tìm một nhà cung cấp lâu dài."},
          {"speaker": "Mr. Son", "en": "We'd be happy to work with you. We offer competitive prices and fast delivery.", "vi": "Chúng tôi rất vui được hợp tác. Chúng tôi có giá cạnh tranh và giao hàng nhanh."},
          {"speaker": "Ms. Green", "en": "What are your payment terms?", "vi": "Điều khoản thanh toán của anh thế nào?"},
          {"speaker": "Mr. Son", "en": "Usually thirty days, but we can be flexible for large orders.", "vi": "Thường là ba mươi ngày, nhưng với đơn hàng lớn chúng tôi có thể linh hoạt."},
          {"speaker": "Ms. Green", "en": "That sounds good. Could you send us a draft contract?", "vi": "Nghe hợp lý. Anh gửi chúng tôi bản hợp đồng dự thảo nhé?"},
          {"speaker": "Mr. Son", "en": "Certainly. We look forward to working with you.", "vi": "Chắc chắn rồi. Chúng tôi mong được hợp tác với chị."}
        ]},
        {"type": "grammar", "title": "look forward to + V-ing", "explain": "'Look forward to' nghĩa là mong chờ. Chữ 'to' ở đây là giới từ, nên động từ phía sau phải ở dạng -ing (không dùng động từ nguyên mẫu). Đây là lỗi rất phổ biến.", "examples": [
          {"en": "We look forward to working with you.", "vi": "Chúng tôi mong được hợp tác với quý vị."},
          {"en": "I look forward to meeting you in person.", "vi": "Tôi mong được gặp trực tiếp anh/chị."}
        ]},
        {"type": "fill", "sentence": "We look forward to ___ with you.", "options": ["working", "work", "worked"], "answer": 0, "explain": "Sau 'look forward to' dùng V-ing: working."},
        {"type": "choice", "question": "Đối tác hỏi \"What are your payment terms?\" Họ muốn biết:", "options": ["Điều khoản thanh toán", "Giá sản phẩm", "Thời gian giao hàng"], "answer": 0, "explain": "'Payment terms' = điều khoản thanh toán (ví dụ: trả trong 30 ngày)."},
        {"type": "order", "vi": "Chúng tôi mong xây dựng mối quan hệ lâu dài.", "answer": "We hope to build a long-term relationship", "explain": "'Hope to + động từ' = mong muốn làm gì."},
        {"type": "listen", "text": "We can be flexible for large orders.", "options": ["Với đơn hàng lớn, chúng tôi có thể linh hoạt.", "Chúng tôi không nhận đơn hàng lớn.", "Đơn hàng lớn phải trả trước."], "answer": 0, "explain": "'Flexible' = linh hoạt."},
        {"type": "speak", "text": "We look forward to working with you.", "vi": "Chúng tôi mong được hợp tác với quý vị."}
      ]
    }
  ]
}
,
{
  "id": "u09",
  "group": "travel",
  "title": "Sân bay",
  "title_en": "At the Airport",
  "level": "A2",
  "description": "Làm thủ tục, qua cửa an ninh và xuất nhập cảnh, xử lý khi chuyến bay bị trễ.",
  "icon": "flight",
  "vocabulary": [
    {"id": "u09v01", "word": "passport", "ipa": "/ˈpɑːspɔːt/", "pos": "danh từ", "meaning": "hộ chiếu", "example": "May I see your passport, please?", "example_vi": "Cho tôi xem hộ chiếu của anh/chị."},
    {"id": "u09v02", "word": "boarding pass", "ipa": "/ˈbɔːdɪŋ pɑːs/", "pos": "danh từ", "meaning": "thẻ lên máy bay", "example": "Here is your boarding pass. Your gate is 12.", "example_vi": "Thẻ lên máy bay của anh/chị đây. Cửa số 12."},
    {"id": "u09v03", "word": "check in", "ipa": "/ˌtʃek ˈɪn/", "pos": "cụm động từ", "meaning": "làm thủ tục (lên máy bay, nhận phòng)", "example": "Where do I check in for the flight to Sydney?", "example_vi": "Tôi làm thủ tục cho chuyến bay đi Sydney ở đâu?"},
    {"id": "u09v04", "word": "luggage", "ipa": "/ˈlʌɡɪdʒ/", "pos": "danh từ", "meaning": "hành lý", "example": "How many pieces of luggage do you have?", "example_vi": "Anh/chị có mấy kiện hành lý?"},
    {"id": "u09v05", "word": "hand luggage", "ipa": "/ˈhænd lʌɡɪdʒ/", "pos": "danh từ", "meaning": "hành lý xách tay", "example": "I only have hand luggage.", "example_vi": "Tôi chỉ có hành lý xách tay."},
    {"id": "u09v06", "word": "departure", "ipa": "/dɪˈpɑːtʃə(r)/", "pos": "danh từ", "meaning": "sự khởi hành, chuyến đi", "example": "Please check the departure board.", "example_vi": "Vui lòng xem bảng giờ khởi hành."},
    {"id": "u09v07", "word": "arrival", "ipa": "/əˈraɪvl/", "pos": "danh từ", "meaning": "sự đến, chuyến đến", "example": "I'll meet you in the arrivals hall.", "example_vi": "Tôi sẽ đón anh/chị ở sảnh đến."},
    {"id": "u09v08", "word": "gate", "ipa": "/ɡeɪt/", "pos": "danh từ", "meaning": "cửa ra máy bay", "example": "The gate closes twenty minutes before departure.", "example_vi": "Cửa ra máy bay đóng hai mươi phút trước giờ khởi hành."},
    {"id": "u09v09", "word": "delay", "ipa": "/dɪˈleɪ/", "pos": "danh từ, động từ", "meaning": "sự chậm trễ; hoãn", "example": "Our flight is delayed by two hours.", "example_vi": "Chuyến bay của chúng tôi bị trễ hai tiếng."},
    {"id": "u09v10", "word": "cancel", "ipa": "/ˈkænsl/", "pos": "động từ", "meaning": "hủy", "example": "The flight was cancelled because of the storm.", "example_vi": "Chuyến bay bị hủy vì bão."},
    {"id": "u09v11", "word": "flight", "ipa": "/flaɪt/", "pos": "danh từ", "meaning": "chuyến bay", "example": "What time is your flight?", "example_vi": "Chuyến bay của anh/chị lúc mấy giờ?"},
    {"id": "u09v12", "word": "aisle seat", "ipa": "/ˈaɪl siːt/", "pos": "danh từ", "meaning": "ghế cạnh lối đi", "example": "Could I have an aisle seat, please?", "example_vi": "Cho tôi ghế cạnh lối đi được không?"},
    {"id": "u09v13", "word": "window seat", "ipa": "/ˈwɪndəʊ siːt/", "pos": "danh từ", "meaning": "ghế cạnh cửa sổ", "example": "My wife prefers a window seat.", "example_vi": "Vợ tôi thích ghế cạnh cửa sổ hơn."},
    {"id": "u09v14", "word": "security check", "ipa": "/sɪˈkjʊərəti tʃek/", "pos": "danh từ", "meaning": "kiểm tra an ninh", "example": "Please remove your laptop at the security check.", "example_vi": "Vui lòng lấy máy tính xách tay ra khi kiểm tra an ninh."},
    {"id": "u09v15", "word": "customs", "ipa": "/ˈkʌstəmz/", "pos": "danh từ", "meaning": "hải quan", "example": "We went through customs quickly.", "example_vi": "Chúng tôi qua hải quan khá nhanh."},
    {"id": "u09v16", "word": "immigration", "ipa": "/ˌɪmɪˈɡreɪʃn/", "pos": "danh từ", "meaning": "xuất nhập cảnh", "example": "There was a long queue at immigration.", "example_vi": "Hàng chờ ở quầy nhập cảnh rất dài."},
    {"id": "u09v17", "word": "visa", "ipa": "/ˈviːzə/", "pos": "danh từ", "meaning": "thị thực", "example": "Do I need a visa for Australia?", "example_vi": "Tôi có cần thị thực đi Úc không?"},
    {"id": "u09v18", "word": "declare", "ipa": "/dɪˈkleə(r)/", "pos": "động từ", "meaning": "khai báo (hải quan)", "example": "Do you have anything to declare?", "example_vi": "Anh/chị có gì cần khai báo không?"},
    {"id": "u09v19", "word": "connecting flight", "ipa": "/kəˌnektɪŋ ˈflaɪt/", "pos": "danh từ", "meaning": "chuyến bay nối chuyến", "example": "I'm worried about missing my connecting flight.", "example_vi": "Tôi lo bị lỡ chuyến bay nối chuyến."},
    {"id": "u09v20", "word": "baggage claim", "ipa": "/ˈbæɡɪdʒ kleɪm/", "pos": "danh từ", "meaning": "khu nhận hành lý", "example": "Where is the baggage claim area?", "example_vi": "Khu nhận hành lý ở đâu?"},
    {"id": "u09v21", "word": "overweight", "ipa": "/ˌəʊvəˈweɪt/", "pos": "tính từ", "meaning": "quá cân", "example": "Your suitcase is three kilos overweight.", "example_vi": "Va li của anh/chị quá cân ba ký."},
    {"id": "u09v22", "word": "board", "ipa": "/bɔːd/", "pos": "động từ", "meaning": "lên (máy bay, tàu)", "example": "Passengers can now board the plane.", "example_vi": "Hành khách bây giờ có thể lên máy bay."},
    {"id": "u09v23", "word": "terminal", "ipa": "/ˈtɜːmɪnl/", "pos": "danh từ", "meaning": "nhà ga (sân bay)", "example": "International flights leave from Terminal 2.", "example_vi": "Chuyến bay quốc tế khởi hành từ Nhà ga 2."},
    {"id": "u09v24", "word": "announcement", "ipa": "/əˈnaʊnsmənt/", "pos": "danh từ", "meaning": "thông báo", "example": "Please listen to the announcements.", "example_vi": "Vui lòng lắng nghe các thông báo."},
    {"id": "u09v25", "word": "destination", "ipa": "/ˌdestɪˈneɪʃn/", "pos": "danh từ", "meaning": "điểm đến", "example": "What is your final destination?", "example_vi": "Điểm đến cuối cùng của anh/chị là đâu?"},
    {"id": "u09v26", "word": "return ticket", "ipa": "/rɪˌtɜːn ˈtɪkɪt/", "pos": "danh từ", "meaning": "vé khứ hồi", "example": "A return ticket is cheaper than two one-way tickets.", "example_vi": "Vé khứ hồi rẻ hơn hai vé một chiều."},
    {"id": "u09v27", "word": "seatbelt", "ipa": "/ˈsiːtbelt/", "pos": "danh từ", "meaning": "dây an toàn", "example": "Please fasten your seatbelt.", "example_vi": "Vui lòng thắt dây an toàn."},
    {"id": "u09v28", "word": "currency exchange", "ipa": "/ˈkʌrənsi ɪksˌtʃeɪndʒ/", "pos": "danh từ", "meaning": "quầy đổi tiền", "example": "Is there a currency exchange in the airport?", "example_vi": "Trong sân bay có quầy đổi tiền không?"}
  ],
  "lessons": [
    {
      "id": "u09l1",
      "title": "Làm thủ tục lên máy bay",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u09v01", "u09v02", "u09v03", "u09v04", "u09v05", "u09v06", "u09v08", "u09v11", "u09v12", "u09v13", "u09v14", "u09v21", "u09v22", "u09v23"]},
        {"type": "dialogue", "title": "Tại quầy làm thủ tục", "lines": [
          {"speaker": "Agent", "en": "Good morning. May I see your passport, please?", "vi": "Chào buổi sáng. Cho tôi xem hộ chiếu của anh."},
          {"speaker": "Mr. Hung", "en": "Here you are. I'm flying to Melbourne.", "vi": "Đây ạ. Tôi bay đi Melbourne."},
          {"speaker": "Agent", "en": "How many bags are you checking in?", "vi": "Anh ký gửi mấy túi hành lý?"},
          {"speaker": "Mr. Hung", "en": "Just one suitcase. And this is my hand luggage.", "vi": "Chỉ một va li. Còn đây là hành lý xách tay."},
          {"speaker": "Agent", "en": "Would you like a window seat or an aisle seat?", "vi": "Anh muốn ghế cạnh cửa sổ hay cạnh lối đi?"},
          {"speaker": "Mr. Hung", "en": "An aisle seat, please. What time do we board?", "vi": "Cạnh lối đi. Mấy giờ thì lên máy bay?"},
          {"speaker": "Agent", "en": "Boarding starts at 9:15 at Gate 12. Here is your boarding pass.", "vi": "Lên máy bay lúc 9 giờ 15 tại cửa 12. Thẻ lên máy bay của anh đây."}
        ]},
        {"type": "grammar", "title": "Hỏi thông tin: Where is...? / What time...?", "explain": "'Where is + nơi chốn?' để hỏi vị trí. 'What time does + sự việc + động từ?' để hỏi giờ. Thêm 'Excuse me' ở đầu câu để lịch sự hơn khi hỏi người lạ.", "examples": [
          {"en": "Excuse me, where is Gate 12?", "vi": "Xin lỗi, cửa 12 ở đâu?"},
          {"en": "What time does the flight leave?", "vi": "Chuyến bay khởi hành lúc mấy giờ?"}
        ]},
        {"type": "fill", "sentence": "What time ___ boarding start?", "options": ["does", "do", "is"], "answer": 0, "explain": "'Boarding' là danh từ số ít, nên dùng 'does' trong câu hỏi thì hiện tại đơn."},
        {"type": "choice", "question": "Nhân viên hỏi \"How many bags are you checking in?\" Họ hỏi gì?", "options": ["Anh/chị ký gửi mấy túi hành lý?", "Anh/chị có mấy hộ chiếu?", "Anh/chị đi mấy người?"], "answer": 0, "explain": "'Check in bags' = ký gửi hành lý."},
        {"type": "order", "vi": "Cho tôi ghế cạnh lối đi được không?", "answer": "Could I have an aisle seat please", "explain": "Chữ 's' trong 'aisle' câm: đọc là /aɪl/."},
        {"type": "listen", "text": "Your suitcase is three kilos overweight.", "options": ["Va li của anh/chị quá cân ba ký.", "Va li của anh/chị bị hỏng.", "Anh/chị được mang thêm ba ký."], "answer": 0, "explain": "'Overweight' = quá cân."},
        {"type": "speak", "text": "Excuse me, where is Gate 12?", "vi": "Xin lỗi, cửa 12 ở đâu?"}
      ]
    },
    {
      "id": "u09l2",
      "title": "Nhập cảnh và khi chuyến bay bị trễ",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u09v07", "u09v09", "u09v10", "u09v15", "u09v16", "u09v17", "u09v18", "u09v19", "u09v20", "u09v24", "u09v25", "u09v26", "u09v27", "u09v28"]},
        {"type": "dialogue", "title": "Tại quầy nhập cảnh", "lines": [
          {"speaker": "Officer", "en": "What is the purpose of your visit?", "vi": "Mục đích chuyến đi của bà là gì?"},
          {"speaker": "Mrs. Nga", "en": "I'm here on holiday. I'm visiting my daughter.", "vi": "Tôi đi du lịch. Tôi đến thăm con gái."},
          {"speaker": "Officer", "en": "How long will you stay?", "vi": "Bà sẽ ở lại bao lâu?"},
          {"speaker": "Mrs. Nga", "en": "Three weeks. I have a return ticket.", "vi": "Ba tuần. Tôi có vé khứ hồi."},
          {"speaker": "Officer", "en": "Do you have anything to declare?", "vi": "Bà có gì cần khai báo không?"},
          {"speaker": "Mrs. Nga", "en": "No, nothing. Just clothes and some gifts.", "vi": "Không, không có gì. Chỉ quần áo và vài món quà."}
        ]},
        {"type": "grammar", "title": "Have to: phải làm gì", "explain": "'Have to + động từ' = phải làm gì (do quy định hoặc hoàn cảnh). Câu hỏi: 'Do I have to...?' Với he/she dùng 'has to'. Câu này rất hữu ích để hỏi về thủ tục.", "examples": [
          {"en": "Do I have to pay for extra luggage?", "vi": "Tôi có phải trả tiền hành lý quá cước không?"},
          {"en": "You have to fill in this form.", "vi": "Anh/chị phải điền vào mẫu đơn này."},
          {"en": "She has to change planes in Singapore.", "vi": "Bà ấy phải đổi máy bay ở Singapore."}
        ]},
        {"type": "fill", "sentence": "Do I ___ to show my visa here?", "options": ["have", "has", "having"], "answer": 0, "explain": "Câu hỏi với 'Do I' → động từ nguyên mẫu 'have to'."},
        {"type": "choice", "question": "Bạn nghe thông báo: \"Flight VN 781 has been cancelled.\" Nghĩa là:", "options": ["Chuyến bay VN 781 đã bị hủy.", "Chuyến bay VN 781 bị trễ.", "Chuyến bay VN 781 đổi cửa."], "answer": 0, "explain": "'Cancelled' = bị hủy; 'delayed' = bị trễ."},
        {"type": "order", "vi": "Tôi lo bị lỡ chuyến bay nối chuyến.", "answer": "I am worried about missing my connecting flight", "explain": "'Be worried about + V-ing' = lo lắng về việc gì."},
        {"type": "listen", "text": "What is the purpose of your visit?", "options": ["Mục đích chuyến đi của anh/chị là gì?", "Anh/chị sẽ ở đâu?", "Anh/chị đi cùng ai?"], "answer": 0, "explain": "'Purpose' = mục đích. Có thể trả lời: 'I'm here on holiday / on business.'"},
        {"type": "speak", "text": "I'm here on holiday. I'm visiting my daughter.", "vi": "Tôi đi du lịch. Tôi đến thăm con gái."}
      ]
    }
  ]
}
,
{
  "id": "u10",
  "group": "travel",
  "title": "Khách sạn",
  "title_en": "At the Hotel",
  "level": "A2",
  "description": "Đặt phòng, nhận và trả phòng, yêu cầu dịch vụ và phản ánh sự cố.",
  "icon": "hotel",
  "vocabulary": [
    {"id": "u10v01", "word": "book", "ipa": "/bʊk/", "pos": "động từ", "meaning": "đặt (phòng, vé)", "example": "I'd like to book a room for two nights.", "example_vi": "Tôi muốn đặt một phòng trong hai đêm."},
    {"id": "u10v02", "word": "single room", "ipa": "/ˌsɪŋɡl ˈruːm/", "pos": "danh từ", "meaning": "phòng đơn", "example": "A single room costs sixty dollars a night.", "example_vi": "Phòng đơn giá sáu mươi đô một đêm."},
    {"id": "u10v03", "word": "double room", "ipa": "/ˌdʌbl ˈruːm/", "pos": "danh từ", "meaning": "phòng đôi (một giường lớn)", "example": "We'd like a double room with a sea view.", "example_vi": "Chúng tôi muốn phòng đôi nhìn ra biển."},
    {"id": "u10v04", "word": "twin room", "ipa": "/ˌtwɪn ˈruːm/", "pos": "danh từ", "meaning": "phòng hai giường đơn", "example": "My colleague and I need a twin room.", "example_vi": "Tôi và đồng nghiệp cần một phòng hai giường đơn."},
    {"id": "u10v05", "word": "check out", "ipa": "/ˌtʃek ˈaʊt/", "pos": "cụm động từ", "meaning": "trả phòng", "example": "What time do we have to check out?", "example_vi": "Mấy giờ chúng tôi phải trả phòng?"},
    {"id": "u10v06", "word": "key card", "ipa": "/ˈkiː kɑːd/", "pos": "danh từ", "meaning": "thẻ khóa phòng", "example": "My key card doesn't work.", "example_vi": "Thẻ khóa phòng của tôi không dùng được."},
    {"id": "u10v07", "word": "deposit", "ipa": "/dɪˈpɒzɪt/", "pos": "danh từ", "meaning": "tiền đặt cọc", "example": "We need a deposit of one hundred dollars.", "example_vi": "Chúng tôi cần một khoản đặt cọc một trăm đô."},
    {"id": "u10v08", "word": "breakfast included", "ipa": "/ˈbrekfəst ɪnˈkluːdɪd/", "pos": "cụm từ", "meaning": "bao gồm bữa sáng", "example": "Is breakfast included in the price?", "example_vi": "Giá phòng có bao gồm bữa sáng không?"},
    {"id": "u10v09", "word": "front desk", "ipa": "/ˌfrʌnt ˈdesk/", "pos": "danh từ", "meaning": "quầy lễ tân", "example": "Please leave your key at the front desk.", "example_vi": "Vui lòng để lại chìa khóa ở quầy lễ tân."},
    {"id": "u10v10", "word": "room service", "ipa": "/ˈruːm sɜːvɪs/", "pos": "danh từ", "meaning": "dịch vụ phục vụ tại phòng", "example": "I'd like to order room service.", "example_vi": "Tôi muốn gọi đồ ăn lên phòng."},
    {"id": "u10v11", "word": "housekeeping", "ipa": "/ˈhaʊskiːpɪŋ/", "pos": "danh từ", "meaning": "bộ phận buồng phòng", "example": "Could you ask housekeeping to clean my room?", "example_vi": "Anh/chị nhờ bộ phận buồng phòng dọn phòng tôi được không?"},
    {"id": "u10v12", "word": "towel", "ipa": "/ˈtaʊəl/", "pos": "danh từ", "meaning": "khăn tắm", "example": "Could I have two extra towels, please?", "example_vi": "Cho tôi thêm hai khăn tắm được không?"},
    {"id": "u10v13", "word": "air conditioning", "ipa": "/ˈeə kəndɪʃənɪŋ/", "pos": "danh từ", "meaning": "điều hòa", "example": "The air conditioning isn't working.", "example_vi": "Điều hòa không hoạt động."},
    {"id": "u10v14", "word": "Wi-Fi password", "ipa": "/ˈwaɪ faɪ ˈpɑːswɜːd/", "pos": "danh từ", "meaning": "mật khẩu Wi-Fi", "example": "What's the Wi-Fi password?", "example_vi": "Mật khẩu Wi-Fi là gì?"},
    {"id": "u10v15", "word": "lift", "ipa": "/lɪft/", "pos": "danh từ", "meaning": "thang máy", "example": "The lift is on your left.", "example_vi": "Thang máy ở bên trái anh/chị."},
    {"id": "u10v16", "word": "floor", "ipa": "/flɔː(r)/", "pos": "danh từ", "meaning": "tầng", "example": "Your room is on the fifth floor.", "example_vi": "Phòng của anh/chị ở tầng năm."},
    {"id": "u10v17", "word": "view", "ipa": "/vjuː/", "pos": "danh từ", "meaning": "tầm nhìn, quang cảnh", "example": "The room has a beautiful view of the lake.", "example_vi": "Phòng có tầm nhìn đẹp ra hồ."},
    {"id": "u10v18", "word": "facilities", "ipa": "/fəˈsɪlətiz/", "pos": "danh từ", "meaning": "cơ sở vật chất, tiện nghi", "example": "The hotel has a gym and other facilities.", "example_vi": "Khách sạn có phòng tập và các tiện nghi khác."},
    {"id": "u10v19", "word": "complaint", "ipa": "/kəmˈpleɪnt/", "pos": "danh từ", "meaning": "lời phàn nàn", "example": "I'm sorry, but I have a complaint about my room.", "example_vi": "Xin lỗi, tôi có điều muốn phản ánh về phòng của mình."},
    {"id": "u10v20", "word": "noisy", "ipa": "/ˈnɔɪzi/", "pos": "tính từ", "meaning": "ồn ào", "example": "The room next to mine is very noisy.", "example_vi": "Phòng bên cạnh rất ồn."},
    {"id": "u10v21", "word": "broken", "ipa": "/ˈbrəʊkən/", "pos": "tính từ", "meaning": "bị hỏng", "example": "The shower is broken.", "example_vi": "Vòi sen bị hỏng."},
    {"id": "u10v22", "word": "late check-out", "ipa": "/ˌleɪt ˈtʃek aʊt/", "pos": "danh từ", "meaning": "trả phòng muộn", "example": "Is a late check-out possible?", "example_vi": "Tôi trả phòng muộn được không?"},
    {"id": "u10v23", "word": "wake-up call", "ipa": "/ˈweɪk ʌp kɔːl/", "pos": "danh từ", "meaning": "cuộc gọi báo thức", "example": "Could I have a wake-up call at six?", "example_vi": "Gọi báo thức cho tôi lúc sáu giờ được không?"},
    {"id": "u10v24", "word": "luggage storage", "ipa": "/ˈlʌɡɪdʒ ˌstɔːrɪdʒ/", "pos": "danh từ", "meaning": "nơi gửi hành lý", "example": "Do you have luggage storage after check-out?", "example_vi": "Sau khi trả phòng có chỗ gửi hành lý không?"},
    {"id": "u10v25", "word": "guest", "ipa": "/ɡest/", "pos": "danh từ", "meaning": "khách", "example": "Breakfast is free for all hotel guests.", "example_vi": "Bữa sáng miễn phí cho tất cả khách của khách sạn."},
    {"id": "u10v26", "word": "stay", "ipa": "/steɪ/", "pos": "danh từ, động từ", "meaning": "kỳ lưu trú; ở lại", "example": "Enjoy your stay with us.", "example_vi": "Chúc quý khách có kỳ nghỉ vui vẻ."},
    {"id": "u10v27", "word": "vacancy", "ipa": "/ˈveɪkənsi/", "pos": "danh từ", "meaning": "phòng trống", "example": "Do you have any vacancies for tonight?", "example_vi": "Tối nay còn phòng trống không?"},
    {"id": "u10v28", "word": "amenities", "ipa": "/əˈmiːnətiz/", "pos": "danh từ", "meaning": "tiện ích (trong phòng, khách sạn)", "example": "The room amenities include a kettle and a safe.", "example_vi": "Tiện ích trong phòng có ấm đun nước và két sắt."}
  ],
  "lessons": [
    {
      "id": "u10l1",
      "title": "Nhận phòng",
      "minutes": 8,
      "steps": [
        {"type": "vocab", "words": ["u10v01", "u10v02", "u10v03", "u10v04", "u10v06", "u10v07", "u10v08", "u10v09", "u10v14", "u10v15", "u10v16", "u10v17", "u10v25", "u10v27"]},
        {"type": "dialogue", "title": "Tại quầy lễ tân", "lines": [
          {"speaker": "Receptionist", "en": "Good evening. Welcome to the Riverside Hotel.", "vi": "Chào buổi tối. Chào mừng quý khách đến khách sạn Riverside."},
          {"speaker": "Mr. Tam", "en": "Good evening. I have a reservation under the name Tran.", "vi": "Chào chị. Tôi đã đặt phòng tên Trần."},
          {"speaker": "Receptionist", "en": "Yes, a double room for three nights. May I see your passport?", "vi": "Vâng, phòng đôi ba đêm. Cho tôi xem hộ chiếu của anh."},
          {"speaker": "Mr. Tam", "en": "Here you are. Is breakfast included?", "vi": "Đây ạ. Có bao gồm bữa sáng không?"},
          {"speaker": "Receptionist", "en": "Yes, breakfast is from 6:30 to 10. Your room is on the fifth floor, and the lift is on your left.", "vi": "Có, bữa sáng từ 6 giờ 30 đến 10 giờ. Phòng anh ở tầng năm, thang máy bên trái."},
          {"speaker": "Mr. Tam", "en": "Thank you. And what's the Wi-Fi password?", "vi": "Cảm ơn chị. Mật khẩu Wi-Fi là gì?"}
        ]},
        {"type": "grammar", "title": "Câu hỏi Yes/No với 'Is...?' và 'Do you have...?'", "explain": "Để hỏi về dịch vụ: 'Is + danh từ + tính từ/phân từ?' (Is breakfast included?) hoặc 'Do you have + danh từ?' (Do you have a gym?). Trả lời ngắn: 'Yes, it is / No, it isn't', 'Yes, we do / No, we don't'.", "examples": [
          {"en": "Is parking free?", "vi": "Đỗ xe có miễn phí không?"},
          {"en": "Do you have a room with a view?", "vi": "Có phòng có tầm nhìn đẹp không?"}
        ]},
        {"type": "fill", "sentence": "___ you have any vacancies for tonight?", "options": ["Do", "Are", "Is"], "answer": 0, "explain": "Câu hỏi với động từ 'have' dùng trợ động từ 'Do'."},
        {"type": "choice", "question": "Bạn đi cùng đồng nghiệp và muốn hai giường riêng. Bạn đặt:", "options": ["a twin room", "a double room", "a single room"], "answer": 0, "explain": "'Twin room' có hai giường đơn; 'double room' có một giường lớn."},
        {"type": "order", "vi": "Tôi đã đặt phòng tên Trần.", "answer": "I have a reservation under the name Tran", "explain": "'Under the name...' = đứng tên ai."},
        {"type": "listen", "text": "Your room is on the fifth floor.", "options": ["Phòng của anh/chị ở tầng năm.", "Phòng của anh/chị số năm.", "Phòng của anh/chị chưa sẵn sàng."], "answer": 0, "explain": "'On the fifth floor' = ở tầng năm."},
        {"type": "speak", "text": "I have a reservation under the name Tran.", "vi": "Tôi đã đặt phòng tên Trần."}
      ]
    },
    {
      "id": "u10l2",
      "title": "Yêu cầu dịch vụ và phản ánh sự cố",
      "minutes": 7,
      "steps": [
        {"type": "vocab", "words": ["u10v05", "u10v10", "u10v11", "u10v12", "u10v13", "u10v18", "u10v19", "u10v20", "u10v21", "u10v22", "u10v23", "u10v24", "u10v26", "u10v28"]},
        {"type": "dialogue", "title": "Gọi xuống lễ tân", "lines": [
          {"speaker": "Mrs. Yen", "en": "Hello, this is room 508. I'm sorry, but the air conditioning isn't working.", "vi": "Xin chào, đây là phòng 508. Xin lỗi, điều hòa không hoạt động."},
          {"speaker": "Receptionist", "en": "I'm very sorry about that. I'll send someone up right away.", "vi": "Chúng tôi rất xin lỗi. Tôi sẽ cho người lên ngay."},
          {"speaker": "Mrs. Yen", "en": "Thank you. Could I also have two extra towels?", "vi": "Cảm ơn. Cho tôi thêm hai khăn tắm được không?"},
          {"speaker": "Receptionist", "en": "Of course. Housekeeping will bring them in ten minutes.", "vi": "Dạ được. Bộ phận buồng phòng sẽ mang lên sau mười phút."},
          {"speaker": "Mrs. Yen", "en": "And is a late check-out possible tomorrow? Our flight is in the evening.", "vi": "Ngày mai tôi trả phòng muộn được không? Chuyến bay của chúng tôi vào buổi tối."},
          {"speaker": "Receptionist", "en": "You can check out at 2 p.m. at no extra charge.", "vi": "Chị có thể trả phòng lúc 2 giờ chiều mà không mất thêm phí."}
        ]},
        {"type": "grammar", "title": "Nói về đồ vật bị hỏng", "explain": "Dùng 'The ... isn't working' (đang không hoạt động) hoặc 'The ... doesn't work' (không dùng được) để báo sự cố. Bắt đầu bằng 'I'm sorry, but...' giúp lời phản ánh nhẹ nhàng, lịch sự.", "examples": [
          {"en": "I'm sorry, but the TV isn't working.", "vi": "Xin lỗi, ti vi không hoạt động."},
          {"en": "The shower is broken.", "vi": "Vòi sen bị hỏng."}
        ]},
        {"type": "fill", "sentence": "I'm sorry, but the air conditioning ___ working.", "options": ["isn't", "doesn't", "not"], "answer": 0, "explain": "Thì hiện tại tiếp diễn: is not (isn't) + working."},
        {"type": "choice", "question": "Bạn muốn được gọi báo thức lúc 6 giờ sáng. Bạn nói:", "options": ["Could I have a wake-up call at six, please?", "Please wake up me six.", "I want call six morning."], "answer": 0, "explain": "'Wake-up call' là dịch vụ gọi báo thức của khách sạn."},
        {"type": "order", "vi": "Tôi trả phòng muộn được không?", "answer": "Is a late check-out possible", "explain": "'Is ... possible?' = có thể ... không?"},
        {"type": "listen", "text": "I'll send someone up right away.", "options": ["Tôi sẽ cho người lên ngay.", "Tôi sẽ gọi lại sau.", "Tôi không thể giúp được."], "answer": 0, "explain": "'Right away' = ngay lập tức."},
        {"type": "speak", "text": "I'm sorry, but the air conditioning isn't working.", "vi": "Xin lỗi, điều hòa không hoạt động."}
      ]
    }
  ]
}
,
{
  "id": "u11",
  "group": "travel",
  "title": "Hỏi đường",
  "title_en": "Asking for Directions",
  "level": "A1",
  "description": "Hỏi và hiểu chỉ đường, dùng phương tiện công cộng, mô tả vị trí.",
  "icon": "map",
  "vocabulary": [
    {"id": "u11v01", "word": "turn left", "ipa": "/tɜːn ˈleft/", "pos": "cụm động từ", "meaning": "rẽ trái", "example": "Turn left at the traffic lights.", "example_vi": "Rẽ trái ở chỗ đèn giao thông."},
    {"id": "u11v02", "word": "turn right", "ipa": "/tɜːn ˈraɪt/", "pos": "cụm động từ", "meaning": "rẽ phải", "example": "Turn right after the bank.", "example_vi": "Rẽ phải sau ngân hàng."},
    {"id": "u11v03", "word": "go straight on", "ipa": "/ɡəʊ ˌstreɪt ˈɒn/", "pos": "cụm động từ", "meaning": "đi thẳng", "example": "Go straight on for about 200 metres.", "example_vi": "Đi thẳng khoảng 200 mét."},
    {"id": "u11v04", "word": "corner", "ipa": "/ˈkɔːnə(r)/", "pos": "danh từ", "meaning": "góc đường", "example": "The café is on the corner.", "example_vi": "Quán cà phê ở ngay góc đường."},
    {"id": "u11v05", "word": "crossroads", "ipa": "/ˈkrɒsrəʊdz/", "pos": "danh từ", "meaning": "ngã tư", "example": "Turn left at the crossroads.", "example_vi": "Rẽ trái ở ngã tư."},
    {"id": "u11v06", "word": "traffic lights", "ipa": "/ˈtræfɪk laɪts/", "pos": "danh từ", "meaning": "đèn giao thông", "example": "Stop at the traffic lights.", "example_vi": "Dừng lại ở đèn giao thông."},
    {"id": "u11v07", "word": "opposite", "ipa": "/ˈɒpəzɪt/", "pos": "giới từ", "meaning": "đối diện", "example": "The pharmacy is opposite the post office.", "example_vi": "Hiệu thuốc nằm đối diện bưu điện."},
    {"id": "u11v08", "word": "next to", "ipa": "/ˈnekst tə/", "pos": "giới từ", "meaning": "bên cạnh", "example": "The hotel is next to the station.", "example_vi": "Khách sạn ở bên cạnh nhà ga."},
    {"id": "u11v09", "word": "between", "ipa": "/bɪˈtwiːn/", "pos": "giới từ", "meaning": "ở giữa", "example": "The bank is between the cinema and the park.", "example_vi": "Ngân hàng nằm giữa rạp chiếu phim và công viên."},
    {"id": "u11v10", "word": "block", "ipa": "/blɒk/", "pos": "danh từ", "meaning": "dãy phố, khối nhà", "example": "It's two blocks from here.", "example_vi": "Cách đây hai dãy phố."},
    {"id": "u11v11", "word": "far", "ipa": "/fɑː(r)/", "pos": "tính từ, trạng từ", "meaning": "xa", "example": "Is it far from here?", "example_vi": "Chỗ đó có xa đây không?"},
    {"id": "u11v12", "word": "nearby", "ipa": "/ˌnɪəˈbaɪ/", "pos": "tính từ, trạng từ", "meaning": "gần đây", "example": "Is there an ATM nearby?", "example_vi": "Gần đây có cây ATM nào không?"},
    {"id": "u11v13", "word": "map", "ipa": "/mæp/", "pos": "danh từ", "meaning": "bản đồ", "example": "Could you show me on the map?", "example_vi": "Anh/chị chỉ giúp tôi trên bản đồ được không?"},
    {"id": "u11v14", "word": "underground", "ipa": "/ˈʌndəɡraʊnd/", "pos": "danh từ", "meaning": "tàu điện ngầm", "example": "It's quicker to take the underground.", "example_vi": "Đi tàu điện ngầm thì nhanh hơn."},
    {"id": "u11v15", "word": "bus stop", "ipa": "/ˈbʌs stɒp/", "pos": "danh từ", "meaning": "trạm xe buýt", "example": "Where is the nearest bus stop?", "example_vi": "Trạm xe buýt gần nhất ở đâu?"},
    {"id": "u11v16", "word": "taxi rank", "ipa": "/ˈtæksi ræŋk/", "pos": "danh từ", "meaning": "bến taxi", "example": "There's a taxi rank outside the station.", "example_vi": "Có bến taxi ngay bên ngoài nhà ga."},
    {"id": "u11v17", "word": "ticket machine", "ipa": "/ˈtɪkɪt məˌʃiːn/", "pos": "danh từ", "meaning": "máy bán vé", "example": "You can buy a ticket from the ticket machine.", "example_vi": "Anh/chị có thể mua vé ở máy bán vé."},
    {"id": "u11v18", "word": "platform", "ipa": "/ˈplætfɔːm/", "pos": "danh từ", "meaning": "sân ga", "example": "The train leaves from platform 3.", "example_vi": "Tàu khởi hành từ sân ga số 3."},
    {"id": "u11v19", "word": "museum", "ipa": "/mjuˈziːəm/", "pos": "danh từ", "meaning": "bảo tàng", "example": "How do I get to the National Museum?", "example_vi": "Tôi đến Bảo tàng Quốc gia bằng cách nào?"},
    {"id": "u11v20", "word": "landmark", "ipa": "/ˈlændmɑːk/", "pos": "danh từ", "meaning": "địa danh, công trình nổi bật", "example": "The tower is a famous landmark.", "example_vi": "Tòa tháp là một địa danh nổi tiếng."},
    {"id": "u11v21", "word": "pedestrian", "ipa": "/pəˈdestriən/", "pos": "danh từ", "meaning": "người đi bộ", "example": "This street is for pedestrians only.", "example_vi": "Con phố này chỉ dành cho người đi bộ."},
    {"id": "u11v22", "word": "bridge", "ipa": "/brɪdʒ/", "pos": "danh từ", "meaning": "cây cầu", "example": "Cross the bridge and turn right.", "example_vi": "Qua cầu rồi rẽ phải."},
    {"id": "u11v23", "word": "walk", "ipa": "/wɔːk/", "pos": "danh từ, động từ", "meaning": "đi bộ; quãng đi bộ", "example": "It's a ten-minute walk.", "example_vi": "Đi bộ mất mười phút."},
    {"id": "u11v24", "word": "entrance", "ipa": "/ˈentrəns/", "pos": "danh từ", "meaning": "lối vào", "example": "The main entrance is on King Street.", "example_vi": "Lối vào chính ở phố King."},
    {"id": "u11v25", "word": "exit", "ipa": "/ˈeksɪt/", "pos": "danh từ", "meaning": "lối ra", "example": "Take exit B and turn left.", "example_vi": "Đi lối ra B rồi rẽ trái."},
    {"id": "u11v26", "word": "lost", "ipa": "/lɒst/", "pos": "tính từ", "meaning": "bị lạc", "example": "Excuse me, I think I'm lost.", "example_vi": "Xin lỗi, hình như tôi bị lạc đường."},
    {"id": "u11v27", "word": "square", "ipa": "/skweə(r)/", "pos": "danh từ", "meaning": "quảng trường", "example": "The restaurant is in the main square.", "example_vi": "Nhà hàng ở quảng trường chính."},
    {"id": "u11v28", "word": "roundabout", "ipa": "/ˈraʊndəbaʊt/", "pos": "danh từ", "meaning": "vòng xuyến", "example": "Take the second exit at the roundabout.", "example_vi": "Đi lối ra thứ hai ở vòng xuyến."}
  ],
  "lessons": [
    {
      "id": "u11l1",
      "title": "Hỏi và hiểu chỉ đường",
      "minutes": 7,
      "steps": [
        {"type": "vocab", "words": ["u11v01", "u11v02", "u11v03", "u11v04", "u11v05", "u11v06", "u11v10", "u11v11", "u11v13", "u11v19", "u11v22", "u11v23", "u11v26", "u11v28"]},
        {"type": "dialogue", "title": "Hỏi đường đến bảo tàng", "lines": [
          {"speaker": "Mr. Vinh", "en": "Excuse me, I think I'm lost. How do I get to the National Museum?", "vi": "Xin lỗi, hình như tôi bị lạc. Tôi đến Bảo tàng Quốc gia bằng cách nào?"},
          {"speaker": "Woman", "en": "Go straight on and turn left at the traffic lights.", "vi": "Anh đi thẳng rồi rẽ trái ở đèn giao thông."},
          {"speaker": "Mr. Vinh", "en": "Turn left at the traffic lights. And then?", "vi": "Rẽ trái ở đèn giao thông. Rồi sao nữa ạ?"},
          {"speaker": "Woman", "en": "Cross the bridge. The museum is on the corner.", "vi": "Qua cầu. Bảo tàng ở ngay góc đường."},
          {"speaker": "Mr. Vinh", "en": "Is it far from here?", "vi": "Có xa đây không ạ?"},
          {"speaker": "Woman", "en": "No, it's about a ten-minute walk.", "vi": "Không, đi bộ khoảng mười phút thôi."}
        ]},
        {"type": "grammar", "title": "Câu mệnh lệnh khi chỉ đường", "explain": "Khi chỉ đường, người ta dùng động từ nguyên mẫu ở đầu câu, không cần chủ ngữ: Go, Turn, Cross, Take. Đây không phải là bất lịch sự mà là cách nói bình thường. Mẹo: nhắc lại từng bước để kiểm tra mình đã hiểu đúng.", "examples": [
          {"en": "Go straight on.", "vi": "Đi thẳng."},
          {"en": "Take the second turning on the right.", "vi": "Rẽ vào ngã rẽ thứ hai bên phải."},
          {"en": "Cross the road at the crossroads.", "vi": "Băng qua đường ở ngã tư."}
        ]},
        {"type": "choice", "question": "Bạn bị lạc và muốn hỏi đường lịch sự. Bạn nói:", "options": ["Excuse me, how do I get to the station?", "Where station?", "Tell me the station."], "answer": 0, "explain": "'Excuse me, how do I get to...?' là câu hỏi đường chuẩn và lịch sự."},
        {"type": "fill", "sentence": "___ left at the crossroads.", "options": ["Turn", "Turning", "To turn"], "answer": 0, "explain": "Câu chỉ đường dùng động từ nguyên mẫu ở đầu câu."},
        {"type": "order", "vi": "Có xa đây không?", "answer": "Is it far from here", "explain": "'Far from + nơi chốn' = xa nơi nào."},
        {"type": "listen", "text": "Go straight on and turn right at the roundabout.", "options": ["Đi thẳng rồi rẽ phải ở vòng xuyến.", "Đi thẳng rồi rẽ trái ở ngã tư.", "Quay lại và rẽ phải."], "answer": 0, "explain": "'Roundabout' = vòng xuyến; 'turn right' = rẽ phải."},
        {"type": "speak", "text": "Excuse me, how do I get to the National Museum?", "vi": "Xin lỗi, tôi đến Bảo tàng Quốc gia bằng cách nào?"}
      ]
    },
    {
      "id": "u11l2",
      "title": "Phương tiện công cộng và vị trí",
      "minutes": 7,
      "steps": [
        {"type": "vocab", "words": ["u11v07", "u11v08", "u11v09", "u11v12", "u11v14", "u11v15", "u11v16", "u11v17", "u11v18", "u11v20", "u11v21", "u11v24", "u11v25", "u11v27"]},
        {"type": "dialogue", "title": "Tại ga tàu điện ngầm", "lines": [
          {"speaker": "Mrs. Oanh", "en": "Excuse me, is there a station nearby?", "vi": "Xin lỗi, gần đây có ga tàu nào không?"},
          {"speaker": "Man", "en": "Yes, the underground station is next to the bank, opposite the square.", "vi": "Có, ga tàu điện ngầm ở bên cạnh ngân hàng, đối diện quảng trường."},
          {"speaker": "Mrs. Oanh", "en": "Where can I buy a ticket?", "vi": "Tôi mua vé ở đâu?"},
          {"speaker": "Man", "en": "From the ticket machine near the entrance. Take the train from platform 2.", "vi": "Ở máy bán vé gần lối vào. Bà đi tàu ở sân ga số 2."},
          {"speaker": "Mrs. Oanh", "en": "Which exit is best for the Opera House?", "vi": "Lối ra nào gần Nhà hát Lớn nhất?"},
          {"speaker": "Man", "en": "Take exit C. It's a famous landmark, so you can't miss it.", "vi": "Đi lối ra C. Đó là địa danh nổi tiếng nên bà sẽ thấy ngay."}
        ]},
        {"type": "grammar", "title": "Giới từ chỉ vị trí", "explain": "'Next to' = bên cạnh, 'opposite' = đối diện, 'between A and B' = ở giữa A và B, 'on the corner' = ở góc đường, 'near' = gần. Chú ý: 'opposite' không cần thêm 'to' hay 'with' phía sau.", "examples": [
          {"en": "The bank is next to the hotel.", "vi": "Ngân hàng ở cạnh khách sạn."},
          {"en": "The café is opposite the museum.", "vi": "Quán cà phê đối diện bảo tàng."},
          {"en": "The shop is between the bakery and the pharmacy.", "vi": "Cửa hàng nằm giữa tiệm bánh và hiệu thuốc."}
        ]},
        {"type": "fill", "sentence": "The pharmacy is ___ the post office.", "options": ["opposite", "opposite to with", "opposite of"], "answer": 0, "explain": "'Opposite' đứng thẳng trước danh từ, không thêm 'of' hay 'to'."},
        {"type": "choice", "question": "\"The bank is between the cinema and the park\" nghĩa là:", "options": ["Ngân hàng nằm giữa rạp phim và công viên.", "Ngân hàng đối diện rạp phim.", "Ngân hàng ở sau công viên."], "answer": 0, "explain": "'Between A and B' = ở giữa A và B."},
        {"type": "order", "vi": "Trạm xe buýt gần nhất ở đâu?", "answer": "Where is the nearest bus stop", "explain": "'The nearest' = gần nhất."},
        {"type": "listen", "text": "Take the train from platform 2.", "options": ["Đi tàu ở sân ga số 2.", "Mua hai vé tàu.", "Đi lối ra số 2."], "answer": 0, "explain": "'Platform' = sân ga."},
        {"type": "speak", "text": "Excuse me, is there a station nearby?", "vi": "Xin lỗi, gần đây có ga tàu nào không?"}
      ]
    }
  ]
}

],
"phrases": {
  "categories": [
    {
      "id": "email_open",
      "title": "Mở đầu email",
      "phrases": [
        {"id": "p001", "en": "Dear Mr. Smith,", "vi": "Kính gửi ông Smith,", "note": "Dùng họ (surname), không dùng tên riêng, khi viết trang trọng."},
        {"id": "p002", "en": "Dear Sir or Madam,", "vi": "Kính gửi Quý ông/bà,", "note": "Khi không biết tên người nhận."},
        {"id": "p003", "en": "I hope this email finds you well.", "vi": "Hy vọng anh/chị vẫn khỏe.", "note": "Câu mở đầu thân thiện, phổ biến."},
        {"id": "p004", "en": "Thank you for your email.", "vi": "Cảm ơn anh/chị đã gửi email.", "note": "Mở đầu khi trả lời thư."},
        {"id": "p005", "en": "I am writing to enquire about your services.", "vi": "Tôi viết thư để hỏi thông tin về dịch vụ của quý công ty.", "note": ""},
        {"id": "p006", "en": "I am writing with regard to your order no. 2045.", "vi": "Tôi viết thư liên quan đến đơn hàng số 2045 của anh/chị.", "note": ""},
        {"id": "p007", "en": "Further to our phone call this morning, ...", "vi": "Tiếp theo cuộc điện thoại sáng nay, ...", "note": "Nhắc lại cuộc trao đổi trước đó."}
      ]
    },
    {
      "id": "email_body",
      "title": "Đề nghị và gửi tài liệu",
      "phrases": [
        {"id": "p008", "en": "Please find attached the report for May.", "vi": "Xin gửi kèm báo cáo tháng Năm.", "note": ""},
        {"id": "p009", "en": "I would be grateful if you could send me the price list.", "vi": "Tôi rất cảm ơn nếu anh/chị có thể gửi tôi bảng giá.", "note": "Rất lịch sự, dùng với khách hàng hoặc cấp trên."},
        {"id": "p010", "en": "Could you please confirm the delivery date?", "vi": "Anh/chị vui lòng xác nhận ngày giao hàng được không?", "note": ""},
        {"id": "p011", "en": "Just a quick reminder that the deadline is this Friday.", "vi": "Xin nhắc nhẹ hạn chót là thứ Sáu tuần này.", "note": "Nhắc việc nhẹ nhàng, không gây áp lực."},
        {"id": "p012", "en": "I apologise for the late reply.", "vi": "Tôi xin lỗi vì trả lời muộn.", "note": ""},
        {"id": "p013", "en": "We are pleased to inform you that your application has been approved.", "vi": "Chúng tôi vui mừng thông báo hồ sơ của anh/chị đã được phê duyệt.", "note": ""},
        {"id": "p014", "en": "Unfortunately, we are unable to meet the deadline.", "vi": "Rất tiếc, chúng tôi không thể kịp hạn chót.", "note": "Báo tin không tốt một cách lịch sự."},
        {"id": "p015", "en": "I have copied in my colleague, Ms. Hoa, who will handle this.", "vi": "Tôi đã cc đồng nghiệp của tôi, chị Hoa, người sẽ phụ trách việc này.", "note": ""}
      ]
    },
    {
      "id": "email_close",
      "title": "Kết thúc email",
      "phrases": [
        {"id": "p016", "en": "Please let me know if you have any questions.", "vi": "Vui lòng cho tôi biết nếu anh/chị có câu hỏi.", "note": ""},
        {"id": "p017", "en": "I look forward to hearing from you.", "vi": "Mong sớm nhận được phản hồi của anh/chị.", "note": "Sau 'look forward to' dùng V-ing."},
        {"id": "p018", "en": "Thank you in advance for your help.", "vi": "Xin cảm ơn trước sự giúp đỡ của anh/chị.", "note": ""},
        {"id": "p019", "en": "Best regards,", "vi": "Trân trọng,", "note": "Phổ biến nhất trong email công việc."},
        {"id": "p020", "en": "Kind regards,", "vi": "Trân trọng,", "note": "Thân thiện hơn một chút so với 'Best regards'."},
        {"id": "p021", "en": "Yours sincerely,", "vi": "Trân trọng,", "note": "Dùng trong thư rất trang trọng khi đã biết tên người nhận."}
      ]
    },
    {
      "id": "meeting_open",
      "title": "Mở đầu cuộc họp",
      "phrases": [
        {"id": "p022", "en": "Good morning, everyone. Shall we get started?", "vi": "Chào buổi sáng mọi người. Chúng ta bắt đầu nhé?", "note": ""},
        {"id": "p023", "en": "Thank you all for coming today.", "vi": "Cảm ơn mọi người đã đến hôm nay.", "note": ""},
        {"id": "p024", "en": "The purpose of today's meeting is to agree on the budget.", "vi": "Mục đích cuộc họp hôm nay là thống nhất ngân sách.", "note": ""},
        {"id": "p025", "en": "There are three items on the agenda.", "vi": "Chương trình họp có ba nội dung.", "note": ""},
        {"id": "p026", "en": "Let's start with a quick update from each team.", "vi": "Chúng ta bắt đầu bằng phần cập nhật nhanh từ từng nhóm.", "note": ""},
        {"id": "p027", "en": "Can everyone hear me clearly?", "vi": "Mọi người nghe tôi rõ không?", "note": "Hữu ích khi họp trực tuyến."},
        {"id": "p028", "en": "Could you please introduce yourselves briefly?", "vi": "Mọi người giới thiệu ngắn gọn về mình nhé?", "note": ""}
      ]
    },
    {
      "id": "meeting_close",
      "title": "Kết thúc cuộc họp",
      "phrases": [
        {"id": "p029", "en": "We're almost out of time, so let's wrap up.", "vi": "Chúng ta sắp hết giờ, nên hãy kết thúc tại đây.", "note": ""},
        {"id": "p030", "en": "Let me summarise what we've agreed.", "vi": "Để tôi tóm tắt những gì chúng ta đã thống nhất.", "note": ""},
        {"id": "p031", "en": "So, the next steps are...", "vi": "Vậy, các bước tiếp theo là...", "note": ""},
        {"id": "p032", "en": "I'll send the minutes by the end of the day.", "vi": "Tôi sẽ gửi biên bản họp trước cuối ngày.", "note": ""},
        {"id": "p033", "en": "Let's meet again next Tuesday at the same time.", "vi": "Chúng ta họp lại vào thứ Ba tuần sau, cùng giờ.", "note": ""},
        {"id": "p034", "en": "Thank you, everyone. That was very productive.", "vi": "Cảm ơn mọi người. Buổi họp rất hiệu quả.", "note": ""}
      ]
    },
    {
      "id": "opinion",
      "title": "Nêu ý kiến, đồng ý và phản đối",
      "phrases": [
        {"id": "p035", "en": "In my opinion, we should focus on quality.", "vi": "Theo tôi, chúng ta nên tập trung vào chất lượng.", "note": ""},
        {"id": "p036", "en": "I completely agree with you.", "vi": "Tôi hoàn toàn đồng ý với anh/chị.", "note": ""},
        {"id": "p037", "en": "I see your point, but I have a different view.", "vi": "Tôi hiểu ý anh/chị, nhưng tôi có quan điểm khác.", "note": "Phản đối nhẹ nhàng."},
        {"id": "p038", "en": "I'm not sure that's the best option.", "vi": "Tôi không chắc đó là lựa chọn tốt nhất.", "note": ""},
        {"id": "p039", "en": "Sorry to interrupt, but may I add something?", "vi": "Xin lỗi đã ngắt lời, tôi có thể bổ sung không?", "note": ""},
        {"id": "p040", "en": "What do you think about this idea?", "vi": "Anh/chị nghĩ sao về ý tưởng này?", "note": ""}
      ]
    },
    {
      "id": "clarify",
      "title": "Hỏi lại khi không nghe rõ",
      "phrases": [
        {"id": "p041", "en": "Sorry, could you repeat that, please?", "vi": "Xin lỗi, anh/chị nhắc lại được không?", "note": "Câu an toàn nhất, dùng được mọi lúc."},
        {"id": "p042", "en": "Could you speak a little more slowly, please?", "vi": "Anh/chị nói chậm hơn một chút được không?", "note": ""},
        {"id": "p043", "en": "Sorry, I didn't catch that.", "vi": "Xin lỗi, tôi chưa nghe kịp.", "note": "'Catch' ở đây nghĩa là nghe kịp, nghe rõ."},
        {"id": "p044", "en": "What do you mean by \"lead time\"?", "vi": "\"Lead time\" ý anh/chị là gì?", "note": "Hỏi nghĩa của một từ cụ thể."},
        {"id": "p045", "en": "Just to confirm, you said Friday, not Thursday?", "vi": "Cho tôi xác nhận lại, anh/chị nói thứ Sáu, không phải thứ Năm đúng không?", "note": "Kiểm tra lại thông tin quan trọng."},
        {"id": "p046", "en": "Could you spell that for me, please?", "vi": "Anh/chị đánh vần giúp tôi được không?", "note": ""},
        {"id": "p047", "en": "Sorry, the connection is bad. Could you say that again?", "vi": "Xin lỗi, đường truyền kém. Anh/chị nói lại được không?", "note": "Họp trực tuyến, gọi điện."},
        {"id": "p048", "en": "So, if I understand correctly, ...", "vi": "Vậy, nếu tôi hiểu đúng thì...", "note": "Tóm tắt lại để chắc chắn mình hiểu đúng."}
      ]
    },
    {
      "id": "numbers",
      "title": "Trình bày số liệu",
      "phrases": [
        {"id": "p049", "en": "As you can see from this chart, ...", "vi": "Như quý vị thấy trên biểu đồ này, ...", "note": ""},
        {"id": "p050", "en": "Sales increased by 12% compared with last year.", "vi": "Doanh số tăng 12% so với năm ngoái.", "note": "'By' + mức chênh lệch."},
        {"id": "p051", "en": "Revenue rose from 3.2 to 4 million dollars.", "vi": "Doanh thu tăng từ 3,2 lên 4 triệu đô la.", "note": "Đọc 3.2 là 'three point two'."},
        {"id": "p052", "en": "Costs fell slightly in the second quarter.", "vi": "Chi phí giảm nhẹ trong quý hai.", "note": ""},
        {"id": "p053", "en": "The figures remained stable throughout the year.", "vi": "Số liệu giữ ổn định suốt cả năm.", "note": ""},
        {"id": "p054", "en": "Sales peaked at 500 units in December.", "vi": "Doanh số đạt đỉnh 500 sản phẩm vào tháng Mười Hai.", "note": ""},
        {"id": "p055", "en": "Approximately two thirds of our customers are repeat buyers.", "vi": "Khoảng hai phần ba khách hàng của chúng tôi là khách quay lại.", "note": ""},
        {"id": "p056", "en": "Let me draw your attention to this figure.", "vi": "Xin quý vị chú ý đến con số này.", "note": ""}
      ]
    }
  ],
  "templates": [
    {
      "id": "t01",
      "title": "Xin báo giá",
      "subject": "Request for quotation – [product]",
      "body": "Dear [Name],\n\nI am writing to request a quotation for [quantity] [product].\n\nCould you please also include information about delivery times and payment terms?\n\nThank you in advance for your help. I look forward to hearing from you.\n\nBest regards,\n[Your name]\n[Position], [Company]"
    },
    {
      "id": "t02",
      "title": "Xác nhận lịch họp",
      "subject": "Meeting confirmation – [date]",
      "body": "Dear [Name],\n\nThank you for your time on the phone today.\n\nI am writing to confirm our meeting on [day, date] at [time] at [place].\n\nPlease find attached the agenda. Let me know if you would like to add anything.\n\nKind regards,\n[Your name]"
    },
    {
      "id": "t03",
      "title": "Gửi tài liệu",
      "subject": "[Document name] – for your review",
      "body": "Dear [Name],\n\nPlease find attached the [document] for your review.\n\nI would be grateful if you could send me your feedback by [date].\n\nPlease let me know if you have any questions.\n\nBest regards,\n[Your name]"
    },
    {
      "id": "t04",
      "title": "Xin lỗi vì chậm trễ",
      "subject": "Update on your order [number]",
      "body": "Dear [Name],\n\nThank you for your patience.\n\nUnfortunately, your order has been delayed because of [reason]. We now expect delivery on [date].\n\nWe apologise for any inconvenience this may cause.\n\nKind regards,\n[Your name]"
    }
  ]
}
,
"placement": {
  "intro": "Bài kiểm tra ngắn gồm 12 câu, không tính giờ. Nếu chưa chắc, bạn có thể chọn \"Tôi chưa biết\" — kết quả chỉ giúp gợi ý điểm bắt đầu phù hợp.",
  "questions": [
    {"level": "A1", "question": "Chọn từ đúng: \"My name ___ Hoa.\"", "options": ["is", "am", "are"], "answer": 0},
    {"level": "A1", "question": "\"Nice to meet you\" nghĩa là gì?", "options": ["Rất vui được gặp anh/chị", "Hẹn gặp lại", "Cảm ơn anh/chị"], "answer": 0},
    {"level": "A1", "question": "Chọn từ đúng: \"She ___ in a bank.\"", "options": ["works", "work", "working"], "answer": 0},
    {"level": "A1", "question": "\"Turn left\" nghĩa là gì?", "options": ["Rẽ trái", "Rẽ phải", "Đi thẳng"], "answer": 0},
    {"level": "A2", "question": "Chọn từ đúng: \"I ___ to Da Nang last month.\"", "options": ["went", "go", "have go"], "answer": 0},
    {"level": "A2", "question": "Câu nào lịch sự nhất khi gọi món?", "options": ["I'd like the fish, please.", "Give me fish.", "I want fish."], "answer": 0},
    {"level": "A2", "question": "Chọn từ đúng: \"I've had this cough ___ three days.\"", "options": ["for", "since", "ago"], "answer": 0},
    {"level": "A2", "question": "\"Could you speak up?\" nghĩa là gì?", "options": ["Nói to hơn được không?", "Nói chậm lại được không?", "Phát biểu được không?"], "answer": 0},
    {"level": "B1", "question": "Chọn từ đúng: \"We look forward to ___ you.\"", "options": ["meeting", "meet", "met"], "answer": 0},
    {"level": "B1", "question": "Chọn từ đúng: \"Sales rose ___ 10% to 15%.\"", "options": ["from", "by", "at"], "answer": 0},
    {"level": "B1", "question": "Chọn câu đúng ngữ pháp:", "options": ["If it rains tomorrow, we will cancel the trip.", "If it will rain tomorrow, we cancel the trip.", "If it rain tomorrow, we will cancel the trip."], "answer": 0},
    {"level": "B1", "question": "\"I would be grateful if you could...\" thường dùng ở đâu?", "options": ["Email trang trọng", "Tin nhắn cho bạn thân", "Khi gọi món"], "answer": 0}
  ],
  "scoring": "Đúng từ 3/4 câu A1 → mở mức A2. Đúng thêm từ 3/4 câu A2 → mở mức B1. Tất cả bài học vẫn luôn mở, kết quả chỉ để gợi ý."
}
,
"audio": {"female": ["000240b4.mp3","00365cba.mp3","003ef5bc.mp3","00c9aef2.mp3","03174efa.mp3","032e5d4e.mp3","035356aa.mp3","03745cd5.mp3","03866d15.mp3","03a18213.mp3","0427b352.mp3","044ccc1c.mp3","04d7ad34.mp3","04f46e5a.mp3","0521e354.mp3","059a9548.mp3","05e6d93c.mp3","0640bda7.mp3","0655b4c6.mp3","066e9c1b.mp3","070fa0fe.mp3","0716f3f2.mp3","0740c753.mp3","07453865.mp3","07856e44.mp3","0788f8ed.mp3","07fd10f6.mp3","0a067cd5.mp3","0a423bf3.mp3","0a6be9e7.mp3","0a967ca3.mp3","0aad0500.mp3","0ab25741.mp3","0b42da44.mp3","0b44452a.mp3","0bda3a71.mp3","0be50e8c.mp3","0c22d6fa.mp3","0c44c1a2.mp3","0cbc8ba4.mp3","0e9cb8ea.mp3","0ec00b78.mp3","0f33c8fb.mp3","0f7d00a5.mp3","0faeba68.mp3","0fea38fe.mp3","1005a89a.mp3","106ff909.mp3","10a64dc2.mp3","112c69b1.mp3","112db2a1.mp3","1178b5bb.mp3","11f04cb7.mp3","11fd1fb9.mp3","12159a90.mp3","1231a1fc.mp3","125d5724.mp3","1279885d.mp3","127e5c5e.mp3","129c27a5.mp3","12a0cf0f.mp3","12bd8618.mp3","1306b6fd.mp3","1319a374.mp3","134c8fa3.mp3","135c66db.mp3","13769342.mp3","14129489.mp3","14cb1265.mp3","14d0a95f.mp3","14fa5902.mp3","1622ca84.mp3","1650c13b.mp3","1660eb12.mp3","166c4647.mp3","16c6fb32.mp3","16ed2b75.mp3","16eece91.mp3","173afacd.mp3","187f57b3.mp3","189aae66.mp3","18ae6c91.mp3","18dafd48.mp3","18f8cb0e.mp3","190b2f9f.mp3","19536119.mp3","19a82a6b.mp3","1a1c75a9.mp3","1ab97f1f.mp3","1adbc3cf.mp3","1ba3702b.mp3","1baa4ef1.mp3","1c1f7777.mp3","1c71fb69.mp3","1c77424a.mp3","1c8fcff0.mp3","1ce900f6.mp3","1d6f3d84.mp3","1dcdd91d.mp3","1dd751ba.mp3","1ea21f4e.mp3","1ea28e9e.mp3","1eabbee7.mp3","1f581c8b.mp3","1f890e31.mp3","1f9df89b.mp3","1fc4bd63.mp3","1fd04f5f.mp3","20505421.mp3","20792743.mp3","20e74e46.mp3","211c43d0.mp3","2130bb70.mp3","2162ea15.mp3","2341e029.mp3","2386f671.mp3","23a07231.mp3","23a0d95c.mp3","23deca2e.mp3","242ad65a.mp3","244a2150.mp3","2451943b.mp3","2487b08e.mp3","24b4ff78.mp3","24f208e4.mp3","25541877.mp3","25841165.mp3","259c2ca9.mp3","25a2111a.mp3","25f4925a.mp3","263440c0.mp3","26d33d2e.mp3","2723f6c0.mp3","27e17df3.mp3","280d22aa.mp3","280f9474.mp3","286cb346.mp3","286d9aea.mp3","28a1b7b5.mp3","28b49295.mp3","29931627.mp3","29e077a6.mp3","2a002516.mp3","2a4a32b2.mp3","2a4e752a.mp3","2a5e5203.mp3","2a6fcf2d.mp3","2ab0b544.mp3","2b40b7e6.mp3","2b48837a.mp3","2b4cb343.mp3","2be532fc.mp3","2be96d90.mp3","2c2480e4.mp3","2c3656cd.mp3","2cd7dded.mp3","2d194b9c.mp3","2d955c4e.mp3","2e228c21.mp3","2e30ccc2.mp3","2e5979d0.mp3","2e744b25.mp3","2e824c83.mp3","2eb319e0.mp3","2eeae067.mp3","30137576.mp3","30bc2564.mp3","30e617a4.mp3","30ec9dbc.mp3","3184a9af.mp3","31f349c9.mp3","322207da.mp3","32608848.mp3","32611c3f.mp3","329b26a3.mp3","32eb045f.mp3","3306e441.mp3","3313799a.mp3","33257e73.mp3","337482ef.mp3","345e706f.mp3","34d03e9c.mp3","34d9fe18.mp3","34dee4b1.mp3","35035d3d.mp3","35227fed.mp3","356e2da1.mp3","357180ad.mp3","35cd9910.mp3","35de4bcc.mp3","35ff5d05.mp3","3684a602.mp3","369e90ec.mp3","3716d218.mp3","37b497fc.mp3","3813afef.mp3","383a5de8.mp3","38b99ed9.mp3","38ee372e.mp3","39262605.mp3","393a6279.mp3","39baa088.mp3","39e8b4d1.mp3","3a4440a5.mp3","3b0b759b.mp3","3b1787cc.mp3","3bf54e40.mp3","3c2f6d7e.mp3","3c2fb11f.mp3","3c4bba83.mp3","3cb1b80c.mp3","3cca8251.mp3","3eaa09b2.mp3","3ed10ffb.mp3","3ef00197.mp3","3f3c170b.mp3","3fa738e8.mp3","3fb0959d.mp3","3ff89157.mp3","3ffd7d82.mp3","401cbef9.mp3","40b8dd0e.mp3","40fafc34.mp3","41744a38.mp3","42645cf9.mp3","42801d16.mp3","4295b444.mp3","42c141cf.mp3","42c8d387.mp3","42eaffd1.mp3","43e0470e.mp3","44c25dc9.mp3","44e2c112.mp3","44e8512c.mp3","45118a98.mp3","452106e4.mp3","4578deb2.mp3","458b8e8b.mp3","45ca1e3e.mp3","461f17d2.mp3","462298d8.mp3","46957e01.mp3","46c72e58.mp3","47186746.mp3","473c0cb5.mp3","47779193.mp3","47d59e2d.mp3","4894dc2b.mp3","49679b05.mp3","4994d4be.mp3","49b21d03.mp3","49bc73fc.mp3","49d3bbc5.mp3","4a011fc1.mp3","4a1b4288.mp3","4a5c780f.mp3","4a7dc742.mp3","4a9ccc31.mp3","4b04da84.mp3","4b1b2dce.mp3","4b3f4246.mp3","4ba99321.mp3","4bf43753.mp3","4c15e748.mp3","4d28a414.mp3","4d3a96fd.mp3","4d3d7ce9.mp3","4dceacd3.mp3","4e3fd5f8.mp3","4ed1f1d8.mp3","4ed66bed.mp3","4f35dbdc.mp3","4f5943aa.mp3","4f723991.mp3","4f7cb671.mp3","4fb60037.mp3","4fd98241.mp3","5038fcb2.mp3","5080e3a0.mp3","508608f8.mp3","508f7608.mp3","512d6710.mp3","513d6b11.mp3","514ef933.mp3","5198e853.mp3","519df749.mp3","51f3deb0.mp3","52063909.mp3","521d0429.mp3","52248d76.mp3","5225fe0c.mp3","52278d85.mp3","52719e77.mp3","52d3eb37.mp3","52d57f7e.mp3","52df8085.mp3","53d7e52c.mp3","5430a977.mp3","55bf778f.mp3","55ec97d4.mp3","56b83342.mp3","56dfde64.mp3","572021c9.mp3","5745e73c.mp3","5886cb1e.mp3","58a95e4b.mp3","58cb9ad2.mp3","590b538c.mp3","5970fb94.mp3","59bf2753.mp3","59c2cae7.mp3","59e7afc2.mp3","5a1bc62b.mp3","5a413da3.mp3","5a906110.mp3","5aba487c.mp3","5abcf7aa.mp3","5b155444.mp3","5b2455e8.mp3","5b4b1c53.mp3","5b9ca1de.mp3","5bfb6c44.mp3","5cb49d8a.mp3","5cfb6080.mp3","5e197ad0.mp3","5e405233.mp3","5e4b8a09.mp3","5e53e41d.mp3","5f253072.mp3","5f4d2d84.mp3","5f74c494.mp3","5fab696d.mp3","5fb4f4fc.mp3","6019c496.mp3","603dd8e3.mp3","60442894.mp3","604808e3.mp3","606e21a1.mp3","60d7008c.mp3","6106ba4b.mp3","6177fe92.mp3","61999b12.mp3","61a6d509.mp3","6253e7bd.mp3","62906327.mp3","62ea4099.mp3","63480d5e.mp3","63579e8a.mp3","63627b3b.mp3","63d10eb9.mp3","63e50a7e.mp3","64e3eb60.mp3","656933d0.mp3","661c3738.mp3","661dcbcc.mp3","66334770.mp3","66638640.mp3","666478f6.mp3","666b31aa.mp3","66c74168.mp3","66f18772.mp3","66fdf298.mp3","67082583.mp3","672531c6.mp3","672d83a3.mp3","67abbefa.mp3","67c717f1.mp3","680934aa.mp3","6918157d.mp3","695cad79.mp3","69e9a447.mp3","6a1fa3f7.mp3","6a8e6345.mp3","6aa05d06.mp3","6adc104e.mp3","6af0fe62.mp3","6b282368.mp3","6b680afd.mp3","6b83dacf.mp3","6b8e7efb.mp3","6bdebf62.mp3","6be5aa1a.mp3","6cde4435.mp3","6d0fcf10.mp3","6d417fff.mp3","6d70c3d6.mp3","6d7cd9c8.mp3","6e2ee94b.mp3","6f100d83.mp3","6f3c33a3.mp3","6f65abe3.mp3","6f7a7a2d.mp3","6fa8ac4a.mp3","6faa3232.mp3","6fbc736d.mp3","70daee4f.mp3","712faf2a.mp3","71afb574.mp3","71d4d8cc.mp3","71d8ce9e.mp3","720ace29.mp3","72240ec7.mp3","732c1097.mp3","7360b686.mp3","73702d3d.mp3","737fbeb1.mp3","73d2149b.mp3","740f02f0.mp3","7457c751.mp3","74654251.mp3","7498016a.mp3","74b6650e.mp3","75463942.mp3","75967673.mp3","75f9fa5a.mp3","763b7145.mp3","76764e09.mp3","767ffd9e.mp3","77b436ff.mp3","7842238b.mp3","786dd8a0.mp3","787571bf.mp3","79185236.mp3","7958ea0a.mp3","798f84a8.mp3","79927a50.mp3","7a1e3f43.mp3","7b5b0ce7.mp3","7bc8d545.mp3","7c5ea077.mp3","7c5f4626.mp3","7c67feec.mp3","7c68a49b.mp3","7c92120a.mp3","7ca89462.mp3","7cd9c57f.mp3","7d58d7cf.mp3","7e677b6d.mp3","7e69ccd9.mp3","7f583142.mp3","7f5ca2bc.mp3","809e3f91.mp3","81885ad3.mp3","81fcc514.mp3","82355889.mp3","82527ac8.mp3","82d4a303.mp3","82e67dc2.mp3","82ebad3a.mp3","8390bad7.mp3","8408686a.mp3","8433f3fb.mp3","84b0c203.mp3","8512437e.mp3","85e215ad.mp3","86773b5b.mp3","87757b02.mp3","87caeff0.mp3","88446d95.mp3","88454d01.mp3","88511cd2.mp3","886ab586.mp3","889811a7.mp3","88ff57e8.mp3","8936adca.mp3","896a9d7b.mp3","896dd845.mp3","89846b22.mp3","89b0b4cc.mp3","8a94a523.mp3","8ab651a3.mp3","8aeaddd7.mp3","8b0177df.mp3","8b42b1cf.mp3","8b4736f7.mp3","8b4a141c.mp3","8b72a118.mp3","8c81fba0.mp3","8c87e588.mp3","8c8edf78.mp3","8d330eec.mp3","8d460aa5.mp3","8d54c6cc.mp3","8da23416.mp3","8da581aa.mp3","8ddfbfbc.mp3","8de98f2e.mp3","8df6c163.mp3","8ec555ab.mp3","8ec9b040.mp3","8ee9b475.mp3","8f647ad4.mp3","8f929c1e.mp3","8f976823.mp3","8fc809ea.mp3","90493b1a.mp3","90fcc339.mp3","920a38dc.mp3","9214a940.mp3","925977f4.mp3","92ab5632.mp3","92d333bc.mp3","92d93782.mp3","92ec9d08.mp3","92f1f329.mp3","932a0ca4.mp3","933f531f.mp3","947079d9.mp3","94c16c0f.mp3","94c69566.mp3","94d45542.mp3","94e4e309.mp3","94f21573.mp3","951902d4.mp3","95281506.mp3","953e947e.mp3","95fe93bd.mp3","962530d2.mp3","96359854.mp3","9744aebe.mp3","97537db5.mp3","97830932.mp3","97b3d306.mp3","97b443bd.mp3","989a61f6.mp3","98a67e10.mp3","99a213ea.mp3","99e4dd3a.mp3","99f40ab1.mp3","9a088014.mp3","9a0f2256.mp3","9a3120d5.mp3","9a9b7821.mp3","9ad1bb62.mp3","9afe0bd7.mp3","9b1c1a3f.mp3","9bace39d.mp3","9bd8764b.mp3","9bda9d39.mp3","9bf64102.mp3","9c15ac38.mp3","9c3dd718.mp3","9c4429b5.mp3","9cbd40fa.mp3","9cc8025d.mp3","9d26a72b.mp3","9d33b673.mp3","9d6e640e.mp3","9d86572d.mp3","9d932d94.mp3","9e6e47b9.mp3","9eddbf72.mp3","9ee485e2.mp3","9ee90655.mp3","9f34730a.mp3","9f507919.mp3","9fabb356.mp3","a0262210.mp3","a09077a3.mp3","a0e583f2.mp3","a10d3f41.mp3","a11438ee.mp3","a1e5de1d.mp3","a24730c9.mp3","a2a4f26f.mp3","a381746f.mp3","a3b97746.mp3","a43111dc.mp3","a47f8f61.mp3","a4923d8f.mp3","a4ee076f.mp3","a58a74a9.mp3","a5af70a3.mp3","a5cb7c68.mp3","a5d947fc.mp3","a6e91c95.mp3","a700670c.mp3","a712f301.mp3","a736528f.mp3","a765badd.mp3","a766bb2a.mp3","a78bf001.mp3","a7967fa0.mp3","a814e564.mp3","a909678b.mp3","a938b8de.mp3","a9658a63.mp3","a96fc6c9.mp3","a9872019.mp3","a9b94649.mp3","a9c94384.mp3","a9dea040.mp3","aa26cfcc.mp3","aa51dadc.mp3","aa590989.mp3","aa5c1641.mp3","aa62e8bc.mp3","aa6ee33f.mp3","aaeb95bf.mp3","abbcc876.mp3","ac2de95c.mp3","ac440f66.mp3","ac54fe77.mp3","acd66391.mp3","ad4be680.mp3","ad6e3692.mp3","adbcc5ee.mp3","addf1e8f.mp3","ae934faa.mp3","aebf10a8.mp3","af5d81ff.mp3","af64ef34.mp3","af83803a.mp3","afeae8e9.mp3","affea56f.mp3","b0741550.mp3","b0b4d0a4.mp3","b148de15.mp3","b1b05a01.mp3","b23b76c2.mp3","b27fcf53.mp3","b2b70ea3.mp3","b2de64bf.mp3","b321ad6b.mp3","b358ce45.mp3","b37ed7a5.mp3","b45fa81a.mp3","b4816015.mp3","b48b4f84.mp3","b4b61246.mp3","b4bbef8d.mp3","b51c3109.mp3","b54f0cba.mp3","b576858c.mp3","b59104dc.mp3","b5a63c47.mp3","b5f82e71.mp3","b6646979.mp3","b6937860.mp3","b71f4b13.mp3","b71f9b12.mp3","b7362f81.mp3","b75b8129.mp3","b78b2bed.mp3","b7c644b5.mp3","b7e13729.mp3","b83d6279.mp3","b8deabb3.mp3","b8e70c1d.mp3","b9780647.mp3","b994c98f.mp3","b9e0ad24.mp3","b9e4433a.mp3","b9fcadf5.mp3","ba69b774.mp3","bad99c69.mp3","badf029a.mp3","bb0aeb8a.mp3","bb0e87a5.mp3","bb4ecf1c.mp3","bb525aeb.mp3","bb5a6d70.mp3","bbb68575.mp3","bbbfc654.mp3","bbf098b7.mp3","bc0f89af.mp3","bc687265.mp3","bcf819ee.mp3","bd7bba09.mp3","bd965d2d.mp3","be0f2f61.mp3","be35d2b9.mp3","be3ed2c6.mp3","be5cdbf3.mp3","be9f29db.mp3","bee28fdc.mp3","befbd8a4.mp3","bf087fef.mp3","bf0f151d.mp3","bfac40c8.mp3","c0700bb2.mp3","c0f09d0c.mp3","c1948a38.mp3","c19ea3f2.mp3","c1c66c7b.mp3","c29c376b.mp3","c2e43fa8.mp3","c3a58316.mp3","c402ad9c.mp3","c47c4179.mp3","c4887295.mp3","c4fd2a79.mp3","c53c37f8.mp3","c5c76498.mp3","c5e3ec9e.mp3","c63b1e20.mp3","c72aab64.mp3","c7367490.mp3","c7556492.mp3","c781ea2e.mp3","c78541bb.mp3","c8201c74.mp3","c84b99e2.mp3","c84f6ccc.mp3","c8877079.mp3","c8f728fa.mp3","c9601200.mp3","ca0c5c52.mp3","ca68bace.mp3","ca9c2c11.mp3","ca9f7167.mp3","cb162a06.mp3","cb22e2a1.mp3","cb79accb.mp3","cb872ef5.mp3","cbdff8c0.mp3","cc9d3866.mp3","ccb78761.mp3","cced7830.mp3","cd114d5d.mp3","cd3c2c47.mp3","cdc8f4a8.mp3","cded1a85.mp3","cf3da547.mp3","cf5c1f9b.mp3","cf903bba.mp3","cfb05ae8.mp3","cfb3ff6a.mp3","cfc2ec87.mp3","d056b2a7.mp3","d05ea236.mp3","d0c275b3.mp3","d147edb2.mp3","d21e8a56.mp3","d27e27b5.mp3","d2b92b56.mp3","d2cc9629.mp3","d3e1f0db.mp3","d430ff58.mp3","d439def4.mp3","d4499613.mp3","d46ad4e0.mp3","d4a9fc36.mp3","d4dc5ef6.mp3","d54fb82c.mp3","d55618dc.mp3","d5f74eb5.mp3","d67295af.mp3","d6819a41.mp3","d698ea0d.mp3","d767d9d8.mp3","d77c4a20.mp3","d8655338.mp3","d86d124e.mp3","d88611da.mp3","d8be5f89.mp3","d95d6669.mp3","d95d7eb4.mp3","d99ba82a.mp3","da0cb582.mp3","da8fd285.mp3","db0b50ce.mp3","db6c9857.mp3","db897826.mp3","dba4f4f8.mp3","dbaaff56.mp3","dbcf7639.mp3","dbd6057b.mp3","dc2a017a.mp3","dc2a0c43.mp3","dd3e8af6.mp3","ddd200a5.mp3","ddddfab7.mp3","de001f59.mp3","de692ce2.mp3","de6c140e.mp3","de851e7e.mp3","de8cccc6.mp3","de9f3f6d.mp3","dedc5c03.mp3","df215f91.mp3","df26fb4e.mp3","df4f9d24.mp3","df6360d0.mp3","df7ab2d6.mp3","df96d45a.mp3","dfa2efb1.mp3","dfb8331b.mp3","e14e7347.mp3","e1cf7856.mp3","e234733b.mp3","e27ce99a.mp3","e338cffc.mp3","e3b7f297.mp3","e3e1c991.mp3","e40ddc70.mp3","e4454ecb.mp3","e46b4575.mp3","e48027e9.mp3","e499163f.mp3","e4ffaaa6.mp3","e52b80e0.mp3","e548412c.mp3","e5aeba0a.mp3","e5d1f60b.mp3","e712834c.mp3","e712e046.mp3","e79b6bfe.mp3","e7c90a29.mp3","e83274fc.mp3","e85c3338.mp3","e9464899.mp3","e94aebc3.mp3","e98196e5.mp3","e9c7abe9.mp3","e9cc6c24.mp3","e9fb434b.mp3","ea34d230.mp3","ea713d58.mp3","eab80610.mp3","eabd3d97.mp3","eae6b243.mp3","eb0cbd62.mp3","ec005a39.mp3","ec3a2ab5.mp3","ecce6ab4.mp3","ed3e1f32.mp3","ed91fc1e.mp3","ed953946.mp3","ee7a3c2c.mp3","ef65235f.mp3","ef92fe2b.mp3","eff9b4a7.mp3","f000dd79.mp3","f04ef01d.mp3","f06ca0bf.mp3","f07405ed.mp3","f088d839.mp3","f1fe592e.mp3","f2dc9823.mp3","f2e5482f.mp3","f3347889.mp3","f334b3a1.mp3","f346ef0d.mp3","f3a53497.mp3","f40c4642.mp3","f4a53536.mp3","f4b7ef1f.mp3","f4de62f6.mp3","f4dfb8b8.mp3","f56719fb.mp3","f56fa7be.mp3","f5c5f773.mp3","f63a6988.mp3","f649031a.mp3","f660124a.mp3","f68ce68e.mp3","f6a807a3.mp3","f6c75a7c.mp3","f7050084.mp3","f74c1644.mp3","f79f39aa.mp3","f7ac6052.mp3","f7bf775c.mp3","f7faaee1.mp3","f85a0760.mp3","f87df46d.mp3","f8884f2b.mp3","f891eb0c.mp3","f9c53a55.mp3","fa4900a7.mp3","fa4d7dda.mp3","fab64182.mp3","fad2384e.mp3","fad96ccf.mp3","faf15288.mp3","fb1b7894.mp3","fb41a11a.mp3","fb459510.mp3","fb78a5de.mp3","fc5eaa29.mp3","fcd6c8bd.mp3","fd628b81.mp3","fdaa7b45.mp3","fe134316.mp3","fea2f2af.mp3","fee13031.mp3","fee741ad.mp3","ff0700b1.mp3","ff32708b.mp3","ff37c82d.mp3","ffab347b.mp3"], "male": ["000240b4.mp3","00365cba.mp3","003ef5bc.mp3","00c9aef2.mp3","03174efa.mp3","032e5d4e.mp3","035356aa.mp3","03745cd5.mp3","03866d15.mp3","03a18213.mp3","0427b352.mp3","044ccc1c.mp3","04d7ad34.mp3","04f46e5a.mp3","0521e354.mp3","059a9548.mp3","05e6d93c.mp3","0640bda7.mp3","0655b4c6.mp3","066e9c1b.mp3","070fa0fe.mp3","0716f3f2.mp3","0740c753.mp3","07453865.mp3","07856e44.mp3","0788f8ed.mp3","07fd10f6.mp3","0a067cd5.mp3","0a423bf3.mp3","0a6be9e7.mp3","0a967ca3.mp3","0aad0500.mp3","0ab25741.mp3","0b42da44.mp3","0b44452a.mp3","0bda3a71.mp3","0be50e8c.mp3","0c22d6fa.mp3","0c44c1a2.mp3","0cbc8ba4.mp3","0e9cb8ea.mp3","0ec00b78.mp3","0f33c8fb.mp3","0f7d00a5.mp3","0faeba68.mp3","0fea38fe.mp3","1005a89a.mp3","106ff909.mp3","10a64dc2.mp3","112c69b1.mp3","112db2a1.mp3","1178b5bb.mp3","11f04cb7.mp3","11fd1fb9.mp3","12159a90.mp3","1231a1fc.mp3","125d5724.mp3","1279885d.mp3","127e5c5e.mp3","129c27a5.mp3","12a0cf0f.mp3","12bd8618.mp3","1306b6fd.mp3","1319a374.mp3","134c8fa3.mp3","135c66db.mp3","13769342.mp3","14129489.mp3","14cb1265.mp3","14d0a95f.mp3","14fa5902.mp3","1622ca84.mp3","1650c13b.mp3","1660eb12.mp3","166c4647.mp3","16c6fb32.mp3","16ed2b75.mp3","16eece91.mp3","173afacd.mp3","187f57b3.mp3","189aae66.mp3","18ae6c91.mp3","18dafd48.mp3","18f8cb0e.mp3","190b2f9f.mp3","19536119.mp3","19a82a6b.mp3","1a1c75a9.mp3","1ab97f1f.mp3","1adbc3cf.mp3","1ba3702b.mp3","1baa4ef1.mp3","1c1f7777.mp3","1c71fb69.mp3","1c77424a.mp3","1c8fcff0.mp3","1ce900f6.mp3","1d6f3d84.mp3","1dcdd91d.mp3","1dd751ba.mp3","1ea21f4e.mp3","1ea28e9e.mp3","1eabbee7.mp3","1f581c8b.mp3","1f890e31.mp3","1f9df89b.mp3","1fc4bd63.mp3","1fd04f5f.mp3","20505421.mp3","20792743.mp3","20e74e46.mp3","211c43d0.mp3","2130bb70.mp3","2162ea15.mp3","2341e029.mp3","2386f671.mp3","23a07231.mp3","23a0d95c.mp3","23deca2e.mp3","242ad65a.mp3","244a2150.mp3","2451943b.mp3","2487b08e.mp3","24b4ff78.mp3","24f208e4.mp3","25541877.mp3","25841165.mp3","259c2ca9.mp3","25a2111a.mp3","25f4925a.mp3","263440c0.mp3","26d33d2e.mp3","2723f6c0.mp3","27e17df3.mp3","280d22aa.mp3","280f9474.mp3","286cb346.mp3","286d9aea.mp3","28a1b7b5.mp3","28b49295.mp3","29931627.mp3","29e077a6.mp3","2a002516.mp3","2a4a32b2.mp3","2a4e752a.mp3","2a5e5203.mp3","2a6fcf2d.mp3","2ab0b544.mp3","2b40b7e6.mp3","2b48837a.mp3","2b4cb343.mp3","2be532fc.mp3","2be96d90.mp3","2c2480e4.mp3","2c3656cd.mp3","2cd7dded.mp3","2d194b9c.mp3","2d955c4e.mp3","2e228c21.mp3","2e30ccc2.mp3","2e5979d0.mp3","2e744b25.mp3","2e824c83.mp3","2eb319e0.mp3","2eeae067.mp3","30137576.mp3","30bc2564.mp3","30e617a4.mp3","30ec9dbc.mp3","3184a9af.mp3","31f349c9.mp3","322207da.mp3","32608848.mp3","32611c3f.mp3","329b26a3.mp3","32eb045f.mp3","3306e441.mp3","3313799a.mp3","33257e73.mp3","337482ef.mp3","345e706f.mp3","34d03e9c.mp3","34d9fe18.mp3","34dee4b1.mp3","35035d3d.mp3","35227fed.mp3","356e2da1.mp3","357180ad.mp3","35cd9910.mp3","35de4bcc.mp3","35ff5d05.mp3","3684a602.mp3","369e90ec.mp3","3716d218.mp3","37b497fc.mp3","3813afef.mp3","383a5de8.mp3","38b99ed9.mp3","38ee372e.mp3","39262605.mp3","393a6279.mp3","39baa088.mp3","39e8b4d1.mp3","3a4440a5.mp3","3b0b759b.mp3","3b1787cc.mp3","3bf54e40.mp3","3c2f6d7e.mp3","3c2fb11f.mp3","3c4bba83.mp3","3cb1b80c.mp3","3cca8251.mp3","3eaa09b2.mp3","3ed10ffb.mp3","3ef00197.mp3","3f3c170b.mp3","3fa738e8.mp3","3fb0959d.mp3","3ff89157.mp3","3ffd7d82.mp3","401cbef9.mp3","40b8dd0e.mp3","40fafc34.mp3","41744a38.mp3","42645cf9.mp3","42801d16.mp3","4295b444.mp3","42c141cf.mp3","42c8d387.mp3","42eaffd1.mp3","43e0470e.mp3","44c25dc9.mp3","44e2c112.mp3","44e8512c.mp3","45118a98.mp3","452106e4.mp3","4578deb2.mp3","458b8e8b.mp3","45ca1e3e.mp3","461f17d2.mp3","462298d8.mp3","46957e01.mp3","46c72e58.mp3","47186746.mp3","473c0cb5.mp3","47779193.mp3","47d59e2d.mp3","4894dc2b.mp3","49679b05.mp3","4994d4be.mp3","49b21d03.mp3","49bc73fc.mp3","49d3bbc5.mp3","4a011fc1.mp3","4a1b4288.mp3","4a5c780f.mp3","4a7dc742.mp3","4a9ccc31.mp3","4b04da84.mp3","4b1b2dce.mp3","4b3f4246.mp3","4ba99321.mp3","4bf43753.mp3","4c15e748.mp3","4d28a414.mp3","4d3a96fd.mp3","4d3d7ce9.mp3","4dceacd3.mp3","4e3fd5f8.mp3","4ed1f1d8.mp3","4ed66bed.mp3","4f35dbdc.mp3","4f5943aa.mp3","4f723991.mp3","4f7cb671.mp3","4fb60037.mp3","4fd98241.mp3","5038fcb2.mp3","5080e3a0.mp3","508608f8.mp3","508f7608.mp3","512d6710.mp3","513d6b11.mp3","514ef933.mp3","5198e853.mp3","519df749.mp3","51f3deb0.mp3","52063909.mp3","521d0429.mp3","52248d76.mp3","5225fe0c.mp3","52278d85.mp3","52719e77.mp3","52d3eb37.mp3","52d57f7e.mp3","52df8085.mp3","53d7e52c.mp3","5430a977.mp3","55bf778f.mp3","55ec97d4.mp3","56b83342.mp3","56dfde64.mp3","572021c9.mp3","5745e73c.mp3","5886cb1e.mp3","58a95e4b.mp3","58cb9ad2.mp3","590b538c.mp3","5970fb94.mp3","59bf2753.mp3","59c2cae7.mp3","59e7afc2.mp3","5a1bc62b.mp3","5a413da3.mp3","5a906110.mp3","5aba487c.mp3","5abcf7aa.mp3","5b155444.mp3","5b2455e8.mp3","5b4b1c53.mp3","5b9ca1de.mp3","5bfb6c44.mp3","5cb49d8a.mp3","5cfb6080.mp3","5e197ad0.mp3","5e405233.mp3","5e4b8a09.mp3","5e53e41d.mp3","5f253072.mp3","5f4d2d84.mp3","5f74c494.mp3","5fab696d.mp3","5fb4f4fc.mp3","6019c496.mp3","603dd8e3.mp3","60442894.mp3","604808e3.mp3","606e21a1.mp3","60d7008c.mp3","6106ba4b.mp3","6177fe92.mp3","61999b12.mp3","61a6d509.mp3","6253e7bd.mp3","62906327.mp3","62ea4099.mp3","63480d5e.mp3","63579e8a.mp3","63627b3b.mp3","63d10eb9.mp3","63e50a7e.mp3","64e3eb60.mp3","656933d0.mp3","661c3738.mp3","661dcbcc.mp3","66334770.mp3","66638640.mp3","666478f6.mp3","666b31aa.mp3","66c74168.mp3","66f18772.mp3","66fdf298.mp3","67082583.mp3","672531c6.mp3","672d83a3.mp3","67abbefa.mp3","67c717f1.mp3","680934aa.mp3","6918157d.mp3","695cad79.mp3","69e9a447.mp3","6a1fa3f7.mp3","6a8e6345.mp3","6aa05d06.mp3","6adc104e.mp3","6af0fe62.mp3","6b282368.mp3","6b680afd.mp3","6b83dacf.mp3","6b8e7efb.mp3","6bdebf62.mp3","6be5aa1a.mp3","6cde4435.mp3","6d0fcf10.mp3","6d417fff.mp3","6d70c3d6.mp3","6d7cd9c8.mp3","6e2ee94b.mp3","6f100d83.mp3","6f3c33a3.mp3","6f65abe3.mp3","6f7a7a2d.mp3","6fa8ac4a.mp3","6faa3232.mp3","6fbc736d.mp3","70daee4f.mp3","712faf2a.mp3","71afb574.mp3","71d4d8cc.mp3","71d8ce9e.mp3","720ace29.mp3","72240ec7.mp3","732c1097.mp3","7360b686.mp3","73702d3d.mp3","737fbeb1.mp3","73d2149b.mp3","740f02f0.mp3","7457c751.mp3","74654251.mp3","7498016a.mp3","74b6650e.mp3","75463942.mp3","75967673.mp3","75f9fa5a.mp3","763b7145.mp3","76764e09.mp3","767ffd9e.mp3","77b436ff.mp3","7842238b.mp3","786dd8a0.mp3","787571bf.mp3","79185236.mp3","7958ea0a.mp3","798f84a8.mp3","79927a50.mp3","7a1e3f43.mp3","7b5b0ce7.mp3","7bc8d545.mp3","7c5ea077.mp3","7c5f4626.mp3","7c67feec.mp3","7c68a49b.mp3","7c92120a.mp3","7ca89462.mp3","7cd9c57f.mp3","7d58d7cf.mp3","7e677b6d.mp3","7e69ccd9.mp3","7f583142.mp3","7f5ca2bc.mp3","809e3f91.mp3","81885ad3.mp3","81fcc514.mp3","82355889.mp3","82527ac8.mp3","82d4a303.mp3","82e67dc2.mp3","82ebad3a.mp3","8390bad7.mp3","8408686a.mp3","8433f3fb.mp3","84b0c203.mp3","8512437e.mp3","85e215ad.mp3","86773b5b.mp3","87757b02.mp3","87caeff0.mp3","88446d95.mp3","88454d01.mp3","88511cd2.mp3","886ab586.mp3","889811a7.mp3","88ff57e8.mp3","8936adca.mp3","896a9d7b.mp3","896dd845.mp3","89846b22.mp3","89b0b4cc.mp3","8a94a523.mp3","8ab651a3.mp3","8aeaddd7.mp3","8b0177df.mp3","8b42b1cf.mp3","8b4736f7.mp3","8b4a141c.mp3","8b72a118.mp3","8c81fba0.mp3","8c87e588.mp3","8c8edf78.mp3","8d330eec.mp3","8d460aa5.mp3","8d54c6cc.mp3","8da23416.mp3","8da581aa.mp3","8ddfbfbc.mp3","8de98f2e.mp3","8df6c163.mp3","8ec555ab.mp3","8ec9b040.mp3","8ee9b475.mp3","8f647ad4.mp3","8f929c1e.mp3","8f976823.mp3","8fc809ea.mp3","90493b1a.mp3","90fcc339.mp3","920a38dc.mp3","9214a940.mp3","925977f4.mp3","92ab5632.mp3","92d333bc.mp3","92d93782.mp3","92ec9d08.mp3","92f1f329.mp3","932a0ca4.mp3","933f531f.mp3","947079d9.mp3","94c16c0f.mp3","94c69566.mp3","94d45542.mp3","94e4e309.mp3","94f21573.mp3","951902d4.mp3","95281506.mp3","953e947e.mp3","95fe93bd.mp3","962530d2.mp3","96359854.mp3","9744aebe.mp3","97537db5.mp3","97830932.mp3","97b3d306.mp3","97b443bd.mp3","989a61f6.mp3","98a67e10.mp3","99a213ea.mp3","99e4dd3a.mp3","99f40ab1.mp3","9a088014.mp3","9a0f2256.mp3","9a3120d5.mp3","9a9b7821.mp3","9ad1bb62.mp3","9afe0bd7.mp3","9b1c1a3f.mp3","9bace39d.mp3","9bd8764b.mp3","9bda9d39.mp3","9bf64102.mp3","9c15ac38.mp3","9c3dd718.mp3","9c4429b5.mp3","9cbd40fa.mp3","9cc8025d.mp3","9d26a72b.mp3","9d33b673.mp3","9d6e640e.mp3","9d86572d.mp3","9d932d94.mp3","9e6e47b9.mp3","9eddbf72.mp3","9ee485e2.mp3","9ee90655.mp3","9f34730a.mp3","9f507919.mp3","9fabb356.mp3","a0262210.mp3","a09077a3.mp3","a0e583f2.mp3","a10d3f41.mp3","a11438ee.mp3","a1e5de1d.mp3","a24730c9.mp3","a2a4f26f.mp3","a381746f.mp3","a3b97746.mp3","a43111dc.mp3","a47f8f61.mp3","a4923d8f.mp3","a4ee076f.mp3","a58a74a9.mp3","a5af70a3.mp3","a5cb7c68.mp3","a5d947fc.mp3","a6e91c95.mp3","a700670c.mp3","a712f301.mp3","a736528f.mp3","a765badd.mp3","a766bb2a.mp3","a78bf001.mp3","a7967fa0.mp3","a814e564.mp3","a909678b.mp3","a938b8de.mp3","a9658a63.mp3","a96fc6c9.mp3","a9872019.mp3","a9b94649.mp3","a9c94384.mp3","a9dea040.mp3","aa26cfcc.mp3","aa51dadc.mp3","aa590989.mp3","aa5c1641.mp3","aa62e8bc.mp3","aa6ee33f.mp3","aaeb95bf.mp3","abbcc876.mp3","ac2de95c.mp3","ac440f66.mp3","ac54fe77.mp3","acd66391.mp3","ad4be680.mp3","ad6e3692.mp3","adbcc5ee.mp3","addf1e8f.mp3","ae934faa.mp3","aebf10a8.mp3","af5d81ff.mp3","af64ef34.mp3","af83803a.mp3","afeae8e9.mp3","affea56f.mp3","b0741550.mp3","b0b4d0a4.mp3","b148de15.mp3","b1b05a01.mp3","b23b76c2.mp3","b27fcf53.mp3","b2b70ea3.mp3","b2de64bf.mp3","b321ad6b.mp3","b358ce45.mp3","b37ed7a5.mp3","b45fa81a.mp3","b4816015.mp3","b48b4f84.mp3","b4b61246.mp3","b4bbef8d.mp3","b51c3109.mp3","b54f0cba.mp3","b576858c.mp3","b59104dc.mp3","b5a63c47.mp3","b5f82e71.mp3","b6646979.mp3","b6937860.mp3","b71f4b13.mp3","b71f9b12.mp3","b7362f81.mp3","b75b8129.mp3","b78b2bed.mp3","b7c644b5.mp3","b7e13729.mp3","b83d6279.mp3","b8deabb3.mp3","b8e70c1d.mp3","b9780647.mp3","b994c98f.mp3","b9e0ad24.mp3","b9e4433a.mp3","b9fcadf5.mp3","ba69b774.mp3","bad99c69.mp3","badf029a.mp3","bb0aeb8a.mp3","bb0e87a5.mp3","bb4ecf1c.mp3","bb525aeb.mp3","bb5a6d70.mp3","bbb68575.mp3","bbbfc654.mp3","bbf098b7.mp3","bc0f89af.mp3","bc687265.mp3","bcf819ee.mp3","bd7bba09.mp3","bd965d2d.mp3","be0f2f61.mp3","be35d2b9.mp3","be3ed2c6.mp3","be5cdbf3.mp3","be9f29db.mp3","bee28fdc.mp3","befbd8a4.mp3","bf087fef.mp3","bf0f151d.mp3","bfac40c8.mp3","c0700bb2.mp3","c0f09d0c.mp3","c1948a38.mp3","c19ea3f2.mp3","c1c66c7b.mp3","c29c376b.mp3","c2e43fa8.mp3","c3a58316.mp3","c402ad9c.mp3","c47c4179.mp3","c4887295.mp3","c4fd2a79.mp3","c53c37f8.mp3","c5c76498.mp3","c5e3ec9e.mp3","c63b1e20.mp3","c72aab64.mp3","c7367490.mp3","c7556492.mp3","c781ea2e.mp3","c78541bb.mp3","c8201c74.mp3","c84b99e2.mp3","c84f6ccc.mp3","c8877079.mp3","c8f728fa.mp3","c9601200.mp3","ca0c5c52.mp3","ca68bace.mp3","ca9c2c11.mp3","ca9f7167.mp3","cb162a06.mp3","cb22e2a1.mp3","cb79accb.mp3","cb872ef5.mp3","cbdff8c0.mp3","cc9d3866.mp3","ccb78761.mp3","cced7830.mp3","cd114d5d.mp3","cd3c2c47.mp3","cdc8f4a8.mp3","cded1a85.mp3","cf3da547.mp3","cf5c1f9b.mp3","cf903bba.mp3","cfb05ae8.mp3","cfb3ff6a.mp3","cfc2ec87.mp3","d056b2a7.mp3","d05ea236.mp3","d0c275b3.mp3","d147edb2.mp3","d21e8a56.mp3","d27e27b5.mp3","d2b92b56.mp3","d2cc9629.mp3","d3e1f0db.mp3","d430ff58.mp3","d439def4.mp3","d4499613.mp3","d46ad4e0.mp3","d4a9fc36.mp3","d4dc5ef6.mp3","d54fb82c.mp3","d55618dc.mp3","d5f74eb5.mp3","d67295af.mp3","d6819a41.mp3","d698ea0d.mp3","d767d9d8.mp3","d77c4a20.mp3","d8655338.mp3","d86d124e.mp3","d88611da.mp3","d8be5f89.mp3","d95d6669.mp3","d95d7eb4.mp3","d99ba82a.mp3","da0cb582.mp3","da8fd285.mp3","db0b50ce.mp3","db6c9857.mp3","db897826.mp3","dba4f4f8.mp3","dbaaff56.mp3","dbcf7639.mp3","dbd6057b.mp3","dc2a017a.mp3","dc2a0c43.mp3","dd3e8af6.mp3","ddd200a5.mp3","ddddfab7.mp3","de001f59.mp3","de692ce2.mp3","de6c140e.mp3","de851e7e.mp3","de8cccc6.mp3","de9f3f6d.mp3","dedc5c03.mp3","df215f91.mp3","df26fb4e.mp3","df4f9d24.mp3","df6360d0.mp3","df7ab2d6.mp3","df96d45a.mp3","dfa2efb1.mp3","dfb8331b.mp3","e14e7347.mp3","e1cf7856.mp3","e234733b.mp3","e27ce99a.mp3","e338cffc.mp3","e3b7f297.mp3","e3e1c991.mp3","e40ddc70.mp3","e4454ecb.mp3","e46b4575.mp3","e48027e9.mp3","e499163f.mp3","e4ffaaa6.mp3","e52b80e0.mp3","e548412c.mp3","e5aeba0a.mp3","e5d1f60b.mp3","e712834c.mp3","e712e046.mp3","e79b6bfe.mp3","e7c90a29.mp3","e83274fc.mp3","e85c3338.mp3","e9464899.mp3","e94aebc3.mp3","e98196e5.mp3","e9c7abe9.mp3","e9cc6c24.mp3","e9fb434b.mp3","ea34d230.mp3","ea713d58.mp3","eab80610.mp3","eabd3d97.mp3","eae6b243.mp3","eb0cbd62.mp3","ec005a39.mp3","ec3a2ab5.mp3","ecce6ab4.mp3","ed3e1f32.mp3","ed91fc1e.mp3","ed953946.mp3","ee7a3c2c.mp3","ef65235f.mp3","ef92fe2b.mp3","eff9b4a7.mp3","f000dd79.mp3","f04ef01d.mp3","f06ca0bf.mp3","f07405ed.mp3","f088d839.mp3","f1fe592e.mp3","f2dc9823.mp3","f2e5482f.mp3","f3347889.mp3","f334b3a1.mp3","f346ef0d.mp3","f3a53497.mp3","f40c4642.mp3","f4a53536.mp3","f4b7ef1f.mp3","f4de62f6.mp3","f4dfb8b8.mp3","f56719fb.mp3","f56fa7be.mp3","f5c5f773.mp3","f63a6988.mp3","f649031a.mp3","f660124a.mp3","f68ce68e.mp3","f6a807a3.mp3","f6c75a7c.mp3","f7050084.mp3","f74c1644.mp3","f79f39aa.mp3","f7ac6052.mp3","f7bf775c.mp3","f7faaee1.mp3","f85a0760.mp3","f87df46d.mp3","f8884f2b.mp3","f891eb0c.mp3","f9c53a55.mp3","fa4900a7.mp3","fa4d7dda.mp3","fab64182.mp3","fad2384e.mp3","fad96ccf.mp3","faf15288.mp3","fb1b7894.mp3","fb41a11a.mp3","fb459510.mp3","fb78a5de.mp3","fc5eaa29.mp3","fcd6c8bd.mp3","fd628b81.mp3","fdaa7b45.mp3","fe134316.mp3","fea2f2af.mp3","fee13031.mp3","fee741ad.mp3","ff0700b1.mp3","ff32708b.mp3","ff37c82d.mp3","ffab347b.mp3"], "info": {"female": {
  "type": "ai",
  "provider": "Kokoro, mã nguồn mở Apache 2.0",
  "voice": "af_heart:1",
  "label": "Heart"
}, "male": {
  "type": "ai",
  "provider": "Kokoro, mã nguồn mở Apache 2.0",
  "voice": "am_michael:1",
  "label": "Michael"
}}}
};
