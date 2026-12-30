window.EduExam = window.EduExam || {};

/**
 * Ngân hàng câu hỏi mẫu cho 7 môn bổ sung CT GDPT 2018 (SGK KNTT 6–9)
 * (Tự động gộp cùng DEFAULT_QUESTIONS của môn Tin học, gắn trường subjectId)
 */
window.EduExam.EXTRA_SUBJECT_QUESTIONS = [
  // ===================== TOÁN HỌC =====================
  {
    id: "Q-TOAN6-01", subjectId: "toan", grade: 6, lessonId: "TOAN6-B1", yccdCode: "TOAN6.SH.01", type: "mcq", level: "biet", status: "approved",
    content: "Tập hợp M các số tự nhiên nhỏ hơn 5 được viết theo cách liệt kê là:",
    options: ["M = {0; 1; 2; 3; 4}", "M = {1; 2; 3; 4; 5}", "M = {0; 1; 2; 3; 4; 5}", "M = {1; 2; 3; 4}"],
    answer: 0, explanation: "Số tự nhiên nhỏ hơn 5 gồm 0, 1, 2, 3, 4."
  },
  {
    id: "Q-TOAN6-02", subjectId: "toan", grade: 6, lessonId: "TOAN6-B2", yccdCode: "TOAN6.SH.02", type: "mcq", level: "biet", status: "approved",
    content: "Số nào sau đây là số nguyên tố?",
    options: ["9", "15", "17", "21"],
    answer: 2, explanation: "17 chỉ có hai ước là 1 và chính nó."
  },
  {
    id: "Q-TOAN6-03", subjectId: "toan", grade: 6, lessonId: "TOAN6-B3", yccdCode: "TOAN6.SH.03", type: "short", level: "hieu", status: "approved",
    content: "Tính giá trị biểu thức: (-15) + 27 - (-8).",
    answerText: "20", unit: "", explanation: "-15 + 27 + 8 = 20."
  },
  {
    id: "Q-TOAN6-04", subjectId: "toan", grade: 6, lessonId: "TOAN6-B4", yccdCode: "TOAN6.HH.01", type: "tf", level: "hieu", status: "approved",
    content: "Một sân trường hình chữ nhật có chiều dài 30 m và chiều rộng 20 m. Xét các nhận định sau:",
    statements: [
      { text: "Chu vi của sân trường là 100 m.", correct: true },
      { text: "Diện tích sân trường là 600 m².", correct: true },
      { text: "Hình chữ nhật chỉ có duy nhất 1 trục đối xứng.", correct: false },
      { text: "Nếu lát kín sân bằng gạch vuông cạnh 50 cm (0,5 m) thì cần 2400 viên gạch.", correct: true }
    ],
    explanation: "Hình chữ nhật có 2 trục đối xứng; diện tích 1 viên gạch là 0,25 m² → 600 / 0,25 = 2400 viên."
  },
  {
    id: "Q-TOAN6-05", subjectId: "toan", grade: 6, lessonId: "TOAN6-B2", yccdCode: "TOAN6.SH.02", type: "essay", level: "vandung", status: "approved",
    content: "Đội tình nguyện của trường THCS có 24 học sinh nam và 36 học sinh nữ. Cô tổng phụ trách muốn chia đều số nam và số nữ vào các tổ sao cho số tổ là nhiều nhất có thể. Hỏi chia được nhiều nhất bao nhiêu tổ? Khi đó mỗi tổ có bao nhiêu nam, bao nhiêu nữ?",
    rubric: "- Gọi số tổ nhiều nhất là a → a = ƯCLN(24, 36) (0.5đ).\n- Phân tích: 24 = 2³.3; 36 = 2².3² → ƯCLN(24,36) = 12 (tổ) (0.5đ).\n- Kết luận: Mỗi tổ có 24:12 = 2 nam và 36:12 = 3 nữ (0.5đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q-TOAN7-01", subjectId: "toan", grade: 7, lessonId: "TOAN7-B1", yccdCode: "TOAN7.SH.01", type: "mcq", level: "biet", status: "approved",
    content: "Số đối của số hữu tỉ -3/5 là:",
    options: ["3/5", "-5/3", "5/3", "-3/5"],
    answer: 0, explanation: "Số đối của -3/5 là 3/5."
  },
  {
    id: "Q-TOAN7-02", subjectId: "toan", grade: 7, lessonId: "TOAN7-B2", yccdCode: "TOAN7.SH.02", type: "short", level: "biet", status: "approved",
    content: "Căn bậc hai số học của 81 bằng bao nhiêu?",
    answerText: "9", unit: "", explanation: "9² = 81 và 9 > 0."
  },
  {
    id: "Q-TOAN7-03", subjectId: "toan", grade: 7, lessonId: "TOAN7-B4", yccdCode: "TOAN7.HH.02", type: "essay", level: "vandung", status: "approved",
    content: "Cho tam giác ABC cân tại A, gọi M là trung điểm của cạnh BC.\na) Chứng minh ΔABM = ΔACM.\nb) Chứng minh AM ⊥ BC.",
    rubric: "a) Xét ΔABM và ΔACM có AB=AC (gt), MB=MC (gt), AM chung → ΔABM = ΔACM (c.c.c) (0.9đ).\nb) Suy ra góc AMB = góc AMC, mà hai góc kề bù (tổng 180°) nên mỗi góc bằng 90° → AM ⊥ BC (0.6đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q-TOAN8-01", subjectId: "toan", grade: 8, lessonId: "TOAN8-B2", yccdCode: "TOAN8.DS.02", type: "mcq", level: "biet", status: "approved",
    content: "Khai triển hằng đẳng thức (x - 3)² ta được kết quả là:",
    options: ["x² - 9", "x² - 6x + 9", "x² + 6x + 9", "x² - 3x + 9"],
    answer: 1, explanation: "(A - B)² = A² - 2AB + B² = x² - 6x + 9."
  },
  {
    id: "Q-TOAN8-02", subjectId: "toan", grade: 8, lessonId: "TOAN8-B4", yccdCode: "TOAN8.HH.02", type: "short", level: "hieu", status: "approved",
    content: "Cho tam giác ABC có M, N lần lượt là trung điểm của AB và AC. Biết độ dài cạnh BC = 14 cm, hỏi độ dài đường trung bình MN bằng bao nhiêu cm?",
    answerText: "7", unit: "cm", explanation: "Đường trung bình tam giác bằng nửa cạnh đáy: MN = BC/2 = 7 cm."
  },
  {
    id: "Q-TOAN8-03", subjectId: "toan", grade: 8, lessonId: "TOAN8-B2", yccdCode: "TOAN8.DS.02", type: "tf", level: "hieu", status: "approved",
    content: "Cho đa thức P(x) = x² - 4x + 4 và Q(x) = x² - 9. Xét các khẳng định sau:",
    statements: [
      { text: "Phân tích P(x) thành nhân tử ta được (x - 2)².", correct: true },
      { text: "Phân tích Q(x) thành nhân tử ta được (x - 3)(x + 3).", correct: true },
      { text: "Giá trị của P(2) bằng 4.", correct: false },
      { text: "Với mọi số thực x, giá trị của P(x) luôn lớn hơn hoặc bằng 0.", correct: true }
    ],
    explanation: "P(2) = (2 - 2)² = 0."
  },
  {
    id: "Q-TOAN8-04", subjectId: "toan", grade: 8, lessonId: "TOAN8-B4", yccdCode: "TOAN8.HH.02", type: "essay", level: "vandung", status: "approved",
    content: "Để đo chiều cao của một cột cờ trong sân trường mà không cần trèo lên, các bạn học sinh lớp 8 cắm một cọc thẳng đứng cao 1,5 m xuống đất. Tại cùng một thời điểm có ánh nắng, bóng của cọc dài 2 m và bóng của cột cờ dài 12 m. Hãy vận dụng kiến thức tam giác đồng dạng / định lí Thalès để tính chiều cao của cột cờ.",
    rubric: "- Mô hình hoá hai tam giác vuông đồng dạng do tia sáng Mặt Trời song song (0.5đ).\n- Lập tỉ lệ thức: h / 1,5 = 12 / 2 (0.5đ).\n- Tính đúng h = 9 (m) và kết luận (0.5đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q-TOAN9-01", subjectId: "toan", grade: 9, lessonId: "TOAN9-B1", yccdCode: "TOAN9.DS.01", type: "mcq", level: "biet", status: "approved",
    content: "Cặp số (x; y) nào sau đây là nghiệm của phương trình bậc nhất hai ẩn 2x + y = 5?",
    options: ["(1; 2)", "(2; 1)", "(0; 3)", "(3; 1)"],
    answer: 1, explanation: "Thay x = 2, y = 1: 2(2) + 1 = 5."
  },
  {
    id: "Q-TOAN9-02", subjectId: "toan", grade: 9, lessonId: "TOAN9-B3", yccdCode: "TOAN9.HH.01", type: "short", level: "hieu", status: "approved",
    content: "Cho tam giác ABC vuông tại A có AB = 6 cm, AC = 8 cm, BC = 10 cm. Giá trị của sin C bằng bao nhiêu (viết dưới dạng số thập phân)?",
    answerText: "0.6", unit: "", explanation: "sin C = đối / huyền = AB / BC = 6 / 10 = 0.6."
  },
  {
    id: "Q-TOAN9-03", subjectId: "toan", grade: 9, lessonId: "TOAN9-B1", yccdCode: "TOAN9.DS.01", type: "essay", level: "vandung", status: "approved",
    content: "Một cửa hàng đặc sản tại Buôn Ma Thuột bán hai loại hộp quà cà phê: loại I giá 150 nghìn đồng/hộp, loại II giá 100 nghìn đồng/hộp. Trong một ngày, cửa hàng bán được tổng cộng 30 hộp quà và thu về 3.800 nghìn đồng. Hỏi cửa hàng đã bán được bao nhiêu hộp quà mỗi loại?",
    rubric: "- Gọi x, y (x, y ∈ N*) là số hộp loại I và loại II (0.25đ).\n- Lập hệ: x + y = 30 và 150x + 100y = 3800 (0.5đ).\n- Giải đúng x = 16, y = 14 và đối chiếu điều kiện, kết luận (0.75đ).",
    suggestedScore: 1.5
  },

  // ===================== NGỮ VĂN (CHUẨN CV 3175 – NGỮ LIỆU NGOÀI SGK) =====================
  {
    id: "Q-NV6-01", subjectId: "nguvan", grade: 6, lessonId: "NV6-B1", yccdCode: "NV6.DH.01", type: "essay", level: "biet", status: "approved",
    content: "PHẦN ĐỌC HIỂU (Ngữ liệu ngoài SGK):\nĐọc đoạn thơ sau:\n\"Quê hương là chùm khế ngọt / Cho con trèo hái mỗi ngày / Quê hương là đường đi học / Con về rợp bướm vàng bay...\" (Đỗ Trung Quân).\na) Xác định thể thơ và chỉ ra 01 biện pháp tu từ nổi bật trong đoạn thơ trên.\nb) Theo tác giả, quê hương gắn liền với những hình ảnh gần gũi nào?",
    rubric: "a) Thể thơ: sáu chữ (0.5đ); Biện pháp tu từ: So sánh ('Quê hương là chùm khế ngọt', 'là đường đi học') hoặc Điệp ngữ ('Quê hương là') (0.5đ).\nb) Hình ảnh: chùm khế ngọt, con đường đi học rợp bướm vàng bay (0.5đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q-NV6-02", subjectId: "nguvan", grade: 6, lessonId: "NV6-B1", yccdCode: "NV6.DH.01", type: "essay", level: "hieu", status: "approved",
    content: "Từ đoạn thơ ở câu Đọc hiểu, em hãy phân tích tác dụng của biện pháp tu từ so sánh/điệp ngữ trong việc thể hiện tình cảm của tác giả đối với quê hương và nêu 02 việc làm thiết thực của em để thể hiện tình yêu quê hương.",
    rubric: "- Tác dụng tu từ: làm tăng sức gợi hình, gợi cảm, tạo nhịp điệu tha thiết; cụ thể hoá khái niệm quê hương thành những kỉ niệm tuổi thơ ngọt ngào, bình dị (1.5đ).\n- Nêu 2 việc làm thiết thực (giữ gìn môi trường xanh sạch, học tốt, tự hào văn hoá địa phương...) (1.0đ).",
    suggestedScore: 2.5
  },
  {
    id: "Q-NV6-03", subjectId: "nguvan", grade: 6, lessonId: "NV6-B3", yccdCode: "NV6.VI.01", type: "essay", level: "vandung", status: "approved",
    content: "PHẦN VIẾT (6,0 điểm): Hãy viết một bài văn (khoảng 400 chữ) kể lại một trải nghiệm đáng nhớ của em cùng gia đình hoặc bạn bè (ví dụ: một chuyến tham quan, một lần giúp đỡ người khác, hoặc một kỉ niệm tuổi thơ khiến em trưởng thành hơn).",
    rubric: "- Đảm bảo cấu trúc bài văn tự sự 3 phần, ngôi kể thứ nhất 'tôi/em' (1.0đ).\n- Diễn biến sự việc chân thực, có cao trào, kết hợp miêu tả và biểu cảm (3.5đ).\n- Rút ra bài học/ý nghĩa sâu sắc từ trải nghiệm (0.75đ).\n- Chính tả, ngữ pháp, diễn đạt sáng tạo (0.75đ).",
    suggestedScore: 6.0
  },
  {
    id: "Q-NV9-01", subjectId: "nguvan", grade: 9, lessonId: "NV9-B1", yccdCode: "NV9.DH.01", type: "essay", level: "biet", status: "approved",
    content: "PHẦN ĐỌC HIỂU (Ngữ liệu ngoài SGK):\nĐọc văn bản ngắn về 'Sức mạnh của sự kiên trì trước thử thách trong kỉ nguyên số':\n\"Không ai sinh ra đã có sẵn đôi cánh vững chãi. Giống như mầm cà phê giữa đất đỏ bazan mùa khô Tây Nguyên, phải bám rễ thật sâu qua nắng gió mới có thể trổ hoa trắng muốt vào mùa xuân. Thất bại không phải dấu chấm hết, mà là dữ liệu quý giá để người trẻ điều chỉnh hướng đi của chính mình.\"\n1. Xác định phương thức biểu đạt chính và 01 phép so sánh trong đoạn trích.\n2. Chỉ ra ý nghĩa của hình ảnh 'mầm cà phê bám rễ thật sâu qua nắng gió'.",
    rubric: "1. PTBĐ chính: Nghị luận (0.5đ); Phép so sánh: quá trình trưởng thành của con người như 'mầm cà phê giữa đất đỏ bazan...' (0.5đ).\n2. Biểu tượng cho sự bền bỉ, tích luỹ nội lực vượt qua nghịch cảnh để đạt thành quả xứng đáng (1.0đ).",
    suggestedScore: 2.0
  },
  {
    id: "Q-NV9-02", subjectId: "nguvan", grade: 9, lessonId: "NV9-B1", yccdCode: "NV9.DH.01", type: "essay", level: "hieu", status: "approved",
    content: "Em có đồng tình với quan điểm: 'Thất bại không phải dấu chấm hết, mà là dữ liệu quý giá để người trẻ điều chỉnh hướng đi của chính mình' không? Trình bày lí giải trong khoảng 5–7 dòng.",
    rubric: "- Nêu rõ quan điểm (Đồng tình) (0.5đ).\n- Lí giải thuyết phục: thất bại giúp nhận diện điểm yếu, tích luỹ kinh nghiệm thực tiễn, rèn bản lĩnh thích ứng (1.5đ).",
    suggestedScore: 2.0
  },
  {
    id: "Q-NV9-03", subjectId: "nguvan", grade: 9, lessonId: "NV9-B3", yccdCode: "NV9.VI.01", type: "essay", level: "vandung", status: "approved",
    content: "PHẦN VIẾT (6,0 điểm – Chuẩn định hướng tuyển sinh lớp 10 Đắk Lắk):\nViết bài văn nghị luận xã hội (khoảng 500 chữ) trình bày suy nghĩ của em về vấn đề: 'Làm thế nào để học sinh THCS cân bằng giữa việc sử dụng mạng xã hội và rèn luyện bản thân ngoài đời thực?'.",
    rubric: "- Mở bài nêu đúng vấn đề thực tiễn (0.5đ).\n- Giải thích & Phân tích thực trạng, tác động hai chiều của mạng xã hội (1.5đ).\n- Đề xuất hệ thống giải pháp cụ thể, khả thi cho học sinh THCS (quản lí thời gian, chọn lọc nội dung học tập, tăng tương tác gia đình – thể thao) (2.5đ).\n- Phản biện, liên hệ bản thân và diễn đạt mạch lạc, giàu sức thuyết phục (1.5đ).",
    suggestedScore: 6.0
  },

  // ===================== KHOA HỌC TỰ NHIÊN (TÍCH HỢP LÍ – HOÁ – SINH) =====================
  {
    id: "Q-KHTN6-01", subjectId: "khtn", grade: 6, lessonId: "KHTN6-B1", yccdCode: "KHTN6.VL.01", type: "mcq", level: "biet", status: "approved",
    content: "[Vật lí] Đơn vị đo độ dài hợp pháp trong hệ đo lường SI ở nước ta là gì?",
    options: ["Mét (m)", "Kilôgam (kg)", "Giây (s)", "Độ C (°C)"],
    answer: 0, explanation: "Đơn vị đo chiều dài cơ bản là mét (m)."
  },
  {
    id: "Q-KHTN6-02", subjectId: "khtn", grade: 6, lessonId: "KHTN6-B2", yccdCode: "KHTN6.HH.01", type: "mcq", level: "biet", status: "approved",
    content: "[Hoá học] Trong không khí sạch, khí Oxygen chiếm khoảng bao nhiêu phần trăm theo thể tích?",
    options: ["78%", "21%", "1%", "50%"],
    answer: 1, explanation: "Không khí gồm khoảng 78% Nitrogen, 21% Oxygen và 1% khí khác."
  },
  {
    id: "Q-KHTN6-03", subjectId: "khtn", grade: 6, lessonId: "KHTN6-B3", yccdCode: "KHTN6.SH.01", type: "tf", level: "hieu", status: "approved",
    content: "[Sinh học] Quan sát tế bào thực vật và tế bào động vật dưới kính hiển vi quang học. Xét các nhận định sau:",
    statements: [
      { text: "Cả tế bào thực vật và tế bào động vật đều có màng tế bào, tế bào chất và nhân.", correct: true },
      { text: "Tế bào động vật có lục lạp giúp tự quang hợp tạo chất hữu cơ.", correct: false },
      { text: "Thành tế bào cellulose giúp tế bào thực vật có hình dạng ổn định.", correct: true },
      { text: "Tế bào là đơn vị cấu trúc và chức năng cơ bản của mọi cơ thể sống.", correct: true }
    ],
    explanation: "Chỉ tế bào thực vật mới có lục lạp và thành tế bào."
  },
  {
    id: "Q-KHTN8-01", subjectId: "khtn", grade: 8, lessonId: "KHTN8-B1", yccdCode: "KHTN8.HH.01", type: "mcq", level: "biet", status: "approved",
    content: "[Hoá học] Dung dịch có giá trị pH < 7 mang môi trường nào và làm giấy quỳ tím chuyển sang màu gì?",
    options: ["Môi trường acid – chuyển màu đỏ", "Môi trường base – chuyển màu xanh", "Môi trường trung tính – không đổi màu", "Môi trường muối – chuyển màu vàng"],
    answer: 0, explanation: "pH < 7 là môi trường acid, làm quỳ tím hoá đỏ."
  },
  {
    id: "Q-KHTN8-02", subjectId: "khtn", grade: 8, lessonId: "KHTN8-B1", yccdCode: "KHTN8.HH.01", type: "short", level: "hieu", status: "approved",
    content: "[Hoá học] Đốt cháy hoàn toàn 4,8 gam Magnesium (Mg) trong khí Oxygen (O₂) thu được 8,0 gam Magnesium oxide (MgO). Theo định luật bảo toàn khối lượng, khối lượng khí O₂ đã tham gia phản ứng là bao nhiêu gam?",
    answerText: "3.2", unit: "gam", explanation: "m(O₂) = m(MgO) - m(Mg) = 8,0 - 4,8 = 3,2 gam."
  },
  {
    id: "Q-KHTN8-03", subjectId: "khtn", grade: 8, lessonId: "KHTN8-B1", yccdCode: "KHTN8.HH.01", type: "essay", level: "vandung", status: "approved",
    content: "[Hoá học – Thực tiễn Đắk Lắk] Đất trồng cà phê ở nhiều vùng tại Tây Nguyên sau nhiều năm canh tác thường bị chua (độ pH thấp khoảng 4,5). Bà con nông dân thường bón vôi bột (chứa CaO hoặc Ca(OH)₂) để cải tạo đất. Hãy giải thích cơ sở hoá học của việc làm trên và viết phương trình phản ứng trung hoà minh hoạ giữa Ca(OH)₂ với acid HCl.",
    rubric: "- Giải thích: Đất chua chứa nhiều acid (pH < 7), vôi bột mang tính base nên phản ứng trung hoà bớt acid giúp nâng độ pH đất về mức phù hợp cho cây cà phê (0.75đ).\n- Viết & cân bằng đúng PTHH: Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O (0.75đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q-KHTN9-01", subjectId: "khtn", grade: 9, lessonId: "KHTN9-B1", yccdCode: "KHTN9.VL.01", type: "short", level: "hieu", status: "approved",
    content: "[Vật lí] Đặt hiệu điện thế U = 12 V vào hai đầu một điện trở R = 6 Ω. Theo định luật Ohm, cường độ dòng điện chạy qua điện trở bằng bao nhiêu Ampe (A)?",
    answerText: "2", unit: "A", explanation: "I = U / R = 12 / 6 = 2 A."
  },

  // ===================== LỊCH SỬ VÀ ĐỊA LÍ (CV 1853 SỞ ĐẮK LẮK – 50% SỬ / 50% ĐỊA) =====================
  {
    id: "Q-SD8-01", subjectId: "sudia", grade: 8, lessonId: "SD8-LS1", yccdCode: "SD8.LS.01", type: "mcq", level: "biet", status: "approved",
    content: "[Lịch sử] Chiến thắng vang dội đánh tan 29 vạn quân Thanh xâm lược vào mùa Xuân năm Kỷ Dậu (1789) gắn liền với tên tuổi vị anh hùng dân tộc nào?",
    options: ["Ngô Quyền", "Trần Hưng Đạo", "Quang Trung – Nguyễn Huệ", "Lê Lợi"],
    answer: 2, explanation: "Vua Quang Trung lãnh đạo chiến thắng Ngọc Hồi – Đống Đa (1789)."
  },
  {
    id: "Q-SD8-02", subjectId: "sudia", grade: 8, lessonId: "SD8-DL1", yccdCode: "SD8.DL.01", type: "mcq", level: "biet", status: "approved",
    content: "[Địa lí] Loại đất màu mỡ chiếm diện tích lớn nhất trên các cao nguyên Tây Nguyên (trong đó có Đắk Lắk), rất thích hợp trồng cây công nghiệp lâu năm là loại đất nào?",
    options: ["Đất phù sa ven biển", "Đất đỏ badan (feralit trên đá badan)", "Đất mặn", "Đất phèn"],
    answer: 1, explanation: "Đất đỏ badan tơi xốp, giàu dinh dưỡng đặc trưng của Tây Nguyên."
  },
  {
    id: "Q-SD8-03", subjectId: "sudia", grade: 8, lessonId: "SD8-DL1", yccdCode: "SD8.DL.01", type: "tf", level: "hieu", status: "approved",
    content: "[Địa lí] Xét các nhận định sau về đặc điểm tự nhiên Việt Nam và vùng Tây Nguyên:",
    statements: [
      { text: "Đồi núi chiếm khoảng 3/4 diện tích phần đất liền Việt Nam, nhưng chủ yếu là đồi núi thấp.", correct: true },
      { text: "Khí hậu Tây Nguyên có hai mùa rõ rệt: mùa mưa và mùa khô.", correct: true },
      { text: "Tỉnh Đắk Lắk nằm ở vùng đồng bằng ven biển Bắc Bộ.", correct: false },
      { text: "Cao nguyên Đắk Lắk bằng phẳng và rộng lớn tạo điều kiện thuận lợi quy hoạch vùng chuyên canh cà phê, hồ tiêu.", correct: true }
    ],
    explanation: "Đắk Lắk nằm ở trung tâm vùng Tây Nguyên."
  },
  {
    id: "Q-SD8-04", subjectId: "sudia", grade: 8, lessonId: "SD8-LS1", yccdCode: "SD8.LS.01", type: "essay", level: "vandung", status: "approved",
    content: "[Lịch sử] Trình bày ý nghĩa lịch sử của phong trào Tây Sơn (cuối thế kỉ XVIII) trong sự nghiệp thống nhất đất nước và bảo vệ độc lập dân tộc.",
    rubric: "- Lật đổ các tập đoàn phong kiến cát cứ Trịnh – Nguyễn, xoá bỏ ranh giới sông Gianh chia cắt đất nước hơn 200 năm (0.75đ).\n- Đánh tan quân Xiêm (1785) và quân Thanh (1789), bảo vệ vững chắc nền độc lập dân tộc (0.75đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q-SD9-01", subjectId: "sudia", grade: 9, lessonId: "SD9-LS2", yccdCode: "SD9.LS.02", type: "short", level: "biet", status: "approved",
    content: "[Lịch sử] Trận đánh then chốt mở màn Chiến dịch Tây Nguyên và Tổng tiến công nổi dậy mùa Xuân năm 1975 diễn ra tại thị xã Buôn Ma Thuột vào ngày 10 tháng 3 năm nào?",
    answerText: "1975", unit: "", explanation: "Ngày 10/3/1975, Chiến thắng Buôn Ma Thuột mở màn giải phóng Tây Nguyên và miền Nam."
  },
  {
    id: "Q-SD9-02", subjectId: "sudia", grade: 9, lessonId: "SD9-DL2", yccdCode: "SD9.DL.02", type: "essay", level: "vandung", status: "approved",
    content: "[Địa lí – Đắk Lắk] Phân tích những thế mạnh tự nhiên nổi bật để tỉnh Đắk Lắk nói riêng và vùng Tây Nguyên nói chung trở thành vùng trọng điểm sản xuất cà phê hàng đầu cả nước. Nêu 2 giải pháp giúp phát triển cà phê bền vững trước tác động của biến đổi khí hậu.",
    rubric: "- Thế mạnh: đất đỏ badan màu mỡ diện tích lớn, khí hậu cận xích đạo có mùa khô thuận lợi phơi sấy/thu hoạch, độ cao cao nguyên phù hợp cây cà phê Robusta (0.9đ).\n- Giải pháp bền vững: tưới tiết kiệm nước (tưới nhỏ giọt/IoT), trồng xen che bóng bảo vệ rừng và chế biến sâu nâng cao giá trị thương hiệu Cà phê Buôn Ma Thuột (0.6đ).",
    suggestedScore: 1.5
  },

  // ===================== TIẾNG ANH (GLOBAL SUCCESS) =====================
  {
    id: "Q-TA6-01", subjectId: "tienganh", grade: 6, lessonId: "TA6-U13", yccdCode: "TA6.HK1.01", type: "mcq", level: "biet", status: "approved",
    content: "Choose the word whose underlined part is pronounced differently from the others:\nA. books   B. lamps   C. posters   D. sinks",
    options: ["books", "lamps", "posters", "sinks"],
    answer: 2, explanation: "'posters' ends in /z/, while books, lamps, sinks end in /s/."
  },
  {
    id: "Q-TA6-02", subjectId: "tienganh", grade: 6, lessonId: "TA6-U13", yccdCode: "TA6.HK1.01", type: "mcq", level: "hieu", status: "approved",
    content: "Look! The students _______ badminton in the schoolyard right now.",
    options: ["play", "plays", "are playing", "played"],
    answer: 2, explanation: "'Look!' and 'right now' indicate Present Continuous: are playing."
  },
  {
    id: "Q-TA8-01", subjectId: "tienganh", grade: 8, lessonId: "TA8-U16", yccdCode: "TA8.HK1.01", type: "mcq", level: "biet", status: "approved",
    content: "The Ede people in Dak Lak traditionally live in long _______ made of wood and bamboo.",
    options: ["stilt houses", "skyscrapers", "igloos", "apartments"],
    answer: 0, explanation: "Stilt houses (nhà sàn dài) are traditional dwellings of the Ede people."
  },
  {
    id: "Q-TA8-02", subjectId: "tienganh", grade: 8, lessonId: "TA8-U16", yccdCode: "TA8.HK1.01", type: "short", level: "hieu", status: "approved",
    content: "Complete the sentence with the correct comparative form of the adverb in brackets:\nMy brother drives _______ (carefully) than I do.",
    answerText: "more carefully", unit: "", explanation: "Long adverb comparative: more + carefully."
  },
  {
    id: "Q-TA9-01", subjectId: "tienganh", grade: 9, lessonId: "TA9-U16", yccdCode: "TA9.HK1.01", type: "essay", level: "vandung", status: "approved",
    content: "Write a short paragraph (80–100 words) about a local community helper or a traditional craft/festival in your hometown (e.g., Buon Ma Thuot Coffee Festival or gong culture) and explain why you are proud of it.",
    rubric: "- Topic sentence introducing the subject clearly (0.3đ).\n- Supporting details (activities, significance, feelings) well-organized (0.7đ).\n- Accurate grammar, vocabulary & spelling within word limit (0.5đ).",
    suggestedScore: 1.5
  },

  // ===================== GIÁO DỤC CÔNG DÂN =====================
  {
    id: "Q-GD7-01", subjectId: "gdcd", grade: 7, lessonId: "GD7-B1", yccdCode: "GD7.DD.01", type: "mcq", level: "biet", status: "approved",
    content: "Không gian văn hoá Cồng chiêng Tây Nguyên được UNESCO ghi danh thuộc loại hình di sản văn hoá nào?",
    options: ["Di sản văn hoá phi vật thể", "Di sản thiên nhiên thế giới", "Di sản địa chất", "Di sản công nghiệp"],
    answer: 0, explanation: "Không gian văn hoá Cồng chiêng Tây Nguyên là Di sản văn hoá phi vật thể đại diện của nhân loại."
  },
  {
    id: "Q-GD8-01", subjectId: "gdcd", grade: 8, lessonId: "GD8-B1", yccdCode: "GD8.DD.01", type: "tf", level: "hieu", status: "approved",
    content: "Trường THCS tại Đắk Lắk có học sinh thuộc nhiều dân tộc anh em (Kinh, Ê-đê, M'nông, Tày, Nùng...) cùng học tập. Xét các nhận định sau:",
    statements: [
      { text: "Tôn trọng tiếng nói, trang phục và lễ hội truyền thống của bạn là biểu hiện tôn trọng sự đa dạng văn hoá.", correct: true },
      { text: "Chế giễu giọng nói hoặc phong tục của bạn dân tộc khác chỉ là đùa vui vô hại.", correct: false },
      { text: "Tổ chức ngày hội giao lưu văn hoá các dân tộc giúp tăng cường tinh thần đoàn kết trong nhà trường.", correct: true },
      { text: "Mọi dân tộc trên đất nước Việt Nam đều bình đẳng, đoàn kết và tôn trọng giúp đỡ nhau cùng phát triển.", correct: true }
    ],
    explanation: "Chế giễu bản sắc dân tộc khác là hành vi vi phạm đạo đức và pháp luật về bình đẳng dân tộc."
  },
  {
    id: "Q-GD9-01", subjectId: "gdcd", grade: 9, lessonId: "GD9-B2", yccdCode: "GD9.PL.01", type: "essay", level: "vandung", status: "approved",
    content: "Tình huống: Bạn H (15 tuổi) đi xe máy điện đến trường nhưng không đội mũ bảo hiểm và vượt đèn đỏ nên bị Cảnh sát giao thông lập biên bản xử phạt. Hãy cho biết hành vi của bạn H thuộc loại vi phạm pháp luật nào và rút ra bài học cho bản thân em khi tham gia giao thông.",
    rubric: "- Xác định đúng: Vi phạm pháp luật hành chính (chịu trách nhiệm hành chính theo Luật Trật tự ATGT đường bộ) (0.75đ).\n- Nêu bài học thiết thực: tự giác đội mũ bảo hiểm, chấp hành tín hiệu đèn giao thông, tuyên truyền bạn bè cùng tuân thủ (0.75đ).",
    suggestedScore: 1.5
  },

  // ===================== CÔNG NGHỆ =====================
  {
    id: "Q-CN7-01", subjectId: "congnghe", grade: 7, lessonId: "CN7-B1", yccdCode: "CN7.NN.01", type: "mcq", level: "biet", status: "approved",
    content: "Phương pháp nhân giống cây trồng nào sau đây giúp giữ nguyên đặc tính tốt của cây mẹ (như giống sầu riêng, cà phê năng suất cao) và rút ngắn thời gian ra quả?",
    options: ["Gieo hạt tự nhiên", "Nhân giống vô tính (ghép cành, chiết cành, giâm cành)", "Bón phân hoá học liều cao", "Tưới ngập nước"],
    answer: 1, explanation: "Nhân giống vô tính giữ nguyên phẩm chất di truyền của cây mẹ và nhanh cho thu hoạch."
  },
  {
    id: "Q-CN8-01", subjectId: "congnghe", grade: 8, lessonId: "CN8-B1", yccdCode: "CN8.CK.01", type: "short", level: "hieu", status: "approved",
    content: "Một bộ truyền động bánh răng gồm bánh dẫn có Z₁ = 20 răng, quay với tốc độ n₁ = 60 vòng/phút ăn khớp với bánh bị dẫn có Z₂ = 40 răng. Tốc độ quay n₂ của bánh bị dẫn bằng bao nhiêu vòng/phút?",
    answerText: "30", unit: "vòng/phút", explanation: "n₂ = n₁ × (Z₁ / Z₂) = 60 × (20 / 40) = 30 vòng/phút."
  },
  {
    id: "Q-CN9-01", subjectId: "congnghe", grade: 9, lessonId: "CN9-B2", yccdCode: "CN9.MD.01", type: "essay", level: "vandung", status: "approved",
    content: "Trình bày chức năng của Aptomat (CB) trong mạng điện gia đình và nêu 3 nguyên tắc an toàn điện quan trọng khi lắp đặt hoặc sửa chữa bảng điện trong nhà.",
    rubric: "- Chức năng Aptomat: đóng cắt mạch điện bằng tay và tự động ngắt mạch khi xảy ra quá tải hoặc ngắn mạch (chập điện) để bảo vệ thiết bị và người (0.75đ).\n- 3 nguyên tắc an toàn: ngắt nguồn điện (CB tổng) trước khi sửa, dùng bút thử điện kiểm tra, mang dụng cụ cách điện và không làm việc ở nơi ẩm ướt (0.75đ).",
    suggestedScore: 1.5
  }
];
