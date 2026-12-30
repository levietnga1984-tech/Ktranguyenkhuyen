window.EduExam = window.EduExam || {};

/**
 * Ngân hàng câu hỏi mẫu mở rộng cho Tin học 6, 7, 8, 9 (SGK Kết nối tri thức)
 * Chuẩn Công văn 7991/BGDĐT-GDTrH & Công văn 1498, 1853/SGDĐT-GDPT (Sở GD&ĐT Đắk Lắk)
 * Đủ 4 dạng thức: mcq | tf | short | essay · 3 mức độ: biet | hieu | vandung
 */
window.EduExam.DEFAULT_QUESTIONS = [
  // ===================== TIN HỌC 6 - HK1 =====================
  {
    id: "Q6-001", grade: 6, lessonId: "TIN6-B1", yccdCode: "TIN6.A.01", type: "mcq", level: "biet", status: "approved",
    content: "Những gì đem lại sự hiểu biết cho con người về thế giới xung quanh và về chính bản thân mình được gọi là gì?",
    options: ["Thông tin", "Dữ liệu", "Vật mang tin", "Thiết bị số"],
    answer: 0,
    explanation: "Theo SGK Tin học 6 KNTT Bài 1, thông tin là những gì đem lại hiểu biết cho con người."
  },
  {
    id: "Q6-002", grade: 6, lessonId: "TIN6-B1", yccdCode: "TIN6.A.01", type: "mcq", level: "hieu", status: "approved",
    content: "Tấm biển báo giao thông có ghi con số '40' đặt ở đầu đoạn đường đang sửa chữa. Trong tình huống này, tấm biển báo đóng vai trò là gì?",
    options: ["Thông tin", "Vật mang tin", "Quá trình xử lí", "Quyết định"],
    answer: 1,
    explanation: "Tấm biển báo lưu giữ và truyền tải dữ liệu '40' đến người đi đường nên là vật mang tin."
  },
  {
    id: "Q6-003", grade: 6, lessonId: "TIN6-B1", yccdCode: "TIN6.A.01", type: "tf", level: "biet", status: "approved",
    content: "Bạn Minh xem dự báo thời tiết trên ti vi thấy dòng chữ 'Buôn Ma Thuột: 19°C, có mưa rào' nên quyết định mang theo áo mưa đi học. Xét các nhận định sau:",
    statements: [
      { text: "Màn hình ti vi là vật mang tin trong tình huống trên.", correct: true },
      { text: "Dòng chữ 'Buôn Ma Thuột: 19°C, có mưa rào' hiển thị trên màn hình là dữ liệu.", correct: true },
      { text: "Thông tin và dữ liệu hoàn toàn đồng nhất, không có sự khác biệt nào.", correct: false },
      { text: "Nhờ tiếp nhận và xử lí thông tin thời tiết, bạn Minh đã đưa ra quyết định lựa chọn trang phục hợp lí.", correct: true }
    ],
    explanation: "Ti vi là vật mang tin; dòng chữ là dữ liệu; thông tin giúp Minh ra quyết định."
  },
  {
    id: "Q6-004", grade: 6, lessonId: "TIN6-B2", yccdCode: "TIN6.A.02", type: "mcq", level: "biet", status: "approved",
    content: "Quá trình xử lí thông tin cơ bản gồm 4 hoạt động nào sau đây?",
    options: [
      "Thu nhận, xử lí, lưu trữ, truyền thông tin",
      "Gõ phím, in ấn, lưu trữ, tắt máy",
      "Đọc báo, xem ti vi, ghi chép, chia sẻ",
      "Nhập liệu, sao chép, xoá bỏ, khôi phục"
    ],
    answer: 0,
    explanation: "4 hoạt động cốt lõi của xử lí thông tin gồm: thu nhận, lưu trữ, xử lí và truyền thông tin."
  },
  {
    id: "Q6-005", grade: 6, lessonId: "TIN6-B2", yccdCode: "TIN6.A.02", type: "mcq", level: "hieu", status: "approved",
    content: "Khi em lắng nghe cô giáo giảng bài rồi ghi chép các ý chính vào vở, hoạt động 'ghi chép vào vở' tương ứng với bước nào trong quá trình xử lí thông tin?",
    options: ["Thu nhận thông tin", "Lưu trữ thông tin", "Truyền thông tin", "Xử lí tự động"],
    answer: 1,
    explanation: "Ghi chép lại để giữ lâu dài chính là hoạt động lưu trữ thông tin."
  },
  {
    id: "Q6-006", grade: 6, lessonId: "TIN6-B3", yccdCode: "TIN6.A.03", type: "mcq", level: "biet", status: "approved",
    content: "Đơn vị nhỏ nhất dùng để đo dung lượng thông tin trong máy tính là gì?",
    options: ["Byte", "Bit", "Kilobyte (KB)", "Megabyte (MB)"],
    answer: 1,
    explanation: "Bit là đơn vị nhỏ nhất, chỉ nhận một trong hai giá trị 0 hoặc 1."
  },
  {
    id: "Q6-007", grade: 6, lessonId: "TIN6-B3", yccdCode: "TIN6.A.03", type: "mcq", level: "biet", status: "approved",
    content: "Trong máy tính, mọi dạng thông tin (văn bản, hình ảnh, âm thanh) đều được biểu diễn dưới dạng nào?",
    options: ["Chữ cái Latinh", "Các con số từ 0 đến 9", "Dãy bit chỉ gồm kí hiệu 0 và 1", "Các kí tự đặc biệt"],
    answer: 2,
    explanation: "Máy tính biểu diễn mọi thông tin bằng hệ nhị phân gồm dãy bit 0 và 1."
  },
  {
    id: "Q6-008", grade: 6, lessonId: "TIN6-B3", yccdCode: "TIN6.A.03", type: "short", level: "biet", status: "approved",
    content: "Theo quy ước chuẩn trong máy tính, 1 Byte bằng bao nhiêu bit?",
    answerText: "8",
    unit: "bit",
    explanation: "1 Byte = 8 bit."
  },
  {
    id: "Q6-009", grade: 6, lessonId: "TIN6-B3", yccdCode: "TIN6.A.03", type: "short", level: "hieu", status: "approved",
    content: "Một tệp ảnh có dung lượng 2 MB. Theo quy ước 1 MB = 1024 KB, tệp ảnh này có dung lượng bằng bao nhiêu KB?",
    answerText: "2048",
    unit: "KB",
    explanation: "2 MB = 2 × 1024 KB = 2048 KB."
  },
  {
    id: "Q6-010", grade: 6, lessonId: "TIN6-B4", yccdCode: "TIN6.B.01", type: "mcq", level: "biet", status: "approved",
    content: "Thiết bị nào sau đây KHÔNG phải là thiết bị đầu cuối trong mạng máy tính?",
    options: ["Máy tính xách tay", "Điện thoại thông minh", "Bộ định tuyến (Router)", "Máy in mạng"],
    answer: 2,
    explanation: "Bộ định tuyến (Router) là thiết bị kết nối mạng, không phải thiết bị đầu cuối."
  },
  {
    id: "Q6-011", grade: 6, lessonId: "TIN6-B4", yccdCode: "TIN6.B.01", type: "tf", level: "hieu", status: "approved",
    content: "Phòng Tin học của trường THCS có 20 máy tính kết nối chung với 1 máy in thông qua thiết bị Switch và cáp mạng. Xét các phát biểu sau:",
    statements: [
      { text: "Các máy tính trong phòng có thể dùng chung máy in mà không cần cắm trực tiếp máy in vào từng máy.", correct: true },
      { text: "Thiết bị Switch đóng vai trò là thiết bị kết nối các máy tính trong mạng.", correct: true },
      { text: "Mạng máy tính chỉ có thể kết nối bằng dây cáp, không thể kết nối bằng sóng vô tuyến.", correct: false },
      { text: "Giáo viên có thể chia sẻ tệp bài tập nhanh chóng đến cả 20 máy học sinh thông qua mạng cục bộ.", correct: true }
    ],
    explanation: "Mạng giúp chia sẻ tài nguyên (máy in, tệp dữ liệu); mạng có thể kết nối có dây hoặc không dây (Wi-Fi)."
  },
  {
    id: "Q6-012", grade: 6, lessonId: "TIN6-B5", yccdCode: "TIN6.B.02", type: "mcq", level: "biet", status: "approved",
    content: "Đặc điểm nào sau đây thuộc về mạng Internet?",
    options: [
      "Thuộc quyền sở hữu độc quyền của một quốc gia",
      "Có tính toàn cầu, tính tương tác, tính dễ tiếp cận và không thuộc sở hữu của riêng ai",
      "Chỉ hoạt động vào ban ngày",
      "Chỉ cho phép truyền văn bản thuần tuý"
    ],
    answer: 1,
    explanation: "Internet có tính toàn cầu, tương tác, dễ tiếp cận và không thuộc sở hữu riêng cá nhân/tổ chức nào."
  },
  {
    id: "Q6-013", grade: 6, lessonId: "TIN6-B6", yccdCode: "TIN6.C.01", type: "mcq", level: "biet", status: "approved",
    content: "Phần mềm dùng để truy cập và xem nội dung các trang web trên Internet được gọi là gì?",
    options: ["Trình duyệt web", "Hệ điều hành", "Phần mềm bảng tính", "Máy tìm kiếm"],
    answer: 0,
    explanation: "Trình duyệt web (Chrome, Edge, Firefox, Safari...) là phần mềm giúp người dùng truy cập trang web."
  },
  {
    id: "Q6-014", grade: 6, lessonId: "TIN6-B7", yccdCode: "TIN6.C.02", type: "mcq", level: "hieu", status: "approved",
    content: "Để tìm kiếm chính xác cụm từ 'Lễ hội Cà phê Buôn Ma Thuột' trên máy tìm kiếm Google, em nên gõ từ khoá như thế nào?",
    options: [
      "Lễ hội Cà phê Buôn Ma Thuột",
      "\"Lễ hội Cà phê Buôn Ma Thuột\"",
      "Lễ + hội - Buôn Ma Thuột",
      "www.lehoicaphe"
    ],
    answer: 1,
    explanation: "Đặt cụm từ trong cặp dấu ngoặc kép \"...\" giúp máy tìm kiếm trả về kết quả khớp chính xác cụm từ."
  },
  {
    id: "Q6-015", grade: 6, lessonId: "TIN6-B8", yccdCode: "TIN6.C.03", type: "mcq", level: "biet", status: "approved",
    content: "Địa chỉ thư điện tử nào sau đây viết đúng quy cách?",
    options: [
      "nguyenvanan.gmail.com",
      "nguyenvanan@gmail.com",
      "@nguyenvanan.gmail.com",
      "nguyen van an@gmail.com"
    ],
    answer: 1,
    explanation: "Địa chỉ email có dạng <tên_đăng_nhập>@<tên_miền>, không chứa dấu cách."
  },
  {
    id: "Q6-016", grade: 6, lessonId: "TIN6-B9", yccdCode: "TIN6.D.01", type: "mcq", level: "hieu", status: "approved",
    content: "Trong các mật khẩu sau đây, mật khẩu nào đảm bảo độ an toàn (mật khẩu mạnh) cao nhất?",
    options: ["12345678", "nguyenvanan2014", "TinHoc6@2026#DL", "abcdef"],
    answer: 2,
    explanation: "Mật khẩu mạnh dài từ 8 kí tự trở lên, kết hợp chữ hoa, chữ thường, chữ số và kí tự đặc biệt."
  },
  {
    id: "Q6-017", grade: 6, lessonId: "TIN6-B9", yccdCode: "TIN6.D.01", type: "essay", level: "vandung", status: "approved",
    content: "Em nhận được một tin nhắn từ tài khoản lạ thông báo: 'Chúc mừng em đã trúng thưởng điện thoại mới, hãy bấm vào đường link bên dưới và nhập mật khẩu tài khoản cùng số điện thoại bố mẹ để nhận quà'. Em sẽ xử lí tình huống này như thế nào? Hãy nêu ít nhất 3 việc cần làm để giữ an toàn thông tin.",
    rubric: "- Nhận định đây là dấu hiệu lừa đảo qua mạng (0.25đ).\n- Tuyệt đối không bấm vào đường link lạ, không cung cấp thông tin cá nhân/mật khẩu (0.5đ).\n- Chặn tài khoản lạ / báo cáo vi phạm (0.25đ).\n- Thông báo ngay cho bố mẹ hoặc thầy cô giáo biết để hỗ trợ kịp thời (0.5đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q6-018", grade: 6, lessonId: "TIN6-B2", yccdCode: "TIN6.A.02", type: "essay", level: "vandung", status: "approved",
    content: "Hãy phân tích 4 bước của quá trình xử lí thông tin (thu nhận, lưu trữ, xử lí, truyền thông tin) trong tình huống: 'Một bạn học sinh lớp 6 dùng máy tính tìm tài liệu về ngày Nhà giáo Việt Nam 20/11, tổng hợp thành bài thuyết trình rồi gửi qua email cho cô giáo chủ nhiệm'.",
    rubric: "- Thu nhận thông tin: tìm kiếm, đọc và tải tư liệu từ Internet (0.4đ).\n- Xử lí thông tin: chọn lọc ý chính, biên tập, tổng hợp thành bài thuyết trình (0.4đ).\n- Lưu trữ thông tin: lưu tệp bài thuyết trình vào ổ cứng máy tính (0.35đ).\n- Truyền thông tin: gửi tệp bài thuyết trình qua thư điện tử cho cô giáo (0.35đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q6-019", grade: 6, lessonId: "TIN6-B8", yccdCode: "TIN6.C.03", type: "short", level: "hieu", status: "approved",
    content: "Khi gửi cùng một thư điện tử đến nhiều người mà không muốn các người nhận nhìn thấy địa chỉ email của nhau, ta nhập danh sách địa chỉ vào ô nào (viết tên tiếng Anh gồm 3 chữ cái)?",
    answerText: "Bcc",
    unit: "",
    explanation: "Bcc (Blind Carbon Copy) dùng để gửi bản sao ẩn địa chỉ người nhận."
  },
  {
    id: "Q6-020", grade: 6, lessonId: "TIN6-B4", yccdCode: "TIN6.B.01", type: "essay", level: "vandung", status: "approved",
    content: "Gia đình em vừa lắp đặt đường truyền Internet và có 1 máy tính để bàn, 2 điện thoại thông minh và 1 máy tính xách tay. Em hãy tư vấn cho bố mẹ nên chọn loại mạng nào (có dây hay kết hợp không dây Wi-Fi), cần thiết bị kết nối chính gì và nêu 2 lợi ích thiết thực khi kết nối mạng trong gia đình.",
    rubric: "- Đề xuất mạng kết hợp có dây (cho máy bàn) và mạng không dây Wi-Fi (cho laptop, điện thoại) (0.5đ).\n- Nêu đúng thiết bị kết nối chính: Modem/Bộ định tuyến Wi-Fi (Router Wi-Fi) (0.5đ).\n- Nêu được 2 lợi ích thiết thực (học trực tuyến, tra cứu, chia sẻ dữ liệu/máy in, tiết kiệm chi phí) (0.5đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q6-029", grade: 6, lessonId: "TIN6-B6", yccdCode: "TIN6.C.01", type: "short", level: "biet", status: "approved",
    content: "Cụm từ viết tắt gồm 3 chữ cái tiếng Anh của 'Mạng thông tin toàn cầu' (World Wide Web) là gì?",
    answerText: "WWW",
    unit: "",
    explanation: "World Wide Web viết tắt là WWW."
  },
  {
    id: "Q6-030", grade: 6, lessonId: "TIN6-B5", yccdCode: "TIN6.B.02", type: "short", level: "biet", status: "approved",
    content: "Để máy tính kết nối được vào Internet, người dùng cần đăng kí dịch vụ với nhà cung cấp dịch vụ Internet (viết tắt 3 chữ cái tiếng Anh là gì)?",
    answerText: "ISP",
    unit: "",
    explanation: "ISP (Internet Service Provider) là nhà cung cấp dịch vụ Internet (như VNPT, Viettel, FPT...)."
  },
  {
    id: "Q6-031", grade: 6, lessonId: "TIN6-B7", yccdCode: "TIN6.C.02", type: "mcq", level: "biet", status: "approved",
    content: "Trang web nào sau đây là một máy tìm kiếm thông tin phổ biến trên Internet?",
    options: ["google.com", "paint.exe", "notepad.txt", "excel.xlsx"],
    answer: 0,
    explanation: "Google (google.com) là máy tìm kiếm phổ biến trên Internet."
  },
  // ===================== TIN HỌC 6 - HK2 =====================
  {
    id: "Q6-021", grade: 6, lessonId: "TIN6-B10", yccdCode: "TIN6.E.01", type: "mcq", level: "biet", status: "approved",
    content: "Trong sơ đồ tư duy, nội dung nào luôn được đặt ở vị trí trung tâm?",
    options: ["Chủ đề chính", "Các ví dụ chi tiết", "Danh sách tài liệu tham khảo", "Tên tác giả"],
    answer: 0,
    explanation: "Chủ đề chính đặt ở giữa, các nhánh chính và nhánh phụ toả ra xung quanh."
  },
  {
    id: "Q6-022", grade: 6, lessonId: "TIN6-B11", yccdCode: "TIN6.E.02", type: "mcq", level: "biet", status: "approved",
    content: "Thao tác nào sau đây thuộc nhóm định dạng đoạn văn bản (Paragraph)?",
    options: ["Đổi phông chữ", "Đổi màu chữ", "Căn giữa đoạn văn và giãn khoảng cách dòng", "In nghiêng chữ"],
    answer: 2,
    explanation: "Căn lề đoạn văn và khoảng cách dòng thuộc định dạng đoạn văn."
  },
  {
    id: "Q6-023", grade: 6, lessonId: "TIN6-B12", yccdCode: "TIN6.E.03", type: "mcq", level: "hieu", status: "approved",
    content: "Để gộp 3 ô liên tiếp trên cùng một hàng thành 1 ô tiêu đề trong bảng của Word, em sử dụng lệnh nào?",
    options: ["Split Cells", "Merge Cells", "Insert Rows", "Delete Columns"],
    answer: 1,
    explanation: "Merge Cells dùng để gộp các ô đã chọn thành một ô duy nhất."
  },
  {
    id: "Q6-024", grade: 6, lessonId: "TIN6-B13", yccdCode: "TIN6.E.04", type: "short", level: "biet", status: "approved",
    content: "Tổ hợp phím tắt dùng để mở hộp thoại Tìm kiếm và Thay thế (Find and Replace) trong Microsoft Word là Ctrl + phím chữ nào?",
    answerText: "H",
    unit: "",
    explanation: "Ctrl + H mở trực tiếp hộp thoại Find and Replace."
  },
  {
    id: "Q6-025", grade: 6, lessonId: "TIN6-B15", yccdCode: "TIN6.F.01", type: "mcq", level: "biet", status: "approved",
    content: "Trong sơ đồ khối mô tả thuật toán, hình thoi được dùng để biểu diễn thao tác nào?",
    options: ["Bắt đầu hoặc kết thúc", "Nhập hoặc xuất dữ liệu", "Thao tác tính toán, xử lí", "Kiểm tra điều kiện (rẽ nhánh)"],
    answer: 3,
    explanation: "Hình thoi biểu diễn thao tác so sánh, kiểm tra điều kiện."
  },
  {
    id: "Q6-026", grade: 6, lessonId: "TIN6-B16", yccdCode: "TIN6.F.02", type: "tf", level: "hieu", status: "approved",
    content: "Xét thuật toán xếp loại học lực môn Tin học: 'Nếu điểm trung bình >= 5 thì thông báo Đạt, ngược lại thông báo Chưa đạt'. Xét các nhận định sau:",
    statements: [
      { text: "Thuật toán trên sử dụng cấu trúc rẽ nhánh dạng đủ.", correct: true },
      { text: "Đầu vào (Input) của bài toán là điểm trung bình môn Tin học.", correct: true },
      { text: "Nếu nhập điểm bằng 4.5, kết quả đầu ra sẽ là 'Đạt'.", correct: false },
      { text: "Khi vẽ sơ đồ khối, biểu thức 'điểm trung bình >= 5' được đặt trong hình thoi.", correct: true }
    ],
    explanation: "Cấu trúc Nếu... thì... ngược lại... là rẽ nhánh dạng đủ; với 4.5 < 5 đầu ra là 'Chưa đạt'."
  },
  {
    id: "Q6-027", grade: 6, lessonId: "TIN6-B17", yccdCode: "TIN6.F.03", type: "short", level: "hieu", status: "approved",
    content: "Trong Scratch, nhân vật đang có biến S = 0. Khi thực hiện khối lệnh 'Lặp lại 4 lần: thay đổi S một lượng 3', sau khi kết thúc vòng lặp giá trị của S bằng bao nhiêu?",
    answerText: "12",
    unit: "",
    explanation: "S tăng thêm 3 sau mỗi lần lặp, lặp 4 lần nên S = 0 + 4 × 3 = 12."
  },
  {
    id: "Q6-028", grade: 6, lessonId: "TIN6-B16", yccdCode: "TIN6.F.02", type: "essay", level: "vandung", status: "approved",
    content: "Hãy xác định đầu vào (Input), đầu ra (Output) và mô tả bằng cách liệt kê từng bước (hoặc vẽ sơ đồ khối) thuật toán tính chu vi hình chữ nhật có chiều dài a và chiều rộng b (biết chu vi C = (a + b) × 2).",
    rubric: "- Xác định đúng Input: chiều dài a, chiều rộng b (a, b > 0) (0.3đ).\n- Xác định đúng Output: chu vi C (0.2đ).\n- Mô tả thuật toán đúng trình tự tuần tự: Bước 1 Nhập a, b → Bước 2 Tính C = (a + b) * 2 → Bước 3 Thông báo C → Kết thúc (1.0đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q6-032", grade: 6, lessonId: "TIN6-B11", yccdCode: "TIN6.E.02", type: "tf", level: "biet", status: "approved",
    content: "Khi soạn thảo 'Thông báo lịch kiểm tra học kì II' bằng Microsoft Word, xét các nhận định sau về định dạng văn bản:",
    statements: [
      { text: "Nút lệnh B (Ctrl+B) dùng để định dạng chữ in đậm.", correct: true },
      { text: "Khổ giấy chuẩn thường dùng cho văn bản hành chính ở Việt Nam là khổ A4.", correct: true },
      { text: "Định dạng màu chữ và cỡ chữ thuộc nhóm định dạng trang giấy (Page Setup).", correct: false },
      { text: "Nên căn đều hai bên (Justify) cho các đoạn văn bản dài để bố cục gọn đẹp.", correct: true }
    ],
    explanation: "Màu chữ và cỡ chữ thuộc định dạng kí tự (Font), không thuộc định dạng trang."
  },
  {
    id: "Q6-033", grade: 6, lessonId: "TIN6-B12", yccdCode: "TIN6.E.03", type: "mcq", level: "biet", status: "approved",
    content: "Trong Microsoft Word, để chèn một bảng biểu vào văn bản, em chọn thẻ nào trên thanh Ribbon?",
    options: ["Home", "Insert", "Layout", "View"],
    answer: 1,
    explanation: "Thẻ Insert → Table dùng để tạo bảng trong Word."
  },
  {
    id: "Q6-034", grade: 6, lessonId: "TIN6-B15", yccdCode: "TIN6.F.01", type: "mcq", level: "hieu", status: "approved",
    content: "Trong bài toán 'Tính tổng hai số nguyên dương a và b', đầu vào (Input) và đầu ra (Output) lần lượt là gì?",
    options: [
      "Input: Tổng S; Output: Hai số a, b",
      "Input: Hai số a, b; Output: Tổng S = a + b",
      "Input: Phép cộng; Output: Máy tính",
      "Input: Số a; Output: Số b"
    ],
    answer: 1,
    explanation: "Đầu vào là dữ liệu đã biết (a, b), đầu ra là kết quả cần tìm (S = a + b)."
  },
  {
    id: "Q6-035", grade: 6, lessonId: "TIN6-B17", yccdCode: "TIN6.F.03", type: "essay", level: "vandung", status: "approved",
    content: "Hãy viết các bước thuật toán (hoặc mô tả khối lệnh Scratch) cho bài toán: Nhập một số tự nhiên N, kiểm tra xem N là số chẵn hay số lẻ rồi thông báo kết quả ra màn hình.",
    rubric: "- Xác định Input: số tự nhiên N; Output: thông báo 'Số chẵn' hoặc 'Số lẻ' (0.3đ).\n- Dùng đúng cấu trúc rẽ nhánh dạng đủ: Nếu (N chia lấy dư cho 2 bằng 0) thì thông báo 'N là số chẵn', ngược lại thông báo 'N là số lẻ' (1.2đ).",
    suggestedScore: 1.5
  },

  // ===================== TIN HỌC 7 - HK1 & HK2 =====================
  {
    id: "Q7-001", grade: 7, lessonId: "TIN7-B1", yccdCode: "TIN7.A.01", type: "mcq", level: "biet", status: "approved",
    content: "Thiết bị nào sau đây vừa là thiết bị vào, vừa là thiết bị ra?",
    options: ["Bàn phím cơ", "Màn hình cảm ứng", "Máy in laser", "Micro thu âm"],
    answer: 1,
    explanation: "Màn hình cảm ứng vừa hiển thị thông tin (ra) vừa tiếp nhận thao tác chạm (vào)."
  },
  {
    id: "Q7-002", grade: 7, lessonId: "TIN7-B1", yccdCode: "TIN7.A.01", type: "mcq", level: "hieu", status: "approved",
    content: "Thao tác nào sau đây dễ gây hỏng ổ cứng và mất dữ liệu đang làm việc trên máy tính?",
    options: [
      "Chọn lệnh Shut down trong bảng chọn Start",
      "Lưu tệp tin trước khi đóng phần mềm",
      "Ngắt nguồn điện đột ngột khi máy tính đang hoạt động",
      "Sử dụng thiết bị lưu điện (UPS)"
    ],
    answer: 2,
    explanation: "Ngắt điện đột ngột có thể làm lỗi hệ điều hành, hỏng ổ cứng và mất dữ liệu chưa lưu."
  },
  {
    id: "Q7-003", grade: 7, lessonId: "TIN7-B2", yccdCode: "TIN7.A.02", type: "mcq", level: "biet", status: "approved",
    content: "Phần mềm nào sau đây là Hệ điều hành?",
    options: ["Microsoft Excel", "Google Chrome", "Windows 11", "Unikey"],
    answer: 2,
    explanation: "Windows 11 là hệ điều hành; các lựa chọn còn lại là phần mềm ứng dụng."
  },
  {
    id: "Q7-004", grade: 7, lessonId: "TIN7-B2", yccdCode: "TIN7.A.02", type: "mcq", level: "hieu", status: "approved",
    content: "Tệp tin có tên 'BaoCaoThucHanh.xlsx' được tạo ra bởi nhóm phần mềm ứng dụng nào?",
    options: ["Phần mềm soạn thảo văn bản", "Phần mềm bảng tính", "Phần mềm trình chiếu", "Phần mềm xử lí hình ảnh"],
    answer: 1,
    explanation: "Phần mở rộng .xlsx là định dạng chuẩn của phần mềm bảng tính Microsoft Excel."
  },
  {
    id: "Q7-005", grade: 7, lessonId: "TIN7-B3", yccdCode: "TIN7.A.03", type: "tf", level: "biet", status: "approved",
    content: "Bạn Lan tạo thư mục 'HocTap7' trên ổ đĩa D, bên trong tạo các thư mục con 'Toan', 'NguVan', 'TinHoc' để lưu bài tập theo từng môn và định kì sao chép sang Google Drive. Xét các nhận định sau:",
    statements: [
      { text: "Cách tổ chức thư mục của bạn Lan tuân theo cấu trúc cây thư mục khoa học, dễ tìm kiếm.", correct: true },
      { text: "Thư mục 'TinHoc' là thư mục mẹ của thư mục 'HocTap7'.", correct: false },
      { text: "Việc sao lưu dữ liệu lên Google Drive giúp bảo vệ tài liệu khi ổ cứng máy tính bị hỏng.", correct: true },
      { text: "Có thể tạo hai tệp tin có cùng tên và cùng phần mở rộng trong cùng một thư mục 'TinHoc'.", correct: false }
    ],
    explanation: "'HocTap7' là thư mục mẹ của 'TinHoc'; trong cùng 1 thư mục không thể có 2 tệp trùng hoàn toàn tên và đuôi tệp."
  },
  {
    id: "Q7-006", grade: 7, lessonId: "TIN7-B4", yccdCode: "TIN7.C.01", type: "mcq", level: "biet", status: "approved",
    content: "Hoạt động nào sau đây KHÔNG phải là chức năng đặc trưng của mạng xã hội?",
    options: [
      "Tạo hồ sơ cá nhân và kết bạn",
      "Chia sẻ bài viết, hình ảnh, bình luận",
      "Biên dịch mã máy cho bộ vi xử lí CPU",
      "Tham gia các nhóm cùng sở thích hoặc nhóm học tập"
    ],
    answer: 2,
    explanation: "Biên dịch mã máy là chức năng của trình biên dịch, không phải của mạng xã hội."
  },
  {
    id: "Q7-007", grade: 7, lessonId: "TIN7-B5", yccdCode: "TIN7.D.01", type: "mcq", level: "hieu", status: "approved",
    content: "Khi thấy một bạn cùng lớp bị chế giễu trong nhóm chat, cách ứng xử có văn hoá và đúng đắn nhất là gì?",
    options: [
      "Bấm thích (Like) và hùa theo cho vui",
      "Chụp màn hình gửi đi khắp các nhóm khác",
      "Không hùa theo, động viên bạn và báo với giáo viên chủ nhiệm/phụ huynh nếu hành vi kéo dài",
      "Dùng lời lẽ thô tục để chửi lại nhóm đó"
    ],
    answer: 2,
    explanation: "Không tiếp tay cho bắt nạt qua mạng, hỗ trợ nạn nhân và báo người lớn có trách nhiệm."
  },
  {
    id: "Q7-008", grade: 7, lessonId: "TIN7-B6", yccdCode: "TIN7.E.01", type: "mcq", level: "biet", status: "approved",
    content: "Trong phần mềm bảng tính Excel, ô nằm ở giao điểm của cột D và hàng 5 có địa chỉ là gì?",
    options: ["5D", "D5", "D:5", "5-D"],
    answer: 1,
    explanation: "Địa chỉ ô viết tên cột trước, số thứ tự hàng sau: D5."
  },
  {
    id: "Q7-009", grade: 7, lessonId: "TIN7-B7", yccdCode: "TIN7.E.02", type: "mcq", level: "biet", status: "approved",
    content: "Khi nhập công thức tính toán vào một ô trong bảng tính, kí tự đầu tiên bắt buộc phải gõ là gì?",
    options: ["Dấu cộng (+)", "Dấu bằng (=)", "Dấu thăng (#)", "Dấu ngoặc đơn (()"],
    answer: 1,
    explanation: "Mọi công thức trong bảng tính đều bắt đầu bằng dấu '='."
  },
  {
    id: "Q7-010", grade: 7, lessonId: "TIN7-B7", yccdCode: "TIN7.E.02", type: "short", level: "hieu", status: "approved",
    content: "Trong bảng tính, ô A1 chứa giá trị 6, ô B1 chứa giá trị 4, ô C1 chứa công thức =(A1+B1)*2. Kết quả hiển thị tại ô C1 là bao nhiêu?",
    answerText: "20",
    unit: "",
    explanation: "(6 + 4) × 2 = 20."
  },
  {
    id: "Q7-011", grade: 7, lessonId: "TIN7-B8", yccdCode: "TIN7.E.03", type: "mcq", level: "biet", status: "approved",
    content: "Hàm nào sau đây dùng để tính giá trị trung bình cộng của các ô số trong vùng dữ liệu?",
    options: ["=SUM()", "=AVERAGE()", "=MAX()", "=COUNT()"],
    answer: 1,
    explanation: "Hàm AVERAGE tính trung bình cộng các giá trị số."
  },
  {
    id: "Q7-012", grade: 7, lessonId: "TIN7-B8", yccdCode: "TIN7.E.03", type: "tf", level: "hieu", status: "approved",
    content: "Cho vùng dữ liệu A1:A5 lần lượt chứa các giá trị: A1 = 8, A2 = 10, A3 = 'Vắng', A4 = 6, A5 = 8. Xét kết quả các hàm bảng tính sau:",
    statements: [
      { text: "Hàm =SUM(A1:A5) trả về kết quả bằng 32.", correct: true },
      { text: "Hàm =COUNT(A1:A5) trả về kết quả bằng 5.", correct: false },
      { text: "Hàm =AVERAGE(A1:A5) trả về kết quả bằng 8.", correct: true },
      { text: "Hàm =MAX(A1:A5) trả về kết quả bằng 10.", correct: true }
    ],
    explanation: "Hàm COUNT và AVERAGE bỏ qua ô văn bản 'Vắng', nên COUNT = 4 và AVERAGE = 32 / 4 = 8."
  },
  {
    id: "Q7-013", grade: 7, lessonId: "TIN7-B8", yccdCode: "TIN7.E.03", type: "short", level: "biet", status: "approved",
    content: "Cho vùng B2:B6 lần lượt chứa số cây xanh trồng được của 5 tổ là: 12, 15, 9, 18, 11. Công thức =MAX(B2:B6)-MIN(B2:B6) cho kết quả bằng bao nhiêu?",
    answerText: "9",
    unit: "cây",
    explanation: "MAX = 18, MIN = 9 → 18 - 9 = 9."
  },
  {
    id: "Q7-014", grade: 7, lessonId: "TIN7-B8", yccdCode: "TIN7.E.03", type: "essay", level: "vandung", status: "approved",
    content: "Cho bảng tính điểm môn Tin học của học sinh tại hàng 4 gồm: ô C4 (Điểm thường xuyên 1), D4 (Điểm thường xuyên 2), E4 (Điểm giữa kì – hệ số 2), F4 (Điểm cuối kì – hệ số 3).\na) Viết công thức tại ô G4 để tính Điểm trung bình học kì theo đúng quy định Thông tư 22.\nb) Biết lớp có 40 học sinh từ hàng 4 đến hàng 43, viết công thức dùng hàm để tìm điểm trung bình cao nhất và thấp nhất của cả lớp.",
    rubric: "a) Viết đúng công thức tại G4: =(C4+D4+E4*2+F4*3)/7 (0.75đ).\nb) Điểm cao nhất: =MAX(G4:G43) (0.35đ); Điểm thấp nhất: =MIN(G4:G43) (0.4đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q7-015", grade: 7, lessonId: "TIN7-B5", yccdCode: "TIN7.D.01", type: "essay", level: "vandung", status: "approved",
    content: "Hiện nay một số học sinh dành quá nhiều thời gian cho mạng xã hội dẫn đến giảm sút học tập và dễ bị cuốn vào các bình luận tiêu cực. Em hãy đề xuất 4 nguyên tắc ứng xử văn minh và sử dụng mạng xã hội an toàn dành cho học sinh THCS.",
    rubric: "Nêu được 4 nguyên tắc thiết thực (0.375đ/ý): (1) Quản lí thời gian hợp lí, ưu tiên học tập; (2) Dùng ngôn ngữ lịch sự, tôn trọng người khác; (3) Kiểm chứng thông tin trước khi chia sẻ; (4) Bảo mật thông tin cá nhân, không kết bạn/gặp gỡ người lạ tuỳ tiện.",
    suggestedScore: 1.5
  },
  {
    id: "Q7-020", grade: 7, lessonId: "TIN7-B6", yccdCode: "TIN7.E.01", type: "short", level: "biet", status: "approved",
    content: "Trong bảng tính Excel, địa chỉ khối ô hình chữ nhật bắt đầu từ ô B2 đến ô D6 được viết ngắn gọn là gì?",
    answerText: "B2:D6",
    unit: "",
    explanation: "Địa chỉ vùng dữ liệu viết bằng ô góc trên trái, dấu hai chấm, ô góc dưới phải: B2:D6."
  },
  {
    id: "Q7-021", grade: 7, lessonId: "TIN7-B2", yccdCode: "TIN7.A.02", type: "short", level: "biet", status: "approved",
    content: "Phần mở rộng chuẩn (đuôi tệp) của tệp bài trình chiếu tạo bởi Microsoft PowerPoint hiện nay là gì (viết không cần dấu chấm)?",
    answerText: "pptx",
    unit: "",
    explanation: "PowerPoint lưu mặc định dưới định dạng .pptx."
  },
  // ===================== TIN HỌC 7 - HK2 =====================
  {
    id: "Q7-022", grade: 7, lessonId: "TIN7-B9", yccdCode: "TIN7.E.04", type: "mcq", level: "biet", status: "approved",
    content: "Trong Microsoft Excel, nút lệnh 'Merge & Center' dùng để làm gì?",
    options: [
      "Tách một ô thành nhiều ô",
      "Gộp các ô đã chọn thành một ô và căn giữa nội dung",
      "Sắp xếp dữ liệu tăng dần",
      "Xoá toàn bộ công thức trong bảng"
    ],
    answer: 1,
    explanation: "Merge & Center gộp các ô được chọn và căn giữa nội dung tiêu đề."
  },
  {
    id: "Q7-023", grade: 7, lessonId: "TIN7-B12", yccdCode: "TIN7.E.07", type: "mcq", level: "biet", status: "approved",
    content: "Trong Microsoft PowerPoint, thẻ nào dùng để thiết lập hiệu ứng chuyển tiếp giữa các trang chiếu?",
    options: ["Transitions", "Animations", "Design", "Review"],
    answer: 0,
    explanation: "Transitions là hiệu ứng chuyển trang chiếu; Animations là hiệu ứng động cho từng đối tượng."
  },
  {
    id: "Q7-024", grade: 7, lessonId: "TIN7-B11", yccdCode: "TIN7.E.06", type: "tf", level: "biet", status: "approved",
    content: "Nhóm học sinh lớp 7B thiết kế bài trình chiếu giới thiệu khu du lịch Hồ Lắk và Thác Dray Nur (Đắk Lắk). Xét các nguyên tắc thiết kế trang chiếu sau:",
    statements: [
      { text: "Trang chiếu tiêu đề nên ghi rõ tên chủ đề, tên nhóm thực hiện và chọn hình ảnh nền hài hoà.", correct: true },
      { text: "Nên chép nguyên văn toàn bộ đoạn văn dài 20 dòng vào mỗi trang chiếu để khán giả tự đọc.", correct: false },
      { text: "Sử dụng cấu trúc phân cấp (gạch đầu dòng ý chính) giúp người nghe dễ theo dõi nội dung.", correct: true },
      { text: "Màu chữ và màu nền cần có độ tương phản rõ ràng để dễ đọc khi chiếu trên máy chiếu.", correct: true }
    ],
    explanation: "Trang chiếu cần cô đọng từ khoá/ý chính và đảm bảo tương phản màu sắc tốt."
  },
  {
    id: "Q7-016", grade: 7, lessonId: "TIN7-B14", yccdCode: "TIN7.F.01", type: "mcq", level: "biet", status: "approved",
    content: "Thuật toán tìm kiếm tuần tự thực hiện tìm kiếm theo nguyên tắc nào?",
    options: [
      "Chia đôi danh sách sau mỗi bước",
      "Xét lần lượt từng phần tử từ đầu đến cuối danh sách cho đến khi tìm thấy hoặc hết danh sách",
      "Sắp xếp danh sách rồi lấy phần tử cuối",
      "Chọn ngẫu nhiên một phần tử để so sánh"
    ],
    answer: 1,
    explanation: "Tìm kiếm tuần tự duyệt lần lượt từng phần tử từ đầu danh sách."
  },
  {
    id: "Q7-017", grade: 7, lessonId: "TIN7-B15", yccdCode: "TIN7.F.02", type: "mcq", level: "biet", status: "approved",
    content: "Điều kiện bắt buộc để áp dụng được thuật toán tìm kiếm nhị phân là gì?",
    options: [
      "Danh sách chỉ gồm các số chẵn",
      "Danh sách có ít nhất 100 phần tử",
      "Danh sách đã được sắp xếp theo thứ tự (tăng dần hoặc giảm dần)",
      "Danh sách không có phần tử nào nhỏ hơn 0"
    ],
    answer: 2,
    explanation: "Tìm kiếm nhị phân chỉ hoạt động đúng khi danh sách đã được sắp xếp."
  },
  {
    id: "Q7-018", grade: 7, lessonId: "TIN7-B15", yccdCode: "TIN7.F.02", type: "short", level: "hieu", status: "approved",
    content: "Cho dãy số đã sắp xếp tăng dần gồm 7 phần tử: [3, 7, 12, 18, 25, 31, 40]. Áp dụng thuật toán tìm kiếm nhị phân để tìm số 31, cần thực hiện bao nhiêu bước so sánh với phần tử ở giữa?",
    answerText: "2",
    unit: "bước",
    explanation: "Bước 1: giữa là 18 (<31) → xét nửa phải [25, 31, 40]. Bước 2: giữa là 31 → tìm thấy sau 2 bước."
  },
  {
    id: "Q7-025", grade: 7, lessonId: "TIN7-B14", yccdCode: "TIN7.F.01", type: "short", level: "hieu", status: "approved",
    content: "Cho danh sách tên chưa sắp xếp gồm 6 bạn: [An, Bình, Chi, Dũng, Hoa, Mai]. Dùng thuật toán tìm kiếm tuần tự để tìm bạn 'Hoa', cần thực hiện bao nhiêu phép so sánh?",
    answerText: "5",
    unit: "phép so sánh",
    explanation: "'Hoa' đứng ở vị trí thứ 5 nên tìm kiếm tuần tự mất 5 lần so sánh."
  },
  {
    id: "Q7-019", grade: 7, lessonId: "TIN7-B16", yccdCode: "TIN7.F.03", type: "essay", level: "vandung", status: "approved",
    content: "Cho dãy số A = [9, 4, 7, 2]. Hãy mô phỏng từng bước sắp xếp dãy số trên theo thứ tự tăng dần bằng thuật toán sắp xếp nổi bọt (Bubble Sort) hoặc sắp xếp chọn (Selection Sort).",
    rubric: "Mô phỏng rõ ràng từng vòng lặp, chỉ rõ các cặp phần tử so sánh/hoán đổi (1.2đ); kết luận đúng dãy sau sắp xếp [2, 4, 7, 9] (0.3đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q7-026", grade: 7, lessonId: "TIN7-B15", yccdCode: "TIN7.F.02", type: "essay", level: "vandung", status: "approved",
    content: "Cho danh sách số báo danh đã sắp xếp tăng dần: [102, 105, 110, 118, 124, 130, 145].\na) Mô phỏng từng bước tìm số báo danh 110 bằng thuật toán tìm kiếm nhị phân.\nb) Giải thích vì sao với danh sách hàng nghìn học sinh đã sắp xếp, tìm kiếm nhị phân nhanh hơn rất nhiều so với tìm kiếm tuần tự.",
    rubric: "a) Bước 1: giữa là 118 > 110 → xét nửa trái [102, 105, 110]; Bước 2: giữa là 105 < 110 → xét nửa phải [110]; Bước 3: giữa là 110 → tìm thấy (0.9đ).\nb) Mỗi bước tìm kiếm nhị phân loại bỏ ngay một nửa phạm vi tìm kiếm, còn tìm kiếm tuần tự chỉ loại bỏ 1 phần tử mỗi bước (0.6đ).",
    suggestedScore: 1.5
  },

  // ===================== TIN HỌC 8 - HK1 & HK2 =====================
  {
    id: "Q8-001", grade: 8, lessonId: "TIN8-B1", yccdCode: "TIN8.A.01", type: "mcq", level: "biet", status: "approved",
    content: "Chiếc máy tính cơ khí đầu tiên có tên gọi Pascaline do nhà toán học nào sáng chế vào năm 1642?",
    options: ["Charles Babbage", "Blaise Pascal", "Alan Turing", "John Von Neumann"],
    answer: 1,
    explanation: "Blaise Pascal chế tạo máy tính cơ khí Pascaline năm 1642."
  },
  {
    id: "Q8-002", grade: 8, lessonId: "TIN8-B1", yccdCode: "TIN8.A.01", type: "mcq", level: "hieu", status: "approved",
    content: "Linh kiện điện tử đặc trưng đánh dấu sự ra đời của máy tính điện tử thế hệ thứ nhất (như ENIAC) là gì?",
    options: ["Bóng bán dẫn (Transistor)", "Mạch tích hợp (IC)", "Đèn điện tử chân không", "Bộ vi xử lí (Microprocessor)"],
    answer: 2,
    explanation: "Thế hệ 1 dùng đèn điện tử chân không; thế hệ 2 bóng bán dẫn; thế hệ 3 mạch tích hợp; thế hệ 4 vi xử lí."
  },
  {
    id: "Q8-003", grade: 8, lessonId: "TIN8-B2", yccdCode: "TIN8.C.01", type: "mcq", level: "biet", status: "approved",
    content: "Đặc điểm nào sau đây là đặc trưng nổi bật của thông tin trong môi trường số?",
    options: [
      "Rất khó sao chép và không thể chia sẻ xa",
      "Dễ dàng nhân bản, lan truyền nhanh và rất khó thu hồi triệt để",
      "Luôn luôn chính xác 100% vì có trên Internet",
      "Chỉ tồn tại dưới dạng văn bản chữ viết"
    ],
    answer: 1,
    explanation: "Thông tin số dễ nhân bản, lan truyền nhanh, khó thu hồi triệt để và có độ tin cậy đa dạng."
  },
  {
    id: "Q8-004", grade: 8, lessonId: "TIN8-B2", yccdCode: "TIN8.C.01", type: "tf", level: "biet", status: "approved",
    content: "Khi tìm kiếm tài liệu về lịch sử tỉnh Đắk Lắk trên Internet để làm bài thuyết trình, xét các nhận định sau về đánh giá độ tin cậy thông tin:",
    statements: [
      { text: "Bài viết trên cổng thông tin điện tử của cơ quan nhà nước (.gov.vn) hoặc báo chính thống thường có độ tin cậy cao.", correct: true },
      { text: "Một bài đăng có nhiều lượt thích (Like) và chia sẻ trên mạng xã hội chắc chắn là thông tin chính xác.", correct: false },
      { text: "Cần kiểm tra tác giả, thời điểm xuất bản và đối chiếu chéo từ nhiều nguồn uy tín.", correct: true },
      { text: "Thông tin số khi đã đăng tải công khai rồi xoá đi vẫn có thể đã bị người khác lưu lại và phát tán tiếp.", correct: true }
    ],
    explanation: "Lượt Like không đảm bảo độ tin cậy; cần kiểm tra nguồn gốc, tác giả và đối chiếu nhiều nguồn uy tín."
  },
  {
    id: "Q8-005", grade: 8, lessonId: "TIN8-B4", yccdCode: "TIN8.D.01", type: "mcq", level: "hieu", status: "approved",
    content: "Hành vi nào sau đây vi phạm đạo đức và pháp luật về bản quyền trong môi trường số?",
    options: [
      "Trích dẫn một đoạn văn từ bài báo và ghi rõ tên tác giả, đường dẫn nguồn",
      "Tự chụp ảnh phong cảnh trường học để chèn vào bài trình chiếu",
      "Sao chép toàn bộ bài nghiên cứu của người khác trên mạng rồi ghi tên mình là tác giả",
      "Sử dụng phần mềm mã nguồn mở miễn phí đúng giấy phép"
    ],
    answer: 2,
    explanation: "Sao chép tác phẩm người khác và nhận là của mình là hành vi đạo văn, vi phạm bản quyền."
  },
  {
    id: "Q8-006", grade: 8, lessonId: "TIN8-B5", yccdCode: "TIN8.E.01", type: "mcq", level: "biet", status: "approved",
    content: "Trong phần mềm bảng tính Excel, địa chỉ nào sau đây là địa chỉ tuyệt đối?",
    options: ["C4", "$C4", "C$4", "$C$4"],
    answer: 3,
    explanation: "Địa chỉ tuyệt đối có kí hiệu $ đứng trước cả tên cột và tên hàng ($C$4)."
  },
  {
    id: "Q8-007", grade: 8, lessonId: "TIN8-B5", yccdCode: "TIN8.E.01", type: "mcq", level: "hieu", status: "approved",
    content: "Tại ô C2 có công thức =B2*$E$1. Khi sao chép công thức từ ô C2 xuống ô C5, công thức tại ô C5 sẽ tự động biến đổi thành gì?",
    options: ["=B5*$E$1", "=B2*$E$1", "=B5*$E$4", "=B2*$E$4"],
    answer: 0,
    explanation: "Địa chỉ tương đối B2 thay đổi theo hàng thành B5; địa chỉ tuyệt đối $E$1 giữ nguyên."
  },
  {
    id: "Q8-008", grade: 8, lessonId: "TIN8-B5", yccdCode: "TIN8.E.01", type: "short", level: "hieu", status: "approved",
    content: "Ô F1 lưu giá thu mua cà phê nhân là 120 (nghìn đồng/kg). Ô B2 lưu sản lượng 50 kg. Công thức tại C2 là =B2*$F$1. Kết quả hiển thị tại ô C2 là bao nhiêu (nghìn đồng)?",
    answerText: "6000",
    unit: "nghìn đồng",
    explanation: "50 × 120 = 6000 nghìn đồng."
  },
  {
    id: "Q8-009", grade: 8, lessonId: "TIN8-B6", yccdCode: "TIN8.E.02", type: "mcq", level: "biet", status: "approved",
    content: "Để ẩn tạm thời các hàng không thoả mãn điều kiện và chỉ hiển thị các hàng thoả mãn trong bảng tính Excel, em dùng chức năng nào trong thẻ Data?",
    options: ["Sort", "Filter", "Chart", "Format"],
    answer: 1,
    explanation: "Filter (Lọc dữ liệu) giúp chỉ hiển thị những hàng đáp ứng tiêu chí lọc."
  },
  {
    id: "Q8-010", grade: 8, lessonId: "TIN8-B7", yccdCode: "TIN8.E.03", type: "mcq", level: "hieu", status: "approved",
    content: "Để biểu diễn tỉ lệ phần trăm cơ cấu học lực (Tốt, Khá, Đạt, Chưa đạt) của khối 8 trong tổng số học sinh toàn khối, loại biểu đồ nào trực quan và phù hợp nhất?",
    options: ["Biểu đồ đường gấp khúc (Line)", "Biểu đồ hình tròn (Pie)", "Biểu đồ phân tán (Scatter)", "Bảng chữ thuần tuý"],
    answer: 1,
    explanation: "Biểu đồ hình tròn (Pie) tối ưu cho việc thể hiện tỉ trọng phần trăm của các phần trong tổng thể."
  },
  {
    id: "Q8-011", grade: 8, lessonId: "TIN8-B6", yccdCode: "TIN8.E.02", type: "tf", level: "hieu", status: "approved",
    content: "Một giáo viên quản lí bảng điểm 40 học sinh lớp 8A gồm các cột: STT, Họ tên, Điểm Toán, Điểm Văn, Điểm Tin, Điểm TB. Xét các thao tác xử lí dữ liệu sau:",
    statements: [
      { text: "Khi lọc (Filter) ra những học sinh có Điểm TB >= 8.0, các hàng không thoả mãn bị xoá vĩnh viễn khỏi tệp bảng tính.", correct: false },
      { text: "Có thể sắp xếp đồng thời theo 2 tiêu chí: ưu tiên Điểm TB giảm dần, nếu bằng nhau thì xếp Điểm Tin giảm dần.", correct: true },
      { text: "Biểu đồ cột phù hợp để so sánh điểm trung bình của 4 lớp 8A, 8B, 8C, 8D.", correct: true },
      { text: "Khi muốn tính tỉ lệ phần trăm mỗi tổ đóng góp trên tổng quỹ lớp (ô E10), ta nên cố định địa chỉ $E$10 bằng địa chỉ tuyệt đối.", correct: true }
    ],
    explanation: "Lọc dữ liệu chỉ ẩn tạm thời các hàng không thoả mãn chứ không xoá vĩnh viễn."
  },
  {
    id: "Q8-012", grade: 8, lessonId: "TIN8-B7", yccdCode: "TIN8.E.03", type: "short", level: "biet", status: "approved",
    content: "Trong thẻ Insert của Microsoft Excel, nhóm lệnh chứa các công cụ tạo biểu đồ (cột, đường, tròn) có tên tiếng Anh là gì?",
    answerText: "Charts",
    unit: "",
    explanation: "Nhóm lệnh Charts trong thẻ Insert dùng để chèn các loại biểu đồ."
  },
  {
    id: "Q8-019", grade: 8, lessonId: "TIN8-B1", yccdCode: "TIN8.A.01", type: "short", level: "biet", status: "approved",
    content: "Lịch sử phát triển máy tính điện tử tính đến nay thường được chia thành mấy thế hệ?",
    answerText: "5",
    unit: "thế hệ",
    explanation: "Máy tính điện tử trải qua 5 thế hệ theo SGK Tin học 8 KNTT."
  },
  {
    id: "Q8-013", grade: 8, lessonId: "TIN8-B5", yccdCode: "TIN8.E.01", type: "essay", level: "vandung", status: "approved",
    content: "Cho bảng quản lí bán hàng của CLB Sách học đường: ô F1 chứa tỉ lệ chiết khấu 15% (0.15); cột B (từ B3:B10) là Số lượng, cột C (C3:C10) là Đơn giá.\na) Hãy viết công thức tại ô D3 để tính Tiền chiết khấu (= Số lượng × Đơn giá × Tỉ lệ chiết khấu) sao cho khi sao chép xuống D4:D10 vẫn cho kết quả đúng.\nb) Giải thích vì sao phải dùng địa chỉ tuyệt đối cho ô F1 trong công thức trên.",
    rubric: "a) Viết đúng công thức tại D3: =B3*C3*$F$1 (0.75đ).\nb) Giải thích: vì tỉ lệ chiết khấu lưu cố định tại duy nhất ô F1, nếu dùng địa chỉ tương đối F1 thì khi sao chép xuống D4 sẽ biến thành F2 (ô trống/sai dữ liệu) (0.75đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q8-014", grade: 8, lessonId: "TIN8-B4", yccdCode: "TIN8.D.01", type: "essay", level: "vandung", status: "approved",
    content: "Trong quá trình làm dự án báo tường điện tử, một bạn trong nhóm đề xuất tải một bài thơ và bộ ảnh nghệ thuật trên mạng về ghép vào sản phẩm của lớp mà không ghi tên tác giả để 'nhìn cho đẹp mắt'. Với tư cách nhóm trưởng, em hãy phân tích vấn đề đạo đức/pháp lí trong đề xuất đó và đưa ra phương án giải quyết đúng đắn.",
    rubric: "- Chỉ ra việc tự ý dùng tác phẩm không xin phép/không ghi nguồn là vi phạm bản quyền và thiếu trung thực học thuật (0.75đ).\n- Đề xuất phương án đúng: ưu tiên dùng ảnh tự chụp/ảnh miễn phí bản quyền (Creative Commons), ghi rõ tên tác giả & nguồn trích dẫn đầy đủ (0.75đ).",
    suggestedScore: 1.5
  },
  // ===================== TIN HỌC 8 - HK2 =====================
  {
    id: "Q8-020", grade: 8, lessonId: "TIN8-B9a", yccdCode: "TIN8.Ea.02", type: "mcq", level: "biet", status: "approved",
    content: "Trong Microsoft Word, để chèn tiêu đề đầu trang lặp lại tự động trên mọi trang của tài liệu, em dùng lệnh nào trong thẻ Insert?",
    options: ["Header", "Table", "WordArt", "Bookmark"],
    answer: 0,
    explanation: "Header tạo tiêu đề đầu trang; Footer tạo chân trang."
  },
  {
    id: "Q8-021", grade: 8, lessonId: "TIN8-B11a", yccdCode: "TIN8.Ea.04", type: "mcq", level: "hieu", status: "approved",
    content: "Khi muốn chèn logo Trường THCS vào góc trên bên phải để tự động xuất hiện đồng bộ trên tất cả 20 trang chiếu mà không phải dán thủ công từng trang, em nên thao tác trong chế độ nào?",
    options: ["Slide Master", "Notes Page", "Reading View", "Handout"],
    answer: 0,
    explanation: "Slide Master (Trang chiếu chủ) quản lí định dạng và đối tượng chung cho toàn bộ bài trình chiếu."
  },
  {
    id: "Q8-022", grade: 8, lessonId: "TIN8-B8b-11b", yccdCode: "TIN8.Eb.01", type: "mcq", level: "biet", status: "approved",
    content: "Trong phần mềm chỉnh sửa ảnh GIMP, khái niệm 'Layer' (Lớp ảnh) giúp người dùng thực hiện điều gì hiệu quả nhất?",
    options: [
      "Chỉ xem được ảnh đen trắng",
      "Quản lí, chỉnh sửa độc lập từng thành phần chồng lên nhau khi ghép ảnh mà không làm hỏng phần còn lại",
      "Nén ảnh xuống còn 0 KB",
      "Tự động in ảnh không cần máy in"
    ],
    answer: 1,
    explanation: "Layer cho phép tách riêng từng đối tượng/chữ/nền để chỉnh sửa linh hoạt khi ghép ảnh."
  },
  {
    id: "Q8-015", grade: 8, lessonId: "TIN8-B13", yccdCode: "TIN8.F.02", type: "mcq", level: "biet", status: "approved",
    content: "Trong lập trình, đại lượng dùng để lưu trữ dữ liệu và có thể thay đổi giá trị trong quá trình thực hiện chương trình được gọi là gì?",
    options: ["Hằng số", "Biến", "Từ khoá", "Chú thích"],
    answer: 1,
    explanation: "Biến có giá trị thay đổi được khi chạy chương trình, còn hằng giữ giá trị cố định."
  },
  {
    id: "Q8-016", grade: 8, lessonId: "TIN8-B14", yccdCode: "TIN8.F.03", type: "short", level: "hieu", status: "approved",
    content: "Cho biến n = 5, S = 0. Thực hiện vòng lặp 'Lặp lại cho đến khi n = 0: S = S + n; n = n - 1'. Sau khi kết thúc vòng lặp, giá trị của biến S bằng bao nhiêu?",
    answerText: "15",
    unit: "",
    explanation: "S = 5 + 4 + 3 + 2 + 1 = 15."
  },
  {
    id: "Q8-017", grade: 8, lessonId: "TIN8-B15", yccdCode: "TIN8.F.04", type: "mcq", level: "hieu", status: "approved",
    content: "Chương trình tính chu vi hình vuông cạnh a chạy bình thường không báo lỗi, nhưng khi nhập a = 5 lại in ra kết quả là 25 thay vì 20. Đây là loại lỗi nào?",
    options: ["Lỗi cú pháp", "Lỗi lôgic", "Lỗi phần cứng", "Lỗi hệ điều hành"],
    answer: 1,
    explanation: "Chương trình chạy được nhưng cho kết quả sai do lập trình sai công thức (a*a thay vì a*4) là lỗi lôgic."
  },
  {
    id: "Q8-023", grade: 8, lessonId: "TIN8-B13", yccdCode: "TIN8.F.02", type: "tf", level: "hieu", status: "approved",
    content: "Trong lập trình Scratch, cho biến a = 10, b = 3. Xét các biểu thức và nhận định sau:",
    statements: [
      { text: "Phép toán (a chia lấy dư cho b) hay (10 mod 3) cho kết quả bằng 1.", correct: true },
      { text: "Biểu thức so sánh (a > 5) và (b < 2) cho giá trị lôgic là Đúng (True).", correct: false },
      { text: "Biểu thức (a = 10) hoặc (b = 5) cho giá trị lôgic là Đúng (True).", correct: true },
      { text: "Xâu kí tự 'Tin học 8' thuộc kiểu dữ liệu số.", correct: false }
    ],
    explanation: "10 mod 3 = 1; (10>5) AND (3<2) là Sai; (10=10) OR (3=5) là Đúng; 'Tin học 8' là kiểu xâu kí tự."
  },
  {
    id: "Q8-024", grade: 8, lessonId: "TIN8-B16", yccdCode: "TIN8.G.01", type: "mcq", level: "biet", status: "approved",
    content: "Nhận định nào sau đây là ĐÚNG về bình đẳng giới trong lĩnh vực nghề nghiệp Tin học?",
    options: [
      "Chỉ nam giới mới có thể làm lập trình viên",
      "Cả nam và nữ đều có năng lực và cơ hội bình đẳng để thành công trong mọi nghề nghiệp CNTT",
      "Nữ giới chỉ phù hợp làm công việc đánh máy",
      "Nghề quản trị mạng không tuyển dụng nữ giới"
    ],
    answer: 1,
    explanation: "Cả nam và nữ đều có khả năng và cơ hội ngang nhau trong ngành Công nghệ thông tin."
  },
  {
    id: "Q8-018", grade: 8, lessonId: "TIN8-B14", yccdCode: "TIN8.F.03", type: "essay", level: "vandung", status: "approved",
    content: "Hãy mô tả thuật toán (bằng liệt kê các bước hoặc khối lệnh Scratch) cho chương trình nhập một số nguyên dương N và tính tổng tất cả các số chẵn từ 1 đến N.",
    rubric: "- Khởi tạo biến Tong = 0, i = 1 (0.3đ).\n- Lặp N lần (hoặc khi i <= N): nếu i chia hết cho 2 (i mod 2 = 0) thì tăng Tong thêm i; tăng i thêm 1 (0.9đ).\n- Thông báo kết quả Tong (0.3đ).",
    suggestedScore: 1.5
  },

  // ===================== TIN HỌC 9 - HK1 & HK2 =====================
  {
    id: "Q9-001", grade: 9, lessonId: "TIN9-B1", yccdCode: "TIN9.A.01", type: "mcq", level: "biet", status: "approved",
    content: "Thiết bị nào sau đây có gắn bộ xử lí thông tin giúp tự động điều chỉnh chế độ hoạt động theo cảm biến?",
    options: ["Chổi quét nhà truyền thống", "Hệ thống tưới cà phê tự động theo cảm biến độ ẩm đất", "Ấm đun nước bằng nhôm đặt trên bếp gas", "Bàn học gỗ"],
    answer: 1,
    explanation: "Hệ thống tưới tự động IoT tích hợp bộ vi xử lí và cảm biến để điều khiển tự động."
  },
  {
    id: "Q9-002", grade: 9, lessonId: "TIN9-B1", yccdCode: "TIN9.A.01", type: "mcq", level: "hieu", status: "approved",
    content: "Khả năng nổi bật nào sau đây giúp máy tính hỗ trợ hiệu quả con người trong dự báo thời tiết và phân tích dữ liệu lớn?",
    options: [
      "Tính toán cực nhanh, chính xác và lưu trữ khối lượng dữ liệu khổng lồ",
      "Có cảm xúc giống hệt con người",
      "Không cần cung cấp năng lượng điện",
      "Tự sáng tạo mục tiêu sống độc lập"
    ],
    answer: 0,
    explanation: "Tốc độ xử lí nhanh, độ chính xác cao, lưu trữ lớn và khả năng làm việc liên tục là ưu thế của máy tính."
  },
  {
    id: "Q9-003", grade: 9, lessonId: "TIN9-B2", yccdCode: "TIN9.C.01", type: "mcq", level: "biet", status: "approved",
    content: "Chất lượng thông tin thường được đánh giá thông qua 4 tiêu chí chính nào sau đây?",
    options: [
      "Tính mới, tính chính xác, tính đầy đủ, tính sử dụng được",
      "Tính đắt tiền, tính dài dòng, tính bí mật, tính giải trí",
      "Tính miễn phí, tính màu sắc, tính nhanh chóng, tính lan truyền",
      "Tính ngắn gọn, tính hài hước, tính phổ biến, tính cũ kĩ"
    ],
    answer: 0,
    explanation: "4 tiêu chí chuẩn trong SGK Tin học 9 KNTT: tính mới, tính chính xác, tính đầy đủ, tính sử dụng được."
  },
  {
    id: "Q9-004", grade: 9, lessonId: "TIN9-B2", yccdCode: "TIN9.C.01", type: "tf", level: "biet", status: "approved",
    content: "Để chuẩn bị thi tuyển sinh vào lớp 10 tại tỉnh Đắk Lắk năm học 2026–2027, bạn Nam tìm thấy một bài viết trên mạng có tiêu đề 'Chỉ tiêu tuyển sinh lớp 10 các trường THPT năm 2020'. Xét các nhận định sau:",
    statements: [
      { text: "Bài viết trên không đảm bảo tiêu chí 'tính mới' (tính cập nhật) cho kì thi năm 2026–2027.", correct: true },
      { text: "Bạn Nam nên truy cập Cổng thông tin điện tử của Sở GD&ĐT Đắk Lắk (gddt.daklak.gov.vn) để lấy thông báo chính thức mới nhất.", correct: true },
      { text: "Nếu bài viết chỉ nêu tên trường mà thiếu điểm chuẩn, tổ hợp môn và hồ sơ dự tuyển thì chưa đảm bảo tiêu chí 'tính đầy đủ'.", correct: true },
      { text: "Chỉ cần thông tin có 'tính mới' là đủ, không cần kiểm tra 'tính chính xác'.", correct: false }
    ],
    explanation: "Cần đánh giá đồng bộ cả 4 tiêu chí, đặc biệt tính mới và tính chính xác từ nguồn chính thống."
  },
  {
    id: "Q9-005", grade: 9, lessonId: "TIN9-B4", yccdCode: "TIN9.D.01", type: "mcq", level: "biet", status: "approved",
    content: "Theo Luật An ninh mạng Việt Nam, hành vi nào sau đây bị nghiêm cấm khi sử dụng dịch vụ Internet?",
    options: [
      "Học ngoại ngữ qua nền tảng trực tuyến",
      "Đăng tải thông tin bịa đặt, sai sự thật gây hoang mang trong nhân dân hoặc xúc phạm danh dự người khác",
      "Tra cứu văn bản pháp luật trên cổng thông tin chính phủ",
      "Thanh toán học phí không dùng tiền mặt"
    ],
    answer: 1,
    explanation: "Phát tán thông tin sai sự thật, bôi nhọ danh dự là hành vi vi phạm pháp luật bị nghiêm cấm."
  },
  {
    id: "Q9-006", grade: 9, lessonId: "TIN9-B5", yccdCode: "TIN9.E.01", type: "mcq", level: "biet", status: "approved",
    content: "Phần mềm trực tuyến PhET (phet.colorado.edu) thường được sử dụng trong học tập ở trường THCS để làm gì?",
    options: [
      "Soạn thảo văn bản hành chính",
      "Thực hiện các thí nghiệm mô phỏng ảo môn Khoa học tự nhiên và Toán học",
      "Dựng phim điện ảnh chuyên nghiệp",
      "Quản lí kế toán doanh nghiệp"
    ],
    answer: 1,
    explanation: "PhET cung cấp kho thí nghiệm mô phỏng tương tác cho Vật lí, Hoá học, Sinh học, Toán."
  },
  {
    id: "Q9-007", grade: 9, lessonId: "TIN9-B5", yccdCode: "TIN9.E.01", type: "mcq", level: "hieu", status: "approved",
    content: "Ưu điểm nổi bật của việc sử dụng phần mềm mô phỏng mạch điện hoặc phản ứng hoá học trong dạy học là gì?",
    options: [
      "Thay thế hoàn toàn việc học lí thuyết",
      "An toàn, tiết kiệm chi phí, dễ thay đổi tham số và quan sát trực quan các hiện tượng khó thấy bằng mắt thường",
      "Không cần kết nối với kiến thức thực tế",
      "Chỉ giáo viên mới được phép sử dụng"
    ],
    answer: 1,
    explanation: "Phần mềm mô phỏng giúp thí nghiệm an toàn, tiết kiệm và trực quan hoá quy luật khoa học."
  },
  {
    id: "Q9-008", grade: 9, lessonId: "TIN9-B7", yccdCode: "TIN9.E.03", type: "mcq", level: "hieu", status: "approved",
    content: "Khi cần hệ thống hoá nhanh cấu trúc tổng quan của một dự án nhóm có nhiều nhánh ý tưởng và đính kèm tệp tài liệu tham khảo, công cụ nào phù hợp nhất?",
    options: ["Sơ đồ tư duy có đính kèm tệp/liên kết", "Máy tính bỏ túi", "Phần mềm nén tệp", "Trình nghe nhạc"],
    answer: 0,
    explanation: "Sơ đồ tư duy đính kèm tệp/liên kết giúp nhìn rõ cấu trúc phân nhánh và truy cập nhanh tài liệu chi tiết."
  },
  {
    id: "Q9-009", grade: 9, lessonId: "TIN9-B2", yccdCode: "TIN9.C.01", type: "short", level: "biet", status: "approved",
    content: "Có bao nhiêu tiêu chí cơ bản dùng để đánh giá chất lượng thông tin được giới thiệu trong SGK Tin học 9 Kết nối tri thức?",
    answerText: "4",
    unit: "tiêu chí",
    explanation: "Gồm 4 tiêu chí: tính mới, tính chính xác, tính đầy đủ, tính sử dụng được."
  },
  {
    id: "Q9-010", grade: 9, lessonId: "TIN9-B6", yccdCode: "TIN9.E.02", type: "short", level: "hieu", status: "approved",
    content: "Tên phần mềm mô phỏng hình học và đại số rất phổ biến trong chương trình Toán THCS, bắt đầu bằng 'Geo...' là gì?",
    answerText: "GeoGebra",
    unit: "",
    explanation: "GeoGebra là phần mềm mô phỏng Toán học phổ biến ở trường THCS."
  },
  {
    id: "Q9-011", grade: 9, lessonId: "TIN9-B8", yccdCode: "TIN9.E.04", type: "tf", level: "hieu", status: "approved",
    content: "Nhóm học sinh lớp 9A thực hiện báo cáo dự án 'An toàn giao thông học đường' bằng bài trình chiếu PowerPoint kết hợp sơ đồ tư duy. Xét các nhận định sau:",
    statements: [
      { text: "Có thể chèn siêu liên kết từ một nhánh của sơ đồ tư duy tới tệp bảng tính khảo sát số liệu.", correct: true },
      { text: "Nên đưa toàn bộ văn bản dài 2 trang A4 vào một trang chiếu để người xem đọc đầy đủ.", correct: false },
      { text: "Chèn biểu đồ thống kê và video ngắn minh hoạ giúp bài trình bày thuyết phục hơn.", correct: true },
      { text: "Sử dụng công cụ cộng tác trực tuyến giúp các thành viên cùng chỉnh sửa nội dung đồng bộ và tiết kiệm thời gian.", correct: true }
    ],
    explanation: "Trang chiếu cần cô đọng từ khoá và trực quan hoá bằng biểu đồ/video, không nhồi nhét văn bản dài."
  },
  {
    id: "Q9-012", grade: 9, lessonId: "TIN9-B4", yccdCode: "TIN9.D.01", type: "essay", level: "vandung", status: "approved",
    content: "Một tài khoản mạng xã hội đăng tin đồn thất thiệt về dịch bệnh tại địa phương kèm lời kêu gọi chia sẻ để 'cảnh báo mọi người'. Em hãy vận dụng kiến thức về đánh giá chất lượng thông tin và quy định pháp lí trên Internet để phân tích: (1) Cách kiểm chứng tin đồn đó theo 4 tiêu chí chất lượng thông tin; (2) Hệ quả pháp lí nếu tự ý chia sẻ tin sai sự thật.",
    rubric: "- (1) Kiểm chứng theo tiêu chí: đối chiếu nguồn chính thống (Bộ Y tế/Sở Y tế/Báo chính thống), kiểm tra ngày đăng (tính mới), độ chính xác, tính đầy đủ (0.75đ).\n- (2) Hệ quả pháp lí: hành vi phát tán tin giả gây hoang mang dư luận vi phạm Luật An ninh mạng, có thể bị xử phạt hành chính hoặc truy cứu trách nhiệm tuỳ mức độ (0.75đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q9-013", grade: 9, lessonId: "TIN9-B5", yccdCode: "TIN9.E.01", type: "essay", level: "vandung", status: "approved",
    content: "Hãy nêu một ví dụ thực tế về việc ứng dụng phần mềm mô phỏng trong môn Khoa học tự nhiên hoặc Toán học cấp THCS. Phân tích 3 lợi ích của mô phỏng so với thí nghiệm truyền thống và chỉ ra 1 hạn chế cần lưu ý của phần mềm mô phỏng.",
    rubric: "- Nêu được ví dụ cụ thể (vd: mô phỏng lắp mạch điện trên PhET hoặc vẽ hình không gian trên GeoGebra) (0.3đ).\n- Phân tích được 3 lợi ích (an toàn, tiết kiệm, trực quan hoá quy luật/thay đổi tham số nhanh) (0.9đ).\n- Chỉ ra 1 hạn chế (không thay thế hoàn toàn kĩ năng thao tác thực hành thực tế với dụng cụ thật) (0.3đ).",
    suggestedScore: 1.5
  },
  // ===================== TIN HỌC 9 - HK2 (Định hướng a + b + F + G) =====================
  {
    id: "Q9-014", grade: 9, lessonId: "TIN9-B9a", yccdCode: "TIN9.Ea.01", type: "mcq", level: "biet", status: "approved",
    content: "Công cụ xác thực dữ liệu (Data Validation) trong phần mềm bảng tính Excel có chức năng chính là gì?",
    options: [
      "Tự động vẽ biểu đồ hình tròn",
      "Ràng buộc điều kiện nhập dữ liệu vào ô tính để hạn chế sai sót",
      "Tạo hiệu ứng chuyển trang chiếu",
      "Mã hoá mật khẩu tệp tin"
    ],
    answer: 1,
    explanation: "Data Validation kiểm soát loại và miền giá trị dữ liệu được phép nhập vào ô."
  },
  {
    id: "Q9-015", grade: 9, lessonId: "TIN9-B10a", yccdCode: "TIN9.Ea.02", type: "mcq", level: "biet", status: "approved",
    content: "Cú pháp đúng của hàm đếm số ô thoả mãn một điều kiện cho trước trong bảng tính là gì?",
    options: [
      "=COUNTIF(criteria, range)",
      "=COUNTIF(range, criteria)",
      "=COUNT(range, criteria)",
      "=SUMIF(range)"
    ],
    answer: 1,
    explanation: "Cú pháp chuẩn là =COUNTIF(range, criteria)."
  },
  {
    id: "Q9-016", grade: 9, lessonId: "TIN9-B11a", yccdCode: "TIN9.Ea.03", type: "short", level: "hieu", status: "approved",
    content: "Trong bảng chi tiêu gia đình: cột B (B2:B5) ghi khoản mục lần lượt là: 'Ăn uống', 'Học tập', 'Ăn uống', 'Điện nước'; cột C (C2:C5) ghi số tiền (nghìn đồng) lần lượt là: 500, 300, 450, 250. Kết quả của công thức =SUMIF(B2:B5, \"Ăn uống\", C2:C5) là bao nhiêu?",
    answerText: "950",
    unit: "nghìn đồng",
    explanation: "Tổng các khoản 'Ăn uống' = 500 + 450 = 950."
  },
  {
    id: "Q9-017", grade: 9, lessonId: "TIN9-B12a", yccdCode: "TIN9.Ea.04", type: "tf", level: "hieu", status: "approved",
    content: "Trong bảng tài chính gia đình, ô E5 là Tổng thu nhập (20 triệu), ô F5 là Tổng chi tiêu (18 triệu). Tại ô G5 viết công thức =IF(F5>E5, \"Bội chi\", \"Cân đối\"). Xét các nhận định sau:",
    statements: [
      { text: "Với số liệu hiện tại, ô G5 hiển thị kết quả là 'Cân đối'.", correct: true },
      { text: "Nếu Tổng chi tiêu tăng lên 22 triệu, ô G5 tự động đổi thành 'Bội chi'.", correct: true },
      { text: "Tham số thứ nhất (F5>E5) của hàm IF phải là một biểu thức điều kiện cho giá trị Đúng hoặc Sai.", correct: true },
      { text: "Hàm IF không thể lồng thêm một hàm IF khác vào bên trong.", correct: false }
    ],
    explanation: "Hàm IF hoàn toàn có thể lồng nhau để xét từ 3 trường hợp trở lên."
  },
  {
    id: "Q9-020", grade: 9, lessonId: "TIN9-B9b-13b", yccdCode: "TIN9.Eb.01", type: "mcq", level: "biet", status: "approved",
    content: "Trong phần mềm làm video (như OpenShot/CapCut), khu vực hiển thị các rãnh (Track) hình ảnh và âm thanh theo trục thời gian để cắt ghép gọi là gì?",
    options: ["Timeline (Dòng thời gian)", "Formula Bar", "Slide Sorter", "Task Manager"],
    answer: 0,
    explanation: "Timeline là khu vực sắp xếp, cắt ghép hình ảnh, chữ và âm thanh theo trình tự thời gian."
  },
  {
    id: "Q9-021", grade: 9, lessonId: "TIN9-B12a", yccdCode: "TIN9.Ea.04", type: "short", level: "biet", status: "approved",
    content: "Hàm IF trong bảng tính Excel có tối đa bao nhiêu tham số bắt buộc/tuỳ chọn trong cú pháp IF(logical_test, value_if_true, value_if_false)?",
    answerText: "3",
    unit: "tham số",
    explanation: "Hàm IF gồm 3 tham số: điều kiện kiểm tra, giá trị khi đúng, giá trị khi sai."
  },
  {
    id: "Q9-018", grade: 9, lessonId: "TIN9-B15", yccdCode: "TIN9.F.02", type: "essay", level: "vandung", status: "approved",
    content: "Một gia đình cần chương trình tính tiền nước sinh hoạt hàng tháng theo đơn giá bậc thang: 10 m³ đầu giá 6.000đ/m³; các m³ tiếp theo (trên 10 m³) giá 8.000đ/m³.\na) Xác định đầu vào (Input) và đầu ra (Output) của bài toán tin học trên.\nb) Mô tả thuật toán (hoặc viết công thức/chương trình) tính số tiền nước phải trả với số khối tiêu thụ N.",
    rubric: "a) Input: số khối nước tiêu thụ N (N >= 0); Output: tổng số tiền nước T phải trả (0.4đ).\nb) Thuật toán dùng cấu trúc rẽ nhánh dạng đủ: Nếu N <= 10 thì T = N * 6000; Ngược lại thì T = 10 * 6000 + (N - 10) * 8000; Thông báo T (1.1đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q9-022", grade: 9, lessonId: "TIN9-B12a", yccdCode: "TIN9.Ea.04", type: "essay", level: "vandung", status: "approved",
    content: "Cho bảng quản lí tài chính gia đình tại trang tính 'TongHop': ô B2 là Tổng thu nhập, ô C2 là Tổng chi tiêu, ô D2 tính Tỉ lệ chi tiêu (= C2/B2).\na) Viết công thức tại ô E2 sử dụng hàm IF lồng nhau để tự động nhận xét: nếu tỉ lệ chi tiêu <= 60% thì ghi \"Tiết kiệm tốt\", nếu > 60% và <= 90% thì ghi \"Hợp lí\", ngược lại ghi \"Cần cân đối lại\".\nb) Nêu lợi ích của công cụ Data Validation khi nhập cột 'Khoản mục chi' ở trang tính chi tiết.",
    rubric: "a) Viết đúng công thức: =IF(D2<=0.6,\"Tiết kiệm tốt\",IF(D2<=0.9,\"Hợp lí\",\"Cần cân đối lại\")) (1.0đ).\nb) Nêu được lợi ích Data Validation: chọn từ danh sách chuẩn (List), tránh gõ sai chính tả khiến hàm SUMIF/COUNTIF thống kê thiếu (0.5đ).",
    suggestedScore: 1.5
  },
  {
    id: "Q9-019", grade: 9, lessonId: "TIN9-B17", yccdCode: "TIN9.G.01", type: "mcq", level: "biet", status: "approved",
    content: "Trong chương trình GDPT 2018 bậc THPT, môn Tin học được phân chia thành hai định hướng nghề nghiệp nào?",
    options: [
      "Tin học văn phòng và Tin học giải trí",
      "Tin học ứng dụng (ICT) và Khoa học máy tính (CS)",
      "Lắp ráp phần cứng và Sửa chữa điện thoại",
      "Thiết kế web và Kế toán"
    ],
    answer: 1,
    explanation: "CT GDPT 2018 bậc THPT chia 2 định hướng: Tin học ứng dụng (ICT) và Khoa học máy tính (CS)."
  },

  // ===================== CÂU HỎI BỔ SUNG CHO CÁC BÀI HỌC TÁCH RIÊNG (KHỐI 6-9 KNTT) =====================
  {
    id: "Q6-036", grade: 6, lessonId: "TIN6-B14", yccdCode: "TIN6.E.05", type: "mcq", level: "hieu", status: "approved",
    content: "Sau khi thiết kế xong sổ lưu niệm lớp 6 bằng Microsoft Word, để gửi chia sẻ cho cả lớp xem đúng bố cục mà không bị xô lệch phông chữ trên các thiết bị khác nhau, em nên xuất bản tệp sang định dạng nào?",
    options: [".pdf", ".mp3", ".exe", ".zip"],
    answer: 0,
    explanation: "Xuất bản tệp .pdf giúp giữ nguyên bố cục, phông chữ khi chia sẻ và in ấn."
  },
  {
    id: "Q7-027", grade: 7, lessonId: "TIN7-B10", yccdCode: "TIN7.E.05", type: "mcq", level: "biet", status: "approved",
    content: "Trước khi in một bảng tính có nhiều cột trên khổ giấy A4, thao tác nào giúp em kiểm tra xem bảng có bị cắt sang trang thứ hai hay không?",
    options: ["Print Preview (Xem trước khi in)", "Delete Sheet", "Sort A to Z", "Clear All"],
    answer: 0,
    explanation: "Xem trước khi in (Print Preview) giúp căn lề và chọn hướng giấy vừa vặn."
  },
  {
    id: "Q7-028", grade: 7, lessonId: "TIN7-B13", yccdCode: "TIN7.E.08", type: "mcq", level: "hieu", status: "approved",
    content: "Để hoàn thiện bài trình chiếu báo cáo dự án học tập từ bảng số liệu Excel một cách trực quan và sinh động nhất, nhóm học sinh nên thực hiện thao tác nào?",
    options: [
      "Gõ lại thủ công toàn bộ 500 con số vào một trang chiếu duy nhất",
      "Chèn bảng tóm tắt, biểu đồ từ Excel kèm hình ảnh minh hoạ và trình chiếu thử nghiệm để rà soát lỗi hiển thị",
      "Xoá toàn bộ tiêu đề và chỉ giữ lại nền trắng",
      "Dùng cỡ chữ 8pt để chứa được thật nhiều văn bản"
    ],
    answer: 1,
    explanation: "Kết hợp bảng biểu, biểu đồ, hình ảnh minh hoạ và trình chiếu thử nghiệm giúp soát lỗi trước khi báo cáo."
  },
  {
    id: "Q8-025", grade: 8, lessonId: "TIN8-B3", yccdCode: "TIN8.C.02", type: "mcq", level: "hieu", status: "approved",
    content: "Để tìm các tệp tài liệu định dạng PDF về chủ đề 'An toàn giao thông học đường' trên Google Search, cú pháp tìm kiếm nâng cao nào sau đây hiệu quả nhất?",
    options: [
      "\"An toàn giao thông học đường\" filetype:pdf",
      "An toàn giao thông học đường (pdf)",
      "pdf = An toàn giao thông",
      "search://pdf/antoangiaothong"
    ],
    answer: 0,
    explanation: "Kết hợp dấu ngoặc kép \"...\" và toán tử filetype:pdf giúp lọc chính xác tệp PDF."
  },
  {
    id: "Q8-026", grade: 8, lessonId: "TIN8-B8a", yccdCode: "TIN8.Ea.01", type: "mcq", level: "biet", status: "approved",
    content: "Trong Microsoft Word, để tạo danh sách liệt kê các ý chính theo thứ tự số 1, 2, 3 tự động, em dùng công cụ nào trên thẻ Home?",
    options: ["Numbering", "Watermark", "Page Break", "Hyperlink"],
    answer: 0,
    explanation: "Numbering tạo danh sách đánh số thứ tự tự động; Bullets tạo danh sách dấu đầu dòng."
  },
  {
    id: "Q8-027", grade: 8, lessonId: "TIN8-B10a", yccdCode: "TIN8.Ea.03", type: "mcq", level: "biet", status: "approved",
    content: "Trong Microsoft PowerPoint, để chọn nhanh mẫu bố cục sẵn có (gồm khung tiêu đề và khung nội dung/hình ảnh) cho một trang chiếu, em dùng lệnh nào?",
    options: ["Layout", "Spelling", "Macros", "Freeze Panes"],
    answer: 0,
    explanation: "Lệnh Layout giúp áp dụng mẫu bố cục thống nhất cho các trang chiếu."
  },
  {
    id: "Q9-023", grade: 9, lessonId: "TIN9-B3", yccdCode: "TIN9.C.02", type: "mcq", level: "hieu", status: "approved",
    content: "Khi thực hành đánh giá một bài báo trực tuyến để làm báo cáo học tập, dấu hiệu nào sau đây cảnh báo bài viết có thể bị thiên lệch hoặc thiếu độ tin cậy?",
    options: [
      "Ghi rõ tên tác giả, cơ quan xuất bản uy tín và ngày cập nhật gần đây",
      "Có dẫn chứng số liệu và đường dẫn tới văn bản gốc",
      "Giật tít gây sốc, không ghi tác giả/nguồn gốc, chỉ nêu ý kiến phiến diện một chiều",
      "Nội dung trùng khớp với công bố trên cổng thông tin điện tử chính phủ (.gov.vn)"
    ],
    answer: 2,
    explanation: "Bài viết thiếu nguồn gốc, giật tít, phiến diện là dấu hiệu sai lệch và thiếu độ tin cậy."
  },
  {
    id: "Q9-024", grade: 9, lessonId: "TIN9-B13a", yccdCode: "TIN9.Ea.05", type: "mcq", level: "hieu", status: "approved",
    content: "Trong tệp bảng tính quản lí tài chính gia đình có trang tính 'ChiTiet' và 'TongHop', công thức tham chiếu đến ô C10 của trang tính 'ChiTiet' được viết đúng là gì?",
    options: ["=ChiTiet!C10", "=ChiTiet@C10", "=C10:ChiTiet", "=Sheet(ChiTiet,C10)"],
    answer: 0,
    explanation: "Cú pháp liên kết giữa các trang tính trong Excel dùng dấu chấm than: TenSheet!DiaChiO."
  },
  {
    id: "Q9-025", grade: 9, lessonId: "TIN9-B14", yccdCode: "TIN9.F.01", type: "mcq", level: "hieu", status: "approved",
    content: "Kĩ thuật 'chia nhỏ (phân rã) bài toán' trong quy trình giải quyết vấn đề mang lại lợi ích cốt lõi nào sau đây?",
    options: [
      "Làm bài toán trở nên phức tạp và khó hiểu hơn",
      "Tách bài toán lớn thành các bài toán con đơn giản hơn để dễ giải quyết, dễ kiểm thử và phân công hợp tác",
      "Loại bỏ hoàn toàn nhu cầu xác định đầu vào và đầu ra",
      "Chỉ dùng được trong môn Mĩ thuật"
    ],
    answer: 1,
    explanation: "Phân rã bài toán lớn thành các bài toán con giúp dễ thiết kế thuật toán và lập trình."
  }
];
